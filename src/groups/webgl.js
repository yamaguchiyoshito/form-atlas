import { atlasGlBatches } from '../role-gl.js';
import { drawWebglAtlas } from '../renderers/webgl-atlas.js?v=roles1';
export const webglGroups=atlasGlBatches.flatMap((groups,batch)=>groups.map(g=>({...g,batch:batch+1}))).map(({title,rows,batch},group)=>({
  title,
  studies:rows.map((row,i)=>({
    name:row.name,label:row.label,description:row.description,
    tip:row.params[0][0]+'と'+row.params[1][0]+'を変えて、形態の変化を比較してください。',
    color:[0,2,3,15,19,23][i%6],animated:row.animated,
    params:row.animated?[...row.params,['速度％',100,0,200,1]]:row.params,
    webgl:true,webglBatch:batch,nativePalette:true,glsl:row.source,sourceIndex:row.sourceIndex,
    draw:scene=>drawWebglAtlas(row.source,scene,973+group*12+i)
  }))
}));
