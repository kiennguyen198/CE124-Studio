const {start}=require('./start.cjs');
const assert=require('node:assert/strict');
(async()=>{
 const {browser,page,go,errors,shot,click,val}=await start(1366,768);
 const use3=!!process.env.UI3,check=!!process.env.QA;
 const tag=use3?'3':'2';
 const bi=i=>page.locator('[data-act="'+i+'"]:visible').first();
 const p=k=>page.locator('[data-pin="T'+k+'"]').click();
 const ch=async(id,u=0,s=0)=>{await page.selectOption('#circuit',id);await page.selectOption('#unit',String(u));await page.selectOption('#step',String(s))};
 const vm=async k=>{await click('meterMenu');await click('scale-'+k);await click('close')};
 const raw=async n=>{let [x,y]=await page.evaluate(n=>labQA.pin('T'+n),n);const r=await page.locator('#canvas').boundingBox();return [r.x+x,r.y+y]};
 const tap=async n=>page.mouse.click(...await raw(n));
 const enter=async m=>{await page.fill('#n0',m);await page.click('#formRead button[type=submit]')};
 const wire=async(a,b)=>{await click('lead6');await p(a);await p(b)};
 const status=()=>page.evaluate(()=>labQA.now());
 try{
  await go('ban.html?lab=1&still=1'+(use3?'':'&flat=1'));await page.waitForFunction(()=>window.ready3===true);
  assert.equal(await page.locator('#circuit option').count(),6);
  assert.match(await val('#circuit'),/T26–T31/);assert.match(await val('#circuit'),/T32–T37/);
  await click('view-kit');
  assert.equal(await page.locator('[data-pin=T26]').count(),0);
  if(check){
   await click('labels');await click('lead6');await tap(26);assert.match(await val('#note'),/MOSFET/);
   assert.equal((await status()).wire[6],null);
   let count=0;
   for(const [id,start,end] of [['r',1,12],['pot',13,15],['cap',16,21],['diode',22,25],['fet',26,31],['bjt',32,37]]){
    await ch(id);await click('view-kit');
    for(let i=start;i<=end;i++){
     await click('lead6');await tap(i);
     assert.equal((await status()).wire[6],'T'+i,'missed T'+i);count++;
    }
   }
   console.log('T1 to T37 physical centers verified',count);
   await ch('r');await vm(4);
   if(use3){
    await click('view-all');
    const r=await page.locator('#canvas').boundingBox();
    for(let i of [6,7]){
     const a=await page.evaluate(i=>labQA.leadPos(i),i),b=await raw(i===6?1:2);
     await page.mouse.move(r.x+a[0],r.y+a[1]);await page.mouse.down();await page.mouse.move(...b,{steps:6});await page.mouse.up();
     let state=await status();
     assert.equal(state.wire[i],i===6?'T1':'T2','wire drag failed '+JSON.stringify([a,b,state]));
    }
    assert.ok((await status()).ok);console.log('3D VOM dragged from parking positions to R1');
   }
   await click('labels')
  }
  await ch('cap',0,1);await vm(5);await wire(18,19);
  assert.equal(await page.locator('#formRead').count(),0);
  await click('meterMenu');assert.match(await val('#modalBody'),/ngược cực/);await click('close');
  await click('lift');await wire(19,18);await enter('10');assert.match(await val('#curName'),/C3/);
  for(const [id,u,a,b] of [['bjt',0,33,34],['bjt',1,36,37],['fet',0,26,28],['fet',1,29,31]]){
   await ch(id,u,id==='bjt'?4:2);await vm(11);
   await wire(b,a);assert.equal(await page.locator('#formRead').count(),0);
   await click('reverse');await page.waitForSelector('#formRead');await enter('0');
   assert.match(await val('#feedback'),/Kiểm tra/);await enter('ol');
   await click('reverse');await enter('OL');
   if(id==='fet'){
    assert.equal(await bi('reverse').isDisabled(),true);await wire(a,b-1);await enter('OL');await click('reverse');await enter('ol');
   }
   assert.equal(await page.locator('#step option').count(),6);
   console.log(id,u,'off-state directions OK')
  }
  await click('sheet');await click('allRows');assert.match(await val('#modalBody'),/13 lượt/);await shot('sheet-new'+tag);await click('close');
  await page.reload();await page.waitForFunction(()=>window.ready3===true);
  assert.equal(await page.inputValue('#circuit'),'fet');assert.equal(await page.inputValue('#unit'),'1');
  await click('sheet');await click('allRows');assert.match(await val('#modalBody'),/13 lượt/);await click('close');
  // Reverse probes manually, moving black first. actions.cjs tests red first.
  await ch('diode',1);await vm(11);await wire(25,24);await enter('.711');
  await click('lead7');await p(25);
  assert.ok(await bi('reverse').isDisabled());assert.equal(await page.locator('#formRead').count(),0);
  await p(24);await enter('ol');assert.match(await val('dialog'),/Hoàn thành/);await click('close');
  console.log('D2 manual reversal starting with black OK');
  await ch('r');await click('demo');await shot('lab1-new'+tag);await click('demo');
  await ch('bjt');await click('demo');await shot('lab1-q4-'+tag);
  assert.deepEqual(errors,[]);console.log('Lab 1 pass',tag);
 }catch(e){console.log('At failure',await val('#next'),await val('#check'));await shot('l1err'+tag);throw e}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
