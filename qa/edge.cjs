// Exercise the actual file:// pages with WebGL and/or browser storage unavailable.
// Change Date.now only in this isolated, temporary Chrome page.
const {start}=require('./start.cjs'),A=require('node:assert/strict');
(async()=>{
 const {page:p,browser,go,errors,shot,click,val}=await start(1280,780);
 await p.addInitScript(()=>{
  const orig=HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext=function(id,...args){return id.includes('webgl')?null:orig.call(this,id,...args)};
  let params=new URLSearchParams(location.search),lab=+(params.get('lab')||5);
  const key='ce124.studio.v1.lab'+lab;
  if(params.has('deny')) Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Blocked','SecurityError')}});
  else if(params.has('badjson'))localStorage.setItem(key,'{"bad":[');
  else if(params.has('empty'))localStorage.removeItem(key);
  else if(params.has('bad')&&lab===5){
   const s=JSON.parse(localStorage.getItem(key)||'{}');
   s.pots=[-400,null];s.ends=['T777'];s.vmState=85;
   localStorage.setItem(key,JSON.stringify(s))
  }
 });
 const ready=()=>p.waitForFunction(()=>window.ready3===true,null,{timeout:30000});
 const open=async(lab,extra='')=>{await go((lab===5?'lab5.html?':'ban.html?lab='+lab+'&')+'still&'+extra);await ready();A.equal(await p.locator('#loading').isVisible(),false);
   A.equal(await p.evaluate(()=>location.pathname.endsWith('lab5.html')?document.body.classList.contains('flat5'):!!document.querySelector('script[src="js/flat.js"]')),true)
 };
 const get=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('ce124.studio.v1.lab1')));
 const pin=n=>p.locator('[data-pin=T'+n+']').click();
 const lapse=()=>p.evaluate(()=>{const t=Date.now;Date.now=()=>t()+302000;document.dispatchEvent(new Event('visibilitychange'))});
 try{
  await open(1);
  await click('meterMenu');await click('scale-4');await click('close');await click('lead6');await pin(1);await pin(2);
  await p.fill('#n0','1,4');await p.click('#formRead button[type=submit]');A.match(await val('#curName'),/R2/);
  await click('lead6');await pin(3);await pin(4);await p.fill('#n0','2,18');
  await click('sheet');await p.fill('#userNote','Bàn thử <b> & "R2"');await click('close');
  const before=await get();A.equal(Object.keys(before.record).length,1);A.equal(before.s.draft[0],'2,18');
  await click('demo');await click('demo'); A.equal(await p.inputValue('#n0'),'2,18');
  await click('exam');await click('startExam');await click('meterMenu');await lapse();
  A.match(await val('#dialog'),/Hết giờ/);await click('close');
  A.equal(await p.inputValue('#n0'),'2,18');const after=await get();A.deepEqual(before.record,after.record);
  A.deepEqual(after.s.ends,before.s.ends);A.equal(before.notes,after.notes);
  await p.reload();await ready();A.equal(await p.inputValue('#n0'),'2,18');
  await click('sheet');A.equal(await p.inputValue('#userNote'),before.notes);await click('close');
  // Exercise actual reload and a file:// navigation with an empty primary store
  // separately from the corruption test. A fresh local store used to erase R1.
  const normal=await get();A.deepEqual(normal.record,before.record);A.equal(normal.notes,before.notes);
  await open(1,'empty');
  const recovered=await get();A.deepEqual(recovered.record,before.record);A.equal(recovered.notes,before.notes);
  A.equal(await p.inputValue('#n0'),'2,18');A.deepEqual(recovered.s.ends,before.s.ends);
  // Damage the actual recovered snapshot, including a bogus row. Seed it
  // before boot so the test cannot corrupt an unrelated, empty storage area.
  await p.addInitScript(s=>{
   const params=new URLSearchParams(location.search);
   if(params.get('lab')!=='1'||!params.has('bad'))return;
   s.s.ends=['T399'];s.s.scope={pos:[]};s.s.vmIndex=300;s.s.panel='\\\\';
   s.record['n-0-1']={Lab:1};s.record.bad={};
   localStorage.setItem('ce124.studio.v1.lab1',JSON.stringify(s))
  },recovered);
  await open(1,'bad');const safe=await get();A.deepEqual(safe.record,before.record);A.equal(safe.notes,before.notes);A.ok(!safe.s.ends.some(Boolean));
  console.log('Practice, drafts, notes, recorded rows after exam expiry & corrupted state: OK');
  await open(5);
  await p.click('#practice');await p.click('#leadhead3');await p.click('[data-q5=vm4]');await p.keyboard.press('Escape');await p.click('#lead6');await p.click('#menu5');await p.click('[data-q5=pad-P1]');await p.click('[data-q5=pad-R1]');
  await p.click('#pot5');await p.fill('#qpot','2900');await p.click('#apply5');await p.click('#liftBoth');
  A.equal(await p.locator('#unlockPot').count()?await p.locator('#unlockPot').isVisible():await p.getByText('Mở khóa POT1',{exact:true}).isVisible(),true);
  await p.click('#exam');await p.click('#skip');await p.click('#menu5');await lapse();
  A.match(await val('#pop'),/Hết 5 phút/);A.equal(await val('#timer'),'00:00');
  await p.click('#shut');await p.click('#exam');await p.click('#again');
  A.equal(await p.getByText('Mở khóa POT1',{exact:true}).isVisible(),true);
  await open(5,'empty');A.equal(await p.getByText('Mở khóa POT1',{exact:true}).isVisible(),true);
  await open(5,'bad');A.equal(await p.getByText('Mở khóa POT1',{exact:true}).isVisible(),false);
  console.log('Lab 5 expired while modal open, recovered practice POT & handled invalid data: OK');
  for(let lab=1;lab<=5;lab++){
   for(let state of ['badjson','deny']){
    await open(lab,state);
    if(lab===5){await p.click('#practice');await p.click('#exam');await p.click('#skip');await p.click('#exam');await p.click('#abort');A.equal(await p.locator('#practice').isVisible(),true)}
    else {await click('demo');await click('demo');await click('sheet');await p.fill('#userNote','Tự luyện');await click('close');await click('sheet');A.equal(await p.inputValue('#userNote'),'Tự luyện');await click('close')}
   }
   console.log('Lab '+lab+' automatic fallback and blocked / malformed storage OK')
  }
  A.deepEqual(errors,[]);
 }catch(e){console.log(p.url(),await p.locator('dialog[open]').allTextContents().then(a=>a.join('|').slice(0,280)));await shot('audit/edge-failed');throw e}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

