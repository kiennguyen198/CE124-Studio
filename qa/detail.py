from pathlib import Path
def edit(name,pairs):
 p=Path(name)
 s=p.read_text(encoding='utf-8-sig')
 for a,b in pairs:
  assert a in s,a
  s=s.replace(a,b)
 p.write_text(s,encoding='utf-8')
edit('src/plates.js',[
('tag(n+1,0,-27);','tag(n+1,0,-25);'),('tag(n+2,0,27);','tag(n+2,0,26);'),
("tag('POT'+(i+1),-67,0,14);tag('J'+j,0,-29,15);","tag('POT'+(i+1),0,47,14);tag('J'+j,46,0,15);"),
("tag('J2',47,0);tag('POT4',5,-69,16);","tag('J2',48,-11);tag('POT4',32,-69,15);"),
("for(let n of [14,16,20,23,24])tag(n,0,-32,15);","for(let n of [14,16,20,23])tag(n,0,-39,15);tag(24,-42,-18,15);"),
("tag('J6',44,-5,13);tag('J5',44,0,13);tag('H3',-25,5,14);","tag('J6',1,-46,13,'J6 · 12V');tag('J5',53,-2,13,'J5 · 5V');tag('H3',0,-42,14);"),
("word('12V',59,607,13);word('5V',54,690,13);word('VCC',97,787,13,0,accent,600,true);","word('VCC',125,792,13,0,accent);"),
("tag('HD7',-36,40,13)","tag('HD7',0,44,13)"),
("tag(25,0,27);tag(26,0,27);","tag(25,-43,0);tag(26,-38,0);"),
("chip('R15',413,712,'471',0,20,0)","part('smd',410,712,22,0,'471');word('R15',411,736,12)"),
("part('to92',243,644,0,180,'C1815');word('Q3',244,604,14)","part('to92',243,649,0,0,'C1815');word('Q3',244,612,14,0,accent,600,true)"),
("word('AC IN',88,128,13)","word('AC IN',99,126,13)"),
("chip('R12',880,422,'472',20,23)","chip('R12',880,422,'472',-25,35)"),
("word('AC IN',525,75,13)","word('AC IN',523,68,13)"),
("tag('J2',0,-31,16,'J2  +12V');tag('HD2',0,-39,13)","tag('J2',-68,-13,14,'J2  +12V');tag('HD2',29,-31,13)"),
("tag('HD10',-48,40,14);tag('HD14',39,12,13);tag('POT2',-2,-96,16)","tag('HD10',-44,32,14);tag('HD14',47,24,13);tag('POT2',-43,-104,15)"),
("word('DRAIN',276,310,14,0,accent,600,true);word('SOURCE',257,422,13)","word('DRAIN',257,304,13);word('SOURCE',250,423,13)"),
("tag('J1',-6,-32,14,'J1  +12V');tag('HD1',34,-24,13)","tag('J1',-75,-13,14,'J1  +12V');tag('HD1',42,-28,13)"),
("tag('POT1',-5,-95,16)","tag('POT1',-22,-104,15)"),
("word('GATE',680,313,13,0,accent,600,true);word('DRAIN',710,287,13);word('SOURCE',721,414,12,0,accent,600,true);","word('GATE',638,309,13);word('DRAIN',718,279,12);word('SOURCE',750,431,12);"),
("word('Q3',881,153,15);","word('Q3',879,151,15);"),("part('to220',881,214,0,90","part('to220',863,214,0,90"),
("tag('HD8',-45,22,13);tag('HD12',47,20,13);","tag('HD8',-54,29,13);tag('HD12',33,37,13);"),
("word('DC+',757,809,12);word('DC−',876,809,12);","word('DC+',760,789,12);word('DC−',862,789,12);"),
("line(650,715,650,709);line(809,765,809,709);","line(809,765,809,709);")])
edit('src/catalog.js',[
 ("P:[[153,92],[421,92],[689,92],[151,551]]","P:[[153,98],[421,98],[689,98],[151,551]]"),
 ("P:[[560,513],[108,587]]","P:[[560,535],[108,602]]"),
 ("[688,508],[628,508]","[688,508],[628,508]")])
edit('src/practice.js',[("t.isolated?'Kiểm tra cách điện'","t.isolated?(circ.id==='bjt'?'Kiểm tra C–E':'Kiểm tra cách điện G')")])
edit('src/board.js',[("  if(active>=0)return connect(active,n);","""  if(!circ.nt.includes(n)){
   let other=circuits(lab).find(c=>c.nt.includes(n));
   if(!other)return;
   return say(mode==='exam'?'Chân này nằm ngoài nhóm đang thi.':k+' thuộc '+other.name+'. Đổi nhóm ở menu trên để đo chân này.');
  }
  if(active>=0)return connect(active,n);""")])
edit('src/three-kit.js',[
 ('||q.pad&&!circ.nt.includes(asNum(q.pad))','||q.pad&&!circ.nt.includes(asNum(q.pad))&&(lab!==1||landing)'),
 ('  if(close||landing)return close||get(a=>a.pad);','  if(close||landing)return close||get(a=>a.pad);')])
edit('src/flat.js',[
 ('kitImg=document.createElement("canvas"),','kitImg=null,'),
 ('kitImg.width=kitImg.height=2048;kitImg.getContext("2d").drawImage(makeArtwork(lab,true).canvas,0,0);','kitImg=makeArtwork(lab,true).canvas;'),
 ('for(let n of circ.nt){','for(let n of lab===1?series(37):circ.nt){')])
edit('src/artwork.js',[("isFlat?2048:Math.min(3072,4096)","isFlat?2048:3072")])

