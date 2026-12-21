let examPlan=null;
const examStamp=()=>mode==='exam'&&examPlan?.ticket?'THĂM '+examPlan.ticket.code+' · '+(lineIndex+1)+'/3':'THI THỬ';
const ticketText=t=>'Thăm '+t.code+' · Hình '+t.figure+' · '+t.ps+' V · '+(t.pot?'POT1 = 5 kΩ · ':'')+'Sin 0,01 V đỉnh · 10 kHz';
function openExam(){
 const multi=lab===3?'<section class="callout"><h3>Thăm CE1 hoặc CE2 · 2025–2026</h3><p>Đo IC, VBE rồi xác định Av trên cùng một bàn. Đồng hồ chạy liên tục qua cả ba lượt. Hai mốc thời gian bám theo đề của hai học kỳ.</p>'+
  '<div class="row">'+action('draw-5','Bốc thăm HKI · 5 phút','primary')+action('draw-7','Bốc thăm HKII · 7 phút','primary')+'</div>'+
  '<details style="margin-top:12px"><summary>Chọn một mẫu để luyện</summary>'+ceTickets.map(t=>'<p style="margin:9px 0">'+action('ticket-'+t.code,'Thăm '+t.code,'')+' &nbsp; '+ticketText(t).split(' · ').slice(1).join(' · ')+'</p>').join('')+'<p class="muted small">Chọn thăm để luyện đủ 3 lượt trong 5 phút. Phần này mô phỏng thao tác trên KIT. Lượt chạy LTspice trên máy tính được thực hiện riêng.</p></details></section>':'';
 const single='<h3>'+(multi?'Luyện riêng phép đo hiện tại':'Luyện một phép đo trong 5 phút')+'</h3>'+
  '<p><b>'+circ.name+' · '+task().name+'</b><br>'+targetDescription()+'</p>'+
  '<div class="row">'+action('startExam','Bắt đầu · 5 phút',multi?'':'primary')+'</div>';
 popup('Thi thử · Lab 0'+lab,multi+single+
  '<p class="muted small">Bắt đầu từ bàn trống. Có thể mở gợi ý trong lúc thi. Khi kết thúc, thiết bị và phiếu tự luyện của bạn được khôi phục. Đây là bài luyện tốc độ trên mô hình.</p>');
}
function startExam(minutes,ticket=null){
 const plan={minutes,ticket,id:ticket?.id??circ.id,unit:ticket?.unit??unitIndex,index:ticket?0:lineIndex};
 closeModal();switchMode('exam',plan);
}
function examStep(){
 if(examPlan.ticket&&lineIndex+1<U0().steps.length){
  const msg=lineIndex===0?'Đã ghi IC. Mô phỏng đã ngắt nguồn và nhấc que. Đóng lại jumper rồi đo VBE.':'Đã ghi VBE. Chuyển sang đo AC và tính Av.';
  switchLine(lineIndex+1,true);say(msg);return;
 }
 finishExam(true);
}
function refreshClock(){
 if(!examPlan)return 0;
 examRemaining=Math.max(0,Math.min(examPlan.minutes*60,Math.ceil((examPlan.stop-Date.now())/1000)));
 syncClock();
 return examRemaining;
}
function finishExam(success){
 if(mode!=='exam'||!examPlan)return;
 const expired=refreshClock()===0;
 if(expired)success=false;
 if($('dialog').open)closeModal();
 const skipped=checkList().filter(x=>!x.ok).map(x=>x.text);
 const seconds=examPlan.minutes*60-examRemaining,wasHint=hints,plan=examPlan;
 const rows=currentRows(),count=plan.ticket?3:1;
 const body=rows.map(r=>({'Phép đo':r['Bước'],'Kết quả nhập':r['Bạn nhập'],'Trạng thái':r['Giới hạn']==='Có'?'Có xén / ngắt':'Đã kiểm tra'}));
 const previous=plan.ticket?ticketText(plan.ticket):circ.name+' · '+task().name;
 const retry=plan.ticket?action('ticket-'+plan.ticket.code+'-'+plan.minutes,'Làm lại thăm này','primary'):'';
 switchMode('free');
 popup(success?'Đã hoàn thành lượt thi':expired?'Hết giờ thi thử':'Kết thúc lượt thi',
  '<p>'+cleanText(previous)+'</p><div class="examResult">'+(success?'✓ Đã ghi đúng':'Đã ghi')+' '+rows.length+'/'+count+' · '+Math.floor(seconds/60)+' phút '+seconds%60+' giây</div>'+
  (wasHint?'<p>Đã mở gợi ý trong lượt này.</p>':'')+(rows.length?dataTable(body):'')+
  (success?'':'<p>'+cleanText(skipped.length?'Còn thiếu '+skipped.join(', ')+'.':'Cần nhập đúng giá trị đọc trên máy.')+'</p>')+
  '<p>Bàn tự luyện đã được khôi phục. Kết quả trên là số mô phỏng.</p><div class="row">'+retry+action('exam',plan.ticket?'Đổi lượt thi':'Thi lại',plan.ticket?'':'primary')+action('close','Về tự luyện')+'</div>');
}
