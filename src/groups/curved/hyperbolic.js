import { curvedGroup, discShift, discKlein, discArc } from './geometry.js';

const hyperbolicRows=`
理想三角形の反射紋｜円周上の三頂点を結び、辺を鏡にして隣の三角形を生成します。｜視点の偏り｜反射の深さ
双曲の等距離年輪｜同じ双曲距離ずつ広がる円が、円板の縁で密になります。｜距離の範囲｜年輪数
交わらない直線の束｜同じ点を通り、下の基準線と交わらない測地線を集めます。｜扇の開き｜測地線数
限界円の花冠｜円板の境界に内接する円を並べ、無限遠の点を花の先端にします。｜花弁の深さ｜接点数
二つの円板の同じ道｜左のポアンカレ円板の弧を、右のクライン円板で直線として描きます。｜中心の移動｜道の数
双曲正多角形の入れ子｜頂点を外へ移すと、辺が内側へ反り、内角が小さくなります。｜外接半径｜頂点数
境界へ向かう等速列車｜同じ距離ずつ離れた点が、縁に近づくほど減速して見えます。｜駅間距離｜路線数
双曲の垂線格子｜一本の軸に直交する測地線と、軸から等距離の曲線を編みます。｜格子幅｜垂線数
中心を失う星座｜双曲距離を保つ移動で、縁から中心へ星の集まりを引き寄せます。｜移動範囲｜星団数
遠心する螺旋の腕｜一定の双曲距離を進むごとに同じ角度だけ曲げた軌跡を重ねます。｜回転量｜腕の数
双曲万華鏡の弦｜円周上の角度を倍に写した点へ測地線を引き、包絡線を作ります。｜角度倍率｜弦の密度
双曲の泡の列｜同じ双曲半径の円を一本の測地線上に連ね、隣り合う円を接触させます。｜泡の半径｜列の数`;

function discScene(id,K){
 const {t,T,u,v:n,tone,frac,polar,rand,at,dot,ring,path,line,bg,paper}=K;
 const {sin,cos,tanh,atanh,PI,abs,floor,sqrt}=Math;
 const a=u/100,p=t*.54+.53,R=id===4?197:236;
 const eye=polar(.74*a,p);
 const shift=z=>discShift(z,eye);
 function frame(){
  dot(0,0,R,K.role(1,tone(.082)));ring(0,0,R+5,K.shade(2,.39),1.3);ring(0,0,R,K.shade(2,.73),1.8)
 }
 const point=([x,y])=>[x*R,y*R];
 function curve(fn,c,w=2,opacity=.88,segments=64){
  path(segments,s=>point(fn(s)),c,w,opacity)
 }
 function edge(A,B,c,w=2,opacity=.88){
  // Cosine spacing also samples close to the ideal endpoints.
  const arc=discArc(A,B);
  curve(s=>arc(.5-.5*cos(PI*s)),c,w,opacity,40)
 }
 if(id===4){
  for(const d of [-1,1])at(d*217,0,0,()=>{
   frame();
   const project=z=>d<0?z:discKlein(z);
   for(let i=0;i<n;i++){
    const q=T*i/n,A=shift(polar(.91,q)),B=shift(polar(.91,q+2.46)),k=K.shade(3,.32+.63*i/n);
    if(d<0)edge(A,B,k);else line(...point(project(A)),...point(project(B)),k,2);
    dot(...point(project(A)),3,K.role(4,paper))
   }
  });return
 }
 frame();
 if(id===0){
  // Inversion in the orthogonal circle through A,B reflects C across that side.
  const depth=2+floor(n/6);
  function branch(A,B,C,j){
   if(!j)return;
   const b=1+A[0]*B[0]+A[1]*B[1],x=(A[0]+B[0])/b,y=(A[1]+B[1])/b;
   const dx=C[0]-x,dy=C[1]-y,k=(x*x+y*y-1)/(dx*dx+dy*dy);
   const D=[x+dx*k,y+dy*k],color=K.shade(4,.24+.69*j/depth);
   edge(shift(A),shift(D),color,1+j*.39);edge(shift(B),shift(D),color,1+j*.39);
   branch(A,D,B,j-1);branch(D,B,A,j-1)
  }
  const P=[0,1,2].map(i=>polar(1,T*i/3));
  for(let i=0;i<3;i++){
   const A=P[i],B=P[(i+1)%3];edge(shift(A),shift(B),K.role(3,paper),3);branch(A,B,P[(i+2)%3],depth)
  }return
 }
 if(id===2){
  const center=[0,-.52-.115*sin(p)],base=[0,.36];
  edge(discShift([-1,0],base),discShift([1,0],base),K.role(4,paper),4);
  for(let i=0;i<n;i++){
   const ang=(i/(n-1)-.5)*a*1.78;
   edge(discShift(polar(1,ang),center),discShift(polar(-1,ang),center),K.shade(3,.28+.67*i/n))
  }
  dot(...point(center),6,K.role(3,paper));return
 }
 if(id===5){
  for(let j=1;j<=10;j++){
   const r=tanh((.71+a*2.35)*j/10);
   for(let i=0;i<n;i++){
    const q=T*i/n+p*.3;
    edge(polar(r,q),polar(r,q+T/n),K.shade(3,.27+.67*j/10),1.5+j*.14)
   }
  }return
 }
 if(id===7){
  const orient=z=>discShift(z,[0,.38*sin(p)]);
  for(let j=-6;j<=6;j++){
   const y=tanh(j*(.054+.14*a));
   curve(s=>orient(discShift([0,y],[tanh(6*s-3),0])),K.shade(3,.45+.42*abs(j)/6),1.7)
  }
  for(let i=0;i<n;i++){
   const x=tanh((i/(n-1)-.5)*(1+3*a));
   curve(s=>orient(discShift([0,2*s-1],[x,0])),K.role(4,tone(.85)),1.6)
  }return
 }
 if(id===10){
  const m=6*n;
  for(let i=0;i<m;i++){
   const q=T*i/m;
   edge(polar(1,q),polar(1,q*(2+floor(a*6))+p),K.shade(3,.34+.61*i/m),1.5,.74)
  }return
 }
 for(let i=0;i<n;i++){
  const f=i/n,q=T*f,k=K.shade(3,.32+.63*f);
  switch(id){
   case 1:{
    const r=tanh((f+frac(t*.36)/n)*(.9+a*1.95));
    curve(s=>shift(polar(r,T*s)),k,2.4,.92,130);break}
   case 3:{
    const r=.158+a*(.31+.14*sin(p+q*3));
    ring(...polar(R*(1-r),q+p*.32),R*r,k,2.6);dot(...polar(R,q+p*.32),3,K.role(4,paper));break}
   case 6:{
    const aim=s=>discShift(polar(tanh(s),q),[.34,.07]);
    curve(s=>aim(3.4*s),k,1.2,.51);
    for(let j=0;j<10;j++){
     const z=(j+frac(p))*(.12+.34*a);
     dot(...point(aim(z)),.6+6*(1-tanh(z)**2),K.shade(4,.32+.63*f))
    }break}
   case 8:{
    const hub=polar(.36+.54*rand(i),q);
    for(let j=0;j<8;j++){
     const star=shift(discShift(polar(.4*rand(i*19+j),j*T/8),hub));
     edge(shift(hub),star,k,1.3,.6);dot(...point(star),3,K.shade(4,.32+.63*f))
    }
    dot(...point(shift(hub)),4,K.role(4,paper));break}
   case 9:curve(s=>polar(tanh(2.6*s),q+p+s*(1+8*a)),k,2.4,.9,160);break;
   case 11:{
    const r=.075+a*.16;
    for(let j=0;j<10;j++){
     const z=tanh((j+frac(p))*2*atanh(r)),d=1-z*z*r*r;
     ring(...polar(R*z*(1-r*r)/d,q),R*r*(1-z*z)/d,k,1.9)
    }break}
  }
 }
}
export const discStudies=curvedGroup('非ユークリッド空間・双曲平面','Hyperbolic',hyperbolicRows,discScene,
 i=>i===4?'左右で同じ色の道を探します。左は角度を、右は直線性を保つ表示です。':'円板の縁は無限遠です。中心と縁で、同じ距離や形がどう見えるか比べてください。');
