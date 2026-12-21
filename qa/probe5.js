window.lab={
 internal:()=>({flat5,look,aim,lockedPot,rfConfirmed,measured,pred,checked,scope,vmState,hold,vmPorts,vmTone,gi,par,buf,liveDemo,genOff,scopeOff,tick,end,mode,hide5,buttons:targetBoxes.map(q=>q.n),attached:flat5?null:leadModels.map(x=>x.visible),key5:signalKey5()}),
 logic:{key,func,setPar,setValue,soft,load,read,arm,movePot,signalKey5,output,vmRead,vmPlug,useVm,ohmPair,ohmDescription,checkPS,genIssue:generatorIssue5,grade,run,side,tek,drawer,toggleProbe,undoWire,portClick,togglePS,toggleJ,vmSet,vmMode,snapshot5,flush5,saved5,validSnapshot5,autoSet,timer,scopeProblem,adjust,liftProbes,render,detach,view,fresh,direct},
 setup:(k,r,v,f)=>fresh(k,{k,r,v,f}),
 timeOver:()=>{end=Date.now()-1;timer()},
 examState:()=>({end,mode,tick,turn,checked,pred}),
 makePred:()=>{pred=true;render()},
 setScope:(fn)=>{Object.assign(scope,fn);render()},
 taskPoint:(id)=>{if(flat5){let entry=flatHit5.find(e=>e.id===id);if(!entry)return null;return [entry.x,entry.y]}return screenPoint(anchor(pads[id].spot))},
 measure:(a,b)=>{ends[6]=a;ends[7]=b;return {res:vmRead(),pair:ohmPair()}},
 
 plate5:()=>{
  const camera=new T.OrthographicCamera(-90,90,84,-84,1,500);
  const center=kit.position.clone();
  camera.up.set(0,0,-1);camera.position.copy(center).add(V(0,255,0));camera.lookAt(center);camera.updateMatrixWorld();
  for(let x of scene.children)if(x.visible&&!x.isLight&&x!==kit)x.visible=false;
  scene.background=new T.Color(0x172531);
  renderer.setPixelRatio(1);renderer.setSize(1800,1680,false);renderer.shadowMap.needsUpdate=true;renderer.render(scene,camera);
  const pts=Object.fromEntries(Object.entries(pads).map(([id,p])=>{const z=anchor(p.spot).project(camera);return [id,[Math.round((z.x+1)*900),Math.round((1-z.y)*840),p.label]]}));
  return {pts,img:c3.toDataURL('image/jpeg',.95)}
 },
 
 state:()=>({kind,vmIndex,vmPorts:vmPorts.slice(),mode,tips,active,screen:[read(0,4),read(1,4)],genPort,ends:ends.slice(),portOn:portOn.slice(),powers:[...psOn],q:vmRead(),vmState,source:{...cg()},P:P(),tasks:trainer(),menu,channels:scope.on.slice(),won}),
 show:(key,pad)=>{let h=targets.find(t=>t.userData[key]===pad&&(t.userData.model==null||t.userData.model==vmIndex));if(!h)return null;let [x,y]=screenPoint(anchor(h)),b=c3.getBoundingClientRect(),clientX=x+b.left,clientY=y+b.top;let a=pickObject({clientX,clientY})?.userData,elem=document.elementFromPoint(clientX,clientY);return {x:clientX,y:clientY,expect:pad,got:a?.[key],obs:elem?.id,title:a?info(a):'-'}},
 fast:()=>{let fn=renderer.render;renderer.render=()=>{scene.updateMatrixWorld()};window.slow=()=>{renderer.render=fn;render()}},
 vmMode,probe:()=>[probeReal.slice(),scope.probe.slice()],scopeProblem,autoSet,channel,side,ohmPair,direct,toggleJ,togglePS,desiredPad,correct,grade,
 setG:obj=>{Object.assign(cg(),obj);render()},
 inspect:()=>({tr:scope.tr,clip:data.clip,probe:[...scope.probe],p:probeReal.slice(),read:[0,1].map(i=>[sig(i).pp,sig(i).mean]),vmRel,vmTone,reminders}),
 ks:Object.keys(keys),pts:Object.keys(pads),fresh:()=>{fresh(1);drawer(false)},demo,start,arm,setEnd,vmSet,drawer,movePot,portClick,view,output,render,
 flow:j=>{start(j);pred=true;vmSet(4);arm(6);setEnd('P'+kind);setEnd(kind==1?'R1':'T11');movePot(kind,aim.r-100-P());
let mV=vmRead().join(' ');arm(6);arm(6);arm(7);arm(7);vmSet(0);
func(6);soft(0);soft(0);String(aim.f).split('').forEach(key);soft(2);
soft(1);String(aim.v).split('').forEach(key);soft(1);soft(2);if(kind==1)key('±');String(Math.abs(offsetHint())).split('').forEach(key);soft(1);
direct();output(0);view('scope',true);autoSet();output(0);direct();
for(let i=0;i<6;i++){if(i%2==0)arm(i);setEnd('T'+(6*(kind-1)+i+1))}
toggleJ();togglePS(0);output(0);autoSet();tek(2);side(0);for(let i=0;i<4;i++)side(1);side(4);side(1);side(0);for(let i=0;i<4;i++)side(1);side(4);
$('vi').value=sig(0).pp.toPrecision(4);$('vo').value=sig(1).pp.toPrecision(4);$('ag').value=wanted();grade();return mV}
}

lab.instrument={
 setup:(k=1,r=3000,v=1,f=60)=>{demo(k,{k,r,v,f});liveDemo=false;view('scope',true);render();drawer(false)},
 inspect:()=>({run:scope.run,pp:[read(0,4),read(1,4)],f:data.f,values:[0,.1875,.3,.5,.875].map(x=>data.a.slice(0,2).map(a=>a.fn(x))),on:cg().on,coupling:scope.coupling,mode,look}),
 run,output:()=>output(0),single,render,storeProgress:()=>{snapshot5();flush5()},values:t=>[read(0,t),read(1,t)],autoSet,
 get:()=>({gens,scope,probeReal,vmState,vmPorts,hold,reading:data.a.map(a=>[a.mn,a.mx]),measured:trainer(),clip:data.clip}),
 generator:g=>{Object.assign(G(),g);render()},memory:n=>memorySlot(n,false),setScope:lab.setScope,vmMode,vmSet,offsetHint,feasible5
};
