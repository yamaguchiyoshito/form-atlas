import { adaptiveGroup } from './kit.js';

const pairedRows=`
追う波と逃げる波｜先行する群れが後続を引き寄せ、接近されると逃げる二重の輪です。｜追跡と回避｜区画数
持ちつ持たれつの枝｜一方が伸びると隣の相手も伸び、二色の枝が空間を埋めます。｜相互促進｜枝の数
交互に育つ縄張り｜同じ場所を奪い合う二群が、相手の少ない場所に集中します。｜競合の強さ｜領域数
好みと形の共進化｜選ぶ側の好みと選ばれる側の形質が互いに引き寄せられます。｜追随の強さ｜組数
捕食と回復の位相図｜資源が増えると消費者が増え、消費が進むと資源が減ります。｜消費の強さ｜軌道数
防御と突破のいたちごっこ｜相手の高さを越そうとする壁と塔が交互に伸びます。｜競争の強さ｜塔の数
二種の光のリレー｜隣の色の強い発光を受けて次の色が光り、発光後は休みます。｜伝達率｜発光点数
棲み分ける縞｜遠くの競争相手からは離れ、近くの仲間と濃さを揃えます。｜相互抑制｜生息帯数
共鳴する二つの時計｜違う周期の二つの集団が互いの位相を調整します。｜同期の強さ｜時計数
交換で育つ網｜資源が多い点から少ない点へ、二つの岸をまたいで移送します。｜交換率｜港の数
鏡合わせの模倣｜相手の少し前の模様を反対向きに写し取り、遅れを含む模様が育ちます。｜模倣率｜模様の分割数
共生の環礁｜二種類の成長が互いの足場を広げる一方、密集すると成長が鈍ります。｜足場の効果｜成長点数`;

// Both sides read only the previous generation. Each entry is an abstract
// state (abundance, phase or trait), not a calibrated population count.
export function pairedStep(id,A,B,a,phase){
 const {sin,cos,max,min}=Math;
 const clip=x=>min(1,max(0,x)),n=A.length,L=[],R=[];
 for(let i=0;i<n;i++){
  const l=(i+n-1)%n,r=(i+1)%n,x=A[i],y=B[i],q=i*2*Math.PI/n;
  const dx=(A[l]+A[r])*.5-x,dy=(B[l]+B[r])*.5-y;
  const h=phase+q*3,b=.5+.47*sin(h),c=.5+.47*cos(phase-q*2);
  let X,Y;
  switch(id){
   case 0:X=x+.11*(b-x)+.19*a*(B[l]-.5)+.18*dx;Y=y+.13*(c-y)-.24*a*(A[r]-.5)+.16*dy;break;
   case 1:X=x+.11*(.45*b-x)+.18*a*B[l]*(1-x);Y=y+.09*(.42*c-y)+.16*a*A[r]*(1-y);break;
   case 2:X=x+.16*x*(1.27*b+.29-x-1.85*a*y)+.012*dx;Y=y+.16*y*(1.27*c+.29-y-1.85*a*x)+.012*dy;break;
   case 3:X=x+.08*(b-x)+.34*a*(y-x);Y=y+.04*(c-y)+.22*a*(x-y);break;
   case 4:X=x+.16*x*(1-x-1.93*a*y);Y=y+.17*y*(2.18*a*x-.55);break;
   case 5:X=.9*x+.047*b+.14*a*max(0,y+.18-x);Y=.92*y+.035*c+.17*a*max(0,x+.12-y);break;
   case 6:X=x>.7?.05:x*.65+.82*a*B[l]+.18*b;Y=y>.7?.05:y*.65+.82*a*A[l]+.18*c;break;
   case 7:X=x+.18*dx+.1*(b-x)+.21*a*(.5-B[(i+3)%n]);Y=y+.18*dy+.1*(c-y)+.21*a*(.5-A[(i+n-3)%n]);break;
   case 8:X=x+.103+.04*b+.21*a*sin(y-x);Y=y+.19+.03*c+.21*a*sin(x-y);break;
   case 9:X=x+.19*a*(B[r]-x)+.08*(b-x);Y=y+.19*a*(A[l]-y)+.08*(c-y);break;
   case 10:X=x+.14*(b-x)+.52*a*(B[n-1-i]-x);Y=y+.15*(c-y)+.23*a*(A[(n-i)%n]-y);break;
   case 11:X=x+.094*x*(1.1*b+.16-x+.86*a*B[l]-x*x)+.04*dx;Y=y+.09*y*(1.1*c+.16-y+.88*a*A[r]-y*y)+.04*dy;break;
  }
  L.push(id===8?X:clip(X));R.push(id===8?Y:clip(Y))
 }
 return [L,R]
}
function pairedScene(id,K){
 const {u,v:n,t,T,tone,rand,frac,at,dot,ring,box,line,path,polar,paper}=K;
 const {sin,cos,abs,floor}=Math;
 const a=u*.01,p=t*.82+.4,N=68,C=K.role(1,tone(.45)),D=K.role(2,tone(.87));
 let A=[],B=[];
 for(let i=0;i<n;i++){
  const q=T*i/n;
  if(id===8){A.push(q+p);B.push(q+.8*sin(q*3)+p);continue}
  A.push(.5+.26*sin(q*3+p)+.35*(rand(i)-.5));
  B.push(.5+.27*cos(q*2-p)+.35*(rand(i+120)-.5))
 }
 const history=[[A,B]];
 for(let j=0;j<N;j++){
  [A,B]=pairedStep(id,A,B,a,p+(j-N)*.13);
  history.push([A,B])
 }
 for(let i=0;i<n;i++){
  const q=T*i/n,f=(i+.5)/n,x=792*f-396,y=398*f-199;
  if(id===0||id===11){
   for(let j=0;j<=N;j+=2)for(const d of [0,1]){
    const radius=m=>id===0?85+104*history[j][d][m]+d*23:14+2.11*j+82*history[j][d][m]+d*7;
    const point=m=>polar(radius(m%n),T*m/n+(id===0?j*.013:sin(j*.037+m*T/n)*.13)+p*.29);
    line(...point(i),...point(i+1),d?D:C,id===0?1.6:2.4,.18+.58*j/N);
    if(j===N)dot(...point(i),4,d?D:C)
   }
  }
  switch(id){
   case 1:at(0,0,q,()=>{
    const r=55+116*A[i];line(26,0,r,0,C,5);
    for(const d of [-1,1]){
     const X=r+93*B[i],Y=32*d*B[i];
     line(r,0,X,Y,D,2.6);dot(X,Y,4+3*A[i],D,.8,3,d*.61)
    }
   });break;
   case 2:for(let j=0;j<=N;j++){
    const [L,R]=history[j],Y=j*6-204;
    box(x-371/n,Y,742/n,5.6,K.shade(L[i]>=R[i]?1:2,.57+.39*(L[i]-R[i])))
   }break;
   case 3:{
    const Y=345*A[i]-173,Z=345*B[i]-173;
    path(40,s=>[660*s-330,(1-s)*Y+s*Z+50*sin(s*T+q)*sin(s*Math.PI)],K.shade(3,.27+.7*f),2);
    dot(-330,Y,6,C);dot(330,Z,6,D);break}
   case 4:{
    const point=j=>[630*history[j][0][i]-300,390*history[j][1][i]-195];
    path(N,s=>point(Math.round(s*N)),K.shade(1,.3+.67*f),2);
    dot(...point(N),5,K.role(2,paper));break}
   case 5:{
    const w=337/n;
    box(x-w,186-468*A[i],w,468*A[i],C);box(x,186-468*B[i],w,468*B[i],D);
    line(x-w,186-468*A[i],x+w,186-468*B[i],K.role(3,paper),1.4);break}
   case 6:for(let j=0;j<=N;j+=2){
    const [L,R]=history[j];
    dot(...polar(27+2.92*j,q),1+6*L[i],C,.88);
    dot(...polar(27+2.92*j,q+T/(2*n)),1+6*R[i],D,.88)
   }break;
   case 7:for(const d of [0,1])path(N,s=>[760*s-380,y+55*(history[Math.round(s*N)][d][i]-.5)],d?D:C,2.6,.75);break;
   case 8:for(const d of [-1,1])at(d*208,0,0,()=>{
    const phi=d<0?A[i]:B[i],r=42+137*f;
    ring(0,0,r,K.role(3,tone(.46)),1,.65);dot(...polar(r,phi),5,d<0?C:D);
    path(14,s=>polar(r,phi-s*1.02),d<0?C:D,2.4)
   });break;
   case 9:{
    const j=(i+1)%n,P=polar(216,q),Q=polar(84,q+T/n+.48);
    const h=frac(t*.43+f)*(A[i]>B[j]?1:-1)+(A[i]>B[j]?0:1);
    line(...P,...Q,K.role(3,tone(.51)),1+14*a*abs(A[i]-B[j]),.71);
    dot(...P,3+10*A[i],C);dot(...Q,3+9*B[j],D);
    dot(P[0]+h*(Q[0]-P[0]),P[1]+h*(Q[1]-P[1]),3,K.role(4,paper),a);break}
   case 10:for(const d of [0,1])for(let j=0;j<=N;j++){
    const z=history[j][d][i];
    box(x-372/n,(d?1:-1)*(8+j*3.1),744/n,3.3,K.shade(d?2:1,.21+.76*z))
   }break
  }
 }
}
export const pairStudies=adaptiveGroup('共進化・相互作用','Co-adaptation',pairedRows,pairedScene,
 '最初のつまみをゼロにすると相手からの影響がなくなります。少しずつ上げて二つの集団の変化を比べます。');
