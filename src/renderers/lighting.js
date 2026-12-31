export function lighting(id,st,out,env){
 const rc=st.roles??[];
 const {layer,cinema,ctx,pane,palettes,$,W,H,TAU}=env;
 const {sin,cos,sqrt,floor,abs,min,max,exp}=Math;
const [a,b,d]=st.v,base=layer(),fx=layer(),c=fx.getContext('2d'),pal=palettes[st.color],night='#040a22',gold='#ffe99b',white='#fff7db',R=(x,y=0)=>{let f=sin(x*43.52+y*29.78+st.seed*4.53)*33457;return f-floor(f)};
cinema(264,{...st,sceneRoles:id===296?[rc[0]]:null,v:[a,0,0,50]},base.getContext('2d'));
const original=[293,296,299].includes(id)?base.getContext('2d').getImageData(0,0,W,H).data:null;
function rect(q){c.fillStyle=q;c.fillRect(0,0,W,H)}
function ramp(g,...arr){arr.forEach((q,i)=>g.addColorStop(i/(arr.length-1),q));return g}
function glow(x,y,r,...cols){let q=ramp(c.createRadialGradient(x,y,0,x,y,r),...cols);c.fillStyle=q;c.fillRect(x-r,y-r,r*2,r*2)}
function grad(x,y,u,w,...arr){return ramp(c.createLinearGradient(x,y,u,w),...arr)}
let leaf,halo;
if(id===292){
 let shade=d3.rgb(rc[0]??'#040a1a');leaf=layer();leaf.width=1220;leaf.height=700;let g=leaf.getContext('2d');
 for(let i=0;i<90;i++){let x=R(i)*1220,y=R(i,2)*700;
 for(let j=0;j<16;j++){let t=R(i,j)*TAU,r=R(j,i)*92;g.beginPath();g.fillStyle='rgba('+shade.r+','+shade.g+','+shade.b+','+(.32+.55*R(i,j+5))+')';g.ellipse(x+r*cos(t),y+r*sin(t),8+R(i,j+3)*26,5+R(j+4,i)*9,t,0,TAU);g.fill()}}
}
if(id===296){
 let glowColor=d3.rgb(rc[1]??'#ff8744');halo=layer();let g=halo.getContext('2d'),im=g.createImageData(W,H),z=im.data;
 for(let i=0;i<z.length;i+=4){z[i]=glowColor.r;z[i+1]=glowColor.g;z[i+2]=glowColor.b;z[i+3]=max(0,(original[i]*.3+original[i+1]*.6+original[i+2]*.1-b)*4)}
 g.putImageData(im,0,0)
}
function render(){
 let v=st.v[3]/100,x=900*v;
 out.drawImage(base,0,0);
 if(!d||(out===ctx&&env.plainType))return;
 c.save();c.drawImage(base,0,0);
 if(id===288){
 c.globalCompositeOperation='multiply';rect(grad(x-b,0,x+b,0,(rc[0]??'#4886ed'),(rc[1]??'#ede1f8'),(rc[2]??'#ff9754')));
 c.globalCompositeOperation='screen';rect(grad(x-b,0,x+b,0,'#063d80','#220e29','#913114'))
 }else if(id===289){
 rect((rc[0]??'#03081a')+'df');c.save();c.beginPath();c.arc(x,265,b,0,TAU);c.clip();c.drawImage(base,0,0);rect(ramp(c.createRadialGradient(x,265,0,x,265,b),(rc[1]??'#ffe8ad')+'55',(rc[1]??'#fff3ca')+'11',(rc[0]??'#03081a')+'df'));c.restore()
 }else if(id===290){
 let u=x*1.55-250;
 rect(grad(u-b,0,u+b,0,(rc[0]??'#05051c')+'ea',(rc[0]??'#0a1c36')+'aa',(rc[1]??'#ffd08a')+'22',(rc[0]??'#0a1c36')+'aa',(rc[0]??'#05051c')+'ea'));c.globalCompositeOperation='screen';rect(grad(u-b,0,u+b,0,'#000000','#442400',(rc[1]??'#ffe182'),'#442400','#000000'))
 }else if(id===291){
 if(rc[1])rect(rc[1]+'77');c.translate(450,270);c.rotate(-.38);c.fillStyle=(rc[0]??'#040921')+'ce';for(let y=-780+v*b*3.4;y<700;y+=b)c.fillRect(-700,y,1400,b*.58)
 }else if(id===292){
 c.filter='blur('+b+'px)';c.drawImage(leaf,-40-v*228,-76+43*sin(v*4));c.filter='none';c.globalCompositeOperation='screen';glow(690-x*.42,151,285,(rc[1]??'#ffd688')+'66','transparent')
 }else if(id===293||id===299){
 let im=c.createImageData(W,H),z=im.data,L=d3.rgb(rc[0]??(id===293?night:pal[0])),U=d3.rgb(id===293?rc[1]??gold:rc[2]??pal[3]),M=d3.rgb(rc[1]??pal[1]),lut=[];
 for(let j=0;j<256;j++){
 let q=id===293?max(0,min(1,(j-24-v*185)/b+.5)):max(0,min(1,((j-128)/255)*b/100+1-v));
 lut.push(id===293?d3.rgb(d3.interpolateRgb(L,U)(q)):d3.rgb(q<.5?d3.interpolateRgb(L,M)(2*q):d3.interpolateRgb(M,U)(q*2-1)))}
 for(let i=0;i<z.length;i+=4){let col=lut[Math.round(original[i]*.299+original[i+1]*.587+original[i+2]*.114)];z[i]=col.r;z[i+1]=col.g;z[i+2]=col.b;z[i+3]=255}c.putImageData(im,0,0)
 }else if(id===294){
 let y=75+v*340;rect(grad(0,y-b,0,y+b,'#050f2f44',(rc[0]??'#c7e7f3')+'91',(rc[1]??'#fff9e6')+'ed',(rc[0]??'#daeff5')+'99','#06142a30'));for(let j=0;j<25;j++)glow((R(j)*1200+x*.28)%1200-140,y+(R(j,2)-.5)*b,b*.8,(rc[1]??'#fff5d5')+'23','transparent')
 }else if(id===295){
 rect((rc[0]??'#03081c')+'bc');c.save();c.translate(450,164);c.rotate(Math.PI*(1.18-.99*v));let g=grad(0,0,620,0,rc[1]??white,(rc[1]??'#ffe79c')+'88','transparent');c.fillStyle=g;c.beginPath();c.moveTo(0,-6);c.lineTo(620,-b);c.lineTo(620,b);c.lineTo(0,6);c.fill();c.restore();c.globalCompositeOperation='screen';glow(450,164,88,rc[1]??white,(rc[1]??'#ffad4e')+'77','transparent')
 }else if(id===296){
 c.globalCompositeOperation='screen';c.filter='blur('+(2+v*29)+'px)';c.drawImage(halo,0,0);c.drawImage(halo,0,0);c.filter='blur(3px)';c.globalAlpha=.5;c.drawImage(halo,0,0)
 }else if(id===297){
 let y=106+80*v;c.globalCompositeOperation='screen';glow(x,y,147,rc[0]??white,(rc[0]??'#ff9038')+'55','transparent');let g=grad(0,y-9,0,y+9,'transparent',(rc[1]??'#8fbfff')+'aa','transparent');rect(g);
 for(let j=0;j<b;j++){let u=R(j)*1.95+.08,r=8+65*R(j,1);glow(x+(450-x)*u,y+(270-y)*u,r,'transparent',pal[j%4]+'22',pal[(j+1)%4]+'66','transparent')}
 }else if(id===298){
 c.globalCompositeOperation='screen';let u=-b+v*(900+b*2);rect(grad(u-b,540,u+b,395,'transparent',(rc[0]??'#ff2800')+'61',(rc[1]??'#ff6421')+'dc',(rc[1]??'#ffeaa2')+'f2',(rc[0]??'#ff4613')+'74','transparent'));glow(u,470,b*1.45,(rc[1]??'#ff942b')+'e1',(rc[0]??'#ef2907')+'69','transparent')
 }
 c.restore();out.save();out.globalAlpha=d/100;out.drawImage(fx,0,0);out.restore()
}
render();return {advance:render,touch(x){st.v[3]=Math.round(max(0,min(100,x/9)));st.controls.v3=st.v[3];pane.refresh()},release(){}}
}

