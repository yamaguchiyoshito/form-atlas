import { cityGroup } from './kit.js';

const airRows=`
空中回廊の梯子｜高さの違う水平通路を昇降機がつなぎます。
環状モノレール｜楕円の高架を複数の列車が周回します。
空の索道｜たわんだケーブルに客車がぶら下がります。
浮遊する駅群｜上下する島の間で通路が傾きを変えます。
螺旋ランプ｜塔を巻く螺旋道路の手前と奥を車が行き交います。
開閉する跳ね橋｜左右の橋桁が開くと中央の航路が空きます。
放射状の空港｜中央の発着場に飛行体が収束します。
立体交差の織物｜交差点ごとに橋の上下関係を入れ替えます。
双曲線の吊り橋｜二本の塔の間に主索と垂直の吊材を張ります。
分岐する軌道｜一つの車庫を出た軌道が別の高度に分かれます。
高架の水路橋｜連続アーチが運河を支え、水面を船が進みます。
空の積み替え港｜クレーンが空中で貨物を持ち上げ、横へ送ります。`;
function airScene(id,K){
 const {t,u,v:n,T,frac,tone,sky,block,beam,shuttle,at,polar,line,box,poly,path,dot,ring,bg,paper,rand}=K;
 const {sin,cos,abs,floor,cosh,PI,max}=Math;
 const a=u/100,p=t+.8;
 sky();
 for(let i=0;i<22;i++)block(i*44-475,282,45,53+119*rand(i),.09,i,false);
 function rail(fn,k=.65,w=7){
  path(72,fn,bg,w+5);path(72,fn,K.shade(2,k),w);path(72,fn,paper,1)
 }
 if(id===1||id===4){
  const turns=id===1?1:3,fn=s=>[(id===1?338:176)*cos(T*s*turns),sin(T*s*turns)*(42+100*a)+(id===1?0:318*s-159)];
  for(let j=0;j<2;j++){
   if(j===1)block(id===1?-62:-48,242,103,459,.24,83);
   for(let i=0;i<turns;i++){
    const start=(i+.5*(1-j))/turns;
    rail(s=>fn(start+s/(turns*2)),.42+j*.35,13);
    for(let k=0;k<n;k++){
     const s=frac(k/n+p*.093);
     if(s>=start&&s<start+.5/turns)shuttle(fn,s,12)
    }
   }
  }return
 }
 if(id===5){
  const q=a*1.15*(.5+.5*sin(p));
  for(const d of [-1,1]){
   block(d<0?-460:242,276,218,212,.23,d);
   at(242*d,58,d*q,()=>{
    beam(0,0,-242*d,0,15,.71);
    for(let j=0;j<n;j++)line(-242*d*j/n,0,-242*d*j/n,-23,K.role(4,paper),2);
    line(0,-23,-242*d,-23,K.role(4,paper),2)
   })
  }
  const y=435*frac(p*.16)-215;dot(0,y,18,K.role(3,tone(.79)),1,37);dot(0,y-8,8,paper);return
 }
 if(id===8){
  for(const d of [-1,1])block(d*283-17,264,35,443,.24,d);
  const cable=s=>[568*s-284,-176+a*148*(cosh(1.4)-cosh(2.8*s-1.4))];
  rail(cable,.82,5);
  for(let j=0;j<=n;j++){const [x,y]=cable(j/n);line(x,y,x,89,K.role(4,paper),2)}
  beam(-445,89,445,89,16,.49);shuttle(s=>[900*s-450,72],p*.17,21);return
 }
 if(id===7){
  const m=3+floor(n/3),s=440/m;
  at(0,0,-.12,()=>{
   for(let i=0;i<m;i++)for(let j=0;j<m;j++){
    const x=(i+.5-m*.5)*s*1.55,y=(j+.5-m*.5)*s;
    for(const d of [1,-1]){
     const k=((i+j)%2?1:-1)*d;
     beam(x-s*.78,y-s*k*.5,x+s*.78,y+s*k*.5,5+a*10,k>0?.74:.41)
    }
    const r=frac(p*.56+i*.42+j*.16)-.5;
    dot(x+r*s*1.55,y+r*s*((i+j)%2?1:-1),4,K.role(3,paper))
   }
  });return
 }
 const S=816/n;
 for(let i=0;i<n;i++){
  const f=(i+.5)/n,x=816*f-408,y=384*f-192,k=K.shade(3,.3+.65*f);
  switch(id){
   case 0:{const X=320*a*sin(i*2);
    beam(-372,y,372,y,8,.39+.5*f);line(X,-220,X,222,K.role(3,tone(.64)),2);
    box(X-11,200*sin(p+i)-15,22,30,K.role(4,paper));break}
   case 2:{
    const fn=z=>[820*z-410,-216+255*f+a*156*4*z*(1-z)];
    rail(fn,.44+.36*f,2);const [X,Y]=fn(frac(p*.094+i*.41));
    line(X,Y,X,Y+24,paper);box(X-16,Y+24,32,21,k);box(X-12,Y+27,24,9,bg);break}
   case 3:{
    const Y=j=>151*a*sin(p+j*1.43);
    if(i<n-1)beam(x,Y(i),x+S,Y(i+1),6,.64);
    dot(x,Y(i),S*.42,k,1,13);block(x-S*.28,Y(i),S*.52,41+56*rand(i),.26,i);break}
   case 6:{
    const q=T*f,fn=z=>[389*z*cos(q),212*z*sin(q)+a*82*sin(z*PI)];
    rail(fn,.47,3);shuttle(fn,1-frac(t*.18+f),10);break}
   case 9:{const fn=z=>[804*z-402,184*sin(z*PI)*a+y*z*z];
    rail(fn,.31+.61*f,4);shuttle(fn,t*.14+f,10);break}
   case 10:{
    const Y=92-a*100;box(x-S*.5,Y,S+1,264-Y,K.role(2,tone(.27)));
    box(x-S*.41,Y+90,S*.82,220,bg);dot(x,Y+90,S*.41,bg,1,74);
    line(x-S*.5,Y,x+S*.5,Y,K.role(4,tone(.73)),11);break}
   case 11:{
    const h=110+166*a*rand(i),Y=98-h,F=p+i*2;
    block(x-S*.42,260,S*.75,146+51*rand(i),.23,i);
    line(x,145,x,Y,bg,7);beam(x-S*.46,Y,x+S*.55,Y,5,.67);
    const X=x+S*.38*sin(F),b=Y+26+(h-30)*(.5+.48*cos(F));
    line(X,Y,X,b,K.role(4,paper),1.6);box(X-14,b,28,22,k);break}
  }
 }
 if(id===6){dot(0,0,82,bg,1,42);dot(0,0,66,K.role(4,paper),1,26)}
 if(id===10)shuttle(z=>[814*z-407,76-100*a],p*.12,21);
}
export const airways=cityGroup('架空都市・空中交通','Skyway',airRows,airScene,[['高低差',68,10,100],['構造数',11,5,19]],'速度を下げ、構造物の重なりや乗り物の移動経路を追います。');
