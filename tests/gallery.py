"""Visual Gallery regression tests. Pass a server URL or build the portable HTML first."""
import os
from pathlib import Path
import sys
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import expect, sync_playwright


base = (sys.argv[1] if len(sys.argv) > 1 else Path("dist/FormAtlas.html").resolve().as_uri()).split("#")[0]


def param(page, key):
    return parse_qs(urlsplit(page.url).fragment.partition("?")[2]).get(key, [None])[0]


def columns(page, n):
    expect(page.locator("#visualCount")).to_have_text(f"{n}列")
    assert page.locator("#visualGrid").evaluate(
        "g => getComputedStyle(g).gridTemplateColumns.split(' ').length"
    ) == n


def fits(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (page.url, page.viewport_size)


def full_screen(page, fallback=False):
    full = page.locator("#visualFull")
    full.click()
    expect(full).to_have_attribute("aria-pressed", "true")
    if not fallback:
        page.wait_for_function("document.fullscreenElement === document.getElementById('atlasGallery')")
    expect(page.locator("body.viewing-art")).to_have_count(1)
    page.keyboard.press("Escape")
    expect(full).to_have_attribute("aria-pressed", "false")
    expect(page.locator("body.viewing-art")).to_have_count(0)
    page.wait_for_function("!document.fullscreenElement")


def check_desktop(p):
    p.goto(base)
    p.click('#exploreNav a[href="#gallery"]')
    total = p.locator("#visualTotal")
    count = p.locator("#list button").count()
    assert count >= 1776
    expect(total).to_have_text(f"{count:,} 点")
    tiles = p.locator("#visualGrid .vg-tile")
    expect(tiles).to_have_count(36)
    columns(p, 3)
    first = tiles.first
    expect(first.locator(".vg-edit")).to_have_attribute("href", "#study-505")
    expect(tiles.nth(1).locator(".vg-edit")).to_have_attribute("href", "#study-817")
    expect(tiles.nth(2).locator(".vg-edit")).to_have_attribute("href", "#study-680")
    expect(p.locator("#visualGrid .vg-ready").first).to_be_visible()
    first.hover()
    expect(first.locator(".vg-play")).to_have_attribute("aria-pressed", "true")
    # An active button must actually change the image, not just its icon.
    image = first.locator("canvas")
    initial = image.evaluate("c => c.toDataURL()")
    p.wait_for_function("before => document.querySelector('#visualGrid canvas').toDataURL() !== before", arg=initial)
    tiles.nth(1).hover()
    expect(tiles.nth(1).locator(".vg-play")).to_have_attribute("aria-pressed", "true")
    expect(p.locator(".vg-running")).to_have_count(1)
    p.mouse.move(0, 0)
    expect(p.locator(".vg-running")).to_have_count(0)
    full_screen(p)
    p.click("#visualMoreCols")
    columns(p, 4)
    assert param(p, "cols") == "4"
    p.click("#visualLess")
    columns(p, 3)
    print("OK gallery layout, actual preview frames, native fullscreen and Escape")

    facets = p.locator("#visualFilters select")
    expect(facets).to_have_count(5)
    for select in facets.all():
        select.select_option(index=1)
        assert param(p, select.get_attribute("data-facet")) == "1"
        matches = int(total.inner_text().split()[0].replace(",", ""))
        assert 0 < matches < count
        expect(tiles).to_have_count(min(36, matches))
        p.click("#visualClear")
        expect(select).to_have_value("")
        expect(first.locator(".vg-edit")).to_have_attribute("href", "#study-505")
    p.click("#visualShuffle")
    assert int(param(p, "mix")) > 0
    shuffled = first.locator(".vg-edit").get_attribute("href")
    p.reload()
    expect(first.locator(".vg-edit")).to_have_attribute("href", shuffled)

    p.goto(base + "#direction-silent-depth")
    p.click("#directionDetail .dir-gallery")
    expect(tiles).to_have_count(6)
    expect(p.locator("#visualScope")).to_contain_text("静かな奥行き")
    # Seven color categories for six examples guarantees an empty category.
    colors = p.locator('select[data-facet="color"]')
    for idx in range(1, colors.locator("option").count()):
        colors.select_option(index=idx)
        if not tiles.count():
            break
    expect(p.locator("#visualNone")).to_be_visible()
    expect(total).to_have_text("0 点")
    p.click("#visualReset")
    expect(total).to_have_text(f"{count:,} 点")
    expect(colors).to_have_value("")
    expect(p.locator("#visualScope")).to_be_hidden()
    expect(p.locator("#visualShuffle")).to_be_visible()
    print("OK facets, reproducible shuffle, scoped view, empty result and reset")

    # Scrolling near the sentinel must add another page without a button click.
    tiles.last.scroll_into_view_if_needed()
    expect(tiles.nth(71)).to_be_attached()
    deep = tiles.nth(42).locator(".vg-edit")
    link = deep.get_attribute("href")
    deep.click()
    expect(p.locator("#atlasStudio")).to_be_visible()
    p.go_back()
    expect(deep).to_have_attribute("href", link)
    expect(deep).to_be_in_viewport()
    expect(tiles.nth(71)).to_be_attached()
    first.locator(".vg-related").click()
    expect(p.locator("#visualName")).to_have_text("長時間露光の彫刻")
    expect(p.locator("#visualDirection")).to_have_attribute("href", "#direction-temporal-echoes")
    axes = p.locator("#visualAxes button")
    expect(axes).to_have_count(6)
    for key in ("form", "movement", "rule", "single", "opposite", "feel"):
        b = p.locator(f'#visualAxes [data-axis="{key}"]')
        b.click()
        expect(b).to_have_attribute("aria-pressed", "true")
        assert param(p, "from") == "505" and param(p, "by") == key
        expect(p.locator('#visualGrid a[href="#study-505"]')).to_have_count(0)
        reason = first.locator("small")
        expect(reason).to_be_visible()
        assert reason.inner_text().strip()
        if key == "single":
            expect(reason).to_contain_text("→")
    p.select_option('select[data-facet="motion"]', "1")
    p.click("#visualLess")
    columns(p, 2)
    previous = p.url
    edit = tiles.nth(4).locator(".vg-edit")
    study = edit.get_attribute("href")
    edit.click()
    assert p.url.endswith(study)
    expect(p.locator(".atlasBack")).to_contain_text("ギャラリー")
    p.click(".atlasBack")
    expect(edit).to_be_in_viewport()
    assert p.url == previous
    expect(edit).to_have_attribute("href", study)
    expect(p.locator('select[data-facet="motion"]')).to_have_value("1")
    expect(p.locator('[data-axis="feel"]')).to_have_attribute("aria-pressed", "true")
    columns(p, 2)
    p.click("#visualBack")
    expect(p.locator("#visualHeader")).to_be_visible()
    columns(p, 3)
    fits(p)
    print("OK infinite scroll, six relationships, editing, selection and back navigation")


def check_mobile(p):
    p.add_init_script("Element.prototype.requestFullscreen = undefined")
    p.goto(base + "#home")
    p.tap("#navToggle")
    p.tap('#exploreNav a[href="#gallery"]')
    columns(p, 2)
    tile = p.locator("#visualGrid .vg-tile").first
    expect(p.locator("#visualGrid .vg-ready").first).to_be_visible()
    preview = tile.locator(".vg-play")
    preview.tap()
    expect(preview).to_have_attribute("aria-pressed", "true")
    preview.tap()
    expect(preview).to_have_attribute("aria-pressed", "false")
    full_screen(p, fallback=True)
    p.tap("#visualMoreCols")
    columns(p, 3)
    expect(p.locator("#visualMoreCols")).to_be_disabled()
    fits(p)
    p.tap("#visualLess")
    tile.locator(".vg-related").tap()
    expect(p.locator("#visualAnchor")).to_be_visible()
    for width in (390, 320, 560, 768):
        p.set_viewport_size({"width": width, "height": 844})
        fits(p)
        for control in p.locator("#visualTotal,#visualFilters select").all():
            box=control.bounding_box()
            assert box and box["x"]>=0 and box["x"]+box["width"]<=width+0.5,box
        p.tap('#visualAxes [data-axis="single"]')
        fits(p)
    print("OK touch preview, viewport fullscreen fallback and responsive related gallery")


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROME_PATH"), args=["--disable-gpu"])
    errors = []
    for check, width, touch in [(check_desktop, 1360, False), (check_mobile, 390, True)]:
        page = browser.new_page(viewport={"width": width, "height": 844}, has_touch=touch,
                                reduced_motion="reduce" if touch else "no-preference")
        page.set_default_timeout(15000)
        page.on("pageerror", lambda error: errors.append(str(error)))
        check(page)
        page.close()
    assert not errors, errors
    browser.close()
