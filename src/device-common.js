// Shared by both instrument panels. SI units inside, localized decimals on entry.
function numberInput(value) {
 const s=String(value??'').trim().replace(/^[−–]/,'-');
 if(!/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?$/i.test(s))return NaN;
 const n=Number(s.replace(',','.'));
 return Number.isFinite(n)?n:NaN;
}
function wellFormedSignal(g,allowDC){
 return !!g&&[g.f,g.o,g.v,g.p].every(Number.isFinite)&&g.f>=1e-6&&g.f<=2e8&&g.v>0&&
  typeof g.hi==='boolean'&&typeof g.on==='boolean'&&
  (['Sine','Harmonic','Pulse','Ramp','Square'].includes(g.w)||allowDC&&g.w==='DC')&&
  Math.abs(g.o)+(g.w==='DC'?0:g.v/2)<=(g.hi?10:5)+1e-8&&
  (!allowDC||Number.isFinite(g.duty)&&g.duty>0&&g.duty<100);
}
const listOf=(a,n,p)=>Array.isArray(a)&&a.length===n&&a.every(p);
const logical=x=>typeof x==='boolean';
const boolList=(a,n)=>listOf(a,n,logical);
const indexOfSize=(x,n)=>Number.isInteger(x)&&x>=0&&x<n;
const probeSet=a=>listOf(a,4,x=>x===1||x===10);
function scopeConfig(s){
 return s&&boolList(s.on,4)&&boolList(s.inv,4)&&logical(s.math)&&logical(s.run)&&
  listOf(s.v,4,x=>Number.isFinite(x)&&x>0&&x<=5)&&listOf(s.pos,4,Number.isFinite)&&
  listOf(s.coupling,4,x=>['DC','AC','GND'].includes(x))&&
  listOf(s.probe,4,x=>[1,10,100,1000].includes(x))&&
  listOf(s.m,5,m=>Array.isArray(m)&&m.length===2&&indexOfSize(m[0],4)&&indexOfSize(m[1],types.length))&&
  indexOfSize(s.op,3)&&indexOfSize(s.tr,4)&&[1,-1].includes(s.slope)&&
  [s.x,s.level,s.time].every(Number.isFinite)&&s.time>0&&s.time<=50;
}
function memorySlot(saveIt,allowDC){
 const name='ce124.studio.v1.gen'+(allowDC?'14':'5');
 try{
  if(saveIt){
   localStorage.setItem(name,JSON.stringify({...G(),on:false}));
   say('Đã lưu cài đặt CH'+(gi+1)+'.');return;
  }
  const item=localStorage.getItem(name)||localStorage.getItem('ce124sig');
  if(!item)return say('Chưa có cấu hình đã lưu.');
  const saved=JSON.parse(item);
  if(allowDC&&saved&&saved.duty==null)saved.duty=50;
  if(!wellFormedSignal(saved,allowDC))throw Error();
  gens[gi]={...saved,p:saved.p%360,on:false};
  par=saved.w==='DC'?2:0;cursor=0;buf='';
  say('Đã nạp cấu hình. Output đang tắt.');
 }catch{say('Chưa thể '+(saveIt?'lưu':'đọc')+' cấu hình. Bạn vẫn có thể chỉnh máy trực tiếp.')}
}
// Measured times are interpolated between crossings in the simulated trace.
// Never report fixed sine-wave widths for a rectified, clipped or pulsed signal.
function waveTime(a,baseHz,signalHz,type){
 if(!(a.pp>1e-10&&baseHz>0&&signalHz>0))return null;
 const n=1536,period=baseHz/signalHz,falls=type===9||type===11;
 const first=type<10?(falls?.9:.1):.5,last=type<10?1-first:.5;
 let prev=(a.fn(0)-a.mn)/a.pp,start=-1;
 for(let i=1;i<=2*n;i++){
  let value=(a.fn(period*i/n)-a.mn)/a.pp;
  const cross=(threshold,down)=>down?prev>threshold&&value<=threshold:prev<threshold&&value>=threshold;
  const t=threshold=>(i-1+(threshold-prev)/(value-prev))/(n*signalHz);
  if(start<0&&cross(first,falls))start=t(first);
  if(start>=0&&cross(last,type<10?falls:!falls))return t(last)-start;
  prev=value;
 }
 return null;
}
function measureLabel(i,type,signalHz) {
 if(!type)return '';
 const a=sig(i),f=signalHz||data.f;
 if(scopeOff||!hasTrace()||!scope.on[i]||a.out||f*scope.time*10<1-1e-9||f*scope.time>100||
    (a.pp<1e-10&&[1,2,8,9,10,11].includes(type)))return '?';
 if(type===1)return hz(f);
 if(type===2)return sec(1/f);
 if(type>=8){const dt=waveTime(a,data.f,f,type);return dt==null?'?':sec(dt)}
 const x=[a.mean,a.pp,a.rms,a.mn,a.mx][type-3];
 return volt(Number(x.toPrecision(4)));
}
function calcMath(a,b,op){
 if(op===2)return t=>a.fn(t)*b.fn(t);
 if(op===1)return t=>a.fn(t)+b.fn(t);
 return t=>a.fn(t)-b.fn(t);
}
function outputAllowed(g){
 if(genOff)return 'Bật máy phát trước.';
 if(g===G()&&buf)return 'Xác nhận số đang nhập bằng phím đơn vị hoặc bấm Cancel.';
 return '';
}

// A stopped acquisition depends on the signal and the physical probe at the
// moment of capture. The live generator and KIT may have changed since then.
const savedFrames=new WeakMap();
function saveFrame(frame){
 if(!frame||!frame.a)return;
 const previous=savedFrames.get(frame);
 if(previous)return previous;
 const channels=frame.a.map(a=>({
  f:a.f??frame.f,mn:a.mn,mx:a.mx,mean:a.mean,sq:a.sq,
  samples:a.mn===a.mx?[a.mn]:Array.from({length:1024},(_,i)=>a.fn(i/1024))
 }));
 const saved={f:frame.f,clip:!!frame.clip,invalidPin:frame.invalidPin||0,probes:frame.probes||probeReal.slice(),channels};
 savedFrames.set(frame,saved);
 return saved
}
function readFrame(saved){
 const freq=f=>Number.isFinite(f)&&f>0&&f<=4e8;
 const valid=x=>Number.isFinite(x)&&Math.abs(x)<=1e6;
 if(!saved||!freq(saved.f)||!probeSet(saved.probes)||!logical(saved.clip)||
  !listOf(saved.channels,4,c=>c&&freq(c.f)&&[c.mn,c.mx,c.mean,c.sq].every(valid)&&c.mn<=c.mx&&c.sq>=0&&
   (listOf(c.samples,1,valid)||listOf(c.samples,1024,valid))))return null;
 const a=saved.channels.map(({f,mn,mx,mean,sq,samples})=>{
  const n=samples.length;
  const fn=t=>{
   if(n===1)return samples[0];
   const x=(t-Math.floor(t))*n,i=Math.floor(x)%n;
   return samples[i]+(samples[(i+1)%n]-samples[i])*(x-Math.floor(x))
  };
  return {fn,mn,mx,mean,sq,f,pp:mx-mn}
 });
 const frame={a,f:saved.f,clip:saved.clip,invalidPin:[1,2].includes(saved.invalidPin)?saved.invalidPin:0,probes:saved.probes};
 savedFrames.set(frame,saved);
 return frame
}
