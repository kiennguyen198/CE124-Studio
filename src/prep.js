// Short, optional self-checks. All example values are local practice data.
const warmups={
 1:[
  ['Điện trở','Theo bộ màu nâu, đen, vàng trên ảnh, điện trở danh định bằng bao nhiêu kΩ?',100,'kΩ','Nâu 1, đen 0, vàng nhân 10⁴. R = 10 × 10⁴ Ω = 100 kΩ. Vòng cuối chỉ dung sai.','l1-r.png'],
  ['Đọc tụ hóa','Trên tụ ngoài cùng bên phải có ghi 4700 µF và 63 V. Điện dung bằng bao nhiêu mF?',4.7,'mF','1 mF = 1000 µF. Con số 63 V là điện áp định mức.','l1-c.jpg'],
  ['Ba chân POT','T13–T15 đo được 10 kΩ. T13–T14 là 3,2 kΩ. T14–T15 phải bằng bao nhiêu kΩ?',6.8,'kΩ','T14 là con chạy. Hai phần cộng lại bằng tổng trở giữa hai đầu ngoài, nên phần còn lại là 10 − 3,2.'],
  ['Hai tiếp giáp BJT','Muốn thử cả hai tiếp giáp thuận của NPN bằng VOM số, giữ que nào tại B?',0,['Đỏ ở B','Đen ở B','Không dùng B'],'NPN tương đương hai tiếp giáp có anode chung tại B trong phép thử diode. Với PNP, đổi chiều hai que.','l1-bjt.png'],
  ['Sai số','Một điện trở có giá trị danh định 220 Ω, số đo ảo là 219,4 Ω. Sai số tương đối tuyệt đối bằng bao nhiêu phần trăm?',.272727,'%','Lấy |219,4 − 220| / 220 × 100 ≈ 0,273%. So sánh với dung sai rồi mới kết luận.'],
  ['Đọc điện áp AC','VOM ảo chỉ 12 V AC trên một nguồn sin cách ly không có thành phần DC. Điện áp đỉnh–đỉnh xấp xỉ bao nhiêu?',33.9411,'Vpp','Với sóng sin, Vpp = 2√2 × Vrms. Đây là bài đọc số trên nguồn ảo. Không thao tác với ổ điện lưới.']
 ],
 2:[
  ['Zener · D1','Nguồn 12 V, VD = 5,1 V, R tổng = 2,1 kΩ. Tính dòng qua diode.',3.2857,'mA','ID = (12 − 5,1) / 2,1 ≈ 3,286 mA. Chia V cho kΩ sẽ ra mA.'],
  ['Cài máy phát','Đề ghi sóng sin 6 V đỉnh, offset 0. Cài bao nhiêu Vpp?',12,'Vpp','Đỉnh dương 6 V, đáy −6 V. Biên độ đỉnh–đỉnh bằng 12 V.'],
  ['Bán kỳ','Với điện áp vào 6 V đỉnh và sụt áp diode 0,7 V, đỉnh điện áp trên tải là bao nhiêu?',5.3,'V','Nửa chu kỳ dương đi qua một diode. Vđỉnh ra ≈ 6 − 0,7. Mô hình trên bàn cho phép sụt áp thay đổi theo dòng.'],
  ['Cầu toàn kỳ','Với điện áp vào 6 V đỉnh và sụt áp mỗi diode 0,7 V, đỉnh điện áp trên tải là bao nhiêu?',4.6,'V','Mỗi nửa chu kỳ có hai diode dẫn. Vđỉnh ra ≈ 6 − 2 × 0,7.'],
  ['Đếm chu kỳ','Cầu chỉnh lưu toàn kỳ nhận sin 50 Hz, offset 0. Tần số trên tải là bao nhiêu?',100,'Hz','Hai nửa chu kỳ đều tạo xung cùng chiều nên tần số ra bằng 2f.'],
  ['Đầu ra nổi','Trong bài Math, hai kẹp mass thường nối cùng T16. CH1 đo T18 và CH2 đo T17. Chọn phép toán cho điện áp tải theo chiều DC+ tới DC−.',1,['CH1 + CH2','CH1 − CH2','CH2 − CH1'],'Hai kênh cùng mốc T16. Lấy hiệu để được V(T18) − V(T17).']
 ],
 3:[
  ['Đọc thăm','Tín hiệu sin 0,01 V đỉnh có biên độ đỉnh–đỉnh bao nhiêu mVpp?',20,'mVpp','0,01 V đỉnh là 10 mV đỉnh, tương ứng 20 mVpp.'],
  ['Cực B và E','Đo được VB = 2,33 V và VE = 1,65 V so với mass. Tính VBE.',.68,'V','VBE = VB − VE. Đo trực tiếp bằng VOM DC, đỏ ở B và đen ở E.'],
  ['Dòng phân cực','IB = 10 µA, IC = 1,5 mA. Tính IE theo mA.',1.51,'mA','IB = 0,010 mA. IE = IB + IC = 1,510 mA.'],
  ['Lắp ampe kế','Đã ngắt nguồn và Output. Để đo IC qua Q2 của CE2, cần tháo jumper nào?',1,['HD4','HD5','HD6'],'Mạch CE2 có HD4 ở B, HD5 ở C và HD6 ở E. Đo IC qua T15 và T16 khi HD5 được tháo.'],
  ['Dấu của Av','CH1 đo 20 mVpp. CH2 đo 0,6 Vpp và hai sóng ngược pha. Tính Av có dấu.',-30,'V/V','Cùng đơn vị Vpp, |Av| = 0,6 / 0,02 = 30. CE đảo pha nên Av = −30.'],
  ['Mạch CC','Khi tầng cực C chung làm việc tuyến tính, tín hiệu ra trên E có đặc điểm nào?',2,['Đảo pha, lớn hơn Vin','Đảo pha, nhỏ hơn Vin','Cùng pha, độ lợi gần 1'],'Tầng CC là mạch theo điện áp. Biên độ ra thường nhỏ hơn biên độ vào một chút.']
 ],
 4:[
  ['Điện áp D–S','VD = 6,1 V và VS = 0,4 V. Tính VDS.',5.7,'V','VDS = VD − VS. Mốc S có thể khác mass, đặc biệt ở JFET.'],
  ['Dòng qua RD','JFET có RD = 10 kΩ và VRD = 8,6 V. Tính ID.',.86,'mA','ID = VRD/RD = 8,6 / 10 = 0,86 mA.'],
  ['Chọn điểm C','Theo công thức trong phiếu JFET, VDSmax = 7,7 V và VDSmin = 0,03 V. Tính VDS tại C.',3.835,'V','C = (VDSmax − VDSmin)/2 = 3,835 V theo quy ước của phiếu.'],
  ['Khảo sát Q2','Mạch có VDD = 12 V, RD = 1 kΩ và S nối mass. Đo được VDS = 8,2 V. Tính ID.',3.8,'mA','VRD = 12 − 8,2 = 3,8 V. ID = VRD / 1 kΩ.'],
  ['Điểm tĩnh Q3','VGS ở ngưỡng là 2,75 V, bình nguyên bắt đầu ở 3,10 V. Mốc C nằm giữa hai giá trị này. Tính VGS tại C.',2.925,'V','Lấy trung bình hai điện áp. Các giá trị trên thuộc mô hình tập, KIT thật có thể khác.'],
  ['Khảo sát dạng sóng','Đã thấy đủ khung sóng nhưng đỉnh tín hiệu ra bị bẹt. Thao tác nào làm thay đổi điểm tĩnh của mạch?',2,['Xoay Position','Đổi V/div','Chỉnh biến trở phân cực'],'Position và V/div chỉ đổi cách hiển thị. Trên bàn tập, tắt Output và dùng VOM kiểm tra điểm tĩnh khi chỉnh POT.']
 ]
};
let warmIndex=0,warmDone=false,warmRight=0,warmHadMiss=false;
function prep(i=0){
 warmIndex=i;warmDone=false;warmHadMiss=false;
 if(i===0)warmRight=0;
 const items=warmups[lab];
 if(i===items.length){
  popup('Đã ôn xong · Lab 0'+lab,'<h2 class="mint">Đúng ngay lần đầu '+warmRight+'/'+items.length+'</h2><p>Quay lại bàn đo để thử các thao tác vừa ôn. Các câu hỏi do bản tập biên soạn.</p><div class="row">'+action('prep','Ôn lại')+action('close','Về bàn đo','primary')+'</div>');
  return;
 }
 const [topic,question,solution,unit,why,pic]=items[i];
 let test=Array.isArray(unit)?'<div class="answers">'+unit.map((o,j)=>action('pick-'+j,o)).join('')+'</div>':
 '<form id="prepForm" class="row"><input required type="text" inputmode="decimal" id="trialValue" placeholder="Nhập kết quả" aria-label="Kết quả"><b>'+unit+'</b>'+action('verifyPrep','Kiểm tra','primary','type="submit"')+'</form>';
 let image=pic?'<img class="sample" src="assets/'+pic+'" alt="Ảnh bài tập nhận biết linh kiện">':'';
 popup('Tự kiểm tra · Lab 0'+lab,'<div class="row"><b class="eyebrow">Câu '+(i+1)+' / '+items.length+'</b><strong>'+topic+'</strong></div>'+image+'<p class="exercise">'+question+'</p>'+test+
 '<section id="reason" aria-live="polite"></section><div class="row">'+action('revealPrep','Xem lời giải')+'<span class="grow"></span>'+action('advancePrep',i===items.length-1?'Xem kết quả':'Câu tiếp →','primary','disabled id="morePrep"')+'</div>');
 if($('trialValue')&&!sizeMobile())$('trialValue').focus();
}
function verifyPrep(picked,show=false){
 if(warmDone)return;
 let [,,solution,unit,why]=warmups[lab][warmIndex];
 const choice=Array.isArray(unit);
 const yes=!show&&(choice?solution===picked:near(dec($('trialValue').value),solution,.004,.003));
 if(!yes&&!show){warmHadMiss=true;$('reason').innerHTML='<span class="warn">Chưa đúng. Kiểm tra lại dấu và đơn vị hoặc xem lời giải.</span>';return}
 if(yes&&!warmHadMiss)warmRight++;
 $('reason').innerHTML='<div class="callout"><b class="mint">'+(yes?'Đúng · ':'Lời giải · ')+(choice?unit[solution]:shortN(solution,4)+' '+unit)+'</b><p>'+why+'</p></div>';
 warmDone=true;
 for(let b of document.querySelectorAll('.answers button,#prepForm button,#trialValue,[data-act="revealPrep"]'))b.disabled=true;
 $('morePrep').disabled=false;$('morePrep').focus();
}
