import { toneProfile } from './tone-profiles.js';
import { galleryFrame } from './preview.js?v=tone1';

// Match human-facing language as well as numbers. Keep evidence for the match
// so a study reached through a direction is not presented as an exact title hit.
export function createAtlasSearch({data,groups,groupOf,related,directions,studyNotes,cases}){
  const norm=text=>String(text).normalize('NFKC').trim().toLowerCase();
  const directionWords=d=>norm([d.name,d.title,d.category,d.intent,d.review,d.blurb,d.reference.artist,d.reference.work,d.reference.source,...d.keywords,...d.sections.map(s=>s.title)].join(' '));
  const dirIndex=directions.map(d=>[d,directionWords(d)]);
  const caseIndex=cases.map(c=>[c,norm([c.title,c.short,c.summary,...c.keywords].join(' '))]);
  const fields=data.map((row,i)=>{
    const notes=studyNotes[i+1];
    const entries=[['技法名',row[1]+' '+row[0]]];
    if(notes)entries.push(['様式',notes.style],['原理',notes.principle],['構図',notes.composition]);
    entries.push(['グループ',groups.get(groupOf[i])],['解説',row[2]],['観察点',related[i].map(r=>r.note).join(' ')]);
    for(const {d} of related[i])entries.push(['表現の方向',d.title,directionWords(d)]);
    return entries.map(([label,value,terms])=>({label,value,index:terms||norm(value)}));
  });
  return (query,group='')=>{
    const term=norm(query),words=term.split(/\s+/),numeric=/^#?\d+$/.test(term);
    const match=text=>words.every(w=>text.includes(w));
    const inGroup=i=>group===''||groupOf[i]===Number(group);
    const dirs=[],comparisons=[],studies=[];
    if(term&&!numeric){
      for(const [d,text] of dirIndex){
        if(match(text)&&d.studies.some(s=>inGroup(s.n-1)))dirs.push(d);
      }
      for(const [c,text] of caseIndex){
        if((match(text)||dirs.some(d=>d.id===c.direction))&&c.numbers.some(n=>inGroup(n-1)))comparisons.push(c);
      }
    }
    fields.forEach((list,i)=>{
      if(!inGroup(i))return;
      if(!term||numeric){
        if(!term||Number(term.replace('#',''))===i+1)studies.push({i});
        return;
      }
      const found=words.map(w=>list.findIndex(f=>f.index.includes(w)));
      if(found.some(rank=>rank===-1))return;
      const hit=list[Math.max(...found)];
      const exact=[data[i][0],data[i][1]].some(name=>norm(name)===term);
      const reason=['様式','原理','構図','表現の方向'].includes(hit.label)?hit.label+'　'+hit.value:hit.label==='技法名'?'':hit.label+'に一致';
      studies.push({i,score:exact?-1:Math.max(...found),reason});
    });
    if(term&&!numeric)studies.sort((a,b)=>a.score-b.score||a.i-b.i);
    return {dirs,comparisons,studies};
  };
}

export function setupBrowse(api){
  const {$,data,groups,groupOf,plugins,create,defaults,visuals,makeLink,remember,go,studyLink}=api;
  const search=createAtlasSearch(api);
  const query=$('atlasQuery'),group=$('atlasGroup'),grid=$('atlasGrid'),more=$('atlasMore');
  const batch=i=>plugins.get(i)?.release??plugins.get(i)?.webglBatch;
  const newest=batch(data.length-1);
  const picks=[...new Set([505,817,680,713,834,603,733,924,519,525,757,1708,
    109,269,119,169,290,1754,457,1,36,49,85,613,123,175,229,1081,302,395,451,1297,
    ...api.directions.flatMap(d=>d.studies.map(s=>s.n)),...api.featured])];
  let mode='picks',results=[],shown=0;
  const fmt=n=>n.toLocaleString('ja-JP');
  const number=i=>String(i+1).padStart(3,'0');
  function el(tag,cls,text){
    const item=document.createElement(tag);
    if(cls)item.className=cls;
    if(text!==undefined)item.textContent=text;
    return item;
  }
  function button(root,text,run){
    const b=el('button','',text);b.type='button';b.onclick=run;root.append(b);return b;
  }
  const root=$('browseSection'),heading=root.querySelector('.atlasTools'),filters=root.querySelector('.atlasFilters');
  $('atlasStats').textContent=fmt(groups.size)+'グループ　／　'+fmt(data.length)+'技法';
  for(const [first,name] of groups)group.add(new Option(name,String(first)));
  heading.append(query.parentElement);
  const hints=el('details','ix-hints');
  hints.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&hints.open){hints.open=false;hints.querySelector('summary').focus()}
  });
  hints.addEventListener('focusout',e=>{if(e.relatedTarget&&!hints.contains(e.relatedTarget))hints.open=false});
  document.addEventListener('pointerdown',e=>{if(hints.open&&!hints.contains(e.target))hints.open=false});
  hints.append(el('summary','','検索例'),$('atlasHints'));
  filters.prepend(group);
  filters.append(hints,$('atlasRandom'));
  filters.after($('activeFilters'));
  root.querySelector('.searchTools').remove();
  for(const hint of ['時間の痕跡','空気遠近法','質感','停止と往復','正のフィードバック']){
    button($('atlasHints'),hint,()=>{hints.open=false;query.value=hint;update();query.focus()});
  }
  // The list has no per-row canvases or animation loops. One drawing belongs
  // to the selected entry, irrespective of how many pages have been opened.
  const left=el('div','ix-catalog'),rows=el('div','ix-rows'),head=$('resultHeading');
  const count=el('span'),preview=el('div','ix-preview'),canvas=el('canvas');
  head.append(el('span','','図版'),count,el('span','','質感'),el('span','','編集'));
  head.hidden=false;
  rows.id='indexRows';
  rows.setAttribute('role','group');rows.setAttribute('aria-labelledby',head.id);
  left.append(head,rows,more);grid.append(left,preview);
  preview.id='indexPreview';
  canvas.width=900;canvas.height=540;canvas.setAttribute('role','img');
  const caption=el('div','ix-caption'),title=el('span','ix-title'),explanation=el('p','ix-description');
  title.setAttribute('aria-live','polite');
  const play=el('button','ix-play'),failure=el('p','ix-error','見本を描画できませんでした。編集画面で開けます。');
  failure.hidden=true;
  caption.append(title,play);
  const control=el('label','ix-slider'),label=el('span'),value=el('output'),slider=el('input');
  slider.type='range';slider.id='indexRange';value.setAttribute('for',slider.id);
  control.append(label,value,slider);
  preview.append(canvas,failure,caption,explanation,control);
  const edit=button(preview,'この技法を試す　→',()=>go(editorLink(),edit));edit.id='indexEdit';
  const tools=el('div','ix-tone-tools'),lookPicker=el('select');
  lookPicker.id='indexLook';lookPicker.setAttribute('aria-label','図版の配色');
  const lookKeys=['light','dark','accent'],lookLabels=['明るい地','暗い地','差し色'];
  preview.append(tools);tools.append(edit,lookPicker);
  let selected=null,active=null,pending=0,anim=0,advance=null,playing=false,look=-1,frame=0;
  const toneFor=i=>look<0?null:{...toneProfile(i+1).looks[look],look};
  function rowLink(i){
    const tone=toneFor(i);
    if(!tone)return '#study-'+(i+1);
    const {v,color,seed}=defaults(i);
    return studyLink({n:i+1,values:v,color,seed,tone});
  }
  lookPicker.onchange=()=>{
    look=Number(lookPicker.value);
    for(const b of rows.querySelectorAll('button[data-i]'))b.nextElementSibling.href=b===active?editorLink():rowLink(+b.dataset.i);
    draw();changed();
  };
  function recipe(){
    const st=defaults(selected);
    st.v[0]=slider.valueAsNumber;
    return st;
  }
  function editorLink(){
    const {v,color,seed}=recipe();
    return v[0]===data[selected][5][1]&&look<0&&!frame?'#study-'+(selected+1):
      studyLink({n:selected+1,values:v,color,seed,tone:toneFor(selected),frame});
  }
  function pause(){
    cancelAnimationFrame(anim);playing=false;
    play.textContent='▷　再生';play.setAttribute('aria-pressed','false');
  }
  function hide(){
    pause();cancelAnimationFrame(pending);advance=null;
  }
  function unavailable(){
    pause();advance=null;play.hidden=canvas.hidden=control.hidden=true;failure.hidden=false;
  }
  play.onclick=()=>{
    if(playing){pause();active.nextElementSibling.href=editorLink();return}
    if(!advance)return;
    playing=true;play.textContent='Ⅱ　停止';play.setAttribute('aria-pressed','true');
    let last=0;
    function tick(t){
      if(!playing)return;
      if(t-last>=40){
        try{advance();if(plugins.has(selected)&&frame<1000000)frame++}catch{unavailable();return}
        last=t;
      }
      anim=requestAnimationFrame(tick);
    }
    anim=requestAnimationFrame(tick);
  };
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  function draw(){
    cancelAnimationFrame(pending);
    value.textContent=slider.value;
    slider.style.setProperty('--ix-position',100*(slider.valueAsNumber-slider.min)/(slider.max-slider.min)+'%');
    pending=requestAnimationFrame(()=>{
      try{advance=galleryFrame({create,defaults:recipe,plugins},selected,canvas,frame,toneFor(selected))}
      catch{unavailable()}
    });
  }
  slider.oninput=()=>{active.nextElementSibling.href=editorLink();draw()};
  slider.onchange=()=>changed();
  function select(b,restoreValue,restoreFrame=0){
    const i=+b.dataset.i,row=data[i];
    hide();
    if(active){
      active.setAttribute('aria-pressed','false');
      active.nextElementSibling.href=rowLink(selected);
      active.tabIndex=active.nextElementSibling.tabIndex=-1;
    }
    frame=restoreFrame;
    const profile=toneProfile(i+1);
    lookPicker.replaceChildren(new Option('初期配色','-1'),...profile.looks.map(({name},n)=>new Option(lookLabels[n]+' ・ '+name,String(n))));
    lookPicker.value=String(look);
    active=b;selected=i;b.setAttribute('aria-pressed','true');
    b.tabIndex=b.nextElementSibling.tabIndex=0;
    title.replaceChildren(el('span','ix-number','図版 '+number(i)),row[1]);
    canvas.setAttribute('aria-label',row[1]);
    canvas.hidden=control.hidden=false;failure.hidden=true;
    play.hidden=!visuals[i].animated;
    explanation.textContent=row[2];
    const [name,init,min,max,step=1]=row[5];
    label.textContent=name;slider.setAttribute('aria-label',name);
    slider.min=min;slider.max=max;slider.step=step;
    slider.value=Number.isFinite(restoreValue)?restoreValue:init;
    b.nextElementSibling.href=editorLink();
    draw();
  }
  // Keep the preview within reach of the keyboard even after many pages.
  rows.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
    const row=e.target.closest('.ix-row');
    if(!row)return;
    const next={ArrowUp:row.previousElementSibling,ArrowDown:row.nextElementSibling,
      Home:rows.firstElementChild,End:rows.lastElementChild}[e.key];
    if(!next)return;
    e.preventDefault();
    const b=next.firstElementChild;
    if(active!==b){select(b);changed()}
    b.focus();
  });
  function append(to=shown+24){
    const end=Math.min(to,results.length);
    const batch=document.createDocumentFragment();
    for(;shown<end;shown++){
      const {i,reason}=results[shown],row=el('div','ix-row');
      const b=el('button','ix-select'),name=el('span','ix-name',data[i][1]);
      if(reason)name.append(el('small','',reason));
      b.dataset.i=i;b.setAttribute('aria-controls',preview.id);b.setAttribute('aria-pressed','false');
      b.append(el('span','ix-number',number(i)),name,el('span','ix-surface',visuals[i].label('surface')));
      b.onclick=()=>{if(active!==b){select(b);changed()}};
      const a=makeLink(rowLink(i),'↗','studyCard');
      a.setAttribute('aria-label',data[i][1]+'を編集する');a.title='編集画面で開く';
      a.onclick=e=>{if(!e.altKey&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&active!==b)select(b);if(active===b)a.href=editorLink()};
      a.tabIndex=b.tabIndex=-1;
      b.setAttribute('aria-keyshortcuts','ArrowUp ArrowDown Home End');
      row.append(b,a);batch.append(row);
    }
    rows.append(batch);
    more.hidden=shown>=results.length;
    more.textContent='さらに表示　'+fmt(shown)+' / '+fmt(results.length);
  }
  function links(id,title,entries){
    const box=$(id);
    box.replaceChildren();box.hidden=!entries.length;
    if(!entries.length)return;
    box.append(el('h2','',title+'　'+entries.length+'件'));
    for(const [url,text] of entries)box.append(makeLink(url,text+' ↗'));
  }
  function filter(state){
    hide();active=selected=null;
    const term=query.value.trim();
    for(const b of $('atlasModes').children)b.setAttribute('aria-pressed',String(mode===b.dataset.view));
    const {dirs,comparisons,studies}=search(term,group.value);
    results=studies;
    if(mode==='picks')results=picks.map(n=>({i:n-1}));
    if(mode==='new')results=studies.filter(({i})=>newest?batch(i)===newest:groupOf[i]===groupOf.at(-1));
    rows.replaceChildren();shown=0;
    const chips=$('activeFilters');chips.replaceChildren();
    if(term)button(chips,'「'+term+'」 ×',()=>{query.value='';update()});
    if(group.value)button(chips,groups.get(+group.value)+' ×',()=>{group.value='';update()});
    links('directionMatches','表現の方向',dirs.map(d=>['#direction-'+d.id,d.title]));
    links('comparisonMatches','関連する比較',comparisons.map(c=>['#compare-'+c.key,c.title]));
    const empty=!results.length&&!dirs.length&&!comparisons.length;
    grid.hidden=!results.length;
    count.textContent='技法名　／　'+fmt(results.length)+'点';
    $('atlasResult').textContent=empty?'該当する結果がありません。条件を外すか、別の言葉で探してください。':
      !results.length?'一致する技法はありません。関連する項目を開けます。':'';
    $('atlasReset').hidden=!empty;
    append(Math.max(24,state?.shown||0));
    if(results.length){
      const button=Number.isInteger(state?.selected)&&rows.querySelector('[data-i="'+state.selected+'"]');
      select(button||rows.querySelector('button'),button?state.value:undefined,button?state.frame:0);
      rows.scrollTop=state?.offset||0;
    }
  }
  function changed(){
    const params=new URLSearchParams();
    if(query.value)params.set('q',query.value);
    if(group.value)params.set('group',group.value);
    if(!query.value&&!group.value&&mode!=='picks')params.set('view',mode);
    if(look>=0)params.set('look',lookKeys[look]);
    remember('#browse'+(params.size?'?'+params:''));
  }
  function update(){mode='all';filter();changed()}
  function reset(view){query.value='';group.value='';mode=view;filter();changed()}
  for(const b of $('atlasModes').children)b.onclick=()=>reset(b.dataset.view);
  $('atlasReset').onclick=()=>reset('all');
  more.onclick=e=>{
    const previous=shown;
    append();
    const row=rows.children[previous];
    if(!row)return;
    select(row.firstElementChild);
    rows.scrollTop=row.offsetTop;
    if(e.detail===0)active.focus({preventScroll:true});
    changed();
  };
  query.oninput=group.onchange=update;
  return {
    hide,
    show(params,state){
      hints.open=false;
      look=lookKeys.indexOf(params.get('look'));
      query.value=(params.get('q')||'').slice(0,100);
      group.value=params.get('group')||'';
      mode=query.value||group.value?'all':['new','all'].includes(params.get('view'))?params.get('view'):'picks';
      filter(state);
    },
    state:()=>({shown,selected,frame,value:slider.valueAsNumber,offset:rows.scrollTop}),
    label(){
      if(query.value){
        const label=results.length?results.length+'件':'検索結果';
        return '「'+query.value+'」の'+label+'に戻る';
      }
      return group.value?groups.get(+group.value)+'に戻る':'技法一覧に戻る';
    }
  };
}
