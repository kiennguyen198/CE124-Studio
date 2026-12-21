from pathlib import Path
def patch(p,*changes):
 f=Path(p)
 text=f.read_text(encoding='utf-8-sig')
 for a,b in changes:
  assert a in text,a
  text=text.replace(a,b)
 f.write_text(text,encoding="utf-8")
patch('build.cjs',("write('lab5.html',old)", """old=old.replace('</body>',\`<script>try{localStorage.setItem('ce124.studio.v1.last','5')}catch{}</script></body>\`);
write('lab5.html',old)""".replace('\\'+chr(96),chr(96))))
patch('src/main.js',("bind();window.ready3=true;","bind();saveJson('ce124.studio.v1.last',lab);window.ready3=true;"),("case 'signalScreen':return readScreen();","case 'signalScreen':return readScreen(inside||look!=='gen');"))
patch('src/menus.js',("function readScreen(){\n const sc=look!=='gen',source=sc?st:sg;", "function readScreen(sc=look!=='gen'){\n const source=sc?st:sg;"))
patch('src/ui.js',("const box=$('dialog');", "const box=$('dialog');\n if($('modalTitle').textContent!==title&&$('alertText'))$('alertText').hidden=true;"),
 ("html='<span class=\"mint\">CH1 → CH2</span><div style=\"color:var(--gold)\">Vin '+read(0,4)+'</div><div style=\"color:var(--sky)\">Vout '+read(1,4)", """html='<span class="mint">'+(task().math?'Điện áp so với T16':'CH1 → CH2')+'</span><div style="color:var(--gold)">'+(task().math?'T18 ':'Vin ')+read(0,4)+'</div><div style="color:var(--sky)">'+(task().math?'T17 ':'Vout ')+read(1,4)"""))
patch('src/devices.js',("s.normal=false;s.math=false;s.x=0;", "s.normal=false;s.math=s.math&&!!task().math;s.x=0;"),
 ("if($('dialog')?.open){let n=", "if($('dialog')?.open){$('note').style.display='none';let n="))
patch('src/equipment.js',("if(u==='mA'&&vmState===6){x/=1000;u='A'}","if(u==='mA'&&vmState===6&&(!vmIndex||Math.abs(x)>=1000)){x/=1000;u='A'}"),
 ("if(!powerOn&&i!==undefined&&![0,1].includes(i))return say('Bài này dùng '+wantedPS()+' V, chọn công tắc phù hợp.');","let source=circ.j5?selectPort:circ.ps;\n if(i!==undefined&&i!==(source===5?1:0))return say('Mức '+source+' V dùng '+(source===5?'SW2 (5 V)':'SW3 (V_IN)')+'.');"))
patch('src/practice.js',("if(!isAC()||last.ps!==task().ps||task().point||task().pot!=null)muteKit();","if(last.open||task().open||last.ps!==task().ps||!needPS()&&!isAC()||(!isAC()&&last.type!==task().type))muteKit();\n  else if(task().point||circ.dcGen&&last.gate!==task().gate)gens.forEach(g=>g.on=false);"),
 ("if(needPS())out.push(wantedPS()+' V');", "if(needPS()&&(isAC()||!t.name.endsWith(' · '+wantedPS()+' V')))out.push(wantedPS()+' V');"),
 ("else out.push(t.name+' · '+rangeName(expectedScale()));", "else out.push((t.gate!=null&&t.name===t.gate+' V'?'VDS':t.name)+' · '+rangeName(expectedScale()));"))
patch('src/board.js',("let tw=(k.length*7+13),th=22", "const off=k.startsWith('HD')&&opened.has(Number(k.slice(2))),caption=off?k+' hở':k;\n  let tw=(caption.length*7+13),th=22"),
 ("let col=bright?'#44fac3':used", "let col=bright?'#44fac3':off?'#ffcb74':used"),
 ("(bright?'target':used>=0?'used':'')", "(bright?'target':used>=0||off?'used':'')"),
 ("+'\">'+k+'</button>';","+'\">'+caption+'</button>';"))

