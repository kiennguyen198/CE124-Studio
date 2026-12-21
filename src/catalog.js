// CE124 KIT 0019. Lithography and physical models share these 940 x 940 coordinates.
// Origin at the upper left, distances converted to mm in pcbXY().
const pinPlan = [null,{
 T:[[193,107],[193,277],[261,107],[261,277],[329,107],[329,277],[397,107],[397,277],[465,107],[465,277],[533,107],[533,277],
    [284,386],[284,482],[284,577],[382,401],[382,578],[457,401],[457,578],[532,401],[532,578],
    [76,751],[287,751],[76,858],[287,858],[711,148],[830,112],[830,276],[711,430],[830,397],[830,570],
    [414,737],[530,701],[530,859],[703,737],[819,701],[819,859]],
 H:{},J:{},P:[[135,482]],red:[],black:[],white:[]
},{
 T:[[310,169],[284,260],[284,374],[578,169],[552,260],[552,374],[846,169],[820,260],[820,374],
    [358,490],[516,490],[765,490],[453,672],[453,867],[708,672],[708,867],[597,770],[819,770],
    [115,672],[191,867],[191,672],[351,672],[115,867],[351,867]],
 H:{},J:{1:[797,72],2:[115,453],3:[261,72],7:[529,72]},P:[[153,98],[421,98],[689,98],[151,551]],led:[604,548],
 red:[18,22],black:[17,24],white:[13,14,15,16,19,20,21,23]
},{
 T:[[52,135],[96,404],[428,193],[168,403],[227,403],[244,263],[244,203],[393,389],[393,447],[525,135],[551,497],[880,222],
    [688,508],[628,508],[677,299],[677,359],[843,520],[843,580],[181,514],[428,514],[525,770],[660,770],[887,770],[56,514],
    [117,857],[276,857],[152,612],[431,797],[431,857],[431,612],[185,661],[125,661],[322,805],[322,751],[343,661],[403,661]],
 H:{1:[306,232,1],2:[198,316],3:[306,417,1],4:[658,422],5:[756,328,1],6:[756,550,1],7:[155,712],8:[245,778,1],9:[373,712]},
 vol:{1:[211,83],2:[657,83],3:[59,823,1]},J:{1:[324,85],2:[408,85],3:[773,85],4:[857,85],5:[59,646,1],6:[59,731,1]},P:[[674,201]],
 red:[2,3,11,12,26,27],black:[19,20,22,23,28,30],white:[1,10,21,24,25,29]
},{
 T:[[821,155],[365,186],[288,842],[391,842],[821,259],[885,333],[369,264],[592,765],[57,120],[57,432],[664,260],[413,333],[517,153],[110,307],[844,401],[517,333],[379,519],[725,841],[592,395],[118,452],[809,765],[845,841],[759,536],[810,623],[294,620],[885,623],[689,623],[216,684],[413,684],[337,684],[219,150],[680,124]],
 H:{1:[750,141,1],2:[287,166,1],3:[339,803],4:[613,206,1],5:[750,236,1],6:[170,261,1],7:[287,265,1],8:[578,709],9:[685,399,1],10:[198,452,1],11:[810,486,1],12:[827,709],13:[685,558,1],14:[216,626,1]},
 J:{1:[877,96],2:[388,103],3:[156,812,1]},P:[[560,535],[108,602]],red:[6,10,12,16,18],black:[22,24,26,29,30],white:[9,13,27,28]
}];
const subjects=[
 null,
 {name:'Linh kiện điện tử',short:'Linh kiện',sub:'Nhận biết chân, chọn thang đo và thử linh kiện bằng VOM.',tag:'R · C · Diode · BJT · MOSFET'},
 {name:'Diode và chỉnh lưu',short:'Diode',sub:'Đo đặc tuyến I–V, khảo sát chỉnh lưu bán kỳ và cầu toàn kỳ.',tag:'Zener · Schottky · LED'},
 {name:'Khuếch đại BJT',short:'BJT',sub:'Tìm điểm tĩnh, đo dòng qua jumper và so sánh độ lợi các tầng.',tag:'CE1 · CE2 · CC'},
 {name:'JFET và MOSFET',short:'FET',sub:'Quét điện áp cổng, tìm ngưỡng dẫn và quan sát méo tín hiệu.',tag:'2N5457 · IRF540N'},
 {name:'Khuếch đại thuật toán',short:'Op-amp',sub:'Đặt Rf, chọn offset, đọc Pk-Pk và phân biệt pha hai tín hiệu.',tag:'Đảo · Không đảo · LM358'}
];
const series=(n,start=1)=>Array.from({length:n},(_,i)=>i+start);
// Nominal markings are kept separately from the example two-wire readings.
const sampleR=[1.2,219.2,1000,1000,.2,10110],sampleC=[.975,10.91,.02854],leadOhms=.2;
const Rvalues=[1.2,220,1000,1000,.2,10000], Cvalues=[1,10,.02]; // Ω, μF
const signalTask=(name,pp,f=10000,extra={})=>({name,type:'ac',pp,f,...extra});
const measurement=(name,type,a,b,u,opt={})=>({name,type,a,b,u,...opt});
const dv=(name,a,b,opt)=>measurement(name,'dc',a,b,'V',opt);
const dcI=(name,link,opt)=>measurement(name,'amp',link[1],link[2],name==='IB'?'µA':'mA',{open:link[0],...opt});
// Two different samples on the same PCB. Q3 marks follow the onset and
// plateau convention of HDTH, not the datasheet's constant-current VGS(th).
const FETs={threshold:2.14,plateau:3.47};
const book=[];
function chapter(lab,id,name,subtitle,nt,panel,options={}) {
 const c={lab,id,name,subtitle,nt,panel,units:[],hd:[],ground:[],...options};
 book.push(c);
 c.add=(name,note,steps)=>{c.units.push({name,note,steps});return c};
 return c;
}
chapter(1,'r','Điện trở','R1 – R6',series(12),[351,185,480,300])
 .add('Đo sáu điện trở','Chọn Ω. Mỗi điện trở nằm giữa hai pad chẵn lẻ kế nhau. Bộ mẫu có điện trở hai dây 0,2 Ω. Để bù dây, đặt cả hai que lên cùng pad, chọn REL hoặc NULL rồi đo lại. Ghi đúng số đang hiển thị.',Rvalues.map((r,i)=>measurement('R'+(i+1),'ohm',2*i+1,2*i+2,'Ω',{ref:r})));
chapter(1,'pot','Biến trở','POT · 10 kΩ',[13,14,15],[171,488,319,319],{pot:1,limit:10000})
 .add('Ba chân POT','T14 là con chạy. Đo hai đầu ngoài trước, rồi so sánh hai phần ở cùng vị trí núm. Tổng hai phần bằng điện trở toàn dải.',[
 measurement('Hai đầu','ohm',13,15,'Ω'),measurement('Đầu trên','ohm',13,14,'Ω',{pot:3000}),measurement('Đầu dưới','ohm',14,15,'Ω',{pot:3000})]);
chapter(1,'cap','Tụ điện','C1 · C2 · C3',series(6,16),[456,488,275,319])
 .add('Đo điện dung','Tụ mẫu đã xả, trị số có thể khác nhãn. Chọn thang điện dung. Đọc đơn vị trên VOM và đổi từ nF sang µF nếu cần.',Cvalues.map((r,i)=>measurement('C'+(i+1),'cap',i===1?19:16+i*2,i===1?18:17+i*2,'µF',{ref:r})));
function junctions(id,desc,xy,nodes,diodes,info) {
 const c=chapter(1,id,desc,info,nodes,xy);
 for(const [name,pairs,note] of diodes) {
  const s=[];
  for(const [a,b,j] of pairs) {
   s.push(measurement(j+' thuận','dio',a,b,'V'));
   s.push(measurement(j+' ngược','dio',b,a,'V',{ol:true}));
  }
  c.add(name,note+' OL chỉ trạng thái hở ở thang đo này.',s);
 }
 return c;
}
junctions('diode','Diode',[178,789,336,295],series(4,22),[
 ['D1 · 1N4001',[[23,22,'D1']],'Vạch trên thân là K. Ở thang diode, đặt đỏ vào A và đen vào K để phân cực thuận.'],
 ['D2 · Zener 1N4728',[[25,24,'D2']],'VOM kiểm tra tiếp giáp thuận. Thí nghiệm Lab 2 dùng nguồn ngoài để khảo sát vùng đánh thủng ngược.']
],'Chỉnh lưu · Zener');
junctions('bjt','Transistor BJT',[634,780,602,295],series(6,32),[
 ['Q4 · C1815, NPN',[[32,34,'B–E'],[32,33,'B–C']],'Giữ đỏ ở B, lần lượt đưa đen tới E và C. Đảo hai que để kiểm tra chiều ngược.'],
 ['Q3 · A1015, PNP',[[37,35,'E–B'],[36,35,'C–B']],'Giữ đen ở B, lần lượt đưa đỏ tới E và C. Đảo hai que để kiểm tra chiều ngược.']
],'NPN · PNP');
junctions('fet','MOSFET',[769,329,331,626],series(6,26),[
 ['Q1 · IRF540N',[[28,27,'S–D']],'Kênh N. Bản tập giữ VGS = 0 khi kiểm tra diode thân. G là cổng cách điện.'],
 ['Q2 · IRF9540N',[[30,31,'D–S']],'Kênh P. Chiều diode thân ngược với kênh N. Một phép đo này chưa đủ kết luận linh kiện tốt.']
],'Diode thân và cách điện cổng');
// Add the remaining directed pairs without changing keys of earlier saved checks.
for(const [id,groups] of [
 ['bjt',[[33,34],[36,37]]],
 ['fet',[[26,28,27],[29,31,30]]]
]){
 const c=book.find(g=>g.id===id);
 groups.forEach(([a,b,d],i)=>{
  const unit=c.units[i];
  const off=(a,b,l)=>unit.steps.push(measurement(l,'dio',a,b,'V',{ol:true,isolated:true}));
  if(id==='bjt'){
   off(a,b,'C → E');off(b,a,'E → C');
   unit.note+=' Để hở B, kiểm tra C và E cả hai chiều. Đồng hồ mô phỏng báo OL ở cả hai lượt này.';
  }else{
   off(a,b,'G → S');off(b,a,'S → G');off(a,d,'G → D');off(d,a,'D → G');
   unit.note+=' Đo thêm G–S và G–D cả hai chiều để kiểm tra cách điện của cổng. Mô hình tĩnh không lưu điện tích cổng.';
  }
 });
}
for(const [i,name,sub,v,j,drop,fixed,xy] of [
 [0,'Zener 5,1 V','D1 · 1N4733A',12,3,5.1,100,[207,226,270,412]],
 [1,'Zener 3,3 V','D2 · 1N4728',5,7,3.3,100,[475,226,270,412]],
 [2,'Diode Schottky','D3 · 1N5819',5,1,.32,100,[743,226,270,412]],
 [3,'Diode phát sáng','D4 · LED',5,2,1.96,220,[475,524,819,200]]]) {
 let a=1+i*3,b=a+1,g=a+2;
 const hint=[' Mẫu D1 có VD xấp xỉ 5,26 V ở 49 mA. 5,1 V là trị số danh định.',' D2 có điện áp danh định 3,3 V ở 76 mA. Trong bài, dòng thấp hơn nên VD có thể dưới 3,3 V. Đường cong dùng ba mốc của KIT 03, xấp xỉ ngoài khoảng 0,34–1,99 mA.',' Mẫu D3 được hiệu chỉnh từ đặc tuyến thuận đo trên KIT.',' Mẫu LED dùng đặc tuyến gần đúng.'][i];
 let c=chapter(2,'d'+(i+1),name,sub,[a,b,g],xy,{index:i,ps:v,j,ground:[g],pot:i+1,limit:10000,fixed,drop});
 c.add('Đo R, nguồn và diode','Ngắt nguồn, rút giắc khi đo Ω. R gồm POT'+(i+1)+' và '+fixed+' Ω nối tiếp. Cấp lại nguồn để đo V và VD. Tính ID = (V − VD) / R.'+hint,[
 measurement('R tổng','ohm',a,b,'Ω',{pot:2000,sample:0,field:'R'}),dv('Nguồn V',a,g,{pot:2000,sample:0,field:'V'}),dv('VD',b,g,{pot:2000,sample:0,field:'VD'})]);
 c.add('Quét đặc tuyến I–V','Ở từng mẫu, tắt nguồn và rút J'+j+' để đo R tổng. Giữ nguyên POT, chọn V DC rồi nối lại nguồn để đo V và VD. Mở Phiếu đo để xem ID = (V − VD) / R và đồ thị.'+hint,
 [9000,6000,4000,2000,1000,500,300,8000,3000,700].map((p,k)=>dv('Mẫu '+(k+1),b,g,{pot:p,curve:true})));
}
for(let full of [false,true]) {
 const x=full?13:19;
 let c=chapter(2,full?'bridge':'half',full?'Chỉnh lưu toàn kỳ':'Chỉnh lưu bán kỳ',full?'Cầu D5 – D8 · 100 Ω':'D9 · 100 Ω',series(6,x),full?[643,773,475,312]:[227,773,338,312],
 {ground:full?[14,16]:[20,23,24],circuit:full?[13,14,15,16,18,17]:[19,20,21,24,22,23],full});
 c.add('Quan sát dạng sóng',full?'Bám theo dấu trên ảnh KIT, T18 (+) và T17 (−) ngược với PDF Rev 1.1. CH2 ở đây là vi sai ảo. Với hai đầu dò thường dùng bài Math, cả hai mass về T16. Chỉnh máy phát để CH1 tại KIT đạt Vin yêu cầu. Điện trở ra 50 Ω làm giảm điện áp khi có tải.':'Chọn sin 50 Hz, offset 0 V. Theo quy ước của bài tập, dùng Vpp đo trên CH1 tại KIT cho Bảng 2.5. Bán kỳ dương sụt áp qua 50 Ω, bán kỳ âm gần như không tải nên hai đỉnh không đối xứng.',[12,6,9,3].map(pp=>signalTask('Vin tại KIT · '+pp+' Vpp',pp,50,{rect:true,diff:full})));
 if(full)c.add('Hai đầu dò và Math','Theo ảnh KIT, CH1 ở T18 (+) và CH2 ở T17 (−), ngược với PDF Rev 1.1. Đặt cả hai mass ở T16 rồi lấy CH1 − CH2. Không kẹp mass thường vào T17 hay T18. Bù sụt áp 50 Ω như bài trước. Vin là điện áp giữa T15 và T16.',[12,9,6,3].map(pp=>signalTask('CH1 − CH2 · '+pp+' Vpp',pp,50,{rect:true,math:true})));
}
const freqList=[100,300,500,1000,5000,10000,15000,20000];
for(const [id,name,nt,xy,opts] of [
 ['ce1','CE1 · E chung',series(9).concat([19,20,24]),[244,294,474,543],{vH:1,j:1,j5:2,ground:[19,20,24],circuit:[1,19,2,24,3,20],B:5,C:6,E:8,links:[[2,4,5],[1,7,6],[3,8,9]],beta:150,rt:47000,rb:12000,rc:3300,re:1000,rl:10000,pp:.02}],
 ['ce2','CE2 · E chung',series(10,10).slice(0,9).concat([21,22,23]),[700,430,459,806],{vH:2,j:3,j5:4,ground:[21,22,23],circuit:[10,21,11,23,12,22],B:13,C:16,E:17,links:[[4,14,13],[5,15,16],[6,17,18]],beta:150,rt:47000,rb:10000,rc:4700,re:940,rl:47000,pp:.2,pot:1,limit:10000}],
 ['cc','CC · C chung',series(12,25),[244,728,472,337],{vH:3,j:6,j5:5,ground:[28,29,30],circuit:[25,28,26,29,27,30],B:34,C:31,E:35,links:[[8,33,34],[7,32,31],[9,35,36]],beta:200,rt:18000,rb:51000,rc:0,re:470,rl:470,pp:1}]]) {
 let c=chapter(3,id,name,'2SC1815 · Q'+opts.vH,nt,xy,{ps:12,...opts,hd:opts.links.map(l=>l[0])});
 let g=c.ground[0],o=id==='ce2'?{pot:0}:{};
 c.add('Điện áp tĩnh','Chọn nguồn 12 V ở H'+c.vH+' và nối J'+c.j+'. Giữ các jumper dẫn điện. Để máy phát tắt, đo từng cực với mass rồi lấy VC − VE.',[dv('VB',c.B,g,o),dv('VC',c.C,g,o),dv('VE',c.E,g,o),dv('VCE',c.C,c.E,o)]);
 c.add('Dòng phân cực','Ngắt nguồn trước khi tháo cầu nối. Chuyển dây đỏ sang cổng dòng. Đo nối tiếp qua đúng cặp pad hở rồi cấp nguồn. Lắp lại jumper trước khi chuyển nhánh.',c.links.map((l,i)=>dcI(['IB','IC','IE'][i],l,o)));
 c.add('Độ lợi AC','Đóng đủ jumper, để offset 0. CH1 đo đầu vào và CH2 đo đầu ra. Dùng Pk-Pk và quan hệ pha để xác định dấu của Av.',[signalTask('Vin và Vout',c.pp,10000,o)]);
 if(id==='ce1') c.add('Quét tần số','Giữ nguyên biên độ, thay Frequency rồi đo lại. Tụ ghép và tụ bypass làm thay đổi độ lợi ở tần số thấp.',freqList.map(f=>signalTask((f<1000?f+' Hz':f/1000+' kHz'),c.pp,f)));
 if(id==='ce2') c.add('Ảnh hưởng của POT1 và VCC','Với từng mốc, đo IE tĩnh qua HD6 khi Output tắt. Ngắt nguồn, trả jumper, chuyển sang đo AC ở cùng POT và VCC. So sánh độ lợi và dạng sóng.',[12,5].flatMap(v=>[1000,2500,5000,7500].map(p=>signalTask(v+' V · '+p/1000+' kΩ',c.pp,10000,{ps:v,pot:p}))));
}

for(let jfet of [true,false]) {
 const c=chapter(4,jfet?'jfet':'mos',jfet?'Q1 · JFET':'Q3 · MOSFET nguồn chung',jfet?'2N5457 · POT2':'IRF540N · POT1',jfet?[2,7,9,10,12,14,17,20,25,28,29,30,31]:[1,5,6,11,13,15,16,19,23,24,26,27,32],jfet?[231,391,456,703]:[697,347,469,627],
 jfet?{ps:12,j:2,hd:[2,6,7,10,14],ground:[28,29,30],pot:2,limit:1e6,D:7,S:17,G:14,top:2,rd:10000,rs:470,rl:1e6,links:[[2,31,2]],circuit:[9,28,9,30,12,29]}:
 {ps:12,j:1,hd:[1,4,5,9,11,13],ground:[24,26,27],pot:1,limit:1e6,D:5,S:15,G:11,top:1,rd:1000,rs:0,rl:10000,links:[[1,32,1]],circuit:[13,27,13,24,6,26]});
 const letters=Array.from('ABCDE');
 let ref=jfet?'VDS':'VGS';
 c.add('Phân cực DC','Nối J'+c.j+' và đóng đủ cầu nối. Đo lần lượt các hiệu điện thế trên linh kiện. Tính ID = VRD / RD với RD = '+c.rd/1000+' kΩ.',[dv('VDS',c.D,c.S),dv('VGS',c.G,c.S),dv('VRD',c.top,c.D),dcI('ID',c.links[0])]);
 c.add('Đường tải · A đến E',jfet?'Đặt Δ = VDSmax − VDSmin. A ứng với VDSmin. B, C, D, E lần lượt bằng ¼, ½, ¾ và toàn bộ Δ theo hướng dẫn.':'A bằng 0 V, B ở ngưỡng, C giữa B và D, D tại đầu vùng gần như nằm ngang của đường ID và E cao hơn D 1 V. Q3 khác Q2. Với mẫu này, B = 2,14 V ở lúc bắt đầu dẫn, D ≈ 3,47 V. Đối chiếu lại trên từng KIT.',
 letters.map(k=>dv('Điểm '+k,jfet?c.D:c.G,c.S,{point:k,axis:ref})));
 c.add('Sóng ra · A đến E','Đặt điểm tĩnh bằng POT trước, sau đó cấp sin 50 mV đỉnh. Đọc cả hai kênh, so độ méo khi dịch điểm Q. Điểm ngắt có thể cho tín hiệu ra gần 0.',
 letters.map(k=>signalTask('Điểm '+k,.1,10000,{point:k,axis:ref})));
}
const sweepV=[1,1.5,2,2.5,2.6,2.7,2.8,2.9,3,3.5,4];
const survey=chapter(4,'survey','Q2 · Khảo sát MOSFET','IRF540N · đặc tuyến ID',[3,4,8,18,21,22],[511,782,854,237],{ps:12,j:3,hd:[3,8,12],ground:[21,22],D:8,S:21,G:18,top:4,rd:1000,rs:0,links:[[3,3,4]],circuit:[18,22],dcGen:true});
survey.add('Khảo sát ID theo VGS','J3 cấp 12 V danh định. Mẫu Q2 có VDD = 12,49 V và mức cổng thấp hơn mức đặt 10 mV. Máy phát đỏ T18, đen T22. Theo HDTH dùng Square 1 Hz, duty 99,09%, offset 0, nhập Vpp = 2 × VDC. Web lấy mẫu ở mức cao. Có thể dùng DC tương đương. Đo VGS giữa T18 và T21 rồi VDS giữa T8 và T21. ID = (VDD − VDS) / 1 kΩ.',
 sweepV.map(v=>dv(v+' V',8,21,{gate:v})));
survey.add('Kiểm tra một điểm Q','Chọn VDC = 2,9 V. Đo VGS, VDS và VRD. Khi đo ID, ngắt nguồn và Output trước khi mở HD3.',[dv('VGS',18,21,{gate:2.9}),dv('VDS',8,21,{gate:2.9}),dv('VRD',4,8,{gate:2.9}),dcI('ID',survey.links[0],{gate:2.9})]);
// Append rather than re-index historical measurement keys.
survey.add('Vùng chuyển tiếp Q2','Quét qua vùng chuyển tiếp. Sau mỗi lần đổi mức máy phát, đo VGS rồi VDS. Mẫu Q2 dùng VDD = 12,49 V và độ lệch −10 mV ở cổng.',[3.1,3.2,3.3,3.4,3.6,3.7,3.8,3.9,4.5].map(v=>dv(v+' V',8,21,{gate:v})));
book.sort((a,b)=>a.lab-b.lab || (a.lab===4?a.j===b.j?0:[2,3,1].indexOf(a.j)-[2,3,1].indexOf(b.j):0));
const circuits=n=>book.filter(c=>c.lab===n);
const mapOf=id=>book.find(c=>c.id===id);
const boardKit=n=>pinPlan[n];
function titleT(c,i) {
 let description='';
 if(c.lab===1)description=i<=12?'R'+Math.ceil(i/2):i<=15?['POT · trên','POT · giữa','POT · dưới'][i-13]:i<=21?'C'+(1+Math.floor((i-16)/2))+(i===19?' (+)':i===18?' (−)':''):i<=25?(i<24?'D1':'D2')+(i%2?' · A':' · K'):i<=31?(i<29?'Q1':'Q2')+' · '+'GDS'[(i-26)%3]:(i<35?'Q4':'Q3')+' · '+'BCE'[(i-32)%3];
 else if(c.lab===2)description=i<13?['Nguồn','VD','GND'][(i-1)%3]:['AC vào','AC chung','AC vào','AC chung','DC−','DC+','AC vào','GND','AC vào','Ra','GND','GND'][i-13];
 else if(c.lab===3)description=c.ground.includes(i)?'GND':i===c.B?'Base':i===c.C?'Collector':i===c.E?'Emitter':i===c.circuit[0]?'AC vào':i===c.circuit[2]?'Sau tụ ghép':i===c.circuit[4]?'AC ra':('HD'+(c.links.find(l=>l.slice(1).includes(i))?.[0]||''));
 else description=c.ground.includes(i)?'GND':i===c.G?'Gate':i===c.D?'Drain':i===c.S?'Source':i===c.top?'Đầu trên RD':i===c.circuit[0]?'AC vào':i===c.circuit[4]?'AC ra':[10,16].includes(i)?'Sau tụ ghép':[31,32,3].includes(i)?'+12 V':'Điểm đo';
 return description;
}


// Báo cáo 3 so sánh cùng phép đo lần lượt tại 12 V và 5 V.
for(const c of circuits(3)) {
 for(const u of c.units.slice(0,3)){
  u.steps=[12,5].flatMap(ps=>u.steps.map(t=>({...t,name:t.name+' · '+ps+' V',ps})));
 }
 c.units[0].note='Đặt H'+c.vH+' theo điện áp của từng hàng và nối giắc tương ứng. Đóng đủ jumper, tắt Output, đo từng cực với mass rồi lấy VC − VE.';
}


// Hai phiếu minh họa công bố trong đề thực hành hai học kỳ 2025–2026.
const ceTickets=[
 {code:1,id:'ce2',figure:2,pot:5000,ps:12},
 {code:2,id:'ce1',figure:1,pot:null,ps:5}
];
for(let ticket of ceTickets){
 const c=mapOf(ticket.id),level={ps:ticket.ps,pot:ticket.pot};
 const input=c.circuit.slice();input[2]=input[0];input[3]=input[1];
 ticket.unit=c.units.length;
 c.add('Thăm '+ticket.code+' · IC, VBE và Av',
 'Hình '+ticket.figure+' theo mẫu thăm năm 2025–2026. '+(ticket.pot?'Chỉnh POT1 khi chưa cấp nguồn. ':'')+'Đo IC nối tiếp, ngắt nguồn, gắn lại jumper rồi đo trực tiếp VBE. Sau đó CH1 đo tại AC IN trước tụ. Tín hiệu 0,01 V đỉnh tương ứng 20 mVpp. Nếu ngõ ra bị xén, ghi tỉ số Vpp và tình trạng dạng sóng.',
 [dcI('IC',c.links[1],level),dv('VBE',c.B,c.E,level),signalTask('Vin, Vout và Av',.02,1e4,{...level,wires:input})]);
 c.units[ticket.unit].ticket=ticket;
}


mapOf('ce1').add('Quét tần số · 5 V','Nối J2, chọn H1 ở 5 V. Giữ 20 mVpp, thay đổi tần số và so với lần quét ở 12 V.',freqList.map(f=>signalTask(f+' Hz',.02,f,{ps:5})));
// Preserve the five original reading keys while taking all DC quantities
// at each operating point before touching the trimmer again.
for(const c of circuits(4).filter(c=>!c.dcGen)){
 const j=c.id==='jfet',pins=j?[c.G,c.S]:[c.D,c.S],field=j?'VGS':'VDS';
 const unit=c.units[1];
 unit.note+=' Giữ nguyên POT cho cả bốn lượt tại mỗi điểm. Đo hai điện áp rồi VRD. Ngắt nguồn, mở HD'+c.links[0][0]+' và mắc VOM nối tiếp để đo ID. Đối chiếu ID với VRD/RD.';
 unit.steps=unit.steps.flatMap((t,i)=>{
  const {point,axis}=t,opt={point,axis,sample:i,detail:true},tag=' · '+point,slot=5+i*3;
  return [{...t,slot:i,sample:i,field:axis,name:axis+tag},
    dv(field+tag,...pins,{...opt,slot,field}),
    dv('VRD'+tag,c.top,c.D,{...opt,slot:slot+1,field:'VRD'}),
    dcI('ID',c.links[0],{...opt,slot:slot+2,field:'ID',name:'ID'+tag})];
 });
}

// Keep original storage slots for readings made before the extra passes.
// A sweep is ordered by operating point, not by meter range.
function expandSweep(unit,before){
 const old=unit.steps;
 let next=old.length;
 unit.steps=old.flatMap((t,i)=>[
  ...before(t,i).map(v=>({...v,slot:next++,sample:i})),
  {...t,slot:i,sample:i}
 ]);
}
for(const c of circuits(2).filter(c=>c.index!=null)){
 const [a,b,g]=c.nt;
 expandSweep(c.units[1],(t,i)=>{
  t.name='Mẫu '+(i+1)+' · VD';
  const title='Mẫu '+(i+1)+' · ';
  return [measurement(title+'R','ohm',a,b,'Ω',{pot:t.pot,field:'R'}),dv(title+'V',a,g,{pot:t.pot,field:'V'})]
 });
}
expandSweep(mapOf('ce2').units[3],t=>[dcI('IE',mapOf('ce2').links[2],{ps:t.ps,pot:t.pot,name:'IE · '+t.name,field:'IE'})]);
for(const i of [0,2])expandSweep(survey.units[i],t=>[
 dv(t.gate+' V · VGS',18,21,{gate:t.gate,field:'VGS'})
]);
