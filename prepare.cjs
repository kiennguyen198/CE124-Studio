// Extract the shared instrument geometry and controls once, keeping the original Lab 5 independent.
const fs=require('fs');
const read=f=>fs.readFileSync('engine/'+f+'.js','utf8').replace(/^\ufeff/,'').replace(/\r\n/g,'\n');
const slice=(f,from,to)=>read(f).split('\n').slice(from-1,to).join('\n')+'\n';
const write=(f,s)=>fs.writeFileSync('src/'+f+'.js',s);
write('devices',(slice('base',1,3)+slice('base',6,98))
 .replace('function wave(w,a)','function wave(w,a,duty=50)').replace("return w=='Sine'", "return w==='DC'?0:w=='Sine'").replace("w=='Pulse'?.3:.5","w=='Pulse'?.3:duty/100")
 .replace('if(i<4)G().w=',"if(i===4){G().w='DC';par=2}else if(i<4)G().w=").replace("else if(i==4)return say('Noise không thuộc phạm vi bản tập.');","")
 .replace('hai bài thi','các bài thí nghiệm').replace('bài tập Lab 5','bài này')
 .replace('f=data.f;if(!t)', 'f=data.a[i].f||data.f;if(!t)').replace("trig?hz(data.f)","trig?hz(data.a[src].f)")
 .replace('if(z.f<','if(!validChange(z))return;if(z.f<')
 .replace('const divs=[.002','const divs=[.0001,.0002,.0005,.001,.002')
 .replace('initScope();scope.on[1]', 'frozen=null;initScope();scope.on[1]')
 .replace('scope.m', 'scope.m')
 .replace('for(let i=-9','for(let i=-9')
 .replace("else if(i===1){gens[gi]=gen();","else if(i===1){gens[gi]=gen();")
 .replace("else if(i===4){G().w", "else if(i===4){G().w")
 .replace('function load(i){','function load(i){if(gens[i].on&&circ.dcGen)return say("Tắt Output trước khi đổi tải của Q2.");')
 .replace('function soft(i){','function soft(i){if(gm==="wave"&&G().on&&circ.dcGen)return say("Tắt Output trước khi đổi dạng phát DC.");')
 .replace('if(!Number.isFinite(x)', 'if(!Number.isFinite(x)')
 .replace('if(f', 'if(f'));
write('world',read('world'));
const machines=read('machines').replace("'Pulse','Noise'", "'Pulse','DC'").replace('wave(g.w,i/175+g.p/360)','wave(g.w,i/175+g.p/360,g.duty)').replace('Lab5','CE124');
write('machines',machines);
write('vom',(slice('kit',1,20)+slice('kit',41,48)+slice('kit',103,168)+slice('kit',171,171)+slice('kit',173))
 .replace('group(kit,-90,84,0)','group(kit,-90,90,0)').replace('pcb.scale.setScalar(.1)','pcb.scale.setScalar(1)')
 .replaceAll('sang J1','sang KIT').replace("hit(p,43,-16,9,10,12,12,'V_IN · dây hai lõi sang KIT',toggleJ","hit(p,43,-16,9,10,12,12,'V_IN · dây hai lõi sang KIT',()=>toggleJ()")
 .replace('jst(p,a,91+16*j,2,1.16,true)',"let k=jst(p,a,91+16*j,2,1.16,true);if(a===58&&j===1){psB=k;hit(p,a,-107,8,12,12,12,'Giắc CE124 · 5 V',()=>toggleJ(),{jack:true})}")
 .replace('useVm(0,true)','useVm(0,true)').replace("vmGlow=false;vmSet(0)","vmGlow=false;redJack=3;vmSet(0)")
 .replace('i%a.length','(a.length+i)%a.length').replace('if(!build&&ends.slice', 'if(!build&&ends.slice'));
let cb=read('cables').replaceAll('sang J1','sang KIT').replace('toggleJ,{jack:true}','()=>toggleJ(),{jack:true}')
 .replace("i?'VOM · que đen, COM':'VOM · que đỏ, VΩ',()=>vmPlug(i?2:3)","i?'VOM · que đen, COM':'VOM · dây đỏ',()=>vmPlug(i?2:redJack)")
 .replace('vmPorts,plugged','vmPorts,redJack,vmIndex,plugged').replace('sockets[3-i]','sockets[i?2:redJack]')
 .replace("if(inSupply())","if(look==='supply')")
 .replace('let src=cpower','for(let h of cpower)h.visible=!!circ.ps;\n if(circ.ps){let sourceJack=(plugged===circ.j5||circ.ps===5)?psB:psA; j1=powerJacks[plugged||circ.j];\n let src=cpower')
 .replace('anchor(psA,9)','anchor(sourceJack,9)').replace('psA.getWorldQuaternion','sourceJack.getWorldQuaternion')
 .replace(' }\n renderer.shadowMap.needsUpdate=true',' }}\n renderer.shadowMap.needsUpdate=true')
 .replace('dir.normalize();p.position', 'if(n&&i>=6){let other=ends[13-i],q=other&&anchor(pads[other].spot);if(q&&q.distanceTo(a)<50){let side=Math.abs(a.z-q.z)>2?Math.sign(a.z-q.z):(i===6?-1:1);dir.set((i===6?.59:-.59),1,side*.58)}else dir.set(i===6?.7:-.7,.96,.53)}\n dir.normalize();p.position')
 .replace("txt('CE124     /     LAB 05',","txt('CE124     /     LAB 0'+lab,")
 .replace("txt('KHUẾCH ĐẠI ĐẢO',12,27);txt('KHÔNG ĐẢO',85,27)","txt(subjects[lab].name.toUpperCase(),12,27)")
 .replace('Ghi Rf, độ lợi, dạng sóng và nhận xét.', 'Ghi thông số, dạng sóng và nhận xét.')
 .replace("()=>drawer(true)", "()=>openSheet()");
write('cables',cb);
write('screens',slice('world',43,50)+slice('machines',123,148));

