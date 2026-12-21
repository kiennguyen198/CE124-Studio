from pathlib import Path
def patch(p,*changes):
 f=Path(p)
 s=f.read_text(encoding='utf-8-sig')
 for a,b in changes:
  assert a in s,a
  s=s.replace(a,b)
 f.write_text(s,encoding="utf-8")
patch('build.cjs',("'ui','references','sheet'", "'ui','prep','references','sheet'"))
patch('src/main.js',("if(cmd==='draw')","if(cmd==='pick')return verifyPrep(idx);\n if(cmd==='draw')"),
 ("case 'learn':return learn();","case 'learn':return learn();\n  case 'prep':return prep();\n  case 'verifyPrep':return verifyPrep();\n  case 'revealPrep':return verifyPrep(null,true);\n  case 'advancePrep':return prep(warmIndex+1);"),
 ("e=>{if(e.target.id==='formRead')", "e=>{if(e.target.id==='prepForm'){e.preventDefault();verifyPrep()}if(e.target.id==='formRead')"))
patch('src/references.js',(" if(lab>=3)a.push", """ if(lab===1)a.push(['l1-r.png','Mã màu điện trở','Ví dụ bốn vòng màu trong phần chuẩn bị Lab 1. Thử đọc các chữ số và hệ số nhân trước khi làm câu tự kiểm tra.'],['l1-c.jpg','Điện dung và điện áp','Điện dung ghi bằng µF. Con số đi kèm V là điện áp định mức của tụ hóa.'],['l1-bjt.png','Tiếp giáp BJT','Đối chiếu NPN và PNP trong hướng dẫn Lab 1. Sơ đồ hai diode dùng cho phép thử tiếp giáp.']);
 if(lab>=3)a.push"""),
 ("'<div class=\"row\">'+action('resources','Xem ảnh và sơ đồ')","'<div class=\"row\">'+action('prep','Tự kiểm tra · 6 câu')+action('resources','Xem ảnh và sơ đồ')"),
 ("'Ôn nhanh · '+circ.name,texts[lab]", "'Ôn nhanh · '+circ.name,'<div class=\"row\">'+action('prep','Tự kiểm tra · 6 câu','outlineMint')+'</div>'+texts[lab]"),
 ("Nhấn Biểu đồ","Nhấn Biểu đồ") if False else ("['kit'+lab","['kit'+lab"))
patch('src/ui.js',("action('learn','Ôn nhanh')+action('resources','Xem KIT')", "action('learn','Ôn nhanh')+(exam?'':action('prep','Tự kiểm tra'))+action('resources','Xem KIT')"))
patch('src/catalog.js',("Nhấn Biểu đồ để xem các điểm đã lưu.","Mở Phiếu đo để xem đồ thị các điểm đã lưu."))
patch('src/index.html',("Dùng dấu ? để xem cách chỉnh máy.", "Dùng dấu ? để xem cách chỉnh máy. Mục Ôn nhanh có 6 câu tự kiểm tra ở mỗi lab mới."))
patch('src/practice.js',("return openSheet(true);","return openSheet(true);"),("if(first){entryFeedback", "if(first){entryFeedback"),("if(typeof t==='string')return s.trim().toUpperCase()===t;", "if(typeof t==='string')return s.trim().toUpperCase()===t;"))

