export function colorAtlas(id,st,out,env){
 const rc=st.roles??[],inks=rc.map(h=>h&&d3.rgb(h));
 const {layer,cinema,ctx,pane,palettes,$,W,H,TAU}=env;
 const {sin,cos,sqrt,floor,abs,min,max,exp}=Math;
 const [a,b,d]=st.v,mode=id-396,live=out===ctx,base=layer(),work=layer(),g=work.getContext('2d'),power=d/100;
 cinema(264,{...st,v:[a,0,0,50]},base.getContext('2d'));
 const src=base.getContext('2d').getImageData(0,0,W,H).data,im=g.createImageData(W,H),z=im.data,cl=x=>min(1,max(0,x)),mix=(x,y,k)=>x+(y-x)*k;
 let drag=null,s0=0,s1=0;
 const heat=layer(),map=g.createImageData(W,H),u=map.data;
 const light=(r,v,t)=>.2126*r+.7152*v+.0722*t;
 const sat=(r,v,t)=>{let m=max(r,v,t);return m?1-min(r,v,t)/m:0};
 function hour(h){let c=layer().getContext('2d');cinema(264,{...st,v:[(h+24)%24,0,0,50]},c);return c.getImageData(0,0,W,H).data}
 let first=mode===7?hour(b):mode===8?hour(a-b):null,last=mode===8?hour(a+b):null;
 const co=cos(b*TAU/360),si=sin(b*TAU/360)/sqrt(3);
 const grad=d3.scaleLinear().domain([0,.33,.68,1]).range(['#0b0c36','#008c98','#ffb94b','#fffee8']);
 const lut=Array.from({length:256},(_,i)=>d3.rgb(grad((i/255)**(b/100))));
 if(mode===6){
 for(let y=0;y<H;y+=b)for(let x=0;x<W;x+=b){
 let p=min(x+b,W),q=min(y+b,H),n=(p-x)*(q-y),r=0,v=0,t=0;
 for(let j=y;j<q;j++)for(let k=x;k<p;k++){let i=(j*W+k)*4;r+=src[i];v+=src[i+1];t+=src[i+2]}
 let m=light(r,v,t);r=(r-m)/n;v=(v-m)/n;t=(t-m)/n;
 for(let j=y;j<q;j++)for(let k=x;k<p;k++){let i=(j*W+k)*4,L=light(src[i],src[i+1],src[i+2]);z[i]=L+r;z[i+1]=L+v;z[i+2]=L+t}
 }}
 for(let i=0;i<src.length;i+=4){
 let r=src[i],v=src[i+1],t=src[i+2],L=light(r,v,t),hi=max(r,v,t),lo=min(r,v,t),c=hi-lo,S=sat(r,v,t),R=r,G=v,B=t;
 let selected=0;s0+=S;
 if(mode<3&&c){
 let h=((hi===r?(v-t)/c:hi===v?2+(t-r)/c:4+(r-v)/c)*60+360)%360;
 if(mode===0){let f=cl((30-abs((h-b+540)%360-180))/10);selected=f;R=mix(L,r,f);G=mix(L,v,f);B=mix(L,t,f)}
 else{
 selected=mode===1?Math.round(h*b/360)%b%2:.5+.5*sin((h-b)*TAU/360);
 h=(mode===1?Math.round(h*b/360)*360/b:(2*b-h+720)%360)/60;
 const ch=n=>hi-c*cl(min((n+h)%6,4-(n+h)%6));
 R=ch(5);G=ch(3);B=ch(1)
 }}
 if(mode===3){R=128+(r-L)*b/100;G=128+(v-L)*b/100;B=128+(t-L)*b/100}
 if(mode===4){let f=255*S**(b/100)/max(1,hi);R=r*f;G=v*f;B=t*f}
 if(mode===5){let m=(r+v+t)*(1-co)/3;R=m+r*co+(t-v)*si;G=m+v*co+(r-t)*si;B=m+t*co+(v-r)*si}
 if(mode===6){R=z[i];G=z[i+1];B=z[i+2]}
 if(mode===7){let k=L-light(first[i],first[i+1],first[i+2]);R=first[i]+k;G=first[i+1]+k;B=first[i+2]+k}
 if(mode===8){R=first[i];B=last[i+2]}
 if(mode===9){let k=lut[Math.round(L)];R=k.r;G=k.g;B=k.b}
 if(mode===10){R=255*((r>>b)&1);G=255*((v>>b)&1);B=255*((t>>b)&1)}
 if(mode===11){R=r>=b?255:0;G=v>=b?255:0;B=t>=b?255:0}
 if(inks.length){
  if(mode===5||mode===8){
   // Reassign the two spectral contributions without changing the
   // timing, or substituting the green channel from another frame.
   const [red,blue]=mode===5?[inks[1],inks[0]]:inks;
   const add=(ch,r0,b0)=>R*(red?.[ch]??r0)/255+B*(blue?.[ch]??b0)/255;
   const rr=add('r',255,0),bb=add('b',0,255);
   G+=add('g',0,0);R=rr;B=bb;
  }else{
   let f=selected;
   if(mode===3)f=cl(c*b/25500);
   if(mode===4)f=S**(b/100);
   if(mode===6)f=cl(sat(R,G,B));
   if(mode===7)f=sat(first[i],first[i+1],first[i+2]);
   if(mode===9)f=(L/255)**(b/100);
   if(mode>=10)f=(R+G+B)/765;
   const tint=(x,ch)=>mix(inks[0]?.[ch]??x,inks[1]?.[ch]??x,f);
   R=tint(R,'r');G=tint(G,'g');B=tint(B,'b');
  }
 }
 z[i]=mix(r,R,power);z[i+1]=mix(v,G,power);z[i+2]=mix(t,B,power);z[i+3]=255;
 let s=sat(z[i],z[i+1],z[i+2]);s1+=s;
 u[i]=u[i+1]=u[i+2]=255*s;u[i+3]=255
 }
 if(live){let format=n=>(100*n/(W*H)).toFixed(1)+'%';$('satNums').textContent='原景 '+format(s0)+' → 加工後 '+format(s1)}
 heat.getContext('2d').putImageData(map,0,0);g.putImageData(im,0,0);
 function show(){
 let w=Math.round(W*st.v[3]/100);
 out.drawImage(base,0,0);
 if(!(live&&env.plainType)&&w){out.drawImage(live&&env.satView?heat:work,0,0,w,H,0,0,w,H);if(w<W){out.fillStyle='#ffffffc9';out.fillRect(w-1,0,2,H)}}
 if(live&&env.inspectCloth&&drag){let [x,y]=drag;out.save();out.beginPath();out.arc(x,y,103,0,TAU);out.strokeStyle='#151e31';out.lineWidth=9;out.stroke();out.strokeStyle='#fffce6';out.lineWidth=4;out.stroke();out.clip();out.imageSmoothingEnabled=false;out.drawImage(out.canvas,x-4*x,y-4*y,W*4,H*4);out.restore()}
 }
 show();return {advance:show,touch(x,y){if(env.inspectCloth){drag=[x,y];return}st.v[3]=max(0,min(100,Math.round(x/9)));st.controls.v3=st.v[3];pane.refresh()},release(){drag=null;show()}}
}

