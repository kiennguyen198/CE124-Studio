const {start}=require('./start.cjs');
const assert=require('assert/strict');
(async()=>{
 const {page,browser,go,shot,click,val,errors}=await start(1336,810);
 const noMovie=process.env.LITE==='1';
 let imgs=0,clips=new Set();
 const mediaReady=async(selector,expectTime=0)=>{
  const el=page.locator(selector);await el.waitFor({state:'visible'});
  await page.waitForFunction(([id,time])=>{const e=document.querySelector(id);return e&&!e.seeking&&e.readyState>=2&&e.videoWidth>0&&e.currentTime>=time-.5},[selector,expectTime],{timeout:22000});
  const info=await el.evaluate(async v=>{v.muted=true;let cur=v.currentTime;await v.play();return [v.currentSrc.split('/').at(-1),v.duration,v.videoWidth,v.videoHeight,cur,v.error?.message]});
  clips.add(info[0]);assert.ok(!info[5]);
  await page.waitForFunction(([id,t])=>document.querySelector(id).currentTime>t+.11,[selector,info[4]],{timeout:12500});await el.evaluate(v=>v.pause());
  return info[0]+' @'+Math.floor(info[4]);
 };
 try{
  await page.context().setOffline(true);
  await go('index.html');assert.equal(await page.locator('.cards a').count(),5);
  for(const n of [1,2,3,4]){
   await go('ban.html?lab='+n+'&flat=1');
   await click('resources');const cnt=await page.locator('.mediaList button').count();
   for(let i=0;i<cnt;i++){
    await page.locator('.mediaList button').nth(i).click();await page.waitForFunction(()=>document.querySelector('#refImage')?.naturalWidth>0);
    await page.locator('#refImage').evaluate(img=>img.decode());imgs++;
   }
   if(n<3||noMovie){assert.equal(await page.locator('dialog [data-act=video]').count(),0);console.log('Lab',n,cnt,'images')}else{
    await click('video');let chapters=[];
    for(let i=0;i<await page.locator('.mediaList button').count();i++){
     const b=page.locator('.mediaList button').nth(i);
     const time=(await b.innerText()).match(/(\d+):(\d+)/);assert.ok(time);await b.click();
     chapters.push(await mediaReady('#film',Number(time[1])*60+Number(time[2])));
     if(i===1)await shot('video'+n);
    }console.log('Lab',n,cnt,chapters);
   }
   await click('close');assert.equal(await page.locator('video').count(),0);
  }
  await go('lab5.html');await page.waitForFunction(()=>window.ready3,null,{timeout:30000});await page.waitForTimeout(600);
  if(noMovie){assert.ok(!await page.locator('#lessonClips').isVisible());await page.click('#realPics');assert.ok(!await page.locator('#videoStart').isVisible());await page.keyboard.press('Escape')}
  else{
   await page.locator('#lessonClips').click({timeout:12000});let ls=page.locator('#videoList button');
   let count=await ls.count();assert.equal(count,8);let seen=[];
   for(let i=0;i<count;i++){await ls.nth(i).click();seen.push(await mediaReady('#exampleVid'))}
   console.log('Lab 5 checked',seen);
   await page.keyboard.press('Escape');
  }
  await page.locator('.backLabs').click({timeout:12000});await page.waitForSelector('#resume');assert.match(await val('#resume'),/Lab 05/);
  assert.equal(clips.size,noMovie?0:11);assert.ok(imgs>0);
  console.log('total',imgs,'images',clips.size,'videos','errors',errors.length);assert.equal(errors.length,0);
 }catch(e){await shot('media_err');throw e}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
