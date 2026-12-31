"""Run after npm run build. Requires Playwright and Chromium.

CHROME_PATH=... python3 tests/role-early.py [first] [last]
Set EARLY_ORIGINAL to a previous standalone FormAtlas.html for comparison.
"""
import os
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
first = int(sys.argv[1]) if len(sys.argv) > 1 else 1
last = int(sys.argv[2]) if len(sys.argv) > 2 else 456
assert 1 <= first <= last <= 456

# Expose the production renderer only in temporary copies of the standalone file.
hook = """
window.checkEarly=(n,original)=>{
 const id=n-1,st=defaults(id),out=layer().getContext('2d',{willReadFrequently:true});
 out.lineCap='round';
 const pixels=()=>out.getImageData(0,0,W,H).data;
 const draw=()=>{
   out.clearRect(0,0,W,H);
   return colorRender(id,st,out,false,evolves(id));
 };
 const view=draw(),plain=pixels();
 let hash=0;
 for(const value of plain)hash=(Math.imul(hash,31)+value)|0;
 if(original)return {hash};
 const labels=roleLabels(n);
 if(labels.length<2||labels.length>5||new Set(labels).size!==labels.length)throw Error('labels '+n);
 for(let i=0;i<labels.length;i++){
   st.roles=labels.map((_,index)=>index===i?'#f400c1':null);
   if(evolves(id))view.repaint();else draw();
   let edited=pixels(),changed=0;
   for(let j=0;j<plain.length;j+=4){
     const d=Math.abs(edited[j]-plain[j])+Math.abs(edited[j+1]-plain[j+1])+Math.abs(edited[j+2]-plain[j+2]);
     if(d>12)changed++;
   }
   if(changed<2)throw Error('no visible change in '+n+' / '+labels[i]);
 }
 if(evolves(id)){
   delete st.roles;view.repaint();
   if(pixels().some((x,i)=>x!==plain[i]))throw Error('lost simulation frame '+n);
 }
 return {hash,count:labels.length};
};
"""


def load(browser, folder, name, bundle):
    entry = 'atlasHomeView.route();'
    code = Path(bundle).read_text()
    assert entry in code
    path = Path(folder) / (name + '.html')
    path.write_text(code.replace(entry, entry + hook, 1))
    page = browser.new_page(reduced_motion='reduce')
    page.goto(path.as_uri())
    page.wait_for_function('typeof window.checkEarly==="function"')
    return page


with TemporaryDirectory() as folder, sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('CHROME_PATH'),
                                args=['--disable-accelerated-2d-canvas', '--disable-gpu'])
    page = load(browser, folder, 'current', root / 'dist/FormAtlas.html')
    old = os.getenv('EARLY_ORIGINAL')
    baseline = load(browser, folder, 'original', old) if old else None
    total = 0
    for n in range(first, last + 1):
        result = page.evaluate('n=>checkEarly(n,false)', n)
        if baseline:
            prev = baseline.evaluate('n=>checkEarly(n,true)', n)
            assert prev['hash'] == result['hash'], f'changed default image {n}'
        total += result['count']
        if n % 12 == 0:
            print(f'{first}..{n} checked, {total} roles', flush=True)
    print(f'Passed {last - first + 1} studies and {total} roles')
    browser.close()
