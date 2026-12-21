// Simulated Chrome touch events with a small viewport. No mouse and no test APIs.
const {start}=require('./start.cjs'),A=require('node:assert/strict');
(async()=>{
 const {page:p,go,shot,val,errors,browser}=await start(390,844,true);
 let last='';
 const ready=()=>p.waitForFunction(()=>window.ready3===true,null,{timeout:42000});
 const act=key=>'[data-act="'+key+'"]',tap=async s=>{last=s;await p.locator(s+':visible').first().tap({timeout:14500})};
 const modal=async key=>tap('dialog[open] '+act(key));
 const w=()=>p.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);
 const openLab=async i=>{await tap('#labs a:nth-child('+i+')');await ready();A.ok(await w()<=1)};
 const rotate=async landscape=>{await p.setViewportSize(landscape?{width:844,height:390}:{width:390,height:844});await p.waitForTimeout(360);A.ok(await w()<=1)};
 try{
  await p.context().setOffline(true);await go('index.html');await tap('#lite');A.ok(await p.isChecked('#lite'));
  A.ok(await p.evaluate(()=>navigator.maxTouchPoints>0));
  await openLab(1);A.ok(p.url().includes('flat=1'));
  await tap(act('meterMenu'));await modal('scale-4');await modal('close');
  await tap(act('lead6'));await tap('[data-pin=T2]');await tap('[data-pin=T1]');
  if(await p.locator('#writeNow').isVisible())await tap('#writeNow');
  await p.locator('#n0').fill('1,4');await tap('#formRead button[type=submit]');
  A.match(await val('#curName'),/R2/);
  await rotate(true);await tap(act('sheet'));A.match(await val('dialog'),/R1/);await modal('close');
  await rotate(false);await tap('a.logo');
  console.log('Touch lab 1: VOM, reverse leads, result after rotation');
  for(let lab of [2,3,4]){
   await openLab(lab);await tap('#demobtn');A.match(await val('#mode'),/MẪU/);
   const hint=await val('#next'),scope=hint.includes('Hiện sóng');
   if(lab===2){A.ok(!scope);A.match(hint,/VOM/)}
   await tap(act(scope?'view-scope':'view-vom'));await tap(act(scope?'scopeMenu':'meterMenu'));await rotate(true);
   await modal('close');await tap('#demobtn');await tap(act('resources'));
   await tap('.mediaList button');await p.locator('#refImage').evaluate(i=>i.decode());await modal('close');
   await rotate(false);await tap('a.logo');
   console.log('Touch lab',lab,'demo,',scope?'oscilloscope':'VOM','rotation + photo');
  }
  await openLab(5);A.ok(p.url().includes('flat=1'));
  await tap('#readBoth');await tap('#goTek');await tap('#leadhead2');await rotate(true);
  await tap('#shut');await rotate(false);await tap('a.backLabs');
  A.match(await val('#resume'),/Lab 05/);A.deepEqual(errors,[]);
  console.log('Passed touch and viewport rotation in 5 labs');
 }catch(e){console.error('Last',last,'at',p.url());await shot('audit/touch-fail');throw e}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
