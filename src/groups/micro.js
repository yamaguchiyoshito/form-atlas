// Microscopy-inspired illustrations, with dimensions in 900 × 540 canvas units.
const microRows=[
 ['Radiolarian','放散虫の透かし殻','穴の並ぶ球殻から長い針が伸びます。','針を減らすと、殻の外周の細かな穴が見えます。','針の本数',18,6,40,10],
 ['Pennate','羽状珪藻の条線','舟形の殻を横切る細い筋の上を光が走ります。','筋を増やし、中央の溝を境に光が分かれる様子を見てください。','筋の本数',62,18,96,19],
 ['Closterium','ミカヅキモの月弧','湾曲した透明な殻の中に粒と葉緑体の筋が並びます。','弧を深くし、先端の細さを比べてください。','弧の深さ',145,45,205,14],
 ['Volvox','ボルボックスの子球','点で覆われた球が回り、内側の小球が手前と奥を行き来します。','子球を一つにして奥行きを追ってください。','子球の数',5,1,9,4],
 ['Glass Chain','鎖状珪藻の連結','ガラスの筒のような細胞が連なり、波を伝えます。','節を増やすと短い筒が波に沿って並びます。','節の数',13,5,24,1],
 ['Cilia','ゾウリムシの繊毛波','輪郭に沿う毛が少しずつずれて波打ちます。','波の数を減らして毛先の動きを追ってください。','波の数',9,2,21,23],
 ['Pseudopods','アメーバの仮足','柔らかな膜が伸び縮みし、内部の粒も移動します。','突起を増やし、隣の突起と伸びる時刻を比べてください。','突起の数',5,3,11,6],
 ['Hollow Net','クンショウモの群体','隣り合う多角形の細胞が輪を作り、外縁に角が並びます。','外周の細胞を増やすと輪のすき間が変わります。','外周の細胞数',16,11,24,12],
 ['Spirillum','らせん菌の遊泳','小さならせんが長軸の周りを回りながら漂います。','巻き数を変えて、奥に隠れる部分の濃淡を見てください。','巻き数',4,2,9,2],
 ['Bell Colony','ツリガネムシの収縮','釣鐘形の体を支える柄が順にばね状に縮みます。','柄の巻き数を増やして収縮の瞬間を見てください。','柄の巻き数',8,3,16,15],
 ['Asterionella','ホシガタケイソウの星','片端でつながった細い殻が星形に開きます。','腕を増やして中心に集まる線の密度を変えてください。','腕の数',8,4,20,17],
 ['Spirogyra','アオミドロの帯','透明な仕切りの中で粒をつけた帯がらせんを描きます。','帯を一本にして表と裏の重なりを追ってください。','帯の本数',2,1,4,14]
];
export const study_micro={
 title:'顕微鏡の中のかたち',
 studies:microRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['拡大率％',100,55,170]],
  draw:scene=>microFrame(id,scene)
 }))
};
function microFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,zoom],art:R,palette:C}){
 const {sin,cos,PI,sqrt,abs,pow}=Math,T=2*PI,t=frame*speed/4000+seed*.093;
 const [a,b,c,d]=C;
 function at(x,y,r,fn){g.save();g.translate(x,y);g.rotate(r);fn();g.restore()}
 function stroke(h,w,o){g.strokeStyle=h;g.globalAlpha=o;g.lineWidth=w;g.stroke()}
 function fill(h,o){g.fillStyle=h;g.globalAlpha=o;g.fill()}
 function dot(x,y,r,h=d,o=1){g.beginPath();g.arc(x,y,r,0,T);fill(h,o)}
 function oval(x,y,w,h,k=c,o=.15){
  g.beginPath();g.ellipse(x,y,w,h,0,0,T);fill(k,o);stroke(k,1.6,.85)
 }
 function path(m,point,h=c,w=1.5,o=.8,inside=0){
  g.beginPath();
  for(let j=0;j<=m;j++){const [x,y]=point(j/m);if(j)g.lineTo(x,y);else g.moveTo(x,y)}
  if(inside){g.closePath();fill(h,inside)}
  stroke(h,w,o)
 }
 function line(x,y,X,Y,h=c,w=1.5,o=.8){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);stroke(h,w,o)}
 function spokes(m,fn){for(let j=0;j<m;j++)at(0,0,j*T/m,()=>fn(j))}
 g.save();g.fillStyle=pickInk("地色",R?R.bg:'#040d18');g.fillRect(0,0,900,540);g.translate(450,270);
 g.scale(zoom/100,zoom/100);g.lineCap='round';g.lineJoin='round';
 const haze=g.createRadialGradient(0,0,0,0,0,490);haze.addColorStop(0,b);haze.addColorStop(1,'transparent');
 dot(0,0,490,pickInk("背景光",haze),.19);
 for(let i=1;i<155;i++)dot(485*sin(i*162+seed)+12*sin(t+i),302*cos(i*97)+9*cos(i+t),1.3+sin(i),pickInk("微粒子",c),.22);
 switch(id){
 case 0:
  g.rotate(t*.11);
  spokes(n,j=>{const r=213+27*sin(t+5*j);
   path(3,u=>[[131,-7],[r,0],[131,7],[131,-7]][u*3],d,1,.9,.42);dot(r,0,2.4)
  });
  oval(0,0,155,155,R?a:b,R ? .64*R.t:.15);oval(0,0,149,149,R?b:d,.03);
  for(let k=1;k<=8;k++)at(0,0,k*.33+.07*sin(t+k),()=>{
   spokes(6*k,()=>oval(153*sin(.17*k),0,12*cos(.17*k)+1,11,k%2?c:R?b:d,.09))
  });
  dot(0,0,13);break;
 case 1:
  g.rotate(-.31+.12*sin(t*.5));
  for(const r of [1,.94,.84])path(180,u=>[338*r*cos(T*u),125*r*sin(T*u)*(1-.36*cos(T*u)**2)],pickInk("殻",c),2,.85,.08);
  for(let j=1;j<=n;j++){
   const x=j*2/(n+1)-1,y=116*sqrt(1-x*x)*(1-.36*x*x);
   for(const s of [-1,1])for(let k=1;k<=12;k++)dot(302*x+16*x*k/12,s*(9+(y-9)*k/12),2.5,pickInk("条線",d),.55+.4*cos(7*x-t+s*k*.15))
  }
  line(-314,0,314,0,pickInk("中央の溝",d),4);oval(0,0,26,10,pickInk("中央の溝",b),.96);break;
 case 2:{
  g.translate(0,36);g.rotate(.16*sin(t));
  const arc=(x,r)=>[300*x,n*(x*x-.58)+r*69*(1-x*x)];
  path(200,u=>arc(cos(T*u),sin(T*u)),pickInk("殻",c),3,.95,.14);
  for(let i=-4;i<=4;i++)path(100,u=>arc(1.88*u-.94,i*.21*sin(PI*u)),pickInk("葉緑体",b),5,.7);
  for(let i=-8;i<=8;i++)oval(...arc(i/9,.23*sin(t+i)),i?6:19,i?6:19,pickInk("細胞内の粒",d),.43);
  break}
 case 3:{
  function sphere(x,y,r,m){
   oval(x,y,r,r,pickInk("球体",c),.07);
   for(let j=0;j<m;j++){
    const v=(j+.5)*2/m-1,R=sqrt(1-v*v),p=j*2.39996+t*.51,z=R*cos(p);
    dot(x+r*R*sin(p),y+r*v,m>200?2.2:1.6,pickInk("細胞",z>0?d:b),.56+.42*z)
   }
  }
  sphere(0,0,218,1400);
  for(let j=0;j<n;j++){
   const p=t*.5+j*2.4,r=141*sqrt((j+1)/n);
   sphere(r*cos(p),r*sin(p),39+15*sin(p),98)
  }break}
 case 4:
  for(let i=0;i<n;i++){
   const x=725*((i+.5)/n-.5),p=x*.009-t,w=305/n;
   at(x,110*sin(p),Math.atan(.99*cos(p)),()=>{
    for(let k=-4;k<=4;k++)line(-w,k*12,w,k*12,pickInk("殻",c),1.6,.6);
    for(const s of [-1,1])oval(s*w,0,6,48,pickInk("仕切り",d),.13);
    oval(0,0,w*.72,31,pickInk("細胞内部",b),.58)
   })
  }break;
 case 5:{
  g.rotate(-.23+.12*sin(t));
  const edge=p=>[277*cos(p),132*sin(p)*(1+.24*cos(p))];
  path(200,u=>edge(u*T),pickInk("細胞膜",c),3,.95,.17);
  for(let i=0;i<180;i++){
   const p=T*i/180,q=p+.85*sin(n*p-t*3),[x,y]=edge(p);
   line(x,y,x+35*cos(q),y+35*sin(q),pickInk("繊毛",d),2,.82)
  }
  oval(-38,0,76,36,pickInk("細胞内部",b),.55);
  for(const x of [-175,157]){const r=24+13*sin(t*2+x);oval(x,0,r,r,pickInk("細胞内部",d),.14)}
  for(let i=0;i<55;i++)dot(198*sin(i*7+t*.16),76*cos(i*4),3,pickInk("顆粒",c),.57);
  break}
 case 6:{
  const membrane=p=>154+36*sin(n*p+t)+19*cos(3*p-t)+11*sin(7*p+2*t);
  for(const s of [1,.954])path(260,u=>{
   const p=T*u,r=s*membrane(p);return [1.35*r*cos(p),r*sin(p)]
  },pickInk("細胞膜",c),3,.85,.15);
  for(let j=0;j<135;j++){
   const p=j*2.4+t*.22,r=membrane(p)*(.21+.69*sqrt(j/135));
   dot(1.35*r*cos(p),r*sin(p),3+2*cos(j),pickInk("顆粒",d),.58)
  }
  oval(22*sin(t),16*cos(t),41,34,pickInk("核",b),.85);break}
 case 7:
  g.rotate(t*.12);
  for(let k=0;k<=2;k++){
   const m=[1,7,n][k],r=k*81,w=k===2?Math.min(47,466/n):36;
   spokes(m,j=>at(r,0,.08*sin(t+j),()=>{
    path(6,u=>[40*cos(T*u),w*sin(T*u)],pickInk("細胞",k===2?c:b),3,.95,.32);
    if(k===2)for(const s of [-1,1])path(2,u=>[[20,s*w*.86],[66,s*w*.73],[35,s*w*.22]][u*2],pickInk("突起",d),2,.85,.32);
    oval(0,0,14,14,pickInk("細胞の中心",d),.21)
   }))
  }break;
 case 8:
  for(let j=0;j<12;j++)at((j%3-1)*282+41*sin(t+j),129*(Math.floor(j/3)-1.5)+22*cos(j+t),.51*sin(j*13),()=>{
   for(let k=0;k<130;k++){
    const point=u=>[207*(u-.5),22*sin(T*n*u+t*3+j)];
    line(...point(k/130),...point((k+1)/130),pickInk("菌体",j%2?c:d),11,.65+.32*cos(T*n*k/130+t*3+j))
   }
   path(50,u=>[103+52*u,22*sin(t*3+j+9*u)],pickInk("べん毛",c))
  });break;
 case 9:
  for(let j=-2;j<=2;j++)at(159*j,233,.075*j,()=>{
   const f=pow(.5+.5*sin(t*2-j),4),y=270*f-355;
   path(180,u=>[(3+21*f)*sin(u*T*n),u*y],pickInk("柄",c),3);
   at(0,y,0,()=>{
    path(60,u=>[112*(u-.5),-45*(1+cos(T*u))],pickInk("釣鐘形の体",c),3,.9,.25);
    oval(0,-90,57,12,pickInk("繊毛",d),.24);
    for(let i=-8;i<=8;i++)line(i*6,-96,i*6+7*sin(t*6+i),-111,pickInk("繊毛",d),2);
    dot(0,-64,10,pickInk("核",b))
   })
  });break;
 case 10:
  g.rotate(t*.16);
  spokes(n,j=>at(0,0,.052*sin(t+j),()=>{
   const r=215+18*sin(j*19);
   line(14,0,r,0,pickInk("殻",b),16);line(14,0,r,0,pickInk("殻",d),2);
   oval(15,0,15,10,pickInk("両端",c),.72);oval(r,0,18,13,pickInk("両端",c),.66);
   for(let x=40;x<r-18;x+=13)line(x,-6,x,6,pickInk("条線",d),3,.72)
  }));break;
 case 11:
  g.rotate(.14*sin(t*.43));
  for(let j=-6;j<=6;j++){
   const x=j*168;
   line(x,-121,x+168,-121,pickInk("細胞壁",c),4);line(x,121,x+168,121,pickInk("細胞壁",c),4);
   oval(x,0,12,121,pickInk("仕切り",c),.09);oval(x+84,0,18,18,pickInk("核",d),.19)
  }
  for(const face of [-1,1])for(let i=0;i<n;i++){
   const p=t+T*i/n,point=x=>[x,101*sin(x*.028+p)];
   for(let x=-912;x<912;x+=2)if(face*cos(x*.028+p)>=0){
    line(...point(x),...point(x+2),pickInk("葉緑体",face>0?c:b),21,face>0?.96:.38);
    if(x%16===0)dot(...point(x),4,pickInk("葉緑体",d),face>0?.93:.45)
   }
  }break;
 }
 g.restore();
}
