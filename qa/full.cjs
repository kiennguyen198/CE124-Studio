const {start}=require('./start.cjs');
const assert=require('assert/strict');
(async()=>{
 const {browser,page,go,errors,shot,val}=await start(1366,768);
 const btn=k=>'[data-act="'+k+'"]';
 const click=async k=>page.locator((await page.locator('dialog[open]').count()?'dialog[open] ':'')+btn(k)+':visible').first().click();
 const pin=k=>page.locator('[data-pin="'+k+'"]').click();
 const wir=async (i,a,b)=>{await click('lead'+i);await pin('T'+a);await pin('T'+b)};
 const meter=async n=>{await click('meterMenu');await click('scale-'+n);await click('close')};
 const enter=async(...a)=>{for(let i=0;i<a.length;i++)await page.locator('#n'+i).fill(String(a[i]).replace('.',','));await page.locator('#formRead button[type=submit]').click()};
 const jump=async n=>{await click('jumpers');await click('hd-'+n);await click('close')};
 const quiz=[[100,4.7,6.8,'pick-0',.273,33.94],[3.286,12,5.3,4.6,100,'pick-1'],[20,.68,1.51,'pick-1',-30,'pick-2'],[5.7,.86,3.835,3.8,2.805,'pick-2']];
 let suffix=process.env.UI3?'&still=1':'&flat=1';
 try{
 if(!process.env.EXAMONLY) for(let i=1;i<=4;i++){
  await go('ban.html?lab='+i+'&flat=1');await click('prep');
  for(let [idx,x] of quiz[i-1].entries()){
   if(typeof x==='string')await click(x);
   else{await page.fill('#trialValue',String(x).replace('.',','));await page.press('#trialValue','Enter')}
   assert.match(await val('#reason'),/Đúng/);
   if(i===1&&idx===0)await shot('prep');
   await click('advancePrep');
  }
  assert.match(await val('dialog'),/6\/6/);await click('prep');await page.fill('#trialValue','0');await click('verifyPrep');assert.match(await val('#reason'),/Chưa đúng/);await click('revealPrep');await click('advancePrep');await click('close');
  console.log('Lab',i,'warmup complete');
 }
 await go('ban.html?lab=3'+suffix);
 await page.selectOption('#circuit','cc');await click('exam');await shot('mock');await click('draw-7');
 assert.match(await val('#exam'),/0[67]:/);await click('exam');await click('close');assert.equal(await page.inputValue('#circuit'),'cc');
 for(let k=1;k<=2;k++){
  let c=k===1;
  await click('exam');await page.locator('dialog details summary').click();await click('ticket-'+k);await shot('ticket'+k);
  if(c){await page.fill('#potNumber','5000');await click('potApply')}else await click('voltage');
  await click('plug');await jump(c?5:1);await meter(7);await wir(6,c?15:7,c?16:6);await click('power');
  await enter(c?1.118:.342);assert.equal(await val('#curName'),'VBE');await jump(c?5:1);await meter(2);
  await wir(6,c?13:5,c?17:8);await click('power');await enter(c?.706:.659);assert.match(await val('#curName'),/Av/);
  await click('genMenu');await page.fill('#formHz','10000');await page.fill('#formAmp','0,02');await click('applyGen');
  await wir(0,c?10:1,c?21:19);await wir(2,c?10:1,c?21:19);await wir(4,c?12:3,c?22:20);
  await click('power');await click('output');await click('auto');await click('view-scope');await click('measure');await shot('ticketAC'+k);
  await enter(c?.01913:.01984,c?.00557:.5851,c?.291:-29.5);assert.match(await val('dialog'),/3\/3/);await shot('ticketdone'+k);
  assert.equal(await page.inputValue('#circuit'),'cc');await click('close');
  console.log('CE',k,'finished, previous state restored.');
 }
 assert.equal(errors.length,0);
 }catch(e){await shot('ticket_err');console.log('Current screen',await val('#next'),await val('#objective'),await val('#answer'));throw e}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
