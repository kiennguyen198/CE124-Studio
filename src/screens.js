function surface(w,h,k=2){let el=document.createElement('canvas');el.width=Math.ceil(w*k);el.height=Math.ceil(h*k);let c=el.getContext('2d',{willReadFrequently:true});c.scale(k,k);c.textBaseline='middle';c.lineJoin='round';c.lineCap='round';return c}
function print(c,text,x,y,size,color='#232a2d',font='bold',align='center',face='Arial',width=9000){c.textAlign=align;c.fillStyle=color;c.font=font+' '+size+'px '+face;c.textBaseline='middle';String(text).split('\n').forEach((s,i,a)=>c.fillText(s,x,y+(i-(a.length-1)*.5)*size*1.02,width))}
function rr(c,x,y,w,h,r,col,line=0){c.beginPath();c.roundRect(x,y,w,h,r);if(line){c.lineWidth=line;c.strokeStyle=col;c.stroke()}else{c.fillStyle=col;c.fill()}}
function line2(c,coords,col,width=1){c.beginPath();c.moveTo(coords[0],coords[1]);for(let j=2;j<coords.length;j+=2)c.lineTo(coords[j],coords[j+1]);c.strokeStyle=col;c.lineWidth=width;c.stroke()}
function circle(c,x,y,r,color,lw=0){c.beginPath();c.arc(x,y,r,0,tau);if(lw){c.lineWidth=lw;c.strokeStyle=color;c.stroke()}else{c.fillStyle=color;c.fill()}}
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

