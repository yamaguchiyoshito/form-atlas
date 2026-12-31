"""Exercise the palette picker, lock and PNG output on the standalone build."""
import os,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image, ImageChops

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME_PATH'),args=['--disable-gpu'])
    page=browser.new_page()
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto((sys.argv[1] if len(sys.argv)>1 else Path('dist/FormAtlas.html').resolve().as_uri())+'#lab')
    page.wait_for_selector('#list button.active')
    page.click('#play')
    assert page.locator('#colors').is_hidden()
    assert page.locator('.activeSwatch span').count()==4
    page.click('#paletteDisclosure summary')
    page.check('#paletteLock')
    choices=page.locator('#colors button')
    assert choices.count()==30
    renders=set()
    for button in choices.all():
        button.evaluate('b=>b.click()')
        assert button.get_attribute('aria-pressed')=='true'
        renders.add(tuple(page.evaluate("""()=>{
          const ctx=document.querySelector('#stage canvas').getContext('2d');
          return Array.from(ctx.getImageData(200,270,500,1).data)
        }""")))
    assert len(renders)==30
    for i in (1,85,145,260,350,450,469,481,492,493,504,*range(505,613)):
        page.locator('#list button').nth(i-1).evaluate('b=>b.click()')
        assert page.inner_text('#paletteName')=='白黒'
        with page.expect_download() as png:
            page.click('#exportMenu summary');page.click('#save')
        with Image.open(png.value.path()) as im:
            assert im.size==(900,540)
            r,g,b=im.convert('RGB').split()
            assert not ImageChops.difference(r,g).getbbox(),i
            assert not ImageChops.difference(r,b).getbbox(),i
            assert r.getextrema()[0]!=r.getextrema()[1],i
        print('PNG',i)
    if page.locator('#paletteLock').is_hidden():page.click('#paletteDisclosure summary')
    page.uncheck('#paletteLock')
    page.click('#reset')
    assert page.inner_text('#paletteName')!='白黒'
    assert not errors,errors[:4]
