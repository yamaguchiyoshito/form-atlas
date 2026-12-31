"""Regression checks for the 510 Canvas studies with per-object colors.

CHROME_PATH=... CANVAS_BASE=HEAD python3 tests/role-canvas.py [first] [last]
CANVAS_BASE is the revision to compare against. Use a pre-change revision to
verify that migrated drawings are pixel-identical before any color is set.
"""
import os
from pathlib import Path
import re
from subprocess import check_output
import sys
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
first = int(sys.argv[1]) if len(sys.argv)>1 else 457
last = int(sys.argv[2]) if len(sys.argv)>2 else 972
assert 457 <= first <= last <= 972
pilots = {505,680,733,757,817,834}
base = check_output(['git','rev-parse','--verify',os.getenv('CANVAS_BASE','HEAD')+'^{commit}'],cwd=root).decode().strip()
width = int(os.getenv('CANVAS_WIDTH','900'))
assert width >= 300 and width%5 == 0

def read(name,ref=None):
    path='src/'+name+'.js'
    if ref:
        return check_output(['git','show',ref+':'+path],cwd=root).decode()
    return (root/path).read_text()

def module(name,ref=None):
    return re.sub(r'^export ','',read(name,ref),flags=re.M)

def studies(ref=None):
    groups=read('extensions',ref).split('export const extensions = [')[1].split('...webglGroups')[0]
    names=[name.strip() for name in groups.split(',') if name.strip()]
    assert len(names)==43
    code='\n'.join(module('groups/'+name.removeprefix('study_'),ref) for name in names)
    return '(()=>{\n'+code+'\nreturn ['+groups+'].flatMap(g=>g.studies)})()'

script=module('role-canvas')+'\n'+module('palettes')+'\n'
script+='const oldPalettes=(()=>{\n'+module('palettes',base)+'\nreturn palettes})()\n'
script+='const oldStudies='+studies(base)+';\nconst newStudies='+studies()+';\n'
script+='const width='+str(width)+';\n'
script+="""
const height=width*3/5,canvas=document.createElement('canvas');
canvas.width=width;canvas.height=height;
const ctx=canvas.getContext('2d',{willReadFrequently:true});
function checkCanvas(n){
  const i=n-457,labels=canvasRoles(n),s=newStudies[i],old=oldStudies[i];
  if(labels.length<2||labels.length>5||new Set(labels).size!==labels.length)throw Error(n+' labels '+labels);
  if(old.name!==s.name)throw Error(n+' moved');
  function draw(study,frame,roles){
    ctx.clearRect(0,0,width,height);
    ctx.save();ctx.scale(width/900,width/900);ctx.lineCap='round';
    try{
      study.draw({ctx,d3,width:900,height:540,seed:42,frame,
        values:study.params.map(a=>a[1]),palette:(study===old?oldPalettes:palettes)[study.color],
        roles,pickInk:canvasPicker(n,roles)});
    }finally{ctx.restore()}
    return new Uint32Array(ctx.getImageData(0,0,width,height).data.buffer);
  }
  function different(a,b){
    for(let i=0;i<a.length;i++)if(a[i]!==b[i])return true;
    return false;
  }
  const failures=[],seen=labels.map(()=>null);
  for(const frame of [0,45,120]){
    if(different(draw(s,frame),draw(old,frame)))failures.push(['default changed',frame]);
    labels.forEach((label,slot)=>{
      if(seen[slot]!==null)return;
      const color=ink=>draw(s,frame,labels.map((_,j)=>j===slot?ink:null));
      if(different(color('#ff00ff'),color('#00ff00')))seen[slot]=frame;
    });
  }
  labels.forEach((label,i)=>{if(seen[i]===null)failures.push(['unchanged',i,label])});
  return {n,label:s.label,failures,seen};
}
"""
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME_PATH'),args=['--disable-accelerated-2d-canvas'])
    page=browser.new_page()
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.add_script_tag(path=root/'vendor/d3.min.js')
    page.add_script_tag(content=script)
    assert not errors,errors
    print('Canvas baseline', base, 'size',width,'x',width*3//5,flush=True)
    counts={0:0,45:0,120:0,None:0}
    failures=[]
    studies_count=0
    for n in range(first,last+1):
        if n in pilots:
            assert page.evaluate('n=>canvasRoles(n).length',n)==0,n
            continue
        result=page.evaluate('n=>checkCanvas(n)',n)
        studies_count+=1
        for frame in result['seen']:
            counts[frame]+=1
        if result['failures']:
            print(result,flush=True)
            failures.extend(result['failures'])
        if n%48==0:print('Checked',n,flush=True)
    print(studies_count,'studies,',sum(counts.values()),'roles, first visible frames',counts)
    browser.close()
    assert not errors and not failures,(errors,failures)
