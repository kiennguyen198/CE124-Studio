const {start}=require('./start.cjs'),A=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const {page:p,go,browser,errors,click,shot}=await start(1280,770);
 const read=(id,u,i)=>p.evaluate(args=>labQA.walk(...args),[id,u,i,0,u===2&&i===0?9999:undefined]);
 const view=async()=>{
  await click('sheet');await p.click('#bjtSummary summary');
  return p.locator('#bjtSummary table').evaluateAll(tables=>{
   const head=Array.from(tables[0].tHead.rows[0].cells).slice(1);
   return head.map((h,j)=>[...h.textContent.split(' · ').map(x=>String(parseInt(x))),
    ...tables.flatMap(t=>[...t.tBodies[0].rows].map(tr=>tr.cells[1+j].textContent))]);
  });
 };
 try{
  await p.context().setOffline(true);await go('ban.html?lab=3&flat=1');await p.waitForFunction(()=>window.ready3===true);
  for(const id of ['ce1','ce2','cc']){
   await read(id,0,0);const first=await view();
   A.equal(first.length,1);A.equal(first[0].filter(v=>v!=='—').length,id==='ce2'?3:2);
   await click('close');
   for(let [j,n] of [8,6,2].entries())for(let i=j===0?1:0;i<n;i++)await read(id,j,i);
   const complete=await view();A.equal(complete.length,2);
   for(const [i,row] of complete.entries()){
    const x=row.map(Number);if(id==='ce2')A.equal(x.splice(1,1)[0],0);
    A.equal(x[0],[12,5][i]);A.ok(x.every(Number.isFinite),JSON.stringify(row));
    A.ok(Math.abs(x[7]-x[8])<.0002);A.ok(Math.abs(x[9])<=.002);
    A.ok(Math.abs(x[10]-1000*x[2]/x[1])<.2);
    A.ok(Math.abs(x[11]-25.85/x[3])<.04);
    if(id==='cc'){
     A.ok(Math.abs(x[17]-1/(1/18000+1/51000+1/x[12]))<.1);
     A.ok(Math.abs(x[18]-x[16]*x[17]/470)<.005);
    }else A.equal(x.length,17);
    A.ok(x[12]>0&&x[13]>0);A.equal(Math.sign(x[16]),id==='cc'?1:-1);
   }
   await shot('dcac-'+id);
   const dl=p.waitForEvent('download');await click('csvBjt');
   const f=await dl;A.ok(f.suggestedFilename().includes('DC-AC-'+id));
   const csv=fs.readFileSync(await f.path(),'utf8');A.equal(csv.trim().split('\n').length,3);
   A.doesNotMatch(csv,/NaN|undefined|Infinity|—/);await click('close');
   console.log(id,'12 and 5 V, partial reading, Kirchhoff, VCE, AC gain, CSV OK');
  }
  A.deepEqual(errors,[]);
 }catch(e){await shot('bjt-report-error');throw e}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
