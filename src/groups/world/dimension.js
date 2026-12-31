import { worldGroup } from './kit.js';

const sectionForms=`
球の緯度断面｜高さの異なる平面で球を切り、切り口を積みます。
円環の二つの島｜縦に置いたドーナツを水平に切り、二つの輪がつながる様子を追います。
ねじれる角柱｜高さに応じて回転する四角い断面を重ねます。
砂時計のくびれ｜二つの円錐が一点で接する位置を通過します。
鞍の等高線｜鞍状の面を横切る双曲線が向きを変えます。
波紋の地層｜水面の起伏を奥行きごとに切り出します。
斜めに切る管｜切断面の傾きに応じて楕円の長軸が伸びます。
中空の殻｜外側と内側の球を一緒に切り、空洞の始まりを示します。
折板の標本｜三角波の屋根を奥から順に切り出します。
螺旋階段の切片｜一段ずつ方角が変わる扇形の切り口です。
結合する液滴｜二つの焦点からの距離の積を一定にした曲線が分かれます。
洞窟の内視鏡｜手前に近づく切り口ほど大きく投影します。`;
function sliceWorld(id,K){
 const {u,v,t,T,polar,tone,path,at,dot}=K;
 const {sin,cos,sqrt,abs,PI,max,acos}=Math;
 const w=u/100,p=t+.8+w*2;
 for(let j=0;j<=v;j++){
  const z=j*2/v-1,r=sqrt(max(0,1-z*z)),a=p+z*2.8;
  const k=K.shade(id===11?(z<0?1:2):(z<-.33?1:z>.33?3:2),.3+.65*j/v),weight=1.2+2.6*max(0,cos(p-z*3))**16;
  const curve=fn=>path(96,fn,k,weight,.8);
  if(id===11){
   curve(s=>polar((1.13+z)*(142+27*sin(5*T*s+a)+16*cos(T*s*3-z*4))*w**.3,T*s));continue
  }
  at(z*85,z*155,0,()=>{
   const loop=(R,X=0,h=.31)=>curve(s=>[X+R*cos(T*s),R*h*sin(T*s)]);
   switch(id){
    case 0:loop(224*r,0,.16+.27*(1+sin(p))/2);break;
    case 1:{
     const R=132,B=58+15*sin(p),y=z*(R+B);
     for(const side of [-1,1])curve(s=>{
      const q=(s*2-1)*acos(Math.min(1,max(-1,(abs(y)-R)/B)));
      return [side*sqrt(max(0,(R+B*cos(q))**2-y*y)),B*sin(q)]
     });break}
    case 2:curve(s=>{const q=T*s,R=138/max(abs(cos(q-a*w)),abs(sin(q-a*w)));return [R*cos(q),R*.34*sin(q)]});break;
    case 3:loop(222*abs(z-.27*sin(p)));break;
    case 4:for(const d of [-1,1])curve(s=>{const x=s*2-1,f=z+.4*sin(p),y=sqrt(x*x+abs(f));return f>0?[175*x,d*60*y]:[d*175*y,60*x]});break;
    case 5:curve(s=>[580*s-290,63*sin(17*sqrt((s-.5)**2+z*z*.22)-p)]);break;
    case 6:loop(132/(1-.48*sin(a)));break;
    case 7:loop(210*r);if(abs(z)<.75)loop(210*sqrt(.75**2-z*z),42*sin(p));break;
    case 8:curve(s=>[600*s-300,55*2/PI*Math.asin(sin(36*s+a))]);break;
    case 9:{
     const arc=s=>[235*cos(a*2+s*.85),74*sin(a*2+s*.85)];
     curve(arc);K.poly([[0,0],...Array.from({length:18},(_,l)=>arc(l/17))],k,.21);break}
    case 10:for(const sign of [-1,1])curve(s=>{
     const q=T*s,b=1+.62*sin(a),X=1+b*cos(q),Y=b*sin(q);
     const R=126*sqrt(Math.hypot(X,Y)),angle=Math.atan2(Y,X)/2;
     return [sign*R*cos(angle),sign*.46*R*sin(angle)]
    });break;
   }
  })
 }
}
const projectionForms=`
超立方体の二重回転｜四次元の二平面で回転し、三次元を経由して投影します。
四次元の正十六胞体｜四軸の正負の頂点を直交する軸どうしで結びます。
五次元の箱｜五つの独立した辺の方向を平面に写します。
影からの復元｜点の水平・垂直の影から交点を割り出します。
透視の消失点｜平行な線を奥行きで縮め、視点を左右に振ります。
双眼のずれ｜左右二つの投影中心から同じ螺旋を写します。
球の平射図法｜球面上の緯線を極から平面へ投影します。
円筒の展開｜円筒の切れ目が開いて一枚の格子に戻ります。
稜線だけの山｜前景に隠れた点を除き、各列の最高点を更新します。
平行座標の束｜五つの数値を縦軸上の位置に置き換えて結びます。
選択的な座標軸｜投影に使う座標を三つの成分の間で混ぜます。
光源が描く影｜高さの異なる点から床へ向かう光線を伸ばします。`;
function projectWorld(id,K){
 const {u,v,t,T,path,polar,at,line,dot,tone,paper,ring}=K;
 const {sin,cos,abs,sqrt,min}=Math;
 const w=u/100,p=t*.75+w*2;
 if(id<3){
  const n=id===2?5:4,N=id===1?8:2**n,P=[];
  for(let i=0;i<N;i++){
   const a=Array.from({length:n},(_,j)=>id===1?(i>>1)===j?(i%2?1:-1):0:(i>>j&1)-.5);
   for(const [j,k,q] of [[0,3,p],[1,2,p*.64],[0,2,.48],[1,3,w],[0,n-1,p*.27]]){
    [a[j],a[k]]=[a[j]*cos(q)-a[k]*sin(q),a[j]*sin(q)+a[k]*cos(q)]
   }
   const scale=(126+v*1.65)/(1-.42*a[3]-.2*a[2]-.18*(a[4]||0));
   P.push([scale*a[0],scale*a[1]]);
   for(let j=0;j<i;j++)if(id===1?(i>>1)!==(j>>1):!((i^j)&((i^j)-1)))line(...P[i],...P[j],K.shade(1,.36+.58*i/N),3,.76);
   dot(...P[i],5,K.role(2,paper))
  }return
 }
 const skyline=Array(161).fill(280);
 for(let i=0;i<v;i++){
  const f=i/v,a=T*f+p,k=K.shade(1,.32+.64*f),x=275*cos(a),y=148*sin(3*a+p);
  switch(id){
   case 3:line(x,214,x,y,k,1);line(-348,y,x,y,k,1);dot(x,214,4,K.shade(2,.32+.64*f));dot(-348,y,4,K.shade(2,.32+.64*f));dot(x,y,6,K.role(3,paper));break;
   case 4:{const X=335*sin(p),z=1+8*f;
    line(x,-170,X,120,k,2);line(x,230,X,120,k,2);line(X+(-340-X)/z,120+110/z,X+(340-X)/z,120+110/z,K.shade(2,.32+.64*f),3);break}
   case 5:for(const d of [-1,1])path(160,s=>[d*212+(118+40*f)*cos(T*s*3+p)+d*w*27*sin(T*s*3+p),400*s-200+22*f],K.shade(d<0?1:2,.32+.64*f),1.5);break;
   case 6:{const q=.16+2.7*f;
    ring(80*sin(p)*cos(q),0,88*sin(q)/(1-.86*cos(q)),k,3);break}
   case 7:{const h=.15+2.97*(.5+.5*cos(p)),point=s=>[280*sin(h*s)/h,52*cos(h*s)];
    path(80,s=>{const [X,Y]=point(s*2-1);return [X,Y+345*f-192]},k);
    const [X,Y]=point(f*2-1);line(X,Y-192,X,Y+153,K.shade(2,.32+.64*f));break}
   case 8:for(let j=0;j<=160;j++){
    const Y=176-310*f+56*cos(j*.08+6*f+p)+36*sin(j*.16-p*2+f*10);
    if(Y<skyline[j]){line(j*4.5-360,Y,j*4.5-360,min(skyline[j],Y+5),k,3);skyline[j]=Y}
   }break;
   case 9:path(4,s=>[s*680-340,185*cos(T*f*(1+s*4)+p*s)],k,2);break;
   case 10:path(144,s=>[250*cos(T*s)*sin(p)+124*cos(T*s*3+a)*cos(p),160*sin(2*T*s+f)+38*sin(a)],k,1.7);break;
   case 11:{const X=220*sin(p),Y=130+42*sin(a),Z=95*cos(a);
    line(X,-220,Z,Y-151,k,1);line(Z,Y-151,Z+(Z-X)*151/(Y+69),Y,k,2);dot(Z,Y-151,6,K.shade(2,.32+.64*f));dot(Z+(Z-X)*151/(Y+69),Y,9,K.shade(3,.32+.64*f),.7,3);break}
  }
 }
}
const encodingForms=`
一本の走査線｜平面の明るさを行順に一本の波形に変換します。
蛇行する読み取り｜隣の行に移るたび走査方向を反転します。
極座標の録音｜時系列の音量に見立てた信号を渦巻きに刻みます。
時間の積層体｜過去の平面図形を奥行き方向に並べます。
輪郭の周波数分解｜輪郭を構成する回転成分を一つずつ足します。
折り畳む地図｜山折りと谷折りで平面に高さを与えます。
距離の縦棒｜平面上の中心からの距離を棒の高さに変えます。
点群の周辺分布｜点群の横座標を集計して下辺に分布を描きます。
球面の経線図｜球の経線を横にほどいて並べます。
らせんの側面図｜回転軸の向きを変え、円運動と波形をつなぎます。
高さから色へ｜地形の起伏を色と位置の二通りで表します。
二重振子の時間軸｜二つの回転の合成位置と、その縦成分の履歴をつなぎます。`;
function encodeWorld(id,K){
 const {u,v,t,T,path,line,dot,ring,polar,tone,frac}=K;
 const {sin,cos,floor,abs}=Math;
 const p=t+u/26,w=u*.01;
 const field=(x,y)=>sin(x*10+p)*cos(y*9-p*.6);
 if(id===0){
  path(1600,s=>[804*s-402,158*field(frac(s*v),floor(s*v)/v)],K.role(1,tone(.78)),2);return
 }
 if(id===4||id===11){
  const n=id===4?v:2;
  function tip(q,show){
   let x=id===4?0:-220,y=0;
   for(let i=1;i<=n;i++){
    const r=144/i**1.42,a=i%2?i*q:-i*q+w;
    if(show)ring(x,y,r,K.role(1,tone(.47)),1);
    const X=x+r*cos(a),Y=y+r*sin(a);
    if(show)line(x,y,X,Y,K.role(2,tone(.9)),3);x=X;y=Y
   }return [x,y]
  }
  path(360,s=>id===4?tip(p-T*s):[435*s-34,tip(p-s*v*.45)[1]],K.role(3,tone(.72)),3);
  const [x,y]=tip(p,true);dot(x,y,7,K.role(4,K.d));if(id===11)line(x,y,-34,y,K.role(3,tone(.86)));return
 }
 const bins=Array(v).fill(0);
 for(let i=0;i<v;i++){
  const f=i/v,k=K.shade((id===3&&f>=.5)||(id===5&&i%2)?2:1,.34+.63*f),x=f*700-350;
  switch(id){
   case 1:path(84,s=>[700*(i%2?1-s:s)-350,395*f-196+137/v*(field(i%2?1-s:s,f)+sin(s*Math.PI))],k,3);
    if(i)line(i%2?350:-350,395*f-196,i%2?350:-350,395*(i-1)/v-196,K.shade(2,.34+.63*f),2);break;
   case 2:path(120,s=>polar(18+205*(i+s)/v+48/v*field(s,f),T*s),k,3);break;
   case 3:path(96,s=>[320*f-160+146*cos(T*s+p-5*f),128*f-64+124*sin(2*T*s-p+8*f)],k,2);break;
   case 5:for(let j=0;j<=14;j++)line(x,360*f-170+30*(-1)**i*sin(p)+j*3,x+700/v,360*(f+1/v)-170-30*(-1)**i*sin(p)+j*3,k,2);break;
   case 6:for(let j=0;j<17;j++){const h=Math.hypot(x-165*sin(p),j*24-186);
    line(x+6*j-40,j*11+82,x+6*j-40,j*11+82-h*.55,K.shade(1,.3+h/850),3,.48)}break;
   case 7:for(let j=0;j<20;j++){const X=185*sin(f*T+p)+135*cos(j*2-f*4);
    dot(X,114*sin(j+p+f*5)-74,3,k);bins[floor((X+350)/700*v)]++}break;
   case 8:path(72,s=>[x*(.5+.5*cos(p))+184*sin(s*Math.PI)*cos(f*T)*(.5-.5*cos(p)),215*cos(s*Math.PI)],k);break;
   case 9:path(180,s=>[270*(s*2-1)*sin(p)+160*cos(p)*cos(T*s*4+f),160*sin(T*s*4+f)],k);break;
   case 10:for(let j=0;j<50;j++){const h=field(f,j/50);dot(x,j*7-170+41*h,5,K.shade(h<0?1:2,.57+.39*h))}break;
  }
 }
 if(id===7)bins.forEach((n,i)=>line(700*i/v-350,220,700*i/v-350,220-163*n/Math.max(...bins),K.role(2,tone(.87)),480/v))
}
const dimensionKnobs=[['投影位相',44,5,100],['分割数',24,8,46]];
export const dimensionWorlds=[
 worldGroup('次元間変換・断面','Slice',sectionForms,sliceWorld,dimensionKnobs,'分割数を減らし、一枚の切り口が隣とどうつながるか見比べます。'),
 worldGroup('次元間変換・投影','Projection',projectionForms,projectWorld,dimensionKnobs,'位相を動かし、重なっていた点が離れる角度を探します。'),
 worldGroup('次元間変換・符号化','Encode',encodingForms,encodeWorld,dimensionKnobs,'分割数を変えると、変換後に残る細部が変わります。')
];
