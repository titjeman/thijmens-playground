# maakt de stembestanden: python3 stemmen.py  (Piper, zie skill nederlandse-stemmen)
import subprocess,json,re,os,wave
A='/home/claude/app/'
js='''const fs=require('fs');const vm=require('vm');const c={Smid:{s:{}},console,Math,AE:1.496e8,App:{}};vm.createContext(c);vm.runInContext(fs.readFileSync('%sspoor.js','utf8')+';this.S=Spoor',c);const o=fs.readFileSync('%sonderweg.js','utf8');const l=[...o.matchAll(/\\{id:'([a-z0-9]+)',d:[^\\n]*?n:'((?:[^'\\\\]|\\\\.)*)',h:'(?:[^'\\\\]|\\\\.)*',t:'((?:[^'\\\\]|\\\\.)*)'/g)].map(m=>({id:m[1],n:m[2],t:m[3].replace(/\\\\'/g,"'")}));console.log(JSON.stringify({noor:c.S.L.map(q=>q.t),onderweg:l}))'''%(A,A)
d=json.loads(subprocess.check_output(['node','-e',js]))
print(len(d['noor']),len(d['onderweg']))
def net(t):
    t=t.replace('“','').replace('”','').replace('’',"'").replace('‘','')
    t=re.sub(r'(\d)\.(?=\d{3})',r'\1',t).replace('−','min ').replace('°C','graden').replace('°','graden').replace('km/u','kilometer per uur').replace(' km',' kilometer').replace('CO₂','cee oo twee').replace('%',' procent')
    return t
def zeg(t,uit,v,ls,f=''):
    w='/tmp/s.wav';subprocess.run(['python3','-m','piper','-m',f'/root/voices/{v}/{v}.onnx','-f',w,'--length-scale',str(ls),'--noise-scale','0.6','--sentence-silence','0.42'],input=net(t).encode(),check=True,stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-af',f+'silenceremove=start_periods=1:start_threshold=-45dB,loudnorm=I=-17:TP=-2,aresample=24000','-ac','1','-b:a','40k',uit],check=True)
    return round(float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',uit])),2)
D={'noor':[],'onderweg':{}}
for i,t in enumerate(d['noor']): D['noor'].append(zeg(t,A+f'stem/noor-{i+1}.mp3','nl-nathalie-x-low',1.12,'highpass=f=240,lowpass=f=5200,acompressor=threshold=-22dB:ratio=3,'))
for q in d['onderweg']: D['onderweg'][q['id']]=zeg(q['n']+'. '+q['t'],A+f"stem/o-{q['id']}.mp3",'nl-rdh-medium',1.08)
json.dump(D,open('/tmp/duur.json','w'))
print(sum(D['noor']),sum(D['onderweg'].values()),len(D['onderweg']))
