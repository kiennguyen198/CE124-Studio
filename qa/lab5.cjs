const {start}=require('./start.cjs'), assert=require('node:assert/strict');
(async()=>{
 const {page:p,browser,go,errors}=await start(1510,868);
 try {
 await go('lab5.html?still'+(process.env.UI3?'':'&flat=1'));
 await p.waitForFunction(()=>window.ready3);
 await p.evaluate(()=>lab.fast());
 let cases=[[1,3000,1,60],[2,3000,1,60],[1,2000,1.5,100],[2,1000,2,500],[1,4000,.6,1000],[2,2000,1,200],[1,500,2,60],[2,500,2,1000],[1,1000,2,500],[2,4000,.8,100]];
 for (let i=0;i<cases.length;i++){
  let [k,r,v,f]=cases[i],a=k===1?-r/1000:1+r/1000;
  const x=await p.evaluate(j=>{let ohms=lab.flow(j);return {ohms,...lab.state(),problem:lab.scopeProblem(),extra:lab.inspect(),result:document.querySelector('#result').textContent}},i+1);
  console.log(i+1,x.ohms,x.screen.join(' / '),x.result);
  assert.equal(x.kind,k);assert.equal(r-100,x.P);
  assert.equal(x.source.f,f);assert.equal(x.source.v,v);
  assert.ok(x.won&&x.tasks.every(Boolean)&&x.mode==='done'&&!x.problem,JSON.stringify(x));
  const lt=require('./reference-amp.json')[i];
  assert.ok(Math.abs(x.extra.read[0][0]-lt.vin_pp)<.001&&Math.abs(x.extra.read[1][0]-lt.vout_pp)<.001);
 }
 assert.deepEqual(errors,[]);
 console.log('All 10 Lab 5 draws passed with both trace readings');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
