const {start}=require('./start.cjs'),A=require('node:assert/strict');
(async()=>{
 const flat=process.env.UI3!=='1';
 let {page:p,browser,go,errors,shot}=await start(1460,850);
 let misses=[],checks=0;
 const pos=(key,id)=>p.evaluate(([key,id])=>lab.show(key,id),[key,id]);
 const click=async(k,n)=>{let t=await pos(k,n);A.equal(t?.got,n,JSON.stringify(t));await p.mouse.click(t.x,t.y)};
 const verify=async (key,ids)=>{
  const r=await p.evaluate(([key,ids])=>ids.map(id=>lab.show(key,id)),[key,ids]);
  for(const [i,x] of r.entries()){
   if(!x||x.got!==x.expect||x.obs!=='canvas')misses.push([key,ids[i],x]);
   checks++
  }
 };
 const reseat=async(key,id)=>{
   const connected=()=>p.evaluate(([key,id])=>{const s=lab.state();return key==='port'?id<2?s.genPort===id:s.portOn[id-2]:s.vmPorts[3-id]},[key,id]);
   const t=await pos(key,id);A.equal(t.obs,'canvas');A.equal(await connected(),true);
   await p.mouse.click(t.x,t.y);A.equal(await connected(),false,'detach '+key+id);
   await verify(key,[id]);await click(key,id);A.equal(await connected(),true,'attach '+key+id);checks+=2
 };
 const jump=v=>p.locator('[data-v="'+v+'"]').click();
 try{
  await go('lab5.html?still'+(flat?'&flat=1':''));await p.waitForFunction(()=>window.ready3,null,{timeout:35000});
  await p.evaluate(()=>{lab.fast();lab.fresh()});
  if(!flat){
   let keys=await p.evaluate(()=>lab.ks);
   await jump('gen');
   await verify('key',keys.filter(x=>/^(pwr|f\d|fun|arr|out|num)/.test(x)));await reseat('port',0);await verify('port',[1]);await verify('dial',['dial']);
   await click('key','f0');await click('key','num5');await click('key','num10');await click('key','f2');
   A.equal(await p.evaluate(()=>lab.state().source.f),60);
   await click('key','f2');await p.keyboard.type('-1,0');await p.keyboard.press('Enter');
   A.equal(await p.evaluate(()=>lab.state().source.o),-1);
   await jump('scope');await reseat('port',2);await reseat('port',3);await verify('key',keys.filter(x=>!/^(pwr|f\d|fun|arr|out|num)/.test(x)));
   await click('key','tek2');await click('key','side0');await click('key','side1');await click('key','side4');
   A.equal(await p.evaluate(()=>lab.internal().scope.m[0][1]),1);
   await jump('vom');await verify('vmPos',[0,1,2,3,4]);await reseat('vmJack',2);await reseat('vmJack',3);await click('vmPos',4);A.equal(await p.evaluate(()=>lab.state().vmState),4);
   await p.click('#orangeV');await verify('vmPos',[0,1,2,4]);await verify('vmJack',[2,3]);
   await click('vmJack',2);await click('vmJack',3);await click('vmPos',4);
   console.log('Instrument checks',checks,'misses',JSON.stringify(misses).slice(0,880))
  }
  for(let k of [1,2]){
   await p.evaluate(k=>{lab.setup(k,3000,1,60);lab.makePred();lab.logic.vmSet(4);lab.drawer(false);lab.view('amp',true)},k);
   if(!flat)await verify('dial',['pot'+k]);
   const ids=await p.evaluate(()=>lab.pts);
   for(const id of ids){
    await p.evaluate(()=>{lab.logic.liftProbes();lab.drawer(false);lab.arm(6)});
    const xy=await p.evaluate(n=>lab.taskPoint(n),id);
    const b=await p.locator('#canvas').boundingBox();
    A.ok(xy,'missing '+id);
    await p.mouse.click(b.x+xy[0],b.y+xy[1]);
    let result=await p.evaluate(()=>lab.state().ends[6]);
    if(result!==id)misses.push(['pad H'+k,id,result]);checks++;
   }
   await p.evaluate(k=>{
    lab.logic.liftProbes();lab.arm(6);lab.setEnd('P'+k);lab.setEnd(k===1?'R1':'T11');lab.drawer(false)
   },k);
   if(!flat){
    const dial=await pos('dial','pot'+k);
    await p.mouse.move(dial.x,dial.y);await p.mouse.wheel(0,-45);
    await p.waitForFunction(()=>lab.state().P===1525);
    await p.keyboard.down('Shift');await p.mouse.wheel(0,-25);await p.keyboard.up('Shift');
    await p.waitForFunction(()=>lab.state().P===1526)
   }
   const snapshot=await p.evaluate(()=>lab.state());
   await p.click('#hide5');
   A.equal(await p.evaluate(()=>lab.internal().hide5),true);
   if(!flat)A.ok((await p.evaluate(()=>lab.internal().attached)).every(x=>!x));
   A.deepEqual(await p.evaluate(()=>lab.state()),snapshot);
   await p.click('#hide5');
   if(!flat)A.ok((await p.evaluate(()=>lab.internal().attached)).every(Boolean))
  }
  console.log('5',flat?'2D':'3D',checks,'hit tests, misses',JSON.stringify(misses).slice(0,1400));A.deepEqual(misses,[]);A.deepEqual(errors,[])
 }catch(e){console.log('misses',JSON.stringify(misses).slice(0,850));throw e}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
