// The still garden and its moving details share a deterministic virtual clock.
const gardenRows=[
 ['Moon Window','丸窓の月','丸窓の奥に山と松を重ね、月の前を細い雲が通り過ぎます。','雲の数を減らすと月と松の輪郭が際立ちます。','雲の筋数',14,3,32,5],
 ['Firefly Bank','蛍の岸辺','川辺を漂う蛍が少しずつ違う周期で明滅し、水面に光を落とします。','数を減らし、一匹の蛍と反射の対応を追ってください。','蛍の数',105,10,230,3],
 ['Koi Moon','月を横切る鯉','池に映る月を鯉が横切り、尾の動きに合わせて波紋が残ります。','一匹にして、尾びれの動きと波紋の位置を比べてください。','鯉の数',7,1,15,8],
 ['Lantern Walk','石灯籠の小径','曲がりくねった飛び石の両脇を、灯籠の明かりが奥から順に照らします。','灯籠の間隔を変え、道の曲がり方を見てください。','灯籠の組数',7,3,11,9],
 ['Glass Bells','軒先の風鈴','半透明の風鈴と短冊が、庭を通る風に少し遅れて揺れます。','数を減らし、ガラスと短冊の揺れの差を見てください。','風鈴の数',7,2,13,10],
 ['Night Bloom','宵に開く花','細長い花びらが外側からほどけ、中心のしべが光を受けます。','花びらを減らして、外側と内側の開く順番を比べてください。','外側の花びら',23,9,38,2],
 ['Paper Shadows','障子に映る枝影','障子を透かす柔らかな明かりの前で、枝と葉の影が揺れます。','枝を減らし、桟をまたぐ葉の輪郭を見てください。','枝の数',13,5,25,12],
 ['Arch Reflection','太鼓橋の水鏡','弓なりの橋と水面に映る橋が、波のたびに一つの輪を描き直します。','水面の揺れを大きくして、上下の輪郭を比べてください。','波の幅',10,1,33,1],
 ['Wisteria Veil','藤棚の月明かり','大小の花が連なる藤の房を月の前に垂らし、風を端から伝えます。','房の数を変え、月が見え隠れする間を探してください。','藤の房数',31,9,58,15],
 ['Stone Basin','手水鉢の一滴','筧から落ちる一滴を起点に、石の鉢の中で明るい輪が広がります。','波紋を減らすと、一滴が落ちてから縁に届くまでを追えます。','残る波紋の数',5,1,10,0],
 ['Maple Canopy','夜紅葉の天蓋','見上げた枝の先に切れ込みの深い紅葉を重ね、葉の隙間に夜空を残します。','葉の数を減らして一枚ずつの回転を見てください。','枝ごとの葉数',16,4,29,14],
 ['Drifting Lights','水路の送り灯','奥から手前へ流れる灯籠と、細かく揺れる光の帯で水路の奥行きを描きます。','灯籠を減らし、近づくほど長くなる反射を見てください。','灯籠の数',38,6,75,17]
];
export const study_garden={
 title:'月夜と夜の庭',
 studies:gardenRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['明かり％',100,35,150]],
  draw:scene=>gardenFrame(id,scene)
 }))
};
function gardenFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,light],art:R,palette:C,d3}){
 const {PI,sin,cos,sqrt,min,max,abs,pow}=Math,T=2*PI,L=light/100;
 let z=seed;
 const rnd=()=> (z=Math.imul(z,1664525)+1013904223>>>0)/4294967296;
 const t=frame*speed/4000+rnd()*T,frac=x=>x-Math.floor(x),clip=x=>max(0,min(1,x));
 const bg=R?R.bg:'#050918',ramp=d3.interpolateRgbBasis([bg,...C]);
 const hues=Array.from({length:121},(_,i)=>ramp(i/120)),ink=u=>hues[Math.round(120*clip(u))];
 function fill(c,a=1){g.globalAlpha=clip(a);g.fillStyle=c;g.fill()}
 function pen(c,w,a=1){g.globalAlpha=clip(a);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
 function rect(x,y,w,h,c,a=1){g.globalAlpha=clip(a);g.fillStyle=c;g.fillRect(x,y,w,h)}
 function line(x,y,X,Y,c,w=1,a=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);pen(c,w,a)}
 function oval(x,y,r,h,c,a=1,p=0){g.beginPath();g.ellipse(x,y,r,h,p,0,T);fill(c,a)}
 function poly(pts,c,a=1){g.beginPath();for(const v of pts)g.lineTo(...v);g.closePath();fill(c,a)}
 function glow(x,y,r,c,a){
  const d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,c);d.addColorStop(1,'transparent');oval(x,y,r,r,d,L*a);
 }
 function sky(h=540){
  const d=g.createLinearGradient(0,0,0,h);d.addColorStop(0,R?C[0]:bg);d.addColorStop(1,R?C[1]:ink(.58*L));rect(0,0,900,h,pickInk("空",d));
 }
 function moon(x,y,r){glow(x,y,r*(R?1+2.7*R.t:2.2),pickInk("月",C[2]),R?R.t:.58);oval(x,y,r,r,pickInk("月",C[3]),L)}
 function hills(y){
  for(let j=0;j<3;j++){
   g.beginPath();g.moveTo(0,580);
   for(let x=0;x<=900;x+=4)g.lineTo(x,y+37*j+32*sin(x*.012+3*j)+13*cos(.031*x+seed+j)+3*sin(.099*x));
   g.lineTo(900,580);fill(pickInk("山並み",R?d3.interpolateRgb(C[0],bg)(.45+j*.2):ink(.29-.11*j)));
  }
 }
 g.save();g.lineCap='round';g.lineJoin='round';rect(0,0,900,540,bg);
 switch(id){
 case 0:
  g.save();g.beginPath();g.arc(450,270,228,0,T);g.clip();
  sky();moon(532,183,76);
  for(let j=0;j<n;j++){
   const x=frac(rnd()+t*(.018+.019*rnd()))*820+40;
   oval(x,99+168*rnd(),50+109*rnd(),2+6*rnd(),C[1],R ? .6:.32);
  }
  hills(291);
  line(246,426,329,252,bg,15);line(329,252,306,185,bg,10);
  for(let j=0;j<12;j++){
   const x=225+rnd()*200,y=172+rnd()*146;
   line(316,270,x,y,bg,4);
   for(let k=0;k<9;k++)oval(x+33*rnd()-16,y-10*rnd()+sin(t+j),18,8,bg);
  }
  g.restore();g.beginPath();g.arc(450,270,234,0,T);pen(C[1],4,.68);
  for(let j=0;j<5;j++)line(177,452+j*14,723,452+j*14,ink(.12+.032*j),7);
  break;
 case 1:
  sky(320);hills(216);rect(0,335,900,205,pickInk("水面",ink(.09)));
  for(let j=0;j<185;j++){
   const x=900*rnd(),y=340+rnd()*200;
   line(x,y,x+rnd()*72,y,pickInk("水面",C[1]),1.4,.22);
  }
  for(let j=0;j<n;j++){
   const x=900*rnd()+43*cos(t+j),y=78+250*rnd()+25*sin(t*1.5+j),b=.12+.88*pow(.5+.5*sin(t*(2+rnd())+j),3);
   glow(x,y,31,pickInk("蛍",C[2]),b);oval(x,y,2.6,2.6,pickInk("蛍",C[3]),b*L);
   const Y=343+(335-y)*.57;
   for(let k=0;k<6;k++){const X=x+10*sin(t*3+k+j);line(X-7,Y+4*k,X+7,Y+4*k,pickInk("反射",C[2]),2,b*.51*L)}
  }
  for(let j=0;j<160;j++){
   const x=rnd()*900;line(x,548,x+24*sin(t+j),540-rnd()*86,pickInk("岸辺の草",bg),4);
  }break;
 case 2:
  sky();moon(450,268,186);
  for(let j=0;j<n;j++){
   const p=t*.6+T*j/n,x=450+308*sin(p),y=270+167*sin(2*p+j*.72),r=26+17*rnd();
   const a=Math.atan2(334*cos(2*p+j*.72),308*cos(p));
   g.save();g.translate(x,y);g.rotate(a);
   const h=16*sin(t*6+j),c=j%2?C[0]:bg;
   poly([[-r*.42,0],[-r*1.65,h-14],[-r*1.31,h],[-r*1.65,h+14]],pickInk("鯉",c));
   oval(0,0,r,r*.38,pickInk("鯉",c));pen(pickInk("模様",C[2]),1.4,.66);oval(r*.32,-1,r*.34,r*.23,pickInk("模様",C[1]));
   oval(-r*.27,4,r*.22,r*.15,pickInk("模様",C[2]));oval(.74*r,-5,2,2,pickInk("鯉",C[3]));
   const u=frac(t*1.7+j*.23);
   g.beginPath();g.ellipse(-r*(1.35+u),h*.45,6+u*33,6+u*32,0,0,T);pen(pickInk("波紋",C[2]),1.7,1-u);g.restore();
  }break;
 case 3:{
  sky(233);hills(125);
  const path=u=>450+158*sin(5.8*u+.4)*(.4+u);
  for(let k=0;k<25;k++){const u=k/24;oval(path(u)+12*cos(PI*k),207+326*u*u,18+56*u,2+10*u,pickInk("飛び石",ink(.26+.06*sin(k))))}
  for(let j=0;j<n;j++)for(const side of [-1,1]){
   const u=(j+.45)/n,x=path(u)+side*(59+157*u),y=213+325*u*u,s=.22+u,b=.53+.43*sin(t*2-u*6);
   g.save();g.translate(x,y);g.scale(s,s);
   rect(-9,-92,18,92,pickInk("灯籠",C[0]));rect(-25,-9,50,9,pickInk("灯籠",ink(.21)));rect(-28,-84,56,10,pickInk("灯籠",ink(.24)));
   rect(-21,-122,42,38,pickInk("灯籠",ink(.31)));rect(-16,-118,32,29,pickInk("灯火",C[3]),b*L);
   poly([[-44,-120],[0,-148],[44,-120]],pickInk("灯籠",ink(.25)));oval(0,-150,7,7,pickInk("灯籠",C[1]));glow(0,-102,80,pickInk("灯火",C[2]),b);g.restore();
  }break;
 }
 case 4:
  sky();for(let j=0;j<65;j++)oval(900*rnd(),540*rnd(),42,42,pickInk("光のぼけ",C[j%3]),.086);
  for(let j=0;j<n;j++){
   const r=min(62,335/n),y=100+152*rnd(),p=.28*sin(t*2-j*.72);
   g.save();g.translate(900*(j+.5)/n,0);g.rotate(p*.29);line(0,0,0,y,pickInk("吊り糸",C[3]),1.4);
   g.translate(0,y);g.rotate(p);
   g.beginPath();g.arc(0,0,r,PI,T);g.lineTo(r,r*.32);g.lineTo(-r,r*.32);g.closePath();fill(pickInk("風鈴",C[2]),.27);pen(pickInk("風鈴",C[3]),2,L);
   oval(0,r*.32,r,r*.21,pickInk("風鈴",C[1]),.6);pen(pickInk("風鈴",C[3]),1.4,L);oval(-r*.47,-r*.48,5,9,pickInk("風鈴",C[3]),L,.56);
   line(0,0,0,73,pickInk("吊り糸",C[3]),1);oval(0,r*.43,6,8,pickInk("風鈴",C[2]));g.translate(0,73);g.rotate(.48*sin(t*2-j*.72-.8));
   rect(-r*.32,0,r*.64,109,pickInk("短冊",C[j%3]),.92);line(0,18,0,79,pickInk("短冊",C[3]),2,.58);g.restore();
  }break;
 case 5:
  glow(450,270,295,pickInk("背景光",C[0]),.67);
  for(let j=0;j<3;j++){
   const count=n-3*j,b=.5+.5*sin(t-j*.63);
   for(let k=0;k<count;k++){
    const a=T*k/count+j*.34+t*.08,r=(236-j*51)*(.54+.46*b),w=(.72+1.4/count)*r*PI/count;
    g.save();g.translate(450,270);g.rotate(a);g.beginPath();g.moveTo(0,0);
    g.quadraticCurveTo(-w*2,-r*.58,0,-r);g.quadraticCurveTo(w*2,-r*.58,0,0);
    fill(pickInk("花弁",ink(.37+.17*j+.12*sin(a))),.88);pen(pickInk("花弁",C[3]),1.3,L*.77);line(0,0,0,-r*.93,pickInk("花脈",C[3]),.92,.43*L);g.restore();
   }
  }
  for(let k=0;k<65;k++){const a=k*2.4+t*.16,r=12+35*rnd();line(450,270,450+r*cos(a),270+r*sin(a),pickInk("雄しべ",C[2]),1.5);oval(450+r*cos(a),270+r*sin(a),2,2,pickInk("花粉袋",C[3]),L)}
  break;
 case 6:
  rect(0,0,900,540,pickInk("障子",C[0]));glow(467+124*sin(t*.39),258,689,pickInk("透過光",C[3]),1);
  for(let j=0;j<n;j++){
   const x=900*rnd(),y=520*rnd(),side=x<470?-1:1;
   g.beginPath();g.moveTo(450+side*500,532);g.quadraticCurveTo(x+side*165,y+51,x,y);pen(pickInk("枝",bg),6,.66);
   for(let k=0;k<13;k++){
    const a=k*.49+.27*sin(t*2+j+k*.25),r=24+61*rnd();
    oval(x+r*cos(a),y+r*sin(a),14+24*rnd(),7,pickInk("葉",bg),.72,a);
   }
  }
  for(let x=0;x<=900;x+=90)rect(x-4,0,8,540,pickInk("桟",bg));
  for(let y=0;y<=540;y+=90)rect(0,y-4,900,8,pickInk("桟",bg));
  rect(438,0,24,540,pickInk("桟",bg));break;
 case 7:{
  sky(322);moon(610,111,65);hills(246);rect(0,321,900,219,pickInk("水面",ink(.15)));
  for(const side of [1,-1]){
   g.save();g.translate(0,321);g.scale(1,side);
   const arch=x=>-145*sqrt(max(0,1-((x-450)/319)**2));
   for(let i=0;i<=638;i++){
    const x=131+i,y=arch(x),d=side===1?0:n*sin(t*3+y*.42);
    line(x+d,y,x+d,y-21,pickInk("橋と映り込み",side===1?bg:C[0]),2);
    if(i%29===0)line(x+d,y-21,x+d,y-52,pickInk("橋と映り込み",C[1]),4);
    line(x+d,y-52,x+d,y-56,pickInk("橋と映り込み",C[2]),2,L*.8);
   }
   g.restore();
  }
  rect(0,321,900,219,pickInk("水面",C[1]),.24);
  for(let i=0;i<205;i++){
   const x=900*rnd()+n*cos(t*2+i),y=322+215*rnd();line(x,y,x+43*rnd(),y,pickInk("さざ波",C[2]),1.3,.32*L);
  }break;
 }
 case 8:
  sky();moon(502,254,157);
  for(let j=0;j<n;j++){
   const x=900*rnd(),h=125+355*rnd(),p=t*1.6-x*.009;
   for(let k=0;k<36;k++){
    const u=k/36,w=3+13*(1-u);
    oval(x+39*u*sin(p+u)+w*cos(k*2.4),h*u,w,w*.73,pickInk("藤",ink(.22+.58*rnd())),.9,k);
   }
  }break;
 case 9:{
  sky();oval(450,406,338,109,pickInk("鉢",bg));oval(450,369,338,111,pickInk("鉢",ink(.37)));oval(450,369,286,87,pickInk("水面",ink(.12)));
  line(0,43,404,151,pickInk("竹筒",C[0]),71);line(0,28,404,136,pickInk("竹筒",C[1]),15);oval(404,151,21,37,pickInk("竹筒",C[2]));oval(404,151,15,29,pickInk("竹筒",bg));
  const p=frac(t*1.37);
  oval(409,166+197*p*p,6,9,pickInk("しずく",C[3]),L);
  for(let j=0;j<n;j++){
   const u=(p+j)/n;g.beginPath();g.ellipse(409,368,236*u,68*u,0,0,T);pen(pickInk("波紋",C[2]),2.7,(1-u)*L);
  }break;
 }
 case 10:
  sky();moon(450,250,113);
  for(let j=0;j<22;j++){
   const a=T*j/22,x=450+270*cos(a),y=270+178*sin(a);
   line(450+624*cos(a),270+624*sin(a),x,y,pickInk("枝",bg),9);
   for(let k=0;k<n;k++){
    const X=x+226*rnd()-113,Y=y+190*rnd()-95,r=15+36*rnd(),p=rnd()*T+.35*sin(t+j+k);
    const pts=[[X,Y]];
    for(let i=0;i<15;i++){
     const b=p+(i-7)*.33,h=r*(i%2?1:.34)*(1-.051*abs(i-7));
     pts.push([X+h*cos(b),Y+h*sin(b)]);
    }
    poly(pts,pickInk("紅葉",ink(.14+.69*rnd())),.92);line(X,Y,X+r*cos(p),Y+r*sin(p),pickInk("葉脈",C[3]),.9,.54*L);
   }
  }break;
 case 11:{
  sky(161);hills(70);rect(0,173,900,367,pickInk("水路",bg));
  const lamps=Array.from({length:n},()=>[frac(rnd()+t*.095),rnd()-.5,rnd()*T]).sort((a,b)=>a[0]-b[0]);
  for(const [u,d,p] of lamps){
   const y=179+395*u*u,x=450+d*(256+648*u)+34*sin(p+t),s=.19+u*u,b=.75+.19*cos(t*3+p);
   g.save();g.translate(x,y);g.scale(s,s);
   for(let j=0;j<19;j++){
    const X=11*sin(j*2+t*3+p);line(X-23,j*6,X+23,j*6,pickInk("反射",C[2]),4,(1-j/19)*b*L);
   }
   rect(-32,-53,64,52,pickInk("灯籠",C[1]));rect(-28,-49,56,44,pickInk("灯火",C[3]),b*L);line(-37,0,37,0,pickInk("灯籠",C[0]),6);glow(0,-26,76,pickInk("灯火",C[2]),b);g.restore();
  }break;
 }
 }
 g.restore();
}
