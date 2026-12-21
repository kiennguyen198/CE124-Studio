// Instrument and circuit state. Both the 3D views and the flat fallback use these checks.
let lab=1,circ,unitIndex=0,lineIndex=0,mode='free',lastTab='',notes='',active=-1,
    genPort=0,portOn=[true,true],vmPorts=[true,true],redJack=3,vmState=0,hold=null,vmRel=false,scopeOff=false,
    selectPort=12,opened=new Set(),psOn=[false,false,false,false],plugged=0,powerOn=false,otherJack=0,otherOn=false,
    ends=Array(8).fill(null),pot=0,testing=false,differential=false,gi=0,par=0,buf='',cursor=0,gm='param',
    scope,gens,slot,menu,ch,sys,record={},watch=null,examRemaining=null,previousWork,undo=[],hints=true,showNames=true,entryFeedback='',focusPin=0;
const gen=()=>({f:1000,v:1,o:0,p:0,w:'Sine',hi:true,on:false,duty:50});
const G=()=>gens[gi],liveGen=()=>gens[genPort<0?0:genPort],U0=()=>circ.units[unitIndex],task=()=>U0().steps[lineIndex];
const colors=['#ffda63','#64dbff','#ff91bd','#92eda5'],leadColorsUI=['#fdab86','#b8c8d9','#ffda63','#ffda63','#6bd7ff','#6bd7ff','#ff9487','#c6dbd9'];
const leadName=i=>['Máy phát · Đỏ','Máy phát · Đen','CH1 · Probe','CH1 · Mass','CH2 · Probe',differential?'CH2 · Vi sai −':'CH2 · Mass','VOM · Đỏ','VOM · Đen'][i];
const groupKey=()=>circ.id+'-'+unitIndex,keyRow=(i=lineIndex)=>groupKey()+'-'+(U0().steps[i].slot??i);
const liveMode=()=>mode!=='exam'||hints, isAC=()=>task().type==='ac', needsGenerator=()=>isAC()||circ.dcGen;
const needPS=()=>!!circ.ps&&!['ohm','cap','dio'].includes(task().type);
const wantedPS=()=>task().ps??circ.ps??0, jackFor=v=>v===5&&circ.j5?circ.j5:circ.j;
const expectedJ=()=>jackFor(wantedPS());
const asNum=t=>t?Number(t.slice(1)):0, Tn=n=>n?'T'+n:'—';
const leadAt=i=>asNum(ends[i]), vmPair=()=>[leadAt(6),leadAt(7)],anyMeter=()=>!!(ends[6]||ends[7]);
const currentRange=()=>[6,7,8].includes(vmState),passiveRange=()=>[4,5,11].includes(vmState),hasOutput=()=>!genOff&&genPort>=0&&liveGen().on;
const keySlot=()=>vmIndex===1&&vmState===8?3:vmState===6?0:currentRange()?1:3;
function orderedLink() {
 let [a,b]=vmPair();
 return circ.links?.find(([,x,y])=>changePair(x,y,a,b));
}
function inSeries() {
 let link=orderedLink();
 return !!link&&opened.has(link[0])&&vmPorts.every(Boolean)&&currentRange()&&keySlot()===redJack;
}
// On KIT 3 H1/H2/H3 routes only one of the two sockets to the stage.
// plugged/powerOn track the selected side, otherJack/otherOn the isolated side.
const jackPresent=j=>!!j&&(plugged===j||otherJack===j);
const railOn=v=>switchVoltage()===v?powerOn:!!circ.j5&&otherOn;
const switchVoltage=()=>circ.j5?selectPort:circ.ps;
const unselectedVoltage=()=>selectPort===5?12:5;
const socketList=()=>[plugged,otherJack].filter(Boolean).map(j=>'J'+j).join(' + ');
function validSupply() {
 if(!circ.ps||!powerOn||!plugged)return 0;
 let v=circ.j5?selectPort:circ.ps;
 return plugged===jackFor(v)?v:0;
}
function expectedWires() {
 const t=task();let result=Array(8).fill(0);
 if(needsGenerator()) {
  let a=t.math?[13,14,18,16,17,16]:(t.wires||circ.circuit);
  a.forEach((x,i)=>result[i]=x);
 }
 if(!isAC()){result[6]=t.a;result[7]=t.b}
 return result;
}
function sameNode(i,a,b) {
 if(a===b)return true;
 if(!a||!b)return false;
 if(circ.ground.includes(a)&&circ.ground.includes(b))return true;
 if(circ.id==='bridge'&&[13,15].includes(a)&&[13,15].includes(b))return true;
 if(circ.id==='half'&&[19,21].includes(a)&&[19,21].includes(b))return true;
 // Before and after the input coupling capacitor are distinct nodes. Exam tickets specify AC IN.
 if(lab===4&&circ.S===15&&[15,24,26,27].includes(a)&&[15,24,26,27].includes(b))return true;
 return false;
}
function targetOK(i){
 let t=task(),e=expectedWires();
 if(i>5&&['ohm','cap'].includes(t.type)&&!(circ.id==='cap'&&lineIndex===1)&&leadAt(i)===e[13-i]&&leadAt(13-i)!==e[13-i])return true;
 return sameNode(i,leadAt(i),e[i]);
}
function expectedPin(i){
 let e=expectedWires(),t=task();
 if(i>5&&['ohm','cap'].includes(t.type)&&!(circ.id==='cap'&&lineIndex===1)&&leadAt(13-i)===e[i])return e[13-i];
 return e[i];
}
function invalidGround() {
 for(let i of [1,3,5])if(leadAt(i)&&!(i===5&&differential)&&!circ.ground.includes(leadAt(i)))return i;
 return -1;
}
function unsafe(power,outputOn) {
 if(!power&&!outputOn)return '';
 let gnd=invalidGround();if(gnd>=0)return leadName(gnd)+' đang ở '+ends[gnd]+'. Chuyển về mass chung '+circ.ground.map(Tn).join(' / ')+'.';
 if(anyMeter()&&(passiveRange()||vmState===10))return 'Nhấc que VOM hoặc chuyển về V DC trước khi cấp điện.';
 if(anyMeter()&&(currentRange()||redJack!==3)&&!inSeries())return 'Đo dòng cần đúng cổng, đúng thang và mắc nối tiếp qua jumper đã tháo.';
 if(outputOn&&circ.dcGen){
  let g=liveGen(),hi=g.hi?1:2;
  if(g.w!=='DC'&&!(g.w==='Square'&&Math.abs(g.f-1)<.01&&Math.abs(g.duty-99.09)<.01&&g.o===0))return 'Q2 dùng DC hoặc Square theo HDTH. Chọn Cài máy phát để thiết lập.';
  if((g.w==='DC'?g.o:g.v/2)*hi>7||g.o<0)return 'Mức DC ở T18 chỉ nằm trong khoảng 0 đến 7 V.';
 }
 if(outputOn&&circ.ps&&!power)return 'Mạch cần phân cực. Nối giắc và bật nguồn KIT trước khi bật Output.';
 if(outputOn&&(!circ.circuit||!sameNode(0,leadAt(0),circ.circuit[0])||!circ.ground.includes(leadAt(1))))return 'Kiểm tra hai kẹp máy phát.'+(circ.circuit?' Chọn đầu vào và mass của mạch đang tập.':' Bài này dùng VOM.');
 return '';
}
function buildSystem(){
 let v=validSupply(),g={...liveGen()},link=orderedLink();
 const openCircuit=[...opened].some(h=>circ.hd.includes(h)&&!(inSeries()&&link[0]===h));
 const powered=!!v&&!openCircuit,drv=hasOutput()&&invalidGround()<0&&circ.circuit&&sameNode(0,leadAt(0),circ.circuit[0])&&circ.ground.includes(leadAt(1));
 let gate=drv?(g.w==='DC'?g.o:g.v*.5)*(g.hi?1:2):0;
 const rail=powered?(circ.dcGen?12.49:v):0;
 // All 15 readings of the Q2 example in the class report were 10 mV
 // below the set high level. Apply this small bench offset only on Q2.
 const actualGate=circ.dcGen?surveyVoltage(gate):gate;
 let b=network(circ,rail,pot,g.f,actualGate),spec=getSpectrum(circ,b,g,drv,powered);
 let channels=[0,1,2,3].map(i=>{
  let x=leadAt(2+2*i),y=leadAt(3+2*i);
  if(i>1||!portOn[i]||!x||!y||invalidGround()>=0)return stats(zeroFn,g.f);
  let pos=spec.trace[x]||zeroFn,neg=spec.trace[y]||zeroFn;
  return stats(t=>pos(t)-neg(t),circ.full&&changePair(x,y,18,17)?spec.outF:g.f);
 });
 return {v,rail,g,gate,b,spec,powered,drv,openCircuit,channels};
}
function signals(){return {f:sys.g.f,a:sys.channels,probes:probeReal.slice()}}
function hasTrace(){
 if(scopeOff||!sys||!data)return false;
 if(!scope.normal)return true;
 const i=scope.tr,a=sig(i);
 return scope.on[i]&&a.pp>0&&scope.level>=a.mn&&scope.level<=a.mx;
}
function vmMeasure(){
 let [a,b]=vmPair(),t=vmState;
 if(!t)return {err:'Đồng hồ đang tắt.'};
 if(!vmPorts.every(Boolean))return {err:'Gắn hai phích vào VOM.'};
 if(redJack!==keySlot())return {err:'Chọn lại cổng dây đỏ cho thang đang dùng.'};
 if(!a||!b)return {err:'Đặt đủ hai que lên KIT.'};
 if(passiveRange()){
  if(powerOn||hasOutput())return {err:'Ngắt điện trước khi đo.'};
  let type=vmTone===2||t===11?'dio':t===5?'cap':'ohm',x=testPassive(lab,circ.id,a,b,type,pot,circ);
  if(lab===1&&type==='cap'&&a===18&&b===19)return {err:'C2 đang ngược cực. Đặt que đỏ ở T19 (+) và que đen ở T18 (−).'};
  if(x==null)return {ol:true,type};
  if(circ.id==='r'&&type==='ohm'){
   x+=vmRel?0:leadOhms;
   x=x>=6000?Math.round(x/10)*10:x>=600?Math.round(x):Math.round(x*10)/10;
  }
  return {x,type,u:type==='ohm'?'Ω':type==='cap'?'µF':'V'};
 }
 if(currentRange()){
  if(!inSeries())return {err:'Mở đúng jumper và mắc VOM nối tiếp.'};
  const link=orderedLink(),idx=circ.links.indexOf(link);
  const m=sys.b.currents[idx]*changePair(a,b,link[1],link[2]);
  if(sys.openCircuit)return {err:'Còn cầu nối hở ngoài nhánh đang đo.'};
  if(vmState===8&&Math.abs(m)>0.6)return {err:'Vượt dải µA. Ngắt điện để chọn thang lớn hơn.'};
  return {type:'amp',x:m,u:'mA'};
 }
 if([1,2,3].includes(t)){
  const x=sys.spec.trace[a]||zeroFn,y=sys.spec.trace[b]||zeroFn;
  if(sys.openCircuit)return {err:'Có jumper hở. Kiểm tra mạch trước khi đo.'};
  const z=stats(n=>x(n)-y(n),sys.g.f);
  return {type:t===1?'rms':'dc',x:t===1?Math.sqrt(Math.max(0,z.sq-z.mean*z.mean)):z.mean,u:'V'};
 }
 return {err:'Thang này nằm ngoài bài đang tập.'};
}
function meterText(z) {
 if(z.err||z.ol)return ['OL',vmState===4&&vmTone!==2?'Ω':vmState===5?'µF':currentRange()?'A':'V',''];
 let {x,u}=z;
 if(u==='Ω'&&Math.abs(x)>=1000){x/=1000;u='kΩ'}
 if(u==='µF'&&Math.abs(x)<1){x*=1000;u='nF'}
 if(u==='mA'&&vmState===8){x*=1000;u='µA'}
 if(u==='mA'&&vmState===6&&(!vmIndex||Math.abs(x)>=1000)){x/=1000;u='A'}
 if(u==='V'&&vmState===3){x*=1000;u='mV'}
 let width=x<0?4:5,dec=bound(width-Math.max(1,Math.floor(Math.log10(Math.abs(x)))+1),0,u==='A'?4:3);
 let a=x.toFixed(dec);if(Number(a)===0)a=(0).toFixed(dec);
 if(a.replace('.','').length>5)a=x.toFixed(Math.max(0,dec-1));
 return [a,u,vmState===1?'AC':[2,3,6,7,8].includes(vmState)?'DC':''];
}
function vmRead(){return meterText(vmMeasure())}
function vmSet(x){
 if([9,10].includes(x))return say('Thang này không dùng trong các bài đo trên KIT.');
 if(anyMeter()&&(powerOn||hasOutput())&&(currentRange()||[4,5,6,7,8,11].includes(x)))return say('Ngắt Output và nguồn trước khi chuyển sang thang này.');
 vmState=x;vmTone=x===11?2:0;hold=null;vmRel=false;if(!x)vmGlow=false;render();
}
function vmMode(i) {
 if(!vmState)return say('VOM đang tắt. Chọn thang đo trước.');
 if(i===1&&circ.id==='r'&&vmState===4&&vmTone===0){
  if(!vmRel&&(!vmPorts.every(Boolean)||redJack!==3||!leadAt(6)||leadAt(6)!==leadAt(7)))return say('Đặt cả hai que ở cùng một pad, sau đó bấm REL / NULL để bù dây.');
  vmRel=!vmRel;hold=null;render();say(vmRel?'Đã bù điện trở dây 0,2 Ω. Chuyển một que sang đầu còn lại của R.':'Đã tắt bù dây.');return;
 }
 if(i===4){
  vmRel=false;
  if(vmState===4){vmTone=(vmTone+1)%3;hold=null;render()}
  else say('Chọn Ω trước khi đổi sang đo thông mạch hoặc diode.');
 } else if(i===5){hold=hold?null:vmRead();render()}
 else if(i===6){vmGlow=!vmGlow;render()}
 else say('Dùng núm xoay để đổi thang. HOLD giữ số đang đọc.');
}
function vmPlug(i){
 if(anyMeter()&&(powerOn||hasOutput()))return say('Nhấc que đo điện áp hoặc ngắt điện trước khi đổi cổng.');
 if(i===2)vmPorts[1]=!vmPorts[1];else {
  vmPorts[0]=redJack===i?!vmPorts[0]:true;
  redJack=i;
 }
 hold=null;render();
}
function chooseMeter(key) {
 if((anyMeter()||inSeries())&&(powerOn||hasOutput())&&(key!==2||currentRange()))return say('Tắt Output và nguồn trước khi đổi thang hoặc cổng.');
 if(vmIndex&&key===7)key=6;
 vmRel=false;vmState=key===11&&!vmIndex?4:key;vmTone=key===11?2:0;redJack=keySlot();vmPorts=[true,true];hold=null;render();
}
function portText(i){return i<2?' · CH'+(i+1)+(i===genPort?' đang cắm':''):i<4?' · '+(portOn[i-2]?'tháo':'gắn')+' đầu dò':' · ngoài bài tập'}
function portClick(i){
 if(i<=1){if(hasOutput()||gens[i].on)return say('Tắt Output trước khi đổi cổng BNC.');genPort=genPort===i?-1:i;if(genPort>=0)gi=i;buf='';gm='param';lastSoft=-1;par=G().w==='DC'?2:0;cursor=0;}
 else if(i<=3)portOn[i-2]=!portOn[i-2];else return say('Bài tập dùng CH1 và CH2 của hiện sóng.');
 render();
}
function output(i=genPort<0?0:genPort){
 if(genOff)return say('Bật máy phát trước.');
 if(!gens[i].on){
  const pending=outputAllowed(gens[i]);if(pending)return say(pending);
  if(i!==genPort)return say('Dây BNC chưa gắn vào kênh này.');
  const reason=unsafe(powerOn,true);if(reason)return say(reason);
 }
 gens[i].on=!gens[i].on;render();
}
function togglePS(i) {
 if(!circ.ps)return say('Bài này dùng '+(circ.lab===1?'linh kiện rời. Giữ nguồn tắt.':'tín hiệu từ máy phát, không cấp DC cho KIT.'));
 if(powerOn&&hasOutput())return say('Tắt Output trước khi tắt nguồn KIT.');
 let source=circ.j5?selectPort:circ.ps;
 if(circ.j5&&(i===0||i===1)&&i!==(source===5?1:0)){
  const voltage=unselectedVoltage();
  if(!otherJack)return say('Nối J'+jackFor(voltage)+' trước khi bật nhánh '+voltage+' V.');
  if(hasOutput())return say('Tắt Output trước khi đổi nguồn.');
  otherOn=!otherOn;render();
  return say('Nhánh '+voltage+' V đã '+(otherOn?'bật':'tắt')+'. H'+circ.vH+' đang chọn '+source+' V.')
 }
 if(i!==undefined&&i!==(source===5?1:0))return say('Mức '+source+' V dùng '+(source===5?'SW2 (5 V)':'SW3 (V_IN)')+'.');
 if(!powerOn&&(!plugged||plugged!==jackFor(circ.j5?selectPort:circ.ps)))return say('Nối J'+jackFor(circ.j5?selectPort:circ.ps)+' đúng với mức nguồn đã chọn.');
 if(!powerOn){let msg=unsafe(true,false);if(msg)return say(msg)}
 powerOn=!powerOn;render();
}
function toggleJ(j=jackFor(circ.j5?selectPort:circ.ps)){
 if(!circ.ps)return say('Mạch này không cần giắc nguồn.');
 if(powerOn||otherOn||hasOutput())return say('Tắt Output và các nhánh nguồn trước khi đổi giắc.');
 if(j!==circ.j&&j!==circ.j5)return say('Giắc này thuộc mạch khác. Chọn đúng mạch trên thanh công cụ.');
 if(circ.j5&&j!==jackFor(selectPort))otherJack=otherJack===j?0:j;
 else plugged=plugged===j?0:j;
 render();
}
function toggleHD(i) {
 if(!circ.hd.includes(i))return say('Jumper này thuộc mạch khác.');
 if(powerOn||otherOn||hasOutput())return say('Tắt các nhánh nguồn trước khi đổi jumper.');
 if(opened.has(i))opened.delete(i);else opened.add(i);
 render();
}
function changeVoltage(){
 if(!circ.j5)return;
 if(powerOn||otherOn||hasOutput())return say('Tắt Output và cả hai nhánh nguồn trước khi chuyển H'+circ.vH+'.');
 selectPort=unselectedVoltage();
 [plugged,otherJack]=[otherJack,plugged];render();
}
function setPot(n){
 if(!circ.pot||!Number.isFinite(n))return;
 pot=bound(Math.round(n),0,circ.limit);render();
}
function turnKnob(id,d,precise=false) {
 if(id==='pot')return setPot(pot+d*(precise?1:circ.limit===1e6?1000:50));
 if(id==='vom')return spinVm(d);
 if(dials[id])dials[id].rotation.z-=d*.18;
 adjust(id,d);
}
function pickLead(i,dragging=false) {
 if(i<6&&!circ.circuit)return say('Chọn que VOM đỏ hoặc đen cho mạch này.');
 if(i<6&&circ.dcGen&&i>1)return say('Mạch Q2 dùng tín hiệu DC và VOM.');
 if(i<2&&hasOutput())return say('Tắt Output trước khi chuyển kẹp máy phát.');
 if(i>5&&currentRange()&&(powerOn||hasOutput()))return say('Ngắt điện trước khi chuyển ampe kế.');
 if(i>5&&passiveRange()&&(powerOn||hasOutput()))return say('Ngắt điện trước khi đo Ω, tụ hoặc diode.');
 active=active===i?-1:i;
 if(active>=0&&!['kit','amp'].includes(look)&&!(dragging&&look==='all'))view('amp');
 updateUI();marks();
}
const arm=pickLead;
function preserveWire(){undo.push(ends.slice());if(undo.length>35)undo.shift()}
function connect(i,n){
 if(!indexOfSize(i,8))return false;
 if(i<6&&(!circ.circuit||circ.dcGen&&i>1))return say('Đầu dây này không dùng trong mạch đang chọn.');
 if(n&&!circ.nt.includes(n))return say('Đây là chân của bài khác. Chọn đúng mạch trước.');
 if(i<2&&hasOutput()||i>5&&currentRange()&&(powerOn||hasOutput()))return say('Ngắt tín hiệu và nguồn trước khi chuyển dây này.');
 if(n&&[1,3,5].includes(i)&&!(i===5&&differential)&&!circ.ground.includes(n))return say('Kẹp mass về '+circ.ground.map(Tn).join(' / ')+'. Mass của máy phát và hiện sóng có thể nối chung.');
 if(n&&i>5&&currentRange()&&!currentRangeAllowed(n))return say('Cổng dòng chỉ dùng trên cặp đo nối tiếp ở jumper đã tháo.');
 let old=ends.slice();ends[i]=n?Tn(n):null;
 if(powerOn||hasOutput()){
  let msg=unsafe(powerOn,hasOutput());
  if(msg){ends=old;return say(msg)}
 }
 undo.push(old);if(undo.length>35)undo.shift();
 // While reversing a diode test by hand, picking the occupied pad first
 // means the other probe needs to move next. Keep it selected, in either order.
 const samePad=lab===1&&task().type==='dio'&&i>=6&&n&&ends[13-i]===ends[i];
 active=samePad?13-i:n&&i%2===0&&!ends[i+1]?i+1:-1;
 hold=null;entryFeedback='';render();return true;
}
function currentRangeAllowed(n){return (circ.links||[]).some(([h,a,b])=>opened.has(h)&&[a,b].includes(n))}
function removeLeads(from=0,count=8) {
 if(hasOutput()&&from<2)return say('Tắt Output trước khi tháo kẹp máy phát.');
 if(from+count>6&&anyMeter()&&currentRange()&&(hasOutput()||powerOn))return say('Tắt Output và nguồn KIT trước khi tháo dây đo dòng.');
 preserveWire();ends.fill(null,from,from+count);active=-1;hold=null;render();
}
function undoLead() {
 if(!undo.length)return;
 if(powerOn||hasOutput())return say('Ngắt tín hiệu và nguồn trước khi hoàn tác dây.');
 ends=undo.pop();active=-1;hold=null;render();
}

