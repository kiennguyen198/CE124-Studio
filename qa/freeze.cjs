const {start}=require('./start.cjs'),A=require('node:assert/strict');
(async()=>{
 const {browser,page:p,go,errors}=await start(1366,800);
 try{
 let failures=[];
 for(const lab of [3,5]){
  await go((lab===3?'ban.html?lab=3&':'lab5.html?')+'flat=1&still');
  const ready=async()=>{await p.waitForFunction(()=>window.ready3);await p.evaluate(()=>window.Q=(window.labQA||window.lab).instrument)};await ready();
  const capture=()=>p.evaluate(()=>Q.inspect());
  await p.evaluate(()=>Q.setup());let live=await capture();
  A.ok(live.run&&live.on&&live.pp.every(x=>x!=='?'&&parseFloat(x)>0),JSON.stringify(live));
  await p.evaluate(()=>{Q.run();Q.output();Q.generator({f:161});Q.storeProgress()});
  const paused=await capture();A.deepEqual(paused.pp,live.pp);A.equal(paused.run,false);A.equal(paused.on,false);
  await p.reload({waitUntil:'load'});await ready();const reloaded=await capture();
  try{
   A.deepEqual(reloaded.pp,live.pp);A.equal(reloaded.f,live.f);A.equal(reloaded.on,false);A.equal(reloaded.run,false);
   for(let i=0;i<paused.values.length;i++)for(let j=0;j<=1;j++)A.ok(Math.abs(reloaded.values[i][j]-paused.values[i][j])<.001);
  }catch(e){failures.push([lab,live.pp,reloaded.pp,e.message.slice(0,200)])}
  await p.evaluate(()=>Q.run());
  let after=await capture();A.ok(after.run&&!after.on);A.equal(after.f,161);A.notDeepEqual(after.pp,live.pp);
  console.log('Lab',lab,live.pp,'STOP',paused.pp,'reload',reloaded.pp,'resume',after.pp);
 }
 A.deepEqual(failures,[]);A.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

