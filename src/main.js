const progressStore=require('./progress');
function act(a){
 let [cmd,i,j]=a.split('-');
 const inside=$('dialog').open;
 const refresh=fn=>{if(inside)fn()};
 const close=()=>{if(inside)closeModal()};
 const dismiss=()=>{if(sizeMobile())reduceGuide(true)};
 let idx=Number(i);
 if(cmd==='pick')return verifyPrep(idx);
 if(cmd==='draw')return startExam(idx,ceTickets[Math.floor(Math.random()*ceTickets.length)]);
 if(cmd==='ticket')return startExam(Number(j)||5,ceTickets[idx-1]);
 if(cmd==='view'){close();dismiss();view(i);return}
 if(cmd==='scale'){chooseMeter(idx);meterMenu();return}
 if(cmd==='chooseLead'){active=-1;pickLead(idx);if(active===idx)pinsMenu();return}
 if(cmd==='pin'){if(connect(idx,+j)){if(active!==-1&&+j)pinsMenu();else close()}return}
 if(cmd==='hd'){toggleHD(idx);supplyMenu();return}
 if(cmd==='rail'){togglePS(idx);supplyMenu();return}
 if(cmd==='sjack'){toggleJ(idx);supplyMenu();return}
 if(cmd==='switch'){if(selectPort!==idx)changeVoltage();supplyMenu();return}
 if(cmd==='jack'){vmPlug(idx);meterMenu();return}
 if(cmd==='image')return resources(false,idx);
 if(cmd==='video')return resources(true,idx||0);
 if(cmd==='lead0'||/^lead[1-7]$/.test(cmd)){dismiss();return pickLead(+cmd.slice(4))}
 if(/^pair[0246]$/.test(cmd)){dismiss();return hintAction(+cmd.slice(4))}
 if(['trace','bnc','couple','inv','phys','factor','less','more','up','down','time'].includes(cmd)) {
  if(cmd==='trace')scope.on[idx]=!scope.on[idx];
  if(cmd==='bnc')portClick(idx+2);
  if(cmd==='couple')scope.coupling[idx]=cycle(['DC','AC','GND'],scope.coupling[idx],1);
  if(cmd==='inv')scope.inv[idx]=!scope.inv[idx];
  if(cmd==='phys')toggleProbe(idx);
  if(cmd==='factor')scope.probe[idx]=scope.probe[idx]===1?10:1;
  if(cmd==='less'||cmd==='more')adjust('v'+idx,cmd==='more'?-1:1);
  if(cmd==='up'||cmd==='down')adjust('pos'+idx,cmd==='up'?5:-5);
  if(cmd==='time')adjust('time',i==='more'?-1:1);
  render();scopeMenu();return;
 }
 switch(a) {
  case 'close':return close();
  case 'help':return help();
  case 'learn':return learn();
  case 'prep':return prep();
  case 'verifyPrep':return verifyPrep();
  case 'revealPrep':return verifyPrep(null,true);
  case 'advancePrep':return prep(warmIndex+1);
  case 'sheet':return openSheet();
  case 'allRows':return openSheet(false,true);
  case 'csvBjt':if(lab===3)return downloadData(bjtReport(circ,record),'DC-AC-'+circ.id);return;
  case 'csvPoints':return downloadData(pointReport(),'theo-diem');
  case 'csv':return downloadData(Object.values(record));
  case 'nextUnit':close();return nextUnit();
  case 'nextLine':return nextLine();
  case 'resources':return resources();
  case 'compareKit':return compareKit();
  case 'wholeKit':return compareKit(true);
  case 'labels':showNames=!showNames;storeProgress();updateUI();return marks();
  case 'side':return reduceGuide();
  case 'writeNow':return revealReading();
  case 'exam':
   if(mode==='exam')return finishExam(false);
   return openExam();
  case 'startExam':return startExam(5);
  case 'demo':if(mode==='exam'){hints=true;updateUI();return marks()}return switchMode(mode==='free'?'demo':'free');
  case 'reset':
   if(demoMode())return demoSetup();
   return popup('Làm lại phép đo','<p>Đưa thiết bị và dây về trạng thái ban đầu. Giữ lại các hàng đã ghi trong phiếu.</p><div class="row">'+action('resetNow','Đặt lại bàn','primary')+action('close','Hủy')+'</div>');
  case 'resetNow':close();resetInputs();clearBench();render();return view('amp',true);
  case 'flat':if(mode==='exam')return say('Kết thúc lượt thi trước khi chuyển bàn.');saveJson('ce124.studio.v1.lite',flatMode?0:1);storeProgress();location.href='ban.html?lab='+lab+(flatMode?'':'&flat=1');return;
  case 'zin':return zoomBy(.84);
  case 'zout':return zoomBy(1.19);
  case 'homeview':return view(look);
  case 'full':if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>say('Trình duyệt chưa cho dùng toàn màn hình.'));return;
  case 'scopePower':scopeOff=!scopeOff;render();return scopeMenu();
  case 'genPower':genOff=!genOff;gens.forEach(g=>g.on=false);render();return genMenu();
  case 'read':
   if(isAC()){if(look!=='scope')view('scope',true);return readScreen()}
   return popup('Đọc VOM','<h2 class="mint">'+displayVm()+'</h2><p>'+unitReminder()+'</p>'+action('close','Nhập kết quả','primary'));
  case 'pins':return pinsMenu();
  case 'wireView':hideLeads=!hideLeads;paint();storeProgress();return updateUI();
  case 'reverse':
   if(lab!==1||!ends[6]||!ends[7]||ends[6]===ends[7]||demoMode())return;
   preserveWire();[ends[6],ends[7]]=[ends[7],ends[6]];active=-1;hold=null;entryFeedback='';return render();
  case 'undo':return undoLead();
  case 'clear':return removeLeads();
  case 'lift':removeLeads(6,2);return refresh(meterMenu);
  case 'cancel':active=-1;updateUI();return marks();
  case 'power':togglePS();return refresh(supplyMenu);
  case 'voltage':return changeVoltage();
  case 'plug':return toggleJ();
  case 'jumpers':case 'supplyMenu':return supplyMenu();
  case 'meterMenu':return meterMenu();
  case 'meter0':case 'meter1':useVm(+a.slice(-1));return refresh(meterMenu);
  case 'rel':vmMode(1);return refresh(meterMenu);
  case 'hold':vmMode(5);return refresh(meterMenu);
  case 'potFocus':dismiss();return potFocus();
  case 'potPlus':return setPot(pot+1);
  case 'potMinus':return setPot(pot-1);
  case 'potApply':return potApply();
  case 'diffMenu':return diffMenu();
  case 'diff1':case 'diff0':
   if(hasOutput()){close();return say('Tắt Output trước khi đổi đầu dò.')}
   differential=a==='diff1';ends[4]=ends[5]=null;close();return render();
  case 'scopeMenu':return scopeMenu();
  case 'genMenu':return genMenu();
  case 'gselect0':case 'gselect1':gi=+a.slice(-1);buf='';par=0;render();return genMenu();
  case 'gbnc':portClick(gi);return genMenu();
  case 'setdc':$('formWave').value='DC';genControls();$('formOffset').focus();return;
  case 'setsquare':$('formWave').value='Square';$('formHz').value=1;$('formDuty').value=99.09;$('formOffset').value=0;genControls();return;
  case 'applyGen':return applyGen();
  case 'applyOutput':if(G().on){output(gi);return genMenu()}return applyGen(true);
  case 'signalScreen':return readScreen(inside||look!=='gen');
  case 'load':return load(gi);
  case 'sine':case 'square':if(genOff)return say('Bật máy phát trước.');if(a==='sine'&&Math.abs(G().o)+G().v/2>(G().hi?10:5)+1e-8)return say('Giảm Offset hoặc biên độ trước khi đổi dạng sóng.');if(G().on&&circ.dcGen)return say('Tắt Output trước khi đổi chế độ phát.');if(a==='sine')G().w='Sine';else Object.assign(G(),{w:'Square',duty:99.09,f:1,o:0});return render();
  case 'output':return output();
  case 'auto':autoSet();return refresh(scopeMenu);
  case 'measure':scopeMeasure();return refresh(scopeMenu);
  case 'run':run();return refresh(scopeMenu);
  case 'math':if(scopeOff)return say('Bật hiện sóng trước.');scope.math=!scope.math||scope.op!==0;scope.op=0;setMenu('math');return refresh(scopeMenu);
  case 'save':return save();
 }
}
function unitReminder(){
 if(task().ol)return 'Nhập OL để ghi trạng thái hở.';
 const u=task().u;
 return (u==='µF'?'1000 nF = 1 µF. ':u==='Ω'?'1 kΩ = 1000 Ω. ':u==='mA'?'1 A = 1000 mA. ':u==='µA'?'1 mA = 1000 µA. ':'1000 mV = 1 V. ')+'Nhập theo đơn vị ghi trên phiếu.';
}
function bind() {
 $('circuit').onchange=e=>switchTask(e.target.value);
 $('unit').onchange=e=>switchTask(circ.id,+e.target.value);
 $('step').onchange=e=>switchLine(+e.target.value);
 $('dialog').addEventListener('cancel',e=>{e.preventDefault();closeModal()});
 $('dialog').addEventListener('click',e=>{if(e.target===$('dialog')){let r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal()}});
 document.addEventListener('click',e=>{
  let k=e.target.closest('[data-act],[data-pin]');if(!k||k.disabled)return;
  if(k.dataset.act){e.preventDefault();act(k.dataset.act)}
  else boardPin(k.dataset.pin);
 });
 document.addEventListener('submit',e=>{if(e.target.id==='prepForm'){e.preventDefault();verifyPrep()}if(e.target.id==='formRead'){e.preventDefault();grade()}});
 document.addEventListener('input',e=>{
  if(e.target.closest('#formRead')){e.target.removeAttribute('aria-invalid');entryFeedback='';if($('feedback'))$('feedback').textContent='';storeProgress()}
  if(e.target.id==='potRange')setPot(+e.target.value);
  if(e.target.id==='formWave')genControls();
  if(e.target.id==='userNote'){notes=e.target.value;storeProgress()}
 });
 document.addEventListener('keydown',e=>{
  if($('dialog').open){if(e.key==='Enter'&&$('formWave')&&e.target.tagName==='INPUT')applyGen();return}
  if(e.target.id==='potNumber'&&e.key==='Enter')return potApply();
  if(/INPUT|TEXTAREA|SELECT|BUTTON/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='Escape')return act('cancel');
  if(e.key.toLowerCase()==='m'&&['gen','scope'].includes(look))return readScreen();
  if(look==='gen'&&!genOff){
   if(/^[0-9.,]$/.test(e.key))key(e.key.replace(',','.'));
   if(e.key==='-')key('±');if(e.key==='Backspace')arrow(-1);
   if(e.key==='Enter'&&buf)setValue(numberInput(buf));
  }
 });
 new ResizeObserver(()=>{if(window.ready3)resize()}).observe($('viewport'));
 // On narrow screens the guide covers the board. Restore the desktop choice
 // when the window grows instead of leaving the panel over the controls.
 let desktopGuideHidden=false;
 matchMedia('(max-width:850px)').addEventListener('change',e=>{
  if(e.matches)desktopGuideHidden=$('workspace').classList.contains('hideGuide');
  reduceGuide(e.matches||desktopGuideHidden);
 });
 window.addEventListener('pagehide',storeProgress);
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden)storeProgress();
  else if(mode==='exam'&&refreshClock()===0)finishExam(false);
 });
}
function boot(){
 lab=numLab;const saved=readJson(keyStore()),s=saved?.s;
 circ=mapOf(s?.circ);if(!circ||circ.lab!==lab)circ=circuits(lab)[0];
 unitIndex=indexOfSize(s?.unitIndex,circ.units.length)?s.unitIndex:0;
 lineIndex=indexOfSize(s?.lineIndex,U0().steps.length)?s.lineIndex:0;
 if(s&&s.layout==null&&Number.isInteger(s.lineIndex)){
  const idx=U0().steps.findIndex((t,i)=>(t.slot??i)===s.lineIndex);
  if(idx>=0)s.lineIndex=lineIndex=idx;
 }
 record=readRows(saved?.record);notes=typeof saved?.notes==='string'?saved.notes:'';
 document.title='CE124 · Lab 0'+lab+' · '+subjects[lab].name;
 if(sizeMobile())$('workspace').classList.add('hideGuide');
 clearBench();launchDesk();
 const restored=s&&restoreState(s);
 bind();saveJson('ce124.studio.v1.last',lab);window.ready3=true;render();resize();if(restored){restorePanel(s);storeProgress()}else if(s)say('Đã đặt lại thiết bị do dữ liệu cũ không đủ. Giữ các kết quả đọc được.');$('loading').hidden=true;
}
try{boot()}catch(error){
 console.error(error);
 $('loading').hidden=false;$('loading').querySelector('strong').textContent='Chưa tải được bàn đo. Hãy thử bản 2D hoặc mở lại trang.';
}

