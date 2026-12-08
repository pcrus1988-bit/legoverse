import json,time,subprocess,sys,pathlib
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]; out=root/'reports';out.mkdir(exist_ok=True);reg=json.loads((root/'src/catalog/registry.json').read_text()); results=[]
server=subprocess.Popen([sys.executable,'-m','http.server','8766','--bind','127.0.0.1','--directory',str(root/'dist')],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.4)
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  for w in reg:
   slug=w['slug'];url='http://127.0.0.1:8766/'+('' if slug=='hub' else slug+'/'); result={'route':slug};errors=[]
   page=browser.new_page(viewport={'width':1366,'height':920},reduced_motion='reduce');page.on('pageerror',lambda e:errors.append(str(e)))
   try:
    page.goto(url,wait_until='domcontentloaded');page.wait_for_function("document.querySelector('#mc-brickverse').dataset.render",timeout=8000);result['render']=page.locator('#mc-brickverse').get_attribute('data-render');result['objects']=page.locator('canvas').evaluate('(c)=>({width:c.width,height:c.height})');page.screenshot(path=str(out/f'{slug}-desktop.png'));page.locator('[data-skip]').click();page.wait_for_timeout(100);result['complete']=page.locator('[data-progress]').get_attribute('value')=='100';page.locator('[data-reset]').click();page.wait_for_timeout(80);result['reset']=page.locator('[data-progress]').get_attribute('value')=='0';page.locator('[data-step]').nth(2).click();page.wait_for_timeout(80);result['seek']=float(page.locator('[data-progress]').get_attribute('value'))>60;page.locator('[data-quality]').select_option('static');page.wait_for_timeout(80);result['static']=page.locator('.poster').is_visible();page.locator('[data-quality]').select_option('auto');page.set_viewport_size({'width':390,'height':844});page.wait_for_timeout(100);page.screenshot(path=str(out/f'{slug}-mobile.png'));result['mobile_no_overflow']=page.evaluate('document.documentElement.scrollWidth <= innerWidth');result['links']=page.locator('[data-entry]').count();result['hotspots']=page.locator('[data-hotspot]').count();result['errors']=errors
   except Exception as e:result['exception']=str(e)
   finally:page.close()
   results.append(result);print(slug,result.get('render'),result.get('exception',''),flush=True);(out/'browser-results.json').write_text(json.dumps(results,indent=2))
  browser.close()
finally:server.terminate();server.wait()
