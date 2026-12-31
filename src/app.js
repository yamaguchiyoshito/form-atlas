import { paintEarlyRoles, markEarlyScene } from './role-early.js';
import { canvasPicker } from './role-canvas.js';
import { transferRoles, adjustedRoles } from './roles.js';
import { setupAtlasHome } from './home.js?v=tone1';
import { toneProfile } from './tone-profiles.js';
import { objectInk, paintTone, sceneInk } from './tone-render.js';
import { setupFullscreen } from './fullscreen.js?v=paper1';
import { palettes, palettePicker, paintPalette } from './palettes.js';
import { lighting } from './renderers/lighting.js';
import { atelier } from './renderers/atelier.js';
import { press } from './renderers/press.js';
import { textile } from './renderers/textile.js';
import { glass } from './renderers/glass.js';
import { darkroom } from './renderers/darkroom.js';
import { warpAtlas } from './renderers/warp.js';
import { reorderAtlas } from './renderers/order.js';
import { featureAtlas } from './renderers/feature.js';
import { colorAtlas } from './renderers/color.js';
import { sampleAtlas } from './renderers/sampling.js';
import { modelAtlas } from './renderers/model.js';
import { symbolAtlas } from './renderers/symbol.js';
import { penAtlas } from './renderers/pen.js';
import { catalog } from './catalog.js';
import { extensions } from './extensions.js?v=tone1';
import { setupExport } from './export/controller.js';
const renderers = [lighting,atelier,press,textile,glass,darkroom,warpAtlas,reorderAtlas,featureAtlas,colorAtlas,sampleAtlas,modelAtlas,symbolAtlas,penAtlas];
const $=id=>document.getElementById(id),W=900,H=540,TAU=2*Math.PI,{sin,cos,sqrt,floor,abs,min,max,exp}=Math,bg='#070b11';
for(let i=0;i<12;i++)$('logo').innerHTML+='<ellipse rx="6" ry="16" fill="none" stroke="currentColor" stroke-width=".9" transform="rotate('+i*15+')"/>';


const data = [], groupOf = [], plugins = new Map();
function register(title, rows) {
  const first = data.length;
  data.push(...rows);
  const label = (first+1)+'–'+data.length+'　'+title;
  $('group').add(new Option(label, String(first)));
  for (const row of rows) groupOf.push(first);
}
for (const {title,rows} of catalog) register(title,rows);
const legacyCount = data.length;
for (const {title,studies} of extensions) {
  const first = data.length;
  register(title, studies.map(({name,label,description,tip,color=0,params}) =>
    [name,label,description,tip,color,...params]));
  studies.forEach((study,index)=>plugins.set(first+index,study));
}
$('total').textContent = data.length;
const defaults=k=>({v:data[k].slice(5).map(a=>a[1]),color:data[k][4],seed:42}),states=data.map((_,i)=>defaults(i)),num=n=>String(n).padStart(2,'0');
let atlasHomeView;
let k=0,s,pane,paused=false,sim,canvas,ctx,clock=0,dirty=false;
new p5(p=>{
function layer(){let el=document.createElement('canvas');el.width=W;el.height=H;return el}
function landscape(){
let el=layer(),g=el.getContext('2d'),seed=17,r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function fade(y,Y,cols){let f=g.createLinearGradient(0,y,0,Y);cols.forEach((v,i)=>f.addColorStop(i/(cols.length-1),v));return f}
function disk(x,y,l,col){g.fillStyle=col;g.beginPath();g.arc(x,y,l,0,TAU);g.fill()}
function polygon(P,col){g.fillStyle=col;g.beginPath();P.forEach(([x,y])=>g.lineTo(x,y));g.closePath();g.fill()}
g.fillStyle=fade(0,368,['#21214b','#9b587e','#fb9067','#ffdd98']);g.fillRect(0,0,W,H);
for(let i=0;i<230;i++)disk(r()*W,r()*127,r()*1.15,'#ffedbc88');
let halo=g.createRadialGradient(610,172,76,610,172,218);halo.addColorStop(0,'#ffb3509c');halo.addColorStop(1,'#ff9a4300');disk(610,172,220,halo);disk(610,172,82,'#fff6ce');
for(let i=0;i<80;i++){let x=r()*900,y=118+r()*167;g.fillStyle='#ffdda323';g.fillRect(x,y,20+r()*220,r()*3)}
let colors=['#ce7068','#a95466','#733f62','#402e55','#1c203c'];
colors.forEach((col,j)=>{let P=[[0,363]],n=0;for(let x=0;x<=902;x+=2){n=n*.94+4*r()-2;let y=194+j*40+47*sin(x*.008+j*.67)+24*cos(x*.019+j*4)+n+18*sin(x*.032-j);P.push([x,min(359,y)])}polygon([...P,[902,363]],col)});
let ink='#12162c';for(let i=0;i<105;i++){let x=r()*325,h=(.2+r())*(350-x)*.58;for(let n=0;n<4;n++){let y=357-h+n*h*.19,l=h*(.05+.025*n);polygon([[x-l,y+h*.44],[x,y],[x+l,y+h*.44]],ink)}}
for(let i=0;i<9;i++){let x=365+r()*139,y=74+r()*82,l=4+r()*9;g.beginPath();g.moveTo(x-l,y-3);g.quadraticCurveTo(x-4,y-5,x,y+2);g.quadraticCurveTo(x+4,y-5,x+l,y-5);g.lineWidth=1.55;g.strokeStyle=ink;g.stroke()}
g.fillStyle=fade(361,540,['#ffae75','#805679','#1a2844']);g.fillRect(0,361,W,180);
for(let j=0;j<179;j++){g.globalAlpha=.62;g.drawImage(el,0,359-j,900,1,Math.round((r()-.5)*(8+j*.36)),361+j,900,1);g.globalAlpha=1;g.fillStyle='#fff0af';let l=8+r()*(105-j*.43);g.fillRect(610-l/2+(r()-.5)*(20+j*.65),361+j,l,r()*1.2)}
for(let i=0;i<1550;i++){g.fillStyle=r()>.5?'#171c3c60':'#ffcc9c4c';g.fillRect(r()*900,361+r()*179,5+r()*54,r()*1.4)}
polygon([[340,436],[460,436],[440,447],[360,447]],ink);polygon([[407,432],[407,308],[349,432]],'#ffe5bb');polygon([[413,432],[413,337],[453,432]],ink);
g.fillStyle=ink;g.fillRect(408,304,3,133);return el}
let source=landscape(),split=.33,sourceName='夕暮れの湖',busy=0;
function transform(id,st){
const rc=st.roles??[],inks=rc.map(v=>v&&d3.rgb(v));
let out=layer(),g=out.getContext('2d'),orig=source.getContext('2d').getImageData(0,0,W,H),rgb=orig.data,N=W*H,Y=new Float32Array(N),[a,b,d,e]=st.v,pal=palettes[st.color],scale=d3.interpolateRgbBasis([bg,...pal]),tones=d3.range(256).map(i=>d3.rgb(scale(i/255))),css=tones.map(q=>q.toString()),z=st.seed,random=()=>((z=Math.imul(z,1664525)+1013904223>>>0)/4294967296);
for(let i=0;i<N;i++)Y[i]=(.2126*rgb[i*4]+.7152*rgb[i*4+1]+.0722*rgb[i*4+2])/255;
const clamp=u=>max(0,min(1,u)),idx=(x,y)=>min(899,max(0,floor(x)))+900*min(539,max(0,floor(y))),tone=u=>css[Math.round(255*clamp(u))];
function mix(R,G,B,t){let q=tones[min(255,floor(.2126*R+.7152*G+.0722*B))];return 'rgb('+[q.r+(R-q.r)*t,q.g+(G-q.g)*t,q.b+(B-q.b)*t].map(Math.round).join(',')+')'}
function average(I){let R=0,G=0,B=0;for(let i of I){R+=rgb[4*i];G+=rgb[4*i+1];B+=rgb[4*i+2]}return mix(R/I.length,G/I.length,B/I.length,e)}
function shape(P,col,w,edge){if(rc[0]){let tint=d3.interpolateRgb(col,rc[0])(.6);if(edge===col)edge=tint;col=tint}g.beginPath();for(let [x,y] of P)g.lineTo(x,y);g.closePath();g.fillStyle=col;g.fill();if(w){g.lineWidth=w;g.strokeStyle=edge;g.stroke()}}
function disk(x,y,r,c){g.fillStyle=rc[1]??c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
g.fillStyle=rc[0]??bg;g.fillRect(0,0,W,H);
if(id===84){
let A=[[0,0],[900,0],[0,540],[900,540]];for(let j=4;j<a;j++){let best=-1,p;for(let v=0;v<(b===0?1:1+floor(13*b));v++){let x=random()*W,y=random()*H,score=(abs(Y[idx(x-3,y)]-Y[idx(x+3,y)])+abs(Y[idx(x,y-3)]-Y[idx(x,y+3)]))*b+random()*(1-b)*.2;if(score>best){best=score;p=[x,y]}}A.push(p)}
let T=d3.Delaunay.from(A);for(let P of T.trianglePolygons()){let [x,y]=d3.polygonCentroid(P),col=average([idx(x,y),...P.slice(0,3).map(([u,v])=>idx(.42*x+.58*u,.42*y+.58*v))]);shape(P,col,.85,col);if(d||rc[1]){g.strokeStyle=rc[1]??'rgba(9,12,25,'+d+')';g.lineWidth=1;g.stroke()}}
}else if(id===85){
let nx=Math.round(sqrt(a*W/H)),ny=Math.ceil(a/nx),P=d3.range(a).map(i=>[(i%nx+.5+b*(random()-.5))*W/nx,(floor(i/nx)+.5+b*(random()-.5))*H/ny]),T=d3.Delaunay.from(P),V=T.voronoi([0,0,W,H]),A=P.map(()=>[0,0,0,0]),j=0;
for(let i=0;i<N;i++){j=T.find(i%W,floor(i/W),j);let q=A[j];q[0]+=rgb[4*i];q[1]+=rgb[4*i+1];q[2]+=rgb[4*i+2];q[3]++}
A.forEach(([R,G,B,n],i)=>{let P=V.cellPolygon(i);if(n&&P){let col=mix(R/n,G/n,B/n,e);shape(P,col,d||.8,rc[1]??(d?bg:col))}})
}else if(id===86){
let h=b*TAU/360;for(let u=-530;u<531;u+=a)for(let v=-530;v<531;v+=a){let x=450+u*cos(h)-v*sin(h),y=270+u*sin(h)+v*cos(h);if(x<-a||x>900+a||y<-a||y>540+a)continue;let f=Y[idx(x,y)];disk(x,y,a*.56*d*f**(e/2),tone(.35+.65*f))}
}else if(id===87){
for(let j=0;j<a;j++){let x=random()*W,y=random()*H,i=idx(x,y);if(random()<Y[i]**d)disk(x,y,b,mix(rgb[i*4],rgb[i*4+1],rgb[i*4+2],e))}
}else if(id===88){
g.fillStyle=rc[0]??pal[3];g.fillRect(0,0,W,H);for(let j=0;j<d;j++){let h=(b+j*45)*TAU/360,U=cos(h),V=sin(h);g.beginPath();for(let v=-530;v<=530;v+=a){let pen=false;for(let u=-530;u<=530;u+=2){let x=450+u*U-v*V,y=270+u*V+v*U;if(x<0||x>=W||y<0||y>=H||Y[idx(x,y)]>1-(j+.6)/d){pen=false;continue}if(pen)g.lineTo(x,y);else g.moveTo(x,y);pen=true}}g.lineWidth=e;g.strokeStyle=j?rc[2]??bg:rc[1]??pal[0];g.stroke()}
}else if(id===89){
for(let y=0;y<H;y+=a){g.beginPath();for(let x=0;x<W;x++)g.lineTo(x,y+b*sin(TAU*x/d)*Y[idx(x,y)]);g.lineWidth=e;g.strokeStyle=rc[1]??tone(.4+.55*y/H);g.stroke()}
}else if(id===90||id===91){
let w=Math.ceil(W/a),h=Math.ceil(H/a),A=Float32Array.from({length:w*h},(_,i)=>Y[idx((i%w+.5)*a,(floor(i/w)+.5)*a)]),M=[[0]];
if(id===90)for(let j=0;j<b;j++){let n=M.length;M=d3.range(n*2).map(y=>d3.range(n*2).map(x=>M[y%n][x%n]*4+[[0,2],[3,1]][floor(y/n)][floor(x/n)]))}
for(let y=0;y<h;y++){let dir=id===91&&e&&y%2?-1:1;for(let j=0;j<w;j++){let x=dir>0?j:w-1-j,i=y*w+x,n=M.length,q=A[i],v=q+(id===90?e*((M[y%n][x%n]+.5)/(n*n)-.5)/(d-1):0),f=Math.round(clamp(v)*(d-1))/(d-1);g.fillStyle=rc[+(f>=.5)]??tone(f);g.fillRect(x*a,y*a,a,a);
if(id===91){let diff=(q-f)*b/16;if(j+1<w){A[i+dir]+=7*diff;A[i+w+dir]+=diff}if(j>0)A[i+w-dir]+=3*diff;A[i+w]+=5*diff}}}
}else if(id===92||id===93||id===95){
let data=g.createImageData(W,H),dst=data.data;
function put(i,j,v){
 const paint=inks[id===95?+(i===j):+(v>=.5)];
 if(paint){let k=id===95?.5+.5*v:.72+.28*clamp(v);dst[4*i]=paint.r*k;dst[4*i+1]=paint.g*k;dst[4*i+2]=paint.b*k;dst[4*i+3]=255;return}
 let q=tones[Math.round(255*clamp(v))];dst[4*i]=q.r*(1-e)+rgb[4*j]*e;dst[4*i+1]=q.g*(1-e)+rgb[4*j+1]*e;dst[4*i+2]=q.b*(1-e)+rgb[4*j+2]*e;dst[4*i+3]=255}
if(id===95){for(let j=0;j<(b?W:H);j++){let A=[],at=x=>b?j+x*W:j*W+x;function flush(x){A.sort((u,v)=>Y[u]-Y[v]);let start=x-A.length;for(let i=0;i<A.length;i++)put(at(start+i),A[i],Y[A[i]]);A=[]}
let n=b?H:W;for(let x=0;x<n;x++){let i=at(x);if(Y[i]<a){flush(x);put(i,i,Y[i])}else{A.push(i);if(A.length===d)flush(x+1)}}flush(n)}}
else if(id===93){for(let i=0;i<N;i++)put(i,i,Math.round(clamp(Y[i]**b+d)*(a-1))/(a-1))}
else for(let i=0;i<N;i++){let x=i%W,y=floor(i/W),tl=Y[idx(x-a,y-a)],tr=Y[idx(x+a,y-a)],bl=Y[idx(x-a,y+a)],br=Y[idx(x+a,y+a)],X=tr+br-tl-bl+2*(Y[idx(x+a,y)]-Y[idx(x-a,y)]),Z=bl+br-tl-tr+2*(Y[idx(x,y+a)]-Y[idx(x,y-a)]);put(i,i,(sqrt(X*X+Z*Z)/4-b)*d)}
g.putImageData(data,0,0)
}else if(id===94){let text=' .:-=+*#%@';g.font='bold '+a+'px monospace';g.textBaseline='top';let w=Math.round(a*.62);
for(let y=0;y<H;y+=a)for(let x=0;x<W;x+=w){let sum=0,I=[];for(let u=x;u<x+w;u+=2)for(let v=y;v<y+a;v+=2){let i=idx(u,v);I.push(i);sum+=Y[i]}let f=(sum/I.length)**d;g.fillStyle=rc[1]??average(I);g.fillText(text[Math.round(Math.round(f*(b-1))*9/(b-1))],x,y)}}
return out
}

const sampleText=`月の記憶
湖の上に、月が浮かんでいる。
風が吹くたび、水面の月は細い光にほどける。
光の道をたどって、夜の街へ歩いた。
街の窓には、湖とは違う月が映る。
昨日の記憶と今日の記憶。二つの月が重なる。
道を戻ると、風が止んでいた。
湖の上に、月が浮かんでいる。
同じ月を見ているのに、光の道はもう見えない。
街の窓に残った光を、湖は覚えているだろうか。`;
const splitter=typeof Intl.Segmenter==='function'?new Intl.Segmenter('ja',{granularity:'word'}):null;
const graphemes=typeof Intl.Segmenter==='function'?new Intl.Segmenter('ja',{granularity:'grapheme'}):null;
const chars=x=>graphemes?Array.from(graphemes.segment(x),o=>o.segment):Array.from(x);
const ignored=new Set('が の と は を に へ で も た て し いる い ない ある だ です ます か な だろう から その この には では にも まだ もう'.split(' '));
function parseText(input){
 let text=input.trim()||sampleText,all=chars(text.replace(/\s+/gu,'　')),compact=all.filter(x=>x.trim()),title=chars(text.split('\n')[0]).slice(0,10);
 let tokens=splitter?Array.from(splitter.segment(text)).filter(q=>q.isWordLike):Array.from(text.matchAll(/[a-zA-Z0-9]+|[^\s\p{P}]/gu),m=>({segment:m[0],index:m.index}));
 if(!tokens.length)tokens=[{segment:compact[0],index:0}];
 let freq=new Map();tokens.forEach((q,i)=>{let w=q.segment;if(!freq.has(w))freq.set(w,[]);freq.get(w).push(i)});
 let ranked=Array.from(freq.keys()).sort((x,y)=>freq.get(y).length-freq.get(x).length),keys=ranked.filter(w=>!ignored.has(w));if(!keys.length)keys=ranked;
 return {text,all,compact,title,tokens,freq,keys}
}
let corpus=parseText(sampleText);

const fps=30;
function examplePath(){
return d3.range(361).map(i=>{
 let t=i/360*TAU,u=3*t+.6*sin(3*t+.2)+.21*sin(6*t),l=1-.19*cos(t);
 return {x:450+286*l*sin(u)+47*cos(t),y:270+146*l*sin(2*u+.27)+48*sin(t)}
})}
let trace=examplePath(),cursor=105,rec=null,traceMode='example',recordedTrace;
function samplePath(mode){
  if(mode==='example')return examplePath();
  return d3.range(361).map(i=>{
    const t=i/360;
    const u=mode==='stop'?(t<.32?t/.64:t<.68?.5:.5+(t-.68)/.64):.5-.5*cos(4*Math.PI*t);
    return {x:100+700*u,y:270+137*sin(2*TAU*u+.15)};
  });
}
function usePath(mode,position){
  traceMode=mode;
  trace=mode==='custom'?recordedTrace:samplePath(mode);
  cursor=Math.round(position*(trace.length-1));
  $('origin').textContent={example:'見本の軌跡',stop:'途中で停止',repeat:'同じ道を往復',custom:'自分の軌跡'}[mode];
  $('restoreTrace').hidden=!recordedTrace||mode==='custom';
  [...$('list').children].slice(108,120).forEach(el=>el.preview=el.makePreview);
}
function stamp(i){return (i/fps).toFixed(2)+' s'}
function recording(ev){
 const rect=canvas.getBoundingClientRect(),point={x:min(900,max(0,(ev.clientX-rect.left)*W/rect.width)),y:min(540,max(0,(ev.clientY-rect.top)*H/rect.height)),ms:performance.now()};
 if(!rec)rec={id:ev.pointerId,points:[]};
 if(ev.pointerId===rec.id){
 let prev=rec.points.at(-1);
 if(prev&&point.ms-prev.ms>70)rec.points.push({...prev,ms:point.ms-1000/fps});
 rec.points.push(point)
}
}
function showCapture(){
 let P=rec.points,now=performance.now(),ms=now-P[0].ms;
 if(now-P.at(-1).ms>=1000/fps)P.push({...P.at(-1),ms:now});
 ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);ctx.beginPath();for(let q of P)ctx.lineTo(q.x,q.y);ctx.lineWidth=4;ctx.strokeStyle='#8ee7cc';ctx.stroke();
 ctx.fillStyle='white';ctx.beginPath();ctx.arc(P.at(-1).x,P.at(-1).y,6,0,TAU);ctx.fill();
 $('scrub').value=min(1,ms/20000)*Number($('scrub').max);$('elapsed').textContent='記録中 '+(ms/1000).toFixed(1)+' / 20 秒';
 if(ms>=20000)finishTrace()
}
function finishTrace(){
 if(!rec)return;
 let P=rec.points,first=P[0].ms,end=performance.now(),j=0;rec=null;
 P.push({...P.at(-1),ms:end+1});
 if(end-first<90){showMoment();return}
 let frames=min(600,max(1,Math.round((end-first)*fps/1000)));
 trace=d3.range(frames+1).map(i=>{let ms=first+i*1000/fps;
 while(j+2<P.length&&P[j+1].ms<ms)j++;
 let q=P[j],v=P[j+1],h=min(1,max(0,(ms-q.ms)/max(.001,v.ms-q.ms)));
 return {x:q.x+(v.x-q.x)*h,y:q.y+(v.y-q.y)*h}});
 recordedTrace=trace;usePath('custom',0);choose(k);
}
$('restoreTrace').onclick=()=>{usePath('custom',0);choose(k)};
function showMoment(){sim.advance();$('scrub').value=cursor;$('elapsed').textContent=stamp(cursor)+' / '+stamp(trace.length-1);clock=cursor}

let land,terrainSeed=42,pointMode=0;
const NW=225,NH=135,NN=NW*NH,cell=40,seqMap=d3.range,radMap=Math.PI/180;
let pins=[NW*94+43,NW*42+181];
function ground(seed){
if(land&&land.seed===seed)return land;
const F=()=>new Float64Array(NN),Z=F(),U=F(),V=F(),fill=F(),down=new Int32Array(NN).fill(-1),acc=F().fill(1),outlet=new Int32Array(NN),edges=[],dirs=[-1,1,-NW,NW,-NW-1,-NW+1,NW-1,NW+1],lens=[1,1,1,1,Math.SQRT2,Math.SQRT2,Math.SQRT2,Math.SQRT2];
p.noiseSeed(seed);p.noiseDetail(5,.51);
let lo=1e9,hi=-1e9;
for(let i=0;i<NN;i++){
 let x=i%NW,y=floor(i/NW),u=x/NN*NH,v=y/NH;
 let q=p.noise(x*.017+3,y*.017+5),f=p.noise(x*.029+18,y*.029+1),ridge=1-abs(2*f-1);
 let z=.58*q+.23*ridge**3+.42*exp(-(((u-.52)*3.1)**2+((v-.5)*2.3)**2))+.08*sin(u*12+v*5);
 Z[i]=z;lo=min(lo,z);hi=max(hi,z);
 let adj=[];for(let h=0;h<8;h++){let j=i+dirs[h];if(j>=0&&j<NN&&abs(j%NW-x)<=1)adj.push([j,lens[h]])}edges.push(adj)
}
for(let i=0;i<NN;i++)Z[i]=(Z[i]-lo)*1200/(hi-lo);
function grad(i,n){let x=i%NW,y=floor(i/NW),l=min(x,n),r=min(224-x,n),u=min(y,n),v=min(134-y,n);
return [(Z[i+r]-Z[i-l])/((r+l)*cell),(Z[i+v*NW]-Z[i-u*NW])/((u+v)*cell)]}
for(let i=0;i<NN;i++)[U[i],V[i]]=grad(i,1);
function queue(){let A=[];return {push(i,v){let j=A.length;while(j&&A[(j-1)>>1][1]>v){A[j]=A[(j-1)>>1];j=(j-1)>>1}A[j]=[i,v]},pop(){let q=A[0],x=A.pop();if(A.length){let j=0;while(j*2+1<A.length){let k=j*2+1;if(k+1<A.length&&A[k+1][1]<A[k][1])k++;if(A[k][1]>=x[1])break;A[j]=A[k];j=k}A[j]=x}return q}}}
let Q=queue(),visit=new Uint8Array(NN),order=[];
for(let i=0;i<NN;i++)if(edges[i].length<8){Q.push(i,Z[i]);fill[i]=Z[i];visit[i]=1}
for(let k=0;k<NN;k++){let [i,h]=Q.pop();order.push(i);for(let [j] of edges[i])if(!visit[j]){visit[j]=1;down[j]=i;fill[j]=max(Z[j],h);Q.push(j,fill[j])}}
for(let i of order){
 let rate=0;if(edges[i].length===8)for(let [j,l] of edges[i]){let s=(fill[i]-fill[j])/l;if(s>rate){rate=s;down[i]=j}}
 outlet[i]=down[i]<0?i:outlet[down[i]]
}
for(let h=NN-1;h>=0;h--){let i=order[h];if(down[i]>=0)acc[down[i]]+=acc[i]}
let cache;
function travel(A,k,s){
if(cache&&cache.key===A+'-'+k+'-'+s)return cache;
let D=F().fill(Infinity),P=new Int32Array(NN).fill(-1),Q=queue();Q.push(A,0);D[A]=0;
for(let pair;pair=Q.pop();){let [i,h]=pair;if(h>D[i])continue;
 for(let [j,l] of edges[i]){let m=l*cell,t=h+(.06/s)*m*(1+k*abs(Z[j]-Z[i])/m)**1.6;if(t<D[j]){D[j]=t;P[j]=i;Q.push(j,t)}}}
return cache={key:A+'-'+k+'-'+s,D,P}
}
return land={seed,Z,U,V,fill,acc,outlet,down,grad,travel}
}
function drawLand(id,st,c){
const {Z,U,V,fill,acc,outlet,down,grad,travel}=ground(terrainSeed),[a,b,d]=st.v,live=c===ctx,
w=NW,h=NH,N=NN,xx=i=>i%w,yy=i=>floor(i/w),X=i=>xx(i)*4+2,Y=i=>yy(i)*4+2,clamp=(v,l=0,u=1)=>max(l,min(u,v)),deg=radMap,white='#fffdf7',pal=palettes[st.color],seq=d3.range;
const rc=st.roles??[],paints=rc.map(h=>h&&d3.rgb(h));
const stops=[bg,...pal];
if([120,121,123,128].includes(id)){
 stops[0]=rc[0]??bg;
 if(id===120&&rc[1])stops[2]=rc[1];
 stops[4]=rc[id===120?2:1]??pal[3];
}else if([125,129,130,131].includes(id)){
 const land=rc[+(id===131)];
 if(land)stops.forEach((v,j)=>stops[j]=d3.interpolateRgb(v,land)(.66));
}
const scale=d3.interpolateRgbBasis(stops),lut=seq(256).map(i=>d3.rgb(scale(i/255))),color=u=>lut[floor(255*clamp(u))],wheel=seq(360).map(i=>paints[+(cos(i*deg)<0)]??d3.rgb(d3.hsl((i+a)%360,.63,.58)));
function txt(m,x,y,n=14,col=white,align='center'){c.save();c.textAlign=align;c.textBaseline='middle';c.font='bold '+n+'px sans-serif';c.fillStyle=col;c.fillText(m,x,y);c.restore()}
function line(x,y,u,v,col,l=1){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=l;c.stroke()}
function pin(i,name){c.fillStyle=bg;c.beginPath();c.arc(X(i),Y(i),13,0,TAU);c.fill();c.strokeStyle=name==='A'?'#ffdc85':'white';c.lineWidth=2;c.stroke();txt(name,X(i),Y(i),14,c.strokeStyle)}
function shade(i,angle=315,amp=1.5){let u=U[i]*amp,v=V[i]*amp;return .52+.73*(.48-.8*u*sin(angle*deg)+.8*v*cos(angle*deg))/sqrt(1+u*u+v*v)}
function status(m,legend){if(live){$('geoScale').hidden=[122,126,127,129,130,131].includes(id)||(id===124&&!!rc.length);$('geoScale').style.background='linear-gradient(90deg,'+stops.join(',')+')';$('geoMetric').textContent=m;$('geoLegend').textContent=legend;$('elev').textContent='A '+Math.round(Z[A])+' m　B '+Math.round(Z[B])+' m'}}
function distance(i,j){return Math.hypot(xx(i)-xx(j),yy(i)-yy(j))*cell}
function sample(i,j){
 let dx=xx(j)-xx(i),dy=yy(j)-yy(i),n=max(1,abs(dx),abs(dy));
 return seq(n+1).map(k=>Math.round(xx(i)+dx*k/n)+w*Math.round(yy(i)+dy*k/n))
}
function visible(i,eye,target){let dx=xx(i)-xx(A),dy=yy(i)-yy(A),n=max(abs(dx),abs(dy)),z=Z[A]+eye,s=(Z[i]+target-z)/max(n,1);
for(let k=1;k<n;k++)if(Z[Math.round(xx(A)+dx*k/n)+w*Math.round(yy(A)+dy*k/n)]>z+k*s)return false;return true}
function contours(F,values,col,thick){
 c.save();c.beginPath();c.rect(0,0,W,H);c.clip();let path=d3.geoPath(d3.geoIdentity().scale(4),c);
 for(let f of d3.contours().size([w,h]).thresholds(values)(F)){c.beginPath();path(f);c.strokeStyle=col;c.lineWidth=thick;c.stroke()}c.restore()
}
let rot=a,[A,B]=pins;
function panorama(){
 c.fillStyle='#0b1421';c.fillRect(0,0,W,H);let g=c.createLinearGradient(0,0,0,380);g.addColorStop(0,rc[0]??'#090e1d');g.addColorStop(1,pal[2]);c.fillStyle=g;c.fillRect(0,0,900,540);
 let horizon=325;
 function interp(x,y){
 let X=floor(x),Y=floor(y),i=Y*w+X,u=x-X,v=y-Y;
 return (Z[i]*(1-u)+Z[i+1]*u)*(1-v)+(Z[i+w]*(1-u)+Z[i+w+1]*u)*v
 }
 for(let l=253;l>=1;l-=2){c.beginPath();c.moveTo(0,540);for(let j=0;j<=900;j+=2){let t=(rot-180+j*.4)*deg,x=xx(A)+sin(t)*l,y=yy(A)-cos(t)*l;
 let y0=x<0||y<0||x>=w-1||y>=h-1?542:horizon-atanHeight(interp(x,y)-Z[A]-b,l);
 c.lineTo(j,y0)}
 c.lineTo(W,H);c.closePath();c.fillStyle=color(.04+.98*(l/230)**.68);c.fill()}
 function atanHeight(z,l){return 150*d*Math.atan2(z,l*cell)}
 c.fillStyle='#0a1120d9';c.fillRect(0,0,W,46);for(let j=0;j<360;j+=15){let x=((j-rot+540)%360)*2.5;line(x,34,x,46,white);if(j%45===0)txt(['北','北東','東','南東','南','南西','西','北西'][j/45],x,18)}
 line(450,46,450,520,'#ffffff50');let angle=(Math.atan2(xx(B)-xx(A),yy(A)-yy(B))/deg+360)%360;let x=((angle-rot+540)%360)*2.5;
 if(A!==B)txt('▼ B',clamp(x,24,876),69,15,'#fff1ac');status('正面 '+(Math.round(rot)%360)+'°　·　Bの方位 '+(A===B?'なし':Math.round(angle)+'°'),'上の目盛りは方位。Bの印は方向のみ。')
}
function render(){
 if(id===131){panorama();return}
 let buf=layer(),g=buf.getContext('2d');buf.width=w;buf.height=h;let im=g.createImageData(w,h),D=im.data,count=0,sl=0,pathCost,mean,values,seenB;
 if(id===123){let F=new Float64Array((w+1)*(h+1)),L=w+1;for(let j=1;j<=h;j++)for(let i=1;i<=w;i++){let k=j*L+i;F[k]=Z[(j-1)*w+i-1]+F[k-L]+F[k-1]-F[k-L-1]}
 mean=i=>{let x=xx(i),y=yy(i),l=max(0,x-a),r=min(w,x+a+1),u=max(0,y-a),v=min(h,y+a+1);return (F[v*L+r]-F[u*L+r]-F[v*L+l]+F[u*L+l])/((r-l)*(v-u))}}
 if(id===128||id===129)pathCost=travel(A,a,b);
 let maxT=id===128?d3.max(pathCost.D):0;
 function basin(i){let j=outlet[i],x=xx(j),y=yy(j);return floor((y===0?x:x===w-1?w+y:y===h-1?2*w+h-x:2*(w+h)-y)/a)}
 for(let i=0;i<N;i++){
 let z=Z[i]/1200,S=shade(i),q=color(.06+.94*z),f=S;
 if(id===120)f=shade(i,a,b);
 if(id===121||id===122){let [u,v]=grad(i,id===121?b:d),angle=Math.atan(Math.hypot(u,v))/deg;
 if(id===121){q=color(.05+.95*angle/a);f=1+d*(S-1);if(i===A)sl=angle}
 else{let t=(Math.atan2(-u,v)/deg+360)%360;q=angle<b?{r:65,g:72,b:84}:wheel[floor(t)];f=.68+.3*S;if(i===A)sl=angle<b?'平地':Math.round(t)+'°'}}
 if(id===123){let delta=Z[i]-mean(i);q=color(.5+.5*delta/b);f=1+d*(S-1);if(i===A)sl=delta}
 if(id===124){if((b?fill[i]:Z[i])<=a){q=paints[0]??color(.48-.39*clamp((a-Z[i])*d/500));f=.95;count++}else q=paints[1]??color(.64+.36*z)}
 if(id===125){f*=d;q=color(.25+.56*z)}
 if(id===126){let j=basin(i);q=paints[+(j!==basin(A))]??color(.15+.83*((j*.618034)%1));f=1+d*(S-1);if((i%w&&basin(i-1)!==j)||(i>=w&&basin(i-w)!==j))f*=1-b;if(j===basin(A))count++}
 if(id===127){let ok=visible(i,a,b);if(ok)count++;if(i===B)seenB=ok;f=ok?.83+S*.28:d*S;q=paints[+ok]??(ok?color(.53+.47*z):color(.13+.42*z))}
 if(id===128){q=color(.98-.86*floor(pathCost.D[i]/d)/max(1,Math.ceil(maxT/d)));f=.65+.35*S}
 if(id===129){q=color(.15+.74*((1-d)*z+d*min(1,Math.hypot(U[i],V[i])*2)));f=.33+.54*S}
 D[i*4]=q.r*f;D[i*4+1]=q.g*f;D[i*4+2]=q.b*f;D[i*4+3]=255}
 g.putImageData(im,0,0);c.drawImage(buf,0,0,W,H);
 let legend='',metric='';
 if(id===120){contours(Z,seq(d,1200,d),'#08132280',.88);metric='標高差 '+abs(Math.round(Z[A])-Math.round(Z[B]))+' m';legend='低地 → 高地　0〜1,200 m'}
 if(id===121){metric='Aの傾斜 '+sl.toFixed(1)+'°';legend='緩い → 急　0〜'+a+'°以上'}
 if(id===122){for(let i=0;i<360;i++){let h=i*deg;line(818+28*sin(h),77-28*cos(h),818+48*sin(h),77-48*cos(h),wheel[i],2)}txt('北',818,17);txt('東',882,77);txt('南',818,139);txt('西',754,77);metric='Aの斜面 '+sl;legend='灰色は平地。北を0°として時計回り。'}
 if(id===123){metric='Aの周辺平均との差 '+Math.round(sl)+' m';legend='谷 → 尾根　比較半径 '+a*40+' m'}
 if(id===124){metric='水域 '+(100*count/N).toFixed(1)+' %';legend=rc.length?'水域と陸地の境界は設定した水位。':'暗い水域ほど深く、明るい陸地ほど高い。'}
 if(id===125){c.lineCap='round';for(let i=0;i<N;i++){let j=down[i];if(acc[i]>=a&&j>=0)line(X(i),Y(i),X(j),Y(j),rc[1]??color(.57+.4*min(1,acc[i]/1200)),b*(1+Math.log(acc[i]/a)*.48))}c.lineCap='butt';metric='Aの集水面積 '+(acc[A]*.0016).toFixed(3)+' km²';legend='太い線ほど上流の面積が大きい。'}
 if(id===126){let i=A;while(down[i]>=0){let j=down[i];line(X(i),Y(i),X(j),Y(j),white,3);i=j}metric='Aと同じ出口区間 '+(count*.0016).toFixed(2)+' km²';legend='色は出口の区間。白線はAからの流路。'}
 if(id===127||id===130){let ok=id===127?seenB:visible(B,a,b);metric='A → B　'+(ok?'見通せる':'地形が遮る');if(id===127)legend='可視領域は全体の '+(100*count/N).toFixed(1)+' %';else legend='横距離 '+(distance(A,B)/1000).toFixed(2)+' km';c.setLineDash([6,5]);line(X(A),Y(A),X(B),Y(B),id===130?rc[1]??white:white,2);c.setLineDash([])}
 if(id===128||id===129){metric='A → B　'+pathCost.D[B].toFixed(1)+' 分';
 if(id===128){if(maxT/d<180)contours(pathCost.D,seq(d,maxT,d),'#05162c80',.9);legend=rc.length?'Aからの所要時間。':'明るい場所ほどAから短時間で到達。'}
 else{c.setLineDash([7,5]);line(X(A),Y(A),X(B),Y(B),'#ffdc85',2);c.setLineDash([]);let i=B,L=0;c.beginPath();c.moveTo(X(i),Y(i));while(i!==A){let j=pathCost.P[i];L+=distance(i,j);i=j;c.lineTo(X(i),Y(i))}c.lineWidth=6;c.strokeStyle=bg;c.stroke();c.lineWidth=2.7;c.strokeStyle=rc[1]??white;c.stroke();legend='経路 '+(L/1000).toFixed(2)+' km　直線 '+(distance(A,B)/1000).toFixed(2)+' km'}}
 if(id!==130&&id!==122){c.fillStyle='#070d1bd9';c.fillRect(14,14,140,34);line(27,34,127,34,white,2);txt('1 km',77,25,11)}
 pin(A,'A');pin(B,'B');
 if(id===130){
 let P=sample(A,B),top=max(d3.max(P,i=>Z[i]),Z[A]+a,Z[B]+b),bottom=d3.min(P,i=>Z[i]),range=max(1,top-bottom),Y0=z=>498-158*(z-bottom)/range*(.52+.16*d),x=i=>48+804*i/(P.length-1);
 let snap=layer();snap.getContext('2d').drawImage(c.canvas,0,0);c.fillStyle=bg;c.fillRect(0,0,W,H);c.drawImage(snap,210,4,480,288);
 let pt=(j,name)=>{let x=210+X(j)*480/W,y=4+Y(j)*288/H;c.fillStyle=bg;c.beginPath();c.arc(x,y,11,0,TAU);c.fill();txt(name,x,y,13)};pt(A,'A');pt(B,'B');
 line(40,303,860,303,gridColor);let y0=Z[A]+a,y1=Z[B]+b;
 for(let j=0;j<P.length-1;j++){let y=Y0(Z[P[j]]),x0=x(j),x1=x(j+1);c.beginPath();c.moveTo(x0,500);c.lineTo(x0,y);c.lineTo(x1,Y0(Z[P[j+1]]));c.lineTo(x1,500);c.fillStyle=Z[P[j]]>y0+(y1-y0)*j/(P.length-1)?'#ef6965':color(.24+Z[P[j]]/1600);c.fill()}
 line(48,Y0(y0),852,Y0(y1),rc[1]??white,2);txt('A  '+Math.round(Z[A])+' m',48,518,14,white,'left');txt('B  '+Math.round(Z[B])+' m',852,518,14,white,'right');txt(legend,450,518)
 }
 status(metric,legend)
}
const gridColor='#343f51';
let needs=true;
function touch(x,y){if(id===131){rot=(a+360*(x/900-.5)+360)%360;needs=true;return}
if(id===130){if(x<210||x>=690||y<4||y>=292)return;x=(x-210)*900/480;y=(y-4)*540/288}
pins[pointMode]=floor(clamp(x/4,0,w-1))+w*floor(clamp(y/4,0,h-1));needs=true}
function advance(){if(needs){[A,B]=pins;render();needs=false}}
return {advance,touch,release:()=>{}}
}

let townSeed=42,town,cityPins=[107,112],bridgeRow=5,bridgeOn=false;
const townRows=[2,3,4,5,6,7,9,10];
function generateTown(seed){
if(town?.seed===seed)return town;
let z=seed,rand=()=>((z=Math.imul(z,1664525)+1013904223>>>0)/4294967296),range=d3.range,pts=[],roads=[],lots=[],N=240;
function bend(y){return 30*sin(y*.012+.38)+13*cos(y*.021)}
let xs=range(20).map(i=>59+ i*37+(i>=10?82:0)+rand()*6),ys=range(12).map(j=>30+j*43+rand()*6);
for(let j=0;j<12;j++)for(let i=0;i<20;i++){
let y=ys[j]+8*sin(i*.55)+rand()*6,x=xs[i]+bend(y)+rand()*6;
pts.push({x,y})}
let dist=(i,j)=>Math.hypot(pts[i].x-pts[j].x,pts[i].y-pts[j].y)*2.5;
function edge(i,j){return {i,j,l:dist(i,j),axis:j-i===1?0:1,major:j-i===1?[1,5,8,11].includes(floor(i/20)):[3,7,9,10,12,16].includes(i%20)}}
for(let i=0;i<N;i++){
let x=i%20,y=floor(i/20);
if(x<19&&(x!==9?([1,5,8,11].includes(y)||rand()>.13):[1,8,11].includes(y)))roads.push(edge(i,i+1));
if(y<11)roads.push(edge(i,i+20));
if(x===19||x===9||y===11)continue;
let P=[pts[i],pts[i+1],pts[i+21],pts[i+20]],q=rand(),zone=q<.095?3:(abs(x-6)+abs(y-5)<4||abs(x-14)+abs(y-7)<3)?2:(y===1||y===5||y===8||q<.27)?1:0,buildings=[];
function uv(u,v){return {x:(1-v)*((1-u)*P[0].x+u*P[1].x)+v*((1-u)*P[3].x+u*P[2].x),y:(1-v)*((1-u)*P[0].y+u*P[1].y)+v*((1-u)*P[3].y+u*P[2].y)}}
let nx=zone===2?2:2+floor(rand()*2),ny=zone===0?3:2;
if(zone!==3)for(let m=0;m<nx;m++)for(let n=0;n<ny;n++){
if(rand()<.12)continue;let x0=.1+.8*m/nx,y0=.1+.8*n/ny,X=x0+(.53+rand()*.2)/nx,Y=y0+(.55+rand()*.2)/ny;
buildings.push({P:[uv(x0,y0),uv(X,y0),uv(X,Y),uv(x0,Y)],height:1+floor(rand()*[4,8,24][zone]),light:rand(),center:uv((x0+X)/2,(y0+Y)/2)})}
lots.push({P,zone,buildings})}
let cache=new Map();
function graph(row){
if(cache.has(row))return cache.get(row);
let E=roads.slice();if(row>=0)E.push(edge(20*row+9,20*row+10));
let adj=range(N).map(()=>[]),use=new Float64Array(E.length);
E.forEach(({i,j},n)=>{adj[i].push([j,n]);adj[j].push([i,n])});
let D=[],paths=[],means=[];
for(let source=0;source<N;source++){
let L=new Float64Array(N).fill(Infinity),prev=new Int32Array(N).fill(-1),via=new Int32Array(N).fill(-1),used=new Uint8Array(N),order=[],flow=new Int32Array(N);L[source]=0;
for(let k=0;k<N;k++){let i=-1,m=Infinity;for(let j=0;j<N;j++)if(!used[j]&&L[j]<m){m=L[j];i=j}
if(i<0)throw Error('disconnected');
used[i]=1;order.push(i);flow[i]=+(i>source);
for(let [j,h] of adj[i])if(L[j]>m+E[h].l){L[j]=m+E[h].l;prev[j]=i;via[j]=h}}
for(let k=N-1;k>0;k--){let i=order[k];use[via[i]]+=flow[i];flow[prev[i]]+=flow[i]}
D.push(L);paths.push(prev);means.push(d3.sum(L)/(N-1))}
function path(A,B){let P=[B];while(B!==A){B=paths[A][B];P.push(B)}return P.reverse()}
function turns(A,B,penalty){
let L=new Float64Array(2*N).fill(Infinity),prev=new Int32Array(2*N).fill(-1),seen=new Uint8Array(2*N);
L[2*A]=L[2*A+1]=0;
for(let n=0;n<N*2;n++){
let u=-1,m=Infinity;for(let j=0;j<2*N;j++)if(!seen[j]&&L[j]<m){m=L[j];u=j}
if(u<0)break;if((u>>1)===B){let P=[];while(u>=0){P.push(u>>1);u=prev[u]}return P.reverse()}
seen[u]=1;for(let [v,k] of adj[u>>1]){let arc=E[k],j=2*v+arc.axis,h=m+arc.l+((u%2===arc.axis)?0:penalty);if(h<L[j]){prev[j]=u;L[j]=h}}}}
let value={E,D,path,turns,means,use};cache.set(row,value);return value}
return town={seed,pts,lots,dist,graph,bend}
}
function drawTown(id,st,c){
const rc=st.roles??[];
const {pts,lots,dist,graph,bend}=generateTown(townSeed),[a,b,d]=st.v,live=c===ctx,pal=palettes[st.color],white='#fff8e8',water='#12394d',scale=d3.interpolateRgbBasis(id>=136&&id<=142&&rc[1]?pal.map(q=>d3.interpolateRgb(q,rc[1])(.75)):pal),range=d3.range,N=240,all=range(N);
let drawn=pts,needs=true;
function stroke(P,col,w=1,alpha=1){if(!P.length)return;c.save();c.globalAlpha=alpha;c.beginPath();c.lineJoin=c.lineCap='round';for(let q of P)c.lineTo(q.x,q.y);c.strokeStyle=col;c.lineWidth=w;c.stroke();c.restore()}
function poly(P,col,alpha=1){c.save();c.globalAlpha=alpha;c.fillStyle=col;c.beginPath();for(let q of P)c.lineTo(q.x,q.y);c.closePath();c.fill();c.restore()}
function dot(q,l,col){c.beginPath();c.arc(q.x,q.y,l,0,TAU);c.fillStyle=col;c.fill()}
function label(x,y,m,col=white,size=13){c.save();c.textAlign='center';c.textBaseline='middle';c.font='bold '+size+'px sans-serif';c.fillStyle=col;c.fillText(m,x,y);c.restore()}
function pin(q,m){dot(q,14,bg);dot(q,12,m==='A'?'#ffd683':'#fffbeb');dot(q,10,bg);label(q.x,q.y,m)}
function dashed(P,col){c.save();c.setLineDash([6,5]);stroke(P,col,2);c.restore()}
function glow(q,col,l){let f=c.createRadialGradient(q.x,q.y,0,q.x,q.y,l);f.addColorStop(0,col);f.addColorStop(1,'#00000000');dot(q,l,f)}
function quant(v){let m=d3.min(v),M=d3.max(v);return x=>(x-m)/(M-m||1)}
function render(){
let [A,B]=cityPins,G=graph(bridgeOn?bridgeRow:-1),{E,D,use,path,means}=G,metric='',info='',DD=D[A][B],straight=dist(A,B),base=path(A,B),row=bridgeRow*20+9;
let palette=['#558db8','#f3aa4d','#b181df','#69bf94'].map((v,j)=>rc[j]??v);
c.save();c.fillStyle=id===133?rc[0]??(a?bg:'#ede9db'):id===134?rc[0]??'#d6d1bf':id===143?rc[0]??bg:bg;c.fillRect(0,0,W,H);
if(id!==143){
let left=[],right=[];for(let y=0;y<=544;y+=4){left.push({x:412+bend(y),y});right.push({x:499+bend(y),y})}
poly(left.concat(right.slice().reverse()),id===132?rc[0]??'#0e2139':id===133?rc[2]??water:water);stroke(left,'#407e92',1,.65);stroke(right,'#407e92',1,.65);
if(id===132){for(let j=1;j<537;j+=3){let x=449+bend(j);stroke([{x:x+sin(j*37)*31,y:j},{x:x+sin(j*37)*31+5+13*abs(cos(j*9)),y:j}],'#64b6ca',.9,.19)}}
for(let {P,zone,buildings} of lots){
if(id===135)poly(P,palette[zone],!a||a===zone+1?.94:.14);
if(id===132)poly(P,zone===3?'#103535':'#141d2d');
if(id>=136)poly(P,rc[0]??'#1a2432',.6);
if(id===134)continue;
for(let q of buildings){
if(id===132){poly(q.P,rc[1]??'#253248');let v=[.22+.68*exp(-(((a-20)/4)**2)),.16+.8*exp(-(((a-17)/6)**2)),.11+.86*exp(-(((a-13)/5)**2))][zone];
if(q.light<b*v){let col=zone===2?rc[2]??'#8bdefb':rc[3]??pal[2+ +(q.light<.22)];glow(q.center,col,5+q.height*.32);dot(q.center,1.2,col);stroke(q.P.slice(0,2),col,1.2,.84)}}
else if(id===133){poly(q.P.map(p=>({x:q.center.x+(p.x-q.center.x)*b,y:q.center.y+(p.y-q.center.y)*b})),rc[1]??(a?white:'#14212a'))}
else poly(q.P,id===135?bg:'#415165',id===135?d*(a&&a!==zone+1?.3:1):.24)
}}
if(id===134){
let buildings=lots.flatMap(q=>q.buildings);
for(let q of buildings){let l=q.height*3/2.5/Math.tan(b*radMap),dx=-sin(a*radMap)*l,dy=cos(a*radMap)*l;let P=q.P.map(v=>[v.x,v.y]);poly(d3.polygonHull(P.concat(P.map(([x,y])=>[x+dx,y+dy]))).map(([x,y])=>({x,y})),rc[1]??'#18263a',d)}
for(let q of buildings){poly(q.P,rc[2]??scale(.45+.54*q.height/24));stroke(q.P,white,.6,.65)}}
for(let {i,j,major} of E){
let P=[pts[i],pts[j]],cross=i%20===9&&j===i+1;
if(id===133&&!d&&!cross)continue;
if(cross)stroke(P,bg,9);
if(id===132){
let col=major?rc[4]??'#ffb85e':'#6e96be';stroke(P,col,major?5:3,d*.17);stroke(P,col,major?1.8:.8,d*.95);
if(major&&d>0){c.save();c.globalAlpha=d;glow(pts[i],rc[4]??'#ffb458',8);dot(pts[i],1.6,white);c.restore()}
}else stroke(P,id===133?(a?'#687a8a':'#989382'):id===134?'#faf3de':id===135?bg:'#61768e',id===135?d:cross?3:major?2.5:1.2,id===136?d:.8)
}
}
if(id===132){
let lit=0;for(let {zone,buildings} of lots)for(let q of buildings){let v=[.22+.68*exp(-(((a-20)/4)**2)),.16+.8*exp(-(((a-17)/6)**2)),.11+.86*exp(-(((a-13)/5)**2))][zone];lit+=+(q.light<b*v)}
metric=num(a)+' 時　·　点灯 '+lit+' 棟';info='青い窓は業務、暖色は住宅と商業。'
}else if(id===133){
let V=d3.sum(lots,L=>d3.sum(L.buildings,q=>abs(d3.polygonArea(q.P.map(p=>[p.x,p.y])))))*b*b;metric='建物の描画面積 '+(100*V/(W*H)).toFixed(1)+' %';info='水面を含む画面全体に対する割合。'
}else if(id===134){metric='10階建ての影 '+(30/Math.tan(b*radMap)).toFixed(1)+' m';info='地図の上が北、方位は北から時計回り。'}
else if(id===135){
metric=lots.length+' 街区';info='1 住宅　2 商業　3 業務　4 公園';
for(let j=0;j<4;j++){let x=163+190*j;c.fillStyle=bg;c.fillRect(x-74,497,148,30);dot({x:x-56,y:512},6,palette[j]);label(x+10,512,(j+1)+' '+['住宅','商業','業務','公園'][j]+'  '+lots.filter(l=>l.zone===j).length)}
}else if(id===136){
let f=quant(means);all.forEach(i=>{let v=(1-f(means[i]))**b;dot(pts[i],(2+7*v)*a,scale(v))});metric='Aから平均 '+Math.round(means[A])+' m';info='Bから平均 '+Math.round(means[B])+' m'
}else if(id===137){
let P=G.turns(A,B,a),L=0,T=0;for(let j=1;j<P.length;j++){L+=dist(P[j],P[j-1]);if(j>1&&abs(P[j]-P[j-1])!==abs(P[j-1]-P[j-2]))T++}
if(d)dashed(base.map(i=>pts[i]),'#ffbe51');stroke(P.map(i=>pts[i]),pal[1],b+4);stroke(P.map(i=>pts[i]),rc[1]??white,b);metric=Math.round(L)+' m　·　曲がり角 '+T+' 回';info='距離優先 '+Math.round(DD)+' m　／　負担込み '+Math.round(L+T*a)+' m相当'
}else if(id===138){
let M=d3.max(use);E.forEach(({i,j},n)=>{let x=use[n]/M;if(x*100<d)return;let v=x**b;stroke([pts[i],pts[j]],scale(v),.8+v*a)});
metric='最多 '+M.toLocaleString()+' 組が通過';info='全28,680組。表示下限は最多通過数に対する割合。'
}else if(id===139){
let sites=[44,194,146,77,105,212].slice(0,a),changed=0;
all.forEach(i=>{let l=d3.leastIndex(sites,j=>D[i][j]),r=d3.leastIndex(sites,j=>dist(i,j));changed+=+(l!==r);dot(pts[i],d,scale((b?r:l)/(a-1)))});
for(let j of sites){c.fillStyle=white;c.fillRect(pts[j].x-8,pts[j].y-8,16,16);c.fillStyle=bg;c.fillRect(pts[j].x-4,pts[j].y-4,8,8)}
metric='判定が異なる交差点 '+changed+' / 240';info='色は最寄り施設。白い四角は施設の位置。'
}else if(id===140){
all.forEach(i=>{let q=i===A?1:D[A][i]/dist(A,i);dot(pts[i],b,scale(min(1,(q-1)/(a-1))))});if(d){dashed([pts[A],pts[B]],'#ffb969');stroke(base.map(i=>pts[i]),white,3)}
metric=straight?'A → B　迂回率 '+(DD/straight).toFixed(2)+' 倍':'AとBは同じ地点';info='直線 '+Math.round(straight)+' m　道路 '+Math.round(DD)+' m'
}else if(id===141){
let R=a*b*1000/60;for(let {i,j,l} of E)for(let [u,v] of [[i,j],[j,i]])if(D[A][u]<R){let f=min(1,(R-D[A][u])/l);stroke([pts[u],{x:pts[u].x+f*(pts[v].x-pts[u].x),y:pts[u].y+f*(pts[v].y-pts[u].y)}],scale(1-.77*D[A][u]/R),4)}
if(d){c.setLineDash([6,6]);c.strokeStyle=white;c.lineWidth=1.5;c.beginPath();c.arc(pts[A].x,pts[A].y,R/2.5,0,TAU);c.stroke();c.setLineDash([])}
metric='徒歩圏 '+D[A].filter(l=>l<=R).length+' / 240 地点';info='Bまで '+(DD*.06/b).toFixed(1)+' 分　·　距離上限 '+Math.round(R)+' m'
}else if(id===142){
let old=graph(-1),next=graph(bridgeRow),V=all.map(i=>max(0,a?old.means[i]-next.means[i]:old.D[A][i]-next.D[A][i])),M=d3.max(V)||1;
all.forEach(i=>{let f=(V[i]/M)**d;dot(pts[i],(1.8+7*f)*b,scale(f))});let total=d3.sum(old.means,(v,i)=>v-next.means[i])/N;
metric='全組の平均短縮 '+total.toFixed(1)+' m';info='A → B の短縮 '+Math.round(old.D[A][B]-next.D[A][B])+' m　·　最大短縮 '+M.toFixed(1)+' m'
}else if(id===143){
let V=all.map(i=>{let l=dist(A,i),f=l?1+a*(D[A][i]/l-1):0;return {x:(pts[i].x-pts[A].x)*f,y:(pts[i].y-pts[A].y)*f}});
let s=min(395/max(...V.map(q=>abs(q.x))),219/max(...V.map(q=>abs(q.y))));
drawn=V.map(q=>({x:450+s*q.x,y:270+s*q.y}));let R=b/2.5*s;
for(let l=R;l<505;l+=R){c.beginPath();c.strokeStyle='#2d3946';c.lineWidth=1;c.arc(450,270,l,0,TAU);c.stroke()}
for(let {i,j} of E)stroke([drawn[i],drawn[j]],rc[1]??'#56667a',1.4);
all.forEach(i=>dot(drawn[i],d,scale(D[A][i]/d3.max(D[A]))));stroke(base.map(i=>drawn[i]),white,2.7);
metric='Bの表示半径 '+Math.round(straight*(1-a)+DD*a)+' m';info='同心円は '+b+' m 間隔。直線 '+Math.round(straight)+' m　道路 '+Math.round(DD)+' m'
}
if(id!==143){
let pair=[pts[row],pts[row+1]];if(bridgeOn){stroke(pair,bg,8);stroke(pair,'#80ffcb',4)}else dashed(pair,'#80ffcb');
if(id===142||id===140||id===137)if(base.includes(row)&&base.includes(row+1)&&bridgeOn&&id!==137&&(id!==140||d))stroke(pair,white,1.4)
}
pin(drawn[A],A===B?'AB':'A');if(A!==B)pin(drawn[B],'B');
c.restore();
if(live){bridgeTable();$('geoMetric').textContent=metric;$('elev').textContent=info;$('geoLegend').textContent='A → B　道路 '+Math.round(DD)+' m　·　'+(bridgeOn?'4橋':'3橋');$('geoScale').hidden=true}
}
function touch(x,y){cityPins[pointMode]=d3.leastIndex(drawn,q=>(q.x-x)**2+(q.y-y)**2);needs=true}
function advance(){if(needs){render();needs=false}}
return {touch,advance,release:()=>{}}
}

let wordsA='余白',wordsB='記憶',typeFace=0,plainType=false,glyphCache=new Map();
const typeFonts=['"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans CJK JP",sans-serif','"Hiragino Mincho ProN","Yu Mincho","Noto Serif CJK JP",serif','"Courier New","Noto Sans Mono CJK JP",monospace'];
function glyphData(str){
let key=typeFace+':'+str;
if(glyphCache.has(key))return glyphCache.get(key);
let mask=layer(),g=mask.getContext('2d'),font=typeFonts[typeFace];
g.font='bold 310px '+font;let m=g.measureText(str),size=min(330,310*760/max(1,m.width),310*312/max(1,m.actualBoundingBoxAscent+m.actualBoundingBoxDescent));
g.font='bold '+size+'px '+font;m=g.measureText(str);
g.fillStyle='#fff';g.fillText(str,450-(m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2,270+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);
let tile=document.createElement('canvas');tile.width=450;tile.height=270;let h=tile.getContext('2d');h.drawImage(mask,0,0,450,270);
let w=450,n=450*270,alpha=h.getImageData(0,0,450,270).data,v=new Float32Array(n),dist=new Float32Array(n);
for(let i=0;i<n;i++){v[i]=alpha[4*i+3]/255;dist[i]=1e4}
for(let i=w;i<n-w;i++){let inside=v[i]>.5;if([i-w,i+w,i-1,i+1].some(j=>(v[j]>.5)!==inside))dist[i]=abs(v[i]-.5)}
for(let i=w+1;i<n-w-1;i++)dist[i]=min(dist[i],dist[i-w]+1,dist[i-1]+1,dist[i-w-1]+1.414,dist[i-w+1]+1.414);
for(let i=n-w-2;i>w;i--)dist[i]=min(dist[i],dist[i+w]+1,dist[i+1]+1,dist[i+w-1]+1.414,dist[i+w+1]+1.414);
for(let i=0;i<n;i++)dist[i]*=v[i]>.5?-2:2;
let outline=new Path2D();d3.geoPath(d3.geoIdentity().scale(2),outline)(d3.contours().size([450,270]).contour(v,.5));
let data={mask,outline,dist};glyphCache.set(key,data);return data
}
function typeScene(id,st,c){
const {mask,outline,dist}=glyphData(wordsA),[a,b,d,e]=st.v,pal=palettes[st.color],colors=d3.interpolateRgbBasis(pal),white='#fff9eb',live=c===ctx,phase=(st.seed-42)*.731;
let t=0,drag=null;
function tint(image,col){let buf=layer(),g=buf.getContext('2d');g.drawImage(image,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,W,H);return buf}
let grad=c.createLinearGradient(74,110,827,433);pal.forEach((q,i)=>grad.addColorStop(i/3,q));
let main=tint(mask,grad),alt=[153,158,160,161,162,166,167].includes(id)?tint(glyphData(wordsB).mask,pal[3]):null;
function stroke(width,col){c.strokeStyle=col;c.lineWidth=width;c.lineJoin='round';c.stroke(outline)}
let map,im,px,lookup;
if(id===144||id===149){map=document.createElement('canvas');map.width=450;map.height=270;let g=map.getContext('2d');im=g.createImageData(450,270);px=new Uint32Array(im.data.buffer);lookup=d3.range(256).map(i=>{let q=d3.rgb(d3.interpolateRgbBasis([bg,...pal])(i/255));return (255<<24)+(q.b<<16)+(q.g<<8)+q.r})}
let plates=id===152?[pal[0],pal[1],pal[2]].map(q=>tint(mask,q)):null;
let sourceBytes=id===150?new Uint32Array(main.getContext('2d').getImageData(0,0,W,H).data.buffer):null;
let neon;
if(id===147){neon=layer();let g=neon.getContext('2d');g.lineJoin='round';g.strokeStyle=pal[2];g.shadowColor=pal[1];for(let k of [1,.5,.2]){g.lineWidth=a*(1+k);g.shadowBlur=b*k;g.stroke(outline)}}
if(id>=168){
 const plate=layer(),g=plate.getContext('2d'),paper=[241,232,209],ink=[26,29,42],rgb=q=>{let v=d3.rgb(q);return [v.r,v.g,v.b]},sw=pal.map(rgb),lut=d3.range(256).map(i=>rgb(colors(i/255))),mix=(p,q,v)=>[p[0]+(q[0]-p[0])*v,p[1]+(q[1]-p[1])*v,p[2]+(q[2]-p[2])*v];
 const rc=st.roles??[],stock=rc[0]&&rgb(rc[0]),pigment=rc[1]&&rgb(rc[1]);
 const img=g.createImageData(W,H),px=img.data,angle=(id===173?a:d)*TAU/360,C=cos(angle),S=sin(angle),seed=st.seed*.217,noise=new Float32Array(65536);
 for(let i=0;i<65536;i++)noise[i]=rnd(i,1);
 const R=(x,y)=>noise[(Math.imul(floor(x),397)+Math.imul(floor(y),7901))&65535],D=(x,y)=>dist[max(0,min(269,y>>1))*450+max(0,min(449,x>>1))],tintAt=v=>lut[floor(limit(v)*255)];
 const dark=mix(ink,sw[0],.56),light=mix(paper,sw[2],.14),dx=cos(a*TAU/360),dy=sin(a*TAU/360);
 for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i+=4){
 let v=D(x,y),r=R(x,y),grain=(r-.5)*19+(R(x/3,y/3)-.5)*7,q=paper;
 if(id===168){
 let n=.46*R(x/b,y/b)+.54*r;
 if(v<d+3*(r-.5)&&n<a/100+(abs(v)<3?.2:0))q=mix(sw[1],sw[0],n*.6);
 }else if(id===169){
 let X=x-295-60*cos(seed),Y=y-250,wood=y+7*sin(x/79+seed)+b*Math.exp(-(X*X+4*Y*Y)/16000)*sin(Y/24);
 let w=sin(wood*TAU/a+R(x/40,y)*.45);
 if(v<r*4-2&&w<cos(d*.0314))q=mix(dark,sw[1],.38+.3*w+.24*R(x/60,y));
 }else if(id===170){
 if(v<0){let k=x*TAU/d+seed;q=(abs(sin((y+b*sin(k+y*.016))*Math.PI/a))<.34||abs(sin((y-b*sin(k*1.07))*Math.PI/a))<.28||v>-3)?dark:light}
 }else if(id===171){
 let u=D(x-C*a*.6,y-S*a*.6)/a;
 q=mix(stock??paper,pigment??mix(dark,sw[0],.45),limit(.5+u*.52+.08*r)*b/100);grain*=1.55
 }else if(id===172){
 q=dark;if(v<0){let z=(x*dx+y*dy)/b*TAU+seed,shine=.5+.32*cos(z)+.16*cos(2*z+.4)+.1*sin(z*4);q=tintAt(.2+.8*shine);grain+=(R(0,y)-.5)*d+(r-.5)*d*.7}
 }else if(id===173){
 q=stock??light;let slope=(D(x+C*2,y+S*2)-D(x-C*2,y-S*2))*.25;
 const relief=d*slope*Math.exp(-v*v/(b*b))*.99;
 if(pigment&&relief<0)q=mix(q,pigment,limit(-relief/80));else grain+=relief;
 }else if(id===174){
 q=light;if(v<0){q=dark;for(let l=1;l<=a;l++){let f=D(x-C*l*b,y-S*l*b);if(f>=0){q=mix(tintAt(1-l/a),ink,.42*(1-limit(f/b)));break}}}
 }else if(id===175){
 let gap=abs((x+y*.18)%a-a*.5)-b/2,f=max(v,-gap);
 if(f<0&&r>.025||d&&f>=0&&r<.48*Math.exp(-f*3/d))q=mix(dark,sw[1],.6*r)
 }else if(id===176){
 if(v<3*(r-.5)){let z=y*C-x*S+b*(.6*sin(x/17+seed)+.4*R(x/5,0)+.25*r)+1800,l=floor(z/a);q=z-l*a<2.8*r?[255,252,240]:tintAt(.05+.8*R(l,0))}
 }else if(id===177){
 q=v<0?mix(dark,sw[1],.36):dark;grain+=(x%4===0?10:-2)+(y%4===0?9:0);
 }else if(id===178){
 q=R(x/d,y/d)<limit(.55-v/(2*a))*b/100?sw[2]:dark
 }else if(id===179&&v<0){
 let X=x-310-50*sin(seed),Y=y-280,m=d*TAU/360+b*.075*Math.exp(-(X*X+Y*Y)/34000),w=X*cos(m)+Y*sin(m)+14*sin(x*.03+seed)+11*cos(y*.041);
 q=tintAt(.5+.49*sin(w*TAU/a+.75*sin(w*.115)))
 }
 // Keep the physical grain and local shading when replacing a pigment.
 if(rc.length&&id!==171&&id!==173){
  const ground=id===177||q===paper||q===light||((id===172||id===178)&&q===dark);
  if(ground&&stock)q=id===177&&v<0?mix(stock,sw[1],.36):stock;
  if(!ground&&pigment&&id!==177)q=mix(q,pigment,id===172||id===174||id===176||id===179?.64:.9);
 }
 px[i]=q[0]+grain;px[i+1]=q[1]+grain;px[i+2]=q[2]+grain;px[i+3]=255
 }
 g.putImageData(img,0,0);
 if(id===177){g.lineCap='round';g.lineJoin='round';g.setLineDash([a,b]);g.lineDashOffset=seed;g.strokeStyle='#090e18';g.lineWidth=d+2;g.stroke(outline);g.strokeStyle=rc[1]??pal[3];g.lineWidth=d;g.stroke(outline);g.setLineDash([.1,a+b-.1]);g.strokeStyle='#101524';g.lineWidth=d+1;g.stroke(outline)}
 function show(){c.save();if(live&&plainType){c.fillStyle=bg;c.fillRect(0,0,W,H);c.drawImage(mask,0,0)}else{c.drawImage(plate,0,0);if(drag){let {x,y}=drag;c.beginPath();c.arc(x,y,93,0,TAU);c.strokeStyle='#fff';c.lineWidth=6;c.stroke();c.strokeStyle='#182132';c.lineWidth=3;c.stroke();c.clip();c.imageSmoothingEnabled=false;c.drawImage(plate,x-x*e,y-y*e,W*e,H*e)}}c.restore()}
 show();return {advance:show,touch,release(){drag=null;show()}}
}
c=markEarlyScene(c,id,live||st.roles?.some(Boolean));
const role=c.mark??((n,v)=>v);
const cover=map&&c.field?.(450,270);
let grains=[],blend;
function rnd(x,y){let v=sin(x*71.73+y*119.7+st.seed*13.5)*43758.5;return v-floor(v)}
if(id===164)for(let y=0;y<H;y+=a)for(let x=0;x<W;x+=a)if(dist[floor(y/2)*450+floor(x/2)]<0)grains.push([x,y,rnd(x,y),rnd(y,x),colors(x/W)]);
if(id===167)blend=layer();
let micro;
if(id===155){micro=layer();let g=micro.getContext('2d'),text=wordsB+'　',f=typeFonts[typeFace];g.font='bold '+a+'px '+f;let width=max(1,g.measureText(text).width);let line=text.repeat(Math.ceil(1000/width)+1);g.fillStyle=grad;g.textBaseline='top';for(let j=0;j<560;j+=a+b)g.fillText(line,-(j*2)%width,j)}
function advance(){
 c.save();c.fillStyle=bg;c.fillRect(0,0,W,H);
 if(live&&plainType){c.drawImage(mask,0,0);c.restore();return}
 let h=t++,u=drag?drag.x/W:null;
 if(id>=156){
 let initial=({158:.22,159:.27,164:.245,166:.235})[id]??.14;
 if(drag)t=(u-phase/TAU-initial)*30*e;
 let z=TAU*((drag?t:h)/(30*e)+initial)+phase,f=(1-cos(z))/2;
 if(id===156){
 for(let i=b-1;i>=0;i--){let r=i/(b-1),v=z-r*d*TAU/360;c.save();c.translate(a*cos(v),a*sin(v));c.globalAlpha=(1-r)*.86+.08;if(i)stroke(2.1,role(2,colors(1-r)));else c.drawImage(main,0,0);c.restore()}
 }else if(id===157){
 for(let x=0;x<W;x+=a)c.drawImage(main,x,0,a,H,x,b*sin(z+TAU*d*x/W),a,H)
 }else if(id===158){
 for(let y=0;y<H;y+=a)for(let x=0;x<W;x+=a){let v=cos(z-b*.035*((x+y)/1440-.5)),w=(a-d)*abs(v);if(w>.1)c.drawImage(v>0?main:role(2,alt),x,y,a,a,x+(a-w)/2,y+d/2,w,a-d)}
 }else if(id===159){
 for(let x=0;x<W;x+=a){let q=limit((f-b*.009*rnd(x,4))/(1-b*.009)),y=H*q**d;c.drawImage(main,x,0,a,H,x,y,a,H);c.drawImage(main,x,0,a,H,x,y-H,a,H)}
 }else if(id===160){
 c.drawImage(main,0,0);c.beginPath();for(let i=0;i<a;i++){let v=z+i*TAU/a;c.moveTo(450,d);c.arc(450,d,1100,v,v+TAU/a*b/100);c.closePath()}c.clip();c.fillStyle=bg;c.fillRect(0,0,W,H);c.drawImage(role(2,alt),0,0)
 }else if(id===161){
 let w=a*b/100;for(let x=0;x<W;x+=a)c.drawImage(main,x,0,w,H,x,d*sin(z+x/120),w,H);
 for(let y=0;y<H;y+=a){c.save();c.beginPath();for(let x=0;x<W;x+=a){let n=(Math.round((x+y)/a)+floor(z/Math.PI))%2===0;c.rect(n?x:x+w,y,n?a:a-w,w)}c.clip();c.fillStyle=bg;c.fillRect(0,0,W,H);c.drawImage(role(2,alt),d*cos(z+y/100),0);c.restore()}
 }else if(id===162){
 for(let y=0;y<H;y+=a){let v=z+y/H*b*.04,q=cos(v),h=a*abs(q);if(h>.05)c.drawImage(q>0?main:role(2,alt),0,y,W,a,d*sin(v),y+(a-h)/2,W,h)}
 }else if(id===163){
 c.drawImage(main,0,0,W,430,0,0,W,270);for(let y=0;y<270;y+=2){let r=y/270;c.globalAlpha=d/100*(1-r);c.drawImage(role(2,main),0,427-y*1.59,W,3.18,a*r*sin(TAU*b*r-z*2+sin(r*19+z)),270+y,W,2)}
 }else if(id===164){
 for(let [x,y,r,l,col] of grains){let q=limit(f*2-x/W*.85-r*.25);c.fillStyle=col;c.globalAlpha=1-q*.68;c.fillRect(x+q*b*(l+.4*cos(z+r*8)),y+q*q*d*(.4+r),a*.83,a*.83)}
 }else if(id===165){
 for(let y=0;y<H;y+=d)for(let x=0;x<W;x+=d){let X=x-450,Y=y-270,r=Math.hypot(X,Y)||1,v=b*sin(r*TAU/a-z)/r;c.drawImage(main,x+X*v,y+Y*v,d,d,x,y,d,d)}
 }else if(id===166){
 for(let x=0;x<W;x+=a)for(let y=0;y<H;y+=a){let v=rnd(x,y)*(1-d/100)+x/W*d/100,q=limit(.5+(f*(1+b/100)-b/200-v)*100/b);if(q<1){c.globalAlpha=1-q;c.drawImage(main,x,y,a,a,x,y,a,a)}if(q>0){c.globalAlpha=q;c.drawImage(role(2,alt),x,y,a,a,x,y,a,a)}}
 }else{
 let x=a*sin(z),y=b*cos(z),g=blend.getContext('2d');g.clearRect(0,0,W,H);g.drawImage(main,x,y);g.globalCompositeOperation='source-in';g.drawImage(alt,-x,-y);g.globalCompositeOperation='source-over';c.globalAlpha=d/100;c.drawImage(main,x,y);c.drawImage(alt,-x,-y);c.globalAlpha=1;c.shadowBlur=14;c.shadowColor=pal[2];c.drawImage(role(2,blend),0,0)
 }
 }else if(id===144||id===149){
 let shift=id===144?(drag?u*2*a:h*e+phase):a+(drag?(u-.5)*40:b*sin(h*d+phase));
 for(let i=0;i<dist.length;i++){let f=dist[i],v;
 if(id===144){let q=(f-shift)/a,delta=abs(q-Math.round(q))*a;
 v=f<0?.14+.09*exp(f/12):.045+max(0,1-f/b)*min(1,max(0,1+(d*.5-delta)*.68));if(abs(f)<1.4)v=1}
 else v=limit((shift-f)*.5+.5)*(.47+.53*(i%450)/450);
 if(cover)cover[i]=0xff000000|floor(limit(v)*255);px[i]=lookup[floor(limit(v)*255)]}
 map.getContext('2d').putImageData(im,0,0);c.drawImage(map,0,0,W,H);
 if(id===144)stroke(1.65,role(2,pal[3]))
 }else if(id===145){
 c.lineCap='round';c.setLineDash([a,b]);c.lineDashOffset=drag?-u*300:-h*e+phase;stroke(d,grad)
 }else if(id===146){
 let angle=drag?u*TAU:b*TAU/360+phase+h*d,x=cos(angle),y=sin(angle);
 c.translate(-x*a*.5,-y*a*.5);
 for(let j=a;j>=1;j--){c.save();c.translate(x*j,y*j);c.fillStyle=colors(.68-.65*j/a);c.fill(outline);c.restore()}
 c.drawImage(role(2,main),0,0);stroke(1.6,role(2,white))
 }else if(id===147){
 c.globalAlpha=drag?u:1-d*(.5+.5*sin(h*.061+phase));c.drawImage(neon,0,0);stroke(a,role(2,white))
 }else if(id===148){
 let X=drag?u:.5+.49*sin(h*e+phase),Y=drag?drag.y/H:.5+.45*cos(h*e*.61+phase);
 c.save();if(b){let inv=new Path2D();inv.rect(0,0,W,H);inv.addPath(outline);c.clip(inv,'evenodd')}else c.clip(outline);
 c.drawImage(source,(W-W*a)*X,(H-H*a)*Y,W*a,H*a);c.restore();if(d>0)stroke(d,pal[2])
 }else if(id===150){
 let x=drag?drag.x:450+205*cos(h*.021+phase),y=drag?drag.y:270+60*cos(h*.036);
 c.drawImage(main,0,0);let X=max(0,floor(x-a)),Y=max(0,floor(y-a)),w=min(W-X,Math.ceil(a*2)),n=min(H-Y,Math.ceil(a*2)),buf=c.createImageData(w,n),arr=new Uint32Array(buf.data.buffer),back=0xff110b07;
 const mask=c.putLoupe&&c.createImageData(w,n),coverage=mask&&new Uint32Array(mask.data.buffer);
 for(let j=0;j<n;j++)for(let i=0;i<w;i++){let U=X+i-x,V=Y+j-y,l=sqrt(U*U+V*V)/a,scale=1-(1-1/b)*max(0,1-l)**2;let q=sourceBytes[Math.round(x+U*scale)+W*Math.round(y+V*scale)];const filled=(q>>>24)>85;
 arr[j*w+i]=filled?q:back;
 if(coverage)coverage[j*w+i]=filled?0xff0000ff:0xff000000}
 if(mask)c.putLoupe(buf,mask,X,Y);else c.putImageData(buf,X,Y);c.globalAlpha=d;c.strokeStyle=pal[2];c.lineWidth=1.7;c.beginPath();c.arc(x,y,a,0,TAU);c.stroke()
 }else if(id===151){
 let offset=drag?u*TAU:h*e+phase;
 for(let i=0;i<(d?W:H);i+=a){let v=b*(.62*sin(i*.049+offset)+.38*sin(i*.179-offset*1.2));if(d)c.drawImage(main,i,0,a,H,i,v,a,H);else c.drawImage(main,0,i,W,a,v,i,W,a)}
 }else if(id===152){
 c.globalCompositeOperation='lighter';let l=drag?2*a*(u-.5):a*(d?cos(h*d+phase):1),ang=b*TAU/360;
 plates.forEach((q,i)=>c.drawImage(role(i+1,q),(i-1)*l*cos(ang),(i-1)*l*sin(ang)))
 }else if(id===153){
 let x=drag?u:.5-.5*cos(h*d+phase+1.55);
 for(let i=0;i<W;i+=a){let l=min(a,W-i),frac=limit((x-.5)/b+.5+(i/W-.5)*.35*sin(x*Math.PI)),cut=Math.round(l*(1-frac));
 if(cut)c.drawImage(main,i,0,cut,H,i,0,cut,H);if(cut<l)c.drawImage(role(2,alt),i+cut,0,l-cut,H,i+cut,0,l-cut,H)}
 }else if(id===154){
 let x=drag?drag.x:450+99*cos(h*.013+phase),y=drag?drag.y:270+58*sin(h*.019+phase);
 for(let j=0;j<a;j++){let v=(j/a+h*e)%1,scale=.05*26**v;c.save();c.translate(x+(450-x)*scale,y+(270-y)*scale);c.rotate((1-v)*b*TAU/360);c.scale(scale,scale);c.translate(-450,-270);c.globalAlpha=min(1,v*4,(1-v)*7);stroke(d/scale,colors(v));c.restore()}
 }else if(id===155){
 let offset=drag?u*W:(h*e)%W;c.save();c.clip(outline);c.drawImage(micro,-offset,0);c.drawImage(micro,W-offset,0);c.restore();if(d){c.globalAlpha=d;stroke(1.8,pal[2])}
 }
 c.restore()
}
function limit(v){return max(0,min(1,v))}
function touch(x,y){drag={x:max(0,min(W,x)),y:max(0,min(H,y))}}
advance();return {advance,touch,release:()=>{drag=null}}
}

let readRight=true,clockTags=true;let harborKey='',harborFrames=new Map();
function harbor(id,st,c){
 // Study 251 crops each panel around the train, excluding sky and water.
 const rc=id===250&&st.roles?[null,null,...st.roles]:st.roles??[];
 const [a,b,d]=st.v,pal=palettes[st.color],P=d3.interpolateRgbBasis(pal),mix=(q,r,t)=>d3.interpolateRgb(q,r)(t),ink='#071427',lamp='#fff2bc',key=st.color+'-'+st.seed+'-'+rc.join(',');
 // Baseline and recolored views may advance together under the same tone.
 // Each view keeps its own frame cache even after another view is created.
 if(key!==harborKey){harborKey=key;harborFrames=new Map()}
 const frames=harborFrames;
 const R=(i,j=0)=>{let u=sin(i*71.03+j*37.42+st.seed*1.47)*41731;return u-floor(u)},hour=t=>(Math.round(t)%24+24)%24;
 function frame(time){
 let t=hour(time);if(frames.has(t))return frames.get(t);
 let f=layer(),g=f.getContext('2d'),day=max(0,min(1,.5-.98*cos(t*TAU/24))),warm=Math.exp(-(((abs(t-12)-6)/1.95)**2)),roof=mix(ink,'#375572',day),haze=mix(mix(pal[0],'#fffae4',day),'#ff984b',warm),top=rc[0]??mix('#060d26',mix('#388cca',pal[1],.32),day);
 function box(x,y,w,h,q){g.fillStyle=q;g.fillRect(x,y,w,h)}
 function circle(x,y,r,q){g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=q;g.fill()}
 function line(x,y,X,Y,q,w=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=q;g.lineWidth=w;g.stroke()}
 function gradient(y,Y,q,r){let h=g.createLinearGradient(0,y,0,Y);h.addColorStop(0,q);h.addColorStop(1,r);return h}
 box(0,0,900,540,gradient(0,330,top,haze));
 g.globalAlpha=1-day;for(let i=0;i<170;i++)circle(R(i)*900,R(i,1)*245,R(i,2)*1.3,lamp);g.globalAlpha=1;
 let ang=((t+6)%12)/12*Math.PI,x=92+716*ang/Math.PI,y=225-145*sin(ang),sun=t>=6&&t<18;
 let halo=g.createRadialGradient(x,y,1,x,y,115);halo.addColorStop(0,'#fff7c577');halo.addColorStop(1,'#fff7c500');circle(x,y,115,halo);circle(x,y,sun?34:21,sun?lamp:'#e9f9ff');
 for(let i=0;i<49;i++){let x=(R(i)*1100+t*19)%1100-130,y=27+R(i,11)*168;box(x,y,20+R(i,7)*127,1+R(i,9)*4,'#ffffff21')}
 for(let j=0;j<3;j++){g.beginPath();g.moveTo(0,390);for(let i=0;i<=900;i+=3)g.lineTo(i,200+j*43+34*sin(i*.012+j*3)+12*cos(i*.034)+5*sin(i*.076)+R(i,j)*5);g.lineTo(900,390);g.fillStyle=mix(haze,roof,.34+j*.22);g.fill()}
 for(let i=0;i<37;i++){let X=i*25,Y=342-100*R(i,8),q=mix(rc[2]??roof,ink,.57*R(i));box(X,Y,26,380-Y,q);box(X+3,Y-5,13,6,q);line(X+10,Y,X+10,Y-22*R(i,4),q);
 for(let n=4;n<24;n+=7)for(let l=8;l<365-Y;l+=10){let on=R(i*30+n,l)<(1-day)*(.18+.62*R(i*30+n+l,t));box(X+n,Y+l,4,4,on?(R(l,n)>.5?lamp:pal[2]):'#ffffff22')}}
 box(0,382,900,158,gradient(382,540,mix(rc[1]??roof,haze,.45),rc[1]??roof));
 let reflection=layer();reflection.getContext("2d").drawImage(f,0,0);for(let i=0;i<155;i++){let k=(R(i)-.5)*(5+i*.21);g.globalAlpha=.48-i*.002;g.drawImage(reflection,0,380-i,900,1,k,383+i,900,1)}g.globalAlpha=1;
 for(let i=0;i<640;i++)box(R(i)*900,384+156*R(i,5),R(i,6)*42,1,'#ffffff28');
 if(day<1)for(let i=0;i<33;i++){let x=900*R(i,9);g.globalAlpha=(1-day)*.57;for(let j=0;j<21;j++)box(x+R(i,j)*13,383+R(j,i)*91,1+R(i,j+1)*9,1.4,i%3===0?lamp:pal[2])}g.globalAlpha=1;
 for(let i=0;i<7;i++){let X=i*157-22;box(X,348,17,66,rc[3]??ink);box(X-7,350,31,8,rc[3]??ink);box(X-4,406,25,9,rc[3]??ink);line(X,277,X,344,rc[3]??ink,3);line(X-8,281,X+12,281,rc[3]??ink,3);g.beginPath();g.moveTo(X,284);g.quadraticCurveTo(X+78,304,X+157,284);g.strokeStyle=rc[3]??ink;g.lineWidth=1.2;g.stroke()}
 box(0,340,900,11,rc[3]??ink);
 for(let j=0;j<3;j++){let X=((t*137+127)%1090)-260+j*105;box(X,313,102,26,rc[4]??mix('#d4e8df',pal[1],.35));box(X,332,102,4,pal[1]);for(let i=0;i<9;i++)box(X+4+i*11,317,8,11,day>.6?roof:lamp)}
 for(let j=0;j<4;j++){let X=(R(j)*900+t*(7+j))%900,Y=436+R(j,3)*85;box(X,Y,36,4,ink);box(X+11,Y-6,14,6,ink);box(X+13,Y-5,7,3,lamp);box(X+37,Y+3,43,1,'#ffffff77')}
 frames.set(t,f);return f
 }
 function show(){
 let v=st.v[3]/100,X=900*v,base=frame(a),alt=id<216?frame(b):null;
 function clip(p,f){c.save();c.clip(p);c.drawImage(f,0,0);c.restore()}
 function stroke(p,w=1){c.strokeStyle='#fff8d8bb';c.lineWidth=w;c.stroke(p)}
 function stamp(t,x,y){c.fillStyle='#061221d9';c.fillRect(x,y,74,27);c.fillStyle=lamp;c.font='15px monospace';c.fillText(String(hour(t)).padStart(2,'0')+':00',x+12,y+19)}
 c.save();c.drawImage(base,0,0);
 if(id>=252){
 let next=frame(b),u=1-v,peak=sin(v*Math.PI),cl=t=>min(1,max(0,t));
 function over(f,alpha=1,scale=1,x=0,y=0){c.save();c.globalAlpha=cl(alpha);c.drawImage(f,x+450*(1-scale),y+270*(1-scale),W*scale,H*scale);c.restore()}
 if(v===1)over(next);
 else if(v>0){
 if(id===252){
 let m=v**(d/100),n=u**(d/100);over(next,m/(m+n))
 }else if(id===253){
 let m=d/100;if(v>m)over(next);c.globalAlpha=v<m?v/m:u/(1-m);c.fillStyle='#040613';c.fillRect(0,0,W,H)
 }else if(id===254){
 let p=new Path2D(),x=9*d;p.arc(x,294,v*Math.hypot(max(x,900-x),294),0,TAU);clip(p,next)
 }else if(id===255){
 let dx=d*2,x=(W+abs(dx))*v-max(0,dx),p=new Path2D();p.moveTo(-1,-1);p.lineTo(x,-1);p.lineTo(x+dx,H+1);p.lineTo(-1,H+1);clip(p,next)
 }else if(id===256){
 let p=new Path2D(),h=H/d;for(let i=0;i<d;i++){let f=cl(1.5*v-.5*i/(d-1));p.rect(i%2?W*(1-f):0,i*h,W*f,h+.35)}clip(p,next)
 }else if(id===257){
 let p=new Path2D();for(let i=0;i<d;i++){let a=i*TAU/d-Math.PI/2;p.moveTo(450,270);p.arc(450,270,540,a,a+TAU*v/d);p.closePath()}clip(p,next)
 }else if(id===258){
 let p=new Path2D(),h=H/d;for(let i=0;i<d;i++){let f=cl(v*1.7-.7*R(i));p.rect(0,i*h+(1-f)*h/2,W,h*f+.1)}clip(p,next)
 }else if(id===259){
 let p=new Path2D();for(let y=0;y<H;y+=d)for(let x=0;x<W;x+=d){let f=cl(v*1.65-.65*R(x,y)),r=d*f;p.rect(x+(d-r)/2,y+(d-r)/2,r,r)}clip(p,next)
 }else if(id===260){
 let f=v*v*(3-2*v),k=d*peak;
 over(base,1,1+k/260,-W*f);over(next,1,1+k/260,W*(1-f));if(k>.2){for(let i=1;i<=6;i++){let off=k*i/3;over(base,.13,1+k/260,-W*f+off);over(next,.13,1+k/260,W*(1-f)+off)}}
 }else if(id===261){
 let m=d*peak/100;over(base,1,1+m*v);over(next,v*v*(3-2*v),1+m*u)
 }else if(id===262){
 let k=d*peak*peak;c.filter='blur('+k+'px)';over(base,1,1+k/70);over(next,cl(2*v-.5),1+k/70)
 }else{
 let l=base.getContext('2d').getImageData(0,0,W,H),z=l.data,r=next.getContext('2d').getImageData(0,0,W,H).data;
 for(let i=0;i<z.length;i+=4){let lum=.2126*z[i]+.7152*z[i+1]+.0722*z[i+2],f=cl((lum+v*(255+d)-255)/d);for(let j=0;j<3;j++)z[i+j]+=f*(r[i+j]-z[i+j])}c.putImageData(l,0,0)
 }
 }
 }else if(id>=240){

 if(c===ctx&&plainType){c.restore();return}
 let rtl=c===ctx&&readRight,g=d,paper='#f6f0e1',dark='#101624',pad=11;
 c.fillStyle=paper;c.fillRect(0,0,W,H);
 function panel(n,x,y,w,h,opt={}){
 let t=a+n*b,f=frame(t),cx=x+w/2,cy=y+h/2;
 c.save();c.translate(rtl?W-cx:cx,cy);c.rotate((rtl?-1:1)*(opt.rot||0));c.translate(-w/2,-h/2);
 let p=new Path2D();
 if(opt.circle)p.arc(w/2,h/2,w/2,0,TAU);
 else if(opt.poly){for(let [u,l] of opt.poly)p.lineTo(rtl?w-u:u,l);p.closePath()}
 else p.rect(0,0,w,h);
 if(opt.border){c.fillStyle=paper;c.lineWidth=opt.border*2;c.strokeStyle=paper;c.stroke(p)}
 c.save();c.clip(p);
 let z=Math.max(w/W,h/H)*(opt.zoom||1),sw=w/z,sh=h/z;
 let sx=max(0,min(W-sw,(opt.fx??.5)*W-sw/2)),sy=max(0,min(H-sh,(opt.fy??.54)*H-sh/2));
 if(opt.join)c.drawImage(f,rtl?W-x-w:x,y,w,h,0,0,w,h);
 else c.drawImage(f,sx,sy,sw,sh,0,0,w,h);
 if(opt.shade){c.fillStyle='rgba(5,12,30,'+opt.shade+')';c.fillRect(0,0,w,h)}
 c.restore();c.lineWidth=2;c.strokeStyle=dark;c.stroke(p);
 if(clockTags||c!==ctx){
 let tx=opt.tx??w*.5,ty=opt.ty??(opt.circle?h*.72:h-22);
 if(rtl&&opt.tx!==undefined)tx=w-tx;
 let label=String(hour(t)).padStart(2,'0')+':00';c.font='bold 14px monospace';c.textAlign='center';c.textBaseline='middle';c.fillStyle=dark;c.fillRect(tx-28,ty-11,56,22);c.fillStyle=paper;c.fillText(label,tx,ty+1)
 }
 c.restore()
 }
 const L=878,T=518;
 if(id===240){
 let h=195+v*194,w=(L-3*g)/4;panel(0,pad,pad,L,h,{fy:.61});
 for(let i=0;i<4;i++)panel(i+1,pad+i*(w+g),pad+h+g,w,T-h-g,{fx:.2+.2*i,zoom:1.28})
 }else if(id===241){
 let w=153+v*365,u=(L-w-3*g)/3,x=11;for(let i=0;i<4;i++){let l=i===1?w:u;panel(i,x,11,l,T,{fx:(i+.5)/4});x+=l+g}
 }else if(id===242){
 let w=(L-2*g)/3,s=(v-.5)*202;for(let i=0;i<3;i++){
 let x=i*(w+g),left=i?s:0,right=i<2?s:0,off=min(left,-left),width=w+abs(right)-off;
 panel(i,11+x+off,11,width,T,{poly:[[left-off,0],[w+right-off,0],[w-right-off,T],[-left-off,T]],tx:w/2-off-(left+right)*.46,fx:.24+.26*i})}
 }else if(id===243){
 let h=90+v*215,l=(T-h-2*g)/2;panel(0,11,11,L,l,{fy:.25,tx:48});panel(1,11,11+l+g,L,h,{fy:.56,tx:48});panel(2,11,11+l+h+2*g,L,l,{fy:.82,tx:48})
 }else if(id===244){
 let n=3+Math.round(v*6),w=(L-(n-1)*g)/n;for(let i=0;i<n;i++)panel(i,11+i*(w+g),11,w,T,{join:true})
 }else if(id===245){
 panel(0,11,11,L,T,{tx:51,ty:25});let x=42+v*488;for(let i=0;i<2;i++)panel(i+1,x,47+i*(192+g),320,182,{border:g*.55,zoom:2.6,fx:.29+.42*i,fy:.59})
 }else if(id===246){
 panel(0,11,11,L,T,{tx:54,ty:26,shade:.34});let r=124+v*100;
 for(let i=0;i<3;i++)panel(i+1,156+i*292-r/2,272+(i===1?-84:75)-r/2,r,r,{circle:true,border:g*.65,zoom:1.75,fx:.24+i*.26})
 }else if(id===247){
 let h=(T-g)/2,w=(L-2*g)/3;
 for(let i=0;i<6;i++){let j=i<3?i:5-i;panel(i,11+j*(w+g),11+(i<3?0:h+g),w,h,{zoom:1+v*i*.48,fx:.4+.2*sin(i),fy:.6})}
 }else if(id===248){
 let x=325+v*250,y=258;
 for(let i=0;i<4;i++){let a1=[[0,0],[L,0],[L,T],[0,T]],pts=[a1[i],a1[(i+1)%4],[x,y]],mx=(pts[0][0]+pts[1][0])/2,my=(pts[0][1]+pts[1][1])/2;
 panel(i,11,11,L,T,{poly:pts,tx:mx*.78+x*.22,ty:my*.78+y*.22,border:g*.5,zoom:1.25,fx:.3+.12*i})}
 panel(4,11+x-74,11+y-74,148,148,{circle:true,border:g*.6,zoom:2.4,fy:.58})
 }else if(id===249){
 c.fillStyle=dark;c.fillRect(0,0,W,H);
 for(let i=0;i<5;i++){let y= i%2?260:61;panel(i,40+i*151,y,216,205,{rot:(i%2?1:-1)*v*.35,border:g*.68,fx:.17+i*.16,zoom:1.14})}
 }else if(id===250){
 let h=(T-2*g)/3;
 for(let i=0;i<3;i++){let t=hour(a+i*b),pos=((t*137+127)%1090)-106;
 panel(i,11,11+i*(h+g),L,h,{fx:max(.06,min(.94,pos/900)),fy:325/540,zoom:1.03+v*1.85,tx:48})}
 }else{
 let gap=20+v*302,w=(L-gap-2*g)/2;
 panel(0,11,11,w,T,{fx:.35});panel(3,11+w+gap+2*g,11,w,T,{fx:.65});
 c.fillStyle=dark;for(let j=-1;j<=1;j++){c.beginPath();c.arc(450+j*min(13,gap/4),270,2.8,0,TAU);c.fill()}
 }
 }else if(id>=228){

 if((c===ctx&&plainType)||v===1){c.restore();return}
 let loss=1-v,paper='#efe7d7';
 function fill(q){c.fillStyle=q;c.fillRect(0,0,W,H)}
 function patch(x,y,w,h){c.drawImage(base,x,y,w,h,x,y,w,h)}
 function blur(n){c.save();c.filter='blur('+n+'px)';c.drawImage(base,-n,-n,W+2*n,H+2*n);c.restore()}
 if(id===228){
 blur(d*loss);c.globalAlpha=.67*loss;fill(ink);c.globalAlpha=1;
 let mask=layer(),g=mask.getContext('2d');g.drawImage(base,0,0);g.globalCompositeOperation='destination-in';
 let r=8+v*590,g1=g.createRadialGradient(460,b,r*.45,460,b,r);g1.addColorStop(0,ink);g1.addColorStop(1,'transparent');g.fillStyle=g1;g.fillRect(0,0,W,H);c.drawImage(mask,0,0)
 }else if(id===229){
 fill(paper);
 for(let j=0;j<Math.ceil(H/b);j++){let p=new Path2D(),y=j*b,x=W*(v*1.35-.35*R(j));p.moveTo(-1,y);for(let k=0;k<=b;k++)p.lineTo(x+d*(R(k,j)-.5)*loss+sin(k*.22)*d*.42*loss,y+k);p.lineTo(-1,y+b);p.closePath();clip(p,base);c.fillStyle='rgba(37,29,21,'+.23*loss+')';c.fillRect(0,y,W,1)}
 }else if(id===230){
 fill(ink);
 for(let y=0;y<H;y+=b)for(let x=0;x<W;x+=b){let f=R(x,y),r=b*.5*min(1,max(0,(v-f*.7)/.3));if(!r)continue;let p=new Path2D();p.roundRect(x+b/2-r,y+b/2-r,r*2,r*2,r*d/100);clip(p,base)}
 }else if(id===231){
 let small=layer(),g=small.getContext('2d'),w=Math.ceil(W/b),h=Math.ceil(H/b);g.drawImage(base,0,0,w,h);c.imageSmoothingEnabled=false;c.drawImage(small,0,0,w,h,0,0,W,H);
 c.globalAlpha=loss*d/100;fill(paper);c.globalAlpha=v;c.drawImage(base,0,0)
 }else if(id===232||id===233||id===239){
 let im=c.getImageData(0,0,W,H),z=im.data,old=id===239?frame(b).getContext('2d').getImageData(0,0,W,H).data:null;
 let gray=new Float32Array(W*H);for(let i=0;i<gray.length;i++)gray[i]=.3*z[4*i]+.59*z[4*i+1]+.11*z[4*i+2];
 for(let y=0,k=0;y<H;y++)for(let x=0;x<W;x++,k++){
 let i=k*4,m=gray[k],edge=id===233?abs(m-gray[k+min(b,W-1-x)])+abs(m-gray[k+min(b,H-1-y)*W]):0;
 let f=id===232?min(1,max(0,(m-b*loss)/d+.5)):id===233?min(1,edge/d):0;
 if(id===239){let diff=max(abs(z[i]-old[i]),abs(z[i+1]-old[i+1]),abs(z[i+2]-old[i+2]));f=min(1,max(0,(v*255-diff)/d+.5))}
 for(let j=0;j<3;j++){let back=id===232?[5,12,25][j]:id===233?[241,231,207][j]*(1-f)+[15,32,56][j]*f:old[i+j];let q=id===233?v:id===239?v+(1-v)*f:v+(1-v)*f;z[i+j]=back+(z[i+j]-back)*q}
 }c.putImageData(im,0,0)
 }else if(id===234){
 fill(ink);for(let x=0;x<W;x+=b){let y=Math.round((2*R(x,3)-1)*d*loss);for(let k=-1;k<=1;k++)c.drawImage(base,x,0,b,H,x,y+k*H,b,H)}
 }else if(id===235){
 fill(paper);let w=W/b,h=H/d,order=d3.range(b*d).sort((x,y)=>R(x)-R(y)),tiles=order.slice(floor(v*b*d));
 for(let i=0;i<b*d;i++){let k=tiles.indexOf(i),src=k<0?i:tiles[(k+1)%tiles.length],x=i%b*w,y=floor(i/b)*h;
 c.drawImage(base,src%b*w,floor(src/b)*h,w,h,x,y,w,h);c.strokeStyle='rgba(255,243,211,'+.6*loss+')';c.strokeRect(x,y,w,h)}
 }else if(id===236){
 fill(ink);let p=new Path2D();for(let i=0;i<b;i++){let x=R(i,1)*W,y=R(i,2)*H,r=d*(.15+R(i,7))*v/(1.08-v);p.moveTo(x+r,y);p.arc(x,y,r,0,TAU)}clip(p,base)
 }else if(id===237){
 fill(ink);for(let i=0;i<b;i++){let k=(i-(b-1)/2)*loss*d/(b-1);c.globalAlpha=1/(i+1);c.drawImage(base,k,sin(i*2)*loss*d*.12)}
 }else if(id===238){
 fill(ink);for(let y=0;y<H;y+=b){let w=900*min(1,v*(1+d/100*R(y))),x=(900-w)*R(y,6);if(w>0)patch(x,y,w,b*min(1,.14+v*1.32))}
 }
 }else if(id>=216){

 if(c===ctx&&plainType){c.restore();return}
 const turn=v*TAU,fold=(x,n)=>n-1-Math.abs((x%(2*n)+2*n)%(2*n)-n),cl=(x,L)=>min(L-1,max(0,floor(x)));
 if(id<=222){
 const pix=new Uint32Array(base.getContext('2d').getImageData(0,0,W,H).data.buffer),im=c.createImageData(W,H),out=new Uint32Array(im.data.buffer);
 for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){
 let u=x,w=y,dx=x-450,dy=y-270,r=Math.sqrt(dx*dx+dy*dy);
 if(id===216){dx=x-X;dy=y-285;let q=Math.sqrt(dx*dx+dy*dy)/b;if(q<1){let f=1/(1+d*.01*(1-q*q));u=X+dx*f;w=285+dy*f}}
 else if(id===217){let t=Math.atan2(dy,dx)+turn;u=fold(t*900/Math.PI,900);w=385-(r-b)*d/100}
 else if(id===218){let t=Math.atan2(dy,dx)-turn;u=fold(t*900/Math.PI,900);w=100+(r-b)*d/100}
 else if(id===219){let z=TAU/b,t=Math.abs(((Math.atan2(dy,dx)+turn+TAU*2)%z)-z/2);u=80+r*cos(t)*d/100;w=135+r*sin(t)*2.1}
 else if(id===220){let t=turn+d/100*Math.exp(-r*r/(b*b));u=450+dx*cos(t)-dy*sin(t);w=270+dx*sin(t)+dy*cos(t)}
 else if(id===222){u=75+abs(x-90-720*v)*100/b;w=164+abs(y-270-(d-50)*4)*100/b}
 else{let t=(x+v*b)%b/b-.5;u=x+sin(t*Math.PI)*d;w=y+(y-270)*.22*cos(t*TAU)}
 if(id===217&&w<0){u=450+(u-450)*Math.exp(w/26)}if(id===218&&w>530){u=450+(u-450)*Math.exp((530-w)/38)}
 if(id>=219&&id!==222){u=fold(u,900);w=fold(w,540)}
 out[i]=pix[cl(w,540)*900+cl(u,900)]
 }
 c.putImageData(im,0,0);
 }else if(id===223){
 c.fillStyle=ink;c.fillRect(0,0,W,H);let width=W/b;
 for(let i=0;i<b;i++){let left=i*width,h=1+(d/100-1)*Math.abs(sin(Math.PI*(i+.5)/b)),w=(width-5)/h;
 c.drawImage(base,(W-w)*(v*.6+.4*i/(b-1)),(H-H/h)*.58,w,H/h,left+2,0,width-5,H)}
 }else if(id===224){
 c.fillStyle='#edebdd';c.fillRect(0,0,W,H);let w=900/b,h=w*.84;
 for(let j=0;j<Math.ceil(540/h);j++)for(let i=0;i<b;i++){
 let x=(i+.5)*w,y=(j+.5)*h,dx=(R(i,j)-.5)*d,dy=(R(j+11,i)-.5)*d;
 c.save();c.translate(x+dx*.18,y+dy*.18);c.rotate((R(i+20,j)-.5)*v*.8);
 c.shadowColor='#12162588';c.shadowBlur=8;c.shadowOffsetY=4;c.fillStyle='#fffcef';c.fillRect(-w*.57,-h*.57,w*1.14,h*1.16);c.shadowColor='transparent';
 c.drawImage(base,max(0,min(900-w,x-w/2+dx)),max(0,min(540-h,y-h/2+dy)),w,h,-w*.54,-h*.54,w*1.08,h*1.06);c.restore()}
 }else if(id===225){
 let y=65+v*410;c.save();c.filter='blur('+b+'px)';c.drawImage(base,-b,-b,900+2*b,540+2*b);c.restore();
 let m=layer(),g=m.getContext('2d');g.drawImage(base,0,0);g.globalCompositeOperation='destination-in';let grad=g.createLinearGradient(0,y-d,0,y+d);grad.addColorStop(0,'transparent');grad.addColorStop(.3,ink);grad.addColorStop(.7,ink);grad.addColorStop(1,'transparent');g.fillStyle=grad;g.fillRect(0,0,W,H);c.drawImage(m,0,0)
 }else if(id===226){
 c.fillStyle=ink;c.fillRect(0,0,W,H);
 for(let i=0;i<b;i++){let w=900/b,x=i*w,t=(i+.5)/b,scale=1-d*.005*(1+cos(t*Math.PI*2+turn)),h=540*scale;c.drawImage(base,x,0,w,540,x+1,270-h/2,w-2,h);c.fillStyle='rgba(0,0,0,'+(.18+.17*sin(t*TAU+turn))+')';c.fillRect(x,270-h/2,w,h)}
 }else{
 c.fillStyle=ink;c.fillRect(0,0,W,H);let w=900/b;
 c.drawImage(base,300,354,300,180);
 for(let i=0;i<b;i++){let f=i/(b-1),y=270+sin(f*TAU+turn)*d,scale=1+2*f,x=450+280*cos(f*TAU+turn),Y=max(0,min(540-300/scale,y-150/scale)),left=x-w/(2*scale);
 c.drawImage(base,left,Y,w/scale,300/scale,w*i+3,12,w-6,300);
 c.strokeStyle=i%2?lamp:'#64e3ff';c.lineWidth=1.35;c.strokeRect(300+left/3,354+Y/3,w/(3*scale),100/scale);
 c.beginPath();c.moveTo((i+.5)*w,312);c.lineTo(300+x/3,354+Y/3);c.stroke()}
 }
 }else if(id===204){

 for(let i=0;i<d;i++){let x=900*i/d,w=900/d,t=a+(b-a)*i/(d-1)+v*24;c.drawImage(frame(t),x,0,w,540,x,0,w,540);if(w>=80)stamp(t,x+(w-74)/2,488);else{c.fillStyle=ink;c.fillRect(x+w/2-16,488,32,27);c.fillStyle=lamp;c.font='15px monospace';c.fillText(String(hour(t)).padStart(2,'0'),x+w/2-9,507)}}
 }else if(id===205){
 let p=new Path2D();p.arc(X,264,d,0,TAU);clip(p,alt);stroke(p,3)
 }else if(id===206){
 for(let i=0;i<d;i++){let p=new Path2D(),k=i*TAU/d+v*TAU;p.moveTo(450,270);p.arc(450,270,620,k,k+TAU/d+.001);p.closePath();clip(p,frame(a+(b-a)*i/(d-1)));stroke(p)}
 }else if(id===207){
 for(let j=0;j<2;j++)for(let i=0;i<d;i++){let w=900/d,h=270,x=i*w,y=j*h,t=a+(j*d+i)*b+v*24;c.drawImage(frame(t),x+2,y+2,w-4,h-4);stamp(t,x+10,y+11);c.strokeStyle=ink;c.lineWidth=4;c.strokeRect(x,y,w,h)}
 }else if(id===208){
 let p=new Path2D();p.moveTo(0,0);for(let y=0;y<=540;y+=2)p.lineTo(X+sin(y*.018)*d+sin(y*.055)*d*.23,y);p.lineTo(0,540);clip(p,alt);stroke(p,2)
 }else if(id===209){
 let cells=d3.Delaunay.from(d3.range(d).map(i=>[900*R(i),540*R(i,1)])).voronoi([0,0,900,540]);for(let i=0;i<d;i++){let p=new Path2D(cells.renderCell(i));if(R(i,9)<v)clip(p,alt);stroke(p,1.4)}
 }else if(id===210){
 for(let i=0;i<d;i++){let y=540*i/d,h=540/d,t=a+(b-a)*(v+i/d-Math.floor(v+i/d));c.drawImage(frame(t),0,y,900,h,0,y,900,h)}
 }else if(id===211){
 let step=1080/d;for(let i=d;i>=1;i--){let p=new Path2D();p.arc(X,270,i*step,0,TAU);clip(p,frame(a+(b-a)*(i-1)/(d-1)));stroke(p)}
 }else if(id===212){
 for(let i=1;i<=d;i++){let w=900*(1-i/(d+1)),h=w*.6,x=(900-w)*(.15+.7*v),y=(540-h)*.5;c.drawImage(frame(a+(b-a)*i/d),x,y,w,h);c.strokeStyle=lamp;c.lineWidth=2;c.strokeRect(x,y,w,h)}
 }else if(id===213){
 c.drawImage(alt,0,382,900,158,0,382,900,158);
 for(let y=382;y<540;y+=2){let offset=d*(y-382)/158*sin(y*.19+TAU*v);c.drawImage(alt,0,y,900,2,offset,y,900,2)}
 }else if(id===214){
 for(let i=1;i<=d;i++){c.globalAlpha=v;c.globalCompositeOperation='lighten';c.drawImage(frame(a+(b-a)*i/d),0,0)}
 }else{
 c.globalCompositeOperation='difference';c.drawImage(alt,0,0);c.globalCompositeOperation='source-over';
 let im=c.getImageData(0,0,W,H),z=im.data,colors=d3.range(256).map(i=>d3.rgb(i?P(i/255):ink));
 for(let i=0;i<z.length;i+=4){let t=max(z[i],z[i+1],z[i+2]),q=colors[min(255,max(0,Math.round((t-255*v)*d/100)))];z[i]=q.r;z[i+1]=q.g;z[i+2]=q.b}c.putImageData(im,0,0)
 }
 c.restore()
 }
 show();return{advance:show,touch(x){st.v[3]=Math.round(max(0,min(100,x/9)));st.controls.v3=st.v[3];pane.refresh()},release(){}}
}

function architecture(id,st,c){
const rc=st.roles??[];
const [a,b,d]=st.v,pal=palettes[st.color],ink='#080f20',cream='#fff4d0',P=d3.interpolateRgbBasis(pal),mix=d3.interpolateRgb,shade=v=>mix(ink,pal[0])(v),building=v=>rc[1]?mix(rc[1],ink)(.38*(1-v)):shade(v),R=(x,y=0)=>{let z=sin(x*17.13+y*71.54+st.seed*2.17)*43758;return z-floor(z)};
function rect(x,y,w,h,q){c.fillStyle=q;c.fillRect(x,y,w,h)}
function shape(q,...v){c.beginPath();for(let i=0;i<v.length;i+=2)c.lineTo(v[i],v[i+1]);c.closePath();c.fillStyle=q;c.fill()}
function line(x,y,X,Y,q,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=q;c.lineWidth=w;c.stroke()}
function dot(x,y,r,q){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=q;c.fill()}
function sky(...cols){
 if(rc[0]&&((id<192&&id!==185)||id===198||id===202))cols[0]=rc[0];
 let g=c.createLinearGradient(0,0,0,H);cols.forEach((q,i)=>g.addColorStop(i/(cols.length-1),q));rect(0,0,W,H,g)}
function glow(x,y,r,q){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,q);g.addColorStop(1,'transparent');dot(x,y,r,g)}
function draw(){
let e=st.v[3],v=e/100,X=100+700*v;
c.save();sky(ink,pal[0],pal[2],cream);
if(id>=192){
const ice='#dff7ff',dark='#030917',light=(q,a)=>{let t=d3.color(q);t.opacity=max(0,min(1,a));return t+''};
function stars(n){for(let i=0;i<n;i++)dot(900*R(i),R(i,1)*430,.35+1.15*R(i,2),light(ice,.3+.7*R(i,3)))}
function ridge(y,h,q,j=0,trees=0){
 let level=x=>y+h*(.45*sin(x*.009+j+R(j)*7)+.2*sin(x*.022+j)+.12*cos(x*.052+j)+.055*R(x,j));
 c.beginPath();c.moveTo(0,540);for(let x=0;x<=900;x+=3)c.lineTo(x,level(x));c.lineTo(900,540);c.fillStyle=q;c.fill();
 if(trees)for(let i=0;i<100;i++){let x=i*9,y=level(x)+6,H=trees*(.2+R(i,j));line(x,y,x,y-H,q,2);for(let k=1;k<5;k++){let Y=y-H+k*H*.17,w=k*.043*H;shape(q,x-w,Y+H*.2,x,Y-H*.21,x+w,Y+H*.2)}}
}
function blocks(y,h,w){
 for(let i=0;i<910/w;i++){let l=h*(.1+.9*R(i,6)),x=i*w;rect(x,y-l,w+1,l,id===199?rc[0]??shade(R(i)*.24):shade(R(i)*.24));for(let j=4;j<w-4;j+=9)for(let k=6;k<l;k+=11)if(R(i*43+j,k)>.66)rect(x+j,y-k,4,3,pal[(i+j+k)%4])}
}
sky(dark,shade(.44),pal[0]);
if(id===192){
 blocks(450,220,62);rect(0,450,W,90,ink);rect(0,0,W,H,'#030715a8');
 let x=404;line(x-87,480,x-87,95,dark,12);line(x-87,95,x,80,dark,9);
 let g=c.createLinearGradient(0,86,0,460);g.addColorStop(0,light(rc[0]??pal[3],.62));g.addColorStop(1,light(pal[2],.02));shape(g,x-21,90,x+21,90,x+d,457,x-d,457);glow(x,93,170,'#ffdd9799');rect(x-26,83,52,9,rc[0]??cream);shape(dark,x-33,83,x-15,68,x+15,68,x+33,83);
 for(let i=0;i<a;i++){let X=R(i)*960-30,Y=R(i,4)*540,L=b*(.18+R(i,1)),q=abs(X-x)<26+(Y-90)*d/360&&Y>90?.75:.13;line(X,Y,X+L*(v-.5)*2,Y+L,light(rc[1]??ice,q*R(i,2)),.6+R(i,3))}
 for(let i=0;i<120;i++)rect(x+(R(i)-.5)*d*1.8,453+87*R(i,3),R(i,2)*41,1,light(rc[2]??cream,.5*R(i,5)))
}else if(id===193){
 sky(dark,shade(.33),dark);for(let i=0;i<95;i++){let x=R(i)*900,y=180+R(i,1)*350,r=4+d*R(i,4),q=rc[0]??pal[i%4];glow(x,y,2*r,light(q,.38));dot(x,y,r,light(q,.32))}
 for(let i=0;i<a;i++){let x=R(i,7)*900,y=R(i,5)*540,r=1+b*R(i,2)**3;c.save();c.translate(x,y);c.scale(1,1+v*R(i,4)*2.6);let g=c.createRadialGradient(0,-r*.34,0,0,0,r);g.addColorStop(0,'#061022c9');g.addColorStop(.74,'#12274399');g.addColorStop(1,light(rc[1]??pal[i%4],.85));dot(0,0,r,g);dot(-r*.36,-r*.46,r*.14,ice);c.restore()}
}else if(id===194){
 sky(ink,pal[0],pal[2]);dot(640,120,39,cream);
 for(let i=0;i<a;i++){let y=160+i*330/a;ridge(y,d,rc[0]?mix(rc[0],ink)(i/a*.7):shade(1-i/a),i,12+i*4);let g=c.createLinearGradient(0,y-d,0,y+d);g.addColorStop(0,'transparent');g.addColorStop(.5,light(rc[1]??ice,v*.8));g.addColorStop(1,light(pal[2],0));rect(0,y-d,W,d*2,g)}
 for(let i=0;i<b;i++)glow(900*R(i),270+260*R(i,1),95,light(rc[1]??ice,v*.16))
}else if(id===195){
 sky(ink,pal[0],ice);ridge(300,70,rc[0]??shade(.62),3,64);ridge(420,86,rc[0]?mix(rc[0],ink)(.42):ink,4,d);ridge(496,33,ice,7);
 for(let i=0;i<a;i++){let x=R(i)*900,y=R(i,2)*540,r=.38+b*R(i,7)**4;line(x,y,x+(v-.5)*r*6,y+r,light(rc[1]??ice,.32+R(i,8)*.65),r);dot(x,y,r*.5,rc[1]??ice)}
}else if(id===196){
 stars(140);rect(0,395,W,150,ink);for(let i=0;i<670;i++)rect(R(i)*900,395+R(i,4)*150,R(i,3)*56,1,light(pal[1],R(i,8)*.5));
 let x=240,y=333-a;shape(dark,0,324,200,310,373,366,497,540,0,540);shape(rc[0]??cream,x-24,333,x-12,y,x+12,y,x+24,333);shape(pal[0],x,y,x+12,y,x+24,333,x,333);rect(x-19,y-9,38,14,ink);shape(ink,x-25,y-28,x,y-47,x+25,y-28);
 c.save();c.translate(x,y-18);c.rotate((v-.5)*1.12);let g=c.createLinearGradient(0,0,740,0);g.addColorStop(0,rc[1]??cream);g.addColorStop(1,'transparent');shape(g,0,-7,750,-b,750,b,0,7);c.restore();glow(x,y-18,82,'#fffad995');rect(x-13,y-27,26,18,rc[1]??cream);
 for(let i=0;i<d;i++)glow(R(i)*900,R(i,8)*460,117,'#dcf4ff15')
}else if(id===197){
 stars(340);glow(X,231,a*1.55,light(pal[2],.27));for(let i=-b;i<=b;i++){c.beginPath();c.arc(X,231,a+i,0,TAU);c.strokeStyle=light(rc[1]??P((i+b)/(2*b)),.62*(1-abs(i)/b));c.lineWidth=1.6;c.stroke()}glow(X,231,d*4,'#fffee87a');dot(X,231,d,rc[0]??cream);ridge(472,81,ink,5,48)
}else if(id===198){
 stars(430);c.globalCompositeOperation='lighter';for(let j=0;j<a;j++)for(let x=0;x<900;x+=2){let u=x*.012+v*TAU+j*1.25,y=222+38*j+b*(.63*sin(u)+.29*cos(u*2.4)+.08*sin(u*5)),h=d*(.58+.5*R(x,j)+.15*cos(u*4)),q=rc[1]??P(.5+.38*sin(u+j));let g=c.createLinearGradient(0,y-h,0,y+12);g.addColorStop(0,'transparent');g.addColorStop(.91,light(q,.3));g.addColorStop(1,'transparent');rect(x,y-h,2,h+12,g)}c.globalCompositeOperation='source-over';ridge(447,99,dark,2,35)
}else if(id===199){
 stars(190);blocks(540,144,48);for(let i=0;i<a;i++){let x=R(i)*900,y=392+R(i,1)*95,H=b*(.28+.82*R(i,2)),q=rc[1]??pal[i%4];glow(x,y,50,q);for(let j=0;j<40;j++){let t=R(i,j),w=d*(R(j,i)-.5);line(x+w,y,x+w+(v-.5)*H*t*.49,y-H*t,light(q,.13),1.6)}dot(x,y,4,cream)}
}else if(id===200){
 blocks(238,190,50);rect(0,238,900,302,rc[0]??dark);for(let i=0;i<a;i++){let x=R(i)*900,q=pal[i%4];glow(x,227,36,q);dot(x,227,4,cream);for(let j=0;j<175;j++){let r=R(i,j),w=2+R(j,i)*b*r,l=x+(R(i+34,j)-.5)*d*r+(x-450)*r*(v-.5);rect(l-w/2,239+r*301,w,.6+R(j,i+1)*2,light(q,.8-r*.62))}}
 for(let i=0;i<5;i++)shape((rc[1]??'#edf3fc')+'44',180+i*120,392,231+i*120,392,210+i*140,447,146+i*140,447)
}else if(id===201){
 for(let i=0;i<48;i++)glow(900*R(i),540*R(i,2),62,pal[i%4]);rect(0,0,900,540,(rc[0]??'#041327')+'88');
 function twig(x,y,t,l,n){let X=x+l*cos(t),Y=y+l*sin(t);line(x,y,X,Y,(rc[1]??'#dcfaff')+'aa',.45+n*.35);if(n>0)for(let k=1;k<=3;k++)for(let s of [-1,1])twig(x+(X-x)*k/4,y+(Y-y)*k/4,t+s*d*TAU/360,l*.35,n-1)}
 for(let i=0;i<a;i++){let x=R(i)*900,y=540*(i%2),m=b*(.3+.7*R(i,4))*(.22+.95*v);for(let j=0;j<6;j++)twig(x,y,j*TAU/6+R(i,6),m,3)}
}else if(id===202){
 for(let i=0;i<a;i++){let r=25+810*R(i),t=TAU*R(i,2);c.beginPath();c.arc(X,d,r,t,t+TAU*b/360);c.lineWidth=.5+R(i,3);c.strokeStyle=light(rc[1]??P(R(i,4)),.28+.66*R(i,5));c.stroke()}ridge(464,67,dark,4,57)
}else{
 sky(ink,pal[0],pal[2],cream);glow(X,207,185,cream);dot(X,207,46,cream);for(let i=0;i<a;i++){let x=X+(R(i)-.5)*1470;shape(light(rc[1]??cream,.07+.24*R(i,1)),X,207,x,540,x+b*R(i,5),540)}
 for(let i=0;i<d;i++){let x=R(i)*900,y=120+R(i,4)*118,r=23+R(i,6)*68;if(abs(x-X)<59&&y>145)continue;
 c.save();c.translate(x,y);c.scale(1.62,.64);
 let q=rc[0]??shade(.16+y/540);
 for(let l=-4;l<=4;l++){let h=r*(.32+.43*R(i,l)+.29*(1-abs(l)/4)),u=l*r*.27,w=r*(.21*R(l,i)-.1);dot(u,w+3,h,light(pal[3],.62));dot(u,w,h,q)}
 c.restore()}ridge(425,95,shade(.43),3);ridge(500,83,dark,6,33)
}
}else if(id===180||id===190){

let base=id===190?325:560,n=id===190?3:a;
dot(664,146,52,cream);glow(664,146,130,'#fff9cd55');
for(let j=0;j<n;j++){
 let k=(j+1)/n,w=28+54*k;
 for(let i=-16;i<46;i++){let x=i*w-(id===180?v*480*k*k:0),h=(.19+R(i,j)*.66)*(id===180?b:265)*(1.2-.58*k),y=base-h;
 if(x+w<0||x>900)continue;
 let q=building(.96-k*.92);rect(x,y,w+1,h,q);rect(x+4,y-7,w*.6,8,q);line(x+8,y,x+8,y-35*R(j,i),q,2);
 for(let l=6;l<w-4;l+=9)for(let t=9;t<h;t+=12)if(R(i*71+l,j*80+t)<(id===180?d:a)/100)rect(x+l,y+t,4,3,rc[2]??(R(l,t)>.5?pal[2]:cream))
 }}
 if(id===190){rect(0,325,900,215,ink);for(let i=0;i<215;i+=2){let dx=(R(i)-.5)*b*(1+i/90)+d*sin(i*.16+v*TAU);c.globalAlpha=.77-i/360;c.drawImage(c.canvas,0,322-i,900,2,dx,325+i,900,2)}c.globalAlpha=1;line(0,325,900,325,pal[3],2)}
}else if(id===181){
 sky(ink,shade(.48));let w=840/a,h=480/b;
 for(let i=0;i<a;i++)for(let j=0;j<b;j++){let x=30+i*w,y=30+j*h,on=R(i,j)<d/100*(.18+.82*sin(Math.PI*v)**2),q=on?rc[1]??P(.42+.58*R(j,i)):shade(.1+.26*R(i,j));rect(x+3,y+4,w-6,h-8,q);rect(x+w*.49,y,2,h,ink);rect(x+2,y+3,w-4,(h-8)*R(i,j+4)*.58,'#060c2188');if(on){glow(x+w/2,y+h/2,w*.98,'#ffd7833b');if(R(i,j+8)>.56){dot(x+w*.31,y+h*.61,h*.07,ink);rect(x+w*.31-h*.07,y+h*.67,h*.14,h*.26,ink)}}line(x,y+h-2,x+w,y+h-2,shade(.58),2)}
}else if(id===182){
 for(let j=0;j<4;j++){c.beginPath();c.moveTo(0,12+j*13);c.quadraticCurveTo(X,130+j*29,900,18+j*8);c.strokeStyle=ink;c.lineWidth=1.5;c.stroke()}let y=338;rect(0,y,900,220,shade(.3));dot(X,y-72,42,cream);
 for(let s of [-1,1])for(let i=a;i>=1;i--){let k=i/a,r=.055+.97*(1-k)**2,x=X+s*910*r,Y=y+320*r,h=(550+R(i,s)*b)*r,w=1000*r;
 rect(s<0?x-w:x,Y-h,w,h,building(k*.84));line(x,Y-h,x,Y,pal[1],1);shape('#060b1a66',x,Y,x-s*w*.55,Y+160*r,x,Y+160*r);
 for(let l=0;l<5;l++)rect(x+s*17*r,Y-h+48*r+l*87*r,s*86*r,45*r,R(l,i+s)>.5?pal[2]:ink);
 if(R(i,s)<d/100){rect(x-s*37*r,Y-390*r,s*39*r,155*r,pal[1]);for(let m=0;m<4;m++)rect(x-s*30*r,Y-378*r+m*36*r,s*22*r,21*r,cream)}
 }
 for(let s of [-1,1])line(X,y,X+s*320,540,pal[2],2)
}else if(id===183){
 sky(shade(.14),shade(.53));let w=380/a,h=w*.39;
 for(let i=0;i<a;i++)for(let j=0;j<a;j++){let x=450+(i-j)*w,y=220+(i+j)*h,H=10+b*R(i,j)**2,t=y-H,z=sin(v*TAU+i*.15);
 shape(building(.42+.37*z),x-w,t,x,t+h,x,y+h,x-w,y);shape(building(.42-.37*z),x,t+h,x+w,t,x+w,y,x,y+h);shape(rc[1]??P(.25+H/(b+15)*.65),x,t-h,x+w,t,x,t+h,x-w,t);
 for(let l=9;l<H;l+=10)for(let s of [-1,1])if(R(i*37+l,j+s)<d/100)line(x+s*3,t+l+h,x+s*w*.84,t+l+h*.2,cream,2)
 }
}else if(id===184){
 rect(0,0,W,H,rc[0]??cream);let w=W/a,blocks=[];for(let i=0;i<a;i++)for(let j=0;j<540/w;j++){
 let x=i*w+9,y=j*w+8,l=w*(.33+R(i,j)*.46),h=b*(.2+.8*R(j,i)),u=h*cos(v*TAU),t=h*sin(v*TAU);
 blocks.push([x,y,l]);let pts=[];for(let dx of [0,u])for(let p of [0,l])for(let q of [0,l])pts.push([x+p+dx,y+q+(dx===0?0:t)]);let hull=d3.polygonHull(pts);c.globalAlpha=d/100;shape(pal[0],...hull.flat())}
 c.globalAlpha=1;for(let [x,y,l]of blocks){rect(x,y,l,l,ink);rect(x+3,y+3,l-6,l-6,rc[1]??pal[1]);rect(x+5,y+5,l*.35,l*.23,pal[3])}
}else if(id===185){
 sky(pal[0],pal[2],cream);let y=328;rect(0,y,900,212,shade(.2));
 for(let i=a;i>=0;i--){let t=1/(1+i*b/100),x=450*t+X*(1-t),w=d*t,Y=y+275*t,T=y-95*t;
 c.beginPath();c.rect(0,0,W,H);c.moveTo(x-w,Y);c.arc(x,T,w,Math.PI,TAU);c.lineTo(x+w,Y);c.closePath();c.fillStyle=building(.08+.89*i/a);c.fill('evenodd');c.beginPath();c.moveTo(x-w,Y);c.arc(x,T,w,Math.PI,TAU);c.lineTo(x+w,Y);c.strokeStyle=rc[0]??P(.26+.6*i/a+.14*R(i));c.lineWidth=6*t;c.stroke();line(x-w,Y,x+w,Y,pal[2],1)}
}else if(id===186){
 let y=215;dot(X,y,38,cream);
 for(let j=0;j<4;j++){let p=[[0,0],[900,0],[900,540],[0,540]],L=p[j],U=p[(j+1)%4],pt=(u,k)=>[X+(L[0]+(U[0]-L[0])*u-X)*k,y+(L[1]+(U[1]-L[1])*u-y)*k];
 for(let i=0;i<a;i++){let u=i/a,m=(i+1)/a,k=.13+d/100*R(i,j);shape(building(.14+.66*R(j,i)),...pt(u,1),...pt(m,1),...pt(m,k),...pt(u,k));for(let r=0;r<b;r++){let l=k+(1-k)*(r/b)**1.6;line(...pt(u+.15/a,l),...pt(m-.15/a,l),R(i+r,j)>.7?pal[3]:ink,1+4*l)}}}
}else if(id===187){
 sky(ink,shade(.58));rect(0,365,900,175,shade(.12));let dx=(v-.5)*820;
 for(let i=0;i<a;i++){let x=90+i*720/a,w=720/a*b/100;rect(x,82,w,218,rc[1]??cream);let g=c.createLinearGradient(0,98,0,460);g.addColorStop(0,rc[1]??pal[2]);g.addColorStop(1,'transparent');c.globalAlpha=d/100;shape(g,x,82,x+w,82,x+w+dx,460,x+dx,460);c.globalAlpha=1;shape(rc[1]??pal[2],x+dx*.75,365,x+w+dx*.75,365,x+w+dx,460,x+dx,460)}
 for(let i=0;i<520;i++)dot(R(i)*900,R(i,3)*540,R(i,7)*1.4,'#fff9d677')
}else if(id===188){
 sky(ink,shade(.26),ink);c.translate(450,270);c.rotate(v*TAU/a);glow(0,0,390,pal[0]);for(let j=0;j<b;j++)for(let i=0;i<a;i++){let r=240*Math.sqrt(j/b),t=240*Math.sqrt((j+1)/b),l=TAU*i/a,u=l+TAU/a,m=(l+u)/2;
 shape(rc[1]??P(R(i%3,j)*.98),r*cos(l),r*sin(l),t*cos(m),t*sin(m),r*cos(u),r*sin(u));shape(rc[1]??P(.15+.78*R(j,i%4)),r*cos(u),r*sin(u),t*cos(m),t*sin(m),t*cos(u+Math.PI/a),t*sin(u+Math.PI/a));c.strokeStyle=ink;c.lineWidth=d;c.stroke()}
 dot(0,0,24,cream)
}else if(id===189){
 sky(ink,pal[0],pal[2],cream);dot(X,240,60,cream);rect(0,410,900,130,shade(.4));for(let i=0;i<250;i++)rect(R(i)*900,410+130*R(i,3),R(i,4)*85,1,'#fff4bd55');
 for(let x of [175,725]){rect(x-9,360-b,18,b+72,rc[1]??ink);line(x,360-b,x,348-b,cream,3)}
 for(let [x,y]of [[-375,175],[175,725],[725,1275]]){for(let i=0;i<=a;i++){let t=i/a,p=x+(y-x)*t,q=360-b+4*t*(1-t)*d*b/100;line(p,q,p,360,rc[1]??ink,2);dot(p,359,2,cream);if(i){let z=t-1/a;line(p,q,p-(y-x)/a,360-b+4*z*(1-z)*d*b/100,rc[1]??ink,4)}}}rect(0,362,900,14,rc[1]??ink)
}else{
 sky(ink,pal[0],pal[2]);for(let i=0;i<48;i++){let h=R(i)*170;rect(i*20,330-h,22,h,shade(.33))}rect(0,335,900,205,rc[1]??ink);
 for(let i=-1;i<10;i++){let x=i*210+v*2900-1850;rect(x,204,204,138,shade(.69));rect(x,299,204,9,pal[2]);for(let j=0;j<5;j++){let z=x+8+39*j;rect(z,220,32,63,cream);if(R(j,i)<d/100){dot(z+16,244,9,ink);rect(z+6,253,20,30,ink)}}}
 rect(0,348,900,7,pal[1]);for(let i=0;i<17;i++)line(i*65,355,i*65-110,540,shade(.33),5);
 for(let i=0;i<a;i++){let x=i*900/a;rect(x,40,15,359,ink);rect(x+22,88,b,6,cream);glow(x+22+b/2,91,b,'#fff7d555')}rect(0,0,900,76,ink);rect(0,391,900,8,pal[2])
}
c.restore()}
draw();return{advance:draw,touch(x){st.v[3]=Math.round(max(0,min(100,x/9)));st.controls.v3=st.v[3];pane.refresh()},release(){}}
}

let timeGraph=true,guides=false;
function cinema(id,st,c){
const rc=st.sceneRoles??[],voyage=id>=276;
function progress(u){
 const z=b/100;
 switch(id){
 case 276:return u+z*sin(TAU*u)/TAU;
 case 277:return u-z*sin(TAU*u)/TAU;
 case 278:return 1-u**z;
 case 279:return min(1,max(0,.5+Math.sign(u-.5)*max(0,abs(u-.5)-z/2)/(1-z)));
 case 280:return u*(1-z)+(u>=.5?z:0);
 case 281:return floor(u*b+1e-8)/b;
 case 282:return 1-abs((u*b*2)%2-1);
 case 283:return u===1?1:(u*b)%1;
 case 284:return u<.25?u*1.4:u>=.75?.65+(u-.75)*1.4:.35+.30*((u-.25)*2*b%1);
 case 285:return u**z;
 case 286:return u<.43?u/.43*.74:u<.63?.74-(u-.43)*5*z:.74-z+(u-.63)/.37*(.26+z);
 default:return u
 }
}
const pos=u=>(progress(u)*2-1)*11*d/100;

let [a,b,d]=st.v,pal=palettes[st.color],dark='#101a33',gold='#fff3b7',red='#ec4a38',white='#fff6df',mix=(x,y,t)=>d3.interpolateRgb(x,y)(t),R=(x,y=0)=>{let r=sin(x*73.1+y*15.3+st.seed*7)*43758;return r-floor(r)};
let day=max(0,min(1,.5-cos(a*TAU/24))),warm=Math.exp(-(((abs(a-12)-6)/2.4)**2)),haze=mix(mix(pal[0],'#fffbdc',day),'#ffad72',warm),top=(!voyage&&rc[0])||mix(dark,'#388ac8',day),sea=rc[voyage?0:1]??mix('#08173b','#287b94',day);
function draw(){
let v=st.v[3]/100,t=v+(v*v*(3-2*v)-v)*d/100,q=t*2-1,m=b/100,Z=32,X=0,Y=5,A=0,B=0,roll=0,F=680,boat=-9;
switch(id){
case 264:A=q*.49*m;break;
case 265:B=q*.25*m;break;
case 266:F*=1+t*.9*m;break;
case 267:Z/=1+t*.9*m;break;
case 268:Z/=1+t*.9*m;F*=Z/32;break;
case 269:X=q*16*m;break;
case 270:Y+=t*20*m;Z-=t*9*m;B=Math.atan2(5-Y,Z);break;
case 271:A=-q*.72*m;X=-32*sin(A);Z=32*cos(A);break;
case 272:roll=q*m*.65;break;
case 273:Y+=q*4.4*m;break;
case 274:X=m*(sin(17*v)+.23*cos(v*46));Y+=m*.48*sin(v*31);A=m*.034*sin(v*22);roll=m*.034*cos(37*v);B=m*.017*cos(v*53);break;
case 275:boat=q*17*m;X=boat;Y=3.4;B=-.08;F=780;break
}
if(id>=276){boat=pos(v);Y=6.8;B=-.126}
let co=cos(A),si=sin(A),cp=cos(B),sp=sin(B),H=270+F*sp/cp;
function P(x,y,z){let u=x-X,w=z+Z,r=si*u+co*w,l=r*cp+(y-Y)*sp;return l<1?null:[450+F*(co*u-si*w)/l,270-F*((y-Y)*cp-r*sp)/l]}
function poly(col,...pts){if(pts.includes(null))return;c.fillStyle=col;c.beginPath();for(let pt of pts)c.lineTo(...pt);c.closePath();c.fill()}
function line(p,q,col,w=1){if(!p||!q)return;c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(...p);c.lineTo(...q);c.stroke()}
function dot(p,r,col){if(!p)return;c.beginPath();c.arc(...p,r,0,TAU);c.fillStyle=col;c.fill()}
function grad(y,z,q,r){let g=c.createLinearGradient(0,y,0,z);g.addColorStop(0,q);g.addColorStop(1,r);return g}
c.save();c.translate(450,270);c.rotate(roll);c.translate(-450,-270);
c.fillStyle=grad(H-460,H,top,haze);c.fillRect(-850,-1400,2600,3800);
dot(P(-72,59,245),F*.05,gold);
for(let i=0;i<65;i++){let x=R(i)*600-300,y=R(i,1)*94+19;line(P(x,y,218),P(x+R(i,3)*44,y,218),'#fff8dc3d',1+R(i,5)*4)}
c.fillStyle=grad(H,H+340,mix(haze,sea,.52),sea);c.fillRect(-850,H,2600,2600);
for(let j=0;j<3;j++){let z=176-34*j,pts=[],h=i=>23-j*4+9*sin(i*.23+j)+5*cos(i*.47)+R(i,j)*4;
for(let i=-115;i<=115;i++){let p=P(i*3,h(i),z);if(p)pts.push(p)}
if(pts.length)poly(mix(haze,dark,.26+j*.15),...pts,[pts.at(-1)[0],H],[pts[0][0],H])}
for(let i=0;i<930;i++){let x=150*R(i)-75,z=R(i,2)*56-16;line(P(x,0,z),P(x+.25+R(i,3)*1.3,0,z),i%6?'#accfeb45':'#ffefbb84',R(i,6)*1.4+.4)}
for(let j=0;j<2;j++){let z=59-j*28;
for(let i=-37;i<=37;i++){
 let x=4*i+j*1.6,w=2.9+R(i,j),h=(4+15*R(i,5+j))*(1-j*.46),q=mix(dark,pal[0],R(i,9)*.62),p=P(x,h,z);
 if(!p||p[0]<-320||p[0]>1220)continue;
 let u=x<X?x+w:x;poly(dark,P(u,0,z),P(u,h,z),P(u,h,z+w),P(u,0,z+w));
 if(Y>h)poly(pal[1],p,P(x+w,h,z),P(x+w,h,z+w),P(x,h,z+w));
 poly(q,p,P(x+w,h,z),P(x+w,0,z),P(x,0,z));line(p,P(x,h+R(i,6)*2,z),q,2);
 for(let l=1;l<h-.4;l+=1.4)for(let k=0;k<3;k++)if(R(i*7+k,l)>.55)line(P(x+.35+k,l,z),P(x+.86+k,l,z),R(i,l)>.5?gold:pal[2],1.7);
 if(j)for(let l=0;l<10;l++){let x1=x+R(i,l)*2;line(P(x1,0,z-l*.8),P(x1+.56,0,z-l*.8),'#ffdf8866',1.3)}
}}
for(let i=-15;i<15;i++){let p=(u,y)=>P(i*8+u,y,17);line(p(0,0),p(0,3),dark,6);line(p(0,3),p(8,3),dark,5);line(p(0,3.4),p(8,3.4),dark);line(p(0,3),p(0,4.6),dark);dot(p(0,4.6),2,gold)}
function band(y,Y,r,R,col){let angle=Math.atan2(X,Z),p=(v,w,h)=>P(w*sin(v),h,-w*cos(v));
for(let j=-6;j<6;j++){let u=angle+j*Math.PI/12,U=u+Math.PI/12;poly(mix(col,dark,.04+.18*(1+sin(u))),p(u,r,y),p(U,r,y),p(U,R,Y),p(u,R,Y))}
if(Y<camY)poly(col,...d3.range(24).map(i=>p(i*TAU/24,R,Y)))}
let camY=Y;
band(0,.65,4.5,4.2,dark);
for(let i=0;i<5;i++)band(.65+i*1.7,.65+(i+1)*1.7,1.75-.155*i,1.75-.155*(i+1),i%2?rc[voyage?1:2]??red:white);
band(9.15,9.45,1.5,1.5,dark);band(9.45,10.55,.88,.88,voyage?gold:rc[3]??gold);
for(let j=0;j<8;j++){let t=j*TAU/8;line(P(.9*sin(t),9.45,.9*cos(t)),P(.9*sin(t),10.55,.9*cos(t)),dark,2)}
band(10.55,11.48,1.25,.08,red);line(P(0,11.4,0),P(0,12.2,0),dark,2);
function vessel(at){let boatPt=(x,y)=>P(at+x,y,id>=276?-10.3:-5);
poly(rc[voyage?2:4]??dark,boatPt(-2.9,1),boatPt(3.2,1),boatPt(2.1,.1),boatPt(-2.2,.1));poly(voyage?rc[3]??white:white,boatPt(-1.6,1),boatPt(-1.5,2.05),boatPt(.9,2.05),boatPt(1.1,1));line(boatPt(-1.3,1.6),boatPt(.7,1.6),dark,4);line(boatPt(-.6,2),boatPt(-.6,3.65),dark,1.6);poly(voyage?rc[4]??red:red,boatPt(-.6,3.65),boatPt(-1.7,3.37),boatPt(-.6,3.12));line(boatPt(-3,.1),boatPt(-7,.05),white,1.6);
}
if(id===287){c.save();for(let i=7;i>=1;i--){let u=v-i*b/100;if(u<0)continue;c.globalAlpha=(8-i)*.094;vessel(pos(u))}c.restore()}
vessel(boat);
if(id===269||id===275)for(let i=-4;i<=4;i++){let x=7*i;line(P(x,0,-12),P(x,2,-12),dark,8);line(P(x,1.6,-12),P(x+7,1.6,-12),dark,3)}
c.restore();
if(id>=276&&c===ctx&&timeGraph){
 c.save();let x=206,y=508,w=496,h=70,L='#ffe694',gray='#9daec4',a1=progress(v);
 c.fillStyle='#071225e8';c.fillRect(0,414,900,126);
 c.font='bold 17px sans-serif';c.fillStyle=white;c.fillText('再生時間',28,451);c.fillText('航路の位置',734,451);
 c.font='bold 26px monospace';c.fillStyle=L;c.fillText((4*v).toFixed(2)+' s',28,490);c.fillText(Math.round(a1*100)+' %',734,490);
 for(let j=0;j<5;j++){let X=x+j*w/4;line([X,y],[X,y-h],'#354766');c.fillStyle=gray;c.font='13px monospace';c.fillText(j+'s',X-7,y+19)}
 line([x,y-h],[x+w,y-h],'#354766');line([x,y],[x+w,y],'#354766');c.setLineDash([4,5]);line([x,y],[x+w,y-h],gray);c.setLineDash([]);
 c.beginPath();for(let i=0;i<=w;i++)c.lineTo(x+i,y-h*progress(i/w));c.strokeStyle=L;c.lineWidth=2.6;c.stroke();
 line([x+w*v,y],[x+w*v,y-h],'#fff9dc9c',1.6);dot([x+w*v,y-h*a1],5.5,white);dot([x+w*v,y-h*a1],3,red);c.restore()
}
if(id<276&&guides&&c===ctx){for(let x of [300,600])line([x,0],[x,540],'#ffffff99');for(let y of [180,360])line([0,y],[900,y],'#ffffff99');line([440,270],[460,270],white,2);line([450,260],[450,280],white,2)}
}
draw();return{advance:draw,touch(x){st.v[3]=Math.round(max(0,min(100,x/9)));st.controls.v3=st.v[3];pane.refresh()},release(){}}
}

let reversePress=false,soloPlate=-1;
let inspectCloth=false,warpGrid=false,travel=false,deltaView=false,satView=false,hourView=false,hourBank=null,invertZ=false,monoMark=false;
$('monoMark').onclick=()=>{pauseCut();monoMark=!monoMark;$('monoMark').setAttribute('aria-pressed',monoMark);$('monoMark').textContent=monoMark?'色を戻す':'単色';start()};
$('invertZ').onclick=()=>{pauseCut();invertZ=!invertZ;$('invertZ').setAttribute('aria-pressed',invertZ);$('invertZ').textContent=invertZ?'高低を戻す':'高低反転';start()};
$('hourView').onclick=()=>{pauseCut();hourView=!hourView;$('hourView').setAttribute('aria-pressed',hourView);$('hourView').textContent=hourView?'風景に戻す':'時刻マップ';sim.advance()};
$('satView').onclick=()=>{pauseCut();satView=!satView;$('satView').setAttribute('aria-pressed',satView);$('satView').textContent=satView?'色に戻す':'彩度を見る';sim.advance()};
$('deltaView').onclick=()=>{pauseCut();deltaView=!deltaView;$('deltaView').setAttribute('aria-pressed',deltaView);$('deltaView').textContent=deltaView?'結果に戻す':'差分';sim.advance()};
$('travel').onclick=()=>{pauseCut();travel=!travel;$('travel').setAttribute('aria-pressed',travel);$('travel').textContent=travel?'色に戻す':'移動距離';sim.advance()};
$('warpGrid').onclick=()=>{pauseCut();warpGrid=!warpGrid;$('warpGrid').setAttribute('aria-pressed',warpGrid);$('warpGrid').textContent=warpGrid?'方眼を隠す':'方眼';start()};

const env={
  layer,cinema,palettes,$,W,H,TAU,bg,
  get ctx(){return ctx},
  get pane(){return pane},
  get plainType(){return plainType},
  get reversePress(){return reversePress},
  get soloPlate(){return soloPlate},
  get inspectCloth(){return inspectCloth},
  get warpGrid(){return warpGrid},
  get travel(){return travel},
  get deltaView(){return deltaView},
  get satView(){return satView},
  get hourView(){return hourView},
  get hourBank(){return hourBank},
  get invertZ(){return invertZ},
  get monoMark(){return monoMark},
  set hourBank(value){hourBank=value}
};
function create(id,st,c,one=false,previewScale){
  if(st.baseColor!=null)st={...st,color:st.baseColor};
  if(plugins.has(id)){
    const item=plugins.get(id);
    const pickInk=canvasPicker(id+1,st.roles);
    const art=st.tone&&hasObjects(id)?(hasLayers(id)?sceneInk(st.tone):objectInk(st.tone)):null;
    let frame=(st.frame??0)-1;
    function redraw(){
      c.save();
      try {item.draw({ctx:c,width:W,height:H,values:st.v,seed:st.seed,palette:art?.palette??palettes[st.color],art,frame,p,d3,previewScale,pickInk,roles:st.roles})}
      finally {c.restore()}
    }
    function advance(){frame++;redraw()}
    advance();
    return {advance,redraw,getFrame:()=>frame,touch(){},release(){}};
  }
  if(id>=288)return renderers[floor((id-288)/12)](id,st,c,env);
if(id>=264)return cinema(id,{...st,sceneRoles:st.roles},c);
if(id>=204)return harbor(id,st,c);if(id>=180)return architecture(id,st,c);
if(id>=144)return typeScene(id,st,c);
if(id>=132){let v=drawTown(id,st,c);v.advance();return v}
if(id>=120){let view=drawLand(id,st,c);view.advance();return view}
if(id>=84&&id<96){
 let result=transform(id,st);
 function render(){
 c.save();c.drawImage(result,0,0);let x=Math.round(split*W);
 if(c===ctx&&x>0){c.drawImage(source,0,0,x,H,0,0,x,H);if(x<W){c.fillStyle='white';c.fillRect(x-1,0,2,H);c.beginPath();c.arc(x,270,19,0,TAU);c.fill();c.fillStyle='#141923';c.font='bold 20px Arial';c.textAlign='center';c.fillText('↔',x,276)}}
 c.restore()
 }
 render();return {result,advance:render,touch:(x)=>{split=Math.max(0,Math.min(1,x/W));if(split<.02)split=0;if(split>.98)split=1;render()},release:()=>{}}
}

if(id<84||id>=96&&id<108)c=markEarlyScene(c,id,c===ctx||st.roles?.some(Boolean));
const role=c.mark??((n,v)=>v);
let [a,b,d,e]=st.v,t=0,z=st.seed,rand=()=>((z=Math.imul(z,1664525)+1013904223>>>0)/4294967296),r=n=>rand()*n,pts=n=>Array.from({length:n},(_,i)=>({x:r(W),y:r(H),u:r(2)-1,v:r(2)-1,i})),pal=palettes[st.color],gradient=d3.interpolateRgbBasis(pal),lut=d3.range(256).map(i=>gradient(i/255)),color=f=>lut[max(0,min(255,floor(f*255)))];
p.noiseSeed(z);p.noiseDetail(id===6?b:4,.5);
function clear(alpha=1){c.globalAlpha=alpha;c.fillStyle=bg;c.fillRect(0,0,W,H);c.globalAlpha=1}
function dot(x,y,size,col){c.fillStyle=col;c.beginPath();c.arc(x,y,size,0,TAU);c.fill()}
function line(x,y,X,Y,col,w=1){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
function move(q,v){q.x+=q.u*v;q.y+=q.v*v;if(q.x<0||q.x>W)q.u*=-1;if(q.y<0||q.y>H)q.v*=-1}
clear();let step,touch=()=>{},release=()=>{},warm=1;
if(id===0){
let A=pts(a);warm=48;
step=()=>{clear(1-e/100);c.globalAlpha=.58;for(let q of A){
let angle=p.noise(q.x*b/H,q.y*b/H,t*.0016)*TAU*2.2,X=q.x+d*cos(angle),Y=q.y+d*sin(angle);
line(q.x,q.y,X,Y,color(.52+.45*sin(angle*.52+q.i%5*.34)),.95);
q.x=X;q.y=Y;if(X<0||X>W||Y<0||Y>H||rand()<.006){q.x=r(W);q.y=r(H)}
}c.globalAlpha=1}
}else if(id===1){
let A=pts(a);warm=30;
step=()=>{clear(.24);for(let q of A){let X=0,Y=0,U=0,V=0,m=0,h=0,n=0;
for(let j of A){let x=j.x-q.x,y=j.y-q.y,l=x*x+y*y;if(!l||l>4900)continue;n++;X+=x;Y+=y;U+=j.u;V+=j.v;if(l<400){m-=x/l;h-=y/l}}
if(n){q.u+=b*(U/n-q.u)+d*X/n+e*m;q.v+=b*(V/n-q.v)+d*Y/n+e*h}
let L=Math.hypot(q.u,q.v)||1;q.u*=2.4/L;q.v*=2.4/L;
q.x=(q.x+q.u+W)%W;q.y=(q.y+q.v+H)%H;
c.save();c.translate(q.x,q.y);c.rotate(Math.atan2(q.v,q.u));c.fillStyle=color(.6+.38*q.u/2.4);c.beginPath();c.moveTo(8,0);c.lineTo(-6,4);c.lineTo(-3,0);c.lineTo(-6,-4);c.fill();c.restore()}
}
}else if([2,4,6].includes(id)){
let w=225,h=135,N=w*h,buf=document.createElement('canvas');buf.width=w;buf.height=h;let g=buf.getContext('2d'),img=g.createImageData(w,h),rgb=[bg,...pal].map(x=>d3.rgb(x)),map=d3.range(256).map(i=>d3.rgb(d3.interpolateRgbBasis(rgb)(i/255)));
const cover=c.field?.(w,h);function raster(fn){for(let i=0;i<N;i++){let f=max(0,min(255,floor(fn(i%w,floor(i/w),i)*255))),col=map[f];if(cover)cover[i]=0xff000000|f;img.data[i*4]=col.r;img.data[i*4+1]=col.g;img.data[i*4+2]=col.b;img.data[i*4+3]=255}g.putImageData(img,0,0);c.drawImage(buf,0,0,W,H)}
if(id===2){
let A=new Float32Array(N).fill(1),B=new Float32Array(N),C=A.slice(),D=B.slice();
touch=(x,y)=>{for(let j=-3;j<=3;j++)for(let l=-3;l<=3;l++){let i=floor(x/4)+l+w*(floor(y/4)+j);if(i>=0&&i<N)B[i]=1}};
pts(65).forEach(q=>touch(q.x,q.y));
function lap(f,i){return .2*(f[i-1]+f[i+1]+f[i-w]+f[i+w])+.05*(f[i-w-1]+f[i-w+1]+f[i+w-1]+f[i+w+1])-f[i]}
function iterate(n){while(n--){for(let i=w+1;i<N-w-1;i++){if(i%w===0||i%w===w-1)continue;let x=A[i],y=B[i],v=x*y*y;C[i]=x+.16*lap(A,i)-v+a*(1-x);D[i]=y+d*lap(B,i)+v-(a+b)*y}
let tmp=A;A=C;C=tmp;tmp=B;B=D;D=tmp}}
iterate(330);step=()=>{iterate(e);raster((x,y,i)=>B[i]*2.65)}
}else if(id===4){let A=pts(a);A.forEach(q=>q.y=100+q.y*.63);step=()=>{A.forEach(q=>move(q,e));raster((x,y)=>{let f=0;for(let q of A)f+=b*b/(1+(x*4-q.x)**2+(y*4-q.y)**2);return f<d? .09*(f/d)**4:.45+.53*exp(-(f-d)*1.4)})}}
else step=()=>raster((x,y)=>.5+(p.noise(x*a/h,y*a/h,t*e)-(1-.5**b)*.5)*d)
}else if(id===3){
let A=pts(a);touch=(x,y)=>{let q=d3.least(A,q=>(x-q.x)**2+(y-q.y)**2);q.x=x;q.y=y};
step=()=>{clear();A.forEach(q=>move(q,b));let cells=d3.Delaunay.from(A,q=>q.x,q=>q.y).voronoi([0,0,W,H]);for(let q of A){let poly=cells.cellPolygon(q.i);if(!poly)continue;c.beginPath();for(let [x,y] of poly)c.lineTo(x+(q.x-x)*d,y+(q.y-y)*d);c.closePath();c.fillStyle=color(.15+.8*q.x/W+.13*sin(q.y/60));c.globalAlpha=.64;c.fill();c.globalAlpha=1;dot(q.x,q.y,2,role(2,pal[3]))}}
}else if(id===5){
let w=floor(W/a),h=floor(H/a),A=Uint16Array.from({length:w*h},()=>rand()<b?1:0),B=A.slice();
touch=(x,y)=>{for(let j=-2;j<=2;j++)for(let l=-2;l<=2;l++)A[floor(x/a)+l+(floor(y/a)+j)*w]=1};
step=()=>{clear();for(let i=0;i<A.length;i++){let x=i%w,y=floor(i/w);if(A[i]){c.fillStyle=color(min(1,.27+A[i]*.07));c.fillRect(x*a,y*a,a-1,a-1)}
if(t%e)continue;let n=0;for(let j=-1;j<=1;j++)for(let l=-1;l<=1;l++)if((j||l)&&A[(x+l+w)%w+w*((y+j+h)%h)])n++;B[i]=A[i]?(n===2||n===3?min(99,A[i]+1):0):+(n===d)}
if(!(t%e))[A,B]=[B,A]}
}else if(id===7){
let phase=r(TAU),str='F';for(let i=1;i<a;i++)str=str.replaceAll('F','F[+F][-F]F');
step=()=>{clear();let x=450,y=525,h=-Math.PI/2,l=430/2**(a-1),depth=0,stack=[];
for(let j=0;j<str.length;j++){let v=str[j];if(v==='F'){let X=x+l*cos(h),Y=y+l*sin(h);line(x,y,X,Y,role(depth?2:1,color(.18+depth/a)),max(.8,5*.6**depth));x=X;y=Y}
else if(v==='['){stack.push([x,y,h,l,depth]);depth++;l*=d}
else if(v===']')[x,y,h,l,depth]=stack.pop();else h+=((v==='+'?1:-1)*b+e*sin(phase+t*.035+j*.2))*Math.PI/180}}
}else if(id===8){
let w=floor(W/a),h=floor(H/a),A=new Uint8Array(w*h),cx=w>>1,cy=h>>1,R=1,x,y,n=0;
function stick(){A[y*w+x]=1;R=max(R,Math.hypot(x-cx,y-cy));dot((x+.5)*a,(y+.5)*a,a*.61,color(.55+.44*cos(n++*.004)))}
function spawn(){let h0=r(TAU);x=cx+Math.round((R+5)*cos(h0));y=cy+Math.round((R+5)*sin(h0))}
x=cx;y=cy;stick();spawn();
function walk(count){while(count--&&R<cy-2){if(x<1||x>=w-1||y<1||y>=h-1||(x-cx)**2+(y-cy)**2>(R+16)**2){spawn();continue}
let i=y*w+x;if((A[i+1]||A[i-1]||A[i+w]||A[i-w])&&rand()<b){stick();spawn();continue}
let m=floor(r(4)),u=x+(m===0)-(m===1),v=y+(m===2)-(m===3);if(!A[v*w+u]){x=u;y=v}}}
walk(260000);step=()=>walk(d)
}else if(id===9){
let w=Math.ceil(W/b)+2,h=Math.ceil(H/b)+2,gen=d3.contours().size([w,h]).thresholds(d3.range(a).map(i=>.12+.7*i/a)),path=d3.geoPath(d3.geoIdentity().scale(b).translate([-b,-b]),c);
step=()=>{clear();let f=gen(d3.range(w*h).map(i=>p.noise(i%w*b*d/H,Math.floor(i/w)*b*d/H,t*e)));for(let g of f){c.beginPath();path(g);c.strokeStyle=color(g.value);c.lineWidth=1.6;c.stroke()}}
}else if(id===10){
let A=[],x=450,y=320;warm=60;touch=(u,v)=>{x=u;y=v};
step=()=>{clear(.28);for(let i=0;i<a;i++){let h=r(TAU),l=r(d);A.push({x,y,u:l*cos(h),v:l*sin(h)-2,n:0})}
A=A.filter(q=>q.n++<e);c.globalCompositeOperation='lighter';for(let q of A){q.v+=b;q.u*=.99;q.v*=.99;c.globalAlpha=1-q.n/e;dot(q.x+=q.u,q.y+=q.v,1.6,color(1-q.n/e))}c.globalAlpha=1;c.globalCompositeOperation='source-over'}
}else if(id===11){
let A=pts(a).filter(q=>((q.x-450)/425)**2+((q.y-235)/221)**2<1),nodes=[{x:450,y:526}],seen=new Set();warm=37;
touch=(x,y)=>{for(let j=0;j<24;j++)A.push({x:x+r(70)-35,y:y+r(70)-35})};
step=()=>{clear();let tree=d3.quadtree(nodes,q=>q.x,q=>q.y);nodes.forEach(q=>{q.u=q.v=0});
A=A.filter(q=>{let j=tree.find(q.x,q.y,e);if(j){let l=Math.hypot(q.x-j.x,q.y-j.y);if(l<max(b,d))return false;j.u+=(q.x-j.x)/l;j.v+=(q.y-j.y)/l}dot(q.x,q.y,1.3,role(2,'#446459'));return true});
let more=[];for(let q of nodes){if(q.parent)line(q.x,q.y,q.parent.x,q.parent.y,color(.2+.8*q.age/110),max(1,5-q.age*.05));let l=Math.hypot(q.u,q.v);if(!l)continue;let x=q.x+b*q.u/l,y=q.y+b*q.v/l,key=Math.round(x)+','+Math.round(y);if(!seen.has(key)&&nodes.length<5000){seen.add(key);more.push({x,y,parent:q,age:(q.age||0)+1})}}
if(!more.length&&nodes.length===1&&A.length){let q=nodes[0];more.push({x:450,y:q.y-b,parent:q,age:1})}
nodes.push(...more)}
}else if(id===12){
let phase=r(TAU);step=()=>{clear();for(let i=0;i<a;i++){let h=i*b*TAU/360+phase+t*e,l=260*sqrt(i/a);dot(450+l*cos(h),270+l*sin(h),d,role(i<a/3?1:2,color(.15+.84*i/a)))}}
}else if(id===13||id===14){
let u=0,x,y,phase=r(TAU);warm=44;
step=()=>{if(u>260){clear();u=0}c.globalAlpha=.66;for(let i=0;i<350;i++){
let X,Y;if(id===13){let f=245/(a-b+d),v=u*(a-b)/b;X=450+f*((a-b)*cos(u+phase)+d*cos(phase-v));Y=270+f*((a-b)*sin(u+phase)+d*sin(phase-v))}
else{let f=exp(-d*u);X=450+f*400*sin(a*u+phase);Y=270+f*245*sin(b*u+phase+e)}
if(u)line(x,y,X,Y,color(.55+.45*sin(u*.08)),id===13?e:.8);x=X;y=Y;u+=.009}c.globalAlpha=1}
}else if(id===15){
let phase=r(TAU),anchor;touch=(x,y)=>anchor=[x,y];step=()=>{clear();let [x,y]=anchor||[450+140*cos(phase+t*e),270+105*sin(phase+t*e)];for(let j=0;j<2;j++){c.lineWidth=d;c.strokeStyle=role(j+1,pal[j+2]);c.globalAlpha=.76;for(let l=a;l<1080;l+=j?a*b:a){c.beginPath();c.arc(j?x:450,j?y:270,l,0,TAU);c.stroke()}}c.globalAlpha=1}
}else if([16,17,20].includes(id)){
let w=450,h=270,buf=document.createElement('canvas');buf.width=w;buf.height=h;let g=buf.getContext('2d'),img=g.createImageData(w,h),pixels=new Uint32Array(img.data.buffer),colors=[bg,...lut].map(x=>{let q=d3.rgb(x);return (255<<24)+(q.b<<16)+(q.g<<8)+q.r}),phase=r(TAU),sources=[],field=new Float32Array(w*h),imag=field.slice(),cache=new Uint16Array(w*h);
const cover=c.field?.(w,h);function waves(){field.fill(0);imag.fill(0);for(let [u,v] of sources)for(let i=0;i<w*h;i++){let l=TAU*Math.hypot(i%w*2-u,floor(i/w)*2-v)/b;field[i]+=sin(l)/a;imag[i]+=cos(l)/a}}
if(id===17){for(let i=0;i<a;i++){let h=phase+i*TAU/a;sources.push([450+e*cos(h),270+e*sin(h)])}waves();touch=(x,y)=>{sources[0]=[x,y];waves()}}
if(id===20)for(let i=0;i<w*h;i++){let x=(i%w-225)/82/e,y=(floor(i/w)-135)/82/e,n=0;while(n<d&&x*x+y*y<4){let X=x*x-y*y+a;y=2*x*y+b;x=X;n++}cache[i]=n}
let M=d3.range(w).map(x=>cos(x*a*Math.PI/w)),N=d3.range(w).map(x=>cos(x*b*Math.PI/w));
step=()=>{let f=cos(t*d),l=sin(t*d),mix=1+e*sin(t*.022+phase);for(let y=0;y<h;y++){
let U=cos(y*b*Math.PI/h),V=cos(y*a*Math.PI/h)*mix;
for(let x=0;x<w;x++){let i=y*w+x,val;
if(id===16)val=exp(-abs(M[x]*U-N[x]*V)/d);
else if(id===17)val=.5+.499*(field[i]*f-imag[i]*l);
else val=cache[i]===d?0:.5+.49*sin(2.8*Math.log(1+cache[i])+t*.025+phase);
if(cover)cover[i]=0xff000000|Math.round(val*255);pixels[i]=colors[Math.round(val*256)]}}
g.putImageData(img,0,0);c.drawImage(buf,0,0,W,H)}
}else if(id===18){
let x=rand(),y=rand(),f=242/(1+max(abs(d),abs(e)));warm=10;
step=()=>{if(t%40===0)clear(.12);c.globalAlpha=.09;for(let i=0;i<15000;i++){let X=sin(a*y)+d*cos(a*x);y=sin(b*x)+e*cos(b*y);x=X;c.fillStyle=color(.52+.43*sin(x+y));c.fillRect(450+f*x,270+f*y,1,1)}c.globalAlpha=1}
}else if(id===19){
let x=rand(),y=1,v=1,list=[],ptr=0;
function tick(){let h=.005,X=a*(y-x),Y=x*(b-v)-y,Z=x*y-d*v,u=x+h*X/2,m=y+h*Y/2,n=v+h*Z/2;x+=h*a*(m-u);y+=h*(u*(b-n)-m);v+=h*(u*m-d*n);list[ptr++%5000]=[x,y,v]}
for(let i=0;i<5000;i++)tick();
step=()=>{clear();for(let i=0;i<15;i++)tick();let f=250/(b*.87+3),u=t*e,X,Y;for(let i=0;i<5000;i++){let [x,y,z]=list[(i+ptr)%5000],j=450+f*(x*cos(u)-y*sin(u))*1.45,l=270-f*(z-b*.94);if(i)line(X,Y,j,l,role(i<2500?1:2,color(i/5000)),1);X=j;Y=l}}
}else if(id===21){
let w=Math.ceil(W/a),h=Math.ceil(H/a),A=d3.range(w*h).map(()=>rand()<b);touch=(x,y)=>{let i=floor(y/a)*w+floor(x/a);A[i]=!A[i]};
step=()=>{clear();if(t&&t%e===0){let j=floor(r(A.length));A[j]=!A[j]}A.forEach((v,i)=>{let x=i%w*a,y=floor(i/w)*a;for(let j=+v;j<4;j+=2){c.strokeStyle=color(.55+.43*sin(x*.006+y*.007+t*.025));c.lineWidth=a*d;c.beginPath();c.arc(x+(j===1||j===2?a:0),y+(j>=2?a:0),a/2,j*TAU/4,(j+1)*TAU/4);c.stroke()}})}
}else if(id===22){
let A=[];warm=8;step=()=>{if(A.length>2400)return;for(let i=0;i<e;i++){let x=r(W),y=r(H),l=min(a,x,W-x,y,H-y);for(let q of A){if(l<b)break;if(abs(x-q.x)<l+q.l+d)l=min(l,Math.hypot(x-q.x,y-q.y)-q.l-d)}
if(l<b)continue;A.push({x,y,l});let col=color(.3+.67*sqrt(l/a));c.globalAlpha=.22;dot(x,y,l,col);c.globalAlpha=1;c.strokeStyle=role(2,col);c.lineWidth=1.3;c.stroke();dot(x,y,l*.18,col)}}
}else if(id===23){
let A=d3.range(110).map(i=>{let h=i*TAU/110,l=115+r(9);return {x:450+l*cos(h),y:270+l*sin(h)}});warm=95;
step=()=>{clear();let B=[],grid=new Map(),cell=q=>floor(q.x/a)+200*floor(q.y/a);for(let q of A){let j=cell(q);if(!grid.has(j))grid.set(j,[]);grid.get(j).push(q)}
A.forEach((q,i)=>{let prev=A[(i+A.length-1)%A.length],next=A[(i+1)%A.length],u=d*(prev.x+next.x-2*q.x),v=d*(prev.y+next.y-2*q.y),j=cell(q);
for(let m=-1;m<=1;m++)for(let n=-1;n<=1;n++){let arr=grid.get(j+m+n*200);if(arr)for(let o of arr){let x=q.x-o.x,y=q.y-o.y,L=sqrt(x*x+y*y);if(L&&L<a){let f=b*(1-L/a);u+=x*f;v+=y*f}}}
let f=min(1,2/(Math.hypot(u,v)||1));B.push({x:min(887,max(13,q.x+u*f)),y:min(527,max(13,q.y+v*f))});
if(A.length<1900&&Math.hypot(next.x-q.x,next.y-q.y)>e&&rand()<.25)B.push({x:(q.x+next.x)/2,y:(q.y+next.y)/2});
line(q.x,q.y,next.x,next.y,color(.55+.43*sin(i*TAU/A.length*4)),2.2)});A=B}
}else if(id===24){
const w=300,h=180,n=w*h,buf=document.createElement('canvas');buf.width=w;buf.height=h;
let g=buf.getContext('2d'),im=g.createImageData(w,h),pix=new Uint32Array(im.data.buffer),colors=[bg,...lut].map(v=>{let q=d3.rgb(v);return (255<<24)+(q.b<<16)+(q.g<<8)+q.r}),A=new Float32Array(n),B=A.slice(),agents=pts(a).map(q=>[q.x/3,q.y/3,r(TAU)]),ang=d*TAU/360;
function idx(x,y){return floor(x+w)%w+(floor(y+h)%h)*w}
touch=(x,y)=>{for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)A[idx(x/3+i,y/3+j)]=4};
const cover=c.field?.(w,h);function sense(x,y,u){return A[idx(x+b*cos(u),y+b*sin(u))]}
warm=70;step=()=>{for(let q of agents){let [x,y,u]=q,L=sense(x,y,u-ang),R=sense(x,y,u+ang),F=sense(x,y,u);
if(F<max(L,R))u+=(F<min(L,R)?rand()<.5?-1:1:L>R?-1:1)*.42;
q[2]=u+r(.11)-.055;q[0]=(x+cos(u)+w)%w;q[1]=(y+sin(u)+h)%h;A[idx(q[0],q[1])]+=.47}
for(let i=0;i<n;i++){let v=A[i]*4+A[i%w?i-1:i+w-1]+A[i%w===w-1?i-w+1:i+1]+A[(i+n-w)%n]+A[(i+w)%n];B[i]=v*(1-e)/8;if(cover)cover[i]=0xff000000|floor(255*(1-exp(-B[i]*1.18)));pix[i]=colors[floor(256*(1-exp(-B[i]*1.18)))]}
let tmp=A;A=B;B=tmp;g.putImageData(im,0,0);c.drawImage(buf,0,0,W,H)}
}else if(id===25||id===26){
let w=floor(W/a),h=floor(H/a),N=w*h,X=i=>(i%w+.5)*a+(W-w*a)/2,Y=i=>(floor(i/w)+.5)*a+(H-h*a)/2,source=w*(h>>1),goal=source+w-1,seen=new Uint8Array(N),prev=new Int32Array(N).fill(-1);
function adj(i){return [i-w,i+w,i-1,i+1].filter(j=>j>=0&&j<N&&abs(j%w-i%w)<=1)}
if(id===25){
let path=[source];seen[source]=1;warm=10;
step=()=>{clear();for(let j=0;j<e&&path.length;j++){let i=path.at(-1),opts=adj(i).filter(v=>!seen[v]);if(!opts.length){path.pop();continue}
let f=i+i-prev[i],u=opts.includes(f)&&rand()<b?f:opts[floor(r(opts.length))];prev[u]=i;seen[u]=1;path.push(u)}
c.lineCap='round';for(let i=0;i<N;i++)if(prev[i]>=0)line(X(i),Y(i),X(prev[i]),Y(prev[i]),color(.22+.44*i/N),a*d);
for(let i=1;i<path.length;i++)line(X(path[i-1]),Y(path[i-1]),X(path[i]),Y(path[i]),role(2,pal[3]),a*d*.38);
if(path.length)dot(X(path.at(-1)),Y(path.at(-1)),a*.42,'white');c.lineCap='butt'}
}else{
let cost=d3.range(N).map(i=>p.noise(X(i)*d/H,Y(i)*d/H)),dist=cost.map(()=>Infinity),front=new Set([source]);dist[source]=0;
touch=(x,y)=>goal=min(w-1,max(0,floor((x-(W-w*a)/2)/a)))+w*min(h-1,max(0,floor((y-(H-h*a)/2)/a)));
warm=12;step=()=>{for(let j=0;j<e&&front.size&&!seen[goal];j++){
let v=d3.least(front,i=>dist[i]);seen[v]=1;front.delete(v);for(let u of adj(v)){let f=dist[v]+1+b*cost[u]**3;if(f<dist[u]){prev[u]=v;dist[u]=f;front.add(u)}}}
clear();for(let i=0;i<N;i++){c.globalAlpha=seen[i]?.96:.42;c.fillStyle=front.has(i)?pal[3]:color(cost[i]);c.fillRect(X(i)-a/2,Y(i)-a/2,a-1,a-1)}
c.globalAlpha=1;if(seen[goal])for(let j=goal;prev[j]>=0;j=prev[j])line(X(j),Y(j),X(prev[j]),Y(prev[j]),'white',3);
for(let v of [source,goal]){dot(X(v),Y(v),8,bg);dot(X(v),Y(v),5,role(2,'white'))}}
}
}else if(id===27){
let A=d3.range(a).map(()=>[r(TAU),e+r(2*d)-d]),history=[];warm=48;
step=()=>{clear();let x=0,y=0;for(let q of A){x+=cos(q[0])/a;y+=sin(q[0])/a}
let R=Math.hypot(x,y);history.push(R);if(history.length>340)history.shift();
c.strokeStyle='#425164';c.lineWidth=1;c.beginPath();c.arc(256,270,194,0,TAU);c.stroke();
for(let [i,q] of A.entries()){let u=q[0],l=172+40*i/a;dot(256+l*cos(u),270+l*sin(u),3.6,color(i/a));q[0]+=.056*(q[1]+b*(y*cos(u)-x*sin(u)))}
line(256,270,256+x*194,270+y*194,role(2,pal[3]),4);dot(256,270,5,'white');
for(let j=0;j<5;j++)line(502,114+j*78,842,114+j*78,'#26303c');
c.fillStyle=pal[3];c.font='18px monospace';c.fillText('R = '+R.toFixed(3),502,90);
for(let i=1;i<history.length;i++)line(501+i,426-history[i-1]*312,502+i,426-history[i]*312,role(2,pal[2]),2)}
}else if(id>=28&&id<=30){
let l=id===28?a:id===29?b:d,w=floor(W/l),h=floor(H/l),N=w*h,A=new Int32Array(N),B=A.slice(),ix=(x,y)=>(x+w)%w+w*((y+h)%h),points=d3.range(id===28?e:id===29?a:0).map((_,i)=>[floor(w*(.15+.7*rand())),floor(h*(.15+.7*rand())),floor(r(4))]);
if(id===28){if(e===1)points[0]=[w>>1,h>>1];for(let [x,y] of points)A[ix(x,y)]+=3000;touch=(x,y)=>A[ix(floor(x/l),floor(y/l))]+=800;warm=18}
if(id===29){for(let i=0;i<N;i++)A[i]=+(rand()<e);warm=20}
if(id===30){for(let i=0;i<N;i++)A[i]=floor(r(a));warm=28}
step=()=>{if(id===28){for(let [x,y] of points)A[ix(x,y)]+=b;
for(let j=0;j<d;j++){B.fill(0);for(let i=0;i<N;i++){let n=A[i]>>2;B[i]+=A[i]%4;if(n){if(i>=w)B[i-w]+=n;if(i<N-w)B[i+w]+=n;if(i%w)B[i-1]+=n;if(i%w<w-1)B[i+1]+=n}}[A,B]=[B,A]}}
if(id===29)for(let j=0;j<d;j++)for(let q of points){let i=ix(q[0],q[1]),u=q[2]=(q[2]+(A[i]?3:1))%4;A[i]^=1;q[0]=(q[0]+[1,0,-1,0][u]+w)%w;q[1]=(q[1]+[0,1,0,-1][u]+h)%h}
if(id===30&&t%e===0){for(let i=0;i<N;i++){let x=i%w,y=floor(i/w),n=(A[i]+1)%a,m=0;for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++)if(A[ix(x+u,y+v)]===n)m++;B[i]=m>=b?n:A[i]}[A,B]=[B,A]}
clear();for(let i=0;i<N;i++)if(A[i]||id===30){c.fillStyle=id===28?pal[min(A[i]-1,3)]:id===29?color(.22+.64*i/N):role(A[i]<a/2?0:1,color(A[i]/(a-1)));c.fillRect(i%w*l,floor(i/w)*l,l-(l>5?1:0),l-(l>5?1:0))}
if(id===29)for(let [x,y] of points)dot(x*l+l/2,y*l+l/2,l*.84,role(2,'white'))}
}else if(id===31){
let A=pts(a).map(q=>[W*(q.x/W)**e,q.y]);touch=(x,y)=>A.forEach(q=>{if(Math.hypot(q[0]-x,q[1]-y)<130){q[0]+=(x-q[0])*.28;q[1]+=(y-q[1])*.28}});
step=()=>{clear();let cells=d3.Delaunay.from(A).voronoi([0,0,W,H]);for(let [i,q] of A.entries()){let poly=cells.cellPolygon(i);if(!poly)continue;let [x,y]=d3.polygonCentroid(poly);c.beginPath();cells.renderCell(i,c);c.strokeStyle='#334866';c.lineWidth=1;c.stroke();dot(...q,d,role(2,color(min(1,.17+abs(d3.polygonArea(poly))*a/(W*H)*.4))));q[0]+=b*(x-q[0]);q[1]+=b*(y-q[1])}}
}else if(id===32){
let end=[820,270],update=true;touch=(x,y)=>{end=[x,y];update=true};
function bolt(x,y,u,v,n,offset){if(!n)return [[x,y]];let X=(x+u)/2+r(offset)-offset/2,Y=(y+v)/2+r(offset)-offset/2;return bolt(x,y,X,Y,n-1,offset*b).concat(bolt(X,Y,u,v,n-1,offset*b))}
function draw(A,col,w){c.beginPath();for(let q of A)c.lineTo(...q);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
step=()=>{if(t%e&&!update)return;update=false;clear();let A=bolt(60,270,...end,a,225);A.push(end);
for(let i=0;i<d;i++){let [x,y]=A[floor(r(A.length))];draw(bolt(x,y,x+r(160),y+r(320)-160,5,85),role(2,color(rand()*.8)),1)}
for(let j=0;j<3;j++){c.globalAlpha=[.14,.36,1][j];draw(A,pal[j+1],[16,6,1.7][j])}}
}else if(id===33){
let phi=r(TAU),A=d3.range(a).map(i=>[(b+d*i)*TAU/360,phi,0,0]),buf=document.createElement('canvas');buf.width=W;buf.height=H;let g=buf.getContext('2d');
// The trail buffer has an opaque background. Keep its mask separate
// so the slowly decaying orbit never fills the entire drawing.
const trail=c.mark?layer().getContext('2d'):null;
function deriv([x,y,u,v]){let f=x-y,m=cos(f),n=sin(f),a1=-2*sin(x)-v*v*n,a2=-sin(y)+u*u*n;return [u,v,(a1-m*a2)/(2-m*m),(2*a2-m*a1)/(2-m*m)]}
function shift(q,k,h){return q.map((x,i)=>x+k[i]*h)}
function tick(q){let h=.02,j=deriv(q),k=deriv(shift(q,j,h/2)),l=deriv(shift(q,k,h/2)),m=deriv(shift(q,l,h));return q.map((v,i)=>v+h*(j[i]+2*k[i]+2*l[i]+m[i])/6)}
let loc=([u,v])=>{let x=450+123*sin(u),y=270+123*cos(u);return [x,y,x+123*sin(v),y+123*cos(v)]};
warm=40;step=()=>{clear();
if(trail){trail.globalCompositeOperation='destination-out';trail.globalAlpha=1-e/100;trail.fillRect(0,0,W,H);trail.globalAlpha=1;trail.globalCompositeOperation='source-over'}
g.globalAlpha=1-e/100;g.fillStyle=bg;g.fillRect(0,0,W,H);g.globalAlpha=1;for(let i=0;i<a;i++){let q=A[i],arc=new Path2D();arc.moveTo(...loc(q).slice(2));for(let j=0;j<5;j++){q=tick(q);arc.lineTo(...loc(q).slice(2))}
g.lineWidth=1.7;g.strokeStyle=color(i/(a-1));g.stroke(arc);
if(trail){trail.lineWidth=1.7;trail.strokeStyle='#00ff00';trail.stroke(arc)}A[i]=q}
if(trail)c.drawTrail(buf,trail.canvas);else c.drawImage(buf,0,0);A.forEach((q,i)=>{let [x,y,u,v]=loc(q),col=color(i/(a-1));c.globalAlpha=.36;line(450,270,x,y,col);line(x,y,u,v,col);c.globalAlpha=1;dot(u,v,4,col)});dot(450,270,4,'white')}
}else if(id===34){
let phase=r(TAU),wave=[];warm=1;
function height(t){let y=270;for(let j=0;j<a;j++)y+=143*sin((phase+t*d)*(2*j+1))/(2*j+1)**b;return y}
for(let i=-410;i<0;i++)wave.unshift(height(i));
step=()=>{clear();let x=235,y=270;line(470,270,880,270,'#394054');
for(let i=0;i<a;i++){let n=2*i+1,l=143/n**b,u=(phase+t*d)*n,X=x+l*cos(u),Y=y+l*sin(u);c.lineWidth=1;c.strokeStyle='#425062';c.beginPath();c.arc(x,y,l,0,TAU);c.stroke();line(x,y,X,Y,color(.25+.75*i/a),2);x=X;y=Y}
wave.unshift(y);wave.pop();line(x,y,470,y,pal[2]);dot(x,y,5,'white');for(let i=1;i<wave.length;i++)line(469+i,wave[i-1],470+i,wave[i],role(2,color(1-i/490)),2)}
}else if(id===35){
let X=450,Y=270,A=d3.range(a).map(()=>{let l=45+r(215),u=r(TAU),v=b*sqrt(d*l*l/(l*l+625)**1.5);return [450+l*cos(u),270+l*sin(u),-v*sin(u),v*cos(u),l]});
warm=54;touch=(x,y)=>{X=x;Y=y};
step=()=>{clear(1-e/100);for(let q of A){let x=q[0],y=q[1],u=X-x,v=Y-y,f=d/(u*u+v*v+625)**1.5;q[2]+=f*u;q[3]+=f*v;line(x,y,q[0]+=q[2],q[1]+=q[3],color(1.08-q[4]/290),1)}dot(X,Y,5,role(2,pal[3]))}
}else if(id>=36&&id<48){
const phase=r(TAU),seq=d3.range;
let spin=0;
touch=x=>spin=x/W*TAU;
function poly(A,fill,edge=bg,width=1){c.beginPath();for(let v of A)c.lineTo(v[0],v[1]);c.closePath();c.fillStyle=fill;c.fill();if(width){c.strokeStyle=edge;c.lineWidth=width;c.stroke()}}
function link(u,v,col,l=1){line(u[0],u[1],v[0],v[1],col,l)}
function proj(x,y,z,angle,tilt=.42,size=1){
let X=x*cos(angle)-z*sin(angle),Z=x*sin(angle)+z*cos(angle);
return [450+X*size,270+(y*cos(tilt)-Z*sin(tilt))*size,(Z*cos(tilt)+y*sin(tilt))*size]}
function motion(i,j){let u=j*b+phase+i*TAU/a;return [.76*cos(u)+.17*cos(3*u+i),.72*sin(2*u+i*.47)+.19*sin(u)]}
if(id===36){
let f=362/a,focus;
touch=(x,y)=>focus=[x,y,t];
let blocks=seq(a*a).map(i=>{let x=i%a,y=floor(i/a);return {x,y,u:450+f*(x-y),v:292+f*(x+y-a+1)/sqrt(3),h:rand(),seed:r(TAU)}}).sort((q,j)=>q.v-j.v);
step=()=>{clear();for(let q of blocks){let {u,v,x,y}=q,F=f*.88,G=F/sqrt(3),value=p.noise(x*d/a,y*d/a,t*e),gain=focus?.8*exp(-((u-focus[0])**2+(v-focus[1])**2)/9000-(t-focus[2])*.025):0;
let m=min(1,max(.04,(value-.26)*1.8+gain)*(.45+.72*q.h)),h=min(v-G-9,4+m*b),V=v-h;
poly([[u-F,v],[u,v+G],[u,V+G],[u-F,V]],color(m*.38));
poly([[u+F,v],[u,v+G],[u,V+G],[u+F,V]],'#101e36');
for(let j=7;j<h-2;j+=6){c.fillStyle=sin(q.seed+j*7+t*.019)>.51?role(3,pal[3]):color(.12+m*.42);c.fillRect(u+F*.28,V+G*.72+j,F*.21,1.8);c.fillRect(u+F*.62,V+G*.38+j,F*.18,1.8)}
poly([[u-F,V],[u,V-G],[u+F,V],[u,V+G]],role(2,color(.21+m*.79)))}}
}else if(id===37){
let points=seq(a).map(i=>[Math.sqrt(-2*Math.log(max(1e-6,rand())))*e,r(TAU),i%4]),focus;
touch=(x,y)=>focus=[x,y];step=()=>{clear();let u=t*.009+phase;
let A=points.map(([l,h,j])=>{let [x,y]=focus&&j===0?focus:[450+240*cos(u+j*1.7),270+128*sin(u*1.4+j*2.2)];return [max(1,min(899,x+l*cos(h))),max(1,min(539,y+l*sin(h)))]});
function rec(arr,x,y,w,h,n){if(n<d&&arr.length>b){let Q=[[],[],[],[]];for(let [u,v] of arr)Q[+(u>=x+w/2)+2*(v>=y+h/2)].push([u,v]);Q.forEach((q,j)=>rec(q,x+j%2*w/2,y+(j>>1)*h/2,w/2,h/2,n+1))}
else{c.globalAlpha=.04+.32*min(1,arr.length/b);c.fillStyle=color(n/d);c.fillRect(x,y,w,h);c.globalAlpha=1;c.strokeStyle='#475168';c.lineWidth=.8;c.strokeRect(x,y,w,h);for(let [u,v] of arr)dot(u,v,1.7,role(2,pal[3]))}}
rec(A,0,0,W,H,0)}
}else if(id===38){
let root=d3.hierarchy({children:seq(a).map(i=>({i,children:seq(b).map(()=>({i,f:r(TAU),v:.3+r(1.2)}))}))}),layout=d3.treemap().tile(d3.treemapSquarify).size([W,H]).paddingInner(e).paddingOuter(3);
touch=()=>{};step=()=>{clear();root.sum(q=>q.v?q.v*(1+d*sin(q.f+t*.021)):0);layout(root);for(let q of root.leaves()){c.fillStyle=color((q.data.i+.4)/a);c.globalAlpha=.24+.76*q.value/3;c.fillRect(q.x0,q.y0,q.x1-q.x0,q.y1-q.y0)}c.globalAlpha=1}
}else if(id===39){
let n=2**a,f=494/n,points=seq(n*n).map(i=>{let x=0,y=0;for(let s=1;s<n;s*=2){let X=(i>>1)&1,Y=(i^X)&1;if(!Y){if(X){x=s-1-x;y=s-1-y}[x,y]=[y,x]}x+=s*X;y+=s*Y;i>>=2}return [203+f*(x+.5),23+f*(y+.5)]});
step=()=>{clear();let m=points.length,h=(t*e+phase/TAU)%1;c.lineCap='round';for(let i=1;i<m;i++){let u=i/m,j=(h-u+1)%1;link(points[i-1],points[i],j<d?color(1-j/d*.36):color(.08+.5*u),f*b)}dot(...points[floor(m*h)],max(2,f*b*.52),'white');c.lineCap='butt'}
}else if(id===40){
step=()=>{clear();let n=740,A=seq(n).map(i=>{let u=i*TAU/n,l=1+d*cos(b*u);return proj(l*cos(a*u),d*sin(b*u),l*sin(a*u),t*.009+spin+phase,.68,238/(1+d))});
let order=seq(n).sort((i,j)=>A[j][2]-A[i][2]);c.lineCap='round';for(let i of order){let q=A[i],next=A[(i+1)%n],s=.5-q[2]/490;link(q,next,color(.08+s*.45),e);link(q,next,color(.24+s*.73),e*.68)}c.lineCap='butt'}
}else if(id===41){
step=()=>{clear();function P(u,v){let l=1+v*cos(a*u/2);return proj(l*cos(u),v*sin(a*u/2),l*sin(u),phase+spin+t*.005,.62,248/(1+b))}
let parts=[];for(let i=0;i<d;i++){let u=TAU*i/d,v=TAU*(i+1)/d;for(let j=0;j<6;j++){let l=b*(j/3-1),h=l+b/3,quad=[P(u,l),P(v,l),P(v,h),P(u,h)];parts.push([quad,d3.mean(quad,q=>q[2]),j])}}
for(let [q,z,j] of parts.sort((a,b)=>b[1]-a[1])){poly(q,color(.45-z/600),'#191729',.55);if(!j)link(q[0],q[1],role(2,pal[3]),2);if(j===5)link(q[2],q[3],pal[3],2)}
let Q=P(e*t,b);dot(Q[0],Q[1],7,'white')}
}else if(id===42){
step=()=>{clear();let f=phase+spin+t*a,h=t*b,A=seq(16).map(i=>{let [x,y,z,w]=[1,2,4,8].map(j=>i&j?1:-1),v=w*cos(f)+x*sin(f),s=192*(d-1.2)/(d-v)/1.73;return [...proj(x*cos(f)-w*sin(f),y*cos(h)-z*sin(h),z*cos(h)+y*sin(h),.35,.26,s),v]});
A.forEach((q,i)=>{for(let j of [1,2,4,8])if(!(i&j))link(q,A[i+j],color(.5+(q[3]+A[i+j])/6),2.3)});for(let q of A)dot(q[0],q[1],e,role(2,color(.5+q[3]/3)))}
}else if(id===43){
step=()=>{clear();let A=seq(a).map(i=>{let y=(2*i+1)/a-1,l=sqrt(1-y*y),h=b*i*TAU/360;return proj(l*cos(h),y,l*sin(h),phase+spin+t*e,.28,241)});for(let [x,y,z] of A.sort((q,v)=>v[2]-q[2]))dot(x,y,d*(1-z/390),color(.51-z/510))}
}else if(id===44){
let pos=d,history=document.createElement('canvas');history.width=500;history.height=400;let g=history.getContext('2d');
touch=x=>{if(x<363)pos=max(.05,min(.95,(x-22)/340))};
function stamp(j,x){for(let i=0;i<a;i++){let [u,v]=motion(i,j),L=25**2-((u+1-2*pos)*170)**2;if(L>0){g.fillStyle=color((i+.5)/a);g.fillRect(x,200+v*180-sqrt(L),e,2*sqrt(L))}}}
for(let i=1;i<=Math.ceil(500/e);i++)stamp(-i,500-e*i);
step=()=>{clear();c.fillStyle=role(0,'#121a24');c.fillRect(22,70,340,400);c.fillRect(380,70,500,400);g.globalCompositeOperation="copy";g.drawImage(history,-e,0);g.globalCompositeOperation="source-over";g.clearRect(500-e,0,e,400);stamp(t,500-e);c.drawImage(role(2,history),380,70);
for(let i=0;i<a;i++){let [x,y]=motion(i,t);dot(192+x*170,270+y*180,25,color((i+.5)/a))}
line(22+pos*340,70,22+pos*340,470,'white',2);c.fillStyle='#adbace';c.font='14px monospace';c.fillText('LIVE',22,53);c.fillText('PAST',380,53);c.fillText('NOW',850,53)}
}else if(id===45){
step=()=>{clear();for(let j=e-1;j>=0;j--)for(let i=0;i<a;i++){let [x,y]=motion(i,t-j*d),u=450+407*x,v=270+250*y;c.globalAlpha=.1+.9*(1-j/e)**2;dot(u,v,9,color((i+.5)/a));if(!j){c.strokeStyle='white';c.lineWidth=2;c.stroke()}}c.globalAlpha=1}
}else if(id===46){
let impulse=[];touch=(x,y)=>impulse.push([(x-450)/790+.5,t,1-y/H]);
function sample(j){return seq(161).map(i=>{let x=i/160;return b*(p.noise(x*d,12+j*.007,phase)+d3.sum(impulse,([u,v,l])=>l*exp(-((x-u)**2)*350-(j-v)*.08)))})}
let rows=seq(a).map(i=>sample(-i*e));
step=()=>{clear();if(t%e===0){rows.unshift(sample(t));rows.pop();impulse=impulse.filter(q=>t-q[1]<90)}
for(let i=a-1;i>=0;i--){let h=i/a,y=519-h*335,w=795-245*h;c.beginPath();c.moveTo(450-w/2,540);rows[i].forEach((v,j)=>c.lineTo(450+w*(j/160-.5),y-v));c.lineTo(450+w/2,540);c.fillStyle='#0b101a';c.fill();c.lineWidth=1.55;c.strokeStyle=role(2,color(1-h*.94));c.stroke()}}
}else if(id===47){
step=()=>{clear();let P=(x,y,l)=>proj(x*187,d*(l-.5),y*187,spin+.56,.37),square=l=>[P(-1,-1,l),P(1,-1,l),P(1,1,l),P(-1,1,l)];
for(let j=0;j<=4;j++){let q=square(j/4);for(let i=0;i<4;i++){link(q[i],q[(i+1)%4],role(2,'#364356'));if(!j)link(q[i],square(1)[i],role(2,'#364356'))}}
for(let i=0;i<a;i++){let q;for(let j=e;j>=0;j--){let v=P(...motion(i,t-j),j/e);if(q){c.globalAlpha=1-.76*j/e;link(q,v,color((i+.5)/a),2.2)}q=v}c.globalAlpha=1;dot(q[0],q[1],4,'white')}}
}
}else if(id>=48&&id<60){
const seq=d3.range,group=floor((id-48)/4),focus=()=>st===states[id]?picked[group]:-1,ink=i=>color(.09+.91*i/(a-1)),letter=i=>String.fromCharCode(65+i),white='#f7fbff';
function label(msg,x,y,col=white,size=15){c.save();c.fillStyle=col;c.font='bold '+size+'px monospace';c.textAlign='center';c.textBaseline='middle';c.fillText(msg,x,y);c.restore()}
function select(i){picked[group]=(i===focus()?-1:i);}
function closest(A,x,y){return d3.leastIndex(A,q=>(q[0]-x)**2+(q[1]-y)**2)}
function polar(h,l){return [450+l*sin(h),270-l*cos(h)]}
function ring(x,y,i){let l=9+2*sin(t*.085);c.strokeStyle=white;c.lineWidth=1.6;c.beginPath();c.arc(x,y,l,0,TAU);c.stroke();dot(x,y,4,i)}
function arc(u,v,r,R,col){c.beginPath();d3.arc().startAngle(u).endAngle(v).innerRadius(r).outerRadius(R).context(c)();c.fillStyle=col;c.fill()}
function summary(msg){if(st===states[id])$('stat').textContent=msg}
function stroke(col,w){c.lineWidth=w;c.strokeStyle=col;c.stroke()}
if(group===0){
let n=a*b,edges=[],deg=Array(n).fill(0),g=i=>floor(i/b),name=i=>letter(g(i))+num(1+i%b),pos=[],order=seq(n),chosen=()=>focus();
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
let same=g(i)===g(j),u=rand();if(same?(u<.26||j===i+1):u<d){edges.push([i,j]);deg[i]++;deg[j]++}}
let sim,nodes,paths=[];
if(id===48){
let root=d3.hierarchy({children:seq(a).map(j=>({children:seq(b).map(l=>({i:j*b+l}))}))});
d3.cluster().size([TAU,223]).separation((x,y)=>x.parent===y.parent?1:2.6)(root);
let leaves=root.leaves();pos=leaves.map(q=>polar(q.x,q.y));let gen=d3.line().curve(d3.curveBundle.beta(e));
paths=edges.map(([i,j])=>new Path2D(gen(leaves[i].path(leaves[j]).map(q=>polar(q.x,q.y)))));
}else if(id===49){
nodes=seq(n).map(i=>({x:450+220*sin(g(i)*TAU/a)+r(70),y:270+160*cos(g(i)*TAU/a)+r(70)}));
sim=d3.forceSimulation(nodes).stop().randomSource(rand).force('repel',d3.forceManyBody().strength(-e)).force('link',d3.forceLink(edges.map(([source,target])=>({source,target}))).distance(32).strength(.24)).force('x',d3.forceX(450).strength(.028)).force('y',d3.forceY(270).strength(.08)).force('gap',d3.forceCollide(8)).tick(48);
}else if(id===50){pos=seq(n).map(i=>[48+804*i/(n-1),330])}
else if(e)order.sort((i,j)=>deg[j]-deg[i]);
let index=seq(n).map(i=>order.indexOf(i)),w=454/n;
touch=(x,y)=>select(id===51?(order[floor((y-43)/w)]??-1):closest(pos,x,y));
step=()=>{clear();let f=chosen();
summary(n+' 点  ·  '+edges.length+' 本　'+(f<0?'点を選択して比較':name(f)+' の接続 '+deg[f]+' 本'));
if(sim){sim.tick();let sx=390/max(1,d3.max(nodes,q=>abs(q.x-450))),sy=216/max(1,d3.max(nodes,q=>abs(q.y-270)));pos=nodes.map(q=>[450+(q.x-450)*sx,270+(q.y-270)*sy])}
if(id===51){
for(let j=0;j<n;j++){let i=order[j];c.fillStyle=ink(g(i));c.fillRect(208,43+w*j,9,w);c.fillRect(223+w*j,28,w,9);if(f===i){c.fillStyle='#424652';c.fillRect(223,43+j*w,454,w);c.fillRect(223+j*w,43,w,454)}}
for(let [i,j] of edges){let hot=f===i||f===j;c.globalAlpha=f<0||hot?1:.32;c.fillStyle=hot?white:g(i)===g(j)?ink(g(i)):'#aab5cd';c.fillRect(223+w*index[i],43+w*index[j],w*.91,w*.91);c.fillRect(223+w*index[j],43+w*index[i],w*.91,w*.91)}
c.globalAlpha=1;for(let j=0;j<a;j++)label(letter(j),725,90+j*37,ink(j));if(f>=0)label(name(f),152,43+(index[f]+.5)*w);return}
for(let pass=0;pass<2;pass++)edges.forEach(([i,j],h)=>{let hot=f===i||f===j;if(+hot!==pass)return;let [x,y]=pos[i],[X,Y]=pos[j];c.globalAlpha=hot?.95:f>=0?.095:id===48?.41:.56;c.lineWidth=hot?2:id===48?1.35:1.1;c.strokeStyle=hot?white:ink(g(i));
if(id===48)c.stroke(paths[h]);else{c.beginPath();c.moveTo(x,y);if(sim)c.lineTo(X,Y);else c.quadraticCurveTo((x+X)/2,y+(g(i)===g(j)?1:-1)*e*min(570,(X-x)*1.2),X,Y);c.stroke()}});
c.globalAlpha=1;pos.forEach(([x,y],i)=>{dot(x,y,sim?3+sqrt(deg[i]):id===48?3.6:min(5,330/n),role(2,ink(g(i))));if(f===i)ring(x,y,white)});
if(id!==49)for(let j=0;j<a;j++){let q=pos[j*b+floor(b/2)];if(id===48)label(letter(j),450+(q[0]-450)*1.12,270+(q[1]-270)*1.12,ink(j));else label(letter(j),q[0],416,ink(j))}
}
}else if(group===1){
let root=d3.hierarchy({children:seq(a).map(i=>({i,children:seq(b).map(()=>({i,children:seq(d).map(()=>({i,v:1+floor(r(22))}))}))}))}).sum(q=>q.v||0);
let A=root.descendants().slice(1),section=q=>q.data.i;
if(id===52)d3.cluster().size([TAU,229])(root);
if(id===53||id===55)d3.partition().size([id===53?TAU:812,4])(root);
if(id===54)d3.pack().size([496,496]).padding(e)(root);
touch=(x,y)=>{let q;
if(id===52)q=A[closest(A.map(v=>polar(v.x,v.y)),x,y)];
if(id===53){let h=(Math.atan2(x-450,270-y)+TAU)%TAU;q=root.children.find(o=>h>=o.x0&&h<o.x1)}
if(id===54)q=root.children.find(o=>Math.hypot(x-202-o.x,y-22-o.y)<=o.r);
if(id===55)q=root.children.find(o=>x-44>=o.x0&&x-44<o.x1);select(q?section(q):-1)};
step=()=>{clear();let f=focus();summary(a+' 部門  ·  '+(a*b*d)+' 項目　'+(f<0?'合計 '+root.value:letter(f)+' の合計 '+root.children[f].value+' / '+root.value));
for(let q of A){let i=section(q),hot=f===i,level=q.depth,col=ink(i);c.globalAlpha=f<0||hot?1:.19;
if(id===52){let P=polar(q.x,q.y),Q=polar(q.parent.x,q.parent.y),m=(q.y+q.parent.y)/2;c.beginPath();c.moveTo(...Q);c.bezierCurveTo(...polar(q.parent.x,m),...polar(q.x,m),...P);stroke(col,4-level);dot(...P,level===3?sqrt(q.value)*e:5,role(2,hot?white:col));if(level===1)label(letter(i),...polar(q.x,q.y+16))}
else if(id===53){let w=(243-e)/3;c.save();c.translate(450,270);c.globalAlpha*=.46+.18*level;arc(q.x0,q.x1,e+(level-1)*w,e+level*w,col);stroke(bg,1.3);c.restore();if(level===1)label(letter(i),...polar((q.x0+q.x1)/2,e+w*.5))}
else if(id===54){let x=q.x+202,y=q.y+22;c.save();c.globalAlpha*=level===3?.92:.16;dot(x,y,q.r,col);c.restore();stroke(role(2,hot?white:col),level===1?1.6:.65)}
else{let x=44+q.x0,y=270+e*(level-2.5),w=q.x1-q.x0;c.save();c.globalAlpha*=.42+.18*level;c.fillStyle=col;c.fillRect(x,y,max(.3,w-min(1,w*.15)),e-3);c.restore();if(level===1&&w>12)label(letter(i)+(w>55?' '+q.value:''),x+w/2,y+e/2,white,13)}
}c.globalAlpha=1;
if(id===54)for(let q of root.children){dot(202+q.x,22+q.y,12,bg);label(letter(section(q)),202+q.x,22+q.y)}
}
}else{
let M=seq(a).map(i=>seq(a).map(j=>{let chance=rand(),v=1+floor(95*rand()**d);return i!==j&&(chance<b||j===(i+1)%a)?v:0})),out=M.map(row=>d3.sum(row)),incoming=seq(a).map(j=>d3.sum(M,row=>row[j])),sum=d3.sum(out),paths=[],pos=[];
let diagram=d3.chordDirected().padAngle(.045)(M),ribbon=d3.ribbonArrow().radius(213).headRadius(11).context(c);
let scale=(430-18*(a-1))/sum,left=[],right=[],h=55,H2=55;
for(let i=0;i<a;i++){left.push(h);right.push(H2);h+=out[i]*scale+18;H2+=incoming[i]*scale+18}
let offs=right.slice();M.forEach((row,i)=>{let y=left[i];row.forEach((v,j)=>{if(!v)return;paths.push({i,j,v,y,Y:offs[j],l:v*scale});y+=v*scale;offs[j]+=v*scale})});
pos=seq(a).map(i=>[450+330*cos(i*TAU/a+.22)+r(64)-32,270+190*sin(i*TAU/a+.22)+r(54)-27]);
touch=(x,y)=>{let f=-1;if(id===56){let u=(Math.atan2(x-450,270-y)+TAU)%TAU;f=diagram.groups.findIndex(g=>g.startAngle<=u&&g.endAngle>=u)}
if(id===57)f=d3.leastIndex(seq(a),i=>abs(left[i]+out[i]*scale/2-y));
if(id===58)f=floor((y-62)*a/432);
if(id===59)f=closest(pos,x,y);select(f>=0&&f<a?f:-1)};
step=()=>{clear();let f=focus(),alpha=i=>f<0||f===i?1:.08;
summary('総流量 '+sum+'　'+(f<0?'出発地を選択して比較':letter(f)+' 発 '+out[f]+'  ·  '+letter(f)+' 着 '+incoming[f]));
if(id===56){c.save();c.translate(450,270);for(let q of diagram){let i=q.source.index;c.fillStyle=ink(i);c.globalAlpha=e*alpha(i);c.beginPath();ribbon(q);c.fill()}c.globalAlpha=1;for(let g of diagram.groups)arc(g.startAngle,g.endAngle,218,232,role(2,g.index===f?white:ink(g.index)));c.restore();
for(let g of diagram.groups)label(letter(g.index),...polar((g.startAngle+g.endAngle)/2,251),ink(g.index),17)}
else if(id===57){let L=126,R=774,u=L+(R-L)*e,v=R-(R-L)*e;
for(let {i,j,y,Y,l} of paths){c.globalAlpha=alpha(i)*.7;c.fillStyle=ink(i);c.beginPath();c.moveTo(L,y);c.bezierCurveTo(u,y,v,Y,R,Y);c.lineTo(R,Y+l);c.bezierCurveTo(v,Y+l,u,y+l,L,y+l);c.fill()}c.globalAlpha=1;
for(let i=0;i<a;i++){let y=left[i],Y=right[i];c.fillStyle=role(2,ink(i));c.fillRect(L-14,y,14,out[i]*scale);c.fillRect(R,Y,14,incoming[i]*scale);label(letter(i)+' '+out[i],68,y+out[i]*scale/2,white,13);label(letter(i)+' '+incoming[i],834,Y+incoming[i]*scale/2,white,13)}
label('FROM',75,28);label('TO',830,28)}
else if(id===58){for(let i=0;i<a;i++){let h=432/a,x=83,y=62+i*h;label(letter(i),49,y+h*.5);label(out[i],847,y+h*.5);label(letter(i),110+i*680/(a-1),36,ink(i),17);
c.globalAlpha=alpha(i);M[i].forEach((v,j)=>{let w=710*v/(e?out[i]:max(...out));c.fillStyle=ink(j);c.fillRect(x,y+5,w,h-10);if(w>34)label(e?Math.round(100*v/out[i])+'%':v,x+w/2,y+h/2,'#0a1017',12);x+=w});c.globalAlpha=1}}
else{for(let {i,j,v} of paths){let [x,y]=pos[i],[X,Y]=pos[j],u=min(878,max(22,(x+X)/2+(y-Y)*e)),h=min(518,max(22,(y+Y)/2+(X-x)*e));c.globalAlpha=alpha(i)*.74;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(u,h,X,Y);stroke(ink(i),.6+v*.076);let q=(t*.008+i*.22+j*.15)%1,l=1-q;dot(x*l*l+2*l*q*u+X*q*q,y*l*l+2*l*q*h+Y*q*q,3,role(2,white))}
c.globalAlpha=1;pos.forEach(([x,y],i)=>{dot(x,y,20,i===f?white:ink(i));dot(x,y,15,bg);label(letter(i),x,y)})}
}
}
}else if(id>=60&&id<72){
let phase=r(TAU),drag=null;
const seq=d3.range,white='#edf4fc';
function caption(x,y,str){c.save();c.fillStyle='#bccad8';c.font='16px sans-serif';c.textAlign='center';c.fillText(str,x,y);c.restore()}
function local(x,y,fn){c.save();c.translate(x,y);fn();c.restore()}
function segment(x,y,l,u,col,width){line(x,y,x+l*cos(u),y+l*sin(u),col,width)}
if(id===60){
let stars=pts(440),terrain=seq(a).map(i=>seq(901).map(j=>{let v=(j/900)*d;return 103+350*i/a+146*(p.noise(v,12*i)-.45)+28*(p.noise(v*4,6*i)-.5)}));
touch=x=>drag=abs(x-450)<10?0:(x-450)/450;
step=()=>{clear();let u=drag??sin(phase+t*e),g=c.createLinearGradient(0,0,0,465);g.addColorStop(0,bg);g.addColorStop(.55,pal[0]);g.addColorStop(1,pal[2]);c.fillStyle=role(0,g);c.fillRect(0,0,W,H);
for(let q of stars){c.globalAlpha=.3+.6*abs(q.u);dot(q.x,q.y*.49,.45+abs(q.v),role(3,white))}c.globalAlpha=1;
let X=636-u*19;let halo=c.createRadialGradient(X,94,23,X,94,117);halo.addColorStop(0,pal[3]+'50');halo.addColorStop(1,pal[3]+'00');dot(X,94,117,role(2,halo,.11));dot(X,94,28,role(2,pal[3]));
terrain.forEach((row,i)=>{let f=i/(a-1),dx=u*(25+285*b*f*f),tone=d3.interpolateRgb(pal[2],bg)(.2+.77*f);c.beginPath();c.moveTo(-5,H);for(let j=0;j<row.length;j++)c.lineTo(j*2-450-dx,row[j]+25);c.lineTo(W+5,H);c.fillStyle=tone;c.fill();c.lineWidth=1;c.strokeStyle=color(.9-.74*f);c.stroke();
for(let j=80;j<820;j++){if((j*199+i*111)%59>3||i<2)continue;let x=j*2-450-dx,y=row[j]+25;c.fillStyle=pal[3];c.globalAlpha=.55+.4*sin(t*.024+j);c.fillRect(x,y+6,2,1.5);c.globalAlpha=1}})}
}else if(id===61){
let A=pts(a),x=450,y=270;touch=(u,v)=>{x=u;y=v};
step=()=>{clear();for(let q of A){let z=((q.i/a-t*b)%1+1)%1+.04,Z=max(.03,z+b*d),u=(q.x-450)*.72,v=(q.y-270)*.72;
let X=x+u/z,Y=y+v/z;if(X<0||X>900||Y<0||Y>540)continue;let col=color(1-z*.87);line(X,Y,x+u/Z,y+v/Z,col,.65/z);dot(X,Y,.7/z,role(2,col))}}
}else if(id===62){
let A=seq(a).map(()=>[r(TAU),r(2)-1]);step=()=>{clear();for(let [u,y] of A){let h=u+t*b;if(!d&&cos(h)<0)continue;dot(450+230*sqrt(1-y*y)*sin(h),270+230*y,e,pal[2])}}
}else if(id===63){
let A=seq(a*d).map(()=>rand());touch=x=>drag=abs(x-450)<10?0:(x-450)/450;
step=()=>{clear();let h=drag??sin(t*e);for(let i=0;i<d;i++)for(let j=0;j<a;j++){let l=216-i*173/max(1,d-1),x=450+h*b*408*(A[i*a+j]-.5);c.beginPath();c.arc(x,255,l,j*TAU/a,(j+1)*TAU/a);c.lineWidth=6;c.strokeStyle=color(.16+.82*(i+1)/d);c.stroke()}
line(70,510,830,510,'#4a5361');line(450,499,450,521,white);dot(450+h*380,510,6,pal[2])}
}else if(id===64){
step=()=>{clear();for(let i=0;i<a;i++){let h=TAU*i/a-TAU/4+t*e,u=h+Math.PI+d*TAU/360,v=Math.PI/2-Math.PI/a,x=450+169*cos(h),y=270+169*sin(h);
c.beginPath();c.moveTo(x,y);c.arc(x,y,b,u+v,u+TAU-v);c.closePath();c.fillStyle=pal[3];c.fill()}}
}else if(id===65){
step=()=>{clear();let w=min(760,465*a,412*sqrt(a)),h=w/a;
local(450,270,()=>{c.beginPath();c.rect(-w/2,-h/2,w,h);c.clip();c.rotate((b-90)*TAU/360);for(let j=-1000+(t*e)%d;j<1000;j+=d){c.fillStyle=pal[2];c.fillRect(j,-800,d/2,1600)}})}
}else if(id===66){
touch=x=>drag=x;
step=()=>{clear();local(450+220*sin(t*d),270,()=>{c.rotate(t*e+phase);for(let i=0;i<3;i++){c.beginPath();c.ellipse(0,0,192-i*44,125-i*33,0,0,TAU);c.lineWidth=22;c.strokeStyle=pal[3-i];c.stroke()}dot(0,0,18,pal[0])});
let w=900/a;c.fillStyle=role(2,'#18202c');for(let i=-1;i<=a;i++)c.fillRect((drag??0)%w+w*i,0,b*w,H)}
}else if(id===67){
let buf=document.createElement('canvas');buf.width=W;buf.height=H;let g=buf.getContext('2d');
for(let j=0;j<a;j++){g.save();g.beginPath();for(let x=j*b;x<W;x+=a*b)g.rect(x,0,b,H);g.clip();
for(let i=0;i<15;i++){let h=TAU*j/a+TAU*i/15;g.beginPath();g.arc(60+i*56,270+150*sin(h),24+11*cos(h),0,TAU);g.fillStyle=color(.54+.45*cos(h));g.fill()}
g.restore()}
touch=x=>drag=floor(x/W*a);step=()=>{clear();c.drawImage(buf,0,0);let j=(drag??floor(t/d))%a;
if(e){c.fillStyle=bg;for(let x=(j+1-a)*b;x<W;x+=a*b)c.fillRect(x,0,(a-1)*b,H)}
caption(450,505,e?'FRAME  '+num(j+1)+' / '+num(a):'ALL FRAMES')}
}else if(id===68||id===70){
let rotor;
if(id===70){let buf=document.createElement('canvas');buf.width=buf.height=335;let g=buf.getContext('2d'),im=g.createImageData(335,335),px=new Uint32Array(im.data.buffer),A=new Float32Array(335*335),L=seq(256).map(i=>{let q=d3.rgb(color(.22+.75*i/255));return 0xff000000+(q.b<<16)+(q.g<<8)+q.r});
for(let i=0;i<A.length;i++){let x=i%335-167,y=floor(i/335)-167;A[i]=x*x+y*y<=167*167?Math.atan2(y,x)*a/TAU:NaN}
rotor=(j,delay)=>{for(let y=0;y<335;y++){let h=((j+delay*y/334)*b+phase)*a/TAU;for(let i=335*y;i<335*(y+1);i++){let u=A[i]-h;u-=floor(u);px[i]=u<e?L[floor(255*u/e)]:0}}g.putImageData(im,0,0);c.drawImage(buf,-167,-167)}}
function wheel(x,j,delay){local(x,251,()=>{let l=167;c.beginPath();c.arc(0,0,l,0,TAU);c.strokeStyle=pal[1];c.lineWidth=5;c.stroke();
if(id===68){for(let i=0;i<a;i++)segment(0,0,l,i*TAU/a+j*b*TAU/360+phase,e&&i===0?white:pal[1],6)}
else rotor(j,delay);
dot(0,0,18,role(2,pal[3]));dot(0,0,9,bg)})}
step=()=>{clear();wheel(234,t,0);wheel(666,id===68?t-t%d:t,id===70?d:0);caption(234,475,id===68?'毎コマ':'同時に記録');caption(666,475,id===68?d+' コマごと':'上から下へ走査')}
}else if(id===69){
step=()=>{clear();let n=a-Math.round(a/b)*b,f=t*d+phase;line(45,265,855,265,'#405064');for(let i=0;i<=b;i++)line(45+810*i/b,85,45+810*i/b,445,'#202e38');
function wave(m,col,w){c.beginPath();for(let j=0;j<=1620;j++)c.lineTo(45+j/2,265-148*sin(m*TAU*j/1620+f));c.lineWidth=w;c.strokeStyle=col;c.stroke()}
if(e)wave(a,pal[1],2);wave(n,role(2,pal[2]),5);for(let i=0;i<=b;i++)dot(45+810*i/b,265-148*sin(a*TAU*i/b+f),5,white);
caption(450,488,'元の波  '+a+' 周期　　　標本  '+b+' 分割　　　折り返し  '+abs(n)+' 周期')}
}else if(id===71){
step=()=>{clear();c.globalCompositeOperation='lighter';c.globalAlpha=min(1,e/d);for(let j=0;j<d;j++)for(let i=0;i<a;i++){let u=(t-j)*b+phase+i*TAU/a,x=450+407*(.76*cos(u)+.17*cos(3*u+i)),y=270+250*(.72*sin(2*u+i*.47)+.19*sin(u));dot(x,y,11,color((i+.5)/a))}
c.globalAlpha=1;c.globalCompositeOperation='source-over'}
}
}else if(id>=72&&id<84){
const seq=d3.range,phase=r(TAU),limit=(x,l,h)=>max(l,min(h,x)),white='#f0faff';
let held=null;
function chain(P,col,width){c.beginPath();for(let q of P)c.lineTo(q.x,q.y);c.lineWidth=width;c.strokeStyle=col;c.stroke()}
function grab(P){touch=(x,y)=>{if(!held)held=d3.least(P.filter(q=>!q.pin),q=>(q.x-x)**2+(q.y-y)**2);if(held){held.x=limit(x,5,895);held.y=limit(y,5,535);if(id!==76){held.X=held.x;held.Y=held.y}}};release=()=>held=null}
if([72,73,80,81,82].includes(id)){
const w=225,h=135,N=w*h,buf=document.createElement('canvas');buf.width=w;buf.height=h;
let g=buf.getContext('2d'),im=g.createImageData(w,h),px=new Uint32Array(im.data.buffer),colors=seq(256).map(i=>{let q=d3.rgb(d3.interpolateRgbBasis([bg,...pal])(i/255));return (255<<24)+(q.b<<16)+(q.g<<8)+q.r});
let A=new Float32Array(N),B=A.slice(),V=A.slice(),U=A.slice();
function spot(x,y,l,v){x/=4;y/=4;for(let j=max(1,floor(y-l*2));j<min(h-1,y+l*2);j++)for(let i=max(1,floor(x-l*2));i<min(w-1,x+l*2);i++){let f=exp(-((i-x)**2+(j-y)**2)/(l*l));A[j*w+i]=min(20,A[j*w+i]+v*f)}}
const cover=c.field?.(w,h);function draw(){g.putImageData(im,0,0);c.drawImage(buf,0,0,W,H)}
function swap(){let q=A;A=B;B=q}
if(id===72){
touch=(x,y)=>spot(x,y,d,4);if(one)touch(450,270);else{for(let i=0;i<4;i++)touch(130+r(640),100+r(340));warm=39;}
step=()=>{if(!one&&e&&t&&t%17===0)touch(50+r(800),40+r(460));
for(let j=0;j<2;j++){for(let i=w+1;i<N-w-1;i++){if(i%w===0||i%w===w-1)continue;let f=A[i+1]+A[i-1]+A[i+w]+A[i-w]-4*A[i];V[i]=(V[i]+f*a*a)*(1-b);B[i]=A[i]+V[i]}swap()}
for(let i=w+1;i<N-w-1;i++){let u=A[i+1]-A[i-1],v=A[i+w]-A[i-w],m=limit(.27+.47*Math.tanh((u+v)*2.7)+.55*(u*u+v*v),0,1);if(cover)cover[i]=0xff000000|floor(255*m);px[i]=colors[floor(255*m)]}draw()}
}else if(id===73){
let vortices=seq(a).map(i=>[r(w),r(h),i%2?1:-1]);for(let i=0;i<N;i++){let x=i%w,y=floor(i/w);for(let [u,v,sg] of vortices){let X=x-u,Y=y-v,f=b*sg*55/(380+X*X+Y*Y);U[i]-=Y*f;V[i]+=X*f}}
touch=(x,y)=>spot(x,y,4,2.5);for(let i=0;i<34;i++)touch(60+i*23,240+94*sin(i*.48));warm=38;
step=()=>{if(t%7===0)touch(450+310*sin(t*.03+phase),270+140*cos(t*.04));for(let i=w+1;i<N-w-1;i++){let x=i%w,y=floor(i/w);if(x===0||x===w-1)continue;
let X=limit(x-U[i],0,w-1.01),Y=limit(y-V[i],0,h-1.01),j=floor(X)+w*floor(Y),u=X%1,v=Y%1,f=(A[j]*(1-u)+A[j+1]*u)*(1-v)+(A[j+w]*(1-u)+A[j+w+1]*u)*v;B[i]=(f*(1-4*d)+d*(A[i-1]+A[i+1]+A[i-w]+A[i+w]))*(1-e);if(cover)cover[i]=0xff000000|floor(255*(1-exp(-2.7*B[i])));px[i]=colors[floor(255*(1-exp(-2.7*B[i])))]}swap();draw()}
}else if(id===80){
touch=(x,y)=>spot(x,y,d,2.8);if(one)touch(450,270);else{for(let i=0;i<8;i++)touch(70+r(760),80+r(380));warm=18;}
step=()=>{for(let i=0;i<N;i++){let x=i%w,f=A[i],dx=(x?A[i-1]:f)+(x<w-1?A[i+1]:f)-2*f,dy=(i>=w?A[i-w]:f)+(i<N-w?A[i+w]:f)-2*f;B[i]=(f+a*dx+b*dy)*(1-e);if(cover)cover[i]=0xff000000|floor(255*(1-exp(-1.7*B[i])));px[i]=colors[floor(255*(1-exp(-1.7*B[i])))]}swap();draw()}
}else if(id===81){
for(let i=0;i<N;i++)U[i]=.55*rand()+.45*p.noise(i%w*.11,floor(i/w)*.11);
touch=(x,y)=>spot(x,y,d,1.6);if(one)touch(450,270);else{for(let i=0;i<12;i++)touch(100+r(700),90+r(360));warm=25;}
step=()=>{for(let i=w;i<N-w;i++){if(!(i%w)||i%w===w-1)continue;let v=max(A[i-1],A[i+1],A[i-w],A[i+w]),f=limit(b*(1+a*(U[i]-.5)*3),0,1);B[i]=max(0,A[i]+max(0,v-A[i])*f-e);V[i]=min(1,V[i]+B[i]*.045);if(cover)cover[i]=0xff000000|floor(255*limit(V[i]*.68+min(.36,B[i]*.27)+.15*U[i],0,1));px[i]=colors[floor(255*limit(V[i]*.68+min(.36,B[i]*.27)+.15*U[i],0,1))]}swap();draw()}
}else{
let seeds=[],open=N;touch=(x,y)=>{let u=limit(floor(x/4),0,w-1),v=limit(floor(y/4),0,h-1);if(!A[u+v*w]&&seeds.length<90)seeds.push([u,v,r(TAU),t,rand()])};for(let j=0;j<a;j++)touch(22+r(856),20+r(500));warm=21;
step=()=>{if(open){for(let k=0;k<seeds.length;k++){let [x,y,ang,birth,col]=seeds[k],R=1+(t-birth)*e;
for(let j=max(0,floor(y-R));j<min(h,y+R+1);j++)for(let i=max(0,floor(x-R));i<min(w,x+R+1);i++){let z=j*w+i;if(A[z])continue;let u=i-x,v=j-y,hue=cos(d*(Math.atan2(v,u)+ang)),l=sqrt(u*u+v*v);if(l<=R*(1-b*.38*(1-hue))){A[z]=k+1;open--;if(cover)cover[z]=0xff0000ff;px[z]=colors[floor(255*limit(.14+.53*col+.1*hue+.16*cos(l*.5)+.12*rand(),0,1))]}}}}
clear();draw();for(let [x,y] of seeds)dot(4*x,4*y,2.6,role(2,white))}
}
}else if(id===74){
let w=floor(W/a),h=floor(H/a),A=new Uint8Array(w*h);
function add(x,y,n){for(let i=0;i<n;i++){let X=limit(floor(x/a+r(10)-5),0,w-1),Y=limit(floor(y/a+r(5)-2),0,h-1);if(!A[X+Y*w])A[X+Y*w]=1+floor(250*(.5+.5*sin(phase+t*.048)))}}
touch=(x,y)=>add(x,y,70);
for(let i=0;i<w;i++){let depth=roundDepth(i);for(let j=0;j<depth;j++)A[(h-1-j)*w+i]=floor(123+114*cos(j*.45+phase+i*.023))}
function roundDepth(i){return floor(h*(.18+.09*sin(i/w*TAU*2+phase)+.025*sin(i/w*TAU*4)))}
warm=40;step=()=>{clear();for(let n=0;n<d;n++){if(e)add(450+287*sin(phase+t*.022),10,3);
for(let y=h-2;y>=0;y--){let dir=rand()<.5?1:-1;for(let m=0;m<w;m++){let x=dir===1?m:w-1-m,i=y*w+x;if(!A[i])continue;let j=i+w;if(A[j]){if(rand()>b)continue;let u=rand()<.5?1:-1;if(x+u>=0&&x+u<w&&!A[j+u])j+=u;else if(x-u>=0&&x-u<w&&!A[j-u])j-=u;else continue}A[j]=A[i];A[i]=0}}}
for(let i=0;i<A.length;i++)if(A[i]){c.fillStyle=lut[A[i]];c.fillRect(i%w*a,H-(h-floor(i/w))*a,a-.3,a-.3)}}
}else if(id===75||id===77){
let cloth=id===75,cols=a+1,rows=cloth?floor(a*.54)+1:1,L=(cloth?690:602)/a,P=[],links=[];
function connect(q,l,size){links.push([q,l,size])}
for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){let x=450+(i-a/2)*L,y=cloth?57+j*L:113+sqrt(b*b-1)*245*sin(i*Math.PI/a),pin=!j&&(cloth?seq(b).some(k=>Math.round(k*a/(b-1))===i):!i||i===a),q={x,y,X:x,Y:y,pin};if(i)connect(q,P.at(-1),cloth?L:L*b);if(j)connect(q,P[P.length-cols],L);P.push(q)}
grab(P);warm=cloth?26:40;
step=()=>{clear();for(let q of P)if(!q.pin&&q!==held){let x=q.x,y=q.y,fr=cloth?.979:1-e;q.x+=(x-q.X)*fr+(cloth?e*(sin(phase+t*.047+y*.016)+.4):0);q.y+=(y-q.Y)*fr+d;q.X=x;q.Y=y}
for(let n=0;n<(cloth?6:45);n++)for(let [u,v,l] of links){let x=v.x-u.x,y=v.y-u.y,F=!u.pin&&u!==held,G=!v.pin&&v!==held;if(!F&&!G)continue;let m=(1-l/max(.001,sqrt(x*x+y*y)))/(+F+ +G);if(F){u.x+=x*m;u.y+=y*m}if(G){v.x-=x*m;v.y-=y*m}}
for(let q of P){q.x=limit(q.x,4,896);q.y=limit(q.y,5,533)}
if(cloth){for(let j=1;j<rows;j++)for(let i=1;i<cols;i++){let h=j*cols+i,q=P[h];c.beginPath();for(let o of [q,P[h-1],P[h-cols-1],P[h-cols]])c.lineTo(o.x,o.y);c.fillStyle=color(.45+.26*sin(j*.63+i*.23)+.18*cos((q.x-P[h-cols].x)*.26));c.fill()}}
for(let [u,v] of links)line(u.x,u.y,v.x,v.y,cloth?role(2,'#102533'):pal[2],cloth?.85:3);
for(let q of P)if(!cloth||q.pin||q===held)dot(q.x,q.y,q.pin?7:cloth?5:min(6,L*.4),role(cloth?1:2,q.pin||q===held?white:color(q.y/500)))}
}else if(id===76){
let w=floor(840/a),h=floor(480/a),P=seq(w*h).map(i=>{let x=450+(i%w-(w-1)/2)*a,y=270+(floor(i/w)-(h-1)/2)*a;return {x,y,X:x,Y:y,u:0,v:0,pin:false}});
grab(P);function pulse(x,y){for(let q of P){let u=q.X-x,v=q.Y-y,f=1.3*exp(-(u*u+v*v)/14000);q.u+=u*f*.24;q.v+=v*f*.24}}
step=()=>{clear();if(!held&&t%105===0)pulse(180+r(540),130+r(280));
P.forEach((q,i)=>{if(q===held){q.u=q.v=0;return}let x=q.x-q.X,y=q.y-q.Y,U=-d*x,V=-d*y;for(let j of [i-w,i+w,i-1,i+1]){let l=P[j];if(!l||abs(i%w-j%w)>1)continue;U+=b*(l.x-l.X-x);V+=b*(l.y-l.Y-y)}q.u=(q.u+U)*(1-e);q.v=(q.v+V)*(1-e)});
for(let q of P)if(q!==held){q.x+=q.u;q.y+=q.v}
P.forEach((q,i)=>{let f=min(1,.11+Math.hypot(q.x-q.X,q.y-q.Y)/58);for(let j of [i-w,i-1])if(j>=0&&abs(i%w-j%w)<=1)line(q.x,q.y,P[j].x,P[j].y,color(f),1.3);dot(q.x,q.y,1.6+f*2,role(2,color(f+.15)))})};warm=9
}else if(id===78){
let offsets=seq(a).map(()=>0);touch=(x,y)=>offsets[limit(floor((x-40)/820*a),0,a-1)]=y/540*TAU;
warm=65;step=()=>{clear();let P=offsets.map((v,i)=>({x:40+820*(i+.5)/a,y:270+e*sin(phase+v+t*(b+d*i))}));for(let q of P)line(q.x,45,q.x,495,'#243041');P.forEach((q,i)=>{line(q.x,270,q.x,q.y,color(i/a),2);dot(q.x,q.y,min(9,330/a),role(2,color(.24+.76*i/a)))})}
}else if(id===79){
let A=seq(a).map((_,i)=>130*exp(-(((i-a*.26)/2.3)**2))),V=new Float32Array(a);
touch=(x,y)=>{let i=limit(Math.round((x-45)*(a-1)/810),0,a-1);A[i]=limit(240-y,-154,154);V[i]=0};
warm=22;step=()=>{clear();line(45,240,855,240,'#334054');for(let i=0;i<a;i++)V[i]=(V[i]+b*((A[i-1]||0)+(A[i+1]||0)-2*A[i])-A[i]*d)*(1-e);
let P=A.map((v,i)=>({x:45+810*i/(a-1),y:240-(A[i]=v+V[i])}));chain(P,pal[1],2);P.forEach((q,i)=>{let col=color(.25+abs(A[i])/115);dot(q.x,q.y,min(6,310/a),role(2,col));line(q.x,487,q.x,487-min(75,abs(A[i])*.52),col,430/a)})}
}else if(id===83){
let Q=seq(a*2).map(i=>({x:i%2?650:250,y:60+(floor(i/2)+.5)*420/a,pin:false})),paths=[];
grab(Q);let changed=true,move=touch;touch=(x,y)=>{move(x,y);changed=true};
step=()=>{clear();if(changed){changed=false;paths=[];for(let j=0;j<Q.length;j+=2)for(let l=0;l<b;l++){let h=(l+.5)*TAU/b,x=Q[j].x+15*cos(h),y=Q[j].y+15*sin(h),P=[];
for(let m=0;m<380;m++){P.push({x,y});let u=0,v=0,stop=false;for(let [i,q] of Q.entries()){let X=x-q.x,Y=y-q.y,r2=X*X+Y*Y;if(r2<130){stop=true;break}let f=(i%2?-d:1)/(r2*sqrt(r2));u+=X*f;v+=Y*f}if(stop||x<0||x>900||y<0||y>540)break;let f=4.5/max(1e-10,Math.hypot(u,v));x+=u*f;y+=v*f}
paths.push(P)}}
paths.forEach((P,i)=>{chain(P,color(.22+.55*(i%b)/b),1.1);let q=P[floor(((t*e+i*.133)%1)*P.length)];dot(q.x,q.y,2.4,pal[3])});Q.forEach((q,i)=>{dot(q.x,q.y,15,role(2,i%2?pal[0]:pal[2]));line(q.x-7,q.y,q.x+7,q.y,white,2);if(!(i%2))line(q.x,q.y-7,q.x,q.y+7,white,2)})}
}
}else if(id>=96&&id<108){
let {text,all,compact,title,tokens,freq,keys}=corpus,phase=r(TAU),pos=null,seq=d3.range,white='#fafaff',limit=(v,l,h)=>max(l,min(h,v)),font='"Noto Sans CJK JP","Hiragino Sans","Yu Gothic",sans-serif';
function print(ch,x,y,size,col,ang=0,width=1,heavy=0){c.save();c.translate(x,y);if(ang)c.rotate(ang);c.scale(width,1);c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.font=(heavy?'700 ':'400 ')+size+'px '+font;c.fillText(ch,0,0);c.restore()}
function clip(w,n=6){let s=Array.from(w);return s.length<=n?w:s.slice(0,n-1).join('')+'…'}
function pick(L,x,y){return d3.leastIndex(L,q=>(x-q.x)**2+(y-q.y)**2)}
function msg(v){if(st===states[id]&&$('readout').textContent!==v)$('readout').textContent=v}
function strip(words,idx=0){words.forEach((w,i)=>print(clip(w,5),55+(i+.5)*790/words.length,51,17,i===idx?pal[3]:'#899baa',0,1,1))}
touch=(x,y)=>pos={x,y};
if(id===96){
let G=layer().getContext('2d'),size=min(310,765/title.length),A=[];G.fillStyle='#fff';G.font='900 '+size+'px '+font;G.textAlign='center';G.textBaseline='middle';G.fillText(title.join(''),450,270,806);
let mask=G.getImageData(0,0,W,H).data;
for(let y=0;y<H;y+=a)for(let x=0;x<W;x+=a)if(mask[4*(y*W+x)+3]>76)A.push({x,y,X:x,Y:y,u:0,v:0,l:r(TAU)});
touch=(x,y)=>pos={x,y,t};step=()=>{clear();let T=pos&&t-pos.t<12?pos:null;
for(let q of A){let x=q.x,y=q.y,u=(q.X-x)*d,v=(q.Y-y)*d;
if(T){let dx=x-T.x,dy=y-T.y,l=Math.hypot(dx,dy)+.01;if(l<b){u+=(dx/l+.05*cos(q.l))*5*(1-l/b);v+=(dy/l+.05*sin(q.l))*5*(1-l/b)}}
q.u=(q.u+u)*.9;q.v=(q.v+v)*.9;q.x+=q.u;q.y+=q.v;let shift=t*.023+q.X*.011+q.Y*.012;
dot(q.x+1.8*cos(shift+q.l),q.y+1.8*sin(shift+q.l),e*(.93+.16*sin(q.l+t*.04)),color(.57+.3*sin(shift)+.12*cos(q.l)))}
msg('先頭行の最大10文字　·　'+A.length.toLocaleString()+' 粒')}
}else if(id===97){
let A=[],h=0;while(20+h*b/TAU<249){let l=20+h*b/TAU;A.push([h,l]);h+=(a+d)/l}
step=()=>{clear();let rot=pos?pos.x*TAU/W:t*e;A.forEach(([h,l],i)=>{let u=h+rot;print(all[i%all.length],450+l*cos(u),270+l*sin(u),a,color(.22+.77*l/250),u+TAU/4)})}
}else if(id===98){
step=()=>{clear();let l=min(28,345/a),m=floor(832/l),cy=pos?pos.y:270;
for(let j=0;j<a;j++)for(let i=0;i<m;i++){let x=450+(i-(m-1)/2)*l,y=cy+(j-(a-1)/2)*320/a,h=x*d*TAU/900+t*e+j*.34;print(all[(m*j+i)%all.length],x,y+b*sin(h),l*.87,color(.56+.4*cos(h)),Math.atan(b*cos(h)*d*TAU/900))}}
}else if(id===99){
step=()=>{clear();let n=title.length;
for(let j=0;j<d;j++){let peak=pos?pos.x/W:.5+.49*sin(t*e+j*.87),U=seq(n).map(i=>1+a*exp(-((((i+.5)/n-peak)/b)**2))),x=52,size=min(403/d,185,750/n*1.5);
for(let i=0;i<n;i++){let w=796*U[i]/d3.sum(U);print(title[i],x+w/2,270+(j-(d-1)/2)*449/d,size,color(.15+.82*U[i]/(a+1)),0,w*.92/size,1);x+=w}}}
msg('先頭行の最大10文字')
}else if(id===100){
step=()=>{clear();let X=pos?pos.x:450+174*sin(t*.014),Y=pos?pos.y:270+50*cos(t*.017),i=0;
for(let y=35;y<=505;y+=b+d)for(let x=40;x<=860;x+=b+1){let l=Math.hypot(x-X,y-Y);if(l<a+e+b*.6)continue;print(all[i++%all.length],x,y,b,color(.2+.8*exp(-(l-a)/110)))}}
}else if(id===101){
let K=keys.slice(0,a),A=[],top=freq.get(K[0]).length;
for(let [i,w] of K.entries()){let ch=clip(w,8),size=max(13,floor(d*(.24+.76*(freq.get(w).length/top)**b))),width=min(720,size*Array.from(ch).length),x=450,y=270,h=r(TAU);
for(let j=0;j<1000;j++){if(x-width/2>12&&x+width/2<888&&y-size/2>18&&y+size/2<522&&!A.some(q=>abs(x-q.x)<(width+q.width)/2+e&&abs(y-q.y)<(size+q.size)/2+e)){A.push({x,y,size,width,w,ch});break}
h+=.41;x=450+sqrt(j)*13.8*cos(h);y=270+sqrt(j)*8*sin(h)}}
step=()=>{clear();let j=pos?pick(A,pos.x,pos.y):0;A.forEach((q,i)=>print(q.ch,q.x,q.y,q.size,i===j?role(2,white):color(.21+.63*q.size/d+.09*sin(i+t*.02)),0,min(1,q.width/(q.size*Array.from(q.ch).length)),1));msg(clip(A[j].w,14)+'　'+freq.get(A[j].w).length+' 回　·　表示 '+A.length+' 語')}
}else if(id===102){
let A=keys.slice(0,a).map((w,i)=>({w,x:450+330*cos(TAU*i/min(a,keys.length)),y:270+192*sin(TAU*i/min(a,keys.length))})),ids=new Map(A.map((q,i)=>[q.w,i])),pairs=new Map();
tokens.forEach((q,i)=>{let u=ids.get(q.segment);if(u==null)return;for(let j=i+1;j<min(i+b+1,tokens.length);j++){let v=ids.get(tokens[j].segment);if(v==null||v===u)continue;let z=min(u,v)*100+max(u,v);pairs.set(z,(pairs.get(z)||0)+1)}});
let E=Array.from(pairs,([key,n])=>({source:floor(key/100),target:key%100,n})).filter(q=>q.n>=d);
let S=d3.forceSimulation(A).stop().randomSource(rand).force('links',d3.forceLink(E).distance(128).strength(.14)).force('center',d3.forceCenter(450,270)).force('push',d3.forceManyBody().strength(-420)).force('gap',d3.forceCollide(51)).tick(90);
let X=d3.scaleLinear().domain(d3.extent(A,q=>q.x)).range([90,810]),Y=d3.scaleLinear().domain(d3.extent(A,q=>q.y)).range([54,482]);A.forEach(q=>{q.x=X(q.x);q.y=Y(q.y)});
step=()=>{clear();let sel=pos?A[pick(A,pos.x,pos.y)]:null;
for(let {source:u,target:v,n} of E){let on=sel===u||sel===v;c.globalAlpha=sel&&!on?.09:on?.9:.38;line(u.x,u.y,v.x,v.y,role(2,on?pal[3]:pal[1]),min(10,n*.75*e));c.globalAlpha=1}
A.forEach((q,i)=>{let l=9+16*sqrt(freq.get(q.w).length/freq.get(keys[0]).length);dot(q.x,q.y,l,sel===q?white:color(.34+.53*l/25+.1*sin(t*.04+i)));c.save();c.shadowBlur=6;c.shadowColor=bg;print(clip(q.w,5),q.x,q.y+l+12,15,white,0,1,1);c.restore()});msg(sel?clip(sel.w,14)+'　·　接続 '+E.filter(q=>q.source===sel||q.target===sel).length+' 語':A.length+' 語　·　'+E.length+' 組')}
}else if(id===103){
let A=compact.slice(0,a),n=A.length,l=464/n,points=[];
for(let i=0;i<=n-b;i++)for(let j=0;j<=n-b;j++)if((e||i!==j)&&A[i]===A[j]&&A.slice(i,i+b).join('')===A.slice(j,j+b).join(''))points.push([i,j]);
step=()=>{clear();c.fillStyle='#141e2b';c.fillRect(218,38,464,464);for(let [i,j] of points){c.fillStyle=color(i===j?.37:.95);c.fillRect(218+i*l,38+j*l,l*d,l*d)}
let x=pos?limit(floor((pos.x-218)/l),0,n-1):floor(t/4)%n,y=pos?limit(floor((pos.y-38)/l),0,n-1):x;
line(218+(x+.5)*l,38,218+(x+.5)*l,502,pal[1]);line(218,38+(y+.5)*l,682,38+(y+.5)*l,role(2,pal[1]));print(A[x],118,265,46,pal[3]);print(A[y],782,265,46,pal[3]);msg((x+1)+' 字目「'+A[x]+'」 × '+(y+1)+' 字目「'+A[y]+'」')}
}else if(id===104){
let K=keys.slice(0,8),j=min(K.length,a)-1;touch=x=>j=limit(floor((x-55)/790*K.length),0,K.length-1);
step=()=>{clear();strip(K,j);let w=K[j],L=freq.get(w),n=min(e,L.length),size=min(d,300/b),ch=clip(w,7),width=Array.from(ch).length*size;
L.slice(0,n).forEach((idx,i)=>{let y=289+(i-(n-1)/2)*min(49,385/n),start=tokens[idx].index,left=Array.from(text.slice(0,start)).slice(-b).join(''),right=Array.from(text.slice(start+w.length)).slice(0,b).join('');
print(idx+1,40,y,13,pal[2]);print(ch,450,y,size,role(2,pal[3]),0,1,1);c.save();c.font=size+'px '+font;c.textBaseline='middle';c.textAlign='right';c.fillStyle='#afbdcf';c.fillText(left,438-width/2,y,350-width/2);c.textAlign='left';c.fillText(right,462+width/2,y,350-width/2);c.restore()});msg(clip(w,14)+'　'+L.length+' 回　·　先頭 '+n+' 件を表示')}
}else if(id===105){
let K=keys.slice(0,a),w=655,n=tokens.length,axis=i=>155+(e?1-(i+.5)/n:(i+.5)/n)*w;
step=()=>{clear();let h=434/K.length;
for(let j=0;j<=d;j++)line(155+j*w/d,39,155+j*w/d,476,'#2a3644');
K.forEach((q,i)=>{let y=39+(i+.5)*h;print(clip(q),84,y,16,role(2,white));print(freq.get(q).length,855,y,14,pal[3]);for(let j of freq.get(q))line(axis(j),y-h*.31,axis(j),y+h*.31,color(.25+.7*i/max(1,K.length-1)),b)});
let j=pos?limit(floor((pos.x-155)*n/w),0,n-1):floor(t/4)%n;if(pos&&e)j=n-1-j;
line(axis(j),30,axis(j),480,white);print(clip(tokens[j].segment,14),450,508,18,pal[3]);msg((j+1)+' / '+n+' 語　·　'+clip(tokens[j].segment,14))}
}else if(id===106){
step=()=>{clear();let L=[],rot=pos?pos.x/W*TAU:t*.012;for(let i=0;i<a*b;i++){let h=i%a*TAU/a+rot,z=cos(h);if(!e&&z<0)continue;L.push({i,z,x:450+344*sin(h),y:270+(floor(i/a)-(b-1)/2)*265/b+z*d*155})}
L.sort((u,v)=>u.z-v.z).forEach(q=>{c.globalAlpha=q.z<0?.28:1;print(all[q.i%all.length],q.x,q.y,min(235/b,1700/a),color(.52+.46*q.z),0,max(.1,abs(q.z)));c.globalAlpha=1})}
}else if(id===107){
let cols=floor(820/(d+2)),rows=floor(465/(d*1.5)),A=all.slice(0,cols*rows).map((ch,i)=>({ch,x:48+i%cols*(d+2),y:270+(floor(i/cols)-(min(rows,Math.ceil(all.length/cols))-1)/2)*d*1.5}));
step=()=>{clear();let focus=pos||A[floor(t*e)%A.length];for(let q of A){let f=exp(-((q.x-focus.x)**2+(q.y-focus.y)**2)/(a*a));c.globalAlpha=b+(1-b)*f;print(q.ch,q.x,q.y,d,color(.61+.38*f))}c.globalAlpha=1;msg('先頭 '+A.length+' / '+all.length+' 文字を表示')}
}
}else if(id>=108&&id<120){
const rc=st.roles??[],paper=rc[0]??bg,now=rc[id===108||id===112?3:2]??'#f4f8ff';
const trailColor=id===108&&rc.length?d3.interpolateRgb(rc[1]??color(.13),rc[2]??color(.95)):null;
let A=st.trace||trace,N=A.length,last=N-1,seq=d3.range,white='#f4f8ff',grid='#283240',live=c===ctx;
let speeds=A.map((q,i)=>i?fps*Math.hypot(q.x-A[i-1].x,q.y-A[i-1].y):0),peak=max(1,d3.max(speeds)),speed=i=>speeds[i]/peak;
function smooth(values,width){let s=d3.cumsum(values);return values.map((v,i)=>{let lo=max(0,i-floor(width/2)),hi=min(last,lo+width-1);return (s[hi]-(s[lo-1]||0))/(hi-lo+1)})}
function label(msg,x,y,size=14,col='#a7bdcf',align='center'){c.save();c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.font=size+'px monospace';c.fillText(msg,x,y);c.restore()}
function path(P,col,w=1,alpha=1){if(!P.length)return;c.save();c.globalAlpha=alpha;c.lineJoin=c.lineCap='round';c.beginPath();for(let q of P)c.lineTo(q.x,q.y);c.lineWidth=w;c.strokeStyle=col;c.stroke();c.restore()}
function marker(q,l=6){dot(q.x,q.y,l+3,paper);dot(q.x,q.y,l,now)}
function segment(u,v,col,l=2){line(u.x,u.y,v.x,v.y,col,l)}
function circle(x,y,l,col=grid){c.strokeStyle=col;c.lineWidth=1;c.beginPath();c.arc(x,y,l,0,TAU);c.stroke()}
function polar(u,l){return {x:450+l*sin(u*TAU),y:270-l*cos(u*TAU)}}
function note(v){if(live)$('metric').textContent=v}
function axis(y,h){for(let i=0;i<=8;i++){let x=70+i*95;line(x,y,x,y+h,grid);if(i%2===0)label(stamp(last*i/8),x,y+h+20,12)}for(let i=0;i<=2;i++)line(70,y+h*i/2,830,y+h*i/2,grid)}
function plot(values,y,h,col,l,alpha){let P=values.map((v,i)=>({x:70+760*i/last,y:y+h*(1-v)}));path(P,col,l);c.save();c.globalAlpha=alpha;c.fillStyle=col;c.beginPath();c.moveTo(70,y+h);for(let q of P)c.lineTo(q.x,q.y);c.lineTo(830,y+h);c.fill();c.restore();return P}
let mark=(i)=>marker(A[i]);
clear();if(rc[0]){c.fillStyle=paper;c.fillRect(0,0,W,H)}
if(id===108){
let speeds2=smooth(speeds,5),width=i=>a*(1-b*speeds2[i]/peak);
c.save();c.lineCap='round';for(let i=1;i<N;i++){let u=A[i-1],v=A[i];segment(u,v,trailColor?trailColor(i/last):color(.13+.82*i/last),width(i))}
c.restore();
mark=i=>{for(let j=max(1,i-d);j<=i;j++){c.globalAlpha=(1-(i-j)/d)*.9;segment(A[j-1],A[j],now,max(1,width(j)*.14))}c.globalAlpha=1;marker(A[i]);note('速度 '+Math.round(speeds[i])+' px/秒')}
}else if(id===109){
path(A,pal[2],1.5,d);for(let j=0;j<N;j+=a){dot(A[j].x,A[j].y,b,rc[1]??color(.17+.83*j/last));dot(A[j].x,A[j].y,b*.35,paper)}
note('記録間隔 '+stamp(a)+'　·　'+Math.ceil(N/a)+' 点')
}else if(id===110){
let w=300,h=180,M=new Float32Array(w*h),s=a/3;
for(let q of A){let x=q.x/3,y=q.y/3;for(let v=max(0,floor(y-s*2.7));v<min(h,y+2.7*s);v++)for(let u=max(0,floor(x-s*2.7));u<min(w,x+2.7*s);u++)M[v*w+u]+=exp(-((u-x)**2+(v-y)**2)/(2*s*s))}
let peakM=max(.001,d3.max(M)),buf=document.createElement('canvas');buf.width=w;buf.height=h;let g=buf.getContext('2d'),im=g.createImageData(w,h),pix=new Uint32Array(im.data.buffer),C=seq(256).map(i=>{let v=d3.rgb(d3.interpolateRgbBasis([paper,...pal.slice(0,2),rc[1]??pal[2],rc[1]??pal[3]])(i/255));return (255<<24)+(v.b<<16)+(v.g<<8)+v.r});
M.forEach((v,i)=>pix[i]=C[floor(255*(1-exp(-v*b/peakM)))]);g.putImageData(im,0,0);c.drawImage(buf,0,0,W,H);path(A,white,1.4,d);note('色の基準はこの軌跡の最大密度')
}else if(id===111){
let keep=new Set([0,last]);
function simplify(i,j){let u=A[i],v=A[j],x=v.x-u.x,y=v.y-u.y,z=x*x+y*y,dist=a,k=-1;
for(let h=i+1;h<j;h++){let q=A[h],t=z?min(1,max(0,((q.x-u.x)*x+(q.y-u.y)*y)/z)):0,f=Math.hypot(q.x-u.x-x*t,q.y-u.y-y*t);if(f>dist){dist=f;k=h}}
if(k>=0){keep.add(k);simplify(i,k);simplify(k,j)}}
simplify(0,last);let P=A.filter((_,i)=>keep.has(i));path(A,white,2,d);path(P,rc[1]??pal[1],2.5);P.forEach((q,i)=>dot(q.x,q.y,b,color(.2+.8*i/(P.length-1))));note(N+' 点 → '+P.length+' 点')
}else if(id===112||id===113){
let curves=[];
if(id===112){for(let j=0;j<2;j++){let y=72+j*235;axis(y,145);label(j?'Y ↑':'X →',69,y-22,16,rc[j+1]??pal[j+1],'left');curves.push(plot(smooth(A.map(q=>j?1-q.y/H:q.x/W),a),y,145,rc[j+1]??pal[j+1],b,d))}}
else{let data=smooth(speeds,a),m=max(1,d3.max(data));axis(82,300);label(Math.round(m)+' px/s',70,54,16,pal[2],'left');curves.push(plot(data.map(v=>v/m),82,300,rc[1]??pal[2],d,.17));let n=0;for(let i=1;i<N;i++)if(data[i]<=b){c.fillStyle=pal[3];c.fillRect(70+760*(i-1)/last,436,760/last+.4,20);n++}note('しきい値以下の時間 '+stamp(n))}
mark=i=>{let x=curves[0][i].x;line(x,49,x,468,now,1);for(let P of curves)marker(P[i],5);if(id===112)note('X '+Math.round(A[i].x)+'　Y ↑ '+Math.round(H-A[i].y))}
}else if(id===114){
let n=min(last,a),V=seq(n).map(j=>d3.mean(speeds.slice(floor(j*last/n)+1,floor((j+1)*last/n)+1))),m=max(1,d3.max(V));
for(let i=0;i<4;i++)circle(450,270,b+(225-b)*i/3);for(let i=0;i<n;i++){let u=(i+.5)/n,v=V[i]/m;segment(polar(u,b),polar(u,b+3+(221-b)*v),rc[1]??color(.17+.83*v),max(1,b*TAU/n*d))}
mark=i=>{let u=i/last;segment(polar(u,b-6),polar(u,238),now,1.5);marker(polar(u,238),4);label(stamp(i),450,270,min(21,b*.32),white)};note(n+' 区間　·　最大平均速度 '+Math.round(m)+' px/秒')
}else if(id===115){
let P=seq(1201).map(i=>polar(a*i/1200,27+211*i/1200));c.save();c.lineCap='round';
for(let j=1;j<P.length;j++){let f=speed(Math.ceil(j*last/1200))**d;segment(P[j-1],P[j],rc[1]??color(.1+.9*f),2+b*f)}c.restore();mark=i=>marker(P[Math.round(i*1200/last)]);note('一周 '+stamp(last/a))
}else if(id===116){
let lag=min(a,last),v=A.map((q,i)=>b===0?q.x/W:b===1?1-q.y/H:speed(i)),P=seq(lag,N).map(i=>({x:236+428*v[i],y:484-428*v[i-lag]}));
for(let i=0;i<=4;i++){line(236+i*107,56,236+i*107,484,grid);line(236,56+i*107,664,56+i*107,grid)}line(236,484,664,56,pal[0]);for(let j=1;j<P.length;j++)segment(P[j-1],P[j],rc[1]??color(.2+.8*j/P.length),d);
if(P.length===1)dot(P[0].x,P[0].y,4,pal[3]);label('t',450,511);label('t − '+lag,182,270);mark=i=>{if(i>=lag)marker(P[i-lag]);else label('履歴待ち',450,28,14,now)};note('遅れ '+stamp(lag)+'　·　'+P.length+' 点')
}else if(id===117){
let bins=seq(a).map(()=>0),dirs=A.map((q,i)=>i?(Math.atan2(q.y-A[i-1].y,q.x-A[i-1].x)/TAU+1)%1:0);
dirs.forEach((u,i)=>{if(speeds[i]>.001)bins[Math.round(u*a)%a]+=b?1/fps:speeds[i]/fps});let m=max(.001,d3.max(bins));
for(let j=1;j<=4;j++)circle(450,270,j*54);
for(let j=0;j<a;j++){let f=bins[j]/m;if(!f)continue;c.beginPath();c.moveTo(450,270);c.arc(450,270,216*f,(j-d/2)*TAU/a,(j+d/2)*TAU/a);c.fillStyle=rc[1]??color(.19+.81*f);c.fill()}
label('↑',450,30);label('↓',450,510);label('←',203,270);label('→',697,270);mark=i=>{if(speeds[i]>.001){let q=polar(dirs[i]+.25,232);segment({x:450,y:270},q,now,1.5);marker(q,4)}else marker({x:450,y:270})};note('最も多い方向の合計 '+d3.max(bins).toFixed(2)+(b?' 秒':' px'))
}else if(id===118){
let n=min(b,N),l=448/n;for(let j=0;j<n;j++)for(let i=0;i<n;i++){if(abs(j-i)<d)continue;let u=A[Math.round(i*last/(n-1))],v=A[Math.round(j*last/(n-1))],z=Math.hypot(u.x-v.x,u.y-v.y);if(z>a*2)continue;c.fillStyle=rc[1]??color(exp(-z*z/(a*a)));c.fillRect(226+i*l,46+j*l,l+.45,l+.45)}
label('0 s',226,25);label(stamp(last),674,25);mark=i=>{let f=(.5+i*(n-1)/last)*l;line(226+f,46,226+f,494,now);line(226,46+f,674,46+f,now)};note(n+' × '+n+'　·　時間は右と下へ進みます')
}else if(id===119){
let n=a*b,w=858/a,h=500/b,s=min((w-12)/W,(h-22)/H);
function point(q,j){return {x:21+w*(j%a+.5)+(q.x-450)*s,y:26+h*(floor(j/a)+.5)+(q.y-270)*s}}
for(let j=0;j<n;j++){let x=21+w*(j%a),y=20+h*floor(j/a);c.fillStyle=rc[0]??'#111923';c.fillRect(x+3,y+3,w-6,h-6);label(stamp(last*j/n),x+11,y+16,11,'#9cabb8','left');path(A.map(q=>point(q,j)),white,1,d);let P=A.slice(floor(last*j/n),floor(last*(j+1)/n)+1).map(q=>point(q,j));path(P,rc[1]??color(.24+.76*j/n),3);dot(P.at(-1).x,P.at(-1).y,3,pal[3])}
mark=i=>{let j=min(n-1,floor(i*n/last));c.strokeStyle=rc[2]??pal[2];c.lineWidth=1.6;c.strokeRect(24+w*(j%a),23+h*floor(j/a),w-6,h-6);marker(point(A[i],j),3)};note(n+' 区間　·　各 '+stamp(last/n))
}
let base=layer();base.getContext('2d').drawImage(c.canvas,0,0);step=()=>{c.drawImage(base,0,0);mark(live?cursor:Math.round(last*(st.traceFraction??.36)))}
}
function advance(){step();t++}while(warm--)advance();return {advance,touch,release}
}
// Keep evolving simulations separate from their displayed pixels. They must
// never sample a recolored frame as the starting point of the next one.
const evolves=i=>i<84||(i>=96&&i<108)||(i>=144&&i<168);
const hasLayers=i=>i>=1368&&i<1776;
const hasObjects=i=>hasLayers(i)||toneProfile(i+1).native;
const snapshotColors=st=>({
  ...(st.roles?{roles:[...st.roles]}:{}),
  ...(st.tone?{tone:st.tone}:{}),
  ...(st.baseColor!=null?{baseColor:st.baseColor}:{}),
  ...(st.legacyGrade?{legacyGrade:true}:{})
});
function mapPalette(id,st){
  return !plugins.get(id)?.nativePalette&&
    (st.color!==data[id][4]||st.baseColor!=null||(st.legacyGrade&&st.color>=5));
}
function colorRender(id,st,target,one=false,live=false,previewScale){
  const objects=!!st.tone&&hasObjects(id);
  const keepSource=(live&&id<legacyCount)||(evolves(id)&&!!st.roles);
  // Brightness and saturation still control the complete plate. The raw
  // colors, including empty slots, stay untouched in saved recipes.
  const drawState=st.roles&&st.tone?{...st,roles:adjustedRoles(st.roles,st.tone)}:st;
  if(!keepSource&&(!st.tone?!mapPalette(id,st):objects&&st.tone.sat!==0)){
    if(live)ctx=target;
    return create(id,drawState,target,one,previewScale);
  }
  const buffer=layer(),w=target.canvas.width,h=target.canvas.height;
  if(w!==W||h!==H){buffer.width=w;buffer.height=h}
  const raw=buffer.getContext('2d',{willReadFrequently:true});
  raw.setTransform(target.getTransform());
  raw.lineCap=target.lineCap;
  if(live)ctx=raw;
  // Keep an unedited plate only when mixing legacy luminance grading and
  // object inks. Subtracting the plate leaves unedited pixels unchanged.
  let neutral,plainView;
  if(st.roles&&!objects&&!evolves(id)&&(st.tone||mapPalette(id,st))){
    const other=layer();other.width=w;other.height=h;
    neutral=other.getContext('2d',{willReadFrequently:true});
    neutral.setTransform(raw.getTransform());neutral.lineCap=raw.lineCap;
    if(live)ctx=neutral;
    plainView=create(id,{...st,roles:null},neutral,one,previewScale);
    if(live)ctx=raw;
  }
  const view=create(id,drawState,raw,one,previewScale);
  const originalResult=view.result;
  function finish(source,dest,from,to){
    const base=neutral&&(source===raw?neutral:plainView.result?.getContext('2d'));
    if(st.tone&&!objects)paintTone(base||source,dest,st.tone,from,to);
    else if(objects&&st.tone.sat===0)paintTone(source,dest,neutralRamp,from,to);
    else if(!st.tone&&mapPalette(id,st))paintPalette(base||source,dest,st.color,from,to);
    else{
      // Replace semitransparent detail as well, e.g. the magnifier in #151.
      dest.save();dest.globalCompositeOperation='copy';
      dest.drawImage(source.canvas,0,0);dest.restore();
    }
    if(base){
      const a=base.getImageData(0,0,w,h).data,b=source.getImageData(0,0,w,h).data;
      const plate=dest.getImageData(0,0,w,h),v=plate.data;
      for(let y=0;y<h;y++)for(let i=(y*w+from)*4,end=(y*w+to)*4;i<end;i+=4){
        const delta=Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]));
        if(!delta)continue;
        const coverage=Math.min(1,delta/48);
        for(let j=i;j<i+3;j++)v[j]+=coverage*(b[j]-v[j]);
      }
      dest.putImageData(plate,0,0);
    }
    if(evolves(id)&&st.roles)paintEarlyRoles(id,{...st,roles:adjustedRoles(st.roles,st.tone)},source,dest);
  }
  function present(){
    // Only grade the processed half of before/after comparisons. Leave
    // diagnostic overlays and the original image unchanged.
    const diagnostic=live&&((id>=372&&id<384&&travel)||(id>=384&&id<396&&deltaView)||
      (id>=396&&id<408&&satView)||(id>=408&&id<420&&hourView));
    if((live&&plainType)||diagnostic){
      target.drawImage(buffer,0,0);
      return;
    }
    const startX=live&&id>=84&&id<96?Math.round(split*w):0;
    const endX=id>=336&&id<legacyCount?Math.round(st.v[3]*w/100):w;
    finish(raw,target,startX,endX);
  }
  function repaint(){
    if(originalResult){
      if(view.result===originalResult)view.result=layer();
      finish(originalResult.getContext('2d'),view.result.getContext('2d'),0,W);
    }
    present();
  }
  for(const method of ['advance','redraw','touch','release','tracePen']){
    const run=view[method];
    if(run)view[method]=(...args)=>{plainView?.[method]?.(...args);run(...args);present()};
  }
  view.repaint=repaint;
  view.ungraded=buffer;
  repaint();
  return view;
}
const neutralRamp={colors:['#000000','#404040','#808080','#bfbfbf','#ffffff'],light:0,sat:0,focus:50};
function previewScene(id,st,target,one=false,scale){
  // Default previews use the original image. Older settings links explicitly
  // opt back into their historical extra palette pass.
  return colorRender(id,st,target,one,false,scale);
}
let lockedColor=null,lockedTone=null,lockedRoles=null,lockSource=null;
function rememberLock(){
  const fixed=$('paletteLock').checked;
  lockedColor=fixed?s.color:null;
  lockedTone=fixed?s.tone:null;
  lockedRoles=fixed?s.roles:null;
  lockSource=fixed?k:null;
}
function useLock(){
  if(lockedColor===null||lockSource===k)return;
  const matching=transferRoles(lockSource+1,k+1,lockedRoles);
  if(matching)s.roles=matching;
  else delete s.roles;
  if(!lockedTone&&lockedRoles){
    s.color=data[k][4];delete s.tone;
  }else if(!lockedTone){
    s.color=lockedColor;
    delete s.tone;
  }else if($('toneLockMode').value==='mood'){
    const {look,sat,light}=lockedTone;
    const {colors,focus}=toneProfile(k+1).looks[look];
    s.tone={look,sat,light,colors:[...colors],focus};
  }else s.tone=lockedTone;
  delete s.baseColor;delete s.legacyGrade;
}
function changeColor(color,tone,roles=null){
  if(dirty)start();
  const frame=sim.getFrame?.()??clock,base=s.baseColor??s.color,old=s.color;
  const redrawRoles=!!(s.roles||roles);
  s.color=color;
  s.tone=tone;
  if(roles)s.roles=roles;else delete s.roles;
  delete s.legacyGrade;
  // Time-based studies address any individual frame. The older interactive
  // studies retain their live source buffer, including gestures and trails.
  if(plugins.has(k)){
    s.frame=frame;
    try{sim=colorRender(k,s,p.drawingContext,false,true)}
    finally{delete s.frame}
  }else if(evolves(k)||(old===color&&!redrawRoles)){
    if(color!==base)s.baseColor=base;
    else delete s.baseColor;
    sim.repaint();
  }else{
    sim=colorRender(k,s,p.drawingContext,false,true);
    if(k>=444&&k<legacyCount)sim.tracePen?.(Number($('penRange').value));
  }
  updatePicker(s.color);
  rememberLock();
}
const updatePicker=palettePicker($('colors'),id=>{
  changeColor(id,null);
  atlasHomeView?.refreshColor();
});
$('paletteLock').onchange=rememberLock;
const colorApi={
  get:()=>({n:k+1,color:s.color,tone:s.tone??null,roles:s.roles??null}),
  apply(tone,roles){changeColor(tone||roles?s.color:data[k][4],tone,roles)},
  editRoles(roles){changeColor(s.color,s.tone,roles)},
  probe(g,roles){
    const state={...s,tone:null,roles,frame:sim.getFrame?.()??clock};
    if(evolves(k)&&sim.ungraded){
      g.drawImage(sim.ungraded,0,0);
      paintEarlyRoles(k,state,sim.ungraded.getContext('2d'),g);
    }else{
      const frozen=previewScene(k,state,g);
      if(k>=444&&k<legacyCount)frozen.tracePen?.(Number($('penRange').value));
    }
  },
  reference(canvas){
    const g=canvas.getContext('2d');
    if(!sim.ungraded||hasObjects(k)||s.roles&&!evolves(k)){
      g.lineCap='round';
      previewScene(k,{...s,tone:null,roles:null,frame:sim.getFrame?.()??clock},g);
      return;
    }
    const source=sim.ungraded.getContext('2d');
    if(mapPalette(k,s))paintPalette(source,g,s.color,
      k>=84&&k<96?Math.round(split*W):0,
      k>=336&&k<legacyCount?Math.round(s.v[3]*W/100):W);
    else g.drawImage(sim.ungraded,0,0);
  },
  preview(canvas,tone){
    if(!sim||!s)return;
    const g=canvas.getContext('2d',{willReadFrequently:true});
    const w=canvas.width,h=canvas.height;
    if(tone&&!hasObjects(k)){
      // Reuse the current frame even for simulations, user images and WebGL.
      g.drawImage(sim.ungraded||p.drawingContext.canvas,0,0,w,h);
      paintTone(g,g,tone);
      return;
    }
    g.save();g.setTransform(w/W,0,0,h/H,0,0);g.lineCap='round';
    try{previewScene(k,{...s,tone,roles:null,frame:sim.getFrame?.()??clock},g)}
    finally{g.restore()}
  }
};

function start(one=false){stopPen();if(k>=444&&k<legacyCount)penLabel(100);sim=colorRender(k,s,p.drawingContext,one===true,true);clock=0;dirty=false;$('seed').textContent='SEED '+s.seed;$('time').textContent='0000';if((k>=108&&k<120)){$('scrub').max=trace.length-1;showMoment()}}
function single(){if(!paused)$('play').click();if(dirty)start();if((k>=108&&k<120)){cursor=(cursor+1)%trace.length;showMoment();return}sim.advance();$('time').textContent=String(++clock).padStart(4,'0')}
const picked=[-1,-1,-1];
function syncGroup(reset=false){
 if(k<48||k>=60)return;
 let group=floor((k-48)/4),start=48+group*4;
 if(reset)picked[group]=-1;
 for(let h=start;h<start+4;h++){states[h].seed=s.seed;for(let m=0;m<3;m++)states[h].v[m]=s.v[m]}
}
function geoSync(){
 let target=({127:130,130:127,128:129,129:128})[k];if(target!==undefined){states[target].v[0]=s.v[0];states[target].v[1]=s.v[1]}
}
function bridgeTable(){
 if(k!==142||!$('bridgeMatrix').open)return;
 let [A,B]=cityPins,{graph}=generateTown(townSeed),old=graph(-1);$('scores').replaceChildren();
 for(let [n,row] of townRows.entries()){
  let v=graph(row),tr=document.createElement('tr'),diff=old.D[A][B]-v.D[A][B],mean=d3.mean(old.means,(m,i)=>m-v.means[i]);
  tr.innerHTML='<td><button>'+(n+1)+'</button></td><td>'+Math.max(0,diff).toFixed(1)+'</td><td>'+mean.toFixed(1)+'</td>';
  tr.classList.toggle('current',row===bridgeRow);tr.onclick=()=>{$('locationBridge').value=String(row);$('locationBridge').onchange({target:$('locationBridge')})};$('scores').append(tr)
 }
}
function geoPanel(){
let city=k>=132;
$('newLand').textContent=city?'別の街':'別の地形';$('initial').textContent=city?'初期の街':'初期地図';
$('locationBridge').value=String(bridgeRow);$('bridge').textContent=bridgeOn?'橋を外す':'橋を架ける';$('bridge').classList.toggle('active',bridgeOn);$('bridge').setAttribute('aria-pressed',bridgeOn);
 $('pointA').classList.toggle('active',pointMode===0);$('pointB').classList.toggle('active',pointMode===1);
 $('pointA').hidden=$('pointB').hidden=k===131;
 if(city){$('geoNote').textContent='架空都市 #'+townSeed+' ／ '+(pointMode?'B':'A')+'を移動中。'+(k===143?'':bridgeOn?'緑の実線が新しい橋です。':'緑の破線が候補です。');return}
$('geoNote').textContent=(k===131?'横にドラッグして旋回。':'地図を押して'+(pointMode?'B':'A')+'を移動。')+'架空地形 #'+terrainSeed+' ／ 1格子40 m'
}
let runningCut=false,cutEpoch=0;
function pauseCut(){stopPen();runningCut=false;$('cutPlay').textContent='▶ 再生'}
function setCut(n,val){for(const target of states.slice(groupOf[k],groupOf[k]+12)) target.v[n]=val}
function seekCut(val){allPlates();setCut(3,val);s.controls.v3=val;pane.refresh();sim.advance()}
function allPlates(){if(k>=312&&k<324){soloPlate=-1;$('solo').value='-1'}}
let penFrame=0;
function stopPen(){if(penFrame)cancelAnimationFrame(penFrame);penFrame=0;$('penPlay').textContent='▶ 筆順を再生'}
function penLabel(n){$('penRange').value=n;$('penPct').textContent='描画率 '+n+'%'}
function prepPen(){pauseCut();if(plainType)$('original').click();if(s.v[3]!==100)seekCut(100)}
$('penRange').oninput=()=>{let n=Number($('penRange').value);prepPen();penLabel(n);sim.tracePen(n)};
$('penPlay').onclick=()=>{
 if(penFrame){stopPen();return}
 prepPen();let n=Number($('penRange').value)%100,epoch=performance.now()-60*n;
 $('penPlay').textContent='Ⅱ 筆順を停止';
 function drawPen(){let f=min(100,floor((performance.now()-epoch)/60));if(f!==Number($('penRange').value)){penLabel(f);sim.tracePen(f)}
 if(f<100)penFrame=requestAnimationFrame(drawPen);else stopPen()}
 drawPen()
};

function choose(i){
 pauseCut();
k=(i+data.length)%data.length;$('histogram').hidden=k<348||k>=360;$('warpGrid').hidden=k<360||k>=372;$('travel').hidden=k<372||k>=384;$('deltaView').hidden=k<384||k>=396;$('satView').hidden=$('satInfo').hidden=k<396||k>=408;$('hourView').hidden=$('hourKey').hidden=k<408||k>=420;$('invertZ').hidden=k<420||k>=432;$('monoMark').hidden=$('markLegend').hidden=k<432||k>=444;$('penTools').hidden=k<444||k>=legacyCount;$('pressNav').hidden=k<312||k>=324;$('loupe').hidden=k<324||k>=legacyCount;document.body.classList.toggle('comic',k>=240);
document.body.classList.toggle('letters',k>=144&&k<180);for(let key of ['play','once','rewind','time'])$(key).hidden=plugins.has(k)?!plugins.get(k).animated:k>=168;
$('glyphTools').hidden=$('original').hidden=k<144||k>=180;$('flipRead').hidden=$('showClock').hidden=k<240||k>=252;for(let id of ['firstShot','lastShot','cutPlay','cutSwap'])$(id).hidden=k<252||k>=legacyCount;$('cutSwap').hidden=k<252||k>=264;$('guides').hidden=k<264||k>=276;$('timeChart').hidden=k<276||k>=288;if(k>=288&&k<legacyCount||k>=216&&k<252)$('original').hidden=false;plainType=false;
$('original').classList.remove('active');$('original').textContent=k>=216?'原景を見る':'原字を見る';$('original').setAttribute('aria-pressed','false');
$('bridgeMatrix').hidden=k!==142;$('bridgeTools').hidden=k<132||k>=144;document.body.classList.toggle('town',k>=132&&k<144);
rec=null;document.body.classList.toggle('history',(k>=108&&k<120));$('traceNav').hidden=$('traceInfo').hidden=k<108||k>=120;$('metric').textContent='';
$('shuffle').textContent=(k>=108&&k<120)?'見本に戻す':'シード変更';
$('rewind').textContent=(k>=108&&k<120)?'先頭へ':'↺　再実行';
document.body.classList.toggle('words',k>=96&&k<108);$('copyTools').hidden=k<96||k>=108;$('readout').textContent='';$('note').textContent=[101,102,104,105].includes(k)?'語の分割はブラウザに依存します。候補から一部の助詞などを除外します。':'';
document.body.classList.toggle('still',(k>=84&&k<96));$('imageNav').hidden=$('imageNote').hidden=(k<84||k>=96);$('animNav').hidden=(k>=84&&k<96)||(k>=120&&k<144);
$('mapNav').hidden=$('geo').hidden=k<120||k>=144;document.body.classList.toggle('maps',k>=120&&k<144);if(k>=120&&k<144)geoPanel();$('picName').textContent=sourceName;

$('group').value=String(groupOf[k]);$('pulse').hidden=![72,80,81].includes(k);$('pulse').onclick=()=>start(true);
$('compare').hidden=k<48||k>=60;$('tabs').replaceChildren();
if(k>=48&&k<60)for(let h=k-k%4;h<k-k%4+4;h++){let el=document.createElement('button');el.textContent=h+1;el.title=data[h][1];el.classList.toggle('active',h===k);el.onclick=()=>choose(h);$('tabs').append(el)}
[...$('list').children].forEach((el,n)=>{el.hidden=groupOf[n]!==groupOf[k];if(!el.hidden)el.preview?.()});s=states[k];useLock();let info=data[k];const glsl=plugins.get(k)?.glsl; $('glslPanel').hidden=!glsl; $('glslPanel').open=false; $('glslSource').textContent=glsl||''; $('index').textContent='STUDY  '+num(k+1)+'  /  '+data.length;['title','jp','desc','tip'].forEach((key,n)=>$(key).textContent=info[n]);
[...$('list').children].forEach((el,n)=>{el.classList.toggle('active',n===k);el.setAttribute('aria-pressed',n===k)});
pane?.dispose();pane=new Pane({container:$('panel')});let opts={};if(k>=180)s.controls=opts;info.slice(5).forEach(([label,init,min,max,step=1],n)=>{let key='v'+n;opts[key]=s.v[n];pane.addBinding(opts,key,{label,min,max,step}).on('change',ev=>{s.v[n]=ev.value;if(plugins.get(k)?.overlayParam===n&&!dirty){sim.redraw();return}if(k>=252&&k<legacyCount&&(k>=276?n!==1:k>=264||n!==2))setCut(n,ev.value);if(k>=300&&k<legacyCount&&n===3&&!dirty){if(k>=312)allPlates();sim.advance();return}if(k>=216&&k<252&&n===0)for(let o of states.slice(216,252))o.v[0]=ev.value;geoSync();syncGroup(n<2&&k<56||k>=56&&n===0);dirty=true})});
updatePicker(s.color);start();atlasHomeView?.selected(k)
}
p.setup=()=>{
setupFullscreen($('stage'),$('fullView'));
p.pixelDensity(1);canvas=p.createCanvas(W,H).parent('stage').elt;ctx=p.drawingContext;p.frameRate(30);
let off=document.createElement('canvas');off.width=W;off.height=H;let oc=off.getContext('2d',{willReadFrequently:true});
data.forEach((row,i)=>{let el=document.createElement('button'),thumb=document.createElement('canvas');thumb.width=330;thumb.height=100;
el.innerHTML='<span><b>'+num(i+1)+'</b>'+row[0]+'</span><small>'+row[1]+'</small>';el.prepend(thumb);el.onclick=()=>{choose(i);if($('stage').getBoundingClientRect().top<0)$('stage').scrollIntoView()};$('list').append(el);
el.makePreview=el.preview=()=>{if(i>=300&&i<legacyCount){let img=new Image();img.onload=()=>thumb.getContext("2d").drawImage(img,0,0);img.src=artThumbs[i-300];el.preview=null;return}let config=defaults(i);if(i===25||i===26)config.v[3]=100;let demo=create(i,config,oc,false,plugins.get(i)?.webgl ? .45 : undefined);for(let j=0;j<({5:16,8:8,11:32,25:13,26:21,27:155,31:6,33:120,36:3,40:16,41:17,42:26,63:37,68:27,82:15,153:1}[i]||0);j++)demo.advance();
thumb.getContext('2d').drawImage(off,0,i===11?240:i===74?265:130,900,273,0,0,330,100);el.preview=null}});
$('group').onchange=ev=>choose(Number(ev.target.value));
function usePic(img,name){
source=img;sourceName=name;split=.33;$('list').children[148].preview=$('list').children[148].makePreview;
[...$('list').children].slice(84,96).forEach(el=>el.preview=el.makePreview);
if((k>=84&&k<96))choose(k)
}
$('openImage').onclick=()=>$('localPic').click();
$('localPic').onchange=async ev=>{let file=ev.target.files[0];if(!file)return;ev.target.value='';let ticket=++busy;
try{let image=await createImageBitmap(file);if(ticket!==busy){image.close();return}
let src=layer(),g=src.getContext('2d'),m=max(W/image.width,H/image.height);
g.fillStyle=bg;g.fillRect(0,0,W,H);g.drawImage(image,(W-image.width*m)/2,(H-image.height*m)/2,image.width*m,image.height*m);image.close();usePic(src,file.name)}
catch(err){$('picName').textContent='画像を読み込めません。PNG・JPEG・WebPを選択してください。'}};
$('sample').onclick=()=>{busy++;usePic(landscape(),'夕暮れの湖')};
for(let [name,f] of [['before',1],['both',.5],['after',0]])$(name).onclick=()=>{split=f;sim.advance()};
$('copy').value=sampleText;
function countText(){$('len').textContent=$('copy').value.length+' / 3000';$('applyText').disabled=!$('copy').value.trim()}
function applyText(){if(!$('copy').value.trim())return;corpus=parseText($('copy').value);[...$('list').children].slice(96,108).forEach(el=>el.preview=el.makePreview);choose(k)}
$('copy').oninput=countText;$('applyText').onclick=applyText;$('resetText').onclick=()=>{$('copy').value=sampleText;countText();applyText()};countText();
$('scrub').oninput=()=>{if(!paused)$('play').click();cursor=Number($('scrub').value);showMoment()};
$('pointA').onclick=()=>{pointMode=0;geoPanel()};$('pointB').onclick=()=>{pointMode=1;geoPanel()};
function refreshLand(){[...$('list').children].slice(120,132).forEach(el=>el.preview=el.makePreview);choose(k)}
function refreshTown(){[...$('list').children].slice(132,144).forEach(el=>el.preview=el.makePreview);choose(k)}
$('bridgeMatrix').ontoggle=bridgeTable;townRows.forEach((v,i)=>$('locationBridge').add(new Option('北から '+(i+1),v)));
$('locationBridge').onchange=ev=>{bridgeRow=Number(ev.target.value);refreshTown()};
$('bridge').onclick=()=>{bridgeOn=!bridgeOn;refreshTown()};
$('newLand').onclick=()=>{if(k>=132){townSeed=1+floor(Math.random()*99999);refreshTown();return}terrainSeed=1+floor(Math.random()*99999);refreshLand()};
$('initial').onclick=()=>{if(k>=132){townSeed=42;bridgeRow=5;bridgeOn=false;cityPins=[107,112];pointMode=0;refreshTown();return}pins=[NW*94+43,NW*42+181];pointMode=0;terrainSeed=42;refreshLand()};
function setWords(){
 let A=chars($('wordA').value.trim()),B=chars($('wordB').value.trim());
 if(!A.length||!B.length){$('glyphNote').textContent='主文字と副文字を入力してください。';return}
 wordsA=A.slice(0,10).join('');wordsB=B.slice(0,10).join('');typeFace=Number($('face').value);
 $('wordA').value=wordsA;$('wordB').value=wordsB;
 $('glyphNote').textContent=(A.length>10||B.length>10?'先頭10文字を反映しました。':'各10文字まで。')+'副文字は154・156・159・161〜163・167・168で使用。';
 glyphCache.clear();[...$('list').children].slice(144).forEach(el=>el.preview=el.makePreview);choose(k)
}
$('original').onclick=()=>{if(k>=288)pauseCut();plainType=!plainType;$('original').classList.toggle('active',plainType);$('original').setAttribute('aria-pressed',plainType);$('original').textContent=plainType?'変換後に戻す':k>=216?'原景を見る':'原字を見る';sim.advance()};
$('setType').onclick=setWords;
for(let name of ['wordA','wordB'])$(name).onkeydown=ev=>{if(ev.key==='Enter'&&!ev.isComposing)setWords()};
$('face').onchange=setWords;
$('flipRead').onclick=()=>{readRight=!readRight;$('flipRead').textContent=readRight?'右始まり':'左始まり';sim.advance()};
$('showClock').onclick=()=>{clockTags=!clockTags;$('showClock').textContent=clockTags?'時刻を隠す':'時刻を表示';sim.advance()};
$('firstShot').onclick=()=>{pauseCut();seekCut(0)};
$('lastShot').onclick=()=>{pauseCut();seekCut(100)};
$('cutPlay').onclick=()=>{if(k>=288&&plainType)$('original').click();if(runningCut){pauseCut();return}if(s.v[3]>=100)seekCut(0);cutEpoch=performance.now()-s.v[3]*40;runningCut=true;$('cutPlay').textContent='Ⅱ 停止'};
$('cutSwap').onclick=()=>{let [a,b]=s.v;setCut(0,b);setCut(1,a);choose(k)};
$('panel').addEventListener('pointerdown',()=>{if(k>=252&&k<legacyCount)pauseCut()});
$('panel').addEventListener('keydown',()=>{if(k>=252&&k<legacyCount)pauseCut()});
$('guides').onclick=()=>{guides=!guides;$('guides').textContent=guides?'構図線を消す':'構図線';sim.advance()};
$('timeChart').onclick=()=>{timeGraph=!timeGraph;$('timeChart').textContent=timeGraph?'グラフを隠す':'グラフを表示';sim.advance()};
$('solo').onchange=()=>{pauseCut();soloPlate=Number($('solo').value);if(plainType)$('original').click();sim.advance()};
$('reverse').onclick=()=>{if(plainType)$('original').click();reversePress=!reversePress;allPlates();sim.advance()};
$('loupe').onclick=()=>{pauseCut();inspectCloth=!inspectCloth;$('loupe').textContent=inspectCloth?'ルーペ解除':'4倍ルーペ';$('loupe').setAttribute('aria-pressed',inspectCloth);sim.release()};
// Comparisons render into isolated canvases, through the same palette pass as the editor.
function renderRecipe(target,r){
  const g=target.getContext('2d'),st={v:[...r.values],seed:r.seed,color:r.color,frame:r.frame,...snapshotColors(r)};
  if(r.trace){st.trace=samplePath(r.trace);st.traceFraction=r.traceFraction}
  g.save();
  // Match p5.Renderer2D's initial stroke caps on a canvas created outside p5.
  g.lineCap='round';
  try{colorRender(r.n-1,st,g)}finally{g.restore()}
}
function applyRecipe(r){
  const i=r.n-1;
  p.drawingContext.lineCap='round';
  paused=true;$('play').textContent='▶　再生';
  if(lockedColor!==null){lockedColor=r.color;lockedTone=r.tone;lockedRoles=r.roles;lockSource=i}
  if(r.trace)usePath(r.trace,r.traceFraction);
  if(i>=264&&i<276){
    guides=false;$('guides').textContent='構図線';
    for(const target of states.slice(264,276))target.v=[...r.values];
  }
  const state=states[i]={v:[...r.values],seed:r.seed,color:r.color,frame:r.frame,...snapshotColors(r)};
  choose(i);
  // The captured frame applies once. Rewind must still start at frame zero.
  delete state.frame;
  if(sim.getFrame){clock=sim.getFrame();$('time').textContent=String(clock).padStart(4,'0')}
}
function captureRecipe(){
  if(dirty)start();
  const r={n:k+1,values:[...s.v],seed:s.seed,color:s.color,frame:sim.getFrame?.()??0,...snapshotColors(s)};
  if(k>=108&&k<120&&traceMode!=='custom')Object.assign(r,{trace:traceMode,traceFraction:cursor/(trace.length-1)});
  return r;
}
atlasHomeView=setupAtlasHome({$,data,groupOf,plugins,choose,defaults,create:previewScene,pauseCut,colorApi,
  paletteCount:palettes.length,renderRecipe,applyRecipe,captureRecipe});
atlasHomeView.route();
setupExport({$,layer,create:colorRender,data,plugins,legacyCount,
  current:()=>({id:k,config:{v:[...s.v],seed:s.seed,color:s.color,...snapshotColors(s)}}),
  freeze(){pauseCut();p.noLoop()},
  resume(){p.noiseSeed(s.seed);p.noiseDetail(k===6?s.v[1]:4,.5);p.loop()}
});
function paint(ev){allPlates();if(k>=288&&plainType)$('original').click();if(k>=252&&k<legacyCount)pauseCut();let box=canvas.getBoundingClientRect();sim.touch((ev.clientX-box.left)*W/box.width,(ev.clientY-box.top)*H/box.height);if(k>=252&&k<legacyCount)setCut(3,s.v[3]);if(k>=168||k>=120&&k<144)sim.advance();else if(paused)single()}
canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=ev=>{if(rec&&ev.pointerId===rec.id){if(ev.type==='pointerup')recording(ev);finishTrace()}sim.release()};
canvas.onpointerdown=ev=>{if(rec)return;canvas.setPointerCapture(ev.pointerId);if((k>=108&&k<120))recording(ev);else paint(ev)};
canvas.onpointermove=ev=>{if((k>=108&&k<120)){if(rec)recording(ev)}else if(ev.buttons)paint(ev)};
$('prev').onclick=()=>choose(k-1);$('next').onclick=()=>choose(k+1);
$('once').onclick=single;$('rewind').onclick=()=>{if((k>=108&&k<120)){cursor=0;showMoment()}else start()};$('shuffle').onclick=()=>{if((k>=108&&k<120)){usePath('example',0);choose(k);return}s.seed=1+floor(Math.random()*99999);syncGroup();start()};
$('reset').onclick=()=>{if(k>=312&&k<324){allPlates();reversePress=false}s=states[k]=defaults(k);if(k>=252&&k<legacyCount)for(let n of (k>=276?[0,2,3]:k>=264?[0,1,2,3]:[0,1,3]))setCut(n,s.v[n]);if(k>=216&&k<252)for(let o of states.slice(216,252))o.v[0]=17;geoSync();syncGroup(true);choose(k)};
$('play').onclick=()=>{paused=!paused;$('play').textContent=paused?'▶　再生':'Ⅱ　停止'};
$('save').onclick=()=>{let el=document.createElement('a');if(dirty)start();el.href=(sim.result||canvas).toDataURL();el.download=data[k][0]+'-'+s.seed+'-'+clock+'.png';el.click()};
window.onkeydown=ev=>{if($('atlasStudio').hidden||$('gifBox').open)return;if(ev.target.closest('input,select,textarea,#panel'))return;if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){ev.preventDefault();choose(k+(ev.key==='ArrowRight'?1:-1))}if((k<120||k>=144)&&(k<84||k>=96)&&k<168&&ev.code==='Space'&&ev.target.tagName!=='BUTTON'){ev.preventDefault();$('play').click()}}
};
p.draw=()=>{if($('atlasStudio').hidden){atlasHomeView?.draw();return}if(rec){showCapture();if(ctx!==p.drawingContext)p.drawingContext.drawImage(ctx.canvas,0,0);return}if(dirty)start();if(k>=252&&k<legacyCount&&runningCut){let pct=min(100,Math.round((performance.now()-cutEpoch)/40));if(pct!==s.v[3])seekCut(pct);if(pct===100)pauseCut();return}if(plugins.has(k)){if(plugins.get(k).animated&&!paused){sim.advance();clock=sim.getFrame();$('time').textContent=String(clock).padStart(4,'0')}return}if(k>=168||k>=120&&k<144)return;if((k>=108&&k<120)){if(!paused){cursor=(cursor+1)%trace.length;showMoment()}return}if((k<84||k>=96)&&!paused&&sim){sim.advance();$('time').textContent=String(++clock).padStart(4,'0')}};
});
