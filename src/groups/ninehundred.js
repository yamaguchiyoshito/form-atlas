// A fixed cast of 900 points. Each index keeps its identity throughout a cycle.
const nineRows=[
 ['Spiral Bloom','ひまわりの呼吸','中心から順に点を置き、隣の点へ進む角度をわずかに揺らします。','角度の揺れを小さくし、左右に走るらせんを数えてください。','角度の揺れ（千分の一度）',72,1,230,19],
 ['Pleated Grid','折り目の波','30列30行の点を蛇腹状に折り、奥行きを横からのぞきます。','ひだを減らし、手前と奥で点の間隔を比べてください。','ひだの数',4,1,9,10],
 ['Braided Ladder','二重らせんの梯子','両端を結ぶ横木が順に回転し、二本のらせんを描きます。','巻き数を減らして横木が正面を向く瞬間を探してください。','巻き数',3,1,7,2],
 ['Nine Orbits','九つの小宇宙','100点ずつの九つの環が、中心からの距離を変えながら巡ります。','環を大きくし、隣同士が重なるところを見てください。','環の半径',72,28,109,15],
 ['Falling Silk','光点の絹幕','45本の糸に20点ずつを通し、波を上から下へ流します。','揺れ幅を広げ、糸が束になって見える場所を探してください。','揺れ幅',91,15,136,4],
 ['Vanishing Rings','消失点の環','36点で作った25個の環が、消失点から次々に近づきます。','曲がりを強めて奥の環と手前の環のずれを見てください。','通路の曲がり',96,0,168,23],
 ['Split Current','二つに割れる流れ','平行な点の列が見えない円の上下に分かれ、再び合流します。','空白を広げ、円の縁に点が密集する位置を見てください。','空白の半径',106,26,148,1],
 ['Edge Cube','十二辺の追いかけっこ','立方体の各辺に75点を並べ、明るい点の列を走らせます。','光の束を減らし、手前の辺と奥の辺を見分けてください。','一辺の光の束',3,1,8,6],
 ['Twin Screens','二枚の点の干渉','450点ずつの長方形を逆方向に傾け、粗い縞を浮かべます。','回転角を小さくして、縞の間隔が広がる様子を見てください。','最大回転角 °',13,2,28,12],
 ['Phase Dials','時差を刻む盤','30個の小さな文字盤で、光の先端が少しずつ遅れて回ります。','時差をゼロにして、すべてが揃う様子を確かめてください。','隣との時差 °',23,0,90,17],
 ['Knot Passage','結び目を巡る光','小さな環を三葉結び目に沿って並べ、輪の中を光が巡ります。','管を細くして、交差する道の前後を追ってください。','管の半径',26,6,46,14],
 ['Nine Hundred','900の集合と離散','300点ずつの三つの群れが、数字の900を描いて再びほどけます。','散らばりを小さくし、数字の輪郭に戻る一点を追ってください。','散らばり％',96,10,100,10]
];
export const study_ninehundred={
 title:'900点の構成',
 studies:nineRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['点の大きさ％',100,45,170]],
  draw:scene=>nineFrame(id,scene)
 }))
};
function nineFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,size],palette:C,d3}){
 const {PI,cos,sin,sqrt,abs,exp,floor,min,max,hypot}=Math,T=PI*2,t=frame*speed/4000+seed*.093;
 const frac=x=>x-floor(x),clamp=x=>min(1,max(0,x)),bg='#040715';
 const ramp=d3.interpolateRgbBasis([bg,...C,'#fffce6']),inks=Array.from({length:101},(_,i)=>ramp(i/100));
 const dots=[];
 function put(x,y,z,h,r=3.6,opacity=1){
  dots.push({x,y,z,color:pickInk(h<.58?'低明度の粒':'高明度の粒',inks[Math.round(100*clamp(h))]),r:r*size/100,opacity})
 }
 function turn(x,y,z,p,tilt){
  const Z=z*cos(p)+x*sin(p);
  return [x*cos(p)-z*sin(p),y*cos(tilt)-Z*sin(tilt),y*sin(tilt)+Z*cos(tilt)]
 }
 for(let i=0;i<900;i++){
  const col=i%30,row=floor(i/30),u=col/29,v=row/29;
  switch(id){
  case 0:{
   const r=sqrt((i+.5)/900),p=t*.13+i*(PI*(3-sqrt(5))+n*PI/180000*sin(t*.64));
   put(233*r*cos(p),233*r*sin(p),r,.51+.33*r+.13*cos(p*5-t),2.3+2.4*r);
   break}
  case 1:{
   const p=T*n*u+.76*sin(5*v-t)+t*.38;
   const [x,y,z]=turn(648*(u-.5),270*(v-.5),92*cos(p),.52+.23*sin(t*.4),.37);
   put(x,y,z,.59+.33*cos(p),3.9+1.1*cos(p));break}
  case 2:{
   const p=t+T*n*v,x=718*(v-.5),s=174*(2*u-1),z=s*sin(p);
   put(x+z*.18,s*cos(p),z,.55+.26*sin(p+u*PI)+.18*u,col===0||col===29?7:2.8,.7+.28*z/174);break}
  case 3:{
   const j=floor(i/100),p=j*T/9+t*.22,q=T*(i%100)/100+t;
   const r=131+22*sin(t+3*p),w=n*cos(q),h=.69*n*sin(q);
   put((r+w)*cos(p)-h*sin(p),(r+w)*sin(p)+h*cos(p),w,.58+.27*sin(q+j)+.11*cos(p),3.2+.75*cos(q));break}
  case 4:{
   const a=i%45,b=floor(i/45),p=5*b/19-t*1.4+.13*a;
   put((a-22)*12.8+n*sin(p),21*(b-9.5)+25*cos(.21*a+t),cos(p),.58+.36*cos(p),3.5+cos(p));break}
  case 5:{
   const j=floor(i/36),q=frac((j+t*2.6)/25),p=T*(i%36)/36+q+.16*t;
   const r=13+225*q*q;
   put(r*cos(p)+n*(1-q)*sin(4*q-t*.57),r*sin(p)+55*(1-q)*cos(t*.6+q*5),q,.37+.6*q,1+4.7*q,min(1,q*20,(1-q)*15));break}
  case 6:{
   const x=824*(frac(col/30+t*.092+row*.004)-.5),y=(v-.5)*367;
   const X=x-131*sin(t*.57),gap=n*exp(-1.22*(X/n)**2);
   const Y=Math.sign(y)*sqrt(y*y+gap*gap);
   put(x,Y,row,.34+.52*gap/n+.14*cos(row*.32+t),3.8,clamp((412-abs(x))/38));break}
  case 7:{
   const edge=floor(i/75),p=(i%75+.5)/75,k=edge%4;
   const coords=[2*p-1,k%2?1:-1,k>=2?1:-1];
   const axis=floor(edge/4),[x,y,z]=turn(coords[axis],coords[(axis+1)%3],coords[(axis+2)%3],t*.49,.43+.32*sin(.61*t));
   const light=(.5+.5*cos(T*p*n-3*t+edge))**4;
   put(x*146,y*146,z,.39+.43*light+.1*z,2+2*light,.71+.16*z);break}
  case 8:{
   const s=i<450?1:-1,p=s*n*PI/180*sin(t*.53),x=(col-14.5)*21,y=((row%15)-7)*21;
   put(x*cos(p)-y*sin(p),x*sin(p)+y*cos(p),s,s>0?.88:.46,5.8,.79);break}
  case 9:{
   const p=T*u*29/30,q=p-2*t+row*n*PI/180,r=36;
   const light=1-frac(q/T);
   put(122*(row%6-2.5)+r*cos(p),94*(floor(row/6)-2)+r*sin(p),row,.25+.71*light,2.5+2.3*light**4);break}
  case 10:{
   const p=T*floor(i/10)/90,q=T*(i%10)/10+t*1.45;
   const R=141+(60+n*cos(q))*cos(3*p),z=(60+n*cos(q))*sin(3*p),a=2*p+t*.23;
   put(R*cos(a),R*sin(a),z,.56+.28*z/106+.14*sin(q+2*p),3.8+z/105);break}
  case 11:{
   const group=floor(i/300),j=i%300,k=j%5-2;
   const nine=group===0,tail=nine&&j>=200;
   const p=T*floor(j/5)/(nine?40:60),q=floor((j-200)/5)/19;
   const x=tail?(88+k*10)*cos(1.88*q):(88+k*10)*cos(p);
   const y=tail?-67+216*sin(1.48*q)+k*9*q:(nine?-67:0)+((nine?76:143)+k*10)*sin(p);
   const angle=i*2.399963+seed*.03+t*.31,r=sqrt((i+.5)/900);
   const spread=clamp((sin(frame*speed/4000*1.5-1.23+i*.0006)+.24)*.95),f=spread*spread*(3-2*spread)*n/100;
   put((x+265*(group-1))*(1-f)+407*r*cos(angle)*f,y*(1-f)+230*r*sin(angle)*f,k,.61+.21*cos(i*.11+t)+.1*group,4.2+.6*cos(t+i));break}
  }
 }
 g.save();g.translate(450,270);
 const halo=g.createRadialGradient(0,0,0,0,0,495);
 halo.addColorStop(0,inks[15]);halo.addColorStop(1,bg);g.fillStyle=pickInk("背景",halo);g.fillRect(-450,-270,900,540);
 dots.sort((a,b)=>a.z-b.z);
 for(const {x,y,r,color,opacity} of dots){
  g.globalAlpha=opacity;g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,T);g.fill()
 }
 g.restore()
}
