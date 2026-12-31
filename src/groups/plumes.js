// Seekable streamline sketches. Every strand is derived from the same clock,
// including the first frame used for thumbnails and the loop export.
const plumeRows=[
 ['Incense Silk','香煙のひだ','細い煙が上昇し、折り返しながら薄い膜へと広がります。','筋を少なくして、途中で束が反転する位置を見てください。','煙の筋数',92,12,155,0],
 ['Vortex Rings','ほどける渦輪','煙の輪が上へ進み、輪の内側から外側へ細い筋が回り込みます。','輪を一つにすると、内側と外側の動きを追えます。','渦輪の数',3,1,6,15],
 ['Wake Street','交互に生まれる渦','円柱の後ろに左右交互の渦を並べ、下流に向かってほどきます。','渦の間隔を変えて、後流に現れる繰り返しを見てください。','渦の間隔',132,92,210,10],
 ['Chimney Dusk','夕暮れの煙突','遠近の異なる煙突から煙を立ち上げ、風下へたなびかせます。','煙突を減らし、上空で流れが横向きに変わる位置を追ってください。','煙突の本数',6,2,11,1],
 ['Counterflow','向かい合う噴流','左右から吹き出す二つの流れが中央で押し合い、上下に分かれます。','噴流の幅を変えて、境界の曲がり方を比べてください。','噴流の幅',83,25,140,19],
 ['Valley Fog','谷を越える霧','山の間を流れる霧の層を、距離ごとに異なる速さで動かします。','尾根を減らし、手前の霧と奥の霧の速度差を見てください。','尾根の数',6,3,10,5],
 ['Smoke Rosette','煙の花弁','中心から外へ巻き上がる渦を放射状に配置し、煙の花を描きます。','花弁を減らすと、渦の中心を回る筋が見分けやすくなります。','花弁の数',7,3,13,2],
 ['Thermal Caps','巻き上がる煙の傘','上昇する流れの先端が両側へ巻き込み、傘状に広がります。','巻き数を変え、中心から両端へ流れる線を追ってください。','巻き数',3,1,5,9],
 ['Eddy Field','渦の地図','複数の渦が作る流れに沿って、短い線をつなぎます。','渦を増やし、流れの向きが切り替わる境界を探してください。','渦の数',6,2,10,3],
 ['Ribbon Funnel','漏斗の旋回','高さによって半径が変わる渦の周りを、薄い帯が旋回します。','くびれの幅を変えて上部と下部の回転を比べてください。','くびれの幅',41,12,94,23],
 ['Steam Garden','湯けむりの水面','水面を漂う蒸気の柱と、揺れる反射を上下に描き分けます。','柱を減らして水面の光と蒸気の対応を見てください。','蒸気の柱数',7,2,12,11],
 ['Spiral Release','渦からの解放','渦に巻き込まれた光の粒が接線に沿って離れ、直線の軌跡を残します。','粒の数を減らし、曲線から直線へ切り替わる場所を見てください。','粒の数',780,100,1450,8]
];
export const study_plumes={
 title:'煙と渦の流れ',
 studies:plumeRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['揺らぎ％',100,10,145]],
  draw:scene=>plumeFrame(id,scene)
 }))
};
function plumeFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,amp],palette:C,d3}){
 const {sin,cos,PI,abs,min,max,floor,sqrt,exp}=Math,T=2*PI,A=amp/100;
 let z=seed;
 const rnd=()=> (z=Math.imul(z,1664525)+1013904223>>>0)/4294967296;
 const t=frame*speed/4000+rnd()*T,frac=x=>x-floor(x),clamp=x=>min(1,max(0,x));
 const bg='#060918',ramp=d3.interpolateRgbBasis([bg,...C]);
 const hues=Array.from({length:101},(_,i)=>ramp(i/100)),ink=x=>hues[Math.round(100*clamp(x))];
 function path(count,point,c,width=1,alpha=1){
  g.beginPath();for(let k=0;k<=count;k++)g.lineTo(...point(k/count));
  g.strokeStyle=c;g.lineWidth=width;g.globalAlpha=clamp(alpha);g.stroke();
 }
 function dot(x,y,r,c,a=1){g.beginPath();g.arc(x,y,r,0,T);g.fillStyle=c;g.globalAlpha=clamp(a);g.fill()}
 function sky(y,c){
  const grad=g.createLinearGradient(0,0,0,y);
  grad.addColorStop(0,bg);grad.addColorStop(.72,c);grad.addColorStop(1,C[3]);
  g.fillStyle=grad;g.fillRect(0,0,900,y);
 }
 g.save();g.lineCap='round';g.lineJoin='round';g.fillStyle=pickInk("地色",bg);g.fillRect(0,0,900,540);
 switch(id){
 case 0:
  for(let j=0;j<n;j++){
   const v=j/n-.5;
   path(225,u=>{
    const p=u*13-t*1.6+v*3;
    return [450+u*(222*v+112*A*sin(p)+72*cos(u*6-t+v)),514-562*u+u*83*A*cos(p+v)];
   },pickInk("香煙",ink(.67+.58*v)),1.35,.45);
  }
  dot(450,514,4,pickInk("火種",C[3]));break;
 case 1:
  for(let j=0;j<n;j++){
   const u=frac(t*.125+j/n),R=91+161*u,X=450+85*A*sin(T*u+j),Y=615-695*u;
   for(let k=0;k<31;k++){
    const p=T*k/31+t*2;
    path(145,v=>{
     const a=T*v,r=R+36*cos(p)+A*12*sin(5*a+p);
     return [X+r*cos(a),Y+r*.28*sin(a)+36*sin(p)+A*16*sin(3*a+t+p)];
    },pickInk("渦輪",ink(.65+.34*cos(p))),1.65,.86*sin(PI*u));
   }
  }break;
 case 2:{
  for(let j=0;j<34;j++){
   const y=270+(j-16.5)*13;
   path(136,u=>{
    const x=u*900,d=x-128,b=y-270;
    return [x,y+Math.sign(b)*63*exp(-(d*d+b*b)/8300)+A*19*sin(x*.018-2*t+j*.04)*clamp(d/270)];
   },pickInk("流線",C[1]),1.3,.46);
  }
  const travel=t*.83;
  for(let k=-1;k<11;k++){
   const x=205+n*(k+frac(travel)),dir=(k-floor(travel))%2?1:-1;
   if(x<155||x>1040)continue;
   const y=270+dir*(47+A*19*sin(x*.015-t)),r=min(n*.53,22+(x-155)*.14);
   for(let j=0;j<14;j++)path(108,u=>{
    const a=dir*(u*12-j*.092+t*.58),s=r*(.08+u);
    return [x+s*cos(a),y+s*sin(a)];
   },pickInk("渦",ink(.35+j*.045)),1.35,.74*clamp((x-155)/82));
  }
  dot(128,270,59,pickInk("円柱の縁",C[2]));dot(128,270,54,pickInk("円柱",bg));break;
 }
 case 3:
  sky(480,pickInk("空",C[1]));dot(676,291,84,pickInk("夕日",C[3]));
  for(let j=0;j<n;j++){
   const x=34+718*j/n,y=257+rnd()*138,w=8+rnd()*13;
   for(let k=0;k<48;k++){
    const v=k/48-.5;
    path(92,u=>[x+316*u*u+u*49*A*sin(u*8-t+j+v)+v*(w+82*u),y-253*u+u*(61*v+38*A*cos(j+u*12-t+v))],pickInk("煙",ink(.14+j/n*.32)),2.3,.29);
   }
   g.globalAlpha=1;g.fillStyle=pickInk("煙突と街並み",bg);g.fillRect(x-w/2,y,w,540-y);g.fillRect(x-w*.7,y,w*1.4,8);
  }
  for(let j=0;j<62;j++)g.fillRect(j*15,408+randHeight(j),16,148);
  break;
 case 4:
  for(const side of [-1,1])for(let j=0;j<84;j++){
   const v=(j-41.5)/42;
   path(135,u=>{
    const p=u*9-t*2+v;
    return [450+side*(465*(1-u)**3+abs(v)*n*u)+A*42*u*sin(p),270+v*n*.57+Math.sign(v)*320*u**3+18*A*sin(p)];
   },pickInk("噴流",ink(side<0?.22+.38*abs(v):.58+.4*abs(v))),1.2,.62);
  }break;
 case 5:
  sky(540,pickInk("空",C[2]));
  for(let j=0;j<n;j++){
   const v=j/n,y=96+433*v;
   g.beginPath();g.moveTo(0,540);
   for(let x=0;x<=900;x+=3)g.lineTo(x,y+43*sin(x*.009+j*7)+11*cos(x*.04+j)+4*sin(.165*x+j));
   g.lineTo(900,540);g.fillStyle=pickInk("山並み",ink(.54-.52*v));g.globalAlpha=1;g.fill();
   for(let k=0;k<33;k++){
    const b=k/33;
    path(105,u=>{
     const p=u*9-t*(.42+v*1.6)+j+b;
     return [900*u,y+32+b*55+29*A*sin(p)+11*cos(p*2.3+b)];
    },pickInk("霧",C[3]),3.7,.115*(1-b));
   }
  }break;
 case 6:
  for(let j=0;j<n;j++){
   const a=T*j/n+t*.13;
   for(let k=0;k<32;k++){
    const v=k/32;
    path(139,u=>{
     const p=u*10+t+v*1.7,r=(1-u)*105+4;
     const x=141+r*cos(p)+19*A*sin(v+t),y=r*sin(p);
     return [450+x*cos(a)-y*sin(a),270+x*sin(a)+y*cos(a)];
    },pickInk("煙の花弁",ink(.28+.7*v)),1.3,.55);
   }
  }break;
 case 7:
  for(const side of [-1,1])for(let j=0;j<59;j++){
   const v=j/59;
   path(215,u=>{
    const q=max(0,(u-.37)/.63),p=PI+q*T*n+q*A*sin(t*1.6+v*3),r=(134-66*v)*(1-.92*q);
    return [450+side*(125+r*cos(p))+A*17*sin(u*9-t),213+329*max(0,1-u/.37)+r*sin(p)+q*24*sin(t+v)+A*27*cos(t+3*u+v)];
   },pickInk("煙",ink(.24+.74*v)),1.45,.51);
  }break;
 case 8:{
  const centers=Array.from({length:n},(_,i)=>[90+rnd()*720+A*48*sin(t+i),73+rnd()*394+47*A*cos(t*.7+i),i%2?1:-1]);
  for(let j=0;j<1250;j++){
   let x=900*rnd(),y=540*rnd();
   path(16,()=>{
    let dx=.006,dy=0;
    for(const [X,Y,s] of centers){
     const a=x-X,b=y-Y,h=s/(a*a+b*b+190);
     dx-=b*h;dy+=a*h;
    }
    const f=3.5/sqrt(dx*dx+dy*dy+.000001);
    x+=dx*f;y+=dy*f;return [x,y];
   },pickInk("流線",ink(.28+.72*rnd())),1.4,.76);
  }break;
 }
 case 9:
  for(let j=0;j<96;j++){
   const v=j/96;
   path(215,u=>{
    const a=T*v+u*11-t*(2+v*.12),r=n+275*(u-.24)**2+59*u**3;
    return [450+r*cos(a)+60*A*sin(6*u-t),484-412*u+r*.28*sin(a)+14*A*cos(7*u+v*9-t)];
   },pickInk("渦の帯",ink(.59+.36*cos(v*T))),1.4,.43);
  }break;
 case 10:
  for(let j=0;j<n;j++){
   const X=(j+.5)*900/n,h=190+145*rnd();
   for(let k=0;k<39;k++){
    const v=k/39-.5;
    path(90,u=>[X+v*(25+99*u)+u*72*A*sin(9*u-t*2+j+v*3),382-h*u+33*u*sin(u*8+j+v-t)],pickInk("湯気",ink(.55+.65*v)),1.7,.39);
   }
   for(let k=0;k<78;k++){
    const y=389+2*k,x=X+48*A*sin(t*2+j+k*.39)*k/78+34*rnd();
    path(1,u=>[x+u*(24+randHeight(k)),y],pickInk("反射",C[2]),1.7,.83*(1-k/78));
   }
  }break;
 case 11:
  for(let j=0;j<n;j++){
   const u=frac(rnd()+t*.158),p=rnd()*T,a=p+t*.24,r=118+43*A*sin(p*3+t);
   path(7,v=>{
    const q=u-v*.038,b=a+min(0,q-.62)*10,R=r*(.2+min(q,.62)*.8/.62),d=max(0,q-.62)*10*r;
    return [450+R*cos(b)-d*sin(b),270+R*sin(b)+d*cos(b)];
   },pickInk("粒子の軌跡",ink(.23+.77*u)),.6+1.65*rnd(),.86);
  }break;
 }
 g.restore();
 function randHeight(j){return 31+29*sin(39*j+seed)}
}
