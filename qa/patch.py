from pathlib import Path
def edit(file,pairs):
 p=Path('src',file)
 s=p.read_text(encoding='utf-8-sig')
 for a,b in pairs:
  assert a in s, a
  s=s.replace(a,b)
 p.write_text(s,encoding='utf-8')
edit('three-kit.js',[('[[340,176],[286,160]]','[[340,176]]')])
edit('catalog.js',[('[0,2500,5000,10000]','[1000,2500,5000,7500]'),('Ban đầu đặt POT1 = 0 Ω. So sánh','Các mốc POT1 theo bảng khảo sát của nhóm. So sánh')])
edit('practice.js',[('|Av| mes.','|Av| đo'),('function grade(){','function grade(){'),("if(t.ol)return [['Hiển thị','', 'OL']];","if(t.ol)return [['Hiển thị','', 'OL']];")])
edit('screens.js',[("'Pulse','Noise'","'Pulse','DC'"),("wave(g.w,i/175+g.p/360)","wave(g.w,i/175+g.p/360,g.duty)")])
edit('devices.js',[("return [null,hz(f),sec(1/f),volt(a.mean),volt(a.pp),volt(a.rms),volt(a.mn),volt(a.mx),sec(.295/f),sec(.295/f),sec(.5/f),sec(.5/f)][t]","let asV=v=>volt(+v.toPrecision(4));return [null,hz(f),sec(1/f),asV(a.mean),asV(a.pp),asV(a.rms),asV(a.mn),asV(a.mx),sec(.295/f),sec(.295/f),sec(.5/f),sec(.5/f)][t]"),
 ("function say(t){$('note').textContent=t;",'''function say(t){
 if($('dialog')?.open){let n=$('alertText');if(!n){n=document.createElement('p');n.id='alertText';n.className='warn';$('dialog').append(n)} n.hidden=false;n.textContent=t;clearTimeout(toastId);toastId=setTimeout(()=>{n.hidden=true},4900);return}
 $('note').textContent=t;''')])
edit('ui.js',[("function closeModal(){let video=", "function closeModal(){if($('alertText'))$('alertText').hidden=true;let video="),("const box=$('dialog');\n $('modalTitle')","const box=$('dialog');\n $('modalTitle')"),
 ("const stamp=[keyRow(),ok,mode", "const stamp=[keyRow(),ok,mode"),
 ("let keepOpen=$('brief')?.open;", "let keepOpen=$('brief')?.open;"),
 ("'VOM · '+displayVm()", "'VOM · '+displayVm()"),
 ("'Vin '+read(0,4)","'Vin '+read(0,4)") if "'Vin '+read(0,4)" in Path('src/ui.js').read_text('utf8') else ("'Hiện sóng'","'Hiện sóng'")])

