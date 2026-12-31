export function symbolAtlas(id,st,out,env){
 const rc=st.roles??[];
 const {layer,cinema,ctx,pane,palettes,$,W,H,TAU}=env;
 const {sin,cos,sqrt,floor,abs,min,max,exp}=Math;
 const [a,b,d]=st.v,mode=id-432,live=out===ctx,base=layer(),work=layer(),g=work.getContext('2d'),power=d/100;
 cinema(264,{...st,v:[a,0,0,50]},base.getContext('2d'));
 const src=base.getContext('2d').getImageData(0,0,W,H).data,im=g.createImageData(W,H),z=im.data,cl=x=>min(1,max(0,x)),mix=(x,y,k)=>x+(y-x)*k;
 let drag=null;
 const mono=live&&env.monoMark,bg=rc[0]??'#0a1220',off=rc[2]??'#243147';
 function mark(t,x,y,size,r,v,w,parts){
 const L=(.2126*r+.7152*v+.0722*w)/255,hi=max(r,v,w),lo=min(r,v,w),delta=hi-lo,s=hi?delta/hi:0,
 col=mono?'#f6edcd':rc[1]??'rgb('+[r,v,w].map(x=>Math.round(47+.9*x)).join(',')+')';
 t.save();t.translate(x,y);t.scale(size/100,size/100);t.lineCap='round';t.lineJoin='round';t.fillStyle=col;t.strokeStyle=col;
 function disk(x,y,R,c=col){t.fillStyle=c;t.beginPath();t.arc(x,y,R,0,TAU);t.fill()}
 function line(x,y,u,v,h,c=col){t.strokeStyle=c;t.lineWidth=h;t.beginPath();t.moveTo(x,y);t.lineTo(u,v);t.stroke()}
 if(mode===0){
 disk(0,0,44,off);t.fillStyle=col;t.beginPath();t.arc(0,0,44,-TAU/4,TAU/4);
 t.ellipse(0,0,44*abs(2*L-1),44,0,TAU/4,-TAU/4,L<.5);t.fill()
 }else if(mode===1){
 disk(0,0,43,off);t.fillStyle=col;t.beginPath();t.moveTo(0,0);t.arc(0,0,43,-TAU/4,TAU*(L-.25));t.fill();disk(0,0,8,bg)
 }else if(mode===2){
 let n=Math.round(L*5)+1;t.fillStyle=off;t.fillRect(-45,-45,90,90);
 if(n%2)disk(0,0,10);
 if(n>1){disk(-25,-25,10);disk(25,25,10)}
 if(n>=4){disk(25,-25,10);disk(-25,25,10)}
 if(n===6){disk(-25,0,10);disk(25,0,10)}
 }else if(mode===3){
 for(let i=0;i<5;i++){t.fillStyle=i<Math.round(5*L)?col:off;t.fillRect(-45+i*19,41-(i+1)*16,14,(i+1)*16)}
 }else if(mode===4){
 if(!delta)disk(0,0,8+31*L);
 else{t.rotate(TAU/6*(hi===r?(v-w)/delta:hi===v?2+(w-r)/delta:4+(r-v)/delta));let k=15+30*L;line(0,k,0,-k,9);line(-13,-k+14,0,-k,8);line(13,-k+14,0,-k,8)}
 }else if(mode===5){
 [r,v,w].forEach((m,j)=>{let h=42*m/255;t.fillStyle=mono?col:rc[j+1]??['#ff7366','#6fdfab','#739dff'][j];t.beginPath();t.ellipse(0,-4-h/2,4+h*.23,h/2,0,0,TAU);t.fill();t.rotate(TAU/3)});disk(0,0,5)
 }else if(mode===6){
 for(let i=0;i<4;i++)disk(i%2?23:-23,i>1?23:-23,22*sqrt(parts?.[i]??L))
 }else if(mode===7){
 line(0,-6,0,38,7);disk(0,-15,9);
 for(let side of [-1,1]){let z=((side<0?L:s)-.5)*2.15,X=side*37*cos(z),Y=-37*sin(z);line(0,0,X,Y,6);t.fillStyle=col;t.fillRect(X-8,Y-8,16,16)}
 }else if(mode===8){
 disk(0,0,45);disk(-15,-11,4+7*s,bg);disk(15,-11,4+7*s,bg);t.strokeStyle=bg;t.lineWidth=6;t.beginPath();t.moveTo(-21,14);t.quadraticCurveTo(0,14+(L-.5)*62,21,14);t.stroke()
 }else if(mode===9){
 for(let i=0;i<6;i++)disk((i%3-1)*30,i<3?-16:16,12,(Math.round(63*L)&(32>>i))?col:off)
 }else if(mode===10){
 for(let i=0;i<5;i++){let h=85*(parts?.[i]??L);t.fillRect(-45+i*18,43-h,15,h)}
 }else{
 for(let i=0;i<8;i++){let h=parts?.[i]??L;line(0,-3,0,-4-40*h,7);t.rotate(TAU/8)}
 }
 t.restore()
 }
 g.fillStyle=bg;g.fillRect(0,0,W,H);
 let X=Math.round(W/b),Y=Math.round(H/b),dx=W/X,dy=H/Y;
 for(let j=0;j<Y;j++)for(let i=0;i<X;i++){
 let x=(i+.5)*dx,y=(j+.5)*dy,r=0,v=0,w=0,n=0,parts=Array(8).fill(0),nums=Array(8).fill(0);
 for(let l=floor(j*dy);l<floor((j+1)*dy);l++)for(let k=floor(i*dx);k<floor((i+1)*dx);k++){
 let p=(l*W+k)*4;r+=src[p];v+=src[p+1];w+=src[p+2];n++;
 if(mode===6||mode>=10){
 let key=mode===6?+(k+.5>=x)+2*(l+.5>=y):mode===10?max(0,min(4,floor((k+.5-i*dx)*5/dx))):Math.round(8*Math.atan2(k+.5-x,y-l-.5)/TAU+8)%8;
 parts[key]+=.2126*src[p]+.7152*src[p+1]+.0722*src[p+2];nums[key]++}
 }
 mark(g,x,y,min(dx,dy),r/n,v/n,w/n,parts.map((p,k)=>p/max(1,nums[k])/255))
 }
 if(live){
 let t=$('markKey').getContext('2d');t.fillStyle=bg;t.fillRect(0,0,720,104);
 const samples=[[255,0,0],[0,255,0],[0,0,255],...[0,51,102,153,204,255].map(m=>[m,m,m])];
 samples.forEach((c,i)=>{let x=i*80+40;t.fillStyle='rgb('+c.join(',')+')';t.fillRect(x-26,8,52,15);t.strokeStyle='#768398';t.lineWidth=1;t.strokeRect(x-26,8,52,15);mark(t,x,63,65,...c)})
 }
 if(d<100){g.globalAlpha=1-power;g.drawImage(base,0,0);g.globalAlpha=1}
 function show(){
 let w=Math.round(W*st.v[3]/100);
 out.drawImage(base,0,0);
 if(!(live&&env.plainType)&&w){out.drawImage(work,0,0,w,H,0,0,w,H);if(w<W){out.fillStyle='#ffffffc9';out.fillRect(w-1,0,2,H)}}
 if(live&&env.inspectCloth&&drag){let [x,y]=drag;out.save();out.beginPath();out.arc(x,y,103,0,TAU);out.strokeStyle='#151e31';out.lineWidth=9;out.stroke();out.strokeStyle='#fffce6';out.lineWidth=4;out.stroke();out.clip();out.imageSmoothingEnabled=false;out.drawImage(out.canvas,x-4*x,y-4*y,W*4,H*4);out.restore()}
 }
 show();return {advance:show,touch(x,y){if(env.inspectCloth){drag=[x,y];return}st.v[3]=max(0,min(100,Math.round(x/9)));st.controls.v3=st.v[3];pane.refresh()},release(){drag=null;show()}}
}

