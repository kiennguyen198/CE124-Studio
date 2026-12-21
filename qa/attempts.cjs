// On an uninstrumented release, make only the ticket draw reproducible. Interact via visible controls.
const {start}=require('./start.cjs'),A=require('node:assert/strict');
const cards=[[1,3000,1,60,-1],[2,3000,1,60,1],[1,2000,1.5,100,-1.5],[2,1000,2,500,2],[1,4000,.6,1000,-.6],[2,2000,1,200,1],[1,500,2,60,-3],[2,500,2,1000,2],[1,1000,2,500,-2],[2,4000,.8,100,.8]];
(async()=>{
 const {page:p,browser,go,shot,errors,val}=await start(1366,768);
 let current='',ticket=0;
 const press=async sel=>{current=sel;await p.locator(sel).first().click({timeout:13000})},
 view=async s=>press('#views [data-v="'+s+'"]'),
 item=s=>press('[data-q5="'+s+'"]'),
 visible=id=>p.locator(id).isVisible(),
 fill=async(id,n)=>{current='#'+id;await p.fill('#'+id,String(n).replace('.',ticket%2?',':'.'))};
 const stage=async (n,exact=false)=>{
  if(!await visible('#drawer'))await press('#guide');
  let words=await p.locator('#list button').allTextContents();
  A.equal(words.length,7);
  for(let j=0;j<n;j++)A.ok(words[j].includes('✓'),JSON.stringify({ticket,n,words,hint:await val('#issue5')}));
  if(exact&&n<7)A.ok(!words[n].includes('✓'),JSON.stringify(words));
 };
 const gen=async(f,v,o)=>{
  await press('#leadhead0');await fill('qf',f);await fill('qv',v);await fill('qo',o);await press('#apply5');
 };
 const wire=async(lead,left,right)=>{await press('#lead'+lead);await press('#menu5');await item('pad-'+left);await item('pad-'+right)};
 try{
  await p.context().setOffline(true);
  for(let [i,[k,r,v,f,o]] of cards.entries()){
   ticket=i+1;if(process.env.ONE&&+process.env.ONE!==ticket)continue;
   const a=k===1?-r/1000:1+r/1000,out=Number((Math.abs(a)*v).toFixed(4)),n=k===1?1:7;
   await go('lab5.html?flat=1&still');
   await p.waitForFunction(()=>window.ready3===true,null,{timeout:20000});
   A.equal(await p.evaluate(()=>window.lab?.flow!==undefined),false);
   await press('#exam');
   await p.evaluate(num=>{window._savedRandom=Math.random;Math.random=()=>num},(i+.4)/10);
   await press('#skip');await p.evaluate(()=>{Math.random=window._savedRandom;delete window._savedRandom});
   A.ok((await val('#circuit')).includes('Thăm '+ticket+' · Hình '+k));
   const args=await val('#values');A.ok(args.includes(r+' Ω')&&args.includes(v+' Vpp')&&args.includes(f+' Hz'),args);
   await stage(0,true);
   await press('#calc');await fill('pre0',r-100);await fill('pre1',a);await fill('pre2',out);await press('#pop button.primary');await stage(1,true);
   await view('amp');await press('#leadhead3');await item('vm4');if(await visible('#pop[open]'))await press('#shut');
   const rf=ticket%4>=2,pads=k===1?['P1',rf?'T5':'R1']:[rf?'R4':'P2','T11'];
   if(ticket%3===1)pads.reverse();await wire(6,...pads);
   await press('#pot5');await fill('qpot',r-100);await press('#apply5');
   const reading=await val('#leadhead3');await press('#liftBoth');await stage(2,true);
   A.ok(await visible('#unlockPot'));A.ok(!await visible('#vi'));
   await view('gen');await gen(f,v,k===1?v:-v);await stage(2,true);A.match(await val('#issue5'),/dương|âm/);
   await gen(f,v,o);await stage(3,true);
   await press('#test');await press('#out5');await view('scope');await press('#auto5');await stage(4,true);
   await view('gen');await press('#out5');await press('#test');
   for(let j of [0,2,4])await wire(j,'T'+(n+j),'T'+(n+j+1));
   await press('#plug');await press('#ps');await view('gen');await press('#out5');await stage(5);
   await view('scope');await press('#auto5');await press('#menu5');
   for(let j of [0,1]){await p.selectOption('#qch'+j,String(j));await p.selectOption('#qt'+j,'4')}
   await press('#apply5');await stage(6,true);
   await press('#probeSwitch2');await stage(5,true);A.match(await val('#issue5'),/CH2/);await press('#probeSwitch2');await stage(6,true);
   if(k===1){
    await fill('vi',v);await fill('vo',out);await fill('ag',a);await press('#check');await stage(6,true);
    A.match(await val('#result'),/tại KIT/);
   }
   const ratio=k===1?1000/1050:1;
   await fill('vi',(v*ratio).toPrecision(3));await fill('vo',(out*ratio).toPrecision(3));await fill('ag',a);await press('#check');await stage(7);A.match(await val('#result'),/Đúng/);
   console.log('PASS thăm',ticket,pads.join('–'),reading,'Vpp',v*ratio,out*ratio,'A',a);
   if(ticket===1||ticket===8)await shot('audit/exam-'+ticket);
  }
  A.deepEqual(errors,[]);
  console.log('Submitted via UI',process.env.ONE||'all 10 tickets');
 }catch(e){
  console.error('Ticket',ticket,current,await val('#hint').catch(()=>''),await val('#note').catch(()=>''));await shot('audit/exam-fail');throw e
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
