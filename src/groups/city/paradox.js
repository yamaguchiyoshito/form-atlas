import { cityGroup } from './kit.js';

const paradoxRows=`
登り続ける階段｜四辺を少しずつ登った段が、最後に出発点へつながります。
内側が広い扉｜扉を通るたびに奥の部屋が手前よりも広がります。
裏返る回廊｜一周で表と裏を交換する帯の上を光が走ります。
重力の異なる隣室｜床の向きが部屋ごとに直角に変わります。
吊られた天井都市｜上下の街が互いを天井にして近づき、離れます。
終わらない門列｜消失点に続く門が一つずつ手前へ通り抜けます。
伸びる踊り場｜二つの固定された塔の間で階段の折れ方が変わります。
透ける梁の逆転｜三角形の各頂点で、上を通る梁が循環します。
四方に開く中庭｜四方向から見た屋根が一つの中庭を共有します。
自己相似の窓｜窓の一つが次の建物の外壁を兼ねて奥へ続きます。
位相をずらす柱廊｜列柱の上端と下端が逆方向にずれ、梁を渡します。
切断された塔｜塔を輪切りにした床が空中で個別に回転します。`;
function paradoxScene(id,K){
 const {t,T,u,v:n,frac,rand,line,ring,dot,box,at,poly,polar,path,tone,sky,block,beam,shuttle,bg,paper}=K;
 const {cos,sin,PI,abs,floor}=Math;
 const p=t+.7,a=u/100;
 sky();
 if(id===0){
  const corners=[[0,-154],[326,0],[0,154],[-326,0]];
  for(let j=0;j<4;j++){
   const [x,y]=corners[j],[X,Y]=corners[(j+1)%4];
   for(let i=0;i<n;i++){
    const f=i/n,q=(j+f)/4,h=67+78*a*f;
    const L=x+(X-x)*f,B=y+(Y-y)*f+86;
    block(L-218/n,B,415/n,h,.27+.3*f,i,false);
    const progress=frac(t*.12+.04)*4*n-j*n-i;
    if(progress>=0&&progress<1){
     const xx=L+(X-x)*progress/n,yy=B-h-14+(Y-y-78*a)*progress/n;
     line(xx,yy+3,xx,yy-6,K.role(3,bg),5);dot(xx,yy-10,8,K.role(4,paper))
    }
   }
  }return
 }
 if(id===2){
  const point=(s,d)=>{
   const q=s*T,w=66*a*d,r=249+w*cos(q*.5);
   return [r*cos(q),r*.49*sin(q)+w*sin(q*.5)]
  };
  for(let i=0;i<8*n;i++){
   const f=i/(8*n),b=(i+1)/(8*n);
   poly([point(f,-1),point(f,1),point(b,1),point(b,-1)],K.shade(1,.44+.28*sin(f*T+p)));
   if(i%2===0)line(...point(f,-1),...point(f,1),K.role(2,bg),2)
  }
  for(const d of [-1,1])path(160,s=>point(s,d),K.role(3,paper),2);
  dot(...point(frac(t*.057)*2,1),8,K.role(4,paper));return
 }
 if(id===7){
  const P=Array.from({length:3},(_,i)=>polar(204+38*a,T*i/3-PI/2));
  for(let j=0;j<3;j++){
   const [x,y]=P[j],[X,Y]=P[(j+1)%3],w=28+48*a;
   beam(x,y,X,Y,w,.42+.2*j);
   const dx=(Y-y)*.0013*w,dy=(x-X)*.0013*w;
   line(x+dx,y+dy,X+dx,Y+dy,K.shade(2,.23+j*.16),w*.23);
   for(let i=0;i<n;i++){
    const f=frac(i/n+t*.134);
    dot(x+f*(X-x),y+f*(Y-y),4,K.role(3,paper))
   }
  }
  const [x,y]=P[0],[X,Y]=P[1];
  beam(x,y,x+.23*(X-x),y+.23*(Y-y),28+48*a,.42);return
 }
 if(id===6){
  for(const d of [-1,1])block(d*315-46,260,92,472,.24,d);
  let pos=[-270,202];
  for(let i=0;i<n;i++){
   const X=(i===n-1?270:237*a*sin(p+i*2)),Y=202-(i+1)*408/n;
   beam(...pos,X,Y,9,.73);block(X-18,Y+6,31,12,.36,i,false,2,2);
   pos=[X,Y]
  }return
 }
 if(id===3||id===8){
  for(let j=0;j<4;j++)at(0,0,j*PI/2,()=>{
   if(id===3)box(-208,-208,204,204,K.role(1,bg));
   for(let i=0;i<n;i++){
    const x=(i+.5)/n;
    if(id===3){
     const X=x*192-202;box(X,-39,130/n,33,K.shade(2,.4+.4*x));
     dot(X,-47-141*a*abs(sin(p+4*x)),5,K.role(3,paper))
    }else{
     const X=x*386-193,Y=-219+99*a*(.5+.5*sin(p+7*x));
     poly([[X,-227],[X+386/n,-227],[(X+386/n)*.46,Y],[X*.46,Y]],K.shade(1,.27+.5*rand(i+j*100)));
     line(X*.46,Y,X*.46,-89,K.role(2,tone(.76)),3)
    }
   }
  });return
 }
 for(let i=0;i<n;i++){
  const f=i/n,q=p+T*f,k=K.shade(1,.3+.6*f),x=780*f-390;
  switch(id){
   case 1:{const w=67+294*f,h=225-151*f,Y=25*a*sin(q);
    if(i===0)box(-w,Y-h,w*2,2*h,K.role(3,bg));
    const inner=67+294*(i-1)/n;
    if(i>0)for(const d of [-1,1]){
     poly([[d*inner,Y-h-151/n],[d*w,Y-h],[d*w,Y+h],[d*inner,Y+h+151/n]],K.shade(2,.11+.19*f));
     line(d*inner,Y-h-151/n,d*w,Y-h,k,2);line(d*inner,Y+h+151/n,d*w,Y+h,k,2)
    }
    dot(0,Y,5+f*3,K.role(4,paper),.46);
    for(const d of [-1,1])line(d*w,Y-h,d*w,Y+h,k,6);
    line(-w,Y-h,w,Y-h,k,6);line(-w,Y+h,w,Y+h,k,6);break}
   case 4:for(const d of [-1,1])at(x,261*d,d>0?0:PI,()=>block(-320/n,0,670/n,75+a*(94+66*sin(q+d)),.18+.2*f,i));break;
   case 5:{const r=.055+1.3*frac(f+t*.093)**2,X=125*a*sin(p)*(1-r);
    for(const d of [-1,1])beam(X+d*248*r,224*r,X+d*248*r,-224*r,r*12,.65);
    beam(X-250*r,-224*r,X+250*r,-224*r,r*15,.85,2);break}
   case 9:{const r=.86**i,X=126*a*cos(p)*f,Y=84*a*sin(p)*f;
    box(X-304*r,Y-213*r,608*r,426*r,k);box(X-276*r,Y-190*r,552*r,380*r,K.role(2,bg));
    for(let j=0;j<12;j++)box(X+r*(j*49-275),Y-208*r,r*33,r*14,K.role(3,paper));break}
   case 10:{const X=112*a*sin(q),b=x*.78;
    beam(b-X,171,b+X,-171,216/n,.45+.36*f);
    dot(b-X,171,134/n,K.role(2,paper),1,7);dot(b+X,-171,134/n,K.role(2,paper),1,7);break}
   case 11:{
    const h=378*f-181,r=p*a+f*4;
    const point=(s,z)=>[199*cos(r+s*PI/2),h+56*sin(r+s*PI/2)+z];
    for(let l=0;l<4;l++)if(sin(r+(l+.5)*PI/2)>0)
     poly([point(l,0),point(l+1,0),point(l+1,190/n),point(l,190/n)],K.shade(2,.23+.13*l));
    poly([0,1,2,3].map(s=>point(s,0)),k);line(...point(0,0),...point(1,0),K.role(3,paper),2);break}
  }
 }
}
export const paradoxCity=cityGroup('架空建築・不可能な空間','Paradox',paradoxRows,paradoxScene,[['変形量',72,10,100],['反復数',13,6,22]],'形がつながる箇所と、手前と奥が入れ替わる瞬間に注目してください。');
