import { cityGroup } from './kit.js';

const districtRows=`
無限増築街区｜既存の屋上に小さな部屋がせり上がり、輪郭が変わります。
峡谷の垂直街｜左右の崖のような住棟を細い渡り廊下が結びます。
看板の渓谷｜突き出した縦看板の光が狭い路地を渡ります。
屋根の貯水槽｜水槽を配管でつなぎ、水位が隣へ伝わります。
窓明かりの伝播｜一つの灯りが隣の棟へ斜めに連鎖します。
積層市場｜階ごとに異なる方向へ庇と商店の列が動きます。
傾斜地の家々｜斜面を登る段々の住居と移動する登山電車です。
海上の杭都市｜水面から杭で支えた街の下に反射が揺れます。
円形の集合住宅｜中庭を囲む輪状の街区を奥から描きます。
隙間を埋める住戸｜大きな街区を再帰的に分け、区画ごとに部屋を詰めます。
雨樋の迷路｜不揃いな屋根の間を伝い落ちる雨を追います。
移動する夜景｜三層の街並みが距離ごとに別の速さで流れます。`;
function districtScene(id,K){
 const {t,T,u,v,frac,rand,box,line,ring,dot,poly,path,at,tone,sky,block,beam,shuttle,paper,bg}=K;
 const {sin,cos,abs,floor,min,max}=Math;
 const a=u*.01,p=t+.6,n=v,s=848/n;
 sky();
 if(id===9){
  function split(x,y,w,h,d,key){
   if(!d||w<54||h<55){block(x,y+h,w-7,h-7,.09+.24*rand(key),key);return}
   const ratio=.49+.22*a*sin(key+p*.8);
   if(w>h){split(x,y,w*ratio,h,d-1,key*2);split(x+w*ratio,y,w*(1-ratio),h,d-1,key*2+1)}
   else{split(x,y,w,h*ratio,d-1,key*2);split(x,y+h*ratio,w,h*(1-ratio),d-1,key*2+1)}
  }
  split(-408,-201,802,427,4+floor(n/5),1);return
 }
 if(id===8){
  const lots=Array.from({length:n*2},(_,i)=>T*i/(2*n)+p*.15).sort((x,y)=>sin(x)-sin(y));
  dot(0,95,371,K.role(4,bg),.76,147);
  for(const q of lots)block(326*cos(q)-s*.34,108+132*sin(q),s*.65,62+a*(90+62*cos(q*5)),.24+.13*sin(q),floor(q*100));return
 }
 if(id===11){
  for(let j=0;j<3;j++)for(let i=0;i<=n;i++){
   const x=frac(i/(n+1)-p*.018*(1+j*j))*1020-524;
   block(x,275,s+4,90+(3-j)*(57+74*a*rand(j*100+i)),.32-.11*j,i+j*61)
  }return
 }
 if(id===1||id===2){
  for(let i=0;i<n;i++){
   const f=i/n,y=-220+480*f,gap=55+95*a+52*rand(i);
   for(const d of [-1,1]){
    block(d<0?-470:gap,y+40,470-gap,540/n,.13+.19*rand(i+d*50),i+d*83);
    if(id===2){
     const x=d*(gap-32),k=K.shade(4,.63+.34*rand(i));
     line(x,y,x+d*82,y,bg,5);box(x-16,y,32,86,bg);box(x-13,y+3,26,80,k,.71+.28*sin(t*3+i*d));
     for(let l=0;l<3;l++){const z=y+15+l*23;line(x-8,z,x+7,z,bg,2);line(x,z-7,x,z+8,bg,2);if(i%2)ring(x,z,7,bg,2)}
    }
   }
   if(id===1&&i%3===0){beam(-gap-20,y,gap+20,y-14,7,.51);shuttle(z=>[(2*z-1)*gap,y-14*z-8],t*.12+i*.26)}
  }return
 }
 if(id===5){
  for(let j=0;j<6;j++)for(let i=-1;i<=n;i++){
   const x=(i+frac(t*.23*(-1)**j))*s-424,y=j*78-146;
   block(x,y,s-5,64,.13+.17*rand(i+j*29),i+j*81);
   const h=12+27*a;
   poly([[x,y-58],[x+s-4,y-58],[x+s-12,y-58+h],[x-9,y-58+h]],K.shade(4,.52+.41*rand(i+18*j)));
   dot(x+8,y-50+h,5,paper)
  }return
 }
 for(let i=0;i<n;i++){
  const x=i*s-424,r=rand(i+10),H=90+a*(90+r*210),y=id===7?58+32*sin(i):id===6?219-296*a*i/n:264;
  if(id===7){
   for(let j=0;j<3;j++)line(x+j*s*.32,y,x+j*s*.32,179,bg,5);
   block(x,y,s*.8,H*.63,.14+.24*r,i);
   for(let j=0;j<17;j++)box(x+11*sin(p*3+j+i),133+j*8,s*.79,4,K.shade(4,.33+.5*rand(i+j)),1-j/17);
   continue
  }
  if(id===0){
   block(x,y,s*.9,H*.63,.16+.21*r,i);
   for(let j=0;j<4;j++){
    const h=29+27*a*(1+sin(p+j+i*2))*.5;
    block(x+(.12+.13*cos(i+j))*s,y-H*.63-j*43,s*(.84-.1*j),h,.14+.24*rand(i*4+j),i*8+j)
   }continue
  }
  if(id===4){
   block(x,y,s*.94,390,.12,i,false);
   for(let j=0;j<23;j++){
    const q=sin(p*2-i*.43-j*.28);
    box(x+4,y-j*16-14,s*.94-8,9,K.shade(3,.21+.75*max(0,q)**(1+8*a)))
   }continue
  }
  const h=id===6?64+57*r:H;
  block(x,y,s*.87,h,.15+.16*r,i);
  if(id===3){
   const b=y-h-64;
   box(x+4,b,s*.76,60,bg);box(x+7,b+4,s*.76-6,53,tone(.39));
   const level=26+23*sin(p*2-i*.43);
   box(x+7,b+57-level,s*.76-6,level,K.role(4,tone(.81)));
   dot(x+s*.38+4,b,s*.38,tone(.57),1,7);line(x+s*.63,b+32,x+s*.63,229,paper,2)
  }
  if(id===10){
   const X=x+s*.8,Y=y-h;
   line(X,Y,X,258,bg,6);line(X,Y,X,258,tone(.59),2);
   for(let j=0;j<6;j++)dot(X,Y+h*frac(j/6+t*.43+i*.16),2,K.role(4,paper),1,6)
  }
 }
 if(id===6){const fn=z=>[840*z-420,251-296*a*z];path(2,fn,K.role(4,paper),4);shuttle(fn,p*.12,22)}
 if(id===3)line(-424,228,425,228,paper,4);
 if(id===10)for(let j=0;j<230;j++){
  const x=896*rand(j)-448,y=540*frac(rand(j+33)+p*.82)-270;line(x,y,x-5,y+16,K.role(4,paper),1,.39)
 }
}
export const districts=cityGroup('架空都市・高密度街区','District',districtRows,districtScene,[['増築と高低差',73,12,100],['区画数',17,8,26]],'区画数を増やして、隣の建物との隙間や街の輪郭を見比べます。');
