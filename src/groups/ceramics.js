// Wheel-thrown profiles and plate decoration. Vessel coordinates run from rim to foot.
const ceramicsRows=[
 ['Fluted Jar','鎬の壺','丸い胴を縦に削った溝が、回転とともに側面で細くなります。','溝を減らし、肩から足元までの曲がりを追ってください。','鎬の本数',24,8,48,19],
 ['Petal Rim','輪花皿','花びらのような縁と見込みの間を稜線がつなぎます。','花弁を増やし、外周にできる陰影を比べてください。','花弁の数',12,4,24,10],
 ['Trailing Glaze','流し釉の鉢','口縁に掛けた釉薬が長さの異なる滴になって垂れます。','流れを増やすと、隣の滴が一続きの膜になります。','釉薬の筋',14,5,26,4],
 ['Chatter Marks','飛び鉋の皿','短い削り跡が同心円に並び、列ごとに傾きを変えます。','段数を増やし、削り跡の間に現れる斜めの流れを探してください。','削り跡の段数',11,4,18,1],
 ['Marbled Clay','練り込みの徳利','異なる色の土を積み重ねた層が細い首を回り込みます。','層を増やして色の境目のうねりを見てください。','土の層数',23,7,42,6],
 ['Gold Seams','金継ぎの景色','割れた皿の継ぎ目を中心から縁へ光が伝います。','破片を増やし、継ぎ目の枝分かれを見比べてください。','外周の破片数',7,3,14,15],
 ['Comb Trail','櫛目の水指','櫛で引いた細い線が帯になり、胴を波打ちながら巡ります。','歯を増やし、線が密になる場所を探してください。','櫛の歯数',9,3,16,2],
 ['Slip Dots','点盛りの大皿','大きさの異なる化粧土の粒が渦を描き、光を受けます。','渦の腕を減らし、一列の粒をたどってください。','渦の腕数',21,8,32,23],
 ['Faceted Bottle','面取りの一輪挿し','平らに切り取った面の明暗が回転とともに入れ替わります。','面を減らして、胴の面に映る光の変化を見てください。','面の数',7,4,14,12],
 ['Brush Sweep','刷毛目の平皿','回る皿に刷毛を当てたように、かすれた弧を重ねます。','毛の本数を減らし、下地が透けるところを見てください。','刷毛の本数',54,12,94,17],
 ['Clay Coils','紐作りの花器','粘土の紐を下から積み、ふくらみのある器を立ち上げます。','段数を減らすと、一本ずつ積む様子が見えます。','紐の段数',18,7,30,14],
 ['Inlaid Blossoms','花印の象嵌皿','扇形に分けた器面に、白土を埋めた花印が順に浮かびます。','区画を増やし、外側の花と内側の花の間隔を比べてください。','区画の数',12,6,18,10]
];
export const study_ceramics={
 title:'陶芸と器の文様',
 studies:ceramicsRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['拡大率％',100,55,170]],
  draw:scene=>ceramicsFrame(id,scene)
 }))
};
function ceramicsFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,zoom],art:R,palette:C,d3}){
 const {sin,cos,PI,pow,max,min,sqrt}=Math,T=2*PI,t=frame*speed/4000+seed*.093;
 const [a,b,c,d]=C,black=R?d3.interpolateRgb(a,'#231919')(.70):'#100e14',cream=R?d3.interpolateRgb(d,'#fffcda')(.74):'#fff4db',base=R?d3.interpolateRgb(a,b)(R.t*.84):d3.interpolateRgb(a,black)(.35);
 const rand=j=>.5+.5*sin(347*j+seed*1.12);
 function fill(h,o=1){g.fillStyle=h;g.globalAlpha=o;g.fill()}
 function pen(h,w,o=1){g.strokeStyle=h;g.globalAlpha=o;g.lineWidth=w;g.stroke()}
 function oval(x,y,r,s,h,o=1,angle=0){g.beginPath();g.ellipse(x,y,r,s,angle,0,T);fill(h,o)}
 function ring(r,h,w,o=1){g.beginPath();g.arc(0,0,r,0,T);pen(h,w,o)}
 function trace(m,fn,start=true){
  for(let i=0;i<=m;i++){const [x,y]=fn(i/m);if(!i&&start)g.moveTo(x,y);else g.lineTo(x,y)}
 }
 function curve(m,fn,h,w,o=1){g.beginPath();trace(m,fn);pen(h,w,o)}
 const polar=(r,p)=>[r*cos(p),r*sin(p)];
 function stops(gradient,colors){colors.forEach((v,j)=>gradient.addColorStop(j/(colors.length-1),v));return gradient}
 g.save();g.fillStyle=pickInk("地色",R?R.bg:'#121117');g.fillRect(0,0,900,540);g.translate(450,270);g.scale(zoom/100,zoom/100);
 g.lineJoin='round';g.lineCap='round';
 const halo=stops(g.createRadialGradient(0,0,0,0,0,490),[b,'transparent']);
 oval(0,0,490,490,pickInk("背景光",halo),R?.paper ? .055:.25);
 if(id%2===0){
  const H=id===2?270:408,phase=t*.32;
  function radius(u){
   switch(id){
    case 0:return 85+102*sin(PI*pow(u,.85))**2+17*u;
    case 2:return 105+170*sqrt(1-u*u);
    case 4:return 55+110/(1+Math.exp(18*(.45-u)))-52*u**6;
    case 6:return 179+28*sin(PI*u)-22*u;
    case 8:return 48+147*max(0,min(1,(u-.22)*3.8))-93*max(0,u-.48)*2;
    default:return 112+88*sin(PI*u)**2-28*u
   }
  }
  // A half turn across the visible surface compresses marks near the silhouette.
  const surface=(p,u)=>[radius(u)*sin(p),H*(u-.5)+.125*radius(u)*cos(p)];
  oval(8,H/2+13,245,21,pickInk("影",black),.76);
  if(id===10){
   const count=2+(n-2)*(.5+.5*sin(t*.69));
   for(let j=0;j<count;j++){
    const u=1-min(j,count-1)/n,r=radius(u),y=H*(u-.5);
    const clay=stops(g.createLinearGradient(-r,0,r,0),[a,c,b,base]);
    oval(0,y,r,r*.12+H/n*.6,pickInk("粘土紐",clay));
    oval(0,y-H/n*.48,r*.98,r*.12,pickInk("紐の縁",d),.77);
    oval(0,y-H/n*.48,r*.89,r*.09,pickInk("紐の内側",base));
    curve(60,v=>surface(PI*(v-.5),u),pickInk("紐の縁",cream),2,.36)
   }
  }else{
   const R=radius(0),F=radius(1);
   oval(0,H/2,F,.125*F,pickInk("高台",a));
   g.save();g.beginPath();trace(100,u=>[-radius(u),H*(u-.5)]);
   trace(60,v=>surface(PI*(v-.5),1),false);
   trace(100,v=>[radius(1-v),H*(.5-v)],false);g.closePath();fill(pickInk("胴",b));g.clip();
   if(id===0||id===8){
    const step=T/n;
    for(let j=0;j<=n;j++){
     const p=-PI/2+phase%step+step*(j-1),q=p+step;
     if(p>=PI/2||q<=-PI/2)continue;
     const l=max(-PI/2,p),r=min(PI/2,q);
     g.beginPath();trace(100,u=>surface(l,u));trace(100,u=>surface(r,1-u),false);g.closePath();
     const h=d3.interpolateRgb(a,d)(.45+.39*cos(p+.89));
     if(id===0){
      const grad=g.createLinearGradient(radius(.5)*sin(l),0,radius(.5)*sin(r),0);
      fill(pickInk("鎬",stops(grad,[base,h,b])))
     }else fill(pickInk("面",h));
     pen(pickInk("稜線",base),1.5,.63)
    }
   }else if(id===2){
    for(let k=0;k<3;k++){
     g.beginPath();g.moveTo(-300,-160);
     trace(400,v=>{
      const p=PI*(v-.5),q=p+phase;
      const u=.39-.117*k+(.23+.18*sin(3*q+t*.7))*pow(.5+.5*cos(n*q),3);
      return surface(p,u)
     },false);g.lineTo(300,-160);g.closePath();fill(pickInk("釉薬",[a,c,d][k]),.87)
    }
   }else if(id===4){
    const edge=(v,j)=>{
     const p=PI*(v-.5),q=p+phase;
     return surface(p,j/n+.029*sin(4*q+j*.34)+.012*cos(7*q-j*.41))
    };
    for(let j=-2;j<=n+1;j++){
     g.beginPath();trace(100,v=>edge(v,j));trace(100,v=>edge(1-v,j+1),false);fill(pickInk("文様",C[(j+4)%4]));pen(pickInk("文様",base),.65)
    }
   }else{
    for(let j=0;j<4;j++)for(let k=0;k<n;k++)curve(150,v=>{
     const p=PI*(v-.5);
     return surface(p,.03+.239*j+.14*k/n+.048*sin(5*(p+phase)+j*PI))
    },pickInk("櫛目",j%2?a:d),1.9)
   }
   const width=radius(.5);
   g.beginPath();g.rect(-300,-260,600,520);
   fill(pickInk("陰影",stops(g.createLinearGradient(-width,0,width,0),['#090712bd','#fff9df48','#ffffff05','#120a1660','#090712d0'])));
   g.restore();
   oval(0,-H/2,R+2,R*.125+3,pickInk("口縁",d));oval(0,-H/2,R-6,R*.11,pickInk("器の内側",base));
   oval(0,2-H/2,R-10,R*.082,pickInk("器の内側",black),.7)
  }
 }else{
  const theta=t*.19;
  oval(6,12,236,236,pickInk("影",black),R?.paper ? .15:.75);
  const glaze=stops(g.createRadialGradient(-24,-32,0,0,0,235),R?[a,base,a,base,b]:[b,base,a,base,b]);
  if(id===1){
   const rim=p=>219+13*cos(p*n);
   g.beginPath();trace(500,u=>polar(rim(T*u+theta),T*u));fill(pickInk("皿",glaze));pen(pickInk("縁",d),4);
   for(let j=0;j<n;j++){
    const p=T*j/n-theta;
    for(const s of [-1,1]){
     g.beginPath();g.moveTo(...polar(94,p));
     trace(32,v=>polar(rim(p+s*v*PI/n),p+s*v*PI/n),false);
     g.closePath();fill(pickInk("花弁",s===1?c:d),.23+.21*cos(p+s))
    }
   }
   for(let k=0;k<4;k++)curve(480,u=>polar(112+25*k+(k+1)*2.5*cos((T*u+theta)*n),T*u),pickInk("花弁",d),1.5,.75);
   oval(0,0,94,94,pickInk("中央の円",base));ring(94,pickInk("中央の円",d),4);ring(86,pickInk("中央の円",c),2)
  }else{
   oval(0,0,232,232,pickInk("皿",glaze));ring(231,pickInk("縁",R?c:d),4);ring(221,pickInk("縁",c),2);
   g.rotate(theta);
   if(id===3){
    for(let k=0;k<n;k++){
     const r=41+k*168/n,m=16+k*5;
     for(let j=0;j<m;j++){
      const p=T*j/m+k*.07;
      oval(...polar(r,p),69/n,2.6,pickInk("刻み",k%3?d:c),.88,p+.66*sin(4*p+t))
     }
    }
    ring(26,pickInk("刻み",c),3)
   }else if(id===5){
    const seam=j=>Array.from({length:20},(_,k)=>{
     const r=228*k/19,p=T*(j+.29*sin(j*T/n)+.1*sin(k*2+j*T/n))/n;
     return polar(r,p)
    });
    const gold=(points,delay)=>{
     g.beginPath();points.forEach(([x,y])=>g.lineTo(x,y));pen(black,8);
     pen(R?d:'#e4b365',4);const glow=.5+.5*sin(t-delay);
     const progress=glow*(points.length-1),i=min(points.length-2,Math.floor(progress));
     const [x,y]=points[i],[X,Y]=points[i+1],f=progress-i;
     oval(x+(X-x)*f,y+(Y-y)*f,5,5,cream,.9)
    };
    for(let j=0;j<n;j++){
     const left=seam(j),right=seam(j+1);
     g.beginPath();[...left,...right.reverse()].forEach(([x,y])=>g.lineTo(x,y));fill(R?[a,b,c][j%3]:C[j%4],R ? .14*R.t:.24)
    }
    for(let j=0;j<n;j++){
     const points=seam(j);gold(points,j*1.2);
     const k=7+j%6;
     gold([points[k],polar(143,T*(j+.56)/n),seam(j+1)[14]],j*1.2+.7)
    }
   }else if(id===7){
    for(let j=0;j<n;j++)for(let k=1;k<=14;k++){
     const p=T*j/n+1.4*sqrt(k),[x,y]=polar(k*14.6,p),r=min(6.7,k*40/n)*(.86+.14*sin(t+k));
     oval(x+2,y+3,r,r,pickInk("盛り上げた点",black),.55);oval(x,y,r,r,pickInk("盛り上げた点",k%3?c:d));
     oval(x-r*.28,y-r*.35,r*.32,r*.27,pickInk("盛り上げた点",cream),.85)
    }
    oval(0,0,8,8,pickInk("盛り上げた点",d))
   }else if(id===9){
    for(let j=0;j<n;j++){
     const r=54+151*j/n,offset=rand(j)*.6;
     curve(120,u=>polar(r+5*sin(9*u+j*.1),offset+u*(4.7+rand(j+7)+.42*sin(t))),pickInk("刷毛目",j%5?d:c),1+rand(j+2)*3,.35+.59*rand(j+5))
    }
   }else{
    for(let j=0;j<n;j++){
     const p=T*j/n;
     curve(35,u=>polar(39+174*u,p+.2*sin(PI*u)),pickInk("象嵌",c),2);
     for(let k=0;k<4;k++){
      const r=62+42*k,q=p+PI/n+.2*sin(PI*(r-39)/174),[x,y]=polar(r,q);
      const size=min(14,2.25*r/n),o=.63+.35*sin(t-j*T/n-k);
      for(let f=0;f<6;f++){
       const h=q+T*f/6;
       oval(x+size*.65*cos(h),y+size*.65*sin(h),size*.53,size*.26,pickInk("象嵌",d),o,h)
      }
      oval(x,y,size*.23,size*.23,pickInk("象嵌",c))
     }
    }
    ring(38,pickInk("象嵌",c),3);oval(0,0,21,21,pickInk("象嵌",d))
   }
  }
 }
 g.restore()
}
