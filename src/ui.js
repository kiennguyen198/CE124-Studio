const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||new URLSearchParams(location.search).has('still');
const action=(a,label,cls='',extra='')=>'<button data-act="'+a+'" class="'+cls+'" '+extra+'>'+label+'</button>';
const opt=(v,t,selected=false)=>'<option value="'+v+'"'+(selected?' selected':'')+'>'+cleanText(t)+'</option>';
const replace=(id,html)=>{let el=$(id);if(el._prev!==html){el.innerHTML=html;el._prev=html}};
const clockLabel=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
function popup(title,html,wide=false) {
 const box=$('dialog'),prevTop=box.open&&$('modalTitle').textContent===title?box.scrollTop:0;
 const focused=box.open&&document.activeElement?.dataset?.act;
 if($('modalTitle').textContent!==title&&$('alertText'))$('alertText').hidden=true;
 $('modalTitle').textContent=title;$('modalBody').innerHTML=html;box.classList.toggle('wide',wide);
 if(!box.open)box.showModal();box.scrollTop=prevTop;if(focused)box.querySelector('[data-act="'+focused+'"]')?.focus({preventScroll:true});
}
function closeModal(){if($('alertText'))$('alertText').hidden=true;let video=$('film');if(video)video.pause();$('dialog').close();$('modalBody').replaceChildren()}
function syncClock(){$('exam').textContent=mode==='exam'?'Dừng · '+clockLabel(examRemaining):'Thi thử'}
function render(){
 psOn=[railOn(12),railOn(5),false,false];
 sys=buildSystem();
 if(window.ready3){syncScene();updateUI();storeProgress()}
}
function viewNav(){
 let views=['all','kit','amp','vom'];
 if(circ.ps)views.push('supply');
 if(circ.circuit)views.push('gen');
 if(circ.circuit&&!circ.dcGen)views.push('scope');
 let links=views.filter(v=>!flatMode||v!=='all').map(v=>action('view-'+v,viewTitles[v],look===v?'chosen':'')).join('');
 replace('views',links);
}
function updateUI(){
 if(!ends.some(Boolean))hideLeads=false;
 if(!window.ready3)return;
 const t=task(),exam=mode==='exam',demo=demoMode();
 viewNav();syncClock();
 const choices=circuits(lab);
 $('labname').textContent='LAB 0'+lab;
 replace('circuit',choices.map(c=>opt(c.id,c.name+(lab===1?' · T'+c.nt[0]+'–T'+c.nt.at(-1):''),c===circ)).join(''));
 replace('unit',circ.units.map((u,i)=>opt(i,u.name,i===unitIndex)).join(''));
 replace('step',U0().steps.map((s,i)=>opt(i,(recordedStep(i)?'✓ ':'')+(i+1)+'. '+s.name,i===lineIndex)).join(''));
 for(let k of ['circuit','unit','step'])$(k).disabled=exam;
 $('circuit').value=circ.id;$('unit').value=unitIndex;$('step').value=lineIndex;
 $('demobtn').textContent=demo?'Về tự luyện':exam?hints?'Đã gợi ý':'Gợi ý':'Xem mẫu';
 $('demobtn').classList.toggle('on',demo||exam&&hints);
 $('labelbtn').classList.toggle('on',showNames);
 $('sidebtn').classList.toggle('on',!$('workspace').classList.contains('hideGuide'));
 $('sidebtn').textContent=$('workspace').classList.contains('hideGuide')?'Hướng dẫn':'Ẩn hướng dẫn';
 $('refbtn').textContent=[3,4].includes(lab)&&window.withVideos?'Ảnh và video':'Tư liệu';
 $('resetbtn').textContent=demo?'Dựng lại':'Làm lại';
 $('unarm').hidden=active<0;$('undobtn').disabled=!undo.length;$('liftbtn').hidden=!anyMeter();
 $('mode').textContent=(demo?'XEM MẪU':exam?(examPlan?.ticket?'THI THỬ · THĂM '+examPlan.ticket.code:'THI THỬ'):'TỰ LUYỆN')+'   /   '+(lineIndex+1)+' trên '+U0().steps.length+(flatMode?'   ·   2D':'');
 $('curName').textContent=t.name;$('progress').style.width=100*(demo?lineIndex+1:currentRows().length)/U0().steps.length+'%';
 $('objective').textContent=targetDescription();
 let checks=checkList(),first=checks.find(x=>!x.ok),ok=!first,fields=expectedFields();
 const simpleName=x=>x.act.startsWith('pair')?x.text.split(' · ')[0]+' · cắm dây':x.act==='supplyMenu'?'Chọn nguồn':x.act==='jumpers'?'Kiểm tra jumper':x.act==='meterMenu'?'Thiết lập VOM':x.text;
 replace('check',checks.map((x,i)=>'<button data-act="'+x.act+'" class="tick '+(x.ok?'good':x===first?'todo':'')+'"><b>'+(x.ok?'✓':i+1)+'</b><span>'+cleanText(liveMode()?x.text:simpleName(x))+'</span><small>›</small></button>').join(''));
 const stamp=[keyRow(),ok,mode,!!recordedStep(),fields.map(f=>f[0]).join('-')].join('/');
 if(ok){
  if(stamp!==lastTab||demo){
   $('answer').innerHTML=demo?
    '<div class="call">'+fields.map(([n,u,v])=>cleanText(n)+' <b class="mint">'+(Number.isFinite(v)?shortN(v,5):v)+' '+u+'</b>').join('<br>')+'</div><div class="row" style="margin-top:9px">'+action('nextLine','Mẫu tiếp →','primary')+action('demo','Tự luyện')+'</div>':
    '<form id="formRead"><div class="inlineForm">'+fields.map(([k,u,v],i)=>'<label>'+cleanText(k)+(u?' · '+u:'')+'<input id="n'+i+'" inputmode="'+(t.ol?'text':'decimal')+'" autocomplete="off" placeholder="'+(t.ol?'OL':'…')+'"></label>').join('')+'</div><div class="row"><button type="submit" class="primary">'+(exam?(examPlan?.ticket&&lineIndex<2?'Ghi và tiếp tục':'Nộp bài'):recordedStep()?'Ghi lại':'Kiểm tra và ghi')+'</button>'+(exam?'':action('read','Đọc máy','','type="button"'))+'</div><div id="feedback" class="warn" role="status"></div></form>';
  }
  if($('feedback'))$('feedback').textContent=entryFeedback;
 }else {
  $('answer').innerHTML='<div class="call">'+cleanText(liveMode()?first.detail:'Hoàn thành các mục còn trống. Nút Gợi ý sẽ hiện chi tiết từng bước.')+'</div>';
 }
 $('writeNow').hidden=!ok||demo;
 const hasGuide=!$('workspace').classList.contains('hideGuide');
 if(ok&&hasGuide&&stamp!==lastTab)requestAnimationFrame(()=>revealReading(false));
 lastTab=stamp;
 let mini=(isAC()&&sys.drv&&sys.spec.notes?'<p>'+cleanText(sys.spec.notes)+'</p>':'');
 let gt=liveMode()?'<details id="brief"><summary>Vì sao làm như vậy?</summary><p>'+cleanText(U0().note)+'</p>'+mini+'</details>':'';
 let keepOpen=$('brief')?.open;
 replace('footGuide',gt+'<div class="row">'+action('learn','Ôn nhanh')+(exam?'':action('prep','Tự kiểm tra'))+action('compareKit','Đối chiếu KIT')+(exam?'':action('sheet','Bảng đo · '+currentRows().length))+'</div>');
 if(keepOpen&&$('brief'))$('brief').open=true;
 let prompt=active>=0?leadName(active)+' → '+(liveMode()&&expectedPin(active)?Tn(expectedPin(active))+' · '+titleT(circ,expectedPin(active)):'chọn một chân trên KIT')+'.':
  demo&&ok?(isAC()?'Bấm Hiện sóng để đọc Pk-Pk.':'Bấm VOM để xem số đo.')+' Mẫu giữ nguyên phiếu tự luyện.':ok?'Đã sẵn sàng. Nhập số theo đơn vị trên phiếu đo.':
  liveMode()?first.detail:targetDescription()+' · Bấm Gợi ý nếu cần.';
 if(active<0&&look==='gen'&&buf&&!genOff)prompt='Đang nhập '+buf+'. Chọn phím đơn vị trên máy phát để xác nhận.';
 replace('next','<b>'+(active>=0?'ĐANG CẮM':demo?'MẪU':exam?examStamp():ok?'ĐỦ BƯỚC':'BƯỚC '+(checks.indexOf(first)+1))+'</b>'+cleanText(prompt));
 drawDock();drawTools();displayCard();
}
function drawDock(){
 let clusters='';
 for(let i of [...(circ.circuit?(circ.dcGen?[0]:[0,2,4]):[]),6]){
  const title=i===6?'VOM · '+displayVm():i===0?'Máy phát · '+(hasOutput()?'ON':'OFF'):'CH'+(i/2)+' · '+(scopeOff||!scope.on[i/2-1]?'OFF':sys.drv?read(i/2-1,4):'Hiện sóng');
  const top=i===6?'meterMenu':i===0?'genMenu':'scopeMenu';
  let leadButtons=[i,i+1].map(k=>action('lead'+k,leadName(k).split(' · ')[1]+' '+(ends[k]||'–'),active===k?'held':ends[k]?'wired':'','aria-label="'+leadName(k)+' '+(ends[k]||'chưa nối')+'"')).join('');
  clusters+='<div class="cluster" style="--tone:'+leadColorsUI[i]+'">'+action(top,'<span>'+title+'</span>'+(i===2||i===4?'<i>×'+probeReal[i/2-1]+'</i>':'<small>Chỉnh ›</small>'),'dtitle')+leadButtons+'</div>';
 }
 let power=circ.ps?'<div class="cluster tools">'+action('plug',plugged?(otherJack?socketList():'J'+plugged+' đã nối'):liveMode()?'Nối J'+jackFor(circ.j5?selectPort:circ.ps):'Giắc',plugged?'power':'')+action('power',powerOn?'● '+sys.v+' V':'○ Nguồn',powerOn?'power':'')+
  (circ.hd.length?action('jumpers','Jumper'+(opened.size?' · '+opened.size:'')):action('supplyMenu','Nguồn'))+
  (circ.vH?action('voltage','H'+circ.vH+' · '+selectPort+' V'):action('view-supply','Bo nguồn'))+'</div>':'';
 let ops=action('pins','Chọn chân')+(circ.circuit?action('output','Output '+(hasOutput()?'ON':'OFF'),hasOutput()?'power':''):action('meterMenu','Đổi thang'));
 replace('dock',clusters+power+'<div class="cluster tools sm">'+ops+'</div>');
}
function displayVm(){const [s,u]=hold||vmRead();return vmState?s+' '+u:'OFF'}
function drawTools(){
 let widget='';
 if(look==='gen'){
  widget=action('genMenu','Cài máy phát')+action('signalScreen','Đọc màn hình')+action('output',hasOutput()?'Tắt Output':'Bật Output',hasOutput()?'on':'')+action('load',G().hi?'HiZ':'50 Ω')+action('sine','Sine');
  if(circ.dcGen)widget+=action('square','Square 99,09%');
 } else if(look==='scope'){
  widget=action('scopeMenu','Cài CH1 / CH2')+action('auto','Auto Set')+action('measure','Measure')+action('signalScreen','Đọc màn hình')+action('save','Lưu sóng')+action('math','Math −',scope.math?'on':'');
 } else if(look==='vom'){
  widget=action('meterMenu','Dây và thang')+action('meter0','ZOYI',vmIndex?'':'on','id="blueV"')+action('meter1','Keysight',vmIndex?'on':'','id="orangeV"')+action('lift','Nhấc que')+action('view-amp','Về KIT');
 } else if(look==='supply'){
  widget=action('supplyMenu','Chọn nguồn')+action('plug',plugged?'Rút J'+plugged:'Nối giắc')+action('power',powerOn?'Tắt nguồn':'Bật nguồn')+action('view-amp','Về KIT');
 } else {
  if(circ.pot){
   widget='<div class="potAdjust"><label for="potRange">POT'+circ.pot+'</label>'+action('potMinus','−')+'<input type="range" min="0" max="'+circ.limit+'" step="1" id="potRange">'+action('potPlus','+')+'<input aria-label="Điện trở POT, đơn vị ohm" inputmode="decimal" id="potNumber"><span>Ω</span>'+action('potApply','Đặt')+'</div>';
  }
  if(lab===1&&task().type==='dio'&&!demoMode())widget+=action('reverse','Đảo que','',ends[6]&&ends[7]&&ends[6]!==ends[7]?'':'disabled');
  if(circ.full)widget+=action('diffMenu',differential?'CH2 vi sai ảo':'Đầu dò thường',differential?'on':'');
  if(circ.circuit&&!circ.dcGen)widget+=action('scopeMenu','Hiện sóng')+action('auto','Auto Set');
  if(!circ.circuit||!isAC())widget+=action('meterMenu','Thang VOM');
  widget+=action('pins','Sơ đồ chân')+action('compareKit','Ảnh thật','','title="Đặt ảnh KIT thật cạnh mô phỏng của vùng đang luyện"');
  if((look==='amp'||look==='kit')&&ends.some(Boolean))
   widget+=action('wireView',hideLeads?'Hiện dây đo':'Ẩn dây đo',hideLeads?'on':'','title="Chỉ thay đổi hình ảnh. Giữ nguyên các điểm nối và số đo."');
 }
 replace('controls',widget);
 if($('potRange')){
  $('potRange').value=pot;
  if(document.activeElement!==$('potNumber'))$('potNumber').value=pot;
 }
}
function displayCard(){
 let html='';
 if(look==='vom'||look==='supply'||look==='scope'||look==='gen'){
  let text=look==='vom'?'VOM · '+modeTitle():look==='supply'?'Nguồn KIT':look==='scope'?'TDS 2014C':'SDG6022X · CH'+(gi+1);
  let v=look==='vom'?displayVm():look==='supply'?(powerOn?sys.v+' V':'OFF'):look==='scope'?'CH1 '+read(0,4):G().w==='DC'?G().o+' Vdc':hz(G().f);
  let detail=look==='vom'?(hold?'HOLD':!vmPorts.every(Boolean)?'Thiếu phích':redJack!==keySlot()?'Kiểm tra cổng đỏ':vmIndex?'Keysight U1233A':'ZOYI VC17B+'):look==='supply'?socketList()?socketList()+' đã nối'+(circ.j5?' · H'+circ.vH+' chọn '+selectPort+' V':''):'Chưa nối giắc':look==='scope'?'CH2 '+read(1,4)+' · Pk-Pk':G().w+' · '+fmtV(G().v,'Vpp');
  html='<span class="mint">'+text+'</span><span class="value">'+v+'</span>'+detail;
  if(look==='scope'&&task().math&&scope.math&&scope.op===0&&!scopeOff)html+='<p class="gold">Math '+mathDisplay()+'</p>';
  if(look==='gen')html+='<div>Offset '+fmtV(G().o)+'</div>';
  if(look==='gen'&&genOff||look==='scope'&&scopeOff)html='<span class="mint">'+text+'</span><span class="value">OFF</span>';
  if(look==='vom')html+='<div class="row">'+action('meterMenu','Chọn thang')+action('lift','Nhấc que')+'</div>';
 }else if(!isAC()||anyMeter()){
  html='<span class="mint">VOM · '+modeTitle()+'</span><span class="value">'+displayVm()+'</span>'+(anyMeter()?'<div>'+ends.slice(6).map(e=>e||'–').join(' / ')+'</div>':'')+'<div class="row">'+action('meterMenu','Cài VOM')+'</div>';
 }else {
  html='<span class="mint">'+(task().math?'Điện áp so với T16':'CH1 → CH2')+'</span><div style="color:var(--gold)">'+(task().math?'T18 ':'Vin ')+read(0,4)+'</div><div style="color:var(--sky)">'+(task().math?'T17 ':'Vout ')+read(1,4)+'</div><div class="row">'+action('view-scope','Xem sóng')+'</div>';
 }
 if(task().point&&sys.powered&&liveMode())html+='<div>'+task().axis+' '+shortN(sys.b.row[task().axis+' (V)'],3)+' V</div>';
 replace('instrument',html);
 $('instrument').classList.toggle('hide',flatMode&&['scope','gen','vom','supply'].includes(look)||(c3.clientWidth<820&&['scope','gen','vom','supply'].includes(look))||(c3.clientWidth<510&&['kit','amp'].includes(look)));
}
function potFocus(){
 if(!['amp','kit'].includes(look))view('amp');
 if($('potNumber')){$('potNumber').focus();$('potNumber').select()}
}
function potApply(){
 let n=dec($('potNumber').value);if(!Number.isFinite(n)||n<0||n>circ.limit)return say('Nhập từ 0 đến '+circ.limit+' Ω.');
 $('potNumber').blur();setPot(n);
}
function hintAction(i){
 const choose=targetOK(i)&&!targetOK(i+1)?i+1:i;
 if(active===choose)active=-1;
 pickLead(choose);
}
function revealReading(manual=true){
 if(manual&&$('workspace').classList.contains('hideGuide'))reduceGuide(false);
 const answer=$('answer'),panel=$('guide');
 const a=answer.getBoundingClientRect(),p=panel.getBoundingClientRect();
 if(a.bottom>p.bottom-10)panel.scrollTop+=a.bottom-p.bottom+18;
 if(a.top<p.top)panel.scrollTop+=a.top-p.top-18;
 if(manual)$('n0')?.focus({preventScroll:true});
}
function reduceGuide(force){
 $('workspace').classList.toggle('hideGuide',force??!$('workspace').classList.contains('hideGuide'));
 updateUI();
}
function sizeMobile(){return matchMedia('(max-width:850px)').matches}

