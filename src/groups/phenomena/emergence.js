import { phenomenonGroup } from './kit.js';

const automataRules=[
 [30,'乱流の三角'],[90,'排他的な三角網'],[110,'移動する楔'],[184,'渋滞と空白'],
 [18,'消える衝突'],[22,'孤立した火種'],[54,'往復する粒'],[60,'片側のレース'],
 [105,'反転する織物'],[126,'裂ける台地'],[150,'三点の偶奇'],[225,'斜行する境界']
];
function automatonField(id,K){
 const {t,u,v,rand,box,tone}=K;
 const n=v*2,size=820/n,rule=automataRules[id][0];
 let row=Uint8Array.from({length:n},(_,i)=>rand(i)<u/100?1:0);
 row[v]=1;
 const step=Math.floor(t*6)%90;
 for(let j=0;j<v+step;j++){
  const next=new Uint8Array(n),y=j-step;
  for(let i=0;i<n;i++){
   const key=row[(i+n-1)%n]*4+row[i]*2+row[(i+1)%n];
   next[i]=(rule>>key)&1;
   if(y>=0&&row[i])box(i*size-410,y*size-205,size+.2,size+.2,K.shade(y<v/2?1:2,.29+.36*key/7+.3*y/v))
  }
  if(!next.includes(1))next[v]=1;
  row=next;
 }
}
const swarmRows=[
 ['輪の追跡','全員が一つ先を追いかけ、角がしだいに丸くなります。'],
 ['すれ違う群れ','二つの群れが逆向きに相手を追いかけます。'],
 ['遠回りの星','三つ先を目指す軌跡が星形を編みます。'],
 ['連なる鎖','先頭の動きが後方へ順番に伝わります。'],
 ['左右の平均','両隣の中点を目指すと輪郭の細かな凹凸が消えます。'],
 ['最寄りの対','近くの個体同士が小さな対を作ります。'],
 ['分散する粒','周囲の粒を押し返し、空いている場所を埋めます。'],
 ['渦の追走','隣へ向かう力に横風が加わり輪が回ります。'],
 ['群れの分裂','二種類の仲間がそれぞれの中心へ集まります。'],
 ['ばねの首飾り','隣と距離を保とうとする力で輪が振動します。'],
 ['向きを揃える魚','近い仲間と速度を揃えて泳ぎます。'],
 ['逃げる隊列','動く障害物を避けながら次の仲間を追います。']
];
function swarmField(id,K){
 const {t,T,u,v:n,rand,line,dot,tone,ring,paper}=K;
 const {sin,cos,hypot}=Math;
 let P=Array.from({length:n},(_,i)=>{
  const p=T*i/n+t*.3,r=92+130*rand(i)+24*sin(4*p+t);
  const [x,y]=id>=5&&id!==7&&id!==9?[660*(rand(i)-.5),400*(rand(i+101)-.5)]:[1.5*r*cos(p),r*sin(p)];
  return {x,y,dx:3*cos(p*7),dy:3*sin(p*7),original:tone(id===8?(.4+.5*(i%2)):.28+.7*i/n),c:K.shade(1,id===8?(.4+.5*(i%2)):.28+.7*i/n)}
 });
 for(let j=0;j<56;j++){
  const q=t+j*.04,ox=182*cos(q),oy=115*sin(2*q);
  P=P.map(({x,y,dx,dy,c,original},i)=>{
   const next=P[(i+n+(id===2?3:id===1&&i%2?-2:id===1?2:1))%n],prev=P[(i+n-1)%n];
   let X=next.x-x,Y=next.y-y;
   if(id===3&&i===n-1){X=ox-x;Y=oy-y}
   if(id===4){X=(X+prev.x-x)/2;Y=(Y+prev.y-y)/2}
   if([5,6,8,10].includes(id)){
    X=Y=0;let best=Infinity;
    for(let k=0;k<n;k++){
     if(i===k)continue;
     const a=P[k],m=a.x-x,l=a.y-y,r=hypot(m,l)+1;
     if(id===5&&r<best){best=r;X=m;Y=l}
     if(id===6&&r<100){X-=m*(100-r)/r;Y-=l*(100-r)/r}
     if(id===8&&k%2===i%2){X+=2*m/n;Y+=2*l/n}
     if(id===10&&r<120){X+=4*(a.dx-dx);Y+=4*(a.dy-dy)}
    }
   }
   if(id===7)[X,Y]=[X-.6*Y,Y+.6*X];
   if(id===9){const w=1-50/(hypot(X,Y)+1);X*=w;Y*=w}
   if(id===11){const w=240/Math.max(20,hypot(x-ox,y-oy));X+=(x-ox)*w*w;Y+=(y-oy)*w*w}
   const gain=u*.00014/(1+hypot(X,Y)/100);
   dx=dx*.92+gain*X;dy=dy*.92+gain*Y;
   if(Math.abs(x+dx)>390)dx*=-.6;
   if(Math.abs(y+dy)>230)dy*=-.6;
   line(x,y,x+dx,y+dy,c,2,.2+.6*j/56);
   return {x:x+dx,y:y+dy,dx,dy,c,original}
  });
 }
 if(id===11)ring(182*cos(t+2.2),115*sin(2*t+4.4),68,K.role(3,paper));
 for(const p of P)dot(p.x,p.y,5,K.role(2,p.original))
}
const colonyRows=[
 ['円盤の葉脈','中心から円盤に広がる枝。'],['沿岸の根','波打つ海岸に沿って広がる枝。'],
 ['螺旋の苗床','らせん上の点から育つ枝。'],['二つの島','二つの集落を一本の橋が結びます。'],
 ['環状の街路','環の上の空き地から路地が伸びます。'],['河口の三角州','下流ほど広がる三角形に水路が分岐します。'],
 ['格子の菌糸','格子の隙間に直角の枝を伸ばします。'],['花弁の脈','五枚の花びらの内側を埋めます。'],
 ['谷を渡る木','二つの斜面に沿って枝が育ちます。'],['放射する珊瑚','八方向の腕に小さな突起が生えます。'],
 ['雪の冠','上側の半円に向かって伸びます。'],['星雲の回廊','交差する二つの輪に沿って道をつなぎます。']
];
function colonyField(id,K){
 const {t,T,u,v,rand,dot,line,tone,frac}=K;
 const {sin,cos,sqrt,round,abs}=Math;
 const P=[[0,id===5||id===10?180:0]],n=round(v*(.76+.24*sin(t)));
 for(let i=1;i<=n;i++){
  const f=rand(i),h=rand(i+600),p=f*T,r=sqrt(h),j=rand(i+1200)-.5;
  let x=r*cos(p),y=r*sin(p);
  switch(id){
   case 1:x=2*f-1;y=.52*sin(9*f)+.65*j;break;
   case 2:x=f*cos(p*3);y=f*sin(p*3);break;
   case 3:x=x*.39+(i%2?.6:-.6);y*=.68;break;
   case 4:x=(.8+.3*j)*cos(p);y=(.8+.3*j)*sin(p);break;
   case 5:x=(2*f-1)*(1-h);y=1-2*h;break;
   case 6:x=round(x*16)/16;y=round(y*10)/10;break;
   case 7:x*=.62+.38*cos(5*p);y*=.62+.38*cos(5*p);break;
   case 8:y=1.48*abs(x)-.58+.6*j;break;
   case 9:x=r*cos(round(f*8)*T/8)+j*.12;y=r*sin(round(f*8)*T/8)+j*.12;break;
   case 10:x=r*cos(p/2);y=.52-1.5*r*sin(p/2);break;
   case 11:x=.92*sin(p);y=.74*sin(2*p)+j*.23;break;
  }
  x*=370;y*=217;
  let score=Infinity,parent;
  for(const pair of P){
   const d=(pair[0]-x)**2+(pair[1]-y)**2;
   if(d<score){score=d;parent=pair}
  }
  const [X,Y]=parent,w=Math.min(1,u/Math.sqrt(score+1)),a=X+(x-X)*w,b=Y+(y-Y)*w;
  const color=K.shade(i<n/2?1:2,.32+.62*i/n);
  if(id===6){line(X,Y,a,Y,color,2);line(a,Y,a,b,color,2)}
  else line(X,Y,a,b,color,4-3*i/n);
  dot(a,b,2+2*frac(i/v-t*.35),K.role(3,tone(.32+.62*i/n)));P.push([a,b])
 }
}
export const emergenceStudies=[
 phenomenonGroup('自己組織化・セルの世代','Cell',automataRules.map(([r,s])=>[s+' · Rule '+r,'左右と自身の三点で次の状態を決めます。上から下へ進み、全滅すると中央に種を戻します。']),automatonField,[['初期密度％',14,1,80],['表示世代',72,30,115]],'初期密度を下げ、単独の種から育つ模様を比べます。'),
 phenomenonGroup('自己組織化・群れの規則','Swarm',swarmRows,swarmField,[['応答の強さ',48,8,100],['個体数',52,10,84]],'線は移動の記録です。個体数を絞ると隣り合う粒の動きが見えます。'),
 phenomenonGroup('自己組織化・枝の成長','Colony',colonyRows,colonyField,[['枝の長さ',52,10,136],['成長点',320,72,540]],'空き地に最も近い枝から伸びます。枝を短くすると分岐が密になります。')
];
