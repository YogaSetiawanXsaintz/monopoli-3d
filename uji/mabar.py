import asyncio,json,subprocess
from playwright.async_api import async_playwright
srv=subprocess.Popen(['python3','-m','http.server','8126','-d','_site'],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL)
AUTO="""()=>{window.__au=setInterval(()=>{const m=document.querySelector('#modal');if(!m.hidden&&!m.classList.contains('auto')){if(m.querySelector('.rank'))return;let b=[...m.querySelectorAll('.btn:not([disabled])')];if(b.length)(b.find(x=>x.dataset.v=='y')||b.find(x=>x.dataset.v=='bank')||b.at(-1)).click();return}document.querySelector('#bar .main')?.click()},150)}"""
ST="()=>{const S=__t.G.S,r=__t.room.R;return S&&r?JSON.stringify({n:r.log.length,c:r.cur,round:S.round,st:JSON.stringify([S.players.map(p=>[p.name,p.cash,p.pos,p.out]),S.own]),rank:!!document.querySelector('.rank')}):null}"
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows'])
  G=[]
  for nm in('Yoga','Nabila'):
   c=await b.new_context(viewport={'width':844,'height':390});g=await c.new_page();g.set_default_timeout(60000);g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:print('C',m.text[:200]) if m.type=='error' else None)
   await g.add_init_script("window.__man=1");await g.goto('http://localhost:8126/');await g.wait_for_function('window.__t');await g.evaluate("()=>setInterval(()=>__t.sc.step(.05),12)");await g.click('[data-v=room]');await g.click(f'[data-rtok={nm.lower()}]');await g.fill('#rn',nm);G.append(g)
  A,B=G;await A.click('[data-v=rmake]');await A.wait_for_selector('.kode strong, .galat');print('A:',await A.inner_text('.kode strong, .galat'));code=await A.inner_text('.kode strong')
  await B.fill('#rk',code);await B.click('[data-v=rjoin]');await B.wait_for_selector('.kode strong, .galat');print('B:',await B.inner_text('.kode strong, .galat'));await A.wait_for_timeout(1500);print('kursi:',(await A.inner_text('.kursi')).replace('\n',' '))
  await A.click('[data-rmax="10"]');await A.click('[data-v=rstart]')
  for g in G:await g.wait_for_function("()=>__t.G.S");await g.evaluate(AUTO)
  for i in range(2400):
   s=[json.loads(await g.evaluate(ST) or 'null') for g in G]
   if all(x and x['rank'] for x in s):break
   await asyncio.sleep(.2)
  await asyncio.sleep(3);s=[json.loads(await g.evaluate(ST) or 'null') for g in G]
  print('selesai',[(x['n'],x['c'],x['round'],x['rank']) for x in s],'SAMA' if s[0]['st']==s[1]['st'] else 'BEDA')
  await A.evaluate("()=>__t.sc.draw()");await A.screenshot(path='uji/mabar.png');await b.close()
try:asyncio.run(main())
finally:srv.kill()
