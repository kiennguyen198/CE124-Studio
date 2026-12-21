// KIT 0019, Rev 1.1. The nominal circuit, instrument readings and exercise
// acceptance are separate so a missing supply cannot produce a valid result.
const ports={
 cmp:{J2:'±12 V',J3:'5 V',J4:'3,3 V'},
 adc:{J5:'12 V',J6:'5 V'},
 wien:{J7:'±12 V'}
};
const pairs=[['5','3.3'],['5','0'],['5','D'],['3.3','5'],['3.3','3.3'],['3.3','D'],['0','5'],['0','3.3'],['D','3.3'],['D','0']];
const pins={cmp:{P12:'V−',P13:'V+',P1:'OUT',P2:'GND'},adc:{P3:'POT5',P7:'GND',T15:'IN',T16:'GND'},wien:{P4:'Đầu trên',P5:'Con chạy',P6:'Đầu dưới',T14:'OUT',T13:'GND'}};
const freq=1/(2*Math.PI*10000*10e-9);
const refs=[9.6,7.2,4.8,2.4];
function initial(kind){
 if(!Object.hasOwn(ports,kind))throw Error('No circuit');
 return {kind,sockets:{},power:{},hd:{HD1:true,HD6:true,HD2:true,HD3:true,HD4:true,HD5:true},
  h1:'0',h2:'0',h3:'GND',pot3:2650,pot4:1950,pot5:400,pot6:2900,mode:'OFF',
  trimDone:false,measured:{},lead:{},frequency:60,vpp:1,offset:0,output:false,probe:10,scopeFactor:10,hold:false,phase:0};
}
const live=(s,j)=>Boolean(s.power[j]&&s.sockets[j]);
const powered=s=>Object.values(s.power).some(Boolean);
const hasBridge=s=>s.hd.HD3&&s.hd.HD4&&s.hd.HD5;
const isolated=s=>!s.hd.HD3&&!s.hd.HD4&&!s.hd.HD5;
function required(s){
 if(s.kind!=='cmp')return Object.keys(ports[s.kind]);
 const selector=[s.h1,s.h2];
 return ['J2',...(selector.includes('5')?['J3']:[]),...(selector.includes('3.3')?['J4']:[])];
}
function missing(s){
 const j=required(s).find(k=>!live(s,k));
 return j?(s.sockets[j]?'Bật nhánh ':'Nối giắc ')+j+' ('+ports[s.kind][j]+').':'';
}
function comparator(s){
 const pick=v=>v==='0'?0:v==='D'?(live(s,'J2')?12*s.pot4/5100:null):live(s,v==='5'?'J3':'J4')?+v:null;
 const plus=pick(s.h2),minus=pick(s.h1),dual=s.h3==='−12 V';
 const trim=s.hd.HD1&&s.hd.HD6;
 // Teaching approximation. Small input offset and finite output swing;
 // no promise of LM741 performance near its input common mode limits.
 const error=trim?(s.pot3-2500)*0.000004:0.001;
 const diff=plus==null||minus==null?null:plus-minus+error;
 const tie=diff!==null&&Math.abs(diff)<=0.002;
 const edge=diff!==null&&(!dual&&Math.min(plus,minus)<3||Math.max(plus,minus)>9);
 const out=!live(s,'J2')||diff===null?null:
  tie&&!dual?null:Math.max(dual?-10:1.5,Math.min(10,100000*diff));
 return {dual,trim,edge,tie,plus,minus,out,values:{P1:out,P2:0,P12:minus,P13:plus}};
}
function adc(s,phase=s.phase){
 const analog=live(s,'J5'),digital=live(s,'J6');
 const pot=analog?12*s.pot5/5000:null;
 const applied=s.output&&s.lead.gen==='T15'&&s.lead.ret==='T16';
 const vin=s.hd.HD2?pot:applied?s.offset+s.vpp/2*Math.sin(2*Math.PI*phase):null;
 const valid=analog&&digital&&vin!=null&&vin>=-1e-9&&vin<=12+1e-9;
 const near=vin!=null&&refs.some(v=>Math.abs(vin-v)<0.01);
 // I3 always low. OP4→I4 … OP1→I7, highest active-low input wins.
 const op=refs.map(r=>vin==null||!analog?null:Number(vin<r));
 const i=valid?op.indexOf(0):-1;
 const code=valid?(i<0?4:i).toString(2).padStart(3,'0'):null;
 return {analog,digital,vin,near,op,code,values:{T15:vin,T16:0,P3:pot,P7:0}};
}
function wien(s){
 const rf=s.pot6,rg=5000-rf,ratio=rf/rg;
 const ready=live(s,'J7')&&hasBridge(s);
 // Bend the growing sine into saturation. This illustrates the condition
 // for start-up, not a prediction of the output amplitude of a given chip.
 const peak=ratio<=2||!ready?0:Math.min(40,3+(ratio-2)*60);
 const status=!ready?'off':!peak?'low':peak>10?'clip':'sine';
 const wave=u=>Math.max(-11,Math.min(10,peak*Math.sin(2*Math.PI*u)));
 return {rf,rg,ratio,ready,status,peak,wave,freq,values:{T13:0,T14:ready?(wave(.25)+wave(.75))/2:null}};
}
function meter(s,x){
 const {red,black}=s.lead;
 if(s.mode==='OFF')return {msg:'OFF'};
 if(s.mode==='Ω'&&(powered(s)||s.output))return {msg:'Ngắt nguồn'};
 if(!red||!black)return {msg:s.mode==='Ω'?'OL':'—'};
 if(s.mode==='Ω'){
  if(s.kind!=='wien'||!isolated(s))return {msg:'Cách ly POT'};
  const k=[red,black].sort().join('-');
  const r={'P4-P5':x.rf,'P5-P6':x.rg,'P4-P6':5000}[k];
  return r==null?{msg:'OL'}:{value:r,unit:'Ω',key:k};
 }
 if(red===black)return {value:0,unit:'V'};
 const a=x.values[red],b=x.values[black];
 if(a==null||b==null)return {msg:x.tie&&[red,black].includes('P1')?'Bất định':'—'};
 // For 1 Hz input, sample voltage. The scope, not the DMM, is used for Vpp.
 return {value:a-b,unit:'V'};
}
function scope(s,x){
 const adcMode=s.kind==='adc',l=s.lead;
 const linked=adcMode?l.tip==='T15'&&['T16','P7'].includes(l.gnd):l.tip==='T14'&&l.gnd==='T13';
 if(!linked||!(adcMode?x.vin!=null:x.ready))return null;
 const k=s.scopeFactor/s.probe;
 const f=adcMode?(s.hd.HD2?0:s.frequency):x.peak?freq:0;
 const fn=adcMode?(s.hd.HD2?()=>x.vin*k:t=>k*(s.offset+s.vpp/2*Math.sin(2*Math.PI*t))):t=>x.wave(t)*k;
 return {f,fn,pk:fn(.25)-fn(.75),match:k===1};
}
function measure(s){
 const x=s.kind==='cmp'?comparator(s):s.kind==='adc'?adc(s):wien(s);
 return {...x,meter:meter(s,x),scope:s.kind==='cmp'?null:scope(s,x)};
}
function outputError(s){
 if(s.hd.HD2)return 'Tháo HD2 để tách POT5 khỏi máy phát.';
 if(s.lead.gen!=='T15'||s.lead.ret!=='T16')return 'Máy phát cần Đỏ → T15 và Đen → T16.';
 if(s.vpp<=0||s.frequency<=0||s.offset-s.vpp/2<0||s.offset+s.vpp/2>12)return 'Chọn sóng sin nằm trong 0–12 V.';
 return missing(s);
}
module.exports={ports,pairs,pins,refs,initial,required,live,powered,missing,isolated,hasBridge,measure,outputError,adc,wien,comparator,freq};
