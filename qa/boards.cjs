const {start}=require('./start.cjs');
const fs=require('fs');
(async()=>{
 const {page,browser,errors,go,shot,click}=await start(1480,885);
 const study=process.env.KITFLAT;
 const suffix=study?'f':'t';
 const list=[['r','pot','cap','diode','bjt','fet'],['d1','d2','d3','d4','bridge','half'],['ce1','ce2','cc'],['jfet','mos','survey']];
 const take=async name=>{
   await page.waitForTimeout(210);
   const f=await page.evaluate(()=>labQA.raw());
   fs.writeFileSync('qa/'+name+'.jpg',Buffer.from(f.split(',')[1],'base64'));
 };
 try{
  for(let n of (process.env.LABS||'1234').split('').map(Number)){
   await go('ban.html?lab='+n+'&still=1'+(study?'&flat=1':''));
   await page.waitForFunction(()=>window.ready3===true,null,{timeout:15000});
   await click('labels');
   await click('view-kit');await take(suffix+'kit'+n);
   if(!study){
    await page.evaluate(()=>labQA.preview([-12,19,122],-16,54,324));await take(suffix+'angled'+n);
   }
   if(!process.env.QUICK)for(const id of list[n-1]){
    await page.evaluate(id=>labQA.switchTask(id),id);
    await take(suffix+id);await click('labels');
    await shot(suffix+'menu'+id);
    await click('labels');
   }
   console.log(n,'errors',errors.length);
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
