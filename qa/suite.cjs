// Run from the project root. Tests use isolated Chrome profiles and local files only.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const mode=process.argv[2]||'qa';
const modes={qa:'qa/work',web:'web',edge:'web',full:'qa/unzip-full/CE124-Lab01-05',lite:'qa/unzip-lite/CE124-Lab01-05'};
if(!Object.hasOwn(modes,mode))throw Error('Expected qa, web, full, lite, or edge');
const options=process.argv.slice(3),resume=options.includes('--resume');
const opts=options.filter(x=>!['--resume','--list','--fingerprint'].includes(x));
if(opts.length&&resume)throw Error('Use --resume only with a complete suite');
const commands=opts.length?opts:mode==='qa'?
['build','models','science','multirail','realism','extra','tables','tables:3','dual','dual:3','bjtSummary','sweep','pairs','all','freeze','edge','logic5','logic5:3','lab5','lab5:3','hits5','hits5:3','walk','walk:o','walk:3','walk:3o','lab1:q','lab1:3q','silkscreen:f','silkscreen','compare','compare:3','hits','upgrade','prep','offsets','offsets:3','touch','dialog','actions','actions:3','full','full:3','desk5:s','desk5:st','desk5','desk5:3','bounds:f','bounds:3','bounds:fa']:
 mode==='edge'?['dialog','touch','actions','desk5:st','edge','portable','media','extra']:
 mode==='web'?['portable','media','extra','tables','offsets','touch','dialog','actions','actions:3','full','full:3','desk5','desk5:3','edge','prep','bounds:f']:
 ['portable','media','extra','tables','offsets','touch','dialog','edge','actions','actions:3','full','desk5','desk5:3',...(mode==='full'?['return','return:3','attempts']:[])];
if(options.includes('--list')){console.log(JSON.stringify(commands));process.exit(0)}
// Resume only when the input files and browser choice have not changed.
// Movies are verified separately by full-stream decoding and archive hashes.
function fingerprint(){
 const h=require('node:crypto').createHash('sha256');
 const add=p=>{h.update(p.replaceAll('\\','/'));h.update(fs.readFileSync(p))};
 const walk=p=>{
  for(const name of fs.readdirSync(p).sort()){
   const child=path.join(p,name);
   if(fs.statSync(child).isDirectory())walk(child);
   else if(!name.endsWith('.mp4'))add(child);
  }
 };
 h.update(JSON.stringify([mode,commands]));
 for(const f of fs.readdirSync('qa').sort())if(/\.(c?js|mjs)$/.test(f)||/^reference-.*\.json$/.test(f))add('qa/'+f);
 if(mode==='qa'){
  walk('src');add('build.cjs');add('engine/Lab5-original.html');
  for(const p of ['web/assets','web/resources'])for(const n of fs.readdirSync(p).sort())
   if(!['extra.css','studio.css','kit5.jpg'].includes(n))add(path.join(p,n))
 }else walk(modes[mode]);
 return h.digest('hex');
}
if(options.includes('--fingerprint')){console.log(fingerprint());process.exit(0)}
const dir=path.join('qa','audit','v2',mode);fs.mkdirSync(dir,{recursive:true});
const stamp=path.join(dir,'inputs.sha256'),listFile=path.join(dir,'results.json');
const hash=opts.length?null:fingerprint();
if(resume&&fs.readFileSync(stamp,'utf8')!==hash)throw Error('Suite inputs changed. Run the entire suite again.');
if(!opts.length&&!resume){fs.writeFileSync(stamp,hash);fs.writeFileSync(listFile,'[]')}
const results=resume?JSON.parse(fs.readFileSync(listFile,'utf8')).filter(r=>r.ok):[];
for(const arg of commands){
 if(resume&&results.some(r=>r.case===arg))continue;
 const [file,flags='']=arg.split(':');
 if(!/^[A-Za-z0-9]+$/.test(file)||!/^[3fsqota]*$/.test(flags))throw Error('Unknown option');
 let env={CE124_GENTLE:'1',...process.env,DIST:modes[mode],LOG:mode+'-layout'+(flags.includes('f')?'-flat':'-3d')};
 for(const key of ['LITE','UI3','QA','TAP','BOARDS','ONE','METER','KITFLAT','FLAT5','ONLY5','SKIP5','SMALL','EXTRA','STRICT','SHOTS','EXAMONLY'])delete env[key];
 if(mode==='edge')env.CE124_BROWSER='msedge';else delete env.CE124_BROWSER;
 if(mode==='lite')env.LITE='1';
 if(flags.includes('3'))env.UI3='1';
 if(flags.includes('a')){env.BOARDS='1';env.LOG=mode+'-boards'}
 if(flags.includes('t'))env.TAP='1';
 if(flags.includes('q'))env.QA='1';
 if(flags.includes('o'))env.METER='orange';
 if(flags.includes('s'))env.SMALL='1';
 if(flags.includes('f')){env.KITFLAT='1';env.FLAT5='1'}
 if(file==='bounds'){env.STRICT='1';env.EXTRA='1';if(!env.FLAT5)env.ONLY5='1'}
 const log=path.join(dir,(opts.length?'partial-':'')+arg.replace(':','_')+'.log');
 const params=file==='build'?['build.cjs','--test','--preview']:['qa/'+file+'.cjs'];
 if(file==='build'&&mode!=='qa')throw Error('Refusing to overwrite a release with test code');
 console.log(new Date().toISOString(),mode,arg);
 const t=Date.now();
 const result=cp.spawnSync(process.execPath,params,{encoding:'utf8',env,maxBuffer:16*1024*1024,timeout:720000,windowsHide:true});
 const output=[result.stdout,result.stderr,result.error?.message].filter(Boolean).join('\n');fs.writeFileSync(log,output);
 const pass=result.status===0&&!result.error;
 const r={case:arg,seconds:Math.round((Date.now()-t)/100)/10,ok:pass,code:result.status,log};
 results.push(r);
 fs.writeFileSync(path.join(dir,opts.length?'partial.json':'results.json'),JSON.stringify(results,null,2));
 console.log(pass?'PASS':'FAIL',arg,r.seconds+'s',pass?output.trim().split(/\n/).at(-1)?.slice(0,115):output.slice(0,280));
 if(!pass&&output.includes('[CE124-QA-STOP]'))break;
}
const failed=results.filter(r=>!r.ok).map(r=>r.case);
console.log(mode,'passed',results.length-failed.length,'/',results.length,failed);
if(failed.length||results.length!==commands.length)process.exitCode=1;
