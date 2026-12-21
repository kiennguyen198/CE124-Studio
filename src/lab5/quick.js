// Accessible controls for the same switches, connectors and instrument state as the 3D desk.
function q5(id,label,on=false,attr=''){
 return '<button type="button" data-q5="'+id+'" class="'+(on?'lit5':'')+'" '+attr+'>'+label+'</button>'
}
function quickChoice5(id,s,options,value){
 return '<label>'+s+'<select id="'+id+'">'+options.map(([a,b])=>'<option value="'+a+'" '+(a===value?'selected':'')+'>'+b+'</option>').join('')+'</select></label>'
}
function quickNumber5(id,s,value){
 return '<label>'+s+'<input inputmode="decimal" maxlength="24" id="'+id+'" value="'+value+'" required></label>'
}
function quick5(panel=look,notice=''){
 if(panel==='kit'||panel==='all')panel='amp';
 const label={amp:'Điểm đo trên KIT 19',gen:'Máy phát sóng',scope:'Máy hiện sóng',vom:'Đồng hồ VOM',supply:'Nguồn KIT'}[panel];
 if(!label)return;
 const note=x=>'<p class="explain5">'+x+'</p>',bar=x=>'<div class="qbar5">'+x+'</div>';
 
 let h='',form='',apply=null;
 if(panel==='amp'){
  const target=desiredPad(),button=n=>q5('pad-'+n,n,ends.includes(n),'title="'+pads[n].label+'" '+(active>=0&&active<6&&!n.startsWith('T')?'disabled ':'')+(tips&&target===n?'style="outline:2px solid #75ead1"':''));
  h+=note(active>=0?leadName(active)+' · chọn chân để gắn dây.':'Chọn một đầu dây rồi chọn chân tương ứng. Bấm chân đang có dây để đổi vị trí.');
  h+=bar(ends.map((p,i)=>q5('arm-'+i,['Phát đỏ','Phát đen','CH1','Mass 1','CH2','Mass 2','VOM đỏ','VOM đen'][i]+' · '+(p||'–'),i===active)).join(''));
  for(let n of [1,2]){
   h+='<div class="qset5"><b>Hình '+n+(n===1?' · Đảo':' · Không đảo')+'</b>'+
    bar(Array.from({length:6},(_,i)=>button('T'+((n-1)*6+i+1))).join(''))+
    bar(['P'+n+'a','P'+n,'P'+n+'b','R'+(n===1?1:4)].map(button).join('')+q5('pot-'+n,'Chỉnh POT'+n,false,lockedPot===n?'disabled':''))+'</div>'
  }
  h+=note('P1 và P2 là chân giữa. Khi nhìn thẳng KIT, a là chân trên, b là chân dưới. R1 và R4 là đầu trái điện trở 100 Ω.');
  if(ends.slice(6).some(Boolean))h+=q5('lift','Nhấc hai que VOM');
 }else if(panel==='gen'){
  const g=G();
  h+=bar(q5('gpwr',genOff?'Bật máy':'Tắt máy')+q5('g0','CH1',gi===0)+q5('g1','CH2',gi===1)+q5('gport',genPort===gi?'Tháo dây BNC':'Gắn dây BNC',genPort===gi)+q5('out','Output '+(gi+1)+' · '+(g.on?'ON':'OFF'),g.on,genOff?'disabled':''));
  h+=note('Đang chỉnh CH'+(gi+1)+'. '+(genPort<0?'Chưa gắn dây BNC.':'Dây BNC cắm tại CH'+(genPort+1)+'.')+(buf?' Số trên bàn phím máy chưa chốt. Áp dụng để thay bằng thông số dưới đây.':''));
  if(!genOff){
   form=quickChoice5('qwave','Dạng sóng',['Sine','Square','Ramp','Pulse','Harmonic'].map(w=>[w,w]),g.w)+
   quickChoice5('qload','Load',[['1','HiZ'],['0','50 Ω']],g.hi?'1':'0')+
   quickNumber5('qf','Tần số (Hz)',g.f)+quickNumber5('qv','Biên độ (Vpp)',g.v)+quickNumber5('qo','Offset (V DC)',g.o)+quickNumber5('qp','Pha (°)',g.p);
   apply=()=>{
    const z={...G(),w:$('qwave').value,hi:$('qload').value==='1',f:val('qf'),v:val('qv'),o:val('qo'),p:val('qp')%360};
    if(![z.v,z.o,z.f,z.p].every(Number.isFinite))return 'Điền đủ bốn số. Dùng dấu phẩy hoặc dấu chấm thập phân.';
    if(!wellFormedSignal(z,false))return 'Kiểm tra tần số và Vpp dương. |Offset| + Vpp/2 không vượt '+(z.hi?10:5)+' V.';
    Object.assign(G(),z);buf='';gm='param';lastSoft=-1;par=0;cursor=0
   }
  }
 }else if(panel==='scope'){
  h=bar(q5('spwr',scopeOff?'Bật máy':'Tắt máy')+(!scopeOff?q5('auto','Auto Set')+q5('run',scope.run?'Run':'Stop',scope.run)+q5('meas','Measure')+q5('trace','Lưu sóng'):''));
  if(!scopeOff){
   for(let i=0;i<2;i++){
    h+='<div class="qset5"><b>CH'+(i+1)+' · Đầu dò ×'+probeReal[i]+' · Máy ×'+scope.probe[i]+'</b>'+bar(q5('sPort'+i,'BNC '+(portOn[i]?'đã nối':'rời'),portOn[i])+q5('real'+i,'Đầu dò ×'+probeReal[i])+q5('channel'+i,scope.on[i]?'Đang bật':'Đang tắt',scope.on[i])+q5('invert'+i,'Invert',scope.inv[i]))+'</div>';
    form+=quickChoice5('qpr'+i,'CH'+(i+1)+' · Probe',[1,10,100,1000].map(n=>[n,'×'+n]),scope.probe[i])+
    quickChoice5('qc'+i,'Coupling',['DC','AC','GND'].map(x=>[x,x]),scope.coupling[i])+
    quickChoice5('qscale'+i,'V/div',divs.map(d=>[d,volt(d*scope.probe[i])]),scope.v[i])+
    quickNumber5('qpos'+i,'Vị trí (ô)',+scope.pos[i].toFixed(5))
   }
   form+=quickChoice5('qtime','Thời gian / ô',times.map(d=>[d,sec(d)]),scope.time);
   form+='</div><h3>Measure</h3><div class="qgrid5">';
   for(let i=0;i<2;i++)form+=quickChoice5('qch'+i,'Ô '+(i+1)+' · Source',[0,1,2,3].map(x=>[x,'CH'+(x+1)]),scope.m[i][0])+quickChoice5('qt'+i,'Type',types.map((x,j)=>[j,x]),scope.m[i][1]);
   apply=()=>{
    const s=structuredClone(scope);s.time=val('qtime');
    for(let i=0;i<2;i++){s.probe[i]=val('qpr'+i);s.coupling[i]=$('qc'+i).value;s.v[i]=val('qscale'+i);s.pos[i]=val('qpos'+i);s.m[i]=[val('qch'+i),val('qt'+i)]}
    if(!scopeConfig(s)||s.pos.slice(0,2).some(x=>Math.abs(x)>100))return 'Nhập vị trí mỗi kênh từ −100 đến 100 ô.';
    scope=s;menu='measure'
   }
  }
 }else if(panel==='vom'){
  h=bar(q5('blue','ZOYI VC17B+',vmIndex===0)+q5('orange','Keysight U1233A',vmIndex===1));
  h+=bar(q5('blackJack','Đen · COM',vmPorts[1])+q5('redJack','Đỏ · VΩ',vmPorts[0])+q5('lift','Nhấc hai que'));
  h+=bar([0,1,2,3,4].filter(i=>vomOrder().includes(i)).map(i=>q5('vm'+i,meterModes[i],i===vmState&&!vmTone)).join(''));
  h+=bar(q5('hold','HOLD',!!hold)+q5('rel',vmIndex?'NULL':'REL',vmRel)+q5('select',vmIndex?'Shift':'SELECT',!!vmTone));
  h+='<div class="qvalue5">'+(vmState?(hold||vmRead()).join(' '):'OFF')+'</div>'+note(ohmDescription()||'Cắm đen vào COM, đỏ vào VΩ. Muốn đo Ω, tắt nguồn KIT và Output máy phát trước.');
  h+=q5('amp','Chọn điểm đo trên KIT');
 }else{
  h=bar(q5('ps',psOn[0]?'Nguồn bật':'Nguồn tắt',psOn[0])+q5('plug',plugged?'J1 đã nối':'Nối J1',plugged)+q5('touchPS',$('touchPS').textContent)+ (inSupply()?q5('swapPS','Đảo que'):''));
  h+=note($('powerHow').innerText)
 }
 const keep=$('quick5')?.dataset.panel===panel?$('pop').scrollTop:0;
 popup(label,'<section id="quick5" data-panel="'+panel+'">'+h+(apply?'<form id="qform5"><div class="qgrid5">'+form+'</div><div class="qbar5"><button type="submit" id="apply5" class="primary">Áp dụng</button><span id="qbad" role="status"></span></div></form>':'')+'</section>');
 if(notice){
  const feedback=document.createElement('div');
  feedback.id='qnotice5';feedback.setAttribute('role','status');feedback.textContent=notice;
  $('quick5').prepend(feedback)
 }
 $('pop').scrollTop=keep;
 if(apply){
  $('qform5').oninput=()=>$('qform5').dataset.dirty='1';
  $('qform5').onsubmit=e=>{
   e.preventDefault();const issue=apply();
   if(issue){$('qbad').textContent=issue;return}
   $('pop').close();render()
  };
  if(panel==='scope')for(let i=0;i<2;i++)$('qpr'+i).onchange=()=>{for(const o of $('qscale'+i).options)o.textContent=volt(+o.value*val('qpr'+i))};
 }
 $('quick5').onclick=e=>{
  const id=e.target.closest('[data-q5]')?.dataset.q5;if(!id)return;
  const j=Number(id.slice(-1));
  if(apply&&$('qform5').dataset.dirty){
   const issue=apply();
   if(issue){$('qbad').textContent=issue;return}
   render()
  }
  $('pop').close();let stay=true;const beforeToast=toastId;
  if(id.startsWith('pad-')){setEnd(id.slice(4));stay=active>=0}
  else if(id.startsWith('arm-')){drawer(false);arm(j);stay=active>=0}
  else if(id.startsWith('pot-'))return quickPot5(j);
  else if(id==='amp')return quick5('amp');
  else if(id==='gpwr'){genOff=!genOff;gens.forEach(g=>g.on=false);buf='';render()}
  else if(id==='spwr'){scopeOff=!scopeOff;render()}
  else if(id==='g0'||id==='g1'){if(gi!==j)func(7)}
  else if(id==='gport')portClick(gi);
  else if(id==='out'){output(gi);stay=false}
  else if(id==='auto'){autoSet();stay=false}
  else if(id==='meas'){tek(2);stay=false}
  else if(id==='trace'){save();stay=false}
  else if(id==='run')run();
  else if(id.startsWith('sPort'))portClick(j+2);
  else if(id.startsWith('real'))toggleProbe(j);
  else if(id.startsWith('channel')){scope.on[j]=!scope.on[j];render()}
  else if(id.startsWith('invert')){scope.inv[j]=!scope.inv[j];render()}
  else if(id==='blue'||id==='orange')useVm(id==='orange'?1:0);
  else if(id==='lift')liftProbes();
  else if(id==='blackJack'||id==='redJack')vmPlug(id==='blackJack'?2:3);
  else if(id.startsWith('vm'))vmSet(j);
  else if(id==='hold'||id==='select'||id==='rel')vmMode(id==='hold'?5:id==='select'?4:1);
  else if(['ps','plug','touchPS','swapPS'].includes(id))$(id).click();
  if(stay)quick5(panel,beforeToast===toastId?'':$('note').textContent)
 }
}
function quickPot5(i=kind){
 if(lockedPot===i)return say('POT'+i+' đã khóa. Chọn Mở khóa POT'+i+' để chỉnh lại.');
 popup('Chỉnh POT'+i,'<form id="qform5">'+quickNumber5('qpot','Điện trở riêng của POT (Ω)',pots[i-1])+'<input type="range" id="qslide" min="0" max="5000" step="1" value="'+pots[i-1]+'"><p>Đặt trong khoảng 0–5000 Ω. Dùng VOM để xác nhận giá trị trên mạch.</p><button class="primary" id="apply5">Áp dụng</button> <span id="qbad" role="status"></span></form>');
 $('qslide').oninput=()=>$('qpot').value=$('qslide').value;
 $('qpot').oninput=()=>{if(Number.isInteger(val('qpot')))$('qslide').value=val('qpot')};
 $('qform5').onsubmit=e=>{e.preventDefault();const x=val('qpot');if(!Number.isInteger(x)||x<0||x>5000)return $('qbad').textContent='Nhập số nguyên từ 0 đến 5000 Ω.';$('pop').close();movePot(i,x-pots[i-1])};
 $('qpot').select()
}

function setupQuick5(){
 $('readBoth').insertAdjacentHTML('beforebegin','<button id="hide5" title="Chỉ ẩn dây đo, giữ nguyên các điểm nối" hidden>Ẩn dây đo</button><button id="pot5" hidden></button><button id="out5" hidden>Output</button><button id="auto5" hidden>Auto Set</button><button id="menu5">Điểm đo</button>');
 $('hide5').onclick=()=>{hide5=!hide5;render()};
 $('pot5').onclick=()=>quickPot5();$('out5').onclick=()=>output(gi);$('auto5').onclick=autoSet;
 $('menu5').onclick=()=>quick5();
 for(let i=0;i<4;i++){
  const title=$('leadhead'+i);
  const action=()=>quick5(['gen','scope','scope','vom'][i]);
  title.role='button';title.tabIndex=0;title.title='Mở bảng chỉnh '+['máy phát','máy hiện sóng','máy hiện sóng','đồng hồ'][i];
  title.onclick=action;title.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();action()}};
 }
 c3.setAttribute('aria-label','Bàn thực hành Lab 5. Nhấn Enter để mở bảng điều khiển.');
 c3.addEventListener('keydown',e=>{if(e.key==='Enter'&&!buf){e.preventDefault();quick5()}})
}
function syncQuick5(){
 const onKit=['kit','amp','all'].includes(look);
 $('hide5').hidden=!onBoard()||!ends.some(Boolean);
 $('hide5').textContent=wiresHidden5()?'Hiện dây đo':'Ẩn dây đo';
 $('hide5').setAttribute('aria-pressed',String(wiresHidden5()));
 $('pot5').hidden=!onKit||!!lockedPot;
 $('pot5').textContent='POT'+kind;
 $('out5').hidden=look!=='gen';$('out5').disabled=genOff;
 $('out5').textContent='Output '+(gi+1)+(G().on?' · ON':' · OFF');
 $('out5').classList.toggle('lit5',G().on);
 $('auto5').hidden=look!=='scope';$('auto5').disabled=scopeOff;
 $('menu5').textContent=({gen:'Cài máy phát',scope:'Cài CH1 / CH2',vom:'Thang VOM',supply:'Cài nguồn'})[look]||'Chọn chân';
}
