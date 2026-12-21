// Operate the real supply panel. The inactive connector must not bias the stage.
const {start}=require('./start.cjs'),A=require('node:assert/strict');
(async()=>{
 const {browser,page,go,errors,shot}=await start(1366,768);
 const click=async k=>page.locator((await page.locator('dialog[open]').count()?'dialog[open] ':'')+'[data-act="'+k+'"]:visible').first().click();
 const read=()=>page.evaluate(()=>labQA.rails());
 try{
  const view=process.env.UI3?'&still=1':'&flat=1';
  await go('ban.html?lab=3'+view);
  for(const [id,j,k] of [['ce1',1,2],['ce2',3,4],['cc',6,5]]){
   await page.selectOption('#circuit',id);
   await click('jumpers');await click('switch-12');await click('rail-0');
   A.equal((await read()).activeRail,0);
   await click('sjack-'+j);await click('sjack-'+k);await click('rail-1');
   let s=await read();
   A.equal(s.plugged,j);A.equal(s.otherJack,k);A.equal(s.otherOn,true);A.equal(s.powered,false);A.equal(s.activeRail,0);A.equal(s.bias,0);
   await click('switch-5');await click('sjack-'+j);A.deepEqual(await read(),s);
   await click('rail-0');s=await read();
   A.equal(s.activeRail,12);A.equal(s.powered,true);A.ok(s.bias>0);
   await click('rail-1');A.equal((await read()).bias,s.bias);
   await click('rail-1');await click('close');await click('view-amp');
   if(id==='cc')await shot('dual-cc-'+(process.env.UI3?'3':'2'));
   await page.reload();await page.waitForFunction(()=>window.ready3===true);A.deepEqual(await read(),s);
   await click('jumpers');await click('rail-0');await click('rail-1');await click('switch-5');
   let idle=await read();A.equal(idle.plugged,k);A.equal(idle.otherJack,j);A.equal(idle.activeRail,0);
   await click('rail-0');A.equal((await read()).powered,false);
   await click('rail-1');let five=await read();A.equal(five.activeRail,5);A.ok(five.bias>0&&five.bias<s.bias);
   await click('rail-0');A.equal((await read()).bias,five.bias);await click('rail-1');
   await click('sjack-'+k);await click('sjack-'+j);await click('close');
   A.equal((await read()).plugged,0);A.equal((await read()).otherJack,0);
   console.log(id,'VB 12V',s.bias,'5V',five.bias);
  }
  A.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
