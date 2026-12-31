// Synthetic visual studies. All positions are derived from frame and seed.
const resonanceRows=[
 ['Wave Choir','波形の合唱','位相をずらした波を束ね、波の重なりを光の帯で描きます。','線を減らすと、帯の中で交差する波を追えます。','波の本数',85,8,150,0],
 ['Phase Portrait','直交振動の織り目','二方向の振動を直交させ、少しずつずれる軌跡を重ねます。','縦の振動数を変えて織り目の対称性を比べてください。','縦の振動数',7,2,13,2],
 ['Standing Strings','弦の節','両端を固定した弦を異なる位相で重ね、動かない節を残します。','腹の数を増やし、隣の腹が逆向きに動く様子を見てください。','腹の数',5,1,12,9],
 ['Beat Envelope','うなりの包絡線','周波数の近い二つの波と、その和を上下に並べます。','周波数差を小さくして、下段の振幅がゆっくり変わる様子を見てください。','周波数差％',12,1,32,10],
 ['Moving Source','移動音源の波紋','往復する音源の過去の位置から波面を広げます。','音源が進む方向で波面の間隔が狭くなります。','移動幅',248,30,310,1],
 ['Twin Speakers','二つの音源','二点からの距離で波の位相を決め、波の和を光の強さに変えます。','音源の間隔を変えて暗い筋の向きを比べてください。','音源の間隔',290,60,570,5],
 ['Harmonic Stack','倍音の積層','基音の整数倍の波を順に加え、奥から手前へ積み重ねます。','手前の波に細かな角が現れる過程を追ってください。','倍音の層数',22,3,36,2],
 ['Spectrum Peaks','残光のレベルメーター','帯域ごとに変化する高さを発光する目盛りで示し、頂点に残光を置きます。','列を減らし、頂点が遅れて落ちる様子を見てください。','帯域の数',54,8,95,3],
 ['Spectral Drift','流れる声紋','合成した周波数の揺れを、時間とともに流れる濃淡の帯で描きます。','帯を増やし、高い帯ほど大きく揺れる様子を比べてください。','周波数の帯',7,2,11,1],
 ['Record Groove','回転する音溝','振動を刻んだ一本の螺旋を回転させ、針先で光らせます。','巻き数を減らして溝の揺らぎを見てください。','巻き数',30,8,52,4],
 ['Pulse Crown','脈動する音冠','円周に沿って振動を放射状に並べ、内外に伸縮させます。','山の数を変えて内輪と外輪のずれを比べてください。','山の数',9,3,24,0],
 ['Echo Chamber','反響する空間','奥行き方向に並べた波形を、遠くから手前へ順に広げます。','反響を増やして波形が連続した面に見える位置を探してください。','反響の数',28,6,55,8]
];
export const study_resonance={
 title:'音と振動のかたち',
 studies:resonanceRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['振幅％',100,30,140]],
  draw:scene=>resonanceFrame(id,scene)
 }))
};
function resonanceFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,amp],palette:C,d3}){
 const {cos,sin,abs,PI,exp,hypot,min,max,pow}=Math,T=2*PI,t=frame*speed/3200+seed*.73,A=amp/100;
 const bg='#050917',ramp=d3.interpolateRgbBasis([bg,...C]);
 const tones=Array.from({length:101},(_,i)=>ramp(i/100));
 const ink=u=>tones[Math.round(100*min(1,max(0,u)))];
 g.save();g.fillStyle=pickInk("地色",bg);g.fillRect(0,0,900,540);g.translate(450,270);
 function line(color,w=1,alpha=1){g.strokeStyle=color;g.lineWidth=w;g.globalAlpha=alpha;g.stroke()}
 function dot(x,y,r,color){g.globalAlpha=1;g.beginPath();g.arc(x,y,r,0,T);g.fillStyle=color;g.fill()}
 function wave(fn,color,w=1,alpha=1){
  g.beginPath();
  for(let x=-410;x<=410;x+=2)g.lineTo(x,fn(x));
  line(color,w,alpha);
 }
 switch(id){
 case 0:
  for(let j=0;j<n;j++){
   const u=j/(n-1),p=3.8*u+t;
   wave(x=>A*cos(x*PI/820)*(110*sin(.012*x+p)+58*cos(.021*x-t*.65-u*3))+65*(u-.5),pickInk("波",ink(.29+.71*u)),1,.84);
  }break;
 case 1:
  for(let j=0;j<38;j++){
   const u=j/38;
   g.beginPath();
   for(let k=0;k<=720;k++){
    const a=T*k/720;
    g.lineTo((290+32*A*cos(3*a+t))*sin(3*a+t*.25+u*.75),(135+49*A)*cos(n*a-u*.4));
   }
   line(pickInk("波",ink(.3+.7*u)),1,.63);
  }break;
 case 2:
  for(let j=0;j<48;j++)wave(x=>135*A*sin(n*PI*(x+410)/820)*cos(t*2-j*.055),pickInk("波",ink(1-j/62)),1.4,1-j/55);
  for(let j=0;j<=n;j++)dot(-410+820*j/n,0,4,pickInk("節",C[3]));
  break;
 case 3:{
  const a=x=>sin(.16*x-t*4),b=x=>sin(.16*x*(1+n/100)-t*4*(1+n/100));
  wave(x=>-163+36*A*a(x),pickInk("波",C[1]),2);wave(x=>-46+36*A*b(x),pickInk("包絡線",C[2]),2);
  wave(x=>115+44*A*(a(x)+b(x)),pickInk("包絡線",C[3]),2);
  for(const h of [-1,1])wave(x=>115+h*88*A*cos((.16*x-t*4)*n/200),pickInk("包絡線",C[2]),1,.8);
  break;
 }
 case 4:{
  const source=q=>n*sin(q*.54),rise=q=>65*A*cos(q*.54);
  for(let j=0;j<48;j++){
   const age=(j+(t*7%1))/7,q=t-age;
   g.beginPath();g.arc(source(q),rise(q),age*188,0,T);
   line(pickInk("波面",ink(1-age/8)),2.2,1-age/7);
  }
  dot(source(t),rise(t),8,pickInk("音源",C[3]));break;
 }
 case 5:
  for(let x=-450;x<450;x+=4)for(let y=-270;y<270;y+=4){
   const f=d=>sin(.089*hypot(x+d,y)-t*3);
   g.fillStyle=pickInk("波面",ink(.045+.45*A*abs(f(n/2)+f(-n/2))));g.fillRect(x,y,4,4);
  }
  for(const x of [-n/2,n/2])dot(x,0,6,pickInk("音源",C[3]));
  break;
 case 6:{
  const sums=new Float32Array(411);
  for(let j=1;j<=n;j++){
   const u=(j-1)/(n-1);
   wave(x=>{
    const k=(x+410)/2;
    sums[k]+=sin(j*(x*.021-t)+.5*sin(t*j*.2))/j;
    return 310*(u-.5)+35*A*sums[k];
   },pickInk("倍音",ink(.26+.74*u)),1.7);
  }break;
 }
 case 7:
  for(let j=0;j<n;j++){
   const x=812*(j/n-.5),level=q=>A*(4+14*pow(.5+.5*sin(j*24/n-q),2)+7*abs(cos(j*.73+q*2)));
   let peak=0;
   for(let k=0;k<16;k++)peak=max(peak,level(t-k*.055)-k*.27);
   for(let k=0;k<36;k++){
    g.fillStyle=pickInk("表示面",k<level(t)?ink(.3+k/43):'#11182a');g.fillRect(x,204-12*k,690/n,8);
   }
   g.fillStyle=pickInk("残光",C[3]);g.fillRect(x,193-12*peak,690/n,3);
  }break;
 case 8:
  for(let x=-450;x<450;x+=4){
   const q=t+x/90,h=(405+56*A*sin(q)+23*A*cos(q*2.4))/n;
   for(let j=1;j<=n;j++)for(let k=-6;k<=6;k++){
    const u=exp(-k*k/10)*(.72+.24*cos(q*3+j)+.04*sin(q*55));
    g.fillStyle=pickInk("声紋",ink(u));g.fillRect(x,234-j*h+k*3,4,3.2);
   }
  }break;
 case 9:
  g.beginPath();
  for(let k=0;k<=n*260;k++){
   const u=k/(n*260),a=T*k/260+t,r=48+181*u+4*A*sin(a*27-t*27)*cos(a*5-t*5);
   g.lineTo(r*cos(a),r*sin(a));
  }
  line(pickInk("音溝",C[2]),1.3);dot(0,0,30,pickInk("回転軸",C[0]));dot(0,0,6,pickInk("回転軸",C[3]));
  {const x=138+4*A*sin(-t*27)*cos(-t*5);
   g.beginPath();g.moveTo(340,-190);g.lineTo(280,-32);g.lineTo(x,0);line(pickInk("針",C[1]),7);dot(x,0,7,pickInk("針",C[3]))}
  break;
 case 10:
  for(let j=0;j<480;j++){
   const a=T*j/480,h=.5+.28*cos(a*n-t)+.22*sin(3*n*a+2*t);
   const r=105-42*A*h,R=132+86*A*h;
   g.beginPath();g.moveTo(r*cos(a),r*sin(a));g.lineTo(R*cos(a),R*sin(a));line(pickInk("音冠",ink(.24+.76*h)),1.5);
   dot((R+9)*cos(a),(R+9)*sin(a),1.5,pickInk("光点",C[3]));
  }break;
 case 11:
  for(let j=0;j<n;j++){
   const u=(j+t*2%1)/n,s=.04+u*u;
   g.beginPath();
   for(let k=0;k<=360;k++){
    const a=T*k/360,r=s*(1+A*(.09*sin(7*a+t-8*u)+.04*cos(19*a-t)));
    g.lineTo(425*r*cos(a)+52*sin(t+u*4),235*r*sin(a));
   }
   line(pickInk("反響線",ink(.25+.75*u)),1+2*u,min(1,(1-u)*9,u*18));
  }break;
 }
 g.restore();
}
