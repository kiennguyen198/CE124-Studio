// Canvas view. Every electrode position is projected from the 3D KIT, not a second wiring map.
let flatZoom5=1,flatHit5=[],flatImage5=null;
function prepareFlat5(){
 document.body.classList.add('flat5');
 const suffix=document.querySelector('.backLabs .wide');if(suffix)suffix.textContent='· 2D';
 for(const [n,[,,label]] of Object.entries(flatPads5))pads[n]={label};
 displays=[{},{}];useVm(0,true);
 flatImage5=new Image();flatImage5.onload=()=>{if(window.ready3)paintFlat5()};flatImage5.src=kitImage5
}
function resizeFlat5(){
 const d=Math.min(2,devicePixelRatio||1);
 c3.width=Math.max(1,Math.round(c3.clientWidth*d));c3.height=Math.max(1,Math.round(c3.clientHeight*d));
 view(look||'all',true)
}
function paintFlat5(){
 if(!aim||!c3.clientWidth||!c3.clientHeight)return;
 const c=c3.getContext('2d'),w=c3.clientWidth,h=c3.clientHeight;
 const dark='#102331',mint='#86efd2';
 c.setTransform(c3.width/w,0,0,c3.height/h,0,0);c.fillStyle='#d9e1e4';c.fillRect(0,0,w,h);
 c.fillStyle='#bdcbd1';
 for(let x=12;x<w;x+=26)for(let y=12;y<h;y+=26)c.fillRect(x,y,1.35,1.35);
 flatHit5=[];
 const hitBox=(x,y,r,b,label,fn)=>flatHit5.push({x,y,r,b,label,fn});
 const hitCircle=(x,y,r,label,fn,id)=>flatHit5.push({x,y,r,label,fn,id});
 function panel(x,y,r,b,color=dark){
  c.save();c.shadowColor='#0d26353a';c.shadowBlur=15;c.shadowOffsetY=5;
  c.fillStyle=color;c.beginPath();c.roundRect(x,y,r,b,10);c.fill();c.restore()
 }
 function txt(t,x,y,font=14,col=dark,align='center'){
  c.font='600 '+font+'px Segoe UI, Arial';c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;c.fillText(t,x,y)
 }
 function unit(src,l,t,r,b,title,action){
  const pad=b>165?33:16,s=Math.min((r-20)/src.width,(b-pad-8)/src.height)*(look==='all'?1:flatZoom5);
  const bw=src.width*s,bh=src.height*s,x=l+(r-bw)/2,y=t+(b-bh+pad-9)/2;
  panel(x-7,y-6,bw+14,bh+13);c.drawImage(src,x,y,bw,bh);
  if(y>22)txt(title,x+bw/2,y-19,bw>355?15:12);
  hitBox(x,y,bw,bh,title,action)
 }
 function kitPanel(l,t,r,b,crop){
  const rw=crop?1010:1800,rh=crop?985:1680,baseY=crop?62:0;
  const s=Math.min((r-20)/rw,(b-20)/rh)*flatZoom5;
  const x=l+(r-rw*s)/2,y=t+(b-rh*s)/2;
  panel(x-2,y-2,rw*s+4,rh*s+4);
  if(flatImage5?.naturalWidth)c.drawImage(flatImage5,0,baseY,rw,rh,x,y,rw*s,rh*s);
  const pt=(a,b)=>[x+a*s,y+(b-baseY)*s];
  const aimPad=tips?desiredPad():null;
  const attached=['#ec4940','#262b32','#faba22','#d99f22','#38cdff','#4ba2c2','#ff5757','#30353b'];
  // The drawn and clickable positions always use the same transform.
  for(let [i,n] of ends.entries()){
   if(wiresHidden5()||!n||!flatPads5[n])continue;
   const [u,v]=pt(...flatPads5[n]),goLeft=i<2||i>=6;
   const X=goLeft?l:l+r,Y=t+b*[.12,.42,.23,.4,.72,.87,.68,.9][i];
   c.beginPath();c.moveTo(u,v);c.bezierCurveTo(u+(goLeft?-1:1)*r*.12,v-18,(u+X)/2,Y,X,Y);
   c.lineWidth=5;c.strokeStyle='#e7ecee90';c.stroke();c.lineWidth=3;c.strokeStyle=attached[i];c.stroke()
  }
  for(const [n,[a,b,label]] of Object.entries(flatPads5)){
   const [u,v]=pt(a,b);let k=ends.indexOf(n),T=n[0]==='T',outer=n.length>2&&n[0]==='P';
   if(!T&&active>=0&&active<6)continue;
   const chosen=n===aimPad;
   const radius=clamp(s*(T?21:10),T?3.5:2,T?13:6);
   c.beginPath();c.arc(u,v,radius,0,2*Math.PI);c.fillStyle=chosen?mint:k>=0?attached[k]:T?'#163447':'#786243';c.fill();
   c.strokeStyle=chosen?'#173b35':'#f3f4e4';c.lineWidth=1.45;c.stroke();
   hitCircle(u,v,Math.max(T?12:7,radius+2),label,()=>setEnd(n),n);
   if((showNames||active>=0||chosen||k>=0)&&(chosen||!outer)&&(s>.25||chosen||T&&s>.19)){
    const dh=(n==='P1'||n==='P2')?0:(b>440&&b<605||b>=905?-1:1);
    const tw=n.length===3?33:28,th=17,px=clamp(u+(dh===0?27:0),15,w-15),py=clamp(v-dh*(radius+11),9,h-9);
    c.beginPath();c.roundRect(px-tw/2,py-th/2,tw,th,4);c.fillStyle=chosen?mint:dark;c.fill();
    txt(n,px,py,11.5,chosen?dark:'#f3f9ff');
    hitBox(px-tw/2,py-th/2,tw,th,label,()=>setEnd(n))
   }
  }
  for(const [n,kx,ky] of [[1,189,350],[2,205,824]]){
   const [u,v]=pt(kx,ky),angle=(142-284*pots[n-1]/5000)*Math.PI/180,r=Math.max(5,s*31);
   c.strokeStyle=lockedPot===n?mint:'#fcf1d2';c.lineWidth=2.5;c.beginPath();c.moveTo(u,v);c.lineTo(u-Math.sin(angle)*r,v-Math.cos(angle)*r);c.stroke();
   hitCircle(u,v,Math.max(10,s*67),'POT'+n,()=>quickPot5(n))
  }
  const [jx,jy]=pt(522,524);
  c.fillStyle=plugged?mint:'#e1e9ea';c.beginPath();c.roundRect(jx-16,jy-9,32,18,4);c.fill();txt('J1',jx,jy,12);
  hitBox(jx-16,jy-9,32,18,'Nối hoặc rút J1',toggleJ)
 }
 if(look==='all'){
  if(w>h*1.35&&w>600){
   const r=Math.min(w*.53,h*1.18);kitPanel(0,0,r,h,false);
   if(h>=340){unit(sg.canvas,r,0,w-r,h*.42,'Máy phát · CH'+(gi+1),()=>jump('gen'));unit(st.canvas,r,h*.42,w-r,h*.58,'Hiện sóng',()=>jump('scope'))}
   else unit(st.canvas,r,0,w-r,h,'Hiện sóng',()=>jump('scope'))
  }else kitPanel(0,0,w,h,false)
 }else if(look==='amp'||look==='kit')kitPanel(0,0,w,h,look==='amp');
 else if(look==='gen'||look==='scope'){
  const isGen=look==='gen';
  unit(isGen?sg.canvas:st.canvas,0,0,w,h,isGen?'SIGLENT · Máy phát':'Tektronix · Hiện sóng',()=>quick5())
 }else if(look==='vom'){
  let x=$('vmBox').offsetWidth+20;
  unit(vmc.canvas,x,0,Math.max(w-x-8,100),h,vmIndex?'Keysight U1233A':'ZOYI VC17B+',()=>quick5())
 }else{
  const room=w-$('supplyBox').offsetWidth-28,x=room/2,bw=Math.min(room-10,330),bh=Math.min(165,h-16),y=h/2;
  panel(x-bw/2,y-bh/2,bw,bh);
  txt('J1 · 12 V DC',x,y-bh*.27,14,'#c1d7dd');
  txt(psOn[0]?'ON':'OFF',x,y,22,psOn[0]?mint:'#edaf93');
  txt(plugged?'J1 đã nối':'J1 đang rời',x,y+bh*.27,13,'#dde8ef');
  hitBox(x-bw/2,y-bh/2,bw,bh,'Cài nguồn',()=>quick5())
 }
}
function wireFlat5(){
 const pick=e=>{
  const b=c3.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top,dist=q=>Math.hypot(x-q.x,y-q.y);
  return flatHit5.find(q=>q.b&&x>=q.x&&x<=q.x+q.r&&y>=q.y&&y<=q.y+q.b)||flatHit5.filter(q=>!q.b&&dist(q)<=q.r).sort((a,b)=>dist(a)-dist(b))[0]
 };
 c3.onpointerdown=c3.onpointerup=c3.onpointercancel=null;
 c3.onpointermove=e=>{let a=pick(e);c3.style.cursor=a?'pointer':'default';c3.title=a?.label||''};
 c3.onclick=e=>{let a=pick(e);if(a){drawer(false);a.fn()}};
 c3.onwheel=e=>{e.preventDefault();let a=pick(e);if(a&&/^POT[12]$/.test(a.label))turnKnob('pot'+a.label[3],-Math.sign(e.deltaY),e.shiftKey);else zoomBy(Math.exp(clamp(e.deltaY*.00125,-.33,.33)))}
}
