const columnsOf=rows=>[...new Set(rows.flatMap(r=>Object.keys(r)))];
function dataTable(rows){
 if(!rows.length)return '<p class="muted">Chưa có kết quả. Đo và ghi một hàng trên bảng hướng dẫn để xem tại đây.</p>';
 const keys=columnsOf(rows);
 return '<div class="wraptable"><table><thead><tr>'+keys.map(h=>'<th>'+cleanText(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+keys.map(k=>'<td>'+cleanText(r[k]??'')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function downloadData(rows,label="mo-phong"){
 if(!rows.length)return say('Chưa ghi phép đo nào.');
 const cols=columnsOf(rows),quoted=v=>{
  let s=String(v??'');
  if(typeof v==='string'&&/^[\s]*[=+@-]/.test(s))s="'"+s;
  return '"'+s.replaceAll('"','""')+'"';
 };
 const content=[cols,...rows.map(r=>cols.map(k=>r[k]))].map(a=>a.map(quoted).join(',')).join('\r\n');
 let link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['\uFEFF'+content],{type:'text/csv;charset=utf-8'}));link.download='CE124-Lab0'+lab+'-'+label+'.csv';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2500);
}
function graph(rows,xk,yk,title,logX=false){
 let points=rows.filter(r=>Number.isFinite(r[xk])&&Number.isFinite(r[yk])&&(!logX||r[xk]>0)).sort((p,q)=>p[xk]-q[xk]);
 if(!points.length)return '';
 let dx=x=>logX?Math.log10(x):x,xx=points.map(p=>dx(p[xk])),yy=points.map(p=>p[yk]),minX=Math.min(...xx),maxX=Math.max(...xx),minY=Math.min(...yy,0),maxY=Math.max(...yy,0);
 if(smaller(minX,maxX)){minX-=.5;maxX+=.5}
 if(smaller(minY,maxY))maxY+=1;
 const x=t=>80+590*(t-minX)/(maxX-minX),y=t=>236-182*(t-minY)/(maxY-minY);
 let path=points.map((p,i)=>x(xx[i])+','+y(yy[i])).join(' ');
 let v='<svg class="chart" viewBox="0 0 720 293" role="img" aria-label="'+cleanText(title)+'"><text fill="#f2f8fc" x="24" y="29" font-size="17" font-weight="bold">'+title+'</text><text x="669" y="29" fill="#accbd9" font-size="13" text-anchor="end">'+yk+'</text>';
 for(let i=0;i<=5;i++){
  let rx=minX+(maxX-minX)*i/5,ry=minY+(maxY-minY)*i/5;
  v+='<path d="M'+x(rx)+' 54 V236 M80 '+y(ry)+' H670" stroke="#304756" fill="none"/>';
  v+='<g fill="#bdd2df" font-size="12.5"><text text-anchor="middle" x="'+x(rx)+'" y="257">'+shortN(logX?Math.pow(10,rx):rx,3)+'</text><text text-anchor="end" x="69" y="'+(y(ry)+4)+'">'+shortN(ry,3)+'</text></g>';
 }
 v+='<polyline points="'+path+'" stroke="#73e8c3" fill="none" stroke-width="2.4"/>';
 for(let i=0;i<points.length;i++)v+='<circle cx="'+x(xx[i])+'" cy="'+y(yy[i])+'" r="4.7" fill="#ffcf81"><title>'+points[i][xk]+' / '+points[i][yk]+'</title></circle>';
 return v+'<text x="380" y="281" text-anchor="middle" fill="#bdd2df" font-size="14">'+xk+(logX?' · log':'')+'</text></svg>';
}
function waveChart(){
 const S=signals(),colors=['#ffd277','#64d7ff'];
 let f=S.f,n=2.5,ys=[0,1].map(i=>S.a[i]);
 if(task().math)ys.push(stats(t=>ys[0].fn(t)-ys[1].fn(t),sys.spec.outF));
 const lo=Math.min(...ys.map(y=>y.mn),0),hi=Math.max(...ys.map(y=>y.mx),0);
 const gap=Math.max(hi-lo,.0001)*.08;
 let top=hi+gap,base=lo-gap;
 let y=v=>46+200*(top-v)/(top-base);
 let s='<svg role="img" class="chart" viewBox="0 0 760 292" aria-label="Dạng sóng theo thời gian"><text x="30" y="27" font-size="14" fill="#c1d6e0">U (V)</text>';
 for(let i=0;i<=8;i++){
  let v=top-(top-base)*i/8;
  s+='<path stroke="#2f4757" d="M78 '+y(v)+' H727"/><text fill="#bed5de" text-anchor="end" x="70" y="'+(y(v)+4)+'" font-size="12">'+shortN(v,4)+'</text>';
 }
 for(let j=0;j<=10;j++){
  let x=78+j*64.9;
  s+='<path d="M'+x+' 46 V246" stroke="#2f4757"/><text fill="#bed5de" x="'+x+'" y="266" font-size="11" text-anchor="middle">'+shortN(n*j*100/f,5)+'</text>';
 }
 s+='<path stroke="#7999a6" d="M78 '+y(0)+' H727"/><text x="400" y="284" font-size="12" text-anchor="middle" fill="#bed5de">t (ms)</text>';
 for(let [i,z] of ys.entries()){
  let pts=Array.from({length:801},(_,j)=>shortN(78+649*j/800,2)+','+shortN(y(z.fn(n*j/800)),2));
  let cc=colors[i]||'#ec92fa';
  s+='<polyline fill="none" stroke="'+cc+'" stroke-width="2.2" points="'+pts.join(' ')+'"/><text x="'+(115+205*i)+'" y="27" font-size="14" fill="'+cc+'">'+['CH1','CH2','Math'][i]+' · '+fmtV(z.pp,'Vpp')+'</text>';
 }
 return s+'</svg>';
}
function graphs(rows){
 let v='';
 if(circ.index!=null)v+=graph(rows,'VD (V)','ID (mA)','Đặc tuyến diode · các điểm đã ghi');
 if(lab===3&&U0().name.startsWith('Quét tần số')&&circ.id==='ce1')v+=graph(rows,'f (Hz)','Av có dấu','Độ lợi theo tần số',true);
 if(lab===4){
  v+=graph(rows,'VGS (V)','ID (mA)','Đặc tuyến truyền');
  v+=graph(rows,'VDS (V)','ID (mA)','Đường tải DC');
 }
 return v;
}
// Assemble only the readings the learner actually recorded. Never fill a
// missing meter reading with a hidden node from the solver or a previous run.
function reportRows(c,u,records){
 const out=[],slots=new Map();
 const v=r=>r?.['Số đo mô phỏng'];
 const gain=r=>r?.['Av có dấu']??r?.['|Av| đo'];
 for(const [i,t] of c.units[u].steps.entries()){
  if(t.sample==null)continue;
  const key=c.id+'-'+u+'-'+(t.slot??i);
  const a=slots.get(t.sample)||[];
  const r=records[key];
  a.push(r?.['Mẫu']===t.sample+1?r:null);
  slots.set(t.sample,a);
 }
 for(const [i,group] of slots){
  if(group.some(r=>!r))continue;
  const [x,y,z]=group;
  if(c.index!=null){
   const r=v(x),s=v(y),vd=v(z);
   if(![r,s,vd].every(Number.isFinite)||r<=0||!group.every(t=>t['POT (Ω)']===x['POT (Ω)']))continue;
   out.push({'Mẫu':i+1,'R (Ω)':r,'V (V)':s,'VD (V)':vd,'ID (mA)':roundN(1000*(s-vd)/r,6)});
  }else if(c.q){
   if(!group.every(r=>Number.isFinite(v(r))&&r['POT (Ω)']===x['POT (Ω)']&&r['Nguồn (V)']===x['Nguồn (V)']))continue;
   const a=Object.fromEntries(group.map(r=>[r['Đại lượng'],v(r)]));
   if(!['VGS','VDS','VRD','ID'].every(k=>Number.isFinite(a[k])))continue;
   out.push({'Điểm':x['Điểm'],'POT (Ω)':x['POT (Ω)'],'VDS (V)':a.VDS,'VGS (V)':a.VGS,
    'VRD (V)':a.VRD,'ID (mA)':a.ID,'VRD/RD (mA)':roundN(a.VRD*1000/c.rd,6)});
  }else if(c.dcGen){
   const vg=v(x),vd=v(y),rail=y['Nguồn (V)'];
   if(![vg,vd,rail].every(Number.isFinite)||x['Mức DC (V)']!==y['Mức DC (V)'])continue;
   out.push({'Mức đặt (V)':x['Mức DC (V)'],'VGS (V)':vg,'VDS (V)':vd,'ID (mA)':roundN(1000*(rail-vd)/c.rd,6)});
  }else if(c.id==='ce2'){
   if(x['POT (Ω)']!==y['POT (Ω)']||x['Nguồn (V)']!==y['Nguồn (V)'])continue;
   out.push({'VCC (V)':x['Nguồn (V)'],'POT1 (Ω)':x['POT (Ω)'],'IE tĩnh (mA)':v(x),'f (Hz)':y['f (Hz)'],
    'Vin (Vpp)':y['Vin (Vpp)'],'Vout (Vpp)':y['Vout (Vpp)'],'Av có dấu':y['Av có dấu']??'—','|Av| đo':Math.abs(gain(y)),'Giới hạn':y['Giới hạn']});
  }
 }
 return out;
}
function pointReport(){
 if(!U0().steps.some(t=>t.sample!=null))return [];
 return reportRows(circ,unitIndex,Object.fromEntries(U0().steps.map((_,i)=>[keyRow(i),recordedStep(i)])));
}
// Separate the observations from the model. No value from a reference report
// is used to generate or grade a reading. Source: CE124 Lab 3, Table 11.
const ce2Report=[
 [12,1000,1.56,.230],[12,2500,1.52,.114],[12,5000,1.21,1.02],[12,7500,.991,.264],
 [5,1000,.307,.210],[5,2500,.306,.254],[5,5000,.306,.324],[5,7500,.307,2.88]
];
function ce2Photos(points){
 const images=mediaEntries();
 const rows=[],links=[];
 let cursorNote='';
 for(const [i,[v,r,ie,vo]] of ce2Report.entries()){
  const p=points.find(t=>t['VCC (V)']===v&&Math.abs(t['POT1 (Ω)']-r)<=Math.max(10,r*.01));
  if(!p)continue;
  const img=images.findIndex(a=>a[0]==='r3-'+(45+i)+'.jpg');
  const name=v+' V · '+(r/1000).toLocaleString('vi-VN')+' kΩ';
  // Table 11 differs from its screenshot for the second measurement.
  const cursor=v===12&&r===2500 ? .124 : vo;
  if(cursor!==vo)cursorNote='<p class="small gold">Tại 12 V và 2,5 kΩ, hai con trỏ trong ảnh cho 82 − (−42) = 124 mV. Bảng 11 ghi 114 mV. Cột độ lệch dùng số trong bảng.</p>';
  rows.push({'VCC · POT1 mục tiêu':name,'IE mô phỏng (mA)':p['IE tĩnh (mA)'],'IE mẫu (mA)':ie,
   'Vin mô phỏng (Vpp)':p['Vin (Vpp)'],'Vout mô phỏng (Vpp)':p['Vout (Vpp)'],'Vout Bảng 11 (Vpp)':vo,
   'Độ lệch Vout (V)':roundN(Math.abs(p['Vout (Vpp)']-vo),4)});
  if(img>=0)links.push('<a href="assets/'+images[img][0]+'" target="_blank" rel="noopener">'+name+' · '+Math.round(cursor*1000)+' mV ↗</a>');
 }
 if(!rows.length)return '';
 return '<details id="benchCompare"><summary>Đối chiếu ảnh KIT và số liệu mẫu · Bảng 11</summary>'+
  '<p class="small">Mẫu từ một báo cáo ở 10 kHz. Ảnh chỉ có một kênh đo nên chưa xác nhận được biên độ vào thực tế ở từng lượt. Số mẫu dùng để so sánh, không dùng để chấm hoặc xuất CSV.</p>'+
  dataTable(rows)+cursorNote+'<p class="small">Ảnh hiện sóng · ΔV giữa hai con trỏ</p><div class="row">'+links.join(' · ')+'</div>'+
  '<p class="small">Nếu chênh lệch lớn, đo lại Vin cùng lúc với Vout. Kiểm tra hệ số đầu dò, điểm kẹp trước hay sau tụ, vị trí H2 và POT1. Khi đỉnh hoặc đáy bị bẹt, tỉ số Vpp không còn là độ lợi tuyến tính.</p></details>';
}
function openSheet(finished=false,all=false){
 if(mode==='exam')return say('Hoàn thành bài thi trước khi mở phiếu tự luyện.');
 let rows=all?Object.values(record):rawRows();
 let cols=columnsOf(rows).filter(k=>!['Lab','Mạch','Bài đo','Nhận xét mô hình'].includes(k)||all);
 let concise=rows.map(r=>Object.fromEntries(cols.filter(k=>r[k]!=null).map(k=>[k,r[k]])));
 let title=finished?'Hoàn thành · '+U0().name:'Phiếu đo · Lab 0'+lab;
 let s='<div class="row">'+action('sheet','Bài hiện tại',!all?'on':'')+action('allRows','Cả lab',all?'on':'')+'<span class="grow"></span>'+action('csv','Xuất CSV cả lab','',''+(!Object.keys(record).length?'disabled':''))+'</div>';
 if(demoMode())s+='<p class="gold">Đang xem mẫu. Trở về tự luyện để xem các kết quả bạn đã ghi.</p>';
 else s+='<p><b class="mint">'+(all?subjects[lab].name:circ.name+' · '+U0().name)+'</b> &nbsp; '+rows.length+' lượt đã ghi. Dữ liệu mô phỏng dùng để luyện tập.</p>';
 const combined=!all&&!demoMode()&&U0().steps.some(t=>t.sample!=null);
 const points=combined?pointReport():[];
 if(!all&&!demoMode()&&rows.length>currentRows().length)s+='<p class="gold">Lượt từ phiên bản trước hoặc lệch thiết lập vẫn còn trong chi tiết. Đo lại các dòng chưa đánh dấu để hoàn thành.</p>';
 if(combined){
  const caption=circ.q?'Giữ nguyên POT để đo VDS, VGS, VRD và dòng ID. Cột cuối tính ID từ điện áp rơi trên RD = '+ohms(circ.rd)+'.':circ.dcGen?'Đo VGS và VDS ở cùng mức đặt. ID = (VDD − VDS) / RD.':circ.id==='ce2'?'Đo IE tĩnh và hai kênh ở cùng VCC, POT1. Khi sóng bị giới hạn, chỉ ghi tỉ số Vpp.':'Giữ nguyên POT khi đo R, V và VD. ID = (V − VD) / R.';
  s+='<h3>Phiếu theo điểm đo</h3><p class="small muted">'+caption+' Bảng chỉ ghép các lượt đủ số đo và khớp thiết lập.</p>';
  if(points.length)s+=dataTable(points)+action('csvPoints','Xuất CSV theo điểm');
  else s+='<p class="gold">Chưa đủ số đo của một điểm.</p>';
  if(circ.id==='ce2'&&points.length)s+=ce2Photos(points);
  if(rows.length)s+='<details><summary>Chi tiết từng lượt ('+rows.length+')</summary>'+dataTable(concise)+'</details>';
 }else s+=dataTable(concise);
 if(!all&&isAC()&&sys.drv&&!scopeOff&&scope.run)s+='<h3>Sóng hiện tại · cùng mốc 0 V</h3>'+waveChart()+'<p class="small muted">Đường vẽ dùng điện áp tại điểm đo, cùng trục thời gian, trước khi dịch vị trí và chỉnh thang của hiện sóng.</p>';
 if(!all&&lab===3&&unitIndex<3&&!demoMode())s+=bjtPanel();
 if(!all)s+=graphs(combined?points:rows);
 if(!demoMode())s+='<h3>Nhận xét cá nhân</h3><textarea id="userNote" rows="3" placeholder="Ghi điều đã quan sát, giá trị so sánh và nguyên nhân chênh lệch…">'+cleanText(notes)+'</textarea><p class="small muted">'+(storageWarned?'Trình duyệt chưa lưu được ghi chú.':'Ghi chú dùng chung cho lab này và lưu trong trình duyệt.')+' Tệp CSV chỉ chứa bảng số liệu mô phỏng.</p>';
 s+='<div class="row">'+action('close','Quay lại bàn')+(finished?action('nextUnit',circ===circuits(lab).at(-1)&&unitIndex===circ.units.length-1?'Xem phiếu cả lab':'Sang bài tiếp →','primary'):'')+(isAC()&&!scopeOff?action('save','Lưu màn hình hiện sóng'):'')+'</div>';
 popup(title,s,true);
}
function nextUnit(){
 const a=circuits(lab),k=a.indexOf(circ);
 if(unitIndex+1<circ.units.length)return switchTask(circ.id,unitIndex+1);
 if(k+1<a.length)return switchTask(a[k+1].id);
 openSheet(false,true);
}

