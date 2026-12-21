const {start}=require('./start.cjs'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
(async()=>{
 const {page,browser,go,errors}=await start(1420,900);
 const results=[],bad=[];
 const gentle=process.env.CE124_GENTLE==='1';
 try {
 for(let i=1;i<=4;i++){
  if(gentle&&i>1){await page.goto('about:blank');await page.waitForTimeout(1900)}
  await go('ban.html?lab='+i+(process.env.UI3?'':'&flat=1')+'&still=1');
  await page.waitForFunction(()=>window.labQA&&window.ready3);
  if(process.env.UI3)await page.evaluate(()=>labQA.batch3D());
  const tasks=await page.evaluate(()=>labQA.tasks());let count=0;
  for(let a of tasks){
   if(gentle&&count%4===0)await page.waitForTimeout(process.env.UI3?340:150);
   try {
     const r=await page.evaluate(([a,device])=>labQA.walk(...a.slice(0,3),device),[a,process.env.METER==='orange'?1:0]);results.push(r);count++
   } catch(e){
     let err=String(e).split('\n')[0].slice(0,350);
     if(bad.length<8)console.log('bad',i,a,err);
     bad.push([i,a,err]);
     if(bad.length>20)throw e;
   }
  }
  const n=await page.evaluate(()=>Object.keys(labQA.now().record).length);
  console.log('Lab',i,count,'of',tasks.length,n,'rows');
  assert.equal(count,n);
  if(count>0){
   const d=page.waitForEvent('download');await page.evaluate(()=>labQA.export5());
   const csv=await d;const body=fs.readFileSync(await csv.path(),'utf8');
   assert.equal(body.trim().split(/\r?\n/).length,count+1);assert.ok(body.includes('Bước'));assert.doesNotMatch(body,/\b(?:NaN|undefined|Infinity)\b/);
   await page.reload();await page.waitForFunction(()=>window.labQA&&window.ready3);
   assert.equal(await page.evaluate(()=>Object.keys(labQA.now().record).length),count)
  }
 }
 console.log('UI submitted',results.length,'all CSV files tested. Failures',bad.length);
 assert.equal(bad.length,0);assert.equal(results.length,372);assert.deepEqual(errors,[])
 }finally{
 fs.writeFileSync(path.join('qa','audit','walk-'+(process.env.METER||'blue')+(process.env.UI3?'-3d':'')+'.json'),JSON.stringify({bad,results},null,2));await browser.close()
 }
})().catch(e=>{console.error(e);process.exitCode=1})
