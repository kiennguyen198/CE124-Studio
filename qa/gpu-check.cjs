// Pure unit test. The browser is a fake EventEmitter. No browser, WebGL context or rendering is started.
const A=require('node:assert/strict'),{EventEmitter}=require('node:events');
const {openTestBrowser,checkAdapter,launchSettings}=require('./gpu.cjs');
const hw='ANGLE (AMD, AMD Radeon(TM) 780M Direct3D11 vs_5_0 ps_5_0, D3D11)';
const info=name=>({auxAttributes:{glRenderer:name},featureStatus:{webgl:'enabled',webgl2:'enabled'}});
const fake={calls:0,closed:0,gpu:info(hw),async launch(){
 this.calls++;
 const b=new EventEmitter();
 b.close=async()=>{this.closed++;b.emit('disconnected')};
 b.newBrowserCDPSession=async()=>({send:async k=>{A.equal(k,'SystemInfo.getInfo');return {gpu:this.gpu}},detach:async()=>{}});
 return b
}};
(async()=>{
 delete process.env.CE124_ONLY_2D;
 const opts=launchSettings('dummy');A.ok(opts.args.includes('--disable-software-rasterizer'));
 A.ok(!opts.args.some(s=>s.includes('swiftshader')));A.ok(opts.ignoreDefaultArgs.includes('--enable-unsafe-swiftshader'));
 for(const name of [hw,'ANGLE (NVIDIA, NVIDIA GeForce RTX 4060 Laptop GPU Direct3D11, D3D11)'])A.equal(checkAdapter(info(name)),name);
 for(const name of ['','Google SwiftShader','ANGLE (Google, Vulkan 1.3 SwiftShader Device (Subzero))','Microsoft Basic Render Driver','WARP','llvmpipe','AMD Software Rasterizer'])A.throws(()=>checkAdapter(info(name)),/QA-STOP/);
 A.throws(()=>checkAdapter({...info(hw),featureStatus:{webgl:'unavailable_software'}}),/QA-STOP/);
 const b=await openTestBrowser(fake,'dummy');
 await A.rejects(openTestBrowser(fake,'dummy'),/Another CE124/);
 A.equal(fake.calls,1);await b.close();
 fake.gpu=info('SwiftShader');
 await A.rejects(openTestBrowser(fake,'dummy'),/Hardware WebGL not confirmed/);
 A.equal(fake.closed,2);
 A.ok(launchSettings('dummy',true).args.includes('--disable-webgl'));
 console.log('PASS mock checks: renderer gate, launch arguments, single-session lock and close on failure. No browser executed.');
})().catch(e=>{console.error(e);process.exitCode=1})
