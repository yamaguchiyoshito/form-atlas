import { phenomenonGroup } from './kit.js';

const groupingRows=[
 ['近さで変わる縦横','点の間隔を縦横交互に詰め、行と列を切り替えます。'],
 ['色と近さの競合','近さが作る列を別方向の色のまとまりが横切ります。'],
 ['向きの境界','同じ長さの線の傾きだけで円形の領域を示します。'],
 ['囲いの移動','同じ点を取り囲む枠がずれると、組になる相手が変わります。'],
 ['線で結ぶ隣人','距離を固定し、連結する辺だけを縦横で交替させます。'],
 ['途切れた環','隙間を挟んだ弧を並べて閉じた輪を暗示します。'],
 ['交差の続き','交差点を隠し、両端の接線だけで線の続きを示します。'],
 ['隙間の川','点のない領域の幅と曲がり方で流れを描きます。'],
 ['大小の対角線','格子に沿って大きい点だけが斜めに連なります。'],
 ['共有する輪郭','一つの波形が隣り合う二つの面の境界になります。'],
 ['切れ目の整列','短い線の端を揃え、描かれていない波を浮かべます。'],
 ['点から編む曲面','直線上に並んだ点の対応を少しずつずらします。']
];
function groupingField(id,K){
 const {g,t,u,v,T,at,box,dot,ring,line,path,poly,pen,polar,bg,b,c,d,paper,tone}=K;
 const {sin,cos,hypot,abs}=Math;
 const A=u*.01,s=400/v,h=sin(t+.85)*A;
 if(id===5){
  for(let j=0;j<v;j++)for(let i=0;i<6;i++){
   const p=T*i/6+t*.2*(j%2?1:-1);
   g.beginPath();g.arc(0,0,32+s*j*.5,p,p+T/6*(1-.76*A));pen(K.shade(1,.32+.66*j/v),s*.19)
  }return
 }
 if(id===6){
  for(let j=-v;j<=v;j++)line(-400,215*j/v,400,-215*j/v+60*h,K.shade(1,.55+.4*j/v),3);
  box(-120*A,-235,240*A,470,K.role(0,bg));return
 }
 if(id===9){
  for(let j=-v;j<v;j++){
   const edge=(k,i)=>[s*k+72*h*cos(i*.28+k*.45),i*15-240];
   const P=Array.from({length:33},(_,i)=>edge(j,i));
   for(let i=32;i>=0;i--)P.push(edge(j+1,i));
   poly(P,j%2?K.role(1,b):K.role(2,d))
  }return
 }
 for(let i=-v;i<=v;i++)for(let j=0;j<=v;j++){
  const x=s*i,y=s*j-200,p=i*.6+j*.4+t,r=s*.125,z=sin(.55*i+t),odd=i%2?1:-1,alt=j%2?1:-1;
  switch(id){
   case 0:dot(x+s*.27*h*odd,y-s*.27*h*alt,r,K.role(1,d));break;
   case 1:dot(x+s*.29*A*odd,y,r*1.4,sin(t+j*2)>0?K.role(1,c):K.role(2,paper));break;
   case 2:at(x,y,hypot(x-200*sin(t),y)<135?A*1.6:0,()=>line(-3*r,0,3*r,0,K.role(1,d),r*.65));break;
   case 3:if(odd<0)ring(x+s*(.5+.5*h),y,s*.72,K.role(2,b),2);dot(x,y,r,K.role(1,paper));break;
   case 4:if(odd<0)line(x,y,x+s,y,K.role(2,c),r,(1+h)/2);
    if(alt<0)line(x,y,x,y+s,K.role(3,b),r,(1-h)/2);dot(x,y,r,K.role(1,paper));break;
   case 7:if(abs(y-90*z)>s*.5+55*A)dot(x,y,r,K.role(1,c));break;
   case 8:dot(x,y,r*(1.6+A*1.45*cos((i-j)*1.6+t)),K.role(1,d));break;
   case 10:{const cut=90*sin(t+j*.52)+(j%2?1:-1)*24*A;
    line(x-s*.34,y,x+s*.34,y,K.role(1,b),2);
    if(i===v){line(-420,y,cut,y,K.role(2,paper),4);line(cut,y+7,420,y+7,K.role(2,paper),4)}break}
   case 11:dot(x+36*A*sin(j*.48+t),y+55*A*sin(p),r,K.shade(1,.58+.38*sin(p)));break;
  }
 }
}
const motionRows=[
 ['動きだけの円','円内の点だけが同じ方向に移動し、輪郭を描かずに形を伝えます。'],
 ['回転する透明球','前後の点が逆に流れ、奥行きが生まれます。'],
 ['歩く光点','関節の運動を表す点だけで歩行する人を描きます。'],
 ['二通りの往復','四隅の対角の組を交互に強調し、横移動と縦移動を競わせます。'],
 ['窓を渡る列車','遮蔽物の裏に続く運動を複数の窓で示します。'],
 ['追う隙間','輪の一か所だけを順番に暗くし、欠けた位置を回転させます。'],
 ['回転する円柱','縦列の点を左右へ往復させ、円筒を描きます。'],
 ['境界のすれ違い','中央で出会う円が通過するか跳ね返るか、接触の手がかりを変えます。'],
 ['膨張する静止環','輪の位置を固定したまま太さの波だけが外へ伝わります。'],
 ['斜めに走る波','上下だけに動く点が斜め方向へ波を送ります。'],
 ['逆走する車輪','回転角を離散的に取り出し、見かけの回転を変えます。'],
 ['奥行きの窓','同じ窓の奥に、速度が異なる三層の点群を通します。']
];
function motionField(id,K){
 const {t,T,u,v,rand,dot,polar,ring,line,box,bg,tone,frac,c,d,b,paper,at}=K;
 const {sin,cos,sqrt,abs,floor,exp}=Math;
 const A=u/100;
 if(id===2){
  for(let i=0;i<v;i++){
   const p=t*4+i*.45;
   at(740*((i+.5)/v-.5),10*sin(2*p),0,()=>{
    dot(0,-104,14,K.role(1,d));dot(0,-66,7,K.role(2,c));dot(0,0,6,K.role(2,c));
    for(const s of [-1,1]){
     const x=s*32*A*sin(p),y=50-18*A*Math.max(0,s*cos(p));
     dot(x,y,6,K.role(4,paper));dot(x-22*A*(1+s*cos(p)),y+43,6,K.role(4,paper));
     dot(-x,-33,6,K.role(3,b));dot(-x*1.6+18,-12,6,K.role(3,b))
    }
   })
  }return
 }
 if(id===0||id===1||id===6||id===11){
  for(let i=0;i<v*70;i++){
   const x=840*(rand(i)-.5),y=470*(rand(i+4000)-.5),p=x+t*A;
   if(id===0){
    const q=Math.hypot(x,y)<155?t:t+T*rand(i+8000);
    dot(x+28*A*cos(q),y+28*A*sin(q),3,K.role(1,d))
   }else if(id===11)dot(800*frac(x+t*(1+i%3)*A*.14)-400,y,2+i%3,K.role(i%3+1,[b,c,d][i%3]));
   else dot(sin(p)*(id===1?sqrt(235**2-y*y):240),y,3,K.role(1,d),.65+.34*cos(p))
  }return
 }
 if(id===7){
  for(const s of [-1,1])dot(310*s*sin(t+.6),0,48,K.role(1,d));
  ring(0,0,50+110*A*abs(sin(t+.6)),paper,v,exp(-(((abs(sin(t+.6))-.15)*14)**2))*A);return
 }
 for(let i=0;i<v;i++){
  const f=i/v,p=T*f,x=760*(f-.5);
  switch(id){
   case 3:for(const s of [-1,1])for(const j of [-1,1])dot(x+s*150*A/v,95*j,90/v,K.role(1,d),.55+.45*s*j*sin(3*t));break;
   case 4:dot(900*frac(f+t*.2)-450,60*sin(t),24,K.role(1,c));break;
   case 5:dot(...polar(185,p),88/v+8,K.role(1,c),1-A*Math.max(0,cos(p-2*t))**v);break;
   case 8:ring(0,0,20+220*f,K.role(1,d),1+180/v*(1+A*sin(p*2-t*4))*.5);break;
   case 9:for(let j=0;j<v;j++)dot(x,j*420/v-210+40*A*sin(p*2+j*.65-t*3),90/v,K.role(1,c));break;
   case 10:line(0,0,...polar(205,p+floor(t*10)*T*A/v),K.role(1,c),6);ring(...polar(205,p+floor(t*10)*T*A/v),12,K.role(2,d));break;
  }
 }
 if(id===4)for(let i=0;i<=v;i++)box(900*i/v-450,-200,760*A/v,400,K.role(0,bg));
}
export const visionStudies=[
 phenomenonGroup('知覚と認識・まとまり','Grouping',groupingRows,groupingField,[['変化量',70,12,100],['段数',14,7,24]],'変化量を下げ、まとまりが切り替わる位置を探します。'),
 phenomenonGroup('知覚と認識・運動','Kinetic',motionRows,motionField,[['変化量',78,10,100],['要素数',9,4,18]],'再生と一時停止で形の見え方を比べます。')
];
