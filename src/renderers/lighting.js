export function lighting(id,st,out,env){
 const {layer,cinema,ctx,pane,palettes,$,W,H,TAU}=env;
 const {sin,cos,sqrt,floor,abs,min,max,exp}=Math;
const [a,b,d]=st.v,base=layer(),fx=layer(),c=fx.getContext('2d'),pal=palettes[st.color],night='#040a22',gold='#ffe99b',white='#fff7db',R=(x,y=0)=>{let f=sin(x*43.52+y*29.78+st.seed*4.53)*33457;return f-floor(f)};
cinema(264,{...st,v:[a,0,0,50]},base.getContext('2d'));
const original=[293,296,299].includes(id)?base.getContext('2d').getImageData(0,0,W,H).data:null;
function rect(q){c.fillStyle=q;c.fillRect(0,0,W,H)}
function ramp(g,...arr){arr.forEach((q,i)=>g.addColorStop(i/(arr.length-1),q));return g}
function glow(x,y,r,...cols){let q=ramp(c.createRadialGradient(x,y,0,x,y,r),...cols);c.fillStyle=q;c.fillRect(x-r,y-r,r*2,r*2)}
function grad(x,y,u,w,...arr){return ramp(c.createLinearGradient(x,y,u,w),...arr)}
let leaf,halo;
if(id===292){
 leaf=layer();leaf.width=1220;leaf.height=700;let g=leaf.getContext('2d');
 for(let i=0;i<90;i++){let x=R(i)*1220,y=R(i,2)*700;
 for(let j=0;j<16;j++){let t=R(i,j)*TAU,r=R(j,i)*92;g.beginPath();g.fillStyle='rgba(4,10,26,'+(.32+.55*R(i,j+5))+')';g.ellipse(x+r*cos(t),y+r*sin(t),8+R(i,j+3)*26,5+R(j+4,i)*9,t,0,TAU);g.fill()}}
}
if(id===296){
 halo=layer();let g=halo.getContext('2d'),im=g.createImageData(W,H),z=im.data;
 for(let i=0;i<z.length;i+=4){z[i]=255;z[i+1]=135;z[i+2]=68;z[i+3]=max(0,(original[i]*.3+original[i+1]*.6+original[i+2]*.1-b)*4)}
 g.putImageData(im,0,0)
}
function render(){
 let v=st.v[3]/100,x=900*v;
 out.drawImage(base,0,0);
 if(!d||(out===ctx&&env.plainType))return;
 c.save();c.drawImage(base,0,0);
 if(id===288){
 c.globalCompositeOperation='multiply';rect(grad(x-b,0,x+b,0,'#4886ed','#ede1f8','#ff9754'));
 c.globalCompositeOperation='screen';rect(grad(x-b,0,x+b,0,'#063d80','#220e29','#913114'))
 }else if(id===289){
 rect('#03081adf');c.save();c.beginPath();c.arc(x,265,b,0,TAU);c.clip();c.drawImage(base,0,0);rect(ramp(c.createRadialGradient(x,265,0,x,265,b),'#ffe8ad55','#fff3ca11','#03081adf'));c.restore()
 }else if(id===290){
 let u=x*1.55-250;
 rect(grad(u-b,0,u+b,0,'#05051cea','#0a1c36aa','#ffd08a22','#0a1c36aa','#05051cea'));c.globalCompositeOperation='screen';rect(grad(u-b,0,u+b,0,'#000000','#442400','#ffe182','#442400','#000000'))
 }else if(id===291){
 c.translate(450,270);c.rotate(-.38);c.fillStyle='#040921ce';for(let y=-780+v*b*3.4;y<700;y+=b)c.fillRect(-700,y,1400,b*.58)
 }else if(id===292){
 c.filter='blur('+b+'px)';c.drawImage(leaf,-40-v*228,-76+43*sin(v*4));c.filter='none';c.globalCompositeOperation='screen';glow(690-x*.42,151,285,'#ffd68866','transparent')
 }else if(id===293||id===299){
 let im=c.createImageData(W,H),z=im.data,L=d3.rgb(id===293?night:pal[0]),U=d3.rgb(id===293?gold:pal[3]),M=d3.rgb(pal[1]),lut=[];
 for(let j=0;j<256;j++){
 let q=id===293?max(0,min(1,(j-24-v*185)/b+.5)):max(0,min(1,((j-128)/255)*b/100+1-v));
 lut.push(id===293?d3.rgb(d3.interpolateRgb(L,U)(q)):d3.rgb(q<.5?d3.interpolateRgb(L,M)(2*q):d3.interpolateRgb(M,U)(q*2-1)))}
 for(let i=0;i<z.length;i+=4){let col=lut[Math.round(original[i]*.299+original[i+1]*.587+original[i+2]*.114)];z[i]=col.r;z[i+1]=col.g;z[i+2]=col.b;z[i+3]=255}c.putImageData(im,0,0)
 }else if(id===294){
 let y=75+v*340;rect(grad(0,y-b,0,y+b,'#050f2f44','#c7e7f391','#fff9e6ed','#daeff599','#06142a30'));for(let j=0;j<25;j++)glow((R(j)*1200+x*.28)%1200-140,y+(R(j,2)-.5)*b,b*.8,'#fff5d523','transparent')
 }else if(id===295){
 rect('#03081cbc');c.save();c.translate(450,164);c.rotate(Math.PI*(1.18-.99*v));let g=grad(0,0,620,0,white,'#ffe79c88','transparent');c.fillStyle=g;c.beginPath();c.moveTo(0,-6);c.lineTo(620,-b);c.lineTo(620,b);c.lineTo(0,6);c.fill();c.restore();c.globalCompositeOperation='screen';glow(450,164,88,white,'#ffad4e77','transparent')
 }else if(id===296){
 c.globalCompositeOperation='screen';c.filter='blur('+(2+v*29)+'px)';c.drawImage(halo,0,0);c.drawImage(halo,0,0);c.filter='blur(3px)';c.globalAlpha=.5;c.drawImage(halo,0,0)
 }else if(id===297){
 let y=106+80*v;c.globalCompositeOperation='screen';glow(x,y,147,white,'#ff903855','transparent');let g=grad(0,y-9,0,y+9,'transparent','#8fbfffaa','transparent');rect(g);
 for(let j=0;j<b;j++){let u=R(j)*1.95+.08,r=8+65*R(j,1);glow(x+(450-x)*u,y+(270-y)*u,r,'transparent',pal[j%4]+'22',pal[(j+1)%4]+'66','transparent')}
 }else if(id===298){
 c.globalCompositeOperation='screen';let u=-b+v*(900+b*2);rect(grad(u-b,540,u+b,395,'transparent','#ff280061','#ff6421dc','#ffeaa2f2','#ff461374','transparent'));glow(u,470,b*1.45,'#ff942be1','#ef290769','transparent')
 }
 c.restore();out.save();out.globalAlpha=d/100;out.drawImage(fx,0,0);out.restore()
}
render();return {advance:render,touch(x){st.v[3]=Math.round(max(0,min(100,x/9)));st.controls.v3=st.v[3];pane.refresh()},release(){}}
}

