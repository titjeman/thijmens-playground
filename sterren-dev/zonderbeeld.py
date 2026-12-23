# Maakt van een KOPIE van de app een versie die niets tekent, voor testmachines zonder grafische kaart. python3 zonderbeeld.py <kopie>
# Alle regels, knoppen, klokken en tellers draaien gewoon door; alleen de laatste stap (de grafische kaart laten tekenen) valt weg. Zo haalt een trage machine 60 beelden per tel in plaats van 2.
import sys,os
D=sys.argv[1];H=os.path.realpath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sterren'))
if os.path.realpath(D)==H:sys.exit('Niet op de echte app, alleen op een kopie')
f=D+'/index.html';t=open(f).read();a='<script src="fouten.js';assert t.count(a)==1 and 'ZONDERBEELD' not in t
S='<script>/*ZONDERBEELD*/for(const G of[window.WebGLRenderingContext,window.WebGL2RenderingContext])if(G)for(const k of["drawElements","drawArrays","drawElementsInstanced","drawArraysInstanced","drawRangeElements"])if(G.prototype[k])G.prototype[k]=function(){}</script>'
open(f,'w').write(t.replace(a,S+a));print('tekent niet meer:',f)
