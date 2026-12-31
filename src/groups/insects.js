// Stylized entomological plates. The selected palette supplies all accent colours.
const insectRows=[
 ['Swallowtail','アゲハの尾状突起','左右の翅が開くと、後ろの翅から伸びる細い尾が現れます。','尾を長くして、翅を閉じるときの先端の動きを追ってください。','尾の長さ',65,0,89,19],
 ['Four Wings','トンボの四枚翅','前後の透明な翅が時間をずらして上下します。','位相差を0度と180度にして、前後の動きを比べてください。','前後の位相差 °',95,0,180,10],
 ['Spotted Shell','テントウムシの離陸','水玉を載せた硬い翅が左右に開き、その下の薄い翅が広がります。','片側の斑点を増やして、模様が一緒に回る様子を見てください。','片側の斑点数',4,1,8,6],
 ['Jewel Beetle','タマムシの構造色','丸みを帯びた甲に沿って細い色の帯が移動します。','帯を減らし、中央と端で色が変わる速さを比べてください。','色の帯数',5,2,13,4],
 ['Waggle Route','ミツバチの八の字','六角形の上で二つの輪を行き来し、中央で腹を振ります。','角度を変えて、軌跡が交差する方向を見てください。','踊りの角度 °',25,-90,90,15],
 ['Feather Antennae','蛾の羽毛状の触角','弓なりの軸から並んだ細い枝が、左右にしなります。','枝を減らして、軸から出る角度を見てください。','片側の枝の組数',36,10,64,1],
 ['Facet Eye','複眼を渡る光','六角形の小さなレンズの上を明るい反射と暗い斑点が移動します。','レンズを大きくして、反射が隣へ移る様子を見てください。','レンズの半径',19,11,35,2],
 ['Stag Mandibles','クワガタの大あご','内側に歯を持つ一対の大あごが、根元を軸に開閉します。','歯を増やして、先端と根元の間隔を見比べてください。','片側の歯数',5,2,10,17],
 ['Surface Skater','アメンボの水面','長い脚が水面を蹴り、接した場所に楕円の波紋を残します。','波紋の寿命を延ばし、少し前に蹴った位置を見てください。','波紋の寿命％',100,40,180,23],
 ['Scale Mosaic','蝶の鱗粉の重なり','先端が波打つ小さな鱗片を瓦のように重ね、光を斜めに流します。','鱗片の幅を広げて、縁の細かな刻みを見てください。','鱗片の幅',48,28,96,12],
 ['Lacewing','クサカゲロウの網目','透ける翅の縦脈と横脈が、光を受けて順に浮かびます。','横脈を減らし、付け根から伸びる線をたどってください。','横脈の数',18,5,32,10],
 ['Owl Moth','ヤママユガの眼状紋','四つの目のような模様を載せた翅がゆっくり開閉します。','眼状紋を拡大し、同心円の中の透ける月形を見てください。','眼状紋の半径',48,18,62,14]
];
export const study_insects={
 title:'昆虫の翅と模様',
 studies:insectRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['拡大率％',100,55,170]],
  draw:scene=>insectFrame(id,scene)
 }))
};
function insectFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,zoom],palette:C,d3}){
 const {PI,sin,cos,exp,abs,min,max,sqrt,atan2,floor}=Math,T=2*PI,t=frame*speed/4000+seed*.093;
 const [a,b,c,d]=C,ink='#080c17',cream='#fff5d8',frac=x=>x-floor(x);
 const ramp=d3.interpolateRgbBasis([ink,...C,cream]);
 const tones=Array.from({length:101},(_,i)=>ramp(i/100)),color=x=>tones[Math.round(100*max(0,min(1,x)))];
 function paint(k,o=1){g.fillStyle=k;g.globalAlpha=o;g.fill()}
 function pen(k,w=1.5,o=1){g.strokeStyle=k;g.lineWidth=w;g.globalAlpha=o;g.stroke()}
 function oval(x,y,r,h,k,o=1,p=0){g.beginPath();g.ellipse(x,y,r,h,p,0,T);paint(k,o)}
 function path(count,point,start=true){
  if(start)g.beginPath();
  for(let i=0;i<=count;i++)g.lineTo(...point(i/count))
 }
 function shape(P,k,o=1){g.beginPath();for(const p of P)g.lineTo(...p);g.closePath();paint(k,o)}
 function line(x,y,X,Y,k,w=2,o=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);pen(k,w,o)}
 function at(x,y,p,fn){g.save();g.translate(x,y);g.rotate(p);fn();g.restore()}
 function pair(fn){for(const s of [-1,1]){g.save();g.scale(s,1);fn(s);g.restore()}}
 function head(y,r){
  oval(0,y,r,r*.82,pickInk("頭",ink));pair(()=>{oval(.73*r,y-.25*r,.3*r,.37*r,pickInk("目",c));oval(.8*r,y-.35*r,.11*r,.11*r,pickInk("光点",cream))})
 }
 function antenna(y,r){
  pair(()=>{const x=r*(.66+.1*sin(t*2));g.beginPath();g.moveTo(4,y);g.quadraticCurveTo(x*.4,y-r,x,y-r);pen(pickInk("触角",c),2);oval(x,y-r,4,6,pickInk("触角",d))})
 }
 function legs(y,w){
  pair(()=>{for(let i=-1;i<=1;i++){
   const q=i*64+y;
   line(12,q,w*.8,q+i*42,pickInk("脚",b),9);line(w*.8,q+i*42,w,q+i*79+8*sin(t+i),pickInk("脚",c),4)
  }})
 }
 g.save();g.translate(450,270);g.scale(zoom/100,zoom/100);
 const bg=g.createRadialGradient(0,0,0,0,0,512);bg.addColorStop(0,color(.23));bg.addColorStop(1,ink);
 g.fillStyle=pickInk("背景",bg);g.fillRect(-840,-510,1680,1020);g.lineJoin='round';g.lineCap='round';
 switch(id){
 case 0:case 11:{
  const moth=id===11,open=.75+.23*cos(1.6*t);
  pair(()=>{
   g.scale(open,1);
   for(const hind of [true,false]){
    function edge(u){
     const p=hind?-.12+1.52*u:-1.24+1.35*u;
     const tail=hind&&!moth?n*exp(-((u-.64)**2)*960):0;
     const r=(hind?147+62*sin(PI*u):196+159*sin(PI*u))+(hind?8:4)*cos(T*9*u)+tail;
     return [r*cos(p)*1.14,r*sin(p)*.85+(hind?12:-12)]
    }
    const tip=(u,f)=>edge(u).map(x=>x*f);
    path(180,edge);g.lineTo(0,0);g.closePath();paint(pickInk("翅",moth?b:ink));pen(pickInk("翅の縁",c),2);
    for(let j=0;j<12;j++){
     const u=j/12;
     path(16,v=>tip(u+.006+.071*v,.79));path(16,v=>tip(u+.077-.071*v,.14),false);
     paint(pickInk("翅",moth?color(.4+.14*sin(j+t)):color(.68+.2*sin(j*.55+t))),.93);
     oval(...tip(u+.042,.9),hind?6:9,4,pickInk("模様",j%3?d:c),1,atan2(...edge(u).reverse())+PI/2)
    }
    if(moth){
     const x=hind?131:238,y=hind?91:-118,r=n*(hind?.79:1);
     for(const [f,k] of [[1,d],[.88,a],[.74,c],[.56,ink]])oval(x,y,r*f,r*f,pickInk("模様",k));
     oval(x-3,y,r*.35,r*.24,pickInk("模様",cream));oval(x+3,y-r*.12,r*.31,r*.19,pickInk("模様",ink))
    }
   }
  });
  antenna(-65,98);oval(0,36,15,109,pickInk("胴",a));oval(0,-24,22,50,pickInk("胴",c));head(-72,19);break}
 case 1:case 10:{
  const lace=id===10;
  if(lace){g.translate(0,-20);g.rotate(-.96);g.scale(.90,.90)}
  pair(()=>{
   for(const rear of [true,false]){
    const phase=t*3+(rear?(lace?.63:n*PI/180):0),L=(lace?318:362)*(.87+.13*cos(phase));
    const angle=lace?(rear?1.35:.95)+.16*sin(phase):(rear?.36:-.25)+.17*sin(phase);
    at(6,rear?-26:-61,angle,()=>{
     const point=(u,v)=>[L*u,(v-.5)*(lace?151:83)*sqrt(max(0,sin(PI*u)))+21*sin(PI*u)];
     path(80,u=>point(u,0));path(80,u=>point(1-u,1),false);paint(pickInk("薄翅",rear?b:c),.25);pen(pickInk("翅脈",d),2);
     for(let k=1;k<6;k++){path(50,u=>point(u,k/6));pen(pickInk("翅脈",c),1.5,.8)}
     const m=lace?n:12;
     for(let j=1;j<=m;j++)for(let k=0;k<6;k++){
      const u=(j+.37*(k%2))/(m+1);
      line(...point(u,k/6),...point(u+.24/(m+1),(k+1)/6),pickInk("翅脈",d),1.2,.57+.4*cos(8*u-t*2))
     }
    })
   }
  });
  for(let j=0;j<12;j++)oval(0,7+18*j,14-.68*j,13,pickInk("胴",j%2?b:c));
  oval(0,-46,28,58,pickInk("胴",b));head(-111,34);
  if(lace)antenna(-123,122);break}
 case 2:{
  const f=.5+.5*cos(t*1.75);
  legs(27,171);head(-136,55);antenna(-142,67);
  oval(0,33,132,170,pickInk("胴",ink));oval(0,-79,108,58,pickInk("胴",a));
  pair(()=>{
   at(0,-87,-1.04*f,()=>{
    oval(39,148,60,154,pickInk("後ろ翅",c),.43);
    for(let j=1;j<7;j++)line(4,0,12*j,260-14*cos(j),pickInk("翅脈",d),1,.65)
   });
   at(0,-87,-.73*f,()=>{
    path(80,u=>[145*sin(PI*u),140-145*cos(PI*u)]);g.closePath();paint(pickInk("鞘翅",b));pen(pickInk("鞘翅",d),2);
    for(let j=0;j<n;j++){
     const p=2.4*j,r=52*sqrt(j/n);oval(64+r*cos(p),136+1.76*r*sin(p),n>5?15:22,n>5?16:23,pickInk("斑点",ink))
    }
    oval(95,75,10,34,pickInk("光沢",cream),.42,.48)
   })
  });break}
 case 3:{
  legs(0,143);antenna(-154,78);head(-146,57);
  pair(()=>{
   for(let i=0;i<110;i++){
    const u=i/110,h=178*sqrt(1-u*u),x=2+i;
    line(x,31-h,x,31+h,pickInk("鞘翅",color(.57+.39*sin(n*PI*u**1.6+t*1.7))),2)
   }
   oval(47,0,10,113,pickInk("光沢",cream),.21);oval(80,9,3,88,pickInk("光沢",d),.6)
  });
  oval(0,-119,88,48,pickInk("胸部",b));oval(0,-127,63,19,pickInk("胸部",c),.55);break}
 case 4:{
  for(let i=-5;i<=5;i++)for(let j=-3;j<=3;j++){
   const x=81*i,y=93.53*(j+.5*(i%2));path(6,u=>[x+51*cos(T*u),y+51*sin(T*u)]);pen(pickInk("巣の壁",b),2,.3)
  }
  at(0,0,n*PI/180,()=>{
   const point=p=>[177*sin(p),91*sin(2*p)];
   path(180,u=>point(u*T));pen(pickInk("飛跡",d),2,.67);
   at(...point(t),PI/2+atan2(182*cos(2*t),177*cos(t)),()=>{
    at(0,0,.36*sin(t*24)*exp(-12*sin(t)**2),()=>{oval(0,16,21,36,pickInk("胴",d));
    for(let i=0;i<3;i++)line(-17,4+12*i,17,4+12*i,pickInk("縞",ink),7)});
    pair(()=>oval(30,10,18,39,pickInk("翅",c),.77,-.87+.19*sin(17*t)));head(-24,17)
   })
  });break}
 case 5:{
  head(147,89);
  pair(()=>{
   const point=u=>[26+296*u,125-290*sin(1.56*u)+41*sin(2*t+4*u)*u];
   path(90,point);pen(pickInk("触角の軸",c),5);
   for(let j=1;j<=n;j++){
    const u=j/(n+1),[x,y]=point(u),[X,Y]=point(u+.005),p=atan2(Y-y,X-x);
    at(x,y,p,()=>{
     for(const s of [-1,1]){
      const h=s*91*sin(PI*u)**.65;
      g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(8,h*.65,40*sin(PI*u),h);pen(pickInk("触角の枝",s===1?d:b),2.5)
     }
    })
   }
  });break}
 case 6:{
  const w=n*sqrt(3);
  for(let j=-Math.ceil(162/n);j<=Math.ceil(162/n);j++)for(let i=-Math.ceil(371/w);i<=Math.ceil(371/w);i++){
   const x=(i+.5*(j%2))*w,y=j*1.5*n;
   if((x/370)**2+(y/228)**2>1)continue;
   const q=exp(-((x-193*sin(t))**2+(y-92*cos(t))**2)/8300);
   const l=.57+.32*cos(x*.012+y*.007+t);
   path(6,u=>[x+.94*n*sin(T*u),y+.94*n*cos(T*u)]);paint(pickInk("個眼",color(l*(1-q))));pen(pickInk("輪郭",a),1);
   oval(x-n*.24,y-n*.33,n*.27,n*.13,pickInk("反射",cream),.6*(1-q),-.4)
  }break}
 case 7:{
  legs(86,166);
  oval(0,107,100,130,pickInk("胴",b));line(0,17,0,237,pickInk("胴の線",ink),5);
  pair(()=>{
   const f=.5+.5*sin(t*1.65);
   at(55,-68,.44*f,()=>{
    const jaw=u=>[57*sin(PI*u)-36*u,-161*u];
    path(50,jaw);pen(pickInk("大あご",c),18);path(50,u=>jaw(.65*u));pen(pickInk("大あご",b),30);
    for(let j=0;j<n;j++){
     const [x,y]=jaw(.18+.68*j/n);
     shape([[x,y-8],[x-26-9*cos(j),y-19],[x,y+8]],pickInk("大あご",c))
    }
   });
   line(58,-12,134,-56,pickInk("触角",c),5);line(134,-56,156,-35,pickInk("触角",c),5);
   oval(47,119,23,82,pickInk("光沢",c),.37)
  });
  oval(0,26,108,53,pickInk("胴",a));head(-37,82);break}
 case 8:{
  const pos=p=>[144*sin(p*.39),38*cos(.71*p)];
  const foot=(p,i)=>[i===-1?89:186+32*sin(3*p),i*122+50*cos(3*p+i)];
  at(0,0,.11,()=>{
   for(let j=0;j<5;j++){
    const age=frac(t*.51+j/5)*n/100,p=t-age*1.96;
    at(...pos(p),0,()=>pair(()=>{
     for(const i of [0,1]){
      const [x,y]=foot(p,i);
      g.beginPath();g.ellipse(x,y,5+55*age,2+27*age,0,0,T);pen(pickInk("水紋",c),2,.77*(1-age*100/n))
     }
    }))
   }
   at(...pos(t),0,()=>{
    pair(()=>{for(const i of [-1,0,1]){
     const [x,y]=foot(t,i);
     line(0,i*37,x*.54,y*.45-38,pickInk("脚",d),4);line(x*.54,y*.45-38,x,y,pickInk("脚",c),2);
     oval(x,y,14,4,pickInk("足先",d),.55)
    }});
    oval(0,8,16,95,pickInk("胴",b));head(-80,19);antenna(-87,34)
   })
  });break}
 case 9:{
  const h=n*1.24,rows=Math.ceil((27000/zoom+h)/(.65*h)),cols=Math.ceil(45000/zoom/n)+1;
  for(let j=rows;j>=-rows;j--){
   for(let i=-cols;i<=cols;i++){
    const x=n*(i+.5*(j%2)),y=h*j*.65,p=x*.012+y*.016-t;
    at(x,y,.19*sin(p),()=>{
     g.beginPath();g.moveTo(0,-h);g.quadraticCurveTo(-n*.62,-.52*h,-n*.49,0);
     path(30,u=>[(u-.5)*.98*n,h*(.09*sin(PI*u)+.029*cos(10*PI*u))],false);
     g.quadraticCurveTo(n*.62,-h*.52,0,-h);paint(pickInk("鱗粉",color(.54+.36*sin(p))));pen(pickInk("輪郭",ink),1.2);
     for(let k=-3;k<=3;k++)line(k*n*.065,-h*.55,k*n*.118,0,pickInk("筋",d),1,.42)
    })
   }
  }break}
 }
 g.restore()
}
