export function textile(id,st,out,env){
 const rc=st.roles??[],inks=rc.map(h=>{if(!h)return null;const q=d3.rgb(h);return [q.r,q.g,q.b]});
 const {layer,cinema,ctx,pane,palettes,$,W,H,TAU}=env;
 const {sin,cos,sqrt,floor,abs,min,max,exp}=Math;
const [a,b,d]=st.v,mode=id-324,base=layer(),work=layer(),g=work.getContext('2d'),live=out===ctx;
cinema(264,{...st,v:[a,0,0,50]},base.getContext('2d'));
let drag=null,seed=st.seed*91,cloth=layer(),cg=cloth.getContext('2d'),im=cg.createImageData(W,H),pix=im.data;
const src=base.getContext('2d').getImageData(0,0,W,H).data,at=(x,y)=>4*(max(0,min(539,floor(y)))*900+max(0,min(899,floor(x)))),rnd=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296};
for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i+=4){
 let n=12*(rnd()-.5)+(x%4===0?-15:0)+(y%4===1?8:0),bg=mode===8||mode===10?47:220;
 const fabric=mode>=5&&mode<11&&inks[0];pix[i]=(fabric?.[0]??bg)+n;pix[i+1]=(fabric?.[1]??bg-5)+n;pix[i+2]=(fabric?.[2]??bg-16)+n;pix[i+3]=255
}
cg.putImageData(im,0,0);g.drawImage(cloth,0,0);
if(mode<5){
 let scale=d/100;
 for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i+=4){
 let u=floor(x/b),v=floor(y/b),p=((x+.5)%b)/b,q=((y+.5)%b)/b,up=mode===0?(u+v)%2===0:mode===1?(u+v)%3<2:mode===2?(u+2*v)%5!==0:mode===3?((u%12<6?u%12:11-u%12)+v)%4<2:(floor(u/2)+floor(v/2))%2===0;
 let U=up?p:q,V=up?q:p,K=up?at((u+.5)*b,y):at(x,(v+.5)*b),shade=1+scale*(.42*sin(U*Math.PI)-.36+.09*sin(V*TAU)+.09*sin(U*22)-.16*(up?1:0));
 if(U<.12||U>.92)shade*=1-.35*scale;
 let gleam=scale*(24*Math.exp(-((U-.3)**2)*75)+5*(rnd()-.5));
 const thread=inks[up?0:1];for(let j=0;j<3;j++)pix[i+j]=(thread?.[j]??src[K+j])*shade+gleam+(up?scale*(j===2?31:5):scale*(j===0?19:1))
 }
 g.putImageData(im,0,0)
}else{
 let f=d/100;
 const color=(idx,h=0)=>'rgb('+(src[idx]+h)+','+(src[idx+1]+h)+','+(src[idx+2]+h)+')';
 function stitch(path,w,idx){g.lineWidth=w+1;g.strokeStyle='#15192c88';g.stroke(path);g.lineWidth=w;g.strokeStyle=rc[1]??color(idx);g.stroke(path);g.save();g.translate(-w*.13,-w*.13);g.strokeStyle=rc[1]?d3.color(rc[1]).brighter(.6):color(idx,50);g.lineWidth=max(.55,w*.24);g.stroke(path);g.restore()}
 function thread(x,y,X,Y,w,k){let p=new Path2D();p.moveTo(x,y);p.lineTo(X,Y);stitch(p,w,k)}
 g.lineCap='round';g.lineJoin='round';
 let h=mode===10?b*1.18:b;
 for(let j=0;j*h<H;j++)for(let i=0;i*b<W;i++){
 let x=b*(i+.5),y=h*(j+.5),k=at(x,y),w=b*f;
 if(mode===5){
 let r=b*.38;thread(x-r,y-r,x+r,y+r,w*.42,k);thread(x-r,y+r,x+r,y-r,w*.42,k)
 }else if(mode===6){
 let tilt=(i+j)%2?1:-1;for(let l=-2;l<=2;l++){let X=x+b*l*.19;thread(X-.08*b*tilt,y-h*.45,X+.08*b*tilt,y+h*.45,w*.225,at(X,y))}
 }else if(mode===7){
 let p=new Path2D();p.moveTo(x,y-b*.62);p.bezierCurveTo(x+b*.73,y+b*.41,x,y+b*.9,x,y+b*.39);p.bezierCurveTo(x,y+b*.9,x-b*.73,y+b*.41,x,y-b*.62);stitch(p,w*.31,k)
 }else if(mode===8){
 let r=b*(.37+.12*rnd());x+=(rnd()-.5)*b*.21;y+=(rnd()-.5)*b*.21;
 let p=new Path2D();for(let t=0;t<=13;t++){let z=t*1.04,R=r*(.19+.81*t/13);p.lineTo(x+R*cos(z),y+R*sin(z))}stitch(p,w*.33,k)
 }else if(mode===9){
 for(let l=0;l<4;l++){let X=x+(rnd()-.5)*b,Y=y+(rnd()-.5)*b,t=TAU*rnd(),r=b*.29;thread(X-r*cos(t),Y-r*sin(t),X+r*cos(t),Y+r*sin(t),w*.28,at(X,Y))}
 }else if(mode===10){
 for(let s of [-1,1]){let p=new Path2D();p.moveTo(x+s*b*.36,y-h*.55);p.quadraticCurveTo(x+s*b*.33,y,x+s*b*.06,y+h*.45);stitch(p,w*.47,k)}
 }else{
 let l=x-b/2,t=y-b/2,r=l+b,z=t+b,flip=(i+j)%2;
 g.fillStyle=rc[0]??color(at(x-b*.2,y));g.fillRect(l,t,b,b);let p=new Path2D();p.moveTo(l,flip?z:t);p.lineTo(r,t);p.lineTo(r,z);p.closePath();g.fillStyle=rc[1]??color(at(x+b*.2,y),13);g.fill(p);
 g.lineWidth=1.1;g.strokeStyle='#29223490';g.strokeRect(l,t,b,b);g.stroke(p);
 g.save();g.setLineDash([2,3]);g.lineWidth=.6+f*1.2;g.strokeStyle=rc[2]??'#fff9d9ca';g.strokeRect(l+2,t+2,b-4,b-4);g.beginPath();g.moveTo(l+3,flip?z-3:t+3);g.lineTo(r-3,flip?t+3:z-3);g.stroke();g.restore()
 }
 }
}
function show(){
 let y=Math.round(H*st.v[3]/100);
 out.drawImage(cloth,0,0);if(y)out.drawImage(work,0,0,W,y,0,0,W,y);
 if(live&&env.plainType)out.drawImage(base,0,0);
 if(live&&env.inspectCloth&&drag){let [x,y]=drag;out.save();out.beginPath();out.arc(x,y,103,0,TAU);out.strokeStyle='#151e31';out.lineWidth=9;out.stroke();out.strokeStyle='#fffce6';out.lineWidth=4;out.stroke();out.clip();out.imageSmoothingEnabled=false;out.drawImage(out.canvas,x-4*x,y-4*y,W*4,H*4);out.restore()}
}
show();return {advance:show,touch(x,y){if(env.inspectCloth){drag=[x,y];return}st.v[3]=max(0,min(100,Math.round(x/9)));st.controls.v3=st.v[3];pane.refresh()},release(){drag=null;show()}}
}

