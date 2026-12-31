// Scenes share only drawing primitives. Every study receives its own clock and seed.
export function phenomenonGroup(title, prefix, rows, render, controls, tip) {
  if(rows.length!==12)throw Error(title);
  return {title,studies:rows.map(([label,description,custom],id)=>({
    name:prefix+' '+String(id+1).padStart(2,'0'),label,description,
    tip:typeof tip==='function'?tip(id):tip,animated:true,nativePalette:true,
    release:'phenomena-1500',color:[10,19,6,2,4,15,23,1,12,17,14,10][id],
    params:[...(custom||controls),['速度％',100,10,200]],
    draw:scene=>render(id,phenomenonKit(scene,prefix))
  }))};
}
function phenomenonKit(scene,prefix){
  const {ctx:g,frame,palette:C,values,seed,d3,art}=scene;
  const [a,b,c,d]=C,[u,v,speed]=values,t=frame*speed/3000,T=Math.PI*2;
  const bg=art?.bg??'#070b17',paper=art?.ink??'#fff6da',frac=x=>x-Math.floor(x);
  const rand=i=>frac(Math.sin(i*137.73+seed*.931)*43758.545);
  const clamp=x=>Math.max(0,Math.min(1,x));
  const ramp=art?.ramp??d3.interpolateRgbBasis([bg,...C,paper]);
  const colors=Array.from({length:128},(_,i)=>ramp(i/127)),tone=x=>colors[Math.round(127*clamp(x))];
  // Role zero is the ground. Keep the unmodified palette available for
  // cut-outs and for other objects that happen to share a default color.
  const role=(slot,original)=>scene.roles?.[slot]??original;
  const shades=[];
  // On pale paper, avoid adding an edited light ray to a nearly white
  // background. Other rays retain their original blend.
  let customInks;
  function additiveLight(){
    g.globalCompositeOperation='lighter';
    if(!scene.roles?.some(Boolean))return;
    const {r,g:green,b}=d3.rgb(role(0,bg));
    if(.213*r+.715*green+.072*b>160){
      if(scene.roles[0])g.globalCompositeOperation='source-over';
      else customInks=new Set(scene.roles);
    }
  }
  function lightBlend(k){
    g.globalCompositeOperation=customInks.has(k)?'source-over':'lighter';
  }
  // Preserve within-object variation, e.g. the changing light in a window.
  // Each gradient is calculated only when that object's color is customized.
  function shade(slot,q){
    const color=scene.roles?.[slot];
    if(!color)return tone(q);
    if(!shades[slot]){
      const rgb=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16));
      shades[slot]=Array.from({length:128},(_,j)=>{
        const f=(j/127-.5)*.78;
        return 'rgb('+rgb.map(x=>Math.round(x+f*(f<0?x:255-x))).join(',')+')';
      });
    }
    const ink=shades[slot][Math.round(127*clamp(q))];
    if(customInks)customInks.add(ink);
    return ink;
  }
  const band=(first,q,split=.5)=>shade(q<split?first:first+1,q);
  const blendColors=(low,high)=>d3.interpolateRgb(low,high);
  function gradient(low,high,size=128){
    const pair=blendColors(low,high);
    return Array.from({length:size},(_,j)=>pair(j/(size-1)));
  }
  function fill(k,o=1){if(customInks)lightBlend(k);g.fillStyle=k;g.globalAlpha=clamp(o);g.fill()}
  function pen(k,w=1,o=1){if(customInks)lightBlend(k);g.strokeStyle=k;g.lineWidth=w;g.globalAlpha=clamp(o);g.stroke()}
  function box(x,y,w,h,k,o=1){g.fillStyle=k;g.globalAlpha=clamp(o);g.fillRect(x,y,w,h)}
  function dot(x,y,r,k=d,o=1,h=r,p=0){g.beginPath();g.ellipse(x,y,r,h,p,0,T);fill(k,o)}
  function ring(x,y,r,k=c,w=2,o=1){g.beginPath();g.arc(x,y,r,0,T);pen(k,w,o)}
  function line(x,y,X,Y,k=c,w=2,o=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);pen(k,w,o)}
  function path(n,fn,k=c,w=2,o=1){g.beginPath();for(let i=0;i<=n;i++)g.lineTo(...fn(i/n));pen(k,w,o)}
  function poly(P,k,o=1){g.beginPath();for(const p of P)g.lineTo(...p);g.closePath();fill(k,o)}
  function at(x,y,p,fn){g.save();g.translate(x,y);g.rotate(p);fn();g.restore()}
  function polar(r,p){return [r*Math.cos(p),r*Math.sin(p)]}
  g.translate(450,270);g.lineCap='round';g.lineJoin='round';box(-450,-270,900,540,prefix==='Globe'?bg:role(0,bg));
  return {role,shade,band,gradient,blendColors,additiveLight,g,C,a,b,c,d,u,v,t,T,seed,values,bg,paper,frac,rand,clamp,tone,colors,fill,pen,box,dot,ring,line,path,poly,at,polar};
}
