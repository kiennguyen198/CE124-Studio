// HDTH 2026 tables 2 & 4 share the bench, but measure in opposite orders.
// A task has its own immutable row number and a small resumable lab notebook.
const tableRows5=[1,1,4,4,6,6,.5,1,2,4].map((v,i)=>({
 k:i<6?1:2, v, f:60, r:[1000,3000,680,1800,500,1200,2000,3000,1500,500][i],
 row:i, label:(i<6?'Bảng 2':'Bảng 4')+' · dòng '+(i<6?i+1:i-5)
}));
const tableKey5='ce124.studio.v2.ampRecords';
const gainFromRf5=t=>t.k===1?-t.rf/ri5:1+t.rf/ri5;
function forTable5(){return mode==='free'&&!liveDemo&&Number.isInteger(aim?.row)}
// Unlike exam mode, the worksheet also records clipped traces at the
// prescribed half-Vpp offset. Never accept a pin outside the model domain.
function possibleTable5(t){
 if(!validGoal5(t))return false;
 if(feasible5(t))return true;
 if(t.k!==1)return false;
 const m=stage5(1,t.r),span=m.span(t.v,-t.v/2);
 return !span.undefinedInput&&span.hi>m.floor;
}
function validTable5(t){
 if(!possibleTable5(t))return false;
 const entry=tableRows5[t.row];
 if(!Number.isInteger(t.row)||!entry||entry.k!==t.k||entry.v!==t.v||entry.f!==t.f||t.r>5100)return false;
 const z=t.ac;
 return (!z||[z.vi,z.vo,z.a,z.o,z.r].every(Number.isFinite)&&z.vi>0&&z.vo>0&&Number.isInteger(z.r)&&z.r>=100&&z.r<=5100&&typeof z.clipped==='boolean')&&
  (t.rf==null||Number.isInteger(t.rf)&&t.rf>=100&&t.rf<=5100)&&(!t.done||!!z&&t.rf===z.r)
}
let rows5={};
function loadRows5(){
 try {
  const old=JSON.parse(progressStore.getItem(tableKey5));
  for(const {row} of tableRows5){
   const t=old?.[row];
   if(t?.done&&t.row===row&&validTable5(t))rows5[row]=t;
  }
 }catch{}
}
function tablePicker5(sel=forTable5()?aim.row:0){
 const chosen=rows5[sel]||tableRows5[sel];
 popup('Bảng 2 và 4 · Lab 05',`<p class="dim">10 dòng theo hướng dẫn thực hành. Bàn dùng sin 60 Hz, điện áp đặt theo Vpp. Các giá trị Rf và Vout gợi ý có thể đổi trước khi tập. A đo lấy từ hai kênh khi sóng chưa xén. A từ Rf tính bằng điện trở đã đo và Ri = 1 kΩ.</p>
  <div class="tblScroll5" tabindex="0" aria-label="Các dòng thực hành, cuộn để xem đủ bảng"><table id="hdTable"><thead><tr><th>Dòng</th><th>Máy phát<br>Vpp</th><th>Mục tiêu</th><th>Rf đo<br>Ω</th><th>Vin<br>Vpp</th><th>Vout<br>Vpp</th><th>A đo</th><th>A từ Rf</th></tr></thead><tbody>
  ${tableRows5.map((t,i)=>{
   const z=rows5[i],r=z?.r||t.r;
   return `<tr class="${sel===i?'picked':''}"><td><button type="button" data-hdrow="${i}" aria-pressed="${sel===i}">${z?'✓ ':''}${i<6?'2.'+(i+1):'4.'+(i-5)}</button></td><td>${t.v}</td><td>${t.k===1?r+' Ω':fmt(t.v*(1+r/1000))+' Vpp'}</td><td>${z?.rf||'—'}</td><td>${z?fmt(z.ac.vi):'—'}</td><td>${z?fmt(z.ac.vo):'—'}</td><td>${z?(z.ac.clipped?'Xén':fmt(z.ac.a)):'—'}</td><td>${z?fmt(gainFromRf5(z)):'—'}</td></tr>`
  }).join('')}</tbody></table></div>
  <form id="hdSetup"><h3>${tableRows5[sel].label} · ${sel<6?'Đảo':'Không đảo'}</h3>
  <label>${sel<6?'Rf mục tiêu (Ω)':'Vout mục tiêu (Vpp)'} <input id="hdTarget" inputmode="decimal" value="${sel<6?chosen.r:fmt(chosen.v*(1+chosen.r/1000))}"></label>
  <button class="primary" id="hdGo">${rows5[sel]?'Đo lại':'Bắt đầu đo'}</button> <button type="button" id="hdCSV" ${Object.keys(rows5).length?'':'disabled'}>Tải CSV</button>
  <p class="dim">${sel<6?'Đo toàn bộ Rf bằng VOM rồi đo Vin, Vout trên hiện sóng.':'Chỉnh POT2 đến Vout mục tiêu rồi tắt Output và nguồn, đo Rf bằng VOM.'} Chọn dòng mới sẽ dọn bàn. Số đã lưu chỉ thay khi hoàn thành lần đo mới.</p><p id="hdErr" class="y" role="alert"></p></form>`);
 const tableHolder=$('hdTable').parentElement;
 tableHolder.scrollTop=Math.max(0,$('hdTable').querySelector('.picked').offsetTop-$('hdTable').querySelector('thead').offsetHeight-12);
 $('hdTable').onclick=e=>{if(e.target.dataset.hdrow!=null)tablePicker5(+e.target.dataset.hdrow)};
 $('hdCSV').onclick=()=>{
  const lines=['Bang,Dong,Dat_Vpp,Hz,Offset_V,Rf_muc_tieu_ohm,Vout_muc_tieu_Vpp,Rf_do_ohm,Vin_do_Vpp,Vout_do_Vpp,A_do,A_tu_Rf,Trang_thai'];
  for(const t of Object.values(rows5)){
   const z=t.ac;
   lines.push([t.k*2,t.row-(t.k===1?0:6)+1,t.v,t.f,z.o,t.k===1?t.r:'',t.k===2?fmt(t.v*(1+t.r/ri5)):'',t.rf,z.vi,z.vo,z.clipped?'':z.a,fmt(gainFromRf5(t)),z.clipped?'Xen':'Tuyen tinh'].join(','))
  }
  const a=document.createElement('a');a.download='CE124-Lab05-Bang2-4.csv';a.href=URL.createObjectURL(new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 };
 $('hdSetup').onsubmit=e=>{
  e.preventDefault();const {k,v,f,row}=tableRows5[sel],goal=val('hdTarget');
  const r=k===1?goal:Math.round((goal/v-1)*1000),t={k,v,f,row,r};
  if(!Number.isInteger(r)||r<100||r>5100||k===2&&Math.abs(goal-v*(1+r/1000))>1e-5)return $('hdErr').textContent=k===1?'Rf nguyên từ 100 đến 5100 Ω.':'Chọn Vout tương ứng với Rf nguyên từ 100 đến 5100 Ω. Rf = 1000 × (Vout / Vin − 1).';
  if(!possibleTable5(t))return $('hdErr').textContent='Không thể đo mức này trong vùng mô phỏng. Chọn lại mục tiêu.';
  fresh(k,t);say('Đã mở '+tableRows5[sel].label+'. Xem Phiếu đo để bắt đầu.')
 }
}
function saveTable5(){
 const t=aim;t.done=true;
 rows5[t.row]=JSON.parse(JSON.stringify(t));
 try{progressStore.setItem(tableKey5,JSON.stringify(rows5))}catch{say('Không thể lưu trên trình duyệt. Tải bảng CSV trước khi đóng trang.')}
}
function tableState5(){
 const t=aim,reverse=kind===2,g=cg(),r=P()+100;
 const k=t.k,v=t.v,goal=v*(1+t.r/1000),enterRF=reverse?!!t.ac:!t.rf;
 if(t.done)return {step:'done',title:'Đã lưu dòng '+(t.row-(reverse?6:0)+1),note:'Rf = '+t.rf+' Ω · Vin = '+fmt(t.ac.vi)+' Vpp · Vout = '+fmt(t.ac.vo)+' Vpp · '+(t.ac.clipped?'Xén, không suy ra độ lợi tuyến tính.':'A đo = '+fmt(t.ac.a))+' · A từ Rf = '+fmt(gainFromRf5(t))+' ('+(reverse?'1 + Rf/Ri':'−Rf/Ri')+').'};
 if(enterRF){
  const pair=ohmPair();
  const ready=pair&&pair[1]===k&&pair[2]==='rf';
  const warn=ohmBlock()||(hold||vmRel?'Bỏ HOLD và REL.':vmState!==4||vmTone?'Chuyển VOM về Ω.':!ready?(reverse?'Đo T11 ↔ đầu trái R4.':'Đo chân giữa POT1 ↔ T5.')+' Đây là Rf, gồm 100 Ω và POT.':
    !reverse&&!approx(r,t.r)?'Chỉnh POT1 để số đo đạt '+t.r+' Ω.':reverse&&r!==t.ac.r?'Đã đổi POT2, cần đo lại sóng.':'');
  return {step:'rf',title:reverse?'2 · Đo Rf sau khi chỉnh':'1 · Đặt Rf = '+t.r+' Ω',note:reverse?'Đã ghi Vout = '+fmt(t.ac.vo)+' Vpp. Giữ nguyên POT2, tắt Output rồi tắt nguồn KIT. Đo Rf bằng Ω.':'Đặt thang Ω và đo cả POT1 nối tiếp R1. Đọc đúng đơn vị trước khi nhập.',warn}
 }
 const half=(reverse?1:-1)*g.v/2;
 const clipOK=data.clip&&!data.invalidPin&&approx(g.o,half);
 const issue=generatorIssue5(clipOK),linked=correct()&&!testing;
 const setup=!linked?'Nối máy phát, CH1, CH2 theo thứ tự '+(reverse?'T7–8, T9–10, T11–12.':'T1–2, T3–4, T5–6.'):!powerOn?'Nối J1 và bật 12 V.':!g.on?'Bật Output tại kênh đang nối.':'';
 const seen=[0,1].every(i=>scope.m.some(([j,m])=>i===j&&m===4)&&read(i,4)!=='?'&&sig(i).pp>0);
 const warn=ends.slice(6).some(Boolean)?'Nhấc cả hai que VOM.':issue||setup||scopeProblem(clipOK)||(!seen?'AutoSet rồi chọn Measure → Pk-Pk trên cả hai kênh.':reverse&&!approx(sig(1).pp,goal)?'Chỉnh POT2 để CH2 đạt '+fmt(goal)+' Vpp.':'');
 return {step:'ac',title:reverse?'1 · Chỉnh Vout = '+fmt(goal)+' Vpp':'2 · Đo hai kênh',warn,
  note:`Sine · ${t.f} Hz · ${v} Vpp · HiZ. Offset theo bài ${fmt((reverse?1:-1)*v/2)} V. ${clipOK?'Sóng bị xén. Để trống A.':feasible5(t)?'Thử '+fmt(offsetHint())+' V để đo tuyến tính.':'Chỉ ghi dạng sóng bị xén, để trống A.'} ${reverse?'Vặn POT2 và theo dõi CH2, chưa đo Rf.':'Ghi Vin theo CH1 tại KIT.'}`}
}
function bindTable5(){
 loadRows5();
 $('list').insertAdjacentHTML('beforebegin',`<section id="hdSheet" hidden><b id="hdTitle"></b><p id="hdNote"></p><p id="hdWarn" class="y" role="status"></p>
 <form id="hdMeasure"><div id="hdAC" class="form"><label>Vin · Vpp<input id="hdVi" inputmode="decimal"></label><label>Vout · Vpp<input id="hdVo" inputmode="decimal"></label><label>A có dấu<input id="hdA" inputmode="decimal"></label></div>
 <label id="hdOhm">Rf (Ω)<input id="hdRf" inputmode="numeric"></label><p id="hdError" class="y" role="alert"></p>
 <button class="primary" id="hdCapture">Ghi số</button></form><button id="hdBook">Mở bảng</button> <button id="hdNext" hidden>Dòng tiếp</button></section>`);
 $('hdBook').onclick=()=>tablePicker5();
 $('hdNext').onclick=()=>tablePicker5((aim.row+1)%10);
 $('hdMeasure').oninput=()=>{$('hdError').textContent=''};
 $('hdMeasure').onsubmit=e=>{
  e.preventDefault();if(!forTable5())return;
  const z=tableState5(),t=aim;
  if(z.warn||t.done)return $('hdError').textContent=z.warn||'Dòng đã lưu.';
  if(z.step==='rf'){
   if(val('hdRf')!==P()+100)return $('hdError').textContent='Nhập Rf theo Ω. 1 kΩ = 1 000 Ω.';
   lockedPot=kind;t.rf=P()+100;
  }else{
   const vi=val('hdVi'),vo=val('hdVo'),a=val('hdA'),clipped=data.clip;
   if(!approx(vi,sig(0).pp)||!approx(vo,sig(1).pp)||vi<=0||vo<=0)return $('hdError').textContent='Kiểm tra Pk-Pk tại KIT. Đổi mV thành V.';
   if(clipped?$('hdA').value.trim():!approx(a,Math.sign(gain())*sig(1).pp/sig(0).pp))return $('hdError').textContent=clipped?'Sóng bị xén. Để trống A.':'Tính Vout/Vin. Mạch đảo mang dấu âm.';
   t.ac={vi,vo,a:clipped?0:a,clipped,r:P()+100,o:cg().o};lockedPot=kind;
  }
  if(t.rf&&t.ac)saveTable5();
  $('hdMeasure').reset();$('hdError').textContent='';render();$('drawer').scrollTop=0
 }
}
function refreshTable5(){
 const t=aim,z=tableState5(),done=z.step==='done';
 $('circuit').textContent=tableRows5[t.row].label+'  ▾';
 $('values').textContent=t.v+' Vpp · 60 Hz · '+(kind===1?'Rf '+t.r+' Ω':'Vout '+fmt(t.v*(1+t.r/1000))+' Vpp');
 $('hdTitle').textContent=z.title;$('hdNote').textContent=z.note;$('hdWarn').textContent=z.warn||'';
 $('hdAC').hidden=z.step!=='ac';$('hdOhm').hidden=z.step!=='rf';$('hdMeasure').hidden=done||!!z.warn;$('hdNext').hidden=!done;
 $('hdCapture').textContent=z.step==='rf'?'Ghi Rf':'Ghi sóng';
 $('hint').textContent=active>=0?leadName(active)+' → chọn điểm đo':z.warn||z.title+' · Mở Phiếu đo';
 $('undo').disabled=!undoStack.length;$('experiment').hidden=$('lessonClips').hidden=false;
 $('hint').className='';$('practice').hidden=$('demo').hidden=true;
 syncQuick5();timer();snapshot5()
}
