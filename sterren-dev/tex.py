from PIL import Image,ImageEnhance,ImageStat
import os
Image.MAX_IMAGE_PIXELS=None
C='/home/claude/raw/ce/';O='/home/claude/app/tex/';os.makedirs(O,exist_ok=True)
def sv(im,n,q=82): im.convert('RGB').save(O+n,quality=q,progressive=True,subsampling=0 if n.endswith('-n.jpg') else 2);print(n,os.path.getsize(O+n)//1024,'KB')
def op(f): return Image.open(C+f).convert('RGB')
def licht(im,doel):
    m=sum(ImageStat.Stat(im.resize((256,128))).mean)/3;k=doel/m;return im.point(lambda v:min(255,int(v*k)))
for n,f,w,d in [('moon','hires-moon.jpg',2048,118),('mercury','hires-mercury.jpg',2048,112),('mars','hires-mars.jpg',2048,104),('venus-op','hires-venus.jpg',1024,118),('jupiter','hires-jupiter.jpg',2048,178),('saturn','hires-saturn.jpg',1024,190),('neptune','medres-neptune.jpg',1024,150),('uranus','hires-uranus.jpg',512,178),('io','hires-io.png',1024,165),('europa','hires-europa.jpg',1024,175),('ganymede','hires-ganymede.jpg',1024,140),('callisto','hires-callisto.jpg',1024,110),('titan','hires-titan.png',512,120),('earth','hires-earth.png',1024,95),('venus','medres-venus-clouds.jpg',1024,200)]:
    im=licht(op(f).resize((w,w//2),Image.LANCZOS),d)
    if n=='mars': im=ImageEnhance.Contrast(im).enhance(1.12)
    if n=='jupiter': im=ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(1.25)).enhance(1.15)
    if n in('moon','mercury'): im=ImageEnhance.Contrast(im).enhance(1.15)
    if n=='io': im=Image.merge('RGB',[c.point(lambda v,k=k:min(255,int(v*k))) for c,k in zip(ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(2.2)).enhance(1.25).split(),(1.08,.96,.62))])
    if n=='europa': im=Image.merge('RGB',[c.point(lambda v,k=k:min(255,int(v*k))) for c,k in zip(ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(2.4)).enhance(2.1).split(),(1.02,.97,.9))])
    if n=='neptune': im=Image.merge('RGB',[c.point(lambda v,k=k:min(255,int(v*k))) for c,k in zip(ImageEnhance.Contrast(im).enhance(1.35).split(),(.84,.95,1.06))])
    if n=='ganymede' or n=='callisto': im=ImageEnhance.Contrast(im).enhance(1.35)
    sv(im,n+'.jpg',80)
for n in('moon','mars','mercury','venus'): sv(op(f'nm-hires-{n}.png').resize((2048 if n!='venus' else 1024,1024 if n!='venus' else 512),Image.LANCZOS),n+'-n.jpg',84)
r=Image.open(C+'hires-saturn-rings.png').convert('RGBA').resize((1024,1),Image.BOX);r.resize((1024,2)).save(O+'ringen.png')
N='/home/claude/raw/neb/'
def sn(f,n,box=None,w=900):
    im=Image.open(N+f).convert('RGB')
    if box: im=im.crop(box)
    sv(im.resize((w,round(w*im.height/im.width)),Image.LANCZOS),n,82)
print(Image.open(N+'pleiades.png').size)
sn('m31.png','f-m31.jpg');sn('m42.png','f-m42.jpg',(420,20,1010,560));sn('m13.png','f-m13.jpg',(120,120,900,900));sn('m33.png','f-m33.jpg',(60,140,960,880));sn('m44.png','f-m44.jpg',None,800);sn('m8.png','f-m8.jpg',(60,200,970,820));sn('pleiades.png','f-m45.jpg')

for n,w in (('uranus',512),('pluto',1024)):
    im=Image.open(f'/home/claude/raw/st/{n}.png').convert('RGB').resize((w,w//2),Image.LANCZOS)
    if n=='pluto': im=licht(im,150)
    im.save(O+n+'.jpg',quality=88)
im=op('hires-earth.png').resize((3072,1536),Image.LANCZOS).point(lambda v:min(255,int(v*1.05)));im.save(O+'earth2.jpg',quality=80)
