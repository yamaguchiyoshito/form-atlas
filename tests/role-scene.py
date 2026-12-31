"""Exercise each of the 408 scene renderers without the application bundle.

CHROME_PATH=... python3 tests/role-scene.py [first] [last]
Optionally set SCENE_ORIGINAL to an older src/groups checkout for pixel parity.
SCENE_LOOK=0, 1 or 2 selects one of the three recommended palettes.
"""
from pathlib import Path
from tempfile import TemporaryDirectory
import os
import re
import sys
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
FIRST = int(sys.argv[1]) if len(sys.argv) > 1 else 1369
LAST = int(sys.argv[2]) if len(sys.argv) > 2 else 1776
assert 1369 <= FIRST <= LAST <= 1776
parts = [
    'phenomena/kit','phenomena/time','phenomena/order','phenomena/physics',
    'phenomena/perception','phenomena/emergence','world/kit','world/dimension',
    'world/observer','world/chronology','world/missing','world/causal',
    'city/kit','city/district','city/air','city/below','city/paradox',
    'material/kit','material/liquid','material/phase','material/rays',
    'curved/geometry','curved/hyperbolic','curved/sphere','adaptive/kit',
    'adaptive/rules','adaptive/pairs'
]
def source(path):
    return re.sub(r'^(?:import .*|export )', '', path.read_text(), flags=re.M)
def group_source(root):
    modules = '\n'.join(source(root / (part+'.js')) for part in parts)
    return '(()=>{\n' + modules + '''
    return [...timeStudies,...orderStudies,...physicsStudies,...visionStudies,
      ...emergenceStudies,...dimensionWorlds,...observerWorlds,...chronologyWorlds,
      ...missingWorlds,...causalWorlds,districts,airways,belowCity,paradoxCity,
      liquidStudies,phaseStudies,rayStudies,discStudies,sphereStudies,ruleStudies,
      pairStudies].flatMap(g=>g.studies);
    })()'''
look = int(os.getenv('SCENE_LOOK','-1'))
assert look in (-1,0,1,2)
code = 'const look=' + str(look) + ';\n'
for module in ['palettes','measurements','tone-profiles','tone-render','role-scene']:
    code += source(ROOT / 'src' / (module+'.js'))+'\n'
code += '\nconst scenes=' + group_source(ROOT/'src/groups') + ';'
baseline = os.environ.get('SCENE_ORIGINAL')
code += '\nconst prev=' + (group_source(Path(baseline)) if baseline else 'null') + ';'
code += r"""
const canvas=document.createElement('canvas');
canvas.width=900;canvas.height=540;
const g=canvas.getContext('2d',{willReadFrequently:true});
function checkScene(n){
 const labels=sceneRoles(n),s=scenes[n-1369],issues=[],changes=labels.map(()=>0);
 if(labels.length<2||labels.length>5||new Set(labels).size!==labels.length)throw Error(n+' labels '+labels);
 const art=look<0?null:sceneInk(toneProfile(n).looks[look]);
 function draw(study,frame,roles){
   g.clearRect(0,0,900,540);g.save();g.lineCap='round';
   study.draw({ctx:g,d3,roles,frame,seed:42,values:s.params.map(a=>a[1]),
     art,palette:art?.palette??palettes[s.color]});
   g.restore();
   return new Uint32Array(g.getImageData(0,0,900,540).data.buffer);
 }
 for(const frame of [0,45,120]){
   const base=draw(s,frame);
   function diff(pixels){
     let delta=0;
     for(let i=0;i<pixels.length;i++)if(pixels[i]!==base[i])delta++;
     return delta;
   }
   if(prev&&diff(draw(prev[n-1369],frame)))issues.push([n,frame,'default changed']);
   const images=new Set();
   for(let slot=0;slot<labels.length;slot++){
     const roles=labels.map((_,i)=>i===slot?'#ff00ff':null);
     const pixels=draw(s,frame,roles);
     let delta=0,signature=0;
     const mirror=n===1572&&slot===4,exit=(n===1753||n===1754)&&slot===3;
     const comparison=n>=1393&&n<=1416&&slot>0,globe=n>=1741&&n<=1752&&slot===0;
     const horizon=mirror?900*(270+38+s.params[1][1]):0;
     let outside=0;
     for(let i=0;i<pixels.length;i++)if(pixels[i]!==base[i]){
       delta++;
       // Check isolation of a clipped reflection, the exit markers, the
       // two shared comparison panels, and the surface of the globe.
       if(mirror&&i<horizon||exit&&i%900<836||
          comparison&&(slot===3?i%900<607:i%900>=607)||
          globe&&Math.hypot(i%900-(n===1752?217:450),Math.floor(i/900)-270)>(n===1752?191:227))outside++;
       signature=(Math.imul(signature,31)+pixels[i]+i)|0;
     }
     if(outside)issues.push([n,frame,slot,labels[slot],outside+" pixels outside target"]);
     if(!delta)issues.push([n,frame,slot,labels[slot],'no change']);
     changes[slot]+=delta;
     if(delta&&images.has(signature))issues.push([n,frame,slot,labels[slot],'duplicate result']);
     images.add(signature);
   }
 }
 return {n,issues,changes};
}
"""
with sync_playwright() as pw, TemporaryDirectory() as tmp:
    html=Path(tmp)/'test.html'
    html.write_text('<!doctype html><meta charset="UTF-8"><script>'+
        (ROOT/'vendor/d3.min.js').read_text()+'</script><script>'+code+'</script>')
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME_PATH'),args=['--disable-accelerated-2d-canvas'])
    p=browser.new_page()
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.goto(html.as_uri())
    assert not errors,errors
    tested=0
    findings=[]
    for n in range(FIRST,LAST+1):
        r=p.evaluate('n=>checkScene(n)', n)
        tested+=len(r['changes'])
        if r['issues']:print(r,flush=True)
        if r['issues']:findings.append(r)
        if n%48==0:print('Checked',n,flush=True)
    print('Checked',LAST-FIRST+1,'studies',tested,'roles at 3 frames')
    browser.close()
    assert not errors and not findings, (errors,findings)
