// Six studies assign colors to specific objects. 408 scenes use the shared
// material ramp. Other renderers map their source luminance to five stops.
const toneChannels=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
const toneLuma=([r,g,b])=>r*.2126+g*.7152+b*.0722;
function adjustedStops({colors,light,sat}){
  return colors.map(hex=>{
    const values=toneChannels(hex),mean=toneLuma(values);
    return values.map(value=>{
      const x=mean+(value-mean)*sat/100;
      const y=light<0?x*(1+light/100):x+(255-x)*light/100;
      return Math.round(Math.min(255,Math.max(0,y)));
    });
  });
}

export function objectInk(tone){
  const [bg,...palette]=adjustedStops(tone).map(rgb=>'#'+rgb.map(x=>x.toString(16).padStart(2,'0')).join(''));
  const paper=toneLuma(toneChannels(tone.colors[0]))>128;
  return {bg,paper,palette,t:tone.focus/100,density:.055+tone.focus*.008};
}

// A bounded cache covers scrubbing across colors. Keep the luminance curve
// increasing even at the limits so that measurements retain their ordering.
const toneMaps=new Map();
export function toneTable(tone){
  const {colors,focus,light,sat}=tone;
  const key=colors.join('')+'|'+focus+'|'+light+'|'+sat;
  if(toneMaps.has(key))return toneMaps.get(key);
  const stops=adjustedStops(tone),lut=new Uint8ClampedArray(768);
  const contrast=(focus-50)/50;
  for(let i=0;i<256;i++){
    const u=i/255;
    const x=contrast<0?(u-.5)*(1+.52*contrast)+.5:u+contrast*.95*u*(1-u)*(2*u-1);
    const level=4*x,j=Math.min(3,Math.floor(level));
    for(let channel=0;channel<3;channel++){
      lut[i*3+channel]=stops[j][channel]+(level-j)*(stops[j+1][channel]-stops[j][channel]);
    }
  }
  if(toneMaps.size>=40)toneMaps.delete(toneMaps.keys().next().value);
  toneMaps.set(key,lut);
  return lut;
}
export function paintTone(raw,target,tone,from=0,to=raw.canvas.width){
  const w=raw.canvas.width,h=raw.canvas.height;
  const pixels=raw.getImageData(0,0,w,h),bytes=pixels.data,lut=toneTable(tone);
  for(let y=0;y<h;y++){
    const end=(y*w+to)*4;
    for(let j=(y*w+from)*4;j<end;j+=4){
      const pos=((54*bytes[j]+183*bytes[j+1]+19*bytes[j+2])>>8)*3;
      bytes[j]=lut[pos];bytes[j+1]=lut[pos+1];bytes[j+2]=lut[pos+2];
    }
  }
  target.putImageData(pixels,0,0);
}

// For the 408 studies built on the shared scene kit, color the ground,
// materials, guide strokes and light before antialiasing/compositing.
export function sceneInk(tone){
  const table=toneTable(tone);
  const ramp=u=>{
    const i=3*Math.round(255*u);
    return 'rgb('+table[i]+','+table[i+1]+','+table[i+2]+')';
  };
  return {bg:ramp(0),ink:ramp(1),palette:[.25,.5,.75,.94].map(ramp),ramp};
}
