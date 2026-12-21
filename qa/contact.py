from PIL import Image,ImageDraw
import sys
from pathlib import Path
args=sys.argv[1:]
imgs=[o for o in args if Path('qa',o+'.jpg').is_file()]
if imgs:
 out=Image.new('RGB',(1240,((len(imgs)+2)//3)*252),'#141c2a')
 dr=ImageDraw.Draw(out)
 for i,n in enumerate(imgs):
  a=Image.open('qa/'+n+'.jpg');a.thumbnail((408,227));x=i%3*413;y=i//3*252;out.paste(a,(x,y));dr.text((x+10,y+228),n,fill='white')
 out.save('qa/contact.jpg',quality=90)
