// Check the Lab 1 grading predicate for both virtual meters, all probe pairs,
// and lifted probes. The truth table is independent of the generated checklist.
const fs=require('node:fs'),A=require('node:assert/strict');
const src=['catalog','model','equipment','practice'].map(f=>fs.readFileSync('src/'+f+'.js','utf8')).join('\n');
const run=Function('A',src+'\n'+String.raw`
let vmIndex=0,vmTone=0,genOff=false;
const runChecks=()=>{
 let seen=new Set(),checks=0,accepted=0,wrongRange=0;
 const required={
  r:[[1,2],[3,4],[5,6],[7,8],[9,10],[11,12]],
  pot:[[13,15],[13,14],[14,15]],cap:[[16,17],[19,18],[20,21]],
  diode:[[23,22],[22,23],[25,24],[24,25]],
  bjt:[[32,34],[34,32],[32,33],[33,32],[33,34],[34,33],[37,35],[35,37],[36,35],[35,36],[36,37],[37,36]],
  fet:[[28,27],[27,28],[26,28],[28,26],[26,27],[27,26],[30,31],[31,30],[29,31],[31,29],[29,30],[30,29]]
 };
 lab=1;gens=[gen(),gen()];
 for (const [id,pairs] of Object.entries(required)){
  circ=mapOf(id);let pos=0;
  for(const [u,unit] of circ.units.entries())for(const [j,t] of unit.steps.entries()){
   unitIndex=u;lineIndex=j;
   const [x,y]=pairs[pos++];seen.add(x);seen.add(y);
   A.deepEqual([t.a,t.b],[x,y],id+' '+t.name);
   pot=t.pot??5000;
   const either=id==='r'||id==='pot'||(id==='cap'&&x!==19);
   for(vmIndex=0;vmIndex<2;vmIndex++){
    vmState=t.type==='ohm'?4:t.type==='cap'?5:vmIndex?11:4;
    vmTone=t.type==='dio'&&!vmIndex?2:0;
    for(let a=0;a<=37;a++)for(let b=0;b<=37;b++){
     ends[6]=a?Tn(a):null;ends[7]=b?Tn(b):null;
     const pass=checkList().every(k=>k.ok);
     const expected=(x===a&&y===b)||(either&&x===b&&y===a);
     if(pass!==expected)throw new Error([id,t.name,vmIndex,a,b,pass,expected].join(' '));
     checks++;if(pass)accepted++;
    }
    ends[6]=Tn(x);ends[7]=Tn(y);
    vmTone=0;vmState=t.type==='ohm'?5:4;
    A.ok(!checkList().every(k=>k.ok));wrongRange++;
   }
  }
  A.equal(pos,pairs.length);
 }
 A.equal(seen.size,37);A.equal(accepted,102);
 return {checks,accepted,wrongRange,terminals:seen.size};
};
return runChecks();
`);
console.log('Lab 1 · pair tests',run(A));

