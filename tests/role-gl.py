"""Measure each independent GLSL control, with a second time for occlusion."""
import os
from pathlib import Path
import re
from playwright.sync_api import sync_playwright

src=Path(__file__).resolve().parents[1]/'src'
files=[*sorted((src/'groups').glob('webgl-studies*.js')),
       src/'role-gl.js',src/'renderers/webgl-atlas.js',src/'groups/webgl.js',src/'palettes.js']
script='\n'.join(re.sub(r'^import .*?;$|^export ','',f.read_text(),flags=re.M) for f in files)
script+="""
const items=webglGroups.flatMap(g=>g.studies);
const cvs=document.createElement('canvas'),ctx=cvs.getContext('2d',{willReadFrequently:true});
function audit(n){
  const s=items[n-973],labels=glRoles(n),palette=palettes[s.color],values=s.params.map(x=>x[1]);
  const width=250,height=150;
  cvs.width=width;cvs.height=height;
  const draw=(frame,roles)=>{
    s.draw({ctx,width,height,frame,values,palette,seed:42,roles});
    return ctx.getImageData(0,0,width,height).data;
  };
  const changed=labels.map((_,i)=>{
    const color=c=>labels.map((_,j)=>j===i?c:null);
    for(const frame of [78,0,15]){
      const a=draw(frame,color('#fd138c')),b=draw(frame,color('#17daca'));
      let count=0;
      for(let p=0;p<a.length;p+=4){
        const diff=Math.max(Math.abs(a[p]-b[p]),Math.abs(a[p+1]-b[p+1]),Math.abs(a[p+2]-b[p+2]));
        if(diff<=3)continue;
        count++;
        const x=p/4%width+.5,y=Math.floor(p/4/width)+.5;
        if(n===1045&&frame===78&&((i===1&&x>width*.5)||(i===2&&x<width*.5)))throw Error('particle spill');
        if(n===1021&&i>0&&Math.hypot(x-width*.5,y-height*.5)>values[1]*height*.5)throw Error('sphere spill');
      }
      if(count)return count;
    }
    return 0;
  });
  return {labels,changed,failed:atlasFailed.size,error:atlasGpu.getError()};
}
"""
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME_PATH'),args=[
        '--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-accelerated-2d-canvas'])
    page=browser.new_page()
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('console',lambda m:errors.append(m.text[:400]) if m.type=='error' else None)
    page.add_script_tag(content=script)
    count=0
    for n in range(973,1369):
        result=page.evaluate('n=>audit(n)',n)
        assert 2<=len(result['labels'])<=5 and len(set(result['labels']))==len(result['labels']),n
        assert not errors and not result['failed'] and not result['error'],(n,errors,result)
        assert min(result['changed'])>0,(n,result)
        count+=len(result['labels'])
    browser.close()
    print('OK 396 WebGL2 studies,',count,'individual role controls')
