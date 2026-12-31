export function atelier(id,st,out,env){
 const rc=st.roles??[];
 const {layer,cinema,ctx,pane,palettes,$,W,H,TAU}=env;
 const {sin,cos,sqrt,floor,abs,min,max,exp}=Math;
const [a,b,d]=st.v,I=id-300,base=layer(),paint=layer(),g=paint.getContext('2d'),pal=palettes[st.color],live=out===ctx;
cinema(264,{...st,v:[a,0,0,50]},base.getContext('2d'));
const pigment=rc[1]&&d3.rgb(rc[1]);
const rgb=base.getContext('2d').getImageData(0,0,W,H).data,lum=new Float32Array(W*H),pos=(x,y)=>max(0,min(H-1,floor(y)))*W+max(0,min(W-1,floor(x)));
for(let j=0;j<lum.length;j++)lum[j]=(.299*rgb[4*j]+.587*rgb[4*j+1]+.114*rgb[4*j+2])/255;
const paper=rc[0]??['#f4efdf','#d3c6ad','#f4dcc3','#f9f4e7','#e6dcca','#655848','#aaa198','#f7eed7','#f4eddb','#f9eacb','#eee9dd','#eae3cd'][I],N=[32000,15000,22000,5200,9500,13000,17500,13500,12000,26500,10500,11000][I],power=d/100;
let seed,n=0;const saved=new Map(),interval=N/10;
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function reset(){
 seed=st.seed*1237+92;n=0;g.globalAlpha=1;g.fillStyle=paper;g.fillRect(0,0,W,H);
 for(let i=0;i<12500;i++){g.fillStyle=rnd()<.5?'#5632180e':'#ffffff21';g.fillRect(rnd()*W,rnd()*H,1+rnd()*3,1)}
}
function line(x,y,u,v,w,q){g.lineWidth=w;g.strokeStyle=q;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()}
function mark(i){
 let t=i/N,x=rnd()*W,y=rnd()*H,k=pos(x,y),L=lum[k],D=1-L,dx=lum[pos(x+2,y)]-lum[pos(x-2,y)],dy=lum[pos(x,y+2)]-lum[pos(x,y-2)],edge=min(1,Math.hypot(dx,dy)*2.6);
 let angle=edge>.13?Math.atan2(dx,-dy):-.53+.4*sin(x*.018)+.4*cos(y*.025);
 let jitter=rnd()-.5,sz=b*(1.45-t)*(.62+.76*rnd()),r=rgb[4*k],h=rgb[4*k+1],s=rgb[4*k+2],col=(u=0)=>pigment?'rgb('+[pigment.r,pigment.g,pigment.b].map(v=>Math.round(v*(.45+.75*L)+u)).join(',')+')':'rgb('+(r+u)+','+(h+u)+','+(s+u)+')';
 function alpha(u){g.globalAlpha=min(1,power*u)}
 function dash(theta,len,width,color,off=0){let C=cos(theta),S=sin(theta),X=x-S*off,Y=y+C*off;line(X-len*C,Y-len*S,X+len*C,Y+len*S,width,color)}
 if(I===0){
 alpha(.07+.58*D*D+.65*edge);dash(edge>.1?angle+jitter*.18:-.82+.13*jitter,sz,.5+edge,(rc[1]??'#262632'));
 if(edge>.16){alpha(.45);dash(angle,sz*.65,.75,(rc[2]??'#272328'),1.8)}
 }else if(I===1){
 alpha(.06+.36*D*D+.35*edge);g.lineCap='round';dash(angle+jitter*.67,sz,sz*.55,L>.66?(rc[2]??'#fff8e9'):(rc[1]??'#211f26'));
 for(let j=0;j<5;j++){alpha(.46*D);g.fillStyle=(rc[1]??'#18161d');g.fillRect(x+jitter*sz+rnd()*4,y+(rnd()-.5)*sz,1+rnd()*2,1+rnd()*2)}
 }else if(I===2){
 alpha(.13+D*.34+edge*.6);dash(edge>.2?angle:(i%2?-.9:.65)+jitter*.12,sz,.85,D>.66?(rc[1]??'#792f1a'):(rc[1]??'#be5832'));
 if(L>.62){alpha(.82);dash(.6,sz,1.6,(rc[2]??'#fff9e2'))}
 }else if(I===3||I===10){
 let rad=sz*(I===3?1:.55),q=I===3?col(8):(rc[1]??'#172636');
 g.beginPath();for(let j=0;j<13;j++){let z=j*TAU/13,u=rad*(.68+.47*rnd());g.lineTo(x+u*cos(z),y+u*.74*sin(z))}g.closePath();
 alpha(I===3?.13+.24*t:.018+.40*D*D*D);g.fillStyle=q;g.fill();
 if(I===3){alpha(.19);g.lineWidth=.8;g.strokeStyle=col(-25);g.stroke()}
 if(edge>.16){alpha(.74);dash(angle,rad*.39,1.25,q)}
 }else if(I===4){
 alpha(.95);g.save();g.translate(x,y);g.rotate(edge>.1?angle:.08*jitter);g.fillStyle=col(jitter*14);g.fillRect(-sz,-sz*.42,2*sz,sz*.84);g.restore()
 }else if(I===5){
 let z=angle+.74*jitter;g.lineCap='round';alpha(.92);dash(z,sz,sz*.63,col(jitter*23));
 alpha(.45);dash(z,sz*.88,1.25,col(60),-sz*.22);dash(z,sz*.88,1.2,col(-48),sz*.22)
 }else if(I===6){
 alpha(.65);g.lineCap='round';dash(angle+jitter*.55,sz,sz*.55,col(jitter*38));
 alpha(.58);g.fillStyle=col(52*jitter);for(let j=0;j<5;j++)g.fillRect(x+(rnd()-.5)*sz,y+(rnd()-.5)*sz,2,2)
 }else if(I===7){
 let z=-.7+jitter*.39;alpha(.62);for(let j=0;j<5;j++)dash(z,sz*(.52+.55*rnd()),.6+rnd(),col(jitter*48),rnd()*6)
 }else if(I===8){
 let z=edge>.18?angle:jitter*.18;alpha(.22+.65*D);for(let j=0;j<6;j++)dash(z,sz*rnd(),.45+rnd(),col(-12),sz*(rnd()-.5)*.52)
 }else if(I===9){
 alpha(.92);g.beginPath();g.arc(x,y,sz*.64,0,TAU);g.fillStyle=col(jitter*67);g.fill()
 }else{
 alpha(.035+.87*D*D+.66*edge);g.strokeStyle=(rc[1]??'#192655');g.lineWidth=.85;g.beginPath();for(let j=0;j<22;j++){let u=j*.61,rad=sz*(.48+.35*rnd());g.lineTo(x+cos(u)*rad+j*.53-6,y+sin(u)*rad*.75)}g.stroke()
 }
}
reset();
function render(){
 if(live&&env.plainType){out.drawImage(base,0,0);return}
 let end=Math.round(N*st.v[3]/100);if(end<n||end>n+interval){
 let j=end-end%interval,prior=saved.get(j);
 if(prior){n=j;seed=prior.seed;g.globalAlpha=1;g.drawImage(prior.canvas,0,0)}
 else if(end<n)reset()
 }
 while(n<end){
 mark(n++);
 if(live&&n%interval===0&&!saved.has(n)){let canvas=layer();canvas.getContext('2d').drawImage(paint,0,0);saved.set(n,{seed,canvas})}
 }
 out.drawImage(paint,0,0)
}
render();return {advance:render,touch(x){st.v[3]=Math.round(max(0,min(100,x/9)));st.controls.v3=st.v[3];pane.refresh()},release(){}}
}

