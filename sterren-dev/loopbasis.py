t=open('/home/claude/src/basistest.py').read().split("  g=nieuw(None)")
exec(t[0]+"""
  g=nieuw(VOL);sh(g,'W0');g.evaluate("Basis.kies('koepel')");g.wait_for_timeout(1200);sh(g,'Wk');g.tap('#bdok .wandel');g.wait_for_timeout(2500);sh(g,'W1');ok('astronaut',g.evaluate("document.getElementById('basis').classList.contains('loop')"))
  cd=g.context.new_cdp_session(g)
  # duim linksonder, omhoog in het gekantelde beeld
  cd.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':90,'y':100}]});cd.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':150,'y':100}]});g.wait_for_timeout(5000);sh(g,'W2');cd.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});p=g.evaluate("Basis.ik");print(p);ok('gelopen',abs(p[0]-.8)+abs(p[1]-7)>1)
  for k,x,z in[('kas',9.2,8.6),('bord',-.6,13.6),('schip',-7.2,-2.4),('silo',6.2,-3.6)]:
   g.evaluate(f"Basis.zet({x},{z},'{k}')");g.wait_for_timeout(1800);sh(g,'W'+k);ok('knop bij '+k,g.evaluate(f"!bdoe.hidden&&bdoe.dataset.k=='{k}'"))
   g.tap('#bdoe');g.wait_for_timeout(1300);sh(g,'W'+k+'2');ok('open bij '+k,g.evaluate("!bdok.hidden||!bpan.hidden"));g.evaluate("__sterren.App.terug()");g.wait_for_timeout(700);ok('nog aan het lopen',g.evaluate("document.getElementById('basis').classList.contains('loop')"))
  g.tap('#bspring');g.wait_for_timeout(500);g.tap('#bloop');g.wait_for_timeout(1500);sh(g,'W9');ok('weer van boven',not g.evaluate("document.getElementById('basis').classList.contains('loop')"));b.close()
finally:srv.kill()
print('fouten',len(F))
""")
