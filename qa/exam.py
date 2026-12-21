from pathlib import Path
def modify(p,*changes):
 f=Path(p)
 s=f.read_text(encoding='utf-8-sig')
 for a,b in changes:
  if isinstance(a,tuple):
   i=s.index(a[0]);j=s.index(a[1],i+len(a[0])) if a[1] else len(s)
   s=s[:i]+b+s[j:]
  else:
   assert a in s,a
   s=s.replace(a,b)
 f.write_text(s,encoding='utf-8')
modify("build.cjs",("'equipment','practice','board'", "'equipment','practice','exam','board'"))
modify('src/exam.js',(" const id=circ.id,u=unitIndex,i=lineIndex;\n const chosen=U0().ticket;\n",""))
modify('src/main.js',(("  case 'exam':","  case 'demo':"),"""  case 'exam':
   if(mode==='exam')return finishExam(false);
   return openExam();
  case 'startExam':return startExam(5);
"""),
 ("if(cmd==='view'){","if(cmd==='draw')return startExam(idx,ceTickets[Math.floor(Math.random()*ceTickets.length)]);\n if(cmd==='ticket')return startExam(Number(j)||5,ceTickets[idx-1]);\n if(cmd==='view'){"))
modify('src/equipment.js',("let a=t.math?[13,14,18,16,17,16]:circ.circuit;", "let a=t.math?[13,14,18,16,17,16]:(t.wires||circ.circuit);"),
 ("if(i===2&&lab===3&&", "if(i===2&&lab===3&&!task().wires&&"))
modify('src/model.js',("'VCE (V)':vc-ve,", "'VCE (V)':vc-ve,'VBE (V)':vb-ve,"),("'Zin (Ω)':rin,", "'Rin(base) (Ω)':(c.beta+1)*mag,'Zin (Ω)':rin,"))
modify('src/practice.js',
 (("function finishExam(success){",""),""),
 ("if(t.gate!=null)out.push", "if(U0().ticket)out.push('Hình '+U0().ticket.figure+' · Thăm '+U0().ticket.code);\n if(t.gate!=null)out.push"),
 ("if(mode==='exam'){finishExam(true);return}", "if(mode==='exam')return examStep();"),
 ("function switchLine(i){\n if(mode==='exam'||", "function switchLine(i,internal=false){\n if(mode==='exam'&&!internal||"),
 ("if(last.open)opened.delete(last.open);", "if(last.open&&!U0().ticket)opened.delete(last.open);\n  if(isAC()&&last.type!=='ac'){muteKit();ends.fill(null,6)}"),
 ("function switchMode(m) {", "function switchMode(m,plan=null) {"),
 ("watch=null;examRemaining=null;", "watch=null;examRemaining=null;examPlan=null;"),
 ("hints=false;showNames=true;clearBench();\n const stop=Date.now()+300000;\n examRemaining=300;", """examPlan=plan||{minutes:5,id:circ.id,unit:unitIndex,index:lineIndex};
 circ=mapOf(examPlan.id);unitIndex=examPlan.unit;lineIndex=examPlan.index;
 hints=false;showNames=true;clearBench();
 const stop=Date.now()+examPlan.minutes*60000;
 examRemaining=examPlan.minutes*60;"""),
 ("pairs.forEach(([k,u,x])=>r[k+(u?' ('+u+')':'')]=roundN(x,6));","""r['Bạn nhập']=pairs.map(([k,u],i)=>k+' = '+($('n'+i)?.value.trim()||'—')+(u?' '+u:'')).join(' · ');
 if(!isAC()){
  r['Đại lượng']=t.gate!=null&&t.name===t.gate+' V'?'VDS':t.curve?'VD':t.point?t.axis:t.name.split(' · ')[0];
  r['Số đo mô phỏng']=roundN(pairs[0][2],6);r['Đơn vị']=pairs[0][1];
 }else pairs.forEach(([k,u,x])=>r[k+(u?' ('+u+')':'')]=roundN(x,6));"""),
 ("if(circ.ps)r['Nguồn (V)']=sys.v;", "if(needPS())r['Nguồn (V)']=sys.v;"),
 ("if(t.ref!=null)r['Mẫu danh định']=t.ref;", """if(t.ref!=null){
  r['Danh định']=t.ref;
  r['Sai lệch (%)']=100*Math.abs(pairs[0][2]-t.ref)/t.ref;
 }"""))
modify('src/ui.js',("exam?'THI THỬ':'TỰ LUYỆN'", "exam?(examPlan?.ticket?'THI THỬ · THĂM '+examPlan.ticket.code:'THI THỬ'):'TỰ LUYỆN'"),
 ("exam?'THI THỬ':ok?", "exam?examStamp():ok?"),
 ("(exam?'Nộp bài':record", "(exam?(examPlan?.ticket&&lineIndex<2?'Ghi và tiếp tục':'Nộp bài'):record"),
 ("let prompt=active>=0?", "let prompt=active>=0?"),
 ("'Chọn dụng cụ và làm theo đề. Bấm Gợi ý nếu cần.';", "targetDescription()+' · Bấm Gợi ý nếu cần.';"))
modify('src/three-kit.js',("[[-5,0x944730],[-2,0xab3027],[1.4,0xbb2b21],[5,0xc5aa59]]","[[-5,0xb82b22],[-2,0xb82b22],[1.4,0x763626],[5,0xc5aa59]]"))
modify('src/index.html',("#info{max-width:min(620px,96vw)}","#info{max-width:min(620px,96vw);border:1px solid #405e70;background:#132633;color:var(--fg);padding:0;border-radius:16px;max-height:90dvh}#info::backdrop{background:#03111fb3;backdrop-filter:blur(3px)}"),
 ("Thử", "Thử"),
 ("Thi thử 5 phút là bài tự luyện.","Thi thử giới hạn 5 phút cho một lượt tự chọn. Lab 3 có thêm hai mẫu thăm CE theo đề cũ với tùy chọn 5 hoặc 7 phút."))

