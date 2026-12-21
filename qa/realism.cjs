// Cross-check the same functions that are bundled in the browser. No GUI,
// network or LTspice required when using the checked-in reference sweeps.
const fs=require('node:fs'),assert=require('node:assert/strict');
const cp=require('node:child_process');
const arg=process.argv.slice(2);
const old=arg.includes('--baseline'),detail=arg.includes('--rows');
const read=name=>{
 const f='src/'+name+'.js';
 return old&&!name.startsWith('lab5/')?cp.execFileSync('git',['show','122224e:'+f],{encoding:'utf8'}):fs.readFileSync(f,'utf8');
};
const sources=['catalog',...old?[]:['ce2-grid'],'model','device-common'].map(read).join('\n');
const wave=read('devices').match(/^function wave\(.*$/m)[0];
const {mapOf,network,stats,getSpectrum,book,generatorVpp,rectVinPP,d2Drop}=Function(sources+'\n'+wave+'\nreturn {mapOf,network,stats,getSpectrum,book'+(old?'':',generatorVpp,rectVinPP,d2Drop')+'}')();
const stage=Function('const clamp=(x,l,h)=>Math.max(l,Math.min(x,h));'+read('lab5/amplifier')+';return stage5')();
const amp=require('./reference-amp.json'),bjt=require('./reference-bjt.json'),rect=require('./reference-rect.json');
const results={},checks=[];
const n=x=>Number(x.toPrecision(6));
const abs=Math.abs;
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
function report(label,values,expected,scale=1){
 const diff=values.map(([v,ref])=>[abs(v-ref)*scale,ref===0?null:100*abs(v-ref)/abs(ref)]);
 const a=diff.map(x=>x[0]),b=diff.map(x=>x[1]).filter(x=>x!=null);
 const m={count:values.length,mae:n(mean(a)),max:n(Math.max(...a)),maxPct:b.length?n(Math.max(...b)):null};
 results[label]=m;
 console.log(label,m.count,m.mae,m.max,m.maxPct);
 if(expected!=null)checks.push([Math.max(...a)<expected,label+' max '+m.max+' >= '+expected]);
}
function check(x,s){checks.push([x,s])}
function measure(id,s,v,f,p=0){
 const c=mapOf(id),b=network(c,s,p,f);
 const a=getSpectrum(c,b,{v,f,w:'Sine',p:0,o:0,hi:true},true,true);
 return {b,a,vin:stats(a.trace[c.circuit[2]],f),vout:stats(a.out,f)};
}
console.log(old?'Original 122224e':'Current','| count, MAE, max absolute error, max relative error (%)');
const data=bjt.map(t=>{
 const {a,vin,vout}=measure(t.kind,t.v,t.pp,t.f,t.p);
 if(detail)console.log(t.kind,t.v,t.p,t.f,t.pp,n(vin.pp),t.basepp,n(vout.pp),t.outpp,a.clip);
 if(t.kind==='ce2')check(a.notes.includes('LTspice'),'missing grid');
 return {...t,i:vin.pp,o:vout.pp};
});
for(const c of ['ce1','ce2','cc','all']){
 const rows=c==='all'?data:data.filter(t=>t.kind===c);
 report(c+'/B mV',rows.map(t=>[t.i,t.basepp]),3,1000);
 report(c+'/Vo mV',rows.map(t=>[t.o,t.outpp]),80,1000);
}
// Independent reading from a single report. Only output was photographed.
// Do not treat an unverified generator voltage as a calibration target.
const kitCE2=[[12,1000,1.56,.230],[12,2500,1.52,.114],[12,5000,1.21,1.02],[12,7500,.991,.264],
 [5,1000,.307,.21],[5,2500,.306,.254],[5,5000,.306,.324],[5,7500,.307,2.88]];
const observed=kitCE2.map(([s,p,ie,vo])=>{
 const {b,vout}=measure('ce2',s,.2,1e4,p);
 if(detail)console.log('Kit CE2',s,p,n(b.row['IE (mA)']),ie,n(vout.pp),vo);
 return {dc:[b.row['IE (mA)'],ie],ac:[vout.pp,vo]};
});
report('Lab3/Kit CE2 IE mA',observed.map(o=>o.dc));
report('Lab3/Kit CE2 Vo V',observed.map(o=>o.ac));
report('Lab3/CE2 off-grid Vo mV',data.filter(t=>t.kind==='ce2'&&t.p%400).map(t=>[t.o,t.outpp]),4,1000);
const rr=rect.filter(t=>t.target==null||!old).map(t=>{
 const {vin,vout,a}=measure(t.bridge?'bridge':'half',0,t.vpp,50);
 if(t.target){
  const c=mapOf(t.bridge?'bridge':'half');
  const task=c.units[0].steps.find(u=>u.pp===t.target);
  assert.equal(generatorVpp(c,task),t.vpp);
  check(abs(vin.pp-t.target)<.001&&abs(t.vinpp-t.target)<.002,'loaded target');
  check(abs(rectVinPP(t.target,c.full)-t.target)>.1,'uncompensated source');
 }
 if(detail)console.log(t.bridge?'bridge':'half',t.vpp,n(vin.pp),t.vinpp,n(vout.pp),t.outpp,n(vout.mean),t.meanout);
 check(a.outF===(t.bridge?100:50),'incorrect frequency');
 if(t.bridge)for(let j=0;j<200;j++)check(abs(a.trace[18](j/200)-a.trace[17](j/200)-a.out(j/200))<1e-7,'bridge direction');
 return {...t,vin,vout};
});
const nominal=rr.filter(t=>!t.target);
report('Lab2/Vin mV',nominal.map(t=>[t.vin.pp,t.vinpp]),10,1000);
report('Lab2/Vo mV',nominal.map(t=>[t.vout.pp,t.outpp]),25,1000);
if(!old){
 report('Lab2/target Vin mV',rr.filter(t=>t.target).map(t=>[t.vin.pp,t.target]),1,1000);
 report('Lab2/target Vo vs LT mV',rr.filter(t=>t.target).map(t=>[t.vout.pp,t.outpp]),25,1000);
}
report('Lab2/Vo mean mV',nominal.map(t=>[t.vout.mean,t.meanout]),10,1000);
// Resistance and Vd from independent rows of a public Lab 02 report.
// Use the stated source voltage; compute I by KVL, not by copying the I column.
// The 10.45 kΩ point is above the 10.1 kΩ range of the training POT.
const ivSamples={
 d1:[12.23,[[1984,5.148],[2980,5.139],[4006,5.134],[4973,5.131],[6012,5.127],[7990,5.124],[8940,5.122]]],
 d3:[5.174,[[520.05,.256],[1010,.237],[1931,.220],[3007,.209],[4593,.197],[6005,.190],[8930,.170]]]
};
for(const [key,[supply,rows]] of Object.entries(ivSamples)){
 const c=mapOf(key);
 report('Lab2/KIT '+key+' mV',rows.map(([r,y])=>[network(c,supply,r-c.fixed).row['VD (V)'],y]),10,1000);
}
const d3=mapOf('d3');
report('KIT15/1N5819 mV',[[network(d3,5.210,787-d3.fixed).row['VD (V)'],.238]],10,1000);
// KIT 03, 5.131 V. D2 at 1072, 4062 and 8150 Ω is used by the model.
// The five D2 readings here and all ten D3 readings are out of sample.
const kit03={
 d2:[[2081,2.787],[3081,2.662],[5077,2.520],[6043,2.470],[7090,2.425]],
 d3:[[1043,.239],[2109,.219],[3043,.210],[4086,.202],[5032,.197],[6020,.190],[7080,.186],[8060,.183],[9110,.179],[9630,.178]]
};
for(const [key,rows] of Object.entries(kit03)){
 const c=mapOf(key);
 const values=rows.map(([r,y])=>{
  const x=network(c,5.131,r-c.fixed).row['VD (V)'];
  if(detail)console.log('Kit 03',key,r,n(x),y);
  return [x,y];
 });
 report('KIT03/'+key+' mV',values,key==='d2'?15:6,1000);
}
if(!old){
 const d2=mapOf('d2');
 const vd=(r,v)=>network(d2,v,r-d2.fixed).row['VD (V)'];
 check(abs(d2Drop(.076)-3.3)<1e-6,'D2 nominal test current');
 check(vd(100,0)===0,'D2 unpowered');
 for(const [r,y] of [[1072,3.003],[4062,2.586],[8150,2.387]]){
  const v=vd(r,5.131);
  check(abs(v-y)<1e-6&&vd(r-.01,5.131)>v&&vd(r+.01,5.131)<v,'D2 continuity at '+r);
 }
 let last=Infinity,lastI=Infinity;
 for(let r=100;r<=10100;r+=10){
  const v=vd(r,5),i=(5-v)/r;
  assert(v>0&&v<3.3&&i>0&&i<lastI&&v<last,'D2 reverse curve R='+r);
  last=v;lastI=i;
 }
 check(last>2&&lastI<.00034,'D2 at end of travel');
}
// Nominal 12 V circuit on a particular training board. Q2 uses the observed
// supply and is fitted at 2.99 and 3.49 V only. Exclude these from validation.
const q2=[[3.09,12.31],[3.19,12.03],[3.29,11.31],[3.39,9.34],[3.59,.04],[3.69,.01]];
report('Lab4/Q2 VDS V',q2.map(([vg,vd])=>[network(mapOf('survey'),12.49,0,1,vg).row['VDS (V)'],vd]),.2);
const groups=[
 ['jfet','Lab4/JFET-local',[[.511,.31],[-.088,1.917],[-.12,3.835],[-.16,5.752],[-.2,7.669]]],
 ['jfet','Lab4/JFET-public',[[.5182,.0313],[-.0759,2.015],[-.1159,4.03],[-.1521,6.05],[-.1899,8.061]]],
 ['mos','Lab4/Q3',[[0,12.3],[2.14,12.2],[2.805,12.19],[3.47,.09],[4.47,0]]]
];
for(const [id,name,values] of groups){
 const c=mapOf(id),r=c.q.map(t=>network(c,12,t.pot).row);
 report(name+' VGS V',r.map((x,j)=>[x['VGS (V)'],values[j][0]]),.03);
 report(name+' VDS V',r.map((x,j)=>[x['VDS (V)'],values[j][1]]),.52);
}
if(!old){
 const measured=amp.map(t=>{
  const m=stage(t.k,t.r),a=m.point(t.o-t.v/2),b=m.point(t.o+t.v/2),span=m.span(t.v,t.o);
  const i=abs(a.vi-b.vi),o=abs(a.vo-b.vo);
  if(t.tag==='regular')check(!span.clip,'clipped ticket');
  if(t.tag==='lower')check(span.clip,'missed clipping');
  if(detail)console.log(t.tag,t.k,t.r,t.v,n(i),t.vin_pp,n(o),t.vout_pp,span.clip);
  return {...t,i,o,invalid:span.undefinedInput};
 });
 for(const [tag,lim] of [['regular',.5],['lower',3],['extra',3],['knee',4],['loaded',2],['upper',null],['overdrive',null]]){
  const q=measured.filter(t=>t.tag===tag);
  report('Lab5/'+tag+' Vin mV',q.map(t=>[t.i,t.vin_pp]),lim,1000);
  report('Lab5/'+tag+' Vo mV',q.map(t=>[t.o,t.vout_pp]),lim,1000);
 }
 const invalid=measured.filter(t=>t.invalid),supported=measured.filter(t=>!t.invalid);
 console.log('Guarded outside input range',invalid.length,'of',measured.length);
 report('Lab5/valid-domain Vin mV',supported.map(t=>[t.i,t.vin_pp]),.35,1000);
 report('Lab5/valid-domain Vo mV',supported.map(t=>[t.o,t.vout_pp]),4,1000);
 check(invalid.length===6&&invalid.every(t=>t.k===1&&t.vout_pp<.05),'overdrive boundary');
 const m=require('../src/lab5/extra-model.js'),s=m.initial('adc');
 s.power=s.sockets={J5:true,J6:true};
 for(const [v,code] of [[0,'100'],[2.45,'011'],[5,'010'],[7.37,'001'],[9.8,'000']]){
  s.pot5=5000*v/12;check(m.measure(s).code===code,'ADC '+v);
 }
 report('Wien Hz',[[m.freq,1585]],7);
 const count=[1,2,3,4].map(i=>book.filter(c=>c.lab===i).flatMap(c=>c.units.flatMap(u=>u.steps)).length);
 console.log('Lab1-4',count);
 assert.deepEqual(count,[40,144,86,102]);
 assert.equal(bjt.length,32);assert.equal(rect.length,16);assert.equal(amp.length,71);
 const failed=checks.filter(x=>!x[0]).map(x=>x[1]);
 assert.deepEqual([...new Set(failed)],[]);
 console.log('PASS',checks.length,'comparisons and constraints');
}
