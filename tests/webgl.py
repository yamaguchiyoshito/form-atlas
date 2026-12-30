"""Run on a local static server. Verify every selected program and studio integrations."""
from playwright.sync_api import sync_playwright
import os,sys
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8000/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME_PATH') or '/usr/bin/chromium',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1280,'height':900},accept_downloads=True)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text) if m.type=='error' and 'Form Atlas WebGL2:' in m.text else None)
 # Import modules in an isolated HTML page to test all shader programs without animation.
 p.goto(url+'README.md')
 result=p.evaluate('''async () => {
   const {webglGroups}=await import('./src/groups/webgl.js');
   const canvas=document.createElement('canvas');canvas.width=160;canvas.height=96;
   const ctx=canvas.getContext('2d',{willReadFrequently:true}),palette=['#3743ae','#329ae3','#53e6ce','#fff5c4'];
   const results=[];
   for(const study of webglGroups.flatMap(g=>g.studies)){
     const values=study.params.map(p=>p[1]);
     const scene={ctx,width:160,height:96,values,seed:42,palette,frame:0};
     study.draw(scene);
     const first=ctx.getImageData(0,0,160,96).data;
     scene.frame=45;scene.values=study.params.map(p=>p[3]);study.draw(scene);
     const second=ctx.getImageData(0,0,160,96).data;
     const colors=new Set();for(let i=0;i<first.length;i+=4)colors.add(first[i]*65536+first[i+1]*256+first[i+2]);
     results.push({label:study.label,colors:colors.size,changed:first.some((v,i)=>v!==second[i])});
   }
   return results;
 }''')
 assert len(result)==396
 assert not errors, errors
 assert all(r['colors']>2 and r['changed'] for r in result),[r for r in result if r['colors']<=2 or not r['changed']]
 print('396 shaders compiled, rendered and changed',flush=True)
 p.goto(url+'#study-1249')
 p.wait_for_selector('#list button.active',timeout=60000)
 p.click('#play')
 assert p.locator('#total').inner_text()=='1728'
 assert p.locator('#glslPanel').is_visible()
 p.click('#glslPanel summary')
 assert '#version 300 es' in p.locator('#glslSource').inner_text()
 with p.expect_download(timeout=60000) as d:p.click('#save')
 assert d.value.suggested_filename.endswith('.png')
 print('studio + GLSL + PNG OK',flush=True)
 p.click('#gif');p.select_option('#gifWidth','360');p.select_option('#gifTime','2')
 with p.expect_download(timeout=120000) as d:p.click('#gifGo')
 assert d.value.suggested_filename.endswith('.gif')
 print('GIF OK',flush=True)
 assert not errors,errors
 b.close()
