# Maakt sterren/steden.js uit GeoNames (CC BY 4.0). pip install geonamescache tzdata; python3 steden.py <uitvoer>
import geonamescache,sys,os,json,tzdata,unicodedata
g=geonamescache.GeonamesCache(min_city_population=15000);C=list(g.get_cities().values());L=g.get_countries()
Z=os.path.join(os.path.dirname(tzdata.__file__),'zoneinfo')
MAX=dict(US=46,CN=24,IN=20,BR=14,DE=17,FR=15,GB=14,ES=12,IT=13,CA=11,AU=9,JP=9,RU=13,ID=7,TR=7,MX=10,ZA=6,NL=62,BE=14,AR=6,CL=4,CO=4,PL=6,UA=5,PT=3,GR=3,CH=4,AT=4,SE=4,NO=4,DK=3,FI=3,NZ=4,TH=3,VN=3,PH=3,PK=4,BD=2,NG=4,EG=3,MA=5,IR=4,KR=3,SA=3,MY=2,KZ=3,PE=3,EC=2,VE=2,BO=3,IE=2,CZ=2,HU=2,RO=2,TW=2,KE=2,TZ=2,DZ=2,IQ=2,IL=2,AE=2,CU=2,SR=1,CD=3,ET=1,AO=1)
EXTRA=[('Palma','ES'),('Las Palmas de Gran Canaria','ES'),('Santa Cruz de Tenerife','ES'),('Ibiza','ES'),('Granada','ES'),('Funchal','PT'),('Faro','PT'),('Ponta Delgada','PT'),('Tromsø','NO'),('Irákleion','GR'),('Ródos','GR'),('Antalya','TR'),('Phuket','TH'),('Chiang Mai','TH'),('Honolulu','US'),('Hilo','US'),('Anchorage','US'),('Fairbanks','US'),('Flagstaff','US'),('Innsbruck','AT'),('Rovaniemi','FI'),('Kiruna','SE'),('Akureyri','IS'),('Alice Springs','AU'),('Hobart','AU'),('Darwin','AU'),('Cairns','AU'),('Punta Arenas','CL'),('La Serena','CL'),('Ushuaia','AR'),('Calama','CL'),('Cusco','PE'),('Marrakesh','MA'),('Hurghada','EG'),('Dubrovnik','HR'),('Split','HR'),('Ajaccio','FR'),('Nice','FR'),('Brugge','BE'),('Hasselt','BE'),('Inverness','GB'),('Belfast','GB'),('Whitehorse','CA'),("St. John's",'CA'),('Halifax','CA'),('Yellowknife','CA'),('Queenstown','NZ'),('Dunedin','NZ'),('Denpasar','ID'),('Jayapura','ID'),('Murmansk','RU'),('Vladivostok','RU'),('Yakutsk','RU'),('Petropavlovsk-Kamchatsky','RU'),('Kaliningrad','RU'),('Kailua','US'),('Zermatt','CH'),('Bolzano','IT'),('Venice','IT'),('Cagliari','IT'),('Zanzibar','TZ'),('Goma','CD'),('Lubumbashi','CD'),('Manaus','BR'),('Noronha','BR'),('Urumqi','CN'),('Tijuana','MX'),('Hermosillo','MX'),('Cancún','MX'),('Papeete','PF'),('Nouméa','NC'),('Cayenne','GF'),('Saint-Denis','RE'),('Fort-de-France','MQ'),('San Juan','PR'),('Hagåtña','GU'),('Nuuk','GL'),('Willemstad','CW'),('Oranjestad','AW'),('Kralendijk','BQ'),('Terneuzen','NL'),('Den Helder','NL'),('Middelburg','NL'),('Wierden','NL'),('Rijssen','NL'),('Hoogeveen','NL'),('Heerenveen','NL'),('Winterswijk','NL'),('Texel','NL'),('Katwijk aan Zee','NL')]
NL={'Almere Stad':'Almere','London':'Londen','Paris':'Parijs','Berlin':'Berlijn','Rome':'Rome','Brussels':'Brussel','Antwerpen':'Antwerpen','Gent':'Gent','Bruges':'Brugge','Liège':'Luik','Namur':'Namen','Lisbon':'Lissabon','Moscow':'Moskou','Warsaw':'Warschau','Prague':'Praag','Vienna':'Wenen','Athens':'Athene','Copenhagen':'Kopenhagen','Geneva':'Genève','Zurich':'Zürich','Zürich':'Zürich','Bern':'Bern','Milan':'Milaan','Turin':'Turijn','Naples':'Napels','Florence':'Florence','Venice':'Venetië','Genoa':'Genua','Munich':'München','Köln':'Keulen','Frankfurt am Main':'Frankfurt','Hamburg':'Hamburg','Beijing':'Peking','Cairo':'Caïro','Mexico City':'Mexico-Stad','New York City':'New York','Tokyo':'Tokio','Seoul':'Seoel','Kyiv':'Kiev','Saint Petersburg':'Sint-Petersburg','Bucharest':'Boekarest','Budapest':'Boedapest','Belgrade':'Belgrado','Sofia':'Sofia','Luxembourg':'Luxemburg','Havana':'Havana','Cape Town':'Kaapstad','Singapore':'Singapore','Jerusalem':'Jeruzalem','Damascus':'Damascus','Baghdad':'Bagdad','Tehran':'Teheran','Riyadh':'Riyad','Kabul':'Kaboel','Kathmandu':'Kathmandu','New Delhi':'New Delhi','Guatemala City':'Guatemala-Stad','Panamá':'Panama-Stad','Kuwait City':'Koeweit-Stad','Dubai':'Dubai','Sevilla':'Sevilla','Irákleion':'Heraklion','Ródos':'Rhodos','Marrakesh':'Marrakesh','Lille':'Rijsel','Strasbourg':'Straatsburg','Chisinau':'Chisinau','Khartoum':'Khartoem','Algiers':'Algiers','Tunis':'Tunis','Tripoli':'Tripoli','Addis Ababa':'Addis Abeba','Djibouti':'Djibouti','Mogadishu':'Mogadishu','Yerevan':'Jerevan','Tashkent':'Tasjkent','Baku':'Bakoe','Vladivostok':'Vladivostok','Yekaterinburg':'Jekaterinenburg','Novosibirsk':'Novosibirsk','Nizhniy Novgorod':'Nizjni Novgorod','Petropavlovsk-Kamchatsky':'Petropavlovsk-Kamtsjatski','Yakutsk':'Jakoetsk','Moermansk':'Moermansk','Murmansk':'Moermansk','Granada':'Granada','Nice':'Nice','Dushanbe':'Doesjanbe','Bishkek':'Bisjkek','Ashgabat':'Asjchabad','Ulan Bator':'Ulaanbaatar','Göteborg':'Göteborg','Reykjavík':'Reykjavik','The Hague':'Den Haag','Krakow':'Krakau','Dresden':'Dresden','Kolkata':'Calcutta','Mumbai':'Mumbai','Istanbul':'Istanbul','Katwijk aan Zee':'Katwijk','Hannover':'Hannover','Nürnberg':'Neurenberg','Beirut':'Beiroet','Muscat':'Masqat','Sanaa':'Sanaa','San José':'San José','Willemstad':'Willemstad','Zanzibar':'Zanzibar'}
EN={'Almere Stad':'Almere','Antwerpen':'Antwerp','Gent':'Ghent','Köln':'Cologne','Sevilla':'Seville','Irákleion':'Heraklion','Ródos':'Rhodes','Göteborg':'Gothenburg','Reykjavík':'Reykjavik','Panamá':'Panama City','Nürnberg':'Nuremberg','Hannover':'Hanover','Frankfurt am Main':'Frankfurt','Nizhniy Novgorod':'Nizhny Novgorod','New York City':'New York','Ulan Bator':'Ulaanbaatar','Katwijk aan Zee':'Katwijk','Genève':'Geneva'}
WEG={('Brooklyn','US'),('Queens','US'),('Manhattan','US'),('Amsterdam-Zuidoost','NL'),('Velsen-Zuid','NL'),('Capelle aan den IJssel','NL'),('The Bronx','US'),('Staten Island','US')}
def ok(c):return (c['name'],c['countrycode']) not in WEG
cap={(v['capital'],k) for k,v in L.items()}
C=[c for c in C if ok(c)];C.sort(key=lambda c:-c['population'])
uit={};tel={}
def erbij(c):uit[c['geonameid']]=c;tel[c['countrycode']]=tel.get(c['countrycode'],0)+1
norm=lambda s:unicodedata.normalize('NFD',s).encode('ascii','ignore').decode().lower()
for c in C:
 if (c['name'],c['countrycode']) in cap and c['geonameid'] not in uit and not any(u['name']==c['name'] and u['countrycode']==c['countrycode'] for u in uit.values()):erbij(c)
for k in L:
 if not any(u['countrycode']==k for u in uit.values()):
  h=next((c for c in C if c['countrycode']==k),None)
  if h:erbij(h)
mis=[]
for n,k in EXTRA:
 h=next((c for c in C if c['countrycode']==k and norm(c['name'])==norm(n)),None)
 if not h:mis.append(n);continue
 if h['geonameid'] not in uit:erbij(h)
from math import cos,radians,hypot
def dicht(c):
 d=.06 if c['countrycode'] in('NL','BE') else .45
 return any(hypot(c['latitude']-u['latitude'],(c['longitude']-u['longitude'])*cos(radians(c['latitude'])))<d for u in uit.values())
for c in C:
 k=c['countrycode'];m=MAX.get(k,1)
 if c['geonameid'] in uit or tel.get(k,0)>=m or dicht(c):continue
 erbij(c)
S=sorted(uit.values(),key=lambda c:-c['population'])
# landen kleiner dan een stad van 15.000: niet nodig
tz=sorted({c['timezone'] for c in S});rij=[]
for c in S:
 n=c['name'];e=EN.get(n,n);d=NL.get(n,EN.get(n,n) if n in('Panamá','Frankfurt am Main','New York City','Nizhniy Novgorod','Reykjavík','Irákleion','Ródos') else n)
 rij.append('|'.join([d,'' if e==d else e,c['countrycode'],f"{c['latitude']:.2f}",f"{c['longitude']:.2f}",str(tz.index(c['timezone']))]))
# tijdzones: naam van de zone -> plek (index in de lijst, of eigen coördinaten uit zone.tab)
def hoek(s):
 i=max(s.rfind('+'),s.rfind('-'));f=lambda q:(1 if q[0]=='+' else -1)*((int(q[1:3])+int(q[3:5])/60) if len(q)==5 else (int(q[1:4])+int(q[4:6])/60) if len(q) in(6,8) and len(q)!=7 else int(q[1:3])+int(q[3:5])/60)
 return f(s[:i]),f(s[i:]) 
zone={}
for r in open(Z+'/zone.tab'):
 if r[0]=='#':continue
 q=r.strip().split('\t');zone[q[2]]=(hoek(q[1]),q[0])
def lon(q):
 return
def idx(z):
 st=norm(z.split('/')[-1].replace('_',' '));l=[i for i,c in enumerate(S) if c['timezone']==z]
 b=[i for i in l if st in(norm(S[i]['name']),norm(EN.get(S[i]['name'],'')))]
 if b:return b[0]
 (la,lo),_=zone[z];b=[i for i in l if hypot(S[i]['latitude']-la,(S[i]['longitude']-lo)*cos(radians(la)))<2]
 return b[0] if b else None
ZN={}
for z in zone:
 i=idx(z)
 if i is not None:
  if norm(z.split('/')[-1].replace('_',' ')) not in (norm(S[i]['name']),norm(EN.get(S[i]['name'],'')),norm(NL.get(S[i]['name'],''))):ZN[z]=str(i)
 else:
  (la,lo),_=zone[z];ZN[z]=f'{la:.1f},{lo:.1f}'
# oude namen van zones: zelfde bestand = zelfde plek. Browsers geven soms de oude naam
import hashlib
AL={'Asia/Calcutta':'Asia/Kolkata','Asia/Katmandu':'Asia/Kathmandu','Asia/Saigon':'Asia/Ho_Chi_Minh','Asia/Rangoon':'Asia/Yangon','Europe/Kiev':'Europe/Kyiv','America/Buenos_Aires':'America/Argentina/Buenos_Aires','Atlantic/Faeroe':'Atlantic/Faroe','America/Godthab':'America/Nuuk','Asia/Dacca':'Asia/Dhaka','Asia/Ulan_Bator':'Asia/Ulaanbaatar','America/Indianapolis':'America/Indiana/Indianapolis','America/Louisville':'America/Kentucky/Louisville','America/Cordoba':'America/Argentina/Cordoba','America/Mendoza':'America/Argentina/Mendoza','America/Jujuy':'America/Argentina/Jujuy','America/Catamarca':'America/Argentina/Catamarca','Pacific/Truk':'Pacific/Chuuk','Pacific/Ponape':'Pacific/Pohnpei','Pacific/Enderbury':'Pacific/Kanton','Africa/Asmera':'Africa/Asmara','Asia/Thimbu':'Asia/Thimphu','Asia/Macao':'Asia/Macau','America/Coral_Harbour':'America/Atikokan','Asia/Istanbul':'Europe/Istanbul','US/Eastern':'America/New_York','US/Central':'America/Chicago','US/Mountain':'America/Denver','US/Pacific':'America/Los_Angeles'}
def goed(z):
 st=norm(z.split('/')[-1].replace('_',' '));return z in ZN or any(c['timezone']==z and st in(norm(c['name']),norm(EN.get(c['name'],'')),norm(NL.get(c['name'],''))) for c in S)
for o,n in AL.items():
 if n in zone:
  i=idx(n);ZN[o]=str(i) if i is not None else ZN[n]
js='// Steden met plek en tijdzone. Bron: GeoNames (CC BY 4.0), gemaakt met sterren-dev/steden.py. Niet met de hand wijzigen.\n// naam|naam in het Engels als die anders is|land|breedte|lengte|tijdzone (nummer in ZONES), grootste stad eerst\nconst STEDEN=`'+'\n'.join(rij)+'`,\nZONES=`'+'|'.join(tz)+'`,\n// tijdzone zonder stad met dezelfde naam: nummer van de stad, of breedte,lengte\nZONEPLEK='+json.dumps(ZN,separators=(',',':')).replace('"','"')+';\n'
open(sys.argv[1],'w').write(js);print(len(S),'steden',len(tz),'zones',len(ZN),'extra',len(js.encode()),'bytes; niet gevonden:',mis);print([z for z in zone if not goed(z)][:5]);print('dubbel',[r for r in {c['name'] for c in S} if sum(c['name']==r for c in S)>1])
