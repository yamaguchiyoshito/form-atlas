export function sampleAtlas(id,st,out,env){
 const rc=id===414&&st.roles?[null,...st.roles]:st.roles??[],inks=rc.map(h=>h&&d3.rgb(h));
 const {layer,cinema,ctx,pane,palettes,$,W,H,TAU}=env;
 const {sin,cos,sqrt,floor,abs,min,max,exp}=Math;
 const [a,b,d]=st.v,mode=id-408,live=out===ctx,base=layer(),work=layer(),g=work.getContext('2d'),power=d/100;
 cinema(264,{...st,v:[a,0,0,50]},base.getContext('2d'));
 const src=base.getContext('2d').getImageData(0,0,W,H).data,im=g.createImageData(W,H),z=im.data,cl=x=>min(1,max(0,x)),mix=(x,y,k)=>x+(y-x)*k;
 let drag=null;
 const key=st.seed+'-'+st.color;
 if(!env.hourBank||env.hourBank.key!==key){
 let frames=[],buf=layer().getContext('2d',{willReadFrequently:true});
 for(let h=0;h<24;h++){
 buf.clearRect(0,0,W,H);cinema(264,{...st,v:[h,0,0,50]},buf);
 frames.push(buf.getImageData(0,0,W,H).data)}
 env.hourBank={key,frames}
 }
 const frames=env.hourBank.frames,N=W*H,heat=layer(),map=g.createImageData(W,H),U=map.data,when=new Uint8Array(N),counts=new Uint32Array(24);
 const color=d3.scaleLinear().domain([0,5,9,13,17,20,24]).range(['#392561','#3878ce','#40cfc2','#ffe682','#fa8146','#bd356a','#392561']),colors=d3.range(24).map(h=>d3.rgb(color(h)));
 const L=(p,j)=>.2126*p[j]+.7152*p[j+1]+.0722*p[j+2];
 if(mode<6){
 let seed=st.seed*7345+78,offset=d3.range(200).map(()=>{seed=(seed*1664525+1013904223)>>>0;return floor(24*seed/4294967296)});
 for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){
 let X=x-450,Y=y-270,q=0;
 if(mode===0)q=Math.atan2(X,-Y)/TAU+b*sqrt(X*X+Y*Y)/500;
 if(mode===1)q=.5+.24999*(cos(TAU*sqrt((X-205)**2+Y*Y)/b)+cos(TAU*sqrt((X+205)**2+Y*Y)/b));
 if(mode===2)q=(floor(x/b)+floor(y/b))%2?x/W:y/H;
 if(mode===3){
 let col=(X/sqrt(3)-Y/3)/b,row=2*Y/(3*b),k=-col-row,c=Math.round(col),r=Math.round(row),s=Math.round(k);
 if(abs(c-col)>max(abs(r-row),abs(s-k)))c=-r-s;else if(abs(r-row)>abs(s-k))r=-c-s;
 q=sqrt(c*c+r*r+c*r)/9}
 if(mode===4)q=b*X*Y/121500;
 if(mode===5)q=(x+y)/(W+H)+offset[floor((y+.32*x)/b)]/24;
 when[i]=(a+floor((q-floor(q))*24))%24
 }
 }else{
 const best=new Float64Array(N);best.fill(-Infinity);when.fill(a);
 for(let f=0;f<(mode<8?b:24);f++){
 let h=(a+f)%24,p=frames[h],before=frames[(h+24-b)%24];
 for(let i=0,j=0;i<N;i++,j+=4){
 let v=0;
 if(mode===6)v=-L(p,j);
 if(mode===7)v=max(p[j],p[j+1],p[j+2])-min(p[j],p[j+1],p[j+2]);
 if(mode===8){if(L(p,j)<b)continue;v=1}
 if(mode===9)v=-abs(L(p,j)-b);
 if(mode===10)v=abs(p[j]-before[j])+abs(p[j+1]-before[j+1])+abs(p[j+2]-before[j+2]);
 if(mode===11){
 let x=i%W,y=floor(i/W);
 v=abs(L(p,j-4*min(x,b))-L(p,j+4*min(W-1-x,b)))+abs(L(p,j-4*W*min(y,b))-L(p,j+4*W*min(H-1-y,b)))}
 if(v>best[i]){best[i]=v;when[i]=h}
 }
 }}
 for(let i=0,j=0;i<N;i++,j+=4){
 let h=when[i],p=frames[h],c=colors[h];counts[h]++;
 const slot=(h/6+3)%4,n=floor(slot);
 for(let k=0;k<3;k++){
  const ch='rgb'[k],v=p[j+k],tint=mix(inks[n]?.[ch]??v,inks[(n+1)%4]?.[ch]??v,slot-n);
  z[j+k]=mix(src[j+k],mix(v,tint,.7),power);
 }
 U[j]=c.r;U[j+1]=c.g;U[j+2]=c.b;U[j+3]=z[j+3]=255
 }
 if(live){
 let peak=counts.indexOf(max(...counts));
 $('hourCount').textContent='最多 '+peak+'時（全画面の'+(100*counts[peak]/N).toFixed(1)+'%）';
 $('hourBar').innerHTML=colors.map((c,h)=>'<span title="'+h+'時 '+(100*counts[h]/N).toFixed(1)+'%" style="flex:1;text-align:center;padding-top:4px;border-top:9px solid '+c+';color:'+(h===peak?'#97ffde':'#bac3cf')+'">'+h+'</span>').join('')
 }
 heat.getContext('2d').putImageData(map,0,0);g.putImageData(im,0,0);
 function show(){
 let w=Math.round(W*st.v[3]/100);
 out.drawImage(base,0,0);
 if(!(live&&env.plainType)&&w){out.drawImage(live&&env.hourView?heat:work,0,0,w,H,0,0,w,H);if(w<W){out.fillStyle='#ffffffc9';out.fillRect(w-1,0,2,H)}}
 if(live&&env.inspectCloth&&drag){let [x,y]=drag;out.save();out.beginPath();out.arc(x,y,103,0,TAU);out.strokeStyle='#151e31';out.lineWidth=9;out.stroke();out.strokeStyle='#fffce6';out.lineWidth=4;out.stroke();out.clip();out.imageSmoothingEnabled=false;out.drawImage(out.canvas,x-4*x,y-4*y,W*4,H*4);out.restore()}
 }
 show();return {advance:show,touch(x,y){if(env.inspectCloth){drag=[x,y];return}st.v[3]=max(0,min(100,Math.round(x/9)));st.controls.v3=st.v[3];pane.refresh()},release(){drag=null;show()}}
}

