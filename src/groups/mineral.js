// Stylized mineral studies. The seed fixes the specimen, the frame controls the light.
const mineralStudies=[
  ['Quartz Choir','水晶の群晶','六角柱の先に三角形の面を重ね、結晶が伸びるにつれて稜線に光を走らせます。','結晶の本数を減らすと、柱の面ごとに反射が違う様子を追えます。','結晶の本数',23,5,43,0],
  ['Agate Slice','瑪瑙の縞模様','ゆがんだ輪郭を何層も重ね、中心から外へ色の帯を送ります。','層を増やすと細い縞が密集する場所が見えてきます。','層の数',61,10,105,1],
  ['Bismuth Steps','ビスマスの階段','角をずらした四角い段を内側へ積み、虹色の反射を縁に沿って移動させます。','段の数を増やし、中心まで続く階段をたどってください。','階段の数',18,4,32,2],
  ['Pyrite Terrace','黄鉄鉱の立方体','立方体の高さを順番に変え、金属光沢が上面と側面を渡る様子を描きます。','一辺の個数を増やすと、段差が波のようにつながります。','一辺の個数',9,3,15,1],
  ['Crystal Cave','晶洞の断面','岩の空洞の縁から内側へ結晶を伸ばし、先端に点々と光を灯します。','結晶を長くして空洞の輪郭が変わる様子を見てください。','結晶の長さ',84,20,152,2],
  ['Rutile Threads','針入り水晶','透明な石の内部に針状の線を封じ、手前と奥で線の移動幅を変えます。','針を少なくすると、奥行きによる視差を追いやすくなります。','針の本数',82,8,185,1],
  ['Dendrite','樹枝状結晶','一本の幹から枝を出し、先端が伸びるにつれて細かな枝を増やします。','分岐を浅くすると、枝が根元から順番に伸びる様子が見えます。','分岐の深さ',4,2,5,3],
  ['Opal Mosaic','オパールの遊色','細かな色片を敷き詰め、角度の異なる光が移動するように発色を変えます。','色片を増やし、色のまとまりがどこで細かく分かれるか見てください。','色片の数',340,70,650,0],
  ['Facet Wheel','宝石のファセット','外周と中心を三角形の面で結び、回転に合わせて面の明暗を反転させます。','分割を少なくして、一つの面に光が入る瞬間を探してください。','外周の分割数',16,6,32,2],
  ['Mica Pages','雲母の薄片','薄い多角形の板を積み重ねて開き、重なった部分に深い色を作ります。','層を増やして、縁の光が束になる様子を見てください。','薄片の枚数',24,4,46,0],
  ['Grain Boundaries','結晶粒の境界','動く点からボロノイ分割を作り、隣り合う粒の境界を描き直します。','粒の数を減らして、三つの境界が出会う位置を追ってください。','結晶粒の数',89,12,195,3],
  ['Star Sapphire','スターサファイアの光条','丸く磨いた石の表面に細い光の筋を交差させ、光源に合わせて星を移動させます。','光条を細くして、星の中心と表面の反射の動きを比べてください。','光条の幅',13,3,36,0]
];
export const study_mineral={
  title:'鉱物と結晶',
  studies:mineralStudies.map(([name,label,description,tip,key,value,min,max,color],id)=>({
    name,label,description,tip,color,animated:true,
    params:[[key,value,min,max],['速度％',100,10,210],['光の強さ％',100,25,155]],
    draw:scene=>mineralFrame(id,scene)
  }))
};

function mineralFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[v,speed,light],palette:C,d3}){
  const {PI,sin,cos,min,max,abs,pow}=Math,T=2*PI,t=frame*speed/3800,L=light/100;
  let z=seed;
  const rand=()=> (z=Math.imul(z,1664525)+1013904223>>>0)/4294967296;
  const ink='#040715',color=d3.interpolateRgbBasis([ink,...C,'#ffffff']);
  const tone=u=>color(min(1,max(0,u*L)));
  const polar=(a,r,h=1)=>[r*cos(a),h*r*sin(a)];
  const ring=(n,f)=>Array.from({length:n},(_,i)=>f(T*i/n,i));
  function face(points,c,alpha=1,edge=null){
    g.beginPath();for(const p of points)g.lineTo(...p);g.closePath();
    g.globalAlpha=alpha;g.fillStyle=c;g.fill();
    if(edge){g.strokeStyle=edge;g.lineWidth=.9;g.stroke()}
  }
  function line(p,q,c,width=1,alpha=1){
    g.globalAlpha=alpha;g.strokeStyle=c;g.lineWidth=width;
    g.beginPath();g.moveTo(...p);g.lineTo(...q);g.stroke();
  }
  function glow(x,y,r,c,a=1){
    const h=g.createRadialGradient(x,y,0,x,y,r);
    h.addColorStop(0,c);h.addColorStop(.25,c+'66');h.addColorStop(1,c+'00');
    g.globalAlpha=min(1,a*L);g.fillStyle=h;g.fillRect(x-r,y-r,2*r,2*r);
  }
  function glint(x,y,r){
    if(r<1)return;
    glow(x,y,r*1.6,pickInk("閃光",C[3]),.79);
    line([x-r,y],[x+r,y],pickInk("閃光",C[3]),1,.8);
    line([x,y-1.6*r],[x,y+1.6*r],pickInk("閃光",C[3]),1,.88);
  }
  function local(x,y,a,draw){
    g.save();g.translate(x,y);g.rotate(a);draw();g.restore();
  }
  function prism(x,y,a,w,h,b){
    local(x,y,a,()=>{
      const tip=[w*.13,-h],s=h-min(h*.37,w*1.42);
      const top=[[-w,-s],[-w*.39,-s+w*.25],[w*.44,-s+w*.16],[w,-s-w*.13]];
      for(let j=0;j<3;j++){
        const u=top[j],q=top[j+1],f=.48+.25*sin(b+j*2.7+t);
        const grad=g.createLinearGradient(0,-s,0,0);
        grad.addColorStop(0,tone(f));grad.addColorStop(.76,tone(f*.47));grad.addColorStop(1,ink);
        face([u,q,[q[0],0],[u[0],0]],pickInk("側面",grad),.94);
        face([tip,u,q],pickInk("先端",tone(.89-f*.7+.21*sin(t+b+j))),.96);
        line(u,[u[0],-s*.12],pickInk("稜線",C[2]),.9,.35);
        line(u,tip,pickInk("稜線",C[3]),.9,.54);
      }
      glint(...tip,18*pow(max(0,cos(t*1.6+b)),12));
    });
  }
  g.save();g.fillStyle=pickInk("地色",ink);g.fillRect(0,0,900,540);g.translate(450,270);
  glow(0,0,480,C[0],.44);
  for(let i=0;i<132;i++){
    g.fillStyle=C[2];g.globalAlpha=.14+.12*cos(i+t);
    g.fillRect(rand()*900-450,rand()*540-270,1.6,1.6);
  }
  switch(id){
    case 0:
      for(let i=0;i<v;i++){
        const u=i/v,x=(rand()-.5)*410,a=x*.003+(rand()-.5)*.55;
        const h=(448-258*u)*(.72+.25*rand())*(.88+.12*sin(t+i*.46));
        prism(x,166+u*79,a,19+rand()*38,h,rand()*T);
      }
      for(let i=0;i<44;i++){
        const x=rand()*620-310;
        prism(x,259,x*.002,11+rand()*22,32+rand()*109,rand()*T);
      }break;
    case 1:{
      const b=rand()*T;
      for(let i=v;i>=1;i--){
        const u=i/v;
        face(ring(168,a=>{
          const r=u*(267+32*sin(3*a+b)+19*cos(7*a+u*3)+9*cos(13*a)+5*sin(21*a+u*7));
          return [r*cos(a)*1.24+29*cos(u*4),r*sin(a)*.78];
        }),pickInk("縞",tone(.46+.21*sin(39*u-t*1.6)+.13*cos(i*2.1)+.09*sin(u*97-t))));
      }break;
    }
    case 2:
      local(0,18,.41,()=>{
        g.scale(1,.73);
        for(let j=v;j>0;j--){
          const r=271*j/v,k=6*j/v;
          const pts=ring(4,a=>polar(a+PI/4+.014*j+.055*sin(t+j*.21),r));
          const top=pts.map(([x,y])=>[x+k,y-68*j/v]);
          for(let i=0;i<4;i++){
            const q=(i+1)%4;
            face([pts[i],pts[q],top[q],top[i]],pickInk("階段面",tone(.32+.17*sin(i+j*.52+t))));
          }
          face(top,pickInk("階段面",tone(.55+.29*cos(j*.55+t*1.8))),1,pickInk("稜線",C[2]));
          face(top.map(([x,y])=>[x*.968,y*.968]),pickInk("階段面",tone(.19+.12*sin(t+j))));
        }
      });break;
    case 3:{
      const w=330/v,h=w*.49;
      for(let i=0;i<v;i++)for(let j=0;j<v;j++){
        const x=(i-j)*w,y=(i+j-v+1)*h+64,b=sin(i*.64+j*.79-t*1.9);
        const H=49+39*b+rand()*43;
        const A=[x-w,y-H],B=[x,y-H+h],D=[x+w,y-H];
        face([A,B,[x,y+h],[x-w,y]],pickInk("前面",tone(.19+.1*b)),1,pickInk("稜線",ink));
        face([B,D,[x+w,y],[x,y+h]],pickInk("側面",tone(.42+.14*b)),1,pickInk("稜線",ink));
        face([A,B,D,[x,y-H-h]],pickInk("上面",tone(.65+.22*cos(t*2+i-j))),1,pickInk("稜線",ink));
      }break;
    }
    case 4:
      for(let i=0;i<6;i++)for(let j=0;j<63;j++){
        const a=(j+.37*i)*T/63,r=330-i*21+18*cos(a*5);
        const x=r*cos(a),y=r*.77*sin(a);
        prism(x,y,a-PI/2+.23*(rand()-.5),9+rand()*14,(.44+rand()*.65)*v*(1+.14*sin(t*2+a*4)),a*3+i);
      }break;
    case 5:case 11:{
      const R=213;
      const h=g.createRadialGradient(26,62,8,0,0,R);
      h.addColorStop(0,tone(.48));h.addColorStop(.77,tone(.22));h.addColorStop(.95,tone(.08));h.addColorStop(1,tone(.5));
      face(ring(150,a=>polar(a,R)),pickInk("結晶",h));g.clip();
      if(id===5){
        for(let i=0;i<v;i++){
          const b=rand()*PI,x=rand()*396-198+32*sin(t)*cos(i),y=rand()*390-195;
          const dx=290*cos(b),dy=290*sin(b);
          line([x-dx,y-dy],[x+dx,y+dy],pickInk("針",tone(.59+.34*sin(i+t))),.6+rand()*2,.73);
        }
      }else{
        const x=83*sin(t),y=56*cos(t*1.3);
        for(let j=0;j<3;j++)local(x,y,j*PI/3+.13*sin(t),()=>{
          const beam=g.createLinearGradient(0,-v,0,v);
          beam.addColorStop(0,C[3]+'00');beam.addColorStop(.5,C[3]);beam.addColorStop(1,C[3]+'00');
          g.globalAlpha=min(1,.66*L);g.fillStyle=pickInk("石",beam);g.fillRect(-360,-v,720,2*v);
          line([-330,0],[330,0],pickInk("星の筋",C[3]),1.7,.9);
        });
        glow(x,y,73,pickInk("反射",C[3]));glint(x,y,22);
      }
      glow(-58+25*sin(t),-121,105,C[2],.7);
      line([-96,-132],[-49,-146],pickInk("針",C[3]),5,.68);break;
    }
    case 6:{
      function grow(x,y,a,len,depth,p){
        const u=min(1,max(0,p)),X=x+cos(a)*len*u,Y=y+sin(a)*len*u;
        if(u>0)line([x,y],[X,Y],pickInk("結晶の枝",tone(.9-.12*depth)),.7+depth*.61);
        if(depth>0)for(let i=1;i<=3;i++)for(const side of [-1,1]){
          const f=.22*i;
          grow(x+len*f*cos(a),y+len*f*sin(a),a+side*(.77+.19*rand()),len*(.32+rand()*.13),depth-1,(p-f)*1.33);
        }
      }
      const p=1.23+.7*sin(t*.86);
      for(let k=0;k<6;k++)grow(0,0,T*k/6,211,v-1,p);
      glow(0,0,96,pickInk("結晶の先",C[2]),.53);break;
    }
    case 7:case 10:{
      const opal=id===7;
      if(opal){face(ring(120,a=>polar(a,313,.7)),pickInk("結晶",ink));g.clip()}
      const points=Array.from({length:v},(_,i)=>[
        (rand()-.5)*(opal?657:900)+(opal?0:31*sin(i+t)),
        (rand()-.5)*(opal?463:540)+(opal?0:34*cos(i*2+t))
      ]);
      const cells=d3.Delaunay.from(points).voronoi([-450,-270,450,270]);
      for(let i=0;i<v;i++){
        const [x,y]=points[i],cell=cells.cellPolygon(i);
        if(!cell)continue;
        const b=cos(t*1.6+x*.027+y*.014+rand()*2);
        face(cell,pickInk("結晶",tone(.38+.27*b+rand()*.19)),1,pickInk("粒界",opal?null:ink));
        if(!opal){
          for(let j=1;j<cell.length;j++)face([[x,y],cell[j-1],cell[j]],pickInk("結晶粒",j%2?C[3]:ink),.14);
          glint(x,y,8*pow(max(0,b),18));
        }
      }
      if(opal)glow(138*sin(t),-95,161,pickInk("結晶の先",C[3]),.69);
      break;
    }
    case 8:{
      const outer=ring(v,a=>polar(a+t*.23,224)),inner=ring(v,a=>polar(a+t*.23+PI/v,118));
      for(let i=0;i<v;i++){
        const j=(i+1)%v,b=T*i/v*3+t;
        face([outer[i],outer[j],inner[i]],pickInk("中心面",tone(.58+.31*cos(b))),1,pickInk("縁",C[1]));
        face([inner[i],inner[j],outer[j]],pickInk("ファセット",tone(.48+.23*sin(b*2))),1,pickInk("縁",C[0]));
        face([inner[i],inner[j],[0,0]],pickInk("ファセット",tone(.41+.22*cos(i*2+t))),1,pickInk("縁",C[1]));
        glint(...outer[i],22*pow(max(0,cos(b)),18));
      }break;
    }
    case 9:
      for(let i=0;i<v;i++){
        const u=i/v,b=.44*sin(t+u*2);
        const points=ring(7,a=>{
          const [x,y]=polar(a+u*.68,236,.39);
          return [x+119*b,y+131-259*u+x*.18*b];
        });
        face(points,pickInk("薄片",tone(.42+.31*cos(t+u*4))),.38,pickInk("境界",C[2]));
        line(points[0],points[1],pickInk("反射",C[3]),1.6,.69);
      }break;
  }
  g.restore();
}
