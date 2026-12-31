import { worldGroup } from './kit.js';

const omissionForms=`
最小限の輪郭｜曲線を短い断片にして、残す割合を変えます。
負の空間の花｜花の外だけに点を置き内側を空白にします。
消えた周期｜規則的な波からまとまった区間を切り取ります。
霧の向こうの輪｜霧の濃さに応じて点の位置が乱れます。
角だけの多角形｜辺の中央を消し、角だけを残します。
欠けた鏡｜一方の曲線を完全に残して鏡像を欠落させます。
輪郭の交差点｜走査線が曲線を横切る位置だけを残します。
粗い二値像｜一定以上の面積を占める画素だけを点灯します。
消える放射線｜中心を隠し、線の向きから交点を暗示します。
色を失う境界｜隣り合う面の色差を縮めて輪郭を消します。
抜け落ちる年輪｜角度ごとに異なる層が欠ける同心円です。
輪郭の内側の影｜塗りつぶしを除き、内側の細い帯だけに影を残します。`;
function omitWorld(id,K){
 const {u,v,t,T,rand,frac,polar,line,dot,box,path,tone,paper}=K;
 const {cos,sin,hypot,atan2,abs,floor}=Math;
 const h=u/100,p=t+.53,R=a=>160+52*cos(5*a+p)+20*sin(3*a-p);
 if([1,7,9,11].includes(id)){
  const n=v+12,s=465/n;
  for(let i=-n;i<n;i++)for(let j=-n/2;j<n/2;j++){
   const x=i*s,y=j*s,D=(x,y)=>hypot(x,y)-R(atan2(y,x)),d=D(x,y);
   if(id===1&&d>0)dot(x,y,s*(.48-.39*h),K.shade(1,.36+.55*rand(i+160*j)));
   if(id===7){
    let count=0;
    for(let k=0;k<9;k++)if(D(x+s*(k%3-1),y+s*(floor(k/3)-1))<0)count++;
    if(count>h*9)box(x,y,s*.91,s*.91,K.shade(1,.83))
   }
   if(id===9)box(x,y,s,s,K.shade(1,.47+(d<0?.49*(1-h):0)));
   if(id===11&&d<0&&d>-124*(1-h)-s)dot(x,y,s*.52,K.shade(1,.94+.55*d/(124*(1-h)+s)));
  }return
 }
 for(let i=0;i<v;i++){
  const f=i/v,a=T*f,k=K.shade(1,.32+.63*f);
  switch(id){
   case 0:path(8,s=>{const q=a+T*s*(1-h)/v;return polar(R(q),q)},k,6);break;
   case 2:path(48,s=>[710*(f+s*(1-h)/v)-355,152*sin(13*(f+s*(1-h)/v)+p)],k,5);break;
   case 3:for(let j=0;j<22;j++){
    const q=a+j*T/(22*v);dot(...polar(R(q)+224*h*(rand(i*40+j)-.5),q),4,k)
   }break;
   case 4:{const n=3+floor(v/6),d=T/n;
    if(i<n)for(const sign of [-1,1]){
     const [x,y]=polar(212,i*d+p),[X,Y]=polar(212,(i+sign)*d+p);
     line(x,y,x+(X-x)*.5*(1-h),y+(Y-y)*.5*(1-h),k,5)
    }break}
   case 5:for(const d of [-1,1])path(16,s=>{const z=f+s*(d<0?1:1-h)/v;return [d*(164+99*sin(10*z+p)),420*z-210]},K.shade(d<0?1:2,.32+.63*f),4);break;
   case 6:for(let j=0;j<1200;j++){const q=j*T/1200,[x,y]=polar(R(q),q);if(abs(y-440*f+220)<6*(1-h)+1)dot(x,y,3,k)}break;
   case 8:line(...polar(210*h,a+p*.3),...polar(R(a)+96,a+p*.3),k,3);break;
   case 10:path(98,s=>polar(38+185*f,i*2.4+p+T*(1-h)*s),k,3);break;
  }
 }
}
const restoreForms=`
折れ線の復元｜残った標本の間を最短の線分で補います。
なめらかな復元｜前後の傾きを使って欠落区間を三次曲線で埋めます。
誤った補完｜同じ両端を通る複数の波形を重ねます。
階段の推測｜次の測定値まで最後の値を保持します。
鏡像による推定｜左半分を反転して右の欠損部分を補います。
周期を借りる｜一周期前の信号を欠けた区間に移します。
未来への外挿｜直近の二つの点の傾きをそのまま伸ばします。
両端からの予測｜左右の接線を伸ばして中間で混ぜます。
最近傍の色｜最も近い標本の色で領域を塗ります。
距離で混ぜる色｜近くの標本ほど強く色に寄与します。
対称軸の取り違え｜ずれた軸で反射した結果と元の形を比較します。
失われた高周波｜細かな振動を順に削り、粗い輪郭を復元します。`;
function restoreWorld(id,K){
 const {u,v,t,T,rand,dot,line,box,path,tone,paper,clamp,polar}=K;
 const {sin,cos,abs,floor}=Math;
 const h=u*.01,p=t+.51,F=x=>110*sin(x*12+p)+46*cos(x*26-p)+24*sin(x*v*2+p);
 if(id===8||id===9){
  const samples=Array.from({length:v},(_,i)=>[720*rand(i)-360+36*sin(p+i),388*rand(i+53)-194,.28+.66*rand(i+81)]);
  for(let x=-390;x<390;x+=12)for(let y=-210;y<210;y+=12){
   let best=Infinity,total=0,c=0;
   for(const [X,Y,z] of samples){
    const d=(X-x)**2+(Y-y)**2+1;
    if(id===8){if(d<best){best=d;c=z}}
    else{const w=d**(-.4-h*2);total+=w;c+=z*w}
   }
   box(x,y,12,12,K.shade(1,id===8?c:c/total),id===8?1-.77*h:1)
  }
  for(const [x,y,c] of samples){dot(x,y,8,K.role(3,paper));dot(x,y,6,K.shade(2,c))}return
 }
 if(id===11){
  for(const d of [-1,1])path(400,s=>{
   let r=144;
   for(let j=1;j<=v;j++)if(d===-1||j<=1+v*(1-h))r+=41*sin(s*T*(j+1)+j*j+p)/j;
   return [210*d+r*cos(T*s),r*sin(T*s)]
  },K.shade(d<0?1:2,d<0?.43:.89),3);return
 }
 const a=.5-.43*h,b=.5+.43*h,L=F(a),R=F(b),slope=x=>(F(x+1/v)-F(x-1/v))*v/2;
 const X=x=>764*x-382;
 path(300,s=>[X(s),F(s)],K.role(1,tone(.48)),1.7,.6);
 for(const side of [-1,1])path(120,s=>{const x=side<0?s*a:b+(1-b)*s;return [X(x),F(x)]},K.role(2,paper),4);
 for(let i=0;i<(id===2?v:1);i++){
  path(140,s=>{
   const x=a+(b-a)*s,y=L+s*(R-L),l=L+(x-a)*slope(a),r=R+(x-b)*slope(b);
   let z=y;
   switch(id){
    case 1:z=L+(R-L)*s*s*(3-2*s)+(b-a)*s*(1-s)*((1-s)*slope(a)-s*slope(b));break;
    case 2:z=y+80*sin(s*Math.PI)*cos(i*.56+p+s*9);break;
    case 3:z=L;break;
    case 4:z=F(2*a-x);break;
    case 5:z=F(x-T/12);break;
    case 6:z=L+(x-a)*(L-F(a-1/v))*v;break;
    case 7:z=l*(1-s)+r*s;break;
    case 10:z=F(1-x+.09*cos(p));break;
   }
   return [X(x),Math.min(248,Math.max(-248,z))]
  },K.shade(3,id===2?.33+.61*i/v:.79),id===2?1.6:4)
 }
 dot(X(a),L,7,K.role(4,paper));dot(X(b),R,7,K.role(4,paper))
}
const lossParams=[['欠落率％',56,10,91],['標本数',22,7,44]];
export const missingWorlds=[
 worldGroup('情報の欠落と補完・省略','Omit',omissionForms,omitWorld,lossParams,'欠落率を上げ、形が読み取れる限界を探します。'),
 worldGroup('情報の欠落と補完・復元','Restore',restoreForms,restoreWorld,lossParams,i=>i===8||i===9?'白い縁の点が標本です。標本間の色の変化を比べます。':i===11?'左が元の輪郭、右が細部を削った推定結果です。':'波形の淡い線が元の信号、明るい線が観測値、色の線が推定値です。')
];
