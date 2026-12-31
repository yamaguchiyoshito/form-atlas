// Reconstruct each scene from a virtual clock for deterministic thumbnails and exports.
const railRows=[
 ['Viaduct Sunset','夕陽の高架線','山並みを背にした高架線を、窓に光をともした列車が渡ります。','編成を長くして窓の連なりと橋脚の間隔を比べてください。','車両数',7,2,12,1],
 ['Orbital Lines','環状線の交点','傾きの違う楕円の路線を重ね、複数の列車を逆方向に走らせます。','路線を減らすと、一本の環を走る光を追えます。','路線数',5,2,9,0],
 ['Time Distance','交差する運行ダイヤ','横軸に時間、縦軸に駅を置き、上下線の移動と停車を折れ線で描きます。','中央の縦線が現在です。水平な部分で光点が駅にとどまります。','駅の数',9,4,15,10],
 ['Tunnel Run','トンネルの消失点','坑口の輪と天井灯を手前に広げ、線路の奥へ進む感覚を作ります。','照明の間隔が奥ほど詰まって見える様子を観察してください。','照明の区間数',15,6,28,20],
 ['Freight Yard','貨物の操車場','一本の引き込み線から扇状に分かれる線路に貨車を送り込みます。','線路を増やし、貨車が分岐する位置を追ってください。','留置線の数',9,3,15,9],
 ['Snow Window','雪原の車窓','遠い山、近くの針葉樹、雪片を別々の速さで流します。','雪を減らすと窓の奥の景色の速度差が際立ちます。','雪の数',270,30,680,10],
 ['Crossing Lights','踏切の明滅','警報灯が交互に点滅する踏切で、遮断棒の奥を列車が横切ります。','車両数を変えて、列車が通り過ぎてから棒が上がるまでを見てください。','車両数',8,2,13,8],
 ['Mountain Loop','山腹のループ線','立体的な螺旋を斜め上から眺め、列車が周回しながら高度を変える様子を描きます。','巻き数を変え、一周あたりの高低差を比べてください。','巻き数',3,2,5,3],
 ['Switchback','折り返しの登坂','斜面の端に着くたびに進行方向を反転し、短い線路をつないで登ります。','折り返しを増やすと、一段の傾斜が緩やかになります。','斜面の段数',5,2,8,12],
 ['Platform Tide','ホームの人波','列車の到着に合わせ、乗客を表す粒が出口へ広がり、次の粒が扉に集まります。','人数を増やして扉の前に流れが集中する様子を見てください。','乗客数',420,60,900,16],
 ['Sleeper Lights','寝台列車の窓','夜の車体に並ぶ窓から、カーテンや人影を透かして室内の明かりが流れます。','窓を増やすと、明暗の繰り返しが細かくなります。','一段の窓数',9,4,16,17],
 ['Braided Rail','編み込まれる軌道','位相の異なる曲線の上を光の列が走り、交差点で軌道が編み目を作ります。','路線を増やし、曲線が密になる場所と光の重なりを比べてください。','軌道数',8,3,16,19]
];
export const study_rail={
 title:'鉄道と路線の動き',
 studies:railRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['光の強さ％',100,35,155]],
  draw:scene=>railFrame(id,scene)
 }))
};
function railFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,light],palette:C,d3}){
 const {PI,cos,sin,abs,min,max,floor,pow}=Math,T=2*PI,L=light/100;
 let z=seed;
 const rand=()=> (z=Math.imul(z,1664525)+1013904223>>>0)/4294967296;
 const frac=x=>x-floor(x),clip=x=>max(0,min(1,x)),ease=x=>clip(x)**2*(3-2*clip(x));
 const phase=rand(),t=frame*speed/4000+phase*3;
 const dark='#060b19',ramp=d3.interpolateRgbBasis([dark,...C]);
 const hues=Array.from({length:101},(_,i)=>ramp(i/100)),ink=x=>hues[Math.round(100*clip(x))];
 function rect(x,y,a,b,c,alpha=1){g.globalAlpha=clip(alpha);g.fillStyle=c;g.fillRect(x,y,a,b)}
 function dot(x,y,r,c,a=1){g.globalAlpha=clip(a);g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,T);g.fill()}
 function lamp(x,y,r,c=C[3]){
  dot(x,y,r*3,c,.08*L);dot(x,y,r*1.7,c,.23*L);dot(x,y,r,c,L);
 }
 function path(steps,pos,c,w=1,a=1){
  g.beginPath();for(let k=0;k<=steps;k++)g.lineTo(...pos(k/steps));
  g.strokeStyle=c;g.lineWidth=w;g.globalAlpha=clip(a);g.stroke();
 }
 function line(x,y,X,Y,c,w,a){path(1,u=>[x+(X-x)*u,y+(Y-y)*u],c,w,a)}
 function sky(){
  const bg=g.createLinearGradient(0,0,0,540);
  [0,.4,.62,1].forEach((u,j)=>bg.addColorStop(u,ink([.18,.62,.89,.36][j])));
  rect(0,0,900,540,pickInk("空",bg));
 }
 function mountain(y,drift,c){
  g.beginPath();g.moveTo(0,540);
  for(let x=0;x<=900;x+=3){
   const p=phase*8+(x+drift)*.01;
   g.lineTo(x,y+35*sin(p)+16*cos(p*2.1)+5*sin(p*6)+3*sin(p*17));
  }
  g.lineTo(900,540);g.globalAlpha=1;g.fillStyle=c;g.fill();
 }
 function train(x,y,width,count){
  const h=width*.38;
  for(let j=0;j<count;j++){
   const X=x-j*width;
   rect(X,y-h,width-3,h,pickInk("車体",dark));rect(X,y-h,width-3,3,pickInk("車体の帯",C[1]));
   rect(X,y-h*.19,width-3,h*.09,pickInk("車体の帯",C[2]),.65);
   for(let k=0;k<7;k++)rect(X+width*(.04+.13*k),y-h*.77,width*.092,h*.35,pickInk("窓",C[3]),L*(.72+.27*sin(j*7+k+t)));
   for(const u of [.18,.79])dot(X+u*width,y,h*.095,pickInk("車体",dark));
  }
  lamp(x+width-4,y-h*.3,width*.032,pickInk("前照灯",C[3]));
 }
 g.save();g.lineCap='round';g.lineJoin='round';rect(0,0,900,540,pickInk("地色",dark));
 switch(id){
 case 0:
  sky();dot(621,233,118,pickInk("太陽",C[3]),L);dot(621,233,139,pickInk("太陽",C[3]),.1*L);
  for(let j=0;j<4;j++)mountain(330+j*59,j*352,pickInk("山並み",ink(.44-.135*j)));
  for(let i=0;i<8;i++){
   const x=i*131+14;
   rect(x,314,16,226,pickInk("高架",dark));line(x,366,x+53,319,pickInk("高架",dark),8);line(x,366,x-53,319,pickInk("高架",dark),8);
   line(x,308,x,223,pickInk("高架",dark),3);line(x,223,x+131,223,pickInk("高架",dark),1.5);
  }
  rect(0,309,900,13,pickInk("高架",dark));train(frac(t*.093+.34)*(990+85*n)-90,307,85,n);break;
 case 1:
  for(let j=0;j<n;j++){
   const p=j*PI/n,route=u=>[450+331*cos(u)*cos(p)-147*sin(u)*sin(p),270+190*cos(u)*sin(p)+128*sin(u)*cos(p)];
   const c=ink(.32+.65*j/(n-1));
   path(240,u=>route(T*u),pickInk("路線",c),4,.74);
   for(let k=0;k<12;k++)dot(...route(k*T/12),4,pickInk("駅",dark));
   for(let k=0;k<3;k++){
    const a=(j%2?-1:1)*(t*.59+k*T/3+j);
    path(10,q=>route(a+q*.16),pickInk("列車",C[3]),6,L);lamp(...route(a),4,pickInk("列車",c));
   }
  }break;
 case 2:{
  for(let j=0;j<n;j++)line(40,54+j*432/(n-1),860,54+j*432/(n-1),pickInk("目盛り",C[1]),1,.6);
  for(let k=0;k<=20;k++)line(40+41*k,54,40+41*k,486,pickInk("目盛り",C[1]),1,.22);
  const station=u=>floor(u)+clip(frac(u)*1.34);
  for(let j=0;j<2;j++)for(let k=-5;k<=4;k++){
   const x=450+126*(k-frac(t*.8))+(j?41:0),d=510+j*21;
   const y=u=>54+432*(j?1-u:u),c=C[1+j];
   for(let a=0;a<n-1;a++){
    const X=x+a*d/(n-1),Y=y((a+1)/(n-1)),mid=X+d/(n-1)/1.34;
    line(X,y(a/(n-1)),mid,Y,pickInk("運行線",c),2.2);line(mid,Y,X+d/(n-1),Y,pickInk("運行線",c),2.2);
   }
   const u=(450-x)/d;if(u>=0&&u<=1)lamp(450,y(station(u*(n-1))/(n-1)),5,pickInk("現在",C[3]));
  }
  line(450,29,450,511,pickInk("現在",C[3]),1.5);break;
 }
 case 3:{
  const center=450+60*sin(.8*t);
  for(let j=0;j<n;j++){
   const q=(j+frac(t*3))/n,r=21+650*pow(q,3),x=center+(450-center)*q;
   g.beginPath();g.arc(x,281,r,0,T);g.strokeStyle=pickInk("トンネル",ink(.2+.55*q));g.globalAlpha=1;g.lineWidth=1+6*q;g.stroke();
   lamp(x,281-r,1+11*q,pickInk("照明",C[3]));
   line(x-.59*r,281+.66*r,x+.59*r,281+.66*r,pickInk("レール",C[1]),1+4*q);
  }
  for(const side of [-1,1])line(center,281,450+side*185,540,pickInk("レール",C[3]),3,L);
  dot(center,281,20,pickInk("照明",dark));break;
 }
 case 4:
  for(let j=0;j<n;j++){
   const y=62+416*j/(n-1),pos=u=>[42+815*u,270+(y-270)*ease((u-.12)/.43)];
   path(100,pos,pickInk("線路",ink(.24+.38*j/n)),3);
   for(let k=0;k<7;k++){
    const u=frac(.13*t+j/n)-k*.04;
    if(u<0)continue;
    const [x,Y]=pos(u),[X,B]=pos(u+.026);
    line(x,Y,X,B,pickInk("貨車",k===0?C[3]:C[j%3]),10,.96);
    if(!k)lamp(X,B,4,pickInk("灯り",C[3]));
   }
  }break;
 case 5:
  sky();dot(650,126,61,pickInk("太陽",C[3]),.93*L);
  for(let i=0;i<3;i++)mountain(245+i*48,t*(8+18*i)+300*i,pickInk("山並み",ink(.51+.17*i)));
  for(let i=0;i<39;i++){
   const x=frac(rand()-.18*t)*1120-110,h=rand()*153+70;
   for(let j=0;j<3;j++){
    const y=449-h+j*h*.2,b=h*(.12+.04*j);
    g.beginPath();g.moveTo(x,y);g.lineTo(x-b,y+.54*h);g.lineTo(x+b,y+.54*h);g.fillStyle=pickInk("雪景色",C[0]);g.fill();
   }
  }
  for(let i=0;i<n;i++)dot(frac(rand()-t*.24)*900,frac(rand()+t*.19)*540,rand()*2.3+.8,pickInk("雪",C[3]),.89*L);
  rect(0,475,900,65,pickInk("車窓",dark));rect(145,0,19,480,pickInk("車窓",dark));rect(730,0,19,480,pickInk("車窓",dark));break;
 case 6:{
  const u=frac(t*.122+.23),a=1.4*(1-ease(u*6)+ease((u-.84)*6));
  sky();mountain(329,0,pickInk("山並み",C[0]));rect(0,366,900,174,pickInk("踏切",dark));
  train((u-.18)/.64*(900+145*n)-145,362,145,n);
  rect(149,98,21,379,pickInk("踏切",dark));
  for(const d of [-1,1]){
   line(111,78+d*28,207,78-d*28,pickInk("踏切",dark),16);
   const x=159+d*37;
   dot(x,166,34,pickInk("踏切",dark));lamp(x,166,22,pickInk("警告灯",sin(t*9)*d>0?C[2]:C[0]));
  }
  for(let j=0;j<20;j++)line(159+j*32*cos(a),442-j*32*sin(a),159+(j+1)*32*cos(a),442-(j+1)*32*sin(a),pickInk("遮断機",j%2?C[0]:C[3]),16);
  break;
 }
 case 7:{
  const pos=u=>[450+(203+151*u)*cos(T*n*u+phase),86+367*u+53*sin(T*n*u+phase)];
  for(let j=0;j<130;j++){
   const [x,y]=pos(j/130);line(x,y,x,y+49,pickInk("軌道",C[1]),1,.36);
  }
  path(750,pos,pickInk("軌道",C[1]),7);path(750,pos,pickInk("列車",C[3]),1.6);
  for(let j=0;j<4;j++)for(let k=0;k<13;k++){
   const u=frac(t*.06+j/4-k*.0019);
   dot(...pos(u),6,pickInk("駅",C[2]));if(!k)lamp(...pos(u),7,pickInk("列車",C[3]));
  }break;
 }
 case 8:{
  sky();for(let j=0;j<6;j++)mountain(120+90*j,j*420,pickInk("山並み",ink(.48-.08*j)));
  for(let j=0;j<n;j++){
   const x=j%2?779:121,y=482-411*j/n;
   line(x,y,900-x,y-411/n,pickInk("線路",dark),10);line(x,y,900-x,y-411/n,pickInk("線路",C[2]),1.8);
   lamp(x,y,4,pickInk("ライト",C[3]));
  }
  for(let j=0;j<7;j++){
   const u=frac(t*.38/n+.36)*n-j*.043;
   if(u<0||u>n)continue;
   const x=121+658*(floor(u)%2?1-frac(u):frac(u));
   const y=482-u*411/n;
   rect(x-13,y-17,26,16,pickInk("車体",C[0]));rect(x-10,y-15,19,9,pickInk("車体",C[3]),L);if(!j)lamp(x,y-10,5,pickInk("灯り",C[3]));
  }
  break;
 }
 case 9:{
  const u=frac(t*.114+.31);
  rect(40,175,820,277,pickInk("ホーム",ink(.16)));rect(40,185,820,5,pickInk("ホーム",C[2]));
  train(747-1150*(1-ease(u/.18))+1150*ease((u-.82)/.18),156,105,7);
  for(let i=0;i<n;i++){
   const d=rand(),door=154+105*floor(7*rand())+rand()*20,x=57+780*rand();
   const p=i%2?ease((u-.18-d*.09)/.44):1-ease((u-.39-d*.13)/.32);
   if(p===0)continue;
   dot(door+(x-door)*p,159+278*p+12*sin(d*T+t*1.8),2+2*d,pickInk("人",i%2?C[3]:C[2]),L*(.55+.4*d));
  }break;
 }
 case 10:
  for(let j=0;j<3;j++){
   const pitch=900/n;
   rect(0,60+154*j,900,6,pickInk("車窓",C[1]));
   for(let i=0;i<=n;i++){
    const x=(i-frac(t*.96))*pitch,y=83+j*154,k=(i+floor(t*.96)+j*23)%79;
    const c=ink(.68+.29*cos(k*7+phase));
    rect(x,y,pitch*.83,93,pickInk("車窓",c),L);rect(x,y,pitch*(.15+.12*sin(k)),93,pickInk("車窓",C[0]));
    if(k%3){dot(x+pitch*.46,y+52,13,pickInk("車内灯",dark));rect(x+pitch*.46-15,y+64,30,29,pickInk("窓枠",dark))}
    rect(x,y+25,pitch*.83,3,pickInk("窓枠",dark));
   }
  }break;
 case 11:
  for(let j=0;j<n;j++){
   const pos=u=>[900*u,270+154*sin(T*u+j*T/n)+58*cos(3*T*u-j*T/n+t*.43)];
   const c=ink(.31+.68*j/n);
   path(275,pos,pickInk("路線",dark),11);path(275,pos,pickInk("車両",c),3);
   for(let k=0;k<3;k++){
    const u=frac(t*.097+k/3+j*.07);
    for(let h=0;h<10;h++)dot(...pos(frac(u-h*.006)),3.4,pickInk("駅",c));
    lamp(...pos(u),5,pickInk("光点",C[3]));
   }
  }break;
 }
 g.restore();
}
