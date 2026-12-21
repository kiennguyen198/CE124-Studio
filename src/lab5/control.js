let hide5=false,prevVis5='';
const wiresHidden5=()=>hide5&&onBoard()&&ends.some(Boolean);
let yaw=0,el=0,distance=875,focus=V(),look='',moveid=0,tween=null;
const views={all:['Toàn bàn',[0,51,35],0,33,474,793],gen:['Máy phát',[-171,101,-67],5.9,10,148,305],scope:['Hiện sóng',[150,91,-65],-5.4,5.6,190,387],kit:['KIT 19',[-7,16,123],0,76,226,315],amp:['Cắm dây',[-47,19,86],0,82,132,184],vom:['VOM',[-265,42,120],7,79,251,150],supply:['Nguồn',[-176,28,108],4,79,233,196]};
function paint(){
 if(flat5)return paintFlat5();
 let panelOnly=(look==='scope'||look==='gen')&&el<rad(17);
 const hide=wiresHidden5(),visibility=hide+'-'+panelOnly;
 for(let [i,a] of leadModels.entries())a.visible=!hide&&(i<6||!panelOnly);
 for(let a of cords.children)a.visible=!!a.userData.kitPower||!hide&&(!a.userData.vmwire||!panelOnly);
 if(visibility!==prevVis5){renderer.shadowMap.needsUpdate=true;prevVis5=visibility}
 cam.position.copy(focus).add(V(Math.sin(yaw)*Math.cos(el),Math.sin(el),Math.cos(yaw)*Math.cos(el)).multiplyScalar(distance));cam.lookAt(focus);cam.updateMatrixWorld();renderer.render(scene,cam);if(window.ready3)marks()}
function fit(id){let [,target,angle,theta,h,w]=views[id];let d=Math.max(h,w/cam.aspect)/2/Math.tan(rad(cam.fov/2));return [V(...target),rad(angle),rad(theta),d]}
function view(id,instant=false){if(!views[id])return;instant=instant||matchMedia('(prefers-reduced-motion: reduce)').matches||new URLSearchParams(location.search).has('still');if(highlight?.viewId!==id)highlight=null;look=id;$('tip').hidden=true;$('vmBox').hidden=id!=='vom';$('supplyBox').hidden=id!='supply';if(window.ready3)updateUI();
 if(flat5){
  for(let e of $('views').children)e.classList.toggle('chosen',e.dataset.v===id);
  flatZoom5=1;paintFlat5();return
 }
 let [t,y,a,d]=fit(id),o=focus.clone(),u=yaw,b=el,f=distance,start=performance.now(),mid=++moveid;
 for(let e of $('views').children)e.classList.toggle('chosen',e.dataset.v==id);
 function loop(now){if(mid!=moveid)return;let n=instant?1:clamp((now-start)/480,0,1),k=n*n*(3-2*n);focus.lerpVectors(o,t,k);yaw=u+(y-u)*k;el=b+(a-b)*k;distance=f+(d-f)*k;paint();if(n<1)requestAnimationFrame(loop)}
 loop(start)}
function resize(){if(flat5)return resizeFlat5();let w=c3.clientWidth,h=c3.clientHeight;renderer.setPixelRatio(Math.min(1.65,window.devicePixelRatio||1));renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();view(look||'all',true)}
function startDesk(){
 if(flat5)prepareFlat5();
 else {studio();instrumentHousing();genFace();tekFace();compact(faceG);compact(faceS);boards();cableParts()}
 initUi();setupGuide();setupQuick5();if(flat5)wireFlat5();
 bindTable5();setupSession5();if(location.hash==='#hdth'&&!forTable5())tablePicker5();resize();$('loading').hidden=true;window.ready3=true;marks()
}


let pointer=null,holdTimer=null,lastPick=null,markerKey='',hover=null,wasMoving=false,clickTS=0;
function onBoard(id){return look=='amp'||look=='kit'}
function screenPoint(v){
 let p=v.clone().project(cam);return [Math.round((p.x+1)*c3.clientWidth/2),Math.round((1-p.y)*c3.clientHeight/2),p.z]
}
function recommended(i=active){return desiredPad(i)}
function marks(){if(!flat5)drawLabels()}
function pointerRay(e){let b=c3.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-b.left)*2/b.width-1,1-(e.clientY-b.top)*2/b.height),cam)}
function nearestPad(e){
 let b=c3.getBoundingClientRect(),near=null,best=Infinity;
 for(let [n,p] of Object.entries(pads)){
 if(active<6&&!n.startsWith('T'))continue;
 let [x,y,z]=screenPoint(anchor(p.spot));if(z>1)continue;
 let d=Math.hypot(x-e.clientX+b.left,y-e.clientY+b.top);
 if(d<best&&d<(onBoard()?(n.startsWith('T')?28:18):10)){near=p.hit;best=d}
 }
 return near
}
function pickObject(e,landing=false){
 pointerRay(e);
 let label=labelAt(e);if(label)return label;
 if(active>=0||landing){let p=nearestPad(e);if(p)return p}
 const results=ray.intersectObjects(targets,false).filter(e=>(e.object.userData.model==null||e.object.userData.model==vmIndex)&&!(e.object.userData.lead!=null&&!leadModels[e.object.userData.lead].visible)),get=cond=>results.find(r=>cond(r.object.userData))?.object;
 if(active>=0||landing){let p=get(a=>a.pad&&(active>=6||a.pad.startsWith('T')));if(p||landing)return p}
 if(onBoard()&&showNames&&active<0){let p=get(a=>a.pad&&ends.includes(a.pad));if(p)return p}
 if(look=='gen'||look=='scope'){let p=get(a=>a.key||a.dial||a.gen||a.plug!=null||a.port!=null);if(p)return p}
 return results[0]?.object
}
function info(q){return typeof q.title=='function'?q.title():q.title||''}
function hoverAt(e){
 let el=pickObject(e),q=el?.userData;c3.style.cursor=q?.dial?'ns-resize':q?.lead!=null?'grab':q?'pointer':'grab';
 let tip=$('tip');if(!q||q.back){tip.hidden=true;return}
 let b=c3.getBoundingClientRect();tip.hidden=false;let text=info(q);if(q.key&&q.key.startsWith('out')&&genOff)text='Máy phát đang tắt';
 if(tip.textContent!=text)tip.textContent=text;
 tip.style.left=clamp(e.clientX-b.left+14,6,b.width-tip.offsetWidth-6)+'px';tip.style.top=clamp(e.clientY-b.top-45,5,b.height-tip.offsetHeight-6)+'px'
}
function lock(q){if(!q)return false;if(q.gen||q.key&&/^(f\d|out|arr|fun|num)/.test(q.key)||q.dial=='dial')return genOff;
 if(q.key&&q.key!='pwr'||q.dial&&!q.dial.startsWith('pot')&&q.dial!='vom')return scopeOff;return false}
function dragEnd(e){
 let obj=pickObject(e,true),h=24,at=V();ray.ray.intersectPlane(new T.Plane(U,-h),at);if(obj)at=anchor(pads[obj.userData.pad].spot);
 at.x=clamp(at.x,-365,370);at.z=clamp(at.z,-15,345);drift={i:pointer.q.lead,at};reroute();paint()
}
function startPointer(e){
 if(e.button==2)e.preventDefault();if(pointer)return;moveid++;highlight=null;placeFinder();$('tip').hidden=true;
 let obj=e.button==0?pickObject(e):null,q=obj?.userData;
 if(lock(q)){say('Máy đang tắt. Bật công tắc nguồn trên máy.');return}
 pointer={sx:e.clientX,sy:e.clientY,prev:e.clientY,ox:e.clientX,oy:e.clientY,q,obj,drag:false,long:false,pan:e.button!=0||e.shiftKey&&!q};
 c3.setPointerCapture(e.pointerId);
 if(q?.key){keys[q.key].obj.position.z=-2;paint()}
 if(q?.long){let a=pointer;holdTimer=setTimeout(()=>{if(a==pointer&&!a.drag){pointer.long=true;q.long()}},1980)}
}
function movePointer(e){
 if(!pointer){if(e.pointerType=='mouse')hoverAt(e);return}
 let a=pointer,q=a.q,deltaX=e.clientX-a.ox,deltaY=e.clientY-a.oy;a.ox=e.clientX;a.oy=e.clientY;
 if(!a.drag&&Math.hypot(e.clientX-a.sx,e.clientY-a.sy)<4)return;
 if(!a.drag&&q?.lead!=null){if(q.lead<6&&(!wiringOK()||testing)){pointer=null;return}if(q.lead>=6&&inSupply()){pointer=null;return say('Chọn Nguồn để nhấc hai que khỏi đầu dây rời.')}if(q.lead>=6&&meter&&!canOhm()){pointer=null;return remind(ohmBlock())}active=q.lead;updateUI()}
 a.drag=true;clearTimeout(holdTimer);
 if(q?.dial){let step=q.dial=='vom'?18:6,inc=Math.trunc((a.prev-e.clientY)/step);if(inc){a.prev-=inc*step;turnKnob(q.dial,inc,e.shiftKey)}return}
 if(q?.lead!=null){dragEnd(e);return}
 if(!q||q.back||a.pan){
 c3.style.cursor='grabbing';
 if(a.pan){let k=distance*.61/c3.clientHeight;focus.addScaledVector(V(1,0,0).applyQuaternion(cam.quaternion),-deltaX*k).addScaledVector(V(0,1,0).applyQuaternion(cam.quaternion),deltaY*k)}
 else {yaw=clamp(yaw-.005*deltaX,-1.36,1.36);el=clamp(el+.005*deltaY,.032,1.56)}
 paint()
 }
}
function stopPointer(e,cancel=false){
 clearTimeout(holdTimer);let a=pointer;pointer=null;if(!a)return;
 if(c3.hasPointerCapture(e.pointerId))c3.releasePointerCapture(e.pointerId);
 let q=a.q;if(q?.key)keys[q.key].obj.position.z=1;
 if(drift){let obj=pickObject(e,true);drift=null;if(obj&&!cancel)setEnd(obj.userData.pad);else{active=-1;render();say('Dây trở lại vị trí cũ. Thả đầu đo vào đúng cọc để gắn.')}return}
 if(!cancel&&!a.drag&&!a.long&&q?.click){q.click(e);if(q.key)paint()}
 else if(q?.key)paint()
 c3.style.cursor='default'
}
function zoomBy(n){if(flat5){flatZoom5=clamp(flatZoom5/n,.63,2.2);return paintFlat5()}moveid++;distance=clamp(distance*n,68,2300);paint()}
function photoReview(){
 let data=JSON.parse($('photoSet').textContent),nav=[
 ['gen','Máy phát',0,'Máy phát của thầy · IMG_5210, 01:21','Nhìn hai giắc Output ở góc phải. Trong ảnh, dây đang cắm ở cổng 2. Hãy bật đúng Output của cổng đang cắm.','05-Output-va-kiem-tra-song','cover','50% 61%'],
 ['gen','Offset',8,'Ảnh từ IMG_5211, 08:51','Offset nằm dưới Amplitude. Mức của thầy trong khung hình là ví dụ trên lớp. Khi thi, tự chọn offset theo mạch và thăm.','02-Chon-offset','cover','50% 57%'],
 ['scope','Hiện sóng',1,'Ảnh trong báo cáo Lab 5 · Measure','Đọc đúng chữ CH trước từng Pk-Pk. Trong ảnh CH2 nằm trên CH1. Hai thang V/div khác nhau nên đừng so độ cao chỉ bằng mắt.','03-Do-Vpp-va-do-loi'],
 ['kit','KIT 19',2,'Ảnh KIT 19 bạn chụp · Lab 5','Tìm khung AMPLIFIERS bên trái. POT1 ở trên, POT2 ở dưới. Giắc nguồn chung J1 nằm giữa hai mạch. Chọn Nhãn chân trên bàn để xem tên từng cọc.',null],
 ['amp','Đầu dây',3,'Ảnh từ IMG_5210, 03:53','Kẹp cá sấu đỏ và đen thuộc máy phát. Probe dài và kẹp mass đi theo từng kênh của máy hiện sóng. Quan sát vị trí dây trên ảnh rồi đối chiếu ký hiệu trên KIT.','05-Output-va-kiem-tra-song','cover','50% 55%'],
 ['supply','Nguồn',4,'Ảnh bo nguồn bạn gửi','Nhìn giắc hai chân V_IN cạnh đầu DC và giắc ba chân ±12 V ở cuối bo. Bản tập dùng dây hai lõi tới J1. Ảnh thuộc bàn lab trước, chỉ dùng để nhận diện bo.',null,'cover','50% 96%'],
 ['vom','VOM',vmIndex?6:5,vmIndex?'Keysight · trang 1 tài liệu VOM':'ZOYI · hình đo điện trở trong tài liệu VOM','Đen ở COM, đỏ ở VΩ. '+(vmIndex?'COM nằm giữa ba cổng. Thang Ω nằm bên phải núm.':'COM là cổng thứ ba từ trái. Thang Ω gần đỉnh núm.')+' Chọn VOM trên thanh đầu để đổi máy.',null],
 ['scope','Xén đỉnh',7,'Ảnh trong báo cáo Lab 5 · Sóng bị giới hạn','Đỉnh phẳng dù vẫn còn chỗ trên lưới là dấu hiệu bị xén. Tăng V/div giúp nhìn toàn sóng. Kiểm tra lại offset và biên độ nếu vẫn phẳng.','07-Nhan-biet-xen-dinh']
 ];
 let choice=Math.max(0,nav.findIndex(v=>v[0]==look));
 if(look=='all')choice=3;
 popup('Đối chiếu với bàn lab','<div id="photoNav"></div><div id="photoRow"><figure><figcaption id="caption"></figcaption><div class="picbox"><img id="photoref" alt="Ảnh tài liệu và phòng thực hành"></div></figure><figure><figcaption id="shotName"></figcaption><div class="picbox"><img id="pic3d" alt="Ảnh từ phiên 3D"></div></figure></div><p id="picDetails"></p><div class="line"><div><button id="videoStart">Xem thầy thao tác</button> <button id="magnify">Phóng to ảnh</button></div><button class="primary" id="tryView">Tập ngay</button></div><div id="movieFrame"></div>');
 $('pop').classList.add('pictures');$('pop').addEventListener('close',()=>{$('pop').classList.remove('pictures');if($('movieFrame'))$('movieFrame').innerHTML=''},{once:true});
 let change=i=>{
  choice=i;let [id,label,k,t,h,v,fit,pos]=nav[i];$('movieFrame').innerHTML='';$('photoRow').classList.remove('big');$('magnify').textContent='Phóng to ảnh';
  let pic=$('photoref');pic.src=data[k];pic.style.objectFit=fit||'contain';pic.style.objectPosition=pos||'center';$('caption').textContent=t;$('videoStart').hidden=!v;
  $('picDetails').textContent=h;view(id,true);$('shotName').textContent=(flat5?'Bản 2D · ':'Bản 3D · ')+views[id][0]+' đang dùng';$('pic3d').src=c3.toDataURL('image/jpeg',.92);
  for(let [j,b]of [...$('photoNav').children].entries())b.className=i==j?'primary':'';
  $('videoStart').onclick=()=>{
   $('movieFrame').innerHTML='<video id="vidGo" controls playsinline></video>';let video=$('vidGo');video.onerror=()=>{$('movieFrame').textContent='Cần thư mục Video gốc đi kèm file HTML để xem clip này.'};video.src='./Video/'+v+'.mp4';video.play().catch(()=>{});video.scrollIntoView({block:'nearest'})
  }
 };
 nav.forEach((r,i)=>{let b=document.createElement('button');b.textContent=r[1];b.onclick=()=>change(i);$('photoNav').appendChild(b)});
 $('tryView').onclick=$('pic3d').onclick=()=>{$('pop').close();view(nav[choice][0])};
 $('magnify').onclick=$('photoref').onclick=()=>{$('magnify').textContent=$('photoRow').classList.toggle('big')?'So sánh hai ảnh':'Phóng to ảnh'};
 change(choice)
}
function initUi(){
 $('realPics').onclick=()=>photoReview();
 $('touchPS').onclick=()=>checkPS();$('swapPS').onclick=()=>checkPS(true);$('blueV').onclick=()=>useVm(0);$('orangeV').onclick=()=>useVm(1);$('unplugV').onclick=()=>{if(ends.slice(6).some(Boolean))return say('Nhấc que đo khỏi KIT trước.');vmPorts=Array(2).fill(!vmPorts.some(Boolean));render()};
 $('liftBoth').onclick=$('liftV').onclick=liftProbes;
 for(let [id,[title]] of Object.entries(views)){let b=document.createElement('button');b.textContent=title;b.dataset.v=id;b.onclick=()=>jump(id);$('views').appendChild(b)}
 for(let i=0;i<4;i++){
 let el=document.createElement('div');el.className='bundle';el.style.setProperty('--c',['#f5a992','#ffda65','#6ed4ff','#c3eacb'][i]);el.innerHTML='<div id="leadhead'+i+'"></div>';
 if(i===1||i===2){
  el.innerHTML='<div><span id="leadhead'+i+'"></span><button type="button" class="probeSwitch" id="probeSwitch'+i+'"></button></div>';
  const sw=el.querySelector('.probeSwitch');
  sw.title='Gạt hệ số đầu dò CH'+i+' giữa ×1 và ×10. Chỉnh Probe trên máy cho khớp.';
  sw.onclick=()=>toggleProbe(i-1);
 }
 for(let j=2*i;j<2*i+2;j++){let b=document.createElement('button');b.id='lead'+j;b.title=leadName(j)+' · bấm lần nữa để nhấc ra';b.onclick=()=>{drawer(false);arm(j)};el.appendChild(b)}
 $('tray').appendChild(el)
 }
 $('learn').onclick=lesson;$('help').onclick=help;$('practice').onclick=practiceButton5;$('demo').onclick=()=>{if(liveDemo)return;snapshot5();demo(kind,{...aim});view('all')};$('circuit').onclick=choose;$('exam').onclick=exam;
 $('guide').onclick=()=>drawer($('drawer').hidden);$('close').onclick=()=>drawer(false);$('tags').onclick=()=>{showNames=!showNames;if(showNames&&!onBoard())view('amp');render()};$('ps').onclick=()=>togglePS(0);$('plug').onclick=toggleJ;$('test').onclick=direct;$('remove').onclick=detach;$('check').onclick=()=>{grade();if($('result').textContent)$('result').scrollIntoView({block:'nearest'})};$('save').onclick=save;
 $('minus').onclick=()=>zoomBy(1.16);$('plus').onclick=()=>zoomBy(.86);$('home').onclick=()=>view('all');$('full').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>say('Chưa thể mở toàn màn hình.'));else say('Trình duyệt này chưa hỗ trợ toàn màn hình.')};
 $('support').ontoggle=()=>{if($('support').open){updateUI();$('support').scrollIntoView({block:'nearest'})}};
 $('list').onclick=e=>{
  const step=e.target.dataset.step;if(step==null)return;
  const i=+step;
  if(i===6&&$('answer5').hidden){
   const missing=trainer().indexOf(false);openRow=missing;updateUI();say('Cần hoàn thành bước '+(missing+1)+' · '+tasks[missing]+'.');
   $('how').scrollIntoView({block:'nearest'});return
  }
  openRow=openRow===i?-1:i;updateUI();
  if(i===0)return predict();
  if(i<6)return jump(['all','vom','gen','scope','amp','scope'][i]);
  $('vi').focus({preventScroll:true});$('check').scrollIntoView({block:'nearest'})
 };
 c3.oncontextmenu=e=>e.preventDefault();c3.onpointerdown=startPointer;c3.onpointermove=movePointer;c3.onpointerup=e=>stopPointer(e);c3.onpointercancel=e=>stopPointer(e,true);c3.onpointerleave=()=>$('tip').hidden=true;
 c3.onwheel=e=>{e.preventDefault();let q=pickObject(e)?.userData;if(q?.dial&&!lock(q)&&!e.ctrlKey){turnKnob(q.dial,-Math.sign(e.deltaY),e.shiftKey);hoverAt(e)}else zoomBy(Math.exp(clamp(e.deltaY*.00125,-.33,.33)))};addEventListener('resize',resize);
 document.addEventListener('keydown',e=>{if($('pop').open||e.target.tagName=='INPUT'||e.ctrlKey||e.metaKey)return;if(e.key=='Escape'){if(active>=0){active=-1;render()}else{drawer(false);view('all')}return}
 if(e.key=='?')help();
 if(look=='gen'&&!genOff){if(/^[0-9.,]$/.test(e.key))key(e.key===','?'.':e.key);
 if(e.key==='Enter'&&buf){e.preventDefault();soft([2,1,1,0,3,1,1,3][par]);return}
 if(e.key=='-')key('±');if(e.key=='Backspace'||e.key=='ArrowLeft'){e.preventDefault();arrow(-1)}if(e.key=='ArrowRight')arrow(1);if(e.key=='ArrowUp'||e.key=='ArrowDown')turnKnob('dial',e.key=='ArrowUp'?1:-1)}});
 setInterval(timer,220)
}

startDesk();
