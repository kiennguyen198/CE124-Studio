from pathlib import Path
def load(f):return Path(f).read_text(encoding='utf-8-sig')
def save(f,s):Path(f).write_text(s,encoding='utf-8')
p='src/three-kit.js'
s=load(p)
s=s[:s.index(' const pic=')]+""" const artwork=makeArtwork(lab),pic=new T.CanvasTexture(artwork.canvas);
 pic.colorSpace=T.SRGBColorSpace;pic.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
 const face=plane(p,90,-90,0,180,180,new T.MeshStandardMaterial({map:pic,roughness:.78,metalness:.03}));
 face.receiveShadow=true;
 populateBoard(p,artwork.parts);
"""+s[s.index(' for(let x of [4.2'):]
s=s.replace('box(p,x,-y,.23,4.8,4.8,.47,mat(0xd3ba8d,.42,.7),.1);','box(p,x,-y,.16,4.8,4.8,.32,mat(0xe0b86c,.41,.57),.13);')
s=s.replace('cyl(p,x,-y,.52,.84,.14,mat(0x514538,.74),12);','cyl(p,x,-y,.36,.88,.12,mat(0x30291d,.74),20);tor(p,x,-y,.41,.86,.11,brass,16);')
s=s[:s.index(' if(lab===1){')]+s[s.index(' hit(p,90,-90,-.8'):]
s=s.replace("function marks(){annotationPoints(k=>markers[k]?screenPoint(anchor(markers[k])):null)}","""function marks(){annotationPoints(k=>markers[k]?screenPoint(anchor(markers[k])):null,k=>{
 const a=labelAnchors[k];return a?screenPoint(place(pcb,a[0]*mm,-a[1]*mm,.3)):null
})}""")
save(p,s)
p='src/flat.js'
s=load(p).replace('kitImg=new Image(),','kitImg=document.createElement("canvas"),')
s=s.replace('return p?transform(p):null;\\n });'.replace('\\n','\n'),'return p?transform(p):null;\n },k=>labelAnchors[k]?transform(labelAnchors[k]):null);')
s=s.replace('if(kitImg.naturalWidth)c.drawImage(kitImg,l,t,180*s,180*s);',"""c.drawImage(kitImg,l,t,180*s,180*s);
  c.save();c.translate(l,t);c.scale(s*mm,s*mm);flatState(c);c.restore();""")
s=s.replace('kitImg.onload=()=>paint();kitImg.src=seedPhoto();','kitImg.width=kitImg.height=2048;kitImg.getContext("2d").drawImage(makeArtwork(lab,true).canvas,0,0);')
save(p,s)
p='src/board.js';s=load(p)
s=s.replace('annotationPoints(coords)','annotationPoints(coords,printed)')
s=s.replace('  for(let [dx,dy] of dirs) {',"""  const printPoint=printed?.(k);
  if(printPoint&&Math.hypot(printPoint[0]-x,printPoint[1]-y)<110)dirs.unshift([printPoint[0]-x,printPoint[1]-y]);
  for(let [dx,dy] of dirs) {""")
save(p,s)
p='src/ui.js';s=load(p)
s=s.replace("choices.map(c=>opt(c.id,c.name,c===circ))","choices.map(c=>opt(c.id,c.name+(lab===1?' · T'+c.nt[0]+'–T'+c.nt.at(-1):''),c===circ))")
s=s.replace("  if(circ.full)widget+=", """  if(lab===1&&task().type==='dio'&&!demoMode())widget+=action('reverse','Đảo que','',''+(ends[6]&&ends[7]?'':'disabled'));
  if(circ.full)widget+=""")
save(p,s)
p='src/main.js';s=load(p)
s=s.replace("  case 'undo':return undoLead();","""  case 'reverse':
   if(lab!==1||!ends[6]||!ends[7]||demoMode())return;
   preserveWire();[ends[6],ends[7]]=[ends[7],ends[6]];active=-1;hold=null;entryFeedback='';return render();
  case 'undo':return undoLead();""")
save(p,s)
p='src/practice.js';s=load(p)
s=s.replace("add(t.ol?'Kiểm tra chiều ngược':'Đọc '+t.name,t.ol?m.ol:!m.err&&!m.ol&&m.type===t.type", "add(t.ol?(t.isolated?'Kiểm tra cách điện':'Kiểm tra chiều ngược'):'Đọc '+t.name,(lab!==1||targetOK(6)&&targetOK(7))&&(t.ol?m.ol&&m.type===t.type:!m.err&&!m.ol&&m.type===t.type)")
s=s.replace("leadName(i)+' vào '+Tn(w[i])+', '+leadName(i+1)+' vào '+Tn(w[i+1])+'.'+(i===6&&t.ol?' Đúng cặp chân mới chấp nhận OL.':''));","""leadName(i)+' vào '+Tn(w[i])+', '+leadName(i+1)+' vào '+Tn(w[i+1])+'.'+
   (i===6&&t.ol?' Đúng cặp chân mới chấp nhận OL.':'')+(lab===1&&t.type==='dio'&&leadAt(6)===w[7]&&leadAt(7)===w[6]?' Bấm Đảo que để đổi chiều.':'')+
   (lab===1&&circ.id==='cap'&&t.a===19?' C2 có cực dương ở T19.':''));""")
save(p,s)
p='src/equipment.js';s=load(p)
s=s.replace("  if(x==null)return {ol:true,type};", """  if(lab===1&&type==='cap'&&a===18&&b===19)return {err:'C2 đang ngược cực. Đặt que đỏ ở T19 (+) và que đen ở T18 (−).'};
  if(x==null)return {ol:true,type};""")
save(p,s)
p='src/menus.js';s=load(p)
s=s.replace(" '<h3>Đo ngay một lần</h3>", """ (lab===1?'<p><b>Lab 1 có 6 nhóm.</b> Chọn tên nhóm ở đầu hàng thứ hai để chuyển từ điện trở sang biến trở, tụ, diode, BJT hoặc MOSFET. Chỉ các chân trong nhóm đang chọn nhận que. Đo bán dẫn bằng thang Diode. Bấm <b>Đảo que</b> để kiểm tra chiều còn lại của cùng cặp.</p>':'')+
 '<h3>Đo ngay một lần</h3>""")
save(p,s)

