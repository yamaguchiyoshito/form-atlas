// Native fullscreen when available, otherwise fill the browser viewport.
export function setupFullscreen(stage,button){
  let timer,viewport=false;
  const active=()=>document.fullscreenElement===stage||viewport;
  function reveal(){
    clearTimeout(timer);
    stage.classList.remove('quiet');
    if(active())timer=setTimeout(()=>stage.classList.add('quiet'),2400);
  }
  function sync(){
    stage.classList.toggle('expanded',active());
    document.documentElement.classList.toggle('viewOnly',active());
    button.setAttribute('aria-label',active()?'全画面を終了':'全画面');
    button.setAttribute('aria-pressed',String(active()));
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
    if(ev.key==='Escape'&&active()){
      ev.preventDefault();
      toggle();
    }
    if(ev.key==='Tab'&&viewport){ev.preventDefault();button.focus();reveal()}
  });
  stage.addEventListener('pointermove',reveal);
  stage.addEventListener('pointerdown',reveal);
  button.addEventListener('click',toggle);
}
