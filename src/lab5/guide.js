function hasTrace(){
 if(!scope.normal)return true;
 let j=scope.tr,a=sig(j);return scope.on[j]&&a.pp>0&&scope.level>=a.mn&&scope.level<=a.mx
}
function scopeProblem(allowClip=false){
 if(scopeOff)return 'Máy hiện sóng đang tắt.';
 if(!scope.run)return 'STOP đang giữ ảnh cũ. Bấm Run/Stop để thu lại.';
 if(data.invalidPin)return beyondModel5(data.invalidPin);
 if(!hasTrace())return 'Trigger Normal chưa bắt được sóng. Nhấn AutoSet hoặc chỉnh Source và Level.';
 if(!cg().on||genPort<0)return '';
 for(let i=0;i<(testing?1:2);i++){
  let n='CH'+(i+1);
  if(!portOn[i])return 'Đầu BNC '+n+' đang rời máy hiện sóng.';
  if(!scope.on[i])return 'Bật '+n+' hoặc bấm AutoSet.';
  if(scope.coupling[i]==='GND')return n+' đang ở GND. Chọn DC để thấy cả offset.';
  if(scope.probe[i]!==probeReal[i])return n+' đang để Probe ×'+scope.probe[i]+', đầu dò ở ×'+probeReal[i]+'. Chỉnh cho khớp để đọc đúng điện áp.';
  if(scope.inv[i])return n+' đang bật Invert. Tắt để đọc pha thật.';
 }
 if(data.clip&&!allowClip)return 'Ngõ ra bị xén ở giới hạn điện áp. Kiểm tra offset và biên độ trên máy phát.';
 if(scope.on.some((on,i)=>on&&sig(i).out))return 'Sóng vượt khung hiển thị. Bấm AutoSet hoặc tăng V/div rồi kiểm tra lại.';
 if(data.f*scope.time*10<1||data.f*scope.time>100)return 'Thang thời gian chưa phù hợp. Chỉnh SEC/DIV để thấy 2–4 chu kỳ.';
 return ''
}
function rfReady(){
 return meter&&!vmTone&&!vmRel&&!hold&&ohmPair()?.[1]===kind&&approx(P()+100,aim.r)
}
function ohmDescription(){
 if(!meter||!ends.slice(6).some(Boolean)||inSupply())return '';
 if(!canOhm())return ohmBlock();
 if(hold||vmRel||vmTone)return 'Bỏ HOLD, REL hoặc chế độ phụ. Chọn Ω để đọc số đo mới.';
 if(!ends[6]||!ends[7])return 'OL · Còn thiếu que '+(!ends[6]?'đỏ':'đen')+'.';
 let r=ohmPair();if(!r)return 'OL · Cặp điểm này chưa có đường đo Ω trong mô hình. Kiểm tra hai đầu đo.';
 if(!r[1]&&r[2]==='path'&&ends.includes('P'+kind)&&ends.includes(kind===1?'P1b':'P2a'))return 'Đang đo nhánh POT không dùng. Giữ chân giữa, chuyển que còn lại sang '+(kind===1?'P1a hoặc đầu trái R1.':'P2b hoặc T11.');
 if(!r[1])return r[2]==='short'?'Hai que cùng một nút điện.':r[2]==='fixed'?'Bạn đang đo riêng 100 Ω. Đo cả Rf giữa '+(kind===1?'chân giữa POT1 và T5.':'T11 và đầu trái R4.'):r[2]==='outer'?'Hai chân ngoài luôn cho 5 kΩ. Chuyển một que vào chân giữa.':'Kiểm tra điểm đo. Cặp này không cho trực tiếp POT hoặc Rf.';
 if(r[1]!==kind)return 'Hai que đang ở mạch còn lại. Kiểm tra số POT.';
 if(rfReady()&&rfConfirmed)return 'Bước 2 đã hoàn tất. Nhấc hai que VOM trước khi cấp nguồn.';
 if(rfReady())return (r[2]==='pot'?'POT'+kind+' = '+r[0]+' Ω. ':'Đo cả Rf. ')+'Đã đạt Rf = '+(P()+100)+' Ω. Bấm '+(look==='vom'?'“Nhấc que khỏi KIT”':'“Nhấc cả hai que”')+' để hoàn tất bước 2.';
 let full=r[2]==='rf';
 return (full?'Đang đo cả Rf = '+r[0]+' Ω. Đã gồm 100 Ω.':'Đang đo POT'+kind+' = '+r[0]+' Ω. Rf = '+(P()+100)+' Ω.')+'  Shift + lăn chuột để chỉnh từng Ω.'
}
function instruction(index){
 let g=cg(),p=kind,a=p===1?1:7,off=fmt(offsetHint()),out='Output '+(genPort+1);
 const go=(text,title,fn)=>[text,title,fn],at=(text,name,viewId,key,id)=>go(text,name+'  →',()=>locate(viewId,key,id)),genBtn=(t,x,id)=>at(t,x,'gen','key',id),tekBtn=(t,x,id)=>at(t,x,'scope','key',id),ampBtn=(i,t)=>go(t,'Chọn '+leadName(i),()=>{drawer(false);if(i!==active)arm(i);else view('amp',true)});
 if(mode==='check')return go('Thử hai que VOM, nguồn, máy phát và hiện sóng. Khi đã kiểm tra xong hãy bốc thăm.','Bốc thăm',()=>start());
 if(won&&!tips)return go('Đã kiểm tra xong. So với LTspice, vẽ sóng và ghi nhận xét.','Xem hai màn hình',compareScreens);
 if(!tips)return go('Tự thực hiện theo đề. Nhập kết quả bên dưới và bấm Kiểm tra khi xong.',pred?'Xem lại dự đoán':'Ghi dự đoán',predict);
 if(index===0)return go('Tính POT, A có dấu và Vout. Dùng thông số trên thăm để chạy LTspice riêng.','Ghi dự đoán',predict);
 if(index===1){
  if(genPort>=0&&g.on)return genBtn('Tắt '+out+' trước khi đo Ω.','Tìm '+out,'out'+genPort);
  if(testing)return go('Ngắt đường thử máy phát với CH1.','Rời thử CH1',direct);
  if(powerOn)return go('Ngắt nguồn KIT bằng nút Nguồn ở thanh dưới. Có thể giữ J1 đã nối.','Tắt nguồn KIT',()=>togglePS(0));
  if(inSupply())return go('Hai que đang ở đầu dây nguồn.','Nhấc hai que',liftProbes);
  if(!vmPorts.every(Boolean))return at('Cắm đen vào COM, đỏ vào VΩ trên VOM.','Tìm cổng '+(!vmPorts[1]?'COM':'VΩ'),'vom','vmJack',!vmPorts[1]?2:3);
  if(!meter||vmTone||hold||vmRel)return at('Chọn Ω trên VOM. Đặt phần POT'+p+' ở '+(aim.r-100)+' Ω. Tắt HOLD, REL và chọn đúng chế độ Ω.','Tìm thang Ω','vom','vmPos',4);
  if(!ends[6]||!ends[7]){let i=!ends[6]?6:7;return ampBtn(i,'Đặt que '+(i===6?'đỏ':'đen')+' vào '+pointText(desiredPad(i))+'. Bấm nhãn hoặc chạm đúng chân.')}
  let r=ohmPair();
  if(!r||r[1]!==p)return go(ohmDescription(),'Nhấc hai que',liftProbes);
  let delta=aim.r-(P()+100);
  if(measured&&approx(P()+100,aim.r))return go('Đã đạt Rf ≈ '+aim.r+' Ω. Nhấc que trước khi bật nguồn.','Nhấc cả hai que',liftProbes);
  return at((r[2]==='pot'?'Đo POT, mục tiêu '+(aim.r-100):'Đo cả Rf, mục tiêu '+aim.r)+' Ω. '+(delta>0?'Tăng ':'Giảm ')+Math.abs(delta)+' Ω. Lăn chuột trên POT'+p+', giữ Shift để chỉnh tinh.','Tìm núm POT'+p,'amp','dial','pot'+p)
 }
 if(index===2){
  if(genOff)return genBtn('Bật máy phát bằng nút nguồn bên trái.','Tìm nút nguồn','pwr');
  if(genPort<0)return at('Cắm đầu BNC vào Output 1 của máy phát.','Tìm cổng 1','gen','port',0);
  if(gi!==genPort)return genBtn('Bạn đang chỉnh kênh khác với cổng đã cắm dây. Chuyển về CH'+(genPort+1)+'.','Tìm CH1/CH2','fun7');
  if(!g.hi)return genBtn('Đặt Load = HiZ bằng cách giữ nút '+out+' khoảng 2 giây.','Tìm '+out,'out'+genPort);
  if(g.w!=='Sine')return genBtn('Chọn Waveforms → Sine.',gm==='wave'?'Tìm Sine':'Tìm Waveforms',gm==='wave'?'f0':'fun6');
  if(gm!=='param')return genBtn('Về trang Parameter để chỉnh tín hiệu.','Tìm Parameter','fun3');
  let j=!approx(g.f,aim.f)?0:!approx(g.v,aim.v)?1:2,unit=j===0?2:1,val=[aim.f,aim.v,off][j];
  if(buf&&par!==j)return genBtn('Đang nhập '+labels[par]+'. Chốt đơn vị phù hợp hoặc Cancel để nhập lại.','Tìm Cancel','f5');
  if(buf&&par===j&&approx(Number(buf),+val))return genBtn('Đã nhập '+val+'. Nhấn '+units[j][unit]+' để xác nhận.','Tìm '+units[j][unit],'f'+unit);
  let t=labels[j]+' → '+val+' → '+units[j][unit]+'. '+(j===2?'Đây là một mức offset phù hợp. Dùng ± để đổi dấu.':'Nhấn đơn vị dưới màn hình để chốt số.');
  if(par!==j)return genBtn(t,'Tìm '+labels[j],'f'+j);
  return go(t,'Xem máy phát  →',()=>jump('gen'))
 }
 if(index===3||index===4){
  let k=portOn.indexOf(false);
  if(k>=0){
   if(genPort>=0&&g.on)return genBtn('Tắt '+out+' trước khi cắm lại đầu BNC.','Tìm '+out,'out'+genPort);
   if(powerOn)return go('Tắt nguồn KIT trước khi nối lại đầu BNC.','Tắt nguồn KIT',()=>togglePS(0));
   return at('Cắm lại dây BNC vào CH'+(k+1)+' trên máy hiện sóng.','Tìm CH'+(k+1),'scope','port',k+2)
  }
  if(scopeOff)return go('Bật máy hiện sóng ở góc trên bên trái.','Đến hiện sóng',()=>jump('scope'))
 }
 if(index===3){
  if(!testing&&g.on)return genBtn('Tắt '+out+' trước khi thử trực tiếp.','Tìm '+out,'out'+genPort);
  if(!testing&&powerOn)return go('Tắt nguồn KIT trước khi chuyển dây.','Tắt nguồn KIT',()=>togglePS(0));
  if(!testing&&ends.slice(0,6).some(Boolean))return go('Cần nhấc các đầu dây khỏi KIT để thử CH1.','Tháo dây khỏi KIT',detach);
  if(!testing)return go('Thử máy phát trực tiếp trên CH1 trước khi cắm vào mạch.','Thử CH1',direct);
  if(!g.on)return genBtn('Bật '+out+' để cấp tín hiệu cho CH1.','Tìm '+out,'out'+genPort);
  const issue=scopeProblem();
  if(issue&&/Probe|Invert/.test(issue))return tekBtn(issue,'Tìm CH1','ch0');
  return tekBtn('Bấm AutoSet. Xem CH1 hiển thị '+aim.v+' Vpp rồi tắt '+out+'.','Tìm AutoSet','auto')
 }
 if(index===4){
  if(testing&&g.on)return genBtn('Kiểm tra CH1 xong. Tắt '+out+' rồi bấm Rời thử CH1.','Tìm '+out,'out'+genPort);
  if(testing)return go('Đã ngắt Output. Chuyển từ thử trực tiếp sang lắp mạch.','Rời thử CH1',direct);
  if(!correct()){
   if(g.on)return genBtn('Tắt '+out+' trước khi đổi dây.','Tìm '+out,'out'+genPort);
   if(powerOn)return go('Tắt nguồn KIT trước khi cắm dây.','Tắt nguồn KIT',()=>togglePS(0));
   let i=ends.slice(0,6).findIndex((n,i)=>!n||!(i%2?Number(n.slice(1))%2===0:i===4?n===tag(a+4):[tag(a),tag(a+2)].includes(n)));
   if(i<0)i=0;
   return ampBtn(i,leadName(i)+' → '+desiredPad(i)+'. Máy phát T'+a+'/T'+(a+1)+', CH1 T'+(a+2)+'/T'+(a+3)+', CH2 T'+(a+4)+'/T'+(a+5)+'.')
  }
  if(!plugged)return psOn[0]?go('Tắt nguồn trước khi nối J1.','Tắt nguồn',()=>togglePS(0)):at('Nối dây 12 V đơn vào giắc J1 giữa hai mạch.','Tìm J1','amp','jack',true);
  if(!powerOn)return go('Đã cắm J1. Bật nguồn cho KIT trước khi phát sóng.','Bật nguồn KIT',()=>togglePS(0));
  return genBtn('Bật '+out+' để cấp sóng vào mạch.','Tìm '+out,'out'+genPort)
 }
 if(index===5){
  let err=scopeProblem();
  if(data.clip)return genBtn('Ngõ ra bị xén. Kiểm tra lại Rf và Offset.','Tìm Offset','f2');
  if(scopeOff)return go(err,'Đến máy hiện sóng',()=>jump('scope'));
  if(!scope.run)return tekBtn(err,'Tìm Run/Stop','run');
  if(err&&/Probe|Invert/.test(err)){let i=+err[2]-1;return tekBtn(err,'Tìm CH'+(i+1),'ch'+i)}
  if(err||[0,1].some(i=>read(i,4)==='?'||!sig(i).pp))return tekBtn(err||'Căn cả hai kênh để nhìn đủ sóng.','Tìm AutoSet','auto');
  if(menu!=='measure'&&menu!=='edit')return tekBtn('Bấm Measure để chọn các đại lượng đo.','Tìm Measure','tek2');
  let j=scope.m.some(([i,t])=>i===0&&t===4)?1:0;
  if(menu==='edit'){
   let [i,t]=scope.m[slot];
   if(t===4&&i!==j)return tekBtn('Đã chọn Pk-Pk. Bấm Back để chọn ô tiếp theo.','Tìm Back','side4');
   if(i!==j)return tekBtn('Bấm Source đến khi hiện CH'+(j+1)+'.','Tìm Source','side0');
   return tekBtn('Bấm Type đến Pk-Pk. Hiện đang chọn '+types[t]+'.','Tìm Type','side1')
  }
  let row=scope.m.findIndex(([i,t])=>t===0);if(row<0)row=scope.m.findIndex(([i,t])=>t!==4||i>1);if(row<0)row=0;
  return tekBtn('Chọn ô '+(row+1)+' bên phải màn hình, đặt Source CH'+(j+1)+' và Type Pk-Pk.','Tìm ô '+(row+1),'side'+row)
 }
 if(won)return go('Đã kiểm tra xong. Vẽ hai sóng trên cùng trục thời gian, so với LTspice rồi ghi nhận xét.','Xem hai sóng',()=>jump('scope'));
 if(menu==='edit')return tekBtn('Bấm Back rồi nhìn hai số Pk-Pk ở cạnh phải màn hình.','Tìm Back','side4');
 return go('Đọc Pk-Pk trên CH1 và CH2. Nhập hai số dương theo volt. Độ lợi mang dấu theo pha.','Đến máy hiện sóng  →',()=>jump('scope'))
}

function updateGuide(done,index,base){
 let modeFree=mode==='free',g=cg(),manual=openRow>=0;
 if(autoStep!==index){autoStep=index;highlight=null}
 $('guide').setAttribute('aria-expanded',String(!$('drawer').hidden));
 $('undo').disabled=!undoStack.length;$('experiment').hidden=$('lessonClips').hidden=!modeFree;
 $('ctx').textContent=mode==='check'?'Kiểm tra':mode==='exam'?'Thi thử':mode==='done'?'Đã nộp':mode==='end'?'Hết giờ':liveDemo?'Mẫu':'Tự lắp';
 $('support').hidden=!modeFree;
 $('result').className=won?'ok':'';
 let issue=scopeProblem(),ohm=ohmDescription();if(openRow===-1&&tips&&index===5&&issue&&look==='scope')base=issue;
 if(active>=0){
  let n=desiredPad();base=leadName(active)+(tips&&n?' → '+pointText(n):' · Chọn chân trên KIT')+'  ·  Esc để hủy';
 }else if(ohm)base=ohm;
 else if(!liveDemo&&index===2&&look==='gen')base=generatorIssue5()||base;
 else if(!liveDemo&&index===5&&issue)base=issue;
 else if(!liveDemo&&index===3&&look==='scope'&&!testing)base='Thử CH1 nối trực tiếp dây phát với đầu dò CH1. Tắt Output rồi bấm Thử CH1.';
 else if(issue&&tips&&['gen','scope','amp','all'].includes(look))base=issue;
 else if(g.on&&powerOn&&!correct()&&tips)base='Kiểm tra đường tín hiệu và kẹp mass của máy phát, CH1, CH2.';
 else if(look==='amp'&&tips&&showNames)base='Chọn dây rồi bấm nhãn ngay trên chân cần nối. POT1 và POT2 đánh dấu chân giữa của biến trở.';
 else if(liveDemo&&look==='all')base='Bấm tên máy để xem gần, kéo bàn để xoay. Chọn Tự lắp để tập từng bước.';
 if(flat5&&active<0){
  if(liveDemo&&look==='all')base='Bàn 2D · Chọn máy để xem gần hoặc bấm tên nhóm dây để chỉnh.';
  else if(look==='gen'&&(!tips||liveDemo)&&!generatorIssue5())base='Bấm Cài máy phát để nhập tần số, Vpp và offset.';
  else if(look==='scope'&&!issue&&(!tips||liveDemo))base='Auto Set căn sóng. Chọn Cài CH1 / CH2 để đặt Pk-Pk.';
  else if(onBoard()&&meter&&ohm)base=ohm.replace('Shift + lăn chuột để chỉnh từng Ω.', 'Bấm POT'+kind+' để chỉnh.');
 }
 $('hint').innerHTML=base;$('hint').className=issue&&base===issue?'warn':'';
 if($('drawer').hidden||!modeFree||!$('support').open)return;
 let idx=manual?openRow:index;
 $('resume').hidden=!manual;$('labelStep').textContent=mode==='check'?'Kiểm tra thiết bị':!tips?'Phiếu trả lời':won&&!manual?'Hoàn thành':(idx+1)+' · '+tasks[idx];
 let [txt,label,act]=instruction(idx);
 $('liveGuide').textContent=txt;$('focusTask').textContent=label;guideAction=act;
 let show=tips&&!scopeOff&&mode!=='check'&&(testing||g.on||liveDemo||idx===5||idx===6)&&idx!==1;
 $('monitor').hidden=!show;$('monitor').classList.toggle('compact',look==='scope');
 if(show){
 let ctx=$('miniTrace').getContext('2d');
 // Redraw with equal horizontal and vertical scale per division.
 ctx.fillStyle='#0e1c38';ctx.fillRect(0,0,600,256);ctx.drawImage($('trace'),0,0,584,498,0,0,300,256);
 ctx.fillStyle='#d8e7f7';ctx.font='600 23px Segoe UI';ctx.fillText(!scope.run?'STOP':hasTrace()?'THU SÓNG':'CHỜ TRIGGER',328,45);
 ctx.font='23px Segoe UI';ctx.fillText(sec(scope.time)+'/div',328,84);
 for(let i=0;i<2;i++){ctx.fillStyle=colors[i];ctx.fillText('CH'+(i+1)+'   '+(scope.on[i]?volt(sig(i).v)+'/div':'Tắt'),328,142+44*i)}
 ctx.fillStyle='#a9c6d9';ctx.font='21px Segoe UI';ctx.fillText('Bấm để xem máy  ↗',328,233);
 $('meterbar').innerHTML=[0,1].map(i=>'<span>CH'+(i+1)+' · '+(scope.on[i]&&scope.m.some(([s,t])=>s===i&&t===4)&&read(i,4)!=='?'?read(i,4)+'pp':'—')+'</span>').join('')
 }
}


