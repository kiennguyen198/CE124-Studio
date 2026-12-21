// All public interfaces use V, Ω, s, Hz. Currents stored as mA unless marked µA.
// Reduced educational models. No imported simulation traces or submitted measurements.
const bound=(x,a,b)=>Math.max(a,Math.min(x,b)), parR=(a,b)=>a*b/(a+b), smaller=(a,b)=>Math.abs(a-b)<1e-7;
const changePair=(a,b,x,y)=>x===a&&y===b?1:x===b&&y===a?-1:0;
function bisect(fn,lo,hi,reps=38) {
 const start=fn(lo);
 if(Math.abs(start)<1e-12)return lo;
 for(let i=0;i<reps;i++){let mid=(lo+hi)*.5;if(fn(mid)*start>0)lo=mid;else hi=mid}
 return (hi+lo)*.5;
}
function testPassive(lab,id,a,b,type,pot,c) {
 if(!a||!b)return null;
 if(a===b)return 0;
 if(lab===1) {
  if(type==='ohm'){
   for(let [k,r] of Rvalues.entries())if(changePair(a,b,1+2*k,2+2*k))return r;
   if(changePair(a,b,13,14))return pot;
   if(changePair(a,b,14,15))return 10000-pot;
   if(changePair(a,b,13,15))return 10000;
  }
  if(type==='cap')for(let [k,u] of Cvalues.entries())if(changePair(a,b,16+k*2,17+k*2))return u;
  if(type==='dio')return ({'23/22':.618,'25/24':.711,'32/33':.672,'32/34':.694,'36/35':.684,'37/35':.702,'28/27':.555,'30/31':.573})[a+'/'+b]??null;
 }
 if(lab===2) {
  if(type==='ohm'){
   if(c.index!=null&&changePair(a,b,c.nt[0],c.nt[1]))return c.fixed+pot;
   if(c.ground.includes(a)&&c.ground.includes(b))return 0;
   if(changePair(a,b,17,18)||a===22&&c.ground.includes(b)||b===22&&c.ground.includes(a))return 100;
  }
  if(type==='dio')return ({'3/2':.7,'6/5':.71,'8/9':.31,'11/12':1.91,'19/22':.65,'21/22':.65})[a+'/'+b]??null;
 }
 return null;
}
function dModel(c,supply,pot) {
 let R=c.fixed+pot;
 const drop=i=>c.index<2?Math.max(0,c.drop+.085*Math.log(Math.max(i,.001)/.005)):Math.max(0,c.drop+(c.index===2?.037:.067)*Math.log(Math.max(i,1e-13)/.005));
 let id=supply?bisect(i=>i*R+drop(i)-supply,0,supply/R):0,vd=supply-R*id;
 let node={[c.nt[0]]:supply,[c.nt[1]]:vd,[c.nt[2]]:0};
 return {node,row:{'R (Ω)':R,'V (V)':supply,'VD (V)':vd,'ID (mA)':id*1e3},id:id*1e3};
}
function rectOut(v,full) {
 let input=full?Math.abs(v):Math.max(0,v);
 if(!input)return 0;
 // 100 Ω load. Iterative logarithmic diode approximation near the knee.
 let n=full?2:1,lo=0,hi=input;
 for(let k=0;k<23;k++) {
  let x=(lo+hi)/2,drop=.048*Math.log1p(x/1.55e-6);
  if(x+n*drop>input)hi=x;else lo=x;
 }
 return (hi+lo)/2;
}
function transistor(c,s,pot,f) {
 // Thévenin bias; in saturation solve with VCE fixed and both junctions forward.
 let vt=s*c.rb/(c.rt+c.rb),rt=parR(c.rt,c.rb),re=c.re,rc=c.rc+(c.pot?pot:0);
 let ib=Math.max((vt-.68)/(rt+(c.beta+1)*re),0),ic=c.beta*ib,ie=ic+ib;
 let ve=ie*re, vc=s-ic*rc, vb=ib?ve+.68:vt, region=ib?'Tích cực':'Ngắt';
 if(ib&&rc>0&&vc-ve<.2) {
  ve=((vt-.75)/rt+(s-.2)/rc)/(1/re+1/rt+1/rc);
  vb=ve+.75;vc=ve+.2;ib=Math.max(0,(vt-vb)/rt);ic=Math.max(0,(s-vc)/rc);ie=ic+ib;region='Bão hòa';
 }
 const cc=c.id==='cc',ce2=c.id==='ce2',r_e=ie?.02585/ie:1e9;
 // Small-signal equivalent. Split bypass network is 470 + (470 || C6).
 const omega=2*Math.PI*f, rbyp=ce2?470:re, wc=omega*rbyp*(ce2?100:10)*1e-6;
 let ex=cc?r_e+parR(re,c.rl):r_e+(ce2?470:0)+rbyp/(1+wc*wc),ey=cc?0:-rbyp*wc/(1+wc*wc);
 let mag=Math.hypot(ex,ey),rin=parR(rt,(c.beta+1)*mag);
 let rs=ce2?560:0,xc=1/(omega*(cc?1:10)*1e-6),vinRatio=rin/Math.hypot(rs+rin,xc),vinPhase=Math.atan2(xc,rs+rin);
 let Rout=cc?parR(re,r_e+rs/(c.beta+1)):rc;
 let coupling=1/(omega*(Rout+c.rl)*10e-6);
 let av=(cc?parR(re,c.rl):-parR(rc,c.rl)*c.beta/(c.beta+1))/mag/Math.hypot(1,coupling);
 let phase=Math.atan2(-ey,ex)+Math.atan(coupling),base=cc?ve:vc;
 let node={};
 for(const n of c.ground)node[n]=0;
 for(let [i,[,a,b]] of c.links.entries())node[a]=node[b]=[vb,vc,ve][i];
 node[c.circuit[0]]=node[c.circuit[4]]=0;
 node[c.circuit[2]]=vb;
 return {node,currents:[ib*1e3,ic*1e3,ie*1e3],av,phase,vinRatio,vinPhase,rin,Rout,base,
  low:cc?0:ve+.2,high:cc?Math.max(0,s-.2):s,region,
  row:{'VB (V)':vb,'VC (V)':vc,'VE (V)':ve,'VCE (V)':vc-ve,'VBE (V)':vb-ve,'IB (µA)':ib*1e6,'IC (mA)':ic*1e3,'IE (mA)':ie*1e3,'β DC':ib?ic/ib:0,'re (Ω)':ie?r_e:0,'Rin(base) (Ω)':(c.beta+1)*mag,'Zin (Ω)':rin,'Zout (Ω)':Rout,'Av nhỏ':av,'Ai ≈':av*rin/c.rl,'Vùng':region}};
}
function fetCurrent(c,s,gate) {
 const j=c.id==='jfet',threshold=j?-1.5:FETs.threshold,K=j?.72:FETs.k;
 // MOS saturation ID = K*overdrive², linear branch meets the square law continuously.
 // JFET depletion approximation with a bounded forward gate potential.
 const fn=i=>{
  let vds=Math.max(0,s-i*(c.rd+c.rs)*.001);
  let vgs=j?Math.min(.48,gate-c.rs*i*.001):gate;
  let u=Math.max(vgs-threshold,0);
  return K*(vds>=u?u*u:vds*(2*u-vds));
 };
 if(!s||!fn(0))return 0;
 return bisect(i=>fn(i)-i,0,s*1000/(c.rd+c.rs),29);
}
function fetModel(c,s,pot,f,dcV=0) {
 const j=c.id==='jfet',gate=c.dcGen?dcV:s*pot/(1e6+pot);
 let id=fetCurrent(c,s,gate),vs=id*c.rs/1000,vd=s-id*c.rd/1000,vds=vd-vs;
 let vg=j?Math.min(gate,vs+.48):gate,vgs=vg-vs;
 let over=vgs-(j?-1.5:FETs.threshold),region=over<=0||!s?'Ngắt':vds>=over?'Bão hòa':'Ohmic';
 let gm=2*(j?.72:FETs.k)*Math.max(0,Math.min(vds,over))*.001;
 let ro=vds>=over?1e6:1000/(2*(j?.72:FETs.k)*Math.max(1e-6,over-vds));
 let w=2*Math.PI*f, bypass=w*.00001*c.rs, h=gm*c.rs;
 let av=-gm*parR(parR(c.rd,c.rl||1e9),ro)*Math.hypot(1,bypass)/Math.hypot(1+h,bypass);
 const node={[c.D]:vd,[c.G]:vg,[c.S]:vs,[c.top]:s,[c.links[0][1]]:s};
 for(let n of c.ground)node[n]=0;
 if(!c.dcGen) {
  node[c.circuit[0]]=node[c.circuit[4]]=0;
  node[j?10:16]=node[j?20:19]=vg;node[j?25:23]=0;
 }
 return {node,currents:[id],av,phase:Math.atan(bypass)-Math.atan(bypass/(1+h)),vinPhase:0,vinRatio:1,
  region,base:vd,low:vs,high:s,vg,
  row:{'VGS (V)':vgs,'VDS (V)':vds,'VRD (V)':s-vd,'ID (mA)':id,'Vùng':region}};
}
function network(c,supply,pot,f=1e4,gate=0) {
 if(c.lab===3)return transistor(c,supply,pot,f);
 if(c.lab===4)return fetModel(c,supply,pot,f,gate);
 if(c.lab===2&&c.index!=null)return dModel(c,supply,pot);
 return {node:{},row:{}};
}
function qTargets(c) {
 if(c.id==='mos'){
  const {threshold:t,plateau:m}=FETs;
  return [0,t,(t+m)/2,m,m+1].map(value=>({value,pot:Math.round(value*1e6/(12-value))}));
 }
 let at=p=>fetModel(c,12,p,1e4).row['VDS (V)'],max=at(0),min=at(1e6),delta=max-min;
 return [min,delta*.25,delta*.5,delta*.75,delta].map((value,i)=>({value,pot:i?Math.round(bisect(p=>at(p)-value,0,1e6)):1e6}));
}
for(const c of book)if(['mos','jfet'].includes(c.id)){
 c.q=qTargets(c);
 for(let u of c.units)for(let t of u.steps)if(t.point){const tg=c.q['ABCDE'.indexOf(t.point)];t.pot=tg.pot;t.target=tg.value}
}
const zeroFn=()=>0,meanOf=A=>A.reduce((t,a)=>t+a,0)/A.length;
function stats(fn,f,n=512) {
 let mn=Infinity,mx=-Infinity,sum=0,sq=0;
 for(let k=0;k<n;k++){let a=fn(k/n);mn=Math.min(mn,a);mx=Math.max(mx,a);sum+=a;sq+=a*a}
 return {fn,mn,mx,mean:sum/n,sq:sq/n,f,pp:mx-mn};
}
function getSpectrum(c,b,g,drv,hasPower) {
 const v=g.v*(g.hi?1:2),o=g.o*(g.hi?1:2);
 const amp=g.w==='DC'?0:v*.5;
 const input=t=>drv?o+amp*wave(g.w,t+g.p/360,g.duty):0;
 let trace={},clip=false,notes='',out=zeroFn,outF=g.f;
 if(c.lab===2&&c.circuit){
  trace[c.circuit[0]]=trace[c.circuit[2]]=input;
  const raw=t=>rectOut(input(t),c.full);
  out=raw;
  if(c.full){
   trace[18]=t=>(input(t)+raw(t))*.5;trace[17]=t=>(input(t)-raw(t))*.5;
   if(Math.abs(o)<1e-6&&g.w==='Sine')outF*=2;
  }else trace[22]=raw;
  notes=c.full?'Hai nửa chu kỳ cùng chiều trên tải.':'Diode chặn nửa chu kỳ âm.';
 } else if(c.circuit&&!c.dcGen) {
  const cIn=c.circuit[0],cOut=c.circuit[4],baseIn=c.circuit[2];
  trace[cIn]=input;
  let small=t=>drv&&hasPower?amp*b.vinRatio*wave(g.w,t+g.p/360+b.vinPhase/(Math.PI*2),g.duty):0;
  if(cIn!==baseIn)trace[baseIn]=t=>(b.node[baseIn]||0)+small(t);
  if(c.lab===4)trace[c.id==='jfet'?10:16]=t=>b.vg+small(t);
  let instantaneous=t=>{
   if(!hasPower)return 0;
   if(c.id==='mos'){
    let x=fetCurrent(c,12,b.vg+small(t));
    return b.base+(12-c.rd*x*.001-b.base)*c.rl/(c.rd+c.rl);
   }
   let val=b.base+b.av*small(t+b.phase/(2*Math.PI));
   return bound(val,b.low,b.high);
  };
  let st=stats(instantaneous,g.f);
  // Output coupling capacitors remove the DC component even for an asymmetric waveform.
  out=t=>instantaneous(t)-st.mean;
  if(drv&&hasPower){
   clip=c.id==='mos'?b.vg-amp<=FETs.threshold||b.vg+amp>=FETs.threshold+Math.sqrt(12/FETs.k):st.mn<=b.low+.0001||st.mx>=b.high-.0001;
   notes=clip?'Dạng sóng bị giới hạn hoặc ngắt một phần. Xem lại điểm tĩnh và biên độ.':b.av>=0?'Sóng ra cùng chiều với sóng vào.':'Sóng ra đảo chiều so với sóng vào.';
  }
  trace[cOut]=out;
 }
 for(let [i,x] of Object.entries(b.node))if(!trace[i])trace[i]=()=>x;
 for(let n of c.ground)trace[n]=zeroFn;
 return {trace,clip,notes,input,out,outF};
}

