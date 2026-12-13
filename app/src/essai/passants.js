import * as T from 'three';

const TAU=Math.PI*2;
const ink=0x292739, cream=0xffeed3, gold=0xf9ae29;
const styles=[
  // veste, pantalon, peau, cheveux
  [0xc44343,0x35485f,0xf5b685,0x542a24],
  [0x277a79,0x29354d,0x9b5639,0x30202a],
  [0xffb429,0x37536e,0xf4bc8e,0xa34021],
  [0x72549d,0x432d4b,0xc17b4c,0x30212a],
  [0x4275a3,0x513b36,0xf6c198,0xe6d4bb],
  [0x8b354f,0x35475e,0x77452d,0x2d1f24],
];

// Les silhouettes utilisent les mêmes primitives, dessinées en quelques lots.
function atelier(scene){
  const root=new T.Group();
  const shapes={
    round:new T.SphereGeometry(1,12,8), bar:new T.CylinderGeometry(1,1,1,8),
    cube:new T.BoxGeometry(), rim:new T.TorusGeometry(.235,.024,6,24),
    wire:new T.TorusGeometry(.06,.009,5,14),
  };
  const sets=new Map();
  function part(parent,kind,color,x,y,z,w=1,h=w,d=w){
    const node=new T.Object3D();
    node.position.set(x,y,z);
    node.scale.set(w,h,d);
    parent.add(node);
    if(!sets.has(kind))sets.set(kind,[]);
    sets.get(kind).push({node,color});
    return node;
  }
  function compile(){
    const material=new T.MeshStandardMaterial({roughness:.86});
    const batches=[];
    for(const [kind,parts] of sets){
      const instances=new T.InstancedMesh(shapes[kind],material,parts.length);
      instances.instanceMatrix.setUsage(T.DynamicDrawUsage);
      instances.castShadow=instances.receiveShadow=true;
      instances.frustumCulled=false;
      parts.forEach(({color},i)=>instances.setColorAt(i,new T.Color(color)));
      scene.add(instances);
      batches.push({instances,parts});
    }
    return ()=>{
      root.updateMatrixWorld();
      for(const {instances,parts} of batches){
        parts.forEach(({node},i)=>instances.setMatrixAt(i,node.matrixWorld));
        instances.instanceMatrix.needsUpdate=true;
      }
    };
  }
  return {root,part,compile};
}

export function populate({scene,group}){
  const {root,part,compile}=atelier(scene);
  const oval=(p,...args)=>part(p,'round',...args);
  const cube=(p,...args)=>part(p,'cube',...args);
  const up=new T.Vector3(0,1,0), delta=new T.Vector3();
  function segment(parent,color,r){
    const rod=part(parent,'bar',color,0,0,0,r,1,r);
    return (a,b)=>{
      rod.position.lerpVectors(a,b,.5);
      delta.subVectors(b,a);
      rod.scale.y=delta.length();
      rod.quaternion.setFromUnitVectors(up,delta.normalize());
    };
  }
  function line(p,c,r,y,z,Y,Z){
    segment(p,c,r)(new T.Vector3(0,y,z),new T.Vector3(0,Y,Z));
  }

  function bike(g,color){
    const wheels=[];
    for(const z of [-.4,.4]){
      const hub=group(g,0,.26,z);
      part(hub,'rim',ink,0,0,0).rotation.y=Math.PI/2;
      for(let i=0;i<5;i++)cube(hub,0xbec5ba,0,0,0,.009,.45,.009).rotation.x=i*Math.PI/5;
      wheels.push(hub);
    }
    for(const [y,z,Y,Z] of [[.26,-.4,.29,0],[.26,-.4,.58,-.12],[.29,0,.68,-.15],
      [.58,-.12,.59,.29],[.29,0,.52,.31],[.26,.4,.83,.225]])line(g,color,.024,y,z,Y,Z);
    cube(g,ink,0,.83,.225,.43,.035,.035);
    oval(g,ink,0,.68,-.15,.095,.03,.127);
    cube(g,0xb37943,0,.69,.43,.33,.2,.24);
    for(let i=0;i<3;i++)cube(g,0xffcf82,0,.63+i*.064,.43,.34,.018,.25);
    for(const x of [-.1,0,.1])oval(g,0xf4ab4e,x,.83,.42,.045,.155,.05).rotation.x=-.28;
    return distance=>{for(const wheel of wheels)wheel.rotation.x=distance/.26;};
  }

  function human(id,riding=false){
    const [coat,pants,skin,hair]=styles[id%styles.length];
    const g=group(root), body=group(g), head=group(body,0,.53,0);
    const accent=[gold,0xf8e2a8,0x287f83,0xd36551][id%4];
    const wheels=riding?bike(g,coat):null;
    oval(body,coat,0,.19,0,.184,.259,.138);
    cube(body,accent,0,.158,.135,.018,.264,.015);
    oval(body,accent,0,.368,0,.153,.064,.148);
    oval(head,skin,0,.035,.02,.172,.182,.162);
    oval(head,hair,0,.117,-.026,.187,.153,.169);
    oval(head,skin,0,.02,.18,.027,.025,.024);
    for(const s of [-1,1]){
      oval(head,skin,s*.165,.023,.012,.031,.045,.029);
      oval(head,ink,s*.064,.047,.165,.016,.023,.015);
      if(id%3===1)part(head,'wire',ink,s*.066,.048,.174,.91);
    }
    if(id%3===1)cube(head,ink,0,.05,.18,.04,.011,.01);
    if(riding){
      oval(head,cream,0,.183,0,.213,.129,.19);
      oval(head,accent,0,.207,0,.062,.115,.196);
      cube(head,ink,0,.16,.17,.29,.023,.114);
    }else if(id%3===0){
      oval(head,accent,0,.178,0,.204,.123,.19);
      oval(head,accent,0,.159,.14,.191,.021,.141);
    }else if(id%3===2){
      oval(head,hair,0,.189,-.162,.109);
      oval(head,hair,0,.064,-.173,.086,.117,.089);
    }else{
      for(let j=0;j<7;j++)oval(head,hair,Math.sin(j*.9)*.13,.164,Math.cos(j*.9)*.13,.077);
    }
    if(id%2===0||riding){
      oval(body,0x814537,0,.2,-.146,.146,.19,.09);
      cube(body,accent,0,.153,-.219,.18,.096,.045);
      for(const s of [-1,1])oval(body,0x814537,s*.106,.298,.061,.021,.101,.063);
    }
    const limbs=[-1,1].map(s=>{
      const hip=new T.Vector3(.088*s,0,0), knee=hip.clone(), ankle=hip.clone();
      const shoulder=new T.Vector3(.162*s,.303,0), elbow=shoulder.clone();
      const thigh=segment(g,pants,.067), shin=segment(g,pants,.052);
      const joint=oval(g,pants,0,0,0,.069);
      const shoe=oval(g,cream,0,0,0,.077,.055,.119);
      const arm=segment(body,coat,.06), sleeve=segment(body,coat,.05);
      const cuff=oval(body,coat,0,0,0,.061);
      const hand=oval(body,skin,0,0,0,.052);
      const pedal=riding?cube(g,ink,s*.12,0,0,.114,.028,.08):null;
      return (phase,motion)=>{
        hip.y=body.position.y;hip.z=body.position.z;
        const stride=Math.sin(phase)*s;
        if(riding){
          ankle.set(.115*s,.355+.118*Math.cos(phase)*s,.118*stride);
          pedal.position.set(.115*s,ankle.y-.062,ankle.z);
          elbow.set(.211*s,.162,.13);
          hand.position.set(.2*s,.216,.303);
        }else{
          ankle.y=.057+Math.max(0,Math.cos(phase)*s)*.085*motion;
          ankle.z=.165*stride*motion;
          elbow.set(.206*s,.142,-.071*stride*motion);
          hand.position.set(.211*s,.002,.048-.146*stride*motion);
        }
        // Genou sur la médiatrice hanche-cheville, deux segments de même longueur.
        const dy=hip.y-ankle.y,dz=ankle.z-hip.z,len=Math.hypot(dy,dz);
        const length=riding?.258:.217;
        const bend=Math.sqrt(Math.max(0,length*length-len*len/4))/len;
        knee.lerpVectors(hip,ankle,.5);
        knee.y+=dz*bend;knee.z+=dy*bend;
        joint.position.copy(knee);shoe.position.copy(ankle);shoe.position.z+=.032;
        thigh(hip,knee);shin(knee,ankle);
        cuff.position.copy(elbow);arm(shoulder,elbow);sleeve(elbow,hand.position);
      };
    });
    function pose(t,distance,moving){
      const phase=riding?distance/.267:distance*TAU/.67;
      body.position.set(0,riding?.735:.458+(moving?.022*Math.cos(phase*2):.007*Math.sin(t*2+id)),riding?-.134:0);
      body.rotation.x=riding?.36:0;
      head.rotation.x=-body.rotation.x+.065*Math.sin(t*1.6+id);
      head.rotation.y=.23*Math.sin(t*.92+id);
      for(const limb of limbs)limb(phase,moving?1:0);
      wheels?.(distance);
    }
    return {g,pose};
  }

  const actors=[];
  function resident(id,x,z,angle,size=1){
    const {g,pose}=human(id);
    g.position.set(x,0,z);g.rotation.y=angle;g.scale.setScalar(size);
    actors.push(t=>pose(t,0,false));
  }
  resident(2,-1.75,.54,0,1.05);
  resident(1,.84,1.52,3);
  resident(4,-6.86,-.61,1.25);
  resident(0,-6.23,-.56,-1.5,.92);
  resident(5,3.24,-1.2,2.8);
  resident(3,6.51,.15,-1);
  resident(2,7.05,.14,1,.74);

  function route(points){
    return new T.CatmullRomCurve3(points.map(([x,z])=>new T.Vector3(x,0,z)),true);
  }
  // Deux boucles à vitesse constante, une voie libre entre les étals et les marches.
  const cycle=route([[-4.6,1.2],[-4.6,4.6],[-4.6,5.95],[-4.33,6.73],[-3.4,7.05],
    [0,7.05],[3.48,7.05],[4.4,6.77],[4.65,5.97],[4.65,4.6],[4.65,1.2],
    [4.34,.1],[3.25,-.32],[.3,-.36],[-2.8,-.35],[-4.1,-.04]]);
  const foot=route([[-3.72,1.83],[-3.41,2.15],[-2.63,2.63],[-.65,2.66],[1.68,2.55],
    [2.78,1.96],[3.17,1.13],[3,.46],[2.5,.38],[2.46,1.4],[1.95,1.85],
    [.3,2.13],[-.85,2.1],[-2.75,2.1],[-3.34,1.59]]);
  const banc=route([[-7.76,.52],[-7.38,.14],[-5.68,.17],[-5.12,.52],
    [-5.16,1.42],[-5.68,1.9],[-7.23,1.83],[-7.72,1.52]]);
  function ground(z){
    const t=(z-2.65)/3.8;
    if(t<0||t>1)return Math.max(0,.18-2.8*Math.max(-t,t-1));
    return .18+.57*Math.sin(t*Math.PI);
  }
  function travel(path,id,speed,offset,riding=false,level=0){
    const {g,pose}=human(id,riding), length=path.getLength();
    const point=new T.Vector3(), tangent=new T.Vector3();
    const size=riding?1:.86;
    g.scale.setScalar(size);
    actors.push(t=>{
      const distance=t*speed+offset*length, u=distance/length%1;
      path.getPointAt(u,point);path.getTangentAt(u,tangent);
      // Les deux roues suivent le tablier, y compris au sommet et sur les rampes.
      const front=path===cycle?ground(point.z+.4*tangent.z):level;
      const back=path===cycle?ground(point.z-.4*tangent.z):level;
      point.y=(front+back)/2;
      g.position.copy(point);
      g.rotation.order='YXZ';
      g.rotation.y=Math.atan2(tangent.x,tangent.z);
      g.rotation.x=-Math.atan((front-back)/.8);
      pose(t,distance/size,true);
    });
  }
  travel(cycle,0,1.54,.18,true);
  travel(cycle,3,1.54,.49,true);
  travel(cycle,1,1.54,.84,true);
  travel(banc,4,.48,.63);
  travel(foot,5,.59,.17);
  travel(foot,2,.59,.48);
  travel(foot,3,.59,.8);
  // Les deux promenades restent sur les quais. La piste du sud évite les jardinières.
  for(const side of [-1,1]){
    const walk=route([[11*side,1.66],[12*side,1.35],[17.7*side,1.35],
      [18.75*side,1.76],[17.6*side,2.2],[12*side,2.2]]);
    travel(walk,side<0?3:2,.62,.18,false,.01);
    travel(walk,side<0?1:4,.62,.68,false,.01);
    const lane=route([[6*side,6.99],[7*side,6.73],[18.8*side,6.73],
      [20*side,7],[18.8*side,7.36],[7*side,7.36]]);
    travel(lane,side<0?4:2,1.6,side<0?.25:.62,true,.01);
    const avenue=route([[5.4*side,-12.46],[6*side,-12.92],[18.7*side,-12.92],
      [19.42*side,-12.41],[18.7*side,-11.9],[6*side,-11.9]]);
    travel(avenue,side<0?5:3,.72,.13,false,.01);
    travel(avenue,side<0?2:1,.72,.63,false,.01);
  }
  const platform=route([[-4.02,-11.94],[-3.29,-12.34],[-.2,-12.39],[3.23,-12.34],
    [4.01,-11.96],[3.2,-11.62],[.1,-11.65],[-3.2,-11.62]]);
  travel(platform,1,.62,.16,false,.14);
  travel(platform,4,.62,.62,false,.14);
  resident(2,-16.8,-1.2,.3,.76);
  resident(0,-16.09,-1.3,-.93,.72);
  resident(3,18.79,-.56,-.41);
  resident(1,11.02,-.25,1.24);
  resident(4,-16.54,-13.87,1);
  const sync=compile();
  return time=>{actors.forEach(update=>update(time));sync();};
}
