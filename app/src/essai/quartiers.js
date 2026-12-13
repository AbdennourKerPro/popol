// Les positions sont exprimées dans le repère de la place, le canal longe l'axe X.
export function quartiers({scene,block,group,box,ball,pillar,plaque,house,tree,windowBay,finishFacade}){
  const cream=0xffefcf,blue=0x385578,glass=0x29465e,wood=0x975139,red=0xc04b38,
    tile=0xb84230,iron=0x293949,green=0x387969,yellow=0xffc258;
  const site=(x,z)=>group(block,x,0,z);
  const ramp=(p,x,y,z,w,c)=>{
    for(const s of [-1,1])box(p,x,y,z+s*.91,w,.16,2.1,c).rotation.x=.47*s;
  };
  function hall(p,w,h,color,roof){
    box(p,0,h/2,0,w,h,3.3,color,.06);
    for(const y of [.15,h-.07])box(p,0,y,0,w+.12,.22,3.42,cream);
    ramp(p,0,h+.37,0,w+.35,roof);
    for(const s of [-1,1]){
      const side=group(p,s*w/2,0,0);side.rotation.y=s*Math.PI/2;
      for(const x of [-.78,.78])windowBay(side,x,1.3,0,null,false);
      for(let j=0;j<9;j++)box(side,0,h+j*.087,0,3.3-j*.36,.1,.036,color);
      pillar(p,s*(w/2-.14),h*.5,1.7,.095,h,cream);
    }
    const rear=group(p,0,0,-1.67);rear.rotation.y=Math.PI;
    for(let i=-1;i<=1;i++)windowBay(rear,i*w*.29,1.28,0,green,false);
  }
  function sign(p,name,y,w,color='#2b5951',z=1.77){
    box(p,0,y,z,w+.14,.54,.11,cream);
    plaque(p,0,y,z+.064,name,w,.44,color);
  }
  function doors(p,x,z){
    for(const s of [-1,1]){
      box(p,x+s*.31,.91,z,.6,1.82,.12,green);
      box(p,x+s*.31,1.14,z+.075,.48,1.07,.05,glass);
      box(p,x+s*.1,.8,z+.13,.036,.34,.06,yellow);
    }
  }

  // Les deux ailes du quai et le boulevard côté voie ferrée.
  for(const s of [-1,1]){
    const x=s*15.5;
    box(block,x,-.31,-2,11,.62,10,0xdfc79c);
    box(block,x,-.31,4.95,11,.19,4.08,0x33b8bf);
    box(block,x,-.31,7.18,11,.62,1.98,0xd3b78c);
    for(let i=0;i<19;i++)for(const z of [2.91,6.27])
      box(block,s*(10.3+i*.577),.02,z,.55,.17,.31,cream,.02);
    for(let i=0;i<28;i++)box(block,s*(10.4+(i*3.23)%10),-.206,3.3+(i*.77)%2.68,.38,.012,.042,0x91e5db);
    for(let i=0;i<5;i++){
      const u=s*(10.5+i*2.35);
      box(block,u,.16,7.8,1.5,.32,.49,wood);
      for(let n=0;n<9;n++){
        ball(block,u-.6+n*.15,.38,7.8,.17,0x568444);
        ball(block,u-.6+n*.15,.51,7.8,.097,n%2?yellow:red);
      }
    }
    for(const u of [10.5,15.3,19.5]){
      pillar(block,u*s,1,2.61,.062,2,iron);
      ball(block,u*s,2.12,2.61,.2,cream);
      pillar(block,u*s,2.36,2.61,.255,.2,iron,.03);
    }
    for(const z of [3.18,6.08])for(const u of [12,16,19]){
      for(let j=0;j<4;j++)pillar(block,s*(u+j*.18),-.03,z,.06,.47,0x629358,.014);
    }
  }
  box(block,0,-.31,-13.5,42,.62,13,0x9abb68);
  box(block,0,-.09,-11.24,42,.2,5.75,0xdfc79c);
  box(block,0,-.07,-8,42,.18,1.68,0xb7a58e);
  for(let i=-19;i<=19;i+=2)box(block,i,.026,-8,.9,.01,.067,cream);
  for(let i=-20;i<=20;i++)ball(block,i,.45,-19.35,.67,0x528356);
  for(const [x,z,r] of [[-20,1.5,.88],[-20,-5.7,1.14],[-14,-6,.97],[-10.6,-5.3,.96],
    [20,1.46,.86],[15.05,-6.15,.88],[10.49,-5.46,.94],[20,-6,.92],
    [-20,-17,1.18],[-13,-18,1.1],[-11.9,-14.2,.89],[-5.7,-17.4,1.17],
    [-4.7,-13.8,.84],[4.3,-17,1.1],[12.1,-13.76,.86],[20,-17.5,1.2]])tree(x,z,r);

  const ecole=house(-17.51,-3.83,5.23,4,0xffdb94,blue,0x448483);
  finishFacade(ecole,5.23,blue);
  sign(ecole,'ÉCOLE',2.03,2,'#34516a',1.73);
  box(ecole,0,4.84,.6,1.08,1.59,1.15,cream);
  box(ecole,0,5.16,1.19,.76,.76,.065,glass);
  pillar(ecole,0,5.13,1.37,.31,.43,0xefaf3f,.14);
  ball(ecole,0,4.91,1.38,.096,wood);
  pillar(ecole,0,6.1,.6,1.17,1.12,blue,.05,4).rotation.y=Math.PI/4;
  for(let i=0;i<6;i++)for(let j=0;j<1+i%2;j++){
    const u=-18.26+(j-i%2*.5)*.49,z=-1.52+i*.48;
    box(block,u,.012,z,.48,.012,.48,cream);
    box(block,u,.021,z,.41,.01,.41,[0xe7a542,0xb07886,0x5ca7a1][i%3]);
  }
  const cantine=site(-12.29,-3.72);
  hall(cantine,4.15,2.8,0xf5ab77,tile);
  sign(cantine,'CANTINE',2.33,2.36,'#95412e');
  doors(cantine,0,1.71);
  for(const s of [-1,1]){
    windowBay(cantine,s*1.35,1.17,1.66,green,true);
    const table=group(cantine,s*1.02,0,3.5);
    for(const j of [-1,1]){
      box(table,j*.48,.31,0,.12,.6,.87,wood);
      box(table,0,.34,j*.53,1.54,.1,.25,0xbb744a);
      pillar(table,.34*j,.704,0,.16,.026,cream);
    }
    box(table,0,.64,0,1.55,.1,.7,wood);
  }

  const atelier=site(12.54,-3.73);
  hall(atelier,4.5,3.06,0xdda26c,blue);
  sign(atelier,'ATELIER',2.66,2.5);
  box(atelier,0,1.07,1.68,3.23,2.14,.08,iron);
  for(let i=0;i<4;i++)box(atelier,0,2.28-i*.12,1.75,3.39,.095,.1,0x799694);
  for(const s of [-1,1])for(let n=0;n<3;n++)pillar(atelier,1.86*s,.1+n*.18,2.25,.285,.17,iron);
  function van(parent,x,z,ambulance){
    const g=group(parent,x,0,z);
    box(g,0,.49,0,1.42,.51,2.56,ambulance?cream:yellow,.12);
    box(g,0,.903,-.19,1.29,.59,1.61,glass,.09);
    box(g,0,1.21,-.19,1.36,.1,1.65,ambulance?cream:yellow,.03);
    for(const s of [-1,1]){
      box(g,s*.46,.55,1.29,.32,.16,.048,cream);
      box(g,s*.64,.91,-.08,.06,.55,.1,iron);
      for(const side of [-1,1]){
        pillar(g,s*.699,.298,side*.8,.286,.18,iron).rotation.z=Math.PI/2;
        pillar(g,s*.8,.298,side*.8,.15,.043,cream).rotation.z=Math.PI/2;
      }
    }
    if(ambulance){
      box(g,0,1.03,-.52,1.45,1.24,1.6,cream,.05);
      box(g,0,.76,-.52,1.47,.16,1.61,blue);
      box(g,0,1.36,.49,.79,.18,.17,0x318bd8);
      for(const s of [-1,1])for(const h of [.14,.53])box(g,s*.73,1.26,-.46,.03,h,.67-h,blue);
    }
    return g;
  }
  van(atelier,0,2.65,false).rotation.y=.19;
  const hopital=site(17.79,-3.97);
  box(hopital,0,2.42,0,5.23,4.84,3.74,0xfff1d8,.1);
  for(let i=0;i<3;i++){
    box(hopital,0,1.67+i*1.56,0,5.5,.14,3.95,0x669296);
    for(const s of [-1,1]){
      for(let n=0;n<6;n++)box(hopital,n*.81-2.025,1+i*1.55,s*1.88,.69,.8,.08,glass);
      for(let n=0;n<4;n++)box(hopital,s*2.62,1+i*1.55,n*.81-1.22,.08,.8,.69,glass);
    }
  }
  box(hopital,0,2.75,1.94,1.91,5.5,.49,cream);
  for(const h of [.4,1.47])box(hopital,0,4.46,2.21,1.87-h,h,.09,0x2984b6);
  doors(hopital,0,2.21);
  box(hopital,0,2.13,2.61,3.42,.2,1.24,blue);
  sign(hopital,'HÔPITAL',2.43,2.41,'#284871',3.13);
  van(hopital,-1.34,4.17,true).rotation.y=.72;
  for(const h of [.12,.65])box(hopital,0,4.91,0,.77-h,.05,h,blue);

  const ferme=site(-16.55,-16.19);
  hall(ferme,4.44,2.85,0xb94230,blue);
  sign(ferme,'FERME',2.43,2.3,'#863826');
  for(const s of [-1,1]){
    box(ferme,s*.58,1,1.69,1.09,2,.08,wood);
    for(const j of [-1,1])box(ferme,s*.58,1,1.75,.083,2.19,.06,cream).rotation.z=j*.49;
    box(ferme,s*1.63,1.58,1.69,.55,.69,.08,glass);
  }
  pillar(ferme,2.94,2,0,.78,4,0xd1c4a4);
  for(const y of [1,2,3,4])pillar(ferme,2.94,y,0,.81,.083,iron);
  pillar(ferme,2.94,4.34,0,.87,.68,blue,.03);
  for(let i=0;i<4;i++){
    const x=-19.73+i*.52;
    box(block,x,.043,-14.06,.42,.08,3.6,wood);
    for(let n=0;n<9;n++)ball(block,x,.18,-15.58+n*.383,.212,i%2?0x4a8e44:0x9db740);
  }
  for(let i=0;i<6;i++)box(ferme,1.5+i%3*.56,.22+Math.floor(i/3)*.43,2.22,.52,.414,.61,yellow,.054);

  const eau=site(-8.57,-15.71);
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4;
    pillar(eau,1.16*Math.cos(a),2.29,1.16*Math.sin(a),.177,4.58,cream,.131);
  }
  for(const y of [1.32,3.64])pillar(eau,0,y,0,1.44,.22,0xddb984);
  pillar(eau,0,4.28,0,1.37,1.22,cream,2.04,24);
  pillar(eau,0,5.52,0,2.04,1.37,cream,2.04,24);
  for(const y of [4.95,6.13])pillar(eau,0,y,0,2.12,.15,green,2.12,24);
  pillar(eau,0,6.84,0,2.22,1.32,blue,.06,24);
  ball(eau,0,7.55,0,.15,yellow);
  sign(eau,'EAU',5.51,1.43,'#286b84',2.05);
  box(eau,0,.74,0,1.76,1.48,1.76,cream);
  box(eau,0,.64,.92,.72,1.28,.07,green);
  for(const z of [-.29,.29])pillar(eau,1.43,2.05,z,.034,4.1,iron);
  for(let j=0;j<12;j++)box(eau,1.43,.2+j*.326,0,.07,.045,.58,iron);
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8;
    pillar(eau,2.06*Math.sin(a),6.36,2.06*Math.cos(a),.024,.46,iron);
    const rail=box(eau,2.02*Math.sin(a+Math.PI/16),6.59,2.02*Math.cos(a+Math.PI/16),.83,.04,.04,iron);
    rail.rotation.y=a+Math.PI/16;
  }

  for(let i=0;i<6;i++)box(ferme,-3.65, .43,-.89+i*.73,.084,.9,.09,cream);
  for(const h of [.31,.71])box(ferme,-3.65,h,.91,.08,.105,3.8,cream);
  for(let i=0;i<5;i++){
    const x=(i-2)*.82;
    for(const z of [-1,1])box(ferme,x,3.24,z,.038,.06,2.09,0x854036).rotation.x=.47*z;
  }

  const gare=site(0,-15.66);
  hall(gare,7.4,3.64,0xe8c290,blue);
  sign(gare,'G A R E',2.86,2.46,'#30445b');
  doors(gare,0,1.69);
  for(const s of [-1,1]){
    for(const x of [1.45,2.77])windowBay(gare,x*s,1.19,1.67,null,false);
    for(const x of [1.18,3.43])pillar(gare,x*s,1.12,3,.064,2.24,iron);
  }
  box(gare,0,2.3,2.54,7.81,.133,2.14,green);
  for(let i=-6;i<=6;i++)box(gare,i*.6,2.38,2.54,.054,.072,2.11,cream);
  pillar(gare,0,3.86,1.38,.73,.81,blue,.73,32).rotation.x=Math.PI/2;
  pillar(gare,0,3.86,1.81,.586,.1,cream,.586,32).rotation.x=Math.PI/2;
  box(gare,.145,3.86,1.88,.34,.06,.05,iron);
  box(gare,0,4.06,1.88,.065,.445,.05,iron);
  box(gare,0,.066,3.26,9.3,.133,2.1,cream);
  box(gare,0,.144,4.19,9.3,.022,.13,yellow);

  for(const s of [-1,1]){
    box(gare,s*2.7,.54,3.77,.12,1.02,.12,iron);
    box(gare,s*2.7,1.2,3.77,1.16,.41,.13,blue);
    plaque(gare,s*2.7,1.2,3.85,s===1?'QUAI 2':'QUAI 1',1.04,.32,'#30445b');
  }
  for(const x of [-1.46,1.46]){
    box(hopital,x,.95,3.1,.12,1.97,.12,green);
    for(let i=0;i<3;i++){
      const solar=box(hopital,x,4.99,i*.8-.75,1.72,.09,.73,blue);
      solar.rotation.x=.16;
    }
  }
  for(let i=0;i<12;i++){
    box(atelier,-1.62+i*.29,2.27,1.86,.13,.14,.05,i%2?yellow:iron);
  }
  const immeuble=house(8.43,-15.54,5.9,6.88,0xeaa77a,blue,green);
  for(const h of [2.32,4,5.56]){
    if(h>3)for(const x of [-2.12,-.71,.71,2.12]){
      windowBay(immeuble,x,h+.71,1.51,green,true);
      windowBay(immeuble,x,h+.71,-1.66,null,false);
    }
    box(immeuble,0,h,1.84,6.1,.14,.84,cream);
    box(immeuble,0,h+.56,2.23,6,.067,.067,iron);
    for(let i=-15;i<=15;i++)pillar(immeuble,i*.198,h+.29,2.23,.019,.55,iron);
  }
  sign(immeuble,'LES TILLEULS',1.94,2.19,'#754035');
  const usine=site(16.42,-15.83);
  box(usine,0,1.55,0,6.42,3.1,4,0xba5c42);
  for(let i=-1;i<=1;i++){
    const x=i*2.14;
    box(usine,x,3.48,0,2.38,.16,4.23,blue).rotation.z=.446;
    for(let j=0;j<7;j++)box(usine,x+.89-j*.14,3.13+j*.135,0,2.08-j*.29,.14,4.01,0xc67350);
    for(const s of [-1,1]){
      box(usine,x,1.48,s*2.02,1.64,1.78,.12,glass);
      for(let n=-1;n<=1;n++)box(usine,x+n*.41,1.48,s*2.09,.043,1.78,.04,cream);
      box(usine,x,1.49,s*2.09,1.64,.046,.048,cream);
    }
  }
  sign(usine,'MANUFACTURE',2.77,3.1,'#563843',2.09);
  for(const x of [-2,1]){
    pillar(usine,x,3.89,-1.12,.49,7.78,0xb04b36,.335);
    for(const y of [6.24,7.06,7.77])pillar(usine,x,y,-1.12,.395,.27,cream);
  }

  for(const x of [-2.46,2.46]){
    const stack=group(usine,x,0,2.92);
    for(let i=0;i<3;i++){
      const u=i===2?0:i-.5, y=i===2?1.12:.38;
      box(stack,u,y,0,.93,.72,.95,wood);
      for(const s of [-1,1]){
        box(stack,u+s*.33,y,.49,.082,.72,.06,0xe3aa6a);
        box(stack,u,y+s*.29,.49,.95,.084,.06,0xe3aa6a);
      }
    }
  }
  // Une navette réversible s'arrête au quai dans les deux sens.
  box(block,0,.028,-10.51,42,.047,1.83,0x948881);
  for(let i=-50;i<=50;i++)box(block,i*.41,.072,-10.51,.15,.078,1.61,wood);
  for(const s of [-1,1])box(block,0,.15,-10.51+s*.48,42,.08,.08,iron);
  const train=group(scene,0,0,-10.51);
  for(const x of [-1.97,1.97]){
    box(train,x,1,0,3.88,1.31,1.46,cream,.2);
    box(train,x,.59,0,3.89,.34,1.476,red,.08);
    box(train,x,1.62,0,3.71,.15,1.4,blue,.065);
    for(const s of [-1,1]){
      for(let i=-2;i<=2;i++)box(train,x+i*.675,1.2,s*.73,.51,.55,.06,glass,.04);
      box(train,x,.995,s*.74,.59,1.13,.049,red);
      box(train,x,1.2,s*.77,.41,.49,.035,glass);
      for(const j of [-1,1])pillar(train,x+s*1.12,.358,j*.48,.178,.14,iron).rotation.x=Math.PI/2;
    }
  }
  for(const s of [-1,1]){
    box(train,s*3.91,1.21,0,.056,.54,1.09,glass);
    for(const j of [-1,1])ball(train,s*3.925,.696,j*.48,.08,yellow);
  }
  function update(t){
    const leg=Math.floor(t/7)%4;
    const u=Math.min(1,(t%7)/5.5);
    const ease=(1-Math.cos(u*Math.PI))/2;
    train.position.x=[ease,1-ease,-ease,ease-1][leg]*16.46;
  }
  return {sites:{ecole,cantine,atelier,hopital,ferme,eau,gare,immeuble,usine},train,update};
}
