import { adaptiveGroup } from './kit.js';

const changingRules=`
踏み跡が道になる｜粒が通った区間ほど次の粒が選びやすくなり、流れが数本の道にまとまります。｜通行の記憶｜往来数
混雑が開く脇道｜混んだ出口の通行費が上がり、流れが空いた出口へ切り替わります。｜混雑の影響｜流入量
多数派が決める目的地｜粒の到着位置の平均が次の目標になり、集団の進路が曲がります。｜目標の更新率｜個体数
橋の寿命｜よく渡る橋だけが太く残り、利用されなくなった橋は徐々に細くなります。｜補修の強さ｜橋の数
振幅を覚えるばね｜伸びた量が記録され、次の振動でばねの硬さが変わります。｜硬化率｜ばねの数
同調で変わる拍子｜隣の振り子と位相が近いほど結び付きが強まり、局所的な同期が生まれます。｜同調の強さ｜振り子数
自分を抑える波｜強い波が通った場所では次の波が育ちにくくなります。｜抑制の強さ｜波の層数
発火で上がる閾値｜点が光るたびに次に光るための閾値が上がり、発火の間隔が変化します。｜閾値の上昇｜列数
曲がるほど硬くなる線｜直前の曲がりが大きいほど次の区間で曲がりにくくなります。｜形状記憶｜線の数
速度が作る渦｜軌跡の速さを記憶した場が、次の旋回の角度を決めます。｜回転への寄与｜軌跡数
自重で沈む輪｜環の外に張り出した部分ほど内向きの力が強まります。｜収縮の強さ｜輪の数
余白を探す筆｜各筆が同じ画面の濃さを読み、まだ描かれていない方向を選びます。｜余白の優先度｜筆の数`;

// Rebuild a bounded history for each time sample so GIF frames can be sought in either order.
function ruleScene(id,K){
 const {t,T,u,v:n,rand,frac,line,box,dot,ring,polar,path,tone,paper,clamp}=K;
 const {sin,cos,abs,tanh,max,min,floor,hypot,exp}=Math;
 const a=u*.01,p=t*.69+.47;
 if(id===0||id===1){
  const rows=13,roads=Array.from({length:19},()=>new Float64Array(rows));
  for(let i=0;i<n*2;i++){
   let r=floor(rand(i)*rows);
   const points=[[-396,(r-6)*32]];
   for(let j=1;j<19;j++){
    const traffic=roads[j],phase=p+j*.39+i*.062;
    let next=r,best=-Infinity;
    for(let k=max(0,r-2);k<=min(rows-1,r+2);k++){
     const popularity=traffic[k];
     const score=rand(700*i+19*j+k)+.52*cos(k*1.6+phase)-.18*abs(k-r)
        +a*(id===0?1.24:-1.8)*Math.log1p(popularity);
     if(score>best){best=score;next=k}
    }
    traffic[next]++;r=next;
    const [X,Y]=points.at(-1),x=44*j-396,y=(r-6)*32+4*sin(phase);
    line(X,Y,x,y,K.shade(1,.35+.59*i/(2*n)),id===0?1.7:2.3,.35);
    points.push([x,y])
   }
   const s=frac(.18*t+rand(i+76))*18,j=floor(s),[x,y]=points[j];
   dot(x+44*(s-j),y+(points[j+1][1]-y)*(s-j),3,K.role(2,paper))
  }
  for(let i=0;i<rows;i++)dot(402,(i-6)*32,2+1.45*Math.sqrt(roads[18][i]),K.role(3,tone(.92)));
  return
 }
 if(id===2){
  let Y=Array.from({length:n},(_,i)=>390*(rand(i)-.5)),target=0;
  for(let j=0;j<104;j++){
   const x=7.5*j-390,mean=Y.reduce((sum,y)=>sum+y,0)/n;
   target+=.68*a*(mean-target);
   Y=Y.map((y,i)=>{
    const z=y+.042*(target-y)+3.65*cos(j*.099+p+i*.043)+2*sin(j*.15+i);
    line(x,y,x+7.5,z,K.shade(1,.32+.61*i/n),1.7,.71);return z
   });
   if(j%4===0)dot(x,target,3,K.role(2,paper))
  }return
 }
 if(id===3){
  const widths=new Float64Array(n).fill(.38);
  for(let j=0;j<60;j++){
   const demand=Array.from(widths,(w,i)=>.02+(w+.13)**(1+1.8*a)*(.5+.47*cos(i*1.15+p-j*.026)));
   const sum=demand.reduce((x,y)=>x+y);
   for(let i=0;i<n;i++)widths[i]=.92*widths[i]+.08*(.12+a*n*demand[i]/sum)
  }
  for(let i=0;i<n;i++){
   const f=(i+.5)/n,q=f*T,r=196+23*sin(3*q+p),k=K.shade(1,.3+.64*f);
   const fn=s=>polar(47+(r-47)*s,q+.67*sin(s*2+p));
   path(36,fn,k,1.6+min(19,widths[i]*3.6),.78);dot(...fn(1),5,K.shade(2,.3+.64*f));dot(...fn(frac(p*.6+f)),3,K.role(3,paper))
  }return
 }
 if(id===5){
  let angle=Array.from({length:n},(_,i)=>i*.45+p+.63*rand(i));
  const links=new Float64Array(n).fill(.25);
  for(let j=0;j<54;j++){
   angle=angle.map((q,i)=>{
    const d=angle[(i+1)%n]-q;
    links[i]+=.12*((1+cos(d))*.5-links[i]);
    const next=q+.08+.1*rand(i)+a*links[i]*.4*sin(d);
    if(j%2===0)dot(...polar(44+3.4*j,next),2.6,K.shade(1,.4+.57*i/n),.33+j*.01);
    return next
   })
  }
  angle.forEach((q,i)=>{const k=K.shade(2,.34+.62*i/n);line(...polar(206,q),...polar(222,q),k,3);dot(...polar(226,q),5,k)});return
 }
 const ink=new Float32Array(96*60);
 for(let i=0;i<n;i++){
  const f=(i+.5)/n,q=f*T,k=K.shade(1,.32+.64*f),y0=380*f-190;
  let x=0,y=0,speed=0,memory=0,theta=q,threshold=1,charge=rand(i);
  if(id===4){x=sin(p+q);speed=.13*cos(p+q)}
  if(id===11){x=295*cos(q);y=149*sin(q);theta+=p}
  const points=[];
  for(let j=0;j<=144;j++){
   const z=j/144,X=774*z-387,F=p+q+j*.12;
   switch(id){
    case 4:{
     memory+=.08*(x*x-memory);
     speed=.986*speed-.022*(1+3*a*memory)*x+.009*cos(F);
     x+=speed;points.push([X,y0+37*x]);break}
    case 6:{
     const amp=sin(F)+.57*cos(j*.26+q-p),out=amp/(1+4*a*memory);
     memory=.91*memory+.09*abs(out);
     points.push([X,y0+57*out]);break}
    case 7:{
     charge+=.1+.073*cos(F)+.057*sin(p+q);
     threshold+=(1-threshold)*.026;
     if(charge>=threshold){
      dot(754*f-377,j*3.12-224,3+threshold,k,.94);charge=0;threshold+=a*.88
     }break}
    case 8:{
     const bend=.27*sin(F*.83+q)/(1+18*a*memory);
     memory=.82*memory+.18*abs(bend);theta=.91*theta+bend;
     y+=4*sin(theta);points.push([X,y0+y*.57]);break}
    case 9:{
     const rate=1+.72*cos(F*.68)+.22*sin(q);
     memory=.86*memory+.14*rate;theta+=.029+.073*a*memory;
     points.push(polar(18+1.34*j+13*rate,theta));break}
    case 10:{
     const force=47*sin(z*T*4+p+q)+21*cos(z*T*7-q);
     memory=.87*memory+.13*max(0,force);
     points.push(polar(45+152*f+force-a*memory*2,z*T));break}
    case 11:{
     const read=h=>ink[floor((x+19*cos(h)+480)/10)+96*floor((y+19*sin(h)+300)/10)]||0;
     const steer=tanh(read(theta-.74)-read(theta+.74));
     theta+=.46*a*steer+.085*sin(F)+.14*(rand(i*173+j)-.5);
     if(abs(x)>382||abs(y)>208)theta=Math.atan2(-y,-x)+.63*sin(F);
     x+=5*cos(theta);y+=5*sin(theta);
     ink[floor((x+480)/10)+96*floor((y+300)/10)]++;
     points.push([x,y]);break}
   }
  }
  if(points.length){
   path(144,s=>points[Math.round(144*s)],k,id===11?2.5:1.9,.82);
   dot(...points[floor(144*frac(f+t*.18))],3,K.role(2,paper))
  }
 }
}
export const ruleStudies=adaptiveGroup('法則の自己変化・履歴と規則','Adaptive rules',changingRules,ruleScene,
 '最初のつまみをゼロにしてから上げると、履歴が規則に与える影響を比べられます。');
