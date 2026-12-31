"""Exercise discovery, annotations, saved variants and the old numbered routes."""
from pathlib import Path
import os, sys
from playwright.sync_api import sync_playwright, expect

base=sys.argv[1] if len(sys.argv)>1 else Path('dist/FormAtlas.html').resolve().as_uri()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME_PATH'),args=['--disable-gpu'])
    p=browser.new_page(viewport={'width':1360,'height':960},reduced_motion='reduce')
    errors=[]
    p.on('pageerror',lambda e: (print(str(e)),errors.append(str(e))))
    p.goto(base)
    p.wait_for_selector('#directionGrid a')
    expect(p.locator('#directionGrid a:visible')).to_have_count(4)
    p.click('#expandDirections')
    cards=p.locator('#directionGrid a:visible')
    expect(cards).to_have_count(12)
    links=cards.evaluate_all('cards=>cards.map(c=>c.hash)')
    for index,link in enumerate(links):
        p.goto(base+link)
        expect(p.locator('#directionDetail')).to_be_visible()
        expect(p.locator('#atlasGrid a')).to_have_count(6)
        assert all(p.locator('#atlasGrid small').all_inner_texts())
        if os.getenv('SHOTS') and index<3:
            p.wait_for_timeout(700)
            p.screenshot(path=f'/tmp/direction-{index}.png')
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    p.click('#directionDetail a[href="#directions"]')
    p.fill('#atlasQuery','等比の拡大')
    p.click('#atlasGrid a[href="#study-267"]')
    p.click('#studyReading summary')
    expect(p.locator('#studyReading dl')).to_contain_text('等比の拡大')
    p.click('#studyContext a[href="#study-268"]')
    expect(p.locator('#jp')).to_have_text('ドリーイン')
    p.click('.atlasBack')
    p.fill('#atlasQuery','時間の痕跡')
    p.click('#directionMatches a[href="#direction-temporal-echoes"]')
    p.click('#directionDetail a[href="#compare-trace"]')
    p.click('.cp-options button:nth-child(2)')
    p.click('.cp-edit')
    p.wait_for_selector('#stage canvas')
    p.click('#saveRecipe')
    expect(p.locator('#recipeStatus')).to_contain_text('保存しました')
    p.click('#once')
    p.click('#saveRecipe')
    p.click('#saveRecipe')
    p.click('.studyButtons a')
    expect(p.locator('.savedStudy')).to_have_count(2)
    p.reload()
    p.wait_for_selector('.savedStudy')
    expect(p.locator('.savedStudy')).to_have_count(2)
    p.locator('.savedStudy a').first.click()
    expect(p.locator('#origin')).to_have_text('途中で停止')
    expect(p.locator('#scrub')).to_have_value('131')
    p.click('.studyButtons a')
    p.locator('.savedStudy button').first.click()
    expect(p.locator('.savedStudy')).to_have_count(1)
    p.click('[data-view=all]')
    for width in (320,390,768):
        p.set_viewport_size({'width':width,'height':850})
        for path in ('#home','#direction-microcosmos','#comparisons','#browse','#study-1753'):
            p.goto(base+path)
            p.wait_for_timeout(220)
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(width,path)
            if width==390 and os.getenv('SHOTS'):
                p.screenshot(path='/tmp/fa-mobile-'+path[1:]+'.png')
    assert not errors,errors
    print('OK 12 directions, 72 notes, search, local saves, responsive layout')
    browser.close()
