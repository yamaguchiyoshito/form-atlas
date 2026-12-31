import { materialGroup } from './kit.js';

const phaseRows=`
結晶化する煙｜揺れる粒が上昇とともに六方向の枝へ整列します。｜凝固位置｜煙の筋
布になる水｜落ちる流れの途中から横糸が現れ、格子の布に変わります。｜織り始め｜縦糸数
熱を持つ砂丘｜砂丘の稜線を越えた粒が発光しながら斜面を滑ります。｜発光幅｜砂の層
粉になる陶片｜器の輪郭が片側から砕けて粒の雲に変わります。｜崩壊量｜断片の列
結露する格子｜散らばる水分が冷たい格子の交点に集まり滴に変わります。｜凝集力｜格子数
逆流する霜｜枝先から幹へ向かって霜が付着します。｜枝の長さ｜分岐数
ほどける鉱石｜硬い多角形の辺が順にほぐれて波打つ糸に変わります。｜解放量｜繊維数
気化する年輪｜外側の年輪から順に粒が離れ、上空へ漂います。｜気化高度｜年輪数
跳ねる粉体の柱｜床の振動で粉が浮き、節の位置で柱状に集まります。｜振幅｜節の数
発泡する地層｜層の境界に沿って成長する泡が上下の膜を押し広げます。｜膨張率｜泡の数
融けた繊維の滴｜縦糸を伝って流れた素材が下端で大きなしずくになります。｜融点の高さ｜糸の数
凝固の前線｜滑らかな波の面を角張った結晶面が横切ります。｜結晶の粒度｜表面の層`;
function phaseScene(id,K){
 const {t,T,u,v:n,frac,rand,clamp,polar,at,tone,line,path,ring,dot,poly,paper,bg}=K;
 const {sin,cos,abs,round,floor,exp,PI,max}=Math;
 const p=t+.47,a=u*.01,blend=(x,y,h)=>x+(y-x)*h;
 const noise=(i,j)=>rand(i*171+j);
 if(id===1){
  for(let j=0;j<40;j++){
   const z=j/40;
   path(60,f=>[664*f-332,428*z-214+26*sin(f*9+p+3*z)],K.role(2,tone(.83)),2,clamp(12*(z-a*.8)))
  }
 }
 if(id===5){
  for(let j=0;j<6;j++)at(0,0,T*j/6+p*.07,()=>{
   line(0,0,211,0,K.role(1,tone(.48)),3);
   for(let i=0;i<n;i++){
    const f=i/n,r=208*f,l=(28+76*a)*(1-f),h=clamp(1.6*sin(p+f*2)+.6);
    for(const d of [-1,1]){
     line(r,0,r+l*.6,d*l,K.role(2,tone(.39)),1.4);
     line(r+l*.6,d*l,r+l*.6*(1-h),d*l*(1-h),K.role(3,tone(.92)),3.5)
    }
   }
  });return
 }
 for(let i=0;i<n;i++){
  const f=(i+.5)/n,k=K.shade(1,.28+.69*f),q=T*f,x=748*f-374;
  // Use the same fraction for a change in material and in color.
  const transition=(id===0||id===3)&&(K.role(1,null)||K.role(2,null))
    ?K.blendColors(k,K.shade(2,.28+.69*f)):null;
  switch(id){
   case 0:for(let j=0;j<72;j++){
    const z=frac(j/72+t*.13),b=clamp((z-.55*a)*4),r=151*z;
    const [X,Y]=polar(r,T*(i%6)/6);
    dot(blend(88*sin(p-7*z)+153*(f-.5),X+14*sin(43*z+i),b),blend(230-421*z,Y-62,b),2.7,transition?transition(b):k,.85)
   }break;
   case 1:path(90,s=>[x*.89+56*sin(p+s*9+q)*clamp(8*(a*.8-s)),428*s-214+26*sin(f*9+p+3*s)],k,3);break;
   case 2:for(let j=0;j<104;j++){
    const h=frac(j/104+p*.056+noise(i,j)*.01),b=sin(10*h+f*3);
    dot(820*h-410,242*f-100+84*b+noise(i,j)*9,2.5,K.shade(b<-.8?2:1,.25+.66*exp(-(1+b)*5/a)))
   }break;
   case 3:for(let j=0;j<48;j++){
    const z=j/48,h=clamp(3*(f+.28*sin(p)+.5*a-.79)),R=114+69*sin(PI*z*1.42);
    const X=R*(2*f-1)+h*377*noise(i,j),Y=359*z-180+h*139*sin(j*4+i+p);
    dot(X,Y,4-h*2,transition?transition(h):k)
   }break;
   case 4:for(let j=0;j<12;j++){
    const y=36*j-198,h=clamp(.51+.69*sin(p+i+j*.37)*a);
    for(let l=0;l<8;l++)dot(x+(1-h)*38*cos(l*2+p),y+(1-h)*29*sin(l*2+p),1.8,k);
    dot(x,y,1+h*8,K.shade(2,.28+.69*f));dot(x-h*3,y-h*4,1+h,K.role(3,paper))
   }break;
   case 6:path(180,s=>{
    const b=clamp(3*(s+.45*sin(p)+a*.38-.65)),q=s*T;
    const [X,Y]=polar((115+67*f)/max(abs(cos(q)),abs(sin(q))),q);
    return [blend(X,660*s-330,b),blend(Y,156*(f-.5)+52*sin(s*21+p+f*3),b)]
   },k,2);break;
   case 7:for(let j=0;j<88;j++){
    const h=clamp(3*(f+.24*sin(p)-.77)),[X,Y]=polar(22+182*f,T*j/88+p*.2);
    dot(X+92*h*sin(p+j),Y-167*h*a*noise(j,i),2.8,K.shade(f<.75?1:2,.28+.69*f))
   }break;
   case 8:for(let j=0;j<47;j++){
    const z=abs(sin(2*p+i*.74))**1.7,h=noise(i,j);
    dot(x+(1-z)*642/n*(noise(j,i)-.5),182-375*a*z*h-21*h,3,k)
   }break;
   case 9:{
    const r=5+614/n*a*(.5+.5*cos(3*p+q*2)),y=100*sin(6*f+p);
    const bubble=K.shade(2,.28+.69*f);
    dot(x,y,r,bubble,.22);ring(x,y,r,bubble,2);dot(x-r*.3,y-r*.54,r*.21,K.role(3,paper),.7,r*.085);
    for(const d of [-1,1])path(34,s=>{
     const F=(i+s)/n;
     return [748*F-374,100*sin(6*F+p)+d*(7+sin(PI*s)*r)]
    },k,3);break}
   case 10:{
    const y=65+a*114*sin(9*f+p),z=frac(.46*t+f*2.5);
    line(x,-214,x,y,k,2);dot(x,blend(-211,y,z),4,K.shade(2,.28+.69*f),1,11);dot(x,y,4+10*z,K.shade(2,.28+.69*f),1,8+14*z);
    dot(x,y+(243-y)*z,6*(1-z),K.role(3,paper));break}
   case 11:path(124,s=>{
    const y=271*f-135+59*sin(12*s+f*2+p),step=8+33*a;
    return [756*s-378,blend(y,round(y/step)*step,clamp((s-.45-.37*sin(p))*12))]
   },k,2.8);break
  }
 }
}
export const phaseStudies=materialGroup('異常物質・状態の変化','Phase shift',phaseRows,phaseScene,'再生速度を落とし、粒や線が別の構造に変わる境目を追います。');
