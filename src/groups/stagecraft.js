// A deterministic lighting rig. Rebuild every cue from its frame for stills and GIFs.
const stageStudies=[
  ['Laser Harp','交差するレーザー','左右の床から細い光を扇状に広げ、交差する位置を移動させます。','本数を減らし、左右の扇が開くタイミングを比べてください。','片側の光線数',26,4,54,0],
  ['Follow Spots','追いかける光の輪','上方の灯体から床に向かって光を広げ、楕円の照射面を重ねます。','輪を大きくして、光が重なる部分の色を見てください。','照射面の半径',108,30,175,2],
  ['Mirror Ball','ミラーボール','球面を小さな鏡に分け、回転に合わせて明るい面と壁の反射を移します。','鏡の列を減らすと、球の端で一枚ずつ幅が縮む様子を追えます。','鏡の列数',30,12,48,0],
  ['Colored Shadows','三色の影','三つの光源が同じ物体を照らし、一部の光が遮られた場所に色のついた影を作ります。','光源の間隔を広げて、影が重なる部分の色を比べてください。','光源の間隔',93,5,180,2],
  ['Kinetic Canopy','昇降する光の天井','細いワイヤで吊った球を順に上下させ、空中に波の面を描きます。','波の高さを小さくすると、奥から手前へ移る色の流れが見えます。','波の高さ',96,8,140,0],
  ['Pulse Floor','光の床の波紋','床を奥行きのある格子に分け、中心から光を円形に広げます。','列を増やして階段状の波紋が滑らかになる様子を見てください。','床の列数',26,8,44,3],
  ['Velvet Reveal','光を通す緞帳','幕のひだごとに陰影をつけ、中央の隙間から奥の照明が現れるようにします。','ひだを増やし、幕を開くにつれて陰影の間隔が縮む様子を見てください。','片側のひだ数',13,4,25,1],
  ['Rosette Gobo','回転する投影模様','切り抜き模様を二層に重ね、異なる速さで回転する花弁を床に投影します。','花弁の枚数を変え、二つの層が重なる瞬間を探してください。','花弁の枚数',12,4,26,2],
  ['Luminous Jets','光の噴水','放物線を描く水滴を下から照らし、噴き上がる高さを順に変えます。','噴出口を減らすと、上昇中と落下中の粒の間隔を比較できます。','噴出口の数',11,3,19,0],
  ['Portal Ballet','光枠の回廊','奥に続く長方形の枠を少しずつ回転させ、光を手前へ順番に送ります。','ねじれを強めると、枠の角が描く曲線が浮かびます。','ねじれの角度',65,5,160,1],
  ['Shadow Columns','柱を渡る長い影','柱の背後を光源が移動し、床に伸びる影の長さと向きが連動して変わります。','柱の間隔を狭めて、影が扇のように開く様子を見てください。','柱の本数',12,4,21,3],
  ['Aerial Ensemble','ドローンの光の編隊','ひとつずつの光点を追跡しながら、球状の配置と浮かぶ波の面を往復させます。','機数を減らして、一つの光が別の隊形へ向かう経路を追ってください。','機数',384,64,720,0]
];
export const study_stagecraft={
  title:'光の舞台',
  studies:stageStudies.map(([name,label,description,tip,key,value,min,max,color],id)=>({
    name,label,description,tip,color,animated:true,
    params:[[key,value,min,max],['速度％',100,10,180],['光の強さ％',100,25,150]],
    draw:scene=>stageFrame(id,scene)
  }))
};
function stageFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[v,speed,light],palette:C,d3}){
  const {PI,cos,sin,sqrt,abs,min,max,pow,floor}=Math,T=2*PI,L=light/100;
  const t=frame*speed/3900+(seed-42)*.017,ink='#040613',tone=d3.interpolateRgbBasis(C);
  let z=seed;
  const rand=()=> (z=Math.imul(z,1664525)+1013904223>>>0)/4294967296;
  const frac=x=>x-floor(x),sides=[-1,1];
  function fill(c,a){
    g.fillStyle=c;g.globalAlpha=min(1,a);g.fill();
  }
  function polygon(points,c,a=1){
    g.beginPath();for(const p of points)g.lineTo(...p);g.closePath();fill(c,a);
  }
  function line(x,y,X,Y,c,w=1,a=1){
    g.globalAlpha=min(1,a);g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);
    g.lineWidth=w;g.strokeStyle=c;g.stroke();
  }
  function oval(x,y,r,h,c,a=1,b=0){
    g.beginPath();g.ellipse(x,y,r,h,b,0,T);fill(c,a);
  }
  function glow(x,y,r,h,c,a=1){
    g.save();g.translate(x,y);g.scale(1,h/r);
    const f=g.createRadialGradient(0,0,0,0,0,r);
    f.addColorStop(0,c);f.addColorStop(.28,c+'66');f.addColorStop(1,c+'00');
    g.globalAlpha=min(1,L*a);g.fillStyle=f;g.fillRect(-r,-r,2*r,2*r);g.restore();
  }
  function lamp(x,y,r,c,a=1){
    glow(x,y,r*6,r*6,c,a);oval(x,y,r,r,c,L*a);
  }
  function beam(x,y,X,Y,r,c){
    const f=g.createLinearGradient(x,y,X,Y);
    f.addColorStop(0,c);f.addColorStop(.44,c+'55');f.addColorStop(1,c+'22');
    polygon([[x-6,y],[x+6,y],[X+r,Y],[X-r,Y]],f,.72*L);
    oval(X,Y,r,r*.23,c,.36*L);glow(X,Y,r*1.56,r*.38,c,.87);lamp(x,y,7,c);
  }
  g.save();g.globalAlpha=1;g.fillStyle=pickInk("暗幕",ink);g.fillRect(0,0,900,540);
  g.globalCompositeOperation='lighter';
  glow(450,305,522,315,C[0],.19);
  for(let i=0;i<188;i++){
    const r=rand()**4*1.7+.28;
    oval(rand()*900,rand()*540,r,r,pickInk("星屑",C[3]),L*(.13+.1*sin(i+t)));
  }
  switch(id){
    case 0:
      for(const side of sides){
        const x=450+side*309,y=432,c=side<0?C[1]:C[2];
        glow(x,y,226,37,c,.86);glow(x,y,117,117,c);
        for(let j=0;j<v;j++){
          const u=j/(v-1),a=.74+.27*sin(t+side*.71)+(u-.5)*(.68+.32*cos(t*1.4+side*.58));
          const X=x-side*990*sin(a),Y=y-990*cos(a);
          const f=g.createLinearGradient(x,y,X,Y);
          f.addColorStop(0,C[3]);f.addColorStop(.19,c);f.addColorStop(.87,c+'00');
          line(x,y,X,Y,pickInk("光束",f),7,.071*L);line(x,y,X,Y,pickInk("光束",f),1.35,.89*L);
          line(x,y,x+(X-x)*.16,y+(y-Y)*.2,pickInk("光束",c),2,.13*L);
        }
        lamp(x,y,7,pickInk("光源",C[3]));
      }break;
    case 1:
      for(let i=0;i<5;i++){
        const x=130+160*i,b=i*T/5+t;
        beam(x,45,450+281*sin(b),389+66*cos(2*b+i),v,pickInk("光の輪",C[i%4]));
      }break;
    case 2:{
      for(let i=0;i<95;i++){
        const x=frac(rand()+t*.057)*1000-50,y=rand()*540+24*sin(t+i);
        oval(x,y,4+rand()*10,6,pickInk("鏡球",C[i%4]),.27*L,i);glow(x,y,28,28,pickInk("反射光",C[i%4]),.34);
      }
      line(450,0,450,96,pickInk("反射光",C[2]),2,.59);
      glow(450,266,302,302,pickInk("反射光",C[1]),.54);
      g.globalCompositeOperation='source-over';oval(450,266,172,172,pickInk("鏡球",ink));
      const project=(b,h)=>[450+170*cos(h)*sin(b),266+170*sin(h)];
      const step=T/v;
      for(let i=0;i<v;i++){
        const b=frac(i/v+t*.058+.5)*T-PI;
        if(b+step<=-PI/2||b>=PI/2)continue;
        const left=max(-PI/2,b),right=min(PI/2,b+step*.96);
        if(right<=left)continue;
        for(let j=0;j<Math.ceil(v/2);j++){
          const h=-PI/2+j*step,H=min(PI/2,h+step*.96);
          const q=.5+.5*cos(b*4+h*3+t+i*2.1+j*.6);
          polygon([project(left,h),project(right,h),project(right,H),project(left,H)],pickInk("鏡球",tone(q)),L*(.22+.77*q));
        }
      }
      g.globalCompositeOperation='lighter';
      for(let j=0;j<5;j++){
        const [x,y]=project(1.2*sin(j*3+t*.7),.85*cos(t+j));
        glow(x,y,49,49,pickInk("反射光",C[3]));line(x-23,y,x+23,y,pickInk("光線",C[3]));line(x,y-29,x,y+29,pickInk("光線",C[3]));
      }break;
    }
    case 3:{
      const x=450+113*sin(t),y=253+44*cos(t);
      for(let i=-1;i<=1;i++){
        const c=C[i+1],X=x+i*v;
        g.beginPath();g.rect(36,40,828,460);g.arc(X+102,y,102,0,T);
        g.fillStyle=pickInk("地色",c);g.globalAlpha=min(.92,L*.67);g.fill('evenodd');
      }
      g.globalCompositeOperation='source-over';
      oval(x,y+52,67,67,pickInk("色面",ink));line(x,y+105,x,500,pickInk("輪郭",ink),10);break;
    }
    case 4:
      for(let j=0;j<8;j++)for(let i=0;i<17;i++){
        const b=i*.54+j*.63-t*2,x=450+(i-8)*(26+j*3.2),y=163+j*31+v*sin(b);
        line(x,0,x,y,pickInk("吊り線",C[1]),.9,.29);lamp(x,y,3+j*.52,pickInk("灯り",C[(j+floor(i/5))%4]));
        glow(x,430+j*11,12,3,pickInk("灯り",C[2]),.44);
      }break;
    case 5:{
      glow(450,140,411,95,pickInk("光の床",C[1]),.47);
      const p=(i,j)=>[450+(i/v-.5)*(460+j*57),133+8*j+.87*j*j];
      for(let i=0;i<v;i++)for(let j=0;j<19;j++){
        const q=Math.hypot((i+.5-v/2)*24/v,j-8)*.98-t*3;
        const f=.5+.5*cos(q);
        polygon([p(i,j),p(i+.91,j),p(i+.91,j+.86),p(i,j+.86)],pickInk("光の床",tone(f)),(.1+.87*f*f)*L);
      }break;
    }
    case 6:
      for(let i=-2;i<=2;i++)beam(450+i*72,69,450-i*96+65*sin(t+i),443,76,pickInk("投光",C[i===2?1:i+2]));
      g.globalCompositeOperation='source-over';
      for(const side of sides){
        const w=455-352*(.52+.47*sin(t));
        for(let j=0;j<v;j++){
          const x=450+side*(450-j*w/v),X=x-side*(w/v+1);
          const f=g.createLinearGradient(x,0,X,0);
          f.addColorStop(0,ink);f.addColorStop(.28,C[0]);f.addColorStop(.48,tone(.25*L));f.addColorStop(1,ink);
          const y=517-21*j/v;
          polygon([[x,0],[X,0],[X,y],[x,y+5]],pickInk("幕",f));
          line(x,y-12,X,y-16,pickInk("幕",C[3]),2,.7);
        }
      }break;
    case 7:
      for(let k=0;k<2;k++){
        g.save();g.translate(450,301);g.scale(1,.56);
        g.rotate(t*(k?-.34:.59));
        for(let j=0;j<v;j++){
          g.rotate(T/v);
          const r=k?195:326,b=1+.14*cos(t*2+k);
          oval(r*.64,0,r*.53*b,r*1.08/v,pickInk("投影面",C[k+1]),.52*L);
          oval(r*.69,0,r*.38*b,r*.4/v,pickInk("投影面",C[3]),.46*L);
          lamp(r,0,5,pickInk("光源",C[k+1]));
        }
        g.restore();
      }
      glow(450,301,133,87,pickInk("光源",C[3]));beam(450,12,450,301,108,pickInk("投光",C[2]));break;
    case 8:
      for(let i=0;i<v;i++){
        const x=102+i*696/(v-1),c=C[i%3+1],d=(450-x)*.56;
        glow(x,461,90,21,pickInk("噴水",c),.76);
        for(let j=0;j<79;j++){
          const u=frac(j/79+t*.56),b=t-u/.56;
          const h=239+124*sin(b*1.72+i*.64);
          const X=x+d*u+u*(rand()-.5)*56,Y=457-4*h*u*(1-u);
          line(X,Y,X+d*.012,Y-4*h*(1-2*u)*.012,pickInk("噴水",c),1+rand()*2,.73*L);
          if(j%6===0)glow(X,Y,16,16,pickInk("噴水",c),.38);
        }
        lamp(x,458,6,pickInk("発光点",c));
      }break;
    case 9:
      for(let j=0;j<23;j++){
        const u=j/22,b=v*PI/180*(u-.5)*sin(t),w=35+u*u*439,h=w*.59;
        const c=C[j%3+1],a=.13+.85*pow(.5+.5*cos(t*3-j*.62),4);
        g.save();g.translate(450,270);g.rotate(b);
        for(const s of sides)for(const width of [13,3]){
          const alpha=L*a*(width===3?1:.12);
          line(-w,s*h,w,s*h,pickInk("光枠",c),width,alpha);line(s*w,-h,s*w,h,pickInk("奥の枠",c),width,alpha);
        }
        g.restore();
      }break;
    case 10:{
      const x=450+290*sin(t),y=105+41*cos(t);
      glow(x,y,442,225,pickInk("光源",C[2]),.67);glow(x,361,681,242,pickInk("光源",C[1]),.69);
      lamp(x,y,17,pickInk("光源",C[3]));g.globalCompositeOperation='source-over';
      for(let i=0;i<v;i++){
        const X=80+740*i/(v-1),Y=316+30*sin(i*2),r=155/v;
        const f=(555-Y)/(Y-y);
        polygon([[X-r,Y],[X+r,Y],[X+r+(X+r-x)*f,555],[X-r+(X-r-x)*f,555]],pickInk("柱",ink),.94);
        polygon([[X-r,Y],[X-r,Y-147],[X+r,Y-147],[X+r,Y]],pickInk("影",ink));
        line(X+Math.sign(x-X)*r,Y-146,X+Math.sign(x-X)*r,Y,pickInk("輪郭",C[2]),1.4,.72);
      }break;
    }
    case 11:{
      const n=Math.ceil(sqrt(v*2)),p=.5-.5*cos(t);
      for(let i=0;i<v;i++){
        const u=(i+.5)/v,h=2*u-1,r=sqrt(1-h*h),b=i*2.399963+t*.7;
        const X=((i%n)/(n-1)-.5)*740,Y=(floor(i/n)/Math.ceil(v/n)-.5)*292+66*sin(i%n*.31+t*3);
        const x=450+(1-p)*216*r*cos(b)+p*X,y=270+(1-p)*216*h+p*Y;
        lamp(x,y,2.25+.85*r*sin(b),pickInk("ドローン",C[1+floor(3*u)]),.91);
      }break;
    }
  }
  g.restore();
}
