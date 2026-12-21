const {start}=require('./start.cjs'),fs=require('fs');
(async()=>{
 let {page,browser,go,errors,shot}=await start(1366,768);
 try{
 const reports=[];for(let n=1;n<=4;n++){
  await go('ban.html?lab='+n+'&flat=1&still=1');
  let a=await page.evaluate(()=>labQA.allDemos());
  console.log(n,a.reports.length,'problems',a.problems.length,JSON.stringify(a.problems.slice(0,6)));
  reports.push(...a.reports);
  let b=await page.evaluate(()=>labQA.checkSubmit());
  console.log('checked',b.count,'errors',b.errors.length,JSON.stringify(b.errors.slice(0,3)));
  if(a.problems.length||b.errors.length)process.exitCode=1;
 }
 fs.writeFileSync('qa/result.json',JSON.stringify(reports,null,1));console.log('browser errors',errors.length);if(errors.length||reports.length!==198)process.exitCode=1;
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
