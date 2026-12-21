// Independent electrical & measurement invariants, using the same model as the built page.
const A=require('node:assert/strict'),fs=require('node:fs'),{start}=require('./start.cjs');
const read=n=>fs.readFileSync('src/'+n+'.js','utf8');
let M=Function(read('catalog')+'\n'+read('model')+'\n'+read('device-common')+'\nreturn {book,network,rectOut,stats,calcMath,waveTime,numberInput,readFrame,wellFormedSignal}')();
let sum=0,points=0;
const close=(x,y,d=1e-6)=>{A.ok(Number.isFinite(x)&&Math.abs(x-y)<d,[x,y].join(' != '));sum++};
for(let c of M.book)for(let supply of [0,5,12]){
 let steps=c.dcGen||c.limit?100:1;
 for(let j=0;j<=steps;j++){
  const pot=(c.limit||0)*j/steps;
  let m=M.network(c,supply,pot,10000,7*j/steps),r=m.row;
  if(c.index!=null&&c.lab===2){
   close(r['VD (V)']+r['ID (mA)']*r['R (Ω)']/1000,supply);A.ok(r['VD (V)']>=0)
  }
  if(c.lab===3){
   const [ib,ic,ie]=m.currents;
   close(ib+ic,ie);close(ie*c.re/1000,r['VE (V)']);
   close(r['VE (V)']+r['VCE (V)']+ic*(c.rc+(c.pot?pot:0))/1000,supply);
   close(r['VB (V)']-r['VE (V)'],r['VBE (V)']);close((supply-r['VB (V)'])/c.rt,r['VB (V)']/c.rb+ib/1000);
   if(supply&&m.region==='Tích cực'){
    const vbe=r['VBE (V)'],vbc=r['VB (V)']-r['VC (V)'];
    close(ib/1000,2.04e-15*(Math.expm1(vbe/.025865)/c.beta+Math.expm1(vbc/.025865)/3.377),1e-9);
   }
  }
  if(c.lab===4){
   close(r['ID (mA)']*(c.rd+c.rs)/1000+r['VDS (V)'],supply);
   close(r['VGS (V)'],m.node[c.G]-m.node[c.S]);A.ok(r['VDS (V)']>=-1e-6&&r['VDS (V)']<=supply+.00001)
  }
  points++
 }
}
for(let f of [60,200,500,1000,10000]){
 const a=M.stats(t=>-2+Math.cos(2*Math.PI*t),f),b=M.stats(t=>3-3*Math.cos(2*Math.PI*t),f);
 close(a.mean,-2);close(a.sq,4.5);close(a.pp,2);close(b.pp,6);
 close(M.stats(M.calcMath(a,b,0),f).pp,8);
 close(M.stats(M.calcMath(a,b,1),f).pp,4);
 close(M.stats(M.calcMath(a,b,2),f).mean,-7.5);
 const rise=Math.asin(.8)/Math.PI;
 for(let i of [8,9,10,11])close(M.waveTime(a,f,f,i)*f,i>=10?.5:rise,.000005);
 const double=M.stats(t=>Math.abs(Math.sin(t*2*Math.PI)),f);
 close(M.waveTime(double,f,f*2,10)*f,1/3,.000005);
 const pulse=M.stats(t=>t%1<.3?1:-1,f);
 close(M.waveTime(pulse,f,f,10)*f,.3,.001);close(M.waveTime(pulse,f,f,11)*f,.7,.001);
 A.equal(M.waveTime(M.stats(()=>7,f),f,f,10),null)
}
for(const [a,b] of [['−0,5',-.5],[' 0.002 ',.002],['.1',.1],['2,5e-3',.0025],['+1',1]])close(M.numberInput(a),b);
for(const x of ['NaN','11 V','2.1.1','--1','0xFF',null,'',' ','1e9999','-','2,3,4','+Infinity'])A.ok(Number.isNaN(M.numberInput(x)));
console.log('Electrical checks',points,'operating points,',sum,'numeric identities and conversions');
(async()=>{
 const {page:p,browser,go,errors}=await start(1080,720);
 try{
 for(let lab of [3,5]){
  await go((lab===3?'ban.html?lab=3&':'lab5.html?')+'flat=1&still');await p.waitForFunction(()=>window.ready3);
  const r=await p.evaluate(lab=>{
   const api=(window.labQA||window.lab),Q=api.instrument,get=Q.get;
   let n=0,valid=0,skipped=0;
   const ok=(a,x)=>{if(!a)throw Error(lab+' '+x);n++};
   const near=(a,b,d=.000002)=>ok(Math.abs(a-b)<d,a+' != '+b);
   Q.setup();const first={...get().gens[0]};Q.memory(true);
   Q.generator({f:77});Q.memory(false);Q.render();near(get().gens[0].f,first.f);ok(!get().gens[0].on,'memory on');
   const slot='ce124.studio.v1.gen'+(lab===3?'14':'5');
   localStorage.setItem(slot,'{bad');Q.memory(false);near(get().gens[0].f,first.f);
   localStorage.setItem(slot,JSON.stringify({...first,v:-9}));Q.memory(false);near(get().gens[0].v,first.v);
   Q.setup();Q.single();let prev=Q.inspect();Q.output();Q.generator({f:87});
   ok(!Q.inspect().run&&Q.inspect().f===prev.f,'single acquisition');
   Q.run();ok(Q.inspect().run&&Q.inspect().f===87,'run');
   Q.setup();Q.setScope({level:1000,normal:true});ok(Q.values(4).every(x=>x==='?'),'trigger');
   Q.autoSet();ok(!Q.values(4).includes('?'),'auto trigger');
   Q.setScope({coupling:['GND','DC','DC','DC'],pos:[0,0,0,0]});ok(parseFloat(Q.values(4)[0])===0,'GND must be flat');
   Q.setScope({coupling:['AC','DC','DC','DC']});Q.autoSet();
   Q.vmSet(0);Q.vmMode(5);ok(!get().hold,'off VOM');
   if(lab===5){
    for(let k of [1,2])for(let rf of [100,500,1000,2000,3000,4000,5100])for(let [v,f] of [[.01,1],[.1,10000],[.6,1000],[1,60],[1.5,100],[2,500],[3,200],[6,1]]){
     let a=k===1?-rf/1000:1+rf/1000;const mult=k===1?-rf/1050:a,bias=.00198*(k===1?1-mult:a),rl=k===1?rf:rf+1000,ceiling=10.754/(1+24.9/rl);
     // Sweep the independent low-side load line in 10 µV increments.
     const floor=(()=>{for(let u=58000;u<300000;u++){
      const y=u/100000,i=1000*(y-(k===1?.00198:0))/rl;
      const lo=i<.76?.589+.165*i:i<1.44?.661+.07*i:i<8?.68784+.0515*i:.45824+.0802*i;
      if(y>=lo)return y
     }return Infinity})();
     const eligible=Math.min(10-v/2,(ceiling-bias)/Math.abs(mult)-v/2)-(floor-bias)/Math.abs(mult)-v/2>.0001;
     ok(Q.feasible5({k,r:rf,v,f})===eligible,'custom task range');
     if(!eligible){skipped++;continue}
     Q.setup(k,rf,v,f);const t=get(),g=t.gens[0],note=JSON.stringify({k,rf,v,f,g,reading:t.reading,tasks:t.measured});
     ok(!t.clip,'unexpected clipping '+note);ok(t.measured.slice(0,6).every(Boolean),'unreachable '+note);
     const [[imin,imax],[omin,omax]]=t.reading;
     const vin=k===1?v*1000/1050:v,dc=k===1?(g.o*1000+.00198*50)/1050:g.o;
     near(imax-imin,vin);near(omax-omin,Math.abs(a*vin));near(imin,dc-vin/2);near(imax,dc+vin/2);
     near(omax,mult*g.o+bias+Math.abs(vin*a)/2);near(omin,mult*g.o+bias-Math.abs(vin*a)/2);
     for(const [x,y] of Q.inspect().values)near(a*x+.00198*(k===1?1-a:a),y);
     valid++
    }
    Q.setup(1,3000,1,60);Q.generator({o:0});ok(get().clip,'lower clipping');ok(Math.abs(get().reading[1][0]-.614)<.001,'clipped near ground');
    Q.generator({o:-4});ok(get().clip,'upper clipping');near(get().reading[1][1],10.754/(1+24.9/3000));ok(Q.values(4).slice(0,2).every(x=>x==='?'),'outside differential limits');
    Q.generator({o:-1});ok(!get().clip,'restore linear region');
    Q.setScope({coupling:['AC','AC','DC','DC'],pos:[0,0,0,0]});
    ok(Q.values(3).every(x=>Math.abs(parseFloat(x))<1e-5),'DC removed '+Q.values(3));
    Q.setScope({coupling:['DC','DC','DC','DC'],pos:[0,0,0,0],v:[.5,.5,1,1]});
    const m=Q.values(3);ok(/mV$/.test(m[0]),'read mV '+m[0]);near(parseFloat(m[0])/1000,-1000/1050,.002);near(parseFloat(m[1]),3000/1050+.00198*(1+3000/1050),.006)
   }
   return {lab,verified:n,linear:valid,tooLarge:skipped}
  },lab);
  console.log(r)
 }
 A.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

