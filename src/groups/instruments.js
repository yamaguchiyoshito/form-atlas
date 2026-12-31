// Silent studies of instrument mechanisms. All motion is sampled from the frame.
const instrumentRows=[
 ['Harp Sweep','ハープの弦を渡る光','斜めに並ぶ弦が端から順に弾かれ、揺れが小さくなります。','弦を減らし、弦の中央と端の振れ幅を比べてください。','弦の本数',29,9,48,10],
 ['Kick Cone','スピーカーの鼓動','振動板が前後し、外側の輪に振動が伝わります。','輪を増やして外周に向かう波を見てください。','波紋の数',12,4,26,2],
 ['Bellows','アコーディオンの蛇腹','左右の箱の間で折り目が開閉し、ひだの明暗が変わります。','山を減らして、折り目の角度を見てください。','ひだの山数',14,5,24,6],
 ['Tine Fan','カリンバの金属片','中央ほど長い金属片が左右交互に震え、先端に光が残ります。','左右の枚数を増やし、中央から端への流れを追ってください。','片側の枚数',8,3,12,19],
 ['Pendulum Row','メトロノームの群れ','わずかに周期の違う振り子が揃い、また離れます。','台数を増やし、重りを結ぶ波を探してください。','台数',7,3,11,17],
 ['Steel Notes','ハンドパンの打面','くぼみを一つずつ打つと、楕円の波が縁まで広がります。','打面を減らして、光が生まれる順番を見てください。','打面の数',8,5,12,4],
 ['Pipe Choir','パイプオルガンの列','左右対称に並べた管の口から光が立ち上がります。','管を増やして隣り合う反射の筋を比べてください。','管の本数',23,9,39,1],
 ['Mallet Dance','木琴の跳ね返り','二つのばちが長さの違う音板を渡り、触れた板が光ります。','音板を減らして、ばちが当たる瞬間を追ってください。','音板の数',15,6,24,15],
 ['Chime Curtain','ウィンドチャイムの波','吊った金属管が順に傾き、先端に波が走ります。','管を増やし、管のすき間が開閉する様子を見てください。','管の本数',38,10,56,23],
 ['Pinned Barrel','オルゴールの突起','円筒の突起が櫛の歯に触れ、金属片の先が光ります。','歯を減らし、一列の突起を追ってください。','櫛の歯数',24,8,36,12],
 ['Key Ripple','鍵盤を渡る波','白鍵と黒鍵が順に沈み、鍵盤の上に光の筋が伸びます。','白鍵を増やし、黒鍵が二本と三本に分かれる配置を見てください。','白鍵の数',21,7,35,10],
 ['Tambourine','タンバリンの余振','輪が揺れるたびに、対になった小さな金属板が傾きます。','金属板の組を減らして二枚のずれを見てください。','金属板の組数',12,6,18,14]
];
export const study_instruments={
 title:'楽器の動きとリズム',
 studies:instrumentRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['拡大率％',100,55,170]],
  draw:scene=>instrumentFrame(id,scene)
 }))
};
function instrumentFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,zoom],palette:C,d3}){
 const {PI,sin,cos,abs,exp,floor,min,max}=Math,T=2*PI,t=frame*speed/4000+seed*.093;
 const [a,b,c,d]=C,dark='#090c16',light='#fff8de',frac=x=>x-floor(x);
 const mix=d3.interpolateRgb(b,d);
 function fill(h,o){g.fillStyle=h;g.globalAlpha=o;g.fill()}
 function stroke(h,w,o){g.strokeStyle=h;g.lineWidth=w;g.globalAlpha=o;g.stroke()}
 function box(x,y,w,h,k,o=1){g.fillStyle=k;g.globalAlpha=o;g.fillRect(x,y,w,h)}
 function oval(x,y,w,h,k,o=1,r=0){g.beginPath();g.ellipse(x,y,w,h,r,0,T);fill(k,o)}
 function ring(x,y,w,h,k,s,o=1){g.beginPath();g.ellipse(x,y,w,h,0,0,T);stroke(k,s,o)}
 function line(x,y,X,Y,k,w=2,o=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);stroke(k,w,o)}
 function shape(points,k,o=1){g.beginPath();for(const [x,y] of points)g.lineTo(x,y);g.closePath();fill(k,o)}
 function at(x,y,p,fn){g.save();g.translate(x,y);g.rotate(p);fn();g.restore()}
 function grad(x,y,X,Y,colors){
  const h=g.createLinearGradient(x,y,X,Y);colors.forEach((v,i)=>h.addColorStop(i/(colors.length-1),v));return h
 }
 function metal(x,y,w,h){box(x,y,w,h,pickInk("金属部",grad(x,y,x+w,y,[a,b,d,c,b,a])))}
 function glow(x,y,r,k,o){
  const h=g.createRadialGradient(x,y,0,x,y,r);h.addColorStop(0,k);h.addColorStop(1,'transparent');oval(x,y,r,r,h,o)
 }
 g.save();box(0,0,900,540,pickInk("背景",dark));g.translate(450,270);g.scale(zoom/100,zoom/100);g.lineCap='round';
 glow(0,0,510,pickInk("背景光",b),.25);
 switch(id){
 case 0:{
  const top=u=>-200+68*sin(PI*u),bottom=u=>190-315*u;
  line(-334,-200,-334,190,pickInk("枠",b),28);line(-334,190,334,-125,pickInk("枠",c),19);
  for(let i=0;i<n;i++){
   const u=i/(n-1),x=668*u-334,y=top(u),Y=bottom(u),p=frac(t*.23-u*.84),v=exp(-6*p);
   const bend=24*v*sin(61*p);
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+bend,(y+Y)/2,x,Y);stroke(pickInk("弦",mix(.35+.65*v)),2+2*v,1);
   if(i<n-1)line(x,y,x+668/(n-1),top(u+1/(n-1)),pickInk("枠",b),13);
   oval(x,y,4,4,pickInk("留め具",d));glow(x+bend/2,(y+Y)/2,28,pickInk("弦の光",d),v)
  }
  line(334,-200,334,-125,pickInk("枠",b),15);break}
 case 1:{
  const pulse=sin(3*t),R=85+12*pulse;
  oval(0,0,231,231,pickInk("外枠",grad(-200,-200,180,180,[d,a,b,d])));oval(0,0,217,217,pickInk("振動面",dark));
  for(let j=0;j<n;j++){
   const u=j/n,r=R+10+(206-R)*u,q=.5+.5*cos(3*t-u*9);
   ring(0,0,r,r,pickInk("波紋",mix(q)),92/n,.34+.62*q)
  }
  oval(0,0,R,R,pickInk("中央",grad(-R,-R,R,R,[c,b,a,dark])));ring(0,0,R,R,pickInk("中央",d),3);glow(-30,-38,65,pickInk("反射",light),.32);
  for(let i=0;i<8;i++)oval(224*sin(i*T/8),224*cos(i*T/8),4,4,pickInk("ねじ",dark));
  break}
 case 2:{
  const r=189+88*sin(t),w=2*r/n;
  for(let j=0;j<n;j++){
   const x=-r+w*j;
   for(const s of [-1,1]){
    const X=x+w/2,Y=X+s*w/2;
    shape([[X,-153],[Y,-132],[Y,132],[X,153]],pickInk("蛇腹",s===1?a:c),.75+.25*sin(t));
    line(X,-153,X,153,pickInk("折り目",d),2)
   }
  }
  for(const s of [-1,1])at(s*(r+49),0,0,()=>{
   box(-49,-163,98,326,pickInk("鍵盤の枠",b));box(-43,-156,86,312,pickInk("鍵盤の枠",a));
   if(s===1)for(let j=0;j<15;j++){
    box(-36,-149+20*j,72,18,pickInk("白鍵",d));
    if(![2,6].includes(j%7)&&j<14)box(-36,-135+20*j,41,10,pickInk("黒鍵",dark))
   }else for(let j=0;j<36;j++)oval(j%3*21-21,23*floor(j/3)-126+5*(j%3),5,5,pickInk("ボタン",d))
  });break}
 case 3:{
  const w=575/(2*n+1);
  box(-320,-180,640,372,pickInk("共鳴箱",grad(-320,-180,320,192,[b,a,b])));oval(0,87,85,85,pickInk("音孔",dark));ring(0,87,95,95,pickInk("音孔",c),3);
  for(const y of [-105,-54])line(-299,y,299,y,pickInk("支え",d),10);
  for(let j=-n;j<=n;j++){
   const p=frac(.31*t-(abs(j)*2-(j>0?1:0))/(2*n+1)),v=exp(-6*p);
   const x=w*j,Y=153-147*abs(j)/n+15*v*sin(61*p);
   metal(x-w*.38,-152,w*.76,Y+152);line(x-w*.31,Y,x+w*.31,Y,pickInk("先端",d),5);glow(x,Y,39,pickInk("光",light),v)
  }break}
 case 4:{
  const w=806/n;
  for(let j=0;j<n;j++)at(w*(j-(n-1)/2),0,0,()=>{
   shape([[-w*.45,161],[0,-136],[w*.45,161]],pickInk("本体",a));box(-w*.45,140,w*.9,35,pickInk("台座",b));
   for(let k=0;k<10;k++)line(-6,111-21*k,6,111-21*k,pickInk("目盛り",c));
   at(0,115,.56*sin(t*(2+j*.063)),()=>{
    line(0,0,0,-287,pickInk("振り子",d),4);box(-14,-223+j*6,28,24,pickInk("おもり",c));oval(0,-287,6,6,pickInk("振り子",d))
   });oval(0,115,10,10,pickInk("振り子",d))
  });break}
 case 5:{
  oval(0,0,227,227,pickInk("器",grad(-175,-175,155,162,[d,b,a,dark])));ring(0,0,228,228,pickInk("縁",c),5);
  for(let j=0;j<n;j++){
   const p=T*j/n,v=frac(.34*t-j/n);
   at(154*sin(p),154*cos(p),-p,()=>{
    oval(0,0,37,57,pickInk("打面",dark),.5);oval(0,0,28,44,pickInk("打面",c),.36);
    ring(0,0,12+42*v,18+59*v,pickInk("波紋",d),4,1-v);glow(0,0,56,pickInk("波紋",d),exp(-8*v))
   })
  }
  oval(0,0,75,75,pickInk("中央",grad(-54,-54,54,54,[d,b,a])));ring(0,0,86,86,pickInk("中央",c),2);break}
 case 6:{
  const w=740/n;
  for(let j=0;j<n;j++){
   const x=w*(j-n/2),u=j/(n-1),h=209+95*cos(4*PI*u)+83*abs(2*u-1),v=frac(.41*t-abs(u-.5)*1.72);
   metal(x,-h+142,w*.94,h);box(x+2,82,w*.94-4,17,pickInk("開口部",dark));
   shape([[x,142],[x+w*.94,142],[x+w*.47,219]],pickInk("管の下端",b));
   box(x+2,82-v*(h-70),w*.94-4,13,pickInk("光",d),1-v);glow(x+w*.47,86,47,pickInk("光",d),1-v)
  }
  line(-380,185,380,185,pickInk("支え",c),7);break}
 case 7:{
  const w=735/n,hit=j=>(j-(n-1)/2)*w;
  const heads=[0,1].map(i=>{
   const step=t*1.7+i*.5,j=floor(step),f=frac(step);
   const index=k=>Math.round((n-1)*(.5+.46*cos(k*1.3+i*PI)));
   return [hit(index(j))+(hit(index(j+1))-hit(index(j)))*(.5-.5*cos(PI*f)),(i?1:-1)*(35+119*sin(PI*f)),sin(PI*f)]
  });
  for(const s of [-1,1])line(-365,s*135,365,s*52,pickInk("台",a),13);
  for(let j=0;j<n;j++){
   const x=hit(j),h=189-113*j/(n-1),v=max(...heads.map(([X,,u])=>exp(-9*u-((X-x)/w)**2)));
   box(x-w*.44,-h,w*.88,2*h,pickInk("音板",grad(x,-h,x,h,[a,mix(v),c])));for(const s of [-1,1])oval(x,s*.69*h,3,3,pickInk("留め具",dark))
  }
  for(const [x,y,v] of heads){line(x,y,x*.74,Math.sign(y)*275,pickInk("ばち",d),9);oval(x,y,24,24,pickInk("ばち",a));oval(x-3,y-4,20,20,pickInk("ばち",d));glow(x,y,76,pickInk("光",d),1-v)}
  break}
 case 8:{
  const w=680/n;
  line(-361,-204,361,-204,pickInk("横木",c),16);
  for(let j=0;j<n;j++){
   const x=w*(j-(n-1)/2),u=j/(n-1),h=338-145*u;
   at(x,-196,.19*sin(t*1.8-u*6),()=>{
    line(0,0,0,46,pickInk("吊り糸",d),1.3);metal(-w*.34,46,w*.68,h);oval(0,46+h,w*.34,3,pickInk("管の下端",a));line(0,47,0,h+42,pickInk("反射",d),1.1)
   })
  }break}
 case 9:{
  const w=626/n;
  for(const s of [-1,1])metal(s*335-16,-82,32,48);
  box(-320,-190,640,264,pickInk("円筒",grad(0,-190,0,74,[a,b,d,b,a])));
  for(let j=0;j<n;j++){
   const x=(j-(n-1)/2)*w,p=frac(t*.27+j*.382)*T,v=max(0,cos(p-PI/2))**27;
   line(x,-189,x,72,pickInk("溝",dark),1,.65);
   if(cos(p)>0){const y=-58+132*sin(p);oval(x,y,5,7,pickInk("突起",dark));oval(x,y+9*sin(p),5,5,pickInk("突起",d))}
   const y=69-14*v;
   metal(x-w*.36,y,w*.72,134-y);glow(x,y,26,pickInk("光",d),v)
  }
  box(-321,134,642,59,pickInk("台座",b));for(const x of [-292,292]){oval(x,163,12,12,pickInk("ねじ",d));line(x-6,159,x+6,167,pickInk("ねじ",a),3)}
  break}
 case 10:{
  const w=758/n,press=j=>max(0,cos(T*j/n-t*1.6))**32;
  box(-389,-92,778,295,pickInk("枠",a));
  for(let j=0;j<n;j++){
   const x=w*(j-n/2),v=press(j);
   box(x,-79,w-2,251+18*v,pickInk("白鍵",d3.interpolateRgb(d,b)(v)));
   box(x,-84-156*v,w-2,156*v,pickInk("音の柱",c),.87)
  }
  for(let j=0;j<n-1;j++)if(![2,6].includes(j%7)){
   const x=w*(j+1-n/2),v=press(j+.5);
   box(x-w*.31,-79,w*.62,143+15*v,pickInk("黒鍵",dark));box(x-w*.26,48+15*v,w*.52,9,pickInk("黒鍵",b))
  }break}
 case 11:{
  const beat=sin(t*4);
  g.translate(19*beat,9*cos(t*4));g.rotate(.15*beat);
  oval(0,0,175,175,pickInk("打面",c),.19);ring(0,0,187,187,pickInk("枠",b),41);ring(0,0,166,166,pickInk("枠",d),3);
  for(let j=0;j<n;j++)at(0,0,T*j/n,()=>{
   box(-21,168,42,38,pickInk("留め具",dark));
   for(const s of [-1,1]){
    const p=t*12+j*.67+s*.52;
    oval(0,188+s*9+4*cos(p),29,7+4*sin(p),pickInk("金具",s===1?c:d),.96,.25*sin(p))
   }
   line(0,168,0,207,pickInk("留め具",a),3)
  });break}
 }
 g.restore()
}
