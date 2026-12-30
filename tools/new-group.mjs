import { readFile,writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const [slug,title]=process.argv.slice(2);
if(!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(slug||'')||!title){
  throw Error('npm run new -- orbit-study "軌道の実験"');
}
const name='study_'+slug.replaceAll('-','_');
const registry='src/extensions.js';
const before=await readFile(registry,'utf8');
if(!before.includes('export const extensions = ['))throw Error('Check extensions.js');
const path='src/groups/'+slug+'.js';
await writeFile(path,`export const ${name} = {
  title: ${JSON.stringify(title)},
  studies: [
    {
      name: '${slug}',
      label: ${JSON.stringify(title)},
      description: '半径と個数を変えて、円の並び方を比較します。',
      tip: '単位は描画領域のピクセルです。',
      animated: true,
      color: 0,
      params: [['半径',160,25,240],['個数',9,2,40]],
      draw({ctx,width,height,values,palette,frame}) {
        const [radius,count] = values;
        ctx.fillStyle = '#070b11';
        ctx.fillRect(0,0,width,height);
        ctx.translate(width/2,height/2);
        for (let i=0;i<count;i++) {
          const a=frame/40+2*Math.PI*i/count;
          ctx.fillStyle=palette[i%palette.length];
          ctx.beginPath();
          ctx.arc(radius*Math.cos(a),radius*Math.sin(a),12,0,Math.PI*2);
          ctx.fill();
        }
      }
    }
  ]
};
`,{flag:'wx'});
const after=before.replace(/(export const extensions = \[)([^\]]*)(\])/,
  (_,prefix,list,close)=>prefix+[list.trim(),name].filter(Boolean).join(', ')+close);
await writeFile(registry,`import { ${name} } from './groups/${slug}.js';\n`+after);
// Refresh both levels of the browser import chain for returning Pages visitors.
for(const file of ['index.html','src/app.js']){
  const code=await readFile(file,'utf8');
  await writeFile(file,code.replace(/((?:app|extensions|home)\.js)\?v=[\w-]+/g,'$1?v='+slug));
}
console.log('Created '+path);
