import { cityGroup } from './kit.js';

const belowRows=`
地下都市の断面｜深さごとに居住区と水平通路を交互に配置します。
地底湖の駅｜湖面に浮かぶホームが岩盤の天井を映します。
立坑の昇降機｜深さの違う縦穴をケージが往復します。
螺旋の採掘場｜露天鉱の段丘に沿って一続きの運搬路が降ります。
地中の樹状街路｜地表の入口から枝分かれして地下の居室に届きます。
断層の地下鉄｜断層の左右で異なる高さの駅を斜行する線路で結びます。
貯水聖堂｜連続する列柱の足元で地下水の水位が変化します。
蜂の巣の居住区｜六角形の空洞に生活の灯りが連鎖します。
地下の環状駅｜同心円の路線を互い違いに走る列車と乗換通路です。
潜行する掘削機｜掘削機の後ろに補強リングが残ります。
地熱の換気塔｜熱源から曲がった排気管を通って蒸気が昇ります。
埋没した旧市街｜現在の街路の直下に傾いた過去の街並みが重なります。`;
function belowScene(id,K){
 const {t,T,u,v:n,tone,frac,rand,path,box,line,dot,ring,poly,at,polar,bg,paper,block,beam,shuttle}=K;
 const {sin,cos,PI,floor,abs,min}=Math;
 const a=u/100,p=t+.6,S=840/n;
 box(-450,-270,900,540,K.role(0,tone(.12)));
 for(let j=0;j<48;j++)path(76,s=>[900*s-450,j*12-281+16*sin(9*s+j*.08)+6*cos(23*s+j*.36)],K.shade(1,.17+.11*rand(j)),3,.57);
 const tunnel=(fn,w)=>{path(56,fn,id===5?K.role(3,tone(.41)):tone(.41),w+5);path(56,fn,K.role(2,bg),w)};
 if(id===4){
  function branch(x,y,w,level,key){
   if(!level)return;
   for(const d of [-1,1]){
    const X=x+w*d,Y=y+64+23*rand(key+d),q=level*1.3;
    const fn=s=>[x+(X-x)*s,Y-(Y-y)*(1-s)**2];
    tunnel(fn,9);shuttle(fn,p*.27+q*.31,3);
    dot(X,Y,7+level*a*4,K.shade(3,.6+.34*sin(p+key)),1,8+level);
    branch(X,Y,w*.49,level-1,key*2+d)
   }
  }
  branch(0,-224,168+2*n,3+floor(n/7),1);return
 }
 if(id===3){
  const fn=z=>[(389-267*z)*cos(z*n*T),322*z-148+(89-54*z)*sin(z*n*T)*a];
  path(n*64,fn,K.role(2,bg),21);path(n*64,fn,K.role(3,tone(.56)),4);
  for(let i=0;i<5;i++)shuttle(fn,p*.024+i*.2,7);return
 }
 if(id===8){
  for(let i=0;i<6;i++)line(0,0,...polar(223,i*T/6),paper,3);
  for(let i=0;i<n;i++){
   const r=44+181*i/n;
   ring(0,0,r,K.role(2,bg),150/n);ring(0,0,r,K.shade(3,.3+.61*i/n),2);
   for(let j=0;j<3;j++)dot(...polar(r,p*a*(-1)**i+i*.5+j*T/3),5,K.role(4,paper))
  }return
 }
 if(id===7){
  const r=370/n;
  for(let i=-n;i<=n;i++)for(let j=-floor(n*.36);j<=floor(n*.36);j++){
   const X=i*r*1.5,Y=(j+(i%2)*.5)*1.732*r;
   if(abs(X)>426||abs(Y)>222)continue;
   at(X,Y,0,()=>{
    poly(Array.from({length:6},(_,k)=>polar(r*.91,k*T/6)),K.role(2,bg));
    block(-r*.55,r*.47,r*.97,r*(.66+.43*a*sin(p+i+j)),.37+.23*cos(p+i*.44+j*.59),i+100*j)
   })
  }return
 }
 if(id===9){
  const fn=s=>[850*s-425,152*a*sin(s*9)+41*cos(s*17)],end=.68+.31*sin(p*.6);
  tunnel(s=>fn(s*end),49);
  for(let i=0;i<3*n;i++)if(i/(3*n)<end)ring(...fn(i/(3*n)),24,K.role(3,tone(.73)),2);
  dot(...fn(end),31,K.role(4,tone(.77)));
  at(...fn(end),p*3,()=>{for(let i=0;i<7;i++)line(0,0,...polar(28,i*T/7),bg,5)});return
 }
 if(id===11){
  for(let j=0;j<4;j++)at(0,j*134-166,(j%2?1:-1)*j*.042*a,()=>{
   for(let i=0;i<n;i++)block(i*S-420,28,S*.87,35+78*rand(i+j*39),.32-j*.055,i+31*j);
   beam(-440,28,440,28,10,.72-j*.12)
  });return
 }
 for(let i=0;i<n;i++){
  const x=(i+.5)*S-420,y=410*(i+.5)/n-205,f=i/n,k=tone(.3+.65*f);
  switch(id){
   case 0:{
    const X=81*sin(i*2)*a;
    box(-344+X,y-179/n,688,355/n,K.role(2,bg));
    for(let j=0;j<12;j++)block(-334+X+j*56,y+84/n,47,177/n,.23+.13*rand(i*12+j),j*21+i);
    shuttle(s=>[X+640*s-320,y+136/n],p*.11+f,5);break}
   case 1:{
    const h=104+136*a*rand(i);poly([[x-S,-270],[x,-270+h],[x+S,-270]],K.role(2,bg));
    block(x-S*.43,62,S*.8,52+58*rand(i+9),.31,i);
    for(let j=0;j<22;j++)box(x-S*.41+9*sin(j+p*3),78+j*8,S*.81,5,K.shade(4,.3+.65*f),.69-j*.03);break}
   case 2:{
    const h=228+a*225*rand(i);
    box(x-S*.34,-225,S*.68,h,K.role(2,bg));
    for(const d of [-1,1])line(x+d*S*.24,-225,x+d*S*.24,h-225,K.role(4,tone(.47)),2);
    const Y=-221+(h-38)*(.5+.5*sin(p+i));line(x,-232,x,Y,paper,1);block(x-S*.18,Y+31,S*.36,31,.61,i);break}
   case 5:{const fn=s=>[820*s-410,y+76*a*Math.tanh((s-.5)*13)];
    tunnel(fn,180/n);shuttle(fn,p*.16+i*.23,8);break}
   case 6:box(x-S*.14,-270,S*.28,540,K.role(2,bg));
    box(x-S*.29,-170,S*.58,36,tone(.41));line(x,-128,x,222,tone(.53),4);
    dot(x,-116,5,K.role(4,paper));break;
   case 10:{const fn=s=>[x+S*.32*sin(s*9+i)*a,210-440*s];
    tunnel(fn,15);dot(x,210,26,K.shade(3,.3+.65*f));
    for(let j=0;j<7;j++)dot(...fn(frac(p*.32+f+j/7)),5,K.role(4,paper),.74);break}
  }
 }
 if(id===6){
  const Y=176-120*a+32*sin(p);
  box(-450,Y,900,270-Y,K.role(3,tone(.54)),.78);
  for(let j=0;j<18;j++)path(90,s=>[900*s-450,Y+j*9+5*sin(s*39+p*3+j)],paper,1,.46)
 }
}
export const belowCity=cityGroup('架空都市・地下の断面','Subterranean',belowRows,belowScene,[['深さと起伏',78,15,100],['構造数',13,6,18]],'構造数を減らすと、通路と空洞がどこで接続しているかを追えます。');
