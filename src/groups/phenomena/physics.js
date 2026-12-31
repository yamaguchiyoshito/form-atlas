import { phenomenonGroup } from './kit.js';

const forceLaws=[
 ['記憶重力','動く星の現在地と過去の位置が同時に粒を引き寄せます。'],
 ['反距離空間','遠く離れるほど強く引かれ、中心付近を高速で通過します。'],
 ['過去への落下','各粒が自分の少し前の位置に向かって落ちます。'],
 ['斥力の核','中心に近づくと力の向きが反転し、空洞ができます。'],
 ['横向き重力','中心へ向かう力を直角に曲げて渦を作ります。'],
 ['多極潮汐','回転する三つの星のうち最も近い星が粒を捕まえます。'],
 ['格子の引力','見えない格子の交点へ粒が吸着します。'],
 ['浮力の反転','水平な境界を越えるたびに上下が逆になります。'],
 ['磁気の縞','交互に向きの変わる帯の中を粒が蛇行します。'],
 ['環の捕獲','中心から一定の距離にある円周が重力を持ちます。'],
 ['四角い宇宙','中心からのずれが大きい軸だけに力が働きます。'],
 ['交代する極','左右二つの極が交互に粒を引き寄せます。']
];
function forceField(id,K){
 const {u,v,t,T,rand,dot,path,tone,polar,ring,paper}=K;
 const {sin,cos,abs,hypot,round}=Math;
 const star=q=>[185*cos(q),125*sin(2*q)];
 const poles=[0,1,2].map(j=>polar(156,t*.42+j*T/3));
 if(id===0)for(let j=0;j<=8;j++)ring(...star(t-j*.16),9,K.role(j?2:1,paper),2,1-j/10);
 if(id===5)for(const p of poles)ring(...p,14,K.role(3,paper));
 for(let i=0;i<v;i++){
  const p=T*rand(i)+t*.36,R=95+rand(i+200)*142;
  let x=R*cos(p)*1.5,y=R*sin(p),dx=-sin(p)*4,dy=cos(p)*4;
  const history=[],color=K.shade(id===0?3:1,.24+.73*rand(i+300));
  for(let j=0;j<=84;j++){
   history.push([x,y]);
   const r=hypot(x,y)+1,q=t+(j-84)*.035;
   let X=0,Y=0;
   switch(id){
    case 0:{const [a,b]=star(q),[c,d]=star(q-1.28);X=(a+c)*.5-x;Y=(b+d)*.5-y;break}
    case 1:X=-x*r/220;Y=-y*r/220;break;
    case 2:[X,Y]=history[Math.max(0,j-16)];X=(X-x)*2;Y=(Y-y)*2;break;
    case 3:X=x*(160/r-1);Y=y*(160/r-1);break;
    case 4:X=-y*.32;Y=x*.32;break;
    case 5:[X,Y]=poles.reduce((a,b)=>hypot(x-a[0],y-a[1])<hypot(x-b[0],y-b[1])?a:b);X-=x;Y-=y;break;
    case 6:X=3*(100*round(x/100)-x);Y=3*(100*round(y/100)-y);break;
    case 7:Y=y>40*sin(t)?-135:135;break;
    case 8:Y=145*sin(x/45+q);X=-x*.35;break;
    case 9:X=x*(132/r-1)*2;Y=y*(132/r-1)*2;break;
    case 10:if(abs(x)>abs(y))X=-x;else Y=-y;break;
    case 11:X=170*Math.sign(sin(3*q))-x;Y=-y;
   }
   dx=.976*dx+X*u*.00006;dy=.976*dy+Y*u*.00006;x+=dx;y+=dy;
  }
  path(84,s=>history[round(s*84)],color,1.7,.58);dot(...history[84],4,K.role(id===0?4:2,tone(.24+.73*rand(i+300))))
 }
}
const matterLaws=[
 ['密度依存時間','粒が密集する中央の列ほど時計の進みが鈍ります。'],
 ['観測による凝固','探査光の中に入った粒だけが空間に固定されます。'],
 ['接触による時間交換','二つの円が触れた瞬間に長針の速度が入れ替わります。'],
 ['伸びる影','物体の高さに応じて影が反対側へ伸びます。'],
 ['鏡の降雨','落下する雨が中央の鏡から上へも降ります。'],
 ['跳躍する境界','右端へ出ると上下反転して左端へ戻ります。'],
 ['体積の貸借','対になる円盤の面積の合計を保って膨張と収縮が移動します。'],
 ['音の壁','波の発生源を追い越せない輪が後方に積もります。'],
 ['相転移する軌道','円と多角形の間を行き来する物質の軌道です。'],
 ['距離の折り畳み','移動する折り目で空間を折り返し、粒の列を重ねます。'],
 ['温度で曲がる光','光線は熱源に近づいた部分だけ上に曲がります。'],
 ['二つの地平','上下二つの地面に向かって同じ粒が別々に弾みます。']
];
function matterField(id,K){
 const {u,v,t,T,rand,dot,path,tone,polar,ring,paper,frac,line,box}=K;
 const {sin,cos,abs,exp,sqrt,floor}=Math;
 const A=u/100,lens=240*sin(t);
 if(id===1)box(lens-120*A,-250,240*A,500,K.role(2,paper),.12);
 for(let i=0;i<v;i++){
  const f=(i+.5)/v,h=2*f-1,k=t+T*f,c=K.shade(id===0&&abs(h)>.5?2:1,.25+.7*f),x=740*f-370;
  switch(id){
   case 0:{
    const n=3+floor(16*(1-abs(h)));
    for(let j=0;j<n;j++)dot(x,206*sin(t*4/(1+A*n)+j*T/n),4,c);break}
   case 1:for(let j=-6;j<=6;j++)dot(x,j*33+(abs(x-lens)<120*A?0:15*sin(k+j)),5,c);break;
   case 2:{
    const s=frac(t*.25+f),r=175/v,y=h*220;
    for(const d of [-1,1]){
     const X=d*(r+560*abs(s-.5)),p=T*(s+d*A*Math.min(s,1-s));
     ring(X,y,r,c);line(X,y,X+r*cos(p),y+r*sin(p),K.role(2,paper))
    }break}
   case 3:{const y=90+80*sin(k*2);line(x,60,x,-y,c,2);dot(x,-y,9,K.role(2,tone(.25+.7*f)));dot(x,80+y*A*.5,8,K.role(3,tone(.25+.7*f)),.35,6+y*A*.4,.25);break}
   case 4:{const y=210*frac(rand(i)+t*.65);for(const d of [-1,1])line(x,d*y,x,d*(y+40*A),K.shade(d>0?1:2,.25+.7*f),4);break}
   case 5:{const s=t*.24+rand(i);dot(800*frac(s)-400,215*h*A*(-1)**floor(s),8,c);break}
   case 6:for(const d of [-1,1])dot(x,96*d,320/v*sqrt(1+d*A*sin(k)),K.shade(d<0?1:2,.25+.7*f));break;
   case 7:ring(200*sin(t-i*.073),65*cos(t-i*.073),180*f*A,c,3);break;
   case 8:{const n=3+i%6,m=A*(1+sin(k))*.5;
    path(144,s=>polar((52+180*f)*(1-m+m*cos(Math.PI/n)/cos(T*(frac(s*n)-.5)/n)),s*T+t*.4),c);break}
   case 9:for(let j=-10;j<=10;j++)dot(lens*.5-abs(x-lens*.5)*A+150,j*21+10*sin(j+k),4,c);break;
   case 10:path(100,s=>[800*s-400,h*160-100*A*exp(-((s*7-3.5-sin(t)*2)**2)/(1+h*.8))],c,3);break;
   case 11:for(const d of [-1,1])dot(x,d*(220-200*A*abs(sin(k+d*f))),9,K.shade(d<0?1:2,.25+.7*f))
  }
 }
}
export const physicsStudies=[
 phenomenonGroup('架空の物理法則・引力','Gravity',forceLaws,forceField,[['力の強さ',52,8,100],['粒子数',96,24,180]],'力を弱めてから少しずつ上げ、軌跡の曲がり方を比べます。'),
 phenomenonGroup('架空の物理法則・物質','Matter',matterLaws,matterField,[['作用量',78,15,100],['列数',24,8,48]],'列数を減らして個々の動きを追ってみましょう。')
];
