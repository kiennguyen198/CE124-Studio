const {start}=require('./start.cjs');
const A=require('assert/strict');
(async()=>{
 const {page,browser,go,click,shot,val,errors}=await start(1420,860);
 let hits=[];
 const check=async id=>{let x=await page.evaluate(()=>labQA.verifyHits());if(x.length)hits.push([id,x]);console.log(id,JSON.stringify(x).slice(0,305))};
 const target=async(t,k,mouse='click')=>{
  let pos=await page.evaluate(([t,k])=>labQA.point(t,k),[t,k]);A.ok(pos,'no '+t+' '+k);
  const r=await page.locator('#canvas').boundingBox();
  await page.mouse[mouse](r.x+pos[0],r.y+pos[1]);
 };
 const key=k=>target('key',k);
 const status=()=>page.evaluate(()=>labQA.gs());
 try{
  for(let [n,ids] of [[1,['r','pot','cap','diode','bjt','fet']],[2,['d1','d2','d3','d4','half','bridge']],[3,['ce1','ce2','cc']],[4,['jfet','survey','mos']]]){
   await go('ban.html?lab='+n+'&still=1');
   await page.waitForFunction(()=>window.ready3,null,{timeout:20000});
   for(let id of ids){
    await page.selectOption('#circuit',id);await check(id)
   }
   if(n===1){
    await page.selectOption('#circuit','r');await click('view-vom');await check('ZOYI');await target('vmPos',4);A.equal((await status()).vmState,4);
    await target('vmJack',2);A.equal((await status()).vmPorts[1],false);await target('vmJack',2);
    await click('meter1');await check('U1233A');await target('vmPos',11);A.equal((await status()).vmState,11);
    await click('meter0');await click('view-amp');await click('labels');
    await click('lead6');await target('pad','T1');await target('pad','T2');A.deepEqual(await page.evaluate(()=>labQA.now().wire.slice(6)),['T1','T2']);
    await click('lift');await page.selectOption('#circuit','pot');await target('dial','pot','move');await page.mouse.wheel(0,-54);await page.waitForTimeout(650);
    A.equal(await page.inputValue('#potNumber'),'5050');
   }
   if(n===2){
    await click('view-gen');await check('generator');
    for(const keyname of ['f0','num4','num10','f2','f1','num6','num7','f1'])await key(keyname);
    console.log('gen',JSON.stringify((await status()).g));A.equal((await status()).g.f,50);A.equal((await status()).g.v,12);
    await key('pwr');await key('pwr');
    await click('view-scope');await check('Tek');await key('tek2');await key('side0');A.equal((await status()).menu,'edit');await key('side1');A.equal((await status()).scope.m[0][1],1);await key('side4');await key('auto');
   }
   if(n===3){
    await page.selectOption('#circuit','ce1');await click('view-amp');await target('pcbk','J1');A.equal((await status()).plugged,1);
    await click('view-supply');await target('title','Công tắc 5 V · mô phỏng');A.ok(!(await status()).psOn[0]);
    await target('title','Công tắc V_IN · mô phỏng');A.ok((await status()).psOn[0]);
    await shot('power');
   }
  }
  console.log('miss',JSON.stringify(hits).slice(0,1000),'errors',errors.length);
 }catch(e){await shot('errHit');throw e}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
