"""Changing a guide on a paused frame must preserve the underlying drawing."""
import os,sys
from pathlib import Path
from playwright.sync_api import sync_playwright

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
    page.locator('#colors button').nth(11).click()
    for i in (*range(529,541),*range(589,601)):
        page.locator('#list button').nth(i-1).evaluate('e=>e.click()')
        page.evaluate('for(let j=0;j<13;j++)document.querySelector("#once").click()')
        if page.locator('#moreParams').get_attribute('aria-expanded')!='true':page.click('#moreParams')
        guide=page.locator('#panel input').last
        def pixels():
            return page.locator('#stage canvas').evaluate('e=>e.toDataURL()')
        initial=pixels()
        original=guide.input_value()
        for value in ('100',original):
            guide.fill(value)
            guide.press('Enter')
            guide.blur()
            assert (pixels()==initial)==(value==original),(i,value)
        print(i,'OK')
    assert not errors,errors
