// Black box. No access to answers or controllers in the page.
const {start}=require('./start.cjs'),A=require('node:assert/strict');
(async()=>{
 const {page:p,go,click,val,browser,errors,shot}=await start(1296,705);
 const answers=[['100','4,7','6.8',0,'0,273','33,94'],['3.286','12','5,3','4,6','100',1],['20','0.68','1.51',1,'−30',2],['5,7','0,86','3.835','3,8','2,925',2]];
 async function solve(x){
  if(typeof x==='number')await click('pick-'+x);
  else {await p.fill('#trialValue',x);await p.locator('#trialValue').press('Enter')}
 }
 try{
  for(let lab=1;lab<=4;lab++){
   await go('ban.html?flat=1&lab='+lab);await p.waitForFunction(()=>window.ready3);
   await click('learn');await p.keyboard.press('Escape');
   for(let pass=0;pass<2;pass++){
    await click('prep');
    for(let [i,x] of answers[lab-1].entries()){
     A.equal(await p.locator('#morePrep').isDisabled(),true);
     const im=p.locator('#modalBody .sample');
     if(await im.count())await im.evaluate(i=>i.decode());
     if(pass&&i===0){
      await click('revealPrep');A.match(await val('#reason'),/Lời giải/);
     }else{
      if(pass){
       await solve(typeof x==='number'?(x+1)%3:'1,2.3');A.match(await val('#reason'),/Chưa đúng/);
       A.equal(await p.locator('#morePrep').isDisabled(),true)
      }
      await solve(x);A.match(await val('#reason'),/^Đúng/);
     }
     await click('advancePrep');
    }
    A.ok((await val('#modalBody')).includes((pass?0:6)+'/6'));await p.keyboard.press('Escape');
   }
   console.log('Lab '+lab+' six first attempts, reveal + five corrected, all scores correct');
  }
  A.deepEqual(errors,[]);
 }catch(e){console.log('Quiz',await val('#modalBody'));await shot('audit/quiz-bad');throw e}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

