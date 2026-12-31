import { worldGroup } from './kit.js';

const samplingForms=`
標本化する車輪｜連続回転と一定間隔で観測した回転を左右で比較します。
間引いた振り子｜各振り子を違う周期で読み取ります。
走るシャッター｜回転する線の読み取り時刻を端から順にずらし、曲がり方を比べます。
長い露光｜移動する光源の過去の位置を重ねて露光します。
量子化した波面｜波の高さを限られた段数に丸めます。
粗い座標の軌道｜点の位置を方眼紙の交点に吸着させます。
標本間の直線｜離散的に測った位置の間を直線で補います。
位相のずれた時計｜同じ回転を少しずつ異なる時点で測ります。
折り返す周波数｜細かい波を粗く測った結果を元の波に重ねます。
解像度の階段｜右側の帯ほど細かな画素で同じ波を読みます。
飛び石の残像｜高速の運動を等間隔の点として残します。
積算と瞬間｜運動の瞬間値と移動平均の差を縦線でつなぎます。`;
function sampleWorld(id,K){
 const {u,v,t,T,at,polar,line,path,dot,box,ring,tone,paper}=K;
 const {sin,cos,round,floor}=Math;
 const h=u/100,p=t+1.2,step=q=>floor(q/h)*h;
 for(let i=0;i<v;i++){
  const f=i/v,k=K.shade(1,.32+.64*f),x=f*740-370,a=f*T,q=step(p+f*.22);
  switch(id){
   case 0:for(const d of [-1,1])at(d*208,0,a+6*(d<0?p:step(p)),()=>{
    line(0,0,164,0,k,3);dot(164,0,i?5:12,i?K.shade(2,.32+.64*f):K.role(3,paper))
   });break;
   case 1:{const z=h*(1+2*f),b=.74*sin(floor(p/z)*z*3+f);
    line(x,-148,x+147*sin(b),247*cos(b)-148,k);dot(x+147*sin(b),247*cos(b)-148,9,K.shade(2,.32+.64*f));break}
   case 2:path(90,s=>polar(225*(s*2-1),a+p+5*s*h),k);break;
   case 3:path(100,s=>[305*cos(p-s*h*4-a*.18),172*sin(3*(p-s*h*4)+a*.7)],k,4,.5);break;
   case 4:path(112,s=>[734*s-367,270*f-135+round(sin(11*s+p+f*4)/h)*72*h],k,2);break;
   case 5:for(let j=0;j<30;j++){const g=h*66;dot(g*round(314*sin(a+t+j*.07)/g),g*round(180*cos(2*a+j*.04-p)/g),4,k,.62)}break;
   case 6:path(v,s=>[320*sin(T*s+p+f),185*cos(3*T*s-h*5+f)],k);break;
   case 7:at(x,112*sin(a),q*4,()=>{ring(0,0,21,k);line(0,0,18,0,K.role(2,paper),3)});break;
   case 8:{const wave=s=>140*sin((2+h*30)*T*s-p*3);
    if(!i){path(500,s=>[740*s-370,wave(s)],K.role(2,tone(.51)),2);path(v,s=>[740*s-370,wave(s)],K.role(3,paper),3)}
    dot(x,wave(f),7,k);break}
   case 9:{const n=3+floor(f*42);
    for(let j=0;j<n;j++)box(x,j*400/n-200,730/v,398/n,K.shade(1,.58+.37*sin(18*f+p+36*h*j/n)));break}
   case 10:for(let j=0;j<8;j++)dot(...polar(48+174*f,p-j*h+5*f),9-j,K.shade(j?1:2,.32+.64*f));break;
   case 11:{const wave=q=>152*sin(f*15+q*6)+45*cos(f*33-q*11);
    let m=0;for(let j=0;j<20;j++)m+=wave(p-j*h/10)/20;
    line(x,wave(p),x,m,k,3);dot(x,m,7,K.role(2,paper));dot(x,wave(p),4,K.shade(3,.32+.64*f));break}
  }
 }
}
const viewerForms=`
注視による精細化｜視線の近くで大きな画素が小さな画素に分かれます。
視野外の崩壊｜注視点から離れた格子が散ります。
遠くから届く過去｜観測者からの距離に応じて波面が遅れます。
二人の視差｜二つの観測点から同じ柱の並びを眺めます。
動く観測窓｜円い窓の内側だけに軌道の断片を通します。
観測による分岐｜読み取り線の通過後に二つの候補から一方が確定します。
盲点の移動｜動く盲点の周囲で格子が途切れます。
速度の基準系｜観測者の移動量を各粒の速度から差し引きます。
向きを拾う眼｜視線と平行な線だけを明るく残します。
視線の遮断｜観測点から見て円盤の裏に入る光線を遮ります。
距離の物差し｜観測位置を中心に距離を対数で圧縮します。
複眼の世界｜隣り合う小さな眼が違う角度から同じ標的を追います。`;
function viewerWorld(id,K){
 const {t,T,u,v,frac,rand,clamp,at,dot,line,ring,box,polar,paper,tone,bg}=K;
 const {sin,cos,hypot,abs,atan2,log1p}=Math;
 const p=t+.76,X=225*sin(p),Y=126*cos(2*p),R=u*1.7;
 if(id===9){
  for(let i=0;i<v*8;i++){
   const a=T*i/(v*8),x=X*cos(a)+Y*sin(a),d=R*R-(X*X+Y*Y-x*x);
   const l=d>0&&x<0?Math.max(0,-x-Math.sqrt(d)):650;
   line(X,Y,X+l*cos(a),Y+l*sin(a),K.shade(1,.3+.65*i/(v*8)),1.6)
  }
  dot(0,0,R,K.role(2,bg));ring(0,0,R,K.role(3,paper));dot(X,Y,6,K.role(4,paper));return
 }
 for(let i=0;i<=v;i++){
  const f=i/v,x=740*f-370,k=K.shade(1,.33+.62*f);
  if(id===5){
   const y=390*f-195,s=rand(i)>.5?1:-1;
   line(-390,y,X,y,k);for(const d of [-1,1])line(X,y,390,y+d*R,K.shade(2,.33+.62*f),3,d===s?.96:.13);continue
  }
  if(id===3){
   for(const s of [-1,1]){const z=1+1.5*rand(i),a=s*220+(x*.46-X*.3+s*R*.3)/z;line(a,150/z,a,-210/z,K.shade(s<0?1:2,.33+.62*f),75/v)}
   continue
  }
  for(let j=0;j<=16;j++){
   const y=26*j-208,r=hypot(x-X,y-Y),a=atan2(y-Y,x-X),q=clamp((r-R)/120),n=i+j*80;
   switch(id){
    case 0:{const m=r<R?5:1;
     for(let l=0;l<m*m;l++)box(x+(l%m)*680/v/m,y+Math.floor(l/m)*24/m,640/v/m,22/m,K.band(1,.59+.36*sin(x*.021+y*.06+l*.3+p),.59));break}
    case 1:dot(x+128*q*(rand(n)-.5),y+142*q*(rand(n+32)-.5),6-4*q,k);break;
    case 2:dot(x,y+20*sin(p*4-r/R*2),5,k);break;
    case 4:if(r<R)dot(x,y+18*sin(f*18+j*.4),6,k);break;
    case 6:if(r>R)box(x-6,y-6,12,12,k);break;
    case 7:dot(780*frac(f+p*(.05*j-u*.004))-390,y,4,K.shade(1,.3+.04*j));break;
    case 8:at(x,y,n*.47,()=>line(-11,0,11,0,k,4,.14+.86*abs(cos(n*.47-p))**(R/8)));break;
    case 10:dot(X+R*log1p(r/R)*cos(a),Y+R*log1p(r/R)*sin(a),4,k);break;
    case 11:ring(x,y,10,k,1);dot(x-8*cos(a+R*.001*f),y-8*sin(a+R*.001*f),4,K.role(2,paper));break;
   }
  }
 }
 if([0,1,4,6].includes(id))ring(X,Y,R,K.role(id?2:3,paper),1.6,.8);
 if(id===2||id===11)dot(X,Y,9,K.role(id===2?2:3,paper))
}
export const observerWorlds=[
 worldGroup('観測者依存・標本化','Sampling',samplingForms,sampleWorld,[['標本間隔',29,5,78],['分割数',21,7,44]],'間隔を長くして、連続運動と飛び飛びに見える位置を比較します。'),
 worldGroup('観測者依存・視野','Viewer',viewerForms,viewerWorld,[['観測尺度',66,25,100],['列数',30,12,45]],'観測尺度を動かし、同じ対象から読み取れる範囲を変えます。')
];
