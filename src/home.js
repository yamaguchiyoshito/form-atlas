import { studyNotes } from './observations.js';
import { directions } from './directions.js';
import { setupComparisons } from './comparisons.js';
import { studyLink, parseStudyLink } from './recipes.js';
// The library and the editor share a single catalog. Public study numbers are 1-based.
export function setupAtlasHome({$,data,groupOf,plugins,choose,defaults,create,pauseCut,paletteCount,renderRecipe,applyRecipe,captureRecipe}){
  const home=()=>!$('atlasHome').hidden;
  const groups=new Map([...$('group').options].map(o=>[+o.value,o.textContent.split('　').slice(1).join('　')]));
  const all=data.map((_,i)=>i),last=groupOf.at(-1),batchOf=i=>plugins.get(i)?.release??plugins.get(i)?.webglBatch,latestBatch=batchOf(data.length-1);
  const featured=[1753,1765,714,733,1681,541,834,817,1708,757,457,505,1729,1693,1249,1021,601].map(n=>n-1);
  const picks=[...new Set([109,733,269,834,119,1708,169,505,290,1754,457,1,
    36,49,85,613,123,175,229,1081,302,395,451,1297,
    ...directions.flatMap(d=>d.studies.map(s=>s.n)),...featured.map(i=>i+1)])].map(n=>n-1);
  const label=i=>String(i+1).padStart(3,'0');
  const link=i=>'#study-'+(i+1);
  const grid=$('atlasGrid'),query=$('atlasQuery'),group=$('atlasGroup');
  const normalize=s=>s.normalize('NFKC').toLowerCase().trim();
  const directionLink=d=>'#direction-'+d.id;
  const directionWords=d=>normalize([d.name,d.title,d.intent,d.review,...d.keywords].join(' '));
  const related=data.map(()=>[]);
  for(const d of directions)for(const {n,note} of d.studies)related[n-1].push({d,note});
  const searchData=data.map((row,i)=>normalize([row[0],row[1],row[2],groups.get(groupOf[i]),
    ...Object.values(studyNotes[i+1]||{}),...related[i].map(({d,note})=>directionWords(d)+' '+note)].join(' ')));
  const comparison=setupComparisons({root:$('atlasCompare'),render:renderRecipe,open:r=>{location.hash=studyLink(r)}});
  const findComparison=d=>comparison.cases.find(c=>c.direction===d.id);
  const readRecipe=hash=>parseStudyLink(hash,data,paletteCount);
  const storageKey='form-atlas.saved.v1';
  let saved=[],activeDirection,context='',routing=false;
  try{
    const items=JSON.parse(localStorage.getItem(storageKey));
    if(Array.isArray(items))saved=items.map(readRecipe).filter(Boolean);
  }catch{}
  function saveItems(items){
    try{
      localStorage.setItem(storageKey,JSON.stringify(items.map(studyLink)));
      saved=items;
      return true;
    }catch{return false}
  }
  function actionLink(hash,text){
    const a=document.createElement('a');
    a.href=hash;a.textContent=text;
    return a;
  }
  const mark=$('logo').cloneNode(true);mark.removeAttribute('id');mark.setAttribute('aria-hidden','true');
  $('atlasMark').append(mark);
  $('atlasStats').textContent=groups.size+' グループ  /  '+data.length+' 技法';
  for(const [first,name] of groups)group.add(new Option(name,String(first)));
  let mode='picks',results=[],shown=0,slot=0,scene,visible=true,scroll=0,focusFrom=null;
  let paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const feature=$('featureCanvas'),ctx=feature.getContext('2d');
  function setFeature(index){
    slot=(index+featured.length)%featured.length;
    const i=featured[slot];
    $('featureLabel').textContent=label(i)+'　'+data[i][1];
    $('featureLabel').href=$('featureOpen').href=link(i);
    scene=create(i,defaults(i),ctx,false,plugins.get(i)?.webgl ? .62 : undefined);
  }
  function playback(){
    $('featurePause').textContent=paused?'▶':'Ⅱ';
    $('featurePause').setAttribute('aria-label',paused?'再生':'一時停止');
  }
  new IntersectionObserver(([e])=>{visible=e.isIntersecting}).observe(feature);
  $('featureNext').onclick=()=>setFeature(slot+1);
  $('featurePrev').onclick=()=>setFeature(slot-1);
  $('featurePause').onclick=()=>{paused=!paused;playback()};
  $('atlasRandom').onclick=()=>{location.hash=link(Math.floor(Math.random()*data.length))};
  playback();

  // Only draw visible cards. Legacy renderers use the same thumbnail as the editor.
  const waiting=new Set();
  let drawing=false;
  function paintNext(){
    drawing=false;
    if(!home()||!waiting.size)return;
    const card=waiting.values().next().value;
    waiting.delete(card);
    if(card.isConnected&&!card.getClientRects().length)observer.observe(card);
    else if(card.isConnected){
      const i=+card.dataset.index,c=card.querySelector('canvas'),g=c.getContext('2d');
      if(card.recipe||(!plugins.has(i)&&i<300&&related[i].length)){
        const off=document.createElement('canvas');
        off.width=900;off.height=540;
        const config=defaults(i);
        renderRecipe(off,card.recipe||{n:i+1,values:config.v,color:config.color,seed:config.seed});
        g.drawImage(off,0,0,c.width,c.height);
      }else if(plugins.has(i)){
        g.scale(c.width/900,c.height/540);
        create(i,defaults(i),g,false,plugins.get(i)?.webgl ? .36 : undefined);
      }else{
        if(i<300){
          const item=$('list').children[i];
          item.preview?.();
          g.drawImage(item.querySelector('canvas'),0,0,c.width,c.height);
        }else{
          const img=new Image();
          img.onload=()=>g.drawImage(img,0,0,c.width,c.height);
          img.src=artThumbs[i-300];
        }
      }
    }
    schedule();
  }
  function schedule(){
    if(home()&&!drawing&&waiting.size){drawing=true;requestAnimationFrame(paintNext)}
  }
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){
      observer.unobserve(entry.target);waiting.add(entry.target);
    }
    schedule();
  },{rootMargin:'180px'});
  function preview(a,i,recipe){
    a.dataset.index=i;
    a.recipe=recipe;
    const canvas=a.querySelector('canvas');
    const full=recipe||plugins.has(i)||related[i].length;
    canvas.width=full?480:330;
    canvas.height=full?288:100;
    observer.observe(a);
  }
  for(const [index,d] of directions.entries()){
    const a=document.createElement('a');
    a.href=directionLink(d);
    a.innerHTML='<canvas aria-hidden="true"></canvas><small></small><strong></strong>';
    a.querySelector('small').textContent=String(index+1).padStart(2,'0')+'  /  '+d.name;
    a.querySelector('strong').textContent=d.title;
    a.hidden=index>=4;
    $('directionGrid').append(a);
    preview(a,d.studies[0].n-1);
  }
  const expand=$('expandDirections');
  function expandDirections(yes){
    expand.setAttribute('aria-expanded',String(yes));
    expand.textContent=yes?'4つに戻す':'全'+directions.length+'方向を見る ＋';
    [...$('directionGrid').children].forEach((a,i)=>a.hidden=!yes&&i>=4);
  }
  expand.onclick=()=>expandDirections(expand.getAttribute('aria-expanded')!=='true');
  expandDirections(false);
  for(const [index,c] of comparison.cases.entries()){
    const a=document.createElement('a');
    a.href='#compare-'+c.key;
    a.innerHTML='<canvas aria-hidden="true"></canvas><div><small></small><strong></strong></div><span>↗</span>';
    a.querySelector('small').textContent='0'+(index+1)+'  /  '+c.short;
    a.querySelector('strong').textContent=c.title;
    $('comparisonGrid').append(a);
    preview(a,c.cover.n-1,c.cover);
  }
  function showDirection(d){
    activeDirection=d;
    $('atlasLanding').hidden=!!d;
    $('directionDetail').hidden=$('directionNext').hidden=!d;
    $('browse').classList.toggle('inDirection',!!d);
    if(!d)return;
    const detail=$('directionDetail'),index=directions.indexOf(d);
    detail.innerHTML='<a href="#directions">← 方向一覧</a><div class="atlasKicker"></div><h1></h1><p></p><div class="directionReview"></div>';
    detail.querySelector('.atlasKicker').textContent='ART DIRECTION  /  '+d.name.toUpperCase();
    detail.querySelector('h1').textContent=d.title;
    detail.querySelector('p').textContent=d.intent;
    detail.querySelector('.directionReview').textContent=d.review;
    const c=findComparison(d);
    if(c)detail.append(actionLink('#compare-'+c.key,'見比べる　'+c.title+' ↗'));
    const next=directions[(index+1)%directions.length];
    $('directionNext').replaceChildren(actionLink('#directions','← 方向一覧'),actionLink(directionLink(next),'次の方向　'+next.title+' →'));
    reset('direction');
  }
  function append(){
    const end=Math.min(results.length,shown+24);
    for(;shown<end;shown++){
      const i=results[shown],a=document.createElement('a'),item=mode==='saved'?saved[shown]:null;
      a.href=item?studyLink(item):link(i);
      a.innerHTML='<canvas aria-hidden="true"></canvas><div><b></b><strong></strong><span>↗</span></div><small></small>';
      a.querySelector('b').textContent=label(i);
      a.querySelector('strong').textContent=data[i][1];
      a.querySelector('small').textContent=activeDirection?activeDirection.studies[shown].note:groups.get(groupOf[i]);
      if(item){
        const frame=document.createElement('div'),remove=document.createElement('button');
        frame.className='savedStudy';
        a.querySelector('small').textContent='SEED '+item.seed+'　/　'+item.values.join(' · ')+(item.frame?'　/　F '+item.frame:'')+(item.trace?'　/　'+Math.round(item.traceFraction*100)+'%':'');
        remove.textContent='保存を解除';
        remove.onclick=()=>{
          if(saveItems(saved.filter(r=>r!==item)))filter();
          else $('atlasResult').textContent='このブラウザの保存内容を変更できません。';
        };
        frame.append(a,remove);grid.append(frame);
      }else grid.append(a);
      preview(a,i,item);
    }
    $('atlasMore').hidden=shown>=results.length;
    $('atlasMore').textContent='さらに表示　'+shown+' / '+results.length;
  }
  function filter(){
    const term=normalize(query.value),words=term.split(/\s+/);
    for(const button of $('atlasModes').children)button.setAttribute('aria-pressed',String(mode===button.dataset.view));
    const matches=$('directionMatches');
    matches.replaceChildren();
    if(term&&mode==='all'&&!group.value){
      for(const d of directions)if(words.every(w=>directionWords(d).includes(w))){
        matches.append(actionLink(directionLink(d),d.title+' ↗'));
      }
    }
    matches.hidden=!matches.childElementCount;
    if(activeDirection)results=activeDirection.studies.map(s=>s.n-1);
    else if(mode==='saved')results=saved.map(r=>r.n-1);
    else results=(mode==='picks'?picks:all).filter(i=>{
      if(mode==='new'&&!(latestBatch?batchOf(i)===latestBatch:groupOf[i]===last))return false;
      if(group.value!==''&&groupOf[i]!==+group.value)return false;
      if(/^#?\d+$/.test(term))return i+1===Number(term.replace('#',''));
      return words.every(w=>searchData[i].includes(w));
    });
    for(const card of grid.querySelectorAll('a')){observer.unobserve(card);waiting.delete(card)}
    grid.replaceChildren();shown=0;
    $('atlasResult').textContent=mode==='saved'?(saved.length?'このブラウザに保存した設定　'+saved.length+' 件':'編集画面の「設定を保存」で、ここに作例を残せます。'):
      results.length?(term||group.value!==''?results.length+' 件':''):'該当する技法がありません';
    $('atlasReset').hidden=!!results.length||mode==='saved';
    append();
  }
  function reset(view){mode=view;query.value='';group.value='';filter()}
  function leaveSaved(){
    if(location.hash==='#saved')history.replaceState(null,'','#browse');
  }
  for(const button of $('atlasModes').children)button.onclick=()=>{
    const view=button.dataset.view;
    if(view==='saved'&&location.hash!=='#saved'){location.hash='#saved';return}
    if(view!=='saved')leaveSaved();
    reset(view);
  };
  $('atlasReset').onclick=()=>reset('all');
  $('atlasMore').onclick=append;
  query.oninput=group.onchange=()=>{leaveSaved();mode='all';filter()};
  filter();

  // Save each variation independently. Links never contain user-provided images, text or strokes.
  const status=$('recipeStatus'),urlField=$('recipeUrl');
  const settingNote='パラメータ・配色・シードを保存します。入力素材、手描きの線、操作履歴は含みません。';
  $('saveRecipe').title=$('copyRecipe').title=settingNote;
  $('saveRecipe').onclick=()=>{
    const r=captureRecipe(),hash=studyLink(r);
    const list=[r,...saved.filter(item=>studyLink(item)!==hash)];
    status.textContent=readRecipe(hash)&&saveItems(list)?'このブラウザに設定を保存しました。入力素材・操作履歴は含みません。':'設定を保存できませんでした。';
    urlField.hidden=true;
  };
  $('copyRecipe').onclick=async()=>{
    const hash=studyLink(captureRecipe()),url=new URL(hash,location.href).href;
    if(!readRecipe(hash)){status.textContent='現在の設定をリンクにできません。';return}
    try{
      await navigator.clipboard.writeText(url);urlField.hidden=true;
      status.textContent='設定リンクをコピーしました。入力素材・操作履歴は含みません。';
    }catch{
      urlField.value=url;urlField.hidden=false;urlField.focus();urlField.select();
      status.textContent='下のリンクをコピーしてください。入力素材・操作履歴は含みません。';
    }
  };
  function studioLinks(i){
    const reading=$('studyReading'),note=studyNotes[i+1];
    reading.hidden=!note;
    if(note){
      const list=reading.querySelector('dl');
      list.replaceChildren();
      for(const [label,key] of [['様式','style'],['原理','principle'],['構図','composition']]){
        const term=document.createElement('dt'),description=document.createElement('dd');
        term.textContent=label;description.textContent=note[key];list.append(term,description);
      }
    }
    const links=$('studyContext');
    links.replaceChildren();
    const c=comparison.cases.find(item=>item.numbers.includes(i+1));
    if(context.startsWith('#compare-'))links.append(actionLink(context,'← 比較に戻る'));
    else if(context==='#saved')links.append(actionLink(context,'← 保存済みに戻る'));
    else if(c)links.append(actionLink('#compare-'+c.key,c.short+'を見比べる ↗'));
    for(const {d} of related[i])links.append(actionLink(directionLink(d),d.title+' ↗'));
    const collection=related[i].find(({d})=>directionLink(d)===context)||related[i][0];
    if(collection){
      const examples=collection.d.studies,index=examples.findIndex(item=>item.n===i+1);
      const next=examples[(index+1)%examples.length].n-1;
      links.append(actionLink(link(next),'同じ意図の次の作例　'+data[next][1]+' →'));
    }
    if(!links.childElementCount)links.append(actionLink('#directions','表現の意図から探す ↗'));
  }
  history.scrollRestoration='manual';
  let fromHeader=false,lastHomePath='';
  $('atlasStudio').querySelectorAll('header a').forEach(a=>a.addEventListener('click',ev=>{
    if(!ev.metaKey&&!ev.ctrlKey&&!ev.shiftKey)fromHeader=true;
  }));
  function route(event){
    const path=location.hash.split('?')[0];
    const match=path.match(/^#study-(\d+)$/);
    const id=path==='#lab'?last:match?Number(match[1])-1:-1;
    const c=comparison.cases.find(item=>path==='#compare-'+item.key);
    const d=directions.find(item=>path===directionLink(item));
    const previous=event?new URL(event.oldURL).hash:'';
    const returning=!home();
    if(returning)pauseCut();
    comparison.hide();
    $('atlasCompare').hidden=!c;
    if(id>=0&&id<data.length){
      if(home()){scroll=window.scrollY;focusFrom=document.activeElement;lastHomePath=previous}
      if(!previous.startsWith('#study-'))context=previous;
      $('atlasHome').hidden=true;$('atlasStudio').hidden=false;
      const recipe=readRecipe(location.hash);
      routing=true;
      try{if(recipe)applyRecipe(recipe);else choose(id)}finally{routing=false}
      if(!recipe&&location.hash.includes('?'))status.textContent='設定を読み込めなかったため、技法のみを開きました。';
      window.scrollTo(0,0);
    }else if(c){
      $('atlasHome').hidden=true;$('atlasStudio').hidden=true;
      document.title=c.title+' — Form Atlas';
      comparison.show(c.key);
      window.scrollTo(0,0);
    }else{
      const returnToGrid=returning&&!fromHeader&&focusFrom&&path===lastHomePath&&previous.startsWith('#study-');
      $('atlasStudio').hidden=true;$('atlasHome').hidden=false;
      document.title=d?d.title+' — Form Atlas':'Form Atlas — 生成表現の実験室';
      if(activeDirection!==d){
        const was=activeDirection;
        showDirection(d);
        if(was&&!d)reset('picks');
      }
      if(!d){
        if(!scene)setFeature(0);
        if(path==='#saved')reset('saved');
        else if(mode==='saved')reset('picks');
      }
      schedule();
      if(returnToGrid&&focusFrom.isConnected&&focusFrom!==document.body&&focusFrom.getClientRects().length){
        window.scrollTo(0,scroll);focusFrom.focus({preventScroll:true});
      }else if(['#browse','#directions','#comparisons','#saved'].includes(path)){
        $(path==='#saved'?'browse':path.slice(1)).scrollIntoView();
      }else window.scrollTo(0,0);
      fromHeader=false;
    }
  }
  window.addEventListener('hashchange',route);
  return {route,draw(){if(home()&&visible&&!paused)scene?.advance()},selected(i){
    if($('atlasStudio').hidden)return;
    status.textContent='';urlField.hidden=true;
    if(!routing&&location.hash.split('?')[0]!==link(i))history.replaceState(null,'',link(i));
    studioLinks(i);
    document.title=data[i][1]+' — Form Atlas';
  }};
}
