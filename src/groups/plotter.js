// The same position function drives both the pen and its trail. This allows
// arbitrary frame seeks without maintaining a second drawing buffer.
const plotterRows=[
 ['Harmonograph','四つの振り子の合成','横と縦に二つずつ振動を重ね、周期のずれから繊細な曲線を描きます。','周期差を小さくして、線の束が細くなっていく様子を比べてください。','周期差％',4,1,13,0],
 ['Precessing Ellipse','回り続ける振動面','楕円を描く振り子の向きを少しずつ回し、中央に空白のある輪を作ります。','短い半径を変えると、中央に残る空白の大きさが変わります。','短い半径',83,12,197,9],
 ['Pendulum Recorder','振り子の多重記録','横に揺れる振り子の位置を、下へ流れる紙に重ねて記録します。','振り子を減らして、一つの支点と記録線の対応を見てください。','振り子の数',9,2,15,15],
 ['Rotating Paper','回転紙の往復線','回転する紙の上をペンが往復し、折り返し点が花弁のように並びます。','紙の一回転あたりの往復回数を変えてください。','往復回数',6,2,16,1],
 ['Polar Stylus','極座標の製図針','角度と中心からの距離を別々に動かし、波打つ輪を内側から外へ重ねます。','ガイドを表示して、半径の変化を追ってください。','一周の波数',11,3,24,19],
 ['Scaling Link','拡大する連結棒','支点からの距離が違う二つのペンで、同じ形を大小二つ描きます。','倍率を変えて、対応する点が支点と一直線に並ぶ様子を見てください。','拡大率％',210,135,260,10],
 ['Cable Plotter','二本の糸で描く','両端から垂らした糸の長さを変え、二つの円弧の交点にペンを置きます。','片方の糸の周期を変え、軌道が左右でどう変わるか見てください。','右の周期比％',137,65,195,3],
 ['Epicycle Pen','連なる円の描線','小さくなる回転腕を順につなぎ、最後の腕の先端だけで曲線を描きます。','腕を一本ずつ増やして、曲線に細かい起伏が生まれる過程を見てください。','回転腕の数',6,2,9,2],
 ['Drum Recorder','記録紙の波形','三本の針の上下運動を、左へ送られる方眼紙に時間順に残します。','紙送りを速くすると同じ時間の波形が横に伸びます。','紙送り％',95,35,180,5],
 ['Mirror Carriage','鏡合わせの描画台','左右に連動する二本のペンが、中央の軸を挟んで対称の曲線を描きます。','ペンの間隔を狭めて、中央で線が交差する位置を探してください。','中心からの距離',173,60,225,23],
 ['Strobe Plot','間欠描画の点列','動くペンの位置を一定の時間間隔で打点し、軌道に沿って点の粗密を作ります。','打点の間隔を広げると、点の並びが別の図形に見え始めます。','打点間隔',9,3,32,11],
 ['Engraving Lathe','重ね彫りの花環','少しずつ位相をずらした波形を同心円状に重ね、細い模様を彫り進めます。','波数を変えて、内周と外周をつなぐ編み目を比べてください。','波数',17,5,31,17]
];
export const study_plotter={
 title:'振り子と描画装置',
 studies:plotterRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['軌跡の長さ％',100,10,150],['ガイドの濃さ％',64,0,100]],
  draw:scene=>plotterFrame(id,scene)
 }))
};
function plotterFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,length,guide],palette:C,d3}){
 const {PI,sin,cos,sqrt,max,min,floor}=Math,T=2*PI,t=frame*speed/2300+seed*.173;
 const G=guide/100,H=length/100,bg='#060a16',ramp=d3.interpolateRgbBasis([bg,...C]);
 const hues=Array.from({length:101},(_,k)=>ramp(k/100)),O=[450,270];
 const radial=(r,a)=>[450+r*cos(a),270+r*sin(a)];
 function line(a,b,w=1.5,alpha=G,c=C[3]){
  g.beginPath();g.moveTo(...a);g.lineTo(...b);g.strokeStyle=c;g.lineWidth=w;g.globalAlpha=alpha;g.stroke();
 }
 function disc(p,r,c,a=1){g.beginPath();g.arc(...p,r,0,T);g.fillStyle=c;g.globalAlpha=a;g.fill()}
 function ring(p,r,a=G*.55){
  g.beginPath();g.arc(...p,r,0,T);g.strokeStyle=pickInk("補助円",C[2]);g.lineWidth=1.2;g.globalAlpha=a;g.stroke();
 }
 function pen(p){disc(p,12,pickInk("ペン",C[2]),G*.26);disc(p,5,pickInk("ペン",C[3]),G);disc(p,2,pickInk("ペン",bg),G)}
 function pivot(p){disc(p,6,pickInk("支点",C[1]),G);disc(p,2,pickInk("支点",C[3]),G)}
 function trace(pos,duration,steps,width=1.3,offset=0){
  const parts=60,count=Math.ceil(steps*H/parts);
  for(let j=0;j<parts;j++){
   g.beginPath();
   for(let k=0;k<=count;k++){
    const u=(j+k/count)/parts;
    g.lineTo(...pos(t-duration*H*(1-u)));
   }
   g.strokeStyle=pickInk("描線",hues[34+Math.round(65*((j/parts+offset)%1))]);
   g.globalAlpha=.56+.43*j/parts;g.lineWidth=width*1.32;g.stroke();
  }
  return pos(t);
 }
 g.save();g.lineJoin='round';g.lineCap='round';g.fillStyle=pickInk("紙",bg);g.fillRect(0,0,900,540);
 switch(id){
 case 0:{
  const pos=q=>[450+230*sin(q)+132*cos(q*(1+n/100)+.5),270+135*cos(2*q)+93*sin(q*(2+n/125))];
  const p=trace(pos,42*PI,4200);
  line([p[0],29],p,1,G*.64,pickInk("腕",C[3]));line([35,p[1]],p,1,G*.64,pickInk("腕",C[3]));
  pivot([p[0],29]);pivot([35,p[1]]);pen(p);break;
 }
 case 1:{
  const pos=q=>{
   const a=q*.034,x=229*cos(q),y=n*sin(q);
   return [450+x*cos(a)-y*sin(a),270+x*sin(a)+y*cos(a)];
  };
  const p=trace(pos,T*15,2900);line(O,p);pivot(O);pen(p);break;
 }
 case 2:{
  line([37,37],[863,37],3);
  for(let j=0;j<n;j++){
   const x=108+684*j/(n-1),a=q=>.64*sin(q*(.88+j*.053)+j*.56);
   const pos=q=>[x+118*sin(a(q)),37+118*cos(a(q))+28*(t-q)];
   const p=trace(pos,13,390,2,j/n);
   line([x,37],p,2);pivot([x,37]);pen(p);
  }break;
 }
 case 3:{
  const pos=q=>radial(130+94*cos(n*q+q*.069),q);
  const p=trace(pos,T*13,5900,1.2);ring(O,239);line(radial(-238,t),radial(238,t));pivot(O);pen(p);break;
 }
 case 4:{
  const pos=q=>radial(132+62*sin(.056*q)+42*sin(n*q),q);
  const p=trace(pos,T*14,7200,1.3);
  for(let i=1;i<=5;i++)ring(O,i*47,G*.24);
  line(O,radial(246,t),2);pivot(O);pen(p);break;
 }
 case 5:{
  const base=[49,270];
  const pos=(q,s)=>[base[0]+s*(220+78*cos(3*q)+21*sin(5.06*q)),270+s*(59*sin(4*q)+22*cos(3.95*q))];
  const small=trace(q=>pos(q,1),T*6,2200,1.4);
  const big=trace(q=>pos(q,n/100),T*6,2200,1.6,.19);
  line(base,big,2);pivot(base);pen(small);pen(big);break;
 }
 case 6:{
  const pos=q=>{
   const l=508+102*cos(q),r=508+104*sin(q*n/100),x=(l*l-r*r+760**2)/1520;
   return [70+x,35+sqrt(max(0,l*l-x*x))];
  };
  const p=trace(pos,T*15,3600);
  for(const x of [70,830]){line([x,35],p,2);ring([x,35],16);pivot([x,35])}
  pen(p);break;
 }
 case 7:{
  const pos=(q,show=false)=>{
   let p=O;
   for(let i=0;i<n;i++){
    const a=q*(i%2?-1:1)*(2*i+1)+.083*q*i,r=141/(1+i*1.27)**1.55;
    const b=[p[0]+r*cos(a),p[1]+r*sin(a)];
    if(show){ring(p,r);line(p,b);pivot(p)}
    p=b;
   }
   return p;
  };
  trace(pos,T*12,5200,1.45);pen(pos(t,true));break;
 }
 case 8:{
  const rate=n*.52;
  for(let i=0;i<20;i++)line([0,27*i],[900,27*i],1,.27*G,pickInk("方眼",C[1]));
  for(let i=0;i<35;i++){
   const x=i*27-(t*rate)%27;line([x,0],[x,540],1,.3*G,pickInk("方眼",C[1]));
  }
  for(let j=0;j<3;j++){
   const y=103+j*167;
   const p=trace(q=>[784-rate*(t-q),y+45*sin((2+j)*q)+21*cos(7*q+j)],765/rate,1000,2.6,j*.31);
   line([874,y],p,3);pivot([874,y]);pen(p);
  }break;
 }
 case 9:{
  for(const side of [-1,1]){
   const pos=q=>[450+side*(n+115*cos(2*q)+54*sin(q*4.07)),270+137*sin(3*q)+72*cos(q*2.06)];
   const p=trace(pos,T*10,3200,1.4,side===1?.24:0);
   line([450,p[1]],p);pen(p);
  }
  line([450,30],[450,510],1.4);break;
 }
 case 10:{
  const pos=q=>[450+323*sin(q),270+206*cos(q*1.417)];
  const dt=n*.007,steps=floor(82*H/dt),last=floor(t/dt);
  for(let j=0;j<steps;j++){
   const u=j/steps;
   disc(pos((last-j)*dt),3.1-u,pickInk("点列",hues[96-floor(64*u)]),.99-.42*u);
  }
  pen(pos(t));break;
 }
 case 11:{
  const pos=q=>{
   const a=q*.78,r=164+41*sin(n*a)+32*cos(n*a+.047*q);
   return radial(r,a+.14*sin(.15*q));
  };
  const p=trace(pos,148,10800,1.1);
  ring(O,246);line(O,p);pivot(O);pen(p);break;
 }
 }
 g.restore();
}
