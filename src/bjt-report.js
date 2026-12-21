// Only values written down in the three basic exercises enter this summary.
// Never read the live solver, measurements made on different POTs or exam data.
function bjtReport(c,records){
 const rows=[];
 for(const ps of [12,5]){
  const match=new Map();
  for(const [u,unit] of c.units.slice(0,3).entries()){
   for(const [i,t] of unit.steps.entries()){
    if(t.ps!==ps)continue;
    const r=records[c.id+'-'+u+'-'+(t.slot??i)];
    if(!r||r['Nguồn (V)']!==ps)continue;
    const pot=c.pot?r['POT (Ω)']:0;
    if(!Number.isInteger(pot)||pot<0||pot>(c.limit||0))continue;
    const m=match.get(pot)||{};
    if(t.type==='ac'){
     if(!near(r['f (Hz)'],t.f,.001)||!Number.isFinite(r['Vin (Vpp)'])||!Number.isFinite(r['Vout (Vpp)']))continue;
     m.ac=r;
    }else{
     const name=t.name.split(' · ')[0];
     if(r['Đại lượng']!==name||r['Đơn vị']!==t.u||!Number.isFinite(r['Số đo mô phỏng']))continue;
     m[name]=r['Số đo mô phỏng'];
    }
    match.set(pot,m);
   }
  }
  for(const [pot,m] of match){
   const {IB,IC,IE,VB,VE,VC,VCE,ac}=m;
   const f=(v,d=4)=>Number.isFinite(v)?roundN(v,d):'—';
   const re=IE>0?25.85/IE:NaN;
   const cc=c.id==='cc',emitter=cc?parR(c.re,c.rl):c.id==='ce2'?470:0;
   const rgen=parR(50,parR(c.rt,c.rb));
   const linear=IE>0&&[VC,VB].every(Number.isFinite)&&VC>VB;
   const av=ac?.['Giới hạn']==='Có'?'Xén':f(ac?.['Av có dấu']);
   const zin=parR(parR(c.rt,c.rb),c.beta*(re+emitter));
   rows.push({'VCC (V)':ps,...c.pot?{'POT1 (Ω)':pot}:{},
    'IB (µA)':f(IB),'IC (mA)':f(IC),'IE (mA)':f(IE),
    'VE (V)':f(VE),'VB (V)':f(VB),'VC (V)':f(VC),'VCE đo (V)':f(VCE),
    'VC − VE (V)':f(VC-VE),'IE − IC − IB (µA)':f(1000*(IE-IC)-IB,3),
    'β DC = IC/IB':f(IB>0?1000*IC/IB:NaN,2),
    'r′e ước tính (Ω)':linear?f(re,3):'—',
    'Rin(base) ước tính (Ω)':linear?f(c.beta*(re+emitter),2):'—',
    'Rout ước tính (Ω)':linear?f(cc?parR(c.re,re+rgen/c.beta):c.rc+pot,2):'—',
    'Vin (Vpp)':f(ac?.['Vin (Vpp)'],6),'Vout (Vpp)':f(ac?.['Vout (Vpp)'],6),'Av đo':av,
    ...cc?{'Zin tại ngõ vào (Ω)':linear?f(zin,2):'—',
      'Ai ước tính':linear&&Number.isFinite(av)?f(ac['Av có dấu']*zin/c.rl,3):'—'}:{}});
  }
 }
 return rows;
}
function bjtPanel(){
 const data=bjtReport(circ,record);
 if(!data.length)return '';
 const keys=Object.keys(data[0]),start=circ.pot?2:1,split=keys.indexOf('r′e ước tính (Ω)');
 const group=(name,columns)=>dataTable(columns.map(k=>{
  const row={[name]:k};
  for(const point of data){
   const col=point['VCC (V)']+' V'+(circ.pot?' · '+point['POT1 (Ω)']+' Ω':'');
   row[col]=point[k];
  }
  return row;
 }));
 const panels='<div class="dcac">'+group('Phân cực DC',keys.slice(start,split))+group('AC · 10 kHz',keys.slice(split))+'</div>';
 const ce=circ.id!=='cc',load=ce?(circ.pot?'470 Ω':'0 Ω'):'470 Ω ∥ 470 Ω';
 const out=ce?'Rout ≈ RC'+(circ.pot?' + POT1':''):'Rout ≈ RE ∥ (r′e + (50 Ω ∥ R13 ∥ R14) / βAC)';
 return '<details id="bjtSummary"><summary>Ghép phiếu DC và AC · '+circ.id.toUpperCase()+'</summary>'+
  '<p class="small">Mỗi hàng dùng số đã ghi ở cùng VCC và cùng vị trí POT. Dấu — chỉ phần chưa có đủ số liệu hoặc ngoài vùng tích cực. Đối chiếu VCE với VC − VE và kiểm tra IE ≈ IC + IB sau khi đổi đơn vị.</p>'+
  panels+action('csvBjt','Xuất CSV phân cực và độ lợi')+
  '<p class="small muted">Ước tính ở 10 kHz, coi tụ ghép và tụ bypass như ngắn mạch, bỏ qua hiệu ứng Early. Dùng βAC = '+circ.beta+' theo bài, r′e ≈ 25,85 / IE (mA) tính bằng Ω. Rin(base) ≈ βAC × (r′e + RE xoay chiều), với RE xoay chiều = '+load+'. '+out+'. Cột Av dùng số đo hai kênh.'+(ce?'':' Với CC, Zin ≈ R13 ∥ R14 ∥ Rin(base). Ai = I tải / I vào ≈ Av × Zin / RL, với RL = 470 Ω. I vào là dòng tín hiệu ở cổng vào mạch.')+'</p></details>';
}
