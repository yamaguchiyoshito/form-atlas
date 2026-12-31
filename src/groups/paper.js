// Layer order and alternating highlights describe the front and reverse of each sheet.
const paperStudies=[
  ['Cutaway','切り絵の奥行き','穴の形が少しずつ違う紙を重ね、奥の層ほど小さく動かします。','紙の枚数',10,3,16,0],
  ['Folding Fan','扇の開閉','要を固定して扇骨を開き、山折りと谷折りに明暗をつけます。','扇骨の数',26,6,48,1],
  ['Pleated Field','蛇腹の面','ジグザグの折り目を連結して、一枚の面を伸縮させます。','列の数',14,4,26,3],
  ['Wind Garden','紙風車の庭','巻き込んだ羽根を四方向に置き、風が届く順に回転を速めます。','横の個数',5,3,9,2],
  ['City Fold','飛び出す街','紙の台座から建物が順番に起き上がり、屋根と壁の見える面積が変わります。','一列の棟数',11,5,17,0],
  ['Wing Crease','折り蝶の群れ','中央の折り目を軸に、三角形で組んだ翅が開閉します。','蝶の数',18,3,38,1],
  ['Quilling','巻き紙の花','細長い紙を渦状に巻き、花びらのように放射状に並べます。','花びらの数',9,4,14,2],
  ['Linked Loops','輪飾り','輪を前後に分けて隣の輪を通し、波に沿って傾けます。','輪の数',15,8,24,1],
  ['Over Under','紙帯の平織り','縦横の帯を交互に重ね、幅の変化を縦横に伝えます。','帯の列数',17,7,28,3],
  ['Torn Horizon','ちぎり絵の山並み','細かな裂け目を残した紙の稜線を、手前ほど速く流します。','山の層数',7,3,12,1],
  ['Paper Frost','雪の切り紙','切り込みのある枝を鏡映し、ゆっくり回る結晶を作ります。','対称軸の数',8,4,14,0],
  ['Falling Pieces','紙吹雪の表裏','短冊の回転に合わせて表と裏の色と見かけの幅を変えます。','短冊の数',180,20,360,2]
];
export const study_paper={
  title:'紙の造形と動き',
  studies:paperStudies.map(([name,label,description,key,value,min,max,color],id)=>({
    name,label,description,color,animated:true,
    tip:key+'を変え、陰影を弱めたときと強めたときの立体感を比べてください。',
    params:[[key,value,min,max],['速度％',100,10,220],['陰影％',65,0,100]],
    draw:scene=>paperFrame(id,scene)
  }))
};
function paperFrame(id,{ctx:g,pickInk=(_,ink)=>ink,seed,frame,values:[n,speed,shade],palette:C,d3}){
  const {sin,cos,PI,abs}=Math,T=2*PI,t=frame*speed/3800,s=shade/100;
  let z=seed;
  const rand=()=> (z=Math.imul(z,1664525)+1013904223>>>0)/4294967296;
  const ink='#101326',tone=(c,k)=>d3.interpolateRgb(c,k<0?ink:'#fffbea')(abs(k)*s);
  const blend=d3.interpolateRgbBasis(C);
  function poly(c,...points){
    g.fillStyle=c;g.beginPath();
    for(const [x,y] of points)g.lineTo(x,y);
    g.closePath();g.fill();
  }
  function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
  function disc(x,y,r,c){g.beginPath();g.arc(x,y,r,0,T);g.fillStyle=c;g.fill()}
  function local(x,y,a,paint){g.save();g.translate(x,y);g.rotate(a);paint();g.restore()}
  function shadow(r){
    g.shadowColor='rgba(4,9,30,'+(.78*s)+')';
    g.shadowBlur=r;g.shadowOffsetY=r*.55;
  }
  g.save();g.translate(450,270);
  box(-450,-270,900,540,pickInk("台紙",tone(C[0],-.81)));
  switch(id){
    case 0:
      box(-450,-270,900,540,pickInk("光",C[3]));
      shadow(17);
      for(let i=1;i<=n;i++){
        const u=i/n;
        g.beginPath();g.rect(-490,-310,980,620);
        for(let j=0;j<=180;j++){
          const a=j*T/180,r=36+252*u+13*sin(a*5+t+u*7)+11*cos(3*a-t*.7+u*6);
          const x=r*1.44*cos(a)+u*42*sin(t),y=r*sin(a)+u*21*cos(t);
          if(j===0)g.moveTo(x,y);else g.lineTo(x,y);
        }
        g.closePath();g.fillStyle=pickInk("切り紙",blend(1-u));g.fill('evenodd');
      }break;
    case 1:{
      const span=2.17+1.1*sin(t),point=(i,r)=>[r*sin(span*(i/n-.5)),182-r*cos(span*(i/n-.5))];
      for(let i=0;i<n;i++){
        const c=blend(i/n),d=i%2?.28:-.44;
        poly(pickInk("扇面",tone(c,d)),point(i,107),point(i,375),point(i+1,375),point(i+1,107));
        poly(pickInk("折り目",tone(C[3],d)),point(i,342),point(i,349),point(i+1,349),point(i+1,342));
        poly(pickInk("折り目",tone(C[3],-.32)),[0,184],point(i,135),point(i+.13,135));
      }
      disc(0,182,12,pickInk("要",C[3]));disc(0,182,5,pickInk("要",ink));break;
    }
    case 2:{
      const w=(650+118*sin(t))/n,h=46-9*sin(t),p=(i,j)=>[(i-n/2)*w+(j%2-.5)*34,(j-4)*h+(i%2-.5)*(22-18*sin(t))];
      shadow(5);
      for(let i=0;i<n;i++)for(let j=0;j<8;j++)
        poly(pickInk("折った面",tone(blend(.16+.68*i/n),((i+j)%2?.36:-.52)+.13*sin(t+i))),p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1));
      break;
    }
    case 3:{
      const w=845/n,rows=Math.max(2,Math.round(n*.56));
      for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
        const x=(i-(n-1)/2)*w,y=(j-(rows-1)/2)*w*.89;
        box(x-2,y,4,w*.59,pickInk("軸",tone(C[3],-.52)));
        local(x,y,t+sin(t-i*.6+j)+rand(),()=>{
          g.scale(w*.4,w*.4);
          for(let k=0;k<4;k++){
            g.rotate(PI/2);
            poly(pickInk("羽根",C[k]),[0,0],[0,-1],[.68,-.68]);
            poly(pickInk("裏面",tone(C[k],-.58)),[0,0],[.68,-.68],[.35,0]);
          }
          disc(0,0,.094,pickInk("中心",C[3]));
        });
      }break;
    }
    case 4:
      disc(199,-119,88,pickInk("太陽",C[3]));
      for(let j=0;j<3;j++){
        const w=850/n;
        for(let i=0;i<n;i++){
          const x=-424+i*w,y=49+j*87,a=.87+.63*sin(t-i*.39+j),h=(95+rand()*101)*sin(a),d=43*cos(a);
          const c=blend(.84-j*.31+rand()*.1);
          poly(pickInk("建物",tone(c,-.48)),[x,y],[x+d,y-27],[x+w+d,y-27],[x+w,y]);
          box(x,y-h,w*.79,h,pickInk("建物",c));
          poly(pickInk("屋根",tone(c,.56)),[x,y-h],[x+d,y-h-22],[x+w*.79+d,y-h-22],[x+w*.79,y-h]);
          poly(pickInk("側壁",tone(c,-.58)),[x+w*.79,y-h],[x+w*.79+d,y-h-22],[x+w*.79+d,y-22],[x+w*.79,y]);
          for(let q=13;q<h-6;q+=19)for(let k=0;k<3;k++)box(x+w*(.09+k*.24),y-q,w*.12,7,pickInk("窓",tone(c,-.57)));
        }
      }break;
    case 5:
      shadow(6);
      for(let i=0;i<n;i++){
        const x=rand()*740-370,y=rand()*374-187,r=24+rand()*44;
        local(x+24*sin(t+i),y+36*cos(t*1.3+i),sin(i+t*.5),()=>{
          for(const side of [-1,1]){
            const w=side*r*(.62+.38*sin(t*4+i));
            poly(pickInk("翅",C[2]),[0,0],[w,-r*.84],[w*.7,r*.16]);
            poly(pickInk("翅",tone(C[1],side*.36)),[0,0],[w*.7,r*.16],[w*.86,r*.64],[0,r*.35]);
            poly(pickInk("翅の縁",C[3]),[0,0],[w,-r*.84],[w*.45,-r*.67]);
          }
          box(-2,-r*.31,4,r*.8,pickInk("胴",C[3]));
        });
      }break;
    case 6:
      shadow(4);
      for(let i=0;i<n;i++)local(0,0,T*i/n+.16*sin(t),()=>{
        for(const edge of [0,1]){
          g.beginPath();g.lineWidth=edge?3:7;
          g.strokeStyle=pickInk("紙の帯",edge?C[3]:tone(C[1],-.35));
          for(let j=0;j<420;j++){
            const u=j/420,a=u*T*6+.82*sin(t*2+i);
            g.lineTo(132+102*u*cos(a),Math.min(93,345/n)*u*sin(a)+edge*2);
          }
          g.stroke();
        }
      });
      disc(0,0,36,pickInk("花芯",C[2]));disc(0,0,24,pickInk("花芯",C[0]));break;
    case 7:{
      const w=774/n;
      for(let row=-1;row<=1;row++)for(let front=0;front<2;front++)for(let i=0;i<n;i++){
        const a=t+i*.48+row;
        local((i-(n-1)/2)*w,row*150+45*sin(a),.34*cos(a),()=>{
          g.beginPath();g.ellipse(0,0,.75*w,w*(i%2?.21:.49),0,front*PI,(front+1)*PI);
          g.strokeStyle=pickInk("輪",tone(C[(i+row+2)%4],front?-.55:.2));g.lineWidth=w*.17;g.stroke();
        });
      }break;
    }
    case 8:{
      const w=900/n;
      for(let i=0;i<n;i++)for(let j=0;j*w<540;j++){
        const x=i*w-450,y=j*w-270;
        const width=k=>w*(.16+.105*sin(t*2+k*.66));
        const dx=width(i),dy=width(j);
        const warp=()=>box(x+dx,y,w-2*dx,w+.5,pickInk("縦の帯",tone(C[i%2?1:2],.23)));
        const weft=()=>box(x,y+dy,w+.5,w-2*dy,pickInk("横の帯",tone(C[j%2?3:0],-.21)));
        if((i+j)%2){warp();weft()}else{weft();warp()}
      }break;
    }
    case 9:
      disc(-178+58*sin(t),-114,84,pickInk("太陽",C[3]));
      shadow(12);
      for(let i=0;i<n;i++){
        const u=i/n,points=[[-470,300]];
        for(let x=-470;x<=470;x+=4){
          const a=x*.012+i*4+t*(.32+u);
          points.push([x,-102+350*u+36*sin(a)+16*cos(2.4*a)+rand()*9]);
        }
        poly(pickInk("山並み",blend(.85-.85*u)),...points,[470,300]);
      }break;
    case 10:
      shadow(6);
      for(let i=0;i<n;i++)local(0,0,T*i/n+t*.23,()=>{
        const w=210/n;
        poly(pickInk("紙片",C[3]),[0,0],[124,-w],[236,0],[124,w]);
        for(let k=1;k<=5;k++)for(const side of [-1,1]){
          const x=27+k*29,y=side*(.55+.2*sin(t+k))*Math.min(106,4*x/n);
          poly(pickInk("紙片",C[k%3+1]),[x-18,0],[x+34,y],[x+27,y*.46],[x+5,0]);
        }
      });
      disc(0,0,30,pickInk("中心",C[2]));disc(0,0,16,pickInk("中心",C[0]));break;
    case 11:
      shadow(5);
      for(let i=0;i<n;i++){
        const x=rand()*960-480,y=(rand()*650+t*(54+rand()*111))%650-325,a=t*(2+rand()*4)+i;
        local(x+33*sin(t+i),y,a*.48,()=>{
          const w=cos(a)*18;
          box(-w/2,-17,w,34,pickInk("紙吹雪",tone(C[i%4],w>0?.19:-.52)));
        });
      }break;
  }
  g.restore();
}
