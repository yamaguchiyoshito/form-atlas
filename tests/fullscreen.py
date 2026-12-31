"""Test native fullscreen, viewport fallback and preservation of the drawing."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os,sys
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROME_PATH'),args=['--disable-gpu'])
    for fallback in (False,True):
        p=browser.new_page(viewport={'width':390,'height':844} if fallback else {'width':1360,'height':768})
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        if fallback:p.add_init_script('Element.prototype.requestFullscreen=undefined')
        p.goto((sys.argv[1] if len(sys.argv)>1 else Path('dist/FormAtlas.html').resolve().as_uri())+'#lab')
        p.wait_for_selector('#list button.active')
        p.click('#play')
        button=p.locator('#fullView')
        canvas=p.locator('#stage canvas')
        before=canvas.evaluate('c=>c.toDataURL()')
        for exit_method in ['Escape','button']:
            assert button.text_content()=='' and button.get_attribute('aria-label')=='全画面'
            assert button.locator('.expand').is_visible() and not button.locator('.shrink').is_visible()
            button.click()
            p.wait_for_selector('#stage.expanded',timeout=4000)
            assert button.text_content()=='' and button.get_attribute('aria-label')=='全画面を終了'
            assert button.locator('.shrink').is_visible() and not button.locator('.expand').is_visible()
            assert p.evaluate('!!document.fullscreenElement')!=fallback
            label=p.locator('#darkroomLabel')
            assert label.is_visible() and p.inner_text('#jp') in label.inner_text()
            w,h=p.evaluate('[innerWidth,innerHeight]')
            box=canvas.bounding_box()
            print(fallback,exit_method,w,h,box)
            assert abs(box['width']-min(w,h*5/3))<1
            assert abs(box['height']-box['width']*.6)<1
            assert abs(box['x']*2+box['width']-w)<1 and abs(box['y']*2+box['height']-h)<1
            # Even a keyboard-focused button must disappear in screenshots.
            p.keyboard.press('Tab')
            p.wait_for_function("getComputedStyle(document.querySelector('#fullView')).opacity==='0'",timeout=3500)
            p.wait_for_function("getComputedStyle(document.querySelector('#darkroomBar')).opacity==='0'",timeout=1200)
            assert canvas.evaluate("c=>getComputedStyle(c).cursor")=='none'
            assert button.evaluate("b=>getComputedStyle(b).pointerEvents")=='none'
            if exit_method=='button':
                p.mouse.move(w/2,h/2)
                p.wait_for_function("getComputedStyle(document.querySelector('#fullView')).opacity==='1'",timeout=1200)
            if exit_method=='Escape':p.keyboard.press('Escape')
            else:button.click()
            p.wait_for_selector('#stage:not(.expanded)',timeout=4000)
            assert before==canvas.evaluate('c=>c.toDataURL()')
        # The comparison handle in study 85 follows the scaled canvas coordinates.
        p.locator('#list button').nth(84).evaluate('el=>el.click()')
        button.click()
        p.wait_for_selector('#stage.expanded')
        box=canvas.bounding_box()
        p.mouse.move(box['x']+box['width']*.2,box['y']+box['height']*.7)
        p.mouse.down()
        p.mouse.move(box['x']+box['width']*.75,box['y']+box['height']*.7)
        p.mouse.up()
        assert canvas.evaluate("""c=>{
          const d=c.getContext('2d').getImageData(671,110,9,1).data;
          return [0,4,8,12,16,20,24,28,32].some(k=>d[k]===255&&d[k+1]===255&&d[k+2]===255)
        }""")
        # Switching studies doesn't leave the stage. Mobile back navigation
        # must restore page scrolling even without a native fullscreen event.
        title=p.inner_text('#jp')
        p.keyboard.press('ArrowRight')
        assert title!=p.inner_text('#jp') and p.inner_text('#jp') in label.inner_text()
        if fallback:
            p.evaluate("location.hash='browse'")
            p.wait_for_function("!document.documentElement.classList.contains('viewOnly')",timeout=4000)
        else:
            p.keyboard.press('Escape')
        assert not errors,errors
        p.close()
