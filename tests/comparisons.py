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


def compare(page, key):
    fragment, numbers, palette, initial = CASES[key]
    page.goto(BASE + fragment)
    images = page.locator('#atlasCompare figure canvas')
    expect(images).to_have_count(len(numbers))
    expect(images.first).to_be_visible()
    slider = page.locator('#cpRange')
    expect(slider).to_have_value(str(initial))
    options = page.locator('#atlasCompare .cp-options button')
    if key == 'trace':
        expect(options.nth(1)).to_have_attribute('aria-pressed', 'true')
    before = [pixels(c) for c in images.all()]
    assert len(set(before)) == len(numbers), key

    # Compare stops and repeated visits, or compare each scene to its zero setting.
    options.nth(2 if key == 'trace' else 0).click()
    settle(page)
    for i, n in enumerate(numbers):
        assert pixels(images.nth(i)) != before[i], ('control had no effect', n)
    if key == 'trace':
        assert 'trace=repeat' in page.url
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
    shared = page.url
    assert f'#compare-{key}?value={value}' in shared, shared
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
        expect(slider).to_have_value(str(value))
        assert pixels(images.nth(i)) == expected[i], ('back', n)

    # A fresh document must not depend on comparison closures or prior editor state.
    page.goto(shared)
    page.reload()
    expect(slider).to_have_value(str(value))
    assert [pixels(c) for c in images.all()] == expected, ('comparison link', key)
    page.locator('#atlasCompare .cp-edit').last.click()
    editor(page, numbers[-1])
    saved = page.url
    page.reload()
    editor(page, numbers[-1])
    assert pixels(page.locator('#stage canvas')) == expected[-1], ('recipe link', key)

    # A palette lock follows ordinary study links. An explicit recipe takes precedence.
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


def mobile(page):
    for width in (390, 320):
        page.set_viewport_size({'width': width, 'height': 844})
        for key, (fragment, numbers, _, _) in CASES.items():
            page.goto(BASE + fragment)
            expect(page.locator(f'#atlasCompare .cp-links a[href="#compare-{key}"]')).to_have_attribute('aria-current', 'page')
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (width, key)
            images = page.locator('#atlasCompare figure canvas')
            assert images.first.bounding_box()['y'] < images.last.bounding_box()['y']
            expect(page.locator('#atlasCompare .cp-edit')).to_have_count(len(numbers))
        print('OK mobile', width)


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROME_PATH'), args=['--disable-gpu'])
    errors = []
    page = browser.new_page(viewport={'width': 1360, 'height': 960})
    page.on('pageerror', lambda error: errors.append(str(error)))
    try:
        for key in CASES:
            compare(page, key)
        mobile(page)
        assert not errors, errors
    finally:
        browser.close()
