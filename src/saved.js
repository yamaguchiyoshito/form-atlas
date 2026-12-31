// The original hash list stays readable by older builds. Private annotations never
// travel with a recipe. Identical recipes share a single annotation and entry.
export function setupSaved({root,data,groupOf,groups,related,studyNotes,readRecipe,studyLink,preview,paletteNames,renderRecipe,clearCards}){
  const key='form-atlas.saved.v1', notesKey='form-atlas.saved.notes.v1', pageSize=24;
  const normalize=s=>s.normalize('NFKC').toLowerCase().trim();
  const validText=(s,n)=>typeof s==='string'?s.trim().slice(0,n):'';
  const stamp=new Intl.DateTimeFormat('ja-JP',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  const traceNames={example:'見本の軌跡',stop:'途中で停止',repeat:'同じ道を往復'};
  const code=n=>'#'+String(n).padStart(3,'0');
  const palette=r=>paletteNames[r.color]||'配色 '+(r.color+1);
  const kind=r=>data[r.n-1][1];
  const label=r=>kind(r)+' ｜ '+palette(r);
  const format=(title,value)=>/[%％]）?$/.test(title)
    ?title.replace(/（?[%％]）?$/,'')+' '+value+'%':title+' '+value;
  const progress=x=>Math.round(x*1000)/10+'%';
  function node(tag,cls,text){
    const e=document.createElement(tag);
    if(cls)e.className=cls;
    if(text!==undefined)e.textContent=text;
    return e;
  }
  function read(){
    const items=JSON.parse(localStorage.getItem(key)??'[]');
    const notes=JSON.parse(localStorage.getItem(notesKey)??'{}');
    if(!Array.isArray(items)||!notes||typeof notes!=='object'||Array.isArray(notes))throw Error('storage');
    const records=new Map();
    for(const raw of items){
      const r=readRecipe(raw);
      if(!r)continue;
      const hash=studyLink(r);
      if(records.has(hash))continue;
      const note=notes[hash]||{};
      const date=Number.isSafeInteger(note.date)&&note.date>0&&note.date<8640000000000000?note.date:0;
      records.set(hash,{hash,r,date,name:validText(note.name,64),collection:validText(note.collection,48),comment:validText(note.comment,500)});
    }
    return [...records.values()];
  }
  function write(items){
    const notes=Object.fromEntries(items.map(({hash,date,name,collection,comment})=>[hash,{date,name,collection,comment}]));
    const old=localStorage.getItem(notesKey);
    localStorage.setItem(notesKey,JSON.stringify(notes));
    try{localStorage.setItem(key,JSON.stringify(items.map(item=>item.hash)))}
    catch(err){
      if(old===null)localStorage.removeItem(notesKey);else localStorage.setItem(notesKey,old);
      throw err;
    }
  }
  function save(recipe){
    try{
      const hash=studyLink(recipe),r=readRecipe(hash);
      if(!r)return false;
      const current=read(),prior=current.find(v=>v.hash===hash);
      write([{...prior,r,hash,date:Date.now()},...current.filter(v=>v.hash!==hash)]);
      return true;
    }catch{return false}
  }

  root.innerHTML=`
    <style>
      #atlasSaved{padding:clamp(20px,4vw,50px) 0 60px;overflow-wrap:anywhere;--sv-sub:#b7c3d0}
      #atlasSaved h1{font:700 clamp(27px,3.5vw,46px)/1.4 Arial,"Hiragino Sans",sans-serif;letter-spacing:.01em;margin:10px 0}
      #atlasSaved h2{font-size:20px;color:#fff;margin:0;letter-spacing:0}
      #atlasSaved a.sv-link,#atlasSaved .sv-resume{color:var(--a);font-size:13px}
      #atlasSaved a.sv-link:hover,#atlasSaved a:hover .sv-resume{text-decoration:underline;text-underline-offset:3px}
      #atlasSaved :is(input,textarea,select){min-width:0;max-width:100%;font:inherit;color:inherit;background:#181e25;color-scheme:dark;border:1px solid #39404a;border-radius:8px;padding:11px}
      #atlasSaved :is(input,textarea,select):focus-visible{outline:2px solid var(--a);outline-offset:2px}
      #atlasSaved .sv-flex{display:flex;flex-wrap:wrap;align-items:center;gap:10px}
      #atlasSaved .sv-filters{display:grid;grid-template-columns:minmax(0,1fr) minmax(145px,22%) auto;gap:10px;align-items:center;margin:22px 0 10px}
      #savedQuery{width:100%}
      #savedQuery::placeholder{color:#afbbc9}
      #savedSummary{padding:9px 0 15px;border-bottom:1px solid var(--line);color:var(--sv-sub);font-size:13px}
      #savedSummary summary{line-height:1.8}
      #savedSummary .sv-flex{margin:12px 0 4px;gap:6px}
      #savedSummary button{border-radius:20px;padding:7px 12px;font-size:13px;text-align:left}
      #savedSummary button[aria-pressed=true],#atlasSaved .sv-pair-tabs button[aria-pressed=true]{color:var(--a);background:#193530;border-color:#589c89}
      #savedSummary .sv-count{color:var(--a);font-variant-numeric:tabular-nums;margin-left:8px}
      #atlasSaved .sv-head{justify-content:space-between;margin:15px 0 18px;min-height:36px;color:var(--sv-sub);font-size:13px}
      #savedGrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:30px 18px}
      #atlasSaved .savedStudy{min-width:0;display:flex;flex-direction:column;align-items:stretch}
      #atlasSaved .savedStudy>a{display:block;flex:1}
      #atlasSaved .savedStudy canvas,#atlasSaved .sv-pair canvas{aspect-ratio:5/3;display:block;border-radius:10px;border:1px solid #ffffff18;background:#070b11;width:100%;height:auto}
      #atlasSaved .savedStudy a:hover canvas,#atlasSaved .sv-selected canvas{border-color:var(--a)}
      #atlasSaved .sv-title{margin:11px 0 4px;display:block;color:#f0f4f8;font-size:16px;letter-spacing:0;line-height:1.6}
      #atlasSaved .sv-spec{line-height:1.7;color:var(--a);font-size:13px}
      #atlasSaved .sv-sub{color:var(--sv-sub);font-size:13px;line-height:1.7}
      #atlasSaved .sv-name{margin:6px 0 2px;font-weight:bold;font-size:14px}
      #atlasSaved .sv-comment{margin:3px 0;color:#cdd4dc;white-space:pre-wrap;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
      #atlasSaved .sv-resume{display:inline-block;margin:8px 0}
      #atlasSaved .sv-menu{border-top:1px solid var(--line);padding-top:5px;justify-content:space-between;gap:6px;font-size:13px}
      #atlasSaved .sv-menu label{display:inline-flex;align-items:center;gap:5px;min-height:36px;cursor:pointer}
      #atlasSaved input.sv-pick{width:16px;height:16px;margin:0;accent-color:var(--a)}
      #atlasSaved .savedStudy button{margin:0;font-size:13px}
      #atlasSaved .sv-menu .sv-edit{padding:6px 0;color:var(--sv-sub);border-color:transparent;background:none;text-decoration:underline;text-underline-offset:3px}
      #atlasSaved .sv-all{font-size:13px;color:var(--sv-sub);line-height:1.75}
      #atlasSaved .sv-all summary{padding:6px 0}
      #atlasSaved .sv-all button{margin-top:8px}
      #atlasSaved .sv-all p{margin:4px 0;white-space:pre-wrap}
      #atlasSaved .sv-detail{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;margin:6px 0}
      #atlasSaved dd{margin:0;font-variant-numeric:tabular-nums}
      #savedMore{display:block;width:fit-content;margin:24px auto}
      #savedTray{position:sticky;bottom:8px;z-index:4;margin:17px auto 0;width:fit-content;max-width:100%;padding:9px 12px;border-radius:12px;background:#17292a;border:1px solid #3c655f;box-shadow:0 4px 16px #0005;justify-content:center;font-size:13px}
      #atlasSaved .sv-primary{background:var(--a);color:#112622;border-color:transparent;font-weight:bold}
      #atlasSaved button:disabled{opacity:.65;cursor:default}
      #atlasSaved dialog{color:inherit;background:#14191f;border:1px solid #48535e;border-radius:15px;line-height:1.6;width:min(480px,94vw);max-width:94vw;max-height:90dvh;padding:clamp(16px,3vw,28px);overscroll-behavior:contain}
      #atlasSaved dialog::backdrop{background:#03060bd9}
      #atlasSaved dialog label{display:grid;gap:5px;margin:12px 0;font-size:14px}
      #atlasSaved dialog textarea{resize:vertical}
      #atlasSaved dialog .sv-flex{justify-content:space-between}
      #atlasSaved #savedPair{width:min(1160px,94vw)}
      #atlasSaved .sv-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
      #atlasSaved .sv-pair-tabs{display:none}
      #atlasSaved .sv-diffs{margin:15px 0;width:100%;font-size:13px;table-layout:fixed;border-collapse:collapse}
      #atlasSaved .sv-diffs :is(th,td){padding:8px;text-align:left;vertical-align:top;border-bottom:1px solid var(--line)}
      #atlasSaved .sv-diffs th{color:var(--sv-sub);font-weight:normal}
      #atlasSaved .sv-diffs td{font-variant-numeric:tabular-nums}
      #atlasSaved .sv-diffs tr:first-child th{color:var(--a)}
      @media(max-width:1060px){#savedGrid{grid-template-columns:repeat(3,minmax(0,1fr))}}
      @media(max-width:820px){#savedGrid{grid-template-columns:repeat(2,minmax(0,1fr))}#atlasSaved .sv-filters{grid-template-columns:1fr auto}#savedQuery{grid-column:1/-1}}
      @media(max-width:610px){
        #savedGrid{grid-template-columns:1fr}
        #atlasSaved .sv-pair-tabs{display:flex;gap:5px;margin:12px 0}
        #atlasSaved .sv-pair-tabs button{flex:1}
        #atlasSaved .sv-pair{display:block}
        #atlasSaved .sv-pair>div:not(.sv-current){display:none}
        #atlasSaved .sv-head{margin:10px 0}
        #atlasSaved .sv-diffs :is(th,td){padding:6px 4px}
        #atlasSaved .sv-filters a{font-size:12px}
        #atlasSaved input:not([type=checkbox]),#atlasSaved textarea{font-size:16px}
      }
    </style>
    <div class="atlasKicker">SAVED</div>
    <h1>保存した設定</h1>
    <p>このブラウザに保存した案を再開できます。2案を選ぶと、見た目と設定の違いを比べられます。</p>
    <div class="sv-filters">
      <input id="savedQuery" type="search" aria-label="保存した設定を検索" placeholder="技法名・番号・配色・メモで検索">
      <select id="savedCollection" aria-label="コレクション"></select>
      <a id="savedBrowse" class="sv-link" href="#browse">全技法に広げる ↗</a>
    </div>
    <details id="savedSummary"><summary></summary><div id="savedFacets"></div></details>
    <div class="sv-flex sv-head"><span id="savedResult" role="status"></span><button id="savedClear" hidden>条件を解除</button></div>
    <div id="savedGrid"></div>
    <button id="savedMore" hidden>さらに表示</button>
    <div id="savedTray" class="sv-flex" hidden>
      <span id="savedSelection"></span><button id="savedCompare" class="sv-primary">2案を見比べる</button><button id="savedUnpick">選択を解除</button>
    </div>
    <dialog id="savedEdit" aria-labelledby="savedEditTitle">
      <form>
        <h2 id="savedEditTitle">名前とメモを編集</h2><p class="sv-sub"></p>
        <label>名前（任意）<input id="savedName" maxlength="64" autocomplete="off"></label>
        <label>コレクション<input id="savedFolder" list="savedFolders" maxlength="48" placeholder="選ぶか、新しい名前を入力" autocomplete="off"></label>
        <datalist id="savedFolders"></datalist>
        <label>コメント<textarea id="savedComment" rows="4" maxlength="500"></textarea></label>
        <p role="alert"></p><div class="sv-flex"><button type="button" class="sv-cancel">キャンセル</button><button class="sv-primary">変更を保存</button></div>
      </form>
    </dialog>
    <dialog id="savedRemove" aria-labelledby="savedRemoveTitle">
      <h2 id="savedRemoveTitle">この設定の保存を解除しますか？</h2><p class="sv-sub"></p>
      <p role="alert"></p><div class="sv-flex"><button class="sv-cancel" autofocus>キャンセル</button><button id="savedRemoveConfirm">保存を解除</button></div>
    </dialog>
    <dialog id="savedPair" aria-labelledby="savedPairTitle">
      <div class="sv-flex"><h2 id="savedPairTitle">2案を見比べる</h2><button class="sv-cancel">閉じる</button></div>
      <p id="savedDifference"></p>
      <div class="sv-pair-tabs"><button>案 A</button><button>案 B</button></div>
      <div class="sv-pair"></div><div id="savedDiffTable"></div>
    </dialog>`;
  const $=id=>root.querySelector('#'+id);
  const grid=$('savedGrid'),query=$('savedQuery'),collection=$('savedCollection'),summary=$('savedSummary');
  const pair=$('savedPair'),edit=$('savedEdit'),remove=$('savedRemove');
  let items=[],results=[],direction='',principle='',shown=0,selected=[],target='',variants=new Map();
  const empty='（未分類）';
  const dirs=r=>related[r.n-1]?.length?related[r.n-1].map(({d})=>d.title):[empty];
  const rule=r=>studyNotes[r.n]?.principle||empty;
  const folder=v=>v.collection?'folder:'+v.collection:'none';
  function fields(r){
    const pairs=[['配色',palette(r)],...r.values.map((v,i)=>[data[r.n-1][i+5][0],String(v)])];
    if(r.trace)pairs.push(['筆跡',traceNames[r.trace]],['再生位置',progress(r.traceFraction)]);
    if(r.frame)pairs.push(['フレーム',String(r.frame)]);
    pairs.push(['シード',String(r.seed)]);
    return new Map(pairs);
  }
  // Compare parameters by label only inside the same study. A shared numeric
  // slot does not mean the same thing across different generators.
  function differences(a,b){
    const aa=fields(a),bb=fields(b);
    if(a.n!==b.n)return [['技法',code(a.n)+' '+kind(a),code(b.n)+' '+kind(b)],['配色',palette(a),palette(b)],['原理',rule(a),rule(b)]];
    if(aa.has('フレーム')||bb.has('フレーム')){
      aa.set('フレーム',String(a.frame||0));bb.set('フレーム',String(b.frame||0));
    }
    return [...new Set([...aa.keys(),...bb.keys()])].filter(k=>aa.get(k)!==bb.get(k)).map(k=>[k,aa.get(k)??'—',bb.get(k)??'—']);
  }
  function variantsByStudy(){
    variants=new Map();
    for(const {r} of items){
      if(!variants.has(r.n))variants.set(r.n,{first:r,count:0,diff:new Set()});
      const v=variants.get(r.n);
      v.count++;
      if(v.count>1)for(const [field] of differences(v.first,r))v.diff.add(field);
    }
  }
  function descriptor(r){
    const fieldsToShow=variants.get(r.n).diff;
    const parts=[];
    for(const [i,v] of r.values.entries()){
      const title=data[r.n-1][i+5][0];
      if(fieldsToShow.has(title)||title.includes('進行度'))parts.push(format(title,v));
    }
    if(r.trace)parts.push(traceNames[r.trace],progress(r.traceFraction));
    if(r.frame||fieldsToShow.has('フレーム'))parts.push('F '+(r.frame||0));
    if(fieldsToShow.has('シード'))parts.push('SEED '+r.seed);
    return parts.join(' · ');
  }
  function missing(r){
    if(r.n===149)return '入力した文字と画像は再設定が必要です。';
    if(r.n>=121&&r.n<=144)return '地図上で動かした地点や地形の変更は含まれません。';
    if(r.n>=85&&r.n<=96)return '自分の画像を使う場合は、再度選択してください。';
    if(r.n>=97&&r.n<=108||r.n>=145&&r.n<=180)return '入力した文字は再入力が必要です。';
    if(r.n>=109&&r.n<=120&&!r.trace)return '手描きの線は保存されません。再度描いてください。';
    return '';
  }
  function dateText(v){return v.date?stamp.format(v.date):'保存日時の記録なし'}
  function populateFolders(){
    const active=collection.value;
    const names=[...new Set(items.map(v=>v.collection).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ja'));
    collection.replaceChildren(new Option('すべてのコレクション',''));
    if(items.some(v=>!v.collection))collection.add(new Option('未整理','none'));
    for(const name of names)collection.add(new Option(name,'folder:'+name));
    $('savedFolders').replaceChildren(...names.map(name=>new Option(name,name)));
    if([...collection.options].some(o=>o.value===active))collection.value=active;
  }
  function search(v,words){
    const {r}=v,i=r.n-1;
    const text=normalize([v.name,v.comment,v.collection,dateText(v),palette(r),...data[i].slice(0,2),
      groups.get(groupOf[i]),...dirs(r),rule(r),traceNames[r.trace],...(related[i]||[]).map(({d})=>d.name)].join(' '));
    return words.every(w=>/^#?\d+$/.test(w)?Number(w.replace('#',''))===r.n:text.includes(w));
  }
  function facets(list){
    const host=$('savedFacets');
    host.replaceChildren();
    function counts(title,values,active,set){
      const counts=new Map();
      for(const {r} of list)for(const val of new Set(values(r)))counts.set(val,(counts.get(val)||0)+1);
      if(active&&!counts.has(active))counts.set(active,0);
      const row=node('div','sv-flex');
      row.append(node('span','',title));
      for(const [name,n] of [...counts].sort((a,b)=>b[1]-a[1])){
        const b=node('button','',name);
        b.append(node('span','sv-count',String(n)));
        b.setAttribute('aria-pressed',String(active===name));
        b.onclick=()=>{set(active===name?'':name);filter();summary.querySelector('summary').focus({preventScroll:true})};
        row.append(b);
      }
      host.append(row);
      return counts.size-Number(counts.has(empty));
    }
    const d=counts('方向',dirs,direction,v=>direction=v);
    const p=counts('原理',r=>[rule(r)],principle,v=>principle=v);
    const filters=[direction,principle].filter(Boolean);
    summary.querySelector('summary').textContent='方向・原理別の内訳　'+d+' 方向 ／ '+p+' 原理'+(filters.length?'　選択中　'+filters.join('・'):'');
    summary.hidden=!list.length&&!filters.length;
    host.append(node('p','sv-sub','検索とコレクションに一致する案を集計。数字は保存した案の数です。項目を選ぶと絞り込めます。'));
  }
  function updateSelection(){
    $('savedTray').hidden=!selected.length;
    $('savedSelection').textContent=selected.length===1?'もう1案を選択':'2案を選択中';
    $('savedCompare').disabled=selected.length!==2;
    for(const card of grid.children){
      const box=card.querySelector('.sv-pick'),hash=card.firstElementChild.dataset.restoreKey;
      box.checked=selected.includes(hash);
      box.disabled=selected.length===2&&!box.checked;
      card.classList.toggle('sv-selected',box.checked);
    }
  }
  function append(end=shown+pageSize){
    for(;shown<Math.min(results.length,end);shown++){
      const v=results[shown],{r,hash}=v;
      const card=node('div','savedStudy'),a=node('a');
      a.href=hash;a.dataset.restoreKey=hash;
      const art=node('canvas');
      art.setAttribute('aria-hidden','true');
      a.append(art,node('strong','sv-title',label(r)));
      const desc=descriptor(r);
      if(desc)a.append(node('div','sv-spec',desc));
      if(v.name)a.append(node('div','sv-name',v.name));
      a.append(node('div','sv-sub',[code(r.n),dateText(v),v.collection].filter(Boolean).join('　')));
      if(v.comment)a.append(node('p','sv-comment',v.comment));
      if(missing(r))a.append(node('div','sv-sub',missing(r)));
      a.append(node('span','sv-resume','この設定で再開 ↗'));
      const menu=node('div','sv-menu sv-flex'),pick=node('label'),box=node('input','sv-pick');
      box.type='checkbox';
      box.setAttribute('aria-label',(v.name||label(r))+'を比較に選ぶ');
      box.onchange=()=>{
        if(!box.checked)selected=selected.filter(h=>h!==hash);
        else if(selected.length<2)selected.push(hash);
        updateSelection();
      };
      pick.append(box,'比較に選ぶ');
      const modify=node('button','sv-edit','名前・メモを編集');
      modify.onclick=()=>{
        target=hash;
        $('savedName').value=v.name;
        $('savedFolder').value=v.collection;
        $('savedComment').value=v.comment;
        edit.querySelector('.sv-sub').textContent=label(r);
        edit.querySelector('[role=alert]').textContent='';
        edit.showModal();
      };
      menu.append(pick,modify);
      const all=node('details','sv-all'),dl=node('dl','sv-detail');
      for(const [name,value] of fields(r))dl.append(node('dt','',name),node('dd','',value));
      all.append(node('summary','','全設定・保存解除'),dl);
      if(v.comment)all.append(node('p','',v.comment));
      const del=node('button','sv-remove','保存を解除');
      del.onclick=()=>{
        target=hash;
        remove.querySelector('.sv-sub').textContent=[label(r),v.name,desc].filter(Boolean).join('　');
        remove.querySelector('[role=alert]').textContent='';
        remove.showModal();
      };
      all.append(del);card.append(a,menu,all);grid.append(card);
      preview(a,r.n-1,r);
    }
    $('savedMore').hidden=shown>=results.length;
    $('savedMore').textContent='さらに表示　'+shown+' / '+results.length;
    updateSelection();
  }
  function filter(limit=pageSize){
    const term=normalize(query.value),words=term.split(/\s+/);
    $('savedBrowse').href='#browse?q='+encodeURIComponent(query.value.trim());
    const list=items.filter(v=>(!collection.value||collection.value===folder(v))&&(!term||search(v,words)));
    facets(list);
    results=list.filter(({r})=>(!direction||dirs(r).includes(direction))&&(!principle||rule(r)===principle));
    const count=results.length,technical=new Set(results.map(v=>v.r.n));
    const result=$('savedResult');
    const active=!!(term||collection.value||direction||principle);
    result.textContent=count?technical.size+' 技法 ／ '+count+'案'+(active&&count<items.length?'（全'+items.length+'案）':''):
      items.length?'一致する保存案はありません。':'まだ設定がありません。編集画面で設定を保存すると、ここから再開できます。';
    if(count>1&&technical.size===1){
      const diff=new Set();
      for(const {r} of results.slice(1))for(const [field] of differences(results[0].r,r))diff.add(field);
      if(diff.size)result.textContent+='・違いは'+[...diff].join('、');
    }
    $('savedClear').hidden=!active;
    if(!items.length)result.append('　',Object.assign(node('a','sv-link','技法を探す ↗'),{href:'#browse'}));
    clearCards(grid);shown=0;append(limit);
  }
  query.oninput=collection.onchange=()=>filter();
  $('savedClear').onclick=()=>{query.value=collection.value=direction=principle='';filter();query.focus()};
  $('savedMore').onclick=()=>append();
  $('savedUnpick').onclick=()=>{selected=[];updateSelection()};
  for(const b of root.querySelectorAll('.sv-cancel'))b.onclick=()=>b.closest('dialog').close();
  function commit(dialog,patch){
    try{
      const latest=read(),v=latest.find(item=>item.hash===target);
      if(!v)throw Error('missing');
      const next=patch?latest:latest.filter(item=>item!==v);
      if(patch)Object.assign(v,patch);
      write(next);
      items=next;
    }catch{
      dialog.querySelector('[role=alert]').textContent='変更できませんでした。保存先の容量や、別のタブで解除していないかを確認してください。';
      return;
    }
    dialog.close();
    if(!patch)selected=selected.filter(h=>h!==target);
    variantsByStudy();populateFolders();filter(Math.max(pageSize,shown));
    const a=[...grid.querySelectorAll('a')].find(el=>el.dataset.restoreKey===target);
    (a?.parentElement.querySelector('.sv-edit')||query).focus({preventScroll:true});
  }
  edit.querySelector('form').onsubmit=event=>{
    event.preventDefault();
    commit(edit,{name:$('savedName').value.trim(),collection:$('savedFolder').value.trim(),comment:$('savedComment').value.trim()});
  };
  $('savedRemoveConfirm').onclick=()=>commit(remove,null);

  $('savedCompare').onclick=()=>{
    const matches=selected.map(hash=>items.find(v=>v.hash===hash));
    if(matches.length!==2||!matches.every(Boolean))return;
    const [a,b]=matches.map(v=>v.r);
    const same=a.n===b.n,diff=differences(a,b);
    $('savedDifference').textContent=same?'違いは'+diff.map(d=>d[0]).join('、')+'。':
      '異なる技法です。見た目と原理を比べてください。調整値は技法ごとに意味が異なります。';
    const host=pair.querySelector('.sv-pair');
    host.replaceChildren();
    const tabs=[...pair.querySelectorAll('.sv-pair-tabs button')];
    function tab(i){
      tabs.forEach((btn,j)=>{
        btn.setAttribute('aria-pressed',String(i===j));
        host.children[j].classList.toggle('sv-current',i===j);
      });
    }
    matches.forEach(({r,name,hash},i)=>{
      const panel=node('div'),canvas=node('canvas'),id=i?'B':'A';
      canvas.width=900;canvas.height=540;
      canvas.setAttribute('aria-label',id+' '+label(r));
      panel.append(canvas,node('strong','sv-title',id+'　'+label(r)));
      if(name)panel.append(node('div','sv-name',name));
      if(descriptor(r))panel.append(node('div','sv-spec',descriptor(r)));
      if(missing(r))panel.append(node('div','sv-sub',missing(r)));
      const link=node('a','sv-link','案 '+id+' を再開 ↗');
      link.href=hash;link.dataset.restoreKey=hash;
      panel.append(link);host.append(panel);
      try{renderRecipe(canvas,r)}catch{canvas.replaceWith(node('p','','プレビューを描画できませんでした。'))}
      tabs[i].onclick=()=>tab(i);
    });
    tab(0);
    const table=node('table','sv-diffs');
    table.setAttribute('aria-label',same?'異なる設定':'技法の比較');
    for(const [j,row] of [[same?'異なる設定':'項目','案 A','案 B'],...diff].entries()){
      const tr=table.insertRow();
      for(const [k,value] of row.entries()){
        const cell=node(!j||!k?'th':'td','',value);
        if(!j||!k)cell.scope=j?'row':'col';
        tr.append(cell);
      }
    }
    $('savedDiffTable').replaceChildren(table);
    pair.showModal();
    pair.scrollTop=0;
  };
  function hide(){
    for(const dialog of [edit,remove,pair])if(dialog.open)dialog.close();
  }
  function state(){
    return {query:query.value,collection:collection.value,direction,principle,shown,selected:[...selected],summaryOpen:summary.open};
  }
  function show(previous={}){
    const x=previous||{};
    query.value=typeof x.query==='string'?x.query:'';
    direction=typeof x.direction==='string'?x.direction:'';
    principle=typeof x.principle==='string'?x.principle:'';
    summary.open=!!x.summaryOpen;
    let error=false;
    try{items=read()}catch{items=[];error=true}
    selected=Array.isArray(x.selected)?x.selected.filter(h=>items.some(v=>v.hash===h)).slice(0,2):[];
    variantsByStudy();populateFolders();
    collection.value=x.collection||'';
    if(collection.selectedIndex<0)collection.value='';
    filter(Number.isInteger(x.shown)?Math.max(pageSize,x.shown):pageSize);
    if(error)$('savedResult').textContent='保存した設定を読み込めませんでした。このブラウザの保存設定を確認してください。';
  }
  return {show,state,save,hide};
}
