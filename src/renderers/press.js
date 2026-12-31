export function press(id,st,out,env){
 const rc=st.roles??[];
 const {layer,cinema,ctx,pane,palettes,$,W,H,TAU}=env;
 const {sin,cos,sqrt,floor,abs,min,max,exp}=Math;
const [a,b,d]=st.v,mode=id-312,live=out===ctx,base=layer(),paper=layer(),g=paper.getContext('2d'),plates=Array.from({length:4},layer),raw=plates.map(p=>p.getContext('2d').createImageData(W,H)),inks=[
['#eec17d','#cb5340','#287889','#102748'],['#fbd559','#e85830','#4559a0','#162442'],['#c6a277','#905637','#5b5652','#211e23'],['#d7bb93','#9b7860','#64504a','#211b20'],['#ffd74e','#e52a70','#008cbc','#18233b'],['#f7bd4c','#ff4561','#2164ad','#382758'],['#fddf89','#f85538','#008b88','#152b4f'],['#c2d8ed','#6890bd','#154e9a','#04174b'],['#dabc81','#c75646','#338894','#233545'],['#fdaf54','#f05051','#454392','#172339'],['#f7d99b','#e57a4f','#913c42','#29192e'],['#ebba73','#e84d54','#28518c','#142341']][mode].map((q,i)=>d3.rgb(rc[i+1]??q));
const substrate=d3.rgb(rc[0]??'#f7f1de');
cinema(264,{...st,v:[a,0,0,50]},base.getContext('2d'));
const src=base.getContext('2d').getImageData(0,0,W,H).data,Y=new Float32Array(W*H),sheet=g.createImageData(W,H),cl=x=>min(1,max(0,x)),px=(x,y)=>max(0,min(H-1,y))*W+max(0,min(W-1,x));
let seed=st.seed*741+3;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
for(let j=0;j<Y.length;j++){let i=j*4;Y[j]=(src[i]*.299+src[i+1]*.587+src[i+2]*.114)/255}
const angles=[0,.26,1.31,.785].map(z=>[cos(z),sin(z)]);
for(let y=0,j=0;y<H;y++)for(let x=0;x<W;x++,j++){
 let i=j*4,L=Y[j],D=1-L,r=src[i]/255,u=src[i+1]/255,f=src[i+2]/255,n=rnd(),grain=(n-.5)*18,edge=cl(2.6*(abs(L-Y[px(x+2,y)])+abs(L-Y[px(x,y+2)]))),warm=cl((r-f)*1.65),cool=cl((f-r)*1.8);
 sheet.data[i]=substrate.r+grain;sheet.data[i+1]=substrate.g+grain;sheet.data[i+2]=substrate.b+grain;sheet.data[i+3]=255;
 let p0=cl(.76+warm-L*.78),p1=cl(warm+.38*D),p2=cl(cool+D*.78-.19),p3=cl((D-.54)*1.86+edge*.74);
 switch(mode){
 case 0:{
 let w=sin(y*TAU/b+.9*sin(x*.018)+.26*sin(x*.044+y*.06)),z=1-.42*max(0,w)**5;
 p0=(.44+.45*sin(Math.PI*y/540))*z;p1=cl(warm*2+.42-y*.001)*z;p2=cl((D-.34)*2.3+cool)*z;p3=cl((D-.65)*3.7+edge);break}
 case 1:{
 let v=sin((x+y)*TAU/b+1.2*sin(y*.064)+.65*sin(x*.053));p0=D>.12?1:0;p1=D>.34&&v<.86?1:0;p2=D>.55&&v<.63?1:0;p3=D>.75&&v<.94||edge>.35?1:0;break}
 case 2:{let t=D+(n-.5)*b/60;p0=t>.16?.69:0;p1=t>.38?.58:0;p2=t>.59?.77:0;p3=t>.76||edge>.43?.88:0;break}
 case 3:{
 let z=(y+4*sin(x*.03))*TAU/b;p0=D*.44;p1=abs(sin(z))<D?.67:0;p2=abs(sin((x+y)*3.14/b))<D*.7?.85:0;p3=max(edge,abs(cos(z+.6))<D**4?.9:0);break}
 case 4:{
 let k=1-max(r,u,f),a1=max(.02,1-k);p0=1-f/a1;p1=1-u/a1;p2=1-r/a1;p3=k;break}
 case 5:{let t=b/100;p0=cl(1-f)*1.2;p1=cl(1-u)*1.13;p2=cl(1-r);p3=cl((D-.56)*1.9+edge*.39);for(let h=0;h<4;h++){let q=[p0,p1,p2,p3][h],v=q*(1-t)+t*(rnd()<q?1:0);if(h===0)p0=v;if(h===1)p1=v;if(h===2)p2=v;if(h===3)p3=v}break}
 case 6:{let k=(x%b===0||y%b===0)?.66:1;p0=L<.85?k:0;p1=warm>.12||D>.77?k:0;p2=cool>.08||D>.54?k:0;p3=D>.74||edge>.52?k:0;break}
 case 7:{let v=cl(D**(b/100)+(n-.5)*.1);p0=cl(4*v);p1=cl(4*v-1);p2=cl(4*v-2);p3=cl(4*v-3);break}
 case 8:{let h=Y[px(x-b,y-b)]-L,z=cl(.55+h*2+(n-.5)*.26);p0=D*.83;p1=cl(warm+z*.26);p2=cl(cool+z*D);p3=cl(h*3+D*.35);break}
 case 9:{let z=sin((x+y)*TAU/b),w=sin((x-y)*TAU/b);p0=cl(D*1.5);p1=z<2*D-1?1:0;p2=w<2*D-1?1:0;p3=edge>.35||D>.8&&w*z>0?1:0;break}
 case 10:{let t=D+(n-.5)*.084,k=b/100;p0=t>.13?1:0;p1=t>.15+k*.36?1:0;p2=t>.38+.35*k?1:0;p3=t>.57+.36*k?1:0;break}
 case 11:{let e=cl(edge*2);p0=.8*D;p1=e;p2=e;p3=cl(edge+(D-.62)*1.4);break}
 }
 for(let h=0;h<4;h++){
 let q=h===0?p0:h===1?p1:h===2?p2:p3;
 if(mode===4){let [co,si]=angles[h],A=(x*co+y*si)/b,B=(y*co-x*si)/b,dist=(A-Math.round(A))**2+(B-Math.round(B))**2;q=cl((q-dist*2.8)*8+.5)}
 let z=raw[h].data,col=inks[h];z[i]=col.r;z[i+1]=col.g;z[i+2]=col.b;z[i+3]=cl(q)*(.85+.14*n)*255
 }
}
g.putImageData(sheet,0,0);
plates.forEach((p,j)=>p.getContext('2d').putImageData(raw[j],0,0));
function render(){
 if(live&&env.plainType){$('plateStatus').textContent='原景';out.drawImage(base,0,0);return}
 out.drawImage(paper,0,0);
 let order=live&&env.reversePress?[3,2,1,0]:[0,1,2,3],sum=st.v[3]/25;
 if(live&&env.soloPlate>=0){order=[env.soloPlate];sum=1}
 order.forEach((j,i)=>{
 let amt=cl(sum-i);if(!amt)return;
 let X=[0,-1,1,0][j]*d,Y=[0,.44,-.33,.14][j]*d;
 out.save();out.beginPath();out.rect(0,0,W,Math.round(amt*H));out.clip();
 out.globalAlpha=mode===4?.85:.43;out.globalCompositeOperation='multiply';out.drawImage(plates[j],X,Y);
 out.globalCompositeOperation='source-over';out.globalAlpha=mode===4?.24:.76;out.drawImage(plates[j],X,Y);
 if(mode===11&&j!==3){out.globalAlpha=.38;out.drawImage(plates[j],X+b,Y-b*.35)}
 out.restore()
 });
 if(live)$('plateStatus').textContent=env.soloPlate>=0?'第'+(env.soloPlate+1)+'版のみ':order.map(j=>j+1).join(' → ')+'　'+Math.round(sum*25)+'％'
}
render();return {advance:render,touch(x){st.v[3]=Math.round(max(0,min(100,x/9)));st.controls.v3=st.v[3];pane.refresh()},release(){}}
}

