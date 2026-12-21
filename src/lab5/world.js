import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
const PI=Math.PI, tau=2*PI,rad=a=>a*PI/180, V=(...a)=>new T.Vector3(...a), Z=V(0,0,1),U=V(0,1,0);
let c3=$('canvas');
const preferFlat5=new URLSearchParams(location.search).get('flat')==='1';
function renderer5(){
 if(preferFlat5)return null;
 try{
  const context=c3.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:true});
  if(context)return new T.WebGLRenderer({canvas:c3,context,antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:true})
 }catch{}
 return null
}
const webgl5=renderer5(),flat5=!webgl5,renderer=webgl5||{shadowMap:{}};
if(flat5&&c3.getContext('2d')===null){
 const copy=c3.cloneNode();c3.replaceWith(copy);c3=copy
}
const scene=new T.Scene(),cam=new T.PerspectiveCamera(33,1,1,4800),ray=new T.Raycaster();
scene.background=new T.Color(0xc5cdd2);
renderer.shadowMap.enabled=true; renderer.shadowMap.type=T.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
if(!flat5){let pm=new T.PMREMGenerator(renderer),room=new RoomEnvironment();scene.environment=pm.fromScene(room,.025).texture;room.dispose();pm.dispose();scene.environmentIntensity=.46;}
const sun=new T.DirectionalLight(0xfff4de,1.15);sun.position.set(-310,720,295);sun.target.position.set(0,15,45);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-474,right:474,top:438,bottom:-438,near:100,far:1600});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.45;sun.shadow.bias=-.00023;scene.add(sun,sun.target);
let fill=new T.DirectionalLight(0xe3eeff,.68);fill.position.set(450,320,-345);scene.add(fill,new T.HemisphereLight(0xeaf5ff,0xffead6,.49));
let mats=new Map(),geomCache=new Map(),targets=[],dials={},leds=[],keys={},labels3=[],furniture=new T.Group();scene.add(furniture);
const colors3={white:0xf2efe3,black:0x24272c,grey:0x828892,blue:0x8daaba,chrome:0xa7abac,brass:0xd2a55f};
function mat(col,rough=.54,metal=0){if(col?.isMaterial)return col;const id=col+' '+rough+' '+metal;if(!mats.has(id))mats.set(id,new T.MeshStandardMaterial({color:col,roughness:rough,metalness:metal}));return mats.get(id)}
function lit(color){return new T.MeshBasicMaterial({color})}
let ivory=mat(0xe4e1d6),bone=mat(0xf6f3e9,.46),ink=mat(0x1a1b20),rubber=mat(0x262930,.72),gray=mat(0xaab0b3),steel=mat(0xdce2e2,.28,.9),brass=mat(0xf1bc62,.28,.76),darkmetal=mat(0x707579,.38,.8),ruby=mat(0xd42923,.36),polar=mat(0x639ed1,.4);
function group(p=scene,x=0,y=0,z=0){let a=new T.Group();a.position.set(x,y,z);p.add(a);return a}
function geo(key,make){if(!geomCache.has(key))geomCache.set(key,make());return geomCache.get(key)}
function mesh(p,g,m,x,y,z,shadow=true){let a=new T.Mesh(g,mat(m));a.position.set(x,y,z);a.castShadow=shadow;a.receiveShadow=true;p.add(a);return a}
function box(p,x,y,z,w,h,d,m,r=0,shadow=true){let k=[w,h,d,r].join('/');let a=mesh(p,geo(k,()=>r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d)),m,x,y,z,shadow);return a}
function cyl(p,x,y,z,r,d,m,N=32,r2=r){let q=geo(['C',r,d,N,r2].join('/'),()=>new T.CylinderGeometry(r2,r,d,N).rotateX(PI/2));return mesh(p,q,m,x,y,z)}
function tor(p,x,y,z,r,t,m,n=32){return mesh(p,geo(['o',r,t,n].join('/'),()=>new T.TorusGeometry(r,t,8,n)),m,x,y,z)}
function dot(p,x,y,z,r,m){return mesh(p,geo('sphere'+r,()=>new T.SphereGeometry(r,16,10)),m,x,y,z)}
function upBox(p,x,y,z,w,h,d,m,r){return box(p,x,y,z,w,h,d,m,r)}
function place(o,x,y,z){return o.localToWorld(V(x,y,z))}
function align(p,start,dir){let a=group(p,...start.toArray());a.quaternion.setFromUnitVectors(Z,dir.clone().normalize());return a}
function tube(p,pts,r,m,seg=50){let path=new T.CatmullRomCurve3(pts.map(a=>a.isVector3?a:V(...a)));let g=new T.TubeGeometry(path,seg,r,r<1?7:10,false);let o=mesh(p,g,m,0,0,0);o.userData.tube=true;return o}
function plane(p,x,y,z,w,h,m){let a=mesh(p,geo('P',()=>new T.PlaneGeometry()),m,x,y,z,false);a.scale.set(w,h,1);return a}
function roundedRect(w,h,r){let s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
function slab(p,x,y,z,w,h,d,m,r=2,b=.5){let g=geo('sl'+[w,h,d,r,b],()=>new T.ExtrudeGeometry(roundedRect(w-2*b,h-2*b,r-b),{depth:d-2*b,bevelThickness:b,bevelSize:b,bevelSegments:3,curveSegments:6}).translate(0,0,-d/2+b));return mesh(p,g,m,x,y,z)}
function compact(p){
 p.updateWorldMatrix(true,true);let inv=p.matrixWorld.clone().invert(),map=new Map();
 function visit(o){if(o.userData.skip)return;if(o.isMesh&&o.material.isMeshStandardMaterial&&!o.material.map&&!o.material.transparent){let list=map.get(o.material)||[];list.push(o);map.set(o.material,list)}else for(let c of o.children)visit(c)}
 for(let c of p.children)visit(c);
 for(let [m,list] of map)if(list.length>=3){let all=list.map(a=>{let g=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,a.matrixWorld));a.removeFromParent();return g});let g=mergeGeometries(all);if(g)mesh(p,g,m,0,0,0);all.forEach(a=>a.dispose())}
}
function live(g){g.userData.skip=true;return g}
let hitMat=new T.MeshBasicMaterial({visible:false,side:T.DoubleSide});
function hit(parent,x,y,z,w,h,d,title,click,opts={}){
 let a=live(box(parent,x,y,z,w,h,d,hitMat,0,false));a.visible=false;a.userData={skip:true,title,click,...opts};targets.push(a);return a
}
function surface(w,h,k=2){let el=document.createElement('canvas');el.width=Math.ceil(w*k);el.height=Math.ceil(h*k);let c=el.getContext('2d',{willReadFrequently:true});c.scale(k,k);c.textBaseline='middle';c.lineJoin='round';c.lineCap='round';return c}
function texture(c,screen=false){let map=new T.CanvasTexture(c.canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());let m=screen?new T.MeshBasicMaterial({map}):new T.MeshStandardMaterial({map,roughness:.58});return m}
function print(c,text,x,y,size,color='#232a2d',font='bold',align='center',face='Arial',width=9000){c.textAlign=align;c.fillStyle=color;c.font=font+' '+size+'px '+face;c.textBaseline='middle';String(text).split('\n').forEach((s,i,a)=>c.fillText(s,x,y+(i-(a.length-1)*.5)*size*1.02,width))}
function rr(c,x,y,w,h,r,col,line=0){c.beginPath();c.roundRect(x,y,w,h,r);if(line){c.lineWidth=line;c.strokeStyle=col;c.stroke()}else{c.fillStyle=col;c.fill()}}
function line2(c,coords,col,width=1){c.beginPath();c.moveTo(coords[0],coords[1]);for(let j=2;j<coords.length;j+=2)c.lineTo(coords[j],coords[j+1]);c.strokeStyle=col;c.lineWidth=width;c.stroke()}
function circle(c,x,y,r,color,lw=0){c.beginPath();c.arc(x,y,r,0,tau);if(lw){c.lineWidth=lw;c.strokeStyle=color;c.stroke()}else{c.fillStyle=color;c.fill()}}
function ao(c,x,y,w,h,r=4,blur=6,alpha=.32){c.save();c.shadowColor='rgba(10,12,20,'+alpha+')';c.shadowBlur=blur*c.getTransform().a;c.shadowOffsetY=blur*.36*c.getTransform().a;rr(c,x-w/2,y-h/2,w,h,r,'#595951');c.restore()}
function noise(c,intensity=7){let d=c.getImageData(0,0,c.canvas.width,c.canvas.height),a=d.data;for(let j=0;j<a.length;j+=4){let n=(Math.random()-.5)*intensity;for(let k=0;k<3;k++)a[j+k]+=n}c.putImageData(d,0,0)}
function sticker(p,x,y,z,w,h,c,screen=false){return plane(p,x,-y,z,w,h,texture(c,screen))}
function blob(p,x,z,w,d,a=.28,angle=0,alt=.28){let c=surface(256,256,1);c.fillStyle='#15202c';c.filter='blur(21px)';c.fillRect(40,40,176,176);let m=texture(c,true);m.transparent=true;m.depthWrite=false;m.opacity=a;let el=plane(p,x,alt,z,w*1.42,d*1.42,m);el.rotation.order='YXZ';el.rotation.x=-PI/2;el.rotation.y=angle;return el}
function screw(p,x,y,z,r){cyl(p,x,y,z,r,r*.33,steel);tor(p,x,y,z+r*.18,r*.81,.12*r,darkmetal);for(let i=0;i<2;i++)box(p,x,y,z+r*.2,r*1.25,.21*r,.15*r,ink).rotation.z=i*PI/2+.4}
function studio(){
 let c=surface(1024,1024,1);rr(c,0,0,1024,1024,0,'#dddcd6');noise(c,10);let mm=texture(c);mm.roughness=.59;mm.map.wrapS=mm.map.wrapT=T.RepeatWrapping;mm.map.repeat.set(4,2);
 box(furniture,0,-23,-48,1880,45,900,0xb3b8b8,7);
 let top=plane(furniture,0,0,-48,1876,898,mm);top.rotation.x=-PI/2;top.receiveShadow=true;
 for(let x of [-357,400])box(furniture,x,.08,-48,1,.1,896,0x959796,0,false);
 box(furniture,0,-708,0,4000,12,3500,0x626b73);
 box(furniture,0,570,-665,3620,2580,50,0xbecbd2);
 for(let z of [-451,-443])box(furniture,0,12,z,1600,18,8,0x969ba1,1);
 // monitor and keyboard behind the bench
 let mon=group(furniture,40,0,-312);box(mon,0,8,0,247,15,154,0x383d42,5);box(mon,0,146,-40,75,283,37,0x42464d,6);
 box(mon,0,340,-32,618,351,40,0x202428,8);box(mon,0,345,-10,602,315,4,0x191c22,2);let logo=surface(120,24);rr(logo,0,0,120,24,0,'#25282a');print(logo,'DELL',60,13,19,'#afb6bf');sticker(mon,0,-178,-10,40,8,logo);
 let ky=group(furniture,109,5,-197);ky.rotation.y=-.035;box(ky,0,2,0,381,12,119,0x24272a,3);for(let i=0;i<6;i++)for(let j=0;j<21;j++){if(i==5&&j>=4&&j<=9)continue;box(ky,(j-10)*17.6+(i==5&&j==3?52:0),11,i*17.7-43,i==5&&j==3?121:16,8,16,0x35393c,1.6)}
 for(let x of [-525,565]){let o=group(furniture,x,0,-170);box(o,0,19,0,70,36,229,0xc8ccc8,6);for(let j=0;j<5;j++){let z=-85+j*40;box(o,0,37,z,43,2,33,0xb6bab9,1);for(let i of [-1,1])box(o,i*10,38,z,5,2,9,ink)}}
 let powerPack=group(furniture,-525,39,-135);
 box(powerPack,0,26,0,51,54,74,0x23262d,5);box(powerPack,0,28,0,51.7,1.3,74.5,0x101216,1);
 box(powerPack,0,53.1,0,38,.4,56,0x181b1f,1);
 let label=surface(40,56,6);rr(label,0,0,40,56,2,'#20242a');print(label,'AC ADAPTER',20,8,4.3,'#bab8b4');
 print(label,'INPUT   100–240V ~\n50/60Hz   0.6A\nOUTPUT   12 V DC\n\n◉    − ⊙ +\n\n CE     ▣',20,32,3.7,'#b9b7b2','normal');
 let pl=plane(powerPack,0,53.7,0,39,56,texture(label));pl.rotation.x=-PI/2;
 for(let j=0;j<6;j++)cyl(powerPack,25+j*2.1,27,0,5-j*.35,1.95,rubber).rotation.y=PI/2;
 for(let x of [-525,565]){let plug=group(furniture,x,39,-215);box(plug,0,13,0,34,27,32,0x282b32,5);for(let i=0;i<6;i++)cyl(plug,0,25+i*2.25,0,7-.35*i,2,ink).rotation.x=PI/2}
 tube(furniture,[[-525,73,-215],[-520,94,-216],[-470,85,-239],[-345,4,-308],[-22,3,-424],[102,3,-323],[61,15,-177]],2,ink);
 tube(furniture,[[330,70,-176],[361,5,-249],[394,3,-310],[500,16,-242],[548,92,-224],[565,92,-215],[565,73,-215]],3,rubber);
 tube(furniture,[[264,7,-200],[372,4,-112],[506,7,-73],[512,4,34],[472,4,15],[540,3,-99],[881,4,-34]],2.2,ink);
 blob(furniture,0,-51,900,440,.075);
 compact(furniture)
}

