// Test an in-place upgrade in a temporary copy, with an isolated browser profile.
const fs=require('node:fs'),path=require('node:path'),A=require('node:assert/strict'),{start}=require('./start.cjs');
(async()=>{
 const temp=fs.mkdtempSync(path.resolve('qa/upgrade-'));
 const next=process.env.DIST||'qa/work';
 const load=dir=>{for(const p of ['ban.html','assets','js'])fs.cpSync(dir+'/'+p,temp+'/'+p,{recursive:true,force:true})};
 load(next);
 // Use the last production files, not an ignored, workstation-specific snapshot.
 const git=require('node:child_process').execFileSync;
 for(const rel of ['ban.html','assets/studio.css','js/config.js','js/flat.js','js/bench.js']){
  fs.writeFileSync(path.join(temp,rel),git('git',['show','122224e:web/'+rel],{maxBuffer:12*1024*1024}))
 }
 process.env.DIST=temp;
 const {page,browser,errors,go,click,val,shot}=await start(1366,768);
 const state=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('ce124.studio.v1.lab1')));
 const pin=n=>page.click('[data-pin="T'+n+'"]');
 try{
  await go('ban.html?lab=1&flat=1&still=1');await page.waitForFunction(()=>window.ready3);
  A.equal(await page.locator('#controls [data-act=compareKit]').count(),1);
  await click('meterMenu');await click('scale-4');await click('close');await click('lead6');await pin(1);await pin(2);
  await page.fill('#n0','1,2');await page.click('#formRead button[type=submit]');A.match(await val('#curName'),/R2/);
  await click('sheet');await page.fill('#userNote','Đã kiểm tra R1');await click('close');
  await page.selectOption('#circuit','fet');await page.selectOption('#unit','1');await page.selectOption('#step','1');
  A.equal(await page.locator('#step option').count(),6);
  await click('meterMenu');await click('scale-11');await click('close');await click('lead6');await pin(31);await pin(30);
  const before=await state();A.equal(Object.keys(before.record).length,1);
  load(next);await page.reload({waitUntil:'load'});await page.waitForFunction(()=>window.ready3);
  A.equal(await page.inputValue('#circuit'),'fet');A.equal(await page.inputValue('#unit'),'1');A.equal(await page.inputValue('#step'),'1');
  A.equal(await page.locator('#step option').count(),6);
  const after=await state();A.deepEqual(after.record,before.record);A.equal(after.notes,before.notes);A.deepEqual(after.s.ends,before.s.ends);
  A.equal(await page.locator('#controls [data-act=compareKit]').count(),1);
  await page.fill('#n0','OL');await page.click('#formRead button[type=submit]');
  A.equal(Object.keys((await state()).record).length,2);
  await click('sheet');await click('allRows');A.match(await val('#modalBody'),/R1/);A.equal(await page.inputValue('#userNote'),'Đã kiểm tra R1');
  A.deepEqual(errors,[]);console.log('Upgrade OK. Kept recorded R1, notes, both probes and Q2 step. Added OL row in new version.');
 }catch(e){await shot('upgrade-err');throw e}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

