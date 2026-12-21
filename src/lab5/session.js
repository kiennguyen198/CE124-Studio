const progressStore=require('../progress');
// Only the self-practice bench is resumable. A timed attempt never replaces it.
const benchKey5='ce124.studio.v1.lab5',answers5=['vi','vo','ag'];
let practice5='',saving5=0,restoring5=false;
function sameTask5(a,b){return a&&b&&['k','r','v','f','row'].every(k=>a[k]===b[k])}
function validGoal5(t){
 if(!t||![1,2].includes(t.k)||!Number.isInteger(t.r)||t.r<100||t.r>5100||
 ![t.v,t.f].every(Number.isFinite)||t.v<.01||t.v>6||t.f<1||t.f>1e4)return false;
 return true;
}
function feasible5(t){
 if(!validGoal5(t))return false;
 const [min,max]=offsetRange5(t);
 return max-min>1e-4;
}
function validSnapshot5(s){
 if(!s||s.version!==1||!(s.aim?.row!=null?validTable5(s.aim):feasible5(s.aim))||!Object.hasOwn(views,s.look)||
 !listOf(s.gens,2,g=>wellFormedSignal(g,false))||!scopeConfig(s.scope)||!probeSet(s.probeReal)||
 ![0,1].includes(s.gi)||![-1,0,1].includes(s.genPort)||!indexOfSize(s.par,8)||
 !listOf(s.pots,2,x=>Number.isInteger(x)&&x>=0&&x<=5000)||
 ![0,s.aim.k].includes(s.lockedPot)||![0,1].includes(s.vmIndex)||!indexOfSize(s.vmState,12)||!indexOfSize(s.vmTone,3)||
 ![s.portOn,s.vmPorts].every(p=>boolList(p,2))||!boolList(s.psOn,4)||!Number.isFinite(s.vmZero)||
 ![s.rfConfirmed,s.plugged,s.vmRel,s.testing,s.showNames,s.scopeOff,s.genOff,s.pred,s.measured,s.checked,s.won,s.drawer].every(logical)||
 !listOf(s.form,3,x=>typeof x==='string'&&x.length<=80)||
 !listOf(s.ends,8,(x,i)=>x===null||typeof x==='string'&&(Object.hasOwn(pads,x)&&(i>=6||/^T\d+$/.test(x))||i>=6&&['Nguồn+','Nguồn−'].includes(x))))return false;
 if(s.hold!==null&&!listOf(s.hold,3,x=>typeof x==='string'&&/^[\d. +\-AVCDmΩkOL]*$/.test(x)))return false;
 if(s.testing&&(s.ends.slice(0,6).some(Boolean)||s.psOn[0]&&s.plugged))return false;
 const live=s.plugged&&s.psOn[0],g=s.gens[s.genPort];
 if(live&&s.vmState===4&&s.ends.slice(6).some(Boolean)||s.genOff&&s.gens.some(x=>x.on)||g?.on&&!s.testing&&s.ends[0]&&!live)return false;
 return true
}
function snapshot5(){
 if(liveDemo||mode!=='free'||restoring5||!aim)return;
 practice5=JSON.stringify({version:1,hide5,aim,lockedPot,rfConfirmed,ends,genPort,portOn,vmPorts,plugged,psOn,vmIndex,vmState,vmTone,vmRel,vmZero,hold,
  testing,scope,probeReal,gi,par,gens,showNames,pots,scopeOff,genOff,pred,measured,checked,won,form:answers5.map(x=>$(x).value.slice(0,80)),look:look||'all',drawer:!$('drawer').hidden,trace:scope.run?undefined:saveFrame(frozen)});
 clearTimeout(saving5);
 saving5=setTimeout(flush5,130)
}
function flush5(){
 clearTimeout(saving5);if(!practice5)return;
 try{progressStore.setItem(benchKey5,practice5)}catch{}
}
function saved5(){
 try{
  const s=JSON.parse(practice5||progressStore.getItem(benchKey5)||'null');
  if(validSnapshot5(s))return s
 }catch{}
 return null
}
function restore5(s=saved5()){
 if(!s)return false;
 restoring5=true;
 try{
  mode='free';tips=true;initExercise(s.aim.k,false,s.aim);
  hide5=s.hide5===true;useVm(s.vmIndex,true);
  ({lockedPot,rfConfirmed,ends,genPort,portOn,vmPorts,plugged,psOn,vmState,vmTone,vmRel,vmZero,hold,
   testing,scope,probeReal,gi,par,gens,showNames,pots,scopeOff,genOff,pred,measured,checked,won}=s);
  answers5.forEach((x,i)=>$(x).value=s.form[i]);
  previousTasks=null;frozen=scope.run?null:readFrame(s.trace);menu='measure';openRow=-1;resetSheetScroll=false;
  if(won)$('result').textContent='Đúng · '+(kind===1?'Ngược pha 180°.':'Cùng pha.');
  render();view(s.look,true);drawer(s.drawer);
  if(s.drawer&&won)$('result').scrollIntoView({block:'nearest'});
  say('Đã khôi phục bàn tự lắp Hình '+kind+'.');
  return true
 }finally{restoring5=false}
}
function backToBench5(){if(!restore5()){demo(kind);view('all')}}
function practiceButton5(){
 const task={...aim};
 if(liveDemo){
  const s=saved5();
  if(sameTask5(s?.aim,task))return restore5(s);
  return fresh(kind,task)
 }
 popup('Làm lại bài này?','<p>Bàn sẽ về trạng thái chưa lắp. Các thông số đề được giữ nguyên.</p><button id="stay5">Tiếp tục bài đang làm</button> <button id="restart5" class="primary">Làm lại</button>');
 $('stay5').onclick=()=>$('pop').close();$('restart5').onclick=()=>fresh(kind,task)
}
function setupSession5(){
 for(const id of answers5){
  const field=$(id);field.inputMode='decimal';field.maxLength=40;
  field.addEventListener('input',()=>{if(won){won=false;$('result').textContent='';updateUI()}else $('result').textContent='';snapshot5()});
  field.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();if(id==='ag')$('check').click();else $(answers5[answers5.indexOf(id)+1]).focus()}})
 }
 addEventListener('pagehide',()=>{snapshot5();flush5()});
 document.addEventListener('visibilitychange',()=>{timer();if(document.hidden){snapshot5();flush5()}});
 if(!restore5())demo(1)
}
