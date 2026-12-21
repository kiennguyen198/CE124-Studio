const faceG=group(scene,-171,100,-67),faceS=group(scene,150,91,-65);
faceG.rotation.order=faceS.rotation.order='YXZ';faceG.rotation.y=.103;faceG.rotation.x=-.154;faceS.rotation.y=-.095;faceS.rotation.x=-.083;
const unit=(p,w,h)=>{let a=group(p,-w/2,h/2,0);a.scale.setScalar(w/1000);return a},fg=unit(faceG,260,104),fs=unit(faceS,331,149);
const paintG=surface(1000,400,2.4),paintS=surface(1000,450,2.4),sg=surface(480,272,2),st=surface(384,290,2);
let displays=[],ports=[],bncs=[],lampButtons=[],screenMenu;
function instrumentHousing(){
 let p=faceG;
 box(p,0,0,-139,262,105,273,0xe4e2db,6);box(p,0,0,-274,264,105,14,0xadb3b4,3);box(p,0,0,-8,263,106,15,0xd4d3ce,4);
 for(let s of [-1,1]){
  for(let j of [0,1]){let x=s*122,y=(j?1:-1)*47;
   box(p,x,y,-14,33,13,38,0x939a9f,3);
   box(p,s*129,y*.76,-14,13,29,39,0x949ba5,3);
   box(p,x,y,-262,32,14,34,0x929aa2,3);
   screw(p,x,y,5,2.6);box(p,x,y,5.1,16,1.55,.7,0x6d7479,.27).position.y+=j?4:-4
  }
  let x=s*136;let pin=cyl(p,x,0,-19,14,10,0x777f8b);pin.rotation.y=PI/2;
  let arm=box(p,x,-46,8,7,116,19,0x939aa4,2.5);arm.rotation.x=-.54;
  let foot=box(p,x,-94,38,9,14,27,0x8f97a1,2.3);
  box(p,x*.83,-66,-223,12,38,47,0x60666c,3);
  for(let k=0;k<17;k++)box(p,s*131.15,6,-87-k*7,.6,45,2.7,0x62676b,.3,false)
 }
 box(p,0,-94,38,277,14,26,0x989faa,2.3);for(let k=-6;k<=6;k++)box(p,k*13,-93.8,38,10,15,27,0x9fa6af,1.6,false);
 blob(scene,-180,-132,269,266,.29,.11);blob(scene,-168,-15,292,33,.45,.1);
 p=faceS;
 box(p,0,0,-69,332,151,111,0x8ea8b9,7);box(p,0,0,-15,333,151,28,0xe6e3d8,6);
 box(p,0,0,-119,328,150,25,0x7d97a9,6);
 for(let i=-21;i<=21;i++){if(Math.abs(i)<2||i<-18)continue;let w=box(p,i*7,75.1,-56,3.6,1,47,0x455966,.43,false);w.rotation.y=-.07}
 box(p,-141,75,-52,12,1,18,0x586e7c,1);let ps=live(box(p,-141,77,-52,10,4,10,bone,1));
 hit(p,-141,79,-52,17,8,20,'Tektronix · Bật / tắt',()=>{scopeOff=!scopeOff;ps.position.z=scopeOff?-56:-50;render()});
 for(let s of [-1,1]){
   box(p,s*122,-80,-49,34,17,103,0x8297a5,3);box(p,s*122,-86,-38,36,10,89,0x3d4348,3);
   for(let i=0;i<15;i++)box(p,s*166,55-i*8,-65,.7,3,80,0x526977,.3,false)
   box(p,s*152,0,-124,18,150,11,0x7a95a6,3)
 }
 blob(scene,154,-107,336,166,.36,-.095);blob(scene,149,-73,309,37,.21,-.09);
 for(let [p,w,h] of [[fg,1000,400],[fs,1000,450]]){
  let a=p==fg?'gen':'scope';hit(p,w/2,-h/2,-6,w,h,8,'Xem gần '+(a=='gen'?'SIGLENT':'Tektronix'),()=>view(a),{back:true})
 }
}
function button3(p,c,id,x,y,w,h,label,fn,title,color=bone,tc='#151c21',size=12,litWhen=null,opts={}){
 ao(c,x,y,w+3,h+2,6,6,.49);
 let g=live(group(p,x,-y,1)),m=mat(color);
 let cap=slab(g,0,0,4,w,h,11,m,Math.min(w*.27,h*.35),2.5),on;
 if(litWhen){on=m.clone();on.color.set(opts.glow||0xabdc47);on.emissive.set(opts.glow||0x99f42a);on.emissiveIntensity=.52;lampButtons.push(()=>cap.material=litWhen()?on:m)}
 if(label){let ctx=surface(w,h,4);print(ctx,label,w/2,h*.52,size,tc,'bold','center','Arial',w-5);
 let f=sticker(g,0,0,9.65,w,h,ctx);f.material.transparent=true;f.material.depthWrite=false;f.material.alphaTest=.18}
 let a=hit(p,x,-y,6,w+4,h+5,14,title,fn,{key:id,...opts});keys[id]={obj:g,cap,hit:a};return g
}
function knob3(p,c,id,x,y,r,name,material=bone,flutes=17){
 ao(c,x,y,r*2+5,r*2+5,r+2,10,.47);cyl(p,x,-y,2,r+1.2,4,0x999890,48);
 let a=live(group(p,x,-y,3));cyl(a,0,0,r*.51,r*.965,r*1.06,material,48,r*.94);
 for(let i=0;i<flutes;i++){let b=box(a,Math.sin(tau*i/flutes)*r*.943,Math.cos(tau*i/flutes)*r*.943,r*.55,r*2.92/flutes,r*.135,r*.93,material,.75);b.rotation.z=-tau*i/flutes}
 cyl(a,0,0,r*1.07,r*.94,r*.12,material,48,r*.84);tor(a,0,0,r*1.12,r*.83,r*.022,material);box(a,0,r*.68,r*1.135,r*.052,r*.29,.52,0x999a92,.25,false);
 compact(a);dials[id]=a;
 hit(p,x,-y,r*.55+3,2*r+3,2*r+3,r*1.15+3,name,()=>turnKnob(id,1),{dial:id});
}
function bnc(p,c,x,y,i,name,color){
 circle(c,x,y,37,color||'#555',3.6);ao(c,x,y,62,62,31,4);
 cyl(p,x,-y,6,29,12,darkmetal,6);cyl(p,x,-y,13,24,9,steel,36);
 cyl(p,x,-y,26,19,26,steel);tor(p,x,-y,40,18,1.8,steel);cyl(p,x,-y,39,16.8,2,0x313332);cyl(p,x,-y,40,13.1,2,bone);cyl(p,x,-y,41,5,2,brass);cyl(p,x,-y,42,3.4,1,ink);
 for(let a of [-1,1])cyl(p,x+a*20,-y,27,4,7,steel).rotation.y=PI/2;
 let spot=group(p,x,-y,32);bncs[i]=spot;hit(p,x,-y,26,64,64,52,()=>name+portText(i),()=>portClick(i),{port:i})
}
function lcd(p,c,x,y,w,h,ctx){
 ao(c,x,y,w+17,h+17,8,6,.25);rr(c,x-w/2-12,y-h/2-12,w+24,h+24,9,'#bdbeb8',3);
 slab(p,x,-y,2,w+12,h+13,6,0x464849,5,1);
 let r=sticker(p,x,y,5.2,w,h,ctx,true);displays.push(r.material.map);return r
}
function genFace(){
 const c=paintG,p=fg;
 rr(c,0,0,1000,400,0,'#e3e1d8');print(c,'SIGLENT',181,32,24,'#244a78','900 italic');print(c,'SDG6022X',316,32,20,'#202226','900');
 print(c,'Pulse/Arbitrary Waveform Generator\n200 MHz        2.4 GSa/s',462,31,11,'#252529','bold','center','Arial',160);
 rr(c,549,56,196,165,10,'#bbbdbb',2);rr(c,549,231,196,125,8,'#bbbdbb',2);
 let x0=75,w=453,h=256,y0=59;
 box(p,29,-158,2,33,86,12,0x333536,3);box(p,29,-158,9,25,66,3,steel,1);box(p,29,-158,11,20,61,2,ink);box(p,25,-158,12,5,52,2,0xbcbec1);print(c,'USB',29,221,11);
 button3(p,c,'pwr',30,303,23,54,'',()=>{genOff=!genOff;gens.forEach(g=>g.on=false);render()},'Bật / tắt máy phát',ivory);print(c,'⏻',29,344,16,'#30302b','normal','center','Segoe UI Symbol');
 lcd(p,c,x0+w/2,y0+h/2,w,h,sg);
 const touch=(x,y,w1,h1,t,cb)=>hit(p,x0+(x+w1/2)*w/480,-y0-(y+h1/2)*h/272,7,w1*w/480,h1*h/272,2,t,cb,{gen:true});
 for(let i=0;i<2;i++)touch(i*240,0,240,25,'Chọn CH'+(i+1),()=>{gi=i;setPar(0)});
 for(let i=0;i<4;i++)touch(196,29+29*i,280,29,labels[i],()=>{lastSoft=-1;setPar(i)});
 touch(0,31,191,174,'Waveforms',()=>func(6));touch(196,164,280,28,'Load · HiZ / 50 Ω',()=>{buf='';gm='load';render()});touch(196,192,280,27,'Output',()=>output(gi));
 for(let i=0;i<6;i++){let t=()=>softLabels()[i]?.replaceAll('<br>',' / ')||'—';touch(i*80,226,80,46,t,()=>soft(i));button3(p,c,'f'+i,x0+w*(i+.5)/6,353,46,26,'',()=>soft(i),t,0x74787a)}
 '789456123.0±'.split('').forEach((n,i)=>button3(p,c,'num'+i,584+i%3*64,78+Math.floor(i/3)*41,40,22,n=='±'?'+/−':n,()=>key(n),'Phím '+n,bone,'#11181c',15));
 for(let i=0;i<23;i++)circle(c,857+Math.sin((i-11)*.24)*75,117-Math.cos((i-11)*.24)*71,4.7,'#989a9a');
 knob3(p,c,'dial',857,113,55,'Núm chỉnh giá trị · kéo lên / xuống',bone,16);
 print(c,'Backspace',822,186,10);for(let i=0;i<2;i++)button3(p,c,'arr'+i,824+64*i,207,44,23,i?'▶':'◀',()=>arrow(i?1:-1),i?'Dịch phải':'Xóa / dịch trái',0x545558,'#15171a',12);
 ['Mod','Sweep','Burst','Para-\nmeter','Utility','Store /\nRecall','Waveforms','CH1/CH2'].forEach((n,i)=>button3(p,c,'fun'+i,i<6?584+i%3*63:599+(i-6)*96,253+Math.floor(i/3)*41,i<6?52:82,27,n,()=>func(i),n.replace('-\n',''),i==7?0x91b1bc:0xbac1c6,'#152135',i==7?11.8:11,()=>i==({param:3,wave:6,store:5,load:4,utility:4})[gm]&&!genOff));
 for(let i=0;i<2;i++){let x=803+i*108;button3(p,c,'out'+i,x,252,60,30,'Output',()=>output(i),'Output '+(i+1)+' · giữ 2 s đổi tải',0xe2dfd8,'#1a2528',11.5,()=>gens[i].on&&!genOff,{long:()=>{load(i);say('CH'+(i+1)+' · '+(gens[i].hi?'HiZ':'50 Ω'))}});
 print(c,String(i+1),x+(i?41:-41),274,20);bnc(p,c,x,318,i,'Máy phát CH'+(i+1),i?'#ebcb32':'#62a4df')}
 print(c,'I/Q',857,285,18);
 caseTint(c,400);noise(c,10);sticker(p,500,200,.1,1000,400,c);
}
function tekFace(){
 const p=fs,c=paintS;rr(c,0,0,1000,450,0,'#edeadb');
 rr(c,25,18,415,37,4,'#f1f0e9');print(c,'Tektronix',105,39,27,'#2a2f51','bold italic');print(c,'TDS 2014C',227,39,19);print(c,'FOUR CHANNEL\nDIGITAL STORAGE OSCILLOSCOPE',340,38,7,'#333642','bold','center','Arial',114);rr(c,392,18,51,37,3,'#57337b');print(c,'100 MHz\n2 GS/s',417,37,10,'#fff');
 rr(c,22,63,425,311,10,'#aaa99d');rr(c,27,66,415,306,9,'#cac9bc');
 lcd(p,c,235,219,375,283,st);
 for(let i=0;i<5;i++)button3(p,c,'side'+i,468,117+i*49,31,26,'',()=>side(i),()=>screenMenu?.[i]?.replace(/<[^>]*>/g,' ').trim()||'Menu '+(i+1),ivory);
 cyl(p,468,-362,5,13,9,ivory);print(c,'PROBE\nCOMP',466,394,8);rr(c,33,387,411,41,4,'#d3d2c9');box(p,393,-407,2,59,23,5,0x7f8082,1);box(p,393,-407,5,54,18,2,ink,1);box(p,393,-410,6,47,6,2,0xd3d1c7);print(c,'USB\nFlash Drive',329,407,10);
 rr(c,503,16,480,415,9,'#f6f4ee');
 let top=['AutoRange','Save/Recall','Measure','Acquire','Help','Ref','Utility','Cursor','Display','Default Setup'];
 knob3(p,c,'multi',546,66,24,'Núm đa năng · đổi Type ở menu Measure');
 for(let i=0;i<10;i++){let x=609+i%5*50,y=51+Math.floor(i/5)*42;print(c,top[i],x,y-19,9.2,'#111619','bold','center','Arial',46);button3(p,c,'tek'+i,x,y,31,21,'',()=>tek(i),top[i])}
 circle(c,511,34,4.5,'#183527');circle(c,573,34,4.5,'#183527');
 button3(p,c,'auto',876,53,36,28,'Auto\nSet',autoSet,'AutoSet · tự căn sóng',0x343640,'#fff',11.5);
 button3(p,c,'single',876,93,36,21,'Single',single,'Single',ivory,'#161923',10);
 button3(p,c,'run',933,73,37,29,'Run\nStop',run,'Run / Stop',0xf19288,'#181d23',11,()=>scope.run&&!scopeOff);
 button3(p,c,'save',547,147,35,22,'Save',save,'Lưu ảnh màn hình');circle(c,519,124,4,'#162e22');print(c,'Save',545,125,10);
 for(let [x,y,w,h,t] of [[584,117,310,59,'Trigger'],[514,182,380,240,'Vertical'],[901,117,71,305,'Horizontal']]){rr(c,x,y,w,h,5,'#d3d3ce');rr(c,x,y,w,14,2,'#989998');print(c,t,x+w/2,y+7,10,'white')}
 for(let [i,n,f] of [[0,'Trig\nView',trView],[1,'Force\nTrig',force],[2,'Set To\n50%',half],[3,'Trig\nMenu',()=>setMenu('trigger')]])button3(p,c,'tr'+i,[613,664,716,866][i],152,37,26,n,f,n.replace('\n',' '),bone,'#151a1a',10);
 knob3(p,c,'level',769,152,16,'Trigger Level');print(c,'Level',814,151,11);
 for(let i=0;i<4;i++){
 let x=554+i*99;knob3(p,c,'pos'+i,x,222,16,'CH'+(i+1)+' · Position');knob3(p,c,'v'+i,x,329,24,'CH'+(i+1)+' · V/div');
 button3(p,c,'ch'+i,x,272,34,22,String(i+1),()=>channel(i),'CH'+(i+1)+' · Menu / bật tắt',[0xf4dc88,0x77cde3,0xe6a6be,0xa9ddae][i], '#182225',15);
 print(c,''+(i+1),x-29,372,12);bnc(p,c,x,393,i+2,'Tektronix CH'+(i+1),'#8d8e8b')}
 print(c,'Position',704,222,11);print(c,'Scale',704,329,11);button3(p,c,'math',603,272,33,22,'Math',()=>{scope.math=!scope.math;setMenu('math')},'Math',0xf2ad84,'#242524',10);
 print(c,'Menu',704,272,11);print(c,'⚠  300 V    CAT II',704,366,10);print(c,'Position',936,194,10);print(c,'Scale',936,294,11);
 button3(p,c,'zero',936,154,34,26,'Set To\nZero',()=>{scope.x=0;render()},'Set to Zero',bone,'#222',10);
 button3(p,c,'horiz',936,272,35,23,'Horiz',()=>setMenu('horiz'),'Horizontal',bone,'#222',10);knob3(p,c,'x',936,222,16,'Horizontal Position');knob3(p,c,'time',936,329,24,'Thời gian · s/div');
 print(c,'Ext Trig',936,363,10);bnc(p,c,936,393,6,'Ext Trig','#989893');
 caseTint(c,450);noise(c,10);sticker(p,500,225,.1,1000,450,c);
}
function softLabels(){
 let items=buf?[...units[par]]:gm=='wave'?['Sine','Square','Ramp','Pulse','DC','Back']:gm=='utility'?['Output<br>Setup','Default','','','','Back']:gm=='load'?['HiZ','50 Ω','','','','Back']:gm=='store'?['Store','Recall','','','','Back']:['Frequency<br>Period','Amplitude<br>HighLevel','Offset<br>LowLevel','Phase<br>Delay','Harmonic<br>'+(G().w=='Harmonic'?'On':'Off'),''];if(buf)items[5]='Cancel';return items
}
function paintGen(){
 let c=sg,g=G(),accent=gi?'#ffda49':'#95ed50';rr(c,0,0,480,272,0,'#0a1119');if(genOff){displays[0].needsUpdate=true;return}
 for(let i=0;i<2;i++){let q=gens[i];rr(c,i*240,0,239,24,0,i?'#ffd83a':'#9be866');print(c,(i==gi?'▸':'')+'CH'+(i+1)+':'+q.w+'.'+(q.on?'ON':'OFF'),6+i*240,13,17,'#0b1d24','bold','left');print(c,'BSWV',202+i*240,13,16,'#182422')}
 rr(c,9,45,175,139,0,'#7d8da1',1.5);c.setLineDash([3,3]);line2(c,[10,114,184,114],'#c0cdd3');c.setLineDash([]);
 let pts=[];for(let i=0;i<=175;i++)pts.push(9+i,114-53*wave(g.w,i/175+g.p/360,g.duty));line2(c,pts,accent,2.1);
 let a=reading();for(let j=0;j<4;j++){let i=par==j+4?par:j,x=a[i],y=45+29*j;let v=i==0?hz(x):i==3?fmt(x)+' °':i==4||i==7?sec(x):volt(x,i==1?'Vpp':'Vdc');
 print(c,labels[i],198,y,17,'#f7fafc','bold','left');if(i==par){rr(c,316,y-11,157,23,4,'#00b9f4');v=buf?buf+'▏':x.toFixed(i==0&&x>9999?3:6)+' '+['Hz','Vpp','Vdc','°','s','V','V','s'][i];let k=v.indexOf('.')-cursor-(cursor>=0?1:0);if(!buf&&k>=0&&v[k]!='-'){c.font='bold 17px Arial';rr(c,320+c.measureText(v.slice(0,k)).width,y-10,10,21,1,'#e6f7ff')}}
 print(c,v,321,y,17,i==par?'#04335b':'white','bold','left','Arial',151)}
 print(c,'Load',198,175,17,'white','bold','left');print(c,g.hi?'HiZ':'50 Ω',320,175,17,'white','bold','left');print(c,'Output',198,203,17,'white','bold','left');print(c,'CH'+(gi+1)+' · '+(g.on?'ON':'OFF'),320,203,16,'white','bold','left');print(c,'◈   ◉',443,203,16,'#65cfff');
 let list=softLabels();for(let i=0;i<6;i++){rr(c,i*80,227,79,45,1,gm=='param'&&!buf&&par%4==i?'#97defb':'#ebe9d9');print(c,(list[i]||'').replace('<br>','\n'),i*80+40,249,14,'#18232d','bold','center','Arial',76)}
 displays[0].needsUpdate=true
}
function saveMenu(opts){screenMenu=opts}
function paintTek(){
 drawScope();let c=st;rr(c,0,0,384,290,0,scopeOff?'#202427':'#142343');
 if(!scopeOff){
 c.drawImage($('trace'),0,0,292,290);print(c,menu=='edit'?'MEASURE '+(slot+1):menu=='ch'?'CH'+(ch+1):menu.toUpperCase(),338,11,13,'white');
 for(let i=0;i<5;i++){let t=screenMenu[i].replace(/<br>/g,'\n').replace(/<[^>]*>/g,'').trim();line2(c,[292,20+i*50,384,20+i*50],'#abbae3',1);print(c,t,338,45+i*50,13.4,menu=='measure'?colors[scope.m[i][0]]:'#f2f7ff','bold','center','Arial',88)}
 }
 displays[1].needsUpdate=true
}
function save(){if(scopeOff)return say('Bật hiện sóng trước khi lưu màn hình.');let l=document.createElement('a');l.href=st.canvas.toDataURL();l.download='CE124-TDS2014C.png';l.click()}

function caseTint(c,h){let g=c.createLinearGradient(0,0,1000,h);g.addColorStop(0,'rgba(175,195,210,.066)');g.addColorStop(.54,'rgba(255,230,190,.02)');g.addColorStop(1,'rgba(7,20,40,.09)');c.fillStyle=g;c.fillRect(0,0,1000,h);c.strokeStyle='#94918d';c.lineWidth=1.8;c.strokeRect(.9,.9,998,h-2)}
