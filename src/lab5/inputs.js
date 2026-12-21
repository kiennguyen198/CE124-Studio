let previousTasks=null;
let targetBoxes=[],highlight=null,undoStack=[],autoStep=-1,guideAction=null,resizeDesk=null,resetSheetScroll=true;
function resetGuide(){previousTasks=null;undoStack=[];autoStep=-1;openRow=-1;highlight=null;$('finder').hidden=true;$('support').open=false;resetSheetScroll=true}
function setupGuide(){
 $('rail').prepend($('pill'),$('switches'));$('rail').append($('float'));
 $('readout').append($('hint'),$('liftBoth'));$('liftBoth').textContent='Nhấc cả hai que';
 $('readout').insertAdjacentHTML('beforeend','<button id="readBoth" title="Phóng to màn hình cả hai máy">Đọc màn hình <kbd>M</kbd></button>');
 $('readBoth').onclick=compareScreens;
 document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.target.tagName==='INPUT'||e.key.toLowerCase()!=='m')return;
 if(!$('pop').open)compareScreens();else if($('pop').classList.contains('twin'))$('pop').close()});
 $('realPics').insertAdjacentHTML('afterend','<button id="lessonClips">▷ Video thầy</button>');$('lessonClips').onclick=openLessons;
 $('mirror').onclick=()=>jump('scope');$('experiment').onclick=offsetLab;
 $('focusTask').onclick=()=>{if(guideAction)guideAction()};
 $('resume').onclick=()=>{openRow=-1;updateUI()};
 $('undo').onclick=undoWire;
 
 let w=0,h=0;
 resizeDesk=new ResizeObserver(()=>{if(!window.ready3)return;let x=c3.clientWidth,y=c3.clientHeight;
  if(x>0&&y>0&&(x!==w||y!==h)){w=x;h=y;resize()}
 });resizeDesk.observe(c3)
}
function jump(where){drawer(false);if(active>=0&&!['amp','kit'].includes(where)){active=-1;highlight=null;render()}view(where)}
function saveWire(){
 let rec={ends:ends.slice(),test:testing};if(undoStack.length>=24)undoStack.shift();undoStack.push(rec)
}
function liftProbes(){if(ends.slice(6).some(Boolean))saveWire();ends[6]=ends[7]=null;active=-1;render()}
function undoWire(){
 if(!undoStack.length)return;let prev=undoStack[undoStack.length-1],v=prev.ends.slice(6),any=v.some(Boolean);
 if(testing!==prev.test)return say('Đã chuyển chế độ thử. Hãy nối lại dây theo bước đang làm.');
 if(prev.ends.slice(0,6).some((x,i)=>ends[i]!==x)&&!wiringOK())return;
 if(any&&(inSupply()||v.some(x=>x?.startsWith('Nguồn'))||!vmPorts.every(Boolean)||vmState>=5||meter&&!canOhm()||(powerOn||cg().on)&&v.some(x=>x&&!x.startsWith('T'))))return say('Kiểm tra nguồn và thang đo trước khi đặt lại hai que VOM.');
 ends=undoStack.pop().ends.slice();active=-1;render()
}
function locate(viewId,key,id){if(flat5){jump(viewId);if(key==='dial'&&String(id).startsWith('pot'))return quickPot5();return quick5(viewId)}highlight={viewId,key,id};drawer(false);view(viewId,true);marks()}
function placeFinder(){
 let spot=$('finder');spot.hidden=true;
 if(!highlight||highlight.viewId!==look||active>=0||!tips)return;
 let {key,id}=highlight,t=targets.find(t=>t.userData[key]===id&&(t.userData.model==null||t.userData.model==vmIndex));if(!t)return;
 let [x,y,z]=screenPoint(anchor(t));if(z>1||x<0||y<0||x>c3.clientWidth||y>c3.clientHeight)return;
 let w=key=='dial'?44:id=='fun7'||id=='fun6'?69:38;spot.hidden=false;
 Object.assign(spot.style,{left:x+'px',top:y+'px',width:w+'px',height:(key=='dial'?44:31)+'px'})
}
function pointText(n){return /^P[12]$/.test(n)?'Giữa POT'+n[1]:n}
function desiredPad(i=active){
 let n=kind===1?1:7;
 if(forTable5()&&i>=6)return (kind===1?['P1','T5']:['R4','T11'])[i-6];
 if(i<0)return '';
 if(i<6){if(i%2)return !ends.includes(tag(n+i))||ends[i]===tag(n+i)?tag(n+i):[n+1,n+3,n+5].map(tag).find(t=>!ends.includes(t))||tag(n+i);
 if(i<4&&ends[i===0?2:0]===tag(n+i))return tag(n+2-i);return tag(n+i)}
 if(!meter)return '';
 let mid='P'+kind,adj=kind===1?'R1':'T11',far=kind===1?'T5':'R4',other=ends[i===6?7:6];
 if(other===far)return kind===1?mid:adj;
 return other===mid?adj:other===adj?mid:i===6?mid:adj
}
function labelAt(e){
 let b=c3.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
 let tag=targetBoxes.find(v=>Math.abs(v.x-x)<=v.w/2+2&&Math.abs(v.y-y)<=v.h/2+2);
 return tag&&(tag.n==='J1'?targets.find(x=>x.userData.jack&&info(x.userData).startsWith('J1')):pads[tag.n]?.hit)
}
function drawLabels(){
 placeFinder();
 const using=active>=0,vm=active>=6,rec=using&&tips?desiredPad():'';
 const pins=[],w=c3.clientWidth,h=c3.clientHeight;
 function pin(n,v,text,small=false){
  const [x,y,z]=screenPoint(v);
  if(z<=-1||z>=1||x<0||y<0||x>w||y>h)return;
  const hot=n===rec,compact=small&&!hot;
  const width=compact?(text.length===1?14:text.length===2?20:33):(text.length===2?28:text.length===3?35:46)+(hot?2:0);
  pins.push({n,x,y,text,hot,compact,w:width,h:compact?17:hot?26:24})
 }
 if(onBoard()&&(showNames||using)){
  for(const [n,p] of Object.entries(pads)){
   const isT=n.startsWith('T'),outer=/^P[12][ab]$/.test(n);
   const k=isT?(+n.slice(1)>6?2:1):n==='R4'?2:+n[1];
   if(using&&!showNames&&k!==kind)continue;
   if(!isT&&using&&!vm||outer&&!vm)continue;
   if(!showNames&&vm&&meter&&!['P'+kind,kind===1?'T5':'T11',kind===1?'R1':'R4'].includes(n))continue;
   if(!showNames&&!isT&&!meter)continue;
   const text=outer?n.slice(-1).toUpperCase():n.startsWith('P')?'POT'+n[1]:n;
   pin(n,anchor(p.spot),text,!isT)
  }
  if(showNames&&!using)pin('J1',anchor(j1,10),'J1')
 }
 // Keep each badge centered on its physical pin. When zoomed out, favor the current target.
 const priority=p=>p.hot?0:/^P[12][ab]$/.test(p.n)?3:ends.includes(p.n)?1:2;
 pins.sort((a,b)=>priority(a)-priority(b));
 targetBoxes=[];
 let html='';
 for(const p of pins){
  if(targetBoxes.some(b=>2*Math.abs(p.x-b.x)<p.w+b.w+2&&2*Math.abs(p.y-b.y)<p.h+b.h+2))continue;
  targetBoxes.push(p);
  html+='<span data-pad="'+p.n+'" class="'+(p.hot?'rec':ends.includes(p.n)?'blocked':'')+'" style="left:'+p.x+'px;top:'+p.y+'px;'+(p.compact?'font-size:10px;padding:2px;':'')+'">'+p.text+'</span>'
 }
 if(markerKey!==html){$('marks').innerHTML=html;markerKey=html}
}
