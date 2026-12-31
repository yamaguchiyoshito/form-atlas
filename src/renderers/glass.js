export function glass(id,st,out,env){
 const rc=st.roles??[],inks=rc.map(h=>{if(!h)return null;const q=d3.rgb(h);return [q.r,q.g,q.b]});
 const {layer,cinema,ctx,pane,palettes,$,W,H,TAU}=env;
 const {sin,cos,sqrt,floor,abs,min,max,exp}=Math;
 const [a,b,d]=st.v,mode=id-336,live=out===ctx,base=layer(),work=layer(),g=work.getContext('2d'),power=d/100;
 cinema(264,{...st,v:[a,0,0,50]},base.getContext('2d'));
 const src=base.getContext('2d').getImageData(0,0,W,H).data,im=g.createImageData(W,H),z=im.data,cl=t=>min(1,max(0,t)),at=(x,y)=>4*(min(H-1,max(0,Math.round(y)))*W+min(W-1,max(0,Math.round(x))));
 let seed=st.seed*451+53,drag=null;
 function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 let field=[1,4,7].includes(mode),sites=[],S=0;
 if(field){
 S=Math.ceil(W/b)+4;
 for(let j=-2;j<Math.ceil(H/b)+2;j++)for(let i=-2;i<S-2;i++)sites.push([(i+.1+.8*rnd())*b,(j+.1+.8*rnd())*b,rnd(),rnd()])
 }
 const dye=[[.43,.93,1.36],[1.43,.61,.43],[1.24,1.1,.45],[.6,1.35,.86],[1.18,.67,1.54],[.56,.77,1.63]];
 for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i+=4){
 let p=x,q=y,u=(x%b)/b-.5,v=(y%b)/b-.5,r=Math.hypot(u,v),shine=0,shade=1,tone=null,disp=0,noise=rnd()-.5,film=0;
 if(field){
 let f=1e9,h=1e9,c,k=(floor(y/b)+2)*S+floor(x/b)+2;
 for(let j=-1;j<=1;j++)for(let l=-1;l<=1;l++){let s=sites[k+j*S+l],dist=(x-s[0])**2+(y-s[1])**2;if(dist<f){h=f;f=dist;c=s}else if(dist<h)h=dist}
 let gap=(Math.sqrt(h)-Math.sqrt(f))*.5;u=(x-c[0])/b;v=(y-c[1])/b;
 if(mode===1){
 let m=1.5*cl(gap/(b*.4));p+=u*b*m;q+=v*b*m;shine=52*(u+v)+85*Math.exp(-gap*.9);shade=.91+.12*c[2]
 }else if(mode===4){
 p=c[0]+u*b*.28+noise*2;q=c[1]+v*b*.28;shade=.93;shine=29+noise*24;tone=dye[floor(6*c[2])];if(gap<1.45){tone=null;shine=16+noise*13;shade=.02}else if(gap<2.8)shine+=48
 }else{
 p+=b*(c[2]-.5)*.53;q+=b*(c[3]-.5)*.53;shade=.8+c[3]*.4;disp=(c[2]-.5)*8;if(gap<1.3)shine=gap<.5?155:-50
 }
 }else if(mode===0){
 p+=noise*b*2;q+=(rnd()-.5)*b*2;shade=.66;shine=72+noise*38
 }else if(mode===2){
 let dx=x-450,dy=y-270,R=Math.hypot(dx,dy),wave=sin(R*TAU/b);
 let f=(1-.42*Math.exp(-R*R/32000))+.42*wave*b/(R+1);p=450+dx*f;q=270+dy*f;shine=16*wave+36*max(0,cos(R*TAU/b))**9;disp=wave*3
 }else if(mode===3){
 let edge=.5-max(abs(u),abs(v)),k=.6+1.3*Math.exp(-edge*14);
 p+=b*u*(k-1);q+=b*v*(k-1);shine=16+noise*7+(u+v)*13;
 if(edge<.025){shade=.19;shine=49}else if(edge<.063)shine+=(u+v<0?106:-65)
 }else if(mode===5){
 let dir=u+v>0?1:-1;p+=dir*b*.27;q-=dir*b*.12;disp=dir*b*.115;shine=dir*17+12;if(abs(u+v)<.026)shine=88
 }else if(mode===6){
 if(r<.47){p-=b*u*(.7-r*r*2);q-=b*v*(.7-r*r*2);shine=166*Math.exp(-((u+.2)**2+(v+.22)**2)*165)+66*Math.exp(-((r-.43)**2)*1700);shade=.91-.48*(u+v)}
 else{shade=.32;shine=10}
 }else if(mode===8){
 let t=y/b+sin(x/b*.75),k=x/b+sin(t);p+=b*(sin(t*2)+.33*cos(k*3));q+=b*.62*cos(k+t);shine=14+42*max(0,sin(k+t))**8
 }else if(mode===9){
 let h=(x+.57*y)/b+1.4*sin(y/78)+sin(x/108);tone=[.9+.55*cos(h),.9+.55*cos(h+2.094),.9+.55*cos(h-2.094)];shine=26+35*max(0,sin(h*1.7))**6;disp=3*cos(h)
 }else if(mode===10){
 let j=at(x+b,y+b),k=at(x-b,y-b);let grad=(src[j]-src[k])*.3+(src[j+1]-src[k+1])*.6+(src[j+2]-src[k+2])*.1;
 shade=.22;shine=99+noise*14+grad*.95;tone=[.74,1,1.24];p+=noise*b
 }else{
 let j=floor(x/b),k=floor(y/b),w=sin(j*46.3+k*149.4+st.seed);
 p-=u*b*.91;q-=v*b*.91;shade=1+.19*w;shine=18+noise*10-55*(u+v);if(max(abs(u),abs(v))>.435){shade=.12;shine=27}
 }
 let j=at(p,q),h=disp?at(p-disp,q):j,k=disp?at(p+disp,q):j;
 for(let l=0;l<3;l++){let n=src[(l===0?h:l===2?k:j)+l];z[i+l]=src[i+l]*(1-power)+power*((n*shade*(inks[0]?inks[0][l]/205:1)+shine*(inks[1]?inks[1][l]/180:1))*(tone?tone[l]:1))}
 z[i+3]=255
 }
 g.putImageData(im,0,0);
 function show(){
 let w=Math.round(W*st.v[3]/100);
 out.drawImage(base,0,0);
 if(!(live&&env.plainType)&&w){out.drawImage(work,0,0,w,H,0,0,w,H);if(w<W){out.fillStyle='#ffffffc9';out.fillRect(w-1,0,2,H)}}
 if(live&&env.inspectCloth&&drag){let [x,y]=drag;out.save();out.beginPath();out.arc(x,y,103,0,TAU);out.strokeStyle='#151e31';out.lineWidth=9;out.stroke();out.strokeStyle='#fffce6';out.lineWidth=4;out.stroke();out.clip();out.imageSmoothingEnabled=false;out.drawImage(out.canvas,x-4*x,y-4*y,W*4,H*4);out.restore()}
 }
 show();return {advance:show,touch(x,y){if(env.inspectCloth){drag=[x,y];return}st.v[3]=max(0,min(100,Math.round(x/9)));st.controls.v3=st.v[3];pane.refresh()},release(){drag=null;show()}}
}

