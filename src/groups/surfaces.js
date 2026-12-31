// Parametric curves and surfaces, sampled in 3D before projection to Canvas.
const surfaceStudies=[
  ['Figure Eight Knot','八の字結び','一本の管を上下にくぐらせ、四つの交差を持つ結び目を描きます。','管を細くし、明るい帯が一周する経路をたどってください。','管の半径',21,6,30,0],
  ['Borromean Rings','ボロメオの輪','三つの楕円を互いに直交する面に置き、上下関係が循環する組み方を表現します。','傾きを変え、どの輪がどの輪の外を通っているか追ってください。','楕円の短半径',106,76,143,1],
  ['Linked Chain','連なる輪','隣り合う輪の向きを直角に変え、鎖のようにつなぎます。','輪の数を減らし、二つの輪の間に残る空間を観察してください。','輪の数',5,2,8,3],
  ['Helical Braid','らせんの組みひも','共通の軸を回る複数の管を配置し、色の帯をひもに沿って流します。','本数を変えると、手前を通るひもの間隔が変わります。','ひもの本数',4,2,8,2],
  ['Catenoid','懸垂面','二つの円を、中央でくびれる滑らかな回転面でつなぎます。','格子線を濃くして、中心から端へ円周が広がる様子を見てください。','くびれの半径',83,49,120,0],
  ['Helicoid','らせん面','直線を回転させながら持ち上げ、一枚の面をらせん状に巻きます。','巻き数を小さくして、中心軸を通る直線を探してください。','巻き数×10',16,5,28,1],
  ['Ruled Tower','直線で作る双曲面','上下の円の対応点をずらし、まっすぐな線を並べて曲面を作ります。','格子線を濃くし、ねじれを変えながら中央のくびれを見てください。','ねじれ角度',123,15,158,3],
  ['Saddle Weave','鞍型の曲面','一方向には上がり、直交する方向には下がる面を四角い格子で描きます。','斜めに走る線と、中央を通る断面の違いを観察してください。','四隅の高低差',238,20,340,0],
  ['Enneper Patch','エネパー曲面','円形の領域を三次式で空間に写し、左右に折り返す薄い面を作ります。','領域を広げて、離れた部分が交差し始める位置を探してください。','領域の半径％',145,80,202,2],
  ['Shell Spiral','巻き貝の曲面','小さな円を徐々に大きくしながら、らせんに沿って動かします。','巻き数を増やすと、中心に細かな層が現れます。','巻き数×10',29,14,46,1],
  ['Ripple Torus','波打つ環','輪の中心線を上下に波打たせ、管の太さにも少し遅れて波を送ります。','波の数を増やし、山と谷の色の違いを見てください。','波の数',6,2,11,0],
  ['Bloom Surface','開花する曲面','一枚の円盤の縁を周期的に折り上げ、花弁のように開閉させます。','傾きを小さくして真上から見た後、横から縁の高さを比較してください。','花弁の数',9,4,16,2]
];
export const study_surfaces={
  title:'結び目と曲面',
  studies:surfaceStudies.map(([name,label,description,tip,key,value,min,max,color],id)=>({
    name,label,description,tip,color,animated:true,overlayParam:3,
    params:[[key,value,min,max],['速度％',100,10,200],['傾き（度）',[26,53,34,33,68,63,69,49,42,48,46,36][id],0,90],['格子線％',id===6?82:22,0,100]],
    draw:scene=>surfaceFrame(id,scene)
  }))
};

function surfaceFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[v,speed,tilt,grid],palette:C,d3}){
  const {PI,cos,sin,sqrt,hypot,abs,min,max}=Math,T=2*PI;
  const t=frame*speed/4100+(seed-42)*.017,ink='#060817';
  const angle=(id===2||id===3) ? .25*sin(t) : t*.46+.27;
  const ca=cos(angle),sa=sin(angle),cb=cos(tilt*PI/180),sb=sin(tilt*PI/180);
  const ramp=d3.interpolateRgbBasis([ink,...C,'#ffffff']);
  const shades=Array.from({length:128},(_,i)=>ramp(i/127));
  const faces=[];
  function project([x,y,z]){
    const X=x*ca-y*sa,Y=x*sa+y*ca;
    return [X,Y*cb-z*sb,Y*sb+z*cb];
  }
  // Local lighting uses both sides so open sheets remain visible from below.
  function mesh(n,m,sample,phase=0){
    let prev;
    for(let i=0;i<=n;i++){
      const row=[];
      for(let j=0;j<=m;j++){
        const A=project(sample(i/n,j/m));row.push(A);
        if(!i||!j)continue;
        const B=prev[j],D=row[j-1],E=prev[j-1];
        const x=B[0]-A[0],y=B[1]-A[1],z=B[2]-A[2];
        const u=D[0]-A[0],w=D[1]-A[1],h=D[2]-A[2];
        const nx=y*h-z*w,ny=z*u-x*h,nz=x*w-y*u;
        const len=hypot(nx,ny,nz)||1;
        const light=abs(-.46*nx-.62*ny+.63*nz)/len;
        const depth=(A[2]+B[2]+D[2]+E[2])/4;
        const stripe=cos(T*i/n*2-t*1.6+phase);
        const value=.24+.37*light+.21*light**8+.13*stripe+.00057*depth+.05*sin(phase);
        faces.push({points:[A,B,E,D],depth,color:shades[min(127,max(0,Math.round(value*127)))]});
      }
      prev=row;
    }
  }
  // Build circular cross sections perpendicular to the curve tangent.
  function tube(curve,radius,segments,phase=0,axis=2){
    let p,N,B;
    mesh(segments,12,(u,w)=>{
      if(w===0){
        p=curve(u);
        const a=curve(u-.0001),b=curve(u+.0001);
        const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],len=hypot(x,y,z)||1;
        const normal=axis===2?[-y,x,0]:axis===1?[z,0,-x]:[0,-z,y];
        N=normal.map(q=>q/(hypot(...normal)||1));
        B=[y*N[2]-z*N[1],z*N[0]-x*N[2],x*N[1]-y*N[0]].map(q=>q/len);
      }
      const r=typeof radius==='function'?radius(u):radius;
      return p.map((q,k)=>q+r*(N[k]*cos(w*T)+B[k]*sin(w*T)));
    },phase);
  }
  switch(id){
    case 0:
      tube(u=>{
        const a=u*T,r=69*(2+cos(2*a));
        return [r*cos(3*a),r*sin(3*a),87*sin(4*a)];
      },v,168);break;
    case 1:
      for(let k=0;k<3;k++)tube(u=>{
        const a=204*cos(u*T),b=v*sin(u*T);
        return [[a,b,0],[0,a,b],[b,0,a]][k];
      },16,64,k*2.1,[2,0,1][k]);
      break;
    case 2:{
      const r=min(116,352/(1+.66*(v-1)));
      for(let k=0;k<v;k++)tube(u=>{
        const x=(k-(v-1)/2)*1.32*r+r*cos(T*u),y=r*sin(T*u);
        return k%2?[x,0,y]:[x,y,0];
      },r*.17,48,k*1.5,k%2?1:2);
      break;
    }
    case 3:
      for(let k=0;k<v;k++)tube(u=>{
        const b=T*(u*1.72+k/v)+t;
        return [680*(u-.5),98*cos(b),98*sin(b)];
      },min(25,105/v),80,k*T/v,0);
      break;
    case 4:
      mesh(64,26,(u,w)=>{
        const z=(w-.5)*2*v*Math.acosh(182/v),r=v*Math.cosh(z/v);
        return [r*cos(T*u),r*sin(T*u),z];
      });break;
    case 5:
      mesh(108,20,(u,w)=>{
        const a=T*u*v/10,r=174*(2*w-1);
        return [r*cos(a),r*sin(a),270*(u-.5)];
      });break;
    case 6:
      mesh(58,22,(u,w)=>{
        const a=u*T,b=a+PI*v/180;
        return [164*((1-w)*cos(a)+w*cos(b)),164*((1-w)*sin(a)+w*sin(b)),310*(w-.5)];
      });break;
    case 7:
      mesh(38,38,(u,w)=>{
        const x=2*u-1,y=2*w-1;
        return [145*x,145*y,x*y*v/2];
      });break;
    case 8:{
      const r=v/100,s=253/(r+r*r*r/3+.33*r*r);
      mesh(80,25,(u,w)=>{
        const x=r*w*cos(T*u),y=r*w*sin(T*u);
        return [s*(x-x**3/3+x*y*y),s*(y-y**3/3+y*x*x),s*(x*x-y*y)];
      });break;
    }
    case 9:
      mesh(144,16,(u,w)=>{
        const a=T*u*v/10,b=T*w,f=.06+.94*u**2;
        const r=f*(136+69*cos(b));
        return [r*cos(a),r*sin(a),153*(.62-u)+f*67*sin(b)];
      });break;
    case 10:
      tube(u=>[155*cos(T*u),155*sin(T*u),60*sin(T*u*v+t)],
        u=>32+10*cos(T*u*v+t-.6),156);break;
    case 11:
      mesh(144,18,(u,w)=>{
        const a=u*T,b=cos(a*v),q=.5+.5*cos(t*1.4);
        const r=w*(151+q*36+29*b*w);
        return [r*cos(a),r*sin(a),w*w*(82-99*q+53*b)-24];
      });break;
  }
  g.save();
  const bg=g.createRadialGradient(450,267,5,450,267,490);
  bg.addColorStop(0,d3.interpolateRgb(ink,C[0])(.25));bg.addColorStop(1,ink);
  g.fillStyle=pickInk("地色",bg);g.fillRect(0,0,900,540);g.translate(450,270);
  faces.sort((a,b)=>a.depth-b.depth);
  g.lineJoin='round';
  for(const {points,color} of faces){
    g.beginPath();for(const [x,y] of points)g.lineTo(x,y);g.closePath();
    g.fillStyle=pickInk("曲面",color);g.fill();
    g.strokeStyle=pickInk("曲面",color);g.lineWidth=.82;g.stroke();
    if(grid){
      g.strokeStyle=pickInk("格子",ink);g.globalAlpha=grid/100;g.lineWidth=1.08;g.stroke();g.globalAlpha=1;
    }
  }
  g.restore();
}
