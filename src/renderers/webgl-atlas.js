import { atlasRoleShader } from '../role-gl.js';
// A single lazily created WebGL2 context, shared by the studio, previews and exports.
// Every scene is a pure function of its frame, controls, palette and seed.
const atlasVertexSource = `#version 300 es
void main(){
  vec2 v=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
  gl_Position=vec4(v*2.-1.,0.,1.);
}`;
let atlasGpu, atlasSurface;
const atlasPrograms=new Map();
const atlasProgramLimit=96; // Keep GPU memory bounded as the catalog grows.
const atlasFailed=new Set();
function atlasCompile(gl,type,source){
  const shader=gl.createShader(type);
  gl.shaderSource(shader,source);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){
    const message=gl.getShaderInfoLog(shader);gl.deleteShader(shader);throw Error(message);
  }
  return shader;
}
function atlasContext(){
  if(atlasSurface)return atlasGpu;
  atlasSurface=document.createElement('canvas');
  atlasGpu=atlasSurface.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:true});
  if(!atlasGpu)return null;
  atlasSurface.addEventListener('webglcontextlost',ev=>{ev.preventDefault();atlasPrograms.clear();atlasFailed.clear()});
  atlasSurface.addEventListener('webglcontextrestored',()=>{atlasPrograms.clear();atlasFailed.clear()});
  return atlasGpu;
}
function atlasProgram(gl,source){
  if(atlasPrograms.has(source)){
    const cached=atlasPrograms.get(source);atlasPrograms.delete(source);atlasPrograms.set(source,cached);return cached;
  }
  const vertex=atlasCompile(gl,gl.VERTEX_SHADER,atlasVertexSource);
  let fragment,program;
  try{
    fragment=atlasCompile(gl,gl.FRAGMENT_SHADER,source);
    program=gl.createProgram();gl.attachShader(program,vertex);gl.attachShader(program,fragment);gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    const uniforms={};
    for(const name of ['res','mouse','mouseUV','t','A','B','pressed','frame','paletteMode','atlasPalette[0]','atlasSeed','atlasRole[0]'])uniforms[name]=gl.getUniformLocation(program,name);
    const result={program,uniforms};atlasPrograms.set(source,result);
    while(atlasPrograms.size>atlasProgramLimit){
      const oldest=atlasPrograms.keys().next().value;
      gl.deleteProgram(atlasPrograms.get(oldest).program);atlasPrograms.delete(oldest);
    }
    return result;
  }catch(error){if(program)gl.deleteProgram(program);throw error}
  finally{gl.deleteShader(vertex);if(fragment)gl.deleteShader(fragment)}
}
function atlasUnavailable(scene,message){
  const {ctx,width,height}=scene;
  ctx.fillStyle='#0a111b';ctx.fillRect(0,0,width,height);
  ctx.fillStyle='#dbe8ef';ctx.font='20px sans-serif';ctx.textAlign='center';
  ctx.fillText(message,width/2,height/2);
}
export function drawWebglAtlas(source,scene,n){
  const {ctx,width,height,values,seed,palette,frame}=scene;
  const gl=atlasContext();
  if(!gl||gl.isContextLost()){atlasUnavailable(scene,'WebGL2 を利用できません');return}
  const edited=scene.roles?.some(Boolean);
  if(edited)source=atlasRoleShader(n,source);
  if(atlasFailed.has(source)){atlasUnavailable(scene,'シェーダーの描画に失敗しました');return}
  try{
    // Match the output resolution for thumbnails; full-resolution PNG/GIF/studio.
    const scale=scene.previewScale || Math.min(1,ctx.canvas.width/width,ctx.canvas.height/height);
    const w=Math.max(1,Math.round(width*scale)),h=Math.max(1,Math.round(height*scale));
    if(atlasSurface.width!==w)atlasSurface.width=w;
    if(atlasSurface.height!==h)atlasSurface.height=h;
    const {program,uniforms:u}=atlasProgram(gl,source);
    gl.viewport(0,0,w,h);gl.useProgram(program);
    const time=(frame/30)*(values[2]??100)/100+(seed-42)*.003;
    const rgb=palette.flatMap(hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255));
    gl.uniform2f(u.res,w,h);gl.uniform2f(u.mouse,0,0);gl.uniform2f(u.mouseUV,.5,.5);
    gl.uniform1f(u.t,time);gl.uniform1f(u.A,values[0]);gl.uniform1f(u.B,values[1]);
    gl.uniform1f(u.pressed,0);gl.uniform1i(u.frame,frame);gl.uniform1i(u.paletteMode,0);
    gl.uniform1f(u.atlasSeed,Math.abs(seed-42)%10000*.01);gl.uniform3fv(u['atlasPalette[0]'],rgb);
    if(edited){
      const colors=new Float32Array(20);
      scene.roles.forEach((hex,i)=>{
        if(!hex)return;
        colors.set([1,3,5].map(j=>parseInt(hex.slice(j,j+2),16)/255),4*i);
        colors[4*i+3]=1;
      });
      gl.uniform4fv(u['atlasRole[0]'],colors);
    }
    gl.drawArrays(gl.TRIANGLES,0,3);
    ctx.drawImage(atlasSurface,0,0,width,height);
  }catch(error){atlasFailed.add(source);console.error('Form Atlas WebGL2:',error);atlasUnavailable(scene,'シェーダーの描画に失敗しました')}
}
