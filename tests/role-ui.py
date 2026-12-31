"""Render, pick, transfer and export individually assigned colors in Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
from io import BytesIO
from PIL import Image,ImageChops
import os,sys,base64

base=(sys.argv[1] if len(sys.argv)>1 else Path('dist/FormAtlas.html').resolve().as_uri()).split('#')[0]
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME_PATH'),args=[
        '--disable-accelerated-2d-canvas','--enable-unsafe-swiftshader','--use-angle=swiftshader'])
    p=browser.new_page(viewport={'width':1360,'height':920},reduced_motion='reduce')
    p.set_default_timeout(12000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    frame=lambda:p.locator('#stage canvas').evaluate('c=>c.toDataURL()')
    for query,i,title,slots in [
        ('649?v=7%2C100%2C100&c=1&s=42&f=45',1,'太陽','1.-.d65837.-.-.-'),
        ('1572?v=42%2C12%2C100&c=10&s=42&f=45',4,'水面の反射','1.-.-.-.-.d65837'),
        ('1045?v=84%2C0.74%2C100&c=0&s=42&f=45',1,'左の粒子群','1.-.d65837.-'),
        ('313?v=17%2C8%2C2%2C100&c=1&s=42',1,'第1版','1.-.d65837.-.-.-')]:
        url=base+'#study-'+query
        p.goto(url)
        item=p.locator('#roleWells input').nth(i)
        expect(item).to_have_attribute('aria-label',title+'の色')
        old=frame()
        item.fill('#d65837')
        changed=frame()
        assert old!=changed
        p.click('#roleSelect')
        if title=='太陽':
            p.locator('#roleMap canvas').evaluate("""c=>{
              const r=c.getBoundingClientRect();
              c.dispatchEvent(new MouseEvent('click',{clientX:r.left+r.width*621/900,clientY:r.top+r.height*207/540}));
            }""")
        else:p.locator('.role-map-list button').nth(i).click()
        expect(p.locator('#roleMap p')).to_contain_text(title+'を強調')
        p.click('#roleGo')
        p.click('#roleCompare')
        assert p.locator('#toneBefore').evaluate('c=>c.toDataURL()')==old
        p.keyboard.press('Escape')
        p.click('#roleClear')
        assert frame()==old
        p.goto(url+'&roles='+slots)
        expect(item).to_have_value('#d65837')
        assert frame()==changed
        p.locator('#toneLooks button').first.click()
        mixed=frame()
        p.click('#roleClear')
        assert mixed!=frame()
        print('OK',title,'select, reset, reload, combine')
    p.set_viewport_size({'width':360,'height':860})
    p.goto(base+'#study-649?v=7%2C100%2C100&c=1&s=42&f=45')
    sky=p.locator('#roleWells input').first
    expect(sky).to_have_attribute('aria-label','空の色')
    sky.fill('#8fc8bd')
    assert p.evaluate('document.documentElement.scrollWidth')<=360
    before=frame()
    pixels=Image.open(BytesIO(base64.b64decode(before.split(',')[1]))).convert('RGB')
    assert pixels.getpixel((0,0))==(143,200,189)
    p.click('#exportMenu summary')
    with p.expect_download() as download:p.click('#save')
    with Image.open(download.value.path()) as out:
        assert out.format=='PNG' and not ImageChops.difference(out.convert('RGB'),pixels).getbbox()
    p.click('#exportMenu summary')
    p.click('#gif')
    p.select_option('#gifWidth','360')
    p.select_option('#gifTime','2')
    with p.expect_download(timeout=60000) as download:p.click('#gifGo')
    with Image.open(download.value.path()) as out:
        assert out.format=='GIF' and out.size==(360,216) and out.n_frames==20
        for i in range(out.n_frames):
            out.seek(i)
            pixel=out.convert('RGB').getpixel((0,0))
            assert max(abs(a-b) for a,b in zip(pixel,(143,200,189)))<=20,pixel
    p.click('#gifCancel')
    assert before==frame()
    assert not errors,errors
    print('OK PNG, GIF, 360px')
    browser.close()
