// Visual models on a virtual clock, not calibrated field simulations.
const fluxRows=[
 ['Iron Filings','砂鉄の流線','棒磁石の両端が作る場の向きに、短い砂鉄の筋を並べます。','粒の数を減らすと、一本ずつが磁石の回転に合わせて向きを変える様子が見えます。','砂鉄の数',3400,450,5900,9],
 ['Compass Carpet','方位磁針の絨毯','格子に並んだ磁針が、移動する二つの磁極の向きに応じて回ります。','針を減らし、色のついた先端を一つだけ追ってください。','横の針数',28,9,43,0],
 ['Four Pole Dance','四極の結び目','正負を交互に置いた四つの点から、電場に沿う曲線をたどります。','上下の間隔を変え、中心付近で線の向かう先が変わる様子を見てください。','上下の間隔',274,125,390,2],
 ['Potential Atlas','等電位の縞','動く点電荷の電位を足し合わせ、等しい値を同じ色の帯として描きます。','縞を増やして、等電位線が密になる場所を探してください。','縞の密度',17,5,32,19],
 ['Solenoid','コイルを巡る磁束','巻線を透かし、内側を通り抜けた光が外側から戻る様子を描きます。','巻き数を減らし、コイルの奥と手前を見比べてください。','巻き数',19,5,32,17],
 ['Ferrofluid Peaks','磁性流体の峰','移動する磁石の近くで、液面がとがった峰の列に変わります。','峰の間隔を変えて、隣り合う峰が伸びる順番を追ってください。','峰の数',29,9,52,5],
 ['Current Loops','電流を囲む輪','紙面を貫く導線の周りに同心円を描き、電流の向きによる違いを光点の回転で示します。','中央の点と十字の周りで、光点が回る向きを比べてください。','導線の数',3,2,5,3],
 ['Spiral Acceleration','加速する旋回','半周ごとに半径を広げ、中心から外へ向かう粒子の軌道を描きます。','周回数を減らすと、中心線を通るたびに半径が変わる様子が分かります。','周回数',12,4,23,1],
 ['Helical Drift','磁場を進むらせん','磁場に沿う移動と垂直な円運動を重ね、粒子の軌跡を斜めから見せます。','巻き数を変え、円運動と前進の関係を比べてください。','巻き数',5,2,11,10],
 ['Plasma Globe','放電球の枝','球の中心から外周へ向かう発光の筋を、枝分かれさせながらゆっくり移動させます。','筋を減らし、途中から分かれる細い光を見てください。','光の筋数',19,5,36,15],
 ['Polar Curtain','磁極の光幕','磁極を囲む楕円に沿って細い光の柱を並べ、幕のように揺らします。','柱を減らして、奥と手前で光が重なる位置を探してください。','光の柱数',510,100,850,16],
 ['Toroidal Flux','環状コイルの光路','輪に沿って巻いた導線と、輪の内側を巡る光の流れを重ねます。','巻き数を変え、中心の光路と周囲の巻線を見比べてください。','巻き数',46,14,88,23]
];
export const study_flux={
 title:'磁力と電場の模様',
 studies:fluxRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['光の強さ％',100,35,150]],
  draw:scene=>fluxFrame(id,scene)
 }))
};
function fluxFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,light],art:R,palette:C,d3}){
 const {PI,sin,cos,sqrt,abs,min,max,floor,exp}=Math,T=2*PI,L=light/100;
 let z=seed;
 const rnd=()=> (z=Math.imul(z,1664525)+1013904223>>>0)/4294967296;
 const t=frame*speed/4000+rnd()*T,frac=x=>x-floor(x),clip=x=>min(1,max(0,x));
 const bg=R?R.bg:'#050a17',ramp=d3.interpolateRgbBasis([bg,...C]);
 const hues=Array.from({length:121},(_,i)=>ramp(i/120)),ink=u=>hues[Math.round(120*clip(u))];
 function stroke(c,w,a){g.strokeStyle=c;g.lineWidth=w;g.globalAlpha=clip(a*L);g.stroke()}
 function line(x,y,X,Y,c,w=1,a=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);stroke(c,w,a)}
 function path(k,f,c,w=1,a=1){g.beginPath();for(let j=0;j<=k;j++)g.lineTo(...f(j/k));stroke(c,w,a)}
 function dot(x,y,r,c,a=1){g.beginPath();g.arc(x,y,r,0,T);g.fillStyle=c;g.globalAlpha=clip(a*L);g.fill()}
 function glow(x,y,r,c){dot(x,y,4*r,c,.09);dot(x,y,2*r,c,.24);dot(x,y,r,c)}
 function circle(x,y,r,c,w,a){g.beginPath();g.arc(x,y,r,0,T);stroke(c,w,a)}
 function direction(x,y,poles){
  let dx=0,dy=0;
  for(const [X,Y,q] of poles){
   const a=x-X,b=y-Y,h=a*a+b*b+9,s=q/(h*sqrt(h));
   dx+=a*s;dy+=b*s;
  }
  const m=sqrt(dx*dx+dy*dy)||1;
  return [dx/m,dy/m];
 }
 g.save();g.lineCap='round';g.lineJoin='round';g.fillStyle=pickInk("地色",bg);g.fillRect(0,0,900,540);g.translate(450,270);
 switch(id){
 case 0:
 case 1:{
  const a=.62*sin(t*.87),x=151*cos(a),y=151*sin(a),cx=id?154*sin(t):0;
  const poles=[[cx-x,-y,1],[cx+x,y,-1]], iron=R?d3.interpolateRgb(C[0],C[1]):null;
  if(!id){
   for(let j=0;j<n;j++){
    const X=900*rnd()-450,Y=540*rnd()-270,[dx,dy]=direction(X,Y,poles),r=3+6*rnd();
    line(X-r*dx,Y-r*dy,X+r*dx,Y+r*dy,R?iron(rnd()):ink(.29+.68*rnd()),1.6,R ? .12+.88*R.t:.95);
   }
   line(-x,-y,x,y,bg,44);line(-x,-y,0,0,R?C[2]:C[1],32);line(0,0,x,y,R?C[3]:C[2],32);
  }else{
   const step=864/n;
   for(let j=0;j<n;j++)for(let k=-floor(245/step);k<=floor(245/step);k++){
    const X=(j+.5)*step-432,Y=k*step,[dx,dy]=direction(X,Y,poles),r=.36*step;
    circle(X,Y,r*1.12,pickInk("磁針の枠",C[0]),1,.7);
    line(X,Y,X-dx*r,Y-dy*r,pickInk("S極",C[1]),step*.085);line(X,Y,X+dx*r,Y+dy*r,pickInk("N極",C[3]),step*.081);
    dot(X,Y,step*.071,pickInk("支点",C[2]));
   }
  }
  glow(cx-x,-y,8,C[3]);glow(cx+x,y,8,C[2]);break;
 }
 case 2:{
  const a=178+72*sin(t),b=n/2,poles=[[-a,-b,1],[a,b,1],[a,-b,-1],[-a,b,-1]];
  for(const [X,Y,q] of poles){
   if(q>0)for(let j=0;j<54;j++){
    const p=T*j/54;
    let x=X+10*cos(p),y=Y+10*sin(p);
    g.beginPath();g.moveTo(x,y);
    for(let k=0;k<250;k++){
     const [dx,dy]=direction(x,y,poles);x+=dx*4;y+=dy*4;g.lineTo(x,y);
     if(abs(x)>455||abs(y)>275||(abs(x-a)<5&&abs(y+b)<5)||(abs(x+a)<5&&abs(y-b)<5))break;
    }
    stroke(pickInk("電気力線",ink(.68+.26*cos(p))),1.8,.84);
   }
  }
  for(const [x,y,q] of poles)glow(x,y,10,pickInk("電荷",q>0?C[3]:C[1]));break;
 }
 case 3:{
  const p=Array.from({length:5},(_,i)=>[273*cos(t*.49+i*2.4),165*sin(t*.8+i*2.4),i%2?-1:1]);
  for(let x=-450;x<450;x+=3)for(let y=-270;y<270;y+=3){
   let v=0;for(const [X,Y,q] of p)v+=q*51/sqrt(1180+(X-x)**2+(Y-y)**2);
   g.fillStyle=pickInk(cos(n*v)>0?'電位の山':'電位の谷',ink(L*(.13+.76*(.5+.5*cos(n*v))**3)));g.fillRect(x,y,3,3);
  }break;
 }
 case 4:{
  const coil=u=>[-251+502*u+17*cos(T*n*u),105*sin(T*n*u)];
  path(n*50,coil,pickInk("コイル",C[0]),5);
  for(let j=0;j<17;j++){
   const r=288+j*6,flow=v=>[r*sin(T*v),83+j*2-(76+j*.35)*cos(T*v)];
   for(const side of [-1,1]){
    const f=v=>{const [x,y]=flow(v);return [x,side*y]};
    path(153,f,pickInk("磁力線",ink(.35+j*.029)),1.2,.68);
    glow(...f(frac(.23*t+j*.036)),2.6,pickInk("光点",C[3]));
   }
  }
  for(let j=0;j<n;j++)path(24,u=>coil((j+.25+.5*u)/n),pickInk("コイル",C[2]),3);
  break;
 }
 case 5:{
  const X=261*sin(t*.71);
  line(X-61,-171,X+61,-171,pickInk("磁石",C[1]),31);line(X-61,-175,X+61,-175,pickInk("磁石",C[3]),4);
  for(let j=0;j<18;j++){
   const f=u=>{
    const x=900*u-450,h=exp(-((x-X)**2)/45500),peak=(1-abs(2*frac(u*n+j*.018)-1))**2;
    return [x,70+j*9-(24+153*h)*peak*(1-j/21)-h*53+7*cos(x*.018+t)];
   };
   path(900,f,pickInk("液面の峰",ink(.99-j*.043)),1.7);
  }break;
 }
 case 6:
  for(let i=0;i<n;i++){
   const x=(i-(n-1)/2)*821/n,r=min(186,375/n),s=i%2?-1:1;
   for(let j=1;j<=14;j++){
    const h=14+(r-14)*j/14,a=-s*t*18/j;
    circle(x,0,h,pickInk("磁力線",ink(.91-j*.041)),1.65,.97);
    glow(x+h*cos(a),h*sin(a),2.9,pickInk("光点",C[3]));
   }
   if(s===1)dot(x,0,7,pickInk("電流の記号",C[3]));
   else for(const k of [-1,1])line(x-7,7*k,x+7,-7*k,pickInk("電流の記号",C[3]),3);
  }break;
 case 7:{
  const pos=u=>{
   const j=floor(u),p=PI*frac(u),r=213*(j+1)/(2*n),s=j%2?-1:1;
   return [s*r*sin(p),s*r*cos(p)+213/(2*n)*(1-s)/2];
  };
  line(0,-245,0,245,pickInk("中心線",C[1]),2,.52);
  for(let i=0;i<2*n;i++)path(66,q=>pos(i+q*.99999),pickInk("軌道",ink(.22+.64*i/(2*n))),1.75);
  const u=frac(t*.24+.32)*2*n;
  path(80,q=>pos(max(0,u-q*1.2)),pickInk("残光",C[3]),3);glow(...pos(u),6,pickInk("粒子",C[3]));break;
 }
 case 8:
  for(let j=-4;j<=4;j++)line(-402,39*j,402,39*j,pickInk("磁力線",C[0]),1,.52);
  for(let i=0;i<6;i++){
   const f=u=>[-366+732*u+45*cos(T*n*u+i*.61),147*sin(T*n*u+i*.61)];
   path(90*n,f,pickInk("らせん",ink(.28+.13*i)),1.8,.88);
   glow(...f(frac(t*.14+i/6)),5,pickInk("粒子",C[3]));
  }break;
 case 9:{
  circle(0,0,223,pickInk("外殻",C[2]),2,.85);circle(0,0,229,pickInk("外殻",C[1]),4,.44);
  for(let i=0;i<n;i++){
   const a=i*T/n+.23*t+.21*sin(t+i),p=rnd()*T;
   function f(u,b=0){
    const q=a+.16*sin(10*u+t*2+p)+.053*sin(39*u-t*4+i)+.024*sin(94*u+t)+b*max(0,u-.52);
    return [222*u*cos(q),222*u*sin(q)];
   }
   path(95,f,pickInk("放電",C[1]),10,.17);path(95,f,pickInk("放電",C[2]),2.2,.94);
   path(46,u=>f(.52+.48*u,.65*cos(p+t)),pickInk("放電",C[1]),1.3);
   glow(...f(1),4,pickInk("放電の先端",C[3]));
  }
  glow(0,0,24,pickInk("中心球",C[1]));dot(0,0,13,pickInk("中心球",C[3]));break;
 }
 case 10:
  for(let j=0;j<340;j++)dot(900*rnd()-450,540*rnd()-270,.4+1.2*rnd(),pickInk("星",C[3]),.42);
  for(let j=0;j<n;j++){
   const a=T*j/n,r=307+44*sin(4*a+t)+25*cos(7*a-t),x=r*cos(a),y=67+r*.37*sin(a);
   const h=110+69*cos(5*a+t*2)+49*rnd();
   for(let k=0;k<9;k++)line(x+k*1.9,y-k*h/9,x+(k+1)*1.9,y-(k+1)*h/9,pickInk("光幕",ink(.92-.064*k)),3.7,.64-.06*k);
  }break;
 case 11:{
  const node=u=>{
   const a=u*T,r=241+64*cos(n*a);
   return [r*cos(a),.53*r*sin(a)+64*sin(n*a)];
  };
  for(let j=0;j<n;j++)path(26,q=>node((j+q)/n),pickInk("コイル",ink(.48+.39*cos(T*j/n-t))),2.4);
  for(let j=0;j<6;j++){
   const p=t+j*T/6;
   path(25,u=>[241*cos(p-u*.59),128*sin(p-u*.59)],pickInk("残光",C[2]),2,.76);
   glow(241*cos(p),128*sin(p),5,pickInk("光点",C[3]));
  }break;
 }
 }
 g.restore();
}
