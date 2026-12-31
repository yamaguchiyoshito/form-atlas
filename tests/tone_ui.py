"""Three reference plates, color roles, same-frame comparison and local palettes."""
import os
import sys
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

BASE = sys.argv[1].split('#')[0] if len(sys.argv)>1 else Path('dist/FormAtlas.html').resolve().as_uri()

def run_ui(page, width):
    page.goto(BASE + '#study-505?v=154%2C100%2C5&c=0&s=42&f=13')
    stage = page.locator('#stage canvas')
    looks = page.locator('#toneLooks button')
    wells = page.locator('#toneWells input')
    palette = lambda: wells.evaluate_all('xs=>xs.map(x=>x.value)')
    expect(looks).to_have_count(3)
    expect(page.locator('#time')).to_have_text('0013')
    original = stage.evaluate('c=>c.toDataURL()')
    expect(page.locator('#toneAdjust')).to_be_hidden()
    looks.first.click()
    expect(wells).to_have_count(5)
    expect(page.locator('#toneFocusLabel')).to_have_text('残像の濃さ')
    assert palette() == ['#f5f1e6','#c1c6be','#71969b','#46647b','#1b3b49']
    page.locator('#toneLight').press('ArrowRight')
    page.locator('#toneSat').press('ArrowLeft')
    page.locator('#toneFocus').press('ArrowLeft')
    expect(page.locator('#toneSat')).to_have_value('99')
    expect(page.locator('#toneLight')).to_have_value('1')
    wells.first.fill('#ffeeaa')
    custom = palette()
    assert custom[0] == '#ffeeaa'
    series = page.locator('#toneSeries a')
    expect(series).to_have_count(5)
    assert '#study-680?' in series.first.get_attribute('href')
    assert '0.f6efdf' in series.first.get_attribute('href')
    series.first.scroll_into_view_if_needed()
    page.wait_for_function('''[...document.querySelectorAll("#toneSeries canvas")].every(c=>
        c.getContext("2d").getImageData(0,0,c.width,c.height).data.some(v=>v))''')
    if os.getenv('SHOTS'):
        page.locator('#toneSeries').screenshot(path=f'/tmp/series-{width}.png')
    page.click('#toneCompare')
    expect(page.locator('#toneComparison')).to_be_visible()
    assert page.locator('#toneBefore').evaluate('c=>c.toDataURL()') == original
    assert page.locator('#toneAfter').evaluate('c=>c.toDataURL()') == stage.evaluate('c=>c.toDataURL()') != original
    page.keyboard.press('ArrowRight')
    expect(page.locator('#toneSplit')).to_have_value('51')
    if os.getenv('SHOTS'):
        page.screenshot(path=f'/tmp/tu-split-{width}.png')
    page.keyboard.press('Escape')
    expect(page.locator('#toneComparison')).to_be_hidden()
    expect(page.locator('#time')).to_have_text('0013')
    page.click('#toneLibrary summary')
    page.fill('#toneName','<薄墨> 13')
    page.click('#toneSave')
    expect(page.locator('#toneList .tone-use')).to_have_text('<薄墨> 13')
    page.fill('#toneName','<薄墨> 13')
    page.click('#toneSave')
    expect(page.locator('#toneStatus')).to_contain_text('同じ名前')
    page.check('#paletteLock')
    assert '0.ffeeaa' in series.first.get_attribute('href')
    page.click('#next')
    expect(page.locator('#jp')).to_have_text('多重ストロボ')
    assert palette() == custom
    page.select_option('#toneLockMode','mood')
    page.goto(BASE+'#study-680')
    expect(page.locator('#toneFocusLabel')).to_have_text('遠景の霞')
    assert palette()[0] == '#f6efdf'
    expect(page.locator('#toneSat')).to_have_value('99')
    page.uncheck('#paletteLock')
    page.reload()
    page.click('#toneLibrary summary')
    page.click('#toneList .tone-use')
    assert palette()==custom
    expect(page.locator('#toneLight')).to_have_value('1')
    page.click('#toneList button:last-child')
    page.click('#toneList button:last-child')
    expect(page.locator('#toneCount')).to_have_text('0件')
    page.click('#toneReset')
    expect(page.locator('#toneAdjust')).to_be_hidden()
    page.goto(BASE+'#study-505?v=154%2C100%2C5&c=0&s=42&f=13')
    looks.last.click()
    expect(looks.last).to_have_attribute('aria-pressed','true')
    page.click('#toneReset')
    expect(page.locator('#time')).to_have_text('0013')
    assert stage.evaluate('c=>c.toDataURL()') == original
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME_PATH'),args=['--disable-gpu'])
    for width in (1360,390,320):
        errors=[]
        page=browser.new_page(viewport={'width':width,'height':880},reduced_motion='reduce')
        page.set_default_timeout(12000)
        page.on('pageerror',lambda e:errors.append(str(e)))
        run_ui(page,width)
        assert not errors,errors
        page.close()
        print('OK tone controls and custom palettes',width)
    browser.close()
