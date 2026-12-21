const fs=require('fs'),path=require('path'),esbuild=require('esbuild');
const read=f=>fs.readFileSync(f,'utf8').replace(/^\ufeff/,'');
const out=process.argv.includes('--preview')?'qa/work/':'web/';
fs.mkdirSync(out+'js',{recursive:true});
if(out!=='web/')for(const n of ['assets','resources'])fs.cpSync('web/'+n,out+n,{recursive:true});
const write=(f,s)=>fs.writeFileSync(out+f,s);
const userTest=process.argv.includes('--test');
write('js/config.js','window.withVideos=true;\n');
write('ban.html',read('src/ban.html'));write('assets/studio.css',read('src/studio.css'));
for(const flat of [false,true]){
 let list=['catalog','ce2-grid','model','device-common','devices','equipment','practice','exam','board','artwork','plates',...(flat?['screens','plate-flat','flat']:['world','machines','vom','cables','parts','three-kit']),'ui','prep','references','bjt-report','sheet','menus','main'];
 let source=list.map(f=>'// '+f+'\n'+read('src/'+f+'.js')).join('\n');
 if(userTest&&fs.existsSync('qa/probe.js'))source+='\n'+read('qa/probe.js')+'\n'+read('qa/walk.js');
 esbuild.buildSync({stdin:{contents:source,loader:'js',sourcefile:flat?'flat-source.js':'bench-source.js',resolveDir:path.resolve('src')},bundle:true,platform:'browser',format:'iife',target:'es2020',minify:!userTest,legalComments:'none',outfile:out+'js/'+(flat?'flat':'bench')+'.js'});
}
write('lab5-extra.html',read('src/lab5/extra.html'));
write('assets/extra.css',read('src/lab5/extra.css'));
esbuild.buildSync({entryPoints:['src/lab5/extra.js'],bundle:true,platform:'browser',format:'iife',target:'es2020',minify:!userTest,legalComments:'none',outfile:out+'js/extra.js'});
// Images and original HTML are immutable. Rebuild Lab 5 from its matching source.
let old=read('engine/Lab5-original.html')
 .replace('</title>', '</title><link rel="icon" href="assets/icon.svg">');
// Reuse the board photo embedded in the original gallery, no external requests.
const gallery=JSON.parse(old.match(/<script [^>]*id="photoSet"[^>]*>(.*?)<\/script>/s)[1]);
write('assets/kit5.jpg',Buffer.from(gallery[2].split(',')[1],'base64'));
const files5=['base','world','machines','kit','cables','amplifier','work','inputs','spice','spice-edge','compare','guide','session','table','quick','pads','flat','control'];
const code5='const kitImage5="data:image/jpeg;base64,'+fs.readFileSync('src/lab5/plate5.jpg').toString('base64')+'";'+read('src/device-common.js')+'\n'+files5.map(f=>read('src/lab5/'+f+'.js')).join('\n')+
  (userTest?'\n'+read('qa/probe5.js'):'');
const app5=esbuild.buildSync({stdin:{contents:code5,loader:'js',resolveDir:path.resolve('src/lab5')},bundle:true,platform:'browser',format:'iife',target:'es2020',minify:true,legalComments:'none',write:false}).outputFiles[0].text;
const start5=old.lastIndexOf('<script>'),end5=old.indexOf('</script>',start5);
if(start5<0||end5-start5<500000)throw Error('Missing Lab 5 application template');
old=old.slice(0,start5+8)+app5.replace(/<\/script/gi,'<\\/script')+old.slice(end5);
old=old.replace('<header><svg','<header><a href="index.html" class="backLabs" aria-label="Trở về 5 lab" title="Trở về danh sách 5 lab"><svg').replace('</small></strong>','</small></strong></a>').replace('</style>','.backLabs{color:inherit;text-decoration:none;display:flex;align-items:center;gap:6px}.backLabs:hover{color:#82ebd0}.backLabs:before{content:"‹";font-size:21px;color:#82ebd0}@media(max-width:860px){.backLabs:before{font-size:18px}.backLabs svg{display:none}.backLabs{font-size:12px}.backLabs small{display:none!important}}</style>')
.replace('</style>',()=>read('src/lab5/mobile.css')+'</style>');
old=old.replace('<div class="form"><label>Vin · Vpp','<div id="answer5" hidden><div class="form"><label>Vin · Vpp')
 .replace('>Kiểm tra</button> <button id="save">','>Kiểm tra</button></div> <button id="save">')
 .replace('<div id="how"></div>','<div id="how"></div><div id="issue5" hidden></div>');
if(!old.includes('id="answer5"')||!old.includes('id="issue5"'))throw Error('Lab 5 form changed');
old=old.replace('</body>',`<script>try{localStorage.setItem('ce124.studio.v1.last','5')}catch{}</script></body>`);
write('lab5.html',old);write('THREE-LICENSE.txt',read('node_modules/three/LICENSE'));
const homeStore=esbuild.buildSync({entryPoints:['src/progress.js'],bundle:true,format:'iife',globalName:'progressStore',target:'es2020',minify:true,write:false}).outputFiles[0].text;
write('index.html',read('src/index.html').replace('<!-- progress-store -->',()=>'<script>'+homeStore+'</script>'));
fs.copyFileSync('src/HUONG-DAN.txt',out+'HUONG-DAN.txt');
console.log('Built '+(userTest?'QA':'release'));
