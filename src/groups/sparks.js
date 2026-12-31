// Pure trajectories keep scrubbing, stills and GIF frames reproducible.
const sparkRows=[
 ['Chrysanthemum Sky','夜空の八重菊','中心から色の異なる二重の光球を広げ、外側からゆっくり消します。','光の数を減らし、内側と外側の広がる速度を比べてください。','外輪の光点数',185,42,310,1],
 ['Weeping Gold','枝垂れ柳','高く伸びた光の筋が、長い尾を引いて地上に垂れ下がります。','残光を長くすると、枝の曲がり方が見えます。','枝の数',86,20,150,9],
 ['Tilted Halos','傾く光輪','傾きの異なる光の輪を同じ中心から順番に開きます。','輪を減らし、正面と真横で形が変わる様子を追ってください。','輪の数',5,2,9,19],
 ['Lake Festival','湖面の花火','遠くの岸から上がる花火を湖面に映し、反射だけを波で揺らします。','空と水面で同じ色を追い、輪郭を比べてください。','打ち上げ位置の数',4,2,7,15],
 ['Spinning Sparks','回転する火の輪','回転する光点から火花が接線方向に離れ、曲線の束を作ります。','回転する光点を二つにして、軌道の重なりを見てください。','光点の数',6,2,12,8],
 ['Tiny Embers','線香花火の枝先','揺れる火の玉から細い光が飛び、その先端でさらに枝分かれします。','速度を下げて、細い火花が分かれるタイミングを追ってください。','枝の数',17,5,32,17],
 ['Cascade Veil','光の滝','横一列の光が落ち、下に行くほど細い筋へと伸びていきます。','筋を少なくし、落下する光と下にたまる光の違いを見てください。','光の筋数',360,70,600,10],
 ['Fan Salute','扇の斉射','左右に開く光の列を時間差で重ね、扇の骨のような軌道を描きます。','本数を減らし、隣り合う列の時間差を比べてください。','扇の骨数',19,5,35,2],
 ['Second Bloom','二度咲く光','大きな輪の先端から小さな光の花が次々と開きます。','小さな花を減らすと、最初の光からのつながりが見えます。','小花の数',10,4,18,0],
 ['Spark Fountain','火の噴水','中心から飛び出す粒が放物線を描き、地面で小さく跳ね返ります。','残光を短くすると、跳ね返りの高さを比較できます。','火花の数',320,60,540,14],
 ['Spiral Bouquet','らせんの花束','複数のらせんをほどきながら、一粒ずつ光の色を変えます。','腕の数を変え、中心の密度の違いを観察してください。','らせんの腕数',5,2,10,23],
 ['Grand Finale','夜空の連続開花','高さと大きさの違う花火が、少しずつ時間をずらして重なります。','開花数を増やし、光が交わる場所の色を見てください。','開花数',8,3,13,11]
];
export const study_sparks={
 title:'花火と火花の軌跡',
 studies:sparkRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['残光％',100,15,190]],
  draw:scene=>sparksFrame(id,scene)
 }))
};
function sparksFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,trail],palette:C,d3}){
 const {PI,cos,sin,min,max,sqrt,abs,exp,floor}=Math,T=PI*2;
 const frac=x=>x-floor(x),clip=x=>max(0,min(1,x)),ease=x=>1-(1-clip(x))**2;
 let z=seed;
 const rnd=()=> (z=Math.imul(z,1664525)+1013904223>>>0)/4294967296;
 const phase=rnd(),t=frame*speed/4000+phase*2;
 const bg='#040714',ramp=d3.interpolateRgbBasis([bg,...C]);
 const tones=Array.from({length:101},(_,i)=>ramp(i/100)),ink=v=>tones[Math.round(clip(v)*100)];
 function dot(x,y,r,c,a=1){g.globalAlpha=clip(a);g.beginPath();g.arc(x,y,r,0,T);g.fillStyle=c;g.fill()}
 function glow(x,y,r,c,a=1){
  dot(x,y,r*4,c,a*.07);dot(x,y,r*1.85,c,a*.23);dot(x,y,r,c,a);
 }
 function line(x,y,X,Y,c,w,a){
  g.globalAlpha=clip(a);g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();
 }
 function spark(pos,u,c,len=.16,w=1.5,a=1){
  if(u<0||a<=0)return;
  const head=pos(u),span=min(u,len*trail/100);
  let prev=head;
  for(let k=1;k<=6;k++){
   const next=pos(u-k*span/6);
   line(...prev,...next,c,w*(1-k*.07),a*(1-k/6.5));prev=next;
  }
  glow(...head,w*1.18,c,a);
 }
 function burst(x,y,r,u,count,color,reflect=false){
  const saved=z; // A new burst must not reseed the other launch sites.
  z=(seed+floor(x*41+y*11))>>>0;
  const a=clip((1-u)*4);
  for(let i=0;i<count;i++){
   const p=T*i/count+phase,rho=r*(.55+.45*rnd()),c=ink(color+.25*rnd());
   const pos=q=>[x+rho*cos(p)*ease(q),y+rho*sin(p)*ease(q)+.46*r*q*q];
   spark(pos,u,pickInk("火花",c),.33,2.05,a);
   if(reflect){
    const [X,Y]=pos(u),v=371+(371-Y)*.46;
    for(let k=0;k<3;k++){
     const dx=12*sin(v*1.3+t*4+k)+5*cos(v*5-t);
     line(X+dx-5,v+k,X+dx+6,v+k,pickInk("反射",c),1.4,a*.46);
    }
   }
  }
  glow(x,y,7,pickInk("中心光",C[3]),exp(-u*16));
  z=saved;
 }
 g.save();g.lineCap='round';g.fillStyle=pickInk("夜空",bg);g.fillRect(0,0,900,540);
 for(let k=0;k<150;k++)dot(900*rnd(),540*rnd(),rnd()+.25,pickInk("星",C[2]),.12+.12*rnd());
 g.globalCompositeOperation='lighter';
 switch(id){
 case 0:
  for(let layer=0;layer<2;layer++){
   const u=frac(t*.32+.29-layer*.085),a=clip((1-u)*3.8),count=layer?floor(n*.58):n;
   for(let i=0;i<count;i++){
    const p=i*2.399963+phase,h=i/count*2-1,r=(layer?124:239)*sqrt(1-h*h);
    const pos=q=>[450+r*ease(q)*cos(p),226+r*ease(q)*sin(p)+78*q*q];
    spark(pos,u,pickInk("火花",ink((layer ? .68 : .31)+.31*rnd())),.36,2.1,a);
   }
  }break;
 case 1:
  for(let i=0;i<n;i++){
   const u=frac(t*.24+.47+i/n*.21),p=i*2.4,r=215+165*rnd();
   const pos=q=>[450+r*cos(p)*ease(q),139+78*sin(p)*q-231*q+643*q*q];
   spark(pos,u,pickInk("火花",ink(.48+.52*rnd())),.62,1.7,clip((1-u)*4));
   for(let k=0;k<6;k++){
    const q=max(0,u-rnd()*.004*trail),[x,y]=pos(q);
    dot(x+rnd()*6,y+12*rnd(),1,pickInk("火の粉",C[3]),sin(PI*u));
   }
  }break;
 case 2:
  for(let j=0;j<n;j++){
   const p=t*.45+T*j/n,u=frac(t*.29+j/n),c=ink(.32+.67*j/(n-1));
   for(let i=0;i<96;i++){
    const a=i*T/96;
    spark(q=>{const r=260*ease(q),x=r*cos(a),y=r*sin(a)*cos(p*.76);
     return [450+x*cos(p)-y*sin(p),270+.83*(x*sin(p)+y*cos(p))]},u,pickInk("火花",c),.16,1.9,clip(4*(1-u)));
   }
  }break;
 case 3:
  line(0,371,900,371,pickInk("岸辺",C[1]),1,.63);
  for(let j=0;j<110;j++){
   const x=900*rnd(),h=5+29*rnd();line(x,369,x,369-h,pickInk("岸辺",C[0]),8,.39);dot(x,369-h,1.3,pickInk("岸の灯り",C[3]));
  }
  for(let j=0;j<n;j++){
   const x=98+704*j/(n-1),y=124+102*rnd(),radius=106+44*rnd(),u=frac(t*.34+j/n+.3);
   if(u<.2)spark(q=>[x,365-(365-y)*ease(q*5)],u,pickInk("火花",C[3]),.09,2);
   else burst(x,y,radius,(u-.2)/.8,79,.28+.42*frac(j*.63),true);
  }break;
 case 4:
  for(let j=0;j<n;j++)for(let i=0;i<41;i++){
   const u=frac(i/41+t*.97),p=T*j/n+2.4*t-2.4*u,v=165+80*rnd();
   spark(q=>[450+91*cos(p)-v*q*sin(p),250+91*sin(p)+v*q*cos(p)+67*q*q],u,pickInk("火花",ink(.96-.41*u)),.27,1.95,1-u*u);
  }break;
 case 5:{
  const X=450+29*sin(t*1.7);
  line(434,0,X,210,pickInk("持ち手",C[1]),3,.72);glow(X,210,10,pickInk("火種",C[2]));dot(X,209,5,pickInk("火種",C[3]));
  for(let i=0;i<n;i++){
   const p=T*rnd(),u=frac(t*.83+i/n),r=86+145*rnd();
   const pos=q=>[X+r*q*cos(p),210+r*q*sin(p)+131*q*q];
   spark(pos,min(u,.62),pickInk("火花",C[2]),.43,1.5,clip((.72-u)*5));
   const [x,y]=pos(.62);
   for(let k=0;k<7;k++){
    const b=p+(k-3)*.39,v=89+140*rnd();
    spark(q=>[x+q*v*cos(b),y+q*v*sin(b)+340*q*q],u-.62,pickInk("枝先",C[3]),.26,1.65,clip((1-u)*6));
   }
  }break;
 }
 case 6:
  for(let j=0;j<n;j++){
   const x=46+808*rnd(),u=frac(t*(.31+.42*rnd())+rnd()),v=32*(rnd()-.5);
   spark(q=>[x+v*q+9*sin(x+t)*q*q,66+412*q*q],u,pickInk("火花",ink(.32+.62*rnd())),.24,1.51,1-u*.41);
   dot(x,485+12*sin(j+t),2,pickInk("光点",C[2]),u**3);
  }break;
 case 7:
  for(let j=0;j<n;j++)for(let k=0;k<3;k++){
   const p=2.19*(j/(n-1)-.5),u=frac(t*.43+k/3+.15*cos(p*3));
   spark(q=>[450+442*q*sin(p),503-672*q*cos(p)+244*q*q],u,pickInk("火花",C[k+1]),.37,2.6,clip((1-u)*4));
  }break;
 case 8:
  for(let i=0;i<n;i++){
   const p=T*i/n,u=frac(t*.31+.55+.07*cos(p*3));
   const pos=q=>[450+164*cos(p)*ease(q*2),244+157*sin(p)*ease(q*2)+71*q*q];
   spark(pos,min(.5,u),pickInk("火花",C[2]),.37,2,clip((.65-u)*6));
   if(u>=.5)burst(...pos(.5),76,(u-.5)*2,36,.27+.44*frac(i*.35));
  }break;
 case 9:
  for(let j=0;j<n;j++){
   const u=frac(rnd()+t*.5),v=(rnd()-.5)*669,h=95+341*rnd();
   spark(q=>{
    const p=q<.76?q/.76:(q-.76)/.24;
    return [450+v*q,477-4*h*p*(1-p)*(q<.76?1:.12)];
   },u,pickInk("火花",ink(.45+.55*rnd())),.095,1.48,clip((1-u)*5));
  }break;
 case 10:
  for(let j=0;j<n;j++)for(let i=0;i<72;i++){
   const u=frac(i/72+t*.21),a=T*j/n+t*.64,r=228+26*rnd();
   spark(q=>[450+r*q*cos(a+q*7),270+r*q*sin(a+q*7)],u,pickInk("火花",ink(.3+.67*frac(j*.28+u))),.038,1.55,clip((1-u)*6));
  }break;
 case 11:
  for(let j=0;j<n;j++){
   const u=frac(j/n+t*.42),x=108+684*frac(.618*j+phase),y=136+195*rnd();
   burst(x,y,95+108*rnd(),u,68,.23+.5*frac(j*.42));
  }break;
 }
 g.restore();
}
