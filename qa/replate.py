from pathlib import Path
def load(f):
    return Path(f).read_text(encoding='utf-8-sig')
def save(f,s):
    Path(f).write_text(s,encoding='utf-8')
p='build.cjs'
s=load(p)
s=s.replace("const write=(f,s)=>fs.writeFileSync('web/'+f,s);","""const out=process.argv.includes('--preview')?'qa/work/':'web/';
fs.mkdirSync(out+'js',{recursive:true});
if(out!=='web/')for(const n of ['assets','resources'])if(!fs.existsSync(out+n))fs.cpSync('web/'+n,out+n,{recursive:true});
const write=(f,s)=>fs.writeFileSync(out+f,s);""")
s=s[:s.index('const pics=')]+"""write('js/config.js','window.withVideos=true;\\n');
"""+s[s.index("write('ban.html'"):]
s=s.replace("'board',...","'board','artwork','plates',...").replace("'screens','flat'","'screens','plate-flat','flat'").replace("'cables','three-kit'","'cables','parts','three-kit'")
s=s.replace("outfile:'web/js/'","outfile:out+'js/'").replace(",'web/HUONG-DAN.txt'",",out+'HUONG-DAN.txt'")
save(p,s)
p='src/catalog.js'
s=load(p)
s="""// CE124 KIT 0019. Lithography and physical models share these 940 x 940 coordinates.
// Origin at the upper left, distances converted to mm in pcbXY().
const pinPlan = [null,{
 T:[[193,107],[193,277],[261,107],[261,277],[329,107],[329,277],[397,107],[397,277],[465,107],[465,277],[533,107],[533,277],
    [284,386],[284,482],[284,577],[382,401],[382,578],[457,401],[457,578],[532,401],[532,578],
    [76,751],[287,751],[76,858],[287,858],[711,148],[830,112],[830,276],[711,430],[830,397],[830,570],
    [414,737],[530,701],[530,859],[703,737],[819,701],[819,859]],
 H:{},J:{},P:[[135,482]],red:[],black:[],white:[]
},{
 T:[[310,169],[284,260],[284,374],[578,169],[552,260],[552,374],[846,169],[820,260],[820,374],
    [358,490],[516,490],[765,490],[453,672],[453,867],[708,672],[708,867],[597,770],[819,770],
    [115,672],[191,867],[191,672],[351,672],[115,867],[351,867]],
 H:{},J:{1:[797,72],2:[115,453],3:[261,72],7:[529,72]},P:[[153,92],[421,92],[689,92],[151,551]],led:[604,548],
 red:[18,22],black:[17,24],white:[13,14,15,16,19,20,21,23]
},{
 T:[[52,135],[96,404],[428,193],[168,403],[227,403],[244,263],[244,203],[393,389],[393,447],[525,135],[551,497],[880,222],
    [688,508],[628,508],[677,299],[677,359],[843,520],[843,580],[181,514],[428,514],[525,770],[660,770],[887,770],[56,514],
    [117,857],[276,857],[152,612],[431,797],[431,857],[431,612],[185,661],[125,661],[322,805],[322,751],[343,661],[403,661]],
 H:{1:[306,232,1],2:[198,316],3:[306,417,1],4:[658,422],5:[756,328,1],6:[756,550,1],7:[155,712],8:[245,778,1],9:[373,712]},
 vol:{1:[211,83],2:[657,83],3:[59,823,1]},J:{1:[324,85],2:[408,85],3:[773,85],4:[857,85],5:[59,731,1],6:[59,646,1]},P:[[674,201]],
 red:[2,3,11,12,26,27],black:[19,20,22,23,28,30],white:[1,10,21,24,25,29]
},{
 T:[[821,155],[365,186],[288,842],[391,842],[821,259],[885,333],[369,264],[592,765],[57,120],[57,432],[664,260],[413,333],[517,153],[110,307],[844,401],[517,333],[379,519],[725,841],[592,395],[118,452],[809,765],[845,841],[759,536],[810,623],[294,620],[885,623],[689,623],[216,684],[413,684],[337,684],[219,150],[680,124]],
 H:{1:[750,141,1],2:[287,166,1],3:[339,803],4:[613,206,1],5:[750,236,1],6:[170,261,1],7:[287,265,1],8:[578,709],9:[685,399,1],10:[198,452,1],11:[810,486,1],12:[827,709],13:[685,558,1],14:[216,626,1]},
 J:{1:[877,96],2:[388,103],3:[156,812,1]},P:[[560,513],[108,587]],red:[6,10,12,16,18],black:[22,24,26,29,30],white:[9,13,27,28]
}];
"""+s[s.index('const subjects='):]
# Camera centers and extents with margin for pad labels
for old,new in [
('405,171,530,275','351,185,480,300'),('274,374,275,235','171,488,319,319'),('470,378,245,245','456,488,275,319'),
('285,560,265,232','178,789,336,295'),('555,560,465,265','634,780,602,295'),('655,265,289,467','769,329,331,626'),
('316,180,303,353','207,226,270,412'),('500,184,290,353','475,226,270,412'),('695,188,290,360','743,226,270,412'),('453,387,578,235','475,524,819,200'),
('605,568,400,282','643,773,475,312'),('304,561,333,269','227,773,338,312'),
('412,222,410,454','244,294,474,543'),('743,320,390,631','700,430,459,806'),('402,554,436,302','244,728,472,337'),
('355,291,396,568','231,391,456,703'),('662,278,391,516','697,347,469,627'),('538,578,617,277','511,782,854,237')]:
    assert old in s,old
    s=s.replace(old,new)
i=s.index("for(const [i,name,sub,v")
s=s[:i]+"""// Add the remaining directed pairs without changing keys of earlier saved checks.
for(const [id,groups] of [
 ['bjt',[[33,34],[36,37]]],
 ['fet',[[26,28,27],[29,31,30]]]
]){
 const c=book.find(g=>g.id===id);
 groups.forEach(([a,b,d],i)=>{
  const unit=c.units[i];
  const off=(a,b,l)=>unit.steps.push(measurement(l,'dio',a,b,'V',{ol:true,isolated:true}));
  if(id==='bjt'){
   off(a,b,'C → E');off(b,a,'E → C');
   unit.note+=' Để hở B, kiểm tra C và E cả hai chiều. Đồng hồ mô phỏng báo OL ở cả hai lượt này.';
  }else{
   off(a,b,'G → S');off(b,a,'S → G');off(a,d,'G → D');off(d,a,'D → G');
   unit.note+=' Đo thêm G–S và G–D cả hai chiều để kiểm tra cách điện của cổng. Mô hình tĩnh không lưu điện tích cổng.';
  }
 });
}
"""+s[i:]
s=s.replace("và chỉ xét diode thân","khi kiểm tra diode thân")
s=s.replace("Diode thân · Kênh N và P","Diode thân và cách điện cổng")
save(p,s)
p='src/board.js'
s=load(p)
s="""const pcbSize=180,artSize=940,mm=pcbSize/artSize;
function pcbXY([x,y]) {return [x*mm,y*mm]}
function activeBox(){return circ.panel.map(v=>v*mm)}
"""+s[s.index('function validChange'):]
s=s.replace('const seedPhoto=()=>plateURI[lab-1];','')
save(p,s)

