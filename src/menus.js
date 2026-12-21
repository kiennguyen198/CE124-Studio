function meterMenu(){
 let switches=vmIndex?[0,1,2,4,11,5,6,8]:[0,1,2,3,4,11,5,6,7,8];
 let scales=switches.map(i=>action('scale-'+i,rangeName(i),meterMode()===i?'on':'')).join('');
 let ports=(vmIndex?[[0,'A'],[2,'COM'],[3,'V Ω µA']]:[[0,'20 A'],[1,'mA µA'],[2,'COM'],[3,'V Ω']]).map(([i,title])=>action('jack-'+i,title,(i===2?vmPorts[1]:vmPorts[0]&&redJack===i)?'on':'')).join('');
 let status=vmMeasure();
 popup('Đồng hồ vạn năng',
  '<div class="row">'+action('meter0','ZOYI VC17B+',!vmIndex?'on':'')+action('meter1','Keysight U1233A',vmIndex?'on':'')+'<span class="grow"></span>'+action('view-vom','Đến VOM')+'</div>'+
  '<section class="callout"><div class="row"><strong class="mint grow" style="font-size:24px">'+displayVm()+'</strong><b>'+modeTitle()+(vmRel?' · Bù dây':'')+(hold?' · HOLD':'')+'</b></div><p>'+(vmState&&status.err?status.err:status.ol?'OL · Không có đường dẫn ở thang này.':'Chọn thang hoặc đổi cổng ở bên dưới.')+'</p></section>'+
  '<h3>Chọn nhanh thang và phích</h3><div class="row">'+scales+'</div>'+
  '<p class="small muted">Chọn nhanh sẽ gắn cả hai phích. Trên đồng hồ 3D, bấm từng cổng và xoay núm để tự thao tác.'+(vmIndex?' Trên U1233A, dây đỏ ở VΩµA khi đo µA và cổng A khi đo dòng lớn hơn.':' Trên ZOYI, đặt Ω rồi bấm SELECT hai lần để đo diode.')+'</p>'+
  '<h3>Cổng đang cắm</h3><div class="row">'+ports+'</div><div class="row">'+(circ.id==='r'&&vmState===4&&vmTone===0?action('rel',vmIndex?'NULL':'REL',vmRel?'on':''):'')+action('hold','HOLD',hold?'on':'')+action('lift','Nhấc hai que')+action('view-amp','Về mạch','primary')+'</div>');
}
function supplyMenu(){
 if(!circ.ps)return popup('Nguồn KIT','<p>Mạch đang chọn không cần nguồn DC từ bo cấp nguồn.</p>');
 let out=circ.j5?'<p>H'+circ.vH+' chỉ cấp một mức cho tầng này. Có thể cắm sẵn cả hai giắc. Tắt hai nhánh trước khi chuyển H. Dây đã cắm được giữ nguyên.</p><div class="row">'+[12,5].map(x=>action('switch-'+x,'H'+circ.vH+' · '+x+' V',selectPort===x?'on':'')).join('')+'</div>':'';
 out+='<h3>Cắm nguồn</h3><div class="row">'+[circ.j,circ.j5].filter(Boolean).map(j=>action('sjack-'+j,'J'+j+' · '+(j===circ.j?circ.ps:5)+' V'+(jackPresent(j)?' ✓':''),jackPresent(j)?'on':'')).join('')+action('power',powerOn?'Tắt nguồn':'Bật nguồn',powerOn?'on':'')+'</div><p>Bo CE124 cấp 5 V qua giắc 5V và 12 V qua V_IN trong mô phỏng. Tắt nguồn trước khi đổi giắc hoặc tháo jumper.</p>';
 if(circ.j5)out+='<h3>Công tắc từng nhánh</h3><div class="row">'+[12,5].map((v,i)=>action('rail-'+i,(i?'SW2':'SW3')+' · '+v+' V · '+(railOn(v)?'Bật':'Tắt'),railOn(v)?'on':'')).join('')+'</div><p class="small muted">H'+circ.vH+' chọn J'+jackFor(selectPort)+'. Tầng đang '+(validSupply()?'nhận '+validSupply()+' V':'mất nguồn')+'. Nút nguồn nhanh chỉ điều khiển nhánh đang chọn.</p>';
 if(circ.hd.length)out+=jumpersMenu();
 out+='<div class="row">'+action('view-supply','Xem bo nguồn')+action('view-amp','Về mạch','primary')+'</div>';
 popup('Nguồn · '+circ.name,out);
}
function jumpersMenu(){
 return '<h3>Cầu nối jumper</h3><p class="small muted">Nút xanh là jumper đang đóng. Bấm để gỡ hoặc gắn lại.</p><div class="row">'+circ.hd.map(n=>action('hd-'+n,'HD'+n+' · '+(opened.has(n)?'hở':'đóng'),opened.has(n)?'':'on')).join('')+'</div>';
}
function genMenu(){
 let g=G();
 popup('Cài máy phát · CH'+(gi+1),'<div class="row">'+action('gselect0','CH1',gi===0?'on':'')+action('gselect1','CH2',gi===1?'on':'')+
  action('gbnc',genPort===gi?'BNC đã nối':'Nối BNC',genPort===gi?'on':'')+
  action('genPower',genOff?'Mở máy':'Máy đang bật',genOff?'':'on')+action('view-gen','Đến máy phát')+'</div>'+
  '<div class="gridform"><label>Dạng sóng<select id="formWave">'+['Sine','Square','Ramp','Pulse','Harmonic','DC'].map(w=>opt(w,w,g.w===w)).join('')+'</select></label>'+
  '<label>Load<select id="formLoad">'+opt(1,'HiZ',g.hi)+opt(0,'50 Ω',!g.hi)+'</select></label>'+
  '<label>Frequency · Hz<input id="formHz" inputmode="decimal" value="'+shortN(g.f,8)+'"></label>'+
  '<label>Amplitude · Vpp<input id="formAmp" inputmode="decimal" value="'+shortN(g.v,7)+'"></label>'+
  '<label id="offsetLabel"><span>Offset / DC · V</span><input id="formOffset" inputmode="decimal" value="'+shortN(g.o,7)+'"></label>'+
  '<label>Phase · °<input id="formPhase" value="'+shortN(g.p)+'"></label><label>Duty Square · %<input id="formDuty" inputmode="decimal" value="'+g.duty+'"></label></div>'+
  (task().rect&&liveMode()?'<p class="small">Mục tiêu tại KIT <b>'+fmtV(task().pp,'Vpp')+'</b>. Với sin 0 V offset và tải HiZ, thử đặt <b>'+fmtV(generatorVpp(circ,task()),'Vpp')+'</b> để bù sụt áp qua 50 Ω.'+(task().math?' Dùng cùng mức đặt như bài đo Vin.':' Kiểm tra CH1 sau khi nối tải.')+'</p>':'')+
  '<p class="small muted">1 V đỉnh tương ứng 2 Vpp cho sóng sin. Khi chọn DC, chỉ điện áp ở ô Offset / DC quyết định tín hiệu.'+(circ.dcGen?' Có thể chọn Square 1 Hz, duty 99,09% và Vpp = 2 lần mức cao. Bản tập dùng mức cao để xấp xỉ DC.':'')+'</p>'+
  '<div class="row">'+(circ.dcGen?action('setdc','DC')+action('setsquare','Square 99,09%'):'')+action('applyGen','Áp dụng','primary')+action('applyOutput',g.on?'Tắt Output':'Áp dụng và bật Output')+'</div><p id="genError" class="warn" role="alert"></p>');
 genControls();
}
function genControls(){
 const w=$('formWave').value;
 for(let key of ['formHz','formAmp','formPhase'])$(key).disabled=w==='DC';
 $('formDuty').disabled=w!=='Square';
}
function applyGen(andOn=false){
 const g=G(),w=$('formWave').value;
 let z={...g,w,hi:$('formLoad').value==='1',o:val('formOffset')};
 if(w!=='DC')Object.assign(z,{f:val('formHz'),v:val('formAmp'),p:val('formPhase')});
 if(w==='Square')z.duty=val('formDuty');
 const warn=t=>{$('genError').textContent=t};
 if(![z.o,z.v,z.f,z.p,z.duty].every(Number.isFinite))return warn('Điền đủ số, dùng dấu phẩy hoặc dấu chấm thập phân.');
 z.p%=360;
 if(!genOff&&(!wellFormedSignal(z,true)||!validChange(z)))return warn('Kiểm tra tần số, mức đỉnh, duty và tải. Nếu đang phát DC hãy tắt Output trước khi đổi chế độ.');
 if(genOff)return warn('Bật máy phát trước.');
 if(circ.dcGen&&g.on&&w!==g.w)return warn('Tắt Output trước khi đổi chế độ.');
 if(andOn&&!g.on&&genPort!==gi)return warn('Nối BNC vào CH'+(gi+1)+' trước.');
 Object.assign(g,z);buf='';gm='param';par=w==='DC'?2:0;cursor=0;lastSoft=-1;
 if(andOn&&!g.on){
  let warning=unsafe(powerOn,true);if(warning){render();return warn(warning)}
  g.on=true;
 }
 closeModal();render();
}
function scopeMenu(){
 let groups=[0,1].map(i=>{
  return '<div><h3 style="color:'+colors[i]+'">CH'+(i+1)+'</h3><div class="row" style="margin:9px 0">'+action('trace-'+i,scope.on[i]?'Bật':'Tắt',scope.on[i]?'on':'')+action('bnc-'+i,portOn[i]?'BNC ✓':'Cắm BNC',portOn[i]?'on':'')+
  action('couple-'+i,scope.coupling[i])+action('inv-'+i,'Invert',scope.inv[i]?'on':'')+'</div><div class="row">'+action('phys-'+i,'Dây ×'+probeReal[i])+action('factor-'+i,'Máy ×'+scope.probe[i],probeReal[i]===scope.probe[i]?'on':'')+'</div><div class="row" style="margin-top:8px">'+action('less-'+i,'−')+'<span class="small">'+fmtV(sig(i).v)+'/ô</span>'+action('more-'+i,'+')+'</div><div class="row" style="margin-top:8px">'+action('up-'+i,'↑')+'<span class="small">Vị trí</span>'+action('down-'+i,'↓')+'</div></div>';
 }).join('');
 popup('Hiện sóng · TDS 2014C','<div class="row scopeCommands">'+action('scopePower',scopeOff?'Mở máy':'Tắt máy')+action('auto','Auto Set')+action('measure','Measure · Pk-Pk')+action('math','Math CH1 − CH2',scope.math&&scope.op===0?'on':'')+action('run',scope.run?'Run':'Stop',scope.run?'on':'')+'</div><div class="vgrid">'+groups+'</div>'+
  '<div class="row">'+action('time-less','−')+sec(scope.time)+'/ô'+action('time-more','+')+'<span class="grow"></span>'+action('signalScreen','Phóng màn hình')+action('view-scope','Đến hiện sóng','primary')+'</div>'+
  '<p class="small muted">Khớp hệ số của từng dây với kênh tương ứng. Hai thang V/div được chỉnh riêng. Auto Set căn lại cách hiển thị. Dùng Measure để lấy Pk-Pk. Trên máy 3D, bấm Measure → ô đo → Source → Type → Back.</p>');
}
function scopeMeasure(){
 if(scopeOff)return say('Bật hiện sóng trước khi đo.');
 scope.m[0]=[0,4];scope.m[1]=[1,4];scope.m[2]=[0,1];scope.m[3]=[1,1];scope.m[4]=[1,7];menu='measure';render();
}
function diffMenu(){
 popup('Đo điện áp trên cầu chỉnh lưu',
  '<p>Trên ảnh KIT_0019, T18 ghi DC+ và T17 ghi DC−. Tài liệu sơ đồ Rev 1.1 đánh số khác. Bàn này bám theo nhãn trên ảnh KIT.</p>'+
  '<p class="callout">Với hai đầu dò thường, kẹp cả hai mass ở T16. Probe CH1 vào T18, Probe CH2 vào T17. Chọn Math CH1 − CH2. Không kẹp mass thường vào đầu tải nổi.</p>'+
  '<p>Trong bài so sánh vào và ra, CH2 vi sai ảo đo giữa T18 và T17. Chế độ này giả định có đầu dò vi sai cách ly. Trên bàn thật cần thiết bị phù hợp.</p>'+
  '<div class="row">'+action('diff0','Hai đầu dò thường',!differential?'on':'')+action('diff1','CH2 vi sai ảo',differential?'on':'')+'</div><a href="https://download.tek.com/document/3AW_19134_2_MR_Letter.pdf#page=2" target="_blank" rel="noopener">Tektronix · Đo vi sai và điện áp nổi</a>');
}
function mathDisplay(){
 if(!scope.math||scopeOff||!hasTrace()||!scope.on[0]||!scope.on[1]||[0,1].some(i=>read(i,4)==='?'))return '?';
 const result=stats(calcMath(sig(0),sig(1),scope.op),data.f);
 const loadFrequency=task().math&&scope.op===0&&scope.run&&targetOK(2)&&targetOK(4)&&!scope.inv[0]&&!scope.inv[1]&&scope.coupling[0]==='DC'&&scope.coupling[1]==='DC'&&result.pp>1e-9?' · '+hz(sys.spec.outF):'';
 return fmtV(result.pp,scope.op===2?'V² p-p':'Vpp')+loadFrequency
}
function readScreen(sc=look!=='gen'){
 const source=sc?st:sg;
 popup(sc?'Màn hình hiện sóng':'Màn hình máy phát','<img alt="Ảnh đọc từ màn hình máy ảo" class="scopeBig" src="'+source.canvas.toDataURL()+'">'+
 (sc?'<p class="row" style="margin-top:12px"><b class="gold">CH1 '+read(0,4)+'</b><b style="color:var(--sky)">CH2 '+read(1,4)+'</b><span>'+sec(scope.time)+'/ô</span>'+(scope.math&&!scopeOff?'Math CH1 '+['−','+','×'][scope.op]+' CH2 · '+mathDisplay():'')+'</p>'+action('save','Lưu sóng'):'<p>'+targetDescription()+'</p>'));
}
function pinsMenu(){
 let i=active>=0?active:needsGenerator()?0:6;
 const parts=Array.from({length:8},(_,j)=>j).filter(j=>j>=6||circ.circuit&&(!circ.dcGen||j<2));
 popup('Chọn dây và chân trên KIT','<div class="row">'+parts.map(j=>action('chooseLead-'+j,leadName(j)+' '+(ends[j]||''),j===i?'on':'')).join('')+'</div>'+
  '<p>Đang chọn <strong class="mint">'+leadName(i)+'</strong>. Bấm một chân để cắm. Bấm tên dây để đổi đầu đang chọn.</p><div class="pinGrid">'+circ.nt.map(n=>action('pin-'+i+'-'+n,Tn(n)+'<small>'+titleT(circ,n)+'</small>',leadAt(i)===n?'on':'')).join('')+'</div><div class="row" style="margin-top:13px">'+action('pin-'+i+'-0','Tháo đầu này')+action('close','Trở về bàn','primary')+'</div>');
}
function help(){
 popup('Cách dùng bàn thực hành',
 '<p>Chọn <b>mạch → bài đo → phép đo</b> ở hàng trên. Mỗi mục trong hướng dẫn đều bấm được. Làm đúng mục nào thì mục đó chuyển xanh.</p>'+
 (lab===1?'<p><b>Lab 1 có 6 nhóm.</b> Chọn tên nhóm ở đầu hàng thứ hai để chuyển từ điện trở sang biến trở, tụ, diode, BJT hoặc MOSFET. Chỉ các chân trong nhóm đang chọn nhận que. Đo bán dẫn bằng thang Diode. Bấm <b>Đảo que</b> để kiểm tra chiều còn lại của cùng cặp.</p>':'')+
 '<h3>Đo ngay một lần</h3><p>Chọn dây ở thanh dưới rồi bấm vào chân hoặc nhãn trên KIT. Có thể dùng nút <b>Chọn chân</b> để chọn bằng danh sách. Đầu đang cầm có màu sáng. Dùng Hủy chọn hoặc Esc để thả. Bấm <b>Ảnh thật</b> để xem cùng vùng đo trên ảnh KIT và mô phỏng. Nếu thân que che linh kiện, bấm <b>Ẩn dây đo</b>. Các chân đang nối vẫn có nhãn màu và máy tiếp tục đo.</p>'+
 '<p>Trong góc 3D, kéo nền để xoay, kéo chuột phải để di chuyển, lăn để phóng to. Lăn trên núm để chỉnh, giữ Shift để chỉnh POT từng Ω. Nút ⌂ căn lại góc nhìn. Bấm tên máy ở hàng dưới để cài nhanh.</p>'+
 '<p><b>Xem mẫu</b> dựng sẵn phép đo hiện tại. Trở về tự luyện để khôi phục bàn của bạn. Thi thử giới hạn 5 phút cho một phép đo tự chọn. Phiếu lưu cục bộ trên trình duyệt, có thể xuất CSV.</p>'+
 '<p class="callout">Trong mô phỏng, tắt nguồn và Output khi đổi jumper hoặc đo điện trở. Khi đo dòng, ngắt điện trước khi mở nhánh và mắc VOM nối tiếp. Trả dây đỏ về VΩ khi đo áp.</p>'+
 '<div class="row"><a href="https://assets.fluke.com/manuals/87vex___umeng0000.pdf#page=34" target="_blank" rel="noopener">Fluke · Đo dòng</a><span class="grow"></span>'+action('flat',flatMode?'Thử lại 3D':'Dùng bàn 2D')+action('close','Đã hiểu','primary')+'</div>');
}

