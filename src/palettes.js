// Stable indices: the first five are the original Form Atlas palettes.
export const paletteFamilies = ['基本','和色','自然','鉱石','ネオン','印刷'];
const swatches = [
  '潮 3743ae 329ae3 53e6ce fff5c4',
  '夕暮れ 692d86 d53d76 ff8845 ffe6ac',
  '藤 3e338a 9259f0 f58fc4 fff5fb',
  '森 134d43 299878 a5e666 fffbb4',
  '銀 344153 7b91a9 d5e5ee ffffff',
  '藍染 132a51 245789 72afc7 e0f6f2',
  '桜鼠 493044 9e607a efa4af fff1e7',
  '抹茶 233c32 638052 b4cb7e fbf2c9',
  '朱漆 3b1529 a52728 f1582d ffc56a',
  '山吹 422234 9b5120 f4aa14 fff6ad',
  '氷河 16295a 357cc7 72ebf2 efffff',
  '珊瑚礁 153861 0ea998 ff7d64 ffecc6',
  '砂丘 502739 a35a46 dfa068 ffe5b8',
  '草原 234541 478f56 9dd64c fbf7a2',
  '火山 34163c 801740 fd4718 ffe557',
  '紫水晶 26134f 6b38a9 c18cff fcf1ff',
  '孔雀石 053631 048068 26e9b0 eaffde',
  '琥珀 431e10 b4590d faa42c fff4c2',
  '青金石 101960 233fc1 448ffe e7c169',
  'オパール 47396a 7387ce 79f0cd ffd5ed',
  '電光 280ba0 4233ff 00cbff c4ffff',
  '蛍光桃 520a50 ed007f ff5da5 ffd2f7',
  '酸性緑 173737 078747 8bff00 f6ff86',
  '夜の街 351484 ce22fd 00edee fff141',
  '紫外線 310459 6d08ee 9f5dff f7a6ff',
  '青写真 081750 0c3f91 518fd4 f6f8fc',
  '活版 282521 6c625c b9aa95 f9f1dd',
  '二色刷り 102d5b 126c93 ff624e fff6dc',
  '赤と黒 1f1520 981f35 e83637 fff2df',
  '白黒 202020 676767 bcbcbc ffffff'
];
export const paletteNames = swatches.map(row=>row.split(' ')[0]);
export const palettes = swatches.map(row=>row.split(' ').slice(1).map(hex=>'#'+hex));

export function palettePicker(root,onSelect){
  const buttons=[];
  for (const [i,label] of paletteFamilies.entries()){
    const name=document.createElement('span');
    name.textContent=label;
    root.append(name);
    for(let j=0;j<5;j++){
      const id=i*5+j, button=document.createElement('button');
      button.title=paletteNames[id];
      button.setAttribute('aria-label',button.title);
      button.style.background='linear-gradient(110deg,'+palettes[id].join(',')+')';
      button.onclick=()=>onSelect(id);
      root.append(button);
      buttons.push(button);
    }
  }
  return selected=>{
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));
    document.getElementById('paletteName').textContent=paletteNames[selected];
  };
}

// Map luminance as a final pass so bespoke inks and fixed-color studies also respond.
// Keep the untouched source buffer for simulation feedback, darkroom and overlays.
const toneTables = new Map();
function tableFor(id){
  if(toneTables.has(id))return toneTables.get(id);
  const read=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
  const stops=palettes[id].map(read);
  stops.unshift(stops[0].map(v=>v*.12));
  const table=new Uint8ClampedArray(768);
  for(let y=0;y<256;y++){
    const f=4*y/255,slot=Math.min(3,Math.floor(f));
    for(let k=0;k<3;k++)table[3*y+k]=stops[slot][k]+(f-slot)*(stops[slot+1][k]-stops[slot][k]);
  }
  toneTables.set(id,table);
  return table;
}

export function paintPalette(raw,target,id,from=0,to=900){
  const image=raw.getImageData(0,0,900,540),px=image.data;
  const map=tableFor(id),mix=id===29?1:id<5?.38:.74;
  for(let y=0;y<540;y++){
    const end=(900*y+to)*4;
    for(let j=(900*y+from)*4;j<end;j+=4){
      const l=((54*px[j]+183*px[j+1]+19*px[j+2])>>8)*3;
      px[j]+=mix*(map[l]-px[j]);
      px[j+1]+=mix*(map[l+1]-px[j+1]);
      px[j+2]+=mix*(map[l+2]-px[j+2]);
    }
  }
  target.putImageData(image,0,0);
}
