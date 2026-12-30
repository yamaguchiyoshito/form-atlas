"""Run against a local static server or file URI. Requires Playwright Chromium."""
import os,sys
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME_PATH'),args=['--disable-gpu'])
    page=browser.new_page()
    errors=[]
    def fail(err):
        print(str(err)[:140],err.stack[:210],flush=True)
        errors.append(str(err))
    page.on('pageerror',fail)
    page.goto((sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8000/')+'#lab')
    page.wait_for_selector('#list button.active',timeout=20000)
    count=page.locator('#list button').count()
    assert count==int(page.locator('#total').inner_text())>=456
    for i in range(count):
        page.locator('#list button').nth(i).evaluate('e=>e.click()')
        assert int(page.locator('#index').inner_text().split()[1])==i+1
        if i%12==11:print(i+1,flush=True)
    assert not errors, errors[:5]
