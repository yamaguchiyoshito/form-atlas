// Imaginary cities. Ground coordinates (x,z) and vertical height are in model units.
const birdRows=[
 ['Star Citadel','星形の城塞都市','尖った城壁の内側を光が巡り、中心の塔と外周を結びます。','稜堡を減らして、城壁が折れ曲がる場所を見てください。','稜堡の数',7,4,12,19],
 ['Canal District','運河が刻む街','水路で分かれた細長い街区の間を小舟が行き交います。','運河を増やし、街区が細くなる様子を見てください。','運河の数',5,2,8,10],
 ['Hill Steps','段丘の集落','斜面に沿って家々が段をなし、灯りが低い段から高い段へ伝わります。','視点を横へ回して、家を支える段差を見てください。','段の高さ',23,6,32,15],
 ['Sunken Plaza','すり鉢の広場','中央の広場を囲んで、外側ほど背の高い建物が並びます。','広場を広げ、中心が見える角度を探してください。','広場の半径',91,54,144,4],
 ['Spine Line','高架を挟む都市','二列の高層街の間を、光る車両が高架に沿って横切ります。','左右の間隔を広げて、高架下の柱を見てください。','街の間隔',113,70,196,2],
 ['Floating Blocks','浮遊する街区','正方形の島が一枚ずつ上下し、切れ目から下の水面が現れます。','浮き幅を広げ、対角線に沿って波が渡る様子を見てください。','浮き幅',62,10,106,23],
 ['Spiral Ascent','らせんの摩天楼','外周から中央へ向かって、塔がらせん状に高くなります。','巻き数を増やし、外側の塔と中心の塔の間を追ってください。','巻き数',3,1,5,6],
 ['Finger Piers','櫛形の倉庫港','長い岸壁から何本もの桟橋が伸び、倉庫の列の脇を船が移動します。','桟橋を増やし、船の通る隙間を見てください。','桟橋の数',6,3,9,1],
 ['Courtyard Quilt','中庭のモザイク','四方を囲う建物の中央に、色の違う小さな庭が並びます。','庭を広げて、屋根と空地の割合を比べてください。','中庭の一辺',54,25,79,14],
 ['Crossroads','斜め大通りの交差','直交する街区を斜めに貫く二本の大通りを、光が行き交います。','大通りを広げ、交差点の形の変化を見てください。','大通りの幅',49,28,96,17],
 ['Twin Isles','双子の島の連絡橋','二つの島を結ぶ橋を渡って、建物の灯りが対岸へ伝わります。','島を離して橋の長さを変えてください。','水道の幅',105,32,218,12],
 ['Urban Pulse','呼吸する都市','地面を伝わる同心円の波に合わせて、塔が伸び縮みします。','波長を短くして、同時に現れる波の数を比べてください。','波長',149,68,310,10]
];
export const study_birdseye={
 title:'架空都市の鳥瞰図',
 studies:birdRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['視点の方角 °',id===2?-32:32,-180,180]],
  draw:scene=>birdFrame(id,scene)
 }))
};
function birdFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,angle],palette:C,d3}){
 const {PI,cos,sin,abs,min,max,hypot,floor}=Math,T=2*PI,t=frame*speed/4000;
 const frac=x=>x-floor(x),rand=i=>frac(sin(i*71.47+seed*.31)*4378.32);
 const [a,b,c,d]=C,ink='#070c19',light='#fff7d7';
 const ramp=d3.interpolateRgbBasis([ink,a,b,c,d,light]);
 const tones=Array.from({length:101},(_,i)=>ramp(i/100)),tone=v=>tones[min(100,max(0,Math.round(v*100)))];
 const co=cos(angle*PI/180),si=sin(angle*PI/180),depth=(x,z)=>x*si+z*co;
 const project=(x,z,y=0)=>[x*co-z*si,depth(x,z)*.56-y*.828];
 const origin=[5,23,n*3.25,26,64,50,35,24,22,37,32,43][id];
 const scale=[1,.94,.84,1,.85,.9,1,.94,1,.96,1,.94][id];
 function line(p,q,k,w=1,o=1){g.beginPath();g.moveTo(...p);g.lineTo(...q);g.strokeStyle=k;g.lineWidth=w;g.globalAlpha=o;g.stroke()}
 function face(points,k,o=1){
  g.beginPath();for(const p of points)g.lineTo(...p);g.closePath();
  g.fillStyle=k;g.globalAlpha=o;g.fill()
 }
 function lamp(p,r=3,k=light){
  g.beginPath();g.arc(...p,r,0,T);g.fillStyle=k;g.globalAlpha=1;g.fill()
 }
 function rect(x,z,w,l,y,k){
  face([[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>project(x+i*w/2,z+j*l/2,y)),k)
 }
 const blocks=[];
 function block(x,z,w,l,h,y=0,v=.56,windows=true){
  blocks.push({x,z,w,l,h,y,v,windows,depth:depth(x,z)})
 }
 function house(x,z,w,l,h,y=0){
  block(x,z,w,l,h,y,.43+.27*rand(x*2+z)+.09*sin(t-x*.016-z*.01))
 }
 function drawBlock({x,z,w,l,h,y,v,windows}){
  const X=si<0?-1:1,Z=co<0?-1:1;
  function wall(dx,dz,shade){
   const P=(u,H)=>project(x+X*(w/2-u*dx),z+Z*(l/2-u*dz),y+H);
   face([P(0,0),P(1,0),P(1,h),P(0,h)],pickInk("壁",tone(shade)));
   if(!windows||h<17||abs(dx*co-dz*si)<5)return;
   const count=max(1,floor((dx+dz)/10));
   for(let j=0;j<count;j++)for(let H=h-8;H>4;H-=11){
    const pulse=cos(t*1.6-x*.017-z*.02+H*.037+j*.35);
    if(rand(x+z*7+H*.13+j*4)+.29*pulse>.44)
     line(P((j+.24)/count,H),P((j+.72)/count,H),pickInk("窓の灯り",pulse>.38?light:d),2,.75)
   }
  }
  wall(w,0,v*.7);wall(0,l,v*.41);
  rect(x,z,w,l,y+h,pickInk("屋上",tone(v+.16)));
  if(windows&&min(w,l)>19)rect(x,z,w*.69,l*.69,y+h,pickInk("屋上の内側",tone(v+.08)))
 }
 const polar=(r,p)=>[r*cos(p),r*sin(p)];
 function wheel(r,k,w=1){
  g.beginPath();g.ellipse(0,0,r,r*.56,0,0,T);g.strokeStyle=k;g.globalAlpha=1;g.lineWidth=w;g.stroke()
 }
 g.save();g.fillStyle=pickInk("背景",ink);g.fillRect(0,0,900,540);g.translate(450,270+origin);g.scale(scale,scale);
 const halo=g.createRadialGradient(0,0,0,0,0,507);halo.addColorStop(0,tone(.29));halo.addColorStop(1,ink);
 g.fillStyle=pickInk("背景",halo);g.fillRect(-550,-440,1100,880);
 for(let j=0;j<310;j++){
  const x=980*(rand(j)-.5),y=570*(rand(-j-2)-.5);
  line([x,y],[x+2+10*rand(j+3),y],pickInk("背景の光",b),1,.13+.11*sin(t+j))
 }
 switch(id){
 case 0:{
  const rim=i=>polar(i%2?208:312,i*PI/n);
  face(Array.from({length:n*2},(_,i)=>project(...rim(i))),pickInk("城内",tone(.32)));
  for(let i=0;i<n*2;i++){
   const p=project(...rim(i)),q=project(...rim(i+1));
   line(p,q,pickInk("城壁",c),6);const f=frac(t*.35+i*.12);lamp([p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f]);
   if(i%2===0){
    line([0,0],p,pickInk("放射路",b),2);
    block(...polar(273,i*PI/n),24,24,33,0,.7)
   }
  }
  for(const r of [77,126,172]){
   wheel(r-19,pickInk("環状路",a),3);
   for(let j=0;j<n;j++){
    const m=max(1,floor(T*r/(n*34)));
    for(let k=0;k<m;k++)house(...polar(r,T*(j+(k+.5)/m)/n),20,20,21+49*rand(r+j*13+k))
   }
  }
  block(0,0,63,63,95);block(0,0,31,31,51,95,.79);break}
 case 1:{
  const step=586/(n+1);
  for(let j=0;j<=n;j++){
   const x=(j-n/2)*step;
   rect(x,0,step*.7,378,0,pickInk("岸",tone(.38)));
   for(let k=-4;k<=4;k++)house(x,k*40,step*.54,32,21+88*rand(7*j+k));
   if(j<n){
    const X=x+step/2,z=(frac(t*.14+j*.36)-.5)*402*(j%2?1:-1);
    line(project(X,-190),project(X,190),pickInk("運河の線",b),1,.6);
    block(X,z,8,21,6,0,.82,false)
   }
  }break}
 case 2:
  for(let j=0;j<8;j++){
   const z=161-46*j,y=n*(j+1);
   for(let i=-6;i<=6;i++){
    const x=i*43;
    block(x,z,43.2,46.2,y,0,.26+j*.025,false);
    if(i!==0)block(x,z,34,32,25+rand(i+19*j)*36,y,.56+.25*cos(t*2-j*.92));
    else block(x,z,18,40,3,y,.8,false)
   }
  }break;
 case 3:
  for(let r=26;r<n;r+=21)wheel(r,pickInk("広場の輪",c),1.4);
  for(let j=0;j<5;j++){
   const r=n+j*(275-n)/4,m=floor(T*r/34);
   for(let i=0;i<m;i++){
    const p=T*i/m;
    if(abs(sin(p))>.11)house(...polar(r,p),21,21,13+j*(23+8*cos(4*p-t)))
   }
  }
  lamp(project(...polar(n*.72,t)),5,pickInk("光点",light));break;
 case 4:
  for(const s of [-1,1])for(let j=-6;j<=6;j++){
   const x=j*49;
   for(let k=0;k<2;k++)house(x,s*(n/2+22+50*k),37,38,36+rand(s*71+j+20*k)*146);
   if(s===1){
    block(x,0,9,10,52,0,.4,false);block(x,0,49.5,27,7,52,.65,false)
   }
  }
  for(let j=0;j<6;j++){
   const x=206*sin(.84*t)+38*(j-2.5);
   block(x,0,35,18,15,59,.91,false)
  }
  break;
 case 5:
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
   const x=i*97,z=j*97,h=13+n*(.5+.5*sin(t*1.8-i*.91-j*.95));
   rect(x,z,83,83,0,pickInk("街区の影",ink));block(x,z,83,83,14,h,.36,false);
   for(const s of [-1,1])for(const q of [-1,1])house(x+s*18,z+q*18,29,29,22+rand(x*s+z*q+13*s)*72,h+14)
  }break;
 case 6:{
  let p=0;
  while(p<T*n){
   const f=p/(T*n),r=292-249*f,w=min(29,124/n);
   const [x,z]=polar(r,p);
   block(x,z,w*.84,w*.84,16+f*f*209+14*sin(p-t),0,.39+.39*f);
   p+=w*1.36/r
  }break}
 case 7:{
  const step=602/n;
  rect(0,-174,620,92,0,pickInk("岸壁",b));
  for(let j=-7;j<=7;j++)house(40*j,-175,34,65,34+64*rand(j));
  for(let j=0;j<n;j++){
   const x=(j-(n-1)/2)*step,L=248+102*rand(11+j);
   rect(x,-129+L/2,step*.52,L,0,pickInk("桟橋",c));
   for(let z=-94;z<L-149;z+=46)house(x,z,step*.41,39,22+12*rand(j+z));
   const Z=65+139*sin(t*.53+3*j);
   block(x+step*.38,Z,step*.15,55,10,0,.78,false)
  }break}
 case 8:
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
   const w=(94-n)/2,x=108*i,z=108*j,h=24+14*rand(i+5*j);
   rect(x,z,94,94,0,pickInk("中庭",tone(.49+.24*sin(t*1.6-i-j*.78))));
   for(const s of [-1,1]){
    block(x+s*(47-w/2),z,w,n,h,0,.44+.1*s);
    block(x,z+s*(47-w/2),94,w,h,0,.51+.11*s)
   }
  }break;
 case 9:{
  const reach=226;
  for(const s of [-1,1]){
   line(project(-reach,-reach*s),project(reach,reach*s),pickInk("大通り",a),n*.69);
   for(let j=0;j<14;j++){
    const x=2*reach*(frac(t*.14+j/14)-.5)*s;
    lamp(project(x,x*s),3,pickInk("車の灯り",j%2?d:light))
   }
  }
  for(let i=-8;i<=8;i++)for(let j=-8;j<=8;j++){
   const x=i*28,z=j*28;
   if(abs(abs(x)-abs(z))>n*.71+16)house(x,z,20,20,16+102*rand(i*23+j))
  }break}
 case 10:{
  const offset=121+n*.5;
  for(const s of [-1,1]){
   const x=s*offset;
   face(Array.from({length:48},(_,j)=>project(x+121*cos(j*T/48),181*sin(j*T/48))),pickInk("島",tone(.36)));
   for(let i=-3;i<=3;i++)for(let j=-4;j<=4;j++){
    if((i/3.22)**2+(j/4.91)**2>1||(!j&&s*i<0))continue;
    const X=x+i*31;
    block(X,j*31,24,24,27+rand(i*57+j+s)*87,0,.56+.24*cos(t*2-X*.011))
   }
  }
  for(let i=0;i<18;i++){
   const x=(i-8.5)*n/18;
   block(x,0,n/18+.4,24,6,13,.6+.21*cos(t*2-x*.011),false)
  }
  for(const s of [-1,1])line(project(-n/2,s*10,22),project(n/2,s*10,22),pickInk("橋の縁",d),1.5);
  break}
 case 11:
  for(let i=-10;i<=10;i++)for(let j=-10;j<=10;j++){
   const r=hypot(i,j)*27;
   if(r>284)continue;
   const wave=(.5+.5*cos(T*r/n-t*2))**2;
   block(i*27,j*27,21,21,9+wave*(183-r*.31),0,.38+.47*wave)
  }break;
 }
 // Paint distant parcels first. Stack foundations before the buildings on them.
 function parcel(p){
  if(id===5)return depth(Math.round(p.x/97)*97,Math.round(p.z/97)*97);
  if(id===4&&p.z===0)return depth(49*Math.round(p.x/49),0);
  return p.depth
 }
 blocks.sort((p,q)=>parcel(p)-parcel(q)||p.y-q.y||p.depth-q.depth);
 for(const item of blocks)drawBlock(item);
 g.restore()
}
