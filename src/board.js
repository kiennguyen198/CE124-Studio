const pcbSize=180,artSize=940,mm=pcbSize/artSize;
function pcbXY([x,y]) {return [x*mm,y*mm]}
function activeBox(){return circ.panel.map(v=>v*mm)}
function validChange(z) {
 if(circ.dcGen&&z.on){
  const high=(z.w==='DC'?z.o:z.v/2)*(z.hi?1:2);
  const dc=z.w==='DC'||(z.w==='Square'&&z.f===1&&Math.abs(z.duty-99.09)<.01&&z.o===0);
  if(!dc||high<0||high>7){say('Tắt Output trước khi chỉnh dạng phát. Q2 dùng mức DC từ 0 đến 7 V.');return false}
 }
 return true;
}
const hdpads={},powerJacks={},hselector={},potSpots={},capsHD={},markers={};
let lampLED=null,hideLeads=false;
// Visual aid only. Active pins and the electrical connections are unchanged.
function wiresHidden(){
 return hideLeads&&(look==='amp'||look==='kit')&&ends.some(Boolean);
}

const viewTitles={all:'Toàn bàn',gen:'Máy phát',scope:'Hiện sóng',vom:'VOM',supply:'Nguồn',kit:'KIT 19',amp:'Cắm dây'};
function listVisible(){
 const r=circ.nt.map(n=>'T'+n);
 if(circ.pot)r.push('POT'+circ.pot);
 if(circ.vH)r.push('H'+circ.vH);
 if(circ.j)r.push('J'+circ.j);
 if(circ.j5)r.push('J'+circ.j5);
 if(circ.hd.length)r.push(...circ.hd.map(i=>'HD'+i));
 return r;
}
function boardPin(k){
 if(k[0]==='T') {let n=asNum(k);
  if(!circ.nt.includes(n)){
   let other=circuits(lab).find(c=>c.nt.includes(n));
   if(!other)return;
   return say(mode==='exam'?'Chân này nằm ngoài nhóm đang thi.':k+' thuộc '+other.name+'. Đổi nhóm ở menu trên để đo chân này.');
  }
  if(active>=0)return connect(active,n);
  if(ends.includes(k))return pickLead(ends.indexOf(k));
  focusPin=n;
  return say(k+' · '+titleT(circ,n)+'. Chọn dây ở thanh dưới rồi chạm vào chân này.');
 }
 if(k.startsWith('HD'))return toggleHD(+k.slice(2));
 if(k[0]==='H')return changeVoltage();
 if(k[0]==='J')return toggleJ(+k.slice(1));
 if(k.startsWith('POT'))return potFocus();
}
function needLabel(k) {
 if(!liveMode())return false;
 let t=task();
 if(k[0]==='T')return active>=0&&expectedPin(active)===asNum(k);
 if(active>=0)return false;
 if(k[0]==='J')return needPS()&&!jackPresent(expectedJ())&&k==='J'+expectedJ();
 if(k.startsWith('HD'))return ((t.open===+k.slice(2))!==opened.has(+k.slice(2)));
 if(k[0]==='H')return selectPort!==wantedPS();
 return k.startsWith('POT')&&t.pot!=null&&!potReady();
}
function annotationPoints(coords,printed) {
 const layer=$('marks'),w=layer.clientWidth,h=layer.clientHeight;
 if(!['amp','kit'].includes(look)||w<10||h<10){layer.replaceChildren();return}
 const list=listVisible().filter(k=>showNames||needLabel(k)||active>=0&&k.startsWith('T')||k.startsWith('POT')||ends.includes(k));
 const data=list.map(k=>({k,pt:coords(k)})).filter(p=>p.pt&&p.pt[0]>0&&p.pt[0]<w&&p.pt[1]>0&&p.pt[1]<h);
 let locked=[],svg='',labels='';
 data.sort((a,b)=>Number(needLabel(b.k))-Number(needLabel(a.k))||a.pt[1]-b.pt[1]);
 for(let {k,pt:[x,y]} of data){
  const off=k.startsWith('HD')&&opened.has(Number(k.slice(2))),caption=off?k+' hở':k;
  let tw=(caption.length*7+13),th=22,bright=needLabel(k),used=ends.indexOf(k);
  let xx,yy,fit=false;
  const dirs=[[0,-23],[0,23],[26,0],[-26,0],[29,-20],[-29,20],[-29,-20],[29,20],[0,43],[0,-43],[-50,0],[50,0]];
  const printPoint=printed?.(k);
  if(printPoint&&Math.hypot(printPoint[0]-x,printPoint[1]-y)<110)dirs.unshift([printPoint[0]-x,printPoint[1]-y]);
  for(let [dx,dy] of dirs) {
   xx=bound(x+dx,tw/2+2,w-tw/2-2);yy=bound(y+dy,th/2+2,h-th/2-2);
   if(locked.some(([a,b,t])=>Math.abs(xx-a)<(tw+t)/2+4&&Math.abs(yy-b)<th+3))continue;
   if(data.some(({pt:[a,b]})=>Math.abs(xx-a)<tw/2+4&&Math.abs(yy-b)<th/2+4))continue;
   fit=true;break;
  }
  if(!fit&&!bright)continue;
  locked.push([xx,yy,tw]);
  let col=bright?'#44fac3':off?'#ffcb74':used>=0?leadColorsUI[used]:'#e9eff7';
  svg+='<line x1="'+x+'" y1="'+y+'" x2="'+xx+'" y2="'+yy+'" stroke="'+col+'" stroke-width="1.2"/><circle cx="'+x+'" cy="'+y+'" r="'+(bright?6:2.7)+'" fill="'+col+'" stroke="#123336" stroke-width="1"/>';
  labels+='<button class="tag '+(bright?'target':used>=0||off?'used':'')+'" data-pin="'+k+'" style="left:'+xx+'px;top:'+yy+'px;width:'+tw+'px;--tag:'+col+'" title="'+k+(k[0]==='T'?' · '+titleT(circ,asNum(k)):'')+'">'+caption+'</button>';
 }
 layer.innerHTML='<svg width="'+w+'" height="'+h+'">'+svg+'</svg>'+labels;
}

