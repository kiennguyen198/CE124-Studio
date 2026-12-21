// Black-box checks against the LTspice numbers in the build sources.
const {start}=require('./start.cjs'),A=require('node:assert/strict'),fs=require('node:fs');
const cases=(name,key)=>Function(fs.readFileSync('src/lab5/'+name+'.js','utf8')+';return '+key)();
const normal=cases('spice','referenceData'),edge=cases('spice-edge','edgeData');
(async()=>{
 const dim=[[1366,768],[390,844],[667,375],[320,568],[1280,720]];
 const {page:p,browser,go,errors,shot,val}=await start(1366,768);
 const press=id=>p.locator(id).first().click(),ui3=!!process.env.UI3;
 let last='',cnt=0;
 try{
  await p.context().setOffline(true);await go('lab5.html?still'+(ui3?'':'&flat=1'));
  await p.waitForFunction(()=>window.ready3===true,null,{timeout:42000});
  A.equal(await p.locator('body.flat5').count(),Number(!ui3));
  A.equal(normal.length,10);A.equal(edge.length,10);
  for(let [i,r] of normal.entries()){
   const [width,height]=dim[i%dim.length];last='card '+(i+1)+' width '+width;
   await p.setViewportSize({width,height});
   await press('#circuit');await press('#cards');await press('[data-card="'+i+'"]');
   await press('[data-step="0"]');
   const gain=(r.values[2]*(r.k===1?-1:1)).toFixed(4);
   const values=await p.locator('#spiceRef tr').last().locator('td').allTextContents();
   A.deepEqual(values,['LTspice',r.values[0].toFixed(4),r.values[1].toFixed(4),gain]);
   await press('#shut');await press('#experiment');
   A.match(await val('#why2'),r.k===2&&r.v>.6?/dưới −0,3 V/:/bị xén phía dưới/);A.equal(await p.inputValue('#shift2'),'0');
   await press('#edge2');A.match(await val('#why2'),/chạm 0 V/);
   const e=edge.find(x=>x.k===r.k&&x.v===r.v&&x.f===r.f&&x.r===r.r);
   A.equal(+await p.inputValue('#shift2'),e.o);
   let note=await val('#spiceRef');A.ok(note.includes(e.values[1].toFixed(4)));A.match(note,/bị xén/);
   A.equal(await p.getAttribute('#edge2','aria-pressed'),'true');
   const w=await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,...['pop','contextLab','spiceRef'].map(id=>{let el=document.getElementById(id);return el.scrollWidth-el.clientWidth})]);
   A.ok(w.every(i=>i<2),JSON.stringify({last,w}));
   if(i<3)await shot('audit/offset-edge-'+width);
   await press('#try2');
   A.match(await val('#why2'),/vùng làm việc/);note=await val('#spiceRef');
   A.ok(note.includes(r.values[1].toFixed(4)));A.ok(note.includes('A = '+gain));
   A.equal(+await p.inputValue('#shift2'),r.o);
   await p.locator('#shift2').press('ArrowRight');
   A.ok(Math.abs(+await p.inputValue('#shift2')-r.o-.01)<1e-6);
   A.ok(!(await val('#spiceRef')).includes('A = '));
   await press('#zero2');A.match(await val('#why2'),r.k===2&&r.v>.6?/dưới −0,3 V/:/bị xén phía dưới/);
   A.equal(await p.inputValue('#shift2'),'0');A.ok(!(await val('#spiceRef')).includes('A = '));
   await press('#shut');
   console.log(last,'LM358',e.values[1].toFixed(4),'->',r.values[1].toFixed(4),'A',gain);
  }
  last='photos';await p.setViewportSize({width:1366,height:768});
  await press('#realPics');const pics=p.locator('#photoNav button');
  const n=await pics.count();A.ok(n>=6);
  for(let i=0;i<n;i++){
   await pics.nth(i).click();
   for(let id of ['#photoref','#pic3d']){
    const [w,h]=await p.locator(id).evaluate(async im=>{await im.decode();return [im.naturalWidth,im.naturalHeight]});
    A.ok(w>100&&h>100);cnt++;
   }
   if(process.env.LITE)A.ok(!await p.locator('#videoStart').isVisible());
   await press('#magnify');await press('#magnify');
  }
  await press('#tryView');last='read screens';
  for(const s of ['#goSig','#goTek']){
   await press('#readBoth');
   for(let id of ['#largeSig','#largeTek'])A.ok(await p.locator(id).evaluate(e=>e.width>=200&&e.height>=100));
   await press(s)
  }
  A.deepEqual(errors,[]);console.log('Passed 10 tickets x 2 offsets + slider,',cnt/2,'photo comparisons + 2 screens');
 }catch(e){console.error('at',last);await shot('audit/offset-error');throw e}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
