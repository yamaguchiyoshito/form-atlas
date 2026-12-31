export function featureAtlas(id,st,out,env){
 const rc=st.roles??[],inks=rc.map(h=>h&&d3.rgb(h));
 const {layer,cinema,ctx,pane,palettes,$,W,H,TAU}=env;
 const {sin,cos,sqrt,floor,abs,min,max,exp}=Math;
 const [a,b,d]=st.v,mode=id-384,live=out===ctx,base=layer(),work=layer(),g=work.getContext('2d'),power=d/100;
 cinema(264,{...st,v:[a,0,0,50]},base.getContext('2d'));
 const src=base.getContext('2d').getImageData(0,0,W,H).data,im=g.createImageData(W,H),z=im.data,cl=x=>min(1,max(0,x)),mix=(x,y,k)=>x+(y-x)*k;
 let drag=null;
 const n=W*H,F=()=>new Float32Array(n),L=F(),gx=F(),gy=F(),S=W+1,ang=b*TAU/360,co=cos(ang),si=sin(ang);
 for(let i=0;i<n;i++)L[i]=src[i*4]*.2126+src[i*4+1]*.7152+src[i*4+2]*.0722;
 function mean(fn,r){
 let t=new Float64Array(S*(H+1)),a=F();
 for(let y=0,i=0;y<H;y++){let u=0;for(let x=0;x<W;x++,i++){u+=fn(i);t[(y+1)*S+x+1]=t[y*S+x+1]+u}}
 for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){
 let l=max(0,x-r),h=min(W,x+r+1),p=max(0,y-r)*S,q=min(H,y+r+1)*S;
 a[i]=(t[q+h]-t[p+h]-t[q+l]+t[p+l])*S/((h-l)*(q-p))}
 return a}
 const A=mode>=5&&mode<=8?mean(i=>L[i],b):null,B=mode===6?mean(i=>L[i]*L[i],b):mode===7?mean(i=>L[i],b*4):null;
 const colors=Array.from({length:360},(_,j)=>d3.rgb(d3.hsl(j,.95,.65))),fire=Array.from({length:256},(_,j)=>d3.rgb(d3.interpolateInferno(.05+.94*j/255)));
 function chroma(i,j){let r=src[i*4]-src[j*4],v=src[i*4+1]-src[j*4+1],u=src[i*4+2]-src[j*4+2];return abs(r-v)+abs(u-(r+v)/2)}
 for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){
 let t=y?-W:0,h=y<H-1?W:0,l=x?-1:0,r=x<W-1?1:0;
 let dx=gx[i]=(L[i+t+r]+2*L[i+r]+L[i+h+r]-L[i+t+l]-2*L[i+l]-L[i+h+l])/4,
 dy=gy[i]=(L[i+h+l]+2*L[i+h]+L[i+h+r]-L[i+t+l]-2*L[i+t]-L[i+t+r])/4;
 let mag=sqrt(dx*dx+dy*dy),q,k,c,R=7,G=15,D=31,j=i*4;
 if(mode===0){c=colors[floor((Math.atan2(dy,dx)*360/TAU+360+b)%360)];q=cl(mag/85)**.65;R+=q*c.r;G+=q*c.g;D+=q*c.b}
 if(mode===1){q=cl((mag-b)/12);R+=226*q;G+=232*q;D+=191*q}
 if(mode===2){q=cl(abs(dx*co+dy*si)/95);R=250-231*q;G=241-197*q;D=214-140*q}
 if(mode===3||mode===4){
 let a=i-min(b,x),e=i+min(b,W-x-1),f=i-min(y,b)*W,w=i+min(b,H-y-1)*W;
 if(mode===3){k=4*L[i]-L[a]-L[e]-L[f]-L[w];q=cl(abs(k)/100);R+=q*(k>0?248:24);G+=q*(k>0?94:219);D+=q*(k>0?53:206)}
 else {q=cl((chroma(a,e)+chroma(f,w))/120);R+=246*q;G+=202*q*q;D+=222*q*(1-q)+60*q}}
 if(mode===5){q=L[i]<A[i]-7?0:1;R=22+225*q;G=28+211*q;D=38+179*q}
 if(mode===6){c=fire[min(255,floor(3*sqrt(max(0,B[i]-A[i]*A[i]))))];R=c.r;G=c.g;D=c.b}
 if(mode===7){q=(A[i]-B[i])*2.8;R=107+q*1.4;G=124+q;D=145+q*.47}
 if(mode===8){q=(L[i]-A[i])*1.65;R=src[j]+q;G=src[j+1]+q;D=src[j+2]+q}
 if(mode===9){q=(20-dx*co-dy*si)/sqrt(1600+dx*dx+dy*dy);R=98+146*q;G=91+134*q;D=82+112*q}
 if(mode===10){R+=L[i]*.19;G+=L[i]*.22;D+=L[i]*.3}
 if(inks.length){
  let f=mode<=4?cl(abs(q)):mode===5?q:mode===6?cl(sqrt(max(0,B[i]-A[i]*A[i]))/56):mode===7?cl(.5+q/150):mode===8?cl(abs(q)/80):mode===9?cl(q):0;
  const tint=(v,ch)=>mix(inks[0]?.[ch]??v,mode>=10?v:(inks[1]?.[ch]??v),f);
  R=tint(R,'r');G=tint(G,'g');D=tint(D,'b');
 }
 z[j]=R;z[j+1]=G;z[j+2]=D;z[j+3]=255
 }
 if(mode>=10){
 g.putImageData(im,0,0);
 if(mode===10){
 let xx=mean(i=>gx[i]**2,3),yy=mean(i=>gy[i]**2,3),xy=mean(i=>gx[i]*gy[i],3),pts=[],taken=new Uint8Array(n);
 for(let i=0;i<n;i++){let v=xx[i]*yy[i]-xy[i]**2-.05*(xx[i]+yy[i])**2;if(v>1500)pts.push([v,i])}
 pts.sort((p,q)=>q[0]-p[0]);let count=0;
 for(let [v,i] of pts){if(taken[i])continue;let x=i%W,y=floor(i/W),r=1.3+3.3*(v/pts[0][0])**.32;
 for(let j=max(0,y-7);j<=min(H-1,y+7);j++)taken.fill(1,j*W+max(0,x-7),j*W+min(W,x+8));
 for(let u of [2,1]){g.fillStyle=u===2?(rc[1]??'#ffa74b')+'45':rc[1]??'#ffe3a4';g.beginPath();g.arc(x,y,r*u,0,TAU);g.fill()}
 if(++count>=b)break}
 }else{
 g.lineCap='round';
 for(let y=floor(b/2);y<H;y+=b)for(let x=floor(b/2);x<W;x+=b){
 let i=y*W+x,m=sqrt(gx[i]**2+gy[i]**2);if(m<2)continue;
 let dx=-gy[i]*b*.77/m,dy=gx[i]*b*.77/m;
 g.strokeStyle=rc[1]??(L[i]>130?'#ffe7aa':'#5ce7dc');g.globalAlpha=min(1,.16+m/64);g.lineWidth=.8+min(3,m/60);g.beginPath();g.moveTo(x-dx,y-dy);g.lineTo(x+dx,y+dy);g.stroke()}
 }
 z.set(g.getImageData(0,0,W,H).data)}
 const heat=layer(),map=g.createImageData(W,H),u=map.data;
 for(let j=0;j<z.length;j+=4){
 for(let h=0;h<3;h++)z[j+h]=mix(src[j+h],z[j+h],power);
 let v=z[j]*.2126+z[j+1]*.7152+z[j+2]*.0722-L[j/4],q=cl(abs(v)/160);
 u[j]=8+q*(v>0?247:55);u[j+1]=14+q*(v>0?144:174);u[j+2]=26+q*(v>0?33:229);u[j+3]=255}
 heat.getContext('2d').putImageData(map,0,0);g.putImageData(im,0,0);
 function show(){
 let w=Math.round(W*st.v[3]/100);
 out.drawImage(base,0,0);
 if(!(live&&env.plainType)&&w){out.drawImage(live&&env.deltaView?heat:work,0,0,w,H,0,0,w,H);if(w<W){out.fillStyle='#ffffffc9';out.fillRect(w-1,0,2,H)}}
 if(live&&env.inspectCloth&&drag){let [x,y]=drag;out.save();out.beginPath();out.arc(x,y,103,0,TAU);out.strokeStyle='#151e31';out.lineWidth=9;out.stroke();out.strokeStyle='#fffce6';out.lineWidth=4;out.stroke();out.clip();out.imageSmoothingEnabled=false;out.drawImage(out.canvas,x-4*x,y-4*y,W*4,H*4);out.restore()}
 }
 show();return {advance:show,touch(x,y){if(env.inspectCloth){drag=[x,y];return}st.v[3]=max(0,min(100,Math.round(x/9)));st.controls.v3=st.v[3];pane.refresh()},release(){drag=null;show()}}
}

