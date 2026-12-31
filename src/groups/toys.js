// Traditional toys, sampled directly from the timeline for reproducible stills.
const toyRows=[
 ['Thread Globe','手まりの糸かがり','球面に沿う色糸が回転し、交差するところに花の形が現れます。','糸束を減らし、一束が裏側に回る様子を見てください。','糸束の数',14,5,24,10],
 ['Top Precession','独楽の首振り','接地点を支点に軸が傾き、天面の放射模様が回転します。','傾きを深くして、天面の回転と軸の揺れを比べてください。','軸の傾き °',17,2,32,6],
 ['Carp Streamers','鯉のぼりのうねり','口から尾に向けて風が伝わり、うろこの列が波打ちます。','尾を大きく振らせ、口元の動きと比べてください。','尾の振れ幅',43,10,74,2],
 ['String Figures','あやとりの菱形','上下に掛けた糸が左右にずれ、菱形の網が伸び縮みします。','掛ける点を減らし、糸の交差を追ってください。','片側の掛け点',9,4,15,19],
 ['Bamboo Rotors','竹とんぼの上昇','羽根が回転し、軸を少し傾けた竹とんぼが次々に浮かびます。','本数を減らし、羽根が横を向く瞬間を見てください。','竹とんぼの数',7,3,12,4],
 ['Beanbag Cascade','お手玉の交差','左右から投げた布玉が、放物線を描いて交差します。','高さを変えて、すれ違う位置を比べてください。','投げる高さ',315,140,380,15],
 ['Paper Balloon','紙風船の色面','縦に貼り合わせた薄紙が回り、ふくらみながら上下に弾みます。','色面を減らし、紙の継ぎ目が端で細くなる様子を見てください。','紙の枚数',8,4,20,1],
 ['Cup Catch','けん玉の弧','玉が左右の皿を渡り、ひものたるみが変化します。','高さを上げると、頂点でひもが伸びます。','玉の高さ',208,173,248,23],
 ['Daruma Stack','だるま落とし','横から小槌で段を抜くと、上の積み木が一段ずつ下がります。','段を増やして、積み木の移動と落下の時間差を見てください。','積み木の段数',5,3,8,17],
 ['Kite Train','連凧の風道','一本の糸につながった角凧が、少しずつ遅れて向きを変えます。','凧を増やし、風が列を渡る様子を見てください。','凧の数',7,3,11,14],
 ['Balancing Toy','やじろべえの釣り合い','支点の両側に垂れた重りが、弧を描きながら揺り戻します。','腕の長さを変え、重りの通り道を見てください。','腕の長さ',236,120,294,12],
 ['Glass Counters','おはじきの玉突き','透明なガラス片が隣の一枚を押し、動きが端まで伝わります。','枚数を減らし、動く一枚が切り替わる瞬間を見てください。','おはじきの数',9,4,14,10]
];
export const study_toys={
 title:'日本の玩具と遊び',
 studies:toyRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['拡大率％',100,55,170]],
  draw:scene=>toyFrame(id,scene)
 }))
};
function toyFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,zoom],palette:C,d3}){
 const {PI,sin,cos,sqrt,abs,floor,min,max}=Math,T=PI*2,t=frame*speed/4000+seed*.093;
 const [a,b,c,d]=C,ink='#11111e',ivory='#fff1cd',frac=x=>x-floor(x);
 function fill(k,o=1){g.fillStyle=k;g.globalAlpha=o;g.fill()}
 function pen(k,w,o=1){g.strokeStyle=k;g.lineWidth=w;g.globalAlpha=o;g.stroke()}
 function dot(x,y,r,k,o=1,h=r,angle=0){g.beginPath();g.ellipse(x,y,r,h,angle,0,T);fill(k,o)}
 function ring(x,y,r,k,w=2,h=r){g.beginPath();g.ellipse(x,y,r,h,0,0,T);pen(k,w)}
 function line(x,y,X,Y,k,w=2,o=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);pen(k,w,o)}
 function shape(P,k,o=1){g.beginPath();for(const [x,y] of P)g.lineTo(x,y);g.closePath();fill(k,o)}
 function at(x,y,p,fn){g.save();g.translate(x,y);g.rotate(p);fn();g.restore()}
 function trace(m,fn){g.beginPath();for(let i=0;i<=m;i++)g.lineTo(...fn(i/m))}
 function sheen(r){
  const h=g.createRadialGradient(-r*.4,-r*.45,0,0,0,r);
  h.addColorStop(0,'#fff9dd55');h.addColorStop(.57,'#ffffff00');h.addColorStop(1,'#08051693');dot(0,0,r,pickInk("陰影",h))
 }
 const color=i=>C[((i%4)+4)%4];
 g.save();g.translate(450,270);g.scale(zoom/100,zoom/100);g.lineCap='round';g.lineJoin='round';
 const bg=g.createRadialGradient(0,0,0,0,0,523);
 bg.addColorStop(0,d3.interpolateRgb(ink,a)(.52));bg.addColorStop(1,'#070918');
 g.fillStyle=pickInk("背景",bg);g.fillRect(-850,-510,1700,1020);
 for(let j=1;j<170;j++)dot(488*sin(j*172+seed),289*cos(j*89),1.2,pickInk("微粒子",ivory),.1);
 switch(id){
 case 0:{
  dot(0,0,223,pickInk("手まり",a));
  for(let j=0;j<n;j++){
   const p=T*j/n+.33*t;
   for(let k=-2;k<=2;k++){
    g.beginPath();let front=false;
    for(let i=0;i<=180;i++){
     const u=T*i/180,lat=.62*sin(3*u)+k*.021;
     const x=222*cos(u)*cos(lat),y=222*sin(u)*cos(lat),z=222*sin(lat);
     const X=x*cos(p)-z*sin(p),Z=z*cos(p)+x*sin(p),Y=y*.8-Z*.6;
     if(Z*.8+y*.6>=0){if(front)g.lineTo(X,Y);else g.moveTo(X,Y);front=true}else front=false
    }
    pen(pickInk("糸",k===0?ivory:color(j+1)),k===0?1.6:2.6,.94)
   }
  }
  sheen(223);ring(0,0,223,pickInk("外周",c));break}
 case 1:
  dot(0,192,185,pickInk("影",'#03030a'),.6,17);
  at(0,184,n*PI/180*sin(t),()=>{
   line(0,0,0,-327,pickInk("軸",d),13);
   for(let j=12;j>=1;j--){
    const y=-j*14-19,r=j*15;
    shape([[-r,y],[r,y],[0,-14]],pickInk("独楽",color(j)),1);
   }
   dot(0,-187,180,pickInk("独楽",b),1,66);
   for(let i=0;i<24;i++){
    const p=t*4+i*T/24;
    shape([[0,-187],[174*cos(p),-187+61*sin(p)],[174*cos(p+T/24),-187+61*sin(p+T/24)]],pickInk("独楽",color(i)))
   }
   ring(0,-187,179,pickInk("縁",d),5,65);ring(0,-187,104,pickInk("縁",a),7,38);
   line(0,-187,0,-325,pickInk("軸",c),18);dot(0,-325,9,pickInk("軸先",d),1,5)
  });break;
 case 2:
  line(-338,-211,-338,238,pickInk("竿",c),7);dot(-338,-222,13,pickInk("竿",d));
  for(let j=0;j<3;j++)at(-279,-151+153*j,0,()=>{
   const size=1-j*.17,L=603*size,body=u=>n*size*u*sin(7*u-2*t+j);
   const r=u=>size*(57-26*u+31*max(0,6*u-5));
   for(const s of [-1,1])line(-59,0,0,s*r(0),pickInk("紐",ivory),1.4);
   const path=s=>Array.from({length:81},(_,i)=>[L*i/80,body(i/80)+s*r(i/80)]);
   shape([...path(-1),[L*.89,body(.89)],...path(1).reverse()],pickInk("鯉",color(j+1)));
   for(let i=0;i<10;i++)for(let k=-1;k<=1;k++){
    const u=.22+i*.062+.019*abs(k),R=r(u);
    g.beginPath();g.arc(u*L,body(u)+k*R*.54,R*.27,-PI/2,PI/2);pen(pickInk("鱗",ink),2,.66)
   }
   dot(0,0,9,pickInk("口",ivory),1,r(0));dot(68*size,-9,23*size,pickInk("目",ivory));dot(64*size,-9,15*size,pickInk("目",ink));dot(60*size,-12,5*size,pickInk("目",d))
  });break;
 case 3:{
  const h=125+58*sin(t),shift=61*cos(t);
  const peg=(i,s)=>[640*(i/(n-1)-.5)+shift*s,h*s];
  for(let j=0;j<n;j++)for(const s of [-1,1]){
   const p=peg(j,s);
   if(j<n-1)line(...p,...peg(j+1,-s),pickInk("糸",s>0?c:d),4);
   if(j<n-2)line(...p,...peg(j+2,-s),pickInk("補助糸",b),2);
   dot(...p,11,pickInk("支点",a));ring(...p,11,pickInk("縁",ivory),2)
  }break}
 case 4:
  for(let j=0;j<n;j++){
   const u=frac(j*.618+t*.14),p=5*t+j*2;
   at((j/(n-1)-.5)*693+18*sin(p*.3),270-672*u,.29*sin(t+j),()=>{
    line(0,0,0,124,pickInk("軸",d),5);
    for(const s of [-1,1])dot(43*cos(p)*s,14*sin(p)*s,10+36*abs(cos(p)),pickInk("羽根",s>0?c:b),1,10,.13*sin(p*2));
    dot(0,0,7,pickInk("中心",ivory))
   })
  }break;
 case 5:
  for(let j=0;j<3;j++){
   const u=frac(.36*t+j/3),p=T*u;
   const pos=v=>[-243*cos(T*v),179-n*sin(T*v)**2*(.8+.2*sin(T*v))];
   trace(40,v=>pos(u-.13*v));pen(pickInk("軌跡",color(j+1)),3,.48);
   at(...pos(u),p*2,()=>{
    dot(0,0,45,pickInk("お手玉",color(j+1)));for(const s of [-1,1])dot(19*s,0,17,pickInk("側面",color(j+2)),1,41);
    for(let k=-3;k<=3;k++)line(-3,k*10,3,k*10,pickInk("縫い目",ivory),2);sheen(45)
   })
  }break;
 case 6:{
  const y=67*abs(cos(t*1.4))-43,r=165+13*sin(t*2);
  dot(0,222,r*.76,pickInk("影",ink),.78,14);
  at(32*sin(t),y,.22*cos(t),()=>{
   for(let j=-1;j<n;j++){
    const p=T/n,phase=frac(t*.71/T)*T,angle=phase%p+j*p;
    if(angle>PI)break;
    const edge=q=>Array.from({length:65},(_,k)=>edgePoint(k/64,q));
    shape([...edge(max(0,angle)),...edge(min(PI,angle+p)).reverse()],pickInk("紙風船",color((j-floor(phase/p)+2*n)%n)));
    trace(64,u=>edgePoint(u,angle));pen(pickInk("折り目",ivory),1,.52)
   }
   function edgePoint(u,q){return [r*cos(max(0,q))*sin(PI*u),-r*cos(PI*u)]}
   sheen(r);dot(0,-r+6,23,pickInk("吹き口",ivory),1,8);dot(0,-r+4,11,pickInk("穴",ink),1,4)
  });break}
 case 7:{
  const x=119*cos(t*1.8),y=-3-n*sin(t*1.8)**2;
  line(0,177,0,-54,pickInk("けん",c),28);line(-119,67,119,67,pickInk("けん",b),32);
  shape([[-16,-48],[0,-114],[16,-48]],pickInk("けん",d));
  for(const s of [-1,1])shape([[s*72,41],[s*166,41],[s*132,84],[s*98,84]],pickInk("皿",c));
  g.beginPath();g.moveTo(0,100);g.quadraticCurveTo(145*cos(t*1.8),200+y,x,y);pen(pickInk("糸",ivory),2);
  at(x,y,0,()=>{dot(0,0,44,pickInk("玉",b));sheen(44);line(-33,-8,33,-8,pickInk("帯",d),5)});
  line(-29,185,29,185,pickInk("けん",d),14);break}
 case 8:{
  const tick=frac(t*.16)*(n+1),j=floor(tick),u=frac(tick),h=302/n;
  const drop=j<n?max(0,min(1,(u-.36)*2.2))**2:0;
  const rise=j===n?u*u*(3-2*u):0;
  const base=203;
  for(let i=0;i<n;i++){
   if(i<j&&j<n)continue;
   const x=i===j?max(0,u-.14)*1150:0;
   const y=base-h*(j===n?n*rise-n+i+1:i-j+1-(i>j?drop:0));
   if(j===n&&y>=base)continue;
   g.fillStyle=pickInk("胴",color(i+1));g.globalAlpha=1;g.fillRect(x-93,y,186,min(h-3,base-y));if(y+6<base)line(x-82,y+6,x+82,y+6,pickInk("胴の線",ivory),2,.6)
  }
  const y=base-h*(j===n?n*rise:n-j-drop);
  at(0,y-66,0,()=>{
   dot(0,0,92,pickInk("頭",b),1,70);dot(0,-5,73,pickInk("顔",ivory),1,49);
   for(const s of [-1,1]){dot(33*s,-6,10,pickInk("顔の線",ink));line(15*s,-21,48*s,-32,pickInk("顔の線",ink),7);line(4*s,16,26*s,23,pickInk("顔の線",ink),5)}
  });
  at(-268+143*max(0,1-abs(u-.14)*4),base-h/2,0,()=>{
   line(0,0,-107,-106,pickInk("木槌",c),11);line(0,-19,0,19,pickInk("木槌",d),39)
  });line(-369,208,365,208,pickInk("台",c),4);break}
 case 9:{
  const pos=u=>[660*(u-.5),61-164*u+37*sin(u*7-t)];
  trace(100,pos);pen(pickInk("糸",ivory),2);
  for(let j=0;j<n;j++){
   const u=j/(n-1),r=min(47,278/n),p=7*u-t;
   at(...pos(u),.24*sin(p),()=>{
    for(const s of [-1,1]){
     trace(29,v=>[s*r*.78+17*v*sin(7*v+p),r*(1.23+1.48*v)]);pen(pickInk("尾",c),3)
    }
    const P=[[-r,-r*1.24],[r,-r*1.24],[r,r*1.24],[-r,r*1.24]];
    P.forEach((q,k)=>shape([[0,0],q,P[(k+1)%4]],pickInk("凧",color(j+k))));
    dot(0,0,r*.38,pickInk("中心",d));ring(0,0,r*.4,pickInk("縁",ink))
   })
  }break}
 case 10:{
  const p=.54*sin(t*1.6);
  shape([[-45,195],[0,-74],[45,195]],pickInk("台",b));line(-98,195,98,195,pickInk("台",c),9);
  at(0,-74,p,()=>{
   for(const s of [-1,1]){
    g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(.84*n*s,-55,n*s,126);pen(pickInk("腕",d),8);
    at(n*s,126,0,()=>{dot(0,0,43,pickInk("おもり",s>0?b:c));ring(0,0,33,pickInk("輪",d),3);sheen(43)})
   }
   dot(0,-29,29,pickInk("中心",c));shape([[-32,-49],[0,-118],[32,-49]],pickInk("中心",d));dot(0,0,6,pickInk("中心",ivory))
  });break}
 case 11:{
  const step=674/n,r=.5*step,v=n*(.5+.5*sin(t));
  for(let i=0;i<n;i++){
   const x=step*(i-n/2)+96*max(0,min(1,i+1-v))-48+step/2;
   at(x,0,t+i,()=>{
    dot(0,0,r,pickInk("おはじき",color(i)),.82);ring(0,0,r,pickInk("外周",d),2);
    for(let j=0;j<6;j++)at(0,0,T*j/6,()=>dot(r*.48,0,r*.33,pickInk("模様",ivory),.64,r*.105));
    dot(0,0,r*.2,pickInk("模様",c))
   });
   at(x,0,0,()=>{sheen(r);dot(-r*.35,-r*.5,r*.19,pickInk("反射",ivory),.8,r*.09,-.6)})
  }break}
 }
 g.restore()
}
