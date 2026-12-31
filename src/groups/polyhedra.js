// Animated polyhedra. All meshes use a common orthographic projection.
const polyRows=[
 ['Geodesic','正二十面体から球へ','三角形を細かく分け、頂点を球面まで押し出します。','分割数を1に戻し、元の二十面と見比べてください。','一辺の分割数',5,1,8,10],
 ['Cut Corners','立方体の切頂','立方体の角を八か所切り取り、三角形の面を作ります。','切り込みを50％にすると、八角形の辺が縮んで正方形になります。','切り込み％',30,1,50,19],
 ['Double Pyramid','双角錐の稜線','上下の頂点から赤道の多角形に向けて細い面が広がります。','辺を増やして、円錐に近づく様子を見てください。','赤道の辺数',11,3,28,6],
 ['Pentagon Windows','正十二面体の窓','五角形の中央をくり抜き、奥の面をのぞけるようにします。','窓を広げて、手前と奥の五角形が重なる瞬間を探してください。','窓の幅％',68,10,94,4],
 ['Octa Stars','正八面体の星化','八つの三角形からそれぞれの面に垂直に尖った頂点が伸びます。','突起を短くし、元の正八面体の稜線を追ってください。','突起の長さ％',118,2,140,2],
 ['Antiprism','反角柱の帯','上下の多角形を半辺分ずらして三角形でつなぎます。','辺数を3にすると、側面の三角形は6枚になります。','底面の辺数',8,3,20,23],
 ['Rhombic Shell','菱形十二面体の等高線','十二枚の菱形に縮小した輪郭を重ね、面の中心から波を送ります。','線の数を増やし、隣り合う菱形の境界を見てください。','輪郭の数',8,2,18,1],
 ['Octa Echo','入れ子の正八面体','大きさの異なる正八面体を少しずつずらして回転させます。','層を増やして、直線の重なりから現れる曲線を探してください。','層の数',14,3,25,15],
 ['Prism Steps','多角形のらせん階段','薄い六角柱を積み、段ごとに回転角を変えます。','段を増やすと、角をつなぐらせんが滑らかになります。','段の数',16,4,30,12],
 ['Truncated Icosahedron','五角形と六角形の球殻','正二十面体の頂点を切り、五角形と六角形に分けます。','切り込みを33％付近にして、辺の長さを比べてください。','切り込み％',33,4,48,17],
 ['Faceted Orbit','多面体の環','折れ線を輪に閉じ、その周りを多角形の断面で包みます。','断面の角を減らして、環の内側にできる折れ目を見てください。','断面の辺数',5,3,16,14],
 ['Stella Pair','二つの正四面体','互い違いの正四面体が離れ、再び中心で重なります。','移動幅を小さくして、二色の辺が囲む中央の形を見てください。','移動幅％',62,0,100,10]
];
export const study_polyhedra={
 title:'多面体の変形と構造',
 studies:polyRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['視点の高さ °',23,-75,75]],
  draw:scene=>polyFrame(id,scene)
 }))
};
const polyModels=(()=>{
 const {sqrt,atan2,hypot}=Math;
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
 const add=(p,q)=>p.map((x,i)=>x+q[i]),scale=(p,s)=>p.map(x=>x*s);
 const mix=(p,q,s)=>add(scale(p,1-s),scale(q,s));
 const mean=f=>scale(f.reduce(add),1/f.length);
 const unit=p=>scale(p,1/hypot(...p));
 const dot=(p,q)=>p.reduce((v,x,i)=>v+x*q[i],0);
 const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u];
 // Sort a ring about its outward normal, including the new faces at cut vertices.
 function order(points,axis){
  const center=mean(points),normal=unit(axis||center);
  const u=unit(add(points[0],scale(center,-1))),v=cross(normal,u);
  const angle=p=>atan2(dot(p,v),dot(p,u));
  return points.slice().sort((p,q)=>angle(p)-angle(q))
 }
 const signs=[-1,1],phi=(1+sqrt(5))/2;
 const cube=signs.flatMap(x=>signs.flatMap(y=>signs.map(z=>[x,y,z])));
 const axes=signs.flatMap(s=>[[s,0,0],[0,s,0],[0,0,s]]);
 const squares=axes.map(p=>order(cube.filter(q=>dot(p,q)===1)));
 const octa=cube.map(p=>order(axes.filter(q=>dot(p,q)===1)));
 const vertices=signs.flatMap(x=>signs.flatMap(y=>[[0,x,y*phi],[x,y*phi,0],[y*phi,0,x]]));
 const ico=[];
 for(const [i,p] of vertices.entries())for(const [j,q] of vertices.entries())if(j>i)
  for(const r of vertices.slice(j+1))if([dot(p,q),dot(q,r),dot(r,p)].every(x=>Math.abs(x-phi)<1e-6))ico.push(order([p,q,r]));
 const dual=vertices.map(p=>order(ico.filter(f=>f.includes(p)).map(f=>unit(mean(f)))));
 const diamonds=[];
 for(const [i,p] of axes.entries())for(const q of axes.slice(i+1))if(dot(p,q)===0)
  diamonds.push(order([scale(p,2),scale(q,2),...cube.filter(r=>dot(p,r)===1&&dot(q,r)===1)]));
 return {seq,add,scale,mix,mean,unit,dot,cross,cube,squares,octa,ico,dual,diamonds,order}
})();
function polyFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,elevation],palette:C,d3}){
 const {PI,sin,cos,max,min,hypot}=Math,T=PI*2,t=frame*speed/4000+seed*.093;
 const {seq,add,scale,mix,mean,unit,dot,cross,cube,squares,octa,ico,dual,diamonds,order}=polyModels;
 const [a,b,c,d]=C,black='#070a16',tilt=-elevation*PI/180,spin=t*.48;
 const ramp=d3.interpolateRgbBasis([black,a,b,c,d,"#fffae8"]),tones=seq(101,i=>ramp(i/100));
 const rotate=([x,y,z],p)=>[x*cos(p)-z*sin(p),y,x*sin(p)+z*cos(p)];
 function view(point){
  const [x,y,z]=rotate(point,spin);
  return [x,y*cos(tilt)-z*sin(tilt),y*sin(tilt)+z*cos(tilt)]
 }
 const layers=[];
 function face(points,tint=0,opacity=1,edge=d,width=1.35){
  const vertices=points.map(view),[p,q,r]=vertices;
  const normal=cross(add(q,scale(p,-1)),add(r,scale(p,-1)));
  const brightness=dot(normal,[-.45,-.62,.64])/max(1e-8,hypot(...normal));
  const color=tones[max(0,min(100,Math.round(38+34*brightness+tint)))];
  // The open windows and transparent frames also show their reverse sides.
  if(normal[2]<=0 && id!==3 && id!==7 && id!==11)return;
  const z=id===8?mean(points)[1]*sin(tilt):mean(vertices)[2];
  const layer={vertices,z,color,opacity,edge,width};
  layers.push(layer);
  return layer
 }
 function belt(top,bottom,tint=0){
  top.forEach((p,i)=>{
   const j=(i+1)%top.length;
   face([p,top[j],bottom[j],bottom[i]],tint)
  })
 }
 function ring(count,r,y,shift=0){
  return seq(count,i=>rotate([r,y,0],i*T/count+shift))
 }
 function cut(faces,radius){
  const neighbors=new Map(),u=n/100;
  for(const f of faces){
   const polygon=[];
   f.forEach((p,i)=>{
    const q=f[(i+1)%f.length];
    if(!neighbors.has(p))neighbors.set(p,[]);
    neighbors.get(p).push(mix(p,q,u));
    polygon.push(mix(p,q,u));
    if(u!==.5)polygon.push(mix(q,p,u))
   });
   face(polygon.map(p=>scale(p,radius)))
  }
  neighbors.forEach((list,p)=>face(order(list,p).map(v=>scale(v,radius)),19))
 }
 switch(id){
 case 0:{
  const amount=.5+.5*sin(t);
  for(const [p,q,r] of ico){
   function point(i,j){
    const v=add(scale(p,(n-i-j)/n),add(scale(q,i/n),scale(r,j/n)));
    return scale(mix(scale(v,1/hypot(...p)),unit(v),amount),222)
   }
   for(let i=0;i<n;i++)for(let j=0;j<n-i;j++){
    const x=point(i+1,j),y=point(i,j+1);
    face([point(i,j),x,y],0,1,d,1);
    if(i+j<n-1)face([y,x,point(i+1,j+1)],-7,1,d,1)
   }
  }break}
 case 1:cut(squares,148);break;
 case 2:{
  const rim=ring(n,175,0),h=193+42*sin(t);
  rim.forEach((p,i)=>{
   const q=rim[(i+1)%n];face([p,q,[0,-h,0]]);face([q,p,[0,h,0]],12)
  });break}
 case 3:
  for(const f of dual){
   const outer=f.map(p=>scale(p,231)),center=mean(outer);
   belt(outer,outer.map(p=>mix(center,p,n/100)))
  }break;
 case 4:
  for(const f of octa){
   const peak=scale(unit(mean(f)),90+n*(1.04+.18*sin(t)));
   f.forEach((p,i)=>face([scale(p,155),scale(f[(i+1)%3],155),peak],i*6))
  }break;
 case 5:{
  const h=102+36*sin(t),top=ring(n,184,-h),bottom=ring(n,184,h,PI/n);
  face(top);face(bottom.slice().reverse());
  top.forEach((p,i)=>{
   const j=(i+1)%n;face([p,bottom[i],top[j]]);face([top[j],bottom[i],bottom[j]],13)
  });break}
 case 6:
  for(const f of diamonds){
   const outer=f.map(p=>scale(p,124)),center=mean(outer);
   const layer=face(outer);
   if(layer)layer.contours=seq(n,j=>outer.map(p=>view(mix(center,p,(j+t%1)/n))))
  }break;
 case 7:
  for(let j=0;j<n;j++){
   const u=j/(n-1);
   for(const f of octa)face(f.map(p=>rotate(scale(p,33+216*u),u*(2.3+sin(t)))),0,.012,tones[28+Math.round(68*u)],1.6)
  }break;
 case 8:
  for(let j=0;j<n;j++){
   const u=j/(n-1),y=320*(u-.5),r=124+30*cos(T*u),p=u*(2.6+2*sin(t));
   const top=ring(6,r,y-115/n,p),bottom=ring(6,r,y+115/n,p);
   face(top);face(bottom.slice().reverse());belt(bottom,top,14*u)
  }break;
 case 9:cut(ico,124);break;
 case 10:{
  const m=28;
  const sections=seq(m,j=>seq(n,i=>{
   const p=T*i/n+t*.45+j*T/m;
   return rotate([158+63*cos(p),63*sin(p),0],j*T/m)
  }));
  sections.forEach((f,j)=>belt(f,sections[(j+1)%m],j%2?9:0));break}
 case 11:
  for(const s of [-1,1]){
   const tetra=cube.filter(([x,y,z])=>x*y*z===s).map(([x,y,z])=>[119*x+s*n*sin(t),119*y,119*z]);
   tetra.forEach(p=>face(tetra.filter(q=>q!==p),s*12,.22,s===1?d:c,3))
  }break
 }
 g.save();g.translate(450,270);
 const bg=g.createRadialGradient(0,0,5,0,0,432);
 bg.addColorStop(0,tones[20]);bg.addColorStop(1,black);
 g.fillStyle=pickInk("背景",bg);g.fillRect(-450,-270,900,540);
 function outline(points){
  g.beginPath();g.moveTo(points[0][0],points[0][1]);
  for(let i=1;i<points.length;i++)g.lineTo(points[i][0],points[i][1]);
  g.closePath()
 }
 layers.sort((x,y)=>x.z-y.z);
 for(const f of layers){
  outline(f.vertices);g.globalAlpha=f.opacity;g.fillStyle=pickInk("面",f.color);g.fill();
  g.lineWidth=f.width;g.lineJoin='round';g.strokeStyle=pickInk("稜線",f.edge);
  g.globalAlpha=min(1,.71+f.z/760);g.stroke();
  if(f.contours)for(const contour of f.contours){outline(contour);g.stroke()}
 }
 g.restore()
}
