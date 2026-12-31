import { phenomenonGroup } from './kit.js';

// Each operator consumes a fresh scalar field. Compare actual values before palette mapping.
const orderGeometry=[
 ['回転','横伸縮','斜めに傾く格子と、横に伸びる格子'],
 ['渦巻き','平行移動','渦の中心の移動'],
 ['左右折り返し','回転','鏡の軸が作る角度'],
 ['波打ち','縦伸縮','波の高さの差'],
 ['魚眼','平行移動','拡大される場所'],
 ['極座標化','横伸縮','輪の間隔と楕円の違い'],
 ['斜めずらし','回転','平行四辺形の向き'],
 ['波打ち','渦巻き','曲線が密集する位置'],
 ['格子化','回転','画素の角の向き'],
 ['左右折り返し','斜めずらし','折り目を境に開く角度'],
 ['扇形反復','平行移動','対称性が崩れる方向'],
 ['極座標化','波打ち','同心円にできるひだ']
];
const orderValues=[
 ['ぼかし','閾値','輪郭の内側に残る階調'],
 ['侵食','堆積','細い線と小さな穴の残り方'],
 ['分裂','移動','左右に分かれた像の位置'],
 ['拡散','凝集','粒が集まる境界の太さ'],
 ['記憶','忘却','直前の像が残る強さ'],
 ['輪郭','反転','背景と縁の明るさ'],
 ['階調化','明度','隣り合う階調の境目'],
 ['網点','ぼかし','粒の境界と中間色'],
 ['細線化','閾値','明るい細部が消える場所'],
 ['残響','波打ち','反復する輪郭の揺れ'],
 ['発光','階調化','光の周りの段差'],
 ['反転','指数補正','暗部のコントラスト']
];
function compareFields(id,K){
 const {g,u,v,t,seed,tone,colors,paper,box,dot,clamp,T}=K;
 const {abs,cos,sin,hypot,atan2,round,min,max,floor,exp}=Math;
 const [A,B]=[...orderGeometry,...orderValues][id];
 const N=96,mid=N/2;
 function source(q){
  const field=new Float32Array(N*N);
  for(let i=0;i<field.length;i++){
   const x=i%N-mid,y=floor(i/N)-mid,r=hypot(x-8*cos(q),y-13*sin(q));
   const band=abs(y-13*sin(x*.13+q)+6);
   field[i]=clamp(.04+.72*exp(-((r-29)**2)/14)+.7*exp(-band*band/15)+
    .71*exp(-((x+15)**2+(y+12)**2)/105)+.22*(.5+.5*cos(.38*x+q+seed*.03))*(r<39))
  }
  return field
 }
 const base=source(t+.4),past=source(t-1.3);
 function apply(src,name,k){
  const dst=new Float32Array(N*N);
  const sample=(x,y)=>{const i=round(x)+mid,j=round(y)+mid;return i<0||j<0||i>=N||j>=N?0:src[i+j*N]};
  const R=1+round(k*4),angle=k*1.68,C=cos(angle),S=sin(angle);
  for(let i=0;i<src.length;i++){
   const x=i%N-mid,y=floor(i/N)-mid,f=src[i],r=hypot(x,y);
   let h=f;
   switch(name){
    case '回転':h=sample(C*x-S*y,S*x+C*y);break;
    case '移動':h=sample(x-19*k,y+8*k);break;
    case '平行移動':h=sample(x-24*k,y-11*k);break;
    case '横伸縮':h=sample(x/(1+k),y);break;
    case '縦伸縮':h=sample(x,y/(1+k));break;
    case '渦巻き':{const p=atan2(y,x)+k*4*exp(-r*r/1000);h=sample(r*cos(p),r*sin(p));break}
    case '左右折り返し':h=sample(abs(x+16*k)-16*k,y);break;
    case '波打ち':h=sample(x,y+15*k*sin(.17*x+t));break;
    case '魚眼':{const w=1-.75*k*exp(-r*r/660);h=sample(x*w,y*w);break}
    case '極座標化':h=sample(atan2(y,x)*N/T,r*(1+k)-42);break;
    case '斜めずらし':h=sample(x+k*y,y);break;
    case '格子化':h=sample(round(x/R/2)*R*2,round(y/R/2)*R*2);break;
    case '扇形反復':{const step=T/(3+round(9*k)),p=abs(atan2(y,x))%step;h=sample(r*cos(p),r*sin(p));break}
    case '閾値':h=f>.14+.62*k?1:0;break;
    case '侵食':case '堆積':case '細線化':{
     h=name==='堆積'?0:1;
     for(let j=-R;j<=R;j++)for(let l=-R;l<=R;l++)if(j*j+l*l<=R*R){
      const val=sample(x+j,y+l);h=name==='堆積'?max(h,val):min(h,val)
     }
     if(name==='細線化')h=f-h;
     break}
    case 'ぼかし':case '拡散':case '発光':{
     let sum=0;
     for(let j=-2;j<=2;j++)for(let l=-2;l<=2;l++)sum+=sample(x+l*R*.64,y+j*R*.64);
     h=name==='発光'?f+sum*.036:sum/25;break}
    case '分裂':h=max(sample(abs(x)-22*k,y),sample(abs(x)-22*k,-y)*.4);break;
    case '凝集':h=1/(1+exp((.38-f)*(6+32*k)));break;
    case '記憶':h=max(f,past[i]*k);break;
    case '忘却':h=f*(1-k*.9);break;
    case '輪郭':h=abs(sample(x+R,y)-sample(x-R,y))+abs(sample(x,y+R)-sample(x,y-R));break;
    case '反転':h=f+(1-2*f)*(.6+.4*k);break;
    case '階調化':{const m=2+round(6*k);h=round(f*m)/m;break}
    case '明度':h=f+.45*k;break;
    case '網点':h=f>.5+.43*sin(x/R*2)*cos(y/R*2)?1:0;break;
    case '残響':h=f+.62*sample(x-25*k,y)+.32*sample(x-50*k,y);break;
    case '指数補正':h=f**(1+3*k);break;
    default:throw Error(name)
   }
   dst[i]=clamp(h)
  }
  return dst
 }
 const left=apply(apply(base,A,u/100),B,v/100),right=apply(apply(base,B,v/100),A,u/100);
 const diff=left.map((x,i)=>abs(x-right[i]));
 // Both orders must keep the same value scale; only the third panel
 // can use a separate highlight. Interpolate endpoints in display space.
 const low=K.role(1,null),high=K.role(2,null),mark=K.role(3,null);
 const pair=low||high?[
   ...(low?K.gradient(low,colors[63],64):colors.slice(0,64)),
   ...(high?K.gradient(colors[64],high,64):colors.slice(64))
 ]:colors;
 const delta=mark?K.gradient(colors[0],mark):colors;
 const labels=['A → B','B → A','差分'];
 g.textAlign='center';
 g.font='bold 21px sans-serif';
 for(const [j,F] of [left,right,diff].entries()){
  const x=(j-1)*294,scale=j===2?delta:pair;
  box(x-137,-137,274,274,tone(.32));
  // Draw equal-sized cells in each panel, including in offline captures.
  const w=270/N;
  for(let i=0;i<F.length;i++)box(x-135+i%N*w,floor(i/N)*w-135,w+.32,w+.32,scale[round(127*F[i])]);
  g.fillStyle=paper;g.globalAlpha=1;g.fillText(labels[j],x,-158)
 }
 g.font='20px sans-serif';g.fillText('A  '+A+'      B  '+B,0,183)
}
function orderSet(title,rows,offset){
 return phenomenonGroup(title,'Order '+offset,rows.map(([x,y,note])=>[
  x+' × '+y,'左は'+x+'の後に'+y+'、中央はその逆です。右は両者の値の差を明るさで表します。',
  [['A '+x,64,12,100],['B '+y,58,12,100]]
 ]),(i,K)=>compareFields(i+offset,K),[],i=>rows[i][2]+'に注目し、AとBを一つずつ調整してください。')
}
export const orderStudies=[
 orderSet('操作順序・空間の変形',orderGeometry,0),
 orderSet('操作順序・濃度と形態',orderValues,12)
];
