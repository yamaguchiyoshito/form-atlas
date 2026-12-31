// Angles are in radians. One sector and its reflection make one repeat.
const mirrorRows=[
 ['Petal Mirrors','花弁の合わせ鏡','曲線の束を鏡の両側で折り返し、開閉する花弁を描きます。','対称軸を減らすと、一枚の花弁の中で線が交わる様子が見えます。','対称軸の数',8,3,16,2],
 ['Prism Shards','回転する色ガラス','三角形の色片を扇形の鏡に映し、隣の鏡とつながる多角形を作ります。','色片の動く幅を広げ、境界で新しい形が生まれる瞬間を見てください。','鏡の組数',6,3,12,19],
 ['Pearl Orbits','真珠の鏡列','大小の粒を弧に沿って並べ、対称な列を互いに接近させます。','粒の列が重なる場所と離れる場所を比べてください。','対称軸の数',5,3,12,0],
 ['Looking Glass','合わせ鏡の回廊','額縁を奥へ向かって縮小し、反射のたびに傾きを反転させます。','反射を減らすと、左右の傾きの違いが際立ちます。','反射の回数',19,5,32,9],
 ['Ink Wings','左右にひらく墨','一本の縦軸で細い線を反転し、墨のにじみのような左右対称の翼を描きます。','線を減らして、翼の内側の曲線をたどってください。','片側の線数',92,16,160,5],
 ['Crystal Branches','氷晶の枝分かれ','中心から伸びる枝を左右に分岐させ、さらに細い枝を繰り返します。','枝先が伸びて隣の枝と接する様子を追ってください。','主枝の数',6,4,12,10],
 ['Mirror Tiles','鏡張りのタイル','縦横に反転したタイルを敷き、動く円弧を境界でつなぎます。','タイルの数を増やし、小さな円弧が大きな模様になる様子を見てください。','横のタイル数',8,3,16,1],
 ['Bilateral City','上下対称の都市','上下に映した街並みを横に流し、空の隙間を光の通り道に変えます。','建物の数を変えると、上下の輪郭の密度が変わります。','建物の数',48,16,86,23],
 ['Woven Star','星を編む直線','二本の鏡の上を線の両端が動き、直線の束から曲線の輪郭が現れます。','対称軸を変えて星の頂点の数を比べてください。','対称軸の数',7,3,15,3],
 ['Ripple Fold','波紋の折り返し','鏡の内側を移動する波源から同心円を広げ、波紋を境界で反転させます。','鏡の組数を減らすと、元の波源の位置を見つけやすくなります。','鏡の組数',4,2,10,15],
 ['Iris Blades','絞り羽根の鏡','中心に向く三角の羽根を対で開き、中央に残る多角形の穴を変形させます。','中央の暗い部分の輪郭と、羽根の重なりを見比べてください。','羽根の組数',9,3,18,14],
 ['Stellar Drift','星屑の万華鏡','扇形の中で光の粒を中心から外へ運び、鏡に映る軌跡を重ねます。','対称軸を増やして光の粒が輪に見える位置を探してください。','対称軸の数',10,3,18,18]
];
export const study_mirror={
 title:'万華鏡と鏡映',
 studies:mirrorRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['動きの幅％',100,20,135]],
  draw:scene=>mirrorFrame(id,scene)
 }))
};
function mirrorFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,amp],palette:C,d3}){
 const {PI,cos,sin,abs,min,max,floor,pow}=Math,T=2*PI,A=amp/100,t=frame*speed/4000+seed*.17;
 const bg='#050916',ramp=d3.interpolateRgbBasis([bg,...C]);
 const hues=Array.from({length:101},(_,i)=>ramp(i/100));
 const ink=u=>hues[min(100,max(0,Math.round(100*u)))],frac=x=>x-floor(x);
 const point=(r,a)=>[r*cos(a),r*sin(a)];
 function stroke(c,w,a){g.globalAlpha=a;g.lineWidth=w;g.strokeStyle=c;g.stroke()}
 function line(x,y,X,Y,c,w=1,a=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);stroke(c,w,a)}
 function dot(x,y,r,c,a=1){g.beginPath();g.arc(x,y,r,0,T);g.fillStyle=c;g.globalAlpha=a;g.fill()}
 function face(points,c,a=1){
  g.beginPath();for(const p of points)g.lineTo(...p);
  g.closePath();g.fillStyle=c;g.globalAlpha=a;g.fill();
 }
 // Reset the random sequence for every reflection, including the opposite half.
 function reflect(draw,mask=false){
  const angle=PI/n;
  for(let i=0;i<n;i++)for(const sign of [-1,1]){
   let z=seed;
   const random=()=> (z=Math.imul(z,1664525)+1013904223>>>0)/4294967296;
   g.save();g.rotate(i*2*angle-PI/2+.12*A*sin(t*.47));g.scale(1,sign);
   if(mask){
    g.beginPath();g.moveTo(0,0);g.arc(0,0,540,-.001,angle+.001);g.closePath();g.clip();
   }
   draw(angle,random);g.restore();
  }
 }
 g.save();g.fillStyle=pickInk("地色",bg);g.fillRect(0,0,900,540);g.translate(450,270);g.lineCap='round';
 switch(id){
 case 0:
  reflect(a=>{
   for(let j=0;j<42;j++){
    const u=j/41,p=t+u*3,r=189+42*A*sin(p);
    g.beginPath();g.moveTo(...point(24+62*u,a));
    g.quadraticCurveTo(124+100*u,86*A*cos(p),r,0);
    stroke(pickInk("花弁",ink(.27+.73*u)),1.3,.88);
   }
  });break;
 case 1:
  reflect((a,rand)=>{
   for(let j=0;j<69;j++){
    const r=rand()*510,p=rand()*T,b=a*rand()+.21*A*sin(t+p),s=22+rand()*84;
    const [x,y]=point(r,b);
    face([[x,y],[x+s*cos(t+p),y+s*sin(t+p)],[x+s*.8,y-s*.68]],pickInk("色ガラス",ink(.12+.87*rand())),.86);
   }
  },true);break;
 case 2:
  reflect(a=>{
   for(let j=0;j<4;j++)for(let k=0;k<38;k++){
    const u=k/37,b=a*(.5+.36*A*sin(t+u*6+j)),r=38+j*49+u*50;
    const [x,y]=point(r,b),s=1.2+4.2*pow(.5+.5*cos(t*2+u*11+j),2);
    dot(x,y,s*1.7,pickInk("真珠",C[1]),.14);dot(x,y,s,pickInk("陰影",ink(.35+.6*u)));dot(x-1,y-1,s*.35,pickInk("反射",C[3]));
   }
  });break;
 case 3:
  for(let j=n-1;j>=0;j--){
   const k=j-floor(t*.55),u=(j+frac(t*.55))/n,s=pow(.035,u),x=614*s,y=375*s;
   g.save();g.rotate((k%2?1:-1)*A*.26*sin(t+k*.2));
   g.beginPath();g.rect(-x,-y,2*x,2*y);stroke(pickInk("枠",ink(.58+.4*cos(k*.7+t))),1+6*s,.95);
   for(const side of [-1,1])dot(x*side,-y,5*s,pickInk("光点",C[3]));g.restore();
  }break;
 case 4:{
  g.fillStyle=pickInk("羽根",C[3]);g.fillRect(-450,-270,900,540);
  for(const side of [-1,1]){
   g.save();g.scale(side,1);
   for(let j=0;j<n;j++){
    const u=j/n;
    g.beginPath();
    for(let k=0;k<=180;k++){
     const p=T*k/180,r=164+70*u+30*A*sin(p*5+t+u*3);
     g.lineTo((1-cos(p))*r*.81,174*sin(p)*(.36+.64*u)+46*A*sin(3*p-t+u*2));
    }
    stroke(pickInk("縁",ink(.03+.46*u)),1.1,.78);
   }g.restore();
  }break;
 }
 case 5:
  reflect(a=>{
   line(0,0,242,0,pickInk("結晶",C[2]),2);
   for(let j=0;j<10;j++){
    const x=33+j*19,h=(.61+.28*A*cos(t*2-j*.73))*min(90,x*a);
    line(x,0,x+h*.78,h,pickInk("結晶",C[2]),2.4);
    for(let k=1;k<6;k++){
     const u=k/6,X=x+h*.78*u,Y=h*u;
     line(X,Y,X+.29*h*(1-u),Y,pickInk("結晶",C[3]),1.3);
    }
    dot(x+h*.78,h,2.7,pickInk("先端",C[3]));
   }
  });break;
 case 6:{
  const s=900/n;
  for(let i=0;i<n;i++)for(let j=0;j<Math.ceil(540/s);j++){
   g.save();g.translate((i+.5)*s-450,(j+.5)*s-270);g.scale(i%2?-1:1,j%2?-1:1);
   g.beginPath();g.rect(-s/2,-s/2,s+.3,s+.3);g.clip();
   for(let k=0;k<9;k++){
    g.beginPath();g.arc(s*.38*A*cos(t),s*.42*A*sin(t),s*(.12+k*.137),0,T);
    stroke(pickInk("タイル",ink(.31+.65*pow(cos(k*.5+t*.4),2))),s*.075,.93);
   }g.restore();
  }break;
 }
 case 7:{
  const pitch=900/n;
  for(const sign of [-1,1]){
   g.save();g.scale(1,sign);
   for(let j=0;j<=n;j++){
    const x=(j-frac(t*2))*pitch-450,p=(j+floor(t*2)+seed)*1.73;
    const y=125+59*A*sin(p*.16+t)+36*cos(p);
    g.globalAlpha=1;g.fillStyle=pickInk("建物",ink(.28+.18*cos(p)));g.fillRect(x,y,pitch*.95,280);
    for(let k=0;k<14;k++)if(sin(k*2.3+p)>.04){
     g.fillStyle=pickInk("建物",ink(.7+.27*sin(k+t+p)));g.fillRect(x+pitch*.18,y+7+13*k,pitch*.59,5);
    }
    line(x,y,x+pitch*.93,y,pickInk("街路",C[2]),2);
   }g.restore();
  }
  for(let i=0;i<25;i++){
   const x=900*frac(i*.379+t*.26)-450;
   line(x-18,0,x,0,pickInk("街路",C[2]),5);dot(x,0,2,pickInk("灯り",C[3]));
  }break;
 }
 case 8:
  reflect(a=>{
   for(let j=0;j<=62;j++){
    const u=j/62,r=118+104*u+21*A*sin(t+u*4);
    line(r,0,...point(28+181*(1-u)**2,a),pickInk("星の線",ink(.33+.65*u)),1.1,.82);
   }
  });break;
 case 9:
  reflect(a=>{
   const [x,y]=point(146+64*A*sin(t*.64),a*(.5+.34*A*cos(t)));
   for(let j=0;j<31;j++){
    const r=(j+frac(t*1.5))*22;
    g.beginPath();g.arc(x,y,r,0,T);stroke(pickInk("波紋",ink(.58+.37*cos((r-t*33)*T/154))),2.8,.93);
   }
   dot(x,y,6,pickInk("光点",C[3]));
  },true);break;
 case 10:
  reflect(a=>{
   for(let j=0;j<16;j++){
    const u=j/16,h=102+58*A*cos(t+u*.93),p=point(h,a);
    face([p,[234-96*u,0],point(220-71*u,a)],pickInk("絞り羽根",ink(.24+.7*u)),.85);
    line(...p,234-96*u,0,pickInk("輪郭",C[3]),.8,.64);
   }
  });break;
 case 11:
  reflect((a,rand)=>{
   for(let j=0;j<100;j++){
    const u=frac(rand()+t*.105),r=12+500*u*u,b=a*(.5+.36*A*sin(t+rand()*T+u*4));
    const [x,y]=point(r,b),s=.75+3.4*rand()*u;
    line(x,y,...point(r-48*u*u,b),pickInk("光の線",C[2]),s,.79);
    dot(x,y,s,pickInk("星屑",ink(.71+u*.29)));
   }
  });break;
 }
 g.restore();
}
