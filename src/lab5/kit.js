const kit=group(scene,-7,13,116),supply=group(scene,-152,13,88),vom=group(scene,-262,44,120);
kit.rotation.x=-PI/2;supply.rotation.order='YXZ';supply.rotation.y=.064;supply.rotation.x=-PI/2;vom.rotation.order='YXZ';vom.rotation.y=.115;vom.rotation.x=-1.46;
const pcb=group(kit,-90,84,0),psb=group(supply,-35,68,0),vm=group(vom,-47.5,93,0),keyVM=group(vom,-47.5,93,0);
pcb.scale.setScalar(.1);
const white='#f3f1e5',pads={},pots3=[],psL=[],psKeys=[],probePads=[],meterModes=['OFF','V AC','V DC','mV DC','Ω','C','A','mA','μA','°C','VZ LOW','Diode'],vmc=surface(360,157,2),blueAngles=[-91,-70,-49,-28,-8,12,32,52,72,92],orangeAngles=[-3,16,35,null,54,92,111,null,130,null,-22,73];
let sockets=[],vmIndex=0,vomModels=[],meterAngles=blueAngles,vmTone=0,vmGlow=false;
const vomOrder=()=>vmIndex?[10,0,1,2,4,11,5,6,8]:[0,1,2,3,4,5,6,7,8,9];
function spinVm(n,click=false){let a=vomOrder(),i=a.indexOf(vmState)+n;vmSet(a[click?i%a.length:clamp(i,0,a.length-1)])}
function setupVm(i,make,p){
 let k=targets.length;make();vomModels.push({p,dialV,sockets,vmMap,keys:targets.slice(k)});for(let t of targets.slice(k))t.userData.model=i
}
function useVm(i,build=false){
 if(!build&&vmIndex===i)return;
 if(!build&&ends.slice(6).some(Boolean))return say('Nhấc hai que khỏi KIT trước khi đổi VOM.');
 vmIndex=i;for(let [n,m] of vomModels.entries())m.p.visible=n===i;
 if(!flat5){let ob=vomModels[i];sockets=ob.sockets;dialV=ob.dialV;vmMap=ob.vmMap;}meterAngles=i?orangeAngles:blueAngles;
 $('blueV').className=i?'':'on';$('orangeV').className=i?'on':'';
 if(!build){vmPorts=[false,false];active=-1;cordKey='';vmGlow=false;vmSet(0);say('Đã đổi VOM. Bấm COM và VΩ để cắm lại hai que, rồi chọn thang đo.')}
}
let dialV,vmMap,psA,psB,j1,psDc;
function pcbPaths(c){
 rr(c,0,0,1800,1680,12,'#242930');
 for(let i=0;i<42;i++){let x=55+(i*73)%1600,y=100+(i*433)%1340;line2(c,[x,y,x+30,y,x+85,y+55,x+214,y+55],'#2d3239',2.5)}
 const txt=(t,x,y,s=24)=>print(c,t,x,y,s,white,'500'),line=(...pts)=>line2(c,pts,white,6),frame=(x,y,w,h,t)=>{rr(c,x,y,w,h,33,white,7);let ww=t.length*19;rr(c,x+w/2-ww/2-8,y-9,ww+16,18,2,'#232931');txt(t,x+w/2,y-4,37)},ground=(x,y)=>{for(let j=0;j<3;j++)line(x-17+6*j,y+j*10,x+17-6*j,y+j*10)},op=(x,y,w=124)=>{line(x,y-w/2,x+w,y,x,y+w/2,x,y-w/2);txt('−',x+18,y-25,29);txt('+',x+18,y+25,29)};
 txt('LAB5',900,55,77);txt('KIT_0019',860,1019,26);txt('UNIVERSITY OF INFORMATION TECHNOLOGY   |   COMPUTER ENGINEERING    ◈',891,1635,38);
 frame(46,114,919,876,'AMPLIFIERS');frame(996,115,751,827,'COMPARATORS');frame(992,978,755,605,'ADC CONVERTER');frame(71,1046,876,550,'WIEN–BRIDGE OSCILLATOR');
 line(119,189,325,189,389,250,389,295,650,295);line(920,200,920,327,772,327);op(650,327);line(821,327,821,177,548,177);line(419,177,451,177);rr(c,451,158,97,37,0,white,4);line(517,295,517,199);line(501,215,517,199,533,215);
 line(648,354,565,354,565,415);line(130,556,340,556,395,501,395,415,826,415,914,498);line(724,365,724,455);ground(724,455);line(710,292,710,236);line(685,236,735,236);
 txt('+12V',710,215);txt('Inverting',567,324,29);txt('POT1',500,142);txt('J1  +12V',522,445);txt('R1',649,145);txt('R2',456,259);txt('R3',657,866);txt('R4',794,866);
 line(143,689,385,689,418,661,603,661);op(603,689);rr(c,607,651,31,24,0,'#242930');txt('+',621,661,28);rr(c,605,697,32,30,0,'#242930');txt('−',621,717,28);
 line(603,717,494,717,494,826,702,826,702,868);
 line(724,689,907,689);line(753,689,753,754,783,754);rr(c,783,736,91,37,0,white,4);line(874,754,903,754);txt('POT2',830,717);
 line(416,934,909,934);line(519,934,519,869,837,869,837,779);line(822,793,837,779,852,793);line(691,934,691,955);ground(691,955);line(667,718,667,774);ground(667,774);line(656,654,656,592);line(632,592,680,592);txt('+12V',656,566);txt('Noninverting',504,685,27);
 for(let [x,y,t] of [[1094,445,'POT4'],[1377,664,'POT3'],[1092,1107,'POT5'],[420,1375,'POT6']]){rr(c,x-19,y-42,38,84,0,white,4);line(x+65,y,x+24,y);line(x+39,y-12,x+24,y,x+39,y+12);txt(t,x,y-65)}
 for(let [x,y,s] of [[1212,266,'H1'],[1212,489,'H2'],[1422,347,'H3'],[1431,230,'+12V   GND   −12V'],[1536,157,'J3'],[1665,157,'J4'],[1410,157,'J2'],[1141,169,'P12'],[1471,400,'SEL_VOL'],[1401,704,'SEL_VOL'],[1512,1016,'J6   +5V'],[1661,1016,'J5   +12V'],[1457,579,'COMPARATOR'],[714,1105,'J7'],[695,1252,'+12V'],[655,1511,'−12V'],[483,1514,'C2'],[659,1514,'C1'],[1436,1544,'ENCODER']])txt(s,x,y,21);
 op(1433,510);line(1557,510,1699,510,1699,410);line(1433,488,1288,488,1288,327,1217,327);line(1433,534,1382,534,1382,629,1217,629);line(1094,402,1094,291);line(1094,487,1094,568);ground(1094,568);
 op(575,1340,100);line(681,1340,877,1340);line(574,1314,490,1314,490,1432,245,1432);line(574,1366,530,1366,530,1543,801,1543,801,1340);line(644,1304,644,1268);line(644,1377,644,1482);ground(644,1482);line(245,1203,245,1477);
 for(let i=0;i<4;i++){let y=1251+i*76;op(1211,y,63);line(1051,y-16,1211,y-16);line(1274,y,1404,y);if(i<3){line(1471,y,1644,y);txt('U'+(i+5),1651,y-38)}}
 line(1051,1176,1051,1526);ground(1051,1526);
}
function jst(p,x,y,n=2,s=1,turn=false){
 let g=group(p,x,-y,0),w=(n*2.54+3.4);g.scale.setScalar(s);if(turn)g.rotation.z=PI/2;box(g,0,0,1.2,w,6.3,2.4,bone,.25);for(let a of [-1,1])box(g,(w/2-.44)*a,0,4,.9,6.3,7,bone,.17);
 box(g,0,2.72,4,w,.9,7.6,ivory,.18);box(g,0,-2.8,3.1,w,.7,4,bone,.12);box(g,0,3.05,6,3.8,1.1,1.2,bone,.22);
 for(let i=0;i<n;i++)box(g,(i-(n-1)/2)*2.54,0,4.7,.65,.65,4.9,steel,.1);return g
}
function riser(p,x,y,s=1){
 let a=group(p,x,-y,0);a.scale.setScalar(s);cyl(a,0,0,-6,4,12,brass,6);cyl(a,0,0,4,4.25,8,brass,6);cyl(a,0,0,8.08,2,.21,darkmetal);tor(a,0,0,8.2,2.56,.42,brass)
}
function targetPad(p,x,y,z,r,id,label,fast=false){
 let hit3=hit(p,x,-y,z,r,r,fast?r*.42:r,()=>label,()=>setEnd(id),{pad:id});
 pads[id]={label,spot:group(p,x,-y,z),hit:hit3}
}
function post(p,c,x,y,i){
 let m=[1,2,7,8].includes(i)?ivory:i%2?ruby:ink;
 circle(c,x,y,37,white,4);ao(c,x,y,60,60,30,11);
 let a=group(p,x,-y,4);cyl(a,0,0,13,29,28,m,24,26);cyl(a,0,0,29,24,6,m,24,20);tor(a,0,0,13,26,3,m);
 let hoop=tor(a,0,0,51,21,3.6,brass,24);hoop.rotation.order='ZXY';hoop.rotation.x=PI/2;hoop.rotation.z=i*.6;
 print(c,'T'+i,x,y+([8,10].includes(i)?44:-52),22,white);
 let n='T'+i;targ:if(i<=12){let ty=[1,3,7,9].includes(i)?'Vin':i%2?'Vout':'GND';targetPad(p,x,y,60,78,n,n+' · '+ty)}
}
function rotPot(p,c,x,y,i){
 let g=group(p,x,-y,2);ao(c,x,y,204,186,20,21,.72);rr(c,x-112,y-99,244,198,3,white,4);
 box(g,0,0,40,193,180,78,0x29292c,9);
 box(g,-5,0,78,185,178,25,mat(0xc7bfa6,.46,.68),7);
 for(let n of [-1,1]){cyl(g,n*70,n*67,92,10,3,0x24252a);cyl(g,23,n*93,10,19,10,steel);for(let y2 of [-44,0,44]){if(n<0)continue;box(g,109,y2,30,44,15,16,steel,3);box(g,127,y2,18,12,15,36,steel,3);dot(g,132,y2,5,12,steel)}}
 cyl(g,-5,0,105,62,27,steel,6);tor(g,-5,0,116,49,4,darkmetal);cyl(g,-5,0,143,42,56,0x555655);
 let cap=live(group(g,-5,0,169));cyl(cap,0,0,50,32,110,ink);
 for(let j=0;j<18;j++){let a=j*tau/18;box(cap,Math.sin(a)*32,Math.cos(a)*32,50,7,11,108,0x282a2e,1.9).rotation.z=-a}
 for(let s of [-1,1])box(cap,s*17,0,108,21,43,5,0x313239,2);
 box(cap,0,0,106,9,65,3,0x0c0d0f);box(cap,0,22,108,6,17,2,0xbbb6a8,1);
 compact(cap);pots3[i-1]=cap;
 if(i<=2){hit(p,x-5,-y,215,93,93,154,()=>('POT'+i+' · xoay bằng chuột, giữ Shift để chỉnh từng Ω'),()=>movePot(i,5),{dial:'pot'+i});
 targetPad(p,x+132,y,20,41,'P'+i,'Chân giữa POT'+i,true);
 for(let d of [-1,1])targetPad(p,x+132,y+44*d,18,36,'P'+i+(d<0?'a':'b'),'POT'+i+(d<0?' · chân trên (a)':' · chân dưới (b)'),true)}
}
function ic(p,x,y,n=4,w=105){box(p,x,-y,28,w,n*23,50,0x23252a,7);for(let j=0;j<n;j++)for(let d of [-1,1]){let xx=x+d*(w/2+7),yy=-y+(j-(n-1)*.5)*23;box(p,xx,yy,13,19,12,24,steel,2);dot(p,xx+d*9,yy,2,7,steel)}cyl(p,x-w*.32,-y+n*7,54,6,2,0x444548)}
function hdr(p,x,y,n=3,d=1){
 for(let j=0;j<n;j++){box(p,x,-y-j*d*27,17,24,26,31,ink,3);box(p,x,-y-j*d*27,47,7,7,46,brass,1)}
 box(p,x,-y-d*14,58,26,51,53,0x252630,3)
}
function resistor(p,c,x,y,i){
 let col=(i===3?'1001':i===4?'101':i%2?'101':'1001');ao(c,x,y,49,24,3,5);
 box(p,x,-y,6,50,21,12,steel,2);box(p,x,-y,11,32,22,7,ink,1);
 for(let d of [-1,1])box(p,x+d*21,-y,10,9,21,9,steel,2);
 let a=surface(55,22);rr(a,0,0,55,22,0,'#17181b');print(a,col,27,12,17,'#fff');
 sticker(p,x,y,14.6,31,16,a);
 if(i==1||i==4)targetPad(p,x-22,y,16,36,'R'+i,'Đầu trái R'+i,true)
}
function makeKit(){
 let c=surface(1800,1680,1.6);pcbPaths(c);slab(pcb,900,-840,-12,1807,1688,22,0x22272c,25,5);
 for(let x of [43,1757])for(let y of [42,1638])riser(pcb,x,y,10);
 for(let [i,[x,y]] of [[119,189],[134,556],[325,189],[340,556],[920,200],[914,498],[143,689],[416,934],[339,689],[557,934],[907,689],[902,934],[870,1512],[870,1357]].entries())post(pcb,c,x,y,i+1);
 for(let [i,[x,y]] of [[194,350],[210,824],[1520,829],[1200,829],[1316,1119],[472,1192]].entries())rotPot(pcb,c,x,y,i+1);
 for(let [i,[x,y]] of [[649,177],[456,295],[657,869],[794,869],[1051,1210],[1051,1285],[1051,1360],[1051,1435],[1544,1251],[1544,1327],[1544,1404],[536,1543],[680,1543],[749,1543]].entries())resistor(pcb,c,x,y,i+1);
 for(let [x,y,n] of [[522,524,2],[1374,234,3],[1524,234,2],[1666,234,2],[1504,1094,2],[1650,1094,2],[714,1172,3]]){ao(c,x,y,133,102,7,14);let q=jst(pcb,x,y,n,15);if(x==522){j1=q;hit(pcb,x,-y,81,143,105,156,'J1 · nguồn 12 V của hai mạch khuếch đại',toggleJ,{jack:true})}}
 for(let [x,y,n] of [[1197,410,6],[1244,410,6],[1197,596,5],[1244,596,5],[1342,688,3],[1424,371,2],[1472,371,2],[1120,1197,3],[268,1265,3],[268,1480,3]])hdr(pcb,x,y,n);
 for(let [x,y] of [[1096,200],[1150,675],[1679,548],[1679,650],[191,1243],[177,1492],[1607,1510],[1101,1541]]){box(pcb,x,-y,2,55,55,4,0x988650);cyl(pcb,x,-y,6,16,6,steel)}
 for(let y of [1251,1327,1403]){cyl(pcb,1644,-y,22,24,44,ruby);dot(pcb,1644,-y,43,23,mat(0xb71a15,.19))}
 ic(pcb,1640,380,4,112);ic(pcb,1428,1352,8,109);ic(pcb,1305,1352,8,78);
 noise(c,14);sticker(pcb,900,840,0,1800,1680,c);blob(scene,-7,116,185,176,.46);blob(scene,-7,116,181,166,.24);
 hit(pcb,900,-840,-6,1790,1670,10,'Xem gần KIT 19',()=>view('kit'),{back:true});compact(kit)
}
function makeSupply(){
 let p=psb,c=surface(70,136,12);rr(c,0,0,70,136,2,'#272932');slab(p,35,-68,-1.08,71,137,2,0x1a2126,2,.34);
 const t=(x,y,label,s=2.3)=>print(c,label,x,y,s,white,'500');
 t(35,5,'POWER SUPPLY',4);t(12,9,'DC1');t(47,9,'V_IN');t(62,10,'T5');t(62,24,'T6');
 for(let a of [4,66])for(let b of [4,132]){cyl(p,a,-b,-6,3.4,12,0xbfbab1,6);cyl(p,a,-b,1.6,3,3.2,0xccccbf,6);cyl(p,a,-b,3,1.5,1.4,brass)}
 box(p,10,-16,5,18,11,10,ink,1);let dc=group(p,0,-16,6);dc.rotation.y=-PI/2;for(let [z,r,d,m] of [[1,4.8,2,ink],[3,2.8,4,steel],[16,5.5,24,rubber],[32,3.8,12,ink]])cyl(dc,0,0,z,r,d,m);
 for(let i=0;i<7;i++)tor(dc,0,0,12+i*1.55,5.37,.44,rubber);
 for(let a of [19,51]){box(p,a,-43,6,9,31,11,0x34363c,.5);for(let i=0;i<6;i++)box(p,a,-29-i*5,.9,11,1,1,steel)}
 for(let [x,y] of [[36,24],[8,48],[60,53]]){cyl(p,x,-y,3.2,2.85,6,0x353741);cyl(p,x,-y,6.42,2.39,.5,steel);box(p,x,-y,6.74,4,.25,.12,darkmetal)}
 for(let [i,[x,y,n]] of [[30,15,'SW3'],[7,37,'SW2'],[61,39,'SW1'],[35,72,'SW4']].entries()){t(x,y-6,n);box(p,x,-y,2,9,9,4,0x34353b,.42);box(p,x,-y,4.5,7.6,7.6,1.3,steel,.4);let b=live(box(p,x,-y,6.4,5.3,5.3,3,0xd1cacc,.67));psKeys.push(b);hit(p,x,-y,7,9,9,9,'Công tắc '+['V_IN','5 V','3,3 V','±12 V'][i]+' · mô phỏng',()=>togglePS(i))}
 for(let [x,y] of [[29,25],[29,33],[38,33],[38,42]]){cyl(p,x,-y,1,2.8,2,0x512629);let m=new T.MeshStandardMaterial({color:0x8f1a0f,roughness:.33});live(dot(p,x,-y,2.75,2.4,m));let q=surface(64,64,1),gr=q.createRadialGradient(32,32,1,32,32,31);gr.addColorStop(0,'rgba(255,130,30,.98)');gr.addColorStop(.31,'rgba(255,35,12,.56)');gr.addColorStop(1,'rgba(240,0,0,0)');q.fillStyle=gr;q.fillRect(0,0,64,64);let sm=new T.SpriteMaterial({map:texture(q,true).map,transparent:true,depthWrite:false,blending:T.AdditiveBlending});let gl=new T.Sprite(sm);gl.position.set(x,-y,5.2);gl.scale.setScalar(19);p.add(gl);psL.push([m,gl])}
 for(let [x,y,n] of [[28,43,'V_IN'],[28,53,'5V'],[38,53,'3.3V'],[38,63,'±12V']]){rr(c,x-5,y-5,10,10,0,white,.2);t(x,y,n)}
 for(let [x,y] of [[60,15],[60,26],[7,65],[18,65],[53,65],[64,65]]){box(p,x,-y,.32,5,5,.65,brass);cyl(p,x,-y,.63,.87,.6,ink)}
 t(9,61,'T3');t(20,61,'T4');t(51,61,'T1');t(64,61,'T2');
 for(let [a,l] of [[12,'CE122'],[58,'CE124']]){
  rr(c,a-9,75,18,41,1,white,.34);t(a,79,l,3.4);
  for(let j=0;j<2;j++){t(a,84+16*j,(j?'5V':'3.3V')+'–'+l,1.96);jst(p,a,91+16*j,2,1.16,true)}
  cyl(p,a,-58,2,1.6,9,0x6287bb).rotation.y=PI/2;
  for(let j=0;j<4;j++)cyl(p,a+j*1.5-2,-58,2,1.64,.53,j?0x73331c:brass).rotation.y=PI/2;
 }
 box(p,35,-101,2.1,17,49,1.9,0x375a54,.46);for(let j=0;j<6;j++)for(let x of [29,41])box(p,x,-84-j*7,3.6,3.7,2,1.6,steel,.36);
 box(p,35,-102,6,11,13,6,0x282a2f,1.5);box(p,31,-90,4,5,6,3,ink,.4);for(let j of [0,1,2])box(p,35,-113-3*j,4,8,2,2,0x968265,.45);
 t(22,123,'−12V');t(46,123,'+12V');c.save();c.translate(23,98);c.rotate(-PI/2);t(0,0,'+5V TO ±12V',2.6);c.restore();
 jst(p,35,131,3,1.25);psA=jst(p,43,16,2,1.22,true);hit(p,43,-16,9,10,12,12,'V_IN · dây hai lõi sang J1',toggleJ,{jack:true});
 t(16,130,'◉    8835A',2.4);t(54,128,'◈',6);
 noise(c,9);sticker(p,35,68,0,70,136,c);hit(p,35,-68,-1,68,135,2,'Xem bo nguồn',()=>view('supply'),{back:true});
 blob(scene,-152,88,72,140,.58,.064);compact(supply);
 let start=place(dc,0,0,37);tube(scene,[start,[-247,11,5],[-309,3,-12],[-362,3,-59],[-394,3,-163],[-456,8,-141],[-478,58,-135],[-498,66,-135]],2.5,rubber)
}


function makeVOM(){
 const p=vm,c=surface(95,186,11),text=(x,y,t,s=2.9,col=white)=>print(c,t,x,y,s,col,'bold');
 slab(p,47.5,-93,-20,101,192,42,0x71bfd8,13,4);slab(p,47.5,-93,-5,94,184,12,0x55565c,11,2.5);
 rr(c,0,0,95,186,10,'#53555d');rr(c,3,3,89,70,8,'#282b2d');rr(c,6,14,83,42,3,'#191d1d');
 text(23,9,'ZOYI®',6);text(69,9,'VC17B+ TRMS',4.2);vmMap=sticker(p,47.5,34.6,1.45,78,36,vmc,true).material.map;
 for(let [i,n] of ['RANGE','REL △','MAX/MIN','Hz %'].entries()){let x=16+i*20.7;ao(c,x,64,16,9,2,2);slab(p,x,-64,2.4,16,8.9,4.1,i==3?0x839dbc:0x41484d,1.4,.6);let a=surface(16,9,13);textOnCap(a,n);let f=sticker(p,x,64,4.51,16,9,a);f.material.transparent=true;hit(p,x,-64,3,18,10,6,n,()=>vmMode(i))}
 for(let [x,n,m] of [[12,'SELECT',0xf0cf5d],[83,'HOLD / ☀',0x505962]]){text(x,76,n);cyl(p,x,-84,2,5.8,4,ink);cyl(p,x,-84,4,5.3,4,m);hit(p,x,-84,4,13,13,8,n,()=>vmMode(x==12?4:5))}
 text(10,141,'CE',6);text(17,149,'6000 COUNTS',2.8);
 let cx=47.5,cy=116;circle(c,cx,cy,35,'#43464c');circle(c,cx,cy,32,'#262b30');
 for(let [j,ang] of meterAngles.entries()){
  let x=cx+39*Math.sin(rad(ang)),y=cy-39*Math.cos(rad(ang));text(x,y,['OFF','V~','V⎓','mV','Ω','┤├','A','mA','μA','°C'][j],3.8);circle(c,cx+34*Math.sin(rad(ang)),cy-34*Math.cos(rad(ang)),.66,'#d6d2c8');
  hit(p,x,-y,1.6,11,12,4,'VOM · '+meterModes[j],()=>vmSet(j),{vmPos:j})
 }
 text(47,73.5,'▷│    )))',2.45,'#f0d066');
 dialV=live(group(p,cx,-cy,1.2));cyl(dialV,0,0,3,31,6,0x525861,64,30);cyl(dialV,0,0,6.9,28,3.8,0x777b81,64,25);
 slab(dialV,0,0,11,17,54,11,0x595e68,7,2.3);slab(dialV,0,0,16.4,9,54,3,0x696e74,3,1);
 box(dialV,0,22,18.1,1.6,8,.5,0xf2edda,.22);
 compact(dialV);hit(p,cx,-cy,10,52,52,18,()=>('VOM · '+meterModes[vmState]+' · lăn chuột đổi thang'),()=>spinVm(1,true),{dial:'vom'});
 for(let i=0;i<4;i++){let x=14+i*22.5;text(x,156,['20A','mA μA','COM','V Ω Hz'][i],3.4);circle(c,x,168,8,'#33363c');cyl(p,x,-168,2.3,7,4.9,i==2?ink:ruby);cyl(p,x,-168,4.96,5.8,1,ink);cyl(p,x,-168,5.5,3.4,.5,brass);cyl(p,x,-168,5.77,2.7,.3,ink);sockets[i]=group(p,x,-168,5);
 hit(p,x,-168,9,16,16,13,'VOM · '+['20 A','mA μA','COM','V Ω Hz'][i],()=>vmPlug(i),{vmJack:i})}
 text(28,180,'FUSED      CAT III 600V',2.6);noise(c,8);
 let front=sticker(p,47.5,93,1.18,95,186,c);front.material.alphaTest=.7;
 hit(p,47.5,-93,0,94,182,2,'Xem gần đồng hồ VOM',()=>view('vom'),{back:true});
 blob(scene,-262,120,102,201,.6,.115);compact(p)
}
function textOnCap(c,n){print(c,n,8,4.5,2.9,white,'bold','center','Arial',14.4)}
function seven(c,x,y,s,on,dim){
 let mapping={'0':'abcdef','1':'bc','2':'abged','3':'abgcd','4':'fgbc','5':'afgcd','6':'afgcde','7':'abc','8':'abcdefg','9':'abcdfg','-':'g','O':'abcdef','L':'fed',' ':'','r':'eg','E':'agdef'};
 let seg=[[6,1,41,1],[46,6,46,42],[46,51,46,85],[6,90,41,90],[1,51,1,85],[1,6,1,42],[6,46,41,46]];
 c.save();c.translate(x,y);c.transform(1,0,-.045,1,3,0);c.lineCap='butt';for(let [i,a] of seg.entries())line2(c,a,(mapping[s]||'').includes('abcdefg'[i])?on:dim,7);c.restore()
}
function paintVm(){
 let c=vmc,res=vmRead();if(hold)res=hold;let [s,u,modeText]=res;let tone=vmIndex?(vmGlow?'#ff9b3a':'#c97a36'):(vmGlow?'#c3e8f5':'#afb7aa');rr(c,0,0,360,157,0,tone);if(vmState){let clean=s.replace('.','').padStart(5,' '),n=s.indexOf('.');for(let i=0;i<5;i++)seven(c,10+61*i,31,clean[i],vmIndex?'#351f15':'#242c2b',tone);if(n>=0)circle(c,7+61*(5-s.length+1+n),121,5,'#1b2627');
 print(c,modeText,330,60,18,'#303c35');print(c,u,328,95,23,'#2e3937');print(c,hold?'HOLD':'AUTO',147,142,15,'#35423b');print(c,vmRel?(vmIndex?'NULL':'REL △'):'',57,14,15,'#26372b');if(vmTone)print(c,vmTone===1?' )))':'▷│',310,20,16,'#343b3b');if(vmIndex&&s!='OL'){let n=Math.abs(parseFloat(s));if(n>0){while(n>=6)n/=10;for(let j=0;j<Math.round(n*9);j++)rr(c,6+j*2.1,140,1.5,7,0,'#532f1e')}}}
 if(!flat5){vmMap.needsUpdate=true;dialV.rotation.z=-rad(meterAngles[vmState]??0);}
 let ready=vmPorts.every(Boolean);$('vmText').innerHTML=(!ready?'<b>Gắn phích vào đồng hồ</b><br>'+(!vmPorts[1]?'Đen → COM<br>':'')+(!vmPorts[0]?'Đỏ → VΩ':''):'<b>'+meterModes[vmState]+(vmTone===2?' · Diode':vmTone?' · Thông mạch':'')+'</b> '+(vmState?' · '+s+' '+u:'')+'<br>'+(vmState===4?(vmTone?'Bấm '+(vmIndex?'Shift':'SELECT')+' tới khi hiện Ω.':canOhm()?(ends[6]&&ends[7]?rfReady()?'Đã đạt Rf. Nhấc que khỏi KIT để xong bước 2.':'Đang đo. Lăn núm POT để chỉnh.':ends[6]?'Đặt que đen vào điểm còn lại.':'Chọn que đỏ ở dưới để đo POT.'):ohmBlock()):'Bấm ký hiệu hoặc lăn núm để đổi thang.'));
 $('unplugV').textContent=vmPorts.some(Boolean)?'Rút hai phích':'Lắp lại hai phích';
 for(let [i,l] of psL.entries()){let on=psOn[i];l[0].emissive.set(on?0xff3905:0x200000);l[0].emissiveIntensity=on?2.4:.24;l[1].visible=on;psKeys[i].position.z=on?5.82:7.3}
 for(let [i,o] of pots3.entries())o.rotation.z=i>1?i*1.34:rad(142-284*pots[i]/5000)
}
function boards(){makeKit();makeSupply();setupVm(0,makeVOM,vm);sockets=[];setupVm(1,makeKeysight,keyVM);useVm(0,true)}

function makeKeysight(){
 const p=keyVM,c=surface(95,186,11),txt=(x,y,s,h=3,k=white,w=80)=>print(c,s,x,y,h,k,'bold','center','Arial',w);
 const orange=0xf48b29,blk=0x21262d,sun='#ffaf4d';
 slab(p,47.5,-93,-21,99,190,41,orange,12,5);slab(p,47.5,-93,-4.8,90,179,10,blk,9,2.6);
 rr(c,3,3,89,180,9,'#23272c');rr(c,4,6,87,46,6,'#101719');rr(c,9,15,77,35,2,'#100e0c');
 txt(47.5,5,'Vsense',2.75);txt(29,11,'∿  KEYSIGHT',4.25);txt(58,11,'U1233A',3.85);txt(76,11,'True RMS',2.5);
 vmMap=sticker(p,47.5,32.4,1.5,75.6,31.8,vmc,true).material.map;
 let caps=[['Δ Null\nRecall','Max\nMin','Range\nAuto'],['HOLD\nLog','☀','Esc  Shift']];
 for(let j=0;j<2;j++)for(let i=0;i<3;i++){
  let id=[[1,2,0],[5,6,4]][j][i],x=20+i*27.5,y=59+13.3*j,r=i==1?5.3:2.6,w=i==1?11:21,t=caps[j][i];
  let a=surface(w,11,14);print(a,t,w/2,5.5,id==6?5:3.4,'#fff','bold','center','Arial',w-1);
  ao(c,x,y,w,10,r,1);slab(p,x,-y,2.7,w,10.8,5.3,j&&i!=1?(i==0?0x378ab7:orange):0x44494c,r,.8);
  let o=sticker(p,x,y,5.47,w,11,a);o.material.transparent=true;
  hit(p,x,-y,4,w,12,7,t.replace('\n',' '),()=>vmMode(id),{vmKey:id})
 }
 txt(75,81,'Vsense',3.1,sun);txt(28,145,'10 A MAX',3.35);txt(28,149,'FUSED',2.85);txt(69,145,'CAT III 600 V',3.3);
 const cx=31.7,cy=113.6;
 circle(c,cx,cy,29.8,'#0b0f11');circle(c,cx,cy,28.7,'#55504c');
 for(let j of [10,0,1,2,4,11,5,6,8]){
  let a=rad(orangeAngles[j]),x=cx+33.4*Math.sin(a),y=cy-33.4*Math.cos(a);
  txt(x,y,({10:'VᶻLow',0:'OFF',1:'~V',2:'⎓V',4:'Ω',11:'▷│',5:'┤├',6:'⎓A',8:'⎓μA'})[j],j==10?3.1:3.85,white,10.3);
  if([1,4,5,6,8].includes(j))txt(x+7.7,y,j==4?')))':j==5?'°C':'Hz',2.7,sun);
  circle(c,cx+29.3*Math.sin(a),cy-29.3*Math.cos(a),.49,'#eee0be');
  hit(p,x,-y,1.7,10,10,4,'VOM · '+meterModes[j],()=>vmSet(j),{vmPos:j})
 }
 dialV=live(group(p,cx,-cy,1.4));cyl(dialV,0,0,3.7,27.6,7,0xbd5811,64,27);
 cyl(dialV,0,0,8,26.7,5.3,orange,64,25.3);
 for(let i=0;i<36;i++){let a=i*tau/36;cyl(dialV,26.7*Math.cos(a),26.7*Math.sin(a),6,.95,7.5,0xe77b19,8)}
 slab(dialV,0,0,13,20,50,10,orange,6,2.6);slab(dialV,0,0,17.3,12,49.3,3.8,0xf5942b,4,1.5);
 cyl(dialV,0,19,19.5,1.82,.72,0xfff6dd);compact(dialV);
 hit(p,cx,-cy,10,46,46,18,()=>('VOM · '+meterModes[vmState]+' · lăn chuột đổi thang'),()=>spinVm(1,true),{dial:'vom'});
 for(let [i,x,t] of [[0,22,'A'],[2,47.5,'COM'],[3,73,'V Ω μA']]){
  txt(x,155,t,4);circle(c,x,167,8.6,'#484d54');cyl(p,x,-167,2.4,7.5,4.8,ink);
  cyl(p,x,-167,4.9,5.6,.6,i==2?0x6c7273:ruby);cyl(p,x,-167,5.35,4.7,.52,ink);
  cyl(p,x,-167,5.67,3.4,.5,brass);cyl(p,x,-167,6,2.8,.4,ink);sockets[i]=group(p,x,-167,5.6);
  hit(p,x,-167,9,16,16,13,'VOM · '+t,()=>vmPlug(i),{vmJack:i})
 }
 txt(34,170,'⚠',5);txt(60,170,'⚠',5);
 noise(c,7);let front=sticker(p,47.5,93,1.18,95,186,c);front.material.alphaTest=.7;
 hit(p,47.5,-93,0,90,179,2,'Xem gần đồng hồ VOM',()=>view('vom'),{back:true});compact(p)
}
