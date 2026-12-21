const c3=$('canvas'),sg=surface(480,272,2),st=surface(384,290,2),displays=[{},{}],dials={},fg2=c3.getContext('2d');
let kitImg,screenMenu,vmIndex=0,vmTone=0,vmGlow=false,look='amp',scale=1,transform=()=>null;
function useVm(i,build=false){
 if(!build&&anyMeter())return say('Nhấc que khỏi KIT trước khi đổi đồng hồ.');
 if(!build&&i===vmIndex)return;
 vmIndex=i;if(!build){vmPorts=[false,false];active=-1;vmState=0;vmTone=0;vmRel=false;redJack=3;hold=null;render()}
}
function spinVm(d){chooseMeter(cycle(vmIndex?[0,1,2,4,11,5,6,8]:[0,1,2,3,4,5,6,7,8],vmState,d))}
function view(id){look=id;scale=1;paint();updateUI()}
function zoomBy(f){scale=bound(scale/f,.52,2.45);paint()}
function resize(){
 c3.width=Math.max(1,c3.clientWidth*2);c3.height=Math.max(1,c3.clientHeight*2);paint();
}
function marks(){
 annotationPoints(k=>{
  let b=boardKit(lab),p=k[0]==='T'?b.T[asNum(k)-1]:k[0]==='J'?b.J[asNum(k)]:k.startsWith('HD')?b.H[k.slice(2)]:k[0]==='H'?b.vol[k.slice(1)]:b.P[k.slice(3)-1];
  return p?transform(p):null;
 },k=>labelAnchors[k]?transform(labelAnchors[k]):null);
}
function syncScene(){paintGen();paintTek();paint()}
function paint(){
 const c=fg2,w=c3.width/2,h=c3.height/2;
 c.setTransform(2,0,0,2,0,0);c.fillStyle='#aebcc2';c.fillRect(0,0,w,h);
 if(['kit','amp'].includes(look)){
  let [x,y,a,b]=look==='amp'?activeBox():[90,90,180,180],s=Math.min((w-26)/(a+16),(h-26)/(b+14))*scale;
  let l=w/2-x*s,t=h/2-y*s;transform=p=>{let [u,v]=pcbXY(p);return [l+u*s,t+v*s]};
  c.drawImage(kitImg,l,t,180*s,180*s);
  c.save();c.translate(l,t);c.scale(s*mm,s*mm);flatState(c);c.restore();
  for(let [i,k] of ends.entries())if(k){
   let from=[i%2?20:w-20,h*(.21+.17*Math.floor(i/2))],[x,y]=transform(pinPlan[lab].T[asNum(k)-1]);
   if(!wiresHidden()){
    c.beginPath();c.moveTo(...from);c.quadraticCurveTo(from[0],y,x,y);c.strokeStyle=i%2?'#17212a':leadColorsUI[i];c.lineWidth=4;c.stroke();
   }
   c.fillStyle=leadColorsUI[i];c.beginPath();c.arc(x,y,5.5,0,Math.PI*2);c.fill();
  }
 }else if(look==='scope'||look==='gen'){
  let im=(look==='scope'?st:sg).canvas,s=Math.min((w-60)/im.width,(h-20)/im.height)*scale;
  c.drawImage(im,(w-im.width*s)/2-17,(h-im.height*s)/2,im.width*s,im.height*s);
 }else{
  let m=look==='vom',ww=Math.min(450,w*.76),hh=Math.min(236,h*.83);
  rr(c,(w-ww)/2,(h-hh)/2,ww,hh,14,'#24353f');
  print(c,m?(vmIndex?'Keysight U1233A':'ZOYI VC17B+'):'CE124 · POWER',w/2,h/2-hh*.33,16,'#f5fcff');
  rr(c,w/2-ww*.43,h/2-hh*.19,ww*.86,hh*.4,5,'#cbdac5');
  print(c,m?displayVm():powerOn?sys.v+' V':'OFF',w/2,h/2,Math.min(44,ww*.102),'#172921');
  print(c,m?modeTitle():socketList()||'Chưa nối giắc',w/2,h/2+hh*.33,16,'#7de8c6');
 }
 marks();
}
function launchDesk(){
 kitImg=makeArtwork(lab,true).canvas;
 c3.onclick=e=>{
  let r=c3.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  if(look==='scope')return scopeMenu();
  if(look==='gen')return genMenu();
  if(look==='supply')return supplyMenu();
  if(look==='vom')return meterMenu();
  let best=23,hit=null;for(let n of lab===1?series(37):circ.nt){let [a,b]=transform(pinPlan[lab].T[n-1]),d=Math.hypot(a-x,b-y);if(d<best){best=d;hit=n}}
  if(hit)boardPin(Tn(hit));
 };
}

