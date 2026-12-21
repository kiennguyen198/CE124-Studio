const progressStore=require('../progress');
const M=require('./extra-model');
const $=id=>document.getElementById(id);
let s,which,lead,book={},staged={},waveTimer=0,epoch=0;
const names={cmp:'Mạch so sánh · LM741',adc:'ADC · LM348 và 74LS148',wien:'Dao động cầu Wien · LM358'};
const selector={'5':'5 V','3.3':'3,3 V','0':'GND',D:'VOLDIV'};
const readouts={red:['Đỏ VΩ','#ff9886'],black:['Đen COM','#d7e4ea'],gen:['Phát +','#fa9174'],ret:['Phát −','#cbd8df'],tip:['CH1 Probe','#ffcf61'],gnd:['CH1 Mass','#e4c67e']};
const boards={
 cmp:{crop:'940 48 1120 480',points:{P12:[13,24],P13:[13,76],P1:[87,34],P2:[87,77]},
  lines:'M65 60H183V104H235 M65 190H183V146H235 M235 66V184L336 125Z M336 125H365V85H435 M435 193H395V208 M380 208H410M385 214H405M390 220H400 M263 82V60H236 M263 168V190H236 M208 60H199V190H208 M199 125H210',
  labels:[[125,48,'H1'],[125,179,'H2'],[252,111,'−'],[252,151,'+'],[306,27,'U2 · LM741'],[217,43,'HD1'],[218,215,'HD6'],[305,222,'POT3']]},
 adc:{crop:'1110 590 1220 979',points:{P3:[15,20],P7:[15,80],T15:[48,16],T16:[85,80]},
  lines:'M75 50H140 M168 50H240 M236 50V73H113V181H150 M113 79H150 M113 113H150 M113 147H150 M150 65V93L178 79Z M150 99V127L178 113Z M150 133V161L178 147Z M150 167V195L178 181Z M178 79H237 M178 113H237 M178 147H237 M178 181H237 M237 66H329V194H237Z M329 94H406 M329 124H406 M329 154H406 M75 200H152V213 M136 213H168 M141 220H163 M146 227H158 M425 200H360V213 M344 213H376 M349 220H371 M354 227H366',
  labels:[[156,33,'HD2'],[283,136,'148'],[425,100,'U5'],[425,130,'U6'],[425,160,'U7'],[408,38,'J5 · J6']]},
 wien:{crop:'70 980 750 610',points:{P4:[14,19],P5:[32,52],P6:[14,81],T14:[86,30],T13:[86,80]},
  lines:'M70 48H168 M197 48H360V108M70 48V70H59V182H81V70H70 M70 182V202 H102 M130 202H161V214 M146 214H176 M151 220H171 M156 226H166 M81 130H205 M95 123L81 130L95 137 M233 130H244V91H266 M266 60V156L348 108Z M348 108H385V75H429 M266 126H252V191H360V108 M360 108H348 M424 200H393V214 M378 214H408 M383 220H403 M388 226H398',
  labels:[[183,33,'HD3'],[217,114,'HD4'],[117,190,'HD5'],[280,98,'−'],[280,133,'+'],[303,178,'RC'],[293,46,'LM358']]}
};
const fmt=(x,n=3)=>Number.isFinite(x)?String(+x.toFixed(n)).replace('.',','):'—';
const num=str=>/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(str.trim())?Number(str.trim().replace(',','.')):NaN;
const pressed=x=>x?'true':'false';
const btn=(key,label,attrs='')=>`<button id="${key}" ${attrs}>${label}</button>`;
const mode=(id,label,vals)=>`<label class="jumper">${label}<select id="${id}">${vals.map(v=>`<option value="${v}">${id==='h1'||id==='h2'?selector[v]:v}</option>`).join('')}</select></label>`;
const refKey='ce124.studio.v2.adcRefs';
const validRefs=values=>Array.isArray(values)&&values.length===M.refs.length&&values.every((v,j)=>Number.isFinite(v)&&Math.abs(v-M.refs[j])<.005);
let refsDone=false;
function adcRefs(){
 const form=$('refCalc');
 const fields=M.refs.map((_,j)=>$('ref'+j));
 refsDone=false;try{refsDone=validRefs(JSON.parse(progressStore.getItem(refKey)))}catch{}
 if(refsDone)fields.forEach((el,j)=>el.value=fmt(M.refs[j]));
 const mark=()=>{$('refTitle').textContent='Bảng 6 · Tính điện áp chuẩn'+(refsDone?' ✓':'')};
 mark();
 const invalidate=()=>{
  if(!refsDone)return;
  refsDone=false;mark();
  try{progressStore.removeItem(refKey)}catch{}
  showBook();paint()
 };
 form.oninput=e=>{
  invalidate();e.target.removeAttribute('aria-invalid');
  $('refStatus').textContent='Đã thay đổi. Kiểm tra lại bốn mức để lưu.'
 };
 form.onsubmit=e=>{
  e.preventDefault();
  const a=fields.map(el=>num(el.value));
  fields.forEach((el,j)=>el.setAttribute('aria-invalid',pressed(!(Math.abs(a[j]-M.refs[j])<.005))));
  if(!validRefs(a))invalidate();
  if(!validRefs(a))return $('refStatus').textContent='Mỗi điện trở rơi 12 / 5 V. ADC-IN-1 cách GND bốn điện trở. Kiểm tra các ô đánh dấu.';
  refsDone=true;mark();fields.forEach((el,j)=>el.value=fmt(M.refs[j]));
  $('refStatus').textContent='Đúng cả bốn mức. Đây là điện áp tính từ cầu chia, lưu riêng trong CSV.';
  try{progressStore.setItem(refKey,JSON.stringify(M.refs))}catch{$('refStatus').textContent='Đúng cả bốn mức. Tải CSV trước khi đóng trang.'}
  showBook();paint()
 };
}
const key=()=> 'ce124.studio.ext2.'+which;
const hdList=()=>which==='cmp'?['HD1','HD6']:which==='adc'?['HD2']:['HD3','HD4','HD5'];
function tell(text='',good=false){$('notice').textContent=text;$('notice').className=good?'success':''}
function load(){
 const k=location.hash.slice(1);
 which=Object.hasOwn(names,k)?k:'cmp';
 s=M.initial(which);lead=null;staged={};book={};clearInterval(waveTimer);
 try{
  progressStore.setItem('ce124.studio.v1.last','5');
  const data=JSON.parse(progressStore.getItem(key()));
  if(data&&typeof data==='object'&&!Array.isArray(data)&&Object.values(data).every(row=>Array.isArray(row)&&row.every(v=>['string','number'].includes(typeof v))))book=data;
  if(progressStore.getItem('ce124.studio.v1.lite')==='1')$('amp').href='lab5.html?flat=1';
 }catch{}
 $('title').textContent=names[which];
 document.querySelectorAll('nav a').forEach(el=>el.classList.toggle('active',el.hash==='#'+which));
 if(which==='wien'&&book.freq&&Number.isInteger(+book.freq[2])&&+book.freq[2]>0&&+book.freq[2]<5000)s.pot6=+book.freq[2];
 setup();kit();instruments();showBook();paint();tell();window.scrollTo(0,0)
}
function save(){
 try{progressStore.setItem(key(),JSON.stringify(book))}
 catch{tell('Không lưu được trên trình duyệt này. Tải CSV trước khi rời trang.')}
 showBook()
}
function changed(reset=false){
 if(reset)staged={};
 $('answer').value='';tell();paint()
}
function setup(){
 const extra=which==='cmp'?mode('h3','H3 · Nguồn âm',['GND','−12 V'])+mode('h1','H1 · V−',['5','3.3','0','D'])+mode('h2','H2 · V+',['D','0','3.3','5']):'';
 const gen=which==='adc'?`<div class="slab"><h3>Máy phát · Sine · HiZ</h3><div class="fields">${[['frequency','Hz'],['vpp','Vpp'],['offset','Offset (V)']].map(([id,n])=>`<label>${n}<input id="${id}" inputmode="decimal" value="${s[id]}"></label>`).join('')}</div>${btn('output','Output OFF')} ${btn('hold','Dừng hình')}</div>`:'';
 const calc=which!=='adc'?'':`<details class="slab" id="calculation"><summary id="refTitle"></summary>
  <p class="hint">R6–R10 đều 1 kΩ, nối tiếp từ 12 V đến GND. Tính điện áp từng điểm so với GND theo sơ đồ gốc.</p>
  <form id="refCalc"><div class="fields">${M.refs.map((_,j)=>`<label>ADC-IN-${j+1} (V)<input id="ref${j}" inputmode="decimal" autocomplete="off"></label>`).join('')}</div>
  <button>Kiểm tra 4 mức</button><p id="refStatus" role="status"></p></form></details>`;
 const notes={cmp:'J2 cấp nguồn cho U2. J3 và J4 cấp hai mức tham chiếu. VOLDIV lấy từ POT4 trên đường +12 V.',adc:'J5 nuôi LM348 và cầu chia áp. J6 nuôi bộ mã hóa. Lắp HD2 để dùng POT5. Tháo HD2 khi dùng máy phát. Bài 0–12 V dùng nguồn sin lý tưởng theo đề. Khi thực hành, kiểm tra dải điện áp máy phát và đo lại tín hiệu ngay tại T15.',wien:'Cấp nguồn đôi qua J7. Lắp cả ba jumper khi quan sát dao động. Tháo cả ba khi đo riêng POT6.'};
 $('setup').innerHTML='<h2>Giắc và công tắc nguồn</h2>'+Object.entries(M.ports[which]).map(([k,v])=>`<div class="jack"><span><b>${k}</b><small>${v}</small></span>${btn('plug'+k,'Nối giắc','class="socket"')}${btn('sw'+k,'Tắt','class="switch"')}</div>`).join('')+
  `<div class="slab"><h3>Jumper</h3>${extra}<div class="wrap">${hdList().map(id=>btn(id,id)).join('')}</div></div>${gen}<div class="slab hint">${notes[which]}</div>${calc}`;
 if(which==='adc')adcRefs();
 const off=()=>s.output||M.powered(s);
 const warn=()=>tell('Tắt Output và các nhánh nguồn trước khi đổi giắc hoặc jumper.');
 for(const j of Object.keys(M.ports[which])){
  $('plug'+j).onclick=()=>{if(off())return warn();s.sockets[j]=!s.sockets[j];changed(true)};
  $('sw'+j).onclick=()=>{
   if(s.output)return tell('Tắt Output máy phát trước khi đổi nguồn.');
   if(!s.power[j]&&!s.sockets[j])return tell('Nối '+j+' trước khi bật nhánh này.');
   if(!s.power[j]&&s.mode==='Ω'&&(s.lead.red||s.lead.black))return tell('Nhấc que Ω trước khi cấp điện.');
   s.power[j]=!s.power[j];changed(true)
  }
 }
 for(const j of hdList())$(j).onclick=()=>{
  if(off())return warn();
  if(s.mode==='Ω'&&(s.lead.red||s.lead.black))return tell('Nhấc que Ω trước khi lắp jumper.');
  s.hd[j]=!s.hd[j];if(which==='cmp')s.trimDone=false;changed(true)
 };
 if(which==='cmp')for(const j of ['h1','h2','h3'])$(j).onchange=()=>{
  if(off()){$(j).value=s[j];return warn()}
  s[j]=$(j).value;changed(true)
 };
 if(which==='adc'){
  for(const j of ['frequency','vpp','offset'])$(j).onchange=()=>{
   const v=num($(j).value);
   if(!Number.isFinite(v)||v<(j==='offset'?0:0.001)||v>(j==='frequency'?10:12)){
    $(j).value=s[j];return tell('Bài ADC dùng tần số từ 0,001 đến 10 Hz, Vpp và Offset tối đa 12 V.')
   }
   s[j]=v;changed()
  };
  $('output').onclick=()=>{
   const reason=M.outputError(s);
   if(!s.output&&reason)return tell(reason);
   s.output=!s.output;s.hold=false;s.phase=0;epoch=performance.now();changed();animate()
  };
  $('hold').onclick=()=>{
   s.hold=!s.hold;epoch=performance.now()-s.phase*1000/s.frequency;animate();paint()
  }
 }
}
// Coordinates are pixels in the original 1850 × 1724 KIT 0019 photo.
let photo=true;
const views={
 cmp:{box:[985,103,834,865],pads:{P12:[1220,193],P13:[1200,689],P1:[1698,568],P2:[1686,686]},
      ports:{J2:[1390,226],J3:[1560,226],J4:[1720,226]},hd:{HD6:[1335,656],HD1:[1545,683]},pot:{3:[1580,851],4:[1210,851]}},
 adc:{box:[941,961,831,667],pads:{P3:[1136,1035],P7:[1076,1554],T15:[1071,1232],T16:[1580,1547]},
      ports:{J6:[1521,1090],J5:[1670,1090]},hd:{HD2:[1156,1222]},pot:{5:[1355,1155]}},
 wien:{box:[66,1026,897,648],pads:{P4:[172,1268],P5:[452,1480],P6:[184,1495],T14:[870,1377],T13:[866,1575]},
       ports:{J7:[731,1191]},hd:{HD3:[257,1290],HD4:[446,1425],HD5:[299,1531]},pot:{6:[472,1230]}}
};
function kitPhoto(){
 const {box:[x,y,w,h],pads,ports,hd,pot}=views[which];
 const at=([a,b])=>`left:${(a-x)*100/w}%;top:${(b-y)*100/h}%`;
 const img=`<img src="assets/kit5.jpg" alt="" draggable="false" style="width:${1850*100/w}%;left:${-x*100/w}%;top:${-y*100/h}%">`;
 const spot=(id,xy,kind,label)=>btn(kind+id,id,`class="${kind}" style="${at(xy)}" aria-label="${id} · ${label}"`);
 const badge=(id,xy,kind)=>`<span id="${kind}${id}" class="${kind} ${id}" style="${at(xy)}" aria-hidden="true">${id}</span>`;
 const part=(id,xy,kind)=>btn(kind+id,id,`class="${kind} ${id}" style="${at(xy)}"`);
 const mark=which==='cmp'?['h1','h2','h3'].map(id=>badge(id,[0,0],'selector')).join(''):which==='adc'?[5,6,7].map(j=>badge('U'+j,[1667-8*(j-5),1290+(j-5)*100],'diode')).join(''):'';
 $('board').style.aspectRatio=w+'/'+h;
 $('board').innerHTML=img+Object.entries(hd).map(([id,xy])=>part(id,xy,'cap')).join('')+
  Object.entries(pot).map(([n,xy])=>part('POT'+n,xy,'knob')).join('')+mark+
  Object.entries(ports).map(([id,xy])=>spot(id,xy,'jackPin',M.ports[which][id])).join('')+
  Object.entries(pads).map(([id,xy])=>spot(id,xy,'pin',M.pins[which][id])).join('');
 for(const j of Object.keys(ports))$('jackPin'+j).onclick=()=>$('plug'+j).click();
 for(const j of Object.keys(hd))$('cap'+j).onclick=()=>$(j).click();
 for(const j of Object.keys(pot)){
  const b=$('knobPOT'+j),dial=()=>$('pot'+j);
  b.title='Chạm để tìm thanh chỉnh, lăn chuột để xoay. Giữ Shift để chỉnh từng Ω.';
  b.onclick=()=>{dial().scrollIntoView({block:'nearest'});dial().focus()};
  b.onwheel=e=>{
   if(e.ctrlKey||dial().disabled||!e.deltaY)return;
   e.preventDefault();
   const input=dial();
   input.value=+input.value-Math.sign(e.deltaY)*(e.shiftKey?1:20);input.dispatchEvent(new Event('input',{bubbles:true}))
  }
 }
}
function updatePhoto(){
 for(const j of Object.keys(views[which].ports)){
  const el=$('jackPin'+j);el.setAttribute('aria-pressed',pressed(s.sockets[j]));el.classList.toggle('live',M.live(s,j));
  el.title=j+' · '+M.ports[which][j]+' · '+(!s.sockets[j]?'Chưa nối':s.power[j]?'Đang bật':'Đã nối, tắt nguồn')
 }
 for(const j of hdList()){
  $('cap'+j).classList.toggle('attached',!!s.hd[j]);
  $('cap'+j).setAttribute('aria-pressed',pressed(s.hd[j]));$('cap'+j).title=s.hd[j]?'Đang lắp, bấm để tháo':'Đang tháo, bấm để lắp'
 }
 if(which==='cmp'){
  const [x,y,w,h]=views.cmp.box;
  for(const [j,a,b] of [['h1',1240,{5:260,'3.3':306,0:358,D:406}[s.h1]],['h2',1236,{D:478,0:526,'3.3':574,5:620}[s.h2]],['h3',s.h3==='GND'?1510:1448,356]]){
   const el=$('selector'+j);el.style.left=(a-x)*100/w+'%';el.style.top=(b-y)*100/h+'%'
  }
 }
}
function kit(){
 const leads=Object.keys(readouts).filter(k=>which==='adc'||which==='cmp'&&['red','black'].includes(k)||which==='wien'&&!['gen','ret'].includes(k));
 $('leads').innerHTML=leads.map(k=>btn('wire'+k,readouts[k][0]+'<strong></strong>',`class="terminal ${['black','ret','gnd'].includes(k)?'black':''}" style="--c:${readouts[k][1]}"`)).join('');
 const {lines,labels,points}=boards[which];
 $('toggleKit').textContent=photo?'Hình gọn':'Ảnh KIT';
 $('board').classList.toggle('photo',photo);$('board').style.aspectRatio='';
 if(photo)kitPhoto();
 else $('board').innerHTML=`<svg viewBox="0 0 500 250" aria-hidden="true" preserveAspectRatio="none"><path d="${lines}" fill="none" stroke="#d3dddf" stroke-width="2.4"/><g fill="#f4f0d9" text-anchor="middle" font-family="Segoe UI,Arial" font-weight="600" font-size="17">${labels.map(([x,y,t])=>`<text x="${x}" y="${y}">${t}</text>`).join('')}</g><g id="caps"></g></svg>`+
 Object.entries(points).map(([id,[x,y]])=>btn('pin'+id,id+'<small>'+M.pins[which][id]+'</small>',`style="left:${x}%;top:${y}%"`)).join('');
 for(const k of leads)$('wire'+k).onclick=()=>{
   if(s.output&&['gen','ret'].includes(k))return tell('Tắt Output trước khi chuyển đầu máy phát.');
   if(lead===k){s.lead[k]=null;lead=null}else lead=k;
   changed()
 };
 for(const p of Object.keys(points))$('pin'+p).onclick=()=>{
   if(!lead)return tell('Chọn một đầu dây phía trên, rồi chọn điểm đo.');
   if(s.output&&['gen','ret'].includes(lead))return tell('Tắt Output trước khi chuyển đầu máy phát.');
   if(lead==='gen'&&p!=='T15'||lead==='ret'&&p!=='T16')return tell('Đấu máy phát vào T15 (đỏ) và T16 (đen).');
   if(lead==='gnd'&&M.pins[which][p]!=='GND')return tell('Mass CH1 chỉ kẹp vào điểm GND.');
   if(['red','black'].includes(lead)&&s.mode==='Ω'&&M.powered(s))return tell('Tắt nguồn trước khi đặt que Ω.');
   s.lead[lead]=p;lead=null;changed()
 };
 $('lift').onclick=()=>{
  if(s.output)return tell('Tắt Output máy phát trước khi nhấc dây.');
  s.lead={};lead=null;changed()
 };
 const pots=which==='cmp'?[3,4]:which==='adc'?[5]:[6];
 $('tune').innerHTML=pots.map(j=>`<div class="rotor"><i id="angle${j}"></i><label for="pot${j}">POT${j} · ${['Hiệu chỉnh','VOLDIV','Vin','Hồi tiếp'][j-3]}<output id="dial${j}"></output><input type="range" id="pot${j}" min="${j===6?1:0}" max="${j===6?4999:5000}" step="1" value="${s['pot'+j]}"></label></div>`).join('')+'<p class="hint">Dùng phím ← → để chỉnh từng Ω sau khi chọn núm.</p>';
 for(const j of pots)$('pot'+j).oninput=()=>{
  s['pot'+j]=+$('pot'+j).value;if(j===3)s.trimDone=false;changed(true)
 };
}
function instruments(){
 $('meter').innerHTML=`<div class="spread"><h2>Đồng hồ VOM</h2><select id="mode" aria-label="Thang VOM"><option>OFF</option><option>V DC</option><option>Ω</option></select></div><div class="screen"><b id="symbol"></b><strong id="reading"></strong></div>`;
 $('mode').onchange=()=>{
  if($('mode').value==='Ω'&&(M.powered(s)||s.output)){$('mode').value=s.mode;return tell('Tắt nguồn và Output trước khi chuyển sang Ω.')}
  s.mode=$('mode').value;changed()
 };
 $('scope').innerHTML=which==='cmp'?'':`<div class="spread"><h2>Hiện sóng</h2><div class="row">${btn('probe','Dây ×10')}${btn('factor','CH1 ×10')}</div></div><canvas id="trace" width="640" height="222" aria-label="Đồ thị CH1" role="img"></canvas><div id="stats"></div>${which==='adc'?'<div id="leds"><span><b></b>U7</span><span><b></b>U6</span><span><b></b>U5</span></div>':''}`;
 if(which!=='cmp')for(const k of ['probe','scopeFactor'])$(k==='probe'?'probe':'factor').onclick=()=>{
  s[k]=s[k]===1?10:1;changed()
 }
}
function draw(x){
 if(which==='cmp')return;
 const c=$('trace').getContext('2d'),a=x.scope;
 c.clearRect(0,0,640,222);c.strokeStyle='#395066';c.setLineDash([3,6]);c.beginPath();
 for(let i=0;i<=10;i++){c.moveTo(i*64,0);c.lineTo(i*64,222)}
 for(let i=0;i<=8;i++){c.moveTo(0,i*27.75);c.lineTo(640,i*27.75)}
 c.stroke();c.setLineDash([]);c.fillStyle='#c3d5dd';c.font='24px Segoe UI';
 if(!a){
  c.fillText('CH1 · Chưa có tín hiệu',30,114);
  $('stats').textContent='CH1 —'
 }else{
  const h=which==='adc'?.25/(a.f||1):0.0002,unit=Math.max(Math.abs(a.fn(.25)),Math.abs(a.fn(.75)));
  const scale=[.1,.2,.5,1,2,5,10,20,50,100].find(k=>unit<=k*(which==='adc'?6.7:3.7))||100;
  const center=which==='adc'?194.25:111;
  c.beginPath();c.strokeStyle='#82a4bd';c.moveTo(0,center);c.lineTo(640,center);c.stroke();
  const at=t=>center-a.fn(t)*27.75/scale;
  c.lineWidth=3;c.strokeStyle='#ffda68';c.beginPath();
  for(let j=0;j<=640;j++)c.lineTo(j,at(j/64*h*a.f));
  c.stroke();c.lineWidth=1;
  if(which==='adc'&&s.output){
   const pos=s.phase/Math.max(a.f*h*10,1e-7);
   c.fillStyle='#7cecd0';c.beginPath();c.arc(pos*640,at(s.phase),6,0,Math.PI*2);c.fill()
  }
  $('stats').textContent=fmt(a.pk)+' Vpp · '+(a.f?fmt(a.f,2)+' Hz':'DC')+' · '+fmt(scale,2)+' V/ô · '+(which==='adc'?(h>=1?fmt(h)+' s':fmt(h*1000)+' ms'):'200 µs')+'/ô'
 }
 if(which==='adc'){
  document.querySelectorAll('#leds b').forEach((t,i)=>{
   if(photo)$('diodeU'+(7-i)).className='diode '+(!x.code?'unknown':x.code[i]==='1'?'lit':'');t.className=!x.code?'unknown':x.code[i]==='1'?'lit':'';t.parentNode.setAttribute('aria-label','U'+(7-i)+' '+(!x.code?'chưa xác định':x.code[i]==='1'?'sáng':'tắt'))})
 }
}
function animate(){
 clearInterval(waveTimer);
 if(!s.output||s.hold)return;
 waveTimer=setInterval(()=>{
  if(document.hidden)return;
  s.phase=((performance.now()-epoch)/1000*s.frequency)%1;
  const x=M.measure(s);draw(x);reading(x)
 },50)
}
function reading(x){
 $('reading').textContent=x.meter.msg||fmt(x.meter.value)+(x.meter.unit==='Ω'?' Ω':' V');
 $('symbol').textContent=s.mode
}
function paint(){
 const x=M.measure(s);
 for(const j of Object.keys(M.ports[which])){
  for(const [id,flag,on,off] of [['plug',s.sockets[j],'Đã nối','Nối giắc'],['sw',s.power[j],'Bật','Tắt']]){
   const el=$(id+j);el.setAttribute('aria-pressed',pressed(flag));el.classList.toggle('on',!!flag);el.textContent=flag?on:off;el.setAttribute('aria-label',j+' '+el.textContent)
  }
 }
 for(const k of hdList()){
  $(k).textContent=k+(s.hd[k]?' · Lắp':' · Tháo');$(k).setAttribute('aria-pressed',pressed(s.hd[k]))
 }
 if(which==='cmp')for(const k of ['h1','h2','h3'])$(k).value=s[k];
 if(which==='adc'){
  $('output').textContent=s.output?'Output ON':'Output OFF';$('output').setAttribute('aria-pressed',pressed(s.output));
  $('hold').disabled=!s.output;$('hold').textContent=s.hold?'Chạy tiếp':'Dừng hình';
  for(const k of ['frequency','vpp','offset'])$(k).disabled=s.output
 }
 for(const [k,v] of Object.entries(readouts)){
  const el=$('wire'+k);if(!el)continue;
  el.querySelector('strong').textContent=s.lead[k]||'–';el.classList.toggle('on',lead===k);el.setAttribute('aria-pressed',pressed(lead===k))
 }
 for(const p of Object.keys(M.pins[which])){
  const matches=Object.keys(s.lead).filter(k=>s.lead[k]===p);
  const el=$('pin'+p);el.classList.toggle('connected',!!matches.length);
  el.style.setProperty('--c',matches.length?readouts[matches[0]][1]:'#7cecd0');
  el.title=matches.map(k=>readouts[k][0]).join(' · ')
 }
 const islands={cmp:[[1,208,53],[6,208,183]],adc:[[2,140,43]],wien:[[3,168,41],[4,205,123],[5,102,195]]};
 if(photo)updatePhoto();else $('caps').innerHTML=islands[which].map(([n,a,b])=>`<g transform="translate(${a},${b})"><rect width="28" height="14" rx="3" fill="${s.hd['HD'+n]?'#53d9bb':'#161c23'}"/><circle cx="6" cy="7" r="3" fill="#e8c267"/><circle cx="22" cy="7" r="3" fill="#e8c267"/></g>`).join('');
 $('tip').textContent=lead?'Đang cầm '+readouts[lead][0]+'. Chọn điểm đo hoặc bấm lại tên dây để nhấc.':photo?'Chọn dây rồi chạm P hoặc T. Chạm J để nối giắc, HD để đổi jumper. HD xanh là đã lắp. Lăn trên POT hoặc dùng thanh chỉnh.':'Chọn đầu dây rồi chạm điểm đo. Hình giản lược, bấm Sơ đồ gốc để xem đường nối.';
 for(let j=3;j<=6;j++)if($('dial'+j)){
  $('angle'+j).style.transform='rotate('+(-140+280*s['pot'+j]/5000)+'deg)';
  $('dial'+j).textContent=fmt(s['pot'+j]/50,2)+' %';
  $('pot'+j).disabled=j===6&&!!book.freq||j===5&&!s.hd.HD2;
  if(photo)$('knobPOT'+j).disabled=$('pot'+j).disabled
 }
 if(which!=='cmp'){
  $('probe').textContent='Dây ×'+s.probe;$('factor').textContent='CH1 ×'+s.scopeFactor
 }
 reading(x);draw(x);const t=task(x);
 $('step').textContent=t.title;$('progress').textContent=progress();
 $('prompt').textContent=t.prompt;$('warning').textContent=t.issue||t.hint||'';
 $('answerLabel').textContent=t.label||'';$('answer').hidden=!t.label;$('answer').inputMode=t.code?'numeric':'decimal';
 $('capture').textContent=t.button||'Ghi số';$('record').hidden=!!t.end;
 document.querySelectorAll('#records tbody tr').forEach(row=>row.classList.toggle('pending',row.dataset.row===t.row))
}
function progress(){const count=Object.keys(book).length;return which==='cmp'&&count>=10?count+' cặp ✓':count+' / '+({cmp:10,adc:6,wien:3})[which]}
const cmpKey=()=>s.h1+'_'+s.h2;
function task(x){
 const err=M.missing(s),scope=x.scope;
 const wrong=s.scopeFactor!==s.probe?'Khớp hệ số đầu dò với cài đặt CH1.':'';
 if(which==='cmp'){
  const issue=err||(!x.trim?'Lắp HD1 và HD6 để nối mạch chỉnh lệch.':s.mode!=='V DC'?'Đặt VOM ở V DC.':s.lead.black!=='P2'?'Đặt que đen COM tại P2.':'');
  if(s.trimDone&&x.dual)return {title:'Chuyển sang nguồn đơn',prompt:'Tắt J2, chọn GND tại H3 rồi đặt H1 và H2 theo cặp muốn đo.',end:true};
  if(!s.trimDone){
   const positioned=x.dual&&s.h1==='0'&&s.h2==='0';
   return {title:'Chỉnh mức 0',prompt:'H3 chọn −12 V, H1 và H2 chọn GND. Nối và bật J2. Đo P1 so với P2 ở V DC, chỉnh POT3 để Out về 0 V.',issue:!positioned?'Đặt lại H3, H1 và H2 khi đã tắt nguồn.':issue||(s.lead.red!=='P1'?'Que đỏ → P1.':Math.abs(x.out)>.01?'Chỉnh POT3 quanh vị trí giữa, dùng phím mũi tên để tinh chỉnh.':''),button:'Xác nhận 0 V',type:'trim'}
  }
  const id=cmpKey(),p=s.lead.red;
  const pair=Object.keys(book).length<10&&M.pairs.find(([a,b])=>!book[a+'_'+b]);
  const note=pair?'Gợi ý tiếp theo · H1 '+selector[pair[0]]+', H2 '+selector[pair[1]]+'.':'Đã đủ 10 cặp. Có thể đo lại từng hàng.';
  const allowed=['P13','P12','P1'].includes(p);
  const tie=x.tie&&p==='P1';
  return {title:'Đo ba điểm · Bảng 5',row:id,prompt:'Với H3 ở GND, giữ đen tại P2. Lần lượt ghi P13 (V+), P12 (V−), P1 (Out). Đã ghi '+(Object.keys(staged).join(', ')||'0/3')+'. '+note,
   issue:issue||(!allowed?'Đặt que đỏ vào điểm cần ghi.':''),
   hint:x.tie?'Hai ngõ vào gần bằng nhau. Mức ra phụ thuộc sai lệch của IC.':x.edge?'Vượt vùng điện áp vào bảo đảm của LM741. Out chỉ minh họa mức cao/thấp.':'Out là mức bão hòa ước tính của LM741.',
   type:'pair',label:tie?'':(allowed?p:'Điểm đo')+' (V)',button:tie?'Ghi bất định':'Ghi số',value:tie?'Bất định':x.meter.value,pin:p}
 }
 if(which==='adc'){
  if(book.ac&&['100','011','010','001','000'].every(k=>book[k]))return {title:'Đã quan sát đủ 5 mã',prompt:refsDone?'Đã tính đủ Bảng 6. So sánh điện áp chuyển mã và bốn ngưỡng, rồi tải phiếu CSV.':'Để luyện thêm, mở Bảng 6 ở phần nguồn và tính bốn điện áp chuẩn.',end:true};
  if(s.hd.HD2)return {title:'Quét POT5',prompt:'Nối và bật J5, J6. Đo P3 hoặc T15 so với P7 hoặc T16 ở V DC. Vặn POT5 để thu đủ 5 mã LED, sau đó tắt nguồn và tháo HD2 để thử sóng sin.',
   issue:err||(s.mode!=='V DC'||!['P3','T15'].includes(s.lead.red)||!['P7','T16'].includes(s.lead.black)?'Chọn V DC và đặt đúng hai que.':x.near?'Sát ngưỡng chuyển mã. Dịch POT5 ra xa ngưỡng rồi ghi.':''),
   label:'LED U7 → U6 → U5 · sáng = 1',type:'code',code:true,row:x.code,value:x.code};
  return {title:'Thử máy phát',prompt:'HD2 tháo. Máy phát Sine 1 Hz, 12 Vpp, offset +6 V. Đỏ và CH1 vào T15, đen và mass vào T16. Bật Output và theo dõi các LED.',
   issue:err||M.outputError(s)||(s.frequency!==1||s.vpp!==12||s.offset!==6?'Kiểm tra Hz, Vpp và Offset.':!s.output?'Bật Output để quan sát mã thay đổi.':!scope?'Nối CH1 vào T15 và T16.':wrong),button:'Ghi sóng sin',row:'ac',type:'ac'}
 }
 const note=scope&&x.ready?({low:'Chưa đủ độ lợi để tự dao động. Tăng phần hồi tiếp P4–P5.',clip:'Sóng bị xén. Giảm nhẹ POT6.',sine:'Đã có dao động hình sin.'})[x.status]:'';
 if(!book.freq)return {title:'Tìm dao động',prompt:'Lắp HD3–HD5, nối và bật J7. Đặt CH1 ở T14, mass ở T13. Tăng POT6 từ từ tới khi thấy sóng sin, đọc tần số.',issue:err||(!x.ready?'Cần lắp đủ HD3, HD4, HD5.':!scope?'Nối đầu dò và mass CH1.':wrong||(x.status!=='sine'?note:'')),hint:note,value:x.freq,label:'Tần số (Hz)',type:'freq',row:'freq'};
 const next=book['P4-P5']?'P5–P6':'P4–P5';
 const done=book['P4-P5']&&book['P5-P6'];
 return {title:done?'Đã đo hai đoạn':'Đo POT6',prompt:done?'Tính tỉ số P4–P5 chia P5–P6. So với điều kiện A ≈ 3. Xóa phiếu để chỉnh lại POT6.':'Đã giữ POT6 ở vị trí vừa đo. Tắt nguồn J7, nhấc dây đo và tháo HD3, HD4, HD5. Dùng thang Ω đo '+next+'.',
  issue:done?'':M.powered(s)?'Tắt J7 trước khi đo điện trở.':!M.isolated(s)?'Tháo cả ba jumper để cách ly POT6.':s.lead.tip||s.lead.gnd?'Nhấc đầu dò CH1 và mass.':s.mode!=='Ω'?'Chuyển VOM sang Ω.':!['P4-P5','P5-P6'].includes(x.meter.key)?'Đặt hai que vào một đoạn POT6.':'',
  label:'Điện trở (Ω)',value:x.meter.value,type:'ohm',row:x.meter.key,end:done}
}
$('record').onsubmit=e=>{
 e.preventDefault();const x=M.measure(s),t=task(x);
 if(t.issue||t.end)return tell(t.issue||'Đã đủ số đo.');
 const a=$('answer').value.trim();
 if(t.label&&(t.code?a!==t.value:!Number.isFinite(num(a))||!Number.isFinite(t.value)||Math.abs(num(a)-t.value)>(t.type==='freq'?.55:t.type==='ohm'?.1:.005)))return tell(t.code?'Đọc từ U7 đến U5, ghi đủ ba chữ số kể cả số 0 đầu tiên.':'Đọc lại giá trị và đơn vị trên máy. Có thể nhập dấu phẩy hoặc dấu chấm.');
 let msg='Đã ghi vào phiếu.';
 if(t.type==='trim'){s.trimDone=true;changed();return tell('Đã chỉnh 0 V. Tắt J2, chuyển H3 sang GND rồi chọn cặp H1 và H2.',true)}
 if(t.type==='pair'){
  staged[t.pin]=t.value;
  if(Object.keys(staged).length<3){const p=['P13','P12','P1'].find(p=>!(p in staged));changed();return tell('Đã ghi '+t.pin+'. Chuyển que đỏ sang '+p+'.',true)}
  book[t.row]=[selector[s.h1],selector[s.h2],fmt(staged.P13),fmt(staged.P12),typeof staged.P1==='string'?staged.P1:fmt(staged.P1),x.tie?'Gần bằng nhau':x.edge?'Ngoài vùng đầu vào':'Ước tính'];
  staged={}
 }else if(t.type==='code')book[t.value]=[t.value,fmt(x.vin),'POT5'];
 else if(t.type==='ac')book.ac=['Sine','0 – 12','1 Hz · 12 Vpp · +6 V'];
 else if(t.type==='freq')book.freq=['T14 – T13',fmt(x.freq,2)+' Hz',s.pot6];
 else if(t.type==='ohm')book[t.row]=[t.row,fmt(x.meter.value)+' Ω',s.pot6];
 changed();tell(msg,true);save();paint()
};
function rows(){
 const header={cmp:['H1 · V−','H2 · V+','P13 (V)','P12 (V)','P1 (V)','Ghi chú'],adc:['U7 U6 U5','Vin (V)','Nguồn vào'],wien:['Điểm đo','Giá trị']}[which];
 let ids,make;
 if(which==='cmp'){
  ids=M.pairs.map(v=>v.join('_'));
  for(const k of Object.keys(book))if(!ids.includes(k))ids.push(k);
  make=id=>book[id]||[...id.split('_').map(k=>selector[k]),'—','—','—','']
 }else if(which==='adc'){
  ids=['100','011','010','001','000','ac'];
  make=id=>book[id]||[id==='ac'?'Sine':'—','—',id==='ac'?'T15 – T16':'POT5']
 }else{
  ids=['freq','P4-P5','P5-P6'];make=id=>book[id]?.slice(0,2)||[id==='freq'?'T14 – T13':id,'—']
 }
 return {header,ids,make}
}
function showBook(){
 const {header,ids,make}=rows();
 const table=document.createElement('table');
 const th=table.createTHead().insertRow();for(const name of header){const h=document.createElement('th');h.textContent=name;th.append(h)}
 const b=table.createTBody();
 for(const id of ids){
  const row=b.insertRow();row.dataset.row=id;if(book[id])row.className='complete';
  for(const x of make(id))row.insertCell().textContent=x
 }
 $('records').className='table';$('records').replaceChildren(table);
 const notes={cmp:'Mười cặp gợi ý theo Bảng 5. Có thể chọn cặp khác. P13 là V+, P12 là V−. Khi điện áp vào nằm ngoài vùng làm việc của LM741, mức Out chỉ gợi ý xu hướng. VOLDIV = 12 × R dưới của POT4 / 5100.',
 adc:'Tín hiệu vào chân đảo. I3 nối GND, I4 đến I7 tác động mức thấp. Có 5 trạng thái trên 3 LED. Mô hình dùng ngưỡng danh định, bỏ qua trễ, tải LED và nhiễu ngay ngưỡng.',
 wien:'R14 = R15 = 10 kΩ, C1 = C2 = 10 nF. f₀ = 1/(2πRC). Lúc khởi động, độ lợi phải lớn hơn 3 một chút. Biên độ và mức xén trên màn hình chỉ minh họa, phụ thuộc linh kiện và tải thực.'};
 $('note').textContent=notes[which];
 if(which==='adc'&&refsDone)$('note').textContent='Bảng 6 · Giá trị tính từ ADC-IN-1 đến ADC-IN-4 lần lượt là '+M.refs.map(v=>fmt(v)+' V').join(' · ')+'. '+notes.adc;
 if(which==='wien'&&book['P4-P5']&&book['P5-P6'])$('note').textContent+=' Tỉ số P4–P5 / P5–P6 của bạn ≈ '+fmt(s.pot6/(5000-s.pot6))+'.';
 $('csv').disabled=$('clear').disabled=!Object.keys(book).length&&!(which==='adc'&&refsDone);
}
$('toggleKit').onclick=()=>{photo=!photo;kit();paint()};
$('csv').onclick=()=>{
 const {header,ids,make}=rows();
 const escape=cell=>'"'+String(cell).replace(/^([=+@-])/,"'$1").replace(/"/g,'""')+'"';
 const lines=[['CE124 · Lab 05 · Mô phỏng',names[which]],header,...ids.filter(id=>book[id]).map(make)];
 if(which==='adc'&&refsDone)lines.push([],['Bảng 6 · Lý thuyết','Điện áp tính (V)'],...M.refs.map((v,j)=>['ADC-IN-'+(j+1),fmt(v)]));
 const url=URL.createObjectURL(new Blob(['\ufeff'+lines.map(row=>row.map(escape).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='CE124-lab5-'+which+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
};
$('scheme').onclick=()=>{
 $('crop').innerHTML=`<svg viewBox="${boards[which].crop}" role="img" aria-label="Sơ đồ ${names[which]}"><image href="assets/schema5.png" width="2400" height="1701"/></svg>`;
 $('ref').showModal()
};
$('close').onclick=()=>$('ref').close();
$('clear').onclick=()=>{
 if(confirm('Xóa số liệu của mạch này trên trình duyệt?')){
  book={};
  if(which==='adc'){
   try{progressStore.removeItem(refKey)}catch{}
   $('refCalc').reset();$('refStatus').textContent='';adcRefs()
  }
  save();changed(true)
 }
};
$('restart').onclick=()=>{if(confirm('Tắt nguồn, nhấc dây và lắp lại mạch? Các hàng đã ghi vẫn ở phiếu.'))load()};
$('sheetLink').onclick=e=>{e.preventDefault();$('sheet').scrollIntoView({behavior:'smooth'})};
window.addEventListener('hashchange',load);
window.addEventListener('pageshow',e=>{if(e.persisted)animate()});
window.addEventListener('pagehide',()=>clearInterval(waveTimer));
load()
