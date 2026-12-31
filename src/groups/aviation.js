// Illustrated flight studies. Motion is sampled from frame time, including scan-line offsets.
const flightDeckRows=[
 ['Fan Break','編隊飛行の扇','並んで飛ぶ機体が一斉に方向を変え、煙が扇状に広がります。','機数を減らして、煙の曲がり始めを追ってください。','機数',7,3,11,10],
 ['Turbofan','ジェットの回転翼','湾曲した羽根が円筒の内側で光を受け、中心の渦巻きと一緒に回ります。','羽根を減らして根元と先端の角度を比べてください。','羽根の枚数',22,9,38,19],
 ['Airship','飛行船の浮遊','骨組みに沿った細長い船体が、雲の層の間を揺れながら進みます。','骨の数を変え、丸い船体に沿う線の間隔を見てください。','輪状の骨の数',15,6,26,6],
 ['Wake Pair','翼端の双子渦','後ろから見た翼の両端で煙が互いに逆向きに巻き込みます。','巻きを緩め、左右の回転の向きを比べてください。','渦の巻き数',3,1,6,4],
 ['Orbital Routes','地球を結ぶ空路','経緯線の上を弧状の航路がまたぎ、光点が海を越えます。','航路を減らして地球の裏に隠れる瞬間を見てください。','空路の数',11,3,21,2],
 ['Holding Stack','上空の待機旋回','高さの違う長円のコースを機体が順に周回します。','層を減らして、直線から旋回へ入る瞬間を追ってください。','コースの層数',4,2,6,15],
 ['Artificial Horizon','姿勢計の水平線','中央の翼印を固定したまま、空と地面の境界が傾き上下します。','傾きをゼロにして、境界の上下だけを見てください。','最大の傾き °',31,0,68,23],
 ['Baggage Claim','手荷物の回転台','継ぎ目の並ぶベルトに載った鞄が、角を回りながら一周します。','鞄を減らして、持ち手の向きが変わる場所を見てください。','鞄の数',12,4,18,1],
 ['Wind Cone','滑走路脇の吹き流し','風が筒の付け根から先端へ伝わり、縞模様がしなります。','風を弱めて、先端が下がる様子を見てください。','風の強さ％',77,12,100,17],
 ['Gate Choreography','搭乗橋の伸縮','上空から見た駐機場で、搭乗橋が機体に向かって順に伸びます。','ゲートを増やし、隣り合う橋の動きの差を見てください。','ゲート数',4,2,6,14],
 ['Rolling Propeller','曲がるプロペラ','画面の上から下へ異なる時刻の回転翼を描き、一枚の像にします。','読み取り時間をゼロに戻し、まっすぐな羽根と比べてください。','読み取り中の回転角 °',136,0,360,12],
 ['Sky Weave','飛行機雲の交差','二方向に進む機体が空に白い帯を引き、古い雲ほど太く薄くなります。','雲の長さを変え、交差した跡が消える順番を見てください。','雲の長さ',560,130,880,10]
];
export const study_aviation={
 title:'空港と飛行の軌跡',
 studies:flightDeckRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['拡大率％',100,55,160]],
  draw:scene=>aviationFrame(id,scene)
 }))
};
function aviationFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,zoom],palette:C,d3}){
 const {PI,sin,cos,abs,min,max,sqrt,atan2,floor,hypot}=Math,T=PI*2,t=frame*speed/4000+seed*.093;
 const frac=x=>x-floor(x),rand=i=>frac(sin(97*i+seed)*5403),clip=x=>min(1,max(0,x));
 const [a,b,c,d]=C,ink='#060c1c',white='#f5f8ee';
 const ramp=d3.interpolateRgbBasis([ink,a,b,c,d,white]);
 const tones=Array.from({length:101},(_,i)=>ramp(i/100)),tone=x=>tones[Math.round(100*clip(x))];
 function fill(k,o=1){g.fillStyle=k;g.globalAlpha=o;g.fill()}
 function pen(k,w=1,o=1){g.strokeStyle=k;g.lineWidth=w;g.globalAlpha=o;g.stroke()}
 function box(x,y,w,h,k,o=1){g.fillStyle=k;g.globalAlpha=o;g.fillRect(x,y,w,h)}
 function disk(x,y,r,k,o=1,h=r){g.beginPath();g.ellipse(x,y,r,h,0,0,T);fill(k,o)}
 function ring(r,k,w=2){g.beginPath();g.arc(0,0,r,0,T);pen(k,w)}
 function path(m,fn,start=true){if(start)g.beginPath();for(let i=0;i<=m;i++)g.lineTo(...fn(i/m))}
 function line(x,y,X,Y,k,w=2,o=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);pen(k,w,o)}
 function polygon(points,k,o=1){g.beginPath();for(const p of points)g.lineTo(...p);g.closePath();fill(k,o)}
 function at(x,y,p,fn){g.save();g.translate(x,y);g.rotate(p);fn();g.restore()}
 function plane(x,y,p,r,k=white){
  at(x,y,p,()=>{
   g.scale(r,r);
   polygon([[28,0],[21,3],[7,4],[-7,25],[-11,25],[-5,4],[-20,3],[-26,10],[-28,10],[-25,0],[-28,-10],[-26,-10],[-20,-3],[-5,-4],[-11,-25],[-7,-25],[7,-4],[21,-3]],k);
   line(-20,0,-10,0,b,2)
  })
 }
 const polar=(r,p)=>[r*cos(p),r*sin(p)];
 // Constant speed around two straight segments and two semicircles.
 function circuit(u,w,r){
  let l=frac(u)*(4*w+T*r);
  if(l<2*w)return [l-w,-r,0];
  l-=2*w;
  if(l<PI*r)return [w+r*sin(l/r),-r*cos(l/r),l/r];
  l-=PI*r;
  if(l<2*w)return [w-l,r,PI];
  l-=2*w;return [-w-r*sin(l/r),r*cos(l/r),PI+l/r]
 }
 g.save();g.translate(450,270);g.scale(zoom/100,zoom/100);g.lineJoin='round';g.lineCap='round';
 const bg=g.createLinearGradient(0,-310,0,340);bg.addColorStop(0,ink);bg.addColorStop(1,tone(.32));
 box(-840,-520,1680,1040,pickInk("背景",bg));
 switch(id){
 case 0:{
  const u=1.47*frac(t*.145+.06),fade=clip((1.47-u)*4);
  for(let j=0;j<n;j++){
   const s=j*2/(n-1)-1,k=tone(.48+.46*j/(n-1));
   const point=v=>[-506+943*v-78*abs(s)*v*v,s*(50+157*v*v*v)];
   path(86,v=>point(v*u));pen(pickInk("飛行機雲",k),12,.17*fade);pen(pickInk("飛行機雲",k),5,.83*fade);
   const [x,y]=point(u),[X,Y]=point(u+.01);
   plane(x,y,atan2(Y-y,X-x),min(.82,4.6/n),pickInk("機体",white))
  }break}
 case 1:{
  disk(0,0,233,pickInk("吸気口の縁",b));disk(0,0,220,pickInk("吸気口の奥",ink));ring(226,pickInk("吸気口の縁",d),3);
  for(let j=0;j<n;j++){
   const p=T*j/n+t*.95;
   const blade=(v,s)=>polar(48+165*v,p+.48*v*v+s*T/n*(.69+.21*v));
   path(32,v=>blade(v,0));path(32,v=>blade(1-v,1),false);g.closePath();
   fill(pickInk("羽根",tone(.54+.32*sin(p*2))));pen(pickInk("羽根",c),1.3)
  }
  disk(0,0,55,pickInk("回転軸",a));ring(55,pickInk("回転軸",d));path(90,u=>polar(42*u,u*T*1.75+t*.95));pen(pickInk("回転軸",d),4);break}
 case 2:{
  for(let j=0;j<22;j++){
   const x=1250*(.5-frac(rand(j)+t*(.03+.004*(j%4)))),y=226*sin(j*17);
   disk(x,y,45+j*4,pickInk("雲",c),.13,8+j%5*3)
  }
  at(29*sin(t*.57),21*sin(t),.08*cos(t),()=>{
   for(const s of [-1,1])polygon([[-163,0],[-260,114*s],[-310,112*s],[-273,0]],pickInk("尾翼",b));
   box(-88,84,165,52,pickInk("客室",a));for(let i=-3;i<=3;i++)box(i*21-10,108,14,12,pickInk("窓",d));
   disk(0,0,294,pickInk("飛行船",b),1,109);
   for(let j=1;j<=n;j++){
    const p=j*PI/(n+1);
    disk(294*cos(p),0,15*sin(p),pickInk("骨組み",a),.16,109*sin(p));pen(pickInk("骨組み",c),1,.72)
   }
   for(let i=-3;i<=3;i++){path(80,u=>[294*cos(PI*u),29*i*sin(PI*u)]);pen(pickInk("骨組み",d),1.4,.7)}
   disk(0,-41,251,pickInk("反射",white),.22,18);
   line(104,119,143,119,pickInk("プロペラ",c),6);at(142,119,t*6,()=>line(0,-21,0,21,pickInk("プロペラ",d),4))
  });break}
 case 3:{
  for(const s of [-1,1])at(s*213,18,0,()=>{
   g.scale(s,1);
   for(let j=0;j<19;j++){
    path(200,u=>{
     const r=(147+j*2.2)*(1-u)+4,p=-PI/2+T*n*u+.22*sin(t*2-9*u);
     return [r*cos(p)-29*(1-u),r*sin(p)+38*u]
    });pen(pickInk("渦",tone(.52+.39*cos(j*.24-t))),1.7,.74)
   }
  });
  for(const s of [-1,1]){line(0,-112,s*184,-150,pickInk("主翼",d),9);disk(s*67,-106,16,pickInk("エンジン",b));disk(s*67,-106,11,pickInk("エンジン",ink))}
  disk(0,-113,29,pickInk("胴体",c));line(0,-128,0,-200,pickInk("胴体",d),7);line(-48,-182,48,-182,pickInk("胴体",d),5);break}
 case 4:{
  const view=(p,q,r)=>[r*cos(q)*sin(p+t*.22),r*sin(q),r*cos(q)*cos(p+t*.22)];
  disk(0,0,174,pickInk("地球",a));ring(174,pickInk("地球",c));
  function arc(fn,k,w,o){
   g.beginPath();let visible=false;
   for(let i=0;i<=110;i++){
    const [x,y,z]=fn(i/110);
    if(z>=0||hypot(x,y)>175){if(visible)g.lineTo(x,y);else g.moveTo(x,y);visible=true}else visible=false
   }pen(k,w,o)
  }
  for(let j=0;j<20;j++)arc(u=>view(j*T/20,PI*(u-.5),174),pickInk("経緯線",c),1,.43);
  for(let j=-5;j<=5;j++)arc(u=>view(u*T,j*.25,174),pickInk("経緯線",c),1,.43);
  for(let j=0;j<n;j++){
   const route=u=>view(j*2.4+u*1.9,.93*sin(j*8+2.8*u),174+(36+33*rand(j))*sin(PI*u));
   arc(route,pickInk("航路",tone(.51+.46*rand(j))),2,.9);
   const [x,y,z]=route(frac(t*.32+j*.62));if(z>=0||hypot(x,y)>175)disk(x,y,4,pickInk("都市",white))
  }break}
 case 5:
  for(let j=0;j<n;j++)at(0,(j-(n-1)/2)*302/(n-1),0,()=>{
   const lane=u=>{const [x,y]=circuit(u,208,127);return [x,y*.52]};
   path(200,lane);pen(pickInk("旋回経路",tone(.4+.55*j/n)),3);
   const p=frac(t*.133+j*.37),[x,y]=lane(p),[X,Y]=lane(p+.001);
   path(38,v=>lane(p-.14*v));pen(pickInk("飛跡",d),6,.7);
   plane(x,y,atan2(Y-y,X-x),.8,pickInk("機体",white))
  });break;
 case 6:{
  disk(0,0,237,pickInk("計器の枠",a));ring(232,pickInk("計器の枠",c),3);disk(0,0,221,pickInk("計器の枠",ink));
  at(0,0,n*PI/180*sin(t),()=>{
   g.beginPath();g.arc(0,0,182,0,T);g.clip();
   const h=58*sin(1.42*t);
   box(-190,-190,380,190+h,pickInk("空",c));box(-190,h,380,190-h,pickInk("地面",b));line(-190,h,190,h,pickInk("水平線",white),4);
   for(let j=-6;j<=6;j++)if(j){
    const w=j%2?21:45;line(-w,h+24*j,w,h+24*j,pickInk("目盛り",white),2)
   }
  });
  for(let i=-9;i<=9;i++)at(0,0,i*PI/18,()=>line(0,-194,0,i%3?-202:-214,pickInk("目盛り",d),4));
  for(const s of [-1,1]){line(117*s,0,35*s,0,pickInk("指示線",ink),13);line(35*s,0,35*s,18,pickInk("指示線",ink),13);line(117*s,0,35*s,0,pickInk("指示線",d),5)}
  disk(0,0,9,pickInk("指示線",ink));disk(0,0,4,pickInk("指示線",d));break}
 case 7:{
  for(const [r,k,w] of [[162,b,9],[113,a,94],[64,c,4]]){
   path(200,u=>circuit(u,194,r));pen(pickInk("ベルト",k),w)
  }
  for(let j=0;j<97;j++)at(...circuit(j/97+t*.094,194,113),()=>line(0,-46,0,46,pickInk("継ぎ目",ink),2,.75));
  for(let j=0;j<n;j++)at(...circuit(j/n+t*.094,194,113),()=>{
   const w=48+17*rand(j),h=45+17*rand(j+4);
   box(-w/2+4,-h/2+6,w,h,pickInk("影",ink));box(-w/2,-h/2,w,h,pickInk("手荷物",tone(.49+.42*rand(j+7))));
   box(-9,-h/2-6,18,8,pickInk("取っ手",ink));for(const s of [-1,1])box(s*w*.27-2,-h/2,4,h,pickInk("かばんの帯",a));
   box(0,-12,9,16,pickInk("札",white))
  });break}
 case 8:{
  box(-450,172,900,98,pickInk("滑走路",a));for(let i=-4;i<=4;i++)box(i*104-28,210,56,6,pickInk("白線",d));
  line(-226,219,-226,-180,pickInk("支柱",c),9);disk(-226,-181,10,pickInk("支柱",d));
  const point=(u,s)=>[-165+u*(186+3.19*n),-112+u*u*(219-n*2)+u*34*sin(8*u-3*t)+s*(64-37*u)];
  for(const s of [-1,1])line(-226,-122,...point(0,s),pickInk("支柱",d),2);
  for(let j=0;j<9;j++){
   path(18,v=>point((j+v)/9,1));path(18,v=>point((j+1-v)/9,-1),false);fill(pickInk("吹き流し",j%2?white:b))
  }
  disk(-165,-112,13,pickInk("口",ink),1,64);pen(pickInk("縁",d),3);break}
 case 9:{
  const step=780/n,r=step/70;
  box(-427,155,854,89,pickInk("地面",a));box(-427,156,854,9,pickInk("地面",c));
  for(let j=0;j<n;j++){
   const x=step*(j-(n-1)/2);
   at(x,-53,PI/2,()=>{g.scale(1,r/3.7);plane(0,0,0,3.7,pickInk("機体",white))});
   const u=.5+.5*cos(t*1.5-j*.9),X=x+step*.34,Y=152;
   const dx=(x+2.8*r-X)*u,dy=(13-Y)*u;
   at(X,Y,atan2(dy,dx),()=>{
    const len=hypot(dx,dy);box(0,-10,len,20,pickInk("搭乗橋",b));
    for(let i=0;i<len;i+=10)line(i,-10,i,10,pickInk("搭乗橋",c));
    disk(len,0,13,pickInk("回転部",d));disk(0,0,17,pickInk("回転部",c))
   });
   for(let i=-3;i<=3;i++)box(x+i*step/8-4,194,8,20,pickInk("目印",d),.8)
  }break}
 case 10:{
  disk(0,0,225,pickInk("枠",a));ring(225,pickInk("枠",c));ring(216,pickInk("枠",b));
  // Partition the rotor into horizontal exposure strips. Each records a later angle.
  for(let j=0;j<146;j++){
   const y=j*3-219,p=t*2.24+n*PI/180*j/146;
   g.save();g.beginPath();g.rect(-220,y,440,3);g.clip();
   for(let k=0;k<4;k++)at(0,0,p+k*PI/2,()=>{
    polygon([[0,-6],[132,-20],[209,-9],[209,9],[132,20],[0,6]],pickInk("プロペラ",k%2?d:c));
    box(180,-11,9,22,pickInk("先端",b))
   });g.restore()
  }
  disk(0,0,37,pickInk("軸",ink));ring(33,pickInk("軸",d));disk(0,0,16,pickInk("軸",b));break}
 case 11:
  for(let j=0;j<10;j++){
   const s=j%2?1:-1,x=s*(frac(t*.074+j*.382)*(1050+n)-500);
   const point=u=>[x-s*n*u,(j-4.5)*49+s*(x-s*n*u)*.39+u*u*37*sin(j+t+4*u)];
   for(let i=0;i<65;i++){
    const u=i/65;
    line(...point(u),...point((i+1)/65),pickInk("飛行機雲",j%2?d:c),2+21*u,(1-u)*.66)
   }
   plane(...point(0),atan2(.39,s),.68,pickInk("機体",white))
  }break;
 }
 g.restore()
}
