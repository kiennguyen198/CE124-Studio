// Exercise both the logo and browser history, including the first visit in a fresh profile.
const {start}=require('./start.cjs'),A=require('node:assert/strict');
(async()=>{
 const ui3=!!process.env.UI3;
 const {page:p,go,browser,errors,shot,val}=await start(1420,815);
 p.setDefaultTimeout(25000);
 const home=async n=>{
   await p.waitForURL(u=>u.pathname.endsWith('/index.html'),{waitUntil:'domcontentloaded'});
   await p.locator('#labs a').first().waitFor();let txt=await val('#resume');
   A.ok(txt.includes('Mở lại Lab 0'+n),txt);A.equal(await p.isChecked('#lite'),!ui3);
   let dest=await p.locator('#resume').getAttribute('href');
   A.ok(dest.includes(n===5?'lab5.html':'lab='+n),dest);
   A.equal(dest.includes('flat=1'),!ui3);
   return txt;
 };
 const ready=async n=>{
   await p.waitForFunction(()=>window.ready3===true,null,{timeout:45000});
   A.ok(p.url().includes(n===5?'lab5.html':'lab='+n),p.url());
   A.equal(await p.evaluate(()=>localStorage.getItem('ce124.studio.v1.last')),String(n));
 };
 try{
  await p.context().setOffline(true);await go('index.html');
  if(!ui3)await p.locator('#lite').check();let firstRead=[];
  let ns=ui3?[1,2,1]:[1,3,1,4,2,5,1,5,2,4];
  for(let i=0;i<ns.length;i++){
   const n=ns[i];await p.locator('#labs a').nth(n-1).click();await ready(n);
   if(n===1){await p.selectOption('#circuit','pot');await p.selectOption('#step','1');await p.fill('#potNumber','3000');await p.locator('[data-act=potApply]').click()}
   if(i%2)await p.goBack({waitUntil:'domcontentloaded'});else await p.locator(n===5?'a.backLabs':'a.logo').click();
   const first=await val('#resume');let value=await home(n);if(first!==value)firstRead.push({i,first,value});
   console.log(i+1,i%2?'Back':'logo',value);
   if(n!==1)continue;
   await p.locator('#resume').click();await ready(n);
   A.equal(await p.inputValue('#circuit'),'pot');A.equal(await p.inputValue('#potNumber'),'3000');
   await p.locator('a.logo').click();await home(n);
  }
  console.log('Reads during navigation that preceded render',JSON.stringify(firstRead));
  A.deepEqual(errors,[]);console.log('Home + resume OK',ui3?'3D':'2D',ns.length,'returns, plus',ns.filter(n=>n===1).length,'restored POTs');
 }catch(e){console.error('Failure at',p.url());await shot('audit/return-failure');throw e}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
