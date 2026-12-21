// Verify that the worksheet groups physical meter readings, with no answer
// supplied for absent samples, and that old selections survive new sub-steps.
const {start}=require('./start.cjs'), A=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const {page:p,browser,go,errors,click,shot}=await start(1280,770);
 const wait=()=>p.waitForFunction(()=>window.labQA&&window.ready3);
 const open=async()=>{await click('sheet');return p.locator('#modalBody .wraptable').first().locator('tbody tr').allTextContents()};
 const feed=(id,u,i)=>p.evaluate(a=>labQA.walk(...a),[id,u,i,0]);
 try{
  await p.context().setOffline(true);
  for(const [n,id,u,width,count,oldIndex,nowIndex] of [...['d1','d2','d3','d4'].map(id=>[2,id,1,3,10,2,8]),[3,'ce2',3,2,8,2,5],[4,'survey',0,2,11,7,15],[4,'jfet',1,4,5,3,12],[4,'mos',1,4,5,2,8]]){
   await go('ban.html?flat=1&still=1&lab='+n);await wait();
   for(let k=0;k<width-1;k++)await feed(id,u,k);
   await click('sheet');
   A.match(await p.innerText('#modalBody'),/Chưa đủ số đo/);
   A.equal(await p.locator('[data-act=csvPoints]').count(),0);
   await click('close');
   for(let k=width-1;k<width*count;k++)await feed(id,u,k);
   A.equal((await open()).length,count);
   const rows=await p.locator('#modalBody .wraptable').first().locator('tbody tr').evaluateAll(trs=>trs.map(t=>Array.from(t.cells,c=>c.textContent)));
   for(let row of rows){
    const x=row.map(Number);
    if(id==='mos'||id==='jfet'){
     A.match(row[0],/^[ABCDE]$/);A.ok(Math.abs(x[5]-x[6])<.000002);
     A.ok(Math.abs(x[2]+x[4]+(id==='jfet'?.47:0)*x[5]-12)<.000005);
    }
    if(n===2)A.ok(Math.abs(x[4]-(x[2]-x[3])*1000/x[1])<1e-6);
    if(n===3){A.ok(x[2]>.1&&x[3]===10000&&x[4]>0&&x[5]>0);A.ok(Math.abs(x[7]-x[5]/x[4])<.0002)}
    if(id==='survey'){A.ok(Math.abs(x[1]-x[0]+.01)<1e-6);A.ok(Math.abs(12.49-x[2]-x[3])<1e-6)}
   }
   if(n===2){
    const ordered=rows.map(r=>r.map(Number)).sort((a,b)=>a[1]-b[1]);
    for(const [i,r] of ordered.entries()){
     A.equal(r[2],id==='d1'?12:5);
     A.ok(r[3]>0&&r[3]<r[2]&&r[4]>0);
     if(i)A.ok(r[3]<ordered[i-1][3]&&r[4]<ordered[i-1][4]);
     if(id==='d2')A.ok(r[3]<3.3);
    }
   }
   if(id==='ce2'){
    await p.click('#benchCompare summary');
    A.equal(await p.locator('#benchCompare tbody tr').count(),8);
    A.equal(await p.locator('#benchCompare a').count(),8);
    A.equal(await p.locator('#benchCompare a').last().getAttribute('href'),'assets/r3-52.jpg');
    A.match(await p.locator('#benchCompare tbody tr').first().innerText(),/0\.23/);
    const comparison=p.locator('#benchCompare');
    A.match(await comparison.innerText(),/124 mV.*114 mV/);
    A.match(await comparison.locator('a').nth(1).innerText(),/124 mV/);
    const actual=await comparison.locator('tbody tr').evaluateAll(trs=>trs.map(t=>Array.from(t.cells,c=>c.textContent)));
    for(const [j,r] of actual.entries()){
     A.equal(r[3],rows[j][4]);A.equal(r[4],rows[j][5]);
     A.ok(Math.abs(Math.abs(+r[4]-r[5])-r[6])<=.000051);
    }
    A.equal(+actual[1][5],.114);
    await comparison.locator('table').scrollIntoViewIfNeeded();
    await shot('ce2-photo-table');await p.click('#benchCompare summary');
   }
   await shot('sweep-'+id);
   const [d]=await Promise.all([p.waitForEvent('download'),click('csvPoints')]);
   const csv=fs.readFileSync(await d.path(),'utf8');
   A.doesNotMatch(csv,/IE mẫu|Vout mẫu|Bảng 11|Độ lệch Vout|Chênh lệch tuyệt đối|ảnh hiện sóng/);
   A.equal(csv.trim().split(/\r?\n/).length,count+1);
   A.doesNotMatch(csv,/\b(?:undefined|Infinity|NaN)\b/);
   await click('close');
   await p.selectOption('#step',String(nowIndex));
   const key='ce124.studio.v1.lab'+n;
   const previous=await p.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
   A.equal(previous.s.lineIndex,nowIndex);
   previous.s.lineIndex=oldIndex;delete previous.s.layout;
   const saved=id+'-'+u+'-'+oldIndex;
   A.ok(previous.record[saved]);
   if(id==='mos'||id==='jfet')A.ok(!('ID (mA)' in previous.record[saved]));
   delete previous.record[saved]['Mẫu'];
   previous.notes='Ghi chú cũ';
   // Navigate away first so the pagehide handler finishes before the fixture.
   await go('index.html');
   await p.evaluate(([k,x])=>localStorage.setItem(k,JSON.stringify(x)),[key,previous]);
   await go('ban.html?flat=1&still=1&lab='+n);await wait();
   A.equal(await p.inputValue('#step'),String(nowIndex));
   A.doesNotMatch(await p.locator('#step option:checked').innerText(),/✓/);
   A.equal(await p.locator('#progress').evaluate(e=>e.style.width==='100%'),false);
   A.equal((await open()).length,count-1);
   A.equal(await p.inputValue('#userNote'),previous.notes);
   A.match(await p.innerText('#modalBody'),/phiên bản trước/);
   await click('close');await feed(id,u,(nowIndex+1)%(width*count));
   A.equal(await p.inputValue('#step'),String(nowIndex));
   await feed(id,u,nowIndex);
   A.equal((await open()).length,count);
   console.log(id,count,'groups, missing reading, CSV, old index and repeat OK');
  }
  A.deepEqual(errors,[]);
 }catch(e){await shot('sweep-error');throw e}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
