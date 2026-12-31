"""A direction's look stays on the plate, six examples, links and saved variants."""
from pathlib import Path
import os
import sys
from urllib.parse import parse_qs
from playwright.sync_api import expect, sync_playwright

base = (sys.argv[1] if len(sys.argv) > 1 else Path('dist/FormAtlas.html').resolve().as_uri()).split('#')[0]
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROME_PATH'), args=['--disable-gpu'])
    for width in (1360, 390):
        page = browser.new_page(viewport={'width':width,'height':920}, reduced_motion='reduce')
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(base + '#direction-temporal-echoes')
        plate = page.locator('#directionDetail .atlasPlate canvas')
        cover = page.locator('#directionDetail .plateAction')
        choices = page.locator('#directionTones button')
        cards = page.locator('#directionGroups .studyCard')
        expect(choices).to_have_count(4)
        expect(choices.first).to_have_attribute('aria-pressed','true')
        expect(cards).to_have_count(6)
        assert all('tone=' not in href for href in cards.evaluate_all('els=>els.map(a=>a.hash)'))
        page.click('#directionDetail button[aria-label="再生"]')
        page.wait_for_function("document.querySelector('#directionDetail button[aria-pressed=true]')?.getAttribute('aria-label')==='一時停止'")
        page.click('#directionDetail button[aria-label="一時停止"]')
        image = plate.evaluate('c=>c.toDataURL()')
        before = cover.get_attribute('href')
        assert '&f=' in before, before
        page.click('#directionTones [data-recommended]')
        assert plate.evaluate('c=>c.toDataURL()') != image
        assert page.url.endswith('?look=dark')
        if os.getenv('SHOTS'):
            page.screenshot(path=f'/tmp/directionTone{width}.png')
        for i,key in enumerate(('light','dark','accent')):
            choices.nth(i+1).click()
            expect(choices.nth(i+1)).to_have_attribute('aria-pressed','true')
            assert page.url.endswith('?look='+key)
            for hash_value in cards.evaluate_all('els=>els.map(a=>a.hash)')+[cover.get_attribute('href')]:
                assert parse_qs(hash_value.split('?')[1])['tone'][0].startswith(f'{i}.')
            assert cover.get_attribute('href').split('&tone=')[0] == before
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        choices.first.click()
        assert cover.get_attribute('href')==before
        assert plate.evaluate('c=>c.toDataURL()')==image
        choices.nth(1).click()
        image = plate.evaluate('c=>c.toDataURL()')
        direction_url = page.url
        page.click('#directionDetail [aria-haspopup="dialog"]')
        expect(page.locator('#directionTones')).to_be_hidden()
        page.keyboard.press('Escape')
        cover.click()
        expect(page.locator('#toneLooks button').first).to_have_attribute('aria-pressed','true')
        assert page.locator('#stage canvas').evaluate('c=>c.toDataURL()')==image
        page.click('#quickSave')
        expect(page.locator('#quickStatus')).to_contain_text('保存しました')
        page.locator('#toneWells input').first.fill('#bbccdd')
        page.locator('#toneSat').press('ArrowLeft')
        page.click('#quickSave')
        expect(page.locator('#quickStatus')).to_contain_text('保存しました')
        page.click('.atlasBack')
        expect(choices.nth(1)).to_have_attribute('aria-pressed','true')
        assert page.url==direction_url
        assert plate.evaluate('c=>c.toDataURL()')==image
        cards.nth(4).click()
        expect(page.locator('#toneLooks button').first).to_have_attribute('aria-pressed','true')
        page.click('.atlasBack')
        expect(cards.nth(4)).to_be_in_viewport()
        assert page.url==direction_url
        page.click('#directionDetail .dir-gallery')
        gallery_cards=page.locator('#visualGrid .vg-edit')
        expect(gallery_cards).to_have_count(6)
        expect(page.locator('#visualLook')).to_have_value('light')
        assert all('tone=0.' in link for link in gallery_cards.evaluate_all('els=>els.map(a=>a.hash)'))
        page.select_option('#visualLook','accent')
        expect(page.locator('#visualGrid .vg-ready')).not_to_have_count(0)
        assert 'look=accent' in page.url
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        gallery_cards.first.click()
        expect(page.locator('#toneLooks button').nth(2)).to_have_attribute('aria-pressed','true')
        page.click('.atlasBack')
        expect(page.locator('#visualLook')).to_have_value('accent')
        page.select_option('#visualLook','')
        expect(page.locator('#visualFilters [data-facet=color]')).to_be_visible()
        assert 'look=' not in page.url
        assert all('tone=' not in link for link in gallery_cards.evaluate_all('els=>els.map(a=>a.hash)'))
        page.click('#visualBack')
        expect(choices.nth(1)).to_have_attribute('aria-pressed','true')
        page.goto(base+'#saved')
        expect(page.locator('.savedStudy .sv-tone')).to_have_count(2)
        page.fill('#savedQuery','#bbccdd')
        expect(page.locator('.savedStudy')).to_have_count(1)
        page.fill('#savedQuery','')
        for box in page.locator('.sv-pick').all():
            box.check()
        page.click('#savedCompare')
        diff=page.locator('#savedDiffTable')
        expect(diff).to_contain_text('色・地色')
        expect(diff).to_contain_text('#BBCCDD')
        expect(diff).to_contain_text('トーン・彩度')
        assert page.locator('#savedPair').evaluate('el=>el.scrollWidth<=el.clientWidth')
        if os.getenv('SHOTS'):
            page.screenshot(path=f'/tmp/pairTone{width}.png')
        page.keyboard.press('Escape')
        page.locator('.savedStudy a').first.click()
        expect(page.locator('#toneWells input').first).to_have_value('#bbccdd')
        expect(page.locator('#toneSat')).to_have_value('99')
        assert not errors,errors
        print('OK tone directions, edit, save, compare, restore',width)
        page.close()
    browser.close()
