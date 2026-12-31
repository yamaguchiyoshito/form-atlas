export function darkroom(id,st,out,env){
 const rc=st.roles??[],paper=rc[0]&&d3.rgb(rc[0]),grain=rc[1]&&d3.rgb(rc[1]);
 const {layer,cinema,ctx,pane,palettes,$,W,H,TAU}=env;
 const {sin,cos,sqrt,floor,abs,min,max,exp}=Math;
 const [a,b,d]=st.v,mode=id-348,live=out===ctx,base=layer(),work=layer(),g=work.getContext('2d'),power=d/100;
 cinema(264,{...st,v:[a,0,0,50]},base.getContext('2d'));
 const src=base.getContext('2d').getImageData(0,0,W,H).data,im=g.createImageData(W,H),z=im.data,cl=x=>min(1,max(0,x)),mix=(x,y,k)=>x+(y-x)*k;
 let seed=st.seed*445+13,drag=null,second;
 function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 if(mode===10){let f=layer();cinema(264,{...st,v:[b,66,0,92]},f.getContext('2d'));second=f.getContext('2d').getImageData(0,0,W,H).data}
 const hist=[new Uint32Array(128),new Uint32Array(128)],fog=new Float32Array(W);
 if(mode===9)for(let n=0;n<17;n++)fog[floor(W*rnd())]=(rnd()-.4)*80;
 const tone=(x,c)=>cl(.5+(x-.5)*c),screen=(p,q)=>1-(1-p)*(1-q);
 for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i+=4){
 let r=src[i]/255,u=src[i+1]/255,f=src[i+2]/255,L=.2126*r+.7152*u+.0722*f,m=L,R=r,G=u,B=f;
 let rand=rnd()+rnd()+rnd()-1.5;
 switch(mode){
 case 0:
 m=tone(L,b/100);m=.025+.95*(.48*m+.52*m*m*(3-2*m))+rand*.024;R=m;G=m;B=m*1.015;break;
 case 1:
 R=.09+.91*(1-r)**(b/100);G=.08+.73*(1-u)**(b/100);B=.06+.59*(1-f)**(b/100);break;
 case 2:
 m=tone(L,1.18)**.85;R=.15+.85*m;G=.08+.87*m;B=.035+.8*m**(1+b/130);break;
 case 3:{
 let q=cl((L-b/100)*3+.5);R=mix(.09+.54*L,.34+.8*L,q);G=mix(.14+.88*L,.055+.92*L,q);B=mix(.27+.81*L,.025+.64*L,q);break}
 case 4:
 m=cl(.47+1.32*(r-f)+.74*(L-.4));m=tone(m,b/100);R=m;G=m*.98;B=m*.96+.02;break;
 case 5:{
 let p=b/100;m=L<p?L/p:1-(L-p)/(1-p);R=m*.87;G=m*.96;B=m+.035;break}
 case 6:
 m=tone(L,b/100);R=.42*r+.58*m;G=.42*u+.58*m;B=.42*f+.58*m;R=tone(R,1.28);G=tone(G,1.28);B=tone(B,1.28);break;
 case 7:{
 let k=b/100;R=tone(r**(.95-.44*k),1+.55*k);G=tone(u**(1+.35*k),1+.35*k);B=.16*k+(.99-.36*k)*f**(1+.85*k);break}
 case 8:{
 let X=(x-450)/450,Y=(y-270)/270,rad=(X*X+Y*Y)*.5;
 m=Math.pow(2,(.34-rad)*b/32);R=r*m;G=u*m;B=f*m;break}
 case 9:{
 let q=rand*b*.0036*(.33+1.65*Math.sqrt(L*(1-L)))+fog[x]/255*(.38+.62*rnd());if(rnd()>.998)q+=.44;R=r*.69+.31*L+q;G=u*.69+.31*L+q;B=f*.69+.31*L+q;break}
 case 10:R=screen(r*.84,second[i]/320);G=screen(u*.84,second[i+1]/320);B=screen(f*.84,second[i+2]/320);break;
 case 11:{
 let ev=(floor(x*7/W)-3)*b/10;m=Math.pow(2,ev/2.2);R=r*m;G=u*m;B=f*m;break}
 }
 if(paper||grain){
  // The development curve and scratches determine exposure before tinting.
  const v=cl(.2126*R+.7152*G+.0722*B);
  const tint=(u,k)=>(paper?v*paper[k]/255:v*u)+(grain?(1-v)*grain[k]/255:(1-v)*u);
  R=tint(R,'r');G=tint(G,'g');B=tint(B,'b');
 }
 z[i]=mix(src[i],255*cl(R),power);z[i+1]=mix(src[i+1],255*cl(G),power);z[i+2]=mix(src[i+2],255*cl(B),power);z[i+3]=255
 }
 g.putImageData(im,0,0);
 if(live){
 for(let j=0;j<2;j++){let p=j?z:src;for(let i=0;i<p.length;i+=4)hist[j][min(127,floor((.2126*p[i]+.7152*p[i+1]+.0722*p[i+2])/2))]++}
 let peak=Math.sqrt(max(...hist[0],...hist[1]));
 hist.forEach((arr,j)=>{let path='M0 60';arr.forEach((n,i)=>{let y=60-56*Math.sqrt(n)/peak;path+=' L'+i*4+' '+y+' h4'});$('hist'+j).setAttribute('d',path+' V60 Z')});
 const percent=arr=>(100*arr.slice(0,16).reduce((x,y)=>x+y,0)/(W*H)).toFixed(1)+'%';
 $('darkPct').textContent=percent(hist[0])+' → '+percent(hist[1]);$('lightPct').textContent=percent(hist[0].slice(112))+' → '+percent(hist[1].slice(112));
 $('evGuide').hidden=mode!==11;
 if(mode===11)$('evGuide').innerHTML=d3.range(-3,4).map(i=>'<span>'+(i>0?'+':'')+(i*b/10).toFixed(1)+'</span>').join('')
 }
 function show(){
 let w=Math.round(W*st.v[3]/100);
 out.drawImage(base,0,0);
 if(!(live&&env.plainType)&&w){out.drawImage(work,0,0,w,H,0,0,w,H);if(w<W){out.fillStyle='#ffffffc9';out.fillRect(w-1,0,2,H)}}
 if(live&&env.inspectCloth&&drag){let [x,y]=drag;out.save();out.beginPath();out.arc(x,y,103,0,TAU);out.strokeStyle='#151e31';out.lineWidth=9;out.stroke();out.strokeStyle='#fffce6';out.lineWidth=4;out.stroke();out.clip();out.imageSmoothingEnabled=false;out.drawImage(out.canvas,x-4*x,y-4*y,W*4,H*4);out.restore()}
 }
 show();return {advance:show,touch(x,y){if(env.inspectCloth){drag=[x,y];return}st.v[3]=max(0,min(100,Math.round(x/9)));st.controls.v3=st.v[3];pane.refresh()},release(){drag=null;show()}}
}

