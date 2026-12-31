// Stylized deep-sea plates. Forms, lighting and motion are illustrative.
const abyssRows=[
 ['Lure','チョウチンアンコウの誘引灯','暗い輪郭の前で光の玉がゆっくり揺れ、口元を照らします。','光の届く範囲を広げ、歯の形が浮かぶ様子を見てください。','光の半径',142,50,226,10],
 ['Ribbonfish','リュウグウノツカイの背びれ','銀色の帯に沿って、細い背びれが波打ちます。','波を増やして頭と尾の動きの違いを見てください。','波の数',3,1,6,6],
 ['Chamber Spiral','オウムガイの隔壁','断面を思わせるらせん状の小部屋を光が順に巡ります。','隔壁を減らし、外に向かって広がる間隔を見てください。','隔壁の数',34,12,60,19],
 ['Firefly Squid','ホタルイカの点滅','透ける外套と腕に並ぶ発光点が、先端に向かって明滅します。','光点を減らし、一本ずつ腕を追ってください。','腕ごとの光点数',11,3,20,2],
 ['Feather Star','ウミユリの羽枝','海底から伸びた茎の先で羽根状の腕が潮に流されます。','腕の本数を減らすと、小さな枝の列が見えます。','腕の本数',12,5,22,4],
 ['Black Smoker','熱水噴出孔の煙','岩の煙突から湧く粒の束が上昇し、渦を巻いて広がります。','横流れを強めて、上に行くほど煙が曲がる様子を見てください。','横流れ',115,0,250,15],
 ['Sea Angel','クリオネの翼足','半透明の体の両側で小さな翼が折り返します。','振れ幅を広げて、両翼の先端の軌道を追ってください。','翼の振れ幅 °',38,8,65,23],
 ['Lanternfish','ハダカイワシの発光列','魚の腹側に並ぶ光点だけが、一列ずつ暗がりに浮かびます。','群れを小さくして、魚ごとに異なる点滅を見てください。','魚の数',8,3,14,1],
 ['Glass Basket','カイロウドウケツの骨格','透明な筒に縦糸と斜めの格子が重なり、反射が流れます。','格子を粗くし、奥の線と手前の線を見比べてください。','縦の骨の本数',20,8,38,10],
 ['Gulper','フクロウナギの大口','袋のような大きな口が開き、細い尾の先に光がともります。','口の深さを変えて胴から尾に続く輪郭を見てください。','口の深さ',156,48,201,17],
 ['Chain Colony','クダクラゲの光の鎖','一本の軸に連なる小さな袋が順に縮み、細い触手が後を引きます。','袋を減らし、縮みが隣に伝わる様子を見てください。','袋の数',26,9,46,14],
 ['Survey Lights','潜水艇の探照灯','海底を横切る二本の光が、漂う粒と岩の縁を照らします。','照射角を絞り、光の中に入る粒を追ってください。','光の半角 °',16,5,29,10]
];
export const study_abyss={
 title:'深海の光と造形',
 studies:abyssRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['拡大率％',100,55,170]],
  draw:scene=>abyssFrame(id,scene)
 }))
};
function abyssFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,zoom],palette:C,d3}){
 const {PI,sin,cos,exp,abs,min,max,sqrt,atan2,floor}=Math,T=2*PI,t=frame*speed/4000+seed*.093;
 const [a,b,c,d]=C,ink='#020612',white='#f2ffff',frac=x=>x-floor(x);
 const ramp=d3.interpolateRgbBasis([ink,...C,white]);
 const tones=Array.from({length:101},(_,i)=>ramp(i/100)),tone=x=>tones[Math.round(100*max(0,min(1,x)))];
 function fill(k,o=1){g.fillStyle=k;g.globalAlpha=o;g.fill()}
 function pen(k,w=1.5,o=1){g.strokeStyle=k;g.lineWidth=w;g.globalAlpha=o;g.stroke()}
 function oval(x,y,r,h,k,o=1,p=0){g.beginPath();g.ellipse(x,y,r,h,p,0,T);fill(k,o)}
 function dot(x,y,r,k=d,o=1){oval(x,y,r,r,k,o)}
 function path(m,fn,start=true){if(start)g.beginPath();for(let i=0;i<=m;i++)g.lineTo(...fn(i/m))}
 function curve(fn,k,w=2,o=1,m=72){path(m,fn);pen(k,w,o)}
 function shape(P,k,o=1){g.beginPath();for(const p of P)g.lineTo(...p);g.closePath();fill(k,o)}
 function line(x,y,X,Y,k,w=2,o=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);pen(k,w,o)}
 function at(x,y,p,fn){g.save();g.translate(x,y);g.rotate(p);fn();g.restore()}
 function pair(fn){for(const s of [-1,1]){g.save();g.scale(s,1);fn(s);g.restore()}}
 function glow(x,y,r,k,o){
  const h=g.createRadialGradient(x,y,0,x,y,r);h.addColorStop(0,k);h.addColorStop(1,'transparent');dot(x,y,r,h,o)
 }
 function lamp(x,y,r,k=d,o=1){glow(x,y,r*5,k,.82*o);dot(x,y,r,k,o);dot(x,y,r*.53,white,o)}
 g.save();g.translate(450,270);g.scale(zoom/100,zoom/100);
 g.lineJoin='round';g.lineCap='round';g.fillStyle=pickInk("深海",ink);g.fillRect(-840,-510,1680,1020);
 glow(-62,-221,580,pickInk("海中光",tone(.46)),.24);
 for(let j=1;j<=155;j++){
  const x=525*sin(j*178+seed)+18*cos(j+t*.3),y=615*(frac(j*.618+t*.013)-.5);
  dot(x,y,1+.67*cos(j),pickInk("浮遊物",c),.18+.13*sin(t+j))
 }
 switch(id){
 case 0:
  at(-42,28+13*sin(t),.06*sin(t),()=>{
   const x=298+31*sin(t),y=-113+42*cos(t*1.3);
   shape([[-145,0],[-302,-83],[-283,11],[-299,86]],pickInk("ひれ",a));
   for(let j=-5;j<=5;j++)line(-152,0,-279,14*j+10*sin(t),pickInk("ひれ",c),2,.53);
   oval(-8,10,203,154,pickInk("魚体",ink));pen(pickInk("魚体",b),3);
   for(let i=0;i<14;i++)line(-143+i*16,-103-38*sin(i*.22),-172+i*16,-154-45*sin(i*.22),pickInk("ひれ",b),3);
   shape([[35,69],[218,-39],[240,132]],pickInk("口",ink));
   for(let i=0;i<12;i++){
    const X=72+11*i,Y=48-i*6;
    shape([[X,Y],[X+7,Y-4],[X-8,Y+25+10*sin(i)]],pickInk("歯",d));
    shape([[X,76+i*3],[X+7,78+i*3],[X-9,55+i*2]],pickInk("歯",c))
   }
   line(56,61,206,-29,pickInk("口",c),4);line(56,67,215,114,pickInk("口",c),5);
   dot(74,-63,28,pickInk("目",b));dot(80,-63,19,pickInk("目",ink));lamp(87,-70,6,pickInk("目",d));
   g.beginPath();g.moveTo(31,-138);g.quadraticCurveTo(192,-285,x,y);pen(pickInk("誘引灯",c),4);
   glow(x,y,n,pickInk("誘引灯",c),.71);glow(x,y,n*1.32,pickInk("誘引灯",d),.22);lamp(x,y,13,pickInk("誘引灯",d));
   for(let i=0;i<11;i++)lamp(-155+18*i,47+28*cos(i*.3),3,pickInk("発光点",c))
  });break;
 case 1:{
  const body=u=>[364-727*u,81*sin(5*u-t)+17*sin(11*u+t)],r=u=>42-38*u;
  for(let i=0;i<=168;i++){
   const u=i/168,[x,y]=body(u),p=T*n*u-2*t;
   line(x,y-r(u),x-14+9*sin(p),y-r(u)-(33+20*cos(p))*(1-u*.64),pickInk("背びれ",tone(.64+.27*sin(p))),3)
  }
  path(144,u=>[body(u)[0],body(u)[1]-r(u)]);path(144,u=>[body(1-u)[0],body(1-u)[1]+r(1-u)],false);fill(pickInk("魚体",c),.83);
  for(let k=-2;k<=2;k++)curve(u=>[body(u)[0],body(u)[1]+k*r(u)*.34],pickInk("体側の線",k===0?d:a),1.5,.72);
  const [x,y]=body(0);oval(x,y,45,43,pickInk("魚体",c));dot(x+14,y-8,13,pickInk("目",ink));dot(x+18,y-13,4,pickInk("目",white));
  for(let i=0;i<4;i++)curve(u=>[x-118*u,y-32-u*(77+10*i)+18*sin(5*u+t)*u],pickInk("飾りひれ",b),3);break}
 case 2:{
  g.translate(-46,24);g.rotate(.21*sin(t));
  const shell=u=>{const r=237*exp(3.18*(u-1)),p=T*2.78*(u-1);return [r*cos(p),r*sin(p)]};
  for(let i=0;i<n;i++){
   const u=i/n,[x,y]=shell(u),[X,Y]=shell(u-1/2.78);
   const [x2,y2]=shell(u+1/n);
   path(16,v=>shell(u+v/n));
   g.quadraticCurveTo(.68*x2-.23*y2,.68*y2+.23*x2,...shell(u+1/n-1/2.78));
   path(16,v=>shell(u+(1-v)/n-1/2.78),false);
   g.quadraticCurveTo(.68*x-.23*y,.68*y+.23*x,x,y);
   fill(pickInk("殻",tone(.52+.37*cos(T*u-t))),.79);
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(.68*x-.23*y,.68*y+.23*x,X,Y);pen(pickInk("隔壁",d),2)
  }
  curve(shell,pickInk("らせん",white),2,.9,380);break}
 case 3:{
  g.translate(0,9*sin(t));g.rotate(.16*sin(t*.7));
  pair(s=>{
   const w=90+20*sin(t*2);
   shape([[0,-218],[w,-106],[22,-61]],pickInk("ひれ",b),.64);
   for(let j=0;j<5;j++){
    const arm=u=>[14+j*7+(j*42+40)*u+31*u*sin(8*u-t*2+j+s),38+u*(186-21*j)+17*u*cos(j+t+4*u)];
    curve(arm,pickInk("腕",c),3,.74);
    for(let i=1;i<=n;i++)lamp(...arm(i/n),2.9,pickInk("発光点",d),.6+.39*cos(7*i/n-3*t+j))
   }
  });
  path(100,u=>[63*sin(T*u)*(1-.46*cos(T*u)),-106-115*cos(T*u)]);fill(pickInk("外套膜",b),.65);pen(pickInk("外套膜",c));
  for(let i=-6;i<=6;i++)curve(u=>[8*i*sin(PI*u),-211+207*u],pickInk("筋",c),1,.45);
  oval(0,14,59,42,pickInk("頭",a));pair(()=>lamp(46,14,9,pickInk("発光点",d)));break}
 case 4:{
  curve(u=>[23*sin(4*u+t)*u,273-u*201],pickInk("茎",b),13);
  g.translate(23*sin(4+t),72);
  for(let j=0;j<n;j++){
   const p=2.99*(j/(n-1)-.5);
   const stem=u=>[306*u*sin(p)+44*u*u*sin(t+p),-263*u*cos(p)-74*u*u*sin(t+p)*sin(p)];
   curve(stem,pickInk("腕",c),2.4);
   for(let i=2;i<39;i++){
    const u=i/40,[x,y]=stem(u),[X,Y]=stem(u+.01),q=atan2(Y-y,X-x);
    at(x,y,q,()=>pair(()=>line(0,0,22*sin(PI*u),18*sin(PI*u),pickInk("羽枝",tone(.47+.41*u)),1.6)))
   }
   lamp(...stem(1),3,pickInk("先端の光",d))
  }break}
 case 5:{
  for(let j=-1;j<=1;j++){
   const x=j*191,y=39+67*abs(j);
   for(let i=0;i<410;i++){
    const u=frac(i*.618+t*.137+j*.22),r=7+66*u;
    dot(x+n*u*u+r*(sin(i*45)+.55*cos(11*u-t*2+j)),y-u*493,2+9*u,pickInk("噴煙",tone(.88-u*.8)),.35*(1-u))
   }
   shape([[x-107,280],[x-36,y+63],[x-23,y],[x+26,y],[x+50,y+91],[x+115,280]],pickInk("噴出孔",a));
   for(let i=-4;i<=4;i++)line(x+i*5,y,x+i*21,273,pickInk("岩の筋",b),3,.48);
   glow(x,y,72,pickInk("熱源",d),.85);oval(x,y,24,6,pickInk("熱源",white))
  }break}
 case 6:
  at(17*sin(t),18*cos(t),.17*sin(t*.5),()=>{
   pair(()=>{
    at(39,-38,n*PI/180*sin(2.6*t),()=>{
     path(96,u=>[184*sin(PI*u)**2,55*sin(T*u)+23*cos(2*t)*sin(PI*u)]);
     fill(pickInk("翼足",c),.29);pen(pickInk("翼足",d),1.8);for(let j=1;j<6;j++)curve(u=>[182*u,(j-3)*11*sin(PI*u)+u*22*cos(t*2)],pickInk("翼の筋",d),1,.48)
    });
    line(28,-105,46,-177,pickInk("触角",c),9,.68);lamp(46,-177,5,pickInk("発光部",d))
   });
   path(120,u=>[72*sin(T*u)*(1+.53*cos(T*u)),32-171*cos(T*u)]);fill(pickInk("胴",c),.32);pen(pickInk("胴",d),2);
   pair(()=>oval(36,-71,21,38,pickInk("内部",b),.92,.48));oval(0,4,27,76,pickInk("内部",b),.83);glow(0,-21,79,pickInk("発光部",d),.58)
  });break;
 case 7:
  for(let j=0;j<n;j++){
   const u=frac(j*.618+t*(.049+.008*(j%4)));
   at(1120*u-560,180*sin(j*35)+23*sin(t+j),.18*cos(t+j),()=>{
    const s=.68+.26*sin(j*17);g.scale(s,s);
    shape([[-63,0],[-118,-33],[-107,0],[-118,33]],pickInk("尾びれ",a));
    oval(0,0,87,35,pickInk("魚体",ink));pen(pickInk("魚体",b),1.5);lamp(57,-6,6,pickInk("目",d));
    for(let i=-6;i<=6;i++)lamp(11*i,28-i*i*.36,3.5,pickInk("発光列",c),.59+.4*sin(i*.53-3*t+j))
   })
  }break;
 case 8:{
  const surface=(p,u)=>{
   const r=100+48*u+35*cos(6*u);
   return [r*sin(p)+42*u*u*sin(t),198-381*u+28*cos(p)]
  };
  for(let j=0;j<n;j++){
   const p=j*T/n+t*.31;
   for(const s of [-1,0,1])curve(u=>surface(p+4*s*u,u),pickInk("骨格",s?c:d),s?1.2:2.2,.53+.35*cos(p));
   const [x,y]=surface(p,0);line(x,y,x*1.41,271,pickInk("根元",b),1.5)
  }
  for(let j=0;j<=16;j++)curve(u=>surface(T*u,j/16),pickInk("横の網目",c),1.6,.58);
  curve(u=>surface(T*u,1),pickInk("上縁",d),4);break}
 case 9:{
  const h=n*(.55+.44*cos(1.6*t));
  const tail=u=>[-127+481*u,-48+152*u*sin(8*u-t)];
  for(let i=0;i<140;i++)line(...tail(i/140),...tail((i+1)/140),pickInk("尾",tone(.31+i*.0036)),2+54*(1-i/140)**3);
  lamp(...tail(1),8,pickInk("尾の光",d));
  g.beginPath();g.moveTo(-347,-87);g.quadraticCurveTo(-273,2*h+28,-97,-42);g.closePath();fill(pickInk("口の袋",b),.65);pen(pickInk("口の袋",c),3);
  shape([[-362,-94],[-119,-81],[-74,-39]],pickInk("上あご",a));
  line(-359,-93,-105,-47,pickInk("上あご",d),3);lamp(-162,-70,6,pickInk("目",d));
  for(let j=1;j<18;j++){
   const u=j/18;line(-347+250*u,-87+45*u,-347+250*u-88*u*(1-u),-87+45*u+(4*h+180)*u*(1-u),pickInk("袋の筋",c),1.5,.53)
  }break}
 case 10:{
  const spine=u=>[706*(u-.5),-63+75*cos(8*u-t)];
  curve(spine,pickInk("主軸",c),3);
  for(let j=0;j<n;j++){
   const u=j/n,[x,y]=spine(u),f=.5+.5*cos(T*2*u-t*2);
   curve(v=>[x+v*42*sin(v*7-t*1.4+j*.2),y+v*(130+71*cos(j*32))],pickInk("触手",c),1.3,.56);
   oval(x,y-15,10+7*f,19+11*f,pickInk("浮き袋",b),.63,.44);pen(pickInk("浮き袋",d),1.4);lamp(x,y,3+2*f,pickInk("発光点",d),.33+.67*f)
  }break}
 case 11:{
  const x=-212+78*cos(t*.56),y=-58+54*sin(t*.7),angle=.42+.23*sin(t);
  const floorY=X=>202+22*sin(X/44)+9*cos(X/13)+5*sin(X*.4);
  path(480,u=>[1740*u-870,floorY(1740*u-870)]);g.lineTo(870,540);g.lineTo(-870,540);fill(pickInk("海底",ink));
  for(const s of [-1,1]){
   const p=angle+s*.18,h=n*PI/180;
   const light=g.createLinearGradient(x,y,x+721*cos(p),y+721*sin(p));
   light.addColorStop(0,d);light.addColorStop(1,'transparent');
   g.save();g.beginPath();g.moveTo(x,y);g.arc(x,y,835,p-h,p+h);g.closePath();g.clip();
   for(let j=0;j<240;j++)dot(j*31%937-396,241*sin(j*73)+13*sin(t+j),1+j%3,pickInk("照らされた粒",c),.84);
   path(480,u=>[1740*u-870,floorY(1740*u-870)]);pen(pickInk("海底の縁",d),4,.78);
   g.lineTo(870,-520);g.lineTo(-870,-520);fill(pickInk("探照灯",light),.37);g.restore()
  }
  at(x,y,angle,()=>{
   line(-136,-22,-136,24,pickInk("船体",c),6);line(-114,44,-16,44,pickInk("船体",b),6);
   oval(-68,0,65,41,pickInk("船体",b));dot(-21,0,29,pickInk("窓",a));dot(-19,0,20,pickInk("窓",c));dot(-14,-6,7,pickInk("窓",d));lamp(0,0,9,pickInk("灯り",d))
  });break}
 }
 g.restore()
}
