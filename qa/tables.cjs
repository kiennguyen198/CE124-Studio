// Black-box workflow for the two amplifier worksheets. No window.lab dependency.
const {start}=require('./start.cjs'), A=require('node:assert/strict'),fs=require('fs');
(async()=>{
 const ui3=!!process.env.UI3;
 const {page:p,go,shot,errors,browser,val}=await start(1366,780);
 let last='',row=-1;
 const press=async id=>{last=id;await p.locator(id).first().click({timeout:5500})},item=k=>press('[data-q5="'+k+'"]');
 const show=async x=>{if(await p.isVisible('#drawer')!==x)await press('#guide')};
 const fill=(id,x)=>p.fill('#'+id,String(x).replace('.',','));
 const view=t=>press('#views [data-v="'+t+'"]');
 const ready=()=>p.waitForFunction(()=>window.ready3===true,null,{timeout:35000});
 const wire=async(j,x,y)=>{await press('#lead'+j);await press('#menu5');await item('pad-'+x);await item('pad-'+y)};
 const pot=async r=>{await view('amp');await press('#pot5');await fill('qpot',r-100);await press('#apply5')};
 const resistance=async (r,inv)=>{
  await press('#leadhead3');await item('vm4');if(await p.isVisible('#pop[open]'))await press('#shut');
  await wire(6,...(inv?['T5','P1']:['R4','T11']));
  if(inv)await pot(r);
  await show(true);A.equal(await val('#hdWarn'),'');
  await fill('hdRf',r-100);await press('#hdCapture');A.match(await val('#hdError'),/Rf/);
  await fill('hdRf',r);await press('#hdCapture');A.ok(await p.isVisible('#unlockPot'))
 };
 try{
  await p.context().setOffline(true);
  await go('lab5.html?still'+(ui3?'':'&flat=1')+'#hdth');await ready();
  A.equal(await p.locator('#hdTable tbody tr').count(),10);
  for(const width of [320,390,680,1366]){
    await p.setViewportSize({width,height:width===680?375:765});
    A.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&document.querySelector('#pop').scrollWidth<=document.querySelector('#pop').clientWidth+1));
    if(width===390||width===1366)await shot('hdtable-'+width);
  }
  const rows=[[1,1000,-1.6],[1,3000,-1],[4,680,-3.5],[4,1800,-3],[6,500,-4.8],[6,1200,-4],[.5,2000,1],[1,3000,1],[2,1500,2],[4,500,3]];
  const indices=process.env.EXTRA||ui3?[0,6]:rows.map((_,i)=>i);
  for(const i of indices){
   row=i;
   const [v,r,o]=rows[i],inv=i<6,base=inv?1:7;
   await press('[data-hdrow="'+i+'"]');
   if(i===0){await fill('hdTarget',5500);await press('#hdGo');A.match(await val('#hdErr'),/5100/);await fill('hdTarget',r)}
   await press('#hdGo');await show(true);A.ok(await p.isVisible('#hdSheet'));
   if(inv){await resistance(r,true);await press('#liftBoth')}
   await press('#leadhead0');await fill('qf',60);await fill('qv',v);await fill('qo',o);await press('#apply5');
   for(const j of [0,2,4])await wire(j,'T'+(base+j),'T'+(base+j+1));
   await press('#plug');await press('#ps');await view('gen');await press('#out5');
   if(!inv)await pot(r);
   await view('scope');await press('#auto5');await press('#menu5');
   for(const j of [0,1]){await p.selectOption('#qch'+j,String(j));await p.selectOption('#qt'+j,'4')}
   await press('#apply5');await show(true);
   A.equal(await val('#hdWarn'),'');
   const a=inv?-r/1000:1+r/1000,vi=v/(inv?1.05:1);
   await fill('hdVi',vi.toFixed(4));await fill('hdVo',Math.abs(vi*a).toFixed(4));await fill('hdA',a);
   await press('#hdCapture');
   if(!inv){
    if(i===6){await p.reload();await ready();await show(true);A.match(await val('#hdTitle'),/Đo Rf/);await shot('hdtable-after-wave')}
    A.match(await val('#hdWarn'),/Output/);await view('gen');await press('#out5');await press('#ps');
    await resistance(r,false)
   }
   A.match(await val('#hdTitle'),/Đã lưu/);await press('#hdBook');
   console.log('PASS',i+1,inv?'RF then AC':'AC then RF',v,r);
  }
  const dl=p.waitForEvent('download');await press('#hdCSV');const csv=fs.readFileSync(await (await dl).path(),'utf8');
  A.equal(csv.trim().split('\n').length,indices.length+1);
  A.match(csv,/A_do,A_tu_Rf/);
  for(const [index,line] of csv.trim().split('\n').slice(1).entries()){
   const inv=indices[index]<6,c=line.trim().split(',');
   A.equal(c.length,13);A.equal(c[inv?6:5],'');
   A.equal(+c[11],inv?-c[7]/1000:1+c[7]/1000);A.ok(Math.abs(+c[10]-c[11])<.0001);
  }
  if(!ui3&&!process.env.EXTRA){
   for(const [i,v,r,o,vi,vo,clip] of [[7,1,2970,2.18,1,3.97,false],[7,1,3602,.5,1,4.00021,true],[4,6,1800,-3,5.72516,9.66589,true]]){
    row=i;const inv=i<6,base=inv?1:7;
    await press('[data-hdrow="'+i+'"]');
    if(inv){
     await fill('hdTarget',5100);await press('#hdGo');A.match(await val('#hdErr'),/Không thể/);
     await fill('hdTarget',r);
    }
    await press('#hdGo');await show(true);
    if(inv){await resistance(r,true);await press('#liftBoth')}
    await press('#leadhead0');await fill('qf',60);await fill('qv',v);await fill('qo',o);await press('#apply5');
    for(const j of [0,2,4])await wire(j,'T'+(base+j),'T'+(base+j+1));
    await press('#plug');await press('#ps');await view('gen');await press('#out5');
    if(!inv)await pot(r);
    await view('scope');await press('#auto5');await press('#menu5');
    for(const j of [0,1]){await p.selectOption('#qch'+j,String(j));await p.selectOption('#qt'+j,'4')}
    await press('#apply5');await show(true);
    A.equal(await val('#hdWarn'),'');
    await fill('hdVi',vi);await fill('hdVo',vo);await fill('hdA',vo/vi);
    await press('#hdCapture');
    if(clip){
     A.match(await val('#hdError'),/Để trống/);await fill('hdA','');await press('#hdCapture');
    }
    if(!inv){await view('gen');await press('#out5');await press('#ps');await resistance(r,false)}
    A.match(await val('#hdTitle'),/Đã lưu/);await p.reload();await ready();await show(true);
    A.match(await val('#hdTitle'),/Đã lưu/);
    await press('#hdBook');
    const tr=await val('#hdTable tbody tr:nth-child('+(i+1)+')');
    A.match(tr,/✓/);A.equal(tr.includes('Xén'),clip);
    console.log('Bench edges and reload',i,v,r,o,clip);
   }
   const d=p.waitForEvent('download');await press('#hdCSV');
   const lines=fs.readFileSync(await (await d).path(),'utf8').trim().split('\n').filter(l=>l.trim().endsWith('Xen'));
   A.equal(lines.length,2);
   for(const l of lines)A.equal(l.split(',')[10],'');
  }
  await press('[data-hdrow="0"]');await fill('hdTarget',5100);await press('#hdGo');await show(true);
  A.match(await val('#hdTitle'),/5100/);await press('#hdBook');
  await press('#shut');await press('#circuit');await press('#i1');await show(true);
  A.equal(await p.isVisible('#hdSheet'),false);A.equal(await p.locator('#list button').count(),7);
  A.deepEqual(errors,[]);
 }catch(e){console.log({last,row,warn:await val('#hdWarn').catch(()=>''),err:await val('#hdError').catch(()=>''),errors});await shot('hdtable-issue');throw e}
 finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
