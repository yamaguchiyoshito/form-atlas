"""Run after npm run build. Render only the local catalog in a temporary browser
profile. Record compact numerical observations, never images or user inputs."""
from pathlib import Path
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright
import os,json,sys
ROOT=Path(__file__).resolve().parents[1]
if len(sys.argv) not in (1,4):raise SystemExit('Usage: measure-gallery.py [start end output.json]')
start=int(sys.argv[1]) if len(sys.argv)>1 else 1
end=int(sys.argv[2]) if len(sys.argv)>2 else None
out=Path(sys.argv[3]) if len(sys.argv)>3 else ROOT/'src/measurements.js'
html=(ROOT/'dist/FormAtlas.html').read_text()
source=(ROOT/'src/preview.js').read_text().replace('export function','function')
code=r"""
window.measureLocal=()=>{
  const api={create,defaults,plugins};
  const dst=document.createElement('canvas');dst.width=150;dst.height=90;
  const g=dst.getContext('2d',{willReadFrequently:true});
  const frame=document.createElement('canvas');frame.width=360;frame.height=216;frame.getContext('2d',{willReadFrequently:true});
  function pixels(){g.drawImage(frame,0,0,150,90);return g.getImageData(0,0,150,90).data}
  function measure(i){
    const item=plugins.get(i);
    const live=item?item.animated:i<84||i>=96&&i<120||i>=144&&i<168;
    const advance=galleryFrame(api,i,frame);
    const a=pixels();
    if(live){
      if(item)galleryFrame(api,i,frame,12);
      else for(let j=0;j<8;j++)advance();
    }
    const b=live?pixels():a,N=13500;
    const gray=new Float32Array(N);
    const hist=new Array(8).fill(0),mass=new Array(15).fill(0),angle=new Array(6).fill(0);
    let l=0,s=0,move=0,sat=0,col=0,max=0,energy=0,mirror=0,edge=0;
    for(let j=0;j<N;j++){
      const k=4*j,r=a[k],g=a[k+1],v=a[k+2];
      const y=.25*r+.65*g+.1*v;
      gray[j]=y;l+=y;s+=y*y;max=Math.max(max,y);
      move+=Math.abs(r-b[k])+Math.abs(g-b[k+1])+Math.abs(v-b[k+2]);
      const hi=Math.max(r,g,v),ch=hi-Math.min(r,g,v);
      if(ch>12&&hi>36){
        const hue=((hi===r?(g-v)/ch:hi===g?2+(v-r)/ch:4+(r-g)/ch)+6)%6;
        hist[Math.round(hue*8/6)%8]+=ch;
        sat+=ch;col+=hi;
      }
    }
    for(let y=1;y<89;y++)for(let x=1;x<149;x++){
      const j=y*150+x,dx=gray[j+1]-gray[j-1],dy=gray[j+150]-gray[j-150];
      const d=Math.hypot(dx,dy);
      if(d>=14)edge++;
      mirror+=Math.abs(gray[j]-gray[y*150+149-x]);
      angle[(Math.round(Math.atan2(dy,dx)*6/Math.PI)+6)%6]+=d;
      mass[Math.floor(y/30)*5+Math.floor(x/30)]+=d;
      energy+=d;
    }
    const mean=l/N,sd=Math.sqrt(Math.max(0,s/N-mean*mean));
    const scale=(x,total)=>255*x/(total||1);
    return [mean,sd,max,edge/N*255,move/N/3*4,mirror/N,energy/N,sat/N,scale(sat,col),
        ...hist.map(x=>scale(x,sat)),...mass.map(x=>scale(x,energy)),...angle.map(x=>scale(x,energy))]
      .map(v=>Math.max(0,Math.min(255,Math.round(v))));
  }
  if(!document.createElement('canvas').getContext('webgl2'))throw Error('WebGL2 unavailable');
  window.rowForGallery=measure;
  return data.length;
};
"""
# Instrument only a temporary build, never the deployed entry point.
insert='atlasHomeView.route();'
assert insert in html
html=html.replace(insert,insert+'\n'+source+'\n'+code,1)
with TemporaryDirectory() as tmp,sync_playwright() as pw:
    here=Path(tmp)/'measure.html'
    here.write_text(html)
    browser=pw.chromium.launch(executable_path=os.getenv("CHROME_PATH"),args=['--disable-accelerated-2d-canvas','--enable-unsafe-swiftshader','--use-angle=swiftshader'])
    page=browser.new_page(reduced_motion='reduce')
    errors=[]
    page.on('pageerror',lambda err: (print(str(err)[:180],flush=True),errors.append(str(err))))
    page.on('console',lambda msg: errors.append(msg.text[:240]) if msg.type=='error' else None)
    page.goto(here.as_uri())
    page.wait_for_function('!!window.measureLocal')
    size=page.evaluate('measureLocal()')
    rows=[]
    for n in range(start,(end or size)+1):
        try:
            row=page.evaluate('i=>rowForGallery(i)',n-1)
            if row[2]<20: print('dark',n,row[:9],flush=True)
            rows.append(row)
        except Exception as err:
            print(n,err,flush=True)
            raise
        if n%25==0 or n==start: print(n,flush=True)
    browser.close()
    if errors:raise RuntimeError(errors[:4])
    if start==1 and end is None:
        out.write_text('// Generated with tools/measure-gallery.py. Each line is one study, in public number order.\nexport const galleryData=[\n'+''.join(json.dumps(r,separators=(',',':'))+',\n' for r in rows)+'];\n')
    else: out.write_text(json.dumps(rows))
