// Runs only in QA builds. It never calls demoSetup, expectedFields or alters an answer.
window.labQA.walk=function(id,j,i,device,frequency){
 const must=(cond,why)=>{if(!cond)throw Error(why+' · '+$('note').textContent.slice(0,150))};
 function press(key){
  const root=$('dialog').open?$('dialog'):document;
  const a=[...root.querySelectorAll('[data-act="'+key+'"]')].find(b=>!b.disabled);
  must(a,'cannot click '+key+' on '+($('dialog').open?$('modalTitle').textContent:'desk'));
  a.click()
 }
 const field=(id,val)=>{const e=$(id);must(!!e,'missing input '+id);e.value=String(val).replace('.',',');e.dispatchEvent(new Event('input',{bubbles:true}))};
 const shut=()=>{if($('dialog').open)press('close')};
 must(mode==='free','unexpected mode');
 if($('dialog').open)shut();
 switchTask(id,j,i);
 let t=task(),k=keyRow();
 const set=a=>a.type==='ac'?null:({dio:11,ohm:4,dc:2,cap:5,amp:a.u==='µA'?8:device?6:7})[a.type];
 if(!isAC()){
  act('meterMenu');press('meter'+device);press('scale-'+set(t));shut()
 }
 const supply=!!circ.ps&&!['dio','cap','ohm'].includes(t.type);
 if(supply||t.open){
  act('supplyMenu');
  if(circ.j5&&supply)press('switch-'+(t.ps??circ.ps));
  if(supply)press('sjack-'+((t.ps??circ.ps)===5&&circ.j5?circ.j5:circ.j));
  if(t.open)press('hd-'+t.open);shut()
 }
 if(t.diff){act('diffMenu');press('diff1')}
 if(t.pot!=null){field('potNumber',t.pot);press('potApply');must(pot===t.pot,'POT rejected '+t.pot+' got '+pot)}
 if(isAC()||circ.dcGen){
  act('genMenu');
  field('formWave',isAC()?'Sine':'DC');field('formOffset',isAC()?0:t.gate);
  if(isAC()){field('formAmp',generatorVpp(circ,t));field('formHz',frequency??t.f)}
  press('applyGen');must(!$('dialog').open,'generator did not accept inputs')
 }
 let wires=Array(8).fill(0);
 if(isAC()||circ.dcGen)Object.assign(wires,t.math?[13,14,18,16,17,16]:t.wires||circ.circuit);
 if(!isAC()){wires[6]=t.a;wires[7]=t.b}
 for(const i of [0,2,4,6])if(wires[i]){
  act('pins');press('chooseLead-'+i);press('pin-'+i+'-'+wires[i]);press('pin-'+(i+1)+'-'+wires[i+1]);
  must(!$('dialog').open&&leadAt(i)===wires[i]&&leadAt(i+1)===wires[i+1],'pair '+i+' not connected')
 }
 if(supply)press('power');
 if(isAC()||circ.dcGen)press('output');
 if(isAC()){
  act('scopeMenu');press('auto');press('measure');
  if(t.math)press('math');
  shut()
 }
 must(checkList().every(a=>a.ok),JSON.stringify(checkList().filter(x=>!x.ok).map(x=>x.text+' '+x.detail)));
 must($('formRead'),'form not offered');
 const shown=vmRead(),num=x=>parseFloat(x)*(/ mV/.test(x)?.001:/ kHz/.test(x)?1000:/ MHz/.test(x)?1000000:1);
 let answer;
 if(!isAC()){
  let [s,u]=shown;
  answer=[s==='OL'?'ol':+s*({'nF':.001,'mV':.001,'kΩ':1000,'A':1000,'µA':1}[u]??1)];
 }else{
  let a=num(read(0,4)),b=num(read(1,4)),f=num(read(1,1));
  if(t.math){
   const vals=Array.from({length:1024},(_,n)=>sig(0).fn(n/1024)-sig(1).fn(n/1024));
   let v=mathDisplay().split(' · ');must(Math.abs(num(v[0])-(Math.max(...vals)-Math.min(...vals)))<.005,'incorrect math Pk-Pk');must(num(v[1])===2*t.f,'incorrect math frequency');
   answer=[num(v[0]),num(v[1])]
  }else if(t.rect)answer=[a,b,f];
  else{
   // The common emitter and source circuits invert. Clipped waves ask for magnitude.
   const invert=['ce1','ce2','jfet','mos'].includes(circ.id);
   answer=[a,b,+((invert&&!sys.spec.clip?-1:1)*b/a).toPrecision(4)]
  }
 }
 const enter=()=>$('formRead').requestSubmit();
 if(!record[k]){
  field('n0','');enter();must(!record[k],'accepted empty');
  field('n0','không phải số');enter();must(!record[k],'accepted invalid');
  if(typeof answer[0]==='number'&&answer[0]>0){field('n0',-answer[0]);enter();must(!record[k],'wrong sign accepted')}
 }
 answer.forEach((n,a)=>field('n'+a,n));
 const before={display:!isAC()?shown:[read(0,4),read(1,4),read(1,1)],answer};
 enter();must(!!record[k],'grade refused '+JSON.stringify(before)+' / '+$('feedback')?.textContent);
 const row=record[k];
 if(t.rect){
  must(Math.abs(row['Vin tại KIT (Vpp)']-t.pp)<.001&&row['Cài máy (Vpp)']>t.pp,'incorrect input at load');
  must(row['Vin yêu cầu (Vpp)']===t.pp,'wrong rectifier target')
 }
 must(!Object.values(row).some(x=>String(x).includes('NaN')||String(x).includes('Infinity')),'invalid row');
 if($('dialog').open)shut();
 return {k,...before}
};
window.labQA.tasks=()=>circuits(lab).flatMap(c=>c.units.flatMap((u,j)=>u.steps.map((t,i)=>[c.id,j,i,t.name])));
window.labQA.export5=()=>downloadData(Object.values(record));

