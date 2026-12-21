// Rebuild the local orthographic views for the side-by-side KIT comparison.
const {start}=require('./start.cjs');
const assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const {browser,page,errors,go}=await start(1280,790);
 try{
  for(let lab=1;lab<=4;lab++){
   await go('ban.html?lab='+lab+'&still=1');
   await page.waitForFunction(()=>window.ready3===true);
   const uri=await page.evaluate(()=>labQA.plateView()),img=Buffer.from(uri.split(',')[1],'base64');
   assert.ok(img.length>100000);
   fs.writeFileSync('qa/work/assets/plate'+lab+'.jpg',img);
   fs.writeFileSync('qa/plate'+lab+'.jpg',img);console.log('Lab',lab,img.length)
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

