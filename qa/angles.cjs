const {start}=require('./start.cjs');
const fs=require('fs');
(async()=>{
 const {page,browser,errors,go,shot,click}=await start(1500,865);
 const get=async(name,fn=()=>window.labQA.raw())=>{
  await page.waitForTimeout(650);let s=await page.evaluate(fn);
  fs.writeFileSync('qa/'+name+'.jpg',Buffer.from(s.split(',')[1],'base64'));
 };
 try{
 for(let [id,unit,n] of [['r',0,1],['half',0,2],['ce1',2,3],['mos',2,4]]){
  await go('ban.html?lab='+n+'&still=1');await page.waitForFunction(()=>window.ready3===true,null,{timeout:15000});
  await page.evaluate(([id,u,n])=>{labQA.switchTask(id,u,n===4?2:0);labQA.switchMode('demo')},[id,unit,n]);
  await shot('d'+n);await page.evaluate(()=>labQA.view('kit',true));
  await get('p'+n);
  if(n===1){
   await page.evaluate(()=>labQA.view('vom',true));await shot('meter');
   await page.evaluate(()=>labQA.preview([-253,50,126],23,68,320));await get('meterDetail');
  }
  if(n===2||n===3||n===4) {
   await page.evaluate(()=>labQA.view('scope',true));await shot('scope'+n);await get('ss'+n);
   if(n===3){await page.evaluate(()=>labQA.view('gen',true));await shot('gen3');await get('genface3')}
  }
  if(n===3){
   await page.evaluate(()=>labQA.preview([0,66,34],-13,36,705));await get('room');
   await page.evaluate(()=>labQA.preview([0,56,50],16,53,770));await get('room2');
   await page.evaluate(()=>labQA.preview([127,97,-67],-17,9,327));await get('scopeDetail');
   await page.evaluate(()=>labQA.preview([-5,35,110],20,59,316));await get('boardDetail');
  }
  if(n===4){await page.evaluate(()=>labQA.preview([-30,26,84],-20,63,282));await get('chips')}
  console.log(id,errors.length,await page.evaluate(()=>labQA.now().checks));
 }
 await go('lab5.html');
 await page.waitForTimeout(1400);
 await shot('check5');
 console.log('lab5',await page.evaluate(()=>[!!window.ready3,typeof window.shot]));
 if(await page.evaluate(()=>!!window.shot)){
  await page.evaluate(()=>window.shot('amp'));
  await get('p5',()=>document.querySelector('canvas#canvas').toDataURL('image/jpeg',.94));
  await page.evaluate(()=>window.shot('scope'));
  await get('ss5',()=>document.querySelector('canvas#canvas').toDataURL('image/jpeg',.94));
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
