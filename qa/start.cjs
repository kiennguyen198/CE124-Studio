const path=require('path'),{pathToFileURL}=require('url');
let pw;try{pw=require('playwright')}catch{pw=require('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1123-915-0_26.1123.915.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/playwright')}
async function start(w=1420,h=880,touch=false){
 const edge=process.env.CE124_BROWSER==='msedge';
 const executablePath=edge?'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe':'C:/Program Files/Google/Chrome/Application/chrome.exe';
 const browser=await require('./gpu.cjs').openTestBrowser(pw.chromium,executablePath);
 if(edge)console.log('Tested browser: Microsoft Edge',browser.version());
 const page=await browser.newPage({viewport:{width:w,height:h},hasTouch:touch,isMobile:touch,deviceScaleFactor:touch?2:1,acceptDownloads:true});
 let errors=[];
 if(process.env.CE124_GENTLE==='1')require('./gentle.cjs').watch(browser,errors);
 page.on('pageerror',e=>{errors.push(e.stack);console.log('page error',e.stack.slice(0,740))});
 page.on('console',m=>{if(m.type()==='error'){console.log('console',m.text().slice(0,480));errors.push(m.text())}});
 page.on('requestfailed',r=>{if(!r.url().includes('.mp4'))console.log('failed',r.url().slice(0,180))});
 const root=path.resolve(process.env.DIST||'web');
 const go=async(url)=>{let [f,query]=url.split('?');await page.goto(pathToFileURL(path.join(root,f)).href+(query?'?'+query:''));await page.waitForTimeout(250)};
 page.setDefaultTimeout(15000);page.setDefaultNavigationTimeout(45000);
 const shot=async(name)=>{await page.waitForTimeout(450);await page.screenshot({path:'qa/'+name+'.jpg',quality:88})};
 const click=async(k)=>page.locator('[data-act="'+k+'"]:visible').first().click();
 const val=async s=>page.locator(s).innerText();
 return {browser,page,go,shot,click,errors,val};
}
module.exports={start};
