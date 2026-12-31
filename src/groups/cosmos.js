// Stylized skies. All motion is a function of frame, so seeking needs no history.
const cosmosStudies = [
  ['Spiral Atlas','渦巻銀河','星の距離に応じて回転をずらし、淡い腕の中に星団を散らします。','腕を一本にして、中心と外縁の速度を比べてください。','腕の数',3,1,7,2],
  ['Diamond Ring','皆既日食','月の縁から光が漏れ、コロナの細い筋が浮かびます。','ずれを小さくすると光輪が一周つながります。','中心のずれ',9,0,65,1],
  ['Twin Suns','連星の公転','共通の中心を回る二つの恒星を、過去の光跡とともに描きます。','比を大きくすると一方の軌道だけが小さくなります。','軌道半径比％',65,15,100,0],
  ['Dust and Ion','彗星の二つの尾','直線に伸びる細い尾と、弧を描く塵の尾を重ねます。','塵の曲がりを変えて二つの尾を分けてください。','塵の曲がり',145,0,215,0],
  ['Ring Plane','環を持つ惑星','縞のある球の手前と奥に、隙間のある環を描き分けます。','環を寝かせると細い線に近づきます。','環の開き％',32,3,58,1],
  ['Radiant','流星群の放射点','一点から放射状に伸びる軌跡を、速度と明るさの異なる線で描きます。','流星を増やして、線を逆にたどってください。','流星の数',90,10,220,0],
  ['Polar Exposure','星の日周運動','天の極を中心に、露光中の光を円弧として残します。','露光角を広げると点が同心円へ変わります。','露光角度',42,2,180,3],
  ['Transit','惑星通過と光度曲線','恒星の前を通る惑星と、隠れた面積に応じた減光の模式図を同期します。','惑星を大きくすると下の曲線の谷が深くなります。','惑星の半径',33,8,65,1],
  ['Pulsar Sweep','パルサーの光束','回転する二本の光束と、外へ広がるパルスを重ねます。','開き角を絞ると細い光線になります。','光束の開き角',18,3,48,2],
  ['Einstein Arc','重力レンズの光弧','背景の光源が円環状の像に分かれる様子を、長さの違う弧で表現します。','位置のずれを小さくすると弧が環に近づきます。','光源のずれ',43,0,90,0],
  ['Stellar Nursery','星雲のフィラメント','波打つガスの層を重ね、濃い部分に小さな星を灯します。','波の高さを変えると筋の交点が移ります。','波の高さ',91,10,145,2],
  ['Light Tunnel','星間飛行','奥行きの逆数で星を投影し、近づくほど長くなる光跡を描きます。','飛行の向きを変えると消失点が左右に移ります。','消失点の横位置',450,80,820,0]
];
export const study_cosmos={
  title:'宇宙と天体',
  studies:cosmosStudies.map(([name,label,description,tip,key,value,min,max,color],id)=>({
    name,label,description,tip,color,animated:true,
    params:[[key,value,min,max],['速度％',100,10,220],['光の強さ％',100,25,150]],
    draw:scene=>cosmosFrame(id,scene)
  }))
};

function cosmosFrame(id,{ctx:g,pickInk=(_,ink)=>ink,seed,frame,values:[v,speed,light],palette:C}){
  const {sin,cos,PI,pow}=Math,T=2*PI,t=frame*speed/3600,sky='#040716';
  let state=seed;
  const rand=()=> (state=Math.imul(state,1664525)+1013904223>>>0)/4294967296;
  function dot(x,y,r,c,a=1){
    g.globalAlpha=Math.min(1,a*light/100);g.fillStyle=c;
    g.beginPath();g.arc(x,y,r,0,T);g.fill();
  }
  function glow(x,y,r,c,a){
    const h=g.createRadialGradient(x,y,0,x,y,r);
    h.addColorStop(0,c);h.addColorStop(.32,c+'55');h.addColorStop(1,c+'00');
    dot(x,y,r,h,a);
  }
  function arc(x,y,r,ry,a,b,c,w,alpha){
    g.globalAlpha=Math.min(1,alpha*light/100);g.strokeStyle=c;g.lineWidth=w;
    g.beginPath();g.ellipse(x,y,r,ry,0,a,b);g.stroke();
  }
  function ray(x,y,X,Y,c,w,a){
    const h=g.createLinearGradient(x,y,X,Y);
    h.addColorStop(0,c+'00');h.addColorStop(1,c);
    g.strokeStyle=h;g.lineWidth=w;g.globalAlpha=Math.min(1,a*light/100);
    g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();
  }
  function sun(x,y,r,c){
    glow(x,y,3*r,c,.66);glow(x,y,1.4*r,c,.86);
    const h=g.createRadialGradient(x,y,0,x,y,r);
    h.addColorStop(0,C[3]);h.addColorStop(.81,c);h.addColorStop(1,C[0]);
    dot(x,y,r,h);
  }
  g.save();g.fillStyle=pickInk("宇宙",sky);g.fillRect(0,0,900,540);g.translate(450,270);
  g.globalCompositeOperation='lighter';
  glow(0,0,485,C[0],.23);
  for(let i=0;i<600;i++){
    const x=rand()*900-450,y=rand()*540-270,r=.28+pow(rand(),6)*1.22;
    dot(x,y,r,pickInk("星",C[i%4]),.43+.27*sin(i+2*t));
    if(r>1.34)glow(x,y,7,C[2],.28);
  }
  switch(id){
    case 0:
      g.rotate(-.35);g.scale(1,.59);
      for(let i=0;i<5400;i++){
        const u=rand(),r=390*u,a=i%v*T/v+5*Math.sqrt(u)+t*.42/(u+.32)+pow(rand(),3)*1.7;
        const x=r*cos(a)+rand()*16,y=r*sin(a)+rand()*16;
        dot(x,y,.4+rand()*1.25,pickInk("星団",C[i%4]),.72-.55*u);
        if(i%12===0)glow(x,y,12+rand()*26,pickInk("銀河の腕",C[i%3]),.15);
      }
      glow(0,0,171,pickInk("銀河の中心",C[1]),1);glow(0,0,87,pickInk("銀河の中心",C[3]),1);break;
    case 1:{
      glow(0,0,350,pickInk("コロナ",C[1]),.87);
      for(let i=0;i<2100;i++){
        const a=rand()*T,r=130+rand()*(38+89*pow(cos(5*a+.24*sin(t)+sin(7*a)),6));
        ray(r*cos(a),r*sin(a),115*cos(a),115*sin(a),pickInk("コロナ",C[i%4]),1.6,.21);
      }
      dot(0,0,126,pickInk("太陽",C[3]));
      g.globalCompositeOperation='source-over';g.globalAlpha=1;g.fillStyle=pickInk("月",sky);
      g.beginPath();g.arc(-v*cos(t),-v*sin(t),124,0,T);g.fill();
      g.globalCompositeOperation='lighter';glow(126*cos(t),126*sin(t),56,C[3],1);break;
    }
    case 2:
      g.rotate(-.29);
      for(const r of [215,-2.15*v]){
        const c=r>0?C[2]:C[1];
        for(let i=0;i<310;i++){
          const a=t-i*.016;
          dot(r*cos(a),r*.63*sin(a),2.7-i*.007,pickInk("軌道",c),.57-i*.0018);
        }
        sun(r*cos(t),r*.63*sin(t),r>0?31:43,pickInk("連星",c));
      }break;
    case 3:
      g.translate(-205+36*sin(t),100+23*cos(t));g.rotate(-.43);
      for(let i=0;i<4600;i++){
        const u=(rand()+t*.38)%1,x=662*u;
        const y=u*(i%3?v*u+120*(rand()-.5):19*sin(10*u-t*3)+38*(rand()-.5));
        dot(x,y,rand()*2+.5,pickInk("尾",i%3?C[2]:C[1]),.45*(1-u));
        if(i%32===0)glow(x,y,35,C[2],.18*(1-u));
      }
      sun(0,0,17,pickInk("彗星の核",C[3]));break;
    case 4:{
      g.rotate(-.33);glow(0,0,260,C[0],.65);
      const rings=a=>{
        for(let r=166;r<345;r+=1.4){
          if(r>257&&r<275)continue;
          arc(0,0,r,r*v/100,a,a+PI,pickInk("環",C[Math.floor(r/24)%4]),1.24,.15+.72*rand());
        }
      };
      rings(PI);
      g.globalCompositeOperation='source-over';
      g.save();g.beginPath();g.arc(0,0,133,0,T);g.clip();g.globalAlpha=1;g.fillStyle=sky;g.fillRect(-133,-133,266,266);
      for(let y=-135;y<135;y+=3){
        const dy=5*sin(y*.13+t);
        arc(0,y,141,10+dy,0,PI,pickInk("環",C[Math.floor((y+135)/19)%4]),4,.43+.57*rand());
      }
      const shade=g.createRadialGradient(-78,-65,12,-78,-65,224);
      shade.addColorStop(0,'#ffffff44');shade.addColorStop(.54,'#07091a44');shade.addColorStop(1,sky);
      dot(0,0,135,pickInk("惑星",shade),4);g.restore();
      g.globalCompositeOperation='lighter';rings(0);break;
    }
    case 5:case 11:
      g.translate(id===5?-120:v-450,id===5?-96:0);
      for(let i=0;i<(id===5?v:900);i++){
        const a=rand()*T,u=(rand()+t*(.13+.45*rand()))%1;
        const r=id===5?u*670:32/(1.045-u),back=r*(1-(id===5?.44:.00083*r));
        ray(back*cos(a),back*sin(a),r*cos(a),r*sin(a),pickInk("流星",C[i%4]),.45+r*.004,.9);
        if(id===5)glow(r*cos(a),r*sin(a),6,C[3],.72);
      }break;
    case 6:
      g.translate(-82,-62);
      for(let i=0;i<840;i++){
        const a=rand()*T+t*.22,r=rand()*603;
        arc(0,0,r,r,a,a+v*PI/180,pickInk("日周の弧",C[i%4]),.4+rand(),rand()*.56);
        dot(r*cos(a),r*sin(a),1,pickInk("星の先端",C[3]),.84);
      }break;
    case 7:{
      const x=308*sin(t),drop=u=>v*1.26*Math.min(1,Math.max(0,(143+v-Math.abs(u))/(2*v)));
      sun(0,-61,148,pickInk("恒星",C[2]));
      g.globalCompositeOperation='source-over';dot(x,-23,v,pickInk("惑星",sky),4);
      for(let i=-310;i<=310;i++)dot(i,126+drop(i),1.1,pickInk("測光点",C[2]));
      dot(x,126+drop(x),5,pickInk("測光点",C[3]));glow(x,126+drop(x),21,C[3],.8);break;
    }
    case 8:
      for(let i=0;i<8;i++){
        const r=50*((i+t*1.7)%8);
        arc(0,0,r,r,0,T,pickInk("磁力線",C[2]),2,.49*(1-r/400));
      }
      g.rotate(t);
      for(let i=0;i<530;i++){
        const a=(rand()-.5)*v*PI/180,r=480*(rand()+.15)*(i%2?1:-1);
        ray(r*cos(a),r*sin(a),0,0,pickInk("ビーム",C[i%4]),1.7,.23);
      }
      sun(0,0,24,pickInk("中心星",C[3]));break;
    case 9:
      for(let i=0;i<360;i++){
        const a=t*.55+(i%2)*PI+rand()*.14,r=153+(i%2?1:-1)*v*.35+rand()*rand()*31;
        const span=PI*(1-v/119)*(i%2?.65:1);
        arc(0,0,r,r,a-span/2,a+span/2,pickInk("光の弧",C[i%4]),1.6,.11);
      }
      arc(0,0,138,138,0,T,pickInk("光の弧",C[1]),1,.75);glow(0,0,264,C[0],.39);break;
    case 10:
      for(let i=0;i<1200;i++){
        const u=rand(),x=u*1020-510,y=v*sin(6*u+t+rand()*.67)+55*cos(14*u+t*2+i%4)+rand()*46-23;
        glow(x,y,rand()*65+10,pickInk("星雲",C[i%4]),.065);
        if(i%13===0)dot(x,y,rand()*2,pickInk("輝点",C[3]),.88);
      }break;
  }
  g.restore();
}
