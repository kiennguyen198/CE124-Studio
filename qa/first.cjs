const {start}=require('./start.cjs');
(async()=>{
 const {page,browser,errors,go,shot,click}=await start(1440,835);
 try{
 for(let [n,flat] of [[1,false],[3,false],[4,true]]){
  await go('ban.html?lab='+n+'&still=1'+(flat?'&flat=1':''));
  console.log(n,flat,await page.evaluate(()=>[window.ready3,document.title,document.body.innerText.slice(0,245)]));
  await shot('bench'+n);
  if(!errors.length){await click('demo');await shot('demo'+n)}
 }
 }finally{await browser.close()}
})().catch(e=>{console.log(e);process.exitCode=1});
