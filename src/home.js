import { setupPlates } from './plates.js?v=tone1';
import { galleryFrame } from './preview.js?v=tone1';
import { setupGallery } from './gallery.js?v=tone1';
import { setupDirectionBrowser } from './direction-browser.js?v=paper1';
import { studyNotes } from './observations.js?v=vg1';
import { directions } from './directions.js?v=vg1';
import { setupComparisons } from './comparisons.js?v=paper1';
import { studyLink, parseStudyLink } from './recipes.js?v=tone1';
import { toneProfile, directionLook, directionText } from './tone-profiles.js';
import { paletteNames } from './palettes.js';
import { setupSaved } from './saved.js?v=tone1';
import { setupBrowse } from './browse.js?v=tone1';
import { setupStudioUI } from './studio-ui.js?v=tone1';

// All views share the same public, one-based study numbers.
export function setupAtlasHome({$,data,groupOf,plugins,choose,defaults,create,pauseCut,paletteCount,renderRecipe,applyRecipe,captureRecipe,colorApi}){
  const home=()=>!$('atlasHome').hidden;
  const groups=new Map([...$('group').options].map(o=>[+o.value,o.textContent.split('　').slice(1).join('　')]));
  const related=data.map(()=>[]);
  for(const d of directions)for(const {n,note} of d.studies)related[n-1].push({d,note});
  const directionLink=d=>'#direction-'+d.id;
  const lookKeys=['light','dark','accent'],lookLabels=['明るい地','暗い地','差し色'];
  function lookRecipe(n,look){
    if(look<0)return {href:'#study-'+n,tone:null};
    const {v:values,color,seed}=defaults(n-1);
    const tone={...toneProfile(n).looks[look],look};
    return {href:studyLink({n,values,color,seed,tone}),tone};
  }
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

  // Paint each study only when its plate enters the viewport.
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
        galleryFrame({create,defaults,plugins},i,c,0,card.studyTone);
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
  const plates=setupPlates({$,data,groups,groupOf,related,create,defaults,studyLink,cases,node,makeLink});
  const featured=plates.featured;
  $('atlasRandom').onclick=()=>go(link(Math.floor(Math.random()*data.length)),$('atlasRandom'));

  for(const [idx,d] of directions.entries()){
    const a=makeLink(directionLink(d)),label=node('div',undefined,'directionName');
    label.append(node('small',String(idx+1).padStart(2,'0')),node('strong',d.title));
    const art=tile(d.studies[0].n);art.classList.add('directionPlate');
    a.append(art,label,node('span',d.category+'　／　'+d.name,'directionType'),node('p',d.blurb));
    $('directionGrid').append(a);
  }
  for(const [idx,c] of cases.entries()){
    const a=makeLink('#compare-'+c.key),images=node('div',undefined,'pairedExamples');
    a.dataset.case=c.key;
    c.covers.forEach((r,i)=>images.append(tile(r.n,r,c.coverLabels[i])));
    a.append(images,node('small','0'+(idx+1)+' / '+c.short),node('strong',c.title),node('p',c.summary),node('span','比較を試す　↗','meta'));
    $('comparisonGrid').append(a);
  }
  for(const n of [834,757,457,1753])$('pickGrid').append(makeStudy(n-1));
  const directionBrowser=setupDirectionBrowser({$,directions,node,makeLink,remember});
  function showDirection(d,state,params){
    const detail=$('directionDetail'),groupsRoot=$('directionGroups'),next=$('directionNext');
    const back=makeLink('#directions','← 方向一覧');
    if(['browse','directions','landing','gallery'].includes(origin?.page))backLink(back);
    const title=node('div',undefined,'directionIntro');
    title.append(node('h1',d.title),node('p',d.review,'directionReview'));
    const no=String(directions.indexOf(d)+1).padStart(2,'0');
    detail.replaceChildren(back,node('span',d.category+'　/　'+no+'　'+d.name,'directionNo'),title,node('p',d.intent,'directionIntent'));
    let look=lookKeys.indexOf(params.get('look'));
    const cover=d.studies[0].n,rec=directionLook(d.id,cover);
    const plate=plates.showDirection(d,detail,state,lookRecipe(cover,look).tone);
    const tones=node('div'),options=node('div',undefined,'directionLooks');
    tones.id='directionTones';
    options.setAttribute('role','group');options.setAttribute('aria-label','6作例の配色');
    const titleLine=node('div',undefined,'directionToneTitle');
    const status=node('span');
    status.setAttribute('role','status');
    titleLine.append(node('span','6作例の配色'),status);
    const tip=node('p','おすすめの見方　'+directionText(d.id));
    tones.append(titleLine,options,tip);plate.caption.append(tones);
    const variants=[];
    function applyLook(){
      const {tone}=lookRecipe(cover,look);
      detail.querySelector('.dir-gallery').href='#gallery?direction='+d.id+(look<0?'':'&look='+lookKeys[look]);
      status.textContent=tone?tone.name:'図版ごとの初期配色';
      if(tone){
        const colors=node('span',undefined,'directionToneSwatch');
        colors.setAttribute('aria-hidden','true');
        for(const color of tone.colors){
          const block=node('i');block.style.backgroundColor=color;colors.append(block);
        }
        status.append(colors);
      }
      for(const button of options.children)button.setAttribute('aria-pressed',String(Number(button.value)===look));
      for(const [n,a] of variants){
        const recipe=lookRecipe(n,look);
        a.studyTone=recipe.tone;
        a.href=recipe.href;
        observer.observe(a);
      }
    }
    for(const [i,label] of ['初期配色',...lookLabels].entries()){
      const value=i-1,button=node('button',label);
      button.type='button';button.value=String(value);
      if(value===rec){
        button.append(node('small','おすすめ'));button.dataset.recommended='true';
      }
      button.onclick=()=>{
        if(look===value)return;
        look=value;
        plate.setTone(lookRecipe(cover,look).tone);applyLook();
        remember(directionLink(d)+(look<0?'':'?look='+lookKeys[look]));
      };
      options.append(button);
    }
    directionBrowser.reference(d);
    clearCards(groupsRoot);
    for(const [idx,part] of d.sections.entries()){
      const area=node('div',undefined,'methodGroup'),head=node('div',undefined,'methodTitle');
      head.append(node('b',String(idx+1).padStart(2,'0')),node('h2',part.title));
      for(const c of cases.filter(c=>c.numbers.every(n=>part.numbers.includes(n)))){
        head.append(makeLink('#compare-'+c.key,c.title+' ↗','comparisonCTA'));
      }
      const cards=node('div',undefined,'studyGrid');
      cards.dataset.count=part.numbers.length;
      for(const n of part.numbers){
        const card=makeStudy(n-1,d.studies.find(s=>s.n===n).note);
        card.dataset.restoreKey='method-'+n;
        variants.push([n,card]);
        cards.append(card);
      }
      area.append(head,cards);groupsRoot.append(area);
    }
    applyLook();
    next.replaceChildren(node('h2','別の表現へ'));
    for(const {id,reason} of d.related){
      const dest=directions.find(item=>item.id===id),a=makeLink(directionLink(dest));
      a.append(node('span',reason),node('strong',dest.title+' →'));next.append(a);
    }
    next.append(makeLink('#directions','全48方向を見る →','pageLink'));
  }

  const saved=setupSaved({root:$('atlasSaved'),data,groupOf,groups,related,studyNotes,readRecipe,studyLink,preview,paletteNames,renderRecipe,clearCards});
  const gallery=setupGallery({$,data,groups,groupOf,plugins,create,defaults,related,studyNotes,directions,node,makeLink,remember,backLink,lookRecipe,lookKeys,lookLabels});
  const browse=setupBrowse({$,data,groups,groupOf,plugins,create,defaults,visuals:gallery.index,studyLink,go,related,directions,studyNotes,cases,makeStudy,clearCards,makeLink,featured,remember});
  const studio=setupStudioUI({$,defaults,renderRecipe,visuals:gallery.index,related,studyNotes,data,cases,makeLink,saved,captureRecipe,studyLink,readRecipe,colorApi});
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
    if(current==='landing'||current==='direction')return plates.state();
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
    plates.hide();gallery.hide();browse.hide();saved.hide();comparison.hide();studio.close();menu(false);
    $('atlasStudio').hidden=current!=='studio';
    $('atlasHome').hidden=['compare','studio'].includes(current);
    $('atlasCompare').hidden=!c;
    document.body.dataset.page=$('atlasHome').dataset.page=current;
    $('atlasLanding').hidden=$('homePicks').hidden=!landing;
    $('directionsSection').hidden=!(landing||current==='directions');
    $('comparisonsSection').querySelector('h2').textContent=landing?'一つの条件を変えてみる':'見せ方の違いを比べる';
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
    }else if(d)showDirection(d,state?.view,new URLSearchParams(params));
    else if(current==='gallery')gallery.show(new URLSearchParams(params),state?.view,origin);
    else if(current==='browse')browse.show(new URLSearchParams(params),state?.view);
    else if(current==='saved')saved.show(state?.view);
    else if(landing)plates.showFront(state?.view?.slot||0,state?.view);
    schedule();restorePosition(state);
  }
  window.addEventListener('hashchange',route);
  return {route,draw:plates.draw,refreshColor:()=>studio.refreshColor(),selected(i){
    if($('atlasStudio').hidden)return;
    if(!routing&&location.hash.split('?')[0]!==link(i))history.replaceState({origin},'',link(i));
    studio.selected(i,origin);
    document.title=data[i][1]+' — Form Atlas';
  }};
}
