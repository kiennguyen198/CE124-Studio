const fs=require('fs'), assert=require('node:assert/strict');
const src=n=>fs.readFileSync('src/'+n+'.js','utf8').replace(/^\ufeff/,'');
let M=Function(src('catalog')+src('model')+'\nreturn {book,network,rectOut,testPassive,mapOf,fetModel};')();
for(let c of M.book){
 let counts=c.units.flatMap(u=>u.steps).length;
 let b=M.network(c,c.ps||0,0,10000,2.9);
 for(let t of c.units.flatMap(u=>u.steps)){
  if(t.type==='ac'||c.dcGen)for(let p of c.circuit)assert(c.nt.includes(p),c.id+' incorrect circuit pin '+p);
  if(t.a)for(let p of [t.a,t.b])assert(c.nt.includes(p),c.id+' incorrect probe '+p);
  if(c.lab===1)assert.equal(M.testPassive(c.lab,c.id,t.a,t.b,t.type,t.pot||0,c)==null,!!t.ol,t.name);
 }
 if(c.lab===3){
  const [ib,ic,ie]=b.currents;
  assert(Math.abs(ib+ic-ie)<.00001);assert(b.node[c.B]>b.node[c.E]);
  assert(Math.sign(b.av)===(c.id==='cc'?1:-1));
  console.log(c.id,counts,b.av,b.row['VCE (V)'],b.row['IC (mA)']);
 }else console.log(c.id,counts,c.q?.map(q=>[q.value.toFixed(4),q.pot]));
 for(let s of [0,5,12])for(let f of [100,1e3,1e4])for(let pot of [0,1,1000,10000,1e6]){
  if(pot>(c.limit||0))continue;
  let b=M.network(c,s,pot,f,2.88);
  for(let x of Object.values(b.row))if(typeof x==='number')assert(Number.isFinite(x),c.id);
  if(c.lab===4){
   assert(Math.abs(b.row['VDS (V)']+b.row['ID (mA)']*(c.rd+c.rs)/1e3-s)<.000001);
   assert(b.row['VDS (V)']>=-.00001);
  }
 }
}
let m=M.mapOf('survey'),v=-1;
for(let n=0;n<701;n++){let y=M.network(m,12,0,1e4,n/100).row['ID (mA)'];assert(y>=v);v=y}
assert(M.rectOut(6,false)>5);assert(M.rectOut(6,true)<M.rectOut(6,false));assert.equal(M.rectOut(-6,false),0);assert.equal(M.rectOut(-6,true),M.rectOut(6,true));
console.log(M.book.length,'sections',M.book.flatMap(c=>c.units).length,'units',M.book.flatMap(c=>c.units.flatMap(u=>u.steps)).length,'rows');

