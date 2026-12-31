export function penAtlas(id,st,out,env){
 const rc=st.roles??[];
 const {layer,cinema,ctx,pane,palettes,$,W,H,TAU}=env;
 const {sin,cos,sqrt,floor,abs,min,max,exp}=Math;
 const [a,b,d]=st.v,mode=id-444,live=out===ctx,base=layer(),work=layer(),g=work.getContext('2d'),power=d/100;
 cinema(264,{...st,v:[a,0,0,50]},base.getContext('2d'));
 const src=base.getContext('2d').getImageData(0,0,W,H).data,im=g.createImageData(W,H),z=im.data,cl=x=>min(1,max(0,x)),mix=(x,y,k)=>x+(y-x)*k;
 let drag=null,seed=st.seed*1347+27,done=0;
 const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296),ink=layer(),t=ink.getContext('2d'),segs=[],paper=rc[0]??'#0a1220';
 const ramp=Array.from({length:128},(_,i)=>d3.interpolateRgbBasis([rc[1]??'#3f5b83',rc[1]??'#47bcbe',rc[2]??'#f3d590',rc[2]??'#fffae2'])(i/127));
 function add(x,y,u,v,w,pass=0){
 let X=(x+u)*.5,Y=(y+v)*.5;
 if(X<0||Y<0||X>=W||Y>=H)return;
 let j=4*(floor(Y)*W+floor(X)),f=(pass===1?src[j]:pass===2?src[j+2]:.2126*src[j]+.7152*src[j+1]+.0722*src[j+2])/255;
 segs.push([x,y,u,v,max(.35,w*(.045+.94*f)),pass===1?rc[1]??'#fa9257':pass===2?rc[2]??'#68cef5':ramp[Math.round(127*f)]])
 }
 function line(x,y,u,v,w,pass=0){
 let n=Math.ceil(Math.hypot(x-u,y-v)/3);
 for(let i=0;i<n;i++)add(mix(x,u,i/n),mix(y,v,i/n),mix(x,u,(i+1)/n),mix(y,v,(i+1)/n),w,pass)}
 if(mode===0){
 let r=0,h=0,x=450,y=270;
 while(r<527){h+=min(.32,2.8/(r+1));r=b*h/TAU;let u=450+r*cos(h),v=270+r*sin(h);add(x,y,u,v,b);x=u;y=v}
 }else if(mode===1){
 let x=b/2,y=x,L=x,T=y,R=W-x,B=H-y;
 function go(u,v){line(x,y,u,v,b);x=u;y=v}
 while(T<=B&&L<=R){go(R,T);if(T===B)break;go(R,B);go(L,B);T+=b;if(T>B)break;go(L,T);L+=b;R-=b;B-=b}
 }else if(mode===2){
 let x=0;for(let y=b/2;y<H;y+=b){line(x,y,W-x,y,b);x=W-x;if(y+b<H)line(x,y,x,y+b,b)}
 }else if(mode===3){
 for(let i=0;i<b;i++){let h=(i+.5)*Math.PI/b,dx=cos(h),dy=-sin(h),end=min(450/abs(dx),540/-dy);
 for(let r=0;r<end;r+=3)add(450+r*dx,H+r*dy,450+(r+3)*dx,H+(r+3)*dy,(r+1)*Math.PI/b)}
 }else if(mode===4){
 for(let y=-b;y<=H+b;y+=8)for(let x=0;x<W;x+=3)add(x,y+b*sin(x*.023),x+3,y+b*sin((x+3)*.023),7.5)
 }else if(mode===5){
 for(let r=382;r>0;r-=b){let n=Math.ceil(TAU*r*.6);
 for(let i=0;i<n;i++){let a=i*TAU/n,h=(i+1)*TAU/n;add(450+r*5/3*cos(a),270+r*sin(a),450+r*5/3*cos(h),270+r*sin(h),b*(1+.6*cos(a)**2))}}
 }else if(mode===6){
 for(let f=0;f<460;f+=8)for(let sign of [-1,1])for(let y=0;y<H;y+=3){
 let X=v=>450+sign*(f+sqrt((v-270)**2+b*b)-b);add(X(y),y,X(y+3),y+3,7)}
 }else if(mode===7){
 let x=450,y=540;
 for(let i=1;i<=b*1100;i++){let h=i*TAU/(b*1100),u=450+449*sin(h*b),v=270+269*cos(h*(b+1));add(x,y,u,v,610/b);x=u;y=v}
 }else if(mode===8||mode===9){
 let n=Math.ceil((W+H)/(b*sqrt(2))),px,py;
 for(let pass of mode===8?[0]:[1,2]){
 for(let i=0;i<n;i++){
 let s=(i+.5)*(W+H)/n,x=max(0,s-H),u=min(W,s);
 if(i%2)[x,u]=[u,x];let y=s-x,v=s-u;if(pass===2){y=H-y;v=H-v}
 if(!pass&&i)line(px,py,x,y,b);line(x,y,u,v,b*(pass?.73:1),pass);px=u;py=v}}
 }else if(mode===10){
 let nx=floor(W/b),ny=floor(H/b),seen=new Uint8Array(nx*ny),stack=[0];seen[0]=1;
 const X=i=>(i%nx+.5)*W/nx,Y=i=>(floor(i/nx)+.5)*H/ny;
 while(stack.length){
 let i=stack[stack.length-1],next=[i-nx,i+nx,i%nx?i-1:-1,(i+1)%nx?i+1:-1].filter(v=>v>=0&&v<seen.length&&!seen[v]),j;
 if(next.length){j=next[floor(rand()*next.length)];seen[j]=1;stack.push(j)}
 else{stack.pop();if(!stack.length)break;j=stack[stack.length-1]}
 line(X(i),Y(i),X(j),Y(j),b*.86)}
 }else{
 let ph=rand()*TAU;
 for(let j=0;j<1200;j++){let x=rand()*W,y=rand()*H;
 for(let i=0;i<43;i++){let h=ph+1.4*sin(x/b+ph)+1.2*cos(y/b),u=x+2.4*cos(h),v=y+2.4*sin(h);add(x,y,u,v,4);x=u;y=v}}
 }
 function tracePen(n,display=true){
 let end=floor(n*segs.length/100);
 if(!done||end<done){t.fillStyle=paper;t.fillRect(0,0,W,H);t.lineCap='round';done=0}
 while(done<end){let [x,y,u,v,width,col]=segs[done++];t.lineWidth=width;t.strokeStyle=col;t.beginPath();t.moveTo(x,y);t.lineTo(u,v);t.stroke()}
 g.drawImage(ink,0,0);if(d<100){g.globalAlpha=1-power;g.drawImage(base,0,0);g.globalAlpha=1}
 if(display)show()
 }
 tracePen(100,false);
 function show(){
 let w=Math.round(W*st.v[3]/100);
 out.drawImage(base,0,0);
 if(!(live&&env.plainType)&&w){out.drawImage(work,0,0,w,H,0,0,w,H);if(w<W){out.fillStyle='#ffffffc9';out.fillRect(w-1,0,2,H)}}
 if(live&&env.inspectCloth&&drag){let [x,y]=drag;out.save();out.beginPath();out.arc(x,y,103,0,TAU);out.strokeStyle='#151e31';out.lineWidth=9;out.stroke();out.strokeStyle='#fffce6';out.lineWidth=4;out.stroke();out.clip();out.imageSmoothingEnabled=false;out.drawImage(out.canvas,x-4*x,y-4*y,W*4,H*4);out.restore()}
 }
 show();return {tracePen,advance:show,touch(x,y){if(env.inspectCloth){drag=[x,y];return}st.v[3]=max(0,min(100,Math.round(x/9)));st.controls.v3=st.v[3];pane.refresh()},release(){drag=null;show()}}
}

