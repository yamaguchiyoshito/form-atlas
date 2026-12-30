"""Check gallery navigation, filters, previews and direct entry."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os,sys
url=sys.argv[1] if len(sys.argv)>1 else Path('dist/FormAtlas.html').resolve().as_uri()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME_PATH'),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
    for width in (1360,390):
        p=browser.new_page(viewport={'width':width,'height':960})
        p.set_default_timeout(30000)
        errors=[]
        p.on('pageerror',lambda e: (print(e),errors.append(str(e))))
        p.goto(url)
        p.wait_for_selector('#atlasGrid a')
        p.wait_for_timeout(950)
        if os.getenv('SHOTS'):p.screenshot(path=f'/tmp/home{width}.png')
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
        p.click('#featurePause')
        p.click('#featureNext')
        assert p.locator('#featureOpen').get_attribute('href')=='#study-1561'
        p.click('#featureOpen')
        p.wait_for_selector('#list button.active')
        p.click('.atlasBack')
        p.fill('#atlasQuery','６１２')
        assert p.locator('#atlasGrid a').count()==1
        p.click('#atlasGrid a')
        p.wait_for_selector('#list button.active')
        assert p.url.endswith('#study-612')
        p.go_back()
        p.wait_for_selector('#atlasQuery')
        p.fill('#atlasQuery','zzzzzzz')
        p.click('#atlasReset')
        p.click('#atlasMore')
        assert p.locator('#atlasGrid a').count()==48
        p.select_option('#atlasGroup',index=1)
        assert p.locator('#atlasGrid a').count()==12
        p.click('[data-view=new]')
        assert p.locator('#atlasGrid a').first.get_attribute('href')==f"#study-{p.locator('#list button').count()-143}"
        assert p.locator('#atlasGrid a').count()==24
        p.click('#atlasMore')
        assert p.locator('#atlasGrid a').count()==48
        p.click('#atlasMore')
        assert p.locator('#atlasGrid a').count()==72
        p.click('#atlasMore')
        assert p.locator('#atlasGrid a').count()==96
        p.click('#atlasMore')
        assert p.locator('#atlasGrid a').count()==120
        p.click('#atlasMore')
        assert p.locator('#atlasGrid a').count()==144
        latest=p.locator("#list button").count()
        assert p.locator("#atlasGrid a").last.get_attribute("href")==f"#study-{latest}"
        for n in (1,85,301,450,latest):
            p.fill('#atlasQuery',str(n))
            p.locator('#atlasGrid canvas').scroll_into_view_if_needed()
            p.wait_for_function("""() => {
                const c=document.querySelector('#atlasGrid canvas');
                return c.getContext('2d').getImageData(0,0,c.width,c.height).data.some(x=>x>100);
            }""")
        p.goto(url+'#study-601')
        p.reload()
        p.wait_for_selector('#list button.active')
        p.click('#atlasStudio header .atlasBrand')
        p.wait_for_selector('#featureOpen')
        assert not errors, errors
        print('ok',width)
        p.close()
    browser.close()
