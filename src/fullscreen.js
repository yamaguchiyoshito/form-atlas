// The canvas stays mounted at its original drawing resolution in both native
// fullscreen and the viewport fallback. Only its CSS display size changes.
export function setupFullscreen(stage,button){
  let timer,viewport=false;
  const active=()=>document.fullscreenElement===stage||viewport;
  const $=id=>document.getElementById(id);
  const bar=document.createElement('div');
  bar.id='darkroomBar';
  const label=document.createElement('span');
  label.id='darkroomLabel';
  function action(id,name){
    const b=document.createElement('button');
    b.type='button';
    b.textContent=name;
    b.setAttribute('aria-label',$(id).getAttribute('aria-label'));
    b.onclick=()=>$(id).click();
    return b;
  }
  const play=document.createElement('button');
  play.type='button';
  bar.append(label,play,action('prev','←'),action('next','→'));
  stage.append(bar);
  const sources=[$('play'),$('cutPlay'),$('penPlay')];
  function caption(){
    if(!active())return;
    label.textContent='図版 '+$('index').textContent.split('/')[0].replace('STUDY','').trim()+'　'+$('jp').textContent;
    const source=sources.find(el=>!el.closest('[hidden]'));
    play.hidden=!source;
    if(source){
      play.textContent=source.textContent;
      play.onclick=()=>source.click();
    }
  }
  const observer=new MutationObserver(caption);
  for(const element of [$('jp'),...sources]){
    observer.observe(element,{childList:true,attributes:true,attributeFilter:['hidden']});
  }
  function reveal(){
    clearTimeout(timer);
    stage.classList.remove('quiet');
    if(active())timer=setTimeout(()=>stage.classList.add('quiet'),1700);
  }
  function sync(){
    const on=active();
    stage.classList.toggle('expanded',on);
    document.documentElement.classList.toggle('viewOnly',on);
    button.setAttribute('aria-label',on?'全画面を終了':'全画面');
    button.setAttribute('aria-pressed',String(on));
    caption();
    reveal();
  }
  async function toggle(){
    if(document.fullscreenElement===stage){
      await document.exitFullscreen();
    }else if(viewport){
      viewport=false;
    }else{
      try{await stage.requestFullscreen()}
      catch{viewport=true}
    }
    sync();
  }
  document.addEventListener('fullscreenchange',sync);
  document.addEventListener('keydown',ev=>{
    if(!active())return;
    if(ev.key==='Escape'){
      ev.preventDefault();
      toggle();
    }else if(ev.key==='Tab'){
      const buttons=[...stage.querySelectorAll('button:not([hidden])')];
      const i=buttons.indexOf(document.activeElement);
      ev.preventDefault();
      buttons[i<0?0:(i+(ev.shiftKey?-1:1)+buttons.length)%buttons.length].focus();
      reveal();
    }else if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'||ev.key==='Enter'||ev.key===' '){
      reveal();
    }
  });
  new MutationObserver(()=>{
    if(active()&&$('atlasStudio').hidden)toggle();
  }).observe($('atlasStudio'),{attributes:true,attributeFilter:['hidden']});
  stage.addEventListener('pointermove',reveal);
  stage.addEventListener('pointerdown',reveal);
  button.addEventListener('click',toggle);
}
