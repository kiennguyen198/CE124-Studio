const shortN=(v,d=4)=>Number.isFinite(v)?String(+v.toFixed(d)):'—';
const roundN=(v,d=5)=>Number.isFinite(v)?+v.toFixed(d):v;
const ohms=n=>n>=1e6?shortN(n/1e6,6)+' MΩ':n>=1e3?shortN(n/1000,3)+' kΩ':n+' Ω';
const fmtV=(v,u='V')=>Math.abs(v)<1&&v?shortN(v*1e3,3)+' m'+u:shortN(v,4)+' '+u;
const cleanText=s=>String(s??'').replace(/[&<>"']/g,a=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a]));
const dec=s=>numberInput(s);
const near=(x,t,relative=.008,absolute=.00001)=>Number.isFinite(x)&&Math.abs(t-x)<=Math.max(absolute,Math.abs(t)*relative);
function expectedScale(){
 return ({amp:task().u==='µA'?8:7,dc:2,dio:11,cap:5,ohm:4})[task().type];
}
function rangeName(k){return ({0:'OFF',1:'V AC',2:'V DC',3:'mV DC',4:'Ω',5:'Điện dung',6:'A',7:'mA',8:'µA',11:'Diode'})[k]||'Khác'}
const meterMode=()=>vmTone===2?11:vmTone===1?'beep':vmState;
function modeTitle(){return meterMode()==='beep'?'Thông mạch':rangeName(meterMode())}
function measuredPot(){
 const t=task();
 if(!t.point||t.sample==null||mode!=='free')return null;
 for(const [i,step] of U0().steps.entries()){
  if(i===lineIndex||step.sample!==t.sample)continue;
  const r=recordedStep(i),v=r?.['POT (Ω)'];
  if(r?.['Mẫu']===t.sample+1&&Number.isFinite(v))return v;
 }
 return null;
}
function potReady(){
 const t=task();
 if(t.pot==null)return true;
 if(t.sample!=null&&!t.point)return pot===t.pot;
 const saved=measuredPot();if(saved!=null)return pot===saved;
 if(t.point) {
  const x=network(circ,12,pot,1e4).row[t.axis+' (V)'];
  return Math.abs(x-t.target)<(circ.id==='jfet'?.014:.003);
 }
 return Math.abs(pot-t.pot)<=Math.max(1,t.pot*.001);
}
function targetDescription() {
 let t=task(),out=[];
 if(needPS()&&(isAC()||!t.name.endsWith(' · '+wantedPS()+' V')))out.push(wantedPS()+' V');
 if(U0().ticket)out.push('Hình '+U0().ticket.figure+' · Thăm '+U0().ticket.code);
 if(t.gate!=null)out.push('Mức đặt '+t.gate+' V');
 if(t.point)out.push('Điểm '+t.point+' · '+t.axis+' ≈ '+shortN(t.target,3)+' V');
 else if(t.pot!=null)out.push('POT'+circ.pot+' = '+ohms(t.pot));
 if(t.rect)out.push('Vin tại KIT '+fmtV(t.pp,'Vpp')+' · sin '+hz(t.f)+' · 0 V');
 else if(isAC())out.push('Sin '+fmtV(t.pp,'Vpp')+' · '+hz(t.f)+' · 0 V');
 else out.push((t.gate!=null&&t.name===t.gate+' V'?'VDS':t.name)+' · '+rangeName(expectedScale()));
 return out.join('  /  ');
}
function compareDevice() {
 let t=task(),g=liveGen(),result=[];
 if(genOff)result.push('bật máy phát');
 if(genPort<0)result.push('gắn BNC');
 if(buf&&gi===genPort)result.push('bấm đơn vị để xác nhận số');
 if(!g.hi)result.push('đổi Load sang HiZ');
 if(circ.dcGen){
  if(!(g.w==='DC'||(g.w==='Square'&&near(g.duty,99.09,0,.01)&&near(g.f,1)&&!g.o)))result.push('dùng DC hoặc Square 1 Hz, 99,09%');
  if(!near(g.w==='DC'?g.o:g.v/2,t.gate,0,t.sample!=null?.000001:.005))result.push('đặt mức '+t.gate+' V');
 }else {
  if(g.w!=='Sine')result.push('chọn Sine');
  if(!near(g.f,t.f,.001))result.push('Frequency '+hz(t.f));
  if(t.rect){
   if(!near(rectVinPP(g.v,circ.full),t.pp,.002))result.push('Vin tại KIT cần '+fmtV(t.pp,'Vpp')+', thử cài '+fmtV(generatorVpp(circ,t),'Vpp')+' để bù 50 Ω');
  }else if(!near(g.v,t.pp,.001))result.push('Amplitude '+fmtV(t.pp,'Vpp'));
  if(Math.abs(g.o)>.00001)result.push('Offset 0 V');
 }
 return result;
}
function scopeChecks(){
 let r=[];
 if(scopeOff)r.push('bật hiện sóng');
 if(!scope.run)r.push('nhấn Run');
 if(!scopeOff&&scope.run&&!hasTrace())r.push('Trigger Normal chưa bắt sóng, nhấn Auto Set hoặc chỉnh Level');
 for(let i of [0,1]){
  let chx='CH'+(i+1);
  if(!portOn[i]||!scope.on[i])r.push('kích hoạt '+chx);
  if(scope.probe[i]!==probeReal[i])r.push(chx+' trên máy ×'+scope.probe[i]+', đầu dò ×'+probeReal[i]);
  if(scope.inv[i])r.push('tắt Invert '+chx);
  if(scope.coupling[i]==='GND'||(task().rect&&scope.coupling[i]!=='DC'))r.push(chx+' về DC');
  if(!scope.m.some(x=>x[0]===i&&x[1]===4))r.push('Measure '+chx+' Pk-Pk');
 }
 if(task().math&&(!scope.math||scope.op!==0))r.push('Math CH1 − CH2');
 if(data&&(!r.length)&&[0,1].some(i=>read(i,4)==='?'))r.push('chỉnh Scale hoặc Auto Set để thấy đủ một chu kỳ');
 return r;
}
function checkList(){
 let t=task(),w=expectedWires(),parts=[];
 function add(text,ok,act,detail){parts.push({text,ok:!!ok,act,detail})}
 if(needPS()){
  add('Nguồn '+wantedPS()+' V · J'+expectedJ()+(circ.vH?' / H'+circ.vH:''),plugged===expectedJ()&&(!circ.vH||selectPort===wantedPS()),'supplyMenu','Chọn '+wantedPS()+' V rồi nối J'+expectedJ()+'. Chưa bật nguồn khi đang đổi jumper.');
 }else if(circ.ps)add('Cách ly nguồn KIT',!plugged&&!powerOn&&!hasOutput(),'supplyMenu','Ngắt điện và rút giắc trước khi đo điện trở.');
 if(circ.hd.length){
  const wrong=circ.hd.filter(n=>opened.has(n)!==(t.open===n));
  add(t.open?'Chỉ tháo HD'+t.open:'Đóng đủ '+circ.hd.length+' jumper',!wrong.length,'jumpers',wrong.length?'Ngắt điện rồi '+wrong.map(i=>(opened.has(i)?'đóng HD':'tháo HD')+i).join(', ')+'.':'');
 }
 if(!isAC()){
  let k=expectedScale(),isOK=meterMode()===k||(k===7&&vmIndex&&vmState===6)||(k===2&&vmState===3);
  let jack=t.type==='amp'?(vmIndex?(t.u==='µA'?'VΩµA':'A'):'mA/µA'):'VΩ';
  const vmRange=k===7&&vmIndex?'A (đọc mA)':rangeName(k);
  add('VOM · '+vmRange+' · '+jack,isOK&&vmPorts.every(Boolean)&&keySlot()===redJack&&!hold,'meterMenu',
   hold?'Tắt HOLD để đồng hồ đọc lại.':('Đen vào COM, đỏ vào '+jack+'. Chọn '+vmRange+'.'+(t.type==='dio'&&!vmIndex?' Trên ZOYI, chọn Ω rồi bấm SELECT hai lần.':'')));
 }
 if(needsGenerator()){
  const miss=compareDevice();
  add(circ.dcGen?'Máy phát · DC '+t.gate+' V':'Sine · '+hz(t.f)+(t.rect?' · Vin KIT ':' · ')+fmtV(t.pp,'Vpp'),!miss.length,'genMenu',miss.join(', ')+'.');
  if(circ.full)add(t.diff?'CH2 · vi sai ảo':'Hai mass chung và Math',differential===!!t.diff,'diffMenu',t.diff?'Chọn CH2 vi sai ảo để đo giữa DC+ và DC−.':'Chọn hai đầu dò thường, cùng nối mass T16.');
 }
 for(let i of [0,2,4,6])if(w[i]){
  let group=i===0?'Máy phát':i===6?'VOM':'CH'+i/2;
  let pins=Tn(w[i])+' → '+Tn(w[i+1]);
  add(group+' · '+pins,targetOK(i)&&targetOK(i+1),'pair'+i,
   leadName(i)+' vào '+Tn(w[i])+', '+leadName(i+1)+' vào '+Tn(w[i+1])+'.'+
   (i===6&&t.ol?' Đúng cặp chân mới chấp nhận OL.':'')+(lab===1&&t.type==='dio'&&leadAt(6)===w[7]&&leadAt(7)===w[6]?' Bấm Đảo que để đổi chiều.':'')+
   (lab===1&&circ.id==='cap'&&t.a===19?' C2 có cực dương ở T19.':''));
 }
 const saved=measuredPot();
 if(saved!=null)add('POT'+circ.pot+' · '+ohms(saved),potReady(),'potFocus','Đưa POT về '+saved+' Ω để đo tiếp cùng điểm '+t.point+'.');
 else if(t.pot!=null)add('POT'+circ.pot+' · '+(t.point?t.axis+' ≈ '+shortN(t.target,3)+' V':ohms(t.pot)),potReady(),'potFocus',t.point?'Chỉnh núm, theo dõi '+t.axis+' khi phân cực. Gợi ý khoảng '+ohms(t.pot)+'.':'Lăn núm, hoặc nhập '+t.pot+' Ω ở thanh POT.');
 if(needPS())add('Bật nguồn KIT',sys.powered&&sys.v===wantedPS(),'power','Kiểm tra giắc và jumper rồi bật nguồn KIT ('+(wantedPS()===5?'SW2 · 5 V':'SW3 · V_IN')+').');
 if(needsGenerator())add('Bật Output máy phát',sys.drv,'output','Bật Output ở kênh đang cắm BNC.');
 else if(hasOutput())add('Tắt Output để đo DC',false,'output','Tắt ngõ ra trước khi đo điểm tĩnh.');
 if(isAC()){
  const miss=scopeChecks();add('Đọc Pk-Pk hai kênh',!miss.length,'scopeMenu',miss.join(', ')+'.');
  if(anyMeter())add('Nhấc que VOM',false,'lift','Nhấc hai que sau khi đo phân cực.');
 }else {
  let m=vmMeasure();add(t.ol?(t.isolated?(circ.id==='bjt'?'Kiểm tra C–E':'Kiểm tra cách điện G'):'Kiểm tra chiều ngược'):'Đọc '+t.name,(lab!==1||targetOK(6)&&targetOK(7))&&(t.ol?m.ol&&m.type===t.type:!m.err&&!m.ol&&m.type===t.type),'meterMenu',m.err||(m.ol?'VOM báo OL. Kiểm tra thang và cực tính.':'Kiểm tra lại vị trí que đo và thang đo.'));
 }
 return parts;
}
function expectedFields(){
 let t=task(),s=vmMeasure();
 if(isAC()){
  let vin=sys.channels[0].pp,vout=sys.channels[1].pp;
  if(t.math)return [['V tải Pk-Pk','V',stats(x=>sys.channels[0].fn(x)-sys.channels[1].fn(x),sys.g.f).pp],['f tải','Hz',sys.spec.outF]];
  if(t.rect)return [['Vin','Vpp',vin],['V tải','Vpp',vout],['f tải','Hz',sys.spec.outF]];
  let sign=sys.b.av<0?-1:1,ratio=vin>1e-9?vout/vin:0;
  return [['Vin','Vpp',vin],['Vout','Vpp',vout],[sys.spec.clip?'|Av| đo':'Av có dấu','',sys.spec.clip?ratio:ratio*sign]];
 }
 if(t.ol)return [['Hiển thị','', 'OL']];
 let m=s.x??0;if(t.type==='amp'&&t.u==='µA')m*=1000;
 return [[t.field||(t.gate!=null&&t.name===t.gate+' V'?'VDS':t.curve?'VD':t.point&&!t.detail?t.axis:t.name),t.u,m]];
}
function accepted(t,s,u){
 if(typeof t==='string')return s.trim().toUpperCase()===t;
 const x=dec(s);
 if(!Number.isFinite(x)||Math.abs(t)>1e-8&&x!==0&&Math.sign(x)!==Math.sign(t))return false;
 if(u==='Vpp'&&x<0)return false;
 const precision=u==='Ω'?.02:u==='µA'?.08:u==='Hz'?.1:u===''?.0005:u==='mA'?.003:u==='Vpp'?.000005:.00055;
 return near(x,t,.015,precision);
}
function rowData(){
 let t=task(),pairs=expectedFields(),r={'Lab':lab,'Mạch':circ.name,'Bài đo':U0().name,'Bước':t.name};
 if(needPS())r['Nguồn (V)']=sys.rail;
 if(circ.j5){r['Giắc đã nối']=socketList();r['Chọn nguồn']='H'+circ.vH+' → J'+plugged}
 if(circ.pot)r['POT (Ω)']=pot;
 if(needsGenerator()){r['Máy phát']=sys.g.w;if(sys.g.w!=='DC')r['f (Hz)']=sys.g.f}
 if(circ.dcGen)r['Mức DC (V)']=sys.gate;
 if(!isAC()){r['Que đỏ / đen']=ends.slice(6).join(' / ');if(circ.dcGen)r['Dây máy phát']=ends.slice(0,2).join(' / ')}
 else r['Dây phát · CH1 · CH2']=ends.slice(0,6).join(' / ');
 r['Bạn nhập']=pairs.map(([k,u],i)=>k+' = '+($('n'+i)?.value.trim()||'—')+(u?' '+u:'')).join(' · ');
 if(!isAC()){
  r['Đại lượng']=t.field|| (t.gate!=null&&t.name===t.gate+' V'?'VDS':t.curve?'VD':t.point&&!t.detail?t.axis:t.name.split(' · ')[0]);
  r['Số đo mô phỏng']=roundN(pairs[0][2],6);r['Đơn vị']=pairs[0][1];
 }else pairs.forEach(([k,u,x])=>r[k+(u?' ('+u+')':'')]=roundN(x,6));
 if(t.ref!=null){
  r['Danh định']=t.ref;
  if(circ.id==='r')r['Bù dây']=vmRel?'Có':'Không';
  r['Sai lệch (%)']=100*Math.abs(pairs[0][2]-t.ref)/t.ref;
 }
 if(t.sample!=null)r['Mẫu']=t.sample+1;
 if(t.point)r['Điểm']=t.point;
 // Other voltages and currents require their own meter readings.
 if(isAC()&&lab>=3)r['Vùng dự kiến']=sys.b.region;
 if(isAC()){
  if(t.rect){
   const atKit=stats(sys.spec.trace[circ.circuit[0]],sys.g.f);
   r['Vin yêu cầu (Vpp)']=t.pp;r['Cài máy (Vpp)']=sys.g.v;r['Vin tại KIT (Vpp)']=atKit.pp;
   r['Vin min mô hình (V)']=atKit.mn;r['Vin max mô hình (V)']=atKit.mx;
  }
  if(t.rect)r['Kiểu đo']=t.math?'Math CH1 − CH2':t.diff?'Vi sai ảo':'Hai kênh';
  if(!t.math&&!t.rect){r['Pha dự kiến']=sys.spec.clip?'Xem dạng sóng':sys.b.av<0?'Đảo':'Cùng';r['Giới hạn']=sys.spec.clip?'Có':'Không'}
  r['Nhận xét mô hình']=sys.spec.notes;
 }
 for(let k in r)if(typeof r[k]==='number')r[k]=roundN(r[k],6);
 return r;
}
// Keep old readings visible in the log. Only give credit if the saved
// reading is from the requested point and can still join its other readings.
function rawRows(){return U0().steps.map((t,i)=>record[keyRow(i)]).filter(Boolean)}
function recordedStep(i=lineIndex){
 const t=U0().steps[i],r=record[keyRow(i)];
 if(!r)return;
 if(t.rect&&(!near(r['Vin tại KIT (Vpp)'],t.pp,.00201)||r['Vin yêu cầu (Vpp)']!==t.pp))return;
 if(t.sample==null)return r;
 if(r['Mẫu']!==t.sample+1)return;
 if(t.type==='ac'){
  if(![r['Vin (Vpp)'],r['Vout (Vpp)'],r['Av có dấu']??r['|Av| đo']].every(Number.isFinite)||!near(r['f (Hz)'],t.f,.001))return;
 }else if(!Number.isFinite(r['Số đo mô phỏng'])||r['Đơn vị']!==t.u||t.field&&r['Đại lượng']!==t.field)return;
 if(t.ps!=null&&t.ps!==r['Nguồn (V)'])return;
 if(t.gate!=null&&!near(r['Mức DC (V)'],t.gate,0,.000001))return;
 if(t.point&&r['Điểm']!==t.point)return;
 if(t.pot!=null){
  const saved=r['POT (Ω)'];
  if(!Number.isFinite(saved)||!t.point&&saved!==t.pot)return;
  if(t.point)for(let j=0;j<i;j++){
   const other=U0().steps[j];
   if(other.sample!==t.sample)continue;
   const first=record[keyRow(j)];
   if(first?.['Mẫu']===t.sample+1&&Number.isFinite(first['POT (Ω)'])&&first['POT (Ω)']!==saved)return;
  }
 }
 return r;
}
function currentRows(){return U0().steps.map((t,i)=>recordedStep(i)).filter(Boolean)}
const demoMode=()=>mode==='demo';
function grade(){
 if(mode==='exam'&&refreshClock()===0)return finishExam(false);
 if($('dialog').open)return;
 const first=checkList().find(x=>!x.ok);
 if(first){entryFeedback=liveMode()?first.detail:'Chưa đúng thiết lập. Xem các mục còn trống.';updateUI();return}
 let expected=expectedFields(),wrong=[];
 for(let [i,[name,u,n]] of expected.entries()){
  const e=$('n'+i);if(!e||!accepted(n,e.value,u)){wrong.push(name);e?.setAttribute('aria-invalid','true')}else e.removeAttribute('aria-invalid');
 }
 if(wrong.length){entryFeedback='Kiểm tra '+wrong.join(', ')+'. '+(isAC()?(task().rect?'Tần số của sóng trên tải có thể khác tần số vào.':'Đổi mV sang V trước khi chia. '+(sys.spec.clip?'Với dạng sóng giới hạn, hãy ghi độ lớn.':'Ngược pha thì Av âm.')):task().ol?'Gõ OL khi đồng hồ báo hở.':unitReminder());updateUI();return}
 if(demoMode())return nextLine();
 record[keyRow()]=rowData();entryFeedback='';
 if(mode==='exam')return examStep();
 storeProgress();
 updateUI();
 if(currentRows().length===U0().steps.length)openSheet(true);
 else {say('Đã ghi '+task().name+'. Chuyển sang phép đo tiếp theo.');nextLine()}
}
function nextLine(){
 let i=lineIndex+1;
 if(demoMode())return switchLine(i%U0().steps.length);
 if(i===U0().steps.length||recordedStep(i))i=U0().steps.findIndex((_,a)=>!recordedStep(a));
 if(i<0)return openSheet(true);
 switchLine(i);
}
function muteKit(){
 gens.forEach(g=>g.on=false);powerOn=otherOn=false;hold=null;
}
function clearBench() {
 hideLeads=false;active=-1;genPort=0;gi=0;genOff=false;scopeOff=false;portOn=[true,true];vmPorts=[true,true];redJack=3;
 vmState=0;vmTone=0;vmRel=false;hold=null;psOn=[false,false,false,false];plugged=otherJack=0;powerOn=otherOn=false;selectPort=12;
 opened=new Set();differential=false;pot=circ.id==='ce2'?0:circ.id==='jfet'?15000:circ.id==='mos'?322314:circ.limit?circ.limit/2:0;
 ends=Array(8).fill(null);undo=[];gens=[gen(),gen()];par=0;buf='';cursor=0;gm='param';lastSoft=-1;probeReal=[10,10,1,1];
 initScope();frozen=null;entryFeedback='';focusPin=0;
}
function resetInputs(){lastTab='';$('guide').scrollTop=0;entryFeedback='';active=-1;focusPin=0;hold=null;undo=[]}
function switchLine(i,internal=false){
 if(mode==='exam'&&!internal||!U0().steps[i])return;
 const last=task();lineIndex=i;resetInputs();
 if(demoMode())return demoSetup();
 if(last!==task()){
  if(last.open||task().open||last.ps!==task().ps||!needPS()&&!isAC()||(!isAC()&&last.type!==task().type))muteKit();
  else if(task().point||circ.dcGen&&last.gate!==task().gate)gens.forEach(g=>g.on=false);
  // Keep both probes in place for the return reading of a diode or transistor.
  const reversePair=lab===1&&last.type==='dio'&&task().type==='dio'&&
   last.a===task().b&&last.b===task().a&&changePair(last.a,last.b,leadAt(6),leadAt(7));
  if(!isAC()&&!reversePair){
   // In a sweep the test points stay put while POT or VGS changes.
   const repeat=last.a===task().a&&last.b===task().b&&last.type===task().type&&
    last.open===task().open&&last.ps===task().ps&&targetOK(6)&&targetOK(7);
   if(!repeat)ends.fill(null,6);
  }
  if(last.open&&!U0().ticket)opened.delete(last.open);
  if(isAC()&&last.type!=='ac'){muteKit();ends.fill(null,6)}
 }
 render();if(!isAC())view('amp');else if(look==='scope'&&!hasOutput())view('amp');
}
function switchTask(id,index=0,step=0,restore=false) {
 if(mode==='exam')return;
 const found=mapOf(id);
 if(!found||found.lab!==lab)return;
 circ=found;unitIndex=found.units[index]?index:0;lineIndex=U0().steps[step]?step:0;
 resetInputs();clearBench();if(restore)restoreState();if(demoMode())demoSetup();else {render();view('amp',true)}
}
function demoSetup(){
 clearBench();const t=task();
 if(needPS()){selectPort=wantedPS();plugged=expectedJ();powerOn=true}
 if(t.open)opened.add(t.open);
 if(t.pot!=null)pot=t.pot;
 if(!isAC()){
  let k=expectedScale();if(vmIndex&&k===7)k=6;
  vmState=k===11&&!vmIndex?4:k;vmTone=k===11?2:0;redJack=keySlot();
 }
 if(isAC())Object.assign(G(),{f:t.f,v:generatorVpp(circ,t),on:true});
 if(circ.dcGen)Object.assign(G(),{w:'Square',v:2*t.gate,duty:99.09,o:0,f:1,on:true});
 differential=!!t.diff;
 ends=expectedWires().map(x=>x?Tn(x):null);
 sys=buildSystem();
 if(isAC()){
  scope.m[0]=[0,4];scope.m[1]=[1,4];scope.m[2]=[1,1];autoSet();
  scope.math=!!t.math;menu=t.math?'math':'measure';
  if(t.math){scope.pos[0]=-1;scope.pos[1]=1;scope.v[0]=scope.v[1]=.2}
 }
 resetInputs();render();view('amp',true);
}
const keyStore=()=>('ce124.studio.v1.lab'+lab);
function saveJson(k,v){try{progressStore.setItem(k,JSON.stringify(v));return true}catch{return false}}
function readJson(k){try{return JSON.parse(progressStore.getItem(k)||'null')}catch{return null}}
let storageWarned=false;
const rowKeyPattern=/^[a-z0-9]+-\d+-\d+$/;
function readRows(rows){
 if(!rows||typeof rows!=='object'||Array.isArray(rows))return {};
 return Object.fromEntries(Object.entries(rows).filter(([key,r])=>{
  if(!rowKeyPattern.test(key)||!r||r.Lab!==lab||typeof r['Bước']!=='string')return false;
  const [id,u,i]=key.split('-'),c=mapOf(id);
  return c?.lab===lab&&!!c.units[u]?.steps[i]&&Object.values(r).every(v=>typeof v==='string'||Number.isFinite(v))
 }));
}
function snapshot() {
 return JSON.parse(JSON.stringify({circ:circ.id,unitIndex,lineIndex,layout:2,vmIndex,vmState,vmPorts,redJack,vmTone,vmRel,opened:[...opened],plugged,otherJack,otherOn,selectPort,ends,pot,scope,probeReal,gens,gi,genPort,portOn,powerOn,differential,scopeOff,genOff,hideLeads,showNames,hold,
  draft:readDraft(),panel:look,trace:scope.run?undefined:saveFrame(frozen)}));
}
function readDraft(){
 if(!$('formRead'))return [];
 return Array.from($('formRead').querySelectorAll('input'),e=>e.value.slice(0,60));
}
function restoreDraft(a){
 if(!Array.isArray(a))return;
 for(let [i,v] of a.entries())if($('n'+i)&&typeof v==='string')$('n'+i).value=v.slice(0,60);
}
function storeProgress(){
 if(mode!=='free'||!window.ready3)return;
 if(!saveJson(keyStore(),{record,s:snapshot(),notes})&&!storageWarned){
  storageWarned=true;
  say('Trình duyệt chưa lưu được tiến độ. Xuất CSV trước khi rời bàn.');
 }
}
function compatibleState(s){
 return s&&s.circ===circ.id&&s.unitIndex===unitIndex&&s.lineIndex===lineIndex&&
  listOf(s.ends,8,k=>k===null||typeof k==='string'&&/^T\d+$/.test(k)&&circ.nt.includes(asNum(k)))&&
  Array.isArray(s.opened)&&s.opened.every(n=>circ.hd.includes(n))&&indexOfSize(s.vmIndex,2)&&
  [0,1,2,3,4,5,6,7,8,11].includes(s.vmState)&&indexOfSize(s.vmTone,3)&&[0,1,3].includes(s.redJack)&&
  boolList(s.portOn,2)&&boolList(s.vmPorts,2)&&[5,12].includes(s.selectPort)&&
  Number.isFinite(s.pot)&&s.pot>=0&&s.pot<=(circ.limit||0)&&[0,circ.j,circ.j5].includes(s.plugged)&&
  [s.powerOn,s.genOff,s.scopeOff,s.differential].every(logical)&&(!s.differential||circ.full)&&
  indexOfSize(s.gi,2)&&[-1,0,1].includes(s.genPort)&&probeSet(s.probeReal)&&
  listOf(s.gens,2,g=>wellFormedSignal(g,true))&&scopeConfig(s.scope);
}
function restoreState(obj=readJson(keyStore())?.s){
 if(!compatibleState(obj))return false;
 const {opened:op,vmIndex:vmi}=obj;
 if(vmi!==vmIndex)useVm(vmi,true);
 ({vmState,vmPorts,redJack,vmTone,plugged,selectPort,ends,pot,scope,probeReal,gens,gi,genPort,portOn,powerOn,differential,scopeOff,genOff}=obj);
 otherJack=circ.j5&&obj.otherJack===jackFor(unselectedVoltage())?obj.otherJack:0;
 otherOn=!!otherJack&&obj.otherOn===true;
 if(circ.j5&&plugged&&plugged!==jackFor(selectPort)){
  otherJack=plugged;plugged=0;otherOn=powerOn=false
 }
 vmRel=obj.vmRel===true&&circ.id==='r'&&vmState===4&&vmTone===0;
 opened=new Set(op);
 if(obj.showNames!=null)showNames=obj.showNames!==false;
 hideLeads=obj.hideLeads===true;
 hold=listOf(obj.hold,3,x=>typeof x==='string'&&/^[\d. +\-VΩkAnFµmDCOLe]*$/.test(x))?obj.hold:null;
 if(powerOn&&!validSupply()||genOff&&gens.some(g=>g.on)||unsafe(powerOn,hasOutput()))muteKit();
 if(!scope.run)frozen=readFrame(obj.trace)||signalsFromCurrentBench();
 return true;
}
function signalsFromCurrentBench(){
 const current=buildSystem();return {a:current.channels,f:current.g.f,probes:probeReal.slice()};
}
function restorePanel(s){
 const p=s?.panel;
 if(p&&$('views').querySelector('[data-act="view-'+(Object.hasOwn(viewTitles,p)?p:'amp')+'"]')&&Object.hasOwn(viewTitles,p))view(p,true);
 restoreDraft(s?.draft);
}
function switchMode(m,plan=null) {
 if(m===mode)return;
 if(mode==='free'){storeProgress();previousWork={s:snapshot(),record:JSON.parse(JSON.stringify(record)),notes,showNames,undo:undo.slice(),frozenScope:!scope.run?frozen:null}}
 if(m==='free'){
  clearInterval(watch);watch=null;examRemaining=null;examPlan=null;
  mode='free';hints=true;
  const previous=previousWork;
  if(previousWork){
   let w=previousWork;previousWork=null;circ=mapOf(w.s.circ);unitIndex=w.s.unitIndex;lineIndex=w.s.lineIndex;record=w.record;notes=w.notes;showNames=w.showNames;
   resetInputs();clearBench();restoreState(w.s);undo=w.undo;if(w.frozenScope)frozen=w.frozenScope;
  }else clearBench();
  render();view('amp',true);restorePanel(previous?.s);storeProgress();return;
 }
 mode=m;record={};notes='';resetInputs();
 if(m==='demo')return demoSetup();
 examPlan=plan||{minutes:5,id:circ.id,unit:unitIndex,index:lineIndex};
 circ=mapOf(examPlan.id);unitIndex=examPlan.unit;lineIndex=examPlan.index;
 hints=false;showNames=true;clearBench();
 examPlan.stop=Date.now()+examPlan.minutes*60000;
 examRemaining=examPlan.minutes*60;watch=setInterval(()=>{
  if(mode==='exam'&&refreshClock()===0)finishExam(false);
 },450);
 render();view('amp',true);
}
