// A virtual timeline keeps the same instant reproducible in cards, studio and GIFs.
const chronoRows=[
 ['Nested Dials','重なる時環','異なる周期で巡る光の弧を同心円状に重ねます。','外周と内周で光点が追い越す瞬間を見てください。','環の数',17,3,30,0],
 ['Segment Time','発光する数字','仮想時刻を六桁の発光表示に変換し、切り替わる前の数字を残光で残します。','残光を伸ばすと、前の数字と今の数字に共通する線が見えます。','残光の長さ％',65,10,100,8],
 ['Sun Shadow','影が刻む一日','空を渡る太陽と反対側に、柱の影を伸ばします。','朝夕に長く、正午に短くなる影を追ってください。','柱の高さ',98,45,134,12],
 ['Pendulum Wave','振り子の波列','周期が少しずつ違う振り子を斜め上から眺めます。','振り子が一列にそろったあと、波がほどけていく様子を観察してください。','振り子の本数',24,6,40,10],
 ['Carry Lights','繰り上がりの灯','時間を二進数に変え、右端から左へ桁が繰り上がる様子を光で残します。','一番下が現在の値です。上の行と比較して変化する間隔を見てください。','ビット数',12,6,16,3],
 ['Minute Coil','時の螺旋','過ぎた時間を外周から中心へ送り、一定間隔で長い目盛りを打ちます。','巻き数を増やし、隣の周の目盛りがそろう位置を探してください。','巻き数',5,2,9,2],
 ['Clock Wall','時計の波紋','小さな時計の針を中心からの距離に応じて遅らせます。','時計を増やすと、針の回転が波紋に見えてきます。','横の時計数',13,5,21,19],
 ['Lunar Calendar','月相の暦','光の当たる半球を円盤に投影し、満ち欠けを一列に並べます。','中央の月と両隣の月の明暗の境界を比べてください。','月の数',7,3,11,18],
 ['Sliding Scales','すれ違う時尺','進む速さが異なる目盛りを固定した基準線の下に流します。','隣り合う段の長い目盛りが重なる瞬間を探してください。','目盛りの段数',7,3,12,9],
 ['Candle Hours','灯火の目盛り','燃え進む高さと揺れる炎で、それぞれのろうそくが刻む時間を表します。','炎の高さを結んだ輪郭が変わる様子を見てください。','灯火の数',13,3,23,17],
 ['Water Hours','滴る水時計','一滴ごとに水位が一段上がり、着水点から波紋が広がります。','満水までの滴数を変え、水位が上がる速度を比べてください。','満水までの滴数',18,6,36,5],
 ['Hand Trails','針先の花時計','回転する針の先に別の針をつなぎ、角度をずらした軌道を重ねます。','回転比を変えて花弁の数が変わる仕組みを追ってください。','逆回転の倍率',8,2,17,1]
];
export const study_chrono={
 title:'時計と時間の軌跡',
 studies:chronoRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['線の太さ％',100,50,160]],
  draw:scene=>chronoFrame(id,scene)
 }))
};
function chronoFrame(id,{ctx:g,pickInk=(_,ink)=>ink,values:[n,speed,size],frame,seed,palette:C,d3}){
 const {PI,sin,cos,abs,min,max,floor,exp,hypot}=Math,T=2*PI,w=size/100;
 const phase=(seed*.61803398875%1)*T,t=frame*speed/4000+phase;
 const frac=x=>x-floor(x),dark='#060a16',ramp=d3.interpolateRgbBasis([dark,...C]);
 const lut=Array.from({length:101},(_,k)=>ramp(k/100));
 const ink=v=>lut[min(100,max(0,Math.round(100*v)))];
 const polar=(r,a)=>[r*sin(a),-r*cos(a)];
 function dot(x,y,r,c,a=1){
  g.globalAlpha=a;g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,T);g.fill();
 }
 function line(c,width=1,a=1){g.strokeStyle=c;g.lineWidth=width*w;g.globalAlpha=a;g.stroke()}
 function bar(x,y,X,Y,c,width,a){
  g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);line(c,width,a);
 }
 function ring(x,y,r,c,width=1,a=1,start=0,end=T){
  g.beginPath();g.arc(x,y,r,start-PI/2,end-PI/2);line(c,width,a);
 }
 function ticks(r,count,len,c){
  for(let j=0;j<count;j++){
   const angle=T*j/count;
   bar(...polar(r,j*T/count),...polar(r-(j%5?len*.38:len),angle),c,j%5?1:2);
  }
 }
 g.save();g.fillStyle=pickInk("地色",dark);g.fillRect(0,0,900,540);g.translate(450,270);
 g.lineCap='round';
 switch(id){
 case 0:
  ticks(247,120,13,pickInk("目盛り",C[1]));
  for(let j=0;j<n;j++){
   const u=j/(n-1),r=34+188*u,p=t*(1.6-1.2*u)+u*5,c=ink(.34+.65*u),d=118/n;
   ring(0,0,r,pickInk("時環",C[0]),d,.29);
   for(let k=0;k<55;k++)ring(0,0,r,pickInk("時環",c),d,1-k/56,p-(k+1)*.065,p-k*.065);
   dot(...polar(r,p),d*.63+1,pickInk("光点",C[3]));
  }
  dot(0,0,6,pickInk("光点",C[3]));break;
 case 1:{
  const time=t*8+seed*839,parts=v=>[floor(v/3600)%24,floor(v/60)%60,floor(v)%60].map(x=>String(x).padStart(2,'0')).join('');
  const now=parts(time),prev=parts(time-1),masks=[63,6,91,79,102,109,125,7,127,111];
  const segments=[[-33,-78,33,-78],[40,-69,40,-9],[40,9,40,69],[-33,78,33,78],[-40,9,-40,69],[-40,-69,-40,-9],[-33,0,33,0]];
  for(let j=0;j<6;j++){
   const x=116*(j-2.5)+42*(floor(j/2)-1);
   segments.forEach(([a,b,c,d],k)=>{
    const mask=1<<k,v=masks[now[j]]&mask?1:masks[prev[j]]&mask?exp(-frac(time)*350/n):0;
    bar(x+a,b,x+c,d,pickInk("数字",C[2]),24,v*.13);
    bar(x+a,b,x+c,d,pickInk("数字",ink(.13+.64*v)),12);
    bar(x+a,b,x+c,d,pickInk("数字",C[3]),4,v*.86);
   });
  }
  for(const x of [-137,137])for(const y of [-34,34])dot(x,y,7,pickInk("区切り",C[2]),.55+.45*cos(time*T));
  for(let k=0;k<60;k++)bar(-377+k*12.8,147,-377+k*12.8,147+(k%5?7:16),pickInk("数字",k<time%60?C[2]:C[0]),2);
  break;
 }
 case 2:{
  const u=frac(t/8),a=PI*u,h=sin(a),sky=g.createLinearGradient(0,-270,0,86);
  sky.addColorStop(0,ink(.12+.29*h));sky.addColorStop(1,ink(.64+.26*h));
  g.fillStyle=pickInk("空",sky);g.fillRect(-450,-270,900,356);dot(-431*cos(a),76-243*h,37,pickInk("太陽",C[3]));
  g.fillStyle=pickInk("地面",ink(.2+.22*h));g.fillRect(-450,86,900,184);
  for(let j=-8;j<=8;j++)bar(j*50,164,j*50,164+(j%4?10:22),pickInk("影",C[3]),2,.65);
  const x=cos(a)*n*3.4/(1+h);
  bar(0,145,x,156+42*h,pickInk("影",dark),15,.7);
  bar(0,145,0,145-n,pickInk("針",dark),13);bar(-5,145,-5,145-n,pickInk("針",C[2]),2);break;
 }
 case 3:
  bar(-416,-202,416,-202,pickInk("支え",C[1]),3);
  for(let k=0;k<n;k++){
   const u=k/(n-1),x=778*(u-.5),y=23+164*sin((1.8+k*.045)*t),r=10+7*(y+150)/340;
   bar(x,-202,x,y,pickInk("振り子",C[2]),1.3,.6);dot(x,y,r*1.65,pickInk("錘",C[1]),.12);
   dot(x,y,r,pickInk("錘",ink(.3+.65*u)));dot(x-r*.32,y-r*.36,r*.24,pickInk("錘",C[3]));
  }break;
 case 4:{
  const q=t*9+seed*137;
  for(let j=0;j<10;j++)for(let i=0;i<n;i++){
   const x=(i-(n-1)/2)*780/n,y=(j-4.5)*44,bit=1<<(n-i-1);
   const level=((floor(q)+j-9)&bit)?1:0;
   ring(x,y,16,pickInk("目盛り",C[1]),1.6,.44);
   if(level)dot(x,y,13,pickInk("光点",ink(.32+.068*j)));
  }
  bar(-390,234,-390+780*frac(q),234,pickInk("目盛り",C[2]),3);break;
 }
 case 5:
  for(let i=0;i<96*n;i++){
   const u=frac((i+(t*7%24))/(96*n)),r=236-211*u,p=u*T*n;
   bar(...polar(r,p),...polar(r-(i%8?6:17),p),pickInk("螺旋",ink(.99-.61*u)),i%8?2.5:3.5);
   if(i%24===0)dot(...polar(r+5,p),3,pickInk("光点",C[3]));
  }break;
 case 6:{
  const pitch=804/n,rows=2*floor(n*.26)+1;
  for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
   const x=(i-(n-1)/2)*pitch,y=(j-(rows-1)/2)*pitch,r=pitch*.425,a=t*2-hypot(x,y)*.021;
   ring(x,y,r,pickInk("波紋",C[0]),1.5,.83);
   bar(x+r*cos(a),y+r*sin(a),x,y,pickInk("針",C[3]),3);
   bar(x,y,x+r*cos(a+1.9),y+r*sin(a+1.9),pickInk("針",C[2]),3);
   dot(x,y,2.3,pickInk("先端",C[3]));
  }break;
 }
 case 7:{
  for(let j=0;j<240;j++)dot(frac(sin(j+phase)*1812)*900-450,frac(cos(7*j)*1367)*540-270,1+j%3*.32,pickInk("月面",C[3]),.34+.24*cos(j+t));
  const pitch=810/n,r=pitch*.425;
  for(let i=0;i<n;i++){
   const x=(i-(n-1)/2)*pitch,y=56-116*cos(x*.005),p=t*.65+i*T/n;
   dot(x,y,r,pickInk("月面",ink(.17)));ring(x,y,r,pickInk("輪郭",C[2]),1.3,.6);
   g.beginPath();
   for(let k=0;k<=160;k++){
    const a=k*PI/160;
    g.lineTo(x+r*sin(a)*Math.sign(sin(p)),y-r*cos(a));
   }
   for(let k=160;k>=0;k--){
    const a=k*PI/160;
    g.lineTo(x+r*sin(a)*Math.sign(sin(p))*cos(p),y-r*cos(a));
   }
   g.globalAlpha=1;g.fillStyle=pickInk("月の光",C[3]);g.fill();
  }break;
 }
 case 8:
  for(let j=0;j<n;j++){
   const y=430*((j+.5)/n-.5),offset=t*(22+21*j);
   for(let k=-42;k<=42;k++){
    const x=k*11+offset%110-55;
    if(abs(x)>406)continue;
    const len=(k%10===0?146:k%5===0?99:50)/n;
    bar(x,y-len,x,y+len,pickInk("目盛り",ink(.98-.6*abs(x)/406)),k%5?2:3);
   }
  }
  bar(0,-235,0,235,pickInk("目盛り",C[2]),3);dot(0,-235,7,pickInk("位置",C[3]));break;
 case 9:
  for(let i=0;i<n;i++){
   const x=(i-(n-1)/2)*790/n,y=136-306*(1-frac(t*.05+i*.173)),r=min(40,262/n);
   g.globalAlpha=1;g.fillStyle=pickInk("ろうそく",ink(.39));g.fillRect(x-r,y,2*r,220-y);
   for(let k=199;k>y;k-=24)bar(x-r,k,x-r*.3,k,pickInk("目盛り",C[2]),2);
   bar(x,y,x,y-15,pickInk("目盛り",C[3]),2);
   const glow=g.createRadialGradient(x,y-26,0,x,y-26,85);
   glow.addColorStop(0,C[2]);glow.addColorStop(1,'transparent');dot(x,y-26,85,pickInk("灯火",glow),.37);
   const dx=8*sin(t*6+i),top=y-55+9*sin(i+t*9);
   g.globalAlpha=1;g.fillStyle=pickInk("灯火",C[2]);g.beginPath();g.moveTo(x,y-12);
   g.quadraticCurveTo(x-24,y-18,x+dx,top);g.quadraticCurveTo(x+22,y-20,x,y-12);g.fill();dot(x,y-23,6,pickInk("灯火",C[3]));
  }break;
 case 10:{
  const q=t*2.3,u=frac(q),y=196-324*(floor(q)%n)/n;
  g.fillStyle=pickInk("水",ink(.47));g.fillRect(-205,y,410,206-y);
  for(const x of [-205,205])bar(x,-155,x,206,pickInk("容器",C[2]),3);
  bar(-205,206,205,206,pickInk("容器",C[2]),3);
  for(let i=0;i<=n;i++)bar(-205,196-i*324/n,-205+(i%3?18:35),196-i*324/n,pickInk("容器",C[3]),1.5);
  bar(-204,y,204,y,pickInk("容器",C[2]),3);
  for(let k=1;k<=3;k++){
   g.beginPath();g.ellipse(0,y,k*49*u,12*k*u,0,0,T);line(pickInk("水面",C[3]),1.6,1-u);
  }
  dot(0,-222+(y+222)*u*u,9,pickInk("滴",C[3]));bar(-41,-237,41,-237,pickInk("滴",C[1]),5);break;
 }
 case 11:{
  const pos=(a,b)=>[145*sin(a)+76*sin(-n*a+b),-145*cos(a)-76*cos(-n*a+b)];
  ticks(248,120,12,pickInk("目盛り",C[2]));
  for(let j=0;j<26;j++){
   g.beginPath();
   for(let i=0;i<=720;i++)g.lineTo(...pos(t+i*T/720,t*.52-j*.048));
   line(pickInk("軌跡",ink(.97-j*.027)),1,.76);
  }
  const pivot=polar(145,t),tip=pos(t,t*.52);
  bar(0,0,...pivot,pickInk("針",C[3]),2);bar(...pivot,...tip,pickInk("針",C[3]),2);
  for(const point of [[0,0],pivot,tip])dot(...point,5,pickInk("中心",C[3]));
  break;
 }
 }
 g.restore();
}
