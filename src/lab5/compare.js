// Only validated, precomputed .asc traces. User edits on the bench remain independent.
function refCase(cases=referenceData){
 return cases.find(d=>d.k===kind&&d.r===aim.r&&d.f===aim.f&&d.v===aim.v)
}
function offsetHint(){
 let result=refCase();if(result)return result.o;
 const [lo,hi]=offsetRange5(aim),margin=(hi-lo)/2;
 return Math.sign(wanted())*Math.min(hi-margin,Math.max(aim.v,lo+Math.min(margin,.4/Math.abs(wanted()))))
}
function offsetLab(){
 let a=wanted(),v=aim.v,b=+fmt(offsetHint()),ref=refCase(),edge=refCase(edgeData),touch=Math.sign(a)*v/2,max=Math.min(10-v/2,Math.max(2,Math.ceil(Math.abs(b)*1.55),Math.ceil(Math.abs(cg().o))));
 popup('Thử offset','<div id="contextLab"><b>Hình '+kind+' · '+(kind===1?'Đảo':'Không đảo')+'</b><span>Rf '+aim.r+' Ω　 A '+fmt(a)+'　 '+v+' Vpp　 '+aim.f+' Hz</span></div><canvas id="plot2" width="1160" height="432" aria-label="Hai chu kỳ của Vin và Vout trên cùng trục điện áp"></canvas><div id="ranges"></div><div id="shiftBox"><input type="range" id="shift2" min="-'+max+'" max="'+max+'" step="any" aria-label="Offset theo volt"><div class="line"><b id="offset2"></b><button id="zero2">Về 0 V</button><button id="edge2">Chạm đáy · '+fmt(touch)+' V</button><button class="primary" id="try2">Thử '+fmt(b)+' V</button></div></div><p id="why2"></p><div id="spiceRef" hidden></div><small>Vàng là Vin tại KIT, xanh là Vout với máy phát 50 Ω nối tiếp. Nét đứt là dự đoán trước khi xén. Chấm tím là LTspice với nguồn lý tưởng. Thử ở đây giữ nguyên cài đặt máy phát.</small>');
 const s=$('shift2'),c=$('plot2').getContext('2d'),model=stage5(kind,aim.r),at=e=>model.point(e);
 function draw(){
  let o=+Number(s.value).toFixed(5),{lo:l,hi:u,clip:clipped,undefinedInput}=model.span(v,o);
  const [low,high]=[at(o-v/2).vo,at(o+v/2).vo].sort((x,z)=>x-z);
  const touchesLow=Math.abs(o-touch)<1e-9;
  const sample=[ref,edge].find(r=>r&&Math.abs(o-r.o)<1e-7);
  let lo=Math.min(-.55,o-v/2,l),hi=Math.max(1.4,o+v/2,u),dy=(hi-lo)*.09;lo-=dy;hi+=dy;
  let y=z=>387-359*(z-lo)/(hi-lo);
  c.clearRect(0,0,1160,432);c.font='22px Segoe UI';c.setLineDash([]);c.lineWidth=1;
  for(let i=0;i<=8;i++){c.fillStyle='#1e374c';c.fillRect(92+i*130,21,1,371)}
  for(let j=0;j<=6;j++){c.fillStyle='#1e374c';c.fillRect(92,24+j*60,1040,1)}
  for(let z of [+model.floor.toFixed(2),+model.ceiling.toFixed(2)])if(z<=hi){c.fillStyle='#afc6d6';c.fillText(z+' V',8,y(z)+7);c.fillRect(92,y(z),1040,2)}
  c.fillStyle='#9bb1c5';c.fillText('0',87,420);c.fillText('T',606,420);c.fillText('2T',1105,420);
  let vin=t=>o+v/2*Math.sin(t*Math.PI*4);
  for(let [color,width,fn,dash] of [['#ffda63',4,t=>at(vin(t)).vi,[]],['#a0afbd',3,t=>at(vin(t)).ideal,[9,8]],['#64dbff',5,t=>at(vin(t)).vo,[]]]){
   c.setLineDash(dash);c.beginPath();c.lineWidth=width;c.strokeStyle=color;
   for(let j=0;j<=1040;j++)c.lineTo(92+j,y(fn(j/1040)));c.stroke()
  }
  if(sample){c.fillStyle='#dfaeff';for(let j=0;j<=720;j+=20){c.beginPath();c.arc(92+j*1040/720,y(sample.trace[j%360]),4.1,0,Math.PI*2);c.fill()}}
  let range=(x,z)=>fmt(x)+' → '+fmt(z)+' V';
  $('offset2').textContent='Offset '+fmt(o)+' V';
  $('ranges').innerHTML='<b style="color:#ffda63">Vin　'+range(at(o-v/2).vi,at(o+v/2).vi)+'</b><b style="color:#64dbff">Vout　'+(undefinedInput?'—':range(low,high))+'</b>';
  const verb=a<0?'âm hơn':'dương hơn';
  const limitNote=l<=model.floor?(touchesLow?'Theo lý thuyết đáy chạm 0 V. ':'')+'Sóng bị xén phía dưới, gần '+low.toFixed(2)+' V. Chỉnh offset '+verb+'.':
   clipped?'Đỉnh Vout chạm giới hạn ≈ '+model.ceiling.toFixed(2)+' V. Giảm độ lớn offset.':'Vout nằm trong vùng làm việc của web.';
  $('why2').textContent=undefinedInput?beyondModel5(kind):limitNote+' Tại KIT ≈ '+fmt(high-low)+' Vpp.';
  $('why2').className=clipped?'warn':'';
  for(const [id,x] of [['zero2',0],['edge2',touch],['try2',b]])$(id).setAttribute('aria-pressed',String(Math.abs(o-x)<1e-7));
  $('spiceRef').hidden=!ref;
  if(sample){
   const [,vpp,abs,min,max]=sample.values;
   const detail=sample===edge?'Đáy sóng bị xén trong mô hình LM358. Bấm “Thử '+fmt(b)+' V” để so sánh.':'A = '+(Math.sign(a)*abs).toFixed(4)+'. Bấm “Chạm đáy” để so sánh.';
   $('spiceRef').innerHTML='<b>● LTspice · LM358</b>　Vout = '+vpp.toFixed(4)+' Vpp ('+min.toFixed(3)+' → '+max.toFixed(3)+' V).<br>'+detail+' Chấm tím lấy từ lần chạy ở offset '+fmt(sample.o)+' V.';
  }else if(ref)$('spiceRef').textContent='Chọn “Chạm đáy” hoặc “Thử '+fmt(b)+' V” để xem các điểm đã chạy bằng LTspice.';
 }
 s.oninput=draw;s.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();s.value=+s.value+(e.key==='ArrowRight'?.01:-.01);draw()}};
 $('edge2').onclick=()=>{s.value=touch;draw()};$('zero2').onclick=()=>{s.value=0;draw()};$('try2').onclick=()=>{s.value=b;draw()};s.value=0;draw()
}
function referencePanel(){
 let ref=refCase();if(!ref)return '';
 let [input,output,abs,min,max]=ref.values;
 return '<div id="spiceRef"><b>Đối chiếu LTspice · LM358</b>　Offset '+ref.o+' V<table><tr><th>Nguồn</th><th>Vin (Vpp)</th><th>Vout (Vpp)</th><th>A</th></tr><tr><td>Lý thuyết</td><td>'+aim.v+'</td><td>'+fmt(aim.v*Math.abs(wanted()))+'</td><td>'+fmt(wanted())+'</td></tr><tr><td>LTspice</td><td>'+input.toFixed(4)+'</td><td>'+output.toFixed(4)+'</td><td>'+(Math.sign(wanted())*abs).toFixed(4)+'</td></tr></table>Vout từ '+min.toFixed(3)+' đến '+max.toFixed(3)+' V. File .asc đã chạy với nguồn lý tưởng. '+lineModel5(aim.v,aim.r,kind)+'</div>'
}

// Read the same canvas textures used by the devices, without recomputing a signal.
function compareScreens(){
 popup('Đọc màn hình máy','<div id="twin"><section><div class="line"><b>SIGLENT · Máy phát</b><button id="goSig">Chỉnh máy phát</button></div><canvas id="largeSig" aria-label="Màn hình SIGLENT"></canvas></section><section><div class="line"><b>Tektronix · Hiện sóng</b><button id="goTek">Chỉnh hiện sóng</button></div><canvas id="largeTek" aria-label="Màn hình Tektronix"></canvas></section></div><small>Hai màn hình đang hiển thị cùng cài đặt với máy trên bàn. Nhấn M hoặc Esc để quay lại.</small>');
 let pop=$('pop');pop.classList.add('twin');if(testing)updateUI();pop.addEventListener('close',()=>pop.classList.remove('twin'),{once:true});
 for(let [source,destination] of [[sg,'largeSig'],[st,'largeTek']]){
  let dst=$(destination);dst.width=source.canvas.width;dst.height=source.canvas.height;dst.getContext('2d').drawImage(source.canvas,0,0)
 }
 $('goSig').onclick=$('largeSig').onclick=()=>{pop.close();jump('gen')};
 $('goTek').onclick=$('largeTek').onclick=()=>{pop.close();jump('scope')};
}
function cardPicker(){
 popup('Chọn thăm để luyện','<p>Thăm 1 lấy từ đề mẫu. Chín thăm còn lại được tạo thêm để luyện hai mạch. Chọn một thăm sẽ xếp lại bàn, mở phiếu hướng dẫn và không tính giờ.</p><div id="trainCards">'+referenceData.map((d,i)=>'<button data-card="'+i+'"><b>'+(i+1)+' · '+(d.k===1?'Đảo':'Không đảo')+'</b><small>'+fmt(d.r/1000)+' kΩ · '+d.v+' Vpp · '+d.f+' Hz</small></button>').join('')+'</div>');
 $('trainCards').onclick=e=>{let b=e.target.closest('button');if(!b)return;let {k,r,v,f}=referenceData[+b.dataset.card];mode='free';tips=true;initExercise(k,false,{k,r,v,f});view('all');drawer(true)}
}

const lessons=[
 ['01-Pha-va-dau-offset','Pha và dấu của offset'],
 ['02-Chon-offset','Chọn mức offset'],
 ['03-Do-Vpp-va-do-loi','Đo Vpp và tính độ lợi'],
 ['04a-Khong-dao','Mạch không đảo · phần 1'],
 ['04b-Khong-dao','Mạch không đảo · phần 2'],
 ['05-Output-va-kiem-tra-song','Output và kiểm tra sóng'],
 ['06-Giai-thich-nguon-don','Nguồn đơn'],
 ['07-Nhan-biet-xen-dinh','Nhận biết xén đỉnh']
];
function openLessons(){
 let current=openRow<0?autoStep:openRow;
 let j=data.clip?7:kind===2&&current<3?3:[0,6,1,5,5,2,2][current]??0;
 popup('Xem thầy thao tác','<div id="videoLesson"><div id="videoList">'+lessons.map(([s,t],i)=>'<button data-vindex="'+i+'">'+t+'</button>').join('')+'</div><div><video id="exampleVid" controls playsinline preload="metadata"></video><div id="fileWarning" class="y"></div><small>Chọn clip rồi nhấn phát. Đóng cửa sổ để trở lại đúng bước trên bàn.</small></div></div>');
 let v=$('exampleVid'),p=$('pop');p.classList.add('movies');
 let selectVideo=n=>{
  $('fileWarning').textContent='';
  for(let item of $('videoList').children)item.classList.toggle('watch',+item.dataset.vindex===n);
  v.onerror=()=>{$('fileWarning').textContent='Không mở được Video/'+lessons[n][0]+'.mp4. Hãy giữ thư mục Video cạnh file HTML.'};
  v.src='./Video/'+lessons[n][0]+'.mp4'
 };
 $('videoList').onclick=e=>{if(e.target.dataset.vindex!=null)selectVideo(+e.target.dataset.vindex)};
 p.addEventListener('close',()=>{p.classList.remove('movies');v.onerror=null;v.pause();v.removeAttribute('src');v.load()},{once:true});
 selectVideo(j)
}

