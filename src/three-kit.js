function makeKit(){
 const q=boardKit(lab),p=pcb;
 slab(p,90,-90,-1.28,180,180,2.4,0x1a2028,4,.28);
 const artwork=makeArtwork(lab),pic=new T.CanvasTexture(artwork.canvas);
 pic.colorSpace=T.SRGBColorSpace;pic.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 const face=plane(p,90,-90,0,180,180,new T.MeshStandardMaterial({map:pic,roughness:.78,metalness:.03}));
 face.receiveShadow=true;
 populateBoard(p,artwork.parts);
 for(let x of [4.2,175.8])for(let y of [4.2,175.8])riser(p,x,y,.91);
 for(let [i,point] of q.T.entries()){
  const k='T'+(i+1),[x,y]=pcbXY(point),m=q.red.includes(i+1)?ruby:q.black.includes(i+1)?rubber:q.white.includes(i+1)?bone:null;
  if(m){
   cyl(p,x,-y,1.1,4.3,2.2,steel);tor(p,x,-y,1.8,4.25,.38,steel);
   cyl(p,x,-y,3.55,3.45,4.5,m);cyl(p,x,-y,6.9,1.65,3.25,brass);
   tor(p,x,-y,9.8,2.2,.45,brass).rotation.x=PI/2;
  }else {
   box(p,x,-y,.16,4.8,4.8,.32,mat(0xe0b86c,.41,.57),.13);
   cyl(p,x,-y,.36,.88,.12,mat(0x30291d,.74),20);tor(p,x,-y,.41,.86,.11,brass,16);
  }
  let z=m?8:.6;
  let spot=group(p,x,-y,z);
  let pad=hit(p,x,-y,z,6.6,6.6,m?11:4,()=>k+' · '+titleT(circ,i+1),()=>boardPin(k),{pad:k});
  markers[k]=spot;pads[k]={spot,pad};
 }
 for(let [j,pt] of Object.entries(q.J)){
  const [x,y]=pcbXY(pt),k='J'+j;
  let terminal=jst(p,x,y,2,1.28,!!pt[2]);
  powerJacks[j]=terminal;markers[k]=group(p,x,-y,7);
  hit(p,x,-y,5,13,11,12,k+' · giắc nguồn',()=>boardPin(k),{jack:true,pcbk:k});
 }
 for(let [isH,dataList] of [[false,q.H],[true,q.vol||{}]])for(let [i,pt] of Object.entries(dataList)){
  let [x,y]=pcbXY(pt),k=(isH?'H':'HD')+i;
  let a=group(p,x,-y,.28);if(pt[2])a.rotation.z=PI/2;
  box(a,0,0,1,isH?11:8.7,4.4,2,ink,.33);
  for(let x0 of isH?[-3,0,3]:[-1.7,1.7])box(a,x0,0,3,.72,.72,6.2,brass,.1);
  let b=live(group(a,0,0,3.9));box(b,0,0,0,6.8,4.55,6.1,mat(0x222732,.63),.41);
  for(let x0 of [-1.6,1.6]){box(b,x0,0,3.05,1.36,1.17,.19,darkmetal);box(b,x0,0,3.19,.74,.73,.21,brass)}
  box(b,0,1.8,3.14,5.6,.49,.21,mat(0x4ccdaf,.6));
  if(isH)hselector[i]=b;else capsHD[i]=b;markers[k]=group(p,x,-y,6);
  hit(p,x,-y,5,10,9,10,k+' · '+(isH?'Chọn 5 V hoặc 12 V':'Gắn hoặc tháo jumper'),()=>boardPin(k),{pcbk:k});
 }
 for(let [idx,pt] of q.P.entries()){
  let [x,y]=pcbXY(pt),k='POT'+(idx+1),big=lab===4;
  let foot=group(p,x,-y,0);
  const cap=kitTrimmer(foot,big);
  pots3.push(cap);markers[k]=potSpots[idx+1]=group(foot,0,0,big?22:14);
  hit(foot,0,0,big?15:10,big?25:19,big?25:19,big?30:22,()=>k+' · lăn chuột hoặc kéo để chỉnh',()=>boardPin(k),{dial:'pot',pcbk:k});
 }
 if(q.led){
  let [x,y]=pcbXY(q.led);let m=new T.MeshStandardMaterial({color:0x933e38,emissive:0xfe3325,roughness:.27});
  lampLED=live(dot(p,x,-y,3.65,4.7,m));tor(p,x,-y,2,5,.6,steel);
 }
 hit(p,90,-90,-.8,180,180,1,'Phóng to KIT',()=>view('kit'),{back:true});
 blob(scene,-7,116,181,182,.52);compact(kit);
}
function syncScene(){
 for(let [i,b] of Object.entries(capsHD))b.visible=!opened.has(+i);
 for(let [i,b] of Object.entries(hselector))b.position.x=+i===circ.vH&&selectPort===5?1.55:-1.55;
 for(let [i,b] of pots3.entries())b.rotation.z=rad(145-290*(i+1===circ.pot?pot/circ.limit:.45));
 if(lampLED)lampLED.material.emissiveIntensity=circ.id==='d4'?Math.min(4,sys.b.id/2):0;
 paintGen();paintTek();paintVm();lampButtons.forEach(f=>f());
 reroute();
 if(window.ready3)paint();
}
let yaw=0,el=0,distance=875,focus=V(),look='',moveid=0,tween=null;
const viewPositions={all:[[0,51,35],0,33,488,868],gen:[[-171,101,-67],5.9,10,158,333],scope:[[150,91,-65],-5.4,5.6,190,407],kit:[[-7,16,116],0,82,224,225],vom:[[-265,42,120],7,79,222,148],supply:[[-150,28,99],4,79,193,136]};
function fit(id){
 let [x0,y0,w0,h0]=activeBox(),c=place(pcb,x0,-y0,2);
 let [at,y,a,h,w]=id==='amp'?[c.toArray(),0,86,h0*1.11+12,w0*1.13+14]:viewPositions[id];
 let d=Math.max(h,w/cam.aspect)/2/Math.tan(rad(cam.fov/2));return [V(...at),rad(y),rad(a),d];
}
function paint() {
 const panelOnly=(look==='scope'||look==='gen')&&el<rad(22);
 const hidden=wiresHidden()&&!drift;
 for(let [i,a] of leadModels.entries()){
  const show=!hidden&&!(i>=6&&panelOnly);
  if(a.visible!==show)renderer.shadowMap.needsUpdate=true;
  a.visible=show;
 }
 for(let a of cords.children)a.visible=a.userData.supplyWire||(!hidden&&!(a.userData.vmwire&&panelOnly));
 cam.position.copy(focus).add(V(Math.sin(yaw)*Math.cos(el),Math.sin(el),Math.cos(yaw)*Math.cos(el)).multiplyScalar(distance));
 cam.lookAt(focus);cam.updateMatrixWorld();renderer.render(scene,cam);if(window.ready3)marks();
}
function view(id,instant=false) {
 if(!viewTitles[id])return;
 look=id;$('tip').hidden=true;if(window.ready3)updateUI();
 let [t,y,a,d]=fit(id),o=focus.clone(),u=yaw,b=el,f=distance,start=performance.now(),mid=++moveid;
 function loop(now){
  if(mid!==moveid)return;
  let n=instant||reduced()?1:bound((now-start)/340,0,1),k=n*n*(3-2*n);
  focus.lerpVectors(o,t,k);yaw=u+(y-u)*k;el=b+(a-b)*k;distance=f+(d-f)*k;
  paint();if(n<1)requestAnimationFrame(loop);
 }
 loop(start);
}
function resize(){
 let w=Math.max(1,c3.clientWidth),h=Math.max(1,c3.clientHeight);
 renderer.setPixelRatio(Math.min(1.65,window.devicePixelRatio||1));renderer.setSize(w,h,false);
 cam.aspect=w/h;cam.updateProjectionMatrix();view(look||'amp',true);
}
function screenPoint(v){let p=v.clone().project(cam);return [(p.x*.5+.5)*c3.clientWidth,(-p.y*.5+.5)*c3.clientHeight]}
function marks(){annotationPoints(k=>markers[k]?screenPoint(anchor(markers[k])):null,k=>{
 const a=labelAnchors[k];return a?screenPoint(place(pcb,a[0]*mm,-a[1]*mm,.3)):null
})}
function pickObject(e,landing=false){
 const b=c3.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
 ray.setFromCamera(new T.Vector2(x/b.width*2-1,1-y/b.height*2),cam);
 let candidates=ray.intersectObjects(targets,false).filter(r=>{
  let q=r.object.userData;
  if(q.model!=null&&q.model!==vmIndex||q.lead!=null&&!leadModels[q.lead].visible||q.pcbk&&!listVisible().includes(q.pcbk)||q.pad&&!circ.nt.includes(asNum(q.pad))&&(lab!==1||landing))return false;
  if(look==='gen'||look==='scope'){
   let p=r.object.parent;while(p&&p!==(look==='gen'?faceG:faceS))p=p.parent;
   if(!p&&q.plug==null)return false;
  }
  return true;
 });
 const get=cond=>candidates.find(r=>cond(r.object.userData))?.object;
 if(active>=0||landing){
  let close=null,d=16;
  for(let n of circ.nt){let p=pads[Tn(n)],[u,v]=screenPoint(anchor(p.spot)),delta=Math.hypot(x-u,y-v);if(delta<d){d=delta;close=p.pad}}
  if(close||landing)return close||get(a=>a.pad);
  if(get(a=>a.pad))return get(a=>a.pad);
 }
 if(['kit','amp'].includes(look))return get(a=>a.pcbk||a.pad)||get(a=>a.lead!=null||a.probeSwitch!=null)||candidates[0]?.object;
 return get(a=>a.key||a.dial||a.gen||a.vmPos!=null||a.plug!=null||a.port!=null||a.vmPlug!=null)||candidates[0]?.object;
}
function zoomBy(n){moveid++;distance=bound(distance*n,66,2800);paint()}
let grab=null;
function clickObject(q) {
 if(!q)return;
 if(genOff&&(q.gen||q.dial==='dial'||q.key&&/^(f\d|out|arr|fun|num)/.test(q.key)))return say('Máy phát đang tắt.');
 if(q.pad)return boardPin(q.pad);
 q.click?.();
}
function wireMouse(){
 c3.addEventListener('contextmenu',e=>e.preventDefault());
 c3.addEventListener('pointerdown',e=>{
  if(grab)return;
  c3.setPointerCapture(e.pointerId);
  let q=pickObject(e)?.userData;
  grab={q,x:e.clientX,y:e.clientY,last:e.clientY,start:e.clientX,pan:e.button===2||e.shiftKey,dist:0,id:e.pointerId};
  if(q?.long)grab.timer=setTimeout(()=>{if(grab&&grab.dist<5){grab.long=true;q.long()}},1950);
  $('tip').hidden=true;
 });
 c3.addEventListener('pointermove',e=>{
  if(!grab){
   const q=pickObject(e)?.userData,t=$('tip'),s=typeof q?.title==='function'?q.title():q?.title;
   t.hidden=!s;c3.style.cursor=q?.dial?'ns-resize':q?'pointer':'grab';
   if(s){t.textContent=s;let r=c3.getBoundingClientRect();t.style.left=bound(e.clientX-r.left+15,4,Math.max(6,r.width-t.offsetWidth-4))+'px';t.style.top=bound(e.clientY-r.top+15,0,r.height-44)+'px'}
   return;
  }
  if(e.pointerId!==grab.id)return;
  const {q}=grab;let dx=e.clientX-grab.x,dy=e.clientY-grab.y;
  grab.dist=Math.max(grab.dist,Math.hypot(e.clientX-grab.start,e.clientY-grab.last));
  if(grab.dist<5)return;
  if(q?.dial){
   let n=Math.trunc((grab.y-e.clientY)/7);
   if(n){grab.y-=7*n;turnKnob(q.dial,n,e.shiftKey)}
  }else if(q?.lead!=null){
   if(grab.drag==null){
    if(active!==q.lead)pickLead(q.lead,true);
    grab.drag=active===q.lead;
   }
   if(grab.drag){
    let near=pickObject(e,true);
    const h=new T.Plane(U,-26),pt=ray.ray.intersectPlane(h,V());
    if(pt){drift={i:q.lead,at:near?anchor(pads[near.userData.pad].spot):pt};reroute();paint()}
   }
  }else {
   moveid++;
   if(grab.pan)focus.add(V(-dx,0,-dy).multiplyScalar(distance/c3.clientHeight*.59).applyAxisAngle(U,yaw));
   else {yaw-=dx*.007;el=bound(el+dy*.005,rad(1.5),rad(89.75))}
   grab.x=e.clientX;grab.y=e.clientY;paint();
  }
 });
 const stop=(e,cancel=false)=>{
  if(!grab||e.pointerId!==grab.id)return;
  let g=grab;grab=null;clearTimeout(g.timer);drift=null;
  if(!cancel&&g.dist<5&&!g.long&&e.button===0)clickObject(g.q);
  else if(g.drag){let near=!cancel&&pickObject(e,true);if(near)connect(g.q.lead,asNum(near.userData.pad));else render()}
 };
 c3.addEventListener('pointerup',e=>stop(e));c3.addEventListener('pointercancel',e=>stop(e,true));
 c3.addEventListener('pointerleave',()=>$('tip').hidden=true);
 c3.addEventListener('wheel',e=>{
  e.preventDefault();const q=pickObject(e)?.userData;
  if(q?.dial&&!e.ctrlKey)turnKnob(q.dial,e.deltaY>0?-1:1,e.shiftKey);
  else zoomBy(e.deltaY>0?1.09:.917);
 },{passive:false});
}
function launchDesk() {
 studio();instrumentHousing();genFace();tekFace();compact(faceG);compact(faceS);
 boards();cableParts();wireMouse();look='amp';
 c3.addEventListener('webglcontextlost',e=>{e.preventDefault();location.replace('ban.html?lab='+lab+'&flat=1')});
}

