import { curvedGroup, globePoint, globeArc } from './geometry.js';

const globeRows=`
球面の最短航路｜二つの港を大円の短い弧で結び、航路が極へ膨らむ姿を追います。｜港の緯度｜航路数
三つの直角の三角形｜北極と赤道上の二点を結び、直角が三つある球面三角形を回転します。｜傾き｜内部の分割数
対蹠点への再集合｜一点から全方向に旅立つ粒子が球の反対側で再び出会います。｜波の間隔｜進行方向数
平行移動の帰還角｜球面三角形に沿って平行移動した矢印と出発時の矢印を比べます。｜経度差｜矢印数
大円の織り籠｜向きの異なる大円が必ず二点で交差し、球を編みます。｜軸の開き｜大円数
極を囲む航海｜経線と一定角度で交差する航路が極に巻き付きます。｜巻き数｜航路数
球面波の反転｜ひとつの点から出た波紋が赤道で最大になり、裏側で縮みます。｜波長｜波の数
球面の距離と弦｜二地点を結ぶ球面上の道と球を貫く近道を同時に示します。｜中心角｜目盛数
球面の二等分線｜二つの光源から等距離にある点が大円を作り、領域を二分します。｜光源の間隔｜測定点数
球面上の測地ドーム｜正八面体の各面を細分し、頂点を球面に押し出します。｜軸の傾き｜細分数
球を包む等幅の帯｜大円から両側に同じ距離だけ離れた境界を帯として描きます。｜帯の幅｜帯の数
球面から地図へ｜大円航路を球面と正距円筒図法の地図に同時に描きます。｜航路の傾き｜航路数`;

function globeScene(id,K){
 const {t,T,u,v:n,frac,polar,tone,dot,ring,path,line,poly,paper,bg}=K;
 const {cos,sin,abs,PI,atan2,asin,sqrt,hypot,min,max,round}=Math;
 const a=u/100,p=.57+t*.46,R=id===11?189:225,cx=id===11?-233:0;
 // Surface shading and the unpainted area surrounding the globe are
 // separate. Slot zero is dedicated to the globe itself in this family.
 const yaw=id===3?-.5*a*PI*.91+.18*sin(p):id===1?-.76+.34*sin(p):p;
 const tilt=(id===3||id===1) ? .57+.54*a : .36+.42*a;
 const cy=cos(yaw),sy=sin(yaw),ct=cos(tilt),st=sin(tilt);
 function view([x,y,z]){
  const d=x*cy-y*sy;
  return [cx+R*(x*sy+y*cy),R*(d*st-z*ct),d*ct+z*st]
 }
 function trace(fn,c,w=2,N=64,alpha=1){
  let [x,y,b]=view(fn(0));
  for(let j=1;j<=N;j++){
   const [X,Y,B]=view(fn(j/N));
   line(x,y,X,Y,c,w,alpha*(b+B>=0?1:.2));x=X;y=Y;b=B
  }
 }
 function mark(A,c=paper,r=5){
  const [x,y,z]=view(A);dot(x,y,r,c,z>0?1:.51)
 }
 function arrow(A,V,c,size){
  const [x,y,z]=view(A),[X,Y]=view(A.map((b,j)=>b+V[j]*size));
  const h=atan2(Y-y,X-x),o=z>=0?1:.31;
  line(x,y,X,Y,c,2.8,o);
  for(const d of [-1,1])line(X,Y,X-7*cos(h+d*.54),Y-7*sin(h+d*.54),c,2,o)
 }
 function meridian(q){return s=>globePoint(q,PI*(s-.5))}
 for(let j=0;j<32;j++)dot(cx-j*.62,-j*.8,R-j*1.45,K.shade(0,.07+j*.004));
 ring(cx,0,R+3,tone(.51),1.4);
 if([0,1,3,6,7,8,11].includes(id)){
  for(let j=0;j<12;j++)trace(meridian(j*T/12),K.role(1,tone(.53)),1,42,.46);
  for(let j=-2;j<=2;j++)trace(s=>globePoint(s*T,j*PI/6),K.role(1,tone(.51)),1,84,.48)
 }
 if(id===1||id===3){
  const b=id===1?PI/2:a*PI*.91,A=[1,0,0],B=globePoint(b,0),C=[0,0,1];
  if(id===1){
   for(let j=1;j<n;j++){
    const f=j/n;
    trace(s=>globePoint(b*f,s*PI/2),K.shade(2,.32+.53*f),1.5,36);
    trace(s=>globePoint(b*s,f*PI/2),K.shade(2,.32+.53*f),1.4,36)
   }
  }else{
   // The north vector stays vertical on the equator, rotates with the
   // meridian to the pole and then travels down the initial meridian.
   for(let j=0;j<n;j++){
    const q=frac(j/n+t*.072)*3,h=q%1,c=K.shade(3,.42+.55*j/n);
    if(q<1)arrow(globePoint(b*h,0),C,c,.16);
    else if(q<2)arrow(globePoint(b,h*PI/2),globePoint(b,(1+h)*PI/2),c,.16);
    else{
     const m=(1-h)*PI/2;
     arrow(globePoint(0,m),[-sin(m)*cos(b),-sin(b),cos(m)*cos(b)],c,.16)
    }
   }
   arrow(A,C,K.role(3,paper),.32);arrow(A,[0,-sin(b),cos(b)],K.role(4,tone(.65)),.32)
  }
  for(const [U,V] of [[A,B],[B,C],[C,A]]){trace(globeArc(U,V),K.role(id===1?3:2,paper),3);mark(U,K.role(id===1?4:2,paper))}
  return
 }
 if(id===7){
  const b=PI*a,A=globePoint(-b/2,0),B=globePoint(b/2,0),arc=globeArc(A,B);
  const chord=s=>A.map((x,j)=>x+(B[j]-x)*s);
  trace(arc,K.role(2,paper),4);trace(chord,K.role(3,tone(.73)),3);
  for(let j=0;j<=n;j++){
   const f=j/n;
   line(...view(chord(f)).slice(0,2),...view(arc(f)).slice(0,2),K.role(4,tone(.53)),1.6);
   mark(arc(f),K.role(2,tone(.89)),4);mark(chord(f),K.role(3,tone(.81)),3)
  }return
 }
 if(id===8){
  const b=a*PI/2;
  for(let j=0;j<n*35;j++){
   const q=globePoint(j*2.39996,asin(2*(j+.5)/(35*n)-1));
   mark(q,K.role(q[1]>0?3:2,tone(q[1]>0?.75:.39)),2.7)
  }
  trace(s=>[cos(T*s),0,sin(T*s)],K.role(4,paper),3.5,120);
  for(const d of [-1,1]){const z=globePoint(d*b,0);mark(z,paper,9);mark(z,K.role(d<0?2:3,tone(d<0?.39:.75)),6)}
  return
 }
 if(id===9){
  const m=round(n*.45);
  for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1]){
   const vertex=(i,j)=>{const k=m-i-j,d=hypot(i,j,k);return [x*i/d,y*j/d,z*k/d]};
   for(let i=0;i<m;i++)for(let j=0;i+j<m;j++){
    const A=vertex(i,j),B=vertex(i+1,j),C=vertex(i,j+1);
    for(const [U,V] of [[A,B],[B,C],[C,A]])trace(globeArc(U,V),K.shade(1,.4+.5*i/m),1.45,3)
   }
  }return
 }
 if(id===11){
  const map=([x,y,z])=>[217+67*atan2(y,x),-134*asin(max(-1,min(1,z)))];
  for(let i=-3;i<=3;i++){
   line(217+i*67,-210,217+i*67,210,K.role(3,tone(.28)),1);
   line(7,70*i,427,70*i,K.role(3,tone(.28)),1)
  }
  for(let j=0;j<n;j++){
   const f=j/n,k=K.shade(2,.36+.6*f);
   const route=s=>[cos(T*s),sin(T*s)*cos(a*1.5),sin(T*s)*sin(a*1.5)];
   const fn=s=>{const [x,y,z]=route(s),q=f*T+p;return [x*cos(q)-y*sin(q),x*sin(q)+y*cos(q),z]};
   trace(fn,k,1.7,94);
   let [x,y]=map(fn(0));
   for(let i=1;i<=110;i++){
    const [X,Y]=map(fn(i/110));if(abs(X-x)<210)line(x,y,X,Y,k,1.6);
    x=X;y=Y
   }
  }return
 }
 for(let j=0;j<n;j++){
  const f=j/n,q=f*T,k=K.shade(id===0?2:1,.32+.65*f);
  switch(id){
   case 0:{
    const A=globePoint(-1.13,a*.93),B=globePoint(1.33,(f-.5)*2.4),arc=globeArc(A,B);
    trace(arc,k,2.3);mark(A,K.role(3,paper));mark(B,K.shade(3,.32+.65*f));mark(arc(frac(t*.16+f)),K.role(4,paper),3);break}
   case 2:{
    const fn=s=>[cos(s*PI),sin(s*PI)*cos(q),sin(s*PI)*sin(q)];
    trace(fn,k,1.7);for(let i=0;i<3;i++)mark(fn(frac(.16*t+.21+i*a*.42)),K.role(2,paper),4);break}
   case 4:{
    const h=a*1.53;
    trace(s=>{const b=s*T;return [cos(q)*cos(b)-sin(q)*sin(b)*cos(h),sin(q)*cos(b)+cos(q)*sin(b)*cos(h),sin(b)*sin(h)]},k,2.2,108);break}
   case 5:trace(s=>{const z=(s-.5)*8;return globePoint(q+z*a*3,2*Math.atan(Math.exp(z))-PI/2)},k,2.3,160);break;
   case 6:{const b=PI*frac(f+p*.19);
    trace(s=>[cos(b),sin(b)*cos(T*s),sin(b)*sin(T*s)],K.shade(2,.6+.35*cos(b*17*a)),2.7,92);break}
   case 10:for(const d of [-1,1]){
    const h=d*.52*a;
    trace(s=>[cos(h)*cos(T*s)*cos(q)-sin(q)*sin(h),cos(h)*cos(T*s)*sin(q)+cos(q)*sin(h),cos(h)*sin(T*s)],K.shade(d<0?1:2,.32+.65*f),1.9,84)
   }break
  }
 }
}
export const sphereStudies=curvedGroup('非ユークリッド空間・球面','Globe',globeRows,globeScene,
 i=>i===3?'赤道の出発点にある白い矢印と、一周した色付き矢印の向きを見比べます。':'手前の線を明るく、裏側の線を薄く描いています。速度を下げて交点を追います。');
