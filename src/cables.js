let leadModels=[],cords=group(),cordKey='',plugHeads=[],wiresReady=false,drift=null,cpower=[],vmHeads=[];
const blackPVC=mat(0x202226,.52),redPVC=mat(0xcc211b,.48),jwer=mat(0xb30e0a,.4),leadColors=[0xe53625,0x36393c,0xffc136,0xffc136,0x25aef9,0x25aef9,0xeb342a,0x292d31];
let padsPark=[[12,6,226],[12,6,257],[102,6,103],[110,4,151],[99,6,185],[124,4,212],[-129,6,168],[-153,6,166]];
const kitDirs=[[-.85,.62,-.44],[-.85,.57,.24],[.94,.29,-.39],[.4,.74,.63],[.94,.30,.15],[.83,.71,.55],[.42,.84,.63],[-.58,.85,.61]],parkDirs=[[-1,0,.08],[-1,0,.08],[1,0,-.14],[1,0,.02],[1,0,-.19],[1,0,-.02],[-.38,0,.96],[-.38,0,.96]];
function banana(i){
 let p=group(),m=i?ink:redPVC;
 cyl(p,0,0,7,5.5,16,m);cyl(p,0,0,16,5.55,2,m);cyl(p,0,0,-2,3.3,11,steel);
 let a=group(p,0,-12,12);a.rotation.x=PI/2;cyl(a,0,0,0,4,22,m,24,3);for(let j=0;j<6;j++)tor(a,0,0,j*1.8,3.3-j*.11,.22,m);
 hit(p,0,0,10,14,14,19,i?'VOM · que đen, COM':'VOM · dây đỏ',()=>vmPlug(i?2:redJack),{vmPlug:i});
 compact(p);return p
}
function bncPlug(i){
 let p=group(),ring=[0x696e74,0xfcce43,0x459add][i];
 cyl(p,0,0,3,6.6,14,steel);cyl(p,0,0,12,7,7,darkmetal);
 for(let j=0;j<25;j++){let a=tau*j/25;box(p,6.99*Math.cos(a),6.99*Math.sin(a),12,.84,.84,6.85,steel,.2).rotation.z=a}
 cyl(p,0,0,18,6,6,rubber);cyl(p,0,0,23,5.6,6,rubber,32,4.1);cyl(p,0,0,18,6.18,2,ring);
 cyl(p,0,0,32,4.2,14,blackPVC,24,2.7);
 for(let j=0;j<5;j++)tor(p,0,0,25+j*2.45,4.12-j*.29,.29,blackPVC);
 cyl(p,0,0,-4,5.25,2,ink);cyl(p,0,0,-5,3.85,1.7,ivory);cyl(p,0,0,-6,.58,5,brass);
 hit(p,0,0,18,16,16,42,()=>portText(i?i+1:Math.max(genPort,0)),()=>portClick(i?i+1:Math.max(0,genPort)),{plug:i});
 compact(p);return p
}
function clip(i){
 let p=group(),m=i==0?redPVC:blackPVC;
 for(let j of [-1,1]){
  let q=box(p,j*1.65,0,6.2,1.2,4.4,13,steel,.3);q.rotation.y=j*.18;
  for(let k=0;k<6;k++)box(p,j*(.56+.25*k),0,1.28*k,.96,4.4,.58,steel,.1).rotation.y=j*PI*.22;
  box(p,0,j*2.1,14,6,1,9,steel,1);
  let pivot=cyl(p,0,j*3,14,1.46,2.2,darkmetal);pivot.rotation.x=PI/2
 }
 cyl(p,0,0,21,5.6,12,m,20,4.8);cyl(p,0,0,29,4.85,6,m,20,3.1);cyl(p,0,0,33,3.26,4,m);
 for(let n=0;n<4;n++)tor(p,0,0,20+n*1.7,5.4-.1*n,.22,m);
 if(i==3||i==5){cyl(p,0,0,30,4.6,2,leadColors[i]);p.scale.setScalar(.86)}
 return p
}
function scopeProbe(i){
 let p=group(),band=leadColors[i];
 cyl(p,0,0,2,.45,6,steel);tor(p,0,0,0,1.02,.38,steel).rotation.x=PI/2;
 cyl(p,0,0,9,1.6,14,blackPVC,24,2.7);cyl(p,0,0,16,3.25,4,darkmetal);
 cyl(p,0,0,25,3.34,15,rubber,30,4.2);cyl(p,0,0,35,4.3,5,band);
 cyl(p,0,0,38,7.8,2,blackPVC);tor(p,0,0,38,7.5,.78,ink);
 cyl(p,0,0,56,5,34,blackPVC,32,5.1);box(p,0,4.58,56,4,1.55,18,ink,.62);
 const j=(i-2)/2,slider=live(box(p,0,5.75,51,4,1.2,6,0x949596,.5));
 lampButtons.push(()=>slider.position.z=probeReal[j]===10?51:61);
 hit(p,0,5.8,56,9,5,20,()=>('Đầu dò CH'+(j+1)+' · ×'+probeReal[j]+' · bấm để gạt'),()=>toggleProbe(j),{probeSwitch:j});
 cyl(p,0,0,75,5.3,4,band);cyl(p,0,0,79,4.9,5,ink);
 cyl(p,0,0,89,4.7,17,rubber,24,2.5);for(let j=0;j<6;j++)tor(p,0,0,82+j*2.5,4.5-.303*j,.38,blackPVC);
 return p
}
function testPen(i){
 let p=group(),m=i==6?redPVC:ink;
 cyl(p,0,0,2,.15,4,steel,18,.91);cyl(p,0,0,10,.92,12,steel);cyl(p,0,0,22,2.22,12,m,25,3.4);
 cyl(p,0,0,35,3.45,14,m,24,5.5);cyl(p,0,0,44,8.8,3,m);tor(p,0,0,44,8.4,.72,m);cyl(p,0,0,73,5.1,57,m,24,5.86);
 for(let q=0;q<7;q++)tor(p,0,0,52+q*2.43,5.04+.025*q,.36,m);
 cyl(p,0,0,108,5.83,14,m,24,3.55);cyl(p,0,0,119,3.6,9,m,24,2.25);
 return p
}
function cableParts(){
 for(let i=0;i<8;i++){
   let pen=i>5,probe=i==2||i==4,p=pen?testPen(i):probe?scopeProbe(i):clip(i),size=pen?122:probe?96:34;
   hit(p,0,0,size/2,i<2?19:13,i<2?18:13,size+4,()=>leadName(i)+' · bấm để chuyển, kéo thả vào chân',()=>arm(i),{lead:i});compact(p);leadModels.push(p)
 }
 for(let i=0;i<3;i++)plugHeads.push(bncPlug(i));
 for(let i=0;i<4;i++){let head=group();box(head,0,0,0,8.8,6,9,ivory,.5);box(head,0,2.9,.7,3.9,1.3,6,bone,.27);for(let k of [-1,1])cyl(head,k*1.58,0,4.3,1.42,.77,rubber);hit(head,0,0,1,11,10,12,()=>i<2?'Dây nguồn · '+switchVoltage()+' V':'Dây nguồn · '+unselectedVoltage()+' V',()=>toggleJ(i<2?jackFor(switchVoltage()):otherJack),{jack:true});cpower.push(head);if(i<2)vmHeads.push(banana(i))}
 addNotebook();wiresReady=true
}
const anchor=(obj,z=0,x=0,y=0)=>place(obj,x,y,z);
function reroute(){
 if(!wiresReady)return;
 let hash=JSON.stringify([ends,genPort,portOn,vmPorts,redJack,vmIndex,plugged,otherJack,selectPort,testing,!!drift]);if(hash==cordKey&&!drift)return;
 cordKey=hash;for(let t of cords.children)if(t.userData.tube)t.geometry.dispose();cords.clear();
 let wirePath=(p,r=1.9,m=blackPVC)=>tube(cords,p,r,m,drift?24:70);
 let headEnds=[],startEnds=[];
 let freeTip=V(-108,6,151),orientTip=new T.Quaternion().setFromUnitVectors(Z,V(-.27,0,-1).normalize());
 // Detachable BNC leads and clips
 for(let [i,p] of plugHeads.entries()){
 let slot=i?i+1:genPort,connected=i?portOn[i-1]:genPort>=0;
 let start=connected?anchor(bncs[slot]):V([-95,117,195][i],7.5,2+i*6),axis=connected?bncs[slot].getWorldQuaternion(new T.Quaternion()):new T.Quaternion().setFromUnitVectors(Z,V(.88,0,.35).normalize());
 p.position.copy(start);p.quaternion.copy(axis);startEnds.push(anchor(p,38))
 }
 for(let [i,p] of leadModels.entries()){
 let test=testing&&i<4,over=drift&&drift.i==i,n=ends[i],a=over?drift.at:test?V(i%2?-14:-58,25,10+i%2*18):n?n.startsWith('Nguồn')?V(n=='Nguồn+'?-1.55:1.55,0,-4.6).applyQuaternion(orientTip).add(freeTip):anchor(pads[n].spot):V(...padsPark[i]),dir=V(...(n||over||test?kitDirs[i]:parkDirs[i]));
 if(i>=6&&n?.startsWith('Nguồn'))dir.set(n=='Nguồn+'?.55:-.58,.91,.72);
 if(test)dir=V(i<2?-.95:.95,.16,i<2?.08:.15);
 if(i>=6&&n?.startsWith('P')){
  const other=ends[13-i];
  // Fan out by pad order, even if the user swaps red and black.
  if(!drift&&other?.startsWith(n.slice(0,2))){
   const dz=a.z-anchor(pads[other].spot).z;
   dir.set(.76,1,.66*(Math.sign(dz)||(i===6?-1:1)))
  }else dir.set(.43,.94,.54)
 }
 if(i>=6&&n&&n.startsWith('R'))dir.set(.76,.91,-.37);
 if(n&&i<6&&Number(n.slice(1))>=7){if(i==2)dir.z=-.14;if(i==4)dir.z=.21;if(i==5)dir.z=.54}
 if(n&&i>=6){let other=ends[13-i],q=other&&anchor(pads[other].spot);if(q&&q.distanceTo(a)<50){let side=Math.abs(a.z-q.z)>2?Math.sign(a.z-q.z):(i===6?-1:1);dir.set((i===6?.59:-.59),1,side*.58)}else dir.set(i===6?.7:-.7,.96,.53)}
 dir.normalize();p.position.copy(a);p.quaternion.setFromUnitVectors(Z,dir);headEnds.push(anchor(p,i>5?122:i==2||i==4?96:34));
 }
 let go=startEnds[0],node=V(-165,49,4);wirePath([go,go.clone().add(V(-2,0,13)),[-107,66,32],[-136,62,29],node],2.28);
 dot(cords,...node.toArray(),3.1,rubber);
 for(let i=0;i<2;i++){
 let end=headEnds[i],rest=leadModels[i];let pts=ends[i]||testing||drift?.i==i?(i?[[-182,44,24],[-182,36,69],[-149,38,104]]:[[-178,48,13],[-155,37,26]]):[[-190+i*10,16,7],[-203+i*11,3,51],[-197+i*10,3,169],[-164-i*12,3,232+i*15],[-110,3,266+i*24],[-60,3,239+i*26]];
 wirePath([node,...pts,anchor(rest,45),end],1.27,i?blackPVC:jwer)
 }
 for(let i=0;i<2;i++){
 let j=i?4:2,connected=ends[j]||drift?.i==j||(!i&&testing),end=headEnds[j],start=startEnds[i+1],offset=i*21;
 let path=i?[[287,13,6],[341,4,51],[345,2.2,114],[304,2.3,154],[248,2.45,167]]:[[229,13,2],[291,5,23],[316,2.3,74],[300,2.2,113],[256,2.2,122]];
 if(connected){let low=Number(ends[j]?.slice(1))>=7;path.push(...(i?(low?[[205,4,159],[160,23,143],[131,45,133]]:[[188,4,151],[159,11,108],[136,33,78]]):(low?[[213,4,125],[148,11,98],[99,28,52],[63,50,59]]:[[209,3,123],[142,6,97],[111,20,37],[75,37,3]])))}
 wirePath([start,start.clone().add(V(3,-1,11)),...path,anchor(leadModels[j],115),end],1.88);
 let clipH=leadModels[j+1],b=headEnds[j+1],a=anchor(leadModels[j],17);
 let mid=a.clone().lerp(b,.5);if(ends[j]||ends[j+1]||drift?.i==j||drift?.i==j+1||(!i&&testing)){
 mid.add(V(i?39:34,12,i?16:4));let f=anchor(clipH,47);wirePath([a,a.clone().add(V(13,8,4)),mid,f.clone().add(V(16,6,1)),f,b],1.09)
 }else{mid.add(V(53,-1,7));wirePath([a,mid,anchor(clipH,58),b],1.09)}
 }
 for(let i=0;i<2;i++){
 let hd=vmHeads[i];hd.position.copy(vmPorts[i]?anchor(sockets[i?2:redJack]):V(-203+i*23,9,256));hd.quaternion.copy(vom.quaternion);
 let from=anchor(hd,12,0,-22),to=headEnds[i+6],inUse=ends[i+6]||drift?.i==i+6;
 let bends=i?[[-248,7,267],[-220,2.3,302]]:[[-204,8,265],[-185,2.6,291]];
 if(look==='supply')bends.push(i?[-132,14,316]:[-64,4,302],i?[-186,56,256]:[-39,68,243]);else if(inUse)bends.push(i?[-17,4,323]:[12,3,264],i?[-100,58,209]:[22,50,171]);else bends.push([-118-i*7,2.5,309+i*22],[-134-i*6,3,362+i*18],[-188-i*20,3,345+i*23]);
 wirePath([from,from.clone().add(V(2,-2,13)),...bends,anchor(leadModels[i+6],135),to],1.67,i?ink:redPVC).userData.vmwire=true
 }
 for(const [i,h] of cpower.entries())h.visible=!!circ.ps&&(i<2||!!otherJack);
 if(circ.ps)for(const [i,j] of [plugged,otherJack].entries()){
  if(i&&!j)continue;
  const voltage=i?unselectedVoltage():switchVoltage();
  const sourceJack=voltage===5?psB:psA,target=powerJacks[j||jackFor(voltage)];
  const src=cpower[2*i],dest=cpower[2*i+1];
  src.position.copy(anchor(sourceJack,9));src.quaternion.copy(sourceJack.getWorldQuaternion(new T.Quaternion()));
  dest.position.copy(j?anchor(target,9):freeTip);dest.quaternion.copy(j?target.getWorldQuaternion(new T.Quaternion()):orientTip);
  for(const d of [-1,1]){
   const a=anchor(src,4,1.55*d),b=anchor(dest,4,1.55*d);
   const path12=[[-118,61,34+d*1.4],[-71,67,43+d*1.4],[-47+d*1.5,50,63]];
   const path5=[[-119,57,152+d*1.4],[-99,70,105+d*1.4],[-69+d*1.5,56,76]];
   const middle=j?(voltage===5&&circ.j5?path5:path12):[[-115+d*1.4,31,53],[-106+d*1.4,4,102],[-112+1.5*d,4,127]];
   wirePath([a,a.clone().add(V(4,9,0)),...middle,b.clone().add(j?V(0,9,-3):V(-2,0,-9)),b],1.19,d<0?jwer:ink).userData.supplyWire=true
  }
 }
 renderer.shadowMap.needsUpdate=true
}
function addNotebook(){
 const p=group(scene,226,1.45,219);p.rotation.order='YXZ';p.rotation.y=-.16;p.rotation.x=-PI/2;
 let c=surface(152,106,9);rr(c,0,0,152,106,0,'#fbf9ee');
 for(let i=0;i<21;i++)line2(c,[1,5*i+2,151,5*i+2],'#c9d4e0',.115);
 for(let i=0;i<30;i++)line2(c,[5*i+2,1,5*i+2,105],'#c9d4e0',.115);
 for(let i=0;i<3;i++)slab(p,i*.7,0,-.95+i*.3,152,106,.3,0xf6f3eb,.48,.05).rotation.z=i*.011;
 const txt=(a,x,y,size=4.1)=>print(c,a,x,y,size,'#182f52','600','left','Segoe UI');
 txt('CE124     /     LAB 0'+lab,12,12,5);txt('KIT  0019',116,12,3.7);line2(c,[12,18,141,18],'#132d4a',.35);
 txt(subjects[lab].name.toUpperCase(),12,27);
 for(let i of [0,1]){let x=13+i*73;for(let j=0;j<2;j++){let arr=[];for(let n=0;n<230;n++)arr.push(x+n*.225,46+Math.sin(n*.051)*((i||!j)?1:-1)*(j?11:5));line2(c,arr,j?'#4678ab':'#bb4a24',.4)}
 txt(i?'Cùng pha':'Ngược pha',x,65,3.4)}
 txt('Vin   __________  Vpp          Vout   __________  Vpp',12,78,4);txt('Ghi thông số, dạng sóng và nhận xét.',12,90,3.9);
 noise(c,6);sticker(p,0,0,0,152,106,c);hit(p,0,0,1,148,104,3,'Mở phiếu đo',()=>openSheet(),{back:true});
 let pen=group(p,70,3,4.6);pen.rotation.x=PI/2;pen.rotation.y=.19;
 cyl(pen,0,0,0,4,113,0x1d3d65,24);cyl(pen,0,0,59,3.9,6,steel);cyl(pen,0,0,70,3.75,16,0x1f2b3d,24,.5);cyl(pen,0,0,78,.47,2,steel);cyl(pen,0,0,-46,4.1,32,ink);box(pen,0,5.1,-44,3,1.4,35,steel,.6);
 blob(scene,226,219,152,105,.17,-.16);compact(p)
}

