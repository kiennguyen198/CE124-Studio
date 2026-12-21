const {start}=require('./start.cjs');
const assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const flat=!!process.env.KITFLAT, tag=flat?'2d':'3d';
 const {page,browser,errors,go,shot,click,val}=await start(1420,835);
 const now=()=>page.evaluate(()=>labQA.now());
 const wires=()=>page.evaluate(()=>labQA.wireView());
 const viewOK=async (hide,shown=8)=>{
  const m=await wires();
  assert.equal(m.hidden,hide);
  if(!flat){
    assert.equal(m.visible,hide?0:shown);
    assert.equal(m.cords===0,hide);
  }
 };
 const snap=async(name)=>{
  const s=await page.evaluate(()=>labQA.raw());
  fs.writeFileSync('qa/'+name+'.jpg',Buffer.from(s.split(',')[1],'base64'));
 };
 try{
  for(const [n,id,unit,step] of [[1,'r',0,0],[2,'bridge',0,0],[3,'ce1',2,0],[4,'mos',2,2]]){
   await go('ban.html?lab='+n+'&still=1'+(flat?'&flat=1':''));
   await page.waitForFunction(()=>window.ready3===true);
   await page.evaluate(({id,unit,step})=>labQA.switchTask(id,unit,step),{id,unit,step});
   assert.equal(await page.locator('[data-act=wireView]').count(),0);
   await click('demo');await click('view-amp');
   let start=await now();
   assert.equal(start.ok,true);await viewOK(false);
   await click('wireView');await viewOK(true);
   assert.equal(await val('[data-act=wireView]'),'Hiện dây đo');
   assert.deepEqual(await now(),start);
   await shot(tag+'-traces'+n);
   await click('view-kit');await viewOK(true);
   if(n===1){
     await click('view-vom');await viewOK(false);
   }else{
     await click('view-scope');await viewOK(false,6);
   }
   await click('view-amp');await viewOK(true);
   await click('wireView');await viewOK(false);
   assert.deepEqual(await now(),start);
   if(!flat){
    await shot('active'+n);
    if(n===1){
     await page.evaluate(()=>labQA.preview([-37,22,76],-17,53,198));await snap('resistors');
     await page.evaluate(()=>labQA.preview([-19,19,98],-16,56,267));await snap('lab1-angle');
    }
   }
   if(n===1){
    await click('demo');await click('view-amp');
    await click('meterMenu');await click('scale-4');await click('close');
    await click('lead6');await page.click('[data-pin="T1"]');await page.click('[data-pin="T2"]');
    await page.fill('#n0','1,2');await click('wireView');
    assert.equal(await page.inputValue('#n0'),'1,2');
    await viewOK(true);await click('lift');await viewOK(false);
    assert.equal(await page.locator('[data-act=wireView]').count(),0);
   }
   console.log(tag,n,'wires, reading, view checks OK');
  }
  assert.deepEqual(errors,[])
 }catch(e){await shot('err-'+tag+'-view');throw e}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

