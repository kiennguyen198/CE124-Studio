const {start}=require('./start.cjs'), assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const touch=process.env.TAP==='1',ui3=!!process.env.UI3,tag='audit/desk5-'+(ui3?3:2);
 const {page:p,browser,go,errors,shot}=await start(process.env.SMALL?390:1366,process.env.SMALL?844:780,touch);
 p.setDefaultTimeout(touch?16000:11500);
 const val=s=>p.locator(s).innerText(),press=async s=>{last=s;await p.locator(s).first()[touch?'tap':'click']()},q=id=>press('[data-q5="'+id+'"]'),fill=(id,x)=>p.locator('#'+id).fill(String(x)),vis=s=>p.locator(s).isVisible();
 let last='';
 const pic=async name=>{if(process.env.SHOTS)await shot(tag+'-'+name)};
 const sh=async()=>{if(await vis('#pop[open]'))await press('#shut')};
 const drawer=async(open)=>{if(await vis('#drawer')!==open)await press('#guide')};
 const state=async nums=>{await drawer(true);for(let i=0;i<7;i++)assert.equal((await val('[data-step="'+i+'"]')).startsWith('✓'),nums.includes(String(i+1)),'step '+(i+1)+' in '+nums+' | '+(await val('#list'))+' | '+(await val('#hint')))};
 const ready=()=>p.waitForFunction(()=>window.ready3===true,null,{timeout:32000});
 const openQ=async i=>press('#leadhead'+i);
 const setG=async (offset,frequency=1000,v='2')=>{
   await openQ(0);await fill('qf',frequency);await fill('qv',v);await fill('qo',offset);await press('#apply5');
 };
 try{
 await go('lab5.html?still'+(ui3?'':'&flat=1'));await ready();
 assert.equal(await p.locator('body.flat5').count(),ui3?0:1);await pic('overview');
 await press('#circuit');await press('#cards');await press('[data-card="7"]');await state('');
 assert.match(await val('#values'),/500 Ω.*2 Vpp.*1000 Hz/);
 await press('[data-step="0"]');await fill('pre0','400');await fill('pre1','0,5');await fill('pre2','3');await press('#pop button.primary');
 assert.match(await val('#bad'),/A/);
 await fill('pre1','1,5');await press('#pop button.primary');await state('1');
 await press('[data-step="6"]');assert.equal(await vis('#vi'),false);
 await press('[data-step="1"]');await press('#menu5');await q('vm4');await sh();
 await press('#lead6');await press('#menu5');await q('pad-P2b');await q('pad-P2');
 await pic('kit');await press('#hide5');
 assert.match(await val('#hide5'),/Hiện/);assert.match(await val('#leadhead3'),/1.500/);await pic('clear');
 await press('#hide5');await press('#pot5');await fill('qpot','-1');await press('#apply5');assert.match(await val('#qbad'),/5000/);
 await fill('qpot','400');await press('#apply5');
 assert.match(await val('#leadhead3'),/400/);
 await press('#liftBoth');await state('12');assert.ok(await vis('#unlockPot'));
 await press('#demo');assert.match(await val('#values'),/500 Ω.*2 Vpp.*1000 Hz/);await press('#practice');await state('12');
 await press('[data-step="2"]');await setG('-2');await state('12');assert.match(await val('#issue5'),/dương/);
 await setG('2','200');await state('12');assert.match(await val('#issue5'),/200 Hz/);
 await setG('2','1000');await state('123');
 await press('#exam');await press('#skip');await press('#exam');await press('#abort');await state('123');
 await p.reload();await ready();await state('123');assert.equal(await vis('#unlockPot'),true);
 console.log('POT 400 both directions, lock, card, signed gain, generator and resume OK');
 await press('#test');await press('#out5');await press('#views [data-v=scope]');await press('#auto5');
 await state('1234');await press('#views [data-v=gen]');await press('#out5');await press('#test');
 for(const i of [0,2,4]){
   await press('#lead'+i);await press('#menu5');await q('pad-T'+(i+7));await q('pad-T'+(i+8));
 }
 await press('#plug');await press('#ps');await press('#views [data-v=gen]');await press('#out5');
 await press('#views [data-v=scope]');await press('#auto5');await press('#menu5');
 for(let j of [0,1]){await p.selectOption('#qch'+j,String(j));await p.selectOption('#qt'+j,'4')}
 await pic('scopeDialog');await press('#apply5');await state('123456');await pic('worksheet');
 await press('#probeSwitch2');await state('12345');assert.match(await val('#issue5'),/CH2/);
 await press('#menu5');await p.selectOption('#qpr1','1');await press('#apply5');await press('#auto5');await state('123456');
 console.log('Direct CH1 test, KIT wiring, power, Measure, probe mismatch and ×1 OK');
 await fill('vi',2);await fill('vo','3,0');await fill('ag','-1.5');await press('#check');assert.match(await val('#result'),/dấu/);
 await fill('ag','1,5');await press('#check');await state('1234567');assert.match(await val('#result'),/Đúng/);
 await drawer(false);await pic('traces');
 await p.reload();await ready();await state('1234567');
 assert.equal(await p.inputValue('#ag'),'1,5');
 const downloaded=p.waitForEvent('download');await press('#save');const d=await downloaded;
 assert.match(d.suggestedFilename(),/\.png/i);assert.ok(fs.statSync(await d.path()).size>2000);
 await press('#practice');await press('#stay5');await state('1234567');
 await press('#practice');await press('#restart5');await state('');
 await press('#circuit');await fill('dr',4000);await fill('dv',4);await fill('df',500);await press('#own');assert.match(await val('#bad'),/offset/);await sh();
 assert.deepEqual(errors,[]);console.log('Grade correction, signed A, saved graph, draft recovery, restart and custom task bounds OK');
 }catch(e){
   console.log('Last button',last,'note',await val('#note').catch(()=>''),'hint',await val('#hint').catch(()=>''));await shot(tag+'-failure');throw e
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
