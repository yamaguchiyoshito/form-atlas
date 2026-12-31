import { galleryFrame } from './preview.js';
import { setupGallery } from './gallery.js';
import { setupDirectionBrowser } from './direction-browser.js';
import { studyNotes } from './observations.js?v=vg1';
import { directions } from './directions.js?v=vg1';
import { setupComparisons } from './comparisons.js?v=atlas-ia2';
import { studyLink, parseStudyLink } from './recipes.js';
import { paletteNames } from './palettes.js';
import { setupSaved } from './saved.js';
import { setupBrowse } from './browse.js?v=vg1';
import { setupStudioUI } from './studio-ui.js?v=vg1';

// All views share the same public, one-based study numbers.
export function setupAtlasHome({$,data,groupOf,plugins,choose,defaults,create,pauseCut,paletteCount,renderRecipe,applyRecipe,captureRecipe}){
  const home=()=>!$('atlasHome').hidden;
  const groups=new Map([...$('group').options].map(o=>[+o.value,o.textContent.split('　').slice(1).join('　')]));
  const related=data.map(()=>[]);
  for(const d of directions)for(const {n,note} of d.studies)related[n-1].push({d,note});
  const directionLink=d=>'#direction-'+d.id;
  const link=i=>'#study-'+(i+1);
  const readRecipe=hash=>parseStudyLink(hash,data,paletteCount);
  function node(tag,text,cls){
    const el=document.createElement(tag);
    if(text!==undefined)el.textContent=text;
    if(cls)el.className=cls;
    return el;
  }
  function makeLink(hash,text,cls){
    const a=node('a',text,cls);a.href=hash;
    return a;
  }
  const brand=$('logo').cloneNode(true);brand.removeAttribute('id');brand.setAttribute('aria-hidden','true');
  $('atlasMark').append(brand);
  $('allStudies').textContent=data.length.toLocaleString('ja-JP')+'技法を探す →';
  const comparison=setupComparisons({root:$('atlasCompare'),render:renderRecipe,open:r=>go(studyLink(r),document.activeElement)});
  const cases=comparison.cases;
  const findComparison=d=>cases.find(c=>c.direction===d.id);

  // Cards with two or three images use independent preview slots. Defer drawing
  // until a slot enters the viewport, including on the dedicated list pages.
  const waiting=new Set();
  let drawing=false;
  function schedule(){
    if(home()&&!drawing&&waiting.size){drawing=true;requestAnimationFrame(paintNext)}
  }
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      if(isIntersecting&&target.isConnected)waiting.add(target);
      else waiting.delete(target);
    }
    schedule();
  },{rootMargin:'150px'});
  function paintNext(){
    drawing=false;
    if(!home()||!waiting.size)return;
    const card=waiting.values().next().value;
    waiting.delete(card);
    if(card.isConnected&&card.getClientRects().length){
      observer.unobserve(card);
      const i=+card.dataset.index,c=card.querySelector('canvas'),g=c.getContext('2d');
      if(card.recipe){
        const off=node('canvas');off.width=900;off.height=540;
        renderRecipe(off,card.recipe);
        g.drawImage(off,0,0,c.width,c.height);
      }else if(related[i].length){
        galleryFrame({create,defaults,plugins},i,c);
      }else if(plugins.has(i)){
        g.setTransform(c.width/900,0,0,c.height/540,0,0);
        create(i,defaults(i),g,false,plugins.get(i)?.webgl ? .36 : undefined);
      }else if(i<300){
        const item=$('list').children[i];
        item.preview?.();
        g.drawImage(item.querySelector('canvas'),0,0,c.width,c.height);
      }else{
        const img=new Image();
        img.onload=()=>g.drawImage(img,0,0,c.width,c.height);
        img.src=artThumbs[i-300];
      }
    }
    schedule();
  }
  function preview(a,i,recipe){
    a.dataset.index=i;a.recipe=recipe;
    const canvas=a.querySelector('canvas');
    const full=recipe||plugins.has(i)||related[i].length;
    canvas.width=full?480:330;canvas.height=full?288:100;
    observer.observe(a);
  }
  function clearCards(root){
    for(const card of root.querySelectorAll('[data-index]')){observer.unobserve(card);waiting.delete(card)}
    root.replaceChildren();
  }
  function tile(n,recipe,caption){
    const slot=node('div'),canvas=node('canvas');
    canvas.setAttribute('aria-hidden','true');slot.append(canvas);
    if(caption)slot.append(node('span',caption));
    preview(slot,n-1,recipe);return slot;
  }
  function makeStudy(i,note){
    const a=makeLink(link(i),undefined,'studyCard');
    const canvas=node('canvas');canvas.setAttribute('aria-hidden','true');
    const title=node('div');
    title.append(node('b',String(i+1).padStart(3,'0')),node('strong',data[i][1]),node('span','↗'));
    a.append(canvas,title,node('small',note||groups.get(groupOf[i])));
    preview(a,i);return a;
  }
  const featureQuestions=new Map([
    [1753,'一粒が通った跡を、次の粒が選ぶ。記憶を消すと、道は残るか。'],
    [1765,'追いかける波と、逃げる波。二つの輪は、どこまで近づくか。'],
    [714,'山と山の間を霧が流れる。尾根が減っても、奥行きは残るか。'],
    [733,'砂鉄の筋が磁石を囲む。数を減らしても、見えない力をたどれるか。'],
    [1681,'登り続けた先が出発点。どの角から、つじつまが合わなくなるか。'],
    [541,'夜の街を走る車の光。何秒分を重ねると、道路が浮かび上がるか。'],
    [834,'器の割れ目を光が走る。破片の数を変えると、線はどこへ向かうか。'],
    [817,'細い針の奥にある小さな殻。針を減らすと、どんな模様が見えるか。'],
    [1708,'陶片の輪郭が粒に変わる。どの瞬間まで器に見えるか。'],
    [757,'雲が丸窓の月を横切る。何本の線で空気の厚みを描けるか。'],
    [457,'歯車の上で回る点。取り付ける位置で、軌跡はどう変わるか。'],
    [505,'光の輪が通り過ぎた跡。どれだけ重ねると、線が面に見えるか。'],
    [1754,'混んだ道を粒が避け始める。脇道が生まれるのはいつか。']
  ]);
  const featured=[...featureQuestions.keys()];
  let slot=0,scene,visible=true,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const feature=$('featureCanvas'),ctx=feature.getContext('2d');
  function setFeature(index){
    slot=(index+featured.length)%featured.length;
    const n=featured[slot],i=n-1,c=cases.find(item=>item.numbers.includes(n));
    $('featureLabel').textContent=String(n).padStart(3,'0')+'　'+data[i][1];
    $('featureLabel').href=$('featureOpen').href=link(i);
    $('featureOpen').textContent=data[i][5][0]+'を変える ↗';
    $('featureQuestion').textContent=featureQuestions.get(n);
    $('featureCompare').hidden=!c;
    if(c){$('featureCompare').href='#compare-'+c.key;$('featureCompare').textContent='反対の規則と見比べる →'}
    scene=create(i,defaults(i),ctx);
  }
  function playback(){
    $('featurePause').textContent=paused?'▶':'Ⅱ';
    $('featurePause').setAttribute('aria-label',paused?'再生':'一時停止');
  }
  new IntersectionObserver(([e])=>{visible=e.isIntersecting}).observe(feature);
  $('featureNext').onclick=()=>setFeature(slot+1);
  $('featurePrev').onclick=()=>setFeature(slot-1);
  $('featurePause').onclick=()=>{paused=!paused;playback()};
  $('atlasRandom').onclick=()=>go(link(Math.floor(Math.random()*data.length)),$('atlasRandom'));
  playback();

  for(const [idx,d] of directions.entries()){
    const a=makeLink(directionLink(d)),images=node('div',undefined,'triptych');
    for(const n of [d.studies[0].n,...d.samples])images.append(tile(n));
    const count=d.category+'　作例'+d.studies.length+'点'+(findComparison(d)?' ・ 比較1件':'');
    a.append(images,node('small',String(idx+1).padStart(2,'0')+' / '+d.name),node('strong',d.title),node('p',d.blurb),node('span',count+'　↗','meta'));
    $('directionGrid').append(a);
  }
  for(const [idx,c] of cases.entries()){
    const a=makeLink('#compare-'+c.key),images=node('div',undefined,'pairedExamples');
    c.covers.forEach((r,i)=>images.append(tile(r.n,r,c.coverLabels[i])));
    a.append(images,node('small','0'+(idx+1)+' / '+c.short),node('strong',c.title),node('p',c.summary),node('span','比較を試す　↗','meta'));
    $('comparisonGrid').append(a);
  }
  for(const n of [817,834,757,457])$('pickGrid').append(makeStudy(n-1));
  const directionBrowser=setupDirectionBrowser({$,directions,node,makeLink,remember});
  function showDirection(d){
    const detail=$('directionDetail'),groupsRoot=$('directionGroups'),next=$('directionNext');
    const back=makeLink('#directions','← 方向一覧');
    if(['browse','directions','landing','gallery'].includes(origin?.page))backLink(back);
    detail.replaceChildren(back,node('div','ART DIRECTION　/　'+d.name.toUpperCase(),'atlasKicker'),
      node('h1',d.title),node('p',d.intent),node('div',d.review,'directionReview'));
    directionBrowser.reference(d);
    clearCards(groupsRoot);
    const c=findComparison(d);
    for(const [idx,part] of d.sections.entries()){
      const area=node('div',undefined,'methodGroup'),head=node('div',undefined,'methodTitle');
      head.append(node('b',String(idx+1).padStart(2,'0')),node('h2',part.title));
      if(c&&c.numbers.every(n=>part.numbers.includes(n))){
        head.append(makeLink('#compare-'+c.key,'見比べる　'+c.title+' ↗','comparisonCTA'));
      }
      const cards=node('div',undefined,'studyGrid');
      cards.dataset.count=part.numbers.length;
      for(const n of part.numbers){
        const card=makeStudy(n-1,d.studies.find(s=>s.n===n).note);
        if(n===d.studies[0].n)card.prepend(node('em','まずはこの一作'));
        cards.append(card);
      }
      area.append(head,cards);groupsRoot.append(area);
    }
    next.replaceChildren(node('h2','別の表現へ'));
    for(const {id,reason} of d.related){
      const dest=directions.find(item=>item.id===id),a=makeLink(directionLink(dest));
      a.append(node('span',reason),node('strong',dest.title+' →'));next.append(a);
    }
    next.append(makeLink('#directions','全48方向を見る →','pageLink'));
  }

  const saved=setupSaved({root:$('atlasSaved'),data,groupOf,groups,related,studyNotes,readRecipe,studyLink,preview,paletteNames,renderRecipe,clearCards});
  const browse=setupBrowse({$,data,groups,groupOf,plugins,related,directions,studyNotes,cases,makeStudy,clearCards,makeLink,featured,remember});
  const gallery=setupGallery({$,data,groups,groupOf,plugins,create,defaults,related,studyNotes,directions,node,makeLink,remember,backLink});
  const studio=setupStudioUI({$,visuals:gallery.index,related,studyNotes,data,cases,makeLink,saved,captureRecipe,studyLink,readRecipe});
  const toggle=$('navToggle'),nav=$('exploreNav');
  function menu(open){
    toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('opened',open);
  }
  toggle.onclick=()=>menu(toggle.getAttribute('aria-expanded')!=='true');
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&nav.classList.contains('opened')){menu(false);toggle.focus()}
  });

  // Store where the user actually came from on each individual history entry.
  // Inputs belong to each list, never to the next screen or other tabs.
  history.scrollRestoration='manual';
  let routing=false,origin=null,current='landing',currentName='';
  function snapshot(){
    if(current==='gallery')return gallery.state();
    if(current==='browse')return browse.state();
    if(current==='saved')return saved.state();
    if(current==='landing')return {slot};
    return {};
  }
  function remember(hash,focus){
    const state={...history.state,origin,view:snapshot(),scroll:window.scrollY};
    if(focus){
      state.focusKey=focus.dataset.restoreKey||focus.id||focus.getAttribute('href');
      state.top=focus.getBoundingClientRect().top;
    }else{delete state.focusKey;delete state.top}
    history.replaceState(state,'',hash||location.href);
  }
  function go(hash,focus,replace=false){
    if(hash===location.hash){window.scrollTo(0,0);return}
    const from={hash:location.hash||'#home',page:current,label:current==='browse'?browse.label():currentName};
    remember(null,focus);
    if(replace)history.replaceState({origin},'',hash);
    else history.pushState({origin:from},'',hash);
    route();
  }
  function backLink(el){
    if(!origin)return;
    el.href=origin.hash;el.textContent='← '+origin.label;el.dataset.atlasBack='';
  }
  document.addEventListener('click',e=>{
    if(!toggle.contains(e.target))menu(false);
    const a=e.target.closest('a[href^="#"]');
    if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0||a.target)return;
    e.preventDefault();
    if(a.hasAttribute('data-atlas-back')&&origin)history.back();
    else go(a.hash,a,a.hasAttribute('data-sibling'));
  });
  function restorePosition(state){
    const target=state?.focusKey&&[...document.querySelectorAll('a[href],button[id]')].find(el=>
      el.getClientRects().length&&(el.dataset.restoreKey||el.id||el.getAttribute('href'))===state.focusKey);
    const y=target?target.getBoundingClientRect().top+window.scrollY-state.top:state?.scroll||0;
    window.scrollTo(0,Math.max(0,y));
    if(target)target.focus({preventScroll:true});
  }
  function route(){
    const state=history.state;
    origin=state?.origin||null;
    const [path,params]=location.hash.split('?');
    const match=path.match(/^#study-(\d+)$/);
    const id=path==='#lab'?groupOf.at(-1):match?Number(match[1])-1:-1;
    const c=cases.find(item=>path==='#compare-'+item.key);
    const d=directions.find(item=>path===directionLink(item));
    current=id>=0&&id<data.length?'studio':c?'compare':d?'direction':
      ({'#gallery':'gallery','#browse':'browse','#saved':'saved','#comparisons':'comparisons','#directions':'directions'})[path]||'landing';
    const landing=current==='landing',reading=current==='direction';
    const names={gallery:'ギャラリー',browse:'技法を探す',saved:'保存した設定',comparisons:'比較一覧',directions:'表現の方向一覧',
      direction:d?.title,compare:c?.title,landing:'トップ',studio:data[id]?.[1]};
    const returnName=current==='compare'?'比較':d?'「'+d.title+'」':names[current];
    currentName=returnName+'に戻る';
    if(!$('atlasStudio').hidden)pauseCut();
    gallery.hide();saved.hide();comparison.hide();studio.close();menu(false);
    $('atlasStudio').hidden=current!=='studio';
    $('atlasHome').hidden=['compare','studio'].includes(current);
    $('atlasCompare').hidden=!c;
    $('atlasHome').dataset.page=current;
    $('atlasLanding').hidden=$('homePicks').hidden=!landing;
    $('directionsSection').hidden=!(landing||current==='directions');
    $('comparisonsSection').hidden=!(landing||current==='comparisons');
    $('directionPage').hidden=!reading;
    $('atlasGallery').hidden=current!=='gallery';
    $('atlasSaved').hidden=current!=='saved';
    $('browseSection').hidden=current!=='browse';
    for(const a of document.querySelectorAll('.atlasBar a')){
      if(a.hash===(reading?'#directions':path))a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    }
    for(const a of document.querySelectorAll('#directionsSection .pageLink,#comparisonsSection .pageLink'))a.hidden=!landing;
    if(landing||current==='directions')directionBrowser.show(landing,new URLSearchParams(params));
    document.title=landing?'Form Atlas — 形の生まれ方と、見せ方の図鑑':names[current]+' — Form Atlas';
    if(current==='studio'){
      const recipe=readRecipe(location.hash);
      const back=document.querySelector('.atlasBack');
      delete back.dataset.atlasBack;back.href='#browse';back.textContent='← 技法一覧へ';
      if(origin&&origin.page!=='studio')backLink(back);
      routing=true;
      try{if(recipe)applyRecipe(recipe);else choose(id)}finally{routing=false}
      if(!recipe&&location.hash.includes('?'))$('recipeStatus').textContent='設定を読み込めなかったため、技法のみを開きました。';
    }else if(c){
      comparison.show(c.key);
      if(origin&&['browse','direction','comparisons','landing'].includes(origin.page))backLink($('atlasCompare').querySelector('.cp-back'));
    }else if(d)showDirection(d);
    else if(current==='gallery')gallery.show(new URLSearchParams(params),state?.view,origin);
    else if(current==='browse')browse.show(new URLSearchParams(params),state?.view);
    else if(current==='saved')saved.show(state?.view);
    else if(landing&&(!scene||Number.isInteger(state?.view?.slot)&&slot!==state.view.slot))setFeature(state?.view?.slot||0);
    schedule();restorePosition(state);
  }
  window.addEventListener('hashchange',route);
  return {route,draw(){if(current==='landing'&&visible&&!paused)scene?.advance()},selected(i){
    if($('atlasStudio').hidden)return;
    if(!routing&&location.hash.split('?')[0]!==link(i))history.replaceState({origin},'',link(i));
    studio.selected(i,origin);
    document.title=data[i][1]+' — Form Atlas';
  }};
}
