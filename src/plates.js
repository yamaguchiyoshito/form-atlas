// Each entry is tied to the first real parameter of an existing public study.
const frontPlates=[
  [505,'光の線は、\nいつ面になるか。','一つの輪が通った跡を重ねます。\n露光を延ばして、線と線のすき間を見てください。'],
  [817,'殻の細かさは、\n何で決まるか。','透けて見える小さな穴と、長く伸びる針。\n針を減らすと、殻の外周が見えてきます。'],
  [680,'どの山が、\nいちばん遠いか。','稜線の濃さ、重なり、動く速さ。\n山の層を変え、奥行きの手がかりを探します。'],
  [733,'見えない力を、\nどう描くか。','一粒の砂鉄が向きを変えます。\n粒を増やすと、磁石を囲む筋が浮かびます。'],
  [834,'割れ目は、\n模様になるか。','器に走る細い線。\n破片を増やし、継ぎ目の分かれ方を見比べます。'],
  [1753,'記憶を消すと、\n道は残るか。','一粒が通った跡を、次の粒が選びます。\n通行の記憶をゼロにしてみてください。'],
  [1765,'二つの波は、\nどこまで近づくか。','片方が追い、もう片方が逃げます。\n二つの集団が互いに及ぼす影響を変えます。'],
  [714,'山あいの霧に、\n奥行きはあるか。','尾根を減らして、霧の動きをよく見てください。\n手前と奥で速さはどう変わるでしょう。'],
  [1681,'登り続けると、\nどこへ着くか。','一つの角から階段をたどります。\n段差を変えて、前後が入れ替わる場所を探します。'],
  [541,'光の跡から、\n道路を描けるか。','夜の街を走る車の光。\n跡を長く残すと、いくつもの道がつながります。'],
  [1708,'粉になっても、\n器に見えるか。','陶片の輪郭が、少しずつ粒にほどけます。\n器の形を見失う瞬間を探します。'],
  [757,'月の前を、\n何が横切るか。','丸窓の向こうに、雲が流れます。\n雲の筋を減らすと、月と松の輪郭が際立ちます。'],
  [457,'歯車の点は、\nどこを通るか。','一つの点を歯車の外周へ寄せます。\n軌跡の折り返しがどう変わるかを追います。'],
  [1754,'混み合うと、\n脇道が生まれるか。','粒が混んだ道を避けて進みます。\n混雑の影響を小さくして、道の数を比べます。']
];

function plateNumber(n){return String(n).padStart(2,'0')}

// Use one renderer for the active plate, including the darkroom. Moving the
// figure keeps the exact frame, keyboard controls and sampler intact.
export function setupPlates({$,data,groups,groupOf,related,create,defaults,studyLink,cases,node,makeLink}){
  const room=$('plateRoom'),exit=$('exitRoom'),range=$('featureRange');
  let holder,figure,scene,visible=false,playing=false,slot=0,active,settings,frame=0;
  let buttons=[],edit=[],previousControl;
  const front=$('featurePlate');
  const viewport=new IntersectionObserver(list=>{
    for(const e of list)if(e.target===figure)visible=e.isIntersecting;
  });
  function toggle(on){
    playing=on;
    for(const b of buttons){
      b.textContent=on?'Ⅱ　停止':'▷　再生';
      b.setAttribute('aria-label',on?'一時停止':'再生');
      b.setAttribute('aria-pressed',String(on));
    }
    if(!on&&scene)updateLinks();
  }
  function updateLinks(){
    const hash=studyLink({n:active,values:settings.v,color:settings.color,seed:settings.seed,frame,tone:settings.tone});
    for(const a of edit)a.setAttribute('href',hash);
  }
  function leaveRoom(){
    if(!holder)return;
    if(room.open)room.close();
    holder.replaceWith(figure);
    holder=null;previousControl?.focus({preventScroll:true});
  }
  function enterRoom(trigger){
    previousControl=trigger;
    holder=document.createElement('div');holder.style.height=figure.offsetHeight+'px';
    figure.replaceWith(holder);room.append(figure);room.showModal();
    exit.focus({preventScroll:true});
  }
  exit.onclick=leaveRoom;
  room.addEventListener('cancel',e=>{e.preventDefault();leaveRoom()});
  room.addEventListener('keydown',e=>{
    if(figure!==front||e.target.tagName==='INPUT')return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();showFront(slot+(e.key==='ArrowLeft'?-1:1));
    }
  });
  function render(){
    const ctx=figure.querySelector('canvas').getContext('2d');
    ctx.lineCap='round';
    scene=create(active-1,{...settings,frame},ctx);
    updateLinks();
  }
  function mount(n,target,actions,links,play,full,state,tone){
    viewport.disconnect();figure=target;visible=true;
    active=n;settings=defaults(n-1);
    if(tone)settings.tone=tone;
    frame=Number.isInteger(state?.frame)?Math.min(1000000,Math.max(0,state.frame)):0;
    const [,,min,max]=data[n-1][5];
    if(Number.isFinite(state?.value)&&state.value>=min&&state.value<=max)settings.v[0]=state.value;
    const label=node('span',`図版 ${String(n).padStart(3,'0')}`,'plateNumber');
    actions.replaceChildren(label,node('span',data[n-1][1]));
    const canvas=target.querySelector('canvas');
    canvas.setAttribute('role','img');canvas.setAttribute('aria-label',data[n-1][1]);
    buttons=[play];edit=[actions,...links];
    for(const a of edit){
      a.onpointerdown=()=>toggle(false);
      a.onkeydown=e=>{if(e.key==='Enter')toggle(false)};
      a.onclick=()=>toggle(false);
    }
    play.onclick=()=>toggle(!playing);
    full.innerHTML='<svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M2 7V2h5m6 0h5v5m0 6v5h-5m-6 0H2v-5"/></svg>';
    full.onclick=()=>enterRoom(full);
    render();toggle(false);viewport.observe(target);
  }
  function moveSlider(){
    const v=Number(range.value);
    $('featureValue').textContent=String(v);
    range.style.setProperty('--fill',100*(v-range.min)/(range.max-range.min)+'%');
    if(active===505)$('featureCompare').href='#compare-exposure?a=36&b='+v;
  }
  function showFront(index=0,state){
    slot=((index%frontPlates.length)+frontPlates.length)%frontPlates.length;
    const [n,question,tip]=frontPlates[slot],i=n-1;
    const [label,,min,max,step=1]=data[i][5],d=related[i][0]?.d;
    const category=$('featureDirection');
    category.href=d?'#direction-'+d.id:'#browse?group='+groupOf[i];
    category.replaceChildren(node('span',d?.category||'技法'),node('span',d?.title||groups.get(groupOf[i])));
    $('featureCount').textContent=plateNumber(slot+1)+' / '+plateNumber(frontPlates.length);
    $('featureQuestion').textContent=question;
    $('featureHint').textContent=tip;
    $('featureParam').textContent=label;
    const c=cases.find(item=>item.numbers.includes(n));
    $('featureCompare').hidden=!c;
    if(c){$('featureCompare').href='#compare-'+c.key;$('featureCompare').textContent='見比べる →'}
    mount(n,front,$('featureLabel'),[$('featureOpen')],$('featurePause'),$('featureFull'),state);
    range.min=min;range.max=max;range.step=step;range.value=settings.v[0];moveSlider();
  }
  range.oninput=()=>{
    settings.v[0]=Number(range.value);moveSlider();render();
  };
  $('featureNext').onclick=()=>showFront(slot+1);
  $('featurePrev').onclick=()=>showFront(slot-1);

  function showDirection(d,detail,state,tone){
    const n=d.studies[0].n;
    const target=node('figure',undefined,'atlasPlate'),canvas=node('canvas');
    canvas.width=900;canvas.height=540;
    const caption=node('figcaption',undefined,'atlasControls'),label=makeLink('#study-'+n);
    const play=node('button'),full=node('button');
    full.setAttribute('aria-label','暗室で見る');full.title='暗室で見る';full.setAttribute('aria-haspopup','dialog');
    caption.append(label,play,full);target.append(canvas,caption);
    const action=makeLink('#study-'+n,'この技法を試す　→','plateAction');
    detail.append(target,action);
    mount(n,target,label,[action],play,full,state,tone);
    return {caption,setTone(next){
      // Keep the current pose so a change of palette can be judged in isolation.
      toggle(false);settings.tone=next;render();
    }};
  }
  function hide(){
    leaveRoom();viewport.disconnect();visible=false;playing=false;
    scene=figure=previousControl=null;buttons=[];edit=[];
  }
  function draw(){
    if(!scene||!visible||!playing||document.hidden)return;
    scene.advance();frame++;
    if(frame>=1000000)toggle(false);
  }
  return {showFront,showDirection,hide,draw,featured:frontPlates.map(([n])=>n),
    state:()=>({slot,frame,value:settings?.v[0]})};
}
