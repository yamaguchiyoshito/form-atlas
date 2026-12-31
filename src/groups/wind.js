// Keep geometry seeded and evaluate wind at the requested frame for reproducible exports.
const windStudies=[
  ['Moonlit Meadow','月下の草波','手前ほど長い草を重ね、風の山を左から右へ送ります。','草の密度を上げると、穂の先端が描く波が見えてきます。','草の本数',620,80,1100,3],
  ['Fern Study','シダの羽状葉','曲がった軸に左右一対の小葉を並べ、先端に向かって揺れを遅らせます。','小葉の段数を減らして軸の曲がりを観察してください。','小葉の段数',23,7,39,3],
  ['Seed Flight','綿毛の旅立ち','放射状の綿毛が一本ずつ離れ、風に乗って弧を描きます。','本数を減らすと、一粒が飛び立つ様子を追えます。','綿毛の本数',128,30,210,0],
  ['Samara','カエデの翼果','対になった翼の見かけの長さと明るさを変え、回転しながら降りる種を描きます。','翼が細い線になる瞬間をコマ送りで見てください。','翼果の数',35,4,70,1],
  ['Petal Drift','花吹雪','五弁の花をつけた枝の下を、花びらが表裏を返しながら横切ります。','花びらを増やすと風が強まる位置が分かります。','舞う花びら',115,12,250,2],
  ['Bamboo Grove','竹林の葉擦れ','節ごとに細い枝を伸ばし、幹のゆっくりした動きに葉先の細かな振動を重ねます。','幹の数を減らすと、節ごとに揺れの幅が違うことが分かります。','竹の本数',12,4,23,3],
  ['Willow Curtain','柳の波紋','上から垂れる枝の先へ揺れを伝え、葉の列を波打たせます。','枝を増やして風の通り道を探してください。','枝の本数',31,7,55,0],
  ['Floating Garden','睡蓮の水鏡','切れ目のある浮き葉と幾層もの花弁を水面に浮かべ、周囲に楕円の波を広げます。','葉を少なくすると波紋の重なりが見えます。','浮き葉の枚数',23,4,45,2],
  ['Golden Angle','ひまわりの種の渦','黄金角で種を一粒ずつ配置し、風で傾く花の中心に二方向のらせんを浮かべます。','種を増やし、逆向きのらせんを目でたどってください。','種の数',610,70,1080,1],
  ['Wind Tree','枝分かれと突風','枝を再帰的に分け、幹から小枝へ風の力を伝えます。','分岐を浅くすると、幹のわずかな傾きが先端で大きくなる様子が見えます。','分岐の深さ',8,4,9,3],
  ['Silver Plumes','ススキの逆光','細い穂を束ね、風に合わせて光を返す面を移動させます。','束の数を減らし、茎と穂の揺れの差を見てください。','穂の本数',30,6,54,1],
  ['Leaf Eddy','落ち葉のつむじ風','高さによって幅の違う渦に葉を巻き上げ、手前の葉ほど大きく明るく描きます。','葉を増やすと渦の立体的な輪郭が見えてきます。','落ち葉の枚数',240,30,480,0]
];
export const study_wind={
  title:'風と植物の動き',
  studies:windStudies.map(([name,label,description,tip,key,value,min,max,color],id)=>({
    name,label,description,tip,color,animated:true,
    params:[[key,value,min,max],['風の強さ％',100,5,180],['速度％',100,10,220]],
    draw:scene=>windFrame(id,scene)
  }))
};

function windFrame(id,{ctx:g,pickInk=(_,ink)=>ink,frame,seed,values:[n,strength,speed],palette:C,d3}){
  const {PI,sin,cos,sqrt,abs,atan2}=Math,T=PI*2,t=frame*speed/3200,w=strength/100;
  let z=seed;
  const rand=()=> (z=Math.imul(z,1664525)+1013904223>>>0)/4294967296;
  const gust=(x,d=0)=>w*(.52+.48*sin(t*1.65-x*.011-d)+.21*sin(3*t-x*.023-d));
  const ink='#070e20',color=d3.interpolateRgbBasis([ink,...C]);
  function oval(x,y,a,b,angle,c,alpha=1){
    g.globalAlpha=alpha;g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,angle,0,T);g.fill();
  }
  function stroke(c,width,alpha){
    g.globalAlpha=alpha;g.lineWidth=width;g.strokeStyle=c;g.stroke();
  }
  function line(x,y,X,Y,c,width=1,alpha=1){
    g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);stroke(c,width,alpha);
  }
  function curve(x,y,u,v,X,Y,c,width,alpha=1){
    g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(u,v,X,Y);stroke(c,width,alpha);
  }
  function leaf(x,y,a,l,r,c,alpha=1){
    const X=l*cos(a),Y=l*sin(a),u=r*sin(a),v=r*cos(a);
    g.beginPath();g.moveTo(x,y);
    g.quadraticCurveTo(x+X*.4+u,y+Y*.4-v,x+X,y+Y);
    g.quadraticCurveTo(x+X*.63-u,y+Y*.63+v,x,y);
    g.fillStyle=c;g.globalAlpha=alpha;g.fill();
  }
  function halo(x,y,r,c,alpha){
    const h=g.createRadialGradient(x,y,0,x,y,r);
    h.addColorStop(0,c);h.addColorStop(1,c+'00');oval(x,y,r,r,0,h,alpha);
  }
  g.save();g.lineCap='round';
  const sky=g.createLinearGradient(0,0,0,540);
  sky.addColorStop(0,ink);sky.addColorStop(.73,color(.37));sky.addColorStop(1,color(.08));
  g.fillStyle=pickInk("夜空",sky);g.fillRect(0,0,900,540);
  if([0,4,5,6,9,10].includes(id)){
    const x=id===9?290:656,y=id===10?225:146;
    halo(x,y,258,pickInk("月",C[2]),.46);oval(x,y,73,73,0,pickInk("月",C[3]),.96);
  }
  for(let i=0;i<125;i++){
    const x=rand()*940-20,y=rand()*540,r=rand()**4*2+.36;
    oval(x+12*w*sin(t*.6+i),y+9*cos(t+i),r,r,0,pickInk("浮遊物",C[3]),.2+.17*sin(i+t));
  }
  switch(id){
    case 0:
      for(let i=0;i<n;i++){
        const d=i/n,x=rand()*1070-120,y=336+d*250+rand()*17;
        const h=(95+rand()*133)*(.6+.79*d),dx=h*(.15*gust(x,3*d)+.15*rand()-.05);
        const X=x+dx,Y=y-h+dx*.32+23*sin(x*.009+d);
        curve(x,y,x,y-h*.52,X,Y,pickInk("草",color(.14+.53*rand())),1+2*d);
        leaf(X,Y,atan2(-h*.48,2*dx),12+24*d,2+d,pickInk("穂先",C[i%6===0?3:2]),.45+.5*rand());
        if(i%24===0)halo(X,Y,12,C[3],.55);
      }break;
    case 1:
      for(let k=0;k<7;k++){
        const x=90+k*111,h=282+rand()*204,lean=rand()*174-92;
        const pos=u=>[x+(lean+52*gust(x,u))*u*u,559-h*u];
        for(let j=1;j<=n;j++){
          const u=j/n,[X,Y]=pos(u),[a,b]=pos(u-1/n);
          line(a,b,X,Y,pickInk("茎",C[2]),4-3*u);
          const l=86*sin(PI*u)**.57+7,angle=atan2(Y-b,X-a);
          for(const side of [-1,1])leaf(X,Y,angle+side*(1.1-.5*u),l,l*.18,pickInk("小葉",color(.32+.51*u+.13*rand())));
        }
      }break;
    case 2:{
      const x=242+32*gust(230),y=253+10*sin(t);
      curve(144,551,139,342,x,y,pickInk("茎",C[2]),5);halo(x,y,145,C[2],.36);
      for(let i=0;i<n;i++){
        const a=i*2.39996,r=52+rand()*53,u=Math.max(0,((rand()+t*.106)%1-.63)/.37);
        const X=x+r*cos(a)+u*785,Y=y+r*sin(a)-u*(103+rand()*141)+u*w*68*sin(i+t*2);
        const b=a*(1-Math.min(1,u*6))+(-1.04+.44*sin(i+t))*Math.min(1,u*6);
        const A=X-34*cos(b),B=Y-34*sin(b);
        if(!u)line(x,y,A,B,pickInk("綿毛",C[2]),.7,.43);
        line(A,B,X,Y,pickInk("綿毛",C[3]),1,.73);oval(A,B,4,1.7,b,pickInk("軸",C[1]));
        for(let j=-5;j<=5;j++)line(X,Y,X+18*cos(b+j*.27),Y+18*sin(b+j*.27),pickInk("軸",C[3]),.74,.74);
      }break;
    }
    case 3:
      for(let i=0;i<n;i++){
        const d=.38+rand(),a=t*(2+d)+i,x=(rand()*1160+80*w*t)%1160-130+47*cos(a);
        const y=(rand()*680+62*t*d)%680-50+14*sin(a);
        for(const side of [-1,1]){
          const b=-PI/2+side*1.28*sin(a)+.22;
          leaf(x,y,b,63*d,22*d,pickInk("翼",C[side===1?2:1]),.84);
          line(x,y,x+53*d*cos(b),y+53*d*sin(b),pickInk("筋",C[3]),.82);
        }
        oval(x,y,6*d,4*d,a,pickInk("種",C[3]));
      }break;
    case 4:
      for(let j=0;j<3;j++){
        let x=-20,y=255-j*107;
        for(let k=0;k<12;k++){
          const X=x+36+rand()*36,Y=y-23+rand()*30+gust(x)*6;
          line(x,y,X,Y,pickInk("小枝",ink),14-k);x=X;y=Y;
          const u=x+46,v=y-44+rand()*85;
          line(x,y,u,v,pickInk("小枝",ink),3);
          for(let f=0;f<5;f++){
            const a=u+rand()*61-31,b=v+rand()*47-23,r=4+rand()*7;
            for(let h=0;h<5;h++)oval(a+r*cos(h*T/5),b+r*sin(h*T/5),r,r*.65,h*T/5,pickInk("花",C[f%3?2:3]),.88);
            oval(a,b,3,3,0,pickInk("花",C[1]));
          }
        }
      }
      for(let i=0;i<n;i++){
        const x=(rand()*1100+t*w*94)%1100-100,y=(rand()*670+t*61)%670-54;
        oval(x+42*sin(t*2+i),y+18*cos(i+t),5+rand()*9,1+4*abs(cos(i+3*t)),t+i,pickInk("花吹雪",C[i%3?2:3]));
      }break;
    case 5:
      for(let i=0;i<n;i++){
        const x=rand()*940-20,d=.3+.7*i/n,lean=rand()*120-55;
        let a=x,b=570;
        for(let j=1;j<9;j++){
          const X=x+lean*j/8+gust(x,j*.13)*j*j*.58,Y=570-j*82;
          line(a,b,X,Y,pickInk("茎",color(.56*d)),22*d);line(a-4*d,b,X-4*d,Y,pickInk("節",C[2]),2*d,.53);
          line(X-12*d,Y,X+12*d,Y,pickInk("節",C[2]),4*d);
          const side=rand()<.5?1:-1;
          for(let k=0;k<8;k++)leaf(X,Y,(side===1?0:PI)+rand()*1.9-.95+.25*w*sin(t*3+j+k),40+71*rand(),8+10*d,pickInk("葉",color(d*(.4+rand()*.43))));
          a=X;b=Y;
        }
      }break;
    case 6:
      for(let i=0;i<n;i++){
        const x=rand()*1020-96,h=115+rand()*415;
        let a=x,b=-12;
        for(let j=1;j<=26;j++){
          const u=j/26,X=x+u*92*gust(x,u*3),Y=-12+h*u;
          line(a,b,X,Y,pickInk("枝",C[1]),1.6);
          leaf(X,Y,1.31+.7*(j%2?1:-1)-gust(x,u*3)*.41,17+23*rand(),7,pickInk("葉",color(.29+rand()*.58)));
          a=X;b=Y;
        }
      }break;
    case 7:
      for(let i=0;i<n;i++){
        const x=rand()*880+10+18*w*sin(i+t),y=rand()*474+36+7*cos(t*2+i),r=35+rand()*59;
        const u=(t*.42+i*.39)%1;
        g.beginPath();g.ellipse(x,y,r*(1+u),.49*r*(1+u),0,0,T);stroke(pickInk("水紋",C[2]),1.3,1-u);
        g.beginPath();g.moveTo(x,y);g.ellipse(x,y,r,r*.54,0,i,i+5.79);
        g.fillStyle=pickInk("浮葉",color(.22+rand()*.31));g.globalAlpha=1;g.fill();
        if(i%4===0){
          for(let j=0;j<18;j++){
            const a=j*2.4,l=r*(.67-.022*j);
            leaf(x,y-11,a,l,l*.51,pickInk("花弁",C[j<9?2:3]),.87);
          }
          oval(x,y-11,7,5,0,pickInk("花芯",C[1]));
        }
      }break;
    case 8:{
      const x=450+54*gust(450),y=255+13*sin(t),radius=126;
      curve(410,560,401,377,x,y,pickInk("茎",C[1]),14);
      for(let i=0;i<66;i++){
        const a=T*i/66+.12*w*sin(t);
        leaf(x+93*cos(a),y+93*sin(a),a,113+32*rand()+9*sin(t*3+i),44,pickInk("花弁",C[i%2?2:3]),.96);
      }
      oval(x,y,radius,radius,0,pickInk("種の地",ink));
      for(let i=0;i<n;i++){
        const a=i*PI*(3-sqrt(5))+.19*w*sin(t),r=121*sqrt(i/n),b=91/sqrt(n);
        oval(x+r*cos(a),y+r*sin(a),b,b*.73,a,pickInk("種",color(.21+.58*r/121+.1*sin(a+t))));
      }break;
    }
    case 9:{
      function branch(x,y,a,l,k){
        const b=a+.067*gust(x,k*.45),X=x+l*sin(b),Y=y-l*cos(b);
        line(x,y,X,Y,pickInk("枝",color(.11+.19*(1-k/n))),.9+15*(k/n)**2);
        if(k){
          branch(X,Y,b-.26-rand()*.48,l*(.66+.14*rand()),k-1);
          branch(X,Y,b+.29+rand()*.44,l*(.68+.13*rand()),k-1);
        }else for(let i=0;i<5;i++)leaf(X,Y,b+i*1.26+t*.15,9+rand()*19,10,pickInk("葉",color(.31+rand()*.62)));
      }
      branch(420,546,-.15,127,n);break;
    }
    case 10:
      for(let i=0;i<n;i++){
        const x=rand()*1050-158,h=182+rand()*224,a=.31*gust(x)+rand()*.59-.3;
        const X=x+h*sin(a)*.56,Y=563-h*cos(a);
        curve(x,555,x,Y+102,X,Y,pickInk("茎",C[1]),2.1);
        for(let j=0;j<65;j++){
          const u=j/65,b=a+.51*u+.15*w*sin(t*2+i),l=28+rand()*62*(1-u);
          const A=X+116*u*sin(b),B=Y-116*u*cos(b),q=b+(rand()-.5)*.82;
          line(A,B,A+l*sin(q),B-l*cos(q),pickInk("穂",C[j%3?3:2]),.9,.36+.34*cos(q*3+t+i));
        }
      }break;
    case 11:
      for(let i=0;i<n;i++){
        const u=(rand()+t*.13)%1,a=i+t*(1.3+rand())*w,r=39+302*u;
        const x=435+r*cos(a)+76*sin(5*u+t),y=616-710*u+r*.25*sin(a),d=.64+.36*sin(a);
        leaf(x,y,cos(a)*.76+t+i,44*d,18*d,pickInk("落ち葉",color(.29+.68*d)),.93);
      }break;
  }
  g.restore();
}
