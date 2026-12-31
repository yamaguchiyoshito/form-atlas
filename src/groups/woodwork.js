// Graphic studies of wood grain and joinery. Positions are sampled from time.
const woodRows=[
 ['Tree Rings','偏心する年輪','中心が少しずつずれた輪が、幹の外側へ広がります。','輪を増やし、同じ一本の幹で線が密になる方向を見てください。','年輪の数',39,10,76,19],
 ['Knot Flow','節をよける木目','板を横切る線が節の周りで二手に分かれ、再び平行になります。','節を大きくして、縁に線が集まる様子を見てください。','節の半径',87,26,144,15],
 ['Cathedral Grain','板目の山形','とがった山形の線が幾重にも続き、板の中心を移動します。','山の高さを変え、平行な木目に近づくところを見てください。','山の高さ',243,35,360,6],
 ['Dovetail','蟻継ぎのかみ合わせ','先の広い突起と同じ形の溝を離し、再びぴたりと合わせます。','突起を減らし、根元と先端の幅の違いを見てください。','突起の数',6,2,12,10],
 ['Butterfly Keys','割れをつなぐ千切り','板の割れ目をまたぐ蝶形の木片が、順番に溝へ収まります。','木片を減らし、木目が切り替わる境界を見てください。','千切りの数',5,2,8,1],
 ['Veneer Match','突き板の本開き','隣り合う板を本のように開き、左右対称の木目を作ります。','板の数を増やして、継ぎ目ごとに模様が反転する様子を見てください。','板の組数',3,1,5,4],
 ['Marquetry Star','寄木の星','細長い菱形が中心に集まり、一つの星形に組み上がります。','星の角を減らすと、個々の木片の輪郭を追えます。','星の角数',12,5,20,17],
 ['Kumiko Screen','組子を透かす光','重なった桟と斜めの細い木片の後ろを光が横切ります。','区画を増やし、隣り合う線から現れる模様を見てください。','横の区画数',8,4,14,23],
 ['End Grain','木口のモザイク','小さな角材の断面を並べ、年輪の向きが順に回る様子を描きます。','一列の個数を減らして、木口の中心のずれを見てください。','一列の個数',9,4,15,12],
 ['Bentwood','曲げ木の積層','薄い板の束が両端から持ち上がり、弧を描きます。','枚数を増やし、外側と内側の板の端のずれを見てください。','積層する枚数',11,3,20,14],
 ['Shaving Curl','鉋屑の巻き','薄い削りくずが帯になり、ねじれながら筒状に巻きます。','巻き数を減らして表と裏の色の違いを見てください。','巻き数',5,2,9,2],
 ['Turned Spindle','木工旋盤の曲線','回転する木材を端から削り、くびれが連なる形に変えます。','くびれを増やし、刃が通った前後の輪郭を比べてください。','くびれの数',5,2,10,10]
];
export const study_woodwork={
 title:'木目と木工の造形',
 studies:woodRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['拡大率％',100,55,160]],
  draw:scene=>woodFrame(id,scene)
 }))
};
function woodFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,zoom],palette:C,d3}){
 const {PI,sin,cos,abs,min,max,sqrt,exp,floor,ceil}=Math,T=2*PI,t=frame*speed/4000+seed*.093;
 const frac=x=>x-floor(x),rand=i=>frac(sin(79.1*i+seed)*3423),clamp=x=>max(0,min(1,x));
 const [a,b,c,d]=C,ink='#100e17',ivory='#fff1cf';
 const ramp=d3.interpolateRgbBasis([ink,a,b,c,d,ivory]);
 const tones=Array.from({length:101},(_,i)=>ramp(i/100)),tone=x=>tones[Math.round(100*clamp(x))];
 function box(x,y,w,h,k,o=1){g.fillStyle=k;g.globalAlpha=o;g.fillRect(x,y,w,h)}
 function paint(k,o=1){g.fillStyle=k;g.globalAlpha=o;g.fill()}
 function pen(k,w=1,o=1){g.strokeStyle=k;g.lineWidth=w;g.globalAlpha=o;g.stroke()}
 function path(m,fn,start=true){if(start)g.beginPath();for(let i=0;i<=m;i++)g.lineTo(...fn(i/m))}
 function line(x,y,X,Y,k,w=1,o=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);pen(k,w,o)}
 function polygon(P,k,o=1){g.beginPath();for(const p of P)g.lineTo(...p);g.closePath();paint(k,o)}
 function at(x,y,p,fn){g.save();g.translate(x,y);g.rotate(p);fn();g.restore()}
 function clipBox(x,y,w,h,fn){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();fn();g.restore()}
 function grain(x,y,w,h,k){
  box(x,y,w,h,k);
  for(let j=1;j<h/5;j++){
   const Y=y+5*j;
   path(26,u=>[x+w*u,Y+1.7*sin(11*u+j*.32)+1.1*sin(17*u+j)]);
   pen(j%3?ink:ivory,.6+rand(j),.27)
  }
 }
 function ring(r,p,k,w){
  path(id===8?max(24,ceil(r*.52)):136,u=>{
   const q=T*u,R=r*(1+.037*sin(q*3+p)+.026*cos(7*q+p*.2)+.012*sin(13*q));
   return [R*cos(q)+r*.11*cos(p),R*sin(q)+r*.053*sin(p)]
  });g.closePath();pen(k,w)
 }
 g.save();g.translate(450,270);g.scale(zoom/100,zoom/100);g.lineJoin='round';
 const bg=g.createRadialGradient(0,0,0,0,0,496);bg.addColorStop(0,tone(.24));bg.addColorStop(1,ink);
 box(-840,-510,1680,1020,pickInk("背景",bg));
 switch(id){
 case 0:{
  for(let i=n;i>0;i--){
   const u=(i-1+frac(t*.86))/n,p=2.5*u+t*.39;
   ring(218*u,p,pickInk("年輪",tone(.53+.33*cos(16*u-t))),207/n);
   ring(218*u,p,pickInk("境界線",ink),1.3)
  }
  for(let j=0;j<76;j++){
   const q=T*rand(j),r=45+121*rand(j+3);
   line(r*cos(q),r*sin(q),(r+31)*cos(q),(r+31)*sin(q),pickInk("放射線",d),.75,.56)
  }break}
 case 1:{
  const X=130*sin(t*.68);
  clipBox(-388,-205,776,410,()=>{
   box(-388,-205,776,410,pickInk("木地",a));
   for(let j=-43;j<=43;j++){
    path(170,u=>{
     const x=780*u-390,y=j*5+2.5,dy=n*exp(-((x-X)**2)/(1.55*n*n));
     return [x,Math.sign(y)*sqrt(y*y+dy*dy)+4*sin(8*u+j*.14+t)]
    });pen(pickInk("木目",tone(.58+.26*sin(j*.76))),2+rand(j))
   }
   at(X,0,0,()=>{
    for(let j=12;j>0;j--){
     g.beginPath();g.ellipse(0,0,n*j/12,n*j/16,.09*sin(t),0,T);pen(pickInk("節",tone(.3+.047*j)),2.6)
    }
   })
  });break}
 case 2:
  clipBox(-348,-226,696,452,()=>{
   box(-348,-226,696,452,pickInk("木地",b));
   for(let i=-18;i<82;i++){
    const Y=i*10+frac(t*.72)*10;
    path(130,u=>{
     const x=u*704-352,p=(x-37*sin(t+Y*.006))/(135+.12*Y);
     return [x,Y-n*exp(-(abs(p)**1.24))+7*sin(14*u+Y*.014)]
    });pen(pickInk("木目",tone(.5+.31*cos(i*1.4-floor(t*.72)*1.4))),2+2*rand(i-floor(t*.72)))
   }
  });break;
 case 3:{
  const gap=73*(1-cos(t)),step=360/n;
  const seam=[];
  for(let i=0;i<n;i++){
   const y=-180+step*i;
   seam.push([-42,y],[-42,y+step*.32],[42,y+step*.17],[42,y+step*.83],[-42,y+step*.68])
  }
  seam.push([-42,180]);
  for(const s of [-1,1])at(s*gap*.5,0,0,()=>{
   polygon([[s*312,-180],...seam,[s*312,180]],pickInk("板",a));g.clip();
   grain(-313,-180,626,360,pickInk("板",s>0?c:b))
  });break}
 case 4:{
  const crack=x=>14*sin(x*.018)+5*sin(x*.083);
  for(const s of [-1,1])at(0,0,0,()=>{
   path(240,u=>[760*u-380,crack(760*u-380)+s*(3+9*sin(PI*u))]);
   g.lineTo(380,189*s);g.lineTo(-380,189*s);g.clip();grain(-380,-189,760,378,pickInk("板",s===1?b:tone(.53)))
  });
  for(let j=0;j<n;j++){
   const x=680*((j+.5)/n-.5),r=min(49,280/n),lift=60*max(0,sin(t*1.6-j*.8))**3;
   const P=[[-r,-63],[r,-63],[r*.44,0],[r,63],[-r,63],[-r*.44,0]];
   at(x,crack(x),0,()=>{
    polygon(P,pickInk("千切りの溝",ink));g.translate(0,-lift);polygon(P,pickInk("千切り",c));pen(pickInk("縁",ink),2);g.clip();g.rotate(PI/2);grain(-65,-51,130,102,pickInk("千切り",d))
   })
  }break}
 case 5:{
  const w=380/n;
  for(let j=0;j<n;j++)for(const s of [-1,1])at((2*j+1)*w-380,0,0,()=>{
   const f=.59+.41*cos(t+j*.62);
   g.scale(s*f,1);box(0,-208,w,416,pickInk("木地",tone(.29+.25*f)));
   clipBox(0,-208,w,416,()=>{
    for(let k=-9;k<44;k++){
     path(90,u=>[w*(k/32+.16*cos(7*u+k*.09)+.05*sin(13*u)),416*u-208]);pen(pickInk("木目",tone(.44+.36*cos(.77*k))),w/63)
    }
   })
  });break}
 case 6:{
  const step=T/n,r=95/cos(step/2),gap=46*max(0,sin(t));
  g.rotate(t*.11);
  for(let j=0;j<n;j++)at(0,0,j*step,()=>{
   const w=r*sin(step/2);
   g.translate(gap,0);
   polygon([[0,0],[95,-w],[190,0],[95,w]],pickInk("寄木の面",b));g.clip();
   for(const s of [-1,1]){
    polygon([[0,0],[95,w*s],[190,0]],pickInk("寄木の面",tone(.48+.15*s+.12*cos(j*3))));
    for(let k=1;k<11;k++){
     const v=k/11;
     line(95*v,v*w*s,190-95*v,v*w*s,pickInk("木目",k%3?ink:d),.9,.56)
    }
   }
   line(0,0,95,-w,pickInk("輪郭",ink),3);line(0,0,190,0,pickInk("中心線",d),1.5)
  });break}
 case 7:{
  const w=756/n,m=max(2,Math.round(n*.56)),h=w*m;
  const X=320*sin(t*.78),back=g.createRadialGradient(X,0,0,X,0,540);
  back.addColorStop(0,ivory);back.addColorStop(.5,c);back.addColorStop(1,a);
  box(-378,-h/2,756,h,pickInk("背面の光",back));
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   at(-378+(i+.5)*w,-h/2+(j+.5)*w,0,()=>{
    for(let k=0;k<4;k++)at(0,0,k*PI/2,()=>{
     line(-w/2,-w/2,w/2,-w/2,pickInk("格子",ink),5);
     line(0,0,w/2,w/2,pickInk("斜めの桟",ink),3);
     line(0,-w/2,w/2,0,pickInk("斜めの桟",ink),3);
     line(0,-w/2,0,0,pickInk("短い桟",b),2)
    })
   })
  }break}
 case 8:{
  const w=720/n,m=Math.round(.54*n);
  for(let j=0;j<m;j++)for(let i=0;i<n;i++)at((i-(n-1)/2)*w,(j-(m-1)/2)*w,0,()=>{
   const p=i*.83-j*.66;
   clipBox(-w/2+1,-w/2+1,w-2,w-2,()=>{
    box(-w/2,-w/2,w,w,pickInk("木口",tone(.36+.23*rand(i+31*j))));
    g.rotate(p+1.2*sin(t+p));g.translate(-w*.42,-w*.32);
    for(let k=1;k<=18;k++)ring(w*k/13,p,pickInk("年輪",tone(.54+.31*cos(k+p))),1.4)
   })
  });break}
 case 9:{
  const bend=.18+1.22*(1+sin(t))*.5,R=332/bend;
  for(let j=0;j<n;j++){
   const r=R+(j-(n-1)/2)*8;
   path(100,u=>{
    const q=(2*u-1)*332/r;
    return [r*sin(q),r*cos(q)-R*(.5+.5*cos(bend))]
   });pen(pickInk("曲げ木",tone(.46+.39*rand(j))),7)
  }break}
 case 10:{
  const pieces=[];
  for(let j=0;j<480;j++){
   const point=i=>{
    const u=i/480,q=u*T*n-t*1.4;
    return [690*(u-.5),134*sin(q),cos(q)]
   };
   pieces.push([point(j),point(j+1)])
  }
  pieces.sort((l,r)=>l[0][2]-r[0][2]);
  const w=232/n;
  for(const [[x,y,z],[X,Y]] of pieces){
   polygon([[x-w,y],[x+w,y],[X+w,Y],[X-w,Y]],pickInk("鉋屑",tone(.51+.33*z)));
   line(x-w,y,X-w,Y,pickInk("左の縁",d),2);line(x+w,y,X+w,Y,pickInk("右の縁",a),2);
   for(let j=-2;j<=2;j++)line(x+w*j*.33,y,X+w*j*.33,Y,pickInk("筋",ink),1,.34)
  }break}
 case 11:{
  const edge=320*sin(t*.68),radius=x=>116-(33+24*cos(x*T*n/640))*clamp((edge-x)/28);
  for(const s of [-1,1]){box(319*s-34,-39,68,78,pickInk("回転軸",b));box(368*s-25,-104,50,208,pickInk("支柱",a))}
  for(let i=0;i<51;i++){
   const q=i*PI/51;
   path(250,u=>[640*u-320,radius(640*u-320)*cos(q)]);
   pen(pickInk("木材",tone(.49+.24*sin(q+.6)+.13*cos(8*q+t*6))),8)
  }
  const y=radius(edge);
  polygon([[edge,y],[edge+30,y+49],[edge+12,226],[edge-30,226],[edge-12,y+48]],pickInk("刃",d));
  line(edge,y,edge-12,y+48,pickInk("刃",ivory),3);break}
 }
 g.restore()
}
