export function reorderAtlas(id,st,out,env){
 const rc=st.roles??[],inks=rc.map(h=>h&&d3.rgb(h));
 const {layer,cinema,ctx,pane,palettes,$,W,H,TAU}=env;
 const {sin,cos,sqrt,floor,abs,min,max,exp}=Math;
 const [a,b,d]=st.v,mode=id-372,live=out===ctx,base=layer(),work=layer(),g=work.getContext('2d'),power=d/100;
 cinema(264,{...st,v:[a,0,0,50]},base.getContext('2d'));
 const src=base.getContext('2d').getImageData(0,0,W,H).data,im=g.createImageData(W,H),z=im.data,cl=x=>min(1,max(0,x)),mix=(x,y,k)=>x+(y-x)*k;
 let drag=null,seed=st.seed*1223+53;
 const N=W*H,groups=[],score=new Float32Array(N),rank=new Float32Array(N),cols=new Int32Array(W),prev=new Float32Array(W),dist=new Uint32Array(N),original=new Uint32Array(src.buffer),result=new Uint32Array(z.buffer);
 result.set(original);
 const rgb=d3.interpolateRgbBasis(['#09112c','#116490','#22d4ba','#fff38a']);
 const scale=Array.from({length:1025},(_,i)=>{let t=d3.rgb(rgb(Math.sqrt(i/1024)));return new Uint32Array(new Uint8Array([t.r,t.g,t.b,255]).buffer)[0]});
 dist.fill(scale[0]);
 const B=2**b;
 function bits(n){n=(n|n<<8)&0x00ff00ff;n=(n|n<<4)&0x0f0f0f0f;n=(n|n<<2)&0x33333333;return (n|n<<1)&0x55555555}
 let group=W;
 for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){
 let r=src[4*i],v=src[4*i+1],u=src[4*i+2],L=.2126*r+.7152*v+.0722*u;
 if(mode===7){if(!y)cols[x]=x;else if(abs(prev[x]-L)>=b)cols[x]=group++;prev[x]=L}
 if(d<100){seed=(1664525*seed+1013904223)>>>0;if(seed/4294967296>=power)continue}
 let X=x-450,Y=y-270,key=y,pos=i,value=L;
 switch(mode){
 case 0:{let hi=max(r,v,u),delta=hi-min(r,v,u);value=delta?((hi===r?(v-u)/delta:hi===v?2+(u-r)/delta:4+(r-v)/delta)*60+720-b)%360:360;break}
 case 1:key=floor(y/b)*W+x;value=1-min(r,v,u)/max(1,r,v,u);break;
 case 2:key=1700+y-Math.round(X*b/100);pos=x;break;
 case 3:key=200+y-Math.round(b*sin(x*TAU/275));pos=x;value=(key%2)?L:-L;break;
 case 4:key=floor(sqrt(X*X+Y*Y));pos=(Math.atan2(X,-Y)+2*TAU-b*TAU/360)%TAU;break;
 case 5:key=floor((Math.atan2(X,-Y)+Math.PI)*b/TAU)%b;pos=X*X+Y*Y;break;
 case 6:key=floor(y/b)*128+floor(x/b);pos=(x%b-(b-1)/2)**2+(y%b-(b-1)/2)**2;value=-L;break;
 case 7:key=cols[x];value=-L;break;
 case 8:key=y*64+floor(x/b);value=r-u;break;
 case 9:key=floor(y/B)*256+floor(x/B);pos=bits(x%B)+2*bits(y%B);break;
 case 10:pos=abs(x-899*b/100);value=-L;break;
 case 11:key=floor(abs(X*Y)*b/121500)+(X<0?700:0)+(Y<0?1400:0);pos=abs(X);break;
 }
 score[i]=value;rank[i]=pos;(groups[key]??=[]).push(i)
 }
 for(const line of groups){
 if(!line||line.length<2)continue;
 if(mode>=2&&mode<=6||mode>=9)line.sort((i,j)=>rank[i]-rank[j]);
 let seq=line.slice().sort((i,j)=>score[i]-score[j]);
 for(let n=0;n<line.length;n++){
 let i=line[n],j=seq[n],dx=i%W-j%W,dy=floor(i/W)-floor(j/W);
 result[i]=original[j];
 if(inks.length){
  // Use position in the actual sorted sequence (row, arc, tile, etc.).
  const k=4*i,f=n/(line.length-1);
  for(let h=0;h<3;h++){
   const ch='rgb'[h],v=z[k+h];
   z[k+h]=mix(v,mix(inks[0]?.[ch]??v,inks[1]?.[ch]??v,f),.72);
  }
 }
 dist[i]=scale[min(1024,Math.round(sqrt(dx*dx+dy*dy)))];
 }}
 g.putImageData(im,0,0);
 const heat=layer();heat.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(dist.buffer),W,H),0,0);
 function show(){
 let w=Math.round(W*st.v[3]/100);
 out.drawImage(base,0,0);
 if(!(live&&env.plainType)&&w){out.drawImage(live&&env.travel?heat:work,0,0,w,H,0,0,w,H);if(w<W){out.fillStyle='#ffffffc9';out.fillRect(w-1,0,2,H)}}
 if(live&&env.inspectCloth&&drag){let [x,y]=drag;out.save();out.beginPath();out.arc(x,y,103,0,TAU);out.strokeStyle='#151e31';out.lineWidth=9;out.stroke();out.strokeStyle='#fffce6';out.lineWidth=4;out.stroke();out.clip();out.imageSmoothingEnabled=false;out.drawImage(out.canvas,x-4*x,y-4*y,W*4,H*4);out.restore()}
 }
 show();return {advance:show,touch(x,y){if(env.inspectCloth){drag=[x,y];return}st.v[3]=max(0,min(100,Math.round(x/9)));st.controls.v3=st.v[3];pane.refresh()},release(){drag=null;show()}}
}

