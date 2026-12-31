import { materialGroup } from './kit.js';

const rayRows=`
揺れる水底の集光線｜波面の法線に沿って曲がる光線が底に明るい束を作ります。｜波の傾き｜波面の分割数
勾配屈折率の光路｜中心から離れるほど戻る力が強い媒質で光線が波打ちます。｜屈折率の勾配｜光線数
蜃気楼の境界｜熱い地面に近づくほど光路が上へ曲がります。｜温度差｜光線数
光ファイバーの折返し｜曲がった管の中で光の束が境界を交互に反射します。｜反射回数｜入射光の数
楕円の二焦点｜一つの焦点から出た光が楕円の壁を経てもう一つの焦点に集まります。｜焦点間隔｜光線数
雨粒の内側の虹｜円い滴の内側で一度反射した光が入射方向へ戻ります。｜入射位置｜光線数
微小レンズの花畑｜格子状の小さなレンズがそれぞれ違う位置に光を集めます。｜焦点のずれ｜横のレンズ数
放物線の反射炉｜軸と平行に入った光を曲面で一点へ導きます。｜鏡の深さ｜光線数
光のくさびの多重像｜二枚の鏡に挟まれた点が角度ごとに反転して並びます。｜鏡の開き｜反射段数
星を裂く重力レンズ｜背景の光点が中心を横切ると内外二つの像に分かれます。｜環の半径｜光源の分割数
円錐レンズの光柱｜光軸へ一定角度で向きを変える光線が長い焦点を作ります。｜偏向角｜光線数
層間を漂う光帯｜屈折率が段階的に変わる薄い層を越すたびに光の向きが変わります。｜層の屈折差｜光線数`;
function rayScene(id,K){
 const {g,t,T,u,v:n,frac,polar,tone,at,line,dot,ring,path,poly,paper,bg}=K;
 const {sin,cos,PI,sqrt,abs,atan2,hypot,asin,max,min}=Math;
 const a=u/100,p=t+.52;
 K.additiveLight();
 const width=34/n;
 const ray=(x,y,X,Y,k)=>line(x,y,X,Y,k,width,.44);
 if(id===5)ring(0,0,167,K.role(4,tone(.66)),2);
 if(id===4||id===7)g.rotate(.22*sin(p));
 if(id===4){
  const b=216-111*a;
  path(184,s=>[345*cos(s*T),b*sin(s*T)],K.role(3,tone(.78)),2)
 }
 if(id===0)path(184,s=>[820*s-410,-126+31*a*sin(16*s+p)],K.role(1,tone(.72)),2);
 if(id===3)for(const d of [-1,1])path(144,s=>[810*s-405,100*sin(6*s+p)+d*82],K.role(2,tone(.84)),2);
 if(id===7)path(144,s=>{const y=s*436-218;return [-313+y*y*(.001+ .003*a),y]},K.role(3,tone(.81)),4);
 if(id===9){
  const R=50+110*a;
  for(let j=0;j<240;j++){
   const x=912*K.rand(j)-456+25*sin(p),y=540*K.rand(j+271)-270;
   const b=hypot(x,y),q=atan2(y,x),r=(b+sqrt(b*b+4*R*R))*.5;
   dot(...polar(r,q),1.1,K.role(2,tone(.76)),.67,min(8,1+R/(b+1)),q)
  }
  for(let j=0;j<12;j++)ring(0,0,R+j-6,K.role(3,tone(.57)),2,.16/(1+abs(j-6)));
 }
 if(id===10)poly([[-212,-224],[-129,0],[-212,224]],K.role(3,tone(.63)),.27);
 for(let i=0;i<n;i++){
  const f=(i+.5)/n,h=2*f-1,x=h*388,y=h*204,k=K.shade(id===0?2:1,.3+.64*f);
  switch(id){
   case 0:for(let j=0;j<5;j++){
    const s=(i+j/5)/n,q=s*16+p,X=820*s-410,Y=-126+31*a*sin(q),B=X-144*a*cos(q);
    ray(X-53,-257,X,Y,k);ray(X,Y,B,186,K.shade(3,.3+.64*f));dot(B,186,6,K.shade(4,.3+.64*f),.33,2)
   }break;
   case 1:path(152,s=>[790*s-395,y*cos(s*(4+a*11))+33*sin(p)*sin(s*(4+a*11))],k,width,.67);break;
   case 2:path(120,s=>[810*s-405,-186+232*f+293*s-410*a*s**(1.5+1.6*f+.4*sin(p))],k,width,.62);break;
   case 3:path(240,s=>[810*s-405,100*sin(6*s+p)+82*2/PI*asin(sin((3+a*16)*PI*s+p+3*f))],k,width,.53);break;
   case 4:{
    const b=216-111*a,c=sqrt(345**2-b*b),q=f*T+p*.47,X=345*cos(q),Y=b*sin(q);
    ray(-c,0,X,Y,k);ray(X,Y,c,0,K.shade(2,.3+.64*f));
    const s=frac(p*.3+f);dot(X+(c-X)*s,Y*(1-s),3,K.shade(4,.3+.64*f));break}
   case 5:{
    const b=(.18+.73*f)*(.68+.31*a)*(.85+.15*sin(p)),alpha=asin(b),r=asin(b/1.334);
    const A=polar(167,PI-alpha),B=polar(167,2*r-alpha),C=polar(167,PI+4*r-alpha);
    ray(-416,A[1],...A,k);ray(...A,...B,K.shade(2,.3+.64*f));ray(...B,...C,K.shade(2,.3+.64*f));
    const [dx,dy]=polar(326,PI+4*r-2*alpha);ray(...C,C[0]+dx,C[1]+dy,K.shade(3,.3+.64*f));break}
   case 6:for(let j=0;j<Math.ceil(n*.55);j++){
    const R=365/n,X=x,Y=(j-n*.275+.5)*770/n;
    ring(X,Y,R,K.shade(2,.3+.64*f),1,.43);
    const q=p+f*6+j*.35;
    for(let l=0;l<9;l++)ray(X+R*cos(l*T/9),Y+R*sin(l*T/9),X+R*a*sin(q),Y+R*a*cos(q),k)
    dot(X+R*a*sin(q),Y+R*a*cos(q),R*.14,K.role(3,paper))
   }break;
   case 7:{
    const m=.001+.003*a,X=-313+y*y*m;
    ray(408,y,X,y,k);ray(X,y,-313+.25/m,0,K.shade(2,.3+.64*f));
    dot(X+(408-X)*frac(f-p*.45),y,2.5,K.shade(4,.3+.64*f));break}
   case 8:{
    const step=.33+.8*a,phi=step*(.5+.42*sin(p));
    at(0,0,i*step+(i%2?step-phi:phi),()=>{
     dot(153,0,53,k,.32,13,.44*(-1)**i);dot(200,0,4,K.shade(2,.3+.64*f));
     line(42,0,121,0,K.shade(3,.3+.64*f),width)
    });break}
   case 9:{
    const X=233*sin(p-.45)+36*cos(f*T),Y=12*cos(p*3)+36*sin(f*T),b=hypot(X,Y),q=atan2(Y,X),R=50+110*a;
    for(const d of [-1,1]){
     const r=(b+d*sqrt(b*b+4*R*R))*.5;
     const alpha=min(.45,12/(b+5));
     path(14,s=>polar(r,q+alpha*(2*s-1)),k,6,.64);
     path(14,s=>polar(r,q+alpha*(2*s-1)),k,15,.095)
    }break}
   case 10:{
    const Y=y*(.83+.16*sin(p)),X=-129-83*abs(Y)/224;
    ray(-414,Y,X,Y,k);ray(X,Y,398,Y-Math.sign(Y)*(398-X)*(.19+a*.43),K.shade(2,.3+.64*f));break}
   case 11:{
    let Y=y*.69;
    for(let j=0;j<15;j++){
     const X=54*j-405,Z=Y+32*a*sin(j*.84+p+f*5);
     ray(X,Y,X+54,Z,k);dot(X,Y,2,K.shade(2,.3+.64*f));Y=Z
    }break}
  }
 }
}
export const rayStudies=materialGroup('光学現象・光路と集光','Light paths',rayRows,rayScene,'光線の数を増やし、交差が重なる場所を探します。配色は光路を見分けるための表示色です。');
