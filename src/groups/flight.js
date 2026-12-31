// Positions are evaluated at an absolute time so previews and GIFs can seek freely.
const flightRows=[
 ['Sunset Flock','夕映えの大群','夕日の前を横切る鳥の密度を変え、帯のようにうねる群れを描きます。','鳥を増やすと、個々の羽ばたきが一つの濃淡に変わります。','鳥の数',1100,80,2200,1],
 ['Flying Chevron','雁のかぎ列','先頭から左右に広がる隊列へ、羽ばたきの位相差を伝えます。','列を長くして、先頭と後尾の動きを比べてください。','片側の羽数',9,2,16,5],
 ['Thermal Lift','上昇気流の螺旋','旋回しながら上昇する鳥の飛跡を、奥行きに応じて明暗を変えて描きます。','旋回数を減らすと一周ごとの高度差が広がります。','旋回数',3,1,6,0],
 ['Mirror Lake','水面すれすれ','湖面の上を滑空する鳥を映し、反射像を細い横縞に分けて揺らします。','波の幅を変えて、鳥と水面の像を比べてください。','波の幅',12,1,38,10],
 ['Wire Chorus','電線からの飛び立ち','たわんだ電線から一羽ずつ舞い上がり、隣の鳥へと動きが伝わります。','電線を増やし、列ごとにずれる離陸のタイミングを追ってください。','電線の本数',3,1,5,12],
 ['Turning Cloud','翻る鳥雲','ねじれた群れを回転させ、見る角度によって薄い幕が塊に変わる様子を描きます。','鳥を増やして、折り重なる場所に生まれる濃淡を見てください。','鳥の数',1500,150,2600,4],
 ['Night Passage','星空の渡り','星空を渡る鳥の軌道を、長さの異なる破線でたどります。','飛跡を伸ばし、星の点と移動する線を比べてください。','飛跡の長さ',54,8,100,15],
 ['Lunar Wheel','月を巡る輪','大きな月の周りを鳥が旋回し、月面を横切る瞬間に明暗が反転します。','輪を広げ、月の縁と群れが交わる場所を見てください。','旋回半径',157,70,222,18],
 ['Parting Stream','塔を避ける群れ','進路を遮る塔の両側へ鳥の流れが分かれ、通過後に再び合流します。','回り込む距離を変えて、群れの空白を観察してください。','迂回の幅',111,75,168,3],
 ['Canyon Glide','峡谷の滑空','手前と奥の岩壁を違う速度で流し、鳥が谷を抜ける奥行きを描きます。','岩壁を重ねると、遠くの鳥ほどゆっくり動いて見えます。','岩壁の層数',5,2,8,8],
 ['Wing Score','羽ばたきの連続写真','一羽の翼の開閉を時刻ごとに切り出し、弧に沿って並べます。','コマを増やし、翼の先が描く線を追ってください。','コマ数',13,4,25,9],
 ['Crosswind Ink','交差する飛跡','異なる高さから飛来する鳥の軌道を、細い光の線で幾重にも重ねます。','軌道を増やし、飛跡が束になって交差する位置を探してください。','軌道の数',96,12,168,19]
];
export const study_flight={
 title:'鳥の群れと飛跡',
 studies:flightRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['翼の大きさ％',100,55,155]],
  draw:scene=>flightFrame(id,scene)
 }))
};
function flightFrame(id,{ctx:g,pickInk=(_,ink)=>ink,values:[n,speed,size],frame,seed,palette:C,d3}){
 const {sin,cos,PI,abs,pow,exp,floor,min,max}=Math,T=2*PI,t=frame*speed/4100,s=size/100;
 let z=seed;
 const rnd=()=> (z=Math.imul(z,1664525)+1013904223>>>0)/4294967296;
 const phase=rnd()*T,fract=x=>x-floor(x),dark='#060c1b';
 const ramp=d3.interpolateRgbBasis([dark,...C]);
 const tones=Array.from({length:101},(_,i)=>ramp(i/100));
 const tone=x=>tones[max(0,min(100,Math.round(100*x)))];
 g.save();
 const sky=g.createLinearGradient(0,0,0,540);
 const stops=[[.12,.48,.8,.43],[.25,.63,.9,.99],[0,.06,.16,.03],[.17,.6,.95,.32],[.22,.67,.94,.54],[.96,.83,.7,.42],[0,.09,.18,.39],[0,.05,.12,.23],[.82,.94,.8,.52],[.45,.86,.71,.35],[.04,.12,.2,.05],[0,.03,.09,0]][id];
 stops.forEach((v,i)=>sky.addColorStop(i/3,tone(v)));
 g.fillStyle=pickInk("空",sky);g.fillRect(0,0,900,540);
 function disc(x,y,r,c,a=1){
  g.globalAlpha=a;g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,T);g.fill();
 }
 function trail(count,point,c,w=1,a=1){
  g.beginPath();
  for(let i=0;i<=count;i++)g.lineTo(...point(i/count));
  g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w;g.stroke();
 }
 function bird(x,y,r,f,c=dark,a=1,angle=0){
  const w=r*s,h=sin(f);
  g.save();g.translate(x,y);g.rotate(angle);g.scale(w,w);
  g.globalAlpha=a;g.fillStyle=c;g.beginPath();
  g.moveTo(-1,-.63*h);
  g.quadraticCurveTo(-.44,-.48-.18*h,0,-.07);
  g.quadraticCurveTo(.44,-.48-.18*h,1,-.63*h);
  g.quadraticCurveTo(.38,-.25-.16*h,.065,.09);
  g.lineTo(0,.22);g.lineTo(-.065,.09);
  g.quadraticCurveTo(-.38,-.25-.16*h,-1,-.63*h);g.fill();g.restore();
 }
 function ridges(j,total,base,drift){
  g.globalAlpha=1;g.fillStyle=pickInk("山並み",tone(.38*(1-j/total)));
  g.beginPath();g.moveTo(0,540);
  for(let x=0;x<=900;x+=3){
   const u=x+drift+j*182+phase*40;
   g.lineTo(x,base+sin(u*.008)*32+cos(u*.024)*10+sin(u*.052)*4+sin(u*.17)*2);
  }
  g.lineTo(900,540);g.fill();
 }
 switch(id){
 case 0:
  disc(604,269,119,pickInk("夕日",C[3]));for(let j=0;j<4;j++)ridges(j,4,394+j*43,t*5*(j+1));
  for(let j=0;j<n;j++){
   const x=fract(rnd()+t*.048)*960-30,p=x/105-t*.7+phase;
   const y=211+73*sin(p)+37*cos(p*1.76+t)+(rnd()+rnd()-1)*(74+54*cos(p+t));
   bird(x,y,3.6+5*pow(rnd(),4),t*7+rnd()*T,pickInk("鳥",dark),.58+.42*rnd(),.36*cos(p));
  }break;
 case 1:
  for(let j=0;j<15;j++)disc(fract(rnd()-t*.02)*1100-100,80+rnd()*390,35+rnd()*82,pickInk("光源",C[3]),.05);
  for(let i=-n;i<=n;i++){
   const u=i/n,x=450+u*385,y=129+abs(u)*273+23*sin(t*2+phase-abs(u)*4);
   bird(x,y,min(38,201/n)*(1-.38*abs(u)),t*5-abs(i)*.62,pickInk("鳥",tone(.03+.18*abs(u))),1,.13*sin(t+u*3));
  }break;
 case 2:
  for(let j=0;j<21;j++){
   const u=fract(rnd()+t*.058),p=j*2.4+phase;
   const pos=q=>[450+(81+225*q)*cos(q*n*T+p)+38*sin(q*6),567-590*q+39*sin(q*n*T+p)];
   const depth=.5+.5*sin(u*n*T+p);
   trail(75,v=>pos(u-v*.116),pickInk("飛跡",tone(.4+.5*depth)),1.7,.82);
   bird(...pos(u),9+10*depth,t*3+p,pickInk("鳥",C[3]),1,.43*cos(u*n*T+p));
  }break;
 case 3:{
  disc(665,235,84,pickInk("光源",C[3]));const shore=291;
  g.globalAlpha=1;g.fillStyle=pickInk("水面",tone(.43));g.fillRect(0,shore,900,249);
  const birds=Array.from({length:10},(_,j)=>[fract(rnd()+t*.065)*1060-80,121+rnd()*139+15*sin(t*2+j),10+27*rnd(),t*4+j]);
  for(const b of birds)bird(...b,pickInk('鳥',dark));
  // Reflect the actual sky in strips, using the same transform at thumbnail scale.
  const mirror=g.canvas;
  if(mirror){
   const scale=mirror.width/900;
   for(let y=0;y<249;y+=3){
    const dx=n*(.5+y/200)*(sin(.34*y+3*t)+.5*sin(y*.83-t));
    const sy=(shore-y-3)*scale;
    g.drawImage(mirror,0,sy,mirror.width,3*scale,dx,shore+y,900,3);
    if(dx)g.drawImage(mirror,dx>0?0:mirror.width-1,sy,1,3*scale,dx>0?0:900+dx,shore+y,abs(dx),3);
   }
  }
  for(let j=0;j<240;j++){
   const x=fract(rnd()+.02*t)*900,y=shore+rnd()*250;
   trail(1,u=>[x+u*24,y],pickInk("波紋",C[3]),1,.28);
  }break;
 }
 case 4:
  disc(210,158,99,pickInk("光源",C[3]),.87);
  for(let j=0;j<n;j++){
   const wire=u=>[900*u,123+331*(j+.5)/n+44*sin(PI*u+phase*.3)];
   trail(80,wire,pickInk("電線",dark),2);
   for(let i=0;i<16;i++){
    const u=(i+.5)/16,p=fract(t*.17-u*.58+j*.23+phase),h=max(0,sin(p*T));
    const [x,y]=wire(u);
    if(h<.03){disc(x,y-7,7*s,pickInk("支柱",dark));disc(x+4*s,y-13*s,4*s,pickInk("支柱",dark))}
    else bird(x+31*h,y-8-125*h,13,t*10+i,pickInk("鳥",dark));
   }
  }break;
 case 5:
  for(let j=0;j<n;j++){
   const a=rnd()*T,b=rnd()*2-1,p=a*2+t+phase,r=225+83*b*cos(p);
   const x=450+r*cos(a)+54*sin(p),y=265+r*.51*sin(a)+89*b*sin(p)+31*sin(a*3-t);
   bird(x,y,3.6+4*rnd(),t*8+j,pickInk("鳥",dark),.5+.45*rnd(),a+.5);
  }break;
 case 6:
  for(let j=0;j<410;j++)disc(rnd()*900,rnd()*540,rnd()*1.55,pickInk("星",C[3]),.5+.36*sin(j+t));
  for(let j=0;j<36;j++){
   const p=rnd()*T,y=rnd()*420+50,x=fract(rnd()+t*.067)*1340-50;
   const pos=q=>[q,y+40*sin(q/113+p)+.12*(450-q)];
   for(let k=0;k<n;k+=2)trail(1,v=>pos(x-4*k-4*v),pickInk("飛跡",tone(1-k/n*.48)),2.25,1-k/n);
   bird(...pos(x),6+7*rnd(),p+t*6,pickInk("鳥",C[3]),1,-.2);
  }break;
 case 7:
  disc(450,270,178,pickInk("光源",C[2]),.1);disc(450,270,161,pickInk("月",C[3]));
  for(let j=0;j<160;j++){
   const a=rnd()*T+t*.46,r=n+32*sin(a*3-t)+38*(rnd()-.5);
   bird(450+r*cos(a),270+r*sin(a),6+rnd()*10,t*6+j,pickInk("鳥",r<161?dark:C[3]),1,a+PI/2);
  }break;
 case 8:
  for(let j=0;j<540;j++){
   const x=fract(rnd()+t*.089)*940-20,d=(x-450)/132,b=rnd()*2-1;
   const y=270+67*b+Math.sign(b)*n*exp(-d*d)+10*sin(t+x/55+j);
   bird(x,y,4+rnd()*5,t*8+j,pickInk("鳥",dark),.75,-.6*d*exp(-d*d)*Math.sign(b));
  }
  disc(450,270,64,pickInk("塔",C[1]),.32);disc(450,270,46,pickInk("塔",C[0]));disc(450,270,31,pickInk("塔",dark));disc(450,270,16,pickInk("塔",C[3]));
  break;
 case 9:
  disc(675,133,66,pickInk("光源",C[3]));
  for(let j=0;j<n;j++){
   ridges(j,n,205+315*j/n,t*(12+125*(j/n)**2));
   for(let k=0;k<4;k++){
    const p=rnd()*T;
    bird(fract(rnd()+t*(.032+.15*j/n))*1070-85,99+218*j/n+39*sin(p+t),12+35*j/n,t*3+p,pickInk("鳥",dark),.46+.54*(j+1)/n,.3*sin(p+t));
   }
  }break;
 case 10:
  for(let j=0;j<n;j++){
   const u=j/(n-1),a=PI*u,x=89+722*u,y=380-186*sin(a)+34*sin(t+4*a+phase);
   bird(x,y,68,t*5-12*u,pickInk("鳥",tone(.3+.7*u)),.86,-.58*cos(a));
  }break;
 case 11:
  for(let j=0;j<n;j++){
   const u=j/n,p=phase+u*4.4,x=fract(rnd()+t*.071)*2020-40;
   const pos=q=>[q,270+153*sin(q*.008+p+t*.58)+61*cos(q*.016-p+t)+35*(u-.5)];
   trail(178,v=>pos(x-1110*v),pickInk("飛跡",tone(.33+.67*u)),1.5,.77);
   bird(...pos(x),7,t*6+j,pickInk("鳥",C[3]),1,.55*cos(x*.008+p+t*.58));
  }break;
 }
 g.restore();
}
