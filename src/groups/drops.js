// Each frame is evaluated independently so exported reflections match the live scene.
const dropRows=[
 ['Rain Glass','雨粒の向こうの街','ガラスに残る大小の雨粒を通して、遠くの街の灯りが揺れます。','雨粒を減らし、大きな滴が小さな滴を追い越す様子を見てください。','雨粒の数',106,18,205,23],
 ['Ripple Interference','水面の干渉縞','複数の波源から届く波の高さを足し合わせ、光の強さに変換します。','波源を二つにして、波が打ち消し合う暗い筋を探してください。','波源の数',3,2,6,10],
 ['Splash Crown','水冠の瞬間','一滴が水面に落ちたあと、薄い水の膜が王冠状に立ち上がり、先端から小さな滴が飛びます。','速度を下げ、膜から粒が離れる瞬間を見てください。','冠の突起数',14,6,26,0],
 ['Fountain Arcs','噴水の交差','左右の噴出口から飛ぶ水の放物線を重ね、交差する場所に光を集めます。','本数を変えて、放物線の間に現れる形を探してください。','片側の噴流数',12,2,24,15],
 ['Sun Path','夕陽の光の道','波の傾きで途切れる夕日の反射を、手前ほど幅の広い光の帯で描きます。','光の数を減らすと、一つ一つの反射が横に揺れるのが分かります。','光のかけら',850,80,1800,1],
 ['Liquid Lens','水滴で曲がる格子','丸い滴の内側だけ背景の格子を拡大し、縁で線が曲がる様子を描きます。','滴を一つにして、中心と縁の格子の間隔を比べてください。','レンズの数',5,1,8,3],
 ['Dew Threads','朝露の糸','たわんだ糸を伝って露が滑り、光の当たる位置が移ります。','糸の本数を減らし、重なり合う滴を追ってください。','糸の本数',8,2,14,13],
 ['Reflected Neon','路面に溶けるネオン','縦に並ぶ街の灯りを濡れた路面に映し、反射像を細い帯に分けて揺らします。','光源の数を変えて、路面で隣の色と混ざる位置を見てください。','光源の数',19,5,36,21],
 ['Pinch Off','しずくのくびれ','上から伸びる水の柱が細くなり、先端の滴が離れて落下します。','速度を下げ、切れる直前の細いくびれを観察してください。','滴の半径',56,23,79,5],
 ['Rain Pond','雨の池の波紋','点々と降る雨の着水点から、濃淡の違う輪を広げます。','着水点を増やし、輪と輪が交わる場所を見てください。','着水点の数',31,5,64,16],
 ['Whirlpool Eye','渦の眼','水面に浮かぶ光の筋を中心へ引き込み、内側ほど細かく巻き取ります。','巻き数を変え、外側の緩い流れと中心の密度を比べてください。','渦の巻き数',3,1,7,19],
 ['Water Curtain','光の水幕','並んだノズルから水を落とし、噴出の時間差で水幕に隙間を作ります。','ノズルを減らして、一つの水の列と横に進む模様の違いを見てください。','ノズルの数',88,18,140,20]
];
export const study_drops={
 title:'水滴と水面の光',
 studies:dropRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['光の強さ％',100,35,150]],
  draw:scene=>dropsFrame(id,scene)
 }))
};
function dropsFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,light],palette:C,d3}){
 const {PI,cos,sin,min,max,floor,abs,pow,sqrt,log}=Math,T=2*PI,L=light/100;
 let z=seed;
 const rand=()=> (z=Math.imul(z,1664525)+1013904223>>>0)/4294967296;
 const t=frame*speed/4000+rand()*3,frac=x=>x-floor(x),clamp=x=>min(1,max(0,x));
 const bg='#050b1a',ramp=d3.interpolateRgbBasis([bg,...C]);
 const hues=Array.from({length:121},(_,k)=>ramp(k/120)),ink=x=>hues[Math.round(120*clamp(x))];
 function fill(c,a=1){g.fillStyle=c;g.globalAlpha=clamp(a);g.fill()}
 function pen(c,w=1,a=1){g.strokeStyle=c;g.lineWidth=w;g.globalAlpha=clamp(a);g.stroke()}
 function dot(x,y,r,c,a=1){g.beginPath();g.arc(x,y,r,0,T);fill(c,a)}
 function oval(x,y,r,h,c,w,a){g.beginPath();g.ellipse(x,y,r,h,0,0,T);pen(c,w,a)}
 function line(x,y,X,Y,c,w=1,a=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);pen(c,w,a)}
 function gradient(top,bottom,y=540){
  const sky=g.createLinearGradient(0,0,0,y);
  sky.addColorStop(0,top);sky.addColorStop(1,bottom);g.fillStyle=pickInk("背景",sky);g.fillRect(0,0,900,y);
 }
 function bead(x,y,r,c){
  const lens=g.createRadialGradient(x,y-r*.35,r*.1,x,y,r);
  lens.addColorStop(0,bg);lens.addColorStop(.69,c);lens.addColorStop(1,C[3]);
  dot(x,y,r,lens,.74*L);dot(x-r*.3,y-r*.44,r*.17,C[3],L);
  g.beginPath();g.arc(x,y,r*.84,.54,1.69);pen(C[3],max(.7,r*.085),.8*L);
 }
 g.save();g.lineCap='round';g.lineJoin='round';g.fillStyle=pickInk("地色",bg);g.fillRect(0,0,900,540);
 switch(id){
 case 0:
  for(let j=0;j<95;j++){
   const x=rand()*900+27*sin(t+j),y=100+rand()*410,r=9+rand()*66,c=C[j%3];
   dot(x,y,r,pickInk("街灯",c),.18*L);dot(x,y,r*.86,pickInk("街灯",c),.12*L);
  }
  for(let j=0;j<n;j++){
   const r=4+31*pow(rand(),3),y=frac(rand()+t*(.006+r*r*.00013))*636-48;
   const x=rand()*900+5*sin(y/65+j);
   if(r>18)line(x,y,x,y-r*2.4,pickInk("光の筋",C[2]),r*.54,.12*L);
   bead(x,y,r,pickInk("雨粒",C[j%3]));
  }break;
 case 1:{
  const sources=Array.from({length:n},(_,j)=>[450+231*cos(T*j/n+.19*t),270+144*sin(T*j/n+.19*t)]);
  for(let y=0;y<540;y+=3)for(let x=0;x<900;x+=3){
   let h=0;
   for(const [X,Y] of sources)h+=sin(.094*sqrt((x-X)**2+(y-Y)**2)-t*3);
   g.fillStyle=pickInk("干渉縞",ink(.06+L*h*h/(n*1.87)));g.fillRect(x,y,3,3);
  }
  for(const p of sources)dot(...p,6,pickInk("光源",C[3]));break;
 }
 case 2:{
  const u=frac(.34*t+.26),p=clamp((u-.25)/.75),h=sin(PI*p),r=10+288*sqrt(p);
  gradient(bg,C[0]);
  if(u<.25)bead(450,16+332*(u*4)**2,19,C[2]);
  for(let i=0;i<5;i++)oval(450,360,r*(1+i*.14),r*(.22+i*.03),pickInk("波紋",C[2]),2,L*h*(1-i*.17));
  for(let k=0;k<320;k++){
   const a=k*T/320,x=450+r*cos(a),y=359+.22*r*sin(a);
   const top=210*h*(.71+.29*cos(n*a));
   line(x,y,x+38*h*cos(a),y-top,pickInk("水柱",ink(.45+.43*sin(a))),3.8,.51*L*h);
   dot(x+38*h*cos(a),y-top,2.4,pickInk("しぶき",C[3]),h*L);
  }
  if(p>0)for(let j=0;j<n;j++){
   const a=T*j/n,R=r+44*h+116*p*p;
   bead(450+R*cos(a),359+.22*R*sin(a)-h*(242+63*rand()),2+h*7,pickInk("しぶき",C[2]));
  }break;
 }
 case 3:
  for(const dir of [-1,1])for(let j=0;j<n;j++){
   const v=j/(n-1);
   for(let i=0;i<142;i++){
    const u=frac(i/142+t*.63+v),x=450+dir*((u-.5)*(760-417*v)+70*v);
    const y=467-u*(1-u)*(1500-940*v+121*sin(t*2+v*4))+u**5*rand()*30;
    dot(x,y,2.2+rand(),pickInk("しぶき",ink(.42+.57*v)),L*(.35+.58*rand()));
   }
  }
  line(55,482,845,482,pickInk("水の筋",C[1]),2,L);break;
 case 4:{
  const x=510+125*sin(t*.37);
  gradient(C[0],C[2],249);dot(x,183,84,pickInk("太陽",C[3]),L);dot(x,183,110,pickInk("太陽",C[3]),.11*L);
  g.globalAlpha=1;g.fillStyle=pickInk("海面",bg);g.fillRect(0,249,900,291);
  for(let j=0;j<620;j++){
   const y=rand()*291,X=rand()*900+14*cos(t*2+j);
   line(X,249+y,X+rand()*67,249+y,pickInk("反射",ink(.52-.0013*y)),1+rand()*3,.62);
  }
  for(let j=0;j<n;j++){
   const v=rand(),X=x+(rand()+rand()-1)*(97+184*v)+24*sin(t*2+j),y=250+290*v;
   line(X,y,X+4+rand()*35,y,pickInk("反射",ink(.6+.4*rand())),1+v*3,L*(.47+.44*cos(t*3+j)));
  }break;
 }
 case 5:{
  const lenses=Array.from({length:n},(_,j)=>[450+315*cos(T*j/n+t*.35),270+139*sin(T*j/n+t*.35),73+35*sin(t+j)]);
  for(let axis=0;axis<2;axis++)for(let k=0;k<=(axis?900:540);k+=24){
   g.beginPath();
   for(let i=0;i<=(axis?540:900);i+=3){
    let x=axis?k:i,y=axis?i:k;
    for(const [X,Y,r] of lenses){
     const d=((x-X)**2+(y-Y)**2)/(r*r),s=.48*max(0,1-d);
     x+=(x-X)*s;y+=(y-Y)*s;
    }
    g.lineTo(x,y);
   }
   pen(pickInk("曲線",C[axis+1]),1.6,L*.82);
  }
  for(const [x,y,r] of lenses){
   dot(x,y,r,pickInk("水滴",C[1]),.18*L);oval(x,y,r,r,pickInk("水滴",C[3]),2,.8*L);
   g.beginPath();g.arc(x,y,r*.89,3.67,4.46);pen(pickInk("水滴",C[3]),5,L);
  }break;
 }
 case 6:
  gradient(bg,C[0]);
  for(let j=0;j<n;j++){
   const y=44+373*j/n,p=j*2.13,h=101+51*cos(p+t);
   const pos=u=>[900*u,y+4*h*u*(1-u)+38*sin(p)*(u-.5)];
   g.beginPath();for(let k=0;k<=120;k++)g.lineTo(...pos(k/120));pen(pickInk("糸",C[2]),1.3,.77);
   for(let k=0;k<12;k++){
    const u=.5+.47*sin(t*.64+k*.52+j);
    bead(...pos(u),3+14*pow(rand(),2),pickInk("露",C[1]));
   }
  }break;
 case 7:
  for(let j=0;j<n;j++){
   const x=(j+.5)*900/n,y=25+166*rand(),c=C[j%4],w=430/n;
   line(x,y,x,213,pickInk("路面",c),w,.85*L);line(x,y,x,213,pickInk("反射",c),w*2,.13*L);
   for(let k=0;k<83;k++){
    const v=k/83,X=x+(4+v*32)*(sin(k*1.7+t*3+j)+.6*sin(k*.4+t));
    line(X-w,238+v*300,X+w,238+v*300,pickInk("反射",c),2+rand()*2,L*(1-.8*v)*rand());
   }
  }break;
 case 8:{
  gradient(bg,C[0]);
  const u=frac(t*.42+.21),p=clamp(u/.58),q=clamp((u-.58)/.42),y=53+145*p+392*q*q;
  const end=u<.58?y:41+126*(1-q)**5;
  for(let k=0;k<160;k++){
   const v=k/160,r=n*(.52*(1-v)**4+.68*(1-p)*(1-.2*v)+.14*(1-pow(q,.4)));
   line(450-r,25+v*(end-25),450+r,25+v*(end-25),pickInk("水柱",ink(.44+.47*v)),2.5,L);
  }
  bead(450,y,n*(.42+.58*p),pickInk("水滴",C[1]));line(337,23,563,23,pickInk("水滴",C[3]),4,L);
  break;
 }
 case 9:
  gradient(bg,C[0]);
  for(let j=0;j<n;j++){
   const x=rand()*900,y=rand()*540,u=frac(rand()+t*.6),r=174*u;
   for(let k=0;k<5;k++)if(r>k*10)oval(x,y,r-k*10,(r-k*10)*.38,pickInk("波紋",ink(.95-.15*k)),1.8,L*(1-u));
   if(u<.11)line(x-14+125*u,y-91+800*u,x,y,pickInk("雨筋",C[3]),1,L);
  }break;
 case 10:
  for(let j=0;j<34;j++){
   const p=j*T/34+t*.55;
   g.beginPath();
   for(let i=0;i<=360;i++){
    const u=i/360,r=19+435*u,a=p-n*T*log(1+u)*1.44+.28*sin(t*2+j);
    g.lineTo(450+r*cos(a),270+.6*r*sin(a));
   }
   pen(pickInk("渦",ink(.27+.69*(.5+.5*sin(j*3+t)))),1+j%3,.58*L);
   const u=1-frac(t*.27+j*.381),a=p-n*T*log(1+u)*1.44+.28*sin(t*2+j),r=19+435*u;
   dot(450+r*cos(a),270+.6*r*sin(a),3,pickInk("飛沫",C[3]),L*sin(PI*u));
  }break;
 case 11:
  for(let j=0;j<n;j++){
   const x=56+788*j/(n-1);
   for(let k=0;k<63;k++){
    const u=frac(k/63+t*.77),birth=t-u/.77;
    if(sin(13*j/n-birth*4)+.55*cos(26*j/n+birth*3)<-.25)continue;
    const y=45+440*u*u;
    line(x,y,x,y+3+u*9,pickInk("水幕",ink(.52+.46*sin(j*.23+birth))),min(6,395/n),L*(1-.43*u));
   }
   dot(x,41,2.8,pickInk("光点",C[3]),L);
  }break;
 }
 g.restore();
}
