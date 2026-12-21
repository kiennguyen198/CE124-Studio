// Solid through-hole and surface-mount components on the KIT, dimensions in mm.
const marksPCB=new Map();
function marking(p,x,y,z,w,h,s,rot=0,face=0,col='#f9f7ed'){
 const code=[s,col].join('/');
 if(!marksPCB.has(code)){
  const c=surface(192,64,1);
  print(c,s,96,32,46,col,'600','center','Arial',178);
  const m=texture(c,true);m.transparent=true;m.depthWrite=false;marksPCB.set(code,m);
 }
 let label=plane(p,x,y,z,w,h,marksPCB.get(code));label.rotation.order='XYZ';label.rotation.x=face;label.rotation.z=rot;
 return label
}
function populateBoard(p,items){
 const plating=mat(0xe7e2ce,.38,.83),tin=mat(0xf3ece3,.32,.66),resin=mat(0x191c20,.5),painted=mat(0x3077ae,.37),
   ceramic=mat(0xb48a51,.49),glass=mat(0xba3b18,.21,.13),orange=mat(0xd77624,.42),can=mat(0x102230,.42),
   tabmat=mat(0xc7c8c5,.34,.67),outline=mat(0x212427,.43);
 const lead=(a,x,y,r=.95)=>{
  cyl(a,x,y,.07,r*1.35,.14,brass,20);cyl(a,x,y,.34,r,.6,tin,20,r*.84);tor(a,x,y,.53,r*.76,.2,tin,16);
 };
 const rod=(a,x,z,r,d,m,b=r)=>{
  const o=cyl(a,x,0,z,r,d,m,24,b);o.rotation.y=PI/2;return o
 };
 function mountAxis(a,len,kind,code){
  const res=kind==='axial'||kind==='power',small=kind==='glass',big=kind==='power',r=big?3.5:res?2.8:small?1.52:1.97,
     h=r+1.35,w=Math.min(len*.76,big?15:res?13:small?7.4:10.3),u=w/2;
  for(let k of [-1,1])lead(a,k*len/2,0,1.07);
  let core=a,level=h;
  if(big){
   // LAB1 R1 stands on one lead. The free lead bends down to the other pad.
   const x=-len/2,base=1.75,top=base+w;
   core=group(a,x,0,base+u);core.rotation.y=PI/2;level=0;
   cyl(a,x,0,base/2,.41,base+.35,tin,12);
   tube(a,[[x,0,top-.21],[x,0,top+.9],[x+.51,0,top+1.48],[x+1.8,0,top+1.65],[x+4.3,0,top+.91],
    [-x-1.16,0,3.47],[-x,0,1.61],[-x,0,.4]],.4,tin,26);
  }else for(let k of [-1,1]){
   const end=k*len/2;
   tube(a,[[end,0,.38],[end,0,h*.58],[end-k*.32,0,h-.32],[end-k*1.35,0,h],[k*(u-.2),0,h]],res?.36:.31,tin,11)
  }
  if(res){
   let shell=big?mat(0x2165ad,.38):painted;
   rod(core,0,level,r*.89,w*.8,shell);
   for(let k of [-1,1]){
    rod(core,k*u*.73,level,r,w*.19,shell);
    rod(core,k*u*.89,level,k===1?r:r*.67,w*.135,shell,k===1?r*.67:r);
    rod(core,k*u*.97,level,r*.63,w*.05,shell)
   }
   const red=0xc02825,brown=0x692d19,gold=mat(0xe2b550,.38,.52),bands=big?[brown,red,gold,brown]:code==='100'?[brown,0x19191b,brown,gold]:[red,red,brown,gold];
   for(let [i,q] of [-.72,-.34,.08,.71].entries())rod(core,q*u,level,r*(Math.abs(q)>.6?1.012:.907),w*.061,bands[i]);
  }else {
   const m=small?glass:mat(0x232327,.47);
   rod(a,0,h,r,w*.96,m);rod(a,-u*.6,h,r*1.018,w*.154,small?ink:mat(0xd6d9cf,.4,.2));
   for(let k of [-1,1]){
    rod(a,k*u*.97,h,r*.91,.39,small?mat(0xae4b2f,.29):outline);
    rod(a,k*u,h,r*.61,.38,plating)
   }
   if(small)rod(a,.26*u,h,r*1.012,.48,mat(0xdd7145,.27));
   else marking(a,w*.1,0,h+r+.015,w*.57,r*.87,code)
  }
 }
 function chip(a,len,code){
  const w=code?len*.498:len*.56,h=code?1.04:1.53;
  for(const k of [-1,1]){
   box(a,k*.40*len,0,.15,len*.38,w+.73,.3,plating,.12);
   box(a,k*.411*len,0,.24+h*.5,len*.20,w+.07,h+.1,tin,.1)
  }
  box(a,0,0,.23+h*.5,len*.68,w,h,code?mat(0x2a2929,.45):ceramic,.1);
  if(code)marking(a,0,0,h+.26,len*.6,w*.77,code)
 }
 function radial(a,kind,len,code,pos){
  if(kind==='disc'){
   for(let j of [-1,1]){
    lead(a,j*2.39,0);
    tube(a,[[j*2.39,0,.43],[j*2.39,0,2.5],[j*1.79,0,5.6]],.32,tin,8)
   }
   let o=dot(a,0,0,6.8,4.5,orange);o.scale.set(1,.44,1);
   marking(a,0,-1.99,6.8,4.2,1.8,code,0,PI/2,'#351c0b');return
  }
  const r=len/2,ht=13;
  for(let j of [-1,1])lead(a,j*2.6,0);
  cyl(a,0,0,ht/2+.65,r,ht,can);tor(a,0,0,1.73,r,.21,outline);
  tor(a,0,0,ht+.5,r-.22,.26,can);
  let stripe=new T.CylinderGeometry(r+.04,r+.04,ht-.34,12,1,true,pos===1?-PI/2-.30:PI/2-.30,.60).rotateX(PI/2);
  mesh(a,stripe,mat(0xc3cecd),0,0,ht/2+.76);
  cyl(a,0,0,ht+.7,r-.46,.24,tabmat,40);
  tor(a,0,0,ht+.84,r-.76,.09,darkmetal);
  for(let ang of [0,PI/2])box(a,0,0,ht+.87,r*1.49,.10,.09,darkmetal,.02).rotation.z=ang+.45;
  marking(a,0,-r-.05,ht*.59,r*1.27,2.32,code,0,PI/2);
  box(a,-pos*r*.81,0,ht+.92,1.87,.5,.12,ivory,.025)
 }
 function transistor92(a,code){
  for(let j of [-1,0,1]){
   lead(a,j*2.54,0,.89);
   tube(a,[[j*2.54,0,.32],[j*2.54,0,1.2],[j*1.46,-.22,3.24],[j*1.27,0,4.12]],.28,tin,9)
  }
  const body=group(a,0,0,3.95);body.rotation.x=-.23;
  const geometry=geo('to92-slab',()=>{
   const k=new T.Shape();k.moveTo(-2.8,-1.22);k.lineTo(2.8,-1.22);k.lineTo(2.8,-.35);k.absarc(0,-.35,2.8,0,Math.PI,false);k.lineTo(-2.8,-1.22);
   return new T.ExtrudeGeometry(k,{depth:5.75,bevelThickness:.09,bevelSize:.11,bevelSegments:2,curveSegments:16})
  });
  mesh(body,geometry,resin,0,0,0);marking(body,0,-1.35,3.4,4.85,1.74,code,0,PI/2);
  marking(body,0,.27,5.86,4.4,1.37,code)
 }
 function transistor220(a,code){
  for(let j of [-1,0,1]){
   lead(a,j*2.54,0,1.06);
   box(a,j*2.54,0,2.1,.66,.45,4.03,tin,.065);
   box(a,j*2.54,0,4.72,1.09,.52,2.28,plating,.05)
  }
  const body=group(a,0,0,5.4);body.rotation.x=-.22;
  box(body,0,0,4.58,10.26,4.22,9.2,resin,.34);
  const tab=geo('to220-tab',()=>{
   const s=roundedRect(10.2,14.97,.44),hole=new T.Path();
   hole.absarc(0,4.19,1.78,0,Math.PI*2,true);s.holes.push(hole);
   return new T.ExtrudeGeometry(s,{depth:1.03,bevelSize:.088,bevelThickness:.082,bevelSegments:1,curveSegments:12});
  });
  mesh(body,tab,tabmat,0,2.48,7.68).rotation.x=PI/2;
  marking(body,0,-2.129,5.86,8.9,2.2,code,0,PI/2);
  marking(body,0,-2.129,2.29,6.2,1.45,'G   D   S',0,PI/2);
  for(let j of [-1,1]){const h=cyl(body,3.98*j,-2.13,7.94,.56,.07,outline,18);h.rotation.x=PI/2}
 }
 for(let {kind,x,y,len,angle,code,plus} of items){
  const a=group(p,x*mm,-y*mm,.08);a.rotation.z=-angle*PI/180;
  if(['power','axial','diode','glass'].includes(kind))mountAxis(a,len*mm,kind,code);
  if(kind==='smd'||kind==='mlcc')chip(a,len*mm,code);
  if(kind==='electro'||kind==='disc')radial(a,kind,len*mm,code,plus);
  if(kind==='to92')transistor92(a,code);
  if(kind==='to220')transistor220(a,code);
 }
}


function kitTrimmer(foot,big){
 if(!big){
  box(foot,0,0,2.1,20.1,19.3,4.2,ink,.8);
  box(foot,0,0,4.1,19.95,19.1,1.36,mat(0xbdbcb0,.44,.58),.88);
  for(let a of [-1,1])for(let b of [-1,1])screw(foot,a*8.2,b*7.6,4.96,.77);
  for(let j of [-1,0,1]){
   box(foot,11.2,j*5,2.21,3.7,.91,.7,steel,.16);box(foot,12.8,j*5,1.2,.82,.91,2.11,steel,.12);
   cyl(foot,12.8,j*5,.28,1.27,.54,steel,16,.78);
  }
  cyl(foot,0,0,5.4,6.97,1.9,darkmetal,6);tor(foot,0,0,6.28,6.2,.5,steel);
 }else{
  const shell=mat(0xa59d89,.5,.65),nut=mat(0xb7b9b4,.44,.72),tab=mat(0x884634,.61);
  cyl(foot,0,0,4.28,13.54,8.48,shell,48);tor(foot,0,0,.83,13.41,.32,nut);
  cyl(foot,0,0,8.48,12.96,.88,nut,52);tor(foot,0,0,9.07,12.36,.55,shell);
  for(let k=0;k<8;k++){
   let b=group(foot);b.rotation.z=k*PI/4;
   box(b,0,-13,7.99,2.75,1.78,2.4,darkmetal,.28);box(b,0,-11.6,9.01,2.75,2.55,.88,shell,.17)
  }
  box(foot,0,13,9.12,25.4,8.6,1.82,tab,.7);
  for(let i of [-1,0,1]){
   const x=8.52*i;
   box(foot,x,16.9,8.4,3.5,5.47,.91,nut,.21);
   box(foot,x,19.03,4.44,3.5,1,8.67,nut,.13);
   cyl(foot,x,19,.32,2.1,.64,steel);
   cyl(foot,x,12.7,10.14,2.31,.39,shell,28);tor(foot,x,12.7,10.38,1.82,.37,brass);
   cyl(foot,x,12.7,10.39,1.14,.22,rubber,22);
  }
  cyl(foot,0,0,9.48,8.7,1.12,nut,52);
  cyl(foot,0,0,11.1,7.86,2.7,shell,6);
  cyl(foot,0,0,13.36,5.8,4.4,darkmetal);
  for(let i=0;i<6;i++)tor(foot,0,0,12.61+i*.56,5.7,.25,nut,40);
 }
 const cap=live(group(foot,0,0,big?15.5:6.65)),r=big?5.2:5.34,h=big?12.4:11.8;
 const m=big?mat(0x9b9f98,.47,.52):mat(0x282a2d,.5);
 cyl(cap,0,0,h/2,r,h,m,40,r-.48);
 for(let j=0;j<21;j++)cyl(cap,(r-.25)*Math.cos(j*tau/21),(r-.25)*Math.sin(j*tau/21),h/2,big?.45:.59,h-.3,m,9,big?.34:.4);
 cyl(cap,0,0,h,r-.34,.61,m,44);
 if(big)box(cap,0,0,h+.34,1.37,9.2,.23,darkmetal,.08);
 box(cap,0,2.28,h+.52,big?1.02:.88,4.31,.23,mat(0xffdb83,.4),.09);
 compact(cap);return cap
}

