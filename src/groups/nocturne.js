// Night scenes share a seeded skyline and a frame clock. No frame history required.
const nightStudies=[
  ['Midnight Expressway','首都高の光跡','高層ビルの間を縫う道路に、向かってくる光と遠ざかる光を重ねます。','光跡を短くすると、車線ごとの速度差が見えてきます。','光跡の長さ',21,3,45,1],
  ['Last Train','終電の車窓','遠いビル、手前の住宅、架線柱を別々の速度で流して距離を表現します。','手前の流れを速くして、奥の街が静止して見えるか比べてください。','近景の速さ％',100,25,190,0],
  ['Harbor Mirror','港の反射','岸辺の光を水面に縦長に映し、波ごとに細かく分断します。','波幅を大きくして、光の柱がほどける様子を観察してください。','波幅',23,2,65,2],
  ['Office Pulse','窓を渡る灯り','ビルの窓を画素に見立てて、建物を横切る光の波を作ります。','波の数を増やすと、別の階へ光が移る間隔が短くなります。','波の数',3,1,8,3],
  ['Ferris Dial','観覧車の電飾','回転するスポークに光の列を走らせ、ゴンドラは垂直に吊ります。','ゴンドラを減らすと、光と車輪の回転速度の差を追えます。','ゴンドラ数',28,8,48,2],
  ['Diagonal Crossing','スクランブル交差点','交差点を真上から見下ろし、異なる方向に進む傘の群れを重ねます。','人数を増やし、中央で色の流れが混じる様子を見てください。','傘の数',118,12,240,0],
  ['Bridge Lights','吊り橋を渡る列車','主塔から垂れる曲線に灯りを並べ、その下を列車が走り抜けます。','車両数を変えると、橋の上に光がとどまる時間が変わります。','車両数',6,2,11,1],
  ['Tunnel Run','トンネルの連続灯','遠方に並ぶ光の枠を奥行きの逆数で拡大し、手前ほど速く流します。','カーブを強めると、奥の照明が左右に回り込みます。','カーブの深さ',94,0,170,0],
  ['Approach','滑走路への進入','進入灯と滑走路の白線を一点から広げ、手前へ加速させます。','灯りの列を減らして、遠方と足元の間隔を比べてください。','灯りの列数',31,10,55,3],
  ['Rain on Glass','雨の窓と玉ぼけ','焦点の外れた街灯を重ね、その手前に流れる雨粒だけを鋭く描きます。','ぼけを広げて、雨粒の輪郭へ視線が移る様子を試してください。','ぼけの半径',52,8,96,1],
  ['Roundabout','環状交差点の光','円形の道路に沿って車列を巡らせ、放射状の道に直線の光を流します。','車を増やすと円弧の光跡がつながって見えます。','環状部の車両数',37,6,77,2],
  ['Metro Signals','地下鉄の運行図','架空の路線図に列車の位置を重ね、駅に近づくと減速し、停車して再発進させます。','停車時間を延ばして、乗換駅で光が重なる瞬間を探してください。','停車の割合％',24,0,60,0]
];
export const study_nocturne={
  title:'夜の街と交通',
  studies:nightStudies.map(([name,label,description,tip,key,value,min,max,color],id)=>({
    name,label,description,tip,color,animated:true,
    params:[[key,value,min,max],['速度％',100,10,210],['光の強さ％',100,30,150]],
    draw:scene=>nightFrame(id,scene)
  }))
};

function nightFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[v,speed,light],palette:C,d3}){
  const {sin,cos,PI,min,max,floor}=Math,T=2*PI,t=frame*speed/3200,L=light/100;
  const ink='#050818',deep='#020512',mix=d3.interpolateRgb(ink,C[0]);
  let state=seed;
  const rand=()=> (state=Math.imul(state,1664525)+1013904223>>>0)/4294967296;
  const wrap=(x,m=1)=>x-m*floor(x/m);
  function rect(x,y,w,h,c,a=1){
    g.globalAlpha=min(1,a);g.fillStyle=c;g.fillRect(x,y,w,h);
  }
  function line(x,y,X,Y,c,w=1,a=1){
    g.globalAlpha=min(1,a);g.strokeStyle=c;g.lineWidth=w;
    g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();
  }
  function arc(x,y,r,c,w=0,a=1,start=0,end=T){
    g.globalAlpha=min(1,a);g.beginPath();g.arc(x,y,r,start,end);
    if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke()}
    else{g.fillStyle=c;g.fill()}
  }
  function glow(x,y,r,c,a=1){
    const h=g.createRadialGradient(x,y,0,x,y,r);
    h.addColorStop(0,c);h.addColorStop(.36,c+'55');h.addColorStop(1,c+'00');
    arc(x,y,r,h,0,a*L);
  }
  function bulb(x,y,r,c){
    glow(x,y,6*r,c,.78);arc(x,y,r,c,0,L);
  }
  function skyline(y,h,step,shift=0,depth=1){
    const count=Math.ceil(900/step)+2;
    for(let i=0;i<count;i++){
      const x=wrap(i*step-shift,count*step)-step,H=h*(.24+.76*rand()),w=step*(.67+.33*rand());
      rect(x,y-H,w,H,pickInk("建物",mix(rand()*.31*depth)));
      if(i%4===0){
        line(x+w*.5,y-H,x+w*.5,y-H-18,pickInk("建物",ink),2);
        bulb(x+w*.5,y-H-18,1.6,C[2]);
      }
      for(let j=6;j<H-4;j+=10)for(let k=4;k<w-6;k+=10){
        if(rand()>.48)rect(x+k,y-j,5,3,pickInk("窓",C[i%3+1]),rand()*.8*L*depth);
      }
    }
  }
  g.save();
  const sky=g.createLinearGradient(0,0,0,540);
  sky.addColorStop(0,deep);sky.addColorStop(.46,mix(.83));sky.addColorStop(1,ink);
  rect(0,0,900,540,pickInk("夜空",sky));
  for(let i=0;i<100;i++)rect(rand()*900,rand()*220,1.3,1.3,C[3],rand()*.6*L);
  switch(id){
    case 0:{
      skyline(324,273,42);rect(0,324,900,216,pickInk("道路",deep));
      const point=(u,lane)=>[450+132*sin(u*5.6)*u+lane*(8+391*u),255+310*u];
      function trail(u,d,lane,c,width,opacity){
        g.beginPath();
        for(let j=0;j<=24;j++)g.lineTo(...point(max(0,u-d*j/24),lane));
        g.strokeStyle=c;g.lineWidth=width;g.globalAlpha=min(1,opacity);g.stroke();
      }
      for(let i=0;i<100;i++){
        const u=i/100,[x,y]=point(u,0),w=8+391*u;
        rect(x-w,y,w*2,4,pickInk("道路",mix(.11)));
      }
      for(const lane of [-1,-.51,0,.51,1])trail(1,1,lane,pickInk("道路",C[2]),2,.42*L);
      g.globalCompositeOperation='lighter';
      for(let i=0;i<56;i++){
        const side=i%2?1:-1,lane=side*(i%4<2?.26:.74);
        const u=wrap(rand()+side*t*(.12+.09*rand()))**2;
        const c=side>0?C[3]:C[1],d=side*v*.01*(.13+u);
        for(const l of [lane-.058,lane+.058]){
          trail(u,d,l,pickInk(side>0?'前照灯':'尾灯',c),2+11*u,.13*L);trail(u,d,l,pickInk(side>0?'前照灯':'尾灯',c),1+3*u,.85*L);
          bulb(...point(u,l),1+u*2,pickInk(side>0?'前照灯':'尾灯',c));
        }
      }break;
    }
    case 1:
      glow(690,98,143,pickInk("月",C[2]));arc(690,98,40,pickInk("月",C[3]),0,L);
      skyline(327,260,53,t*20,.58);skyline(434,220,79,t*101);
      rect(0,427,900,113,pickInk("車窓",ink));
      for(let i=0;i<5;i++){
        const x=wrap(i*252-t*v*4,1260)-118;
        rect(x,-5,16,470,pickInk("車窓",deep));line(x-105,0,x,127,pickInk("車窓",deep),9);
        bulb(x-14,327,5,pickInk("街灯",C[3]));
      }
      for(const y of [364,402,424])rect(0,y,900,9,pickInk("車窓",deep));
      rect(0,0,900,36,pickInk("車窓",deep));rect(0,454,900,86,pickInk("車窓",deep));
      for(const x of [0,710,880])rect(x,0,26,540,pickInk("車窓",deep));
      break;
    case 2:
      skyline(271,222,46);rect(0,271,900,269,pickInk("海",deep));
      for(let i=0;i<35;i++){
        const x=rand()*900,c=C[i%3+1],h=60+rand()*207;
        bulb(x,265,2+rand()*4,pickInk("灯り",c));
        for(let j=0;j<66;j++){
          const u=j/66,X=x+v*(sin(31*u+t*2+x)+.6*sin(72*u-t*3)+rand()-.5)*u;
          line(X-4-17*u,275+u*h,X+5+19*u,275+u*h,pickInk("反射",c),1+rand()*3,(1-u)*rand()*L);
        }
      }break;
    case 3:
      for(let i=0;i<12;i++){
        const y=38+rand()*192,x=i*77-10;
        rect(x,y,73,540-y,pickInk("建物",deep));
        for(let j=0;j<5;j++)for(let k=y+9;k<540;k+=14){
          const p=x+j*13,q=.5+.5*cos(p*.013+k*v*.012-t*2);
          rect(p+6,k,9,8,pickInk("窓",C[(i+floor(k/90))%3+1]),L*(.04+q**4*(.6+.38*rand())));
          if(q>.95&&j===2)glow(p,k,31,pickInk("照明",C[2]),q*.22);
        }
      }break;
    case 4:
      skyline(540,172,54);
      for(const side of [-1,1])line(448,232,450+side*123,540,pickInk("支柱",C[0]),17);
      for(const r of [65,141,191,200])arc(450,232,r,pickInk("支柱",C[2]),2,.69*L);
      for(let i=0;i<v;i++){
        const a=i*T/v+t*.23,X=450+200*cos(a),Y=232+200*sin(a);
        line(450,232,X,Y,pickInk("フレーム",C[1]),2,.74);
        for(let j=1;j<=11;j++){
          const x=450+16*j*cos(a),y=232+16*j*sin(a);
          arc(x,y,3,pickInk("フレーム",C[(i+j)%4]),0,L*(.54+.45*cos(t*4-j*.9+i*.6)));
        }
        line(X,Y,X,Y+13,pickInk("フレーム",C[3]),1.5);
        rect(X-8,Y+12,16,15,pickInk("客車",ink));rect(X-7,Y+13,14,9,pickInk("客車",C[i%3+1]),L);
        glow(X,Y+17,24,pickInk("電飾",C[2]),.55);
      }
      bulb(450,232,16,pickInk("電飾",C[3]));break;
    case 5:
      rect(0,0,900,540,pickInk("路面",ink));
      for(const side of [-1,1]){
        for(let j=-8;j<=8;j++){
          rect(444+j*22,236+side*205,12,67,pickInk("白線",C[3]),.48);
          rect(419+side*303,264+j*22,62,12,pickInk("白線",C[3]),.48);
        }
        g.save();g.translate(450,270);g.rotate(side*.58);
        for(let j=-16;j<=16;j++)rect(j*22,-43,12,86,pickInk("人",C[2]),.32);
        g.restore();
      }
      for(let i=0;i<v;i++){
        const u=wrap(rand()+t*(.06+.05*rand())),b=rand()*64-32;
        const x=450+(u-.5)*840,y=270+(i%2?1:-1)*(u-.5)*553+b;
        const r=7+rand()*8;
        arc(x+3,y+6,r,pickInk("人",deep));arc(x,y,r,pickInk("人",C[i%4]),0,L);
        for(let k=0;k<8;k++)line(x,y,x+r*cos(k*T/8),y+r*sin(k*T/8),pickInk("傘",ink),1,.31);
        arc(x,y,2,pickInk("傘",C[3]));
      }break;
    case 6:{
      skyline(422,191,52,0,.72);rect(0,422,900,118,pickInk("橋",ink));
      for(let i=0;i<180;i++){
        const x=i*5,y=69+162*(1-((x-450)/256)**2);
        const Y=x<194||x>706?69+Math.abs(x<194?194-x:x-706)*1.13:y;
        if(i%4===0)line(x,Y,x,315,pickInk("橋",C[2]),1.5,.52);
        if(i%2===0)bulb(x,Y,2.4,pickInk("照明",C[3]));
        rect(x,425+rand()*113,6+rand()*30,2,pickInk("照明",C[2]),rand()*.36);
      }
      for(const x of [194,706]){
        rect(x-10,49,20,377,pickInk("照明",mix(.6)));rect(x-9,49,3,374,pickInk("照明",C[2]),.7);bulb(x,49,5,pickInk("照明",C[3]));
      }
      rect(0,314,900,18,pickInk("車体",deep));
      const x=wrap(t*184+830,900+v*99)-v*99;
      for(let i=0;i<v;i++){
        const X=x+99*i;
        rect(X,280,96,33,pickInk("車体",C[1]));rect(X,306,96,5,pickInk("車体",C[2]));
        for(let j=0;j<6;j++)rect(X+4+15*j,285,12,14,pickInk("車体",C[3]),L*.85);
      }
      bulb(x+v*99,298,5,pickInk("ライト",C[3]));break;
    }
    case 7:
      rect(0,0,900,540,pickInk("壁",deep));
      for(let i=31;i>=0;i--){
        const z=wrap(i-t*5,32),r=800/(1+z),x=450+v*sin(t+z*.035)*z/(z+5);
        arc(x,270,r,pickInk("照明",C[i%4===0?3:1]),1+r*.034,L*.65);
        for(let k=0;k<8;k++){
          const b=k*T/8+PI/8;
          arc(x+r*cos(b),270+r*sin(b),1+r*.035,pickInk("照明",C[2]),0,L);
        }
      }break;
    case 8:
      skyline(202,38,27);rect(0,202,900,338,pickInk("滑走路",deep));
      for(const side of [-1,1])line(450,202,450+side*355,540,pickInk("滑走路",C[1]),2,.77);
      for(let i=0;i<v;i++){
        const u=wrap((i+t*3)/v)**2,y=202+360*u;
        for(const lane of [-1.6,-1,0,1,1.6])bulb(450+lane*(6+368*u),y,1+u*5,pickInk("誘導灯",C[lane===0?3:2]));
        rect(450-4*u,y,8*u,22*u,pickInk("誘導灯",C[3]),.8);
      }break;
    case 9:
      rect(0,0,900,540,pickInk("背景",ink));
      g.globalCompositeOperation='lighter';
      for(let i=0;i<43;i++){
        const x=wrap(rand()*1200-t*44,1200)-150,y=85+rand()*405,r=v*(.45+.73*rand()),c=C[i%4];
        arc(x,y,r,pickInk("玉ぼけ",c),0,.24*L);arc(x,y,r,pickInk("玉ぼけ",c),2,.31*L);glow(x,y,1.66*r,pickInk("玉ぼけ",c),.26);
      }
      g.globalCompositeOperation='source-over';
      for(let i=0;i<245;i++){
        const x=rand()*900,r=1+rand()**3*6,y=wrap(rand()*650+t*r*13,650)-35;
        line(x,y,x,y-6*r,pickInk("雨筋",C[3]),r*.55,.13);
        arc(x,y,r,pickInk("雨滴",ink),0,.61);arc(x,y,r,pickInk("雨滴",C[3]),1.1,L*.76,.18,2.4);arc(x-r*.26,y-r*.45,r*.24,pickInk("雨滴",C[3]),0,L);
      }break;
    case 10:
      rect(0,0,900,540,pickInk("路面",deep));
      for(let i=0;i<8;i++){
        g.save();g.translate(450,270);g.rotate(i*T/8);
        rect(162,-37,390,74,pickInk("路面",mix(.28)));
        for(let j=0;j<7;j++){
          const x=194+wrap(rand()*360+t*(j%2?89:-89),360),y=j%2?16:-16;
          line(x,y,x+(j%2?-25:25),y,pickInk("車線",C[j%2?2:3]),3,L);bulb(x,y,2,pickInk("車線",C[3]));
        }
        g.restore();
      }
      arc(450,270,163,pickInk("中央島",mix(.35)),88);arc(450,270,163,pickInk("中央島",C[1]),1.6);
      for(let i=0;i<v;i++){
        const r=i%2?141:185,b=rand()*T+t*(i%2?.59:.78),c=C[i%3+1];
        arc(450,270,r,pickInk("車",c),5,.74*L,b-.19,b);
        bulb(450+r*cos(b),270+r*sin(b),3,pickInk("車",c));
      }
      for(let j=0;j<24;j++)bulb(450+100*cos(j*T/24),270+100*sin(j*T/24),2.5,pickInk("車",C[2]));
      break;
    case 11:{
      rect(0,0,900,540,pickInk("地色",ink));
      const paths=[
        [[-1,1],[1,1],[2,2],[4,2],[5,3],[7,3],[8,2],[10,2]],
        [[0,5],[2,5],[3,4],[4,4],[5,3],[5,1],[6,0],[10,0]],
        [[1,-1],[1,1],[1,3],[2,4],[3,4],[5,4],[6,5],[9,5]],
        [[0,3],[2,3],[3,2],[4,2],[5,1],[7,1],[8,2],[8,6]]
      ];
      for(const [i,path] of paths.entries()){
        const pts=[];
        for(let j=1;j<path.length;j++){
          const [x,y]=path[j-1],[X,Y]=path[j],n=max(Math.abs(X-x),Math.abs(Y-y));
          for(let k=0;k<n;k++)pts.push([45+90*(x+(X-x)*k/n),45+90*(y+(Y-y)*k/n)]);
        }
        pts.push(path.at(-1).map(x=>45+90*x));
        for(let j=1;j<pts.length;j++)line(...pts[j-1],...pts[j],pickInk("路線",C[i]),9,.83);
        for(const [x,y] of pts){arc(x,y,9,pickInk("駅",C[i]));arc(x,y,5,pickInk("駅",ink))}
        const len=pts.length-1;
        for(let j=0;j<3;j++){
          const h=wrap(t*(.72+i*.08)+j*len/3+i*.48,len*2),p=min(h,len*2-h),k=min(len-1,floor(p));
          const u=min(1,(p-k)/(1-v/100)),f=u*u*(3-2*u);
          const [x,y]=pts[k].map((q,d)=>q+(pts[k+1][d]-q)*f);
          glow(x,y,37,pickInk("列車",C[i]));bulb(x,y,6,pickInk("列車",C[3]));
        }
      }break;
    }
  }
  g.restore();
}
