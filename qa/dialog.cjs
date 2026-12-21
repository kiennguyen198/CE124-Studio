const {start}=require('./start.cjs'),A=require('node:assert/strict');
(async()=>{
 const {page:p,go,click,shot,browser,errors}=await start(1366,768);
 let results=[];
 try{
  await go('ban.html?lab=3&flat=1');await p.waitForFunction(()=>window.ready3);
  await p.selectOption('#circuit','ce2');await p.selectOption('#unit','3');await click('demo');await click('view-scope');
  await click('scopeMenu');
  const specs=await p.locator('[data-act=scopePower]').count();console.log('buttons',specs);
  for(let [width,height] of [[320,640],[360,740],[390,844],[430,932],[544,670],[650,810],[768,1024],[844,390],[320,640],[544,670]]){
    await p.setViewportSize({width,height});await p.waitForTimeout(140);
    results.push(await p.evaluate(()=>{
     let dialog=document.querySelector('#dialog'),btn=dialog.querySelector('[data-act=scopePower]'),box=btn.getBoundingClientRect(),top=dialog.querySelector('.modalTop');
     let hit=document.elementFromPoint(box.x+box.width/2,box.y+box.height/2);
     return [innerWidth,innerHeight,dialog.scrollTop,btn.offsetTop,Math.round(box.y),Math.round(top.getBoundingClientRect().bottom),hit?.className||hit?.dataset?.act,btn.contains(hit)]
    }));
    if([390,544].includes(width))await shot('audit/scope-'+width);
  }
  console.log(JSON.stringify(results));A.ok(results.every(x=>x.at(-1)));
  let btn=p.locator('dialog [data-act=scopePower]');
  await btn.click();await btn.click();
  await p.locator('dialog [data-act=view-scope]').focus();
  await p.locator('dialog [data-act=scopePower]').focus();
  await p.waitForTimeout(180);
  const focused=await p.evaluate(()=>document.activeElement.getBoundingClientRect().top>=document.querySelector('.modalTop').getBoundingClientRect().bottom-1);
  A.ok(focused);A.deepEqual(errors,[]);console.log('Dialog resize, power switch and keyboard focus OK')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
