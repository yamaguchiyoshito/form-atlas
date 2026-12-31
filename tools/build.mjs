// Package the deployed ES modules into a portable, single-file copy.
// Convention: one named import per line, unique named exports, no cycles.
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const read = path => readFile(path,'utf8');
const visited = new Set();
async function inline(file) {
  file = resolve(file.split('?')[0]);
  if (visited.has(file)) return '';
  visited.add(file);
  const code = await read(file);
  const pattern = /^import \{[^}]+\} from ['"](.+?)['"];$/gm;
  let result = '';
  for (const [,dep] of code.matchAll(pattern)) {
    result += await inline(resolve(dirname(file),dep));
  }
  return result + '\n' + code.replace(pattern,'').replace(/^export /gm,'') + '\n';
}
let html = await read('index.html');
const icon = await read("assets/favicon.svg");
html = html.replace("./assets/favicon.svg", "data:image/svg+xml," + encodeURIComponent(icon));
for (const [tag,href] of html.matchAll(/<link rel="stylesheet" href="(\.\/src\/[\w-]+\.css)(?:\?v=[\w-]+)?">/g)) {
  const css = await read(href);
  html = html.replace(tag,()=>'<style>'+css+'</style>');
}
for (const [tag,type,src] of html.matchAll(/<script( type="module")? src="([^"]+)"><\/script>/g)) {
  const code = type ? await inline(src) : await read(src);
  html = html.replace(tag,()=>'<script'+(type||'')+'>'+code+'\n</script>');
}
await mkdir('dist',{recursive:true});
await writeFile('dist/FormAtlas.html',html);
