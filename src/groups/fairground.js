// Night rides. Use absolute time so previews, scrubbing and exports agree.
const fairgroundRows=[
 ['Sky Chairs','空中ブランコの傘','傘の縁から吊られた椅子が、外へ広がりながら手前と奥を巡ります。','椅子を減らし、奥で小さくなる様子を追ってください。','椅子の数',18,6,32,10],
 ['Night Run','コースターの光跡','起伏のあるレールを光の列が駆け下ります。','車両を増やして山をまたぐ列を作ってください。','車両の数',9,2,19,2],
 ['Tea Dance','コーヒーカップの二重回転','円盤の上を巡るカップがそれぞれの速さで回ります。','取っ手の向きと台の回転方向を比べてください。','カップの数',7,3,12,6],
 ['Swinging Hull','振り子船の航跡','支点を中心に船が揺れ、船底の灯りが弧を描きます。','振れ角を広げ、両端でゆっくり向きが変わる様子を見てください。','振れ角 °',56,15,68,19],
 ['Drop Towers','落下塔の時間差','光の台がゆっくり上り、塔ごとに時間をずらして急降下します。','塔を増やし、落下の波を横に追ってください。','塔の数',5,2,9,1],
 ['Flying Horses','回転木馬の行進','縞の天蓋の下で木馬が上下しながら入れ替わります。','木馬を減らして奥と手前の動きを比べてください。','木馬の数',9,4,14,15],
 ['Star Arms','星形アームの公転','回転する腕の先で三つの座席が反対向きに回ります。','腕を増やし、隣り合う座席の軌道を比べてください。','腕の本数',5,3,9,23],
 ['Balloon Race','気球の昇降レース','色分けされた気球が籠を吊り、順番に浮かび上がります。','気球の数を変え、頂点を渡る波を見てください。','気球の数',6,3,9,4],
 ['Dodgem Floor','電動カートの光の轍','真上から見たカートが丸い角を曲がり、色の尾を残します。','車を増やして内側と外側の追い越しを見てください。','カートの数',10,4,20,12],
 ['Helter Skelter','らせん滑り台','縞模様の塔の周りを光が滑り、裏側で一度姿を消します。','巻き数を増やし、光が隠れる回数を見てください。','巻き数',4,2,7,17],
 ['Fairground Arch','入場門の走る電球','幾重ものアーチに沿って電球が点灯し、門を光が通り抜けます。','アーチを増やし、奥行きの変化を見てください。','アーチの数',7,3,12,14],
 ['Big Top','大テントの探照灯','縞のテントの背後から光の束が夜空を横切ります。','光を二本にして交差する位置を追ってください。','光の本数',6,2,12,10]
];
export const study_fairground={
 title:'夜の遊園地',
 studies:fairgroundRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['拡大率％',100,55,170]],
  draw:scene=>fairgroundFrame(id,scene)
 }))
};
function fairgroundFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,zoom],palette:C}){
 const {PI,sin,cos,atan2,pow,min,floor}=Math,T=2*PI,t=frame*speed/4000+seed*.093;
 const [a,b,c,d]=C,night='#060819',white='#fff5cd',frac=x=>x-floor(x);
 function fill(k,o){g.fillStyle=k;g.globalAlpha=o;g.fill()}
 function pen(k,w,o=1){g.strokeStyle=k;g.globalAlpha=o;g.lineWidth=w;g.stroke()}
 function box(x,y,w,h,k,o=1){g.fillStyle=k;g.globalAlpha=o;g.fillRect(x,y,w,h)}
 function dot(x,y,r,k=d,o=1,h=r){g.beginPath();g.ellipse(x,y,r,h,0,0,T);fill(k,o)}
 function ring(x,y,r,k,w=2,o=1,h=r){g.beginPath();g.ellipse(x,y,r,h,0,0,T);pen(k,w,o)}
 function line(x,y,X,Y,k,w=2,o=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);pen(k,w,o)}
 function shape(points,k,o=1){g.beginPath();for(const [x,y] of points)g.lineTo(x,y);g.closePath();fill(k,o)}
 function at(x,y,p,fn){g.save();g.translate(x,y);g.rotate(p);fn();g.restore()}
 function lamp(x,y,r,k=d,o=1){
  const h=g.createRadialGradient(x,y,0,x,y,5*r);h.addColorStop(0,k);h.addColorStop(1,'transparent');
  dot(x,y,5*r,h,o*.8);dot(x,y,r,k,o);dot(x,y,r*.45,white,o)
 }
 function canopy(w,y,h){
  for(let i=0;i<16;i++){
   const x=w*(i/8-1),X=x+w/8;
   shape([[0,y-h],[x,y],[X,y]],pickInk("傘",i%2?b:d));
   dot((x+X)/2,y,w/16,pickInk("傘",i%2?c:a),1,15)
  }
  line(0,y-h,0,y-h-33,pickInk("傘",c),3);lamp(0,y-h-33,6,pickInk("灯り",d));
  for(let j=0;j<=32;j++)dot(w*(j/16-1),y,3,pickInk("灯り",white),.62+.38*sin(j-t*4))
 }
 g.save();box(0,0,900,540,pickInk("夜空",night));g.translate(450,270);g.scale(zoom/100,zoom/100);g.lineCap='round';
 const sky=g.createLinearGradient(0,-270,0,270);sky.addColorStop(0,night);sky.addColorStop(1,a);box(-900,-520,1800,1040,pickInk("夜空",sky),.48);
 for(let j=0;j<110;j++)dot(491*sin(j*24+seed),275*cos(j*73),1.4,pickInk("星",d),.48+.35*cos(t+j));
 switch(id){
 case 0:case 5:{
  const swing=id===0,w=swing?186:273,y=swing?-117:-119;
  dot(0,193,w+27,pickInk("台座",b),.66,44);ring(0,193,w+27,pickInk("台座",c),3,1,44);
  const rides=Array.from({length:n},(_,j)=>({p:T*j/n+t*.65,j})).sort((l,r)=>sin(l.p)-sin(r.p));
  function ride({p,j}){
   const z=sin(p),x=cos(p),s=.8+.21*z,k=j%2?c:d;
   if(swing){
    const X=x*(303+35*sin(t*.8)),Y=85+93*z+9*sin(2*t+j);
    for(const l of [-1,1])line(w*x,y+25*z,X+l*13*s,Y,pickInk("吊り線",b),2);
    at(X,Y,-x*.42,()=>{box(-17*s,0,34*s,15*s,pickInk("椅子",k));lamp(0,11*s,4*s,pickInk("灯り",d))})
   }else{
    const X=x*246;
    line(X,y,X,186+38*z,pickInk("ポール",c),3);
    at(X,34+37*z+26*sin(3*t+j*2),0,()=>{
     g.scale(s,s);dot(0,0,41,pickInk("馬",k),1,18);
     for(const l of [-1,1]){line(24*l,4,39*l,25,pickInk("馬",k),8);line(39*l,25,29*l,39,pickInk("馬",k),6)}
     line(-23,0,-35,-33,pickInk("馬",k),18);dot(-45,-32,18,pickInk("馬",k),1,10);dot(-39,-35,3,pickInk("目",night));
     line(32,-6,53,17,pickInk("馬",b),9);box(-14,-18,29,15,pickInk("鞍",a));lamp(0,-12,4,pickInk("灯り",d))
    })
   }
  }
  for(const r of rides)if(sin(r.p)<0)ride(r);
  box(-21,y,42,310,pickInk("支柱",a));box(-8,y,9,310,pickInk("支柱",c));ring(0,y,w,pickInk("回転軸",b),7,1,25);
  for(const r of rides)if(sin(r.p)>=0)ride(r);
  canopy(w+12,y,79);break}
 case 1:{
  const rail=x=>-12+103*sin(.012*x)+53*cos(.021*x+.6);
  for(let x=-800;x<=800;x+=32){
   line(x,rail(x),x,245,pickInk("支柱",b),3,.6);line(x,rail(x),x+32,245,pickInk("支柱",b),1,.45)
  }
  for(let x=-820;x<=820;x+=5){
   for(const u of [0,12])line(x,rail(x)+u,x+5,rail(x+5)+u,pickInk("レール",c),2);
   if(x%10===0)line(x,rail(x),x,rail(x)+12,pickInk("レール",d),1)
  }
  for(let j=0;j<n;j++){
   const x=(948+22*n)*frac(t*.22)-474-22*j;
   at(x,rail(x),atan2(rail(x+1)-rail(x-1),2),()=>{
    box(-10,-16,20,13,pickInk("車両",C[1+j%3]));lamp(0,-14,5,pickInk("前照灯",d));dot(-6,-2,3,pickInk("車輪",d));dot(6,-2,3,pickInk("車輪",d))
   })
  }break}
 case 2:case 6:{
  const cups=id===2,r=cups?164:161;
  dot(0,0,231,pickInk("回転台",a),.63);ring(0,0,231,pickInk("回転台",c),3);ring(0,0,222,pickInk("回転台",b),4);
  for(let j=0;j<n;j++){
   const p=T*j/n+t*.48;
   at(0,0,p,()=>{
    line(0,0,r,0,pickInk("アーム",b),cups?2:14);line(0,0,r,0,pickInk("アーム",d),2);
    at(r,0,cups?t*(j%2?1.3:-1.6):-2.2*t+j,()=>{
     if(cups){
      const R=min(49,345/n);
      ring(R*1.11,0,R*.32,pickInk("カップ",d),6);dot(0,0,R,pickInk("カップ",C[j%3]));ring(0,0,R,pickInk("カップ",d),4);
      for(let k=0;k<10;k++)dot(.78*R*cos(k*T/10),.78*R*sin(k*T/10),3,pickInk("装飾",c));
      dot(0,0,R*.55,pickInk("内側",night));lamp(0,0,5,pickInk("灯り",d))
     }else for(let k=0;k<3;k++)at(0,0,k*T/3,()=>{
      line(0,0,42,0,pickInk("アーム",c),6);dot(42,0,13,pickInk("座席",C[k+1]));lamp(42,0,5,pickInk("ランプ",d))
     })
    })
   })
  }
  dot(0,0,46,pickInk("中心",b));ring(0,0,37,pickInk("中心",d));lamp(0,0,16,pickInk("灯り",d));break}
 case 3:{
  const angle=u=>n*PI/180*sin(u);
  for(const s of [-1,1])line(0,-142,210*s,211,pickInk("支柱",b),17);
  for(let j=1;j<70;j++){
   const p=angle(t-j*.011);dot(-331*sin(p),331*cos(p)-142,4,pickInk("航跡",c),1-j/70)
  }
  at(0,-142,angle(t),()=>{
   for(const s of [-1,1])line(0,0,138*s,270,pickInk("腕",c),5);
   shape([[-169,244],[-96,266],[96,266],[169,244],[107,313],[0,332],[-107,313]],pickInk("船",b));
   for(let i=-6;i<=6;i++)lamp(23*i,307-i*i*1.3,5,pickInk("灯り",d))
  });lamp(0,-142,15,pickInk("灯り",d));break}
 case 4:{
  const gap=760/n;
  for(let j=0;j<n;j++){
   const x=gap*(j-(n-1)/2),p=frac(.22*t-j/n);
   const y=p<.66?174*cos(PI*p/.66):p<.8?-174:-174+348*((p-.8)/.2)**2;
   for(const s of [-1,1])line(x+19*s,-199,x+19*s,209,pickInk("塔",b),6);
   for(let k=0;k<16;k++)line(x-19,201-25*k,x+19,176-25*k,pickInk("塔",c),1.4);
   lamp(x,-207,6,pickInk("灯り",d));box(x-36,y-11,72,22,pickInk("客席",c));for(let i=-2;i<=2;i++)lamp(x+14*i,y,4,pickInk("灯り",d));
   box(x-37,207,74,9,pickInk("塔",d))
  }break}
 case 7:{
  const w=757/n,r=min(84,w*.42);
  for(let j=0;j<n;j++){
   const p=t-j*T/n;
   at(w*(j-(n-1)/2),-22+109*sin(p),.1*cos(p),()=>{
    for(const s of [-1,1])line(s*r*.64,r*.7,s*r*.22,r*1.4,pickInk("ロープ",c),2);
    for(let k=0;k<3;k++)dot(0,0,r*(1-k*.33),pickInk("気球",C[(j+k)%3+1]),1,r*1.08);
    box(-r*.24,r*1.34,r*.48,r*.32,pickInk("かご",b));lamp(0,r*1.35,5,pickInk("灯り",d))
   })
  }break}
 case 8:{
  const road=(p,r)=>{
   const x=cos(p),y=sin(p);
   return [r*x*(1+.42*y*y),r*.55*y*(1+.42*x*x)]
  };
  for(const r of [141,391])for(let j=0;j<88;j++)dot(...road(T*j/88,r),3,pickInk("コース",c));
  for(let j=0;j<n;j++){
   const r=178+60*(j%4),p=j*2.4+t*129/r,k=C[1+j%3];
   for(let i=1;i<=25;i++)dot(...road(p-i*.012,r),4,pickInk("光跡",k),1-i/25);
   const [x,y]=road(p,r),[X,Y]=road(p+.006,r);
   at(x,y,atan2(Y-y,X-x),()=>{
    dot(0,0,29,pickInk("カート",night),1,18);ring(0,0,27,pickInk("カート",k),3,1,16);box(-13,-10,24,20,pickInk("カート",k));
    for(const s of [-1,1])lamp(19,7*s,3,pickInk("灯り",d))
   })
  }break}
 case 9:{
  const point=u=>[cos(T*n*u)*182,-142+345*u+sin(T*n*u)*23];
  function track(front){
   for(let i=0;i<480;i++)if((sin(T*n*(i+.5)/480)>0)===front){
    line(...point(i/480),...point((i+1)/480),pickInk("滑り台",front?c:b),12)
   }
   for(let j=0;j<4;j++){
    const v=frac(.14*t+j*.229);
    if((sin(T*n*v)>0)===front)lamp(...point(v),10,pickInk("光点",d))
   }
  }
  track(false);
  for(let j=0;j<12;j++)box(-109+j*18,-157,18.5,381,pickInk("塔",j%2?b:a));
  track(true);canopy(135,-150,62);break}
 case 10:{
  for(let j=n-1;j>=0;j--){
   const s=pow(.78,j*6/n),r=310*s,y=134-121*s;
   for(const sign of [-1,1])line(sign*r,y,sign*r,134+91*s,pickInk("門",b),10*s);
   g.beginPath();g.ellipse(0,y,r,224*s,0,PI,T);pen(pickInk("門",b),16*s);
   for(let i=0;i<=36;i++){
    const p=i*PI/36,q=.5+.5*cos(i*.51-4*t-j*.96);
    lamp(r*cos(p),y-224*s*sin(p),s*(3+4*q),pickInk("電球",j%2?c:d),.35+.65*q)
   }
   for(const sign of [-1,1])for(let k=1;k<=9;k++)dot(sign*r,y+22*k*s,4*s,pickInk("電球",d),.6+.4*sin(t*4-k+j))
  }break}
 case 11:{
  for(let j=0;j<n;j++){
   const x=j%2?291:-291,p=.68*sin(t*.73+j*2.4)-x*.001,X=x+630*p;
   const h=g.createLinearGradient(x,180,X,-298);h.addColorStop(0,C[j%3+1]);h.addColorStop(1,'transparent');
   shape([[x,190],[X-100,-390],[X+100,-390]],pickInk("光束",h),.62)
  }
  for(let j=0;j<16;j++)box((j-8)*30,60,30.4,153,pickInk("テント",j%2?a:c));
  canopy(279,61,139);
  box(-52,152,104,61,pickInk("入り口",night));dot(0,152,52,pickInk("入り口",night));
  for(let j=0;j<=16;j++)lamp(58*cos(j*PI/16),151-58*sin(j*PI/16),4,pickInk("灯り",d));
  shape([[0,-111],[65,-100+8*sin(3*t)],[0,-88]],pickInk("旗",d));
  for(const s of [-1,1])lamp(291*s,190,11,pickInk("灯り",d));break}
 }
 g.restore()
}
