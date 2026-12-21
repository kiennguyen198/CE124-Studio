const {start}=require('./start.cjs');
(async()=>{
 const {page,browser,errors,go,shot,click}=await start(1366,768);
 const layout=async (name)=>{
  await shot(name);console.log(name,await page.evaluate(()=>[window.innerWidth,document.body.scrollWidth,document.body.scrollHeight,document.documentElement.scrollWidth,...[...document.querySelectorAll('nav,#subbar,.cluster,.extras,#controls,#dock')].filter(s=>s.scrollWidth>s.clientWidth+2).map(s=>(s.id||s.className||'nav')+' '+s.scrollWidth+'/'+s.clientWidth)]))};
 try{
  await go('index.html');await layout('home');
  await page.locator('#how').click();await shot('how');await page.keyboard.press('Escape');
  await page.setViewportSize({width:390,height:844});await layout('phone');
  await page.locator('#lite').click();await page.locator('#labs a').nth(2).click();await page.waitForFunction(()=>window.ready3);await layout('phone3');
  await page.selectOption('#unit','2');await click('side');await layout('phoneG');
  await click('side');await click('demo');await click('view-scope');await layout('phoneS');
  await page.setViewportSize({width:844,height:390});await layout('phland');
  await page.setViewportSize({width:1280,height:720});await click('demo');await layout('small3');
  await page.locator('.logo').click();await layout('home2');
  await page.setViewportSize({width:1440,height:885});await layout('wide');
  await go('ban.html?lab=4&flat=1');await page.selectOption('#circuit','mos');await page.selectOption('#unit','2');await click('demo');await layout('desk4');
  console.log('done',errors.length)
 }finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
