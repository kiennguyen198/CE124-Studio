const columnsOf=rows=>[...new Set(rows.flatMap(r=>Object.keys(r)))];
function dataTable(rows){
 if(!rows.length)return '<p class="muted">Chưa có kết quả. Đo và ghi một hàng trên bảng hướng dẫn để xem tại đây.</p>';
 const keys=columnsOf(rows);
 return '<div class="wraptable"><table><thead><tr>'+keys.map(h=>'<th>'+cleanText(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+keys.map(k=>'<td>'+cleanText(r[k]??'')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function downloadData(rows){
 if(!rows.length)return say('Chưa ghi phép đo nào.');
 const cols=columnsOf(rows),quoted=v=>{
  let s=String(v??'');
  if(typeof v==='string'&&/^[\s]*[=+@-]/.test(s))s="'"+s;
  return '"'+s.replaceAll('"','""')+'"';
 };
 const content=[cols,...rows.map(r=>cols.map(k=>r[k]))].map(a=>a.map(quoted).join(',')).join('\r\n');
 let link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['\uFEFF'+content],{type:'text/csv;charset=utf-8'}));link.download='CE124-Lab0'+lab+'-mo-phong.csv';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2500);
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
 if(lab===3&&unitIndex===3&&circ.id==='ce1')v+=graph(rows,'f (Hz)','Av có dấu','Độ lợi theo tần số',true);
 if(lab===4){
  v+=graph(rows,'VGS (V)','ID (mA)','Đặc tuyến truyền');
  v+=graph(rows,'VDS (V)','ID (mA)','Đường tải DC');
 }
 return v;
}
function openSheet(finished=false,all=false){
 if(mode==='exam')return say('Hoàn thành bài thi trước khi mở phiếu tự luyện.');
 let rows=all?Object.values(record):currentRows();
 let cols=columnsOf(rows).filter(k=>!['Lab','Mạch','Bài đo','Nhận xét mô hình'].includes(k)||all);
 let concise=rows.map(r=>Object.fromEntries(cols.filter(k=>r[k]!=null).map(k=>[k,r[k]])));
 let title=finished?'Hoàn thành · '+U0().name:'Phiếu đo · Lab 0'+lab;
 let s='<div class="row">'+action('sheet','Bài hiện tại',!all?'on':'')+action('allRows','Cả lab',all?'on':'')+'<span class="grow"></span>'+action('csv','Xuất CSV cả lab','',''+(!Object.keys(record).length?'disabled':''))+'</div>';
 if(demoMode())s+='<p class="gold">Đang xem mẫu. Trở về tự luyện để xem các kết quả bạn đã ghi.</p>';
 else s+='<p><b class="mint">'+(all?subjects[lab].name:circ.name+' · '+U0().name)+'</b> &nbsp; '+rows.length+' lượt đã ghi. Dữ liệu mô phỏng dùng để luyện tập.</p>';
 s+=dataTable(concise);
 if(!all&&isAC()&&sys.drv&&!scopeOff&&scope.run)s+='<h3>Sóng hiện tại · cùng mốc 0 V</h3>'+waveChart()+'<p class="small muted">Đường vẽ dùng điện áp tại điểm đo, cùng trục thời gian, trước khi dịch vị trí và chỉnh thang của hiện sóng.</p>';
 if(!all)s+=graphs(rows);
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

