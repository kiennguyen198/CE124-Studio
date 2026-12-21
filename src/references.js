// Chapter times refer to the local recordings, not to further online resources.
const clipsByLab={
 3:[
 ['lab3-1',0,'Bố trí bàn đo','Nhận diện KIT, nguồn và đồng hồ trên bàn.'],
 ['lab3-1',64,'Phân cực 12 V','Quan sát chỗ nối nguồn, vị trí đặt que và các lỗ cắm trên VOM.'],
 ['lab3-1',112,'Chuyển thang đo dòng','Đối chiếu cổng đo dòng với thang trên đồng hồ đang sử dụng.'],
 ['lab3-1',184,'Đo từng nhánh','Quan sát cặp pad và cách đổi vị trí đo qua các nhánh.'],
 ['lab3-1',310,'Đầu dò hiện sóng','Xem thao tác ở các đầu BNC và màn hình hiện sóng.'],
 ['lab3-1',386,'Cài tín hiệu nhỏ','Phân biệt biên độ đỉnh với Vpp khi đặt 10 kHz.'],
 ['lab3-2',0,'Đọc dạng sóng','Quan sát số ô dọc và thang V/div khi thay đổi cách hiển thị.'],
 ['lab3-2',135,'Kiểm tra lại mạch','Đối chiếu thao tác giữa bàn KIT, dây đo và màn hình.'],
 ['lab3-2',253,'Độ lợi và dạng sóng','Theo dõi đỉnh và đáy khi dạng sóng ra thay đổi.'],
 ['lab3-2',382,'Chỉnh trên KIT','Xem vị trí điều chỉnh và kết quả trên hiện sóng.']
 ],
 4:[
 ['lab4-1',0,'Bố trí KIT Lab 4','Xác định ba khu vực trên board và vị trí giắc nguồn.'],
 ['lab4-1',73,'Q2 · Đo VDS','Xem cách đặt que tại mạch khảo sát MOSFET.'],
 ['lab4-1',164,'Đồng hồ và mức DC','Đối chiếu vị trí cổng đo và giá trị hiển thị trên VOM.'],
 ['lab4-1',221,'Thay đổi VGS','Chú ý vùng VDS thay đổi nhanh khi quét điện áp cổng.'],
 ['lab4-1',296,'Đối chiếu sơ đồ và KIT','Theo dõi vị trí nguồn và biến trở trên mạch khuếch đại.'],
 ['lab4-1',371,'Quan sát sóng','Theo dõi các núm trên hiện sóng và dạng tín hiệu thu được.'],
 ['lab4-1',434,'Dịch điểm làm việc','So sánh biến đổi của dạng sóng và biên độ khi điều chỉnh.'],
 ['lab4-1',533,'Đo lại điểm tĩnh','Quan sát VOM và dạng sóng trong cùng bố trí thí nghiệm.']
 ]
};
function mediaEntries(){
 let a=[['kit'+lab+'.jpg','Ảnh KIT 0019','Ảnh KIT đã căn phối cảnh. Dùng chữ in trên board để nhận biết pad T, jumper HD và giắc J.'],
 ['schema'+lab+'.png','Sơ đồ nguyên lý','Schematic CE124 Rev 1.1 · UIT. Bấm vào ảnh để phóng to.'+(lab===2?' Riêng cầu chỉnh lưu, số T trong sơ đồ khác ảnh KIT. Bàn này dùng T18 là DC+ và T17 là DC− theo ảnh.':'')]];
 if(lab===1)a.push(['l1-r.png','Mã màu điện trở','Ví dụ bốn vòng màu trong phần chuẩn bị Lab 1. Thử đọc các chữ số và hệ số nhân trước khi làm câu tự kiểm tra.'],['l1-c.jpg','Điện dung và điện áp','Điện dung ghi bằng µF. Con số đi kèm V là điện áp định mức của tụ hóa.'],['l1-bjt.png','Tiếp giáp BJT','Đối chiếu NPN và PNP trong hướng dẫn Lab 1. Sơ đồ hai diode dùng cho phép thử tiếp giáp.']);
 if(lab>=3)a.push(['gen'+lab+'.jpg','Máy phát trong buổi lab','Ảnh máy phát từ tài liệu thực hành. Mặt máy và đơn vị hiển thị có thể khác bản 3D.']);
 if(lab===2)for(const k of [16,17,18,19,21,23,31,33,35,37]){
  a.push(['s2-'+k+'.jpg',k%2===0?'Cài máy phát · '+(k/2-7):(k<30?'Bán kỳ · ảnh ':'Toàn kỳ · ảnh ')+(k<30?(k-15)/2:(k-29)/2),'Ảnh minh họa từ báo cáo mẫu Lab 2. Biên độ và cài đặt trong ảnh có thể khác đề đang tập.']);
 }
 if(lab===3)for(const k of [10,11,12,42,43,45,46,47,48,49,50,51,52,57,58]){
  const t=({10:'Giắc 12 V và 5 V',11:'Chọn nguồn H2',12:'HD4 · T14 và T13',42:'CE2 · tín hiệu vào',43:'CE2 · tín hiệu ra',57:'CC · tín hiệu vào',58:'CC · tín hiệu ra'})[k]||'CE2 · khảo sát '+(k-44);
  a.push(['r3-'+k+'.jpg',t,k<=12?'Chi tiết phần cứng trong hướng dẫn Lab 3.':'Ảnh hiện sóng trong báo cáo Lab 3. So sánh dạng sóng và thang đo, dùng kết quả của chính lượt luyện để ghi phiếu.']);
 }
 if(lab===4)for(const k of [20,22,24,26,28,33,35,37,39,41]){
  a.push(['r5-'+k+'.jpg',(k<30?'JFET · ':'MOSFET · ')+'ảnh '+(1+(k<30?k-20:k-33)/2),'Ảnh hiện sóng trong báo cáo Lab 4. Một số lần đo dùng xung vuông. Bài tập sóng sin trên bàn dùng tín hiệu 50 mV đỉnh, 10 kHz.']);
 }
 return a;
}
function resources(video=false,index=0){
 let films=window.withVideos&&clipsByLab[lab];
 if(!films)video=false;
 let list=video?films:mediaEntries();
 const item=list[index]||list[0];
 const title='Tư liệu · Lab 0'+lab;
 let switches='<div class="row">'+action('resources','Ảnh và sơ đồ',!video?'on':'')+(films?action('video','Video lớp',video?'on':''):'')+
 action('compareKit','Đối chiếu KIT')+'<span class="grow"></span>'+action('learn','Ôn nhanh')+'</div>';
 let menu=list.map((v,i)=>action((video?'video-':'image-')+i,(video?'<span class="mint">'+(lab===3?v[0].slice(-1)+' · ':'')+clockLabel(v[1])+'</span>  ':'')+v[video?2:1],index===i?'on':'')).join('');
 let viewContent=video?'<video id="film" controls playsinline preload="metadata" controlsList="nodownload" src="Video/'+item[0]+'.mp4"></video>':'<div id="photoWrap"><img id="refImage" src="assets/'+item[0]+'" alt="'+cleanText(item[1])+'"></div>';
 let footer=video?'Các mốc là chỉ dẫn xem gần đúng. Hai số đầu thể hiện phút và giây trong từng clip. Video lớp dùng để ôn cá nhân.':lab<=2?'Phần này có ảnh và sơ đồ. Chưa có video được xác nhận riêng cho Lab '+lab+'.':'Ảnh được tách từ tài liệu hoặc báo cáo. Nhấn ảnh để phóng to rồi kéo thanh cuộn để xem.';
 popup(title,switches+'<div class="mediaArea"><div class="mediaList">'+menu+'</div><figure>'+viewContent+'<figcaption>'+cleanText(item[video?3:2])+'</figcaption></figure></div><p class="muted small" style="margin-top:13px">'+footer+'</p>',true);
 if(video){
  const player=$('film');
  player.addEventListener('loadedmetadata',()=>{player.currentTime=item[1];if(index)player.play().catch(()=>{})},{once:true});
  player.addEventListener('error',()=>{player.outerHTML='<p class="warn">Thiếu tệp video. Giải nén cả thư mục Video cạnh trang chính hoặc mở bản đầy đủ.</p>'},{once:true});
 }else $('refImage').onclick=()=>$('photoWrap').classList.toggle('zoomed');
 const box=document.querySelector('.mediaList'),cur=box.querySelector('.on');if(cur)box.scrollTop=cur.offsetTop-box.offsetTop-box.clientHeight*.4;
}
function learn(){
 const rows=circ.nt.map(i=>({Chân:'T'+i,'Chức năng':titleT(circ,i)}));
 const texts=[
 '',
 '<h3>Thử linh kiện rời</h3><p>Điện trở và POT đo ở thang Ω. Hai que đổi chiều vẫn đọc được cùng giá trị. Với T14 là con chạy, R13–14 + R14–15 ≈ R13–15. Tụ C2 có cực dương tại T19 theo sơ đồ.</p><p>Ở chế độ diode, số hiện là sụt áp thuận tính bằng V. Thử đủ hai chiều. NPN có hai tiếp giáp thuận khi để đỏ ở B, PNP có hai tiếp giáp thuận khi để đen ở B. Với MOSFET, bài tập này kiểm tra diode thân ở VGS = 0.</p><p>Giá trị mẫu trong bàn là R1–R6 lần lượt 1,2 Ω, 220 Ω, 1 kΩ, 1 kΩ, 0,2 Ω và 10 kΩ. C1–C3 lần lượt 1 µF, 10 µF và 20 nF. Đây là bộ mẫu dành cho luyện thao tác, từng KIT thật có thể khác.</p>',
 '<h3>Dòng qua diode</h3><p>Đặt R = RPOT + R cố định. Tính ID (mA) = 1000 × (V − VD) / R khi R tính bằng Ω. Zener được mắc ngược, hai diode Schottky và LED mắc thuận. Đặc tuyến xấp xỉ dùng điện áp thay đổi theo dòng.</p><h3>Chỉnh lưu</h3><p>Bán kỳ chỉ giữ nửa chu kỳ dương. Cầu toàn kỳ có hai diode dẫn mỗi nửa chu kỳ. Với sin không offset, tần số gợn lần lượt là f và 2f. Vin = 6 V đỉnh tương ứng 12 Vpp. V tải được lấy giữa hai đầu điện trở 100 Ω.</p><p>Đối với lý thuyết 12, 9, 6 và 3 V đỉnh, ước tính đỉnh ra bằng đỉnh vào trừ 0,7 V ở bán kỳ hoặc 1,4 V ở cầu. Bản tập dùng sụt áp phụ thuộc dòng và giả sử máy phát duy trì đúng áp tại tải.</p>',
 '<h3>Phân cực 2SC1815</h3><p>Điện áp đo song song, lấy mass của đúng mạch làm mốc. VCE = VC − VE. Dòng đo nối tiếp qua cặp pad khi đã ngắt điện để tháo jumper. Đóng lại jumper sau khi đo. Kiểm tra IE ≈ IC + IB, β = IC/IB sau khi quy về cùng đơn vị.</p><p>Điện trở nhỏ của tiếp giáp r′e ≈ 25,85 mV / IE. Bàn tính theo mạch tương đương tín hiệu nhỏ, có tụ ghép và bypass. β mẫu là 150 cho CE, 200 cho CC. CE đảo pha, CC cùng pha và có Av gần 1. Độ lợi dòng có thể ước tính từ Av × Zin / RL.</p><p>Giá trị 0,01 V, 0,1 V và 0,5 V đỉnh tương ứng 20 mVpp, 200 mVpp và 1 Vpp. Với CH1 sau tụ ghép, đo biên độ đỉnh–đỉnh và dùng AC coupling để bỏ lệch DC khi cần.</p>',
 '<h3>Điểm làm việc Q</h3><p>VDS = VD − VS, VGS = VG − VS và ID = VRD/RD. Với JFET, VDS ≈ VDD − ID(RD + RS), RD = 10 kΩ và RS = 470 Ω. Với MOSFET, RD = 1 kΩ, S nối mass. Trục ngang của đường tải là VDS, trục ngang của đặc tuyến truyền là VGS.</p><p>Chỉnh POT khi chưa đưa AC vào. So sánh năm điểm theo đúng công thức của bài. Vùng bão hòa của FET thường dùng để khuếch đại. Gần ngắt hoặc khi VDS quá nhỏ, một phần tín hiệu có thể bị giới hạn.</p><p>Mô hình xấp xỉ dùng Vth = 2,75 V và K = 185 mA/V² cho MOSFET, mốc gần bình nguyên là 3,10 V. Khi thực hành, xác định ngưỡng theo đặc tuyến của linh kiện đang dùng. Với JFET, mô hình dùng ngưỡng −1,5 V và giới hạn điện áp cổng thuận.</p>'
 ];
 const tab=circ.q?'<h3>Các điểm của bộ mẫu</h3>'+dataTable(circ.q.map(({value,pot},i)=>({'Điểm':'ABCDE'[i],[circ.id==='mos'?'VGS (V)':'VDS (V)']:shortN(value,4),'POT (Ω)':pot}))):'';
 popup('Ôn nhanh · '+circ.name,'<div class="row">'+action('prep','Tự kiểm tra · 6 câu','outlineMint')+'</div>'+texts[lab]+tab+
 (circ.links?'<h3>Vị trí đo dòng</h3>'+dataTable(circ.links.map(([h,a,b],i)=>({'Nhánh':lab===3?['IB','IC','IE'][i]:'ID','Tháo':'HD'+h,'Đỏ':'T'+a,'Đen':'T'+b}))):'')+
 '<details><summary>Chức năng các chân trong mạch</summary>'+dataTable(rows)+'</details><p class="muted small">Nguồn đối chiếu gồm hướng dẫn thực hành CE124 của khoa, schematic Rev 1.1 và ảnh KIT_0019. Các số trên bàn là kết quả của mô hình rút gọn. Khi làm báo cáo, ghi riêng lý thuyết, LTspice và phép đo trên thiết bị.</p>'+
 '<div class="row">'+action('prep','Tự kiểm tra · 6 câu')+action('resources','Xem ảnh và sơ đồ')+action('close','Quay lại bàn','primary')+'</div>');
}


// Both the rectified KIT photograph and the top view of the 3D board cover the
// same square. Crop the view in CSS so the original files stay unchanged.
const kitRegions={
 r:[116,40,594,355],pot:[7,349,333,631],cap:[330,349,593,631],
 diode:[5,631,340,913],bjt:[337,631,930,910],fet:[592,38,933,631],
 d1:[64,8,338,428],d2:[338,8,609,428],d3:[609,8,887,428],d4:[60,421,890,619],
 half:[61,618,399,927],bridge:[399,618,890,927],
 ce1:[5,33,474,569],ce2:[470,33,936,844],cc:[4,567,474,903],
 jfet:[4,33,461,741],mos:[461,33,935,670],survey:[68,667,935,889]
};
function compareKit(whole=false){
 const [cx,cy,w,h]=circ.panel;
 const [left,top,right,bottom]=kitRegions[circ.id]||[
  Math.max(0,cx-w/2-17),Math.max(0,cy-h/2-17),
  Math.min(artSize,cx+w/2+17),Math.min(artSize,cy+h/2+17)
 ];
 const width=right-left,height=bottom-top,ratio=whole?1:width/height;
 const hotspot='left:'+left*100/artSize+'%;top:'+top*100/artSize+'%;width:'+width*100/artSize+'%;height:'+height*100/artSize+'%';
 const crop='width:'+artSize*100/width+'%;height:'+artSize*100/height+'%;left:'+(-left*100/width)+'%;top:'+(-top*100/height)+'%';
 const group=cleanText(circ.name)+(lab===1?' · T'+circ.nt[0]+'–T'+circ.nt.at(-1):'');
 function panel(file,title){
  const image='<img src="assets/'+file+lab+'.jpg" alt="'+title+'" draggable="false" style="'+(whole?'':crop)+'">';
  const focus=whole?'<span aria-hidden="true" style="'+hotspot+'"></span>':'';
  const description=(whole?'Phóng to vùng '+group:'Xem toàn KIT')+' · '+title;
  return '<figure><figcaption>'+title+'</figcaption>'+
   action(whole?'compareKit':'wholeKit',image+focus,'compareFrame'+(whole?' overview':''),'aria-label="'+description+'" title="'+description+'"')+'</figure>';
 }
 const controls='<div class="row compareBar">'+action('compareKit',group,whole?'':'on','aria-pressed="'+!whole+'"')+
  action('wholeKit','Toàn KIT',whole?'on':'','aria-pressed="'+whole+'"')+
  '<span class="grow"></span>'+action('resources','Ảnh và sơ đồ')+'</div>';
 const body='<div class="kitCompare'+(ratio>3?' strip':'')+'" style="--frame-ratio:'+ratio+';--compare-max:'+(ratio*110)+'vh;--strip-max:'+(ratio*24)+'vh">'+
  panel('kit','Ảnh KIT thật')+panel('plate','Mô phỏng 3D')+'</div>';
 const note=(whole?'Khung xanh đánh dấu vùng đang luyện. Bấm vào ảnh để phóng to.':'Bấm vào ảnh để xem vị trí trên toàn KIT.')+
  (lab===2&&circ.id==='bridge'?' Trên KIT này, T17 là DC− và T18 là DC+.':'');
 popup('Đối chiếu KIT · Lab 0'+lab,controls+body+'<p class="compareNote">'+note+'</p>',true);
}

