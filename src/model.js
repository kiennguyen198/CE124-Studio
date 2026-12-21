// All public interfaces use V, Ω, s, Hz. Currents stored as mA unless marked µA.
// Reduced circuit models with explicit LTspice traces for nonlinear CE2.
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
   for(let [k,r] of Rvalues.entries())if(changePair(a,b,1+2*k,2+2*k))return sampleR[k];
   if(changePair(a,b,13,14))return pot;
   if(changePair(a,b,14,15))return 10000-pot;
   if(changePair(a,b,13,15))return 10000;
  }
  if(type==='cap')for(let [k,u] of Cvalues.entries())if(changePair(a,b,16+k*2,17+k*2))return sampleC[k];
  if(type==='dio')return ({'23/22':.581,'25/24':.716,'32/33':.672,'32/34':.710,'36/35':.684,'37/35':.723,'28/27':.555,'30/31':.555})[a+'/'+b]??null;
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
// D2. Three low-current anchors use (5.131 V − VD) / R on KIT 03.
// Interpolate VD against log(I). Use the 1N4728A nominal test point
// for the upper segment. Values outside the three readings are estimates.
const d2Knee=[
 [(5.131-2.387)/8150,2.387],
 [(5.131-2.586)/4062,2.586],
 [(5.131-3.003)/1072,3.003],
 [.076,3.3]
];
function d2Drop(i){
 if(i<=0)return 0;
 const k=i<d2Knee[1][0]?0:i<d2Knee[2][0]?1:2;
 const [il,vl]=d2Knee[k],[ih,vh]=d2Knee[k+1];
 return Math.max(0,vl+(vh-vl)*Math.log(i/il)/Math.log(ih/il));
}
function dModel(c,supply,pot) {
 let R=c.fixed+pot;
 // Reverse Zeners are rated at Izt (49 or 76 mA), not at 5 mA.
 // D1 is one sample, not a universal 5.1 V clamp. Fit Vref, k and Rs at
 // 107, 1094.3 and 6950 Ω; use 49 mA only to normalize the logarithm.
 // D3 is a Shockley fit at 118.4 and 8080 Ω, with 51 mΩ series resistance.
 // See Doi-chieu-CE124.md for the separate validation points.
 const drop=i=>{
  if(c.index===1)return d2Drop(i);
  if(c.index===0){
   if(i<=0)return 0;
   const [vref,iz,knee,rs]=[5.2608,.049,.00618,2.311];
   return Math.max(0,vref+knee*Math.log(i/iz)+rs*(i-iz));
  }
  if(c.index===2)return 1.03035*.025865*Math.log1p(i/.695e-6)+i*.051;
  return Math.max(0,c.drop+.067*Math.log(Math.max(i,1e-13)/.005));
 };
 let id=supply?bisect(i=>i*R+drop(i)-supply,0,supply/R):0,vd=supply-R*id;
 let node={[c.nt[0]]:supply,[c.nt[1]]:vd,[c.nt[2]]:0};
 return {node,row:{'R (Ω)':R,'V (V)':supply,'VD (V)':vd,'ID (mA)':id*1e3},id:id*1e3};
}
function rectOut(v,full,sourceR=0) {
 let input=full?Math.abs(v):Math.max(0,v);
 if(!input)return 0;
 // 1N4001 conduction at 27 °C, 100 Ω load. Recovery transients are omitted.
 let n=full?2:1,lo=0,hi=input;
 for(let k=0;k<23;k++) {
  let x=(lo+hi)/2,drop=1.984*.025865*Math.log1p(x/(100*14.11e-9))+.03389*x/100;
  if(x*(1+sourceR/100)+n*drop>input)hi=x;else lo=x;
 }
 return (hi+lo)/2;
}
// For Tables 2.5–2.6 the requested Vpp is at the KIT. A HiZ source has
// 50 Ω series resistance. The negative half of a single diode is unloaded.
function rectVinPP(setting,full){
 return setting-(full?1:.5)*rectOut(setting/2,full,50);
}
function generatorVpp(c,t){
 if(!t.rect)return t.pp;
 let lo=t.pp,hi=20;
 for(let i=0;i<20;i++){
  const x=(lo+hi)/2;
  if(rectVinPP(x,c.full)<t.pp)lo=x;else hi=x;
 }
 return +((lo+hi)/2).toFixed(3);
}
// Solve two complex KCL equations with the base held at 1 V. Include the
// actual shunt of the emitter network, source resistor and coupling caps.
// Junction derivatives come from the same DC model, including reverse bias.
function bjtSmall(c,omega,rt,rc,re,be,bc,is,thermal,early,ikf) {
 const add=([a,b],[x,y])=>[a+x,b+y],sub=([a,b],[x,y])=>[a-x,b-y];
 const mul=([a,b],[x,y])=>[a*x-b*y,a*y+b*x];
 const div=([a,b],[x,y])=>[(a*x+b*y)/(x*x+y*y),(b*x-a*y)/(x*x+y*y)];
 const inv=z=>div([1,0],z),mag=z=>Math.hypot(...z),angle=z=>Math.atan2(z[1],z[0]);
 const ce2=c.id==='ce2',cc=c.id==='cc',un=ce2?470:0,rs=50+(ce2?560:0);
 const fw=is*Math.expm1(be/thermal),rev=is*Math.expm1(bc/thermal);
 const a=(fw+is)/thermal,r=(rev+is)/thermal,root=Math.sqrt(1+4*fw/ikf),q=(1+root)/2;
 const scale=(1-bc/early)/q;
 const abe=[a/c.beta,omega*(25e-12+20e-9*a)],abc=[r/3.377,omega*(1e-12+450e-9*r)];
 const cbe=[a*scale*(1-(fw-rev)/(q*ikf*root)),0],cbc=[-r*scale-(fw-rev)/(q*early)-r/3.377,-abc[1]];
 const ebe=add(abe,cbe),ebc=add(abc,cbc);
 const zL=[c.rl,-1/(omega*10e-6)],yl=inv(zL),zs=[rs,-1/(omega*(cc?1:10)*1e-6)];
 const ye=cc?add([1/re,0],yl):inv(add([un,0],inv([1/(re-un),omega*(ce2?100:10)*1e-6])));
 const yc=cc?[0,0]:add([1/rc,0],yl);
 const m=add(ye,ebe),p=add(ebe,ebc),n=sub(yc,cbc),u=sub([0,0],add(cbe,cbc));
 const det=add(mul(m,n),mul(cbe,ebc));
 const ve=cc?div(p,m):div(sub(mul(p,n),mul(ebc,u)),det);
 const vc=cc?[0,0]:div(add(mul(m,u),mul(cbe,p)),det);
 const yin=add(mul(abe,sub([1,0],ve)),mul(abc,sub([1,0],vc)));
 const zi=inv(add([1/rt,0],yin)),vi=div(zi,add(zi,zs)),vo=mul(cc?ve:vc,div([c.rl,0],zL));
 const sign=vo[0]<0?-1:1;
 const pin=sub([1,0],div([50,0],add(zi,zs))),vE=mul(vi,ve),vC=mul(vi,vc);
 const probes=[pin,vC,vE].map(x=>[mag(x),angle(x)/(2*Math.PI)]);
 return {probes,vinRatio:mag(vi),vinPhase:angle(vi),av:mag(vo)*sign,phase:angle(mul(vo,[sign,0])),rin:mag(zi),baseR:1/mag(yin)};
}
function transistor(c,s,pot,f) {
 // DC load lines with the forward/reverse junctions of the HDTH 2SC1815.
 // Units here: A, V, ohms. BF is the transport parameter, not measured IC/IB.
 const vt=s*c.rb/(c.rt+c.rb),rt=parR(c.rt,c.rb),re=c.re,rc=c.rc+(c.pot?pot:0);
 const is=2.04e-15,thermal=.025865,early=6,ikf=.020;
 let ib=0,ic=0,vb=0,ve=0,vc=0;
 function solveBE(be){
  const forward=is*Math.expm1(be/thermal);
  const charge=(1+Math.sqrt(1+4*forward/ikf))/2;
  function solveBC(bc){
   const reverse=is*Math.expm1(bc/thermal);
   ib=forward/c.beta+reverse/3.377;
   ic=(forward-reverse)*(1-bc/early)/charge-reverse/3.377;
   vb=vt-rt*ib;vc=s-rc*ic;ve=(ic+ib)*re;
   return bc-vb+vc;
  }
  solveBC(bisect(solveBC,-s,.91,40));
  return be+ve-vb;
 }
 if(s)solveBE(bisect(solveBE,0,.9,37));
 const ie=ib+ic,region=ic<1e-7?'Ngắt':vc<vb?'Bão hòa':'Tích cực';
 const cc=c.id==='cc',ce2=c.id==='ce2',r_e=ie?.02585/ie:1e9;
 // Small-signal equivalent. Split bypass network is 470 + (470 || C6).
 const omega=2*Math.PI*f, rbyp=ce2?470:re, wc=omega*rbyp*(ce2?100:10)*1e-6;
 let ex=cc?r_e+parR(re,c.rl):r_e+(ce2?470:0)+rbyp/(1+wc*wc);
 const {av,phase,vinRatio,vinPhase,rin,baseR,probes}=bjtSmall(c,omega,rt,rc,re,vb-ve,vb-vc,is,thermal,early,ikf);
 const beta=ib>0?Math.max(1,ic/ib):c.beta,base=cc?ve:vc;
 const ro=ic>0?(early+Math.max(0,vc-vb))/ic*(1+(ex-r_e)/r_e):1e12;
 const Rout=cc?parR(re,r_e+rt/(beta+1)):parR(rc,ro);
 let node={};
 for(const n of c.ground)node[n]=0;
 for(let [i,[,a,b]] of c.links.entries())node[a]=node[b]=[vb,vc,ve][i];
 node[c.circuit[0]]=node[c.circuit[4]]=0;
 node[c.circuit[2]]=vb;
 return {node,supply:s,pot,probes,currents:[ib*1e3,ic*1e3,ie*1e3],av,phase,vinRatio,vinPhase,rin,Rout,base,
  low:cc?Math.max(0,ve*(1-c.rl/re)):Math.min(vc,ve+.2),high:cc?Math.max(0,s-.2):s,region,
  row:{'VB (V)':vb,'VC (V)':vc,'VE (V)':ve,'VCE (V)':vc-ve,'VBE (V)':vb-ve,'IB (µA)':ib*1e6,'IC (mA)':ic*1e3,'IE (mA)':ie*1e3,'β DC':ib?ic/ib:0,'re (Ω)':ie?r_e:0,'Rin(base) (Ω)':baseR,'Zin (Ω)':rin,'Zout (Ω)':Rout,'Av nhỏ':av,'Ai ≈':av*rin/c.rl,'Vùng':region}};
}
// Q2 weak-inversion fit uses VGS in V and ID in mA inferred from the
// measured 1 kΩ drain load. Keep the externally driven and divider devices separate.
// The triode branch tapers continuously to zero current at zero drain voltage.
const jPinch=.419,jK=8.25,gateMax=.511;
const surveyVoltage=v=>Math.max(0,v-Math.min(.01,v*.1));
function mosTransfer(c,vg){
 const ref=c.dcGen?2.99:2.805,end=c.dcGen?3.55:3.47;
 const slope=c.dcGen?9.44:vg<ref?2.93:7.9;
 // A quadratic continuation above the knee prevents overflow and a
 // non-monotone ID plateau from hard clipping the transfer function.
 const over=Math.max(0,vg-end),factor=1+over*slope/2;
 const sat=vg<=0?0:.07*Math.exp(slope*(Math.min(vg,end)-ref))*factor*factor;
 return {sat,knee:.11+over*.25,slope:slope/factor};
}
function fetCurrent(c,s,gate){
 if(!s)return 0;
 if(c.id!=='jfet'){
  const {sat,knee}=mosTransfer(c,gate),r=c.rd/1000;
  if(s-sat*r>=knee)return sat;
  // Solve the load line analytically with ID = Isat * (2x − x²), x = VDS/knee.
  const a=sat*r,b=2*a+knee;
  const x=2*s/(b+Math.sqrt(Math.max(0,b*b-4*a*s)));
  return (s-knee*x)/r;
 }
 const fn=i=>{
  const vds=Math.max(0,s-i*(c.rd+c.rs)*.001);
  const u=Math.max(0,Math.min(gateMax,gate-c.rs*i*.001)+jPinch);
  return jK*(vds>=u?u*u:vds*(2*u-vds));
 };
 return bisect(i=>fn(i)-i,0,s*1000/(c.rd+c.rs),38);
}
function fetModel(c,s,pot,f,dcV=0) {
 const j=c.id==='jfet',gate=c.dcGen?dcV:s*pot/(1e6+pot);
 let id=fetCurrent(c,s,gate),vs=id*c.rs/1000,vd=s-id*c.rd/1000,vds=vd-vs;
 let vg=j?Math.min(gate,vs+gateMax):gate,vgs=vg-vs;
 const {sat,knee,slope}=mosTransfer(c,vgs);
 const over=j?vgs+jPinch:knee;
 const region=!s||id<.0098?'Ngắt':vds>=over?'Bão hòa':'Ohmic';
 const gm=j?2*jK*Math.max(0,Math.min(vds,over))*.001:id*slope*.001;
 const ro=vds>=over?1e6:1000/(2*(j?jK:sat/(knee*knee))*Math.max(1e-6,over-vds));
 let w=2*Math.PI*f, bypass=w*.00001*c.rs, h=gm*c.rs;
 let av=-gm*parR(parR(c.rd,c.rl||1e9),ro)*Math.hypot(1,bypass)/Math.hypot(1+h,bypass);
 const node={[c.D]:vd,[c.G]:vg,[c.S]:vs,[c.top]:s,[c.links[0][1]]:s};
 for(let n of c.ground)node[n]=0;
 if(!c.dcGen) {
  node[c.circuit[0]]=node[c.circuit[4]]=0;
  node[j?10:16]=node[j?20:19]=vg;node[j?25:23]=0;
 }
 return {node,supply:s,currents:[id],av,phase:Math.atan(bypass)-Math.atan(bypass/(1+h)),vinPhase:0,vinRatio:1,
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
// Interpolate the last steady cycles from the local LTspice runs. The
// inverting small-signal approximation is unreliable in deep saturation.
// Index 0 = voltage at B (T11), 1 = voltage AFTER the output cap (T12).
function ce2Cycle(b,g){
 if(typeof ce2Grid==='undefined'||!ce2Grid[b.supply]||g.w!=='Sine'||Math.abs(g.f-1e4)>10||!g.hi)return null;
 const points=ce2Grid[b.supply],j=bound(Math.floor(b.pot/400),0,points.length-2),w=bound(b.pot/400-j,0,1);
 const pick=g.v<.1?0:1;
 if(Math.abs(g.v-(pick ? .2 : .02))>(pick ? .0002 : .00002))return null;
 const a=points[j][pick],z=points[j+1][pick];
 return [0,1].map(k=>t=>{
  const n=a[k].length,at=((t+g.p/360)%1+1)%1*n,i=Math.floor(at)%n,frac=at-Math.floor(at),next=(i+1)%n;
  const lerp=(u,v,x)=>u+(v-u)*x;
  return lerp(lerp(a[k][i],a[k][next],frac),lerp(z[k][i],z[k][next],frac),w)*1e-6;
 });
}
function getSpectrum(c,b,g,drv,hasPower) {
 const v=g.v*(g.hi?1:2),o=g.o*(g.hi?1:2);
 const amp=g.w==='DC'?0:v*.5;
 const input=t=>drv?o+amp*wave(g.w,t+g.p/360,g.duty):0;
 let trace={},clip=false,notes='',out=zeroFn,outF=g.f;
 if(c.lab===2&&c.circuit){
  // The generator's HiZ setting specifies open-circuit Vpp. It still
  // has 50 Ω in series, even when the negative half cycle is unloaded.
  const raw=t=>rectOut(input(t),c.full,50);
  const vin=t=>{const v=input(t);return v-Math.sign(v)*raw(t)*.5};
  trace[c.circuit[0]]=trace[c.circuit[2]]=vin;
  out=raw;
  if(c.full){
   trace[18]=t=>(vin(t)+raw(t))*.5;trace[17]=t=>(vin(t)-raw(t))*.5;
   if(Math.abs(o)<1e-6&&g.w==='Sine')outF*=2;
  }else trace[22]=raw;
  notes=(c.full?'Hai nửa chu kỳ cùng chiều trên tải.':'Diode chặn nửa chu kỳ âm.')+' HiZ · có 50 Ω nối tiếp, Vin lấy ở KIT.';
 } else if(c.circuit&&!c.dcGen) {
  const cIn=c.circuit[0],cOut=c.circuit[4],baseIn=c.circuit[2];
  trace[cIn]=input;
  let small=t=>drv&&hasPower?amp*b.vinRatio*wave(g.w,t+g.p/360+b.vinPhase/(Math.PI*2),g.duty):0;
  if(cIn!==baseIn)trace[baseIn]=t=>(b.node[baseIn]||0)+small(t);
  if(c.lab===4)trace[c.id==='jfet'?10:16]=t=>b.vg+small(t);
  let instantaneous=t=>{
   if(!hasPower)return 0;
   if(!drv)return b.base;
   if(c.id==='mos'){
    let x=fetCurrent(c,b.supply,b.vg+small(t));
    return b.base+(b.supply-c.rd*x*.001-b.base)*c.rl/(c.rd+c.rl);
   }
   if(c.lab===3&&b.region==='Ngắt')return b.base;
   if(c.id==='jfet'){
    // C5 holds source nearly fixed at 10 kHz. Use the nonlinear channel
    // instead of extrapolating a tangent through the ohmic transition.
    const vs=b.node[c.S],u=Math.max(0,Math.min(gateMax,b.vg-vs+small(t))+jPinch);
    const r=parR(c.rd,c.rl)/1000,open=b.base-vs+b.currents[0]*r;
    const sat=jK*u*u,lin=open-r*sat;
    if(lin>=u)return vs+lin;
    const bq=1+2*r*jK*u;
    return vs+2*open/(bq+Math.sqrt(Math.max(0,bq*bq-4*r*jK*open)));
   }
   let val=b.base+b.av*small(t+b.phase/(2*Math.PI));
   return bound(val,b.low,b.high);
  };
  let st=stats(instantaneous,g.f);
  // Output coupling capacitors remove the DC component even for an asymmetric waveform.
  out=t=>instantaneous(t)-st.mean;
  if(drv&&hasPower){
   clip=c.id==='jfet'?st.mn-b.node[c.S]<=b.vg-b.node[c.S]+amp+jPinch||b.vg-b.node[c.S]+amp>=gateMax:c.id==='mos'?b.vg-amp<=FETs.threshold||b.vg+amp>=FETs.plateau:st.mn<=b.low+.0001||st.mx>=b.high-.0001;
   notes=clip?'Dạng sóng bị giới hạn hoặc ngắt một phần. Xem lại điểm tĩnh và biên độ.':b.av>=0?'Sóng ra cùng chiều với sóng vào.':'Sóng ra đảo chiều so với sóng vào.';
  }
  const spice=drv&&hasPower&&c.id==='ce2'&&ce2Cycle(b,g);
  if(spice){
   trace[baseIn]=spice[0];out=spice[1];
   const swing=stats(out,g.f,192);
   clip=b.region==='Bão hòa'||Math.abs(swing.mx+swing.mn)>.08*swing.pp;
   notes='Nội suy LTspice · CE2, '+b.supply+' V, 10 kHz. '+(clip?'Điểm tĩnh sát hoặc trong vùng bão hòa. Ghi tỉ số Vpp và kiểm tra hình sóng.':'So sánh Vin tại điểm đo với mức đặt của máy phát.');
  }
  trace[cOut]=out;
  if(c.lab===3&&drv&&hasPower){
   const ac=i=>t=>b.probes[i][0]*amp*wave(g.w,t+g.p/360+b.probes[i][1],g.duty);
   const pin=ac(0),vc=ac(1),ve=ac(2);
   trace[cIn]=t=>o+pin(t);
   if(spice){
    // At 10 kHz the drop across C4 is negligible beside R6 = 560 Ω.
    const dc=stats(spice[0],g.f,192).mean;
    trace[cIn]=t=>o+(560*(input(t)-o)+50*(spice[0](t)-dc))/610;
   }
   for(const [i,[,x,y]] of c.links.entries()){
    const base=b.node[x];
    trace[x]=trace[y]=i===0?trace[baseIn]:i===1?
     (spice?t=>base+out(t):t=>bound(base+vc(t),0,b.supply)):
     t=>bound(base+ve(t),0,b.supply);
   }
  }
  if(c.lab===4&&drv&&hasPower){
   trace[c.G]=trace[c.id==='jfet'?10:16];
   trace[c.D]=t=>instantaneous(t);
  }
 }
 for(let [i,x] of Object.entries(b.node))if(!trace[i])trace[i]=()=>x;
 for(let n of c.ground)trace[n]=zeroFn;
 return {trace,clip,notes,input,out,outF};
}

