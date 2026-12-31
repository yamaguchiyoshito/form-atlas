import { worldGroup } from './kit.js';

const windowForms=`
同一地点の異時間｜同じ街路に大きさの違う過去の窓を重ねます。
時間のコマ割り｜大小のコマに連続する時刻を割り当てます。
縦のスリットスキャン｜右の列ほど過去の情報を読みます。
水平な時の走査｜上下に往復する時刻の帯が風景を切ります。
円形の過去｜中心に近い円ほど遠い過去を映します。
時刻の扇面｜方角で決まる時差が風景を放射状に分けます。
交互の一日｜市松模様に現在と別の時刻を置きます。
平行世界の窓｜同じ街の窓ごとに太陽が違う速度で動きます。
階段を降りる夕暮れ｜階段形の窓を下るほど時間が進みます。
傾く時間帯｜斜めの帯の境界で動きの向きが逆転します。
地平の交換｜空と地上が別の時計で動きます。
昨日の水面｜水面に映る上下逆の街だけが過去を保ちます。`;
function windowWorld(id,K){
 const {g,t,u,v,rand,at,tone,box,dot,T,bg}=K;
 const {sin,cos,floor,ceil,sqrt}=Math;
 const p=t*.7+1,w=u/11;
 function city(q){
  box(-470,-280,940,560,K.shade(0,.22+.13*cos(q)));
  dot(314*cos(q),-126+73*sin(q),64,K.role(1,tone(.97)));
  for(let j=0;j<26;j++){
   const x=j*36-465,y=78-164*rand(j);
   box(x,y,36,390,K.role(2,bg));
   for(let k=0;k<9;k++)box(x+6,y+12+k*24,20,8,K.shade(3,.55+.38*sin(q+j+k)),.84)
  }
  box(-460,142,920,117,tone(.23));box(356*sin(q*2)-55,168,110,22,id===11?tone(.9):K.role(4,tone(.9)))
 }
 function panel(q,shape,mirror=false){
  g.save();g.beginPath();shape();g.clip();
  if(mirror)at(0,38,0,()=>{g.scale(1,-1);city(q)});else city(q);
  // In the reflected version the road is outside the water clip.
  // Color only the visible reflection, never the original sky.
  if(mirror&&K.role(4,null))box(-450,-270,900,540,K.role(4,null),.24);
  g.restore();g.globalAlpha=.72;g.lineWidth=id<2?4:1;g.strokeStyle=bg;g.stroke()
 }
 city(p);
 if(id>=10){
  const y=id===10?100*sin(p+v):38+v;
  panel(p-w,()=>g.rect(-450,y,900,275-y),id===11);return
 }
 const cols=ceil(sqrt(v*1.5)),rows=ceil(v/cols);
 for(let i=0;i<v;i++){
  const f=i/v,s=900/v,h=540/v,x=900*(i%cols)/cols-450,y=540*floor(i/cols)/rows-270;
  switch(id){
   case 0:panel(p-w*(f+.12),()=>g.rect(rand(i+30)*630-415,rand(i+54)*372-216,110+210*rand(i),78+144*rand(i+3)));break;
   case 1:panel(p-w*f,()=>g.rect(x,y,900/cols,540/rows*(i%3===0?1.36:.87)));break;
   case 2:panel(p-w*f,()=>g.rect(s*i-450,-270,s,540));break;
   case 3:panel(p-w*cos(T*f),()=>g.rect(-450,h*i-270,900,h));break;
   case 4:panel(p-w*f,()=>g.arc(0,0,405*(1-f),0,T));break;
   case 5:panel(p-w*f,()=>{g.moveTo(0,0);g.arc(0,0,550,T*f,T*(f+1/v));g.closePath()});break;
   case 6:panel(p-w*((i%cols+floor(i/cols))%2),()=>g.rect(x,y,900/cols,540/rows));break;
   case 7:panel(p*(1+w*rand(i)*.25),()=>g.rect(x+5,y+5,900/cols-10,540/rows-10));break;
   case 8:panel(p+w*f,()=>g.rect(s*i-450,h*i-270,s,540));break;
   case 9:panel((i%2?p:-p)-w*f,()=>{const X=1200*f-600;g.moveTo(X-150,-270);g.lineTo(X+1200/v-150,-270);g.lineTo(X+1200/v+150,270);g.lineTo(X+150,270);g.closePath()});break;
  }
 }
}
const atlasForms=`
到達時刻の等高線｜複数の波源から最初に波が届く時刻を帯で描きます。
時間の遠近法｜古い時刻ほど水平線の近くで粒が小さくなります。
時計の分水嶺｜二つの時刻の差がゼロになる境界が光ります。
時差の経度｜球の経度に応じて一日の明暗が移動します。
反射する時刻｜壁で反射した波と直進した波の時差を読みます。
旅の所要時間｜横断する速度が違う帯を通り、到達位置を並べます。
市街の伝播｜縦横の道だけを使って進む距離を時刻に換えます。
川筋の履歴｜流路の中心ほど先に進んだ時刻を映します。
螺旋の暦｜一周ごとに一日進む目盛りで周期を比べます。
時刻の島々｜滑らかな時間場を段階的に地域へ分けます。
太陽時計の列｜位置ごとの時差を影の長さと方角に変えます。
時間の砂丘｜異なる速度の二つの時刻の波が交差します。`;
function atlasWorld(id,K){
 const {u,v,t,T,frac,polar,dot,line,box,tone,clamp}=K;
 const {cos,sin,hypot,abs,min,round,atan2,sqrt}=Math;
 const w=u/12,p=t+.72,N=v*2;
 for(let i=0;i<N;i++)for(let j=0;j<v;j++){
  const f=i/N,h=j/v,x=2*f-1,y=h-.5,X=x*394,Y=y*432,R=390/v;
  const a=hypot(x+.43,y-.14),b=hypot(x-.43,y+.14);
  let q=0;
  switch(id){
   case 0:q=round(6*(p-w*min(a,b,hypot(x,y+.4))))/6;break;
   case 1:{const z=frac(h+p*.11);dot(X*z,430*z*z-192,1+R*z*.6,K.shade(z<.5?1:2,.56+.4*cos(w*z+f*10)));continue}
   case 2:q=1/(.1+abs((a-b)*w+sin(p)));break;
   case 3:{const lon=f*T,lat=Math.PI*y;
    dot(218*cos(lat)*sin(lon),218*sin(lat),R*.42,K.shade(1,.58+.38*sin(lon*w-p)),.57+.4*cos(lon));continue}
   case 4:q=w*(hypot(2-x,y)-hypot(x,y))-p;break;
   case 5:dot(780*frac(f+p*.07*(1.4+.7*sin(y*w*3)))-390,Y,R*.52,K.shade(1,.28+.7*f));continue;
   case 6:q=p-w*(abs(x)+abs(y));break;
   case 7:q=f*12-p*(1+2/(1+w*abs(y-.2*sin(8*f))));break;
   case 8:{const r=18+206*(j+f)/v;dot(...polar(r,f*T),R*.26,K.shade(1,.56+.38*cos(w*f+j*.61-p)));continue}
   case 9:q=round(2*(sin(w*x+p)+cos(w*y*3-p)+sin(6*y-x*5)));break;
   case 10:{const s=w*x+y+p;line(X,Y,X+R*cos(s),Y+R*sin(s),K.shade(1,.59+.36*sin(s)),2);continue}
   case 11:q=3*cos(w*x-p)+4*sin(w*y+p*2);break;
  }
  const c=K.band(1,.56+.4*cos(q*2),.56);
  if(id===9)box(X,Y,R+1,432/v+1,c);else dot(X,Y,R*(.33+.16*cos(q*2)),c)
 }
}
const chronicleForms=`
現在の厚み｜一つの輪郭の前後の時刻を淡く重ねます。
時間の蛇腹｜交互に方向を折り返しながら時系列を読みます。
波の年輪｜一周期ずつ外へ広がる輪に振幅を記録します。
軌跡の織機｜同じ粒の一定時間離れた位置を糸でつなぎます。
同時刻の橋｜二つの軌道の同時刻の点を結びます。
速度の帯｜移動距離の長い区間ほど幅を太くします。
昨日との偏差｜今の信号と一周期前の信号の差を描きます。
放射する日誌｜過去の波形を扇の骨に沿って並べます。
重ねる砂時計｜過去と未来の時刻を中央の一点で接続します。
時刻の水平線｜信号が同じ値を通過した時刻だけを列に残します。
窓の中の窓｜古い場面を縮小しながら入れ子にします。
回帰する時刻｜二つの時刻の信号が似るほど明るい点を置きます。`;
function chronicleWorld(id,K){
 const {t,T,u,v,frac,at,path,polar,line,dot,box,tone,bg}=K;
 const {sin,cos,abs,hypot}=Math;
 const p=t+.7,w=u/8,F=q=>sin(q)+.43*cos(2.4*q+p*.31),A=q=>[248*cos(q),154*sin(2*q)];
 for(let i=0;i<v;i++){
  const f=i/v,q=p-w*f,k=K.shade(id===0?1+Math.floor(f*3):id===10||f<.5?1:2,.3+.66*f),x=730*f-365,y=402*f-201;
  switch(id){
   case 0:path(84,s=>polar(166+47*F(s*T*5+q),T*s),k,2,.18+.7*(1-abs(2*f-1)));break;
   case 1:path(68,s=>[720*(i%2?1-s:s)-360,y+122/v*F(q-w*s/v)],k);break;
   case 2:path(100,s=>polar(30+185*f+14*sin(6*T*s+q),T*s),k);break;
   case 3:for(let j=0;j<6;j++)line(...A(q+j*.02),...A(q+j*.02+w*.21),k,1,.58);break;
   case 4:line(-242+128*cos(q),172*sin(q),246+118*sin(q*2),207*cos(3*q),k,2);break;
   case 5:{const a=A(q),b=A(q-w/v);line(...a,...b,k,2+.13*hypot(a[0]-b[0],a[1]-b[1]));break}
   case 6:line(x,128*F(q),x,128*F(q-T),k,470/v);break;
   case 7:at(0,0,T*f,()=>path(48,s=>[24+178*s,14*F(s*8+q)],k));break;
   case 8:line(x,180*F(q)*abs(f-.5),-x,-180*F(q)*abs(f-.5),k,3);break;
   case 9:for(let j=0;j<190;j++)if(abs(F(p-w*j/38)-y/155)<.072)dot(4*j-380,y,4,k);break;
   case 10:{const r=1-f;box(-350*r,-209*r,700*r,418*r,k);box(-348*r,-207*r,696*r,414*r,K.role(0,bg));dot(337*r*cos(q),-201*r,6,K.shade(2,.3+.66*f));break}
   case 11:for(let j=0;j<v;j++)box(x,402*j/v-201,695/v,388/v,K.shade(abs(F(q)-F(p-w*j/v))<.25?1:2,.2+.78/(1+6*abs(F(q)-F(p-w*j/v)))));break;
  }
 }
}
const chronologyParams=[['時間幅',54,9,96],['標本数',32,12,52]];
export const chronologyWorlds=[
 worldGroup('時間の空間化・異時間の窓','Window',windowForms,windowWorld,[['時差',42,5,93],['窓数',12,4,24]],'同じ窓明かりや太陽が、境界を挟んでどう変わるかを追います。'),
 worldGroup('時間の空間化・時間地図','Time Map',atlasForms,atlasWorld,chronologyParams,'時間幅で、画面内に共存する異なる時刻の隔たりを調整します。'),
 worldGroup('時間の空間化・履歴の配置','Chronicle',chronicleForms,chronicleWorld,chronologyParams,'時間幅を広げ、短い時間の中では見えなかった周期を探します。')
];
