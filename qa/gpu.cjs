// Test runner only. Avoid concurrent headless sessions and never run 3D on a CPU adapter.
const net=require('node:net'),os=require('node:os'),path=require('node:path');
const lockName=process.platform==='win32'?'\\\\.\\pipe\\ce124-studio-browser-test':path.join(os.tmpdir(),'ce124-studio-browser-test.sock');
function takeSlot(){
 return new Promise((resolve,reject)=>{
  const slot=net.createServer(socket=>socket.destroy());
  slot.once('error',e=>reject(new Error('[CE124-QA-STOP] '+(e.code==='EADDRINUSE'?'Another CE124 browser test is running.':e.message))));
  slot.listen(lockName,()=>{slot.unref();resolve(()=>{if(slot.listening)slot.close()})});
 });
}
function launchSettings(executablePath,flatOnly=false){
 return {
  executablePath,headless:true,
  // Some Playwright versions inject software rendering arguments by default.
  ignoreDefaultArgs:['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-gpu','--disable-gpu-compositing'],
  args:['--disable-background-networking','--no-default-browser-check','--disable-extensions','--disable-software-rasterizer',
   ...(flatOnly?['--disable-webgl']:['--enable-gpu',...(process.platform==='win32'?['--use-angle=d3d11']:[])])]
 };
}
function checkAdapter(gpu){
 const name=String(gpu?.auxAttributes?.glRenderer||'').trim();
 const features=gpu?.featureStatus||{};
 const blocked=/swiftshader|llvmpipe|softpipe|software|\bwarp\b|microsoft basic render|virtualbox|vmware/i;
 const recognized=/NVIDIA|GeForce|Radeon|\bAMD\b|Intel|Adreno|Apple M\d/i;
 if(!recognized.test(name)||blocked.test(name)||!/^enabled/.test(features.webgl||'')||
   (features.webgl2!=null&&!/^enabled/.test(features.webgl2))){
  throw new Error('[CE124-QA-STOP] Hardware WebGL not confirmed. No lab loaded. Renderer = '+(name||'unknown'));
 }
 return name;
}
async function openTestBrowser(chromium,executablePath){
 const release=await takeSlot();
 let browser;
 try{
  const flatOnly=process.env.CE124_ONLY_2D==='1';
  browser=await chromium.launch(launchSettings(executablePath,flatOnly));
  browser.once('disconnected',release);
  if(!flatOnly){
   const session=await browser.newBrowserCDPSession();
   try{
    const {gpu}=await session.send('SystemInfo.getInfo');
    console.log('Hardware WebGL:',checkAdapter(gpu));
   }finally{await session.detach()}
  }
  return browser
 }catch(e){
  if(browser)await browser.close().catch(()=>{});
  release();
  if(String(e.message).includes('[CE124-QA-STOP]'))throw e;
  throw new Error('[CE124-QA-STOP] '+e.message);
 }
}
module.exports={openTestBrowser,launchSettings,checkAdapter,takeSlot};
