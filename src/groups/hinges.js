// Kinetic geometry. Local coordinates use Y for height. Project only after
// applying the hinges, so connected panels share the same moving edge.
const hingeRows=[
 ['Box Net','立方体の展開図','十字に並ぶ六面が辺を軸に起き上がり、最後の一面がふたになります。','最大角度を90度にして、ふたの二つの回転を追ってください。','最大角度',90,25,90,0],
 ['Closing Prism','角柱を閉じる帯','同じ幅の長方形を順につなぎ、まっすぐな帯から角柱の側面を作ります。','面を増やすと閉じたときの断面が円に近づきます。','側面の数',9,3,20,1],
 ['Twisted Bellows','ねじれる塔','三角形の面でつないだ多角形の輪を少しずつ回し、高さを変えます。','段数を変えて、縦の稜線がらせんに変わる様子を見てください。','塔の段数',8,3,15,15],
 ['Pivot Wall','反転する壁','短冊状の板が縦の軸まわりに順番に回り、隙間から背景がのぞきます。','板を減らし、端から端まで回転が伝わる時間を比べてください。','板の枚数',23,5,55,9],
 ['Pyramid Field','起き上がる四角錐','格子の中心を持ち上げて四つの三角形を作り、隆起を斜めに伝えます。','格子を粗くすると、一つの頂点に集まる四面を見分けられます。','一辺の区画数',10,3,17,3],
 ['Opening Roof','開閉する円形屋根','外周の辺を支点に三角の屋根が起き上がり、中央に多角形の空が開きます。','屋根の面を減らして、開口部の形を比べてください。','屋根の面数',14,4,28,10],
 ['Rolling Ribbon','巻き上がる帯','隣り合う板の角度を端から変え、平らな帯を巻き取ります。','板を減らすと、角のある巻き取りが見えます。','板の枚数',34,8,65,2],
 ['Rise and Run','階段の伸縮','水平な踏み板と傾く蹴上げ板を交互に連結し、平面から階段を立ち上げます。','段数を増やして、全体の長さと高さの変化を見てください。','段数',9,3,18,12],
 ['Diamond Canopy','菱形の天蓋','ずらして並べた頂点を三角形で結び、谷折りと山折りの深さを変えます。','折り筋を増やし、光が帯になって移る様子を見てください。','折り筋の数',12,4,23,19],
 ['Facet Burst','ほどける正二十面体','二十枚の正三角形を面の法線方向に離し、再び一つの立体に戻します。','分離幅を小さくし、頂点に五つの面が集まる様子を見てください。','分離幅',90,10,165,8],
 ['Radial Hinges','環を巡る羽根','輪の中心から放射状に伸びる軸に沿って、羽根が順番に傾きます。','羽根の間にできる隙間が環を巡る様子を追ってください。','羽根の枚数',36,8,64,16],
 ['Voxel Pulse','立方格子の呼吸','立方体を小さなブロックに分け、中心から外側へ順に隙間を開きます。','分割数を変え、奥のブロックが見え始める瞬間を探してください。','一辺の分割数',4,2,7,20]
];
export const study_hinges={
 title:'折り目と立体の変形',
 studies:hingeRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['視点の高さ',id===5||id===10?57:29,10,78]],
  draw:scene=>hingeFrame(id,scene)
 }))
};
const hingePhi=(1+Math.sqrt(5))/2;
const hingeVertices=[-1,1].flatMap(a=>[-hingePhi,hingePhi].flatMap(b=>[[0,a,b],[a,b,0],[b,0,a]]));
const hingeTriangles=[];
for(const [i,a] of hingeVertices.entries())for(const [j,b] of hingeVertices.entries())if(i<j)
 for(const [k,c] of hingeVertices.entries())if(j<k){
  const adjacent=(p,q)=>Math.abs(Math.hypot(...p.map((v,l)=>v-q[l]))-2)<1e-6;
  if(adjacent(a,b)&&adjacent(b,c)&&adjacent(c,a))hingeTriangles.push([a,b,c]);
 }
function hingeFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,tilt],palette:C,d3}){
 const {sin,cos,PI,min,max,abs,hypot}=Math,T=2*PI,t=frame*speed/4000+seed*.18;
 const u=.5+.5*sin(t*1.25),pitch=tilt*PI/180;
 const yaw=(id===7 ? -.62 : [3,6].includes(id) ? .21 : .57)+([0,1,2,9,11].includes(id)?t*.21:.12*sin(t*.52));
 const ca=cos(yaw),sa=sin(yaw),cp=cos(pitch),sp=sin(pitch);
 const bg='#070b17',ramp=d3.interpolateRgbBasis([bg,...C]),inks=Array.from({length:101},(_,i)=>ramp(i/100));
 const faces=[];
 let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
 function project([x,y,z]){
  const X=x*ca+z*sa,Z=z*ca-x*sa,Y=Z*sp-y*cp;
  left=min(left,X);right=max(right,X);top=min(top,Y);bottom=max(bottom,Y);
  return [X,Y,Z*cp+y*sp];
 }
 function face(vertices,tint=.5){
  const points=vertices.map(project),[p,q,r]=points;
  const a=q[0]-p[0],b=q[1]-p[1],c=q[2]-p[2],d=r[0]-p[0],e=r[1]-p[1],f=r[2]-p[2];
  const x=b*f-c*e,y=c*d-a*f,z=a*e-b*d;
  if(abs(z)<.001)return;
  const light=abs(-.34*x-.73*y+.59*z)/hypot(x,y,z);
  const tone=Math.round(100*min(1,.12+.47*light+.41*tint));
  faces.push({points,tone,depth:points.reduce((s,v)=>s+v[2],0)/points.length});
 }
 const ring=(r,y,a)=>[r*cos(a),y,r*sin(a)];
 function panel(x,z,X,Z,h,color){face([[x,0,z],[X,0,Z],[X,h,Z],[x,h,z]],color)}
 function strip(count,length,width,angle,color){
  let x=0,y=0;
  for(let i=0;i<count;i++){
   const a=angle(i),X=x+length*cos(a),Y=y+length*sin(a);
   face([[x,y,-width],[X,Y,-width],[X,Y,width],[x,y,width]],color(i));x=X;y=Y;
  }
 }
 switch(id){
 case 0:{
  const a=n*PI/180*u,h=176*sin(a),r=88+176*cos(a);
  face([[-88,0,-88],[88,0,-88],[88,0,88],[-88,0,88]],.13);
  for(const s of [-1,1]){
   face([[88*s,0,-88],[88*s,0,88],[s*r,h,88],[s*r,h,-88]],.43+.19*s);
   face([[-88,0,s*88],[88,0,s*88],[88,h,s*r],[-88,h,s*r]],.59+.22*s);
  }
  const z=-r-176*cos(2*a),y=h+176*sin(2*a);
  face([[-88,h,-r],[88,h,-r],[88,y,z],[-88,y,z]],.93);
  break;
 }
 case 1:{
  let x=0,z=0;
  for(let i=0;i<n;i++){
   const a=T*(i-(n-1)/2)*u/n,X=x+1030/n*cos(a),Z=z+1030/n*sin(a);
   panel(x,z,X,Z,235,.46+.42*cos(i*2.4));x=X;z=Z;
  }break;
 }
 case 2:{
  const node=(i,j)=>ring(137,j*(204+196*u)/n,T*i/8+j*(1.9-1.68*u)/n);
  for(let j=0;j<n;j++)for(let i=0;i<8;i++){
   const a=node(i,j),b=node(i+1,j),c=node(i+1,j+1),d=node(i,j+1);
   face([a,b,c],.2+.41*j/n);face([a,c,d],.65+.31*j/n);
  }break;
 }
 case 3:
  for(let i=0;i<n;i++){
   const a=t*1.9-6*i/n,x=700*i/n,h=33*sin(t+5*i/n);
   const dx=329/n*cos(a),dz=329/n*sin(a);
   face([[x-dx,h,-dz],[x+dx,h,dz],[x+dx,310+h,dz],[x-dx,310+h,-dz]],.5+.43*cos(a));
  }break;
 case 4:
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const s=470/n,x=i*s,z=j*s,h=(.5+.5*sin((i+j)*9/n-t*2))**2;
   const apex=[x+s/2,8+118*h,z+s/2],corners=[[x,0,z],[x+s,0,z],[x+s,0,z+s],[x,0,z+s]];
   for(let k=0;k<4;k++)face([corners[k],corners[(k+1)%4],apex],.13+.63*h+.08*k);
  }break;
 case 5:{
  const a=u*1.55,d=229*cos(PI/n);
  for(let i=0;i<n;i++){
   const p=i*T/n,q=(i+1)*T/n;
   face([ring(229,0,p),ring(229,0,q),ring(d*(1-cos(a)),d*sin(a),(p+q)/2)],.46+.32*cos(p*3+t));
   face([ring(229,0,p),ring(229,0,q),ring(229,-35,q),ring(229,-35,p)],.16);
  }break;
 }
 case 6:
  strip(n,905/n,123,i=>T*1.35*max(0,i/n-(1-u)*.94)**1.5,i=>.47+.44*sin(i*.83));break;
 case 7:
  strip(n*2,349/n,132,i=>i%2?u*PI/2:0,i=>i%2?.18:.83);break;
 case 8:{
  const node=(i,j)=>[(i+.45*(j%2))*580/n,(i%2?1:-1)*(13+34*u)+24*cos(i*.56+t+j*.48),j*49];
  for(let j=0;j<8;j++)for(let i=0;i<n;i++){
   const a=node(i,j),b=node(i+1,j),c=node(i+1,j+1),d=node(i,j+1);
   face([a,b,c],.18+.59*i/n);face([a,c,d],.43+.51*j/8);
  }break;
 }
 case 9:
  for(const tri of hingeTriangles){
   const center=tri[0].map((_,i)=>tri.reduce((sum,p)=>sum+p[i]/3,0));
   const scale=n*u/hypot(...center);
   face(tri.map(p=>p.map((x,i)=>x*88+center[i]*scale)),.47+.28*center[1]);
  }break;
 case 10:
  for(let j=0;j<n;j++){
   const p=T*j/n,a=1.3*sin(t*2+3*p);
   const wing=(r,s)=>ring(r,s*r*sin(a)*PI/n,p+s*cos(a)*PI/n);
   face([wing(87,-1),wing(238,-1),wing(238,1),wing(87,1)],.51+.45*cos(4*p-t));
  }break;
 case 11:{
  const r=117/n;
  // Sum nonnegative gaps between adjacent layers to prevent overlap.
  const coords=Array.from({length:n},(_,i)=>{
   const x=i-(n-1)/2;
   let gap=0;
   for(let m=0;m<abs(x);m++){
    const weight=m===0 && n%2===0 ? .5 : 1;
    gap+=weight*(.5+.5*sin(t*2-m*5/n));
   }
   return x*2*r+Math.sign(x)*155/n*gap;
  });
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++){
   const v=[i,j,k].map(x=>x-(n-1)/2),d=hypot(...v)/n;
   const pos=[coords[i],coords[j],coords[k]];
   for(let axis=0;axis<3;axis++){
    const s=Math.sign([-sa,1,ca][axis])||1;
    face([[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>pos.map((x,l)=>x+r*[s,a,b][(l-axis+3)%3])),.13+.49*d+.14*axis);
   }
  }break;
 }
 }
 const scale=min(1.25,806/(right-left),466/(bottom-top));
 g.save();g.fillStyle=pickInk("地色",bg);g.fillRect(0,0,900,540);
 g.translate(450,270);g.scale(scale,scale);g.translate(-(left+right)/2,-(top+bottom)/2);
 g.lineJoin='round';g.lineWidth=1/scale;
 faces.sort((a,b)=>a.depth-b.depth);
 for(const {points,tone} of faces){
  g.beginPath();for(const [x,y] of points)g.lineTo(x,y);
  g.closePath();g.fillStyle=pickInk("折り面",inks[tone]);g.fill();
  g.strokeStyle=pickInk("折り目",inks[Math.min(100,tone+17)]);g.stroke();
 }
 g.restore();
}
