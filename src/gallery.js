import { galleryData } from './measurements.js';
import { galleryFrame } from './preview.js?v=tone1';
import { galleryFacets, galleryAxes, createVisualIndex, findVisualMatches } from './traits.js';

export function setupGallery(api){
  const {$,node,makeLink,remember,directions,backLink,lookRecipe,lookKeys,lookLabels}=api;
  const root=$('atlasGallery'),grid=$('visualGrid'),base=$('visualBase'),axes=$('visualAxes');
  const opts=$('visualFilters'),more=$('visualMore'),reset=$('visualClear'),full=$('visualFull');
  const index=createVisualIndex({...api,measurements:galleryData});
  const fmt=n=>n.toLocaleString('ja-JP');
  const entries=Object.entries(galleryFacets);
  const controls=new Map(),reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const pinned=[505,817,680,713,834,603,733,924,519,525,757,1708,482,493,714,795,1753,586,541,562,1561,109,1650,786];
  const axesList=Object.keys(galleryAxes);
  const number=x=>String(x).padStart(3,'0');
  const header=$('visualHeader');
  let anchor,axis,filters,direction,look=-1,columns,seed,open=false,items=[],shown=0,observer,drawId=0;
  let manual=false,playing=null,anim=0,pending=0;
  // Keep a bounded cache of stills. Empty offscreen canvases have a CSS aspect
  // ratio but no backing store. Only the active preview owns a running scene.
  const cache=new Map(),queue=new Set(),inView=new Set();
  // Use larger buffers for the wide plates and darkroom. Bound the cache by
  // pixels rather than retaining the same number of 900px and 360px images.
  let pixels=0;
  function sizeCanvas(c){
    const need=c.clientWidth*Math.min(devicePixelRatio,2);
    const width=need<=360?360:need<=540?540:need<=720?720:900;
    if(c.width!==width){c.width=width;c.height=width*.6}
  }
  function still(tile){
    const i=+tile.dataset.visual;
    const c=tile.querySelector('canvas');
    sizeCanvas(c);
    const key=i+'/'+c.width+'/'+(tile.studyTone?.look??-1);
    let frame=cache.get(key);
    if(frame)cache.delete(key);
    else{
      frame=document.createElement('canvas');frame.width=c.width;frame.height=c.height;
      try{galleryFrame(api,i,frame,0,tile.studyTone)}catch{
        tile.classList.add('vg-error');return;
      }
      pixels+=frame.width*frame.height;
    }
    cache.set(key,frame);
    while(pixels>72*360*216){
      const [old,cv]=cache.entries().next().value;
      pixels-=cv.width*cv.height;
      cache.delete(old);
    }
    c.getContext('2d').drawImage(frame,0,0);
    tile.classList.add('vg-ready');
  }
  function paint(){
    drawId=0;
    if(!open)return;
    const tile=queue.values().next().value;
    if(!tile)return;
    queue.delete(tile);
    if(inView.has(tile)&&tile.isConnected&&tile!==playing)still(tile);
    if(queue.size)drawId=requestAnimationFrame(paint);
  }
  function stop(){
    clearTimeout(pending);cancelAnimationFrame(anim);
    if(!playing)return;
    const old=playing;playing=null;manual=false;
    old.classList.remove('vg-running');
    old.querySelector('.vg-play')?.setAttribute('aria-pressed','false');
    if(inView.has(old)&&old.isConnected)still(old);
  }
  function start(tile,explicit=false){
    if(!open||!tile||!index[+tile.dataset.visual].animated)return;
    if(!explicit&&(manual||reduce.matches))return;
    if(playing===tile){
      if(explicit)stop()
      return;
    }
    stop();
    const run=()=>{
      if(!open||!inView.has(tile)||!tile.isConnected)return;
      queue.delete(tile);
      const canvas=tile.querySelector('canvas');
      const i=+tile.dataset.visual;
      sizeCanvas(canvas);
      let advance;
      try{advance=galleryFrame(api,i,canvas,0,tile.studyTone)}catch{return}
      playing=tile;manual=explicit;
      tile.classList.add('vg-running','vg-ready');
      tile.querySelector('.vg-play')?.setAttribute('aria-pressed','true');
      let last=0;
      function tick(t){
        if(playing!==tile)return;
        if(t-last>=40){advance();last=t}
        anim=requestAnimationFrame(tick);
      }
      anim=requestAnimationFrame(tick);
    };
    if(explicit)run();else pending=setTimeout(run,155);
  }
  function resetObserver(){
    observer?.disconnect();
    cancelAnimationFrame(drawId);drawId=0;
    queue.clear();inView.clear();stop();
    if(!open)return;
    observer=new IntersectionObserver(records=>{
      for(const {target,isIntersecting} of records){
        if(!target.isConnected||!open)continue;
        if(isIntersecting){
          inView.add(target);
          if(target!==playing)queue.add(target);
        }else{
          inView.delete(target);queue.delete(target);
          if(target===playing)stop();
          const c=target.querySelector('canvas');
          if(c.width)c.width=0;
          target.classList.remove('vg-ready');
        }
      }
      if(!drawId&&queue.size)drawId=requestAnimationFrame(paint);
    },{rootMargin:'240px 0px'});
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
  reduce.addEventListener('change',()=>stop());
  function tileFor(item,reason,isBase=false){
    const el=node('div',undefined,'vg-tile'),n=item.n;
    el.dataset.visual=item.i;
    const {href,tone}=lookRecipe(n,look);
    el.studyTone=tone;
    const edit=makeLink(href,undefined,'vg-edit');
    edit.setAttribute('aria-label',number(n)+' '+item.title+'を調整する'+(reason?'、'+reason:''));
    edit.dataset.restoreKey='gallery-'+n;
    const c=node('canvas');c.width=c.height=0;c.setAttribute('aria-hidden','true');
    const panel=node('div',undefined,'vg-art');
    panel.append(c);
    const line=node('div',undefined,'vg-title');
    line.append(node('b',number(n)),node('span',item.title));
    edit.append(panel,line);
    if(reason)edit.append(node('small',reason));
    el.append(edit);
    if(!isBase){
      const a=makeLink('#gallery?from='+n+'&by=form',undefined,'vg-related');
      a.setAttribute('aria-label',item.title+'から似た表現を探す');
      a.title='この作品から似た表現を探す';
      a.innerHTML='<svg width="21" height="17" viewBox="0 0 24 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="8" cy="9" r="6.6"/><circle cx="16" cy="9" r="6.6"/></svg><span>似た表現</span>';
      el.append(a);
    }
    if(item.animated){
      const btn=node('button',undefined,'vg-play');btn.type='button';
      btn.setAttribute('aria-label',item.title+'の動きを再生・停止');btn.setAttribute('aria-pressed','false');
      btn.onclick=()=>start(el,true);el.append(btn);
      el.onpointerenter=e=>{if(e.pointerType==='mouse')start(el)};
      el.onpointerleave=e=>{if(e.pointerType==='mouse'&&!manual)stop()};
      edit.onfocus=()=>{if(edit.matches(':focus-visible'))start(el)};
      edit.onblur=()=>{if(!manual)stop()};
    }
    observer.observe(el);
    return el;
  }
  function layout(){
    const max=innerWidth<590?3:innerWidth<920?5:8;
    const n=Math.max(1,Math.min(columns||(innerWidth<590?2:3),max));
    grid.style.setProperty('--columns',n);
    const estimatedWidth=(grid.clientWidth+20)/n-20;
    grid.dataset.single=String(n===1);
    grid.dataset.compact=String(estimatedWidth<202);
    grid.dataset.tiny=String(estimatedWidth<120);
    for(const tile of inView)if(tile!==playing)queue.add(tile);
    if(queue.size&&!drawId)drawId=requestAnimationFrame(paint);
    $('visualCount').textContent=n+'列';
    $('visualLess').disabled=n===1;$('visualMoreCols').disabled=n===max;
    return n;
  }
  const toolbar=root.querySelector('.vg-bar');
  const scroller=()=>document.fullscreenElement===root?root:window;
  // Keep the first visible row when changing the size of the thumbnails.
  function visibleStudy(){
    const edge=toolbar.getBoundingClientRect().bottom;
    if(grid.getBoundingClientRect().top>=edge)return null;
    let result=null,top=Infinity;
    for(const tile of inView){
      if(tile.parentNode!==grid)continue;
      const box=tile.getBoundingClientRect();
      if(box.bottom>edge+16&&box.top<top){top=box.top;result=tile}
    }
    return result;
  }
  function keepVisible(tile){
    if(tile?.isConnected)scroller().scrollBy(0,tile.getBoundingClientRect().top-toolbar.getBoundingClientRect().bottom-8);
  }
  function changeCols(delta){
    const tile=visibleStudy();
    columns=layout()+delta;layout();keepVisible(tile);persist();
  }
  $('visualLess').onclick=()=>changeCols(-1);
  $('visualMoreCols').onclick=()=>changeCols(1);
  window.addEventListener('resize',()=>{if(open)layout()});
  let marker=null;
  root.addEventListener('scroll',()=>{
    if(document.fullscreenElement===root)marker=visibleStudy();
  },{passive:true});
  function immersive(on){
    document.body.classList.toggle('viewing-art',on);
    full.setAttribute('aria-pressed',String(on));
    full.title=on?'全画面を終了':'全画面で見る';
    full.setAttribute('aria-label',full.title);
    full.querySelector('span').textContent=on?'戻す':'全画面';
    if(open)layout();
    if(open&&marker)keepVisible(marker);
    else if(on)scroller().scrollTo(0,0);
  }
  function exitFull(){
    if(open)marker=visibleStudy();
    if(document.fullscreenElement===root){
      document.exitFullscreen().catch(()=>immersive(false));
      if(open)return;
    }
    immersive(false);
  }
  full.onclick=async()=>{
    if(document.body.classList.contains('viewing-art')){exitFull();return}
    marker=visibleStudy();immersive(true);
    try{await root.requestFullscreen()}catch{/* CSS viewport mode on iOS and embedded previews. */}
  };
  document.addEventListener('fullscreenchange',()=>{if(open)immersive(document.fullscreenElement===root)});
  document.addEventListener('keydown',e=>{if(open&&e.key==='Escape')exitFull()});
  for(const [key,options] of entries){
    const select=node('select');select.setAttribute('aria-label',options[0]);select.dataset.facet=key;
    select.add(new Option(options[0],''));
    options.slice(1).forEach((label,j)=>select.add(new Option(label,String(j+1))));
    opts.append(select);controls.set(key,select);
    select.onchange=()=>{
      if(select.value)filters[key]=Number(select.value);else delete filters[key];
      update();
    };
  }
  // Color facets describe the original previews. When a direction is shown
  // with a chosen look, let the reader switch looks in place of this filter.
  const theme=node('select');
  theme.id='visualLook';theme.setAttribute('aria-label','作例の配色');
  theme.add(new Option('初期配色',''));
  lookLabels.forEach((text,i)=>theme.add(new Option(text,lookKeys[i])));
  const colorFilter=controls.get('color');
  theme.classList.add('chosen');
  theme.onchange=()=>{
    look=lookKeys.indexOf(theme.value);update();
    if(look<0)colorFilter.focus({preventScroll:true});
  };
  function append(to=shown+36){
    const end=Math.min(items.length,to);
    const nodes=document.createDocumentFragment();
    for(;shown<end;shown++){
      const {item,reason}=items[shown];
      nodes.append(tileFor(item,reason));
    }
    grid.append(nodes);
    more.hidden=shown>=items.length;
    more.textContent='さらに見る　'+fmt(shown)+' / '+fmt(items.length);
    $('visualEnd').hidden=!items.length||!more.hidden;
    $('visualEnd').textContent=fmt(items.length)+'点を表示';
  }
  const auto=new IntersectionObserver(entries=>{
    if(open&&entries.some(e=>e.isIntersecting)&&!more.hidden)append();
  },{rootMargin:'700px 0px'});
  auto.observe(more);
  more.onclick=()=>append();
  function encode(){
    const p=new URLSearchParams();
    if(anchor){p.set('from',anchor.n);p.set('by',axis)}
    if(direction)p.set('direction',direction.id);
    if(direction&&look>=0)p.set('look',lookKeys[look]);
    for(const [k,v] of Object.entries(filters))p.set(k,v);
    if(seed)p.set('mix',seed);
    if(columns)p.set('cols',columns);
    return p.toString()?'#gallery?'+p:'#gallery';
  }
  function persist(){remember(encode())}
  function display(limit=36){
    stop();
    if(!direction)look=-1;
    if(look>=0)delete filters.color;
    theme.value=lookKeys[look]||'';
    if(look<0)theme.replaceWith(colorFilter);
    else colorFilter.replaceWith(theme);
    for(const [k,select] of controls){
      select.value=String(filters[k]||'');
      select.classList.toggle('chosen',!!filters[k]);
    }
    $('visualShuffle').hidden=!!anchor||!!direction;
    $('visualBack').hidden=!anchor&&!direction;
    reset.hidden=!Object.keys(filters).length&&!direction;
    items=findVisualMatches(index,filters,anchor,axis);
    if(direction)items=items.filter(r=>r.item.direction?.id===direction.id);
    if(!anchor&&!direction){
      const leading=seed?[]:pinned;
      let z=seed||149;
      for(const r of items){
        z=(Math.imul(z,1664525)+1013904223)>>>0;
        const j=leading.indexOf(r.item.n);
        r.score=j<0?z/4294967296:j-leading.length;
      }
      items.sort((a,b)=>a.score-b.score);
    }
    $('visualTotal').textContent=fmt(items.length)+' 点';
    $('visualNone').hidden=!!items.length;
    $('visualEmpty').textContent=reset.hidden?'この条件で近い作例がありません。別の比べ方を選んでください。':'組み合わせに合う作例がありません。条件を外してみてください。';
    $('visualReset').hidden=reset.hidden;
    $('visualScope').hidden=!direction;
    if(direction)$('visualScope').textContent=direction.title+' ×';
    for(const b of axes.children)b.setAttribute('aria-pressed',String(b.dataset.axis===axis));
    $('visualHow').textContent=galleryAxes[axis][1];
    resetObserver();grid.replaceChildren();base.replaceChildren();shown=0;
    if(anchor)base.append(tileFor(anchor,'',true));
    append(limit);layout();
  }
  function update(){
    marker=null;scroller().scrollTo(0,0);display();persist();
  }
  for(const k of axesList){
    const b=node('button',galleryAxes[k][0]);b.dataset.axis=k;
    b.onclick=()=>{axis=k;update()};axes.append(b);
  }
  $('visualShuffle').onclick=()=>{seed=Math.floor(Math.random()*2147483646)+1;update()};
  reset.onclick=$('visualReset').onclick=()=>{filters={};direction=null;update()};
  $('visualScope').onclick=()=>{direction=null;update()};
  function show(params,previous,origin){
    open=true;seed=Number(params.get('mix'))>>>0;
    const cols=Number(params.get('cols'));
    columns=Number.isInteger(cols)&&cols>=1&&cols<=8?cols:null;
    filters={};
    for(const [key,options] of entries){
      const v=Number(params.get(key));
      if(Number.isInteger(v)&&v>0&&v<options.length)filters[key]=v;
    }
    axis=axesList.includes(params.get('by'))?params.get('by'):'form';
    anchor=index[Number(params.get('from'))-1];
    direction=anchor?null:directions.find(d=>d.id===params.get('direction'));
    look=direction?lookKeys.indexOf(params.get('look')):-1;
    $('visualAnchor').hidden=!anchor;header.hidden=!!anchor;
    const back=$('visualBack');
    delete back.dataset.atlasBack;back.href='#gallery';back.textContent='← ギャラリーへ';
    if(origin&&['gallery','studio','direction'].includes(origin.page))backLink(back);
    if(anchor){
      $('visualName').textContent=anchor.title;
      $('visualEdit').href='#study-'+anchor.n;
      const d=$('visualDirection');
      d.hidden=!anchor.direction;
      if(anchor.direction){d.href='#direction-'+anchor.direction.id;d.textContent=anchor.direction.title+' ↗'}
      $('visualTags').textContent=entries.map(([k])=>anchor.label(k)).join(' · ');
      $('visualRule').textContent='原理・技法群　'+anchor.rule;
    }
    display(previous?.shown||36);
  }
  function hide(){
    if(!open)return;
    open=false;marker=null;exitFull();resetObserver();grid.replaceChildren();base.replaceChildren();
  }
  return {show,hide,state:()=>({shown}),index};
}
