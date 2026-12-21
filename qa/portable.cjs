const {start}=require('./start.cjs');
const fs=require('fs'),assert=require('assert/strict');
(async()=>{
 const {page,browser,go,shot,errors}=await start(1536,735);
 try{
  const calls=[],edge=process.env.CE124_BROWSER==='msedge';
  page.on('request',r=>{if(/^https?:/.test(r.url()))calls.push(r.url().slice(0,100))});
  await page.context().setOffline(true);
  await go('index.html');
  const home='index.html';
  await page.locator('#labs a').first().waitFor();
  assert.equal(await page.locator('#labs a').count(),5);
  await page.evaluate(async()=>{await Promise.all(Array.from(document.images,i=>i.decode()))});
  await shot(edge?'audit/edge-home':'audit/release-home');
  const d=page.waitForEvent('download');
  await page.locator('a[download]').first().click();
  const dl=await d;
  assert.ok(fs.readFileSync(await dl.path()).equals(fs.readFileSync('web/resources/CE124-Lab5-LM358.zip')));
  console.log('Local LTspice download OK');
  for(let n=1;n<=5;n++){
   await page.locator('#labs a').nth(n-1).click();
   await page.waitForFunction(()=>window.ready3===true,null,{timeout:28000});
   assert.equal(await page.evaluate(()=>('labQA' in window)||('lab' in window&&typeof window.lab?.state==='function')),false);
   if(process.env.UI3||edge){
    const rendered=await page.locator('#canvas').evaluate(canvas=>{
     const gl=canvas.getContext('webgl2');
     if(!gl||gl.isContextLost())return null;
     const ext=gl.getExtension('WEBGL_debug_renderer_info');
     if(!ext)return null;
     return {device:gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),w:gl.drawingBufferWidth,h:gl.drawingBufferHeight}
    });
    assert.ok(rendered&&rendered.w>150&&rendered.h>150,'No active WebGL2 canvas on lab '+n);
    require('./gpu.cjs').checkAdapter({auxAttributes:{glRenderer:rendered.device},featureStatus:{webgl:'enabled',webgl2:'enabled'}});
    console.log('Lab',n,'rendered on',rendered.device,rendered.w+'x'+rendered.h);
   }
   if(n<=4){
    assert.match(await page.locator('#labname').textContent(),new RegExp('0?'+n));
    await page.locator('#demobtn').click();
    await page.waitForTimeout(500);
    if(n===1)await shot(edge?'audit/edge-lab1':'audit/release-lab1');
    assert.match(await page.locator('#mode').textContent(),/MẪU/i);
    assert.ok(await page.locator('#stage canvas#canvas').evaluate(el=>el.width>150&&el.height>150));
    await page.locator('#demobtn').click();
    await page.locator('.logo').click();
   }else{
    await page.locator('#demo').click();await page.waitForTimeout(1100);
    assert.ok(await page.locator('#demo').isVisible());
    await page.locator('#guide').click();await page.waitForTimeout(300);
    await shot(edge?'audit/edge-lab5':'lab5-release');
    await page.locator('.backLabs').click();
   }
   await page.locator('#resume').waitFor();
   assert.match(await page.locator('#resume').innerText(),new RegExp('Lab 0'+n,'i'));
   console.log('Opened Lab',n,'from home, returned via logo');
  }
  assert.deepEqual(calls,[]);assert.equal(errors.length,0);
  console.log('Offline OK, no network requests or console errors');
 }catch(e){console.error('At',page.url(),(await page.locator('body').innerText()).slice(0,430));await shot('portable-err');throw e}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
