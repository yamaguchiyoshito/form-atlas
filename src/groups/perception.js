// Each overlay uses the same coordinates as its target, including in exported frames.
const perceptionStudies=[
  ['Orbit of Lines','直線が作る回転','円の直径上を往復する光点を、少しずつ位相をずらして並べます。','補助線を出して、一番明るい点だけを追ってみてください。','光点の数',16,3,32,0],
  ['Moving Frame','静止点の誘導運動','窓枠だけが左右に移動します。中央の光点が反対に動いて見えるか試せます。','補助線の交点と光点の中心は常に一致しています。','枠の移動幅',118,20,170,2],
  ['Ebbinghaus','周囲で変わる大きさ','同じ直径の円のまわりに、大きな円と小さな円を配置します。','補助線を重ねると、中央の二つの円の上下がそろいます。','外側の円の半径',62,16,70,1],
  ['Ponzo Rails','遠近と長さ','遠くで合流する線路に同じ長さの二本の棒を置きます。','補助線を出し、棒の左右の端を比べてください。','線路の開き',344,180,420,0],
  ['Müller-Lyer','矢羽と線の長さ','同じ長さの線分に向きの異なる矢羽をつけ、開き角を変えます。','補助線を出して矢羽の付け根を比較してください。','矢羽の長さ',93,16,141,3],
  ['Café Wall','傾いて見える目地','明暗のタイルを一段おきにずらし、水平な目地の見え方を変えます。','補助線で目地の向きを確かめ、太さを変えてみてください。','目地の太さ',4,1,18,4],
  ['Zöllner','斜線と平行線','平行な線を横切る短い線の向きを交互に反転させます。','補助線を出すと、長い線を横切る目盛りの向きが分かります。','短線の長さ',56,10,74,2],
  ['Twin Tones','明るさの同時対比','同じ色の二つの正方形の周囲だけを、逆方向に明るくしたり暗くしたりします。','補助線を最大にすると、二つの正方形を同じ色の帯でつなげます。','正方形の一辺',128,48,230,0],
  ['Kanizsa','描かれていない三角形','切れ込みのある三つの円を回し、輪郭のない三角形が現れる瞬間を作ります。','補助線を出すと三つの円の中心がつながります。','円の半径',68,25,85,3],
  ['Aperture','窓越しの運動方向','斜めの縞を水平方向に移動させ、縦長と横長の窓から同時に見せます。','補助線の矢印は、窓の背後で縞を移動させている方向です。','窓の短辺',126,54,300,1],
  ['Beat Lattice','モアレの移動','わずかに向きが異なる二枚の縞を重ね、縞より大きな帯の動きを作ります。','補助線は二枚の縞から一本ずつ選んだ線です。交点の速さを見てください。','交差角度',8,2,25,0],
  ['Breathing Square','呼吸する正方形','回転する正方形の四隅を十字の窓で隠すと、辺が伸縮して見えることがあります。','補助線を最大にすると、隠れた頂点と回転軌道を確認できます。','窓の幅',162,72,260,2]
];
export const study_perception={
  title:'錯視と知覚',
  studies:perceptionStudies.map(([name,label,description,tip,key,value,min,max,color],id)=>({
    name,label,description,tip,color,animated:true,overlayParam:2,
    params:[[key,value,min,max],['速度％',100,10,180],['補助線％',0,0,100]],
    draw:scene=>perceptionFrame(id,scene)
  }))
};

function perceptionFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[v,speed,guide],palette:C,d3}){
  const {PI,cos,sin,sqrt}=Math,T=PI*2,t=frame*speed/3600+(seed-42)*.017;
  const ink='#070c1b',a=guide/100,mix=d3.interpolateRgb,scale=d3.interpolateRgbBasis(C);
  const field=g.createRadialGradient(450,270,0,450,270,530);
  field.addColorStop(0,mix(ink,C[0])(.34));field.addColorStop(1,ink);
  g.save();g.fillStyle=pickInk("地色",field);g.fillRect(0,0,900,540);g.translate(450,270);
  function line(x,y,X,Y,c,width=2,opacity=1){
    g.globalAlpha=opacity;g.strokeStyle=c;g.lineWidth=width;
    g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();
  }
  function rect(x,y,w,h,c,opacity=1){
    g.globalAlpha=opacity;g.fillStyle=c;g.fillRect(x,y,w,h);
  }
  function circle(x,y,r,c,width=0,opacity=1){
    g.globalAlpha=opacity;g.beginPath();g.arc(x,y,r,0,T);
    if(width){g.strokeStyle=c;g.lineWidth=width;g.stroke()}
    else{g.fillStyle=c;g.fill()}
  }
  function glow(x,y,r,c){
    const h=g.createRadialGradient(x,y,0,x,y,r);
    h.addColorStop(0,c);h.addColorStop(1,c+'00');circle(x,y,r,h,0,.54);
  }
  function rule(x,y,X,Y){
    if(a){line(x,y,X,Y,ink,4,a);line(x,y,X,Y,C[3],1.6,a)}
  }
  const sides=[-1,1];
  switch(id){
    case 0:{
      const r=219;
      circle(0,0,r,pickInk("円周",C[1]),1.5,.38);
      for(let i=0;i<v;i++){
        const b=i*PI/v;
        rule(-r*cos(b),-r*sin(b),r*cos(b),r*sin(b));
      }
      for(let i=v-1;i>=0;i--){
        const b=i*PI/v,c=i?C[2]:C[3];
        for(let j=8;j>=0;j--){
          const d=r*cos(t-b-j*.022),x=d*cos(b),y=d*sin(b);
          if(j===0)glow(x,y,i?29:45,pickInk("光点",c));
          circle(x,y,(i?8:12)*(1-j*.065),pickInk("光点",c),0,j?.24-j*.025:1);
        }
      }break;
    }
    case 1:{
      const x=v*sin(t);
      for(const k of sides){
        line(x-252,156*k,x+252,156*k,pickInk("枠",C[2]),5);
        line(x+252*k,-158,x+252*k,158,pickInk("枠",C[2]),5);
        for(let j=-7;j<=7;j++)rect(x+j*32-4,k*134-4,8,8,pickInk("枠",C[1]));
      }
      rule(-450,0,450,0);rule(0,-270,0,270);
      glow(0,0,58,pickInk("静止点",C[3]));circle(0,0,13,pickInk("静止点",C[3]));break;
    }
    case 2:
      for(const k of sides){
        const r=k<0?13:v,n=k<0?10:6,R=k<0?68:Math.max(59+r,2*r+7);
        for(let j=0;j<n;j++){
          const b=j*T/n+k*t*.45;
          circle(215*k+R*cos(b),R*sin(b),r,pickInk("周囲の円",C[1]));
        }
        circle(k*215,0,41,pickInk("中心の円",C[3]));
      }
      for(const k of sides)rule(-430,k*41,430,k*41);
      break;
    case 3:{
      const half=y=>40+v*(y+270)/540;
      for(let i=0;i<20;i++){
        const f=((i+t*1.8)%20+20)%20/20,y=540*f*f-270,r=half(y)*1.18;
        line(-r,y,r,y,pickInk("遠近線",C[1]),1+f*6,.62);
      }
      for(const k of sides){
        line(k*40,-270,k*(40+v),270,pickInk("補助線",C[2]),6);
        rect(-134,k*125-9,268,18,pickInk("比較する線",C[3]));
      }
      for(const k of sides)rule(k*134,-226,k*134,226);
      break;
    }
    case 4:{
      const b=.66+.39*sin(t);
      g.lineCap='round';
      for(const k of sides){
        const y=k*112;
        line(-202,y,202,y,pickInk("主線",C[3]),6);
        for(const f of sides)for(const j of sides)
          line(f*202,y,f*202+f*k*v*cos(b),y+j*v*sin(b),pickInk("矢羽",C[2]),6);
      }
      for(const k of sides)rule(k*202,-245,k*202,245);
      break;
    }
    case 5:
      rect(-450,-270,900,540,pickInk("目地",mix(ink,C[3])(.48)));
      for(let i=-4;i<4;i++){
        const shift=i%2?41+32*sin(t):0;
        for(let j=-7;j<7;j++)rect(82*j+shift,i*72+v/2,82,72-v,pickInk(j%2?'暗いタイル':'明るいタイル',j%2?ink:C[3]));
        rule(-450,i*72,450,i*72);
      }break;
    case 6:
      for(let i=-4;i<=4;i++){
        const x=i*91,b=(i%2?1:-1)*(.66+.42*sin(t));
        line(x-40,-270,x+40,270,pickInk("平行線",C[3]),4);
        for(let j=-10;j<=10;j++){
          const y=j*26,u=x+y*40/270,X=v*cos(b)/2,Y=v*sin(b)/2;
          line(u-X,y-Y,u+X,y+Y,pickInk("斜線",C[2]),3);
        }
        rule(x-40,-270,x+40,270);
      }
      for(const k of sides)rule(-430,180*k,430,180*k);
      break;
    case 7:{
      const c=mix(ink,C[3])(.5);
      for(const k of sides){
        rect(k<0?-450:0,-270,450,540,pickInk("背景面",mix(ink,C[3])(.5+k*.47*cos(t))));
        rect(k*225-v/2,-v/2,v,v,pickInk("比較片",c));
      }
      rect(-225,-12,450,24,pickInk("比較片",c),a);break;
    }
    case 8:{
      const R=169,angle=i=>T*i/3-PI/2;
      for(let i=0;i<3;i++){
        const b=angle(i),x=R*cos(b),y=30+R*sin(b),q=b+PI+.72*sin(t);
        g.globalAlpha=1;g.beginPath();g.moveTo(x,y);g.arc(x,y,v,q+PI/6,q+T-PI/6);g.closePath();
        g.fillStyle=pickInk("断片",C[2]);g.fill();
      }
      for(let i=0;i<3;i++)rule(R*cos(angle(i)),30+R*sin(angle(i)),R*cos(angle(i+1)),30+R*sin(angle(i+1)));
      break;
    }
    case 9:
      for(const k of sides){
        const x=211*k,w=k<0?342:v,h=k<0?v:342;
        g.save();g.beginPath();g.rect(x-w/2,-h/2,w,h);g.clip();
        rect(x-w/2,-h/2,w,h,pickInk("窓",C[0]));
        for(let j=-12;j<=12;j++){
          const u=x+j*53+(t*62)%53;
          line(u-200,200,u+200,-200,pickInk("斜線",C[2]),18);
        }
        g.restore();
        rule(x-112,0,x+112,0);
        for(const f of sides)rule(x+90,17*f,x+112,0);
      }break;
    case 10:{
      const b=v*PI/180,dx=22*sin(t);
      for(let j=-40;j<=40;j++){
        const x=j*15;
        line(x,-270,x,270,pickInk("手前の線",C[1]),7);
        line(x+dx-270*Math.tan(b),-270,x+dx+270*Math.tan(b),270,pickInk("奥の線",C[2]),7,.82);
      }
      rule(0,-270,0,270);rule(dx-270*Math.tan(b),-270,dx+270*Math.tan(b),270);
      break;
    }
    case 11:{
      const r=157,R=r*sqrt(2),b=t*.65;
      function square(alpha){
        g.save();g.rotate(b);
        for(const k of sides){
          line(k*r,-r,k*r,r,pickInk("正方形",C[2]),10,alpha);
          line(-r,k*r,r,k*r,pickInk("正方形",C[2]),10,alpha);
          for(const j of sides)circle(k*r,j*r,7,pickInk("頂点",C[3]),0,alpha);
        }
        g.restore();
      }
      g.save();g.beginPath();g.rect(-v/2,-270,v,540);g.rect(-450,-v/2,900,v);g.clip();
      square(1);g.restore();
      for(const k of sides)for(const j of sides){
        line(k*v/2,j*v/2,k*v/2,j*270,pickInk("正方形",C[1]),2,.66);
        line(k*v/2,j*v/2,k*450,j*v/2,pickInk("正方形",C[1]),2,.66);
      }
      circle(0,0,R,pickInk("頂点",C[3]),1.5,a);square(a);break;
    }
  }
  g.restore();
}
