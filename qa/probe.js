window.labQA={
 rails:()=>({plugged,otherJack,powerOn,otherOn,selectPort,activeRail:validSupply(),powered:sys.powered,bias:sys.b?.node?.[circ.B],j12:circ.j,j5:circ.j5}),
 now:()=>({id:circ.id,lab,unitIndex,lineIndex,mode,ok:checkList().every(x=>x.ok),checks:checkList().filter(x=>!x.ok).map(x=>x.text),expected:expectedFields(),read:vmRead(),s:[read(0,4),read(1,4)],wire:ends.slice(),pot,powerOn,record:structuredClone(record),on:hasOutput(),ps:selectPort,active,look,probe:probeReal}),
 switchTask,act,connect,view,grade,switchMode,scopeMeasure,
 pin:k=>flatMode?transform(pinPlan[lab].T[asNum(k)-1]):screenPoint(anchor(markers[k])),
 leadPos:(i,d=42)=>flatMode?null:screenPoint(anchor(leadModels[i],d)),
 button:k=>screenPoint(anchor(keys[k].hit)),
 wireView:()=>({hidden:wiresHidden(),visible:flatMode?null:leadModels.filter(p=>p.visible).length,cords:flatMode?null:cords.children.filter(c=>!c.userData.supplyWire&&c.visible).length}),
 plateView:()=>{
  if(flatMode)throw Error('Use the WebGL preview to render reference boards');
  const camera=new T.OrthographicCamera(-90,90,90,-90,1,500);
  const center=place(pcb,90,-90,0);
  camera.up.set(0,0,-1);
  camera.position.copy(center).add(V(0,260,0));camera.lookAt(center);
  const hidden=scene.children.filter(x=>x.visible&&!x.isLight&&x!==kit);
  const oldSize=renderer.getSize(new T.Vector2()),oldPixel=renderer.getPixelRatio(),bg=scene.background;
  try {
   hidden.forEach(x=>x.visible=false);scene.background=new T.Color(0x0f202c);
   renderer.setPixelRatio(1);renderer.setSize(1600,1600,false);
   renderer.shadowMap.needsUpdate=true;renderer.render(scene,camera);
   return c3.toDataURL('image/jpeg',.96);
  } finally {
   hidden.forEach(x=>x.visible=true);scene.background=bg;
   renderer.setPixelRatio(oldPixel);renderer.setSize(oldSize.x,oldSize.y,false);
   renderer.shadowMap.needsUpdate=true;paint()
  }
 },
 raw:()=>c3.toDataURL('image/jpeg',.94),
 screen:()=>st.canvas.toDataURL(),
 preview:(position,ry,rx,d)=>{if(flatMode)return;moveid++;look='all';focus=V(...position);el=rad(rx);yaw=rad(ry);distance=d;paint()},
 allDemos:()=>{
 const problems=[],reports=[];
 mode='demo';
 for(let c of circuits(lab))for(let [j,u] of c.units.entries())for(let [i,t] of u.steps.entries()){
  try{
   switchTask(c.id,j,i);
   let checks=checkList().filter(x=>!x.ok);
   if(checks.length)problems.push([c.id,u.name,t.name,checks.map(a=>a.detail)]);
   let vals=expectedFields();
   if(vals.some(([n,u,x])=>x!=='OL'&&!Number.isFinite(x)))problems.push(['bad fields',c.id,t.name,vals]);
   let d=vmRead(),val0=Number(d[0]);
   if(!isAC()&&!t.ol){
    let q={nF:.001,'mV':.001,'kΩ':1000,'A':1000,'µA':1}[d[1]]??1;
    if(!accepted(vals[0][2],String(val0*q),vals[0][1]))problems.push(['shown VOM value not accepted',c.id,t.name,vals,d]);
   }
   reports.push({id:c.id,name:t.name,vin:read(0,4),vout:read(1,4),values:vals,display:d,proof:checkList().every(x=>x.ok)});
  }catch(e){problems.push([c.id,u.name,t.name,''+e,e.stack.slice(0,240)])}
 }
 return {problems,reports}
 },
 checkSubmit:()=>{
   const errors=[];mode='demo';let count=0;
   for(let c of circuits(lab))for(let [j,u] of c.units.entries())for(let [i,t] of u.steps.entries()){
    try{
     mode='demo';switchTask(c.id,j,i);mode='free';updateUI();
     let k=keyRow(),fields=expectedFields();delete record[k];
     for(let [ix,[n,un,v]] of fields.entries())$('n'+ix).value=String(v).replace('.',',');
     grade();if(!record[k])errors.push([k,t.name,'grade']);else count++;
     if($('dialog').open)closeModal();
    }catch(e){errors.push([c.id,u.name,t.name,e.stack.slice(0,190)])}
   }
   return {errors,count};
 },
 opened:()=>[...opened]
};
if(!flatMode)Object.assign(window.labQA,{
  point:(type,val)=>{
   let a=targets.find(a=>{let u=a.userData;return u[type]===val&&(u.model==null||u.model===vmIndex)});
   if(!a)return null;return screenPoint(anchor(a));
  },
  targets:()=>targets.map(a=>a.userData).map(u=>[u.key||u.vmPos||u.dial||u.vmJack,typeof u.title==='function'?u.title():u.title]),
  gs:()=>({g:G(),vmIndex,vmState,vmPorts,redJack,hold,vmTone,probeReal,menu,level:scope.level,scope,mode,look,buf,par,psOn,plugged,otherJack,otherOn,selectPort,activeRail:validSupply(),powered:sys.powered,bias:sys.b?.node?.[circ.B]}),
  verifyHits:()=>{
   let r=c3.getBoundingClientRect(),miss=[];
   const test=q=>{let [x,y]=screenPoint(anchor(q));let who=pickObject({clientX:x+r.left,clientY:y+r.top})?.userData;
    let u=q.userData,desc=o=>o&&(o.key||o.pad||o.pcbk||o.dial||(typeof o.title==='function'?o.title():o.title));
    if(u.vmJack!=null&&who?.vmPlug!=null&&u.vmJack===(who.vmPlug===1?2:redJack))return;
    if(who!==u)miss.push([desc(u),desc(who),Math.round(x),Math.round(y)]);
   };
   for(let q of targets){
    const u=q.userData;
    if(u.model!=null&&vmIndex!==u.model)continue;
    if(look==='amp'&&((u.pad&&circ.nt.includes(asNum(u.pad)))||(u.pcbk&&listVisible().includes(u.pcbk))))test(q);
    if(look==='gen'&&u.key&&/^(f\d|out|arr|fun|num|pwr)/.test(u.key))test(q);
    if(look==='scope'&&u.key&&/^(tek|side|auto|run|single|ch|math|tr|zero|horiz|save)/.test(u.key))test(q);
    if(look==='vom'&&(u.vmPos!=null||u.vmJack!=null||u.dial==='vom'))test(q);
   }
   return miss;
  }
});

window.labQA.instrument={
  setup:()=>{switchTask('ce1',2);demoSetup();view('scope',true)},
  inspect:()=>({run:scope.run,pp:[read(0,4),read(1,4)],f:data.f,values:[0,.1875,.3,.5,.875].map(x=>data.a.slice(0,2).map(a=>a.fn(x))),on:hasOutput(),coupling:scope.coupling,mode,look}),
  run,output:()=>output(0),render,storeProgress,vmMode,vmSet,vmPlug,vmMeasure,validSupply,vmRead,snapshot,
  setScope:opts=>{Object.assign(scope,opts);render()},
  get:()=>({gens,scope,probeReal,vmState,vmPorts,hold,redJack,opened:[...opened],sys:{powered:sys.powered,drv:sys.drv,gate:sys.gate}}),
  generator:g=>{Object.assign(G(),g);render()},memory:n=>memorySlot(n,true),chooseMeter,
  values:t=>[read(0,t),read(1,t)],mathDisplay,autoSet,single,initScope
};

// Exercise the 3D setup and event path without drawing thousands of identical
// frames during the numeric matrix. Pointer tests still render the real views.
labQA.batch3D=()=>{if(flatMode)throw Error('3D required for this run');renderer.render=()=>scene.updateMatrixWorld()};
