import { phenomenonGroup } from '../phenomena/kit.js';

export function cityGroup(title,prefix,rows,render,controls,tip){
 const group=phenomenonGroup(title,prefix,rows.trim().split('\n').map(row=>row.split('｜')),
  (i,K)=>render(i,{...K,...cityTools(K)}),controls,tip);
 for(const [i,study] of group.studies.entries()){
  study.release='city-1692';
  const names=citySliders[prefix][i].split('・');
  names.forEach((name,j)=>study.params[j]=[name,...study.params[j].slice(1)]);
 }
 return group;
}
function cityTools(K){
 const {t,T,rand,box,line,dot,poly,frac,tone,paper,bg}=K;
 const {sin,cos,max,min,floor}=Math;
 function sky(){
  for(let j=0;j<54;j++)box(-450,j*10-270,900,10.5,tone(.04+.41*(j/54)**1.45));
  for(let i=0;i<100;i++)dot(rand(i)*900-450,rand(i+222)*345-270,rand(i+47)*1.32,paper,.56+.41*sin(t+i));
  dot(187,-137,64,tone(.94));dot(187,-137,73,paper,.12)
 }
 // Oblique projection with a stepped roof, service core and lit windows.
 function block(x,y,w,h,k,key,facade=true){
  const z=min(22,w*.29),b=y-h;
  poly([[x,b],[x+z,b-z*.6],[x+w+z,b-z*.6],[x+w,b]],tone(k+.21));
  poly([[x+w,b],[x+w+z,b-z*.6],[x+w+z,y-z*.6],[x+w,y]],tone(k*.49));
  box(x,b,w,h,tone(k));line(x,b,x+w,b,tone(k+.4),1);
  if(!facade)return;
  const cols=max(1,floor(w/11)),rows=min(24,max(1,floor(h/15))),dx=w/cols,dy=h/rows;
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
   const r=rand(key*731+i*101+j),light=sin(t*1.42+T*r+key*.1+j*.26);
   box(x+(i+.18)*dx,b+(j+.22)*dy,dx*.59,dy*.47,light>.24?tone(.65+.34*r):bg,.69+.29*light)
  }
  if(w>27&&h>34){
   const X=x+w*.54;box(X-6,b-13,12,8,tone(k+.09));line(X,b-10,X,b-26,bg,1.6);
   dot(X,b-26,2,paper,.55+.4*sin(t*3+key))
  }
 }
 function beam(x,y,X,Y,w,k){
  line(x,y+6,X,Y+6,bg,w+3);line(x,y+4,X,Y+4,tone(k*.53),w);
  line(x,y,X,Y,tone(k),w);line(x,y-w*.45,X,Y-w*.45,paper,1,.69)
 }
 function shuttle(fn,q,size=8){
  const p=frac(q),[x,y]=fn(p),[X,Y]=fn(p+.002);
  K.at(x,y,Math.atan2(Y-y,X-x),()=>{
   box(-size,-size*.55,size*2,size,paper);box(-size*.85,-size*.36,size*1.36,size*.44,bg);
   dot(size,0,size*.29,tone(.91))
  })
 }
 return {block,sky,beam,shuttle}
}

// Labels reflect what the same two parameter positions do in each scene.
const citySliders={
 District:'増築高 路地幅 看板の間隔 屋根の高低差 光の集中度 庇の長さ 坂の勾配 杭上の高さ 棟の高低差 分割の偏り・分割の深さ 屋根の高低差 遠景の高さ'.split(' '),
 Skyway:'軸の間隔・通路数 軌道の奥行・列車数 索のたわみ・索道数 浮遊幅・駅数 螺旋の奥行・車両数 開き角・柵の本数 飛行の弧・航路数 橋幅・交差密度 主索のたわみ・吊材数 弧の高さ・軌道数 水路の高さ・アーチ数 揚程・クレーン数'.split(' '),
 Subterranean:'通路のずれ・階数 岩の長さ・棟数 立坑の深さ・坑数 傾き・周回数 部屋の広さ・分岐規模 段差・路線数 水位・柱数 部屋の高さ・分割数 周回速度・路線数 掘削の起伏・補強密度 曲がり・換気塔数 傾き・棟数'.split(' '),
 Paradox:'段差・段数 扉のずれ・扉数 帯幅・分割数 重力方向の振幅・光点数 建物の高さ・棟数 消失点の移動・門数 折返し幅・階数 梁幅・光点数 屋根の奥行・分割数 窓の偏り・入れ子数 柱の傾き・柱数 回転速度・床数'.split(' ')
};
