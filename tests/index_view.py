"""The index should reuse one preview and keep settings and list position on return."""
from pathlib import Path
import os
import sys
from playwright.sync_api import expect, sync_playwright

url = sys.argv[1] if len(sys.argv) > 1 else Path('dist/FormAtlas.html').resolve().as_uri()
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROME_PATH'), args=['--disable-gpu'])
    errors = []
    for width in (1360, 390):
        page = browser.new_page(viewport={'width': width, 'height': 900}, reduced_motion='reduce')
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(url + '#browse')
        canvas = page.locator('#indexPreview canvas')
        rows = page.locator('#indexRows .ix-select')
        title = page.locator('.ix-title')
        slider = page.locator('#indexRange')
        expect(rows).to_have_count(24)
        expect(page.locator('#atlasGrid canvas')).to_have_count(1)
        expect(canvas).to_be_visible()
        expect(title).to_contain_text('長時間露光の彫刻')
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        rows.nth(1).click()
        expect(title).to_contain_text('放散虫の透かし殻')
        rows.nth(1).press('ArrowUp')
        expect(rows.first).to_be_focused()
        expect(title).to_contain_text('長時間露光の彫刻')
        page.wait_for_function("""() => {
          const c=document.querySelector('#indexPreview canvas');
          return c.getContext('2d').getImageData(0,0,c.width,c.height).data.some(x=>x>100);
        }""")
        player = page.locator('.ix-play')
        player.click()
        before = canvas.evaluate('c => c.toDataURL()')
        page.wait_for_function("before => document.querySelector('#indexPreview canvas').toDataURL() !== before", arg=before)
        player.click()
        expect(player).to_have_attribute('aria-pressed', 'false')
        slider.press('ArrowRight')
        expect(slider).to_have_value('155')
        page.click('#indexEdit')
        expect(page.locator('#atlasStudio')).to_be_visible()
        assert '#study-505?v=155' in page.url
        page.click('.atlasBack')
        expect(slider).to_have_value('155')
        page.click('[data-view=all]')
        page.click('#atlasMore')
        expect(rows).to_have_count(48)
        expect(rows.nth(24)).to_have_attribute('aria-pressed', 'true')
        page.locator('#indexRows .studyCard').nth(37).click()
        page.click('.atlasBack')
        expect(rows.nth(37)).to_be_in_viewport()
        expect(rows.nth(37)).to_have_attribute('aria-pressed', 'true')
        expect(page.locator('#atlasGrid canvas')).to_have_count(1)
        page.click('.ix-hints summary')
        page.locator('#atlasHints button').first.click()
        expect(rows).to_have_count(6)
        expect(page.locator('#comparisonMatches a')).to_have_count(1)
        expect(page.locator('#directionMatches a')).to_have_count(1)
        page.close()
        print('OK index', width)
    assert not errors, errors
    browser.close()
