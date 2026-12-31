export function modelAtlas(id,st,out,env){
 const rc=st.roles??[];
 const {layer,cinema,ctx,pane,palettes,$,W,H,TAU}=env;
 const {sin,cos,sqrt,floor,abs,min,max,exp}=Math;
 const [a,b,d]=st.v,mode=id-420,live=out===ctx,base=layer(),work=layer(),g=work.getContext('2d'),power=d/100;
 cinema(264,{...st,v:[a,0,0,50]},base.getContext('2d'));
 const src=base.getContext('2d').getImageData(0,0,W,H).data,im=g.createImageData(W,H),z=im.data,cl=x=>min(1,max(0,x)),mix=(x,y,k)=>x+(y-x)*k;
 let drag=null;
 const flipped=live&&env.invertZ,high=146*power,step=mode===7?9:mode===11?5:b,nx=Math.ceil(W/(mode===3?5:step)),ny=Math.ceil(H/(mode===6?9:step)),dx=W/nx,dy=H/ny;
 const P=(x,y,h=0)=>[146+.8*x-.21*y,181+.59*y-h],tint=(c,k=1)=>'rgb('+c.map(v=>Math.round(5+v*k)).join(',')+')';
 function path(pts,col,line,width=1){
 g.beginPath();for(let p of pts)g.lineTo(...p);
 if(col){g.closePath();g.fillStyle=col;g.fill()}
 if(line){g.strokeStyle=line;g.lineWidth=width;g.stroke()}}
 function dot(p,r,c){g.fillStyle=c;g.beginPath();g.arc(...p,r,0,TAU);g.fill()}
 let bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,rc[0]??'#182439');bg.addColorStop(1,rc[0]??'#070c19');g.fillStyle=bg;g.fillRect(0,0,W,H);
 g.lineJoin='round';path([P(0,0),P(W,0),P(W,H),P(0,H)],'#10192a','#42516b');
 const rows=[];
 for(let j=0;j<ny;j++){
 let row=[];rows.push(row);
 for(let i=0;i<nx;i++){
 let r=0,v=0,t=0,n=0;
 for(let y=floor(j*dy);y<floor((j+1)*dy);y++)for(let x=floor(i*dx);x<floor((i+1)*dx);x++){
 let o=4*(y*W+x);r+=src[o];v+=src[o+1];t+=src[o+2];n++}
 let c=[r/n,v/n,t/n],val=(.2126*r+.7152*v+.0722*t)/(255*n);
 if(rc[1]&&mode!==0){const col=d3.rgb(rc[1]);c=[col.r,col.g,col.b].map(v=>v*(.4+val))}
 if(flipped)val=1-val;
 if(mode===7)val=Math.round(val*b)/b;
 let x=i*dx,y=j*dy,h=val*high;
 row.push({c,val,x,y,h,p:P(x+dx/2,y+dy/2,h)})}}
 if(mode===11){
 let levels=d3.range(b).map(i=>i/b),shapes=d3.contours().size([nx,ny]).thresholds(levels)(rows.flat().map(s=>s.val));
 for(let shape of shapes){
 let q=shape.value;
 g.beginPath();
 for(let polygon of shape.coordinates)for(let ring of polygon){
 ring.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](...P(x*dx,y*dy,q*high)));g.closePath()}
 g.fillStyle=rc[1]??d3.interpolateRgbBasis(['#142240','#345088','#2ea99f','#fbe39a','#fff8da'])(q);
 g.fill('evenodd');g.strokeStyle='#b3f7ecaa';g.lineWidth=.9;g.stroke()}
 }else for(let j=0;j<ny;j++){
 let row=rows[j];
 if(mode===3){
 let points=row.map(s=>s.p),q=j/ny;
 path([...points,P(W,dy*(j+.5)),P(0,dy*(j+.5))],d3.interpolateRgb('#394662','#10192c')(q),'#0b1021',1);
 for(let i=1;i<nx;i++)path([points[i-1],points[i]],null,tint(row[i].c,1.65),2.3);
 continue}
 for(let i=0;i<nx;i++){
 let {x,y,p,c,h,val}=row[i],right=row[i+1],next=rows[j+1]?.[i],corner=rows[j+1]?.[i+1];
 let A=P(x,y,h),B=P(x+dx,y,h),C=P(x+dx,y+dy,h),D=P(x,y+dy,h),foot=P(x+dx/2,y+dy/2),col=tint(c,1.23);
 if(mode===0||mode===7){
 let ink=mode===7?d3.interpolateRgbBasis(['#19334b','#168584','#bfcf9b','#fcaa61','#fff6cc'])(val):(rc[1]??col);if(mode===7&&rc[1])ink=rc[1];
 if(!right||right.h<h)path([B,C,P(x+dx,y+dy,right?.h||0),P(x+dx,y,right?.h||0)],mode===7?'#1a3850':rc[2]??tint(c,.52));
 if(!next||next.h<h)path([D,C,P(x+dx,y+dy,next?.h||0),P(x,y+dy,next?.h||0)],mode===7?'#2b545e':rc[3]??tint(c,.77));
 path([A,B,C,D],ink,mode===7?ink:'#0d1a2a85',.65)
 }else if(mode===1){
 if(right)path([p,right.p],null,tint(c,1.55),1.25);
 if(next)path([p,next.p],null,'#6be2d488',.95)
 }else if(mode===2&&corner){
 let shade=(u,v)=>tint(c,min(1.65,max(.48,1.1+(u-v)/dx*.6)));
 let q=shade(right.h,next.h);path([p,right.p,next.p],q,q,.65);
 q=shade(corner.h,h);path([right.p,corner.p,next.p],q,q,.65)
 }else if(mode===4||mode===10){
 let end=mode===4?foot:P(x+dx/2,y+dy/2,high);
 path([end,p],null,mode===4?'#76a6c883':'#a1c5e465',.9);
 dot(p,min(5,b*.195),tint(c,1.65))
 }else if(mode===5){dot(p,b*.245,tint(c,1.55))}
 else if(mode===6&&next){
 let X=x+dx*.82;
 path([A,P(X,y,h),P(X,y+dy,next.h),P(x,y+dy,next.h)],tint(c,max(.45,min(1.55,1.12+(next.h-h)/dy*.4))),tint(c,.88),.5);
 path([A,P(x,y+dy,next.h)],null,'#fcf5cf9c',.9)
 }else if(mode===8){
 let a=P(x,y),r=P(x+dx,y),f=P(x+dx,y+dy),l=P(x,y+dy);
 for(let [u,v,k] of [[a,r,.68],[a,l,1.4],[r,f,.59],[l,f,1]])path([u,v,p],tint(c,k),tint(c,k),.55)
 }else if(mode===9){
 let [u,v]=p,R=b*.39,grad=g.createRadialGradient(u-R*.33,v-R*.45,0,u,v,R);
 grad.addColorStop(0,'#fff9e8');grad.addColorStop(.22,tint(c,1.45));grad.addColorStop(.85,tint(c,.58));grad.addColorStop(1,'#101829');dot(p,R,grad)
 }
 }}
 function show(){
 let w=Math.round(W*st.v[3]/100);
 out.drawImage(base,0,0);
 if(!(live&&env.plainType)&&w){out.drawImage(work,0,0,w,H,0,0,w,H);if(w<W){out.fillStyle='#ffffffc9';out.fillRect(w-1,0,2,H)}}
 if(live&&env.inspectCloth&&drag){let [x,y]=drag;out.save();out.beginPath();out.arc(x,y,103,0,TAU);out.strokeStyle='#151e31';out.lineWidth=9;out.stroke();out.strokeStyle='#fffce6';out.lineWidth=4;out.stroke();out.clip();out.imageSmoothingEnabled=false;out.drawImage(out.canvas,x-4*x,y-4*y,W*4,H*4);out.restore()}
 }
 show();return {advance:show,touch(x,y){if(env.inspectCloth){drag=[x,y];return}st.v[3]=max(0,min(100,Math.round(x/9)));st.controls.v3=st.v[3];pane.refresh()},release(){drag=null;show()}}
}

