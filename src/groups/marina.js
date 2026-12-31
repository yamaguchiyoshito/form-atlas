// Animated harbor scenes. Positions depend on the frame, including in exported loops.
const marinaRows=[
 ['Beacon Sweep','岬を掃く灯台の光','灯台の光が海霧の中を回り、こちらを向く瞬間に強く輝きます。','光束を細くし、光の向きと灯室の明るさを比べてください。','光束の幅',56,12,120,10],
 ['Buoy Passage','浮標のあいだ','左右に並ぶ浮標が、波に揺れながら船の両側へ流れていきます。','浮標を減らすと、遠くの光が手前で離れていく様子を追えます。','浮標の組数',10,4,18,11],
 ['Harbor Radar','港のレーダー','光の走査線が海上を一周し、通過した位置に船影の残光を残します。','船を少なくして、走査線の前後で明るさが変わる瞬間を見てください。','船影の数',32,6,65,3],
 ['Night Convoy','海峡を行く船団','複数の船が両方向に進み、海峡の中に扇状の白い航跡が伸びます。','隻数を変え、向かい合う航跡の重なりを比べてください。','航路の数',7,3,12,5],
 ['Gantry Lights','岸壁のクレーン','港のクレーンが荷をつり上げ、海側と岸側の間を往復します。','基数を減らして、横移動と上下移動の順番を見てください。','クレーンの基数',4,2,7,9],
 ['Sail Silhouettes','夕映えの帆走','夕日の前を白い帆と暗い帆が横切り、船体が波の周期で傾きます。','帆の数を減らし、遠くの船と近くの船の進み方を比べてください。','帆船の数',9,2,18,1],
 ['Island Routes','島を結ぶ光路','島々の港を結ぶ曲線を光点が進み、後ろに短い航跡を残します。','港の数を変えて、航路の交わり方を見てください。','港の数',9,4,14,19],
 ['Mast Rhythm','マストの揺れ','桟橋に並ぶマストが順に傾き、水面の像だけが細かく波打ちます。','マストを増やして揺れの伝わり方を見てください。','マストの本数',29,8,52,15],
 ['Ferry Windows','夜行フェリーの窓','暗い海を進むフェリーの船室が、窓ごとに異なる周期で明滅します。','窓を増やし、光の列が水面でほどける様子を見てください。','一列の窓数',26,8,42,8],
 ['Fishing Fleet','沖に連なる漁火','沖の船の灯りが遠近に応じて大小の光の帯を作ります。','漁火を減らし、波に隠れる遠い灯りを追ってください。','漁火の数',48,8,100,17],
 ['Container Mosaic','コンテナ埠頭の俯瞰','色分けされたコンテナの列を真上から眺め、列の間を搬送車が通ります。','列の数を変え、並びの繰り返しと車の動きを比べてください。','保管列の数',7,3,10,23],
 ['Opening Channel','開く水門','左右の扉が水路の両側へ開き、その間を船が通り抜けます。','開口幅を変え、船が通るときの余白を見てください。','最大開口幅',210,100,300,0]
];
export const study_marina={
 title:'港と船の灯り',
 studies:marinaRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['灯りの強さ％',100,35,150]],
  draw:scene=>marinaFrame(id,scene)
 }))
};
function marinaFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,light],palette:C,d3}){
 const {PI,sin,cos,min,max,abs,pow,atan2}=Math,T=2*PI,L=light/100;
 let z=seed;
 const rnd=()=> (z=Math.imul(z,1664525)+1013904223>>>0)/4294967296;
 const t=frame*speed/4000+rnd()*T,frac=x=>x-Math.floor(x),clip=x=>max(0,min(1,x)),ease=x=>clip(x)**2*(3-2*clip(x));
 const bg='#040919',ramp=d3.interpolateRgbBasis([bg,...C]);
 const tones=Array.from({length:121},(_,i)=>ramp(i/120)),ink=x=>tones[Math.round(120*clip(x))];
 function fill(c,a=1){g.globalAlpha=clip(a);g.fillStyle=c;g.fill()}
 function pen(c,w,a=1){g.globalAlpha=clip(a);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
 function rect(x,y,w,h,c,a=1){g.fillStyle=c;g.globalAlpha=clip(a);g.fillRect(x,y,w,h)}
 function line(x,y,X,Y,c,w=1,a=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);pen(c,w,a)}
 function dot(x,y,r,c,a=1){g.beginPath();g.arc(x,y,r,0,T);fill(c,a)}
 function poly(points,c,a=1){g.beginPath();for(const p of points)g.lineTo(...p);g.closePath();fill(c,a)}
 function glow(x,y,r,c,a=1){
  const d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,c);d.addColorStop(1,'transparent');dot(x,y,r,d,L*a);
 }
 function lamp(x,y,r,c=C[3],a=1){glow(x,y,6*r,c,a*.71);dot(x,y,r,c,L*a)}
 function sea(y,bright=.45){
  const d=g.createLinearGradient(0,0,0,y);d.addColorStop(0,bg);d.addColorStop(1,ink(bright));rect(0,0,900,y,pickInk("空",d));
  rect(0,y,900,540-y,pickInk("海",ink(.082)));
  for(let i=0;i<510;i++){
   const u=rnd(),X=rnd()*950-40+14*sin(t*1.6+i),Y=y+u*(540-y);
   line(X,Y,X+42*u+5,Y,pickInk("反射",ink(.19+.24*rnd())),.8+1.4*u,.55-.38*u);
  }
 }
 function reflect(x,y,h,c,p){
  for(let j=0;j<26;j++){
   const u=j/26,X=x+(.08+.15*u)*h*sin(j*2.4+p+3*t),Y=y+u*h;
   line(X-h*.11,Y,X+h*.11,Y,c,h*.033+.6,L*.66*(1-u));
  }
 }
 function overhead(x,y,a,s){
  g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);
  for(const side of [-1,1]){
   for(let k=0;k<5;k++)line(-26,side*7,-177,side*(33+k*6+6*sin(t*3+y)),pickInk("航跡",C[2]),2,.4);
  }
  poly([[-34,-11],[16,-11],[40,0],[16,11],[-34,11]],pickInk("船体",C[3]));rect(-30,-8,44,16,pickInk("船体",C[0]));rect(-14,-6,15,12,pickInk("船体",C[1]));lamp(21,0,3,pickInk("航海灯",C[3]));g.restore();
 }
 g.save();g.lineCap='round';g.lineJoin='round';rect(0,0,900,540,pickInk("背景",bg));
 switch(id){
 case 0:{
  sea(338);for(let i=0;i<150;i++)dot(rnd()*900,rnd()*288,rnd()*1.4,pickInk("星",C[3]),.67);
  const a=t*1.2,X=281,Y=139,s=sin(a);
  for(const sign of [-1,1]){
   const x=X+sign*849*cos(a),y=Y+sign*113*s;
   const beam=g.createLinearGradient(X,Y,x,y);beam.addColorStop(0,C[3]);beam.addColorStop(1,'transparent');
   poly([[X,Y-7],[x,y-n],[x,y+n],[X,Y+7]],pickInk("光束",beam),L*(.41+.29*sign*s));
  }
  poly([[0,294],[142,327],[271,301],[392,329],[515,444],[0,489]],pickInk("岬",bg));
  poly([[236,329],[262,171],[300,171],[326,329]],pickInk("灯台",C[0]));
  poly([[252,228],[259,187],[304,187],[311,228]],pickInk("灯台",C[2]));
  rect(250,115,62,53,pickInk("灯台",bg));rect(258,123,46,32,pickInk("光源",C[3]),L);rect(239,164,84,9,pickInk("灯台",C[1]));
  poly([[238,116],[281,80],[324,116]],pickInk("灯台",bg));glow(X,Y,58+85*s*s,pickInk("光源",C[3]),.8);
  for(let j=0;j<3;j++)rect(276,238+j*28,10,14,pickInk("窓",C[3]),.55*L);
  break;
 }
 case 1:
  sea(174);for(let j=0;j<n;j++){
   const u=(j+frac(t*.83))/n,h=u*u;
   for(const side of [-1,1]){
    const x=450+side*(32+408*h),y=183+334*h+7*h*sin(t*3+x),s=.14+1.45*h,c=side<0?C[2]:C[1];
    reflect(x,y,55*s,pickInk("反射",c),j);line(x,y,x,y-43*s,pickInk("浮標",c),6*s);
    line(x-13*s,y,x+13*s,y,pickInk("浮標",c),9*s);lamp(x,y-45*s,6*s,pickInk("灯り",c),.68+.31*cos(t*4+side));
   }
  }break;
 case 2:{
  g.save();g.translate(450,270);
  for(let i=1;i<=5;i++){g.beginPath();g.arc(0,0,i*46,0,T);pen(pickInk("距離環",C[1]),1,.66)}
  for(let k=0;k<120;k++){
   const a=T*k/120;
   line(238*cos(a),238*sin(a),(k%10?244:252)*cos(a),(k%10?244:252)*sin(a),pickInk("目盛り",C[2]),1.5);
   if(k%10===0)line(0,0,230*cos(a),230*sin(a),pickInk("目盛り",C[0]),1);
   const p=1.5*t-k*.008;
   line(0,0,230*cos(p),230*sin(p),pickInk("走査線",C[2]),2,L*.44*(1-k/120));
  }
  for(let j=0;j<n;j++){
   const a=rnd()*T+.065*t*(j%2?1:-1),r=21+202*rnd(),v=frac((1.5*t-a)/T);
   lamp(r*cos(a),r*sin(a),4,pickInk("船影",C[3]),.16+.84*pow(1-v,3));
  }
  g.restore();break;
 }
 case 3:
  sea(1);
  for(let j=0;j<n;j++){
   const side=j%2?1:-1,x=450+side*(frac(j*.618+t*.096)-.5)*1110;
   overhead(x,(j+.5)*540/n+9*sin(j+t),side>0?0:PI,.64+randSize(j));
  }break;
 case 4:
  sea(374,.65);rect(0,347,900,39,pickInk("岸壁",bg));
  for(let j=0;j<n;j++){
   const s=850/n,x=25+s*j,w=s*.45,y=119+23*cos(j*7),p=t+j*1.45;
   const X=x+s*(.52+.33*sin(p)),Y=y+73+93*pow(abs(sin(p)),5);
   line(x,345,x+w*.35,y,pickInk("クレーン",C[0]),13);line(x+w,345,x+w*.65,y,pickInk("クレーン",C[0]),13);
   line(x,y,x+s*.94,y,pickInk("クレーン",C[1]),10);line(x+w*.48,y-63,x+s*.92,y,pickInk("クレーン",C[2]),2);line(x+w*.48,y-63,x+w*.48,y,pickInk("クレーン",C[1]),6);
   line(X,y,X,Y,pickInk("クレーン",C[2]),2);rect(X-s*.11,Y,s*.22,24,pickInk("荷物",C[j%3]));lamp(X,Y,4,pickInk("灯り",C[3]));
   lamp(x+w*.48,y-63,4,pickInk("灯り",C[3]));reflect(x+w*.48,389,111,pickInk("反射",C[2]),j);
  }break;
 case 5:
  sea(283,.86);dot(607,212,79,pickInk("太陽",C[3]),L);reflect(607,285,250,pickInk("反射",C[2]),1);
  for(let j=0;j<n;j++){
   const u=j/n,s=.31+1.09*u,x=frac(j*.618+t*(.027+.056*u))*1160-130,y=296+213*u;
   g.save();g.translate(x,y);g.scale(s,s);g.rotate(.073*sin(t*2+j));line(0,0,0,-163,pickInk("船体",bg),3);
   poly([[-5,-152],[-5,-17],[-76,-17]],pickInk("帆",j%2?C[3]:C[0]));poly([[6,-126],[61,-16],[6,-16]],pickInk("帆",j%2?C[2]:C[1]));
   poly([[-82,-10],[79,-10],[51,8],[-58,8]],pickInk("船体",bg));lamp(0,-161,2,pickInk("灯り",C[3]));g.restore();
  }break;
 case 6:{
  const ports=Array.from({length:n},(_,i)=>{const a=T*i/n,r=.59+.39*rnd();return [450+386*r*cos(a),270+224*r*sin(a)]});
  ports.forEach(([x,y],i)=>{
   for(let j=0;j<14;j++)dot(x+31*cos(j*2.4),y+18*sin(j*2.4),12+18*rnd(),pickInk("島",ink(.14+.12*rnd())));
   const [X,Y]=ports[(i+Math.floor((n-1)/2))%n],point=u=>[x+(X-x)*u,y+(Y-y)*u-98*u*(1-u)];
   g.beginPath();for(let k=0;k<=80;k++)g.lineTo(...point(k/80));pen(pickInk("航路",C[1]),2.3,.84);
   const p=frac(t*.18+i*.39);for(let k=0;k<16;k++)dot(...point(max(0,p-k*.007)),2,pickInk("航跡",C[2]),L*(1-k/16));
   lamp(...point(p),4,pickInk("航跡",C[3]));lamp(x,y,5,pickInk("港",C[2]));
  });break;
 }
 case 7:
  sea(342);
  for(let i=0;i<n;i++){
   const x=(i+.5)*900/n,h=98+193*rnd(),a=.13*sin(i*.45-t*2),X=x+h*a;
   line(x,342,X,342-h,pickInk("マスト",C[2]),2.2);line(x-40,340,X,342-h,pickInk("マスト",C[1]),1,.66);
   lamp(X,342-h,3,pickInk("灯り",C[3]));line(x-33,340,x+33,340,pickInk("船体",C[0]),13);
   for(let k=0;k<43;k++)line(x+a*k*4+9*cos(2*t+k+x*.21),353+k*4,x+a*k*4+9*cos(2*t+k+x*.21)+7,353+k*4,pickInk("反射",C[2]),2,.48*L);
  }break;
 case 8:{
  sea(343,.29);const x=450+72*sin(t*.53);
  g.save();g.translate(x,336+4*sin(t*2));
  poly([[-339,-53],[351,-53],[283,3],[-288,3]],pickInk("船体",bg));rect(-274,-167,512,116,pickInk("船体",C[0]));
  rect(-192,-202,67,35,pickInk("船体",C[1]));rect(148,-196,56,29,pickInk("船体",C[0]));lamp(203,-197,4,pickInk("航海灯",C[3]));
  for(let j=0;j<3;j++)for(let k=0;k<n;k++){
   const X=-258+480*k/n,b=.53+.43*sin(k*5+j*13+t);
   rect(X,-151+j*35,294/n,17,pickInk("窓灯り",C[3]),L*b);if(j===2)reflect(X,14,158,pickInk("反射",C[2]),k);
  }
  g.restore();break;
 }
 case 9:
  sea(222,.24);for(let j=0;j<n;j++){
   const u=rnd()**2,x=rnd()*900,y=237+169*u+5*sin(t*2+j),r=1.8+6*u,c=C[j%2+2];
   line(x-r*4,y,x+r*4,y,pickInk("漁船",bg),3+r);lamp(x,y-r,r,pickInk("漁火",c),.73+.26*sin(t*2+j));reflect(x,y+8,41+116*u,pickInk("反射",c),j);
  }break;
 case 10:
  for(let j=0;j<n;j++){
   const h=504/n,y=18+j*h;
   rect(36,y,828,h*.67,pickInk("埠頭",ink(.17)));line(36,y+h*.84,864,y+h*.84,pickInk("埠頭",C[0]),1);
   for(let k=0;k<22;k++){
    const x=40+k*37;
    rect(x,y+3,33,h*.61,pickInk("コンテナ",ink(.22+.55*rnd())));
    for(let a=0;a<6;a++)line(x+4+a*5,y+6,x+4+a*5,y+h*.54,pickInk("コンテナ",bg),1,.33);
   }
   const X=52+773*frac(rnd()+t*(j%2?-.12:.12)),Y=y+h*.84;
   rect(X-17,Y-5,34,10,pickInk("搬送車",C[3]));lamp(X+(j%2?-17:17),Y,4,pickInk("灯り",C[2]));
  }break;
 case 11:{
  sea(1);const u=frac(t*.125+.31),a=n*.5*(ease(u/.28)-ease((u-.72)/.28));
  for(const side of [-1,1]){
   const x=450+side*181,X=450+side*a;
   rect(x+(side<0?-280:0),0,280,540,pickInk("水門",ink(.17)));line(x,0,x,540,pickInk("水門",C[1]),8);
   line(x,270,X,270,pickInk("水門",C[0]),31);line(x,262,X,262,pickInk("水門",C[2]),4);lamp(X,270,6,pickInk("信号",C[3]));
   for(let i=0;i<9;i++)lamp(x,i*65,3,pickInk("信号",C[3]),.7);
  }
  overhead(450,680-u*880,-PI/2,1.37);break;
 }
 }
 g.restore();
 function randSize(j){return .24+.18*cos(j*7+seed)}
}
