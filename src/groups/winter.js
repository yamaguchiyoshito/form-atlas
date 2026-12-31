// Frame-based winter scenes. Seeded geometry is shared by thumbnails and exports.
const winterRows=[
 ['Lamplit Snow','街灯に浮かぶ雪','夜の街で街灯の下を通る雪だけが強く光ります。','雪を減らし、一粒が光の中に入って出るまでを追ってください。','雪の数',950,150,2100,9],
 ['Ground Blizzard','地吹雪の筋','雪原の表面を薄い雪の筋が走り、起伏に沿って吹き上がります。','風に沿う筋を減らして、尾根を越える位置を見てください。','雪の筋数',175,30,310,5],
 ['Icicle Chimes','つららの滴','長さの違うつららの先に水滴がたまり、少しずつ時刻をずらして落ちます。','本数を減らし、水滴が落ちる直前のふくらみを見てください。','つららの本数',21,5,38,10],
 ['Pack Ice','流氷の水路','上空から見た氷の板が流れ、板の間を暗い水路が縫っていきます。','氷の列を減らし、隣り合う列の速度差を比べてください。','流氷の列数',6,3,11,0],
 ['Blue Fissure','氷河の裂け目','氷の断面を何層も重ね、裂け目の奥へ光が届く様子を描きます。','断面の数を減らし、両側の氷壁の輪郭を比べてください。','氷壁の層数',17,5,30,10],
 ['Frozen Bubbles','氷に閉じ込めた泡','湖面に重なる扁平な気泡を、深さごとに異なる視差で描きます。','気泡の列を減らし、視点の移動で重なり方が変わる様子を見てください。','気泡の列数',24,6,42,19],
 ['Diamond Dust','細氷のきらめき','小さな氷の粒が漂い、向きがそろった瞬間だけ十字の光が現れます。','粒を少なくして、きらめきが移る方向を追ってください。','氷の粒数',510,50,950,2],
 ['Cornice','雪庇を越える風','雪の稜線から粉雪が舞い上がり、風下へ薄く広がります。','粉雪を増やし、稜線の上で風の形が見える位置を探してください。','粉雪の数',1400,150,2600,4],
 ['Glacier Tunnel','氷の回廊','青い氷の層が手前へ広がり、曲がった空洞の奥へ進みます。','層を減らすと、奥と手前で輪郭が変わる様子が見えます。','回廊の層数',32,9,56,11],
 ['Skating Lines','氷上の滑走跡','凍った湖を滑る光点が、弧をつなぎながら細い軌跡を残します。','光点を一つにして、曲がるたびにできる線の重なりを見てください。','滑走する光点',5,1,10,15],
 ['Snow Village','雪屋根の灯り','雪が積もった家々の窓が暮れゆく空の下で順番に明滅します。','家を減らし、窓ごとの明るさの変化を見比べてください。','一列の家の数',8,4,14,1],
 ['Winter Globe','雪の小宇宙','ガラス球の中で、雪の粒が巻き上がってからゆっくり沈みます。','速度を下げ、渦がほどけて雪が降り始める瞬間を追ってください。','球の中の雪',650,80,1350,3]
];
export const study_winter={
 title:'雪と氷の風景',
 studies:winterRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['光の強さ％',100,35,150]],
  draw:scene=>winterFrame(id,scene)
 }))
};
function winterFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,light],palette:C,d3}){
 const {PI,sin,cos,max,min,abs,exp,sqrt,pow,floor}=Math,T=2*PI,L=light/100;
 let z=seed;
 const rnd=()=> (z=Math.imul(z,1664525)+1013904223>>>0)/4294967296;
 const t=frame*speed/4000+rnd()*T,frac=x=>x-floor(x),clip=x=>max(0,min(1,x));
 const bg='#050a18',ramp=d3.interpolateRgbBasis([bg,...C]);
 const shades=Array.from({length:121},(_,i)=>ramp(i/120)),ink=x=>shades[Math.round(120*clip(x))];
 function fill(c,a=1){g.fillStyle=c;g.globalAlpha=clip(a);g.fill()}
 function stroke(c,w,a=1){g.strokeStyle=c;g.lineWidth=w;g.globalAlpha=clip(a);g.stroke()}
 function line(x,y,X,Y,c,w=1,a=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);stroke(c,w,a)}
 function dot(x,y,r,c,a=1){g.beginPath();g.arc(x,y,r,0,T);fill(c,a)}
 function poly(points,c,a=1){g.beginPath();for(const p of points)g.lineTo(...p);g.closePath();fill(c,a)}
 function glow(x,y,r,c,a){
  const grad=g.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,c);grad.addColorStop(1,'transparent');dot(x,y,r,grad,a*L);
 }
 function sky(c){
  const grad=g.createLinearGradient(0,0,0,530);grad.addColorStop(0,bg);grad.addColorStop(.67,c);grad.addColorStop(1,C[0]);
  g.fillStyle=grad;g.fillRect(0,0,900,540);
 }
 function hill(fn,c){
  g.beginPath();g.moveTo(0,560);for(let x=0;x<=900;x+=3)g.lineTo(x,fn(x));g.lineTo(900,560);fill(c);
 }
 g.save();g.lineCap='round';g.lineJoin='round';g.fillStyle=pickInk("背景",bg);g.fillRect(0,0,900,540);
 switch(id){
 case 0:
  sky(pickInk("夜空",ink(.28)));hill(x=>437+17*cos(x*.009),pickInk("地面",ink(.37)));
  for(let j=0;j<5;j++){
   const s=1/(1+.58*j),x=262+671*(1-s),y=390+84*s,h=y-356*s;
   line(x,y,x,h,pickInk("街灯の柱",bg),12*s);line(x,h,x+68*s,h,pickInk("街灯の柱",bg),11*s);
   poly([[x+41*s,h+13*s],[x+97*s,h+13*s],[x+188*s,y],[x-65*s,y]],pickInk("灯り",C[3]),.065*L);
   glow(x+68*s,h+20*s,136*s,pickInk("灯り",C[2]),.66);
   line(x+45*s,h+7*s,x+93*s,h+7*s,pickInk("灯り",C[3]),13*s,L);
  }
  for(let i=0;i<n;i++){
   const d=rnd(),y=frac(rnd()+t*(.06+.24*d))*560-10,x=frac(rnd()+t*.038+.016*sin(i+y*.02))*910-5;
   let v=0;for(let j=0;j<5;j++){const s=1/(1+.58*j),dx=x-(262+671*(1-s)+68*s),dy=y-(390-272*s);if(dy>0&&dy<356*s)v=max(v,exp(-((dx/(27*s+dy*.32))**2))*s)}
   dot(x,y,.7+2.3*d,pickInk("雪",C[3]),L*(.09+.27*d+v));
  }break;
 case 1:
  sky(pickInk("空",C[2]));dot(641,163,71,pickInk("太陽",C[3]),L);
  for(let j=0;j<5;j++)hill(x=>244+61*j+29*sin(.012*x+j),pickInk("雪原",ink(.89-.13*j)));
  for(let j=0;j<n;j++){
   const u=rnd(),x=frac(rnd()+t*(.2+.46*u))*1230-285,y=253+245*u;
   g.beginPath();for(let k=0;k<48;k++){
    const X=x+k*6;g.lineTo(X,y+29*sin(.012*X+4*u)-53*exp(-((X-515)**2)/8300)*sin(7*u+t));
   }stroke(pickInk("雪",C[3]),.7+u,L*(.07+.45*u));
  }break;
 case 2:
  sky(pickInk("空",ink(.24)));
  for(let j=0;j<n;j++){
   const step=900/n,x=(j+.5)*step,h=128+270*rnd(),w=step*.48,p=frac(rnd()+t*(.3+.46*rnd()));
   poly([[x-w,0],[x+w,0],[x+w*.4,h*.65],[x,h]],pickInk("つらら",ink(.31+.28*rnd())));
   poly([[x-w,0],[x+w*.1,0],[x,h]],pickInk("つらら",C[2]),.59*L);line(x-w*.8,0,x,h,pickInk("縁",C[3]),1.7,L);
   const y=h+3+max(0,p-.54)**2*2070,r=2+5*min(1,p/.54);
   dot(x,y,r,pickInk("しずく",C[1]));dot(x-r*.28,y-r*.33,r*.46,pickInk("水滴の光",C[3]),L);
  }break;
 case 3:
  sky(pickInk("水路",C[0]));
  for(let j=0;j<n;j++){
   const h=540/n,w=h*1.45;
   for(let i=0;i<Math.ceil(900/w)+1;i++){
    const x=frac((i+t*(.18+.09*sin(j)))/(Math.ceil(900/w)+1))*(Math.ceil(900/w)+1)*w-w*.5;
    const y=(j+.5)*h,p=rnd()*T+.16*sin(t+j),pts=[];
    for(let k=0;k<8;k++){
     const a=p+k*T/8,r=.34+.16*rnd();pts.push([x+r*w*cos(a),y+r*h*sin(a)]);
    }
    poly(pts.map(([X,Y])=>[X,Y+6]),pickInk("氷の側面",C[1]));poly(pts,pickInk("流氷",ink(.65+L*.32*rnd())));stroke(pickInk("縁",C[3]),1.8,L*.74);
   }
  }break;
 case 4:
  for(let j=0;j<n;j++)for(const side of [-1,1]){
   const u=j/n;
   g.beginPath();g.moveTo(450+side*550,0);
   for(let y=0;y<=540;y+=3){
    const x=450+67*sin(y*.012+t*.31)+side*(18+u*531+22*sin(y*.028+u*13)+7*cos(y*.09+u*22));
    g.lineTo(x,y);
   }
   g.lineTo(450+side*550,540);
   fill(pickInk("氷壁",ink(.09+.69*u+.086*sin(j*4+t))));stroke(pickInk("層の輪郭",C[3]),1.7,L*(.21+.59*u));
  }break;
 case 5:
  sky(pickInk("氷",ink(.24)));
  for(let j=0;j<n;j++){
   const x=42+816*rnd(),y=30+510*rnd(),r=12+43*rnd();
   for(let k=0;k<7;k++){
    const d=k/7,X=x+sin(t*.69)*d*98+8*sin(j+k),Y=y-k*r*.52,R=r*(.36+rnd()*.7);
    g.beginPath();g.ellipse(X,Y,R,R*.36,.1*cos(j),0,T);fill(pickInk("気泡",C[2]),.11+.25*d);stroke(pickInk("気泡の縁",C[3]),1.5,L*(.24+.62*d));
    line(X-R*.49,Y-R*.21,X+R*.12,Y-R*.28,pickInk("反射",C[3]),1,L*.69);
   }
  }break;
 case 6:
  sky(pickInk("空",ink(.32)));glow(576,187,249,pickInk("光のにじみ",C[2]),.48);
  for(let j=0;j<n;j++){
   const y=frac(rnd()+t*.055)*540,x=frac(rnd()+.018*sin(t+j))*900,s=pow(.5+.5*cos(t*3+j+x*.01),17),r=2+18*s;
   dot(x,y,1+rnd(),pickInk("結晶",C[3]),L*(.42+s));line(x-r,y,x+r,y,pickInk("閃光",C[3]),1,L*s);line(x,y-r*1.5,x,y+r*1.5,pickInk("閃光",C[3]),1,L*s);
   if(s>.5)glow(x,y,21,pickInk("閃光",C[3]),s*.74);
  }break;
 case 7:{
  sky(pickInk("空",C[1]));const ridge=x=>196+abs(x-364)*.5+6*sin(x*.05);
  hill(ridge,pickInk("雪庇",C[3]));hill(x=>ridge(x)+max(0,355-x)*.69+22,pickInk("斜面",C[0]));
  for(let j=0;j<n;j++){
   const u=frac(rnd()+t*(.27+.36*rnd())),x=353+u*580,h=126*rnd();
   dot(x,207-4*h*u*(1-u)+92*u*u+18*sin(9*u-t+j),.6+rnd()*1.7,pickInk("雪",C[3]),L*(1-u));
  }break;
 }
 case 8:
  for(let j=n-1;j>=0;j--){
   const u=(j+frac(t*.12))/n,r=14+780*u**2;
   g.beginPath();
   for(let i=0;i<=180;i++){
    const a=T*i/180,h=r*(1+.09*sin(a*5+5*u+t*.51)+.046*cos(9*a-u*11));
    g.lineTo(450+117*(1-u)*sin(t*.43+u*4)+h*cos(a),268+h*.71*sin(a));
   }
   fill(pickInk("氷壁",ink(.07+.52*u+.16*cos(51*u))));stroke(pickInk("輪郭",C[3]),1+3*u,L*.55);
  }break;
 case 9:
  sky(pickInk("氷",ink(.45)));
  for(let j=0;j<n;j++){
   const f=q=>[450+339*sin(q+j*2.4)+43*cos(q*3+j),270+135*sin(q*2+j)+58*cos(q*3.4+j)];
   for(let k=0;k<285;k++){
    const p=t*.87-k*.014;line(...f(p),...f(p-.014),pickInk("滑走跡",C[3]),2.35,L*(1-k/285));
   }
   const [x,y]=f(t*.87);glow(x,y,24,pickInk("光点",C[2]),1);dot(x,y,5,pickInk("光点",C[3]),L);
  }break;
 case 10:
  sky(pickInk("空",C[2]));dot(681,147,60,pickInk("月",C[3]),L);
  for(let j=0;j<3;j++){
   const w=900/n,h=263+j*94;
   hill(x=>h+35+21*cos(j+x*.009),pickInk("丘",ink(.9-j*.18)));
   for(let k=0;k<n;k++){
    const x=w*(k+.5)+.18*w*sin(j+k),y=h+28*rnd(),r=w*.39;
    poly([[x-r,y],[x+r,y],[x+r,y+65],[x-r,y+65]],pickInk("家",ink(.38-.14*j)));
    poly([[x-r-6,y],[x,y-52],[x+r+6,y]],pickInk("家",C[0]));
    line(x-r-6,y,x,y-52,pickInk("屋根の雪",C[3]),8);line(x,y-52,x+r+6,y,pickInk("屋根の雪",C[3]),8);
    for(const d of [-1,1]){
     const X=x+d*r*.48,v=.55+.45*sin(j*11+k*3+d+t);
     line(X,y+15,X,y+35,pickInk("窓灯り",C[3]),r*.31,L*v);glow(X,y+25,23,pickInk("窓灯り",C[2]),v);
    }
   }
  }
  for(let j=0;j<450;j++)dot(900*frac(rnd()+t*.031),540*frac(rnd()+t*(.08+.13*rnd())),.9+rnd(),pickInk("雪",C[3]),.79*L);
  break;
 case 11:{
  g.save();g.beginPath();g.arc(450,245,216,0,T);g.clip();sky(pickInk("空",C[1]));
  hill(x=>373+22*sin(x*.017),pickInk("雪原",C[3]));
  for(let j=0;j<11;j++){
   const x=266+j*36,h=54+146*rnd();
   for(let k=0;k<3;k++)poly([[x,376-h+k*h*.23],[x-h*.22,376-h*.43+k*h*.23],[x+h*.22,376-h*.43+k*h*.23]],pickInk("木々",C[0]));
  }
  for(let j=0;j<n;j++){
   const x=400*rnd()-200,h=sqrt(216**2-x*x),p=frac(t*.13+rnd()*.34),a=sin(T*p)*2.1;
   const y=h*(1-2*sin(PI*p)**2)*rnd();
   dot(450+x*cos(a)-y*sin(a),245+y*cos(a)+x*sin(a),.7+2*rnd(),pickInk("雪",C[3]),L);
  }
  g.restore();g.beginPath();g.arc(450,245,216,0,T);stroke(pickInk("ガラス球",C[2]),3,L);
  g.beginPath();g.arc(450,245,197,3.58,4.39);stroke(pickInk("ガラス球",C[3]),10,.61*L);
  poly([[340,431],[560,431],[592,494],[308,494]],pickInk("台座",C[0]));line(308,494,592,494,pickInk("台座",C[2]),5,L);
  break;
 }
 }
 g.restore();
}
