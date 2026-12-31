import { materialGroup } from './kit.js';

const liquidRows=`
液体クロムの潮汐｜金属のような滴が伸縮し、縁に沿って細い反射が流れます。｜変形量｜反射の層
磁場に立つ針山｜移動する磁極の足元から流体の針が伸びます。｜磁力｜針の数
ガラスの水母｜透明な傘が収縮するたびに触手の先へ波が伝わります。｜収縮幅｜触手数
泡を抱く滴｜輪郭の中を小さな空洞が昇り、上端で消えます。｜浮力｜気泡数
伸び続ける水銀糸｜引き離される二つの滴の間に細い糸が残ります。｜引き幅｜糸の束数
無重力の液冠｜液体の輪の突起から小滴が放射状に飛びます。｜飛散距離｜突起数
粘性の滝｜落下速度の異なる筋が下流で太くうねります。｜粘り｜流路数
油膜の指状分岐｜中心から伸びる液体の先端が二股に分かれます。｜枝の開き｜流路数
硝子の波頭｜巻き込む波の断面を透ける層に分けて重ねます。｜巻き込み｜積層数
逆さの鍾乳滴｜向かい合う二面から雫が伸び、中央で触れます。｜突出量｜滴の数
液状の編み目｜二系統の流体が上下を入れ替えながら一本の帯を織ります。｜編み幅｜繊維数
浮かぶ液膜の立方体｜八つの角を固定した枠の中で膜の中央だけがたわみます。｜たわみ｜膜の分割数`;
function liquidScene(id,K){
 const {t,T,u,v:n,frac,rand,tone,line,path,poly,polar,at,dot,ring,paper,bg}=K;
 const {sin,cos,abs,exp,sqrt,PI,max}=Math;
 const a=u/100,p=t+.68;
 function pearl(x,y,r,k){
  dot(x,y,r,k,.94);dot(x-r*.11,y-r*.17,r*.78,bg,.65);
  dot(x-r*.39,y-r*.53,r*.27,K.role(3,paper),.94,r*.11,-.5);ring(x,y,r,k,1.5)
 }
 if(id===0||id===5){
  const surface=(s,h)=>{
   const q=T*s,r=id===0?161+a*(47*sin(3*q+p)+29*cos(5*q-2*p)):143+39*a*(1+cos(5*q+p))*.5+31*a*max(0,cos(n*q-p))**6;
   return [r*h*cos(q)*(id===0?1.39:1),r*h*sin(q)]
  };
  const layers=id===0?4*n:42;
  for(let i=0;i<layers;i++){
   const f=i/layers,h=1-f*(id===0?.992:.36);
   const sheen=.54+.42*cos(24*h+4*sin(6*h+p)+p);
   const k=K.shade(id===5||sheen<.4?1:sheen<.68?2:3,sheen);
   poly(Array.from({length:240},(_,j)=>surface(j/240,h)),k)
  }
  if(id===5){
   poly(Array.from({length:240},(_,j)=>surface(j/240,.64)),K.role(0,bg));
   for(let j=0;j<n;j++){
    const q=(j+p/T)/n,[x,y]=surface(q,1+a*frac(t*.53+rand(j))*.34);
    pearl(x,y,4+5*rand(j),K.role(2,tone(.88)))
   }
  }
  path(240,s=>surface(s,1),K.role(4,paper),2);return
 }
 if(id===2){
  const h=110+34*a*cos(2*p);
  for(let j=0;j<16;j++)path(72,s=>[(340-j*7)*(s-.5),-44-h*sin(PI*s)+j*4],K.shade(2,.91-.035*j),4,.63)
 }
 if(id===4){
  const R=164+112*a*sin(p);
  for(const d of [-1,1])pearl(d*R,0,63,K.role(2,tone(.73)))
 }
 if(id===3)pearl(0,0,216,K.role(1,tone(.44)));
 for(let i=0;i<n;i++){
  const f=(i+.5)/n,q=T*f,x=f*758-379,k=K.shade(id===3||id===8&&f>=.5?2:1,.33+.63*f);
  switch(id){
   case 1:{
    const h=54+309*a*exp(-((x-220*sin(p))**2)/25000)+42*rand(i),w=490/n,X=x+(220*sin(p)-x)*a*.17;
    poly([[x-w,145],[X,145-h],[x+w,145]],k);line(x+w*.3,139,X,145-h,K.role(2,paper),1.6);
    dot(x,145,1.22*w,K.shade(3,.33+.63*f),.84,12);break}
   case 2:path(75,s=>[312*(f-.5)+s*41*sin(9*s-3*p+q),-48+s*(214+41*cos(q))+a*17*sin(q+2*p-s*5)],k,2.7);break;
   case 3:{const z=frac(rand(i)+t*(.12+.32*a)),y=174-348*z;
    pearl((rand(i+100)-.5)*sqrt(180**2-y*y)*1.86,y,3+22*sin(PI*z)*rand(i+55),k);break}
   case 4:{const R=164+112*a*sin(p);
    path(76,s=>[R*(2*s-1),86*(f-.5)*(1-.83*sin(PI*s))+14*sin(PI*s)*cos(q+3*p)],k,2);break}
   case 6:path(72,s=>[x*.86+86*a*s*sin(9*s-2*p+q),438*s-219],k,6+9*rand(i),.74);
    dot(x*.86+86*a*frac(t*.56+f)*sin(9*frac(t*.56+f)-2*p+q),438*frac(t*.56+f)-219,4,K.role(2,paper));break;
   case 7:at(0,0,q,()=>{
    const r=98+54*sin(q*3+p)+44*rand(i);
    line(18,0,r,0,k,11);
    for(const d of [-1,1])path(26,s=>[r+53*s,d*a*s*s*32+12*sin(s*3+p)*s],K.shade(2,.33+.63*f),6)
   });break;
   case 8:path(120,s=>{const r=(1-s)*176+22*f,h=s*(6.4+5*a)+p*.42;
    return [238*f-112+1.27*r*cos(h),r*sin(h)+65*f-33]},k,3,.67);break;
   case 9:for(const d of [-1,1]){
    const h=70+174*a*(.5+.5*cos(p*2+q*3)),w=354/n;
    poly([[x-w,208*d],[x, d*(208-h)],[x+w,208*d]],k);
    pearl(x,d*(208-h),w*.85,K.shade(2,.33+.63*f))
   }break;
   case 10:for(const d of [-1,1])path(125,s=>[798*s-399,d*136*a*sin(s*15+p)+94*(f-.5)*cos(s*15+p)],d===1?k:K.shade(2,.97-.6*f),2,.68);break;
   case 11:for(const d of [-1,1]){
    const point=(s,z)=>[306*(s-.5)+d*82+z,306*(z-.5)-d*58+77*a*sin(PI*z)*sin(PI*s)*cos(p+d)];
    const film=K.shade(d===1?1:2,.33+.63*f);
    path(40,s=>point(s,f),film,1.8);path(40,s=>point(f,s),film,1.8);
    if(d===1)line(...point(0,f),...point(0,f).map((z,j)=>z+(j?116:-164)),K.shade(3,.33+.63*f),1.4)
   }break
  }
 }
}
export const liquidStudies=materialGroup('異常物質・液体のかたち','Liquid',liquidRows,liquidScene,'変形量や力の強さを変え、輪郭と内部の動きの違いを観察します。');
