// Street-level vignettes drawn entirely from paths. No fonts or external images.
const shopRows=[
 ['Spin Cycle','コインランドリーの回転窓','丸い窓の内側で布が持ち上がり、ほどけながら落ちます。','窓を増やし、隣り合うドラムで回転方向を比べてください。','横の台数',4,2,6,10],
 ['Drink Lights','自販機の光の棚','瓶と缶が並ぶ棚の下で、選択ボタンの光が順に移ります。','列を増やし、光の間隔が狭くなる様子を見てください。','一段の本数',8,4,12,2],
 ['Barber Pole','理髪店の三色灯','筒の中で斜めの帯が回り、上へ流れ続けるように見えます。','帯の幅を広げて筒の端での曲がりを見てください。','縞の幅',37,16,68,6],
 ['Coffee Sign','喫茶店のネオン','窓に浮かぶカップの輪郭に沿って光が走り、湯気の線が揺れます。','湯気を減らして、一本の線が曲がる様子を見てください。','湯気の本数',3,1,6,15],
 ['Bath Curtain','銭湯ののれん','短冊状の布が風でめくれ、切れ目から明かりが漏れます。','布の枚数を変えて中央の湯気の印が分かれる様子を見てください。','布の枚数',5,3,9,4],
 ['Marquee','映画館の電球飾り','入口を縁取る電球の列を、明るい光の束が一周します。','光の束を一つにして四隅を曲がる瞬間を追ってください。','光の束の数',5,1,12,19],
 ['Book Spines','古書店の背表紙','高さの違う本が並ぶ棚を、窓に映った光が斜めに横切ります。','本を減らし、背表紙の飾りと光の境目を見てください。','一段の冊数',29,12,48,17],
 ['Vinyl Window','レコード店の試聴台','回る盤の細い溝が光を返し、針がわずかに揺れます。','溝を増やして反射の扇が細かく分かれる様子を見てください。','溝の数',36,10,72,23],
 ['Noodle Stall','夜鳴きそばの湯気','屋台の丼から湯気が立ち、軒先の提灯が揺れます。','湯気を増やして、上に行くほど線がほどける様子を見てください。','湯気の筋',17,4,32,1],
 ['Fish Window','金魚屋の水槽','ガラスの向こうで金魚の尾が波打ち、細かな泡が立ち上ります。','金魚を減らし、手前と奥の泳ぐ速さを比べてください。','金魚の数',7,3,14,14],
 ['Closing Time','閉店のシャッター','端の店から順番にシャッターが下り、足元の明かりが細くなります。','店舗を増やして、開閉の波を見てください。','店舗数',7,3,11,12],
 ['Lantern Alley','提灯が続く横丁','軒先の提灯が奥へ連なり、手前から順に風で傾きます。','提灯を増やして、奥ほど間隔が詰まる様子を見てください。','片側の提灯数',9,4,15,6]
];
export const study_shopfronts={
 title:'深夜の商店街',
 studies:shopRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['明かりの強さ％',100,35,160]],
  draw:scene=>shopFrame(id,scene)
 }))
};
function shopFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,intensity],palette:C,d3}){
 const {PI,cos,sin,abs,min,max,sqrt,floor}=Math,T=2*PI,t=frame*speed/4000+seed*.093,L=intensity/100;
 const frac=x=>x-floor(x),rand=i=>frac(sin(132*i+seed)*527.73),clip=x=>max(0,min(1,x));
 const [a,b,c,d]=C,ink='#080a16',ivory='#fff1c8';
 const ramp=d3.interpolateRgbBasis([ink,a,b,c,d,ivory]);
 const tones=Array.from({length:101},(_,i)=>ramp(i/100)),tone=x=>tones[Math.round(100*clip(x))];
 function box(x,y,w,h,k,o=1){g.fillStyle=k;g.globalAlpha=clip(o);g.fillRect(x,y,w,h)}
 function fill(k,o=1){g.fillStyle=k;g.globalAlpha=clip(o);g.fill()}
 function pen(k,w=2,o=1){g.strokeStyle=k;g.lineWidth=w;g.globalAlpha=clip(o);g.stroke()}
 function oval(x,y,w,h,k,o=1,r=0){g.beginPath();g.ellipse(x,y,w,h,r,0,T);fill(k,o)}
 function dot(x,y,r,k,o=1){oval(x,y,r,r,k,o)}
 function ring(x,y,r,k,w=2,o=1){g.beginPath();g.arc(x,y,r,0,T);pen(k,w,o)}
 function path(m,fn){g.beginPath();for(let i=0;i<=m;i++)g.lineTo(...fn(i/m))}
 function line(x,y,X,Y,k,w=2,o=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);pen(k,w,o)}
 function shape(points,k,o=1){g.beginPath();for(const p of points)g.lineTo(...p);g.closePath();fill(k,o)}
 function at(x,y,p,fn){g.save();g.translate(x,y);g.rotate(p);fn();g.restore()}
 function glow(x,y,r,k,o){
  const h=g.createRadialGradient(x,y,0,x,y,r);h.addColorStop(0,k);h.addColorStop(1,'transparent');dot(x,y,r,h,o*L)
 }
 function bulb(x,y,r,k=d,o=1){glow(x,y,r*5,k,.62*o);dot(x,y,r,k,o*L);dot(x,y,r*.54,ivory,o*L)}
 function tube(fn,k=d,w=5){
  path(72,fn);pen(k,w*4,.09*L);pen(k,w*2,.29*L);pen(k,w,.85*L);pen(ivory,w*.4,L)
 }
 function lantern(x,y,r,p){
  at(x,y,p,()=>{
   line(0,0,0,r*.8,pickInk("留め具",c),r*.06);g.translate(0,r*2);
   glow(0,0,2.8*r,pickInk("提灯の光",b),.78);
   oval(0,0,r,r*1.32,pickInk("提灯",c),.7*L);oval(0,0,r*.69,r*1.25,pickInk("提灯",d),.73*L);
   for(let i=-6;i<=6;i++){
    const w=r*sqrt(1-(i/7)**2);
    line(-w,i*r*.19,w,i*r*.19,pickInk("提灯の骨",a),r*.033,.66)
   }
   for(const s of [-1,1])box(-r*.54,r*(1.25*s-.1),1.08*r,.2*r,pickInk("留め具",ink));
   oval(-r*.34,-r*.26,r*.12,r*.67,pickInk("提灯の反射",ivory),.52*L)
  })
 }
 g.save();g.translate(450,270);g.lineJoin='round';g.lineCap='round';
 box(-450,-270,900,540,pickInk("夜空",ink));glow(0,-130,560,pickInk("背景光",tone(.4)),.55);
 for(let j=0;j<105;j++)dot(894*rand(j)-447,530*rand(j+131)-265,.7+rand(j+42),pickInk("光点",c),.18);
 switch(id){
 case 0:{
  const w=792/n,h=min(226,w*1.16),r=min(89,w*.39);
  for(let j=0;j<n*2;j++)at((j%n-(n-1)/2)*w,(floor(j/n)-.5)*h,0,()=>{
   box(-w*.49,-h*.49,w*.98,h*.98,pickInk("洗濯機",tone(.32)));box(-w*.47,-h*.47,w*.94,h*.94,pickInk("洗濯機",a));
   box(-w*.39,-h*.43,w*.29,8,pickInk("表示灯",d),L*.86);bulb(w*.37,-h*.41,3,pickInk("表示灯",c));
   g.translate(0,12);dot(0,0,r,pickInk("窓",ink));ring(0,0,r,pickInk("窓枠",c),5);ring(0,0,r*.91,pickInk("窓枠",b),2);
   g.save();g.beginPath();g.arc(0,0,.86*r,0,T);g.clip();
   for(let i=0;i<6;i++){
    const p=(j%2?1:-1)*t*(1.45+rand(j))+i*2.4+j;
    oval(.45*r*cos(p),r*(.39*sin(p)+.2),.65*r,.33*r,pickInk("洗濯物",C[i%4]),.8,p*.97)
   }
   g.restore();oval(-r*.39,-r*.4,r*.33,r*.106,pickInk("反射",ivory),.44*L,-.6)
  });break}
 case 1:{
  box(-255,-249,510,502,pickInk("自販機",b));box(-242,-230,484,335,pickInk("棚の奥",ink));
  for(let j=0;j<3;j++){
   const y=j*108-151,w=456/n;
   box(-228,y-68,456,74,pickInk("棚の照明",c),.56*L);
   for(let i=0;i<n;i++){
    const x=(i+.5)*w-228,k=C[(i+j)%4],r=min(16,w*.34),q=.5+.5*cos(T*i/n-t*2+j);
    box(x-r,y-41,2*r,43,pickInk("商品",k));box(x-r*.44,y-56,r*.88,22,pickInk("商品",k));
    if((i+j)%3===1)box(x-r,y-52,r*2,16,pickInk("商品",k));
    line(x-r*.48,y-52,x+r*.48,y-52,pickInk("飲み口",d),5);
    box(x-r,y-32,r*2,16,pickInk("ラベル",ivory),.75);dot(x,y-24,5,pickInk("ラベル",a));line(x-r*.59,y-38,x-r*.59,y-4,pickInk("反射",ivory),2,.57);
    bulb(x,y+17,5,pickInk("選択ボタン",d),.16+.84*q**6)
   }
  }
  box(-175,168,268,54,pickInk("取出口",ink));box(-168,173,254,32,pickInk("取出口",a));box(130,127,81,81,pickInk("投入口",ink));
  line(150,146,190,146,pickInk("投入口",d),4);bulb(170,182,7,pickInk("表示灯",d));break}
 case 2:{
  for(let i=-4;i<=4;i++){box(i*116-54,-164,107,335,pickInk("窓",a),.48);box(i*116-45,-129,89,238,pickInk("窓",b),.22)}
  glow(0,0,314,pickInk("光",c),.63);
  for(const s of [-1,1])dot(0,161*s,74,pickInk("電球",d),.65*L);
  g.save();g.beginPath();g.rect(-77,-166,154,332);g.clip();
  for(let j=-3;j<13;j++){
   const y=(j-frac(t*.6))*3*n-248;
   if(y>260||y+3*n< -260)continue;
   for(let k=0;k<3;k++)for(let x=-77;x<77;x+=2){
    const Y=y+k*n+58*Math.asin(x/77);box(x,Y,2.2,n+1,pickInk("縞",[c,ivory,b][k]),.85*L)
   }
  }
  box(-56,-166,15,332,pickInk("ガラスの反射",ivory),.4);box(47,-166,30,332,pickInk("ガラスの反射",ink),.32);g.restore();
  for(const s of [-1,1]){box(-89,170*s-16,178,32,pickInk("上下の枠",a));line(-87,s*158,87,s*158,pickInk("上下の枠",c),4)}
  break}
 case 3:{
  for(let i=-5;i<=5;i++)box(i*88-37,-218,71,436,pickInk("外壁",b),.09);
  glow(0,0,274,pickInk("光",b),.4);
  tube(u=>[133*cos(PI*u),5+123*sin(PI*u)],pickInk("カップ",d));
  tube(u=>[133*cos(T*u),5+19*sin(T*u)],pickInk("カップ",d));
  tube(u=>[135+63*sin(PI*u),4+77*u],pickInk("持ち手",c));
  tube(u=>[190*cos(T*u),136+18*sin(T*u)],pickInk("受け皿",c));
  for(let j=0;j<n;j++)tube(u=>[(j-(n-1)/2)*37+13*sin(7*u-2*t+j),-41-116*u],pickInk("湯気",d),4);
  bulb(133*cos(t*2),5+19*sin(t*2),7,pickInk("電球",d));break}
 case 4:{
  for(let j=-12;j<=12;j++)box(j*30-14,-193,26,413,pickInk("桟",j%3?b:c),.7*L);
  line(-410,-194,410,-194,pickInk("のれん棒",d),9);
  const w=732/n;
  for(let i=0;i<n;i++){
   const x=-366+i*w,dx=26*sin(t*1.7-i*.85),y=139+13*cos(t+i);
   g.save();g.beginPath();g.moveTo(x,-201);g.lineTo(x+w-3,-201);g.lineTo(x+w-3+dx,y);g.lineTo(x+dx,y);g.closePath();fill(pickInk("のれん",tone(.24+.09*cos(t+i))));g.clip();
   g.translate(dx*.57,-26);
   g.beginPath();g.ellipse(0,40,116,36,0,0,T);pen(pickInk("温泉マーク",d),10,L);
   for(let k=-1;k<=1;k++){path(40,u=>[k*50+10*sin(T*u),-96+121*u]);pen(pickInk("温泉マーク",d),10,L)}
   ring(0,0,145,pickInk("外周の輪",c),4);g.restore()
  }break}
 case 5:{
  box(-335,-92,670,292,pickInk("入り口",a));
  for(let i=-2;i<=2;i++){box(i*118-54,-89,108,287,pickInk("入り口",b),.58);box(i*118-46,-58,92,185,pickInk("ガラス",c),.48*L);line(i*118-20,96,i*118+20,96,pickInk("取っ手",d),3)}
  box(-389,-218,778,152,pickInk("看板",b));box(-344,-171,688,58,pickInk("看板の地",ink));
  for(let i=-4;i<=4;i++)shape([[i*69-19,-142],[i*69,-162],[i*69+19,-142],[i*69,-122]],pickInk("看板の模様",d),L*.82);
  for(let j=0;j<2;j++){
   const w=749-j*33,h=129-j*33;
   for(let i=0;i<88;i++){
    const s=i<44?1:-1,m=i%44;
    bulb(s*(m<38?w*(m/38-.5):w/2),-142+s*(m<38?-h/2:h*((m-38)/6-.5)),5,pickInk("電球",d),.18+.82*(.5+.5*cos(i*T*n/88-t*4+j))**3)
   }
  }break}
 case 6:{
  for(let j=0;j<4;j++){
   const y=j*116-122,w=748/n;
   box(-390,y,780,12,pickInk("棚",b));
   for(let i=0;i<n;i++){
    const x=i*w-374,h=52+50*rand(j*n+i),k=tone(.25+.61*rand(93*i+j));
    box(x,y-h,w-2,h,pickInk("背表紙",k));box(x+2,y-h+4,w-6,4,pickInk("背の帯",ivory),.58);
    for(let m=0;m<4;m++)line(x+w*.42,y-h+16+m*6,x+w*.55,y-h+16+m*6,pickInk("書名",ivory),2,.83);
    box(x+2,y-16,w-6,6,pickInk("背の帯",ink),.56)
   }
  }
  for(const s of [-1,1])box(380*s-8,-236,16,476,pickInk("棚",b));
  const x=409*sin(.61*t);
  for(let j=0;j<2;j++)shape([[x+99+82*j,-240],[x+155+82*j,-240],[x-50+82*j,242],[x-106+82*j,242]],pickInk("ガラスの反射",ivory),.16*L);
  break}
 case 7:{
  box(-341,-228,682,456,pickInk("試聴台",a));box(-332,-219,664,438,pickInk("試聴台",tone(.28)));
  at(-81,0,t*1.9,()=>{
   dot(0,0,204,pickInk("レコード",ink));ring(0,0,202,pickInk("縁",c),4);
   for(let i=0;i<n;i++)ring(0,0,77+117*i/n,pickInk("音溝",b),1,.68);
   for(let j=0;j<2;j++)at(0,0,j*PI+.13*sin(t),()=>{
    for(let i=-12;i<=12;i++)line(78,1.8*i,185,4*i,pickInk("光沢",d),4,L*.28*(1-abs(i)/13))
   });
   dot(0,0,69,pickInk("ラベル",c));dot(0,0,39,pickInk("ラベル",b));dot(0,0,8,pickInk("中心",ink));dot(0,-51,7,pickInk("目印",d))
  });
  at(227,-136,.47+.07*sin(t*.7),()=>{
   line(0,0,0,197,pickInk("アームの支え",ink),19);line(0,0,0,197,pickInk("アーム",d),7);line(0,197,-41,231,pickInk("アーム",d),8);box(-61,218,35,31,pickInk("アーム",b));
   dot(0,0,43,pickInk("アームの支え",a));ring(0,0,35,pickInk("アームの支え",c),4);dot(0,0,14,pickInk("アームの支え",d))
  });
  bulb(284,172,8,pickInk("表示灯",d));break}
 case 8:{
  box(-450,134,900,21,pickInk("屋台",b));box(-450,155,900,115,pickInk("屋台",a));
  for(let i=-3;i<=3;i++)box(i*127-61,-270,122,86+9*cos(i+t),pickInk("のれん",b));
  for(const s of [-1,1])lantern(s*279,-208,62,.16*sin(t+s));
  for(let j=0;j<n;j++){
   const x=157*(rand(j)-.5);
   path(45,u=>[x+u*(32*sin(u*9-t*2+j*.37)+41*cos(t+u*2)),36-u*(143+58*rand(j+8))]);pen(pickInk("湯気",d),2+3*rand(j),.18*L)
  }
  g.beginPath();g.moveTo(-145,29);g.quadraticCurveTo(-121,126,0,126);g.quadraticCurveTo(121,126,145,29);g.closePath();fill(pickInk("器",c));
  oval(0,29,145,29,pickInk("器",d));oval(0,29,133,22,pickInk("汁",b));box(-60,119,120,15,pickInk("器",c));
  for(let i=0;i<2;i++)line(-75,32+i*5,163,-8+i*13,pickInk("箸",ivory),5);
  break}
 case 9:{
  box(-378,-196,756,406,pickInk("水槽",tone(.29)));g.save();g.beginPath();g.rect(-378,-196,756,406);g.clip();
  for(let i=0;i<68;i++){
   const y=412*(.5-frac(rand(i)+t*(.12+.09*rand(i+6))));
   ring(243+42*sin(i)+14*cos(y*.02+i),y,1+5*rand(4*i),pickInk("気泡",d),1,.58*L)
  }
  for(let j=0;j<n;j++){
   const s=j%2?1:-1,u=frac(.52+rand(5+j)+t*(.051+.036*rand(j))),r=.52+.5*j/n;
   at((991*u-495)*s,139*sin(j*8.6+seed)+17*cos(j+t),.12*sin(t+j),()=>{
    g.scale(s*r,r);
    const w=24*sin(t*4+j),k=C[1+j%3];
    shape([[-31,0],[-102,w-41],[-85,w],[-102,w+41]],pickInk("金魚",k),.76);
    oval(0,0,58,34,pickInk("金魚",k));oval(-7,15,21,9,pickInk("ひれ",ivory),.49,.45);dot(34,-6,8,pickInk("目",ink));dot(36,-8,3,pickInk("目",d))
   })
  }
  for(let i=0;i<4;i++){path(110,u=>[760*u-380,-179+i*4+6*sin(16*u+t+i)]);pen(pickInk("水面の線",c),2,.58*L)}
  g.restore();box(-398,-222,796,23,pickInk("枠",b));box(-398,210,796,19,pickInk("枠",b));
  for(const s of [-1,1])box(387*s-9,-204,18,417,pickInk("枠",a));break}
 case 10:{
  const w=842/n;
  for(let j=0;j<n;j++){
   const x=j*w-421,f=.5+.5*cos(t*1.31-j*T/n),y=168-321*f;
   box(x,-161,w-6,333,pickInk("店内の灯り",c),.77*L);box(x+w*.42,-161,w*.08,333,pickInk("桟",a));
   box(x,-170,w-6,170+y,pickInk("シャッター",tone(.26)));
   for(let h=y;h>-161;h-=11)line(x,h,x+w-6,h,pickInk("横の筋",b),2);
   box(x,y,w-6,5,pickInk("下端",d));box(x,-207,w-6,35,pickInk("収納箱",b));
   box(x,178,w-6,82,pickInk("反射",c),L*f*.29);line(x,178,x+w-6,178,pickInk("足元の光",d),4,L*f)
  }break}
 case 11:{
  for(const s of [-1,1]){
   shape([[s*37,13],[s*450,-270],[s*450,242],[s*37,71]],pickInk("路地の壁",a));
   for(let j=0;j<24;j++){
    const x=42+j*18;
    box(s*x-3,33-x*.42,6,x*.84,pickInk("柱",ink));
    line(s*x,40+x*.44,s*(x+18),40+x*.44,pickInk("路面の反射",c),2,.31*L)
   }
   line(s*40,2,s*433,-249,pickInk("電線",c),3);
   for(let i=n-1;i>=0;i--){
    const f=1/(1+i*5/n),r=70*f;
    lantern(s*354*f,22-224*f,r,.17*sin(t*1.74-i*.63+s));
    for(let j=0;j<13;j++){
     const x=s*354*f+17*sin(i+j+t),y=62+f*(142+8*j);
     line(x-r*.49,y,x+r*.49,y,pickInk("路面の反射",d),2,.29*L)
    }
   }
  }break}
 }
 g.restore()
}
