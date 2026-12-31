// Animated interpretations. Geometry is evaluated directly from time for GIF and preview parity.
const wagaraStudies=[
  ['Seigaiha','青海波','同心円の上半分を段違いに重ね、波頭の明るさと高さを変えます。','弧を増やして、隣の波の間から現れる細い線を見てください。','弧の本数',6,2,10,0],
  ['Asanoha','麻の葉','正三角形を三つの面に分け、六方向へ伸びる葉に光を渡します。','線を太くして、星形と六角形が共存する構造を探してください。','線の太さ',3,1,8,3],
  ['Shippo','七宝つなぎ','円を斜めに半径ずつずらし、交差して生まれた花びらに色を流します。','輪の太さを変えると、円と花びらのどちらが先に見えるか変わります。','輪の太さ',5,1,14,2],
  ['Ichimatsu','市松','隣り合う升目で頂点を共有し、格子を布のように波打たせます。','揺れ幅を小さくすると元の正方形に近づきます。','揺れ幅％',26,1,45,3],
  ['Yagasuri','矢絣','斜めに切った矢羽を軸の両側に並べ、列ごとに逆向きに送ります。','矢羽を深く傾けると縦方向の流れが強まります。','矢羽の傾き％',44,10,76,2],
  ['Kikko','亀甲花菱','六角形を敷き詰め、内側に四枚の菱形の花を開かせます。','花を小さくして二重の亀甲の輪郭を見比べてください。','花の大きさ％',66,20,85,1],
  ['Tatewaku','立涌','対の曲線を左右に膨らませ、細いくびれを下から上へ移動させます。','膨らみを増やし、線と線の間の形を追ってください。','膨らみ％',72,10,94,0],
  ['Uroko','鱗','正三角形を上下にかみ合わせ、鱗のような光の帯を斜めに走らせます。','三角形の内側の余白を広げると、反転した図形が浮き上がります。','余白％',12,0,42,1],
  ['Kanoko','鹿の子絞り','角を丸めた小さな菱形に染め残しの点を置き、にじみの幅を揺らします。','形のばらつきを増やすと、並びを保ったまま一粒ずつ輪郭が変わります。','ばらつき％',50,0,100,2],
  ['Genji Wheels','源氏車','輪と輻を重ねた車輪を段違いに置き、隣り合う列を逆向きに回します。','輻の本数を増やし、外側の輪との速度差を見てください。','輻の本数',12,6,24,0],
  ['Umebachi','梅鉢','大きな円を五つ、中央の小さな円を囲むように置き、花を順に開きます。','花弁の距離を広げると、円の間に星形の余白が現れます。','花弁の距離％',59,45,76,1],
  ['Kiku','重ね菊','細長い花弁を角度をずらして三層に並べ、内側から順に広げます。','花弁の数を減らして、三層の開き方の違いを見てください。','一層の花弁数',18,8,32,2]
];
export const study_wagara={
  title:'和の伝統文様',
  studies:wagaraStudies.map(([name,label,description,tip,key,value,min,max,color],id)=>({
    name,label,description,tip,color,animated:true,
    params:[[key,value,min,max],['文様の大きさ％',100,65,190],['速度％',100,10,190]],
    draw:scene=>wagaraFrame(id,scene)
  }))
};

function wagaraFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[v,size,speed],palette:C,d3}){
  const {PI,cos,sin,sqrt,abs,ceil}=Math,T=2*PI,S=size/100,t=frame*speed/4100;
  const ink=d3.interpolateRgb('#05091c',C[0])(.46),tone=d3.interpolateRgbBasis([ink,...C]);
  let z=seed;
  const random=()=> (z=Math.imul(z,1664525)+1013904223>>>0)/4294967296;
  const phase=(seed%47)*.13;
  function tiles(w,h,stagger,draw){
    const nx=ceil(450/(w*S))+1,ny=ceil(270/(h*S))+2;
    for(let j=-ny;j<=ny;j++)for(let i=-nx;i<=nx;i++)
      draw((i+(stagger && j%2 ? .5 : 0))*w,j*h,i,j,t+phase-i*.59-j*.88);
  }
  function paint(c,edge,width){
    if(c){g.fillStyle=c;g.fill()}
    if(edge){g.strokeStyle=edge;g.lineWidth=width;g.stroke()}
  }
  function poly(points,c,edge,width=1){
    g.beginPath();for(const p of points)g.lineTo(...p);
    g.closePath();paint(c,edge,width);
  }
  function circle(x,y,r,c,edge,width=1){
    g.beginPath();g.arc(x,y,r,0,T);paint(c,edge,width);
  }
  function line(p,q,c,w){
    g.beginPath();g.moveTo(...p);g.lineTo(...q);paint(null,c,w);
  }
  function wheel(x,y,r,n,a=0){
    return Array.from({length:n},(_,i)=>[x+r*cos(a+T*i/n),y+r*sin(a+T*i/n)]);
  }
  g.save();g.fillStyle=pickInk("地色",ink);g.fillRect(0,0,900,540);g.translate(450,270);g.scale(S,S);
  g.lineJoin='round';
  switch(id){
    case 0:
      tiles(146,42,true,(x,y,i,j,b)=>{
        y+=8*sin(b);x+=9*cos(t+j*.42);
        const c=tone(.16+.12*sin(b)),r=84;
        circle(x,y,r,pickInk('波の面',c));
        for(let k=0;k<v;k++){
          g.beginPath();g.arc(x,y,r-(k+.32)*62/v,PI,T);
          paint(null,pickInk('波の弧',tone(.68+.26*cos(b+k*.47))),25/v);
        }
      });break;
    case 1:case 7:{
      const w=id===1?100:78,h=w*sqrt(3)/2;
      tiles(w,h,true,(x,y,i,j,b)=>{
        const A=[x,y],B=[x+w,y],D=[x+w/2,y+h],E=[x-w/2,y+h];
        for(const [k,tri] of [[0,[A,B,D]],[1,[A,D,E]]]){
          const X=x+k*-w/2+w/2,Y=y+h*(k+1)/3;
          if(id===1){
            const u=[X+3*sin(b),Y+3*cos(b)];
            for(let f=0;f<3;f++)
              poly([tri[f],tri[(f+1)%3],u],pickInk("麻の葉",tone(.24+.16*cos(b+f*2+k))),pickInk("線",C[3]),v);
          }else{
            const f=1-v/100;
            poly(tri.map(([a,d])=>[X+(a-X)*f,Y+(d-Y)*f]),
              pickInk("鱗",tone((k?.21:.7)+.17*cos(b*1.4+k))));
          }
        }
      });break;
    }
    case 2:{
      const r=68;
      tiles(r,r,false,(x,y,i,j,b)=>{
        if((i+j)%2===0){
          for(let k=0;k<4;k++){
            const a=k*PI/2;
            g.beginPath();g.arc(x,y,r,a,a+PI/2);
            g.arc(x+r*(cos(a)-sin(a)),y+r*(sin(a)+cos(a)),r,a+PI,a+PI*1.5);
            paint(pickInk("七宝",tone(.34+.22*sin(b+k*1.57))));
          }
        }
      });
      tiles(r,r,false,(x,y,i,j,b)=>{
        if((i+j)%2===0)circle(x,y,r,null,pickInk("輪郭",tone(.82+.17*sin(b))),v);
        else circle(x,y,v*.9,pickInk("七宝",C[3]));
      });break;
    }
    case 3:{
      const w=71;
      const p=(i,j)=>[w*(i-.5+v*.01*sin(t+j*.74+phase)),w*(j-.5+v*.01*cos(t+i*.66))];
      tiles(w,w,false,(x,y,i,j,b)=>{
        const c=(i+j)%2?tone(.34+.09*cos(b)):C[3];
        poly([p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1)],pickInk((i+j)%2?'暗い升':'明るい升',c),pickInk((i+j)%2?'暗い升':'明るい升',c),.65);
      });break;
    }
    case 4:{
      const w=65,h=126;
      tiles(w,h,false,(x,y,i,j,b)=>{
        const s=i%2?1:-1,d=v*.55*s;
        y+=s*(t*32%h);x-=w/2;
        for(const side of [-1,1]){
          const X=x+side*(w/2-1);
          poly([[x+side*2,y],[X,y+d],[X,y+d+h*.75],[x+side*2,y+h*.75]],
            pickInk("矢羽",side===s?C[3]:tone(.62+.12*sin(t+phase-i*.59-y*.007))));
        }
        line([x,y],[x,y+h],pickInk("軸",C[2]),1.5);
      });break;
    }
    case 5:{
      const r=65;
      tiles(sqrt(3)*r,1.5*r,true,(x,y,i,j,b)=>{
        poly(wheel(x,y,r,6,PI/6),pickInk("亀甲",tone(.22+.09*cos(b))),pickInk("亀甲",C[3]),2.5);
        poly(wheel(x,y,r-6,6,PI/6),null,pickInk("花菱",C[2]),1);
        const d=r*v*.01*(.83+.17*sin(b));
        for(let k=0;k<4;k++){
          const a=k*PI/2,X=d*cos(a),Y=d*sin(a);
          poly([[x,y],[x+X*.52-Y*.35,y+Y*.52+X*.35],[x+X,y+Y],[x+X*.52+Y*.35,y+Y*.52-X*.35]],pickInk("花菱",C[3]));
        }
        circle(x,y,5,pickInk("花菱",C[2]));
      });break;
    }
    case 6:
      tiles(122,2000,false,(x,y,i,j,b)=>{
        if(j)return;
        for(const side of [-1,1])for(const d of [0,6]){
          g.beginPath();
          for(let k=-440;k<=440;k+=4)g.lineTo(x+side*(30+v*.24*sin(k*.036+t+phase)+d),k);
          paint(null,d?C[2]:C[3],d?1.6:3);
        }
        for(let k=-4;k<=4;k++){
          const Y=(PI/2+T*k-((t+phase)%T))/.036;
          poly([[x,Y-30],[x+15,Y],[x,Y+30],[x-15,Y]],pickInk("波形",tone(.58+.16*sin(b))),pickInk("輪郭",C[3]));
        }
      });break;
    case 8:
      tiles(44,22,true,(x,y,i,j,b)=>{
        const d=v*.01;
        x+=(random()-.5)*5*d;y+=(random()-.5)*5*d;
        const r=18+2*sin(b)+d*(random()-.5)*4;
        const corners=wheel(x,y,r,4,d*(random()-.5)*.36);
        g.beginPath();g.moveTo(x+r*.5,y-r*.5);
        for(let k=0;k<4;k++){
          const p=corners[k],q=corners[(k+1)%4];
          g.quadraticCurveTo(...p,(p[0]+q[0])/2,(p[1]+q[1])/2);
        }
        paint(pickInk("鹿の子",tone(.77+.15*cos(b))),C[1],2);
        circle(x,y,3.9+1.4*sin(b),pickInk("中心",ink));
      });break;
    case 9:
      tiles(162,142,true,(x,y,i,j,b)=>{
        const a=t*(j%2?1:-1)*.52+phase;
        circle(x,y,76,pickInk("車輪",C[0]),pickInk("車輪",C[3]),2);
        circle(x,y,65,pickInk("車輪",ink),pickInk("車輪",C[2]),3);
        for(const p of wheel(x,y,64,v,a))line([x,y],p,pickInk("輻",C[3]),4);
        for(const p of wheel(x,y,71,v,a*.36))circle(...p,2.4,pickInk("軸",C[3]));
        circle(x,y,17,pickInk("軸",C[0]),pickInk("軸",C[3]),3);circle(x,y,6,pickInk("軸",C[2]));
      });break;
    case 10:
      tiles(136,119,true,(x,y,i,j,b)=>{
        const r=53*(.87+.13*cos(b)),a=PI*1.5+.13*sin(b);
        for(const p of wheel(x,y,r*v*.01,5,a))circle(...p,r*.32,pickInk("梅の花",tone(.75+.2*sin(b))),pickInk("梅の花",ink),1.8);
        circle(x,y,r*.17,pickInk("花芯",C[2]),pickInk("花芯",ink),1.8);
      });break;
    case 11:
      tiles(198,167,true,(x,y,i,j,b)=>{
        circle(x,y,99,pickInk("花弁",ink),pickInk("花弁",C[1]),1);
        for(let k=0;k<3;k++){
          const r=(90-k*21)*(.91+.09*sin(b-k));
          for(let q=0;q<v;q++){
            const a=q*T/v+k*PI/v+.14*sin(b+k),X=r*cos(a),Y=r*sin(a);
            const w=4.8/v;
            g.beginPath();g.moveTo(x,y);
            g.quadraticCurveTo(x+.88*X-Y*w,y+.88*Y+X*w,x+X,y+Y);
            g.quadraticCurveTo(x+.88*X+Y*w,y+.88*Y-X*w,x,y);
            paint(pickInk("花弁",tone(.44+.19*k+.13*sin(a+b))),ink,1);
          }
        }
        circle(x,y,10,pickInk("中心",C[3]),pickInk("中心",ink),2);
      });break;
  }
  g.restore();
}
