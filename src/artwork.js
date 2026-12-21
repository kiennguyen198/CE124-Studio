// Silkscreen paths are in the same coordinates as connectors and meter targets.
// Only the reference gallery opens the source photos.
let labelAnchors={};
function makeArtwork(n,isFlat=false) {
 const board=boardKit(n),canvas=document.createElement('canvas'),c=canvas.getContext('2d'),parts=[];
 canvas.width=canvas.height=isFlat?2048:3072;
 c.scale(canvas.width/artSize,canvas.height/artSize);
 const white='#fbf9ed',accent='#f9edc7',mask='#252b31',muted='#d4dadd';
 let bg=c.createLinearGradient(28,20,910,940);bg.addColorStop(0,'#2c343b');bg.addColorStop(.62,mask);bg.addColorStop(1,'#20262b');
 c.fillStyle=bg;c.fillRect(0,0,940,940);
 c.lineJoin='round';c.lineCap='round';
 function ink(x,y,w,h,color,r=0,stroke=0,edge=white){
  c.beginPath();c.roundRect(x,y,w,h,r);
  if(color){c.fillStyle=color;c.fill()}
  if(stroke){c.lineWidth=stroke;c.strokeStyle=edge;c.stroke()}
 }
 function trace(points,width=4.2,col=white){
  c.beginPath();c.strokeStyle=col;c.lineWidth=width;c.moveTo(points[0],points[1]);
  for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
  c.stroke();
 }
 const line=(...p)=>trace(p);
 function dot2(x,y,r=4.1,col=white,stroke=0,edge=white){
  c.beginPath();c.arc(x,y,r,0,2*Math.PI);
  if(col){c.fillStyle=col;c.fill()}if(stroke){c.lineWidth=stroke;c.strokeStyle=edge;c.stroke()}
 }
 function word(s,x,y,size=15,rot=0,col=white,weight=600,outline=false){
  c.save();c.translate(x,y);c.rotate(rot*Math.PI/180);
  c.font=weight+' '+size+'px "Segoe UI", Arial, sans-serif';c.textBaseline='middle';c.textAlign='center';c.fillStyle=col;
  if(outline){c.strokeStyle=mask;c.lineWidth=5;c.strokeText(s,0,0)}
  c.fillText(s,0,0);c.restore();
 }
 function frame(x,y,w,h,s='',size=19,where='top'){
  ink(x,y,w,h,null,17,4);
  if(s){
   c.save();c.font='700 '+size+'px "Segoe UI", Arial, sans-serif';const tw=c.measureText(s).width+20;c.restore();
   const mid=x+w/2,py=where==='top'?y:y+h;ink(mid-tw/2,py-size*.54,tw,size*1.08,mask,2);
   word(s,mid,py-1,size,0,white,700)
  }
 }
 function arrow(x1,y1,x2,y2,r=12,fill=true){
  const ang=Math.atan2(y2-y1,x2-x1);let a=Math.cos(ang),b=Math.sin(ang);
  let p=[x2-r*a+r*b*.57,y2-r*b-r*a*.57,x2,y2,x2-r*a-r*b*.57,y2-r*b+r*a*.57];
  if(fill){c.beginPath();c.fillStyle=white;c.moveTo(...p.slice(0,2));c.lineTo(...p.slice(2,4));c.lineTo(...p.slice(4));c.fill()}
  else trace(p,3.5);
  line(x1,y1,x2-a*2,y2-b*2)
 }
 function ground(x,y,f=1){
  trace([x-16*f,y,x+16*f,y],5*f);trace([x-10*f,y+8*f,x+10*f,y+8*f],4*f);trace([x-4*f,y+16*f,x+4*f,y+16*f],4*f)
 }
 function rail(x,y,s='+12 V',dx=0){
  trace([x-24,y,x+24,y],5.5);word(s,x+dx,y-18,16)
 }
 function potMark(x,y,w=65,turn=0){
  c.save();c.translate(x,y);c.rotate(turn*Math.PI/180);
  trace([-w/2-13,0,w/2+13,0],3);ink(-w/2,-10,w,20,mask,1,3);
  arrow(0,43,0,15,11,false);c.restore()
 }
 function diodeMark(x,y,left=true,zener=false){
  c.save();c.translate(x,y);c.scale(left?1:-1,1);
  c.beginPath();c.moveTo(-16,0);c.lineTo(16,19);c.lineTo(16,-19);c.fillStyle=white;c.fill();
  if(zener)trace([-25,-14,-16,-21,-16,21,-7,14],3.5);
  else trace([-16,-21,-16,21],4);c.restore()
 }
 function transistor(x,y,pnp=false,s=1,turn=0){
  c.save();c.translate(x,y);c.rotate(turn*Math.PI/180);c.scale(s,s);
  trace([0,-25,0,25],8);line(-45,0,0,0);line(0,-10,32,-36,32,-51);line(0,10,32,36,32,51);
  if(pnp)arrow(28,33,5,14,14);else arrow(5,14,31,35,14);c.restore();
 }
 function mosSign(x,y,kind='n',s=1,rot=0){
  c.save();c.translate(x,y);c.rotate(rot*Math.PI/180);c.scale(s,s);
  line(38,-57,38,-30,0,-30);line(0,30,38,30,38,57);
  if(kind==='j'){
   trace([0,-34,0,34],7);arrow(-42,0,-3,0,14)
  }else {
   trace([-11,-31,-11,31],4);line(-43,0,-11,0);
   for(let j of [-30,0,30])trace([0,j-9,0,j+9],6);
   line(38,30,38,0);if(kind==='p')arrow(2,0,35,0,13);else arrow(38,0,3,0,13)
  }
  c.restore()
 }
 function tag(k,dx,dy,size=15,label){
  if(typeof k==='number')k='T'+k;
  const pt=k[0]==='T'?board.T[+k.slice(1)-1]:k.startsWith('POT')?board.P[+k.slice(3)-1]:k.startsWith('HD')?board.H[k.slice(2)]:k[0]==='H'?board.vol[k.slice(1)]:board.J[k.slice(1)];
  if(!pt)throw Error('Missing pad '+k);
  const x=pt[0]+dx,y=pt[1]+dy;
  labelAnchors[k]=[x,y];
  word(label||k,x,y,size,0,k[0]==='T'?accent:white,700,true);
 }
 function part(kind,x,y,len=0,angle=0,code='',params={}){
  parts.push({kind,x,y,len,angle,code,...params})
 }
 const sm=(x,y,code='',angle=90)=>part(code?'smd':'mlcc',x,y,27,angle,code);
 const axis=(kind,x1,y1,x2,y2,code='',params={})=>part(kind,(x1+x2)/2,(y1+y2)/2,Math.hypot(x2-x1,y2-y1),Math.atan2(y2-y1,x2-x1)*180/Math.PI,code,params);
 const plus=(x,y)=>word('+',x,y,21);
 function seal(x,y,rot=0,s=1){
  c.save();c.translate(x,y);c.rotate(rot*Math.PI/180);c.scale(s,s);
  for(let i=0;i<3;i++)trace([-12+i*6,-9+i*3,-12+i*6,12-i*6,11-i*3,12-i*6],3.8);c.restore()
 }
 // Thin mechanical outline of the black solder mask and exposed plated mounting holes.
 ink(2,2,936,936,null,18,2,'#596269');
 const a={c,n,board,word,line,trace,ink,dot2,tag,frame,arrow,ground,rail,potMark,diodeMark,transistor,mosSign,part,sm,axis,plus,seal,white,accent,mask,muted};
 [null,plate1,plate2,plate3,plate4][n](a);
 for(let [i,[x,y]] of board.T.entries()){
  const jack=[...board.red,...board.white,...board.black].includes(i+1);
  if(jack){dot2(x,y,20.5,mask,2);dot2(x,y,14.8,'#ad8c42')}
  else {ink(x-14.5,y-14.5,29,29,'#191e22',3,1.5,'#444d4c');ink(x-12.5,y-12.5,25,25,'#d7b675',1.8)}
  if(!labelAnchors['T'+(i+1)])tag(i+1,0,jack?-34:-26);
 }
 if(isFlat)flatParts(a,parts);
 return {canvas,parts}
}

