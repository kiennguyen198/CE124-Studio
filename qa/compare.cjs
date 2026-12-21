const {start}=require('./start.cjs');
const assert=require('node:assert/strict');
(async()=>{
 const {browser,page,errors,go,shot,click}=await start(1366,768);
 const use3=!!process.env.UI3;
 const before=()=>page.evaluate(()=>[...document.querySelectorAll('#circuit,#unit,#step,#dock button,#progress,#answer,#objective')].map(el=>[el.value,el.textContent]));
 const loaded=async()=>{await page.waitForFunction(()=>document.querySelectorAll('.kitCompare img').length===2&&Array.from(document.querySelectorAll('.kitCompare img')).every(el=>el.complete&&el.naturalWidth===1600))};
 const layout=async (full)=>{
  await loaded();
  const details=await page.evaluate(()=>{
   const r=document.querySelector('dialog');
   return [r.scrollWidth-r.clientWidth,document.body.scrollWidth-window.innerWidth,...Array.from(document.querySelectorAll('.compareFrame')).map(el=>{
    let pic=el.querySelector('img').getBoundingClientRect(),box=el.getBoundingClientRect(),spot=el.querySelector('span')?.getBoundingClientRect();
    return [box.width,box.height,Math.abs(pic.width-pic.height),pic.left-box.left,pic.top-box.top,box.right-pic.right,box.bottom-pic.bottom,spot?.width||0,spot?.height||0];
   })]
  });
  assert.ok(details[0]<3 && details[1]<3,JSON.stringify(details));
  for (const a of details.slice(2)){
   assert.ok(a[0]>120&&a[1]>90&&a.slice(2,7).every(v=>v<2.1),JSON.stringify(a));
   assert.equal(a[7]>0&&a[8]>0,full);
  }
 };
 try{
  let count=0;
  for(let n of [1,2,3,4]){
   await go('ban.html?lab='+n+'&still=1'+(use3?'':'&flat=1'));
   await page.waitForFunction(()=>window.ready3===true);
   let circuits=await page.locator('#circuit option').evaluateAll(els=>els.map(x=>x.value));
   for(let id of use3?[circuits[0]]:circuits){
    await page.selectOption('#circuit',id);
    const state=await before();
    await page.locator('#controls [data-act=compareKit]').click();await layout(false);
    if(!use3)await shot('cmp-'+id);
    await page.locator('.compareFrame').first().click();await layout(true);
    if(!use3&&['r','ce1','mos','bridge'].includes(id))await shot('cmp-'+id+'-all');
    await page.locator('.compareFrame').last().click();await layout(false);
    await page.keyboard.press('Escape');assert.deepEqual(state,await before());
    count++
   }
   await click('demo');
   const state=await before();
   await click('resources');
   await page.locator('dialog [data-act=compareKit]').click();await layout(false);
   await page.locator('dialog [data-act=resources]').click();await page.waitForSelector('#refImage');await click('close');
   assert.deepEqual(state,await before());
   console.log('Lab',n,'checked',count,'comparisons');
  }
  if(!use3){
   await page.setViewportSize({width:390,height:844});await page.selectOption('#circuit','mos');
   await page.locator('#controls [data-act=compareKit]').click();await layout(false);await shot('cmp-mobile');
   await page.locator('dialog .compareBar [data-act=wholeKit]').click();await layout(true);await shot('cmp-mobile-all');
   await page.setViewportSize({width:844,height:390});await layout(true);
  }
  assert.deepEqual(errors,[]);console.log('KIT comparison OK', count);
 }catch(e){console.log('failed at',page.url(),await page.inputValue('#circuit'));await shot('cmp-err');throw e}
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

