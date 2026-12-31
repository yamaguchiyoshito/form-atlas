"""Exercise the three looks through the actual preview renderer, including WebGL2.

Run npm run build first. Optional arguments are the first and last public study
numbers. The extra entry point exists only in the temporary local document.
"""
import os
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright

src = (Path(__file__).resolve().parents[1] / 'dist/FormAtlas.html').read_text()
start = int(sys.argv[1]) if len(sys.argv) > 1 else 1
end = int(sys.argv[2]) if len(sys.argv) > 2 else 1776
assert 1 <= start <= end <= 1776
hook = """
window.checkLooks=(first,last)=>{
  const cv=document.createElement('canvas');
  cv.width=150;cv.height=90;
  const g=cv.getContext('2d',{willReadFrequently:true});
  const api={create:previewScene,defaults,plugins};
  const errors=[];
  for(let n=first;n<=last;n++){
    const profile=toneProfile(n),seen=new Set();
    for(let look=0;look<3;look++){
      const tone={...profile.looks[look],look};
      galleryFrame(api,n-1,cv,0,tone);
      const data=g.getImageData(0,0,cv.width,cv.height).data;
      let hash=0,opaque=0;
      for(let p=0;p<data.length;p+=4){
        if(data[p+3])opaque++;
        hash=(Math.imul(hash,31)+(data[p]<<16)+(data[p+1]<<8)+data[p+2])|0;
      }
      if(!opaque)errors.push([n,look,'empty']);
      seen.add(hash);
    }
    if(seen.size!==3)errors.push([n,'looks coincide']);
  }
  return errors;
};
"""
with TemporaryDirectory() as tmp, sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROME_PATH'), args=[
        '--disable-accelerated-2d-canvas','--enable-unsafe-swiftshader','--use-angle=swiftshader'])
    page = browser.new_page(reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda err: errors.append(str(err)))
    page.on('console', lambda m: errors.append(m.text[:200]) if m.type == 'error' else None)
    entry = Path(tmp) / 'tone-sweep.html'
    entry.write_text(src.replace('atlasHomeView.route();','atlasHomeView.route();'+hook,1))
    page.goto(entry.as_uri())
    page.wait_for_function('!!window.checkLooks')
    if start <= 1368 and end >= 973:
        assert page.evaluate("!!document.createElement('canvas').getContext('webgl2')")
    for first in range(start, end+1, 12):
        last=min(first+11,end)
        issues=page.evaluate('([first,last])=>checkLooks(first,last)',[first,last])
        if issues:print('ISSUES', issues,flush=True)
        errors.extend(issues)
        if last%120==0 or last==end:print(last,flush=True)
    browser.close()
    assert not errors,errors[:20]
print('OK', (end-start+1)*3, 'looks')
