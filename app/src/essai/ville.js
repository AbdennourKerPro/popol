import '@fontsource/public-sans/latin-600.css';
import '@fontsource/public-sans/latin-800.css';
import { quartiers } from './quartiers.js';
import { mesure, emplacement } from '../lib/programme.ts';
import { populate } from './passants.js';
import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { LIEUX_DU_QUOTIDIEN } from '../content/quotidien.ts';

const scene = new T.Scene();
function createRenderer(){
  try {
    return new T.WebGLRenderer({ antialias:true, alpha:true });
  } catch (error) {
    document.querySelector('header p').textContent='WebGL est indisponible. Retrouve les 12 lieux sur la carte 2D.';
    location.replace('./#quotidien' + (location.hash ? '/' + location.hash.slice(1) : ''));
    throw error;
  }
}
const renderer = createRenderer();
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFShadowMap;
document.body.prepend(renderer.domElement);
const camera = new T.PerspectiveCamera(32, 1, .2, 320);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enablePan = false;
controls.enableDamping = true;
controls.minDistance = 5;
controls.maxPolarAngle = Math.PI * .475;
controls.minPolarAngle = .12;
scene.add(new T.HemisphereLight(0xfff8ef,0xe3c1ed,1.65));
const sun = new T.DirectionalLight(0xffe6bd,2.35);
sun.position.set(-18,37,12);
sun.target.position.z=-6;scene.add(sun.target);
sun.castShadow = true;
sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-27,right:27,top:27,bottom:-27,near:1,far:85});
sun.shadow.normalBias = .018;
sun.shadow.bias = -.00025;
sun.shadow.radius = 3;
scene.add(sun);

let seed=47;
function random(){ seed=(seed*16807)%2147483647; return seed/2147483647; }
const group=(parent,x=0,y=0,z=0)=>{
  const g=new T.Group(); g.position.set(x,y,z); parent.add(g); return g;
};
const block=group(scene), materials=new Map();
const ivory=0xffecc2, slate=0x424465, trim=0xfff3d9, glass=0x315066, iron=0x233d48, wood=0x985032;
function mesh(parent,geo,color,x,y,z){
  if(!materials.has(color)) materials.set(color,new T.MeshStandardMaterial({color,roughness:.88}));
  const m=new T.Mesh(geo,materials.get(color));
  m.position.set(x,y,z); m.castShadow=true; m.receiveShadow=true; parent.add(m);return m;
}
function box(p,x,y,z,w,h,d,c,r=0){
  return mesh(p,r ? new RoundedBoxGeometry(w,h,d,1,r) : new T.BoxGeometry(w,h,d),c,x,y,z);
}
function pillar(p,x,y,z,r,h,c,top=r,n=12){
  return mesh(p,new T.CylinderGeometry(top,r,h,n),c,x,y,z);
}
function ball(p,x,y,z,r,c){
  return mesh(p,new T.DodecahedronGeometry(r,0),c,x,y,z);
}
function plaque(p,x,y,z,label,w,h,background='#284d51'){
  const canvas=document.createElement('canvas');
  canvas.width=768;canvas.height=192;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle=background;ctx.fillRect(0,0,768,192);
  ctx.fillStyle='#fff4c9';ctx.font='bold 86px Georgia';ctx.textAlign='center';
  ctx.fillText(label,384,126,715);
  const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
  const sign=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture}));
  sign.position.set(x,y,z);p.add(sign);
}

// Socle, quais et pavés
box(block,0,-1.02,-5.9,42.2,1.18,28.4,0xa2735c,.32);
box(block,0,-.52,-5.9,42.15,.22,28.35,0xe6b889,.1);
box(block,0,-.3,-2,20,.6,10,0xdfc79c,.1);
box(block,0,-.31,4.95,20,.19,4.08,0x33b8bf,.08);
box(block,0,-.3,7.18,20,.6,1.98,0xd3b78c,.1);
for(const s of [-1,1]){
  for(let i=0;i<5;i++){
    box(block,s*(6.25+i*.76),.024,7.02,.52,.025,.09,ivory);
  }
  for(const x of [6.38,8.88]){
    pillar(block,s*x,.24,6.42,.09,.48,iron);
    pillar(block,s*x,.41,6.42,.094,.064,0xffb429);
  }
}
for(let i=0;i<34;i++){
  const x=-9.7+i*.587;
  for(const z of [2.91,6.27]) box(block,x,.02,z,.57,.17,.31,ivory,.025);
}
for(let i=0;i<190;i++){
  const x=random()*19-9.5,z=random()*5-2.4;
  box(block,x,.006,z,.15+random()*.24,.012,.14,i%2?0xd4b68f:0xf1d6ac);
}
for(let i=0;i<80;i++){
  box(block,random()*19.7-9.85,-.206,random()*2.9+3.1,.12+random()*.55,.012,.035,i%2?0x88e4da:0x5fd2ca);
}

// Le tablier du pont suit la courbe des deux parapets.
for(const cx of [-4.6,4.65]) for(let i=0;i<21;i++){
  const z=2.65+i*.19, y=.57*Math.sin(Math.PI*i/20);
  box(block,cx,y+.06,z,2.15,.24,.21,0xc99676);
  for(const x of [cx-1,cx+1]){
    box(block,x,y+.31,z,.22,.52,.2,0xe7be96);
    box(block,x,y+.6,z,.29,.12,.21,trim);
  }
}

// Façades, persiennes, jardinières et toitures en pente.
function windowBay(p,x,y,z,shutter,flowers){
  box(p,x,y,z,.79,1.16,.13,trim);
  box(p,x,y,z+.08,.63,.98,.08,glass);
  box(p,x,y,z+.13,.045,1,.05,ivory);
  box(p,x,y+.13,z+.13,.65,.045,.05,ivory);
  box(p,x,y-.58,z+.08,.95,.1,.25,trim);
  if(shutter) for(const side of [-1,1]){
    box(p,x+.48*side,y,z+.06,.21,1,.1,shutter);
    for(let j=-3;j<=3;j++)box(p,x+.48*side,y+j*.12,z+.12,.2,.034,.045,shutter);
  }
  if(flowers){
    box(p,x,y-.49,z+.24,.76,.19,.23,wood);
    for(let i=0;i<6;i++) ball(p,x-.32+i*.13,y-.36+random()*.09,z+.26,.108,[0xed4e59,0xffac29,0x458354][i%3]);
  }
}
function house(x,z,w,h,wall,roof,shutter){
  const g=group(block,x,0,z);
  box(g,0,h/2,0,w,h,3,wall,.04);
  box(g,0,.2,0,w+.12,.38,3.1,0xcaa88b);
  for(const y of [h,h-.16,2.02]) box(g,0,y,0,w+.22,.115,3.21,trim);
  for(const side of [-1,1]){
    const slope=box(g,0,h+.5,side*.85,w+.36,.18,2.06,roof);
    slope.rotation.x=side*.57;
    const end=group(g,side*w/2,0,0);
    end.rotation.y=side*Math.PI/2;
    const triangle=new T.Shape();
    triangle.moveTo(-1.5,h);triangle.lineTo(0,h+1.06);triangle.lineTo(1.5,h);
    mesh(end,new T.ShapeGeometry(triangle),wall,0,0,0).material.side=T.DoubleSide;
    for(const y of [1.12,2.97]) for(const u of [-.7,.7]) windowBay(end,u,y,0,null,false);
  }
  for(let i=1;i<=5;i++){
    for(const s of [-1,1]) box(g,0,h+1.16-i*.184,s*i*.286,w+.32,.045,.065,roof);
  }
  box(g,0,h+1.08,0,w+.38,.16,.19,roof);
  box(g,w*.34,h+.98,-.38,.47,1.32,.49,wall);
  box(g,w*.34,h+1.67,-.38,.58,.16,.6,roof);
  const count=Math.floor(w/1.32);
  for(let i=0;i<count;i++){
    const u=(i-(count-1)/2)*w/count;
    windowBay(g,u,3,1.5,shutter,true);
    const back=group(g,u,0,-1.51);
    back.rotation.y=Math.PI;
    windowBay(back,0,2.97,0,shutter,false);
    windowBay(back,0,1.05,0,null,false);
    if(Math.abs(u)>.8)windowBay(g,u,1.08,1.5,shutter,false);
  }
  box(g,0,.91,1.55,1.05,1.82,.15,trim);
  box(g,0,.87,1.65,.85,1.74,.11,shutter);
  for(const s of [-1,1]) box(g,s*.19,1.14,1.72,.28,.66,.05,glass);
  return g;
}
const mairie=house(-4.75,-3.38,6.1,4,0xffcf83,slate,0x33797a);
const library=house(3.2,-3.82,5.55,4,0xffb39a,0xa94a40,0x2d6871);
const market=group(block,-.45,0,1.06);
house(7.84,-4.47,3.26,3.8,0xffdf96,slate,0x9a4131);
house(-.82,-5.42,2.16,4.3,0xffddbc,0xb45345,0x497e7b);
for(const s of [-1,1]){
  pillar(mairie,s*1.12,1.16,2,.17,2.35,trim);
  for(const y of [.23,2.23])box(mairie,s*1.12,y,2,.5,.24,.5,ivory);
}
for(let i=0;i<3;i++)box(mairie,0,.06+i*.095,2.27-i*.16,3.12,.12,.95,ivory);
box(mairie,0,2.46,1.94,3,.36,.95,trim);
plaque(mairie,0,2.43,2.59,'M A I R I E',2.24,.39);
box(mairie,0,4.66,.35,1.73,2.38,1.85,ivory);
box(mairie,0,5.78,.35,1.96,.21,2.04,trim);
pillar(mairie,0,6.67,.35,1.49,1.7,slate,.08,4).rotation.y=Math.PI/4;
ball(mairie,0,7.56,.35,.17,0xf3b22b);
pillar(mairie,0,7.99,.35,.036,1,iron);
for(let i=0;i<3;i++)box(mairie,.17+i*.31,8.2,.35,.32,.49,.05,[0x2d478f,0xffffff,0xdf372e][i]);
for(const [r,z,c] of [[.67,1.36,0xe59a25],[.56,1.45,trim]])pillar(mairie,0,4.95,z,r,.12,c,r,32).rotation.x=Math.PI/2;
for(let i=0;i<12;i++){
  const a=i*Math.PI/6;
  box(mairie,.47*Math.sin(a),4.95+.47*Math.cos(a),1.52,.028,.064,.03,iron).rotation.z=-a;
}
box(mairie,0,5.12,1.54,.06,.39,.04,iron);
box(mairie,.13,4.92,1.54,.32,.07,.04,iron).rotation.z=-.4;
plaque(library,0,2.1,2.17,'BIBLIOTHÈQUE',3.8,.43,'#613957');
for(let i=0;i<18;i++){
  const x=-2.38+i*.28,c=i%2 ? trim : 0x327e83;
  box(library,x,1.69,1.95,.28,.1,.97,c).rotation.x=.27;
  box(library,x,1.47,2.4,.28,.24,.1,c);
}

// Lucarnes, garde-corps et maçonnerie des deux bâtiments publics.
function finishFacade(g,w,roof){
  for(const s of [-1,1]){
    for(let i=0;i<11;i++){
      box(g,s*(w/2-.13),.52+i*.304,1.53,i%2?.28:.4,.265,.11,ivory);
    }
    const dormer=group(g,s*w*.31,4.7,1.05);
    box(dormer,0,-.08,0,.79,.78,.79,ivory);
    box(dormer,0,-.06,.4,.52,.52,.06,glass);
    box(dormer,0,-.06,.44,.04,.55,.04,trim);
    box(dormer,0,-.06,.44,.55,.04,.04,trim);
    box(dormer,0,-.38,.42,.9,.09,.15,trim);
    pillar(dormer,0,.49,0,.76,.45,roof,.02,4).rotation.y=Math.PI/4;
    for(const y of [.6,1.57])box(g,s*.19,y,1.737,.33,.041,.046,ivory);
    box(g,s*.19,.39,1.724,.26,.34,.06,0x23575c);
    ball(g,s*.074,.75,1.77,.044,0xf5c15d);
  }
  for(const x of [-.25,.25])pillar(g,w*.34+x*.45,5.87,-.38,.078,.34,0x995436);
  box(g,0,3.98,1.72,w+.38,.1,.13,roof);
  for(let i=0;i<18;i++)box(g,(i-8.5)*w/18,3.77,1.57,.093,.13,.15,ivory);
}
finishFacade(mairie,6.1,slate);
finishFacade(library,5.55,0xa94a40);
for(const s of [-1,1]){
  const rail=group(library,s*1.38,2.3,1.93);
  box(rail,0,0,-.13,2.52,.12,.58,ivory);
  box(rail,0,.47,.12,2.5,.05,.05,iron);
  for(let i=0;i<15;i++)pillar(rail,(i-7)*.169,.245,.12,.017,.46,iron);
  // Livres en vitrine
  for(let i=0;i<7;i++){
    const height=.14+(i%3)*.035;
    box(library,s*2.08+(i-3)*.08,.64+height/2,1.67,.07,height,.05,[0xcb4f35,0xf8c040,0x23a596][i%3]);
  }
  const lamp=group(mairie,s*1.5,1.58,1.75);
  box(lamp,0,0,-.12,.07,.39,.2,iron);
  pillar(lamp,0,0,0,.1,.25,0xffd675,.14,6);
  pillar(lamp,0,.2,0,.19,.15,iron,.035,6);
  for(let i=0;i<3;i++)pillar(mairie,s*1.12,.44+i*.78,2,.19,.044,0xd4ad77);
}
box(mairie,0,2.56,2,3.22,.11,1.14,ivory);
for(let i=-6;i<=6;i++)pillar(mairie,i*.236,2.85,2.48,.023,.47,iron);
box(mairie,0,3.09,2.48,3.06,.065,.07,iron);
for(const s of [-1,1]){
  box(mairie,.78*s,4.91,1.3,.09,1.55,.08,0xdfb472);
  pillar(mairie,1.48*s,2.85,2.47,.07,.52,ivory);
  ball(mairie,1.48*s,3.16,2.47,.085,0xc58b38);
}
const book=group(library,0,3.18,1.61);
for(const s of [-1,1]){
  const page=group(book,s*.25,0,0);page.rotation.z=s*.17;
  box(page,0,0,0,.5,.61,.09,0x673d49);
  box(page,0,0,.06,.45,.54,.07,ivory);
  for(let i=0;i<4;i++)box(page,0,.13-i*.085,.1,.31,.022,.015,wood);
}

function tree(x,z,size){
  const g=group(block,x,0,z);g.scale.setScalar(size);
  pillar(g,0,.98,0,.17,2,wood,.11);
  const green=[0x639f58,0x88af46,0x41936a,0x92be58][Math.floor(random()*4)];
  for(let i=0;i<6;i++)ball(g,Math.cos(i*2)*.49,1.9+random()*.66,Math.sin(i*2)*.48,.78,green);
  ball(g,0,2.88,0,.8,green);
  pillar(g,0,.07,0,.67,.14,0xbd966b);
  for(let i=0;i<8;i++) ball(g,Math.cos(i)*.45,.2,Math.sin(i)*.45,.25,0x558743);
}
for(const t of [[-8.8,-1.7,1.25],[-8.75,1.72,.92],[-8.9,-5,1.3],[-1.28,-1.77,.89],[.72,-1.83,.78],[6.68,-1.6,1.08],[8.65,1.6,1.14],[8.84,-.88,.8],[5.87,-6,1.1],[-3,-6,1.24],[1,-6,1.1]]) tree(...t);
for(let i=0;i<28;i++)ball(block,-9+i*.66,.5,-6.47,.74,0x5b9358);
for(const x of [-7.3,-3.15,2.46,6.83]){
  pillar(block,x,.91,2.81,.055,1.85,iron);
  pillar(block,x,.15,2.81,.13,.32,iron);
  pillar(block,x,1.98,2.81,.135,.39,0xffdb8a,.2,6);
  pillar(block,x,2.27,2.81,.27,.25,iron,.025,6);
}
for(const x of [-6.4,7.44]){
  for(const s of [-1,1])box(block,x+s*.61,.21,.97,.12,.43,.48,iron);
  for(let i=0;i<3;i++)box(block,x,.45,.79+i*.18,1.8,.09,.16,wood);
  box(block,x,.72,.74,1.8,.42,.09,wood);
}
for(const [x,z,c] of [[-1.42,.22,0xdd3934],[1.35,-.3,0xe89c2c]]){
  const stall=group(market,x,0,z);
  box(stall,0,.37,0,2.16,.71,.99,wood);
  for(const s of [-1,1])pillar(stall,s*.99,1,0,.054,2,wood);
  for(let i=0;i<10;i++){
    const color=i%2?trim:c;
    for(const s of [-1,1])box(stall,-1.08+i*.24,1.95,s*.39,.24,.1,.9,color).rotation.x=.38*s;
    box(stall,-1.08+i*.24,1.7,.8,.24,.27,.09,color);
  }
  for(let j=0;j<4;j++)box(stall,0,.12+j*.16,.51,2.14,.135,.05,0xb66b40);
  for(let i=0;i<3;i++){
    box(stall,(i-1)*.7,.77,0,.66,.15,.93,0xe6a45e);
    for(let n=0;n<12;n++){
      const fruit=group(stall,(i-1)*.7+(n%3-1)*.195,.91,Math.floor(n/3)*.21-.31);
      ball(fruit,0,0,0,.117,[0xde392c,0x8db734,0xffac20][i]);
      if(n%2===0)ball(fruit,.018,.112,0,.046,0x468044).scale.set(1.25,.48,.65);
    }
    const label=group(stall,(i-1)*.7,.79,.51);
    box(label,0,0,0,.57,.204,.048,0xc59b62);
    plaque(label,0,0,.026,['POMMES','POIRES','ORANGES'][i],.52,.16);
  }
}
const animatePeople=populate({scene,group});
for(const x of [-8.1,-2,.24,7.6]){
  box(block,x,.16,7.86,1.58,.32,.5,0xa85c41,.04);
  for(let i=0;i<12;i++){
    const u=x-.69+i*.127;
    ball(block,u,.37,7.86,.18,0x498152);
    ball(block,u,.49+random()*.08,7.8+random()*.13,.097,i%2?0xffbc2c:0xed4e59);
  }
}
const boat=group(scene,0,-.17,4.55);
box(boat,0,.18,0,2.65,.43,1.12,0x16465c,.2);
box(boat,0,.38,0,2.61,.12,1.13,ivory,.06);
box(boat,-.23,.7,0,1.52,.62,.92,trim,.08);
box(boat,-.23,.78,0,1.56,.36,.95,glass);
box(boat,-.23,1.04,0,1.69,.13,1.1,0xd94632,.06);
for(const x of [-.88,-.25,.4])box(boat,x,.73,0,.065,.51,.99,trim);
pillar(boat,-.63,1.22,0,.1,.36,slate);
for(const s of [-1,1]){
  for(const x of [-.9,.75])mesh(boat,new T.TorusGeometry(.144,.043,6,16),iron,x,.256,.564*s);
}
mesh(boat,new T.TorusGeometry(.15,.047,6,16),0xf25528,.96,.49,0).rotation.x=Math.PI/2;

// Regrouper les surfaces statiques par matériau pour limiter les appels WebGL.
const extension=quartiers({scene,block,group,box,ball,pillar,plaque,house,tree,windowBay,finishFacade});
const sites={mairie,marche:market,bibliotheque:library,...extension.sites};
const stops=Object.values(sites);
const solid=new T.MeshStandardMaterial({vertexColors:true,roughness:.88,side:T.DoubleSide});

function batch(root){
  const parts=[], originals=[];
  root.updateWorldMatrix(true,true);
  root.traverse(m=>{
    if(!m.isMesh || m.material.map)return;
    const geometry=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();
    geometry.applyMatrix4(m.matrixWorld);
    const colors=new Float32Array(geometry.attributes.position.count*3);
    for(let i=0;i<colors.length;i+=3)m.material.color.toArray(colors,i);
    geometry.setAttribute('color',new T.BufferAttribute(colors,3));
    parts.push(geometry);
    originals.push(m);
  });
  const result=new T.Mesh(mergeGeometries(parts),solid);
  result.castShadow=result.receiveShadow=true;
  originals.forEach(m=>{m.removeFromParent();m.geometry.dispose();});
  scene.add(result);
  return result;
}
const targets=stops.map(batch);
for(const g of stops)scene.attach(g);
const backdrop=batch(block);
const train=batch(extension.train);

const reduced=matchMedia('(prefers-reduced-motion: reduce)');
renderer.shadowMap.autoUpdate=false;
renderer.shadowMap.needsUpdate=true;

// Cadrages relatifs à la façade. Chaque lieu garde son identifiant de la carte 2D.
const views={
  mairie:[2.64,1.4,14],bibliotheque:[1.9,1.6,11],marche:[1.12,0,7.4],
  gare:[1.6,2.7,13.2],ferme:[1.76,1.4,12],eau:[3.35,0,15],usine:[3.48,1.3,16.3],
  ecole:[2.46,1.6,13],cantine:[1.22,2.4,9],hopital:[2.15,2.3,13],
  atelier:[1.42,2.3,9],immeuble:[3.4,1.5,16],
};
const lieux=new Map(LIEUX_DU_QUOTIDIEN.map(l=>[l.id,l]));
const panel=document.querySelector('aside');
const menu=document.querySelector('dialog');
const select=(q)=>document.querySelector(q);
let flight,current,offset=0;
const portrait=()=>innerWidth<=730;
function frame(id,instant=false){
  const [height,front,dist]=views[id]??[1,0,0];
  const pos=sites[id]?.position;
  const look=pos?new T.Vector3(pos.x,height,pos.z+front):new T.Vector3(0,1,-5.4);
  const eye=look.clone();
  if(!pos){
    if(camera.aspect<.82)eye.add(new T.Vector3(46,47,5).multiplyScalar(Math.max(1.4,1.02/camera.aspect)));
    else eye.add(new T.Vector3(5,37,46).multiplyScalar(Math.max(1.13,1.56/camera.aspect)));
  }else{
    const compact=portrait();
    const available=compact?innerWidth:innerWidth-panel.offsetWidth-42;
    const viewHeight=compact?innerHeight*.46:innerHeight;
    const scale=Math.max(innerHeight/viewHeight,innerHeight/available*1.14);
    const rear=pos.z<-10;
    const incline=id==="gare" ? .75 : rear ? .52 : .25;
    eye.add(new T.Vector3(pos.x>10?-.14:.14,incline,1).normalize().multiplyScalar(dist*scale));
  }
  controls.maxDistance=Math.max(95,105/camera.aspect);
  flight={from:camera.position.clone(),focus:controls.target.clone(),eye,look,offset,
    to:id?(portrait()?-innerHeight*.261:-(panel.offsetWidth+28)/2):0,
    start:performance.now(),duration:instant||reduced.matches?0:860};
}
function link(text,hash){
  const a=document.createElement('a');a.textContent=text;a.href=hash;return a;
}
function address(l,s){return '#'+l.id+(s?'/'+s.id:'');}
function sync(){
  const [id,sceneId]=location.hash.slice(1).split('/');
  const l=lieux.get(id);
  menu.close();
  panel.hidden=!l;
  const title=select('#titre');
  title.hidden=!l;
  const active=l?.scenes.find(item=>item.id===sceneId);
  select('#carte').href='./#quotidien'+(l?'/'+l.id+'/'+(active??l.scenes[0]).id:'');
  if(l){
    title.textContent=l.titre;
    if(current!==l){
      select('#scenes').replaceChildren(...l.scenes.map((item,i)=>{
        const row=document.createElement('section');
        const trigger=document.createElement('button');
        const number=document.createElement('span');
        number.textContent=String(i+1).padStart(2,'0');
        trigger.append(number,item.intitule);
        const detail=document.createElement('div');
        detail.id='detail-'+item.id;
        trigger.setAttribute('aria-controls',detail.id);
        trigger.onclick=()=>{location.hash=address(l,detail.hidden?item:null);};
        const m=mesure(item.mesureId);
        const quote=document.createElement('blockquote');
        quote.textContent=m.texte;
        const ref=document.createElement('small');
        ref.textContent=emplacement(m);
        const source=link('Lire le programme ↗',m.url);
        source.target='_blank';
        source.rel='noopener';
        detail.append(quote,ref,source);
        row.append(trigger,detail);
        return row;
      }));
      select('#voisins').replaceChildren(...l.voisins.map(v=>link(lieux.get(v).titre+' →',address(lieux.get(v)))));
      panel.scrollTop=0;
    }
    [...select('#scenes').children].forEach((row,i)=>{
      const open=active===l.scenes[i];
      row.firstElementChild.setAttribute('aria-expanded',String(open));
      row.lastElementChild.hidden=!open;
    });
    if(active){
      const row=select('#scenes [aria-expanded=true]').parentElement;
      if(row.offsetTop+row.offsetHeight>panel.scrollTop+panel.clientHeight || row.offsetTop<panel.scrollTop+60)
        panel.scrollTop=row.offsetTop-64;
    }
  }
  document.body.classList.toggle('lecture',!!l);
  if(current!==l)frame(l?.id);
  current=l;
}
for(const [title,ids] of [
  ['La place des Tilleuls',['mairie','marche','bibliotheque']],
  ['Les quais',['ecole','cantine','atelier','hopital']],
  ['Le quartier de la gare',['ferme','eau','gare','immeuble','usine']],
]){
  const heading=document.createElement('h3');heading.textContent=title;
  select('#adresses').append(heading);
  for(const id of ids){
    const a=link(lieux.get(id).titre,address(lieux.get(id)));
    a.onclick=()=>menu.close();
    select('#adresses').append(a);
  }
}
function home(){
  if(location.hash)location.hash='';
  else frame();
}
select('#lieux').onclick=()=>menu.showModal();
select('dialog button').onclick=()=>menu.close();
select('aside button').onclick=select('#ensemble').onclick=home;
addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.open)home();});
addEventListener('hashchange',sync);
controls.addEventListener('start',()=>{flight=null;});
const ray=new T.Raycaster();
// L'allée entre les deux étals fait partie du marché, même si on vise les pavés.
const aisle=new T.Mesh(new T.BoxGeometry(.78,2,1.76));
aisle.position.set(-.48,1,1.04);
aisle.updateMatrixWorld();
let down;
renderer.domElement.addEventListener('pointerdown',e=>{down=e.isPrimary?[e.clientX,e.clientY]:null;});
renderer.domElement.addEventListener('pointerup',e=>{
  if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;
  ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),camera);
  const hit=ray.intersectObjects([...targets,backdrop,train,aisle],false)[0];
  const object=hit?.object;
  const id=object===train?'gare':object===aisle?'marche':Object.keys(sites)[targets.indexOf(object)];
  if(id){
    if(id===current?.id){location.hash=address(current);frame(id);}
    else location.hash=address(lieux.get(id));
  }
});
function resize(){
  camera.aspect=innerWidth/innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth,innerHeight);
  frame(current?.id,true);
}
addEventListener('resize',resize);
sync();
resize();
const pause=document.querySelector('#pause');
let paused=reduced.matches, elapsed=0, last;
function setPause(value){
  paused=value;
  pause.textContent=value?'Animer':'Pause';
  pause.setAttribute('aria-pressed',String(value));
}
setPause(paused);
reduced.addEventListener('change',()=>setPause(reduced.matches));
pause.onclick=()=>setPause(!paused);
animatePeople(0);
renderer.setAnimationLoop(time=>{
  const dt=last===undefined?0:Math.min((time-last)/1000,.1);
  last=time;
  if(flight){
    const t=flight.duration?T.MathUtils.clamp((time-flight.start)/flight.duration,0,1):1;
    const ease=t*t*(3-2*t);
    camera.position.lerpVectors(flight.from,flight.eye,ease);
    camera.position.y+=Math.min(9,flight.focus.distanceTo(flight.look)*.47)*Math.sin(Math.PI*ease);
    controls.target.lerpVectors(flight.focus,flight.look,ease);
    offset=flight.offset+(flight.to-flight.offset)*ease;
    camera.setViewOffset(innerWidth,innerHeight,portrait()?0:offset,portrait()?-offset:0,innerWidth,innerHeight);
    if(t===1)flight=null;
  }
  if(!paused){
    extension.update(elapsed);
    train.position.x=extension.train.position.x;
    elapsed+=dt;
    animatePeople(elapsed);
    renderer.shadowMap.needsUpdate=true;
    boat.position.x=2.04*Math.sin(elapsed*.52);
    boat.position.y=-.17+.035*Math.sin(elapsed*2);
    boat.rotation.z=.025*Math.sin(elapsed*1.9);
  }
  controls.update();
  renderer.render(scene,camera);
});
