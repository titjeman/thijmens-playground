import sys,glob,os
from PIL import Image,ImageDraw
# python3 plaat.py uit.jpg kolommen breedte bestanden...
u,k,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);f=sys.argv[4:];I=[]
for x in f:
    i=Image.open(x).convert('RGB');I.append((i.resize((w,int(i.height*w/i.width)),Image.LANCZOS),os.path.basename(x)))
h=max(i.height for i,_ in I);o=Image.new('RGB',(k*(w+6),((len(I)+k-1)//k)*(h+6)))
for n,(i,t) in enumerate(I):
    o.paste(i,((n%k)*(w+6),(n//k)*(h+6)));ImageDraw.Draw(o).text(((n%k)*(w+6)+4,(n//k)*(h+6)+h-12),t,fill='yellow')
o.save(u,quality=88)
