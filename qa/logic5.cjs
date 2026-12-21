const {start}=require('./start.cjs'),A=require('node:assert/strict');
(async()=>{
 const {page:p,browser,go,errors}=await start(895,600);
 try{
 await go('lab5.html?still'+(process.env.UI3?'':'&flat=1'));await p.waitForFunction(()=>window.lab&&window.ready3,null,{timeout:35000});
 const result=await p.evaluate(()=>{
  lab.fast();const a=lab.logic,$=id=>document.getElementById(id),state=lab.state,info=lab.internal,flags=()=>state().tasks;
  let tested=0,readings=0,passes=0;
  const ok=(x,y)=>{tested++;if(!x)throw Error(y+' | '+JSON.stringify([info(),state()]).slice(0,1350))};
  const equal=(actual,expected,label)=>ok(JSON.stringify(actual)===JSON.stringify(expected),label+' '+JSON.stringify(actual)+' -> '+JSON.stringify(expected));
  const near=(x,y)=>ok(Math.abs(x-y)<1e-6,x+' = '+y);
  const prepare=(k,r=3000,v=1,f=60)=>{lab.setup(k,r,v,f);lab.makePred();a.vmSet(4)};
  const set=(i,n)=>{lab.arm(i);lab.setEnd(n)};
  for(let meter of [0,1])for(let k of [1,2]){
   prepare(k);if(info().vmIndex!==meter&&state().vmIndex!==meter){a.useVm(meter);a.vmPlug(2);a.vmPlug(3);a.vmSet(4)}
   a.movePot(k,1400);
   const pads=lab.pts;
   const n=p=>({P1a:'R1',P2b:'T11'})[p]||p;
   const classify=(p,q)=>{
    const key=[n(p),n(q)].sort().join('-');
    return ({'P1-R1':[2900,1,'pot'],'P1-T5':[3000,1,'rf'],'P2-T11':[2900,2,'pot'],'R4-T11':[3000,2,'rf']})[key]
   };
   for(let x of pads)for(let y of pads){
    const r=lab.measure(x,y),s=lab.measure(y,x);
    equal(r,s,'Ω symmetry '+x+y);
    if(x===y)equal(r.pair,[0,0,'short'],'short');
    const pair=classify(x,y);
    if(pair&&pair[1]===k){equal(r.pair,pair,'measurement '+[x,y]);passes++}
    else if(!pair)ok(!r.pair?.[1],'non-qualifying measurement must not count '+[x,y]);
    readings++;
   }
  }
  for(let [k,x,y,amount] of [[1,'P1','R1',2900],[1,'P1','T5',3000],[1,'P1a','P1',2900],[2,'P2','T11',2900],[2,'P2','P2b',2900],[2,'R4','T11',3000]])for(const rev of [0,1]){
   prepare(k);set(6,rev?y:x);lab.setEnd(rev?x:y);a.movePot(k,1400);
   equal(Number(state().q[0])*1000,amount,'meter unit');
   ok(!flags()[1]&&info().measured,'awaiting lift');
   a.liftProbes();ok(flags()[1]&&info().lockedPot===k,'locked after lift');
   a.movePot(k,30);near(state().P,2900);a.undoWire();ok(flags()[1],'lock after undo');
   a.liftProbes();$('unlockPot').click();a.movePot(k,120);ok(!flags()[1],'intentional movement invalidates measurement')
  }
  for(let k of [1,2]){
   prepare(k,500,2,1000);
   set(6,'P'+k);lab.setEnd(k===1?'P1b':'P2a');a.movePot(k,3100);
   equal(state().q[0],'400.0','wrong branch can show 400');ok(!info().measured&&a.ohmDescription().includes('không dùng'),'wrong branch');
   a.liftProbes();ok(!flags()[1],'wrong branch rejected');
   set(6,'P'+k);lab.setEnd(k===1?'R1':'T11');
   a.vmMode(5);a.movePot(k,-4200);a.liftProbes();ok(!flags()[1],'hold not a fresh measurement');a.vmMode(5);
   set(6,'P'+k);lab.setEnd(k===1?'R1':'T11');equal(state().q[0],'400.0','correct 400');
   a.toggleJ();a.togglePS(0);ok(!state().powers[0],'prevent power with Ω');a.output(0);ok(!state().source.on,'prevent generator with Ω');
   a.liftProbes();ok(flags()[1],'400 Ω accepted')
  }
  prepare(1);set(6,'P1');lab.setEnd('R1');a.movePot(1,1500);a.liftProbes();ok(!flags()[1],'3k on the POT alone must not pass');
  a.vmSet(2);a.checkPS();a.togglePS(0);near(+state().q[0],12);a.checkPS(true);near(+state().q[0],-12);a.togglePS(0);a.checkPS();a.vmSet(0);
  lab.setG({f:60,v:1,o:-.5});ok(!flags()[2]&&a.genIssue().includes('quá thấp'),'lower bound');
  lab.setG({o:-3.3});ok(!flags()[2]&&a.genIssue().includes('10.67'),'upper bound');
  lab.setG({o:-1.2});ok(flags()[2],'valid nondefault offset');
  a.setPar(0);a.key('5');ok(!flags()[2]&&a.genIssue().includes('Enter'),'numeric buffer');a.output(0);ok(!state().source.on,'uncommitted number');a.soft(5);ok(flags()[2],'cancel');
  a.load(0);ok(!flags()[2],'50 Ω not HiZ');near(state().source.o,-.6);a.load(0);near(state().source.o,-1.2);ok(flags()[2],'HiZ');
  a.direct();a.output(0);a.view('scope',true);a.autoSet();ok(flags()[3],'CH1 direct verified');
  a.output(0);a.direct();lab.setG({o:-1});ok(!flags()[3],'changed input requires rechecking direct signal');
  lab.demo(1);a.view('scope',true);ok(flags().slice(0,6).every(Boolean),'demo');
  a.run();ok(!flags()[5],'scope stopped');a.run();
  a.toggleProbe(1);near(lab.inspect().read[1][0],30/1.05);ok(!flags()[5]&&a.scopeProblem().includes('CH2'),'×1 and ×10 mismatch');
  a.toggleProbe(1);lab.setScope({normal:true,level:60});ok(!flags()[5]&&a.scopeProblem().includes('Trigger'),'invalid trigger');
  a.autoSet();lab.setScope({inv:[false,true,false,false]});ok(!flags()[5]&&a.scopeProblem().includes('Invert'),'invert invalidates');
  lab.setScope({inv:[false,false,false,false],coupling:['DC','GND','DC','DC']});ok(!flags()[5]&&a.scopeProblem().includes('GND'),'ground');
  a.autoSet();lab.setG({o:-.2});ok(lab.inspect().clip&&!flags()[5],'actual clipping');a.autoSet();ok(lab.inspect().clip&&!flags()[5],'AutoSet cannot repair clipping');
  lab.setG({o:-1});a.autoSet();ok(!lab.inspect().clip,'offset correction');
  lab.start(1);a.setPar(0);a.key('0');a.soft(2);near(state().source.f,1000);a.soft(5);
  a.setPar(2);a.key('±');a.soft(1);near(state().source.o,0);a.soft(5);
  a.setPar(4);a.setValue(.002);near(state().source.f,500);
  a.setPar(7);a.setValue(.0005);near(state().source.p,-90);
  a.setPar(5);a.setValue(2.5);a.setPar(6);a.setValue(-.5);near(state().source.o,1);near(state().source.v,3);
  lab.timeOver();ok(info().mode==='end'&&$('timer').textContent==='00:00'&&$('ctx').textContent.includes('Hết'),'timeout');
  return {tested,readings,passes};
 });
 console.log('Lab 5',JSON.stringify(result));
 A.equal(result.readings,1600);A.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
