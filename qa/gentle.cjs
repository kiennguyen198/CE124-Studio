// Optional short, serial smoke checks. No changes to the web or to OS power settings.
const os=require('node:os');
function snapshot(){
 return os.cpus().reduce((s,{times})=>{
  s.all+=Object.values(times).reduce((a,b)=>a+b,0);s.idle+=times.idle;return s
 },{all:0,idle:0})
}
function watch(browser,errors){
 let last=snapshot(),samples=[],busy=0;
 const sample=()=>{
  const t=snapshot(),delta=t.all-last.all;
  if(delta>0){
   const load=Math.round(100*(1-(t.idle-last.idle)/delta));
   samples.push(load);busy=load>=40?busy+1:0;
  }
  last=t;
  if(busy>=3){
   clearInterval(interval);let msg='[CE124-QA-STOP] Suspended checks after 3 sustained high load samples';
   errors.push(msg);console.error(msg);process.exitCode=1;
   browser.close().catch(()=>{});
  }
 };
 const interval=setInterval(sample,1000);interval.unref();
 browser.once('disconnected',()=>{
  clearInterval(interval);
  if(samples.length)console.log('System CPU samples (%)',samples.length,'average',Math.round(samples.reduce((a,b)=>a+b,0)/samples.length),'peak',Math.max(...samples));
 });
}
module.exports={watch};
