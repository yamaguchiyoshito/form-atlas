// GIF89a. Share one median-cut palette across the loop to avoid palette flicker.
function colorKey(r,g,b) {
  return ((r>>3)<<10) | ((g>>3)<<5) | (b>>3);
}

function paletteFor(frames) {
  const hist = new Uint32Array(32768);
  for (const frame of frames) for (let i=0;i<frame.length;i+=4) {
    hist[colorKey(frame[i],frame[i+1],frame[i+2])]++;
  }
  const channel = (key,shift) => ((key>>shift)&31)*8+4;
  function box(keys) {
    let weight=0, span=-1, axis=0;
    for (const key of keys) weight+=hist[key];
    for (const shift of [5,10,0]) {
      let lo=255, hi=0;
      for (const key of keys) {
        const v=channel(key,shift);
        lo=Math.min(lo,v); hi=Math.max(hi,v);
      }
      if (hi-lo>span) { span=hi-lo; axis=shift; }
    }
    return {keys,weight,axis,score:span*Math.sqrt(weight)};
  }
  const boxes=[box(Array.from(hist.keys()).filter(k=>hist[k]))];
  while (boxes.length<256) {
    const target=boxes.reduce((a,b)=>a.score>b.score?a:b);
    if (!target.score) break;
    const {keys,weight,axis}=target;
    keys.sort((a,b)=>channel(a,axis)-channel(b,axis));
    let split=0, sum=0;
    while (split<keys.length-1 && sum<weight/2) sum+=hist[keys[split++]];
    boxes.splice(boxes.indexOf(target),1,box(keys.slice(0,split)),box(keys.slice(split)));
  }
  const colors=new Uint8Array(768), lookup=new Uint8Array(32768);
  boxes.forEach(({keys,weight},index)=>{
    for (const key of keys) lookup[key]=index;
    [10,5,0].forEach((shift,c)=>{
      colors[index*3+c]=Math.round(keys.reduce((n,key)=>n+hist[key]*channel(key,shift),0)/weight);
    });
  });
  return {colors,lookup};
}

function lzw(data,lookup) {
  const bytes=[], dict=new Map();
  let width=9, next=258, bits=0, bucket=0;
  function emit(code) {
    bucket|=code<<bits;
    bits+=width;
    while(bits>=8){bytes.push(bucket&255);bucket>>>=8;bits-=8}
  }
  const pixel=i=>lookup[colorKey(data[i],data[i+1],data[i+2])];
  emit(256);
  let prefix=pixel(0);
  for(let i=4;i<data.length;i+=4) {
    const suffix=pixel(i), key=prefix*256+suffix, match=dict.get(key);
    if(match!==undefined){prefix=match;continue}
    emit(prefix);
    if(next<4096){
      if(next===(1<<width)) width++;
      dict.set(key,next++);
    }else{
      emit(256);dict.clear();width=9;next=258;
    }
    prefix=suffix;
  }
  emit(prefix);
  if(next===(1<<width)&&width<12) width++;
  emit(257);
  if(bits) bytes.push(bucket&255);
  const out=[8];
  for(let i=0;i<bytes.length;i+=255){
    const block=bytes.slice(i,i+255);
    out.push(block.length,...block);
  }
  out.push(0);
  return Uint8Array.from(out);
}

export async function loopGif(width,height,frames,progress=async()=>{}) {
  const {colors,lookup}=paletteFor(frames);
  const word=n=>[n&255,n>>8], dims=[...word(width),...word(height)];
  const parts=['GIF89a',new Uint8Array([...dims,247,0,0]),colors,
    new Uint8Array([33,255,11]),'NETSCAPE2.0',new Uint8Array([3,1,0,0,0])];
  const header=new Uint8Array([33,249,4,4,10,0,0,0,44,0,0,0,0,...dims,0]);
  const packets=[];
  for(const frame of frames){
    packets.push(lzw(frame,lookup));
    await progress(packets.length/frames.length);
  }
  // Exclude both endpoints on the return leg. No pause or jump at the seam.
  for(const packet of [...packets,...packets.slice(1,-1).reverse()]) parts.push(header,packet);
  return new Blob([...parts,new Uint8Array([59])],{type:'image/gif'});
}
