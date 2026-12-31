// Stylized landscapes, evaluated directly at the requested frame for GIF export.
const strataRows=[
 ['Fold Belt','うねる褶曲','圧縮を受けた地層を、山と谷が連なる断面として描きます。','層を増やし、山の頂上で縞が集まる様子を見てください。','地層の数',34,8,62,12],
 ['Fault Slip','断層のずれ','斜めの断層を境に、同じ縞を持つ二つの岩盤がずれます。','目立つ色の層を左右で追うと変位が分かります。','最大変位',142,35,215,1],
 ['Terrace Pool','石灰華の段丘','鉱物の縁に囲まれた水面を重ね、段丘を伝う水を光の筋で描きます。','段数を変えて、手前の縁と奥の水面の関係を見てください。','段数',10,4,18,11],
 ['River Bends','蛇行する川','川筋の両側に過去の流路を残し、曲がりながら流れる水を描きます。','曲がり方を変え、水と河岸の移動速度を比べてください。','蛇行の回数',3,1,6,13],
 ['Lava Fan','溶岩の分流','山頂から複数の溶岩流が斜面を分かれて下り、火口の上に火の粉が舞います。','流れを減らすと、溶岩の先端を追いやすくなります。','溶岩の筋',17,4,34,14],
 ['River Delta','河口の三角州','海に向かう流れを枝分かれさせ、河口に広がる水路を描きます。','分岐を増やし、本流から細い水路へ光が移る様子を追ってください。','分岐の深さ',6,3,8,0],
 ['Canyon Light','峡谷を渡る光','曲がりくねった岩壁の間を、細い日差しが移動します。','岩壁の層を減らして、谷底の輪郭を見てください。','岩壁の層数',14,4,26,9],
 ['Ridge Atlas','連峰の遠近','細かく折れた稜線を何層も重ね、異なる速度で横へ流します。','山を増やして、遠景が霞む様子を比べてください。','山の層数',12,4,22,15],
 ['Cave Drops','鍾乳洞の水滴','天井から下がる鍾乳石の先端を離れた水滴が、足元の水面に輪を作ります。','本数を減らし、水滴と波紋を一組ずつ追ってください。','鍾乳石の数',19,5,35,10],
 ['Caldera Rings','カルデラの等高線','火口湖を囲む尾根を、ずれながら重なる閉曲線で描きます。','等高線が密な斜面と広い斜面の違いを見てください。','等高線の数',36,10,70,16],
 ['Tidal Islands','潮でつながる島々','潮位に応じて海岸線を描き直し、浅瀬から島が姿を現す様子を表します。','島の数を変え、砂州が隣の島につながる瞬間を探してください。','島の数',9,4,16,11],
 ['Relief Mesh','隆起する地形網','格子を押し上げて移動する峰を作り、手前の斜面で奥の線を隠します。','格子を粗くすると、一つの交点が上下する様子を追えます。','格子の細かさ',45,14,72,20]
];
export const study_strata={
 title:'地層と地形の変化',
 studies:strataRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['起伏％',100,35,145]],
  draw:scene=>strataFrame(id,scene)
 }))
};
function strataFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,amp],art:R,palette:C,d3}){
 const {PI,sin,cos,abs,min,max,floor,exp,pow}=Math,T=2*PI,A=amp/100;
 let z=seed;
 const rnd=()=> (z=Math.imul(z,1664525)+1013904223>>>0)/4294967296;
 const phase=T*rnd(),t=frame*speed/4000+phase,frac=x=>x-floor(x);
 const dark=R?C[0]:'#060d1c',ramp=d3.interpolateRgbBasis([dark,...C]);
 const tones=Array.from({length:101},(_,i)=>ramp(i/100));
 const ink=u=>tones[max(0,min(100,Math.round(100*u)))];
 function dot(x,y,r,c,a=1){g.beginPath();g.arc(x,y,r,0,T);g.fillStyle=c;g.globalAlpha=a;g.fill()}
 function curve(steps,pos){
  g.beginPath();for(let j=0;j<=steps;j++)g.lineTo(...pos(j/steps));
 }
 function pen(c,w=1,a=1){g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w;g.stroke()}
 function fill(c,a=1){g.globalAlpha=a;g.fillStyle=c;g.fill()}
 function ridge(fn,c,edge){
  curve(300,u=>[u*900,fn(u*900)]);g.lineTo(900,610);g.lineTo(0,610);fill(c);
  if(edge)pen(edge,1.7);
 }
 function sky(){
  const grad=g.createLinearGradient(0,0,0,540);
  if(R){grad.addColorStop(0,R.bg);grad.addColorStop(.45,d3.interpolateRgb(R.bg,C[2])(.18));grad.addColorStop(1,C[1])}else{grad.addColorStop(0,ink(.18));grad.addColorStop(.59,ink(.91));grad.addColorStop(1,C[0])}
  g.fillStyle=pickInk("空",grad);g.fillRect(0,0,900,540);
 }
 g.save();g.lineJoin='round';g.lineCap='round';g.fillStyle=pickInk("地色",dark);g.fillRect(0,0,900,540);
 switch(id){
 case 0:
  for(let i=-7;i<=n+7;i++){
   const u=i/n,h=560*u,b=.48+.23*sin(i*1.72)+.16*cos(i*3.9);
   ridge(x=>h+A*(58*sin(x*.013+t*.53+u)+28*cos(x*.023-t*.42)+14*sin(.008*x+t+u*5)),pickInk("地層",ink(b)),pickInk("境界",ink(b+.17)));
  }break;
 case 1:
  for(const side of [-1,1]){
   g.save();const e=side*900;
   curve(3,u=>[[551,0],[551+e,0],[349+e,540],[349,540]][Math.round(u*3)]);g.closePath();g.clip();
   const d=n*.5*side*sin(t);
   for(let i=-8;i<34;i++){
    const h=i*23+d;
    ridge(x=>h+A*(17*sin((x+d*.374)*.01+phase)+8*cos(.029*(x+d*.374)+i*.13)),pickInk("地層",ink(.22+.5*frac(i*.381))),pickInk("境界",i%4===0?C[3]:dark));
   }g.restore();
  }
  curve(1,u=>[551-202*u,540*u]);pen(pickInk("断層",dark),5);break;
 case 2:
  sky();
  for(let j=0;j<n;j++){
   const u=j/n,y=45+500*u,lip=x=>y+(.42+u)*A*(28*sin(x*.014+j*.91)+12*cos(x*.025-j*.5)+3*sin(x*.081+t));
   ridge(x=>lip(x)-225/n,pickInk("段丘",ink(.39+.32*u)),pickInk("稜線",C[3]));
   for(let k=0;k<22;k++){
    const x=900*rnd();
    curve(6,q=>[x+q*28,lip(x)-125/n+sin(t*2+x+q*3)]);pen(pickInk("水面",C[3]),1.2,.57);
   }
   ridge(lip,pickInk("段丘",ink(.2+.19*u)),pickInk("稜線",C[3]));
   for(let k=0;k<86;k++){
    const x=900*rnd(),a=frac(rnd()+t*.62);
    curve(1,q=>[x,lip(x)+(a+q*.27)*290/n]);pen(pickInk("水面",C[3]),1,.46);
   }
  }break;
 case 3:{
  const pos=(u,q)=>[u*960-30,270+121*A*sin(T*n*u+t*.44+q)+19*A*sin(11*u-t*.8)];
  for(let j=30;j>=0;j--){
   curve(420,u=>pos(u,-j*.037));pen(pickInk("河岸",ink(.23+.055*cos(j*2)+j*.007)),72+j*4);
  }
  curve(420,u=>pos(u,0));pen(pickInk("河岸",C[3]),66);pen(pickInk("川",C[0]),56);pen(pickInk("川",C[1]),44);
  for(let j=0;j<215;j++){
   const u=frac(rnd()+t*.11),d=rnd()*33-16;
   curve(6,q=>{const [x,y]=pos(u+.012*q,0);return [x,y+d]});pen(pickInk("川",C[3]),1.4,.75);
  }break;
 }
 case 4:{
  const peak=282-98*A;
  for(let j=0;j<110;j++){
   const u=frac(t*.51+rnd()),dx=rnd()-.5;
   dot(450+dx*243*u,peak-180*u+23*sin(u*6+j),1+2*rnd(),pickInk("火の粉",C[2]),1-u);
  }
  ridge(x=>peak+max(0,abs(x-450)-53)*.82+4*sin(x*.1),pickInk("火山",ink(.22)),pickInk("火山",C[2]));
  for(let j=0;j<n;j++){
   const s=(j+.5)/n*2-1,h=frac(t*.18+rnd()),a=phase+j;
   const pos=u=>[450+s*(41+338*u)+u*(12*sin(u*21+a)+6*cos(u*56+j)),peak+u*(552-peak)];
   curve(140,pos);pen(pickInk("溶岩",C[0]),10);pen(pickInk("溶岩",C[2]),3);
   curve(38,u=>pos(h*(.74+.26*u)));pen(pickInk("溶岩",C[3]),4);
  }
  curve(1,u=>[398+104*u,peak]);pen(pickInk("溶岩",C[3]),6);break;
 }
 case 5:{
  function branch(x,y,span,depth){
   const len=500/(n+1),w=30*pow(.67,depth);
   for(const sign of depth===0?[0]:[-1,1]){
    const dx=sign*span*.5+(rnd()-.5)*span*.15,p=T*rnd();
    const pos=u=>[x+dx*u+A*min(16,span*.14)*sin(u*PI)*sin(p+u*4+t*.6),y+len*u];
    curve(19,pos);pen(pickInk("分流",C[0]),w+4);pen(pickInk("分流",ink(.47+.4*depth/n)),w);
    const flow=frac(t*.34)*(n+1)-depth;
    if(flow>=0&&flow<1)dot(...pos(flow),max(2.5,w*.18),pickInk("砂粒",C[3]));
    if(depth<n)branch(...pos(1),span/2,depth+1);
   }
  }
  branch(450,20,715,0);break;
 }
 case 6:
  for(let i=0;i<n;i++){
   const u=i/n;
   for(const side of [-1,1]){
    const wall=v=>[450+86*A*sin(v*7+t*.55)+24*sin(v*13+phase)+side*(32+500*u+17*cos(v*15+u*7)),540*v];
    curve(190,wall);g.lineTo(450+side*540,540);g.lineTo(450+side*540,0);
    fill(pickInk("岩肌",ink(.13+.62*u+.06*sin(i*4))));pen(pickInk("光",C[3]),1,.43);
   }
  }
  for(let i=0;i<60;i++){
   const x=425+165*sin(t*.63)+i;
   curve(1,u=>[x+188*u,540*u]);pen(pickInk("光",C[3]),2,.08*sin(i*PI/60));
  }break;
 case 7:
  sky();dot(617,142,74,C[3]);const mtn=R?d3.interpolateRgbBasis([d3.interpolateRgb(C[2],R.bg)(R.t*.92),C[1],C[0]]):null;
  for(let j=0;j<n;j++){
   const u=j/n;
   ridge(x=>{
    const p=(x+t*(6+115*u*u))*.011+phase+4*j;
    return 173+360*u+A*(43*sin(p)+23*cos(2.1*p)+9*sin(p*5)+4*sin(p*19)+2*cos(p*32));
   },R?mtn(u):ink(.67-.65*u),R?d3.interpolateRgb(mtn(u),R.bg)(.10):ink(.76-.67*u));
  }break;
 case 8:
  for(let j=0;j<n;j++){
   const x=(j+.5)*900/n,w=441/n,h=74+A*191*rnd(),u=frac(t*.68+rnd());
   curve(2,v=>[x+(v*2-1)*w,abs(v-.5)<.1?h:0]);fill(pickInk("岩壁",ink(.18+.42*rnd())));pen(pickInk("岩壁",C[2]),1);
   dot(x,h+(439-h)*u*u,4,pickInk("しずく",C[3]));
   g.beginPath();g.ellipse(x,450,2+u*58,1+u*14,0,0,T);pen(pickInk("しずく",C[2]),2,1-u);
   curve(2,v=>[x+(v*2-1)*w,abs(v-.5)<.1?534-h*.21:540]);fill(pickInk("反射",C[0]));
  }break;
 case 9:
  for(let j=n;j>0;j--){
   const u=j/n;
   curve(320,v=>{
    const a=v*T,r=61+299*u+A*(.45+.55*u)*(21*sin(3*a+t*.55)+14*cos(7*a-t+u*4)+9*sin(a*12+u*3));
    return [450+1.17*r*cos(a),270+.64*r*sin(a)];
   });fill(pickInk("湖面",ink(.12+.4*u)));pen(pickInk("等高線",ink(.93-.5*u)),1.5);
  }break;
 case 10:{
  const islands=Array.from({length:n},()=>[rnd()*900,rnd()*540,52+65*rnd()]);
  for(let x=0;x<900;x+=4)for(let y=0;y<540;y+=4){
   let h=0;
   for(const [X,Y,r] of islands)h+=exp(-((x-X)**2+(y-Y)**2)/(r*r));
   h+=A*(.06*sin(x*.067+y*.11)+.05*cos(.09*x-y*.053))-.32*sin(t);
   g.fillStyle=pickInk(h<.52?'海':h<.63?'海岸':'島',ink(h<.52?.18+h*.51:h<.63?.99:.81-.14*min(3,h)));
   g.fillRect(x,y,4,4);
  }break;
 }
 case 11:{
  const pos=(u,v)=>{
   const x=(u-.5)*9,y=(v-.5)*6;
   const h=exp(-.32*((x-1.5*sin(t))**2+(y-.9*cos(t))**2))+.55*exp(-.68*((x+2)**2+(y+1.1*sin(t))**2));
   return [450+x*(68+32*v)+49*y,125+359*v-A*205*h+12*sin(3*x+t+2*y)];
  };
  for(let j=0;j<=n;j++){
   const v=j/n;
   curve(n,u=>pos(u,v));g.lineTo(1100,650);g.lineTo(-200,650);fill(pickInk("地形",dark));
   curve(n,u=>pos(u,v));pen(pickInk("稜線",ink(.99-.55*v)),1.6);
   if(j<n)for(let i=0;i<=n;i++){
    curve(1,q=>pos(i/n,v+q/n));pen(pickInk("稜線",C[1]),1,.73);
   }
  }break;
 }
 }
 g.restore();
}
