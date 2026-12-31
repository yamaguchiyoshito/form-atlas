// All mechanisms are pure functions of the input angle, including the trails.
// The same drawing path serves the live view, previews and exported frames.
const mechanismSpecs = [
  ['Planetary Orbit','遊星歯車','固定された外輪の内側で三つの歯車が自転しながら公転します。色の点は歯車に固定されています。','点を外周へ寄せると、軌跡の折り返しが鋭くなります。','点の位置％',88,10,100,0],
  ['Slider Crank','スライダークランク','回転するピンと直線上のピストンを、長さ一定の棒で結びます。右の点の横位置を下の曲線で追えます。','半径を増すと往路と復路の速度変化が非対称になります。','クランク半径',92,30,124,1],
  ['Scotch Yoke','スコッチヨーク','円を回るピンが縦の溝を滑り、枠を左右に押します。横の動きは正弦波になります。','スライダークランクと同じ半径にして下の波形を比較してください。','クランク半径',92,30,124,0],
  ['Elliptic Trammel','楕円を描く定規','両端が直交するレールを滑る定規です。定規上の位置によって異なる楕円が現れます。','点の位置を50％にすると二つの半径が等しくなります。','点の位置％',73,5,95,2],
  ['Four Bar','四節リンク','固定した二つの軸を三本の動く棒で結び、中央の棒から突き出たペンの軌跡を描きます。','ペンの張り出しを変えても、四つの関節の動きは変わりません。','ペンの張り出し',104,0,145,1],
  ['Scissor Lift','はさみ式リフト','同じ長さの棒を交差させて積み、足元の横方向の変位を台の上下運動に変換します。','段数を増やすと同じ開き角でも台の移動距離が大きくなります。','段数',4,2,5,3],
  ['Cam Choir','偏心円盤の波','軸を中心からずらした円盤が、上の平らな板を順に押し上げます。板の高さを結ぶと波が現れます。','位相差を0度にすると、すべての板が同時に動きます。','位相差（度）',38,0,120,0],
  ['Geneva Drive','ゼネバ機構','等速の駆動ピンが溝に入っている間だけ、右の車が一段回ります。停止中も左の軸は回り続けます。','溝の数を変えて、一回の送り角と停止時間を見比べてください。','溝の数',5,4,9,1],
  ['Belt Transit','ベルト伝動','異なる半径のプーリーを直線と円弧で結び、ベルト上の点を一定の速さで送ります。','右の半径を半分にすると、右の回転数は2倍になります。','右の半径',65,40,148,2],
  ['Rack and Pinion','ラックとピニオン','歯車の回転角に比例して直線の歯列が動きます。歯列の点が動く距離を下の波形で追えます。','歯数を増やすと半径が大きくなり、同じ回転角で進む距離が伸びます。','歯数',26,16,38,0],
  ['Rolling Petals','内側を転がる円','固定円の内側を小さな円が滑らずに転がります。回転する円に置いた三本のペンが模様を残します。','半径比を2にすると、外周のペンは直線上を往復します。','半径比',5,2,12,3],
  ['Rotary Weaver','二軸の描画機','左右の回転腕から同じ長さの棒を伸ばし、交点にペンを置きます。二軸の回転比が軌跡を決めます。','回転比を少しずらすと、同じ場所へ戻るまでに何周もかかります。','右軸の速度％',157,50,300,2],
];

export const mechanisms = {
  title: '機構と運動',
  studies: mechanismSpecs.map(([name,label,description,tip,key,value,min,max,color],id)=>({
    name,label,description,tip,color,animated:true,
    params:[[key,value,min,max],['速度％',100,10,220],['軌跡の長さ％',100,0,200],['線の太さ',4,1,8]],
    draw: scene=>drawMechanism(id,scene)
  }))
};

function drawMechanism(id,{ctx:g,pickInk=(_,ink)=>ink,frame,values:[v,speed,history,width],palette:C,seed}){
  const {PI,cos,sin,sqrt,atan2,hypot}=Math, T=2*PI;
  const t=frame*speed*.00034*(id===7?2:1)+(id===7?-.65:1.1)+(seed-42)*.137;
  const base='#08131f', grey='#294254', light='#e1efee', [a,b,c,d]=C;
  const polar=(p,r,u)=>[p[0]+r*cos(u),p[1]+r*sin(u)];
  const lerp=(p,q,f)=>p.map((z,i)=>z+f*(q[i]-z));
  const points=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
  function path(ps,col,w=width,fill=null){
    g.beginPath();ps.forEach(p=>g.lineTo(...p));
    if(fill){g.closePath();g.fillStyle=fill;g.fill()}
    if(w){g.strokeStyle=col;g.lineWidth=w;g.stroke()}
  }
  function circle(p,r,col,w=1,fill=null){
    g.beginPath();g.arc(...p,r,0,T);
    if(fill){g.fillStyle=fill;g.fill()}
    if(w){g.lineWidth=w;g.strokeStyle=col;g.stroke()}
  }
  const pin=(p,col=d,r=7)=>circle(p,r,base,2,col);
  function arm(p,q,col=c,w=width+6){
    path([p,q],base,w+4);path([p,q],col,w);
  }
  function trail(fn,col=d,span=T,n=240){
    if(!history)return;
    const length=span*history/100;
    for(let i=0;i<12;i++){
      g.globalAlpha=.12+.88*i/11;
      path(points(n/12+1,k=>fn(t-length*(1-i/12-k/n))),col,width*.64);
    }
    g.globalAlpha=1;
  }
  function wheel(p,r,u,col,teeth=0){
    if(teeth){
      const outline=[];
      for(let i=0;i<teeth;i++)for(const [f,h] of [[-.5,-4],[-.31,-4],[-.21,4],[.21,4],[.31,-4]])
        outline.push(polar(p,r+h,u+T*(i+f)/teeth));
      path(outline,col,width*.58,col+'22');
    }else circle(p,r,col,width,col+'1a');
    circle(p,r*.81,col,1);
    for(let i=0;i<5;i++)path([p,polar(p,r*.8,u+T*i/5)],col,width*.7);
    arm(p,polar(p,r*.73,u),light,width);
    pin(p,col,9);
  }
  function box(x,y,w,h,col){
    g.fillStyle=base;g.fillRect(x-w/2,y-h/2,w,h);
    g.lineWidth=width;g.strokeStyle=col;g.strokeRect(x-w/2,y-h/2,w,h);
  }
  function graph(fn,center,scale){
    const at=i=>[90+i*720,437-scale*(fn(t-T*(1-i))-center)];
    path([[90,437],[810,437]],grey,1);
    path(points(361,i=>at(i/360)),pickInk("変位曲線",c),width*.7);pin(at(1));
  }
  g.fillStyle=pickInk("地色",base);g.fillRect(0,0,900,540);g.lineJoin=g.lineCap='round';
  for(let x=0;x<900;x+=30)for(let y=0;y<540;y+=30){g.fillStyle=pickInk("方眼",grey);g.fillRect(x,y,1.5,1.5)}
  const O=[450,270];
  if(id===0){
    // Ring 54, sun 18, planets 18. Carrier is the reference angle.
    circle(O,230,pickInk("外輪",b),2);circle(O,216,pickInk("外輪",grey),1);
    for(let i=0;i<54;i++){
      const u=(i+.5)*T/54;path([polar(O,213,u),polar(O,226,u)],pickInk("外輪",a),6);
    }
    wheel(O,72,4*t+PI/18,pickInk("太陽歯車",c),18);
    for(let i=0;i<3;i++){
      const hub=q=>polar(O,144,q+i*T/3),tip=q=>polar(hub(q),72*v/100,-2*q);
      wheel(hub(t),72,-2*t,pickInk("遊星歯車",b),18);trail(tip,pickInk("軌跡",[d,c,light][i]));pin(tip(t));
    }
  }else if(id===1||id===2){
    const center=[262,206],tip=q=>polar(center,v,q);
    const x=q=>tip(q)[0]+(id===1?sqrt(290**2-(v*sin(q))**2):0);
    const point=[x(t),206];
    path([[65,206],[835,206]],pickInk("ガイド",grey),20);
    wheel(center,v,t,pickInk("歯車",a));
    if(id===1){
      box(x(t),206,72,60,pickInk("箱",b));arm(tip(t),point,pickInk("連接棒",c));pin(point);
    }else{
      arm([x(t)+18,206],[x(t)+388,206],pickInk("連接棒",c));box(x(t)+388,206,76,55,pickInk("箱",b));
      box(x(t),206,36,v*2+35,pickInk("受け側",c));
    }
    pin(tip(t));graph(x,262+(id===1?290:0),.53);
  }else if(id===3){
    const A=q=>[450+224*cos(q),270],B=q=>[450,270+224*sin(q)];
    path([[126,270],[774,270]],pickInk("ガイド",grey),14);path([[450,32],[450,508]],pickInk("ガイド",grey),14);
    for(const f of [.15,.3,.5,.7,.85])path(points(241,i=>lerp(A(i*T/240),B(i*T/240),f)),pickInk("ガイド",grey),1.5);
    box(...A(t),50,26,pickInk("箱",b));box(...B(t),26,50,pickInk("箱",b));arm(A(t),B(t),pickInk("連接棒",c));
    const tip=q=>lerp(A(q),B(q),v/100);trail(tip,pickInk("軌跡",d));pin(tip(t),d,10);
  }else if(id===4||id===11){
    const left=[273,id===4?315:170],right=[627,id===4?315:170];
    const A=q=>polar(left,78,q),B=q=>id===4?right:polar(right,74,-q*v/100);
    function joint(q){
      const P=A(q),Q=B(q),angle=atan2(Q[1]-P[1],Q[0]-P[0]),D=hypot(Q[0]-P[0],Q[1]-P[1]);
      const r=id===4?290:272,s=id===4?194:272,z=(r*r-s*s+D*D)/(2*D);
      return polar(P,r,angle+(id===4?-1:1)*Math.acos(Math.max(-1,Math.min(1,z/r))));
    }
    function pen(q){
      const P=A(q),Q=joint(q);
      return id===11?Q:polar(lerp(P,Q,.51),v,atan2(Q[1]-P[1],Q[0]-P[0])-PI/2);
    }
    wheel(left,78,t,pickInk("歯車",a));if(id===11)wheel(right,74,-t*v/100,pickInk("受け輪",b));
    arm(A(t),joint(t),pickInk("連接棒",c));arm(B(t),joint(t),pickInk("受け側",b));
    if(id===4)arm(lerp(A(t),joint(t),.51),pen(t),d,width);
    for(const p of [A(t),B(t),joint(t)])pin(p,light);
    trail(pen,pickInk("軌跡",d),id===4?T:4*T,720);pin(pen(t),d,10);
  }else if(id===5){
    const h=q=>54+30*sin(q),x=q=>sqrt(168**2-h(q)**2)/2;
    const node=(j,side,q=t)=>[450+side*x(q),475-j*h(q)];
    path([[230,478],[670,478]],pickInk("ガイド",grey),13);
    for(let j=0;j<v;j++){
      for(const side of [-1,1]){arm(node(j,side),node(j+1,-side),pickInk("連接棒",side<0?b:c));pin(node(j,side))}
      pin(lerp(node(j,-1),node(j+1,1),.5),light);
    }
    const y=475-v*h(t);arm([280,y],[620,y],pickInk("受け側",d),13);
    trail(q=>[685,475-v*h(q)],pickInk("軌跡",d));pin([685,y]);
    path([[625,y],[680,y]],d,1);
  }else if(id===6){
    const top=(i,q)=>[100+i*70,149+15*sin(q+i*v*PI/180)];
    for(let i=0;i<11;i++){
      const P=[100+i*70,319],u=t+i*v*PI/180,M=polar(P,15,u),Q=top(i,t);
      wheel(M,18,u,pickInk("円盤",b));pin(P,d,4);arm(Q,[P[0],M[1]-18],pickInk("連接棒",c),width);arm([Q[0]-19,M[1]-18],[Q[0]+19,M[1]-18],pickInk("受け側",light),width);
      pin(Q,d,5);
    }
    path(points(11,i=>top(i,t)),pickInk("軌跡",d),width*.6);
    graph(q=>top(0,q)[1],149,3.2);
  }else if(id===7){
    const A=[310,270],B=[561,270],r=251*sin(PI/v),limit=PI/2-PI/v;
    const turn=Math.floor((t+PI)/T),u=Math.max(-limit,Math.min(limit,t-turn*T));
    const phi=PI-atan2(r*sin(u),251-r*cos(u))-turn*T/v,R=251*cos(PI/v);
    wheel(A,r,t,pickInk("歯車",a));circle(B,R,pickInk("円盤",b),2,b+'22');
    for(let i=0;i<v;i++){
      const h=phi+T*i/v;
      path([polar(B,251-r-15,h),polar(B,R,h)],base,18);
      path([polar(B,251-r-15,h),polar(B,R,h)],pickInk("連接棒",c),2);
      pin(polar(B,R*.68,h+PI/v),i?b:d,i?6:12);
    }
    pin(B,light);trail(q=>polar(A,r,q),pickInk("軌跡",c));pin(polar(A,r,t),d,9);
  }else if(id===8){
    const A=[240,270],B=[660,270],r=120,h=Math.acos((r-v)/420),L=420*sin(h);
    const top=polar(A,r,-h),topB=polar(B,v,-h),bottom=polar(A,r,h),bottomB=polar(B,v,h);
    const length=2*L+2*v*h+r*(T-2*h);
    function belt(s){
      s=(s%length+length)%length;
      if(s<L)return lerp(top,topB,s/L);
      s-=L;if(s<2*v*h)return polar(B,v,-h+s/v);
      s-=2*v*h;if(s<L)return lerp(bottomB,bottom,s/L);
      return polar(A,r,h+(s-L)/r)
    }
    wheel(A,r,t,pickInk("歯車",a));wheel(B,v,t*r/v,pickInk("受け輪",b));
    path(points(401,i=>belt(length*i/400)),pickInk("連接棒",c),width+3);
    for(let i=0;i<36;i++)pin(belt(r*t+i*length/36),i===0?d:light,i===0?10:4);
    trail(q=>belt(r*q),pickInk("軌跡",d),3*T);
  }else if(id===9){
    const P=[450,200],r=4*v,u=1.65*sin(t),y=P[1]+r,pitch=8*PI;
    wheel(P,r,u,pickInk("歯車",c),v);box(450,y+23,820,28,pickInk("箱",b));
    for(let i=-29;i<30;i++){
      const x=450+(i+v/4+.5)*pitch-r*u;
      if(x>50&&x<850)path([[x-8,y+9],[x-5,y-4],[x+5,y-4],[x+8,y+9]],pickInk("歯",b),2,b);
    }
    pin([450-r*u,y+22]);graph(q=>-1.65*r*sin(q),0,.27);
  }else{
    const r=222/v,hub=q=>polar(O,222-r,q);
    circle(O,222,pickInk("円盤",c),2);wheel(hub(t),r,-t*(v-1),pickInk("歯車",a));
    for(const [j,f] of [1,.72,.38].entries()){
      const tip=q=>polar(hub(q),r*f,-q*(v-1));
      trail(tip,pickInk("軌跡",[d,c,b][j]),T,720);pin(tip(t),[d,c,b][j],6);
    }
  }
}
