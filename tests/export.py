"""Requires Playwright, Pillow and the built single file. Optionally pass a server URL."""
import os,sys,tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image, ImageChops
with sync_playwright() as pw,tempfile.TemporaryDirectory() as tmp:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME_PATH'),args=['--disable-gpu'])
    page=browser.new_page(viewport={'width':390,'height':844})
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('console',lambda msg: print(msg.text[:180]) if msg.type=='error' else None)
    page.goto((sys.argv[1] if len(sys.argv)>1 else Path('dist/FormAtlas.html').resolve().as_uri())+'#lab')
    page.wait_for_selector('#list button.active',timeout=22000)
    assert page.evaluate('document.body.scrollWidth')<=390
    def choose(i):page.locator('#list button').nth(i-1).evaluate('e=>e.click()')
    def settings():return page.locator('#panel input').evaluate_all('els=>els.map(e=>e.value)')
    for i in (445,433,1,85,121,253,410,456,*range(457,613)):
        choose(i)
        initial=settings()
        page.click('#exportMenu summary');page.click('#gif')
        page.select_option('#gifWidth','360')
        page.select_option('#gifTime','2')
        with page.expect_download(timeout=55000) as receipt:page.click('#gifGo')
        result=receipt.value
        path=Path(tmp)/result.suggested_filename
        result.save_as(path)
        with Image.open(path) as im:
            assert im.size==(360,216) and im.n_frames==20 and im.info['loop']==0
            images=[]
            for n in range(im.n_frames):
                im.seek(n)
                assert im.info['duration']==100
                images.append(im.convert('RGB'))
            assert len({frame.tobytes() for frame in images})>1
            assert all(not ImageChops.difference(images[n],images[-n]).getbbox() for n in range(1,10))
        print(i,page.inner_text('#gifStatus'),flush=True)
        page.click('#gifCancel')
        assert settings()==initial
    with page.expect_download() as png:page.click('#exportMenu summary');page.click('#save')
    assert png.value.suggested_filename.endswith('.png')
    page.click('#exportMenu summary');page.click('#gif');page.click('#gifGo');page.click('#gifCancel')
    page.wait_for_function('document.getElementById("gifGo").disabled===false')
    assert '中止' in page.inner_text('#gifStatus')
    assert not errors,errors[:4]
    print('OK')
