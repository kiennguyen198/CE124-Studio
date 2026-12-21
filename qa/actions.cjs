const {start}=require('./start.cjs');
const assert=require('assert/strict'),fs=require('fs');
(async()=>{
 const {page,browser,go,shot,errors,val}=await start(1420,815);
 const pathn=process.env.UI3?'3d':'2d';
 const A=k=>'[data-act="'+k+'"]';
 const click=async k=>{let modal=await page.locator('dialog[open]').count();await page.locator((modal?'dialog[open] ':'')+A(k)+':visible').first().click({timeout:10000})};
 const pin=k=>page.locator('[data-pin="'+k+'"]').click({timeout:10000});
 const fill=(i,x)=>page.locator('#n'+i).fill(x);
 const enter=async(...v)=>{for(let i=0;i<v.length;i++)await fill(i,String(v[i]));await page.locator('#formRead button[type=submit]').click()};
 const measure=async k=>{await click('meterMenu');await click('scale-'+k);await click('close')};
 const wire=async(i,x,y)=>{await click('lead'+i);await pin('T'+x);if(y)await pin('T'+y)};
 const ready=()=>page.waitForFunction(()=>window.ready3,null,{timeout:20000});
 const selected=async (id,u=0,line=0)=>{
  await page.selectOption('#circuit',id);await page.selectOption('#unit',String(u));await page.selectOption('#step',String(line))
 };
 const lab=async i=>{await go('ban.html?lab='+i+(process.env.UI3?'':'&flat=1')+'&still=1');await ready()};
 const eq=async expected=>assert.match(await val('#next'),expected);
 const ok=async label=>{await page.locator('#formRead').waitFor({state:'visible'});console.log(label,await val('#next'))};
 const input=async(o)=>{for(let [k,v] of Object.entries(o))await page.locator('#form'+k).fill(String(v))};
 const open=async()=>page.locator('dialog[open]').count();
 const working=async()=>[await val('#next'),await val('#curName'),await val('#objective'),await val('#check'),await val('#answer'),await val('#dock'),await open()?await val('dialog'):''];
 try{
  await go('index.html');if(!process.env.UI3)await page.locator('#lite').check();await page.locator('#resume').click();await ready();
  assert.match(await val('#curName'),/R1/);
  await measure(4);await wire(6,2,2);
  const rel=async()=>{await click('meterMenu');await click('rel');await click('close')};
  await rel();await wire(7,1);assert.match(await val('#dock'),/1\.2[0]*\s*Ω/);
  await page.reload();await ready();assert.match(await val('#dock'),/1\.2[0]*\s*Ω/);
  await rel();assert.match(await val('#dock'),/1\.4[0]*\s*Ω/);
  await ok('R1 reversed, lead resistance, REL and power cycle');await enter('1.8');
  assert.match(await val('#feedback'),/Kiểm tra/);await enter('1,4');assert.match(await val('#curName'),/R2/);
  await page.reload();await ready();assert.match(await val('#curName'),/R2/);await click('sheet');assert.match(await val('dialog'),/R1/);
  await page.fill('#userNote','đã kiểm tra');
  const dl=page.waitForEvent('download');await click('csv');const file=await dl;const output=await file.path();assert.match(fs.readFileSync(output,'utf8'),/R1/);
  await click('close');await click('demo');await click('nextLine');await click('demo');assert.match(await val('#curName'),/R2/);
  await click('exam');await click('startExam');await measure(4);await wire(6,3,4);await enter(219.4);
  assert.match(await val('dialog'),/Đã ghi đúng/);await click('close');
  await selected('diode',0,0);await measure(11);await wire(6,23,22);await enter('.581');await wire(6,22,23);await enter('ol');
  assert.match(await val('dialog'),/Hoàn thành/);await shot('complete'+pathn);await click('close');
  await selected('pot',0,1);await page.fill('#potNumber','3000');await click('potApply');await measure(4);await wire(6,14,13);await ok('POT');await enter(3000);
  await wire(6,14,15);await ok('POT lower');await enter(7000);
  await page.locator('a.logo').click();
  await page.waitForURL(url=>url.pathname.endsWith('/index.html'),{waitUntil:'domcontentloaded'});
  await page.locator('#labs a').first().waitFor();assert.match(await val('#resume'),/Mở lại Lab 01/);
  console.log('Lab1 complete');
  await lab(2);
  await page.fill('#potNumber','2000');await click('potApply');await measure(4);await wire(6,1,2);await enter(2100);
  await measure(2);await click('plug');await click('power');await wire(6,1,3);await enter(12);
  await wire(6,2,3);await ok('D1');let s=await val('#instrument');console.log('D1',s);let n=parseFloat(s.match(/([\d.]+)\s+V(?:\s|$)/)[1]);await enter(n);
  assert.match(await val('dialog'),/ID \(mA\)/);await shot('d1sheet'+pathn);await click('close');
  await selected('bridge');await click('lead5');await pin('T17');assert.match(await val('#note'),/mass/);await click('cancel');await click('demo');await click('view-scope');
  await shot('bridge'+pathn);await click('demo');await selected('bridge',1);await click('demo');await click('view-scope');await shot('math'+pathn);
  await click('sheet');await shot('mathchart'+pathn);await click('close');await click('demo');
  console.log('Lab2 complete');
  await lab(3);
  await selected('ce1',1);
  await click('jumpers');await click('hd-2');await click('close');
  await measure(8);await wire(6,4,5);await click('plug');await click('power');await ok('CE1 IB');
  await click('jumpers');await click('hd-2');assert.match(await val('#alertText'),/Tắt các nhánh nguồn trước khi đổi jumper/);await click('close');
  const ib=parseFloat((await val('#instrument')).match(/([\d.]+)\s+µA/)[1]);await enter(ib);
  await click('jumpers');await click('hd-1');await click('close');await click('meterMenu');await click('meter1');await click('scale-6');await click('close');await wire(6,7,6);await click('power');await ok('IC Keysight');
  await shot('keys'+pathn);const ic=parseFloat((await val('#instrument')).match(/([\d.]+)\s+mA/)[1]);await enter(ic);
  assert.match(await val('#curName'),/IE/);
  await selected('ce1',2);await click('genMenu');await input({Hz:10000,Amp:'0,02'});await click('applyGen');await wire(0,1,19);await wire(2,2,24);await wire(4,3,20);await click('plug');await click('power');await click('output');
  await click('view-scope');await click('auto');await click('measure');await ok('CE1 gain');await shot('freeScope'+pathn);
  await click('scopeMenu');await click('phys-1');await click('close');await eq(/đầu dò/);await click('scopeMenu');await click('factor-1');await click('auto');await click('close');await ok('CH2 x1');
  // 20 mVpp HiZ, 10 kHz. The LTspice reference includes source resistance and load.
  await enter('.01963','2,094','-106.7');
  assert.match(await val('#curName'),/5 V/);
  await click('sheet');await shot('freeSheet'+pathn);await click('close');
  console.log('Lab3 complete');
  await lab(4);await selected('survey',0,15);
  await measure(2);await click('genMenu');await click('setdc');await input({Offset:2.9});await click('applyGen');await wire(0,18,22);await wire(6,8,21);await click('plug');await click('power');await click('output');await ok('survey');
  const vds=parseFloat((await val('#instrument')).match(/([\d.]+)\s+V/)[1]);await enter(vds);
  assert.match(await val('#curName'),/^3 V/);await click('sheet');await shot('mosgraph'+pathn);await click('close');
  await selected('jfet',1,2);await click('demo');await click('learn');await shot('qpoints'+pathn);await click('close');
  await click('demo');
  console.log('Lab4 complete',errors);assert.equal(errors.length,0);
 }catch(e){
  console.error('Failure at',page.url(),e.message);
  try{console.log(await page.locator('#next').count()?await working():await page.locator('body').innerText());await shot('err'+pathn)}catch(d){console.log('Diagnostics',d.message)}
  throw e
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
