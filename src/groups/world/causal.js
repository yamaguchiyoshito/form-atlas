import { worldGroup } from './kit.js';

const causalForms=`
遅延の連鎖｜ひとつ前の点の変化が一定時間後に伝わります。
共通原因の傘｜中央の信号が独立した枝を同時に動かします。
二つの原因の合流｜二つの入力が同時に強いときだけ出力が増えます。
分岐する伝言｜一つの点から二つの子へ信号を渡します。
環状フィードバック｜最後の信号が輪を一周して入力に戻ります。
抑制の鎖｜手前の信号が強いほど次の点は弱くなります。
閾値の連鎖｜入力が閾値を越えると次の点が点灯します。
迂回する伝播｜長さの違う二経路の信号が終点で重なります。
増幅する反響｜過去の入力が繰り返し加算され、上限で飽和します。
減衰する記憶｜過去の入力の影響を少しずつ弱めます。
因果の遡行｜右端の結果から原因になった点を逆向きにたどります。
多数決の波｜三つの親のうち二つが強いと次の段が点灯します。`;
function signalWorld(id,K){
 const {t,T,u,v,polar,at,dot,line,ring,tone,paper,frac,clamp}=K;
 const {sin,cos,floor,log2}=Math;
 const w=u/100,p=t*2+.7,signal=q=>.5+.5*sin(q);
 const nodes=[];
 function add(x,y,z,parents=[]){
  for(const i of parents){
   const [a,b,s]=nodes[i],h=frac(p*.37-i*w*.2);
   line(a,b,x,y,K.shade(1,.42+.49*s),2,.65);dot(a+h*(x-a),b+h*(y-b),3,K.role(2,paper))
  }
  nodes.push([x,y,z])
 }
 for(let i=0;i<v;i++){
  const f=i/(v-1),q=p-i*w,x=f*720-360,a=T*i/v,s=signal(q),last=i?[i-1]:[];
  switch(id){
   case 0:add(x,155*sin(f*T),s,last);break;
   case 1:if(!i)add(0,0,signal(p));else add(326*cos(a),189*sin(a),signal(p-w*3),[0]);break;
   case 2:{const y=172*cos(f*T);
    add(x,-125-y*.25,signal(p+f*5));add(x,125+y*.25,signal(q));add(x,0,signal(p+f*5)*signal(q),[3*i,3*i+1]);break}
   case 3:{const layer=floor(log2(i+1)),n=2**layer;
    add(760*((i+1.5-n)/n-.5),layer*380/floor(log2(v))-190,signal(p-layer*w),i?[floor((i-1)/2)]:[]);break}
   case 4:add(...polar(192,a),(signal(q)+w*.32*signal(q-v*w))/(1+w*.32),last);break;
   case 5:add(x,130*(i%2?1:-1),i%2?1-s:s,last);break;
   case 6:add(x,164*cos(f*T*1.5),s>w?.95:.07,last);break;
   case 7:if(!i)add(x,0,s);else if(i===v-1)add(x,0,(s+signal(p-i*w*.5))/2,[2*i-2,2*i-3]);
    else for(const d of [-1,1])add(x,170*d*sin(f*Math.PI),signal(p-i*w*(d<0?.5:1)),[i===1?0:nodes.length-2]);break;
   case 8:case 9:{let z=0;
    for(let j=0;j<=i;j++)z+=signal(q-j*w)*(id===8?1.08:.7)**j;
    add(x,(id===8?1:-1)*124*sin(9*f),clamp(z*(id===8?.095:.29)),last);break}
   case 10:add(-x,133*sin(17*f),s,last);break;
   case 11:for(let j=0;j<3;j++){
    const k=3*i,parents=i?[k-1,k-2,k-3]:[],count=parents.filter(l=>nodes[l][2]>.5).length;
    add(x,156*(j-1),!i?signal(p+j*w):j===1?(count>=2?1:0):signal(q+j),parents)
   }break;
  }
 }
 if(id===4)line(...nodes.at(-1).slice(0,2),...nodes[0].slice(0,2),K.role(1,paper),2);
 for(const [x,y,z] of nodes){dot(x,y,5+12*z,K.shade(3,.31+.63*z));ring(x,y,7+14*z,K.role(4,paper),1,.6)}
}
const interventionForms=`
微小差の増幅｜初期値を少しずらし、反復写像による差を追います。
接続を切る｜伝わる波の一部を中央で遮断します。
供給の停止｜途中から流入量を絞り、蓄積の減り方を比べます。
遅れて届く政策｜入力の伝達を遅らせ、時差の影響を調べます。
閾値を動かす｜点灯の条件を変え、影響が出る区間だけを抽出します。
復元力の変更｜ばねの強さを途中で変えます。
抵抗の追加｜振動に減衰を加え、振れ幅の差を測ります。
飽和の上限｜増殖の上限を低くして成長曲線を比較します。
迂回路の開通｜中継点を飛ばす近道を加えて到達時間を変えます。
外乱を一度加える｜一回の衝撃が消えるまでの影響を追います。
負帰還の強化｜目標値からのずれを次の入力に戻します。
記憶の長さを変える｜移動平均に含める過去の標本数を増やします。`;
function interventionWorld(id,K){
 const {g,u,v,t,at,tone,paper,line,dot,box,clamp}=K;
 const {sin,cos,abs,floor,min}=Math;
 const h=u/100,p=t+.76,n=v*3,cut=floor(n*.32),input=i=>.5+.28*sin(i*.22+p)+.18*cos(i*.34-p);
 function run(level){
  const result=[];let x=id===7 ? .015+.005*sin(p) : .38+.08*sin(p),velocity=0;
  for(let i=0;i<n;i++){
   const a=i>=cut?level:0,r=input(i);
   switch(id){
    case 0:if(!i)x+=level*.002;x=3.73*x*(1-x);break;
    case 1:x=r*(1-a);break;
    case 2:x=.94*x+.06*r*(1-a);break;
    case 3:x=input(i-floor(a*16));break;
    case 4:x=r>.29+a*.48?.92:.08;break;
    case 5:case 6:
     velocity=(.979-(id===6?.22*a:0))*velocity+(.035+(id===5?.12*a:0))*(.5-x);
     if(i===0)velocity=.065+.012*cos(p);x+=velocity;break;
    case 7:x+=.12*x*(1-x/(1-.65*a));break;
    case 8:x=input(i+(i>n*.55?floor(a*21):0));break;
    case 9:x=.94*x+.06*r+(i===cut?.5*a:0);break;
    case 10:x+=(r-x)*(.06+.52*a);break;
    case 11:{const m=3+floor(24*a);x=0;for(let j=0;j<m;j++)x+=input(i-j)/m;break}
   }
   result.push(clamp(x))
  }
  return result
 }
 const base=run(0),changed=run(h);
 [base,changed,base.map((x,i)=>abs(x-changed[i]))].forEach((ys,j)=>at((j-1)*292,0,0,()=>{
  g.fillStyle=paper;g.globalAlpha=1;g.font='bold 20px sans-serif';g.textAlign='center';
  g.fillText(['介入なし','介入あり','絶対差'][j],0,-174);
  const s=258/n;
  line(-129,150,129,150,K.role(4,paper),1);
  if(id!==0)line(-129+cut*s,-148,-129+cut*s,150,K.role(4,paper),1,.4);
  ys.forEach((y,i)=>{
   const X=-129+i*s,Y=150-y*290,k=K.shade(j===2?3:1,.4+.58*y);
   box(X,Y,s*.84,y*290,k,j===2?1:.45);
   if(i)line(X-s,150-290*ys[i-1],X,Y,K.shade(j===2?3:2,.4+.58*y),2.4)
  })
 }))
}
export const causalWorlds=[
 worldGroup('因果関係・伝播','Signal',causalForms,signalWorld,[['結合と遅延',56,10,95],['節点数',24,9,36]],'粒の明るさと大きさが信号の強さです。枝分かれの前後を見比べます。'),
 worldGroup('因果関係・反実仮想','Intervene',interventionForms,interventionWorld,[['介入量％',63,0,100],['観測区間',36,16,64]],'介入量をゼロにすると右の差分が消えます。左から順に時系列を読みます。')
];
