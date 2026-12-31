// Kinetic print studies. No system time or persistent canvas history is used.
const letterpressRows=[
 ['Register Drift','見当を合わせる','三色の版を別々の方向から動かし、FORMの輪郭を重ねます。','ずれ幅を広げ、版がぴたりと重なる一瞬を探してください。','版のずれ幅',52,10,90,1],
 ['Type Case','活字棚の波','棚の中の活字が順にせり上がり、側面に落ちる影が波を描きます。','列を減らし、一つの活字の高さと影を比べてください。','棚の列数',12,6,20,9],
 ['Rotary Drum','輪転する文字列','回転する円筒に文字列を巻き、手前から奥へ文字の高さを縮めます。','行を減らし、円筒の端に近づく文字の形を観察してください。','一周の行数',14,8,26,20],
 ['Composing Stick','一行ずつの植字','ばらばらの活字が左から順に組み台に収まり、一行の言葉を作ります。','間隔を変えて、組み上がる前後の余白を見比べてください。','字間',8,1,18,5],
 ['Ink Train','インクの転移','隣り合うローラーが逆向きに回転し、接点を通る色の帯を紙へ送ります。','ローラーを減らし、接点での色の動きを見てください。','ローラーの数',6,3,10,11],
 ['Proof Conveyor','試し刷りの行列','図形と番号を刷った小さな紙が互い違いの方向へ送られます。','一列の枚数を減らし、版ごとの色と形の違いを追ってください。','一列の枚数',5,3,9,12],
 ['Pin Matrix','点で打つ活字','印字ヘッドが往復し、点の集まりからTYPEの文字が現れます。','点を小さくして、文字を作る一つずつの打点を見てください。','打点の直径％',76,25,118,3],
 ['Numbering Head','連番を刻む歯車','数字の輪が桁ごとに回り、中央の印字位置で番号がそろいます。','桁数を増やし、一の位から次の桁へ動きが移る瞬間を見てください。','桁数',6,3,9,8],
 ['Slit Type','短冊で組む文字','細い帯ごとに文字の位置をずらし、上下の活字を交互につなぎます。','帯を増やし、文字が波のように見え始める位置を探してください。','短冊の数',36,8,80,2],
 ['Column Rhythm','版面の呼吸','行の長さと段間を変化させ、紙面を埋める余白のリズムを描きます。','段数を変え、見出しと本文のまとまり方を比べてください。','段数',4,2,8,4],
 ['Type Wheel','回転する活字輪','円周に並んだ活字が一つずつ印字位置に入り、中央に大きく転写されます。','文字を減らし、外周の活字と中央の印字を見比べてください。','活字の数',24,8,26,15],
 ['Poster Passes','ポスターの多色刷り','三枚の版が順番に紙面を通過し、図形と見出しを重ねて一枚のポスターを作ります。','線の本数を変えて、図形と文字が重なる部分を見てください。','平行線の数',18,5,34,1]
];
export const study_letterpress={
 title:'活版と印刷の動き',
 studies:letterpressRows.map(([name,label,description,tip,key,n,min,max,color],id)=>({
  name,label,description,tip,color,animated:true,
  params:[[key,n,min,max],['速度％',100,10,200],['インクの濃さ％',94,35,100]],
  draw:scene=>letterpressFrame(id,scene)
 }))
};
function letterpressFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,speed,density],palette:C}){
 const {PI,sin,cos,max,min,abs,floor,pow}=Math,T=2*PI,K=density/100,t=frame*speed/4000+seed*.013;
 const frac=x=>x-floor(x),clip=x=>max(0,min(1,x)),ease=x=>clip(x)**2*(3-2*clip(x));
 const dark='#10121b',paper=C[3],letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
 function box(x,y,w,h,c,a=1){g.fillStyle=c;g.globalAlpha=clip(a);g.fillRect(x,y,w,h)}
 function circle(x,y,r,c,a=1){g.beginPath();g.arc(x,y,r,0,T);g.fillStyle=c;g.globalAlpha=clip(a);g.fill()}
 function type(s,x,y,size,width,c,a=1,font='Arial, sans-serif'){
  g.globalAlpha=clip(a*K);g.fillStyle=c;g.font='900 '+size+'px '+font;g.fillText(s,x,y,width);
 }
 function crop(x,y,w,h,draw){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();draw();g.restore()}
 function mark(x,y,c){
  g.beginPath();g.arc(x,y,11,0,T);g.strokeStyle=c;g.globalAlpha=K;g.lineWidth=1.6;g.stroke();
  box(x-17,y-1,34,2,c,K);box(x-1,y-17,2,34,c,K);
 }
 g.save();g.textAlign='center';g.textBaseline='middle';box(0,0,900,540,pickInk("紙",paper));
 switch(id){
 case 0:
  g.globalCompositeOperation='multiply';
  for(let j=0;j<3;j++){
   const a=t*.55+T*j/3,r=n*pow(sin(t*1.2),2),x=r*cos(a),y=r*sin(a);
   type('FORM',450+x,292+y,278,698,pickInk(['第一版','第二版','第三版'][j],C[j]));
   for(const X of [108,792])for(const Y of [105,435])mark(X+x,Y+y,pickInk("見当",C[j]));
  }break;
 case 1:{
  box(0,0,900,540,pickInk("背景",dark));
  const s=818/n,rows=max(3,floor(435/s));
  for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
   const x=41+i*s,y=280+(j-rows/2)*s,h=(.5+.5*sin(t*2-i*.71-j*.55))**3;
   const char=letters[(i+j*n+seed)%26];
   box(x,y,s-3,s-2,pickInk("棚",C[0]),.65);box(x,y-h*.31*s,s-4,s-6,pickInk("活字台",h>.51?C[2]:C[1]),.58+h*.4);
   type(char,x+s*.46,y+s*(.52-h*.31),s*.76,s*.79,pickInk("活字",h>.51?dark:paper),1,'Georgia, serif');
  }break;
 }
 case 2:{
  box(0,0,900,540,pickInk("背景",dark));
  for(let j=0;j<n;j++){
   const a=T*j/n+t*.98,b=cos(a);
   if(b<=0)continue;
   g.save();g.translate(450,270+238*sin(a));g.scale(1,b);
   type(j%2?'ATLAS  /  TYPE':'FORM  /  PRINT',0,0,1320/n,770,pickInk("文字",C[j%3+1]),.25+.75*b);g.restore();
  }break;
 }
 case 3:{
  box(0,0,900,540,pickInk("背景",C[0]));const p=frac(t*.18+.31),s=69+n;
  box(48,383,804,16,pickInk("組み台",dark));box(48,261,12,130,pickInk("組み台",dark));
  for(let j=0;j<9;j++){
   const u=ease((p*1.78-j*.113)*2.6)*(1-ease((p-.84)/.16));
   const x=450+s*(j-4)+44*(1-u)*cos(j*9+t),y=131+u*195+49*(1-u)*sin(j*4+t);
   g.save();g.translate(x,y);g.rotate((1-u)*.42*sin(j*7+t));box(-34,-53,68,110,pickInk("活字台",dark));box(-34,-53,68,102,pickInk("活字台",paper));
   type('FORMATLAS'[j],0,2,80,62,pickInk("活字",j<4?C[0]:C[1]),1,'Georgia, serif');g.restore();
  }break;
 }
 case 4:{
  box(0,0,900,540,pickInk("背景",dark));const r=407/n;
  for(let j=0;j<n;j++){
   const x=450+(2*j-n+1)*r,y=217;
   circle(x,y,r,pickInk("ローラー",C[0]));g.save();g.translate(x,y);g.rotate((j%2?1:-1)*t);
   for(let k=0;k<8;k++){
    g.beginPath();g.moveTo(0,0);g.arc(0,0,r-3,T*k/8,T*(k+1)/8);g.closePath();g.fillStyle=pickInk("ローラー",C[k%4]);g.globalAlpha=K;g.fill();
   }
   circle(0,0,r*.24,pickInk("回転軸",dark));circle(0,0,r*.09,pickInk("回転軸",paper));g.restore();
  }
  const y=217+r;box(0,y,900,102,pickInk("用紙",paper));
  for(let j=-1;j<31;j++)box((j-frac(t*1.7))*32,y+9,26,84,pickInk("インク",C[(j+32+floor(t*1.7))%3]),K);
  break;
 }
 case 5:{
  box(0,0,900,540,pickInk("背景",dark));const w=900/n;
  for(let row=0;row<3;row++)for(let j=-1;j<=n;j++){
   const u=t*.64*(row%2?1:-1),k=j+floor(u)+300+row*7,x=(j-frac(u))*w,y=12+row*175;
   box(x,y,w-8,165,pickInk("用紙",paper));box(x+8,y+7,w-24,112,pickInk("図形",C[k%3]),K);
   circle(x+w*.5-4,y+63,min(47,w*.31),pickInk("図形",C[(k+1)%3]));box(x+10,y+61,w-27,6,pickInk("図形",paper));
   type(String(k%100).padStart(2,'0'),x+w*.5-4,y+143,32,w-15,pickInk("番号",dark));
  }break;
 }
 case 6:{
  const glyphs=[[31,4,4,4,4,4,4],[17,17,10,4,4,4,4],[30,17,17,30,16,16,16],[31,16,16,30,16,16,31]];
  const u=.5-.5*cos(t*1.8+1.21),head=48+804*u;
  for(let i=0;i<23;i++)for(let j=0;j<7;j++){
   const x=76+34*i,y=168+34*j,on=glyphs[floor(i/6)][j]&(16>>(i%6));
   circle(x,y,17*n/100,pickInk("打点",on&&x<head?C[0]:C[1]),on&&x<head?K:.15);
  }
  box(42,102,816,4,pickInk("枠",dark));box(42,429,816,4,pickInk("枠",dark));box(head-3,106,6,323,pickInk("印字ヘッド",C[2]),.77);box(head-21,80,42,39,pickInk("印字ヘッド",C[0]));break;
 }
 case 7:{
  box(0,0,900,540,pickInk("背景",dark));const w=806/n,q=seed*1723+t*7;
  for(let i=0;i<n;i++){
   const x=47+i*w,v=q/10**(n-i-1),d=floor(v),slide=ease(1-(1-frac(v))*10**(n-i-1));
   box(x,56,w-5,428,pickInk("数字の輪",C[0]),.34);box(x,189,w-5,162,pickInk("印字位置",paper));
   crop(x,56,w-5,428,()=>{
    for(let j=-1;j<=2;j++){
     const y=278+(j-slide)*162;
     type(String((d+j+10)%10),x+w*.5-2,y,167,w*.82,pickInk("数字",abs(y-278)<81?dark:C[2]));
    }
   });
  }
  box(32,183,836,6,pickInk("枠",C[1]));box(32,351,836,6,pickInk("枠",C[1]));break;
 }
 case 8:{
  box(0,0,900,540,pickInk("背景",dark));
  for(let j=0;j<n;j++){
   const x=j*900/n,y=51*sin(j*9/n+t*2);
   crop(x,0,900/n+.25,540,()=>{
    type('WAVE',450,166+y,232,846,pickInk("上の文字",C[2]));type('WAVE',450,396+y,232,846,pickInk("下の文字",paper));
   });
  }break;
 }
 case 9:{
  const gap=19+12*cos(t),w=(810-(n-1)*gap)/n;
  type('ATLAS',195,96,104,300,pickInk("見出し",dark),1,'Georgia, serif');box(45,145,810,5,pickInk("罫線",dark));
  for(let j=0;j<n;j++){
   const x=45+j*(w+gap),h=32+76*(.5+.5*sin(t*1.6+j));
   box(x,171,w,h,pickInk("図版",C[j%3]),K);
   for(let k=0;k<16;k++)box(x,186+h+k*(292-h)/16,w*(.79+.2*cos(t+k*6+j*5)),6,pickInk("本文",dark),K);
  }break;
 }
 case 10:{
  box(0,0,900,540,pickInk("背景",C[0]));const q=t*2.7,idx=floor(q),turn=idx+ease(clip((frac(q)-.42)/.58));
  for(let j=0;j<n;j++){
   g.save();g.translate(450,270);g.rotate((j-turn)*T/n);
   box(-460/n,-241,920/n,71,pickInk("活字台",j===idx%n?C[2]:dark));
   type(letters[j],0,-202,49,800/n,pickInk("外周の文字",paper));g.restore();
  }
  type(letters[idx%n],450,287,265,286,pickInk("中央の文字",paper),1,'Georgia, serif');box(444,108,12,29,pickInk("指針",C[2]));break;
 }
 case 11:{
  const p=frac(t*.14+.55);
  const layer=(j,draw)=>{
   const progress=ease((p-j*.18)/.33)-ease((p-.86)/.14);
   crop(0,0,900*progress,540,draw);
   if(progress>0&&progress<1)box(900*progress-4,0,8,540,pickInk("版の境目",dark),.75);
  };
  layer(0,()=>circle(565,263,218,pickInk("円",C[2]),K));
  layer(1,()=>{g.globalCompositeOperation='multiply';for(let j=0;j<n;j++)box(108,65+j*404/n,627,215/n,pickInk("平行線",C[1]),K)});
  layer(2,()=>{type('FORM',354,283,223,598,pickInk("文字",dark));type('ATLAS',735,451,53,190,pickInk("文字",C[0]))});
  break;
 }
 }
 g.restore();
}
