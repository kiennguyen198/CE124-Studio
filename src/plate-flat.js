// Plan view of the same board. The copper, placement and legends come from makeArtwork.
function flatParts({c,board,ink,trace,dot2,word},parts){
 const silver='#cad0ce',dark='#171b20',gold='#c49750';
 const shine=(x,w,a,b,d)=>{
  const g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,a);g.addColorStop(.35,b);g.addColorStop(1,d);return g
 };
 for(let {kind,x,y,len,angle,code,plus} of parts){
  c.save();c.translate(x,y);c.rotate(angle*Math.PI/180);
  c.shadowColor='#070807a0';c.shadowBlur=5;c.shadowOffsetY=3;
  if(kind==='smd'||kind==='mlcc'){
   ink(-len*.56,-len*.27,len*1.12,len*.54,silver,1);ink(-len*.34,-len*.254,len*.68,len*.51,code?'#2b2b2b':'#b8895c',1);
   if(code)word(code,0,0,len*.236)
  }else if(kind==='electro'){
   dot2(0,0,len*.5,'#132534',2,'#0d1619');dot2(0,0,len*.41,shine(-22,44,'#777d79','#f0efe4','#969c98'));
   trace([-13,-13,13,13],1.6,dark);trace([-13,13,13,-13],1.6,dark);ink(-plus*(len*.44)-3,-4,6,8,silver,1)
  }else if(kind==='disc'){
   dot2(-12,0,5,silver);dot2(12,0,5,silver);ink(-21,-10,42,20,'#ce7628',10);word('203',0,0,10,0,'#562910')
  }else if(kind==='power'){
   const x=-len/2;
   dot2(-x,0,6,silver);dot2(x,0,20,'#16425c',2,silver);
   dot2(x,0,18,shine(x-18,36,'#135495','#4caff4','#1665a8'));
   dot2(x,0,13,'#2a89ca',1.4,'#75c9f8');
   trace([x,0,-x,0],3.8,silver);dot2(x,0,4,'#e5e3dc');
  }else if(kind==='to92'||kind==='to220'){
   const thick=kind==='to220',l=thick?55:34;
   for(let k of [-1,0,1]){dot2(13*k,9,4,silver);ink(13*k-1,0,2,11,silver)}
   if(thick)ink(-l/2,-22,l,14,silver,2);
   ink(-l/2,-14,l,20,dark,[4,4,1,1],1.5,'#65696a');word(code,0,-4,thick?10:8)
  }else{
   const r=kind==='axial'?14:kind==='glass'?8:10,w=Math.min(len*.75,r*4.8),isR=kind==='axial';
   for(let i of [-1,1])dot2(i*len/2,0,5,silver);
   trace([-len/2,0,len/2,0],3,silver);
   let body=c.createLinearGradient(0,-r,0,r);
   const f=isR?['#245987','#6faad3','#265586']:kind==='glass'?['#9e3d13','#eb794a','#a63f0b']:['#15191e','#4a4847','#16171b'];
   for(let i=0;i<3;i++)body.addColorStop(i/2,f[i]);
   ink(-w/2,-r,w,2*r,body,r*.45);c.shadowColor='transparent';
   if(isR){
    const red='#c22118',brown='#623021';
    let colors=code==='100'?[brown,dark,brown,gold]:[red,red,brown,gold];
    colors.forEach((v,i)=>ink(([-.38,-.19,.02,.29][i])*w,-r,w*.07,2*r,v))
   }else ink(-w*.39,-r,w*.14,2*r,kind==='glass'?dark:silver);
  }
  c.restore()
 }
 for(let [i,[x,y]] of board.T.entries()){
  if([...board.red,...board.black,...board.white].includes(i+1)){
   dot2(x,y,17,silver);dot2(x,y,14,board.red.includes(i+1)?'#c53022':board.black.includes(i+1)?'#17181c':'#eee7d7');dot2(x,y,6,dark,3,gold)
  }else dot2(x,y,4,dark,1,silver)
 }
 for(let [i,[x,y,vertical]] of Object.entries(board.J)){
  c.save();c.translate(x,y);if(vertical)c.rotate(Math.PI/2);
  ink(-29,-21,58,42,'#d3cebc',3,3,'#f6f3e8');ink(-10,-27,20,5,'#efece4',1);
  for(let j of [-9,9])ink(j-3,-4,6,8,silver,1,1,'#474d4b');
  c.restore()
 }
 for(let x of [22,918])for(let y of [22,918]){dot2(x,y,18,gold);dot2(x,y,9,dark,2,'#f1bc63')}
}
function flatState(c){
 const q=boardKit(lab);
 for(const j of [plugged,otherJack].filter(Boolean)){
  const [x,y,v]=q.J[j];
  c.save();c.translate(x,y);if(v)c.rotate(Math.PI/2);
  c.fillStyle='#eee8d8';c.strokeStyle='#695e54';c.lineWidth=2;c.fillRect(-23,-17,46,36);c.strokeRect(-23,-17,46,36);
  for(const d of [-1,1]){c.beginPath();c.moveTo(d*8,1);c.lineTo(d*8,-29);c.strokeStyle=d<0?'#cf4338':'#080b10';c.lineWidth=6;c.stroke()}
  c.fillStyle=railOn(j===circ.j?circ.ps:5)?'#149969':'#585957';c.fillRect(-12,9,24,5);c.restore()
 }
 for(let [k,[x,y,v]] of [...Object.entries(q.H),...Object.entries(q.vol||{}).map(([i,pos])=>['H'+i,pos])]){
  const select=k.startsWith('H');c.save();c.translate(x,y);if(v)c.rotate(Math.PI/2);
  c.fillStyle='#18191e';c.fillRect(-22,-13,44,26);
  c.fillStyle='#ebc977';for(let u of select?[-16,0,16]:[-10,10])c.fillRect(u-3,-4,6,8);
  if(select||!opened.has(Number(k))){
   let dx=select?(+k.slice(1)===circ.vH&&selectPort===5?9:-9)*(v?-1:1):0;
   c.fillStyle='#34373e';c.strokeStyle='#80878d';c.lineWidth=1.25;c.fillRect(dx-16,-12,32,24);c.strokeRect(dx-16,-12,32,24);
   c.fillStyle='#7cd4ad';c.fillRect(dx-10,-8,20,4);
  }
  c.restore()
 }
 for(let [i,[x,y]] of q.P.entries()){
  const r=lab===4?45:34;c.save();c.translate(x,y);
  c.fillStyle='#a9a89e';c.strokeStyle='#141619';c.lineWidth=3;
  c.beginPath();if(lab===4)c.arc(0,0,r*1.6,0,Math.PI*2);else c.roundRect(-48,-48,96,96,6);c.fill();c.stroke();
  c.beginPath();c.arc(0,0,r,0,2*Math.PI);c.fillStyle=lab===4?'#878988':'#242629';c.fill();c.stroke();
  c.rotate((290*(i+1===circ.pot?pot/circ.limit:.45)-145)*Math.PI/180);c.fillStyle='#ffed9c';c.fillRect(-3,-r+2,6,r*.62);c.restore()
 }
 if(q.led){
  const [x,y]=q.led;c.beginPath();c.arc(x,y,25,0,Math.PI*2);c.fillStyle=circ.id==='d4'&&sys?.b?.id>.1?'#ff593d':'#97443a';c.fill()
 }
}

