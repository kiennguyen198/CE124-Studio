// 12 V single supply. HiZ specifies the generator open-circuit level.
// Compact low-frequency model fitted to the TI LM358 in this lab.
// Linearised swing limits include the feedback load. They are not chip ratings.
const rs5=50,ri5=1000,vos5=.00198;
function stage5(k,r,rs=rs5){
 const inv=k===1,sum=ri5+rs,load=inv?r:ri5+r;
 const slope=inv?-r/sum:1+r/ri5;
 const bias=vos5*(inv?1-slope:slope);
 // Over the available loads Vhigh is close to 10.754 V less 24.9 Ω × Iout.
 const ceiling=10.754/(1+24.9/load);
 // Lower swing depends on sourced current. For Y = b + a*I, solve the
 // load line I = (Y - E) / R on each of four segments (mA breakpoints).
 function lower(R,e){
  const current=(b,a)=>(b-e)/(R-a);
  let i=R>165?current(.589,165):Infinity;
  if(i<=.00076)return .589+165*i;
  i=current(.661,70);
  if(i<=.00144)return .661+70*i;
  i=current(.68784,51.5);
  if(i<=.008)return .68784+51.5*i;
  return .45824+80.2*current(.45824,80.2);
 }
 const floor=lower(load,inv?vos5:0);
 function point(e){
  const ideal=slope*e+bias;
  const limit=ideal<floor&&inv?lower(sum+r,Math.min(0,e)):floor;
  const vo=clamp(ideal,limit,ceiling);
  // KCL still applies at saturation, where a virtual ground cannot be assumed.
  const current=inv?(e-vo)/(sum+r):0;
  return {vi:e-rs*current,vo,minus:inv?e-sum*current:vo*ri5/(ri5+r),ideal};
 }
 function span(v,offset){
  const center=slope*offset+bias,peak=Math.abs(slope)*v/2;
  const lo=center-peak,hi=center+peak;
  // TI SLOA277B §2.4: the limit applies at the op-amp input pin, not
  // at the generator. There is no defined transfer curve below this limit.
  const least=offset-v/2;
  const undefinedInput=(inv?point(least).minus:least)<-.3;
  return {lo,hi,undefinedInput,clip:lo<=floor||hi>=ceiling||undefinedInput};
 }
 return {point,span,floor,ceiling,slope,bias};
}
function offsetRange5(t){
 const {floor,ceiling,slope,bias}=stage5(t.k,t.r);
 const m=Math.abs(slope);
 return [(floor-bias)/m+t.v/2,Math.min(10-t.v/2,(ceiling-bias)/m-t.v/2)];
}
function lineModel5(v,r,k){
 if(k!==1)return '';
 return 'Máy phát có 50 Ω nối tiếp Ri = 1 kΩ. Khi chưa xén, CH1 tại KIT ≈ '+fmt(v*ri5/(ri5+rs5))+' Vpp, CH2 ≈ '+fmt(v*r/(ri5+rs5))+' Vpp. Đọc lại cả hai kênh.';
}
function beyondModel5(k){
 return 'Chân '+(k===1?'(−)':'(+)')+' của LM358 có thể xuống dưới −0,3 V. Dạng sóng chỉ minh họa, không dùng để tính A. '+(k===1?'Giảm độ lớn offset âm.':'Tăng offset dương.');
}
