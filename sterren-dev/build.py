import json,csv,base64,io
from PIL import Image,ImageEnhance
R='/home/claude/raw/'
dist={};pm={}
for r in csv.DictReader(open(R+'hyg')):
    if r['hip'] and float(r['dist'])<50000: dist[int(float(r['hip']))]=float(r['dist'])*3.26156
    if r['hip']: pm[int(float(r['hip']))]=[round(float(r['pmra'] or 0)),round(float(r['pmdec'] or 0)),round(float(r['rv'] or 0))]
n=json.load(open(R+'starnames.json'));S=[]
for f in sorted(json.load(open(R+'stars.6.json'))['features'],key=lambda f:f['properties']['mag']):
    m=f['properties']['mag']
    if m>5.4: continue
    i=f['id'];k=n.get(str(i),{});ra,de=f['geometry']['coordinates']
    try:bv=float(f['properties']['bv'])
    except:bv=.5
    nm=k.get('name','') if m<4.2 else ''
    des=(k.get('bayer') or k.get('flam') or '') if m<4.2 else ''
    S.append([round(ra%360,3),round(de,3),m,round(bv,2),i,nm,des,k.get('c',''),round(dist.get(i,0),1)]+pm.get(i,[0,0,0]))
for h in (95947,):  print([s for s in S if s[4]==h])
L={};C={}
for f in json.load(open(R+'constellations.lines.json'))['features']:
    L.setdefault(f['id'],[]).extend([[[round(a%360,2),round(b,2)] for a,b in l] for l in f['geometry']['coordinates']])
for f in json.load(open(R+'constellations.json'))['features']:
    if f['id'] in C: continue
    C[f['id']]=[f['properties']['name'].replace(' Caput',''),f['properties']['gen'],int(f['properties']['rank']),L.get(f['id'],[])]
with open('/home/claude/app/sterren.js','w') as o:
    o.write('// Sterren: [ra,dec,magnitude,B-V,HIP,naam,letter,sterrenbeeld,lichtjaar,eigen beweging ra en dec (mas/jaar),snelheid (km/s)]. Bron: d3-celestial (BSD, Olaf Frohn), afstanden HYG (CC BY-SA)\nconst STERREN=[\n'+',\n'.join(json.dumps(s,ensure_ascii=False,separators=(',',':')) for s in S)+'];\n')
    o.write('const FIGUREN={\n'+',\n'.join(json.dumps(k)+':'+json.dumps(v,ensure_ascii=False,separators=(',',':')) for k,v in C.items())+'};\n')
print(len(S),len(C))
D={s[4]:s for s in S}
for h in [32349,69673,91262,24608,24436,37279,27989,97649,21421,65474,80763,37826,36850,113368,102098,49669,11767,14576,95947,26311,26727,25930,62956,54061,53910,67301,65378,5447,677,15863,107315,57632,72607,4427,3179]: print(h,D.get(h,['-']*9)[5],D.get(h,[0]*9)[8],end='; ')
