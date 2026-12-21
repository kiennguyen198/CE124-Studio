const $=id=>document.getElementById(id), clamp=(x,a,b)=>Math.min(b,Math.max(a,x)), fmt=x=>Number(x.toFixed(5))+'',val=id=>numberInput($(id).value);
let genOff=false,lastSoft=-1,toastId;
function say(t){
 if($('dialog')?.open){$('note').style.display='none';let n=$('alertText');if(!n){n=document.createElement('p');n.id='alertText';n.className='warn';$('dialog').append(n)} n.hidden=false;n.textContent=t;clearTimeout(toastId);toastId=setTimeout(()=>{n.hidden=true},4900);return}
 $('note').textContent=t;$('note').style.display='block';clearTimeout(toastId);toastId=setTimeout(()=>$('note').style.display='none',3400)}
const divs=[.0001,.0002,.0005,.001,.002,.005,.01,.02,.05,.1,.2,.5,1,2,5],times=[1,2.5,5].flatMap(()=>[]);for(let i=-9;i<=1;i++)for(let a of [1,2.5,5])if(a*10**i>=5e-9)times.push(+(a*10**i).toPrecision(5));
function initScope(){scope={on:[true,true,false,false],v:[.5/probeReal[0],1/probeReal[1],1,1],pos:[-1.9,1.7,0,0],coupling:['DC','DC','DC','DC'],probe:probeReal.slice(),inv:[false,false,false,false],time:.005,x:0,tr:0,level:0,slope:1,run:true,m:Array.from({length:5},()=>[0,0]),math:false,op:0};menu='measure';slot=0;ch=0}
const labels=['Frequency','Amplitude','Offset','Phase','Period','HighLevel','LowLevel','Delay'],units=[['μHz','mHz','Hz','kHz','MHz'],['mVpp','Vpp','mVrms','Vrms'],['mVdc','Vdc'],['°'],['ns','μs','ms','s'],['mV','V'],['mV','V'],['ns','μs','ms','s']],factors=[[1e-6,.001,1,1e3,1e6],[.001,1,.002828427,2.828427],[.001,1],[1],[1e-9,1e-6,.001,1],[.001,1],[.001,1],[1e-9,1e-6,.001,1]];
function reading(){let g=G();return [g.f,g.v,g.o,g.p,1/g.f,g.o+g.v/2,g.o-g.v/2,-g.p/360/g.f]}
function setValue(x){lastSoft=-1;let g=G(),a=reading();if(genOff)return say('Bật máy phát trước.');if(!Number.isFinite(x)||([0,1,4].includes(par)&&x<=0))return say('Giá trị không hợp lệ. Kiểm tra dấu và đơn vị.');let z={...g};switch(par){case 0:z.f=x;break;case 1:z.v=x;break;case 2:z.o=x;break;case 3:z.p=x%360;break;case 4:z.f=1/x;break;case 5:z.o=(x+a[6])/2;z.v=x-a[6];break;case 6:z.o=(a[5]+x)/2;z.v=a[5]-x;break;case 7:z.p=-(x*g.f*360)%360}
if(!validChange(z))return;if(!wellFormedSignal(z,true))return say('Vượt giới hạn của bản tập. Giảm biên độ hoặc offset.');Object.assign(g,z);buf='';gm='param';render()}
function load(i){if(genOff)return say('Bật máy phát trước.');if(gens[i].on&&circ.dcGen)return say("Tắt Output trước khi đổi tải của Q2.");let g=gens[i],k=g.hi?.5:2;g.hi=!g.hi;g.v*=k;g.o*=k;buf='';gm='param';render()}
function func(i){lastSoft=-1;buf='';if(i==7){gi=1-gi;gm='param'}else if(i==6)gm='wave';else if(i==3)gm='param';else if(i==4)gm='utility';else if(i==5)gm='store';else return say('Chế độ nâng cao này nằm ngoài các bài thí nghiệm. Dùng Waveforms → Sine.');render()}
function setPar(i){gm='param';par=i;buf='';cursor=0;render()}
function key(n){if(genOff)return;lastSoft=-1;gm='param';if(n=='±')buf=buf.startsWith('-')?buf.slice(1):'-'+buf;else if(buf.length<13&&!(n=='.'&&buf.includes('.')))buf+=n;render()}
function arrow(d){if(buf){if(d<0)buf=buf.slice(0,-1)}else cursor=clamp(cursor-d,-6,7);render()}
function soft(i){if((gm==='wave'||gm==='param'&&i===4&&!buf)&&G().on&&circ.dcGen)return say("Tắt Output trước khi đổi dạng phát DC.");if(buf){if(i==5){buf='';render()}else if(i<units[par].length)setValue(numberInput(buf)*factors[par][i]);return}
if(gm=='wave'){if(i===4){G().w='DC';par=2}else if(i<4){if(Math.abs(G().o)+G().v/2>(G().hi?10:5)+1e-8)return say('Giảm Offset hoặc biên độ trước khi đổi dạng sóng.');G().w=['Sine','Square','Ramp','Pulse'][i]};gm='param'}
else if(gm=='utility'){if(i===0)gm='load';else if(i===1){gens[gi]=gen();gm='param';par=0;cursor=0}else gm='param'}
else if(gm=='load'){if(i<2&&G().hi!=(i==0))load(gi);gm='param'}
else if(gm==='store'){if(i<2)memorySlot(i===0,true);gm='param'}
else if(i<4){let repeated=lastSoft==i&&par==i;lastSoft=repeated?-1:i;return setPar(repeated?i+4:i)}else if(i===4){if(Math.abs(G().o)+G().v/2>(G().hi?10:5)+1e-8)return say('Giảm Offset hoặc biên độ trước khi đổi dạng sóng.');G().w=(G().w=='Sine'?'Harmonic':'Sine');say('Harmonic trong bản tập thêm hài bậc 3 ở mức 10%.')}
render()}
const hz=f=>f>=1e6?fmt(f/1e6)+' MHz':f>=1e3?fmt(f/1e3)+' kHz':fmt(f)+' Hz',sec=x=>x>=1?fmt(x)+' s':x>=.001?fmt(x*1e3)+' ms':x>=1e-6?fmt(x*1e6)+' μs':fmt(x*1e9)+' ns',volt=(x,u='V')=>Math.abs(x)<1&&x?fmt(x*1e3)+' m'+u:fmt(x)+' '+u;
function wave(w,a,duty=50){let b=a-Math.floor(a),s=Math.sin(a*2*Math.PI);return w==='DC'?0:w=='Sine'?s:w=='Ramp'?b*2-1:w=='Harmonic'?s+.1*Math.sin(a*6*Math.PI):b<(w=='Pulse'?.3:duty/100)?1:-1}
const types=['None','Freq','Period','Mean','Pk-Pk','Cyc RMS','Min','Max','Rise Time','Fall Time','Pos Width','Neg Width'];
let frozen=null,data,freezeId,probeReal=[10,10,1,1];
function sig(i){let a=data.a[i],s=scope,q=s.probe[i]/(data.probes||probeReal)[i]*(s.inv[i]?-1:1),bias=s.coupling[i]=='AC'?a.mean:0;if(s.coupling[i]=='GND')q=0;let fn=t=>(a.fn(t)-bias)*q,l=(a.mn-bias)*q,h=(a.mx-bias)*q,mn=Math.min(l,h),mx=Math.max(l,h),pp=mx-mn,v=s.v[i]*s.probe[i],y=z=>4-s.pos[i]-z/v;return {fn,mn,mx,pp,v,y,mean:(a.mean-bias)*q,rms:Math.sqrt(Math.max(0,a.sq-bias*bias))*Math.abs(q),out:y(mx)<0||y(mn)>8}}
function read(i,t){return measureLabel(i,t,data.a[i].f)}
function channel(i){if(menu=='ch'&&ch==i||!scope.on[i])scope.on[i]=!scope.on[i];ch=i;setMenu('ch')}
function setMenu(m){menu=m;render()}
function run(){if(scopeOff)return say('Bật hiện sóng trước.');scope.run=!scope.run;render()}
function single(){scope.run=false;frozen=signals();render();say('Single · Đã giữ một lần thu. Nhấn Run/Stop để chạy tiếp.')}
function half(){let a=sig(scope.tr);scope.level=(a.mx+a.mn)/2;render()}
function trView(){say('Trigger CH'+(scope.tr+1)+' · '+volt(scope.level)+' · '+(scope.slope>0?'sườn lên':'sườn xuống'));setMenu('trigger')}
function force(){scope.run=true;half();say('Mô phỏng bắt lại tín hiệu ở giữa biên độ.')}
function autoSet(){
 if(scopeOff)return say('Bật hiện sóng trước khi dùng Auto Set.');
 const s=scope;s.run=true;data=signals();
 const live=[0,1].filter(i=>data.a[i].mx-data.a[i].mn>1e-8);
 const connected=i=>portOn[i]&&(testing?i===0:!!(ends[2*i+2]&&ends[2*i+3]));
 const visible=[0,1].filter(i=>live.includes(i)||connected(i));
 s.normal=false;
 if(!live.length)say('Chưa có tín hiệu thay đổi. Kiểm tra Output, dây và offset.');
 if(!visible.length)return render();
 s.normal=false;s.math=s.math&&!!task().math;s.x=0;s.tr=live[0]??visible[0];s.slope=1;
 if(live.length)s.time=times.find(x=>x*data.f>=.22)||50;
 // Leave a connected DC trace visible when an amplifier has hit a rail.
 for(let i=0;i<4;i++){
  s.on[i]=visible.includes(i);if(!s.on[i])continue;
  s.coupling[i]='DC';
  const a=sig(i),single=visible.length===1;
  const scale=a.pp>1e-8?a.pp/(single?5:3):Math.max(.5,Math.abs(a.mean)/5);
  s.v[i]=divs.find(d=>d*s.probe[i]>=scale)||5;
  s.pos[i]=(single?0:i?1.95:-1.95)-(a.mx+a.mn)/2/(s.v[i]*s.probe[i])
 }
 menu='auto';half()
}
function toggleProbe(i){
 probeReal[i]=probeReal[i]===10?1:10;
 const matched=scope.probe[i]===probeReal[i];
 render();say('Đầu dò CH'+(i+1)+' ở ×'+probeReal[i]+(matched?'. Đã khớp hệ số trên máy.':'. Máy đang để ×'+scope.probe[i]+'. Chọn CH'+(i+1)+' → Probe để chỉnh.'))
}
function tek(i){if(scopeOff)return say('Bật hiện sóng trước.');if(i==0)autoSet();else if(i==2)setMenu('measure');else if(i==4)help();else if(i==9){frozen=null;initScope();scope.on[1]=false;render()}else if(i==1)setMenu('save');else if(i==8)setMenu('display');else say('Phím này nằm ngoài bài này. Dùng Measure để đọc Pk-Pk.')}
function side(i){let s=scope,m=s.m[slot];
if(menu=='measure'){slot=i;menu='edit'}
else if(menu=='edit'){if(i==0)m[0]=(m[0]+1)%4;else if(i==1)m[1]=(m[1]+1)%types.length;else if(i==4)menu='measure'}
else if(menu=='ch'){if(i==0)s.coupling[ch]=cycle(['DC','AC','GND'],s.coupling[ch],1);if(i==3)s.probe[ch]=cycle([1,10,100,1000],s.probe[ch],1);if(i==4)s.inv[ch]=!s.inv[ch];if(i==1||i==2)say('Bản tập dùng băng thông đầy đủ và nấc Coarse.')}
else if(menu=='trigger'){if(i==1)s.tr=(s.tr+1)%4;if(i==2)s.slope*=-1;if(i==3)s.normal=!s.normal}
else if(menu=='display'){if(i==0)s.dots=!s.dots;else if(i==4)s.grid=!s.grid}
else if(menu=='math'&&i==0)s.op=(s.op+1)%3;
else if(menu=='save'&&i==4)save();
else if(menu=='auto'&&i==1)s.time=times.find(x=>x*data.f>=.1)||50;
else if(menu=='auto'&&i==0)autoSet();
else if(menu=='horiz'&&i==0)s.x=0;
render()}
function cycle(a,x,n){return a[((a.indexOf(x)+n)%a.length+a.length)%a.length]}
function adjust(id,d){let dial=null;if(dial){dial.dataset.turn=Number(dial.dataset.turn||0)+d*15;dial.style.transform='rotate('+dial.dataset.turn+'deg)'}let s=scope,i=Number(id.slice(-1)),step=(a,x,n)=>a[clamp(a.indexOf(x)+n,0,a.length-1)];if(id==='dial'?genOff:scopeOff)return say('Bật máy trước khi chỉnh.');if(id=='dial'){if(buf)return say('Chọn đơn vị hoặc Cancel trước khi xoay.');return setValue(reading()[par]+d*10**cursor)}
if(id.startsWith('pos'))s.pos[i]=clamp(s.pos[i]+.1*d,-100,100);
if(id[0]=='v')s.v[i]=step(divs,s.v[i],-d);
if(id=='time')s.time=step(times,s.time,-d);
if(id=='x')s.x+=d*.1*s.time;if(id=='level')s.level+=d*.1*sig(s.tr).v;
if(id=='multi'){if(menu=='edit')s.m[slot][1]=(s.m[slot][1]+1200+d)%types.length;else return say('Chọn Measure → một ô để xoay qua các kiểu đo.')}
render()}
function drawScope(){
let s=scope;if(s.run||!frozen)frozen=signals();data=frozen;
let m=s.m[slot],src=s.tr,at=sig(src),trig=s.on[src]&&at.pp>0&&s.level>=at.mn&&s.level<=at.mx;
let options=menu=='measure'?s.m.map(([i,t])=>'<span style="color:'+colors[i]+'">CH'+(i+1)+'<br>'+types[t]+'<br>'+read(i,t)+'</span>'):
({edit:['Source<br>CH'+(m[0]+1),'Type<br>'+types[m[1]],'Value<br>'+read(...m),'','Back'],ch:['Coupling<br>'+s.coupling[ch],'BW Limit<br>Off','Volts/Div<br>Coarse','Probe<br>'+s.probe[ch]+'X','Invert<br>'+(s.inv[ch]?'On':'Off')],auto:['Multi Cycle','Single Cycle','CH1 Pk-Pk<br>'+read(0,4),'CH2 Pk-Pk<br>'+read(1,4),''],trigger:['Type<br>Edge','Source<br>CH'+(src+1),'Slope<br>'+(s.slope>0?'Rising':'Falling'),'Mode<br>'+(s.normal?'Normal':'Auto'),'Coupling<br>DC'],math:['Operation<br>'+['−','+','×'][s.op],'CH1','CH2','',''],horiz:['Main<br>Zero','','','Sec/Div<br>'+sec(s.time),''],save:['Save<br>Image','','','','Save PNG'],display:['Type<br>'+(s.dots?'Dots':'Vectors'),'','','','Grid<br>'+(s.grid?'Off':'On')]})[menu];
saveMenu(options);
let c=$('trace').getContext('2d',{willReadFrequently:true});c.setTransform(2,0,0,2,0,0);c.fillStyle='#0e1c38';c.fillRect(0,0,292,290);c.font='bold 12px Arial';const text=(x,y,v,col='#ecf3ff')=>{c.fillStyle=col;c.fillText(v,x,y)},line=(x,y,u,v,col)=>{c.strokeStyle=col;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()};
text(5,15,'Tek');text(53,15,!s.run?'■ Stop':trig?'T Trig’d':s.normal?'Ready':'Auto',s.run?'#70f9bc':'#ffa496');text(145,15,'M Pos: '+(s.x<0?'−':'')+sec(Math.abs(s.x)));let x0=19,y0=26,W=260,H=216;
c.lineWidth=.75;c.setLineDash([1,3]);if(!s.grid){for(let i=0;i<11;i++)line(x0+i*26,y0,x0+i*26,y0+H,i==5?'#eee':'#a8b0bf');for(let i=0;i<9;i++)line(x0,y0+i*27,x0+W,y0+i*27,i==4?'#eee':'#a8b0bf')}c.setLineDash([]);c.strokeStyle='#8493ab';c.strokeRect(x0,y0,W,H);
let phase=0;if(trig){let prev=at.fn(0);for(let j=1;j<=1500;j++){let n=at.fn(j/1500);if((prev-s.level)*s.slope<=0&&(n-s.level)*s.slope>=0&&n!=prev){phase=(j-1+(s.level-prev)/(n-prev))/1500;break}prev=n}}
text(clamp(x0+W/2+s.x/s.time*26-6,10,271),27,'▼','#ffb65b');text(278,clamp(y0+at.y(s.level)*27+4,33,244),'◀',colors[src]);
let a0=sig(0),a1=sig(1),mathFn=calcMath(a0,a1,s.op);for(let i=0;i<5;i++){if(i==4?!s.math:!s.on[i])continue;let a=i<4?sig(i):a0,col=i==4?'#ff9478':colors[i];text(1,clamp(y0+a.y(0)*27+4,31,244),(i==4?'M':(i+1))+'▸',col);if(!trig&&s.normal)continue;
c.save();c.beginPath();c.rect(x0,y0,W,H);c.clip();c.beginPath();c.strokeStyle=c.fillStyle=col;c.lineWidth=1.55;c.shadowBlur=3;c.shadowColor=col;
for(let j=0;j<=1040;j++){let t=phase+((j/1040-.5)*10*s.time-s.x)*data.f,v=i<4?a.fn(t):mathFn(t),x=x0+j/4,y=y0+a.y(v)*27;if(s.dots)c.fillRect(x,y,1,1);else c.lineTo(x,y)}c.stroke();c.restore()}
c.font='bold 11px Arial';for(let i=0;i<4;i++)if(s.on[i])text(3+i%2*88,i<2?258:274,'CH'+(i+1)+(s.inv[i]?'↓':'')+' '+volt(sig(i).v)+(s.coupling[i]==='AC'?'~':s.coupling[i]==='GND'?' ⏚':''),colors[i]);text(181,258,'M '+sec(s.time));text(181,273,'CH'+(src+1)+(s.slope>0?' ↗ ':' ↘ ')+volt(s.level),colors[src]);text(182,287,trig?hz(data.a[src].f):'—');
}
