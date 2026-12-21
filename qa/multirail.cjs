const assert=require('node:assert/strict');
const M=require('../src/lab5/extra-model.js');
function run(kind){
 let s=M.initial(kind),ports=Object.keys(M.ports[kind]);
 for(const p of ports)s.power[p]=s.sockets[p]=true;
 return s;
}
let s=run('cmp'),cases=0;
for(const h1 of ['5','0','D','3.3'])for(const h2 of ['5','0','D','3.3'])for(const h3 of ['−12 V','GND']){
 Object.assign(s,{h1,h2,h3,pot3:2500});
 for(let bits=0;bits<8;bits++){
  const j2=!!(bits&1),j3=!!(bits&2),j4=!!(bits&4);
  s.power={J2:j2,J3:j3,J4:j4};
  const valid=j2&&(j3||h1!=='5'&&h2!=='5')&&(j4||h1!=='3.3'&&h2!=='3.3');
  const x=M.measure(s);
  assert.equal(!M.missing(s),valid);
  if(!valid)assert.equal(x.out,null);
  else if(h1===h2)assert.equal(x.out,h3==='GND'?null:0);
  else assert.equal(x.out,x.plus>x.minus?10:h3==='GND'?1.5:-10);
  cases++
 }
}
console.log(cases,'comparator combinations, missing rails, equality, H3 polarity');
s=run('adc');
for(let i=0;i<=5000;i++){
 s.pot5=i;const x=M.measure(s);
 assert.equal(x.code,['100','011','010','001','000'][Math.min(4,Math.floor(i/1000))]);
 assert.ok(Math.abs(x.vin-i*.0024)<1e-10);
}
for(const j of ['J5','J6'])for(const k of ['sockets','power']){
 s[k][j]=false;assert.equal(M.measure(s).code,null);
 if(j==='J6')assert.equal(M.measure(s).vin,12);
 s[k][j]=true;
}
Object.assign(s,{vpp:12,frequency:1,offset:6,lead:{gen:'T15',ret:'T16',tip:'T15',gnd:'T16'}});
assert.ok(M.outputError(s));s.hd.HD2=false;assert.equal(M.outputError(s),'');
s.output=true;
for(let phase of [.25,.75]){
 s.phase=phase;const a=M.measure(s);
 assert.equal(a.code,phase===.25?'000':'100');assert.equal(a.scope.pk,12)
}
s.offset=0;assert.ok(M.outputError(s));s.offset=6;s.probe=1;
assert.equal(M.measure(s).scope.match,false);
console.log('5001 ADC settings, blind encoder, HD2, generator and probe check');
s=run('wien');s.mode='Ω';s.lead={red:'P4',black:'P5',tip:'T14',gnd:'T13'};
assert.equal(M.measure(s).meter.value,undefined);
for(const [pos,status] of [[3000,'low'],[3340,'sine'],[3395,'sine'],[3396,'clip'],[3397,'clip'],[4500,'clip']]){
 s.pot6=pos;assert.equal(M.measure(s).status,status)
}
for(let bits=0;bits<8;bits++){
 for(let i=0;i<3;i++)s.hd['HD'+(3+i)]=!!(bits&1<<i);
 s.power.J7=true;assert.equal(M.measure(s).ready,bits===7);
 s.power.J7=false;assert.equal(M.measure(s).meter.value,bits?undefined:4500);
}
s.hd={};s.lead={red:'P6',black:'P5'};assert.equal(M.measure(s).meter.value,500);
assert.ok(Math.abs(M.freq-1591.5494)<.001);
console.log('Wien feedback, frequency and all 8 jumper states with J7 on and off');
