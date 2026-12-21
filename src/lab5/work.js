let lockedPot=0,rfConfirmed=false,lastCheck5='';
let scopeOff=false,ends=Array(8).fill(null),genPort=0,portOn=[true,true],vmPorts=[true,true],plugged=false,active=-1,psOn=[false,false,false,false],hold=null,vmRel=false,vmZero=0,vmState=2,liveDemo=true,showNames=false,tick=0,openRow=-1,outWarn='',gradeLock=false;
const cg=()=>gens[genPort<0?0:genPort],tag=k=>'T'+k;
function popup(t,h){$('pop').innerHTML='<div class="line"><h2>'+t+'</h2><button id="shut">Đóng ×</button></div>'+h;$('shut').onclick=()=>$('pop').close();if(!$('pop').open)$('pop').showModal()}
window.confirmPre=confirmPre;
const leadName=i=>['Máy phát · đỏ','Máy phát · đen','CH1 · đầu dò','CH1 · mass','CH2 · đầu dò','CH2 · mass','VOM · đỏ VΩ','VOM · đen COM'][i];
let reminders=0;
function remind(message){
 if(mode!=='exam')return say(message);
 reminders++;
 say('Nhắc lần '+reminders+' · '+message)
}
function initExercise(k=1,sample=false,examTicket=null){
 lockedPot=0;rfConfirmed=false;hide5=false;lastCheck5='';resetGuide();reminders=0;kind=k;aim=examTicket||{k,r:3000,v:1,f:60};liveDemo=sample;testing=false;meter=false;scopeOff=genOff=false;pred=measured=checked=won=sample;hold=null;vmRel=false;vmZero=0;vmState=sample?2:0;vmTone=0;vmGlow=false;
 pots=[1500,1500];genPort=gi=0;portOn=[true,true];vmPorts=[true,true];gens=[gen(),gen()];par=sample?2:0;buf='';cursor=0;gm='param';lastSoft=-1;
 probeReal=[10,10,1,1];initScope();frozen=null;psOn=[false,false,false,false];plugged=false;powerOn=false;
 ends=Array(8).fill(null);active=-1;pick=-1;openRow=-1;showNames=false;scope.m=Array.from({length:5},()=>[0,0]);menu='measure';$('pop').close();$('drawer').hidden=true;$('result').innerHTML='';['vi','vo','ag'].forEach(x=>$(x).value='');$('note').style.display='none';
 if($('hdMeasure')){$('hdMeasure').reset();$('hdError').textContent=''}
 if(sample){won=false;psOn=[true,true,true,true];plugged=powerOn=true;pots[k-1]=aim.r-100;Object.assign(gens[0],{f:aim.f,v:aim.v,o:offsetHint(),on:true});ends=[...pairs().flat().map(tag),null,null];sync();autoSet();scope.m[0]=[0,4];scope.m[1]=[1,4];menu='measure'}
 else render();
 render()
}
function demo(k=kind||1,target=null){mode='free';tips=true;initExercise(k,true,target)}
function fresh(k=kind,target=null){mode='free';tips=true;initExercise(k,false,target);view('all');drawer(true);say('Bắt đầu từ bàn chưa lắp. Chọn từng bước trên phiếu để xem cách làm.')}
function sync(){powerOn=plugged&&psOn[0];wire=[0,2,4].map(k=>[ends[k],ends[k+1]].map(v=>v?.startsWith('T')?+v.slice(1):0));meter=vmState==4}
function output(i){
 if(genOff)return say('Bật máy phát trước.');
 if(!gens[i].on&&outputAllowed(gens[i]))return remind(outputAllowed(gens[i]));
 if(i==genPort&&!gens[i].on&&meter&&ends.slice(6).some(Boolean))return remind('Nhấc que VOM khỏi mạch trước khi cấp sóng.');
 if(i==genPort&&!gens[i].on&&!testing&&ends[0]&&!powerOn)return remind('Chưa cấp nguồn cho KIT. Nối J1 và bật nguồn trước khi phát vào mạch.');
 gens[i].on=!gens[i].on;render();
 if(gens[i].on&&i!==genPort)remind(genPort<0?'Máy phát chưa cắm dây BNC.':'Bạn vừa bật Output '+(i+1)+'. Dây đang ở Output '+(genPort+1)+'.')
}
function wiringOK(){
 if(powerOn&&cg().on&&genPort>=0){remind('Đổi dây trong bản tập: tắt Output '+(genPort+1)+', sau đó tắt nguồn KIT.');return false}
 if(cg().on&&genPort>=0){remind('Tắt Output '+(genPort+1)+' trước khi chuyển dây.');return false}
 if(powerOn){remind('Nhấn Nguồn ở thanh dưới để ngắt điện KIT trước khi chuyển dây.');return false}return true
}
function togglePS(i){
 if(i===0){if(psOn[0]&&cg().on&&genPort>=0&&!testing){say('Tắt Output '+(genPort+1)+' trước khi tắt nguồn KIT.');return}
 if(!psOn[0]&&plugged&&(meter&&ends.slice(6).some(Boolean)||ends.slice(6).some(s=>s&&!s.startsWith('T'))))return remind('Nhấc cả hai que VOM khỏi điểm đo điện trở trước khi bật nguồn.');
 if(!psOn[0]&&plugged&&testing)return say('Rời chế độ thử CH1 trước khi cấp nguồn cho KIT.')}
 psOn[i]=!psOn[i];if(i>0)say('Đèn nhánh '+['','5 V','3,3 V','±12 V'][i]+'. Hai bài khuếch đại dùng đường 12 V đơn ở J1.');
 else if(!plugged&&psOn[0]&&!inSupply())say('Bo nguồn đã bật, J1 chưa nối. Tắt lại trước khi cắm J1.');
 render()
}
function inSupply(){return ends.slice(6).some(p=>p=='Nguồn+'||p=='Nguồn−')}
function checkPS(reverse=false){
 undoStack=[];if(inSupply()&&!reverse){ends[6]=ends[7]=null;active=-1;return render()}
 if(plugged)return say('Tắt Output và nguồn rồi rút J1 để thử đầu dây rời.');
 if(!vmPorts.every(Boolean)||vmState!==2||hold||vmRel){view('vom');return say('Kiểm tra COM và VΩ. Bỏ HOLD, REL rồi chọn V DC.')}
 if(!inSupply()&&ends.slice(6).some(Boolean))return say('Nhấc hai que khỏi KIT trước khi thử nguồn.');
 let flip=reverse&&ends[6]=='Nguồn+';ends[6]=flip?'Nguồn−':'Nguồn+';ends[7]=flip?'Nguồn+':'Nguồn−';active=-1;render()
}
function toggleJ(){
 if(inSupply())return say('Nhấc que khỏi đầu dây nguồn trước khi nối J1.');
 if(psOn[0])return remind('Tắt nguồn V_IN trước khi cắm hoặc rút J1.');
 if(!wiringOK())return;
 if(testing)return say('Bấm Rời thử CH1 trước.');
 plugged=!plugged;render()
}
function portText(i){return i==0||i==1?(genPort==i?' · dây BNC đang cắm, bấm để tháo':' · bấm để gắn dây máy phát'):i==2||i==3?(portOn[i-2]?' · tháo đầu BNC':' · gắn đầu BNC'):' · ngoài bài thi'}
function portClick(i){if(i>3)return say('Dùng CH1 và CH2 để đo hai tín hiệu của bài thi.');if(!wiringOK())return;
 if(i<2){if(gens[i].on)return say('Tắt Output của cổng đích trước.');genPort=genPort==i?-1:i;if(genPort!=-1){gi=genPort;buf='';gm='param';say('Dây máy phát ở CH'+(gi+1)+'. Chỉnh và bật đúng kênh này.')}}else portOn[i-2]=!portOn[i-2];render()
}
function direct(){
 if(!wiringOK())return;if(ends.slice(0,6).some(Boolean))return say('Tháo các đầu đo khỏi KIT trước khi thử riêng CH1.');
 if(meter&&ends.slice(6).some(Boolean))return say('Nhấc que VOM ra khỏi KIT trước.');
 undoStack=[];testing=!testing;active=-1;render();
 if(testing){say('Đã kẹp CH1 vào dây phát. Bật đúng Output rồi nhấn AutoSet.');view('gen')}
}
function detach(){if(!wiringOK())return;if(testing||inSupply())undoStack=[];else if(ends.some(Boolean))saveWire();ends.fill(null);testing=false;active=-1;render()}
function arm(i){
 if(i>=6&&inSupply()){checkPS();return}
 if(i<6&&!wiringOK())return;
 if(i>=6&&!vmPorts.every(Boolean)){view('vom');return say('Cắm phích đen vào COM và đỏ vào VΩ trên đồng hồ.')}if(i>=6&&meter&&!canOhm())return remind(ohmBlock());
 if(testing&&i<6)return say('Bấm Rời thử CH1 trước khi chuyển dây.');
 if(i>=6&&vmState>=5)return say('Chọn Ω hoặc V trên VOM trước khi đặt que.');
 if(active==i){if(ends[i])saveWire();ends[i]=null;active=-1;render();return}
 active=i;if(flat5){if(!onBoard())view('amp',true);render();return}let [x,y]=screenPoint(anchor(pads[desiredPad()||'P'+kind].spot));if(look!=='amp'||distance>fit('amp')[3]*1.35||x<20||y<20||x>c3.clientWidth-20||y>c3.clientHeight-20)view('amp',true);render()
}
function setEnd(n){
 if(active<0){let prev=ends.indexOf(n);if(prev>=0)return arm(prev);return say(pads[n].label+' · chọn một đầu dây ở thanh dưới trước.')}
 let i=active;if(i<6&&!wiringOK())return;
 if(i<6&&n&&!n.startsWith('T'))return say('Đây là điểm đo của VOM. Kẹp dây tín hiệu vào các cọc T.');
 if(n&&i<6&&n.startsWith('T')&&(Number(n.slice(1))%2===i%2))return remind(i%2?'Dừng lại. Kẹp mass chỉ được nối với GND.':'Đây là GND. Chọn cọc tín hiệu trước.');
 if(n&&i>=6&&(!vmPorts.every(Boolean)||vmState>=5))return say('Kiểm tra phích đen COM, đỏ VΩ và thang đo của VOM.');
 if(i>=6&&n&&meter&&!canOhm())return remind(ohmBlock());
 if(n&&i>=6&&meter&&ends[i==6?7:6]==n)say('Hai que cùng điểm, điện trở gần 0 Ω.');
 if(n&&i<6&&ends.slice(0,6).some((x,k)=>x==n&&k!=i))return say('Cọc đã có dây. Chọn cọc riêng cho từng đầu.');
 if(i===0&&['T5','T11'].includes(n))return remind('Đó là ngõ ra của op-amp. Hãy đưa tín hiệu máy phát vào AC IN.');
 if(ends[i]!==n)saveWire();ends[i]=n;
 if(n&&i%2==0&&!ends[i+1])active=i+1;else active=-1;
 render()
}
function ohmBlock(){
 if(testing)return 'Bấm Rời thử CH1 trước khi đo Ω.';
 if(genPort>=0&&cg().on)return 'Tắt Output '+(genPort+1)+' của máy phát trước khi đo Ω.';
 if(powerOn)return 'Tắt nguồn KIT trước khi đo Ω.';
 return ''
}
function canOhm(){return !ohmBlock()}
function vmPlug(i){
 if(i<2)return remind('Đo điện áp hoặc điện trở dùng COM và VΩ. Không dùng cổng dòng.');
 if(ends.slice(6).some(Boolean))return say('Nhấc hai que khỏi mạch trước khi rút phích VOM.');
 vmPorts[3-i]=!vmPorts[3-i];render()
}
function vmSet(i){
 if(!vomOrder().includes(i))return;
 if(inSupply()&&i!=2)return say('Nhấc que khỏi đầu dây nguồn trước khi chuyển thang đo.');
 if(i==4&&ends.slice(6).some(Boolean)&&!canOhm())return remind('Nhấc que khỏi mạch trước khi chuyển sang Ω.');
 if(i>=5&&ends.slice(6).some(Boolean))return say('Nhấc que khỏi KIT trước khi chuyển thang.');
 vmState=i;vmTone=0;if(i==0)vmGlow=false;renderer.shadowMap.needsUpdate=true;hold=null;vmRel=false;vmZero=0;if(i>=5)say('Thang này không dùng trong bài. Dùng V DC hoặc Ω.');render()
}
function vmMode(i){if(!vmState)return say('Xoay núm VOM khỏi OFF trước.');
 if(i===1){
  if(hold||vmTone)return say('Bỏ HOLD và chuyển về chế độ đo thường trước khi đặt mốc.');
  if(vmRel){vmRel=false;vmZero=0;return render()}
  const ref=vmState===4?ohmPair()?.[0]:Number(vmRead()[0]);
  if(!Number.isFinite(ref))return say('Chưa có số đo để đặt mốc.');
  vmZero=ref;vmRel=true;return render()
 }
 if(i===6){vmGlow=!vmGlow;return render()}
 if(i===5){hold=hold?null:vmRead();return render()}
 if(i===4&&vmState===4){
  vmRel=false;vmZero=0;hold=null;
  // 0 = resistance, 1 = continuity, 2 = diode position (no diode model on this bench).
  vmTone=cycle(vmIndex?[0,1]:[0,2,1],vmTone,1);
  render();
  return say(vmTone===2?'Đang ở Diode. Bấm SELECT tới khi hiện Ω để đo POT.':vmTone===1?'Đang ở thông mạch. Chuyển về Ω để đo POT.':'Đang đo điện trở Ω.')
 }
 say('Bản tập dùng thang tự động. Bấm HOLD để giữ số, xoay núm để chọn V DC hoặc Ω.')
}
// Ideal passive paths with power off. Ignore op-amp and external instrument loading.
// A terminal pair is a valid practice measurement by its nodes, never just its value.
function ohmPair(){
 if(!vmPorts.every(Boolean)||!ends[6]||!ends[7]||!canOhm())return null;
 const node=p=>({T3:'T1',T9:'T7',P1a:'R1',P2b:'T11'})[p]||(/^T\d+$/.test(p)&&+p.slice(1)%2===0?'GND':p);
 const a=node(ends[6]),b=node(ends[7]);
 if(a===b)return [0,0,'short'];
 const pair=(x,y)=>(a===x&&b===y)||(a===y&&b===x);
 // Treat each branch of a POT separately. Its unused outer pin ends in an open circuit.
 const [p1,p2]=pots;
 const paths=[
  ['T1','P1',1000],['P1','R1',p1],['P1','P1b',5000-p1],['R1','T5',100],
  ['T11','P2',p2],['P2','P2a',5000-p2],['P2','R4',100],['R4','GND',1000]
 ];
 const queue=[[a,0]],seen=new Set([a]);
 for(const [cur,r] of queue)for(const [x,y,z] of paths){
  const next=cur===x?y:cur===y?x:null;
  if(!next||seen.has(next))continue;
  if(next===b){
   let value=r+z;
   if(pair('P1','R1'))return [value,1,'pot'];
   if(pair('P1','T5'))return [value,1,'rf'];
   if(pair('P2','T11'))return [value,2,'pot'];
   if(pair('R4','T11'))return [value,2,'rf'];
   if(pair('P2','R4')||pair('R1','T5'))return [value,0,'fixed'];
   if(pair('P1b','R1')||pair('P2a','T11'))return [value,0,'outer'];
   return [value,0,'path']
  }
  seen.add(next);queue.push([next,r+z])
 }
 return null
}
function vmRead(){
 let v=0,u=vmState==3?'mV':'V',m=vmState==1?'AC':'DC';
 if(vmState===4&&vmTone===2)return ['--','V',''];
 if(vmState===4){let r=ohmPair();if(!r)return ['OL','Ω',''];if(vmTone)return [r[0]>599?'OL':r[0].toFixed(1),'Ω',''];if(r[1]==kind&&!hold&&!vmRel)measured=true;v=r[0];u='Ω';m=''}
 else if(vmState>=5)return ['OL','',''];
 else if(vmPorts.every(Boolean)&&ends[6]&&ends[7]){
 let f=voltage(ends[6]),g=voltage(ends[7]),z=0,sq=0;
 for(let i=0;i<512;i++){let q=f(i/512)-g(i/512);z+=q;sq+=q*q}
 v=z/512;if(vmState==1){v=Math.sqrt(Math.max(0,sq/512-v*v));m='AC'}if(vmState==3){v*=1000;u='mV'}
 }
 if(vmRel)v-=vmZero;
 if(Math.abs(v)<.0005)v=0;
 if(vmState===4&&Math.abs(v)>=1000){v/=1000;u='kΩ'}
 if(Math.abs(v)>5999)return ['OL',u,m];
 let digits=Math.abs(v)<6?3:Math.abs(v)<60?2:Math.abs(v)<600?1:0;
 while(digits&&v.toFixed(digits).replace('.','').length>5)digits--;
 return [v.toFixed(digits),u,m]
}
function movePot(i,d){
 if(lockedPot===i)return say('POT'+i+' đã khóa. Bấm “Mở khóa POT'+i+'” trên thanh trên để chỉnh lại.');
 const next=clamp(pots[i-1]+d,0,5000);
 if(next===pots[i-1]||!Number.isFinite(next))return;
 pots[i-1]=next;if(i==kind){
  measured=false;rfConfirmed=false;
  if(forTable5()){delete aim.rf;delete aim.ac;delete aim.done;$('hdMeasure').reset();$('hdError').textContent=''}
 }renderer.shadowMap.needsUpdate=true;render()}
function turnKnob(id,n,fine=false){
 if(id=='vom')return spinVm(n);
 if(id.startsWith('pot')){movePot(+id.slice(-1),n*(fine?1:25));return}
 if(id=='dial'&&genOff||id!='dial'&&scopeOff)return;
 if(dials[id])dials[id].rotation.z-=rad(n*14);
 adjust(id,n)
}
function voltage(point){
 let g=cg(),zero=()=>0;
 if(point=='Nguồn+')return psOn[0]?()=>12:zero;
 if(!point||!powerOn||!g.on||genPort<0||testing||point==='Nguồn−')return zero;
 const t=point.startsWith('T')?Number(point.slice(1)):0;
 if(t&&t%2===0)return zero;
 const j=t?Number(t>6):Number(!['P1','P1a','P1b','R1'].includes(point));
 if(!ends[1]||!['T'+(1+j*6),'T'+(3+j*6)].includes(ends[0]))return zero;
 const {hi,o,v,w,p}=g,r=pots[j]+100,model=stage5(j+1,r);
 const at=x=>model.point((hi?1:2)*(o+v/2*wave(w,x+p/360)));
 if(t)return t===5+j*6?x=>at(x).vo:x=>at(x).vi;
 if(!j){
  if(point==='P1'||point==='P1b')return x=>at(x).minus;
  return x=>{const z=at(x);return z.vo+(z.minus-z.vo)*100/r}
 }
 if(point==='P2b')return x=>at(x).vo;
 if(point==='R4')return x=>at(x).minus;
 return x=>at(x).vo*1100/(1000+r);
}
function signals(){
 const g=cg(),k=g.hi?1:2,limits=stage5(kind,P()+100).span(k*g.v,k*g.o);
 const {o:off,v:amp,w:shape,p:phase}=g;let arr=[0,1,2,3].map(i=>scopeOff||!portOn[i]?()=>0:testing?i==0&&g.on&&genPort>=0?t=>k*(off+amp/2*wave(shape,t+phase/360)):()=>0:ends[2*i+3]?voltage(ends[2*i+2]):()=>0);
 const measuring=!testing&&powerOn&&g.on&&genPort>=0&&[tag(kind===1?1:7),tag(kind===1?3:9)].includes(ends[0])&&!!ends[1];
 return {f:g.f,probes:probeReal.slice(),invalidPin:measuring&&limits.undefinedInput?kind:0,clip:measuring&&limits.clip,a:arr.map(fn=>{let mn=Infinity,mx=-mn,sum=0,sq=0;for(let j=0;j<1024;j++){let z=fn(j/1024);mn=Math.min(mn,z);mx=Math.max(mx,z);sum+=z;sq+=z*z}return {fn,mn,mx,mean:sum/1024,sq:sq/1024}})}
}
function render(){
 sync();if(!flat5)reroute();paintGen();paintTek();paintVm();lampButtons.forEach(fn=>fn());
 updateUI();if(window.ready3)paint()
}
function generatorIssue5(allowWorksheetClip=false){
 const g=cg();
 if(genOff)return 'Bật máy phát.';
 if(genPort<0)return 'Cắm dây BNC của máy phát.';
 if(buf&&genPort===gi)return 'Chốt '+labels[par]+' bằng phím đơn vị hoặc Enter.';
 if(g.w!=='Sine')return 'Chọn Waveforms → Sine.';
 if(!g.hi)return 'Load đang ở 50 Ω. Chọn HiZ rồi kiểm tra lại Vpp.';
 if(!approx(g.f,aim.f))return 'Tần số đang là '+hz(g.f)+'. Đề yêu cầu '+hz(aim.f)+'.';
 if(!approx(g.v,aim.v))return 'Biên độ đang là '+volt(g.v,'Vpp')+'. Đề yêu cầu '+volt(aim.v,'Vpp')+'.';
 const a=wanted(),m=stage5(kind,forTable5()?P()+100:aim.r),{lo,hi,undefinedInput}=m.span(g.v,g.o);
 const guide=tips?(forTable5()&&!feasible5(aim)?' Dùng offset theo dòng trong bảng.':' Thử '+fmt(offsetHint())+' V.') :'';
 if(Math.sign(g.o)!==Math.sign(a))return 'Offset cần '+(a<0?'âm cho mạch đảo.':'dương cho mạch không đảo.')+guide;
 if(undefinedInput)return beyondModel5(kind)+guide;
 if(allowWorksheetClip&&forTable5())return '';
 if(lo<=m.floor)return 'Đáy Vout quá thấp (giới hạn mẫu ≈ '+m.floor.toFixed(2)+' V). Tăng độ lớn offset.'+guide;
 if(hi>=m.ceiling)return 'Đỉnh Vout chạm giới hạn mẫu ≈ '+m.ceiling.toFixed(2)+' V. Giảm độ lớn offset.'+guide;
 return ''
}
function signalKey5(){
 const g=cg();return [genPort,g.f,g.v,g.o,g.w,g.hi].join('/')
}
function trainer(){
 if(forTable5())return Array(7).fill(false);
 if(mode==='done'&&won)return Array(7).fill(true);
 const g=cg(),key5=signalKey5(),pending=!!buf&&gi===genPort,valid=!generatorIssue5();
 if(checked&&(lastCheck5&&lastCheck5!==key5||!valid&&!pending))checked=false;
 if(testing&&valid&&g.on&&(look==='scope'||$('pop').open&&$('pop').classList.contains('twin'))&&portOn[0]&&!scopeOff&&scope.run&&scope.on[0]&&!scope.inv[0]&&scope.probe[0]===probeReal[0]&&approx(sig(0).pp,aim.v)&&read(0,4)!='?'&&(menu==='auto'||scope.m.some(([i,t])=>i===0&&t===4)))checked=true;
 lastCheck5=checked?key5:'';
 const seen=i=>scope.m.some(t=>t[0]===i&&t[1]===4)&&scope.on[i]&&sig(i).pp>0&&read(i,4)!=='?'&&scope.probe[i]===probeReal[i]&&!scope.inv[i];
 const wired=correct()&&portOn.every(Boolean)&&powerOn&&g.on&&!genOff&&genPort>=0&&!testing;
 const rfOK=kind===aim.k&&measured&&approx(P()+100,aim.r)&&(rfConfirmed||!ends.slice(6).some(Boolean));
 return [pred,rfOK,valid,checked,wired,wired&&seen(0)&&seen(1)&&!data.clip&&scope.run&&!scopeOff,won]
}
const tasks=['Dự đoán và LTspice','Đặt Rf bằng VOM','Cài sóng sin','Thử riêng với CH1','Lắp KIT và cấp điện','Đọc Pk-Pk hai kênh','Ghi kết quả'];
function tutor(idx){
 let n=aim.k,a=n==1?1:7,f=cg(),off=Math.abs(offsetHint()),h=[
 'Tính POT, A và Vout. Khi thi thật, chạy LTspice theo thông số thăm trước khi lắp mạch.<p><button id="calc">Ghi dự đoán</button></p>',
 'Tắt Output và nguồn KIT. Trong mô phỏng có thể giữ nguyên dây. Chọn <b>VOM</b> ở thanh trên, xoay núm sang Ω. Chọn que đỏ ở thanh dưới → chân giữa POT'+n+'. Que đen → '+(n==1?'đầu trái R1':'T11')+'. Đặt '+(aim.r-100)+' Ω bằng cách lăn núm POT. Giữ Shift để chỉnh từng Ω. Đo cả Rf giữa '+(n===1?'chân giữa POT1 và T5':'T11 và đầu trái R4')+'. Nhấc cả hai que trước khi cấp điện.<p><button id="lift">Nhấc hai que VOM</button></p>',
 'Chọn <b>Máy phát</b>. Dây đang ở '+(genPort<0?'ngoài máy':'CH'+(genPort+1))+'. Bấm Waveforms → Sine. Chạm Frequency → '+aim.f+' → Hz. Amplitude → '+aim.v+' → Vpp. Offset → '+(n==1?'+/− → ':'')+fmt(off)+' → Vdc. Để HiZ. Giữ Output 2 giây để đổi tải nếu cần.',
 'Tắt Output và chọn <b>Thử CH1</b> dưới cùng. Bật Output của đúng cổng có dây. Chọn Hiện sóng → AutoSet. Kiểm tra Vpp rồi tắt Output và bấm Rời thử CH1.',
 'Bấm từng ô dây dưới màn hình, sau đó chọn chân trên KIT. Máy phát <b>T'+a+' / T'+(a+1)+'</b>, CH1 <b>T'+(a+2)+' / T'+(a+3)+'</b>, CH2 <b>T'+(a+4)+' / T'+(a+5)+'</b>. Tín hiệu trước, mass sau. Nối J1, bật nguồn, sau đó bật Output '+(genPort+1)+'.',
 'Bật CH1 và CH2. Đọc Vin tại KIT, đặc biệt khi Ri = 1 kΩ làm tải máy phát. Đặt Probe trên máy khớp hệ số đầu dò ở thanh dưới. Nhấn <b>AutoSet → Measure</b>. Chọn nút trắng cạnh ô đầu. Đổi Source sang CH1, bấm Type tới Pk-Pk rồi Back. Làm tương tự với ô 2, chọn CH2. Chỉnh Scale để thấy đủ hai đường. Nếu sóng vẫn bị bẹt, xem lại offset.',
 'Nhập Vpp dương. Lấy CH2 chia CH1, đặt dấu − nếu ngược pha. 1 000 mV = 1 V. '+lineModel5(aim.v,aim.r,n)
 ];return h[idx]
}
function updateUI(){
 let g=cg(),tasksDone=trainer(),idx=tasksDone.indexOf(false);if(idx<0)idx=6;
 if(won&&!tasksDone.slice(0,6).every(Boolean)){won=tasksDone[6]=false;$('result').innerText=''}
 // Reopen on a completed step, never on an unrelated repaint after dismissal.
 const advanced=!liveDemo&&mode!=='check'&&previousTasks&&tasksDone.some((done,i)=>done&&!previousTasks[i]);
 if(previousTasks&&!previousTasks[1]&&tasksDone[1]&&!liveDemo&&mode!=='check'){
  rfConfirmed=true;lockedPot=kind;
  say('Đã khóa POT'+kind+' sau khi nhấc que VOM.');
 }
 const unlock=$('unlockPot');
 unlock.hidden=!lockedPot;
 unlock.textContent='Mở khóa POT'+lockedPot;
 unlock.onclick=()=>{lockedPot=0;render();say('Đã mở khóa. Nếu thay đổi POT, hãy đo lại Rf.')};
 previousTasks=tasksDone;
 if(advanced){openRow=-1;$('drawer').hidden=false;$('note').style.display='none'}
 $('circuit').textContent=(mode=='check'?'Kiểm tra':(mode=='exam'||mode=='done'||mode=='end'?'Thăm '+turn+' · ':'')+'Hình '+kind+' · '+(kind==1?'Đảo':'Không đảo'))+(mode=='free'?'  ▾':'');
 $('values').textContent=mode=='check'?'Trước khi bốc thăm':aim.r+' Ω    ·    '+aim.v+' Vpp    ·    '+aim.f+' Hz';
 $('ps').className=psOn[0]?'on':'';$('ps').textContent=psOn[0]?'● Nguồn bật':'○ Nguồn tắt';$('plug').className=plugged?'on':'';$('plug').textContent=plugged?'J1 đã nối':'Nối J1';$('test').className=testing?'on':'';$('test').textContent=testing?'Rời thử CH1':'Thử CH1';
 $('tags').className=showNames?'on':'';
 $('practice').hidden=$('demo').hidden=mode!='free';
 $('practice').textContent=liveDemo?(practice5&&sameTask5(saved5()?.aim,aim)?'Về tự lắp':'Tự lắp'):'Làm lại';
 $('demo').className=liveDemo?'on':'';$('practice').className=!liveDemo?'on':'';
 for(let i=0;i<8;i++){let e=$('lead'+i);e.className=active==i?'chosen':ends[i]?'filled':'';let s=ends[i]||'–';if(testing&&i<4)s='Thử';e.textContent=['Đỏ','Đen','Probe','Mass','Probe','Mass','Đỏ','Đen'][i]+' '+s}
 $('leadhead0').textContent='Máy phát · '+(genPort<0?'Rời':'CH'+(genPort+1)+(g.on?' ON':' OFF'));
 for(let i=0;i<2;i++){
  $('leadhead'+(i+1)).textContent='Hiện sóng · CH'+(i+1)+(portOn[i]?'':' rời');
  const sw=$('probeSwitch'+(i+1));sw.textContent='×'+probeReal[i];
  sw.setAttribute('aria-label','Đầu dò CH'+(i+1)+' ×'+probeReal[i]+'. Bấm để đổi hệ số.');
  sw.classList.toggle('mismatch',probeReal[i]!==scope.probe[i]);
 }
 let [vs,vu,vt]=hold||vmRead();$('leadhead3').textContent='VOM · '+(vmState?vs+' '+vu+(vt?' '+vt:''):'OFF');
 $('powerHow').innerHTML=inSupply()?'<b>'+vs+' V DC</b><br>'+(hold?'Số đang giữ bằng HOLD.':!psOn[0]?'Nguồn tắt. Bấm Nguồn ở thanh dưới.':Number(vs)<0?'Đang đảo cực que đo.':'Đúng chiều, nguồn mô phỏng đủ 12 V.'):plugged?'Tắt Output, tắt nguồn và rút J1 trước.':'Chọn V DC, cắm đen COM, đỏ VΩ. Đặt que rồi bật nguồn.';
 $('touchPS').textContent=inSupply()?'Nhấc cả hai que':'Đặt que vào đầu dây rời';$('swapPS').hidden=!inSupply();
 $('trail').hidden=active<0;if(active>=0)$('trail').textContent=leadName(active)+' → Chọn điểm trên KIT · Bấm lại để nhấc dây';
 const byTable=forTable5();
 $('drawer').classList.toggle('byTable',byTable);$('hdSheet').hidden=!byTable;
 let t=active>=0?'Bấm vào cọc hoặc kéo đầu dây. Esc để hủy.':scopeOff?'Máy hiện sóng đang tắt. Bật công tắc trên nóc bên trái.':genOff?'Bật máy phát bằng nút bên trái.':testing?'Thử trực tiếp máy phát với CH1. Bấm AutoSet.':!scope.run?'Stop · nhấn Run/Stop để thu tiếp.':data.invalidPin?beyondModel5(data.invalidPin):g.on&&data.clip?'Ngõ ra chạm giới hạn của mô hình. Kiểm tra offset.':g.on&&scope.on.some((x,i)=>x&&sig(i).out)?'Sóng ngoài màn hình. Chỉnh Scale hoặc AutoSet.':mode=='exam'?'Bấm Phiếu đo để ghi kết quả.':liveDemo?'Mẫu đang lắp · Bấm máy để nhìn gần. Kéo bàn để xoay, lăn chuột để zoom.':'Bấm Phiếu đo để xem từng bước. Kéo bàn để xoay, lăn chuột để zoom.';
 if((look=='gen'||look=='scope')&&active<0&&!data.clip&&scope.run)t=look=='gen'?'Chạm tên thông số → gõ số → phím đơn vị. Giữ Output 2 giây để đổi tải.':'Bấm Measure → ô đo → Source → Type → Back. Lăn chuột trên núm để chỉnh.';
 if(meter&&active<0&&ends.slice(6).some(Boolean))t='VOM · '+vs+' '+vu+'   /   Giữ Shift và lăn trên POT để chỉnh từng Ω.';
 if(!liveDemo&&mode=='free'&&idx==1&&!meter&&!ends.slice(6).some(Boolean))t='VOM → Ω · Cắm que đỏ và đen vào hai điểm đo POT.';
 if(look=='supply')t='Bo nguồn · J1 dùng nguồn 12 V đơn. Vị trí công tắc trong bản tập là mô phỏng.';if(look=='vom')t='Que đen → COM · Que đỏ → VΩ. Chọn Ω để đo POT khi mạch đã ngắt điện.';$('liftBoth').hidden=!ends.slice(6).some(Boolean)||!onBoard();
 if(byTable)return refreshTable5();
 if(mode=='free'&&tips&&!liveDemo&&!inSupply()&&look!='supply'&&!genOff&&!scopeOff&&scope.run&&!data.clip){
 let a=kind===1?1:7,gCh=genPort+1;
 let prompt=[
 'Phiếu đo → Ghi dự đoán. Tính POT, A và Vout trước khi đo.',
 !meter?'Tắt Output và nguồn KIT rồi chọn Ω trên VOM.':!ends[6]?'Que đỏ → chân giữa POT'+kind+'.':!ends[7]?'Que đen → '+(kind===1?'đầu trái R1.':'T11.'):measured&&approx(P()+100,aim.r)?'POT đạt mục tiêu. Bấm Nhấc hai que VOM.':'Lăn núm POT'+kind+' đến '+(aim.r-100)+' Ω cho riêng POT. Giữ Shift để chỉnh từng Ω.',
 'Máy phát → Sine · '+aim.f+' Hz · '+aim.v+' Vpp · Offset thử '+fmt(offsetHint())+' V · HiZ.',
 !testing?'Tắt Output, bấm Thử CH1 bên dưới.':!g.on?'Bật Output '+gCh+' trên máy phát.':'Hiện sóng → AutoSet. Kiểm tra Pk-Pk của CH1.',
 testing?(g.on?'Đã có tín hiệu. Tắt Output rồi bấm Rời thử CH1.':'Bấm Rời thử CH1 rồi nối dây với KIT.'):!correct()?'Máy phát T'+a+'/T'+(a+1)+' · CH1 T'+(a+2)+'/T'+(a+3)+' · CH2 T'+(a+4)+'/T'+(a+5)+'.':!plugged?'Nối J1 khi tắt nguồn.':!powerOn?'Bật nguồn 12 V.':!g.on?'Máy phát → bật Output '+gCh+'.':'Kiểm tra hai cổng BNC của CH1 và CH2.',
 'Hiện sóng → AutoSet → Measure. Chọn Pk-Pk cho CH1 và CH2.',
 won?'Hoàn thành. Đổi mạch hoặc chọn Thi thử.':'Phiếu đo → đọc Vpp tại KIT ở CH1 và CH2. Máy phát có điện trở ra 50 Ω.'
 ];t=active>=0?leadName(active)+' → '+(recommended().replace(/^P(\d)/,'POT$1')):'<b style="color:#85efd4">'+(idx+1)+'/7</b> '+prompt[idx]
 }
 const ready=tasksDone.slice(0,6).every(Boolean);
 $('answer5').hidden=!ready;$('check').disabled=mode==='done';
 answers5.forEach(x=>$(x).readOnly=mode==='done');
 const why5=idx===2?generatorIssue5():idx===1?ohmDescription():idx===5?scopeProblem():'';
 $('issue5').textContent=why5;$('issue5').hidden=!why5||mode==='check'||liveDemo;
 $('hint').innerHTML=t;$('list').innerHTML=tasks.map((v,j)=>'<button class="'+(tasksDone[j]?'good ':'')+((openRow<0?idx:openRow)==j?'active':'')+'" data-step="'+j+'">'+(tasksDone[j]?'✓':'○')+'  '+(j+1)+'. '+v+'</button>').join('');
 $('how').innerHTML=mode=='check'?'Kiểm tra VOM, nguồn, máy phát và máy hiện sóng. Bấm Bốc thăm khi sẵn sàng.':tips?tutor(openRow<0?idx:openRow):'<button id="calc">Ghi dự đoán</button> <button id="tipon">Xem gợi ý</button>';
 if($('calc'))$('calc').onclick=predict;if($('tipon'))$('tipon').onclick=()=>{tips=true;updateUI()};if($('lift'))$('lift').onclick=liftProbes;
 syncQuick5();updateGuide(tasksDone,idx,t);
 if(advanced){
  if(won||idx===6)$(won?'result':'check').scrollIntoView({block:'nearest'});
  else $('drawer').scrollTop=0
 }
 timer();snapshot5()
}
function drawer(open){
 const sheet=$('drawer');sheet.hidden=!open;$('guide').setAttribute('aria-expanded',String(open));
 if(!open){snapshot5();return}
 updateUI();
 // A hidden sheet has no scroll box. Reset only when the new exercise first appears.
 if(resetSheetScroll){sheet.scrollTop=0;resetSheetScroll=false}
}
function grade(){
 if(forTable5())return;
 if(mode==='done')return say('Đã nộp bài. Chọn Thi lại để luyện tiếp.');if(mode=='check')return say('Bấm Bốc thăm để bắt đầu.');if(mode==='exam'&&Date.now()>=end){timer();return}
 let flags=trainer(),a=sig(0).pp,b=sig(1).pp;
 let errors=['Còn thiếu dự đoán.','Kiểm tra POT, nhấc cả hai que VOM.',generatorIssue5(),'Chưa kiểm tra tín hiệu trực tiếp trên CH1.','Kiểm tra lại cặp dây, nguồn và Output.',scopeProblem()||'Đặt Pk-Pk cho cả CH1 lẫn CH2.'].filter((x,i)=>!flags[i]);if(!errors.length){
  if(!approx(val('vi'),a)||val('vi')<=0)errors.push('Vin là Pk-Pk của CH1 tại KIT, tính bằng V. Máy phát có 50 Ω nối tiếp nên số đo có thể khác mức đặt.');
  if(!approx(val('vo'),b)||val('vo')<=0)errors.push('Vout là Pk-Pk của CH2, tính bằng V.');
  if(a<=0||!approx(val('ag'),Math.sign(gain())*b/a))errors.push('A = CH2/CH1, mang dấu '+(kind===1?'âm vì ngược pha.':'dương vì cùng pha.'));
 }
 won=!errors.length;if(won&&mode=='exam'){tick=Math.max(0,Math.ceil((end-Date.now())/1000));mode='done'}$('result').innerText=won?(mode==='end'?'Đúng sau khi hết giờ · ':'Đúng · ')+(kind==1?'Ngược pha 180°.':'Cùng pha.')+' Kiểm tra hình vẽ và chữ ký trên giấy.':errors.join(' ');if(reminders)$('result').innerText+=' Bản tập đã nhắc '+reminders+' lần.';render();say(won?(mode==='end'?'Luyện ngoài giờ · ':'Đã hoàn thành · ')+(mode=='done'?$('timer').textContent+' còn lại':'Đúng kết quả'):errors[0])
}
function choose(){
 if(mode!='free')return say('Đang thi thử. Hãy theo thăm đã bốc.');
 popup('Chọn mạch thực hành','<div class="plan"><button id="i1"><b>Hình 1 · Mạch đảo</b><small>POT1 · T1 đến T6</small></button><button id="i2"><b>Hình 2 · Mạch không đảo</b><small>POT2 · T7 đến T12</small></button></div><p><button id="cards" class="primary">Luyện theo 10 thăm</button> <button id="tables5">Bảng 2 và 4 · HDTH</button></p><p class="extra5"><b>Bàn 2D · Lab 05</b> <a href="lab5-extra.html#cmp">So sánh</a> <a href="lab5-extra.html#adc">ADC</a> <a href="lab5-extra.html#wien">Cầu Wien</a></p><h3>Tạo đề riêng</h3><div class="form">'+[['r','Rf (Ω)'],['v','Vin (Vpp)'],['f','Tần số (Hz)']].map(([i,n])=>'<label>'+n+'<input id="d'+i+'" value="'+aim[i]+'"></label>').join('')+'</div><button id="own">Tự lắp Hình '+kind+'</button><p class="y" id="bad"></p><small>Đổi mạch sẽ đặt lại bàn. Đề công bố một thăm Hình 1. Hình 2 dùng cùng thông số để luyện so sánh.</small>');
 $('tables5').onclick=()=>tablePicker5();$('cards').onclick=cardPicker;for(let j of [1,2])$('i'+j).onclick=()=>{if(liveDemo)demo(j);else fresh(j);view('all')};
 $('own').onclick=()=>{
  const r=val('dr'),v=val('dv'),f=val('df'),task={k:kind,r,v,f};
  if(!Number.isInteger(r)||!(r>=100&&r<=5100&&v>=.01&&v<=6&&f>=1&&f<=10000))return $('bad').textContent='Rf nguyên từ 100 đến 5100 Ω, Vin từ 0,01 đến 6 Vpp, f từ 1 đến 10000 Hz.';
  if(!feasible5(task))return $('bad').textContent='Không có offset giữ sóng tuyến tính. Giảm Vin hoặc '+(kind===1&&r<200?'tăng Rf để giảm tải.':'giảm Rf.');
  fresh(kind,task)
 }
}
function exam(){
 snapshot5();
 if(mode=='check')return start();
 if(mode==='end'||mode==='done'){popup('Luyện tiếp','<p>Chọn lại bàn mẫu hoặc làm một thăm mới.</p><button id="again">'+(saved5()?'Về bài tự lắp':'Về bàn mẫu')+'</button> <button class="primary" id="drawAgain">Bốc thăm mới</button>');$('again').onclick=backToBench5;$('drawAgain').onclick=()=>start();return}
 if(mode=='exam')return popup('Dừng thi thử?','<p>Đồng hồ tiếp tục chạy khi hộp này mở.</p><button onclick="document.getElementById(\'pop\').close()">Tiếp tục</button> <button id="abort">'+(saved5()?'Về bài tự lắp':'Về bàn mẫu')+'</button>'),$('abort').onclick=backToBench5;
 popup('Thi thử Lab 5','<p>1 phút để kiểm tra thiết bị. Sau khi bốc thăm bạn có 5 phút để đo và ghi số. Các máy và dây đã nối ở đầu BNC. Bạn tự lắp phần KIT.</p><p>Thăm 1 theo đề mẫu của thầy, 9 thăm còn lại tự tạo. Bản tập chấm trạng thái mạch và số đo, không chấm thao tác trên LTspice hay chữ ký. Số lần nhắc chỉ để luyện, không quy đổi thành điểm thi.</p><button class="primary" id="go">Kiểm tra thiết bị</button><button id="skip">Bốc thăm ngay</button>');
 $('go').onclick=()=>{mode='check';tips=false;end=Date.now()+60000;initExercise(1,false);view('all');say('Kiểm tra máy rồi bấm Bốc thăm khi sẵn sàng.')};$('skip').onclick=()=>start()
}
function start(n){snapshot5();turn=n||1+Math.floor(Math.random()*10);let [k,r,v,f]=[[1,3000,1,60],[2,3000,1,60],[1,2000,1.5,100],[2,1000,2,500],[1,4000,.6,1000],[2,2000,1,200],[1,500,2,60],[2,500,2,1000],[1,1000,2,500],[2,4000,.8,100]][turn-1];mode='exam';tips=false;end=Date.now()+300000;initExercise(k,false,{k,r,v,f});view('all');drawer(true);say('Thăm '+turn+' · Hình '+k+' · '+r+' Ω · '+v+' Vpp · '+f+' Hz')}
function timer(){let t=$('timer');t.hidden=mode=='free';if(mode=='free'){$('exam').textContent='Thi thử';return}
 let n=Math.max(0,Math.ceil((end-Date.now())/1000));if(mode=='done')n=tick;if(mode=='end')n=0;tick=n;t.textContent=String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');t.style.color=n<31?'#ff9589':'';$('exam').textContent=mode=='check'?'Bốc thăm':mode=='exam'?'Dừng thi':'Thi lại';if(n==0&&mode=='exam'){mode='end';updateUI();popup('Hết 5 phút','Bạn có thể tiếp tục luyện ngoài giờ. Khi thi nhớ ghi nhận xét và ký tên.')}if(n==0&&mode=='check')$('exam').textContent='Bốc thăm'}
function help(){popup(flat5?'Tập trên bàn 2D':'Tập trên bàn 3D','<p>Bấm tên nhóm dây ở dưới hoặc nút bên cạnh Đọc màn hình để mở bảng chỉnh. Khi nhập số có thể dùng dấu chấm hoặc dấu phẩy. Tự lắp được lưu riêng trên trình duyệt này. Chọn Làm lại nếu muốn xóa bài đang làm.</p>'+(flat5?'<p>Ở bàn 2D, bấm trực tiếp cọc trên hình KIT hoặc bấm Chọn chân. Dùng nút POT để chỉnh điện trở. Các thao tác với núm xoay bên dưới áp dụng cho bàn 3D.</p>':'')+`<p>Chọn <b>Xem mẫu</b> để xem sóng ngay. Chọn <b>Tự lắp</b> để bắt đầu lại. Nút Hình 1 / Hình 2 ở góc trái cho phép đổi mạch.</p>
<h3>Đọc số trên máy</h3>Bấm <b>×10 / ×1</b> cạnh CH1 hoặc CH2 ở thanh dưới để gạt đầu dò. Vào kênh tương ứng trên máy hiện sóng, chỉnh <b>Probe</b> cho khớp. Nhấn <b>M</b> để phóng to hai màn hình cùng lúc. Nhấn M lần nữa để trở về bàn. Bấm tên mạch rồi chọn <b>Luyện theo 10 thăm</b> để tập một bộ thông số cụ thể.<h3>Phiếu thực hành</h3>Bấm <b>Phiếu đo</b> để xem 7 bước. Bấm từng bước để đến thiết bị, bấm bước 7 để nhập kết quả. Khi tự lắp, mở <b>Hỗ trợ thao tác</b> cuối phiếu để tìm nút cần bấm. Thử offset cho phép kéo thanh trượt, so dạng sóng với LTspice ở mức đã chạy sẵn. Chọn <b>↶ Dây</b> để hoàn tác lần nối gần nhất.<h3>Di chuyển và đặt dây</h3>Kéo khoảng trống để xoay, lăn chuột để phóng to. Kéo bằng nút phải để dịch bàn. Bấm tên máy ở trên để nhìn gần. Esc về toàn bàn. Trên điện thoại nên xoay ngang.<p>Chọn đầu dây ở thanh dưới, sau đó chạm chân trên KIT hoặc kéo đầu dây 3D tới cọc. Chọn lại cùng ô dây để nhấc ra. Ô Probe là đầu tín hiệu, Mass là kẹp đen. Cả hai đầu BNC của CH1, CH2 đã gắn sẵn. Bấm đầu BNC để tháo hoặc lắp.</p>
<h3>Đồng hồ và nguồn</h3>Chọn VOM để đổi giữa <b>ZOYI VC17B+</b> màu xanh và <b>Keysight U1233A</b> màu cam. Khi đổi máy, bấm COM để cắm phích đen, VΩ để cắm phích đỏ. Bấm ký hiệu Ω hoặc xoay núm. Bấm HOLD để giữ số. Đo POT khi màn hình hiện Ω hoặc kΩ. Bấm SELECT trên ZOYI hoặc Shift trên Keysight để quay lại Ω nếu đang ở chế độ phụ. Khi đổi máy, nhấc cả hai que trước.<p>Tắt Output và nguồn KIT. Mô phỏng bỏ qua ảnh hưởng của dây và các nhánh song song lên số đo Ω. Chọn VOM → Ω. Bấm que đỏ và đen để đo hai đầu đang dùng của POT. Bật Nhãn chân khi cần. Vặn bằng kéo dọc hoặc lăn chuột. Giữ Shift để chỉnh từng Ω. Dùng COM và VΩ. VOM giả lập Ω tại các điểm POT, R1, R4, điện áp AC/DC giữa các cọc T. OL cũng có thể là cặp điểm chưa hỗ trợ. Các thang dòng và đo linh kiện khác nằm ngoài bài.</p><p>Để kiểm tra nguồn, chọn VOM → V DC, rồi Nguồn → Đặt que vào đầu dây rời khi J1 chưa cắm. Bật nguồn, quan sát cực tính, tắt nguồn và nhấc que. Bo nguồn mô phỏng theo ảnh. Dùng Nối J1 khi đã tắt điện, sau đó bấm Nguồn để cấp 12 V đơn. Trên bo thật phải kiểm tra cực, nhãn và điện áp bằng VOM trước khi nối. Vị trí công tắc và hoạt động các đèn là quy ước tập, không xác nhận sơ đồ nội bộ của bo.</p>
<h3>SIGLENT SDG6022X</h3>Chạm Frequency, Amplitude, Offset trên màn hình. Nhập số rồi chọn đơn vị dưới màn hình. Dấu âm dùng +/−. Khi chưa nhập số, dùng mũi tên để chọn hàng và xoay núm. Giữ Output khoảng 2 giây để đổi tải hiển thị. Dây mặc định ở CH1. Cũng có thể cắm sang CH2.
<h3>Tektronix TDS 2014C</h3>Nhấn AutoSet, Measure → ô 1 → Source CH1 → Type tới Pk-Pk → Back. Lặp lại với ô 2 và CH2. Position dịch sóng. Scale đổi V/div, ngoài cùng bên phải đổi thời gian. Nhấn 1 hoặc 2 xem Coupling, nhấn lại để tắt kênh. Bấm Save lưu ảnh.
<h3>Phạm vi</h3>Đây là mô phỏng cho hai mạch sin, đầu dò ×1 hoặc ×10, tải Hi-Z, nguồn đơn 12 V. Máy phát có 50 Ω nối tiếp. Giới hạn ngõ ra ước tính theo tải hồi tiếp bằng mô hình LM358. Nếu điện áp ngay tại chân op-amp xuống dưới −0,3 V, web chỉ minh họa dạng sóng và ẩn số đo. Bỏ qua nhiễu, dung sai, giới hạn tốc độ và đặc tính lấy mẫu thật. Dây tự uốn theo vị trí hai đầu. Chế độ nâng cao, trigger, AutoSet và một số menu đã giản lược. Web tính theo công thức, LTspice chạy riêng.
<p><a href="https://siglentna.com/wp-content/uploads/dlm_uploads/2020/12/SDG6000X-Service-Manual_SM0206X-E01B.pdf#page=12" target="_blank">SIGLENT</a> · <a href="https://download.tek.com/manual/TDS2000C-and-TDS1000C-EDU-Oscilloscope-User-Manual-EN.pdf#page=33" target="_blank">Tektronix</a> · <a href="https://www.keysight.com/gb/en/assets/9018-03489/user-manuals/9018-03489.pdf#page=62" target="_blank">Keysight</a> · <button id="theory">Ôn op-amp</button></p>`);$('theory').onclick=lesson}

