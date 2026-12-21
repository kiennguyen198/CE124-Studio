const {start}=require('./start.cjs');
const assert=require('node:assert/strict'),fs=require('fs');
(async()=>{
 const {page,browser,go,shot,errors,val}=await start(1380,850);
 const click=id=>page.locator('#'+id).click(),set=(id,v)=>page.selectOption('#'+id,v);
 const fill=async(id,v)=>{await page.fill('#'+id,String(v));await page.locator('#'+id).blur()};
 const dial=(id,v)=>page.locator('#'+id).evaluate((el,n)=>{el.value=n;el.dispatchEvent(new Event('input',{bubbles:true}))},v);
 const wire=async(k,p)=>{await click('wire'+k);await click('pin'+p)};
 const submit=async(v)=>{if(v!=null)await fill('answer',v);await click('capture')};
 const check=async(id,re)=>assert.match(await val('#'+id),re,id);
 const rowCount=()=>page.locator('#records tr.complete').count();
 const plug=async j=>click('plugJ'+j),sw=async j=>click('swJ'+j);
 try{
  await page.context().setOffline(true);await go('index.html');
  await page.locator('a[href="lab5-extra.html#cmp"]').click();
  await set('h3','−12 V');await click('jackPinJ2');
  assert.equal(await page.locator('#plugJ2').getAttribute('aria-pressed'),'true');await sw(2);await set('mode','V DC');
  await wire('black','P2');await wire('red','P1');await submit();await check('notice',/POT3/);
  await page.locator('#knobPOT3').evaluate(el=>el.dispatchEvent(new WheelEvent('wheel',{deltaY:1,shiftKey:true})));
  assert.equal(await page.inputValue('#pot3'),'2649');await dial('pot3',2500);await submit();await check('notice',/Đã chỉnh/);
  await set('h3','GND');assert.equal(await page.inputValue('#h3'),'−12 V');
  await sw(2);await set('h3','GND');await set('h1','5');await set('h2','3.3');
  await plug(3);await plug(4);await sw(2);await check('warning',/J3/);await sw(3);await check('warning',/J4/);
  await sw(4);await wire('red','P13');await check('reading',/3,3 V/);
  await click('toggleKit');await check('reading',/3,3 V/);await click('toggleKit');
  await check('wirered',/P13/);await submit('0x3');await check('notice',/Đọc lại/);await submit('2');await check('notice',/Đọc lại/);await submit('3,3');await wire('red','P12');await submit('5');
  await wire('red','P1');await submit('1.5');assert.equal(await rowCount(),1);
  await shot('extra-cmp');await click('scheme');assert.ok(await page.locator('dialog').isVisible());await click('close');
  for(const [h1,h2] of require('../src/lab5/extra-model').pairs.slice(1)){
   for(const j of [2,3,4])await sw(j);
   await set('h1',h1);await set('h2',h2);
   for(const j of [2,3,4])await sw(j);
   for(const p of ['P13','P12','P1']){
    await wire('red',p);const t=await val('#reading');await submit(t==='Bất định'?null:t.split(' ')[0])
   }
  }
  assert.equal(await rowCount(),10);
  const dl=page.waitForEvent('download');await click('csv');const text=fs.readFileSync(await (await dl).path(),'utf8');
  assert.ok(text.includes('Bất định')&&text.includes('P13')&&text.split(/\r?\n/).length===12);
  await page.reload();await page.waitForSelector('#mode');assert.equal(await rowCount(),10);
  console.log('Comparator trim, missing rails, 10 rows & CSV');
  await page.locator('a[href="#adc"]').click();await click('refTitle');await page.locator('#refCalc button').click();
  assert.equal(await page.locator('#refCalc [aria-invalid=true]').count(),4);
  for(const [i,v] of ['9,6','7.2','4.8','2.4'].entries())await fill('ref'+i,v);
  await page.locator('#refCalc button').click();await check('refStatus',/Đúng cả/);
  await page.reload();await check('refTitle',/✓/);assert.equal(await page.inputValue('#ref2'),'4,8');
  await click('refTitle');await fill('ref2','5');
  assert.doesNotMatch(await page.innerText('#refTitle'),/✓/);
  assert.equal(await page.isDisabled('#csv'),true);
  await page.locator('#refCalc button').click();await check('refStatus',/Kiểm tra/);
  await page.reload();assert.doesNotMatch(await page.innerText('#refTitle'),/✓/);
  await click('refTitle');
  for(const [i,v] of ['9,6','7.2','4.8','2.4'].entries())await fill('ref'+i,v);
  await page.locator('#refCalc button').click();await click('refTitle');
  await plug(5);await plug(6);await sw(5);
  await check('warning',/J6/);assert.equal(await page.locator('#leds .unknown').count(),3);await sw(6);
  await set('mode','V DC');await wire('red','P3');await wire('black','P7');
  for(let i=0;i<5;i++){
   await dial('pot5',i*1000+100);await submit(['100','011','010','001','000'][i]);
   assert.equal(await rowCount(),i+1)
  }
  await click('output');await check('notice',/HD2/);await sw(5);await sw(6);await click('capHD2');await check('HD2',/Tháo/);await click('lift');
  await wire('gen','T15');await wire('ret','T16');await wire('tip','T15');await wire('gnd','T16');
  await fill('frequency','0x1');await check('notice',/ADC/);
  await fill('frequency',1);await fill('vpp',12);await fill('offset',6);await sw(5);await sw(6);await click('output');
  await check('stats',/12 Vpp/);await click('probe');await submit();await check('notice',/hệ số/);
  await click('factor');await click('hold');await shot('extra-adc');await submit();assert.equal(await rowCount(),6);
  await check('step',/đủ 5 mã/);
  const adcDl=page.waitForEvent('download');await click('csv');
  const adcText=fs.readFileSync(await (await adcDl).path(),'utf8');
  assert.ok(adcText.includes('ADC-IN-4')&&adcText.includes('9,6')&&adcText.includes('011'));
  await click('swJ6');await check('notice',/Output/);await click('output');await sw(6);
  assert.equal(await page.locator('#leds .unknown').count(),3);
  console.log('ADC all 5 codes, AC, wrong probe, live source lock');
  page.once('dialog',d=>d.accept());await click('clear');assert.equal(await rowCount(),0);
  assert.equal(await page.inputValue('#ref1'),'');
  await page.locator('a[href="#wien"]').click();
  await plug(7);await sw(7);await set('mode','Ω');assert.equal(await page.inputValue('#mode'),'OFF');
  await wire('tip','T14');await wire('gnd','T13');await check('warning',/độ lợi/);
  await dial('pot6',3700);await check('warning',/xén/);
  await dial('pot6',3340);await shot('extra-wien');await submit('1591,55');assert.equal(await rowCount(),1);
  await sw(7);await click('lift');for(const j of [3,4,5])await click('HD'+j);
  await set('mode','Ω');await wire('red','P5');await wire('black','P4');await submit(3340);
  await wire('black','P6');await submit(1660);assert.equal(await rowCount(),3);
  await sw(7);await check('notice',/que Ω/);await page.reload();await page.waitForSelector('#mode');
  assert.equal(await rowCount(),3);assert.equal(await page.inputValue('#pot6'),'3340');
  for(const [width,height] of [[320,660],[390,844],[820,940],[1050,700],[1280,720]]){
   await page.setViewportSize({width,height});
   for(const hash of ['cmp','adc','wien']){
    await page.locator('a[href="#'+hash+'"]').click();
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),width+' '+hash);
    await page.locator('#board img').evaluate(e=>e.decode());
    assert.equal(await page.locator('#board img').evaluate(e=>e.naturalWidth),1850);
    for(let v=0;v<2;v++){
    const overlap=await page.evaluate(()=>{
     const board=document.getElementById('board').getBoundingClientRect();
     const rect=[...document.querySelectorAll('#board button')].map(t=>t.getBoundingClientRect());
     const names=[...document.querySelectorAll('#board button')].map(t=>t.id);
     return rect.flatMap((a,i)=>a.left<board.left||a.top<board.top||a.right>board.right||a.bottom>board.bottom?[names[i]]:rect.flatMap((b,j)=>j>i&&a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom?[[names[i],names[j]]]:[]))
    });
    assert.deepEqual(overlap,[],width+' '+hash+' pads '+v+' '+JSON.stringify(overlap));await click('toggleKit')
    }
   }
  }
  assert.deepEqual(errors,[]);console.log('Wien, isolation, reload, 30 layouts OK');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
