"""Compare full-size RGBA buffers across comparison, editing, back and deep links.

CHROME_PATH=/path/to/chromium python tests/comparisons.py [http://localhost:8000/]
Without a URL, test the standalone build created with npm run build.
"""
from base64 import b64decode
from io import BytesIO
import os
from pathlib import Path
import re
import sys

from PIL import Image
from playwright.sync_api import expect, sync_playwright

BASE = sys.argv[1].split('#')[0] if len(sys.argv) > 1 else Path('dist/FormAtlas.html').resolve().as_uri()
CASES = {
    'port': ('#compare-port', [267, 268, 269], '夕暮れ', 78),
    'trace': ('#compare-trace?value=36&trace=stop', [109, 111, 119], '潮', 36),
    'flow': ('#compare-flow', [1753, 1754], '氷河', 68),
}


def pixels(canvas):
    # Decode lossless PNG to compare every pixel independently of CSS size or encoder metadata.
    encoded = canvas.evaluate("c => c.toDataURL('image/png').split(',')[1]")
    with Image.open(BytesIO(b64decode(encoded))) as image:
        assert image.size == (900, 540), image.size
        assert image.convert('RGB').getcolors(maxcolors=8) is None, 'empty or nearly empty canvas'
        return image.convert('RGBA').tobytes()


def settle(page):
    # Slider changes are coalesced with requestAnimationFrame.
    page.evaluate('() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true))))')


def editor(page, n):
    expect(page.locator('#atlasStudio')).to_be_visible()
    expect(page.locator('#index')).to_have_text(re.compile(rf'STUDY\s+0*{n}\s*/'))
    settle(page)


def selected(page, n):
    picked = page.locator('#atlasCompare figure[data-selected="true"]')
    expect(picked).to_have_count(1)
    expect(picked).to_have_id(f'cpFig{n}')
    expect(picked).to_be_visible()
    expect(picked.locator('.cp-select')).to_have_attribute('aria-pressed', 'true')
    expect(page.locator('#cpShareInfo')).to_contain_text(f'#{n}')


def compare(page, key):
    fragment, numbers, palette, initial = CASES[key]
    page.goto(BASE + fragment)
    images = page.locator('#atlasCompare figure canvas')
    expect(images).to_have_count(len(numbers))
    expect(images.first).to_be_visible()
    slider = page.locator('#cpRange')
    expect(slider).to_have_value(str(initial))
    conditions = page.locator('#atlasCompare .cp-conditions')
    expect(conditions).to_contain_text('固定')
    expect(conditions).to_contain_text(palette)
    box = conditions.bounding_box()
    assert box['y'] + box['height'] <= slider.bounding_box()['y'], 'conditions below controls'
    if key == 'flow':
        expect(conditions).to_contain_text('係数')
        expect(page.locator('#atlasCompare .cp-intro')).to_contain_text('同じ図で 0 と 68')
    selected(page, 119 if key == 'trace' else numbers[0])
    options = page.locator('#atlasCompare .cp-options button')
    if key == 'trace':
        expect(options.nth(1)).to_have_attribute('aria-pressed', 'true')
        expect(page.locator('.cp-reading')).to_contain_text('四角')
    before = [pixels(c) for c in images.all()]
    assert len(set(before)) == len(numbers), key

    # Compare stops and repeated visits, or compare each scene to its zero setting.
    options.nth(2 if key == 'trace' else 0).click()
    settle(page)
    for i, n in enumerate(numbers):
        assert pixels(images.nth(i)) != before[i], ('control had no effect', n)
    if key == 'trace':
        assert 'trace=repeat' in page.url
        expect(page.locator('.cp-reading')).to_contain_text('斜線')
        options.first.click()
        settle(page)
        assert pixels(images.last) != before[-1], 'example trajectory equals stop'
    options.nth(1).click()
    settle(page)
    for i, n in enumerate(numbers):
        assert pixels(images.nth(i)) == before[i], ('preset restore', n)

    # Carry non-default values, including cursor and frame, through every entry point.
    slider.press('ArrowRight')
    value = initial + 1
    expect(slider).to_have_value(str(value))
    settle(page)
    page.locator('#atlasCompare .cp-select').nth(1).click()
    selected(page, numbers[1])
    shared = page.url
    assert f'#compare-{key}?value={value}' in shared, shared
    assert f'&study={numbers[1]}' in shared, shared
    if key == 'trace':
        assert 'trace=stop' in shared
    expected = [pixels(c) for c in images.all()]
    for i, n in enumerate(numbers):
        page.locator('#atlasCompare .cp-edit').nth(i).click()
        editor(page, n)
        assert f'#study-{n}?' in page.url, page.url
        expect(page.locator('#paletteName')).to_have_text(palette)
        assert pixels(page.locator('#stage canvas')) == expected[i], ('editing', n)
        page.go_back()
        expect(images.first).to_be_visible()
        selected(page, n)
        expect(slider).to_have_value(str(value))
        assert pixels(images.nth(i)) == expected[i], ('back', n)

    # A fresh document must not depend on comparison closures or prior editor state.
    page.goto(shared)
    page.reload()
    selected(page, numbers[1])
    expect(slider).to_have_value(str(value))
    assert [pixels(c) for c in images.all()] == expected, ('comparison link', key)
    page.locator('#atlasCompare .cp-edit').last.click()
    editor(page, numbers[-1])
    saved = page.url
    page.reload()
    editor(page, numbers[-1])
    assert pixels(page.locator('#stage canvas')) == expected[-1], ('recipe link', key)

    # A palette lock follows ordinary study links. An explicit recipe takes precedence.
    page.click('#paletteDisclosure summary')
    page.check('#paletteLock')
    page.locator('#colors button').nth(3).click()
    page.goto(BASE + '#study-267')
    editor(page, 267)
    expect(page.locator('#paletteName')).to_have_text('森')
    page.goto(saved)
    editor(page, numbers[-1])
    expect(page.locator('#paletteName')).to_have_text(palette)
    assert pixels(page.locator('#stage canvas')) == expected[-1], ('recipe overrides lock', key)
    print('OK', key, numbers)


def exposure(page):
    page.goto(BASE + '#compare-exposure')
    slides = page.locator('.cp-exposure input')
    images = page.locator('.cp-exposure canvas')
    expect(slides.first).to_have_value('36')
    expect(slides.last).to_have_value('154')
    before = [pixels(c) for c in images.all()]
    assert len(before) == 2 and before[0] != before[1]
    slides.first.press('ArrowRight')
    settle(page)
    changed = pixels(images.first)
    assert changed != before[0] and before[1] == pixels(images.last)
    assert page.url.endswith('#compare-exposure?a=37&b=154')
    page.reload()
    expect(slides.first).to_have_value('37')
    assert pixels(images.first) == changed
    page.locator('.cp-exposure .cp-edit').first.click()
    editor(page, 505)
    assert pixels(page.locator('#stage canvas')) == changed
    page.go_back()
    page.locator('.cp-reset').click()
    settle(page)
    assert [pixels(c) for c in images.all()] == before
    print('OK exposure', 505)


def mobile(page):
    # Capture exactly what the button copies without using the OS clipboard.
    page.add_init_script("""Object.defineProperty(navigator, 'clipboard', {
        value: {writeText: async link => {window.copied = link}}
    })""")
    page.reload()
    for width in (390, 320):
        page.set_viewport_size({'width': width, 'height': 844})
        for key, (fragment, numbers, _, initial) in CASES.items():
            # Explicit links must not inherit a previous view, selection or stroke.
            fragment = fragment.split('?')[0] + f'?value={initial}'
            if key == 'trace':
                fragment += '&trace=stop'
            page.goto(BASE + fragment)
            expect(page.locator(f'#atlasCompare .cp-links a[href="#compare-{key}"]')).to_have_attribute('aria-current', 'page')
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (width, key)
            images = page.locator('#atlasCompare figure canvas')
            switches = page.locator('#atlasCompare .cp-switch button')
            slider = page.locator('#cpRange')
            single = page.locator('[data-view-mode="single"]')
            stacked = page.locator('[data-view-mode="list"]')
            expect(single).to_have_attribute('aria-pressed', 'true')
            expect(switches).to_have_count(len(numbers))
            expect(page.locator('#atlasCompare .cp-edit')).to_have_count(len(numbers))
            expect(page.locator('#atlasCompare .cp-edit:visible')).to_have_count(1)
            slider.press('ArrowLeft')
            value = str(initial - 1)
            settle(page)
            initial_box = page.locator('#atlasCompare figure canvas:visible').bounding_box()
            for i, n in enumerate(numbers):
                switches.nth(i).click()
                selected(page, n)
                expect(switches.nth(i)).to_have_attribute('aria-pressed', 'true')
                expect(slider).to_have_value(value)
                if key == 'trace':
                    expect(page.locator('.cp-options button').nth(1)).to_have_attribute('aria-pressed', 'true')
                    assert 'trace=stop' in page.url
                expect(page.locator('#atlasCompare figure canvas:visible')).to_have_count(1)
                assert images.nth(i).bounding_box() == initial_box, ('canvas moved', width, key, n)
            # Editing and returning keeps the selected technique and every shared setting.
            shared = page.url
            expected = pixels(images.last)
            page.locator('#atlasCompare .cp-edit:visible').click()
            editor(page, numbers[-1])
            assert pixels(page.locator('#stage canvas')) == expected
            page.go_back()
            selected(page, numbers[-1])
            expect(slider).to_have_value(value)
            expect(page).to_have_url(shared)
            assert pixels(images.last) == expected
            # Switching the layout should preserve the exact figures and selection.
            stacked.click()
            expect(stacked).to_have_attribute('aria-pressed', 'true')
            expect(page.locator('#atlasCompare figure canvas:visible')).to_have_count(len(numbers))
            assert images.first.bounding_box()['y'] < images.last.bounding_box()['y']
            assert pixels(images.last) == expected
            page.locator('#atlasCompare .cp-select').first.click()
            selected(page, numbers[0])
            page.locator('.cp-copy').click()
            copied = page.evaluate('window.copied')
            assert copied == page.url and f'study={numbers[0]}&view=list' in copied, copied
            page.reload()
            selected(page, numbers[0])
            expect(stacked).to_have_attribute('aria-pressed', 'true')
            expect(slider).to_have_value(value)
            single.click()
            expect(images.first).to_be_visible()
            expect(images.last).to_be_hidden()
            assert 'view=list' not in page.url
        page.click('#atlasCompare .cp-links a[href="#compare-exposure"]')
        views = page.locator('.cp-exposure canvas')
        expect(views).to_have_count(2)
        assert views.first.bounding_box()['y'] < views.last.bounding_box()['y']
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        print('OK mobile', width)


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROME_PATH'), args=['--disable-gpu'])
    errors = []
    page = browser.new_page(viewport={'width': 1360, 'height': 960})
    page.on('pageerror', lambda error: errors.append(str(error)))
    try:
        for key in CASES:
            compare(page, key)
        exposure(page)
        mobile(page)
        assert not errors, errors
    finally:
        browser.close()
