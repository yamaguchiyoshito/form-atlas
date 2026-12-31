import { phenomenonGroup } from './kit.js';

const traces=[
 ['記憶する流体','過去の流路に引かれて、次の流れが同じ谷をたどります。'],
 ['開いても残る折り目','紙が開くたびに折り筋が増え、以前の折り筋も薄く残ります。'],
 ['分岐する現在','一本の道から出た複数の未来が、それぞれ違う方向に枝分かれします。'],
 ['遅れて届く過去','移動した輪の昔の形が、時間をおいて再び明るく現れます。'],
 ['時間の地層','波打つ輪郭を上から順番に積み、古い時刻を下に残します。'],
 ['雨の累積','一滴ごとの着地点を記録し、重なった場所が濃くなります。'],
 ['砂上の航跡','船の進路を境に左右へ開く波だけが遅れて残ります。'],
 ['巻き取る記録','通過した波形を中心から外へ連続した一本の溝に刻みます。'],
 ['重なる足取り','左右の足跡が交互に並び、古い足跡から薄くなります。'],
 ['火花の焼き跡','散った火花が着地した場所に小さな光が残ります。'],
 ['積み上がる窓','時刻ごとに窓の明かりを一段ずつ複写し、時間を高さに変えます。'],
 ['侵食の記録','輪郭の一部を順番に削り、以前の輪郭を外側に残します。']
];
const clocks=[
 ['局所的な時間停止','円の中だけを同じ時刻に固定し、外側の線を動かします。'],
 ['逆行する半面','境界を挟んで片方だけ時間が逆に進みます。'],
 ['時刻の断層','細長い領域ごとに時刻が跳び、曲線が階段状にずれます。'],
 ['時間の虫眼鏡','動くレンズの中心ほど動きがゆっくりになります。'],
 ['時計の量子化','中心へ近づくほど時刻を粗く刻み、段階的に動かします。'],
 ['過去を映す波紋','中心から伝わる同心円の帯に昔の像が映ります。'],
 ['未来の影','現在の動きに先回りするもう一つの輪郭を重ねます。'],
 ['時差の扇','扇形の領域ごとに再生位置をずらして回転させます。'],
 ['前後する滝','縦の列ごとに時間が順方向と逆方向を行き来します。'],
 ['遅刻する輪郭','外周の点だけが中心の動きに遅れて追い付きます。'],
 ['時間の渦巻き','中心からの距離と方角に応じて、時刻をらせん状にずらします。'],
 ['凍結前線','斜めに動く境界が通過した瞬間の点の位置を記録します。']
];
function renderTrace(id,K){
 const {g,t,T,u,v,rand,clamp,tone,frac,polar,dot,box,line,ring,path,poly,at,a,b,c,d,paper}=K;
 const {sin,cos,exp,abs,PI,min,max,floor}=Math;
 const span=u/10,A=v/100,time=t+4.8;
 const m=24+u;
 switch(id){
 case 0:{
  for(let j=0;j<26;j++){
   let y=(j-12.5)*13;
   const track=[];
   for(let k=0;k<=130;k++){
    const x=k*6-390,q=time-k*span/120;
    const target=85*sin(x*.012+q*.6)+48*cos(x*.021-q*.48);
    y+=.038*A*(target-y)+2.6*cos(k*.12+j*.08+q);
    track.push([x,y+(j-13)*6])
   }
   path(130,s=>track[Math.round(s*130)],K.shade(1,.48+.39*sin(j)),2,.6);
   for(let i=0;i<4;i++)dot(...track[floor(frac(time*.36+j*.038+i*.25)*130)],3,K.role(2,d),.76)
  }
  // The downstream trace samples progressively older positions.
  break}
 case 1:{
  const count=5+floor(u/6)+floor(time*.21)%12,p=frac(time*.21);
  at(0,0,-.13,()=>{
   box(-275,-183,550,366,K.role(1,c));
   for(let j=0;j<count;j++){
    const x=490*(rand(j)-.5),q=148*(rand(j+33)-.5);
    line(x-q,-183,x+q,183,K.role(2,a),3,(1-j/count)*.85);
    line(x-q+3,-183,x+q+3,183,K.role(2,paper),2,1-j/count)
   }
   const fold=256*(1-cos(T*p))*.5*A*.68;
   poly([[275,-183],[275-fold,-183],[275-fold-70,183],[275,183]],K.role(3,b),.84);
   line(275-fold,-183,205-fold,183,K.role(4,d),4)
  });break}
 case 2:{
  function branch(x,y,k,h,index){
   if(k===0)return;
   for(const s of [-1,1]){
    const X=x+109,Y=y+s*h*(.9+.1*sin(time+index+span))+h*.19*(rand(index)-.5);
    const f=clamp((time%8)*(.5+u/110)+1-(6-k));
    line(x,y,x+(X-x)*f,y+(Y-y)*f,K.shade(2,.92-.077*k),k);
    if(f===1)branch(X,Y,k-1,h*.53,index*2+(s+1)/2);
    else if(f>0)dot(x+(X-x)*f,y+(Y-y)*f,4)
   }
  }
  line(-410,0,-330,0,K.role(1,d),6);branch(-330,0,6,76+25*A,1);break}
 case 3:
  for(let j=m;j>=0;j--){
   const f=j/m,q=time-f*span;
   ring(235*cos(q),105*sin(2*q),68+21*A*cos(3*q),K.shade(j?2:1,1-f*.66),j?2:5,.06+.83*exp(-280*(f-.49)**2)+.9*exp(-45*f))
  }break;
 case 4:
  for(let j=m;j>=0;j--){
   const f=j/m,q=time-f*span;
   path(120,s=>[760*s-380,f*305-148+A*(29*sin(9*s+q)+19*cos(19*s-q*.6))],K.shade(f<.5?1:2,.92-.66*f),1.6)
  }break;
 case 5:
  for(let j=0;j<m*4;j++){
   const f=frac(time/span+rand(j+300)),x=(rand(j)-.5)*745,y=(rand(j+600)-.5)*392;
   dot(x,y,(4+14*A)*min(1,f*8),K.shade(1,.34+rand(j)*.6),.67*(1-f));
   if(f<.14)ring(x,y,f*246,K.role(2,c),2,1-f/.14)
  }break;
 case 6:
  for(let j=0;j<m;j++){
   const f=j/m,q=time-f*span*.54,x=312-622*f,y=72*sin(q);
   for(const s of [-1,1])line(x,y,x-58,y+s*(18+106*f*A),K.shade(1,.94-.64*f),2,1-f*.72)
  }
  at(312,72*sin(time),.3*cos(time),()=>poly([[-26,-12],[26,0],[-26,12]],K.role(2,paper)));break;
 case 7:
  path(1700,s=>polar(18+187*s+16*A*sin(111*s-3*time),T*span*s+time*.4),K.role(1,d),2);
  for(let j=0;j<m;j++){const s=j/m;dot(...polar(18+187*s+16*A*sin(111*s-3*time),T*span*s+time*.4),3,K.role(2,c))}
  break;
 case 8:
  for(let j=0;j<12+floor(u*.28);j++){
   const s=(j+frac(time*2))/(12+floor(u*.28)),x=370-740*s,y=94*A*sin(6*s+time*.42)+19*(-1)**(j+floor(time*2));
   at(x,y,-.55*cos(6*s+time*.42),()=>{dot(0,0,10,K.role(1,c),1-s,6);dot(12,0,5,K.role(2,d),1-s)})
  }break;
 case 9:
  for(let j=0;j<m*2;j++){
   const f=frac(time/span+rand(j)),q=min(1,f*2),x=(rand(j+260)-.5)*713*q;
   const y=166*q-79-490*A*q*(1-q);
   if(q<1)line(x*.93,y-17*(2*q-1),x,y,K.role(1,c),2);
   dot(x,y+q*rand(j)*73,3+3*q,K.role(2,d),1-f)
  }break;
 case 10:
  for(let i=0;i<32;i++)for(let j=0;j<24;j++){
   const q=time-j*span/24;
   box(i*23-366,181-17*j,18,13,K.shade(1,.53+.39*cos(q+i*.37+A*sin(q*2-i))),.99-j*.022)
  }break;
 case 11:
  for(let j=0;j<m;j++){
   const f=j/m;
   path(152,s=>{
    const p=T*s;
    let r=221;
    for(let k=0;k<8;k++)r-=A*32*max(0,cos(p-k*2.4))**12*clamp(f*4-k*.39+.2*sin(time+k));
    return polar(r-70*f,p)
   },K.shade(f<.5?1:2,.32+.6*f),1.5,.62)
  }break
 }
}
function renderClock(id,K){
 const {u,v,t,T,frac,clamp,dot,ring,line,polar,tone,c,d}=K;
 const {hypot,sin,cos,atan2,abs,floor,exp}=Math;
 const time=3+t,lag=u/10,R=v;
 for(let i=-30;i<=30;i++)for(let j=-17;j<=17;j++){
  const x=i*13,y=j*13,r=hypot(x,y),p=atan2(y,x);
  let q=time;
  switch(id){
   case 0:if(r<R)q=lag;break;
   case 1:q=x>R-125?time:-time+lag;break;
   case 2:q-=floor((y+240)/(R*.4))*lag*.23;break;
   case 3:q-=time*(.3+.095*lag)*exp(-((x-170*sin(time*.42))**2+y*y)/(R*R));break;
   case 4:{const hz=.58+(r/R)**2*lag;q=floor(time*hz)/hz;break}
   case 5:q-=lag*exp(-14*sin(r/R*3-time)**2);break;
   case 6:q+=lag*clamp(1-r/(R*2));break;
   case 7:q+=lag*floor((p+Math.PI)*R/50)*.23;break;
   case 8:q=time*cos(x/R*3+lag*.19*time);break;
   case 9:q-=lag*clamp((r-R)/149);break;
   case 10:q+=lag*(r/R+p);break;
   case 11:q=Math.min(time%9,9*clamp((x+450+y*.2)/900)**(R/125))+lag*.3;break
  }
  const phase=.035*x+.018*y+q*1.6+1.9*sin(.02*y+q);
  const pos=h=>[x+8*cos(h),y+8*sin(h+.015*x)];
  if(id===6)dot(...pos(phase-1.6*lag),3,K.role(2,c),.32);
  dot(...pos(phase),2.9+1.6*cos(phase),K.shade(1,.61+.35*sin(phase)),.93)
 }
 if(id===0)ring(0,0,R,K.role(2,d),1.6);
 if(id===1)line(R-125,-238,R-125,238,K.role(2,d),2)
}
export const timeStudies=[
 phenomenonGroup('時間の非対称性・履歴と蓄積','Trace',traces,renderTrace,[['記録の長さ',48,14,84],['変化の強さ％',100,30,136]],'速度を落として、新しい跡と古い跡の違いを見てください。'),
 phenomenonGroup('時間の非対称性・局所時計','Clock',clocks,renderClock,[['時差',32,5,72],['作用範囲',123,50,215]],'時差を変え、動きの境界がどこに現れるかを追ってください。')
];
