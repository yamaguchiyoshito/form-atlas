export function warpAtlas(id,st,out,env){
 const rc=st.roles??[];
 const {layer,cinema,ctx,pane,palettes,$,W,H,TAU}=env;
 const {sin,cos,sqrt,floor,abs,min,max,exp}=Math;
 const [a,b,d]=st.v,mode=id-360,live=out===ctx,base=layer(),work=layer(),g=work.getContext('2d'),power=d/100;
 cinema(264,{...st,v:[a,0,0,50],sceneRoles:rc},base.getContext('2d'));
 const original=rc.some(Boolean)?layer():base;
 if(original!==base)cinema(264,{...st,v:[a,0,0,50]},original.getContext('2d'));
 if(live&&env.warpGrid){
 let t=base.getContext('2d');t.beginPath();
 for(let i=0;i<W;i+=45){t.moveTo(i,0);t.lineTo(i,H)}
 for(let i=0;i<H;i+=45){t.moveTo(0,i);t.lineTo(W,i)}
 t.strokeStyle='#001526b0';t.lineWidth=3;t.stroke();t.strokeStyle='#9bfff1';t.lineWidth=1.25;t.stroke()}
 const src=base.getContext('2d').getImageData(0,0,W,H).data,im=g.createImageData(W,H),z=im.data,cl=x=>min(1,max(0,x)),mix=(x,y,k)=>x+(y-x)*k;
 let drag=null;
 function fold(t,m){return m-abs(abs(t)%(2*m)-m)}
 for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i+=4){
 let X=x-450,Y=y-270,U=X,V=Y,r=sqrt(X*X+Y*Y)||.001,h=Math.atan2(X,-Y),q;
 switch(mode){
 case 0:U=900*h/Math.PI;V=265*Math.tanh((b-r)/125);break;
 case 1:U=900*h/Math.PI;V=265*Math.tanh((r-b)/140);break;
 case 2:q=b*b/(r*r);U=X*q;V=Y*q;break;
 case 3:q=315*(r/315)**b;U=q*sin(b*h);V=-q*cos(b*h);break;
 case 4:U=245*sin(X/b)*Math.cosh(Y/b);V=220*cos(X/b)*Math.sinh(Y/b);break;
 case 5:{let j=Y-95,l=X-b,m=l*l+j*j||1;U=140+62000*l/m;V=-62000*j/m;break}
 case 6:U=900*h/Math.PI;V=540*(100*Math.log(r/260)/b+h/Math.PI);break;
 case 7:{let l=X-b/2,j=X+b/2;U=128*Math.log((j*j+Y*Y+.1)/(l*l+Y*Y+.1));V=172*Math.atan2(Y*b,l*j+Y*Y);break}
 case 8:q=Y+b;U=b*Math.atan2(X,q);V=sqrt(X*X+q*q)-b;break;
 case 9:q=1+b*Y/27000;U=X/q;V=Y/q;break;
 case 10:U=X*(Y-b)/185;break;
 case 11:U=X+1.55*(fold(y,b)-b/2);break;
 }
 let u=fold(450+mix(X,U,power),W-1),v=fold(270+mix(Y,V,power),H-1),l=min(W-2,floor(u)),t=min(H-2,floor(v)),o=4*(l+t*W),p=o+4*W;
 for(let j=0;j<3;j++,o++,p++)z[i+j]=mix(mix(src[o],src[o+4],u-l),mix(src[p],src[p+4],u-l),v-t);
 z[i+3]=255
 }
 g.putImageData(im,0,0);
 function show(){
 let w=Math.round(W*st.v[3]/100);
 out.drawImage(original,0,0);
 if(!(live&&env.plainType)&&w){out.drawImage(work,0,0,w,H,0,0,w,H);if(w<W){out.fillStyle='#ffffffc9';out.fillRect(w-1,0,2,H)}}
 if(live&&env.inspectCloth&&drag){let [x,y]=drag;out.save();out.beginPath();out.arc(x,y,103,0,TAU);out.strokeStyle='#151e31';out.lineWidth=9;out.stroke();out.strokeStyle='#fffce6';out.lineWidth=4;out.stroke();out.clip();out.imageSmoothingEnabled=false;out.drawImage(out.canvas,x-4*x,y-4*y,W*4,H*4);out.restore()}
 }
 show();return {advance:show,touch(x,y){if(env.inspectCloth){drag=[x,y];return}st.v[3]=max(0,min(100,Math.round(x/9)));st.controls.v3=st.v[3];pane.refresh()},release(){drag=null;show()}}
}

