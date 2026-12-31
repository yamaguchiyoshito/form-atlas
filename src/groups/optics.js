// Stylized optics. The palette supplies display colors, not calibrated wavelengths.
const opticsRows=[
 ['Glass Spectrum','三角プリズムの光束','一本の光が三角形を通り、色ごとの細い筋に分かれます。','分散の幅を広げて、出口から遠いほど色が離れる様子を見てください。','分散の幅',138,32,190,19],
 ['Slit Envelope','一筋のすき間','細いすき間を通った光の強弱を、中央の明るい帯と両側の縞で描きます。','すき間を広げると、中央の帯が狭くなります。','すき間の幅',12,5,26,10],
 ['Twin Slits','二重スリットの光帯','二つのすき間からの光が重なる明暗を、光の帯と強度曲線で示します。','間隔を変え、中央の明るい領域に入る縞の数を比べてください。','スリット間隔',18,6,36,2],
 ['Newton Rings','ニュートンリング','丸い面と平面の間の薄い隙間を、外側ほど細かくなる同心円で表します。','輪の数を増やし、中心付近の濃淡が反転する瞬間を見てください。','輪の数',18,4,34,9],
 ['Film Colors','薄膜を流れる色','厚みがゆっくり変化する膜を、流れる色の縞として描きます。','縞を減らすと、膜全体のうねりが見やすくなります。','縞の密度',7,2,15,19],
 ['Aperture Star','絞りの光芒','多角形の絞りの辺に直交する光を、夜の光源の周りに伸ばします。','羽根を奇数と偶数に変えて、向かい合う光の重なりを見比べてください。','絞りの羽根',7,3,14,17],
 ['Grating Fan','回折格子の扇','格子を通る光を中央の直進光と両側に開く色の束で描きます。','格子間隔を狭くすると、光の束が外に開きます。','格子間隔',16,11,29,0],
 ['Double Image','複屈折の二重像','回転する透明な板の内側で、背景の線と円が二つにずれて見えます。','ずれ幅を広げ、板の縁で線が分かれる位置を追ってください。','像のずれ幅',27,4,64,11],
 ['Polar Windows','偏光板の窓','向きの異なる偏光板を並べ、手前の板の回転で透過光の明暗を変えます。','列を減らして、隣の窓と暗くなる時刻を比べてください。','窓の列数',10,4,16,3],
 ['Chromatic Focus','色ごとにずれる焦点','レンズを通った光線が色によって違う距離で交わります。','焦点のずれを小さくし、光が一点へ近づく様子を見てください。','焦点のずれ',83,8,126,1],
 ['Disc Glint','円盤の虹','回転する細い溝の円盤に、扇形の色の反射を重ねます。','光源の数を変え、色の束が交わる場所を探してください。','光源の数',3,1,6,23],
 ['Mirror Caustic','鏡筒に集まる光','円形の鏡に平行な光を当て、反射した直線の束が描く曲線を見せます。','光線を減らすと、曲線を形作る一本ずつの直線を追えます。','光線の数',145,14,250,15]
];
export const study_optics={
 title:'光の分散と回折',
 studies:opticsRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['光の強さ％',100,35,150]],
  draw:scene=>opticsFrame(id,scene)
 }))
};
function opticsFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,light],palette:C,d3}){
 const {PI,cos,sin,abs,min,max,sqrt,pow,exp}=Math,T=2*PI,L=light/100,t=frame*speed/4000+seed*.093;
 const bg='#040713',clip=x=>max(0,min(1,x)),ramp=d3.interpolateRgbBasis([bg,...C]);
 const hues=Array.from({length:161},(_,i)=>ramp(i/160)),ink=u=>hues[Math.round(clip(u)*160)];
 // Retain calculated intensity when a user sets a light's hue. Uniform
 // fill would erase the fringes, rings, or the polarized light pattern.
 const ramps=new Map();
 function lightInk(label,level){
  const original=ink(level),color=pickInk(label,original);
  if(color===original)return original;
  if(!ramps.has(color))ramps.set(color,d3.interpolateRgb(pickInk('地色',bg),color));
  return ramps.get(color)(clip(level));
 }
 function pen(c,w,a=1){g.strokeStyle=c;g.lineWidth=w;g.globalAlpha=clip(a*L);g.stroke()}
 function line(x,y,X,Y,c,w=1,a=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);pen(c,w,a)}
 function fill(c,a=1){g.fillStyle=c;g.globalAlpha=clip(a*L);g.fill()}
 function dot(x,y,r,c,a=1){g.beginPath();g.arc(x,y,r,0,T);fill(c,a)}
 function ring(x,y,r,c,w=1,a=1){g.beginPath();g.arc(x,y,r,0,T);pen(c,w,a)}
 function glow(x,y,r,c,a=1){
  const d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,c);d.addColorStop(1,'transparent');dot(x,y,r,d,a);
 }
 const sinc=x=>abs(x)<1e-8?1:sin(x)/x;
 g.save();g.fillStyle=pickInk("地色",bg);g.fillRect(0,0,900,540);g.translate(450,270);g.lineCap='round';
 switch(id){
 case 0:{
  const y=36*sin(t),x=-y*.58;
  g.beginPath();g.moveTo(-36,-204);g.lineTo(183,175);g.lineTo(-255,175);g.closePath();
  fill(pickInk("プリズム",C[1]),.13);pen(pickInk("プリズム",C[2]),2,.89);
  for(let i=0;i<5;i++)line(-460,99+y,-154+x,y,pickInk("入射光",C[3]),3+i*5,.56/(i+1));
  for(let j=0;j<81;j++){
   const u=j/80,v=u-.5,Y=y-32+v*n*.24,X=82+Y*.578,c=ink(.23+.77*u);
   line(-154+x,y,X,Y,pickInk("出射光",c),1.45,.24);
   line(X,Y,465,Y+75+v*n*1.45,pickInk("出射光",c),4,.79);
  }
  glow(-154+x,y,48,pickInk("光点",C[3]),.66);glow(66+x,0,79,pickInk("光点",C[1]),.38);break;
 }
 case 1:case 2:{
  const center=64*sin(t*.74),width=id===1?n:5;
  function intensity(x){
   const q=(x-center)*(.0026+.00039*cos(t));
   return sinc(width*q)**2*(id===1?1:cos(n*q)**2);
  }
  for(let x=-450;x<450;x+=2){
   const v=intensity(x);
   line(x,-205,x,51,lightInk("光の帯",L*pow(v,.33)),2.1);
  }
  line(-421,200,421,200,pickInk("基準線",C[1]),1.4,.65);
  g.beginPath();for(let x=-420;x<=420;x++)g.lineTo(x,200-103*intensity(x));
  pen(pickInk("強度曲線",C[2]),2.4);dot(center,97,4,pickInk("中心点",C[3]));break;
 }
 case 3:{
  const x=38*sin(t*.55);
  for(let j=0;j<600;j++){
   const r=j*.86,h=.5+.5*cos(T*n*(r/246)**2-2*t);
   ring(x,0,r,lightInk("光輪",.08+.86*h*h),1.85,exp(-((r/320)**4)));
  }break;
 }
 case 4:
  for(let j=-270;j<270;j+=3)for(let i=-450;i<450;i+=3){
   const x=i*.009,y=j*.011;
   const d=.36*y+.19*sin(y+t+x)+.13*cos(x*1.5-y*.6+t*.74)+.11*sin(x+2*cos(y-t));
   g.fillStyle=lightInk(cos(d*n*2+t)>0?'明るい干渉縞':'暗い干渉縞',L*(.53+.41*cos(d*n*2+t)+.06*sin(d*19)));
   g.fillRect(i,j,3,3);
  }break;
 case 5:{
  const X=104*sin(.57*t),Y=54*cos(.87*t);
  g.globalCompositeOperation='lighter';
  for(let j=0;j<n;j++){
   const p=T*j/n+t*.21;
   for(const s of [-1,1])for(let k=0;k<40;k++){
    const r=s*(19+7*k)*(1+.24*cos(t+j));
    line(X,Y,X+r*cos(p),Y+r*sin(p),lightInk("光芒",.31+.49*k/40),1.4+k*.18,.024);
   }
  }
  glow(X,Y,135,pickInk("光源",C[2]));glow(X,Y,46,pickInk("光源",C[3]));dot(X,Y,11,pickInk("光源",C[3]));break;
 }
 case 6:{
  const y=28*sin(t);
  for(let k=-10;k<=10;k++)line(-258,k*n-6,-258,k*n+n*.39-6,pickInk("格子",C[1]),4);
  line(-452,y,-258,0,pickInk("入射光",C[3]),6);line(-258,0,450,-y,pickInk("直進光",C[3]),2.6);
  for(let j=1;j<=3;j++)for(let k=0;k<36;k++){
   const u=k/35,angle=j*(1.17+.45*u)/n;
   for(const s of [-1,1])line(-258,0,451,s*710*angle/sqrt(1-angle**2)-y,lightInk("回折光",.31+.68*u),2.6,.54);
  }
  glow(-258,0,92,pickInk("回折光",C[2]),.72);break;
 }
 case 7:{
  function pattern(x,y,c,a){
   for(let i=-8;i<=8;i++)line(x+i*57,-270+y,x+i*57,270+y,c,3,a);
   for(let i=-4;i<=4;i++)line(x-490,y+i*57,x+490,y+i*57,c,3,a);
   for(let j=1;j<=4;j++)ring(x,y,j*44,c,6,a);
  }
  pattern(0,0,pickInk("第一像",C[1]),.65);g.save();g.rotate(t*.32);g.beginPath();g.rect(-201,-163,402,326);g.clip();
  g.rotate(-t*.32);pattern(n*cos(t),n*sin(t),pickInk("第二像",C[3]),.96);g.restore();
  g.rotate(t*.32);g.beginPath();g.rect(-201,-163,402,326);fill(pickInk("結晶",C[2]),.08);pen(pickInk("結晶",C[3]),2);break;
 }
 case 8:{
  const d=770/n,m=max(2,Math.floor(456/d));
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){
   const x=(i-(n-1)/2)*d,y=(j-(m-1)/2)*d,p=PI*(i/n+j/m*.67);
   g.fillStyle=lightInk("偏光板",.11+.86*L*cos(t-p)**2);g.fillRect(x-d*.46,y-d*.46,d*.92,d*.92);
   const X=.38*d*cos(p),Y=.38*d*sin(p);
   line(x-X,y-Y,x+X,y+Y,pickInk("偏光軸",bg),2,.78);
  }break;
 }
 case 9:{
  const x=-108+45*sin(t),f=239+43*cos(t*.82);
  g.beginPath();g.ellipse(x,0,42,218,0,0,T);fill(pickInk("レンズ",C[1]),.16);pen(pickInk("レンズ",C[2]),2);
  for(let j=-10;j<=10;j++){
   const y=j*19;
   line(-465,y,x,y,pickInk("入射光",C[3]),1.5,.64);
   for(let k=-1;k<=1;k++){
    const X=x+f+k*n;
    line(x,y,455,y*(X-455)/(X-x),pickInk("屈折光",C[k+1]),1.4,.58);
    if(j===0)glow(X,0,34,pickInk("焦点",C[k+1]),.92);
   }
  }break;
 }
 case 10:{
  for(let j=0;j<960;j++){
   const p=T*j/960,q=p*n-t;
   const c=ink(.14+.84*pow(.5+.5*cos(q),3)*(.69+.31*cos(4*q+t)));
   line(44*cos(p),44*sin(p),231*cos(p),231*sin(p),pickInk("虹",c),1.8);
  }
  for(let r=46;r<230;r+=3)ring(0,0,r,pickInk("溝",bg),.95,.55);
  ring(0,0,233,pickInk("円盤の縁",C[2]),2);ring(0,0,41,pickInk("円盤の縁",C[3]),1.5);ring(0,0,24,pickInk("円盤の縁",C[1]),4);
  break;
 }
 case 11:
  g.rotate(.55*sin(t));ring(0,0,226,pickInk("鏡筒",C[2]),2);
  for(let j=0;j<n;j++){
   const a=(j/(n-1)-.5)*PI*.96,x=225*cos(a),y=225*sin(a);
   const c=ink(.3+.68*j/n);
   line(-600,y,x,y,pickInk("入射光",c),1.1,.19);
   line(x,y,x-2*x*cos(2*a),y-2*x*sin(2*a),pickInk("反射光",c),1.5,.71);
  }break;
 }
 g.restore();
}
