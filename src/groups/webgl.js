import { webglStudies } from './webgl-studies.js';
import { webglStudies2 } from './webgl-studies-2.js';
import { webglStudies3 } from './webgl-studies-3.js';
import { webglStudies4 } from './webgl-studies-4.js';
import { webglStudies5 } from './webgl-studies-5.js';
import { drawWebglAtlas } from '../renderers/webgl-atlas.js?v=webgl396';
export const webglGroups=[...webglStudies.map(g=>({...g,batch:1})),...webglStudies2.map(g=>({...g,batch:2})),...webglStudies3.map(g=>({...g,batch:3})),...webglStudies4.map(g=>({...g,batch:4})),...webglStudies5.map(g=>({...g,batch:5}))].map(({title,rows,batch})=>({
  title,
  studies:rows.map((row,i)=>({
    name:row.name,label:row.label,description:row.description,
    tip:row.params[0][0]+'と'+row.params[1][0]+'を変えて、形態の変化を比較してください。',
    color:[0,2,3,15,19,23][i%6],animated:row.animated,
    params:row.animated?[...row.params,['速度％',100,0,200,1]]:row.params,
    webgl:true,webglBatch:batch,nativePalette:true,glsl:row.source,sourceIndex:row.sourceIndex,
    draw:scene=>drawWebglAtlas(row.source,scene)
  }))
}));
