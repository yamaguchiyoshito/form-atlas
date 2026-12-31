"""Exercise saved recipes in the portable build or a running Form Atlas."""
import os
from pathlib import Path
import sys
from playwright.sync_api import expect, sync_playwright

base = (sys.argv[1] if len(sys.argv) > 1 else Path("dist/FormAtlas.html").resolve().as_uri()).split("#")[0]
storage = "form-atlas.saved.v1"


def study(palette, seed=42):
    return f"#study-269?v=17%2C85%2C68%2C78&c={palette}&s={seed}"


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROME_PATH"), args=["--disable-gpu"])
    p = browser.new_page(viewport={"width": 1360, "height": 900}, reduced_motion="reduce")
    errors = []
    p.on("pageerror", lambda error: errors.append(str(error)))
    p.goto(base + "#saved")
    grid = p.locator("#savedGrid")
    cards = grid.locator(".savedStudy")
    query = p.locator("#savedQuery")
    expect(query).to_be_hidden()
    expect(p.locator("#savedResult a")).to_have_attribute("href", "#browse")
    expect(p.locator("#savedResult")).to_contain_text("まだ設定がありません")
    # Recipes from the original saved list have no associated metadata.
    p.evaluate("([name,items])=>localStorage.setItem(name,JSON.stringify(items))",
               [storage, [study(1), study(3), "#study-99999?invalid"]])
    p.reload()
    expect(cards).to_have_count(2)
    expect(query).to_be_visible()
    query.fill("２６９")
    expect(cards).to_have_count(2)
    assert p.url.endswith("#saved")
    expect(p.locator("#savedResult")).to_contain_text("2案・違いは配色")
    for i, name in enumerate(("夕暮れ", "森")):
        expect(cards.nth(i)).to_contain_text(name)
        expect(cards.nth(i)).to_contain_text("進行度 78%")
        expect(cards.nth(i)).to_contain_text("保存日時の記録なし")
        cards.nth(i).locator(".sv-pick").check()
    p.click("#savedCompare")
    expect(p.locator("#savedPair")).to_be_visible()
    expect(p.locator("#savedDifference")).to_contain_text("配色")
    expect(p.locator("#savedDiffTable tr")).to_have_count(2)
    expect(p.locator("#savedPair canvas:visible")).to_have_count(2)
    for width in (320, 390, 560):
        p.set_viewport_size({"width": width, "height": 844})
        expect(p.locator("#savedPair canvas:visible")).to_have_count(1)
        p.locator("#savedPair .sv-pair-tabs button").nth(1).click()
        expect(p.locator("#savedPair .sv-current")).to_contain_text("森")
        assert p.locator("#savedPair").evaluate("el => el.scrollWidth <= el.clientWidth")
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
    p.locator("#savedPair .sv-current a").click()
    expect(p.locator("#savedPair")).to_be_hidden()
    expect(p.locator("#atlasStudio")).to_be_visible()
    p.click(".atlasBack")
    expect(query).to_have_value("２６９")
    expect(p.locator(".sv-pick:checked")).to_have_count(2)
    p.click("#savedCompare")
    p.keyboard.press("Escape")
    p.click("#savedUnpick")
    cards.first.locator(".sv-edit").click()
    p.fill("#savedName", "港の赤")
    p.fill("#savedFolder", "展示用")
    p.fill("#savedComment", "余白を残す <em>夕方</em>")
    p.click("#savedEdit .sv-primary")
    p.reload()
    expect(cards.first).to_contain_text("港の赤")
    expect(cards.first).to_contain_text("<em>夕方</em>")
    expect(cards.first.locator("em")).to_have_count(0)
    expect(cards.first.locator("a")).to_have_attribute("href", study(1))
    p.select_option("#savedCollection", label="展示用")
    expect(cards).to_have_count(1)
    query.fill("余白")
    expect(cards).to_have_count(1)
    query.fill("森")
    expect(cards).to_have_count(0)
    expect(p.locator("#savedBrowse")).to_have_attribute("href", "#browse?q=%E6%A3%AE")
    p.click("#savedClear")
    expect(cards).to_have_count(2)
    p.click("#savedSummary summary")
    expect(p.locator("#savedFacets")).to_contain_text("静かな奥行き")
    expect(p.locator("#savedFacets")).to_contain_text("主役の倍率を固定")
    p.locator("#savedFacets button").first.click()
    expect(cards).to_have_count(2)
    p.click("#savedClear")
    cards.last.locator(".sv-all summary").click()
    cards.last.locator(".sv-remove").click()
    p.click("#savedRemoveConfirm")
    expect(cards).to_have_count(1)
    assert p.evaluate("name=>JSON.parse(localStorage.getItem(name))", storage) == [study(1)]
    # The saved page and editor must not clear a deep result when navigating back.
    records = [study(3, n + 1) for n in range(27)]
    p.evaluate("([name,items])=>localStorage.setItem(name,JSON.stringify(items))", [storage, records])
    p.reload()
    query.fill("269 森")
    expect(cards).to_have_count(24)
    p.click("#savedMore")
    expect(cards).to_have_count(27)
    item = cards.nth(25).locator("a")
    expect(item).to_have_attribute("data-restore-key", records[25])
    item.click()
    expect(p.locator("#atlasStudio")).to_be_visible()
    p.go_back()
    expect(query).to_have_value("269 森")
    expect(cards).to_have_count(27)
    expect(item).to_be_in_viewport()
    assert not errors, errors
    print("OK saved variants, local annotations, collection, comparison, statistics, search and return")
    browser.close()
