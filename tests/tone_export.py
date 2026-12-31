"""Check custom color on actual PNG and GIF downloads, plus old and new URLs."""
import base64
from io import BytesIO
import os
from pathlib import Path
import sys
from PIL import Image, ImageChops
from playwright.sync_api import expect, sync_playwright

base = (sys.argv[1] if len(sys.argv)>1 else Path('dist/FormAtlas.html').resolve().as_uri()).split('#')[0]
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROME_PATH'), args=['--disable-gpu'])
    page = browser.new_page(reduced_motion='reduce')
    errors = []
    page.on('pageerror', lambda err: errors.append(str(err)))
    page.goto(base+'#study-505?v=154%2C100%2C5&c=0&s=42&f=13')
    stage = page.locator('#stage canvas')
    frame = lambda: stage.evaluate('c=>c.toDataURL()')
    page.locator('#toneLooks button').first.click()
    page.locator('#toneWells input').first.fill('#faddbb')
    expect(page.locator('#time')).to_have_text('0013')
    before = frame()
    with Image.open(BytesIO(base64.b64decode(before.split(',')[1]))) as canvas:
        pixels = canvas.convert('RGB')
    assert pixels.getpixel((0,0)) == (250,221,187)
    page.click('#exportMenu summary')
    with page.expect_download() as receipt:
        page.click('#save')
    with Image.open(receipt.value.path()) as out:
        assert out.format=='PNG' and out.size==pixels.size
        assert not ImageChops.difference(out.convert('RGB'),pixels).getbbox()
    page.click('#exportMenu summary')
    page.click('#gif')
    page.select_option('#gifWidth','360')
    page.select_option('#gifTime','2')
    with page.expect_download(timeout=60000) as receipt:
        page.click('#gifGo')
    with Image.open(receipt.value.path()) as out:
        assert out.format=='GIF' and out.size==(360,216) and out.n_frames==20
        for i in range(out.n_frames):
            out.seek(i)
            paper=out.convert('RGB').getpixel((0,0))
            assert all(abs(a-b)<=20 for a,b in zip(paper,(250,221,187))),paper
    page.click('#gifCancel')
    expect(page.locator('#time')).to_have_text('0013')
    assert frame()==before
    print('OK exact PNG, 20 custom GIF frames, original time and image preserved')
    url=base+'#study-680?v=12%2C100%2C100&c=15&s=42'
    page.goto(url+'&raw=1')
    expect(page.locator('#jp')).not_to_have_text('長時間露光の彫刻')
    fresh = frame()
    page.goto(url)
    page.wait_for_function('(original)=>document.querySelector("#stage canvas").toDataURL()!==original',arg=fresh,timeout=5000)
    assert not errors,errors
    print('OK backward-compatible color mapping')
    browser.close()
