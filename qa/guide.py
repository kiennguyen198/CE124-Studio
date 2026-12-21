from pathlib import Path
def patch(p,*changes):
 f=Path(p)
 s=f.read_text(encoding='utf-8-sig')
 for a,b in changes:
  assert a in s,a
  s=s.replace(a,b)
 f.write_text(s,encoding="utf-8")
patch('src/ban.html',('<button id="unarm"', '<button id="writeNow" data-act="writeNow" hidden class="primary">Ghi số ↓</button><button id="unarm"'))
patch('src/main.js',("case 'side':return reduceGuide();", "case 'side':return reduceGuide();\n  case 'writeNow':return revealReading();"))
patch('src/ui.js',
 ("lastTab=stamp;", """$('writeNow').hidden=!ok||demo;
 const hasGuide=!$('workspace').classList.contains('hideGuide');
 if(ok&&!demo&&hasGuide&&stamp!==lastTab)requestAnimationFrame(()=>revealReading(false));
 lastTab=stamp;"""),
 ("function reduceGuide(force){","""function revealReading(manual=true){
 if(manual&&$('workspace').classList.contains('hideGuide'))reduceGuide(false);
 const answer=$('answer'),panel=$('guide');
 const a=answer.getBoundingClientRect(),p=panel.getBoundingClientRect();
 if(a.bottom>p.bottom-10)panel.scrollTop+=a.bottom-p.bottom+18;
 if(a.top<p.top)panel.scrollTop+=a.top-p.top-18;
 if(manual)$('n0')?.focus({preventScroll:true});
}
function reduceGuide(force){"""),
 ("'Đủ điều kiện đo. Nhập kết quả trên bảng hướng dẫn rồi bấm kiểm tra.'", "'Đã sẵn sàng. Nhập số theo đơn vị trên phiếu đo.'"),
 ("'GHI SỐ':'BƯỚC '", "'ĐỦ BƯỚC':'BƯỚC '"),
 ("let text=look==='vom'?", "let text=look==='vom'?"))
patch('src/practice.js',("function resetInputs(){lastTab='';entryFeedback='';", "function resetInputs(){lastTab='';$('guide').scrollTop=0;entryFeedback='';"),
 ("if(needPS())add('Bật nguồn KIT',sys.powered&&sys.v===wantedPS(),'power','Kiểm tra cặp nguồn và jumper, rồi bật nguồn KIT.');","if(needPS())add('Bật nguồn KIT',sys.powered&&sys.v===wantedPS(),'power','Kiểm tra giắc và jumper rồi bật nguồn KIT ('+(wantedPS()===5?'SW2 · 5 V':'SW3 · V_IN')+').');"),
 ("let jack=t.type==='amp'?", "let jack=t.type==='amp'?"),
 ("add('VOM · '+rangeName(k)+' · '+jack,", """const vmRange=k===7&&vmIndex?'A (đọc mA)':rangeName(k);
  add('VOM · '+vmRange+' · '+jack,"""),
 ("+jack+'. Chọn '+rangeName(k)+", "+jack+'. Chọn '+vmRange+"),
 ("if(wrong.length){entryFeedback='Kiểm tra '+wrong.join(', ')+'. Đọc đúng đơn vị'+(isAC()?' và dấu của độ lợi.':'.');", """if(wrong.length){entryFeedback='Kiểm tra '+wrong.join(', ')+'. '+(isAC()?(task().rect?'Tần số của sóng trên tải có thể khác tần số vào.':'Đổi mV sang V trước khi chia. '+(sys.spec.clip?'Với dạng sóng giới hạn, hãy ghi độ lớn.':'Ngược pha thì Av âm.')):task().ol?'Gõ OL khi đồng hồ báo hở.':unitReminder());"""),
 ("previousWork={s:snapshot(),record:structuredClone(record),notes}","previousWork={s:snapshot(),record:JSON.parse(JSON.stringify(record)),notes,showNames}"),
 ("record=w.record;notes=w.notes;", "record=w.record;notes=w.notes;showNames=w.showNames;"))
patch('src/menus.js',("const u=task().u;","const u=task().u;") if False else ("'Cách dùng bàn thực hành',","'Cách dùng bàn thực hành',"))
patch('src/main.js',("const u=task().u;", "if(task().ol)return 'Nhập OL để ghi trạng thái hở.';\n const u=task().u;"))
patch('src/flat.js',("vmIndex=i;if(!build){vmState=0;vmTone=0;redJack=3;hold=null;render()}","if(!build&&i===vmIndex)return;\n vmIndex=i;if(!build){vmPorts=[false,false];active=-1;vmState=0;vmTone=0;redJack=3;hold=null;render()}"))
patch('src/ban.html',('Ghi số ↓','Ghi số'))

