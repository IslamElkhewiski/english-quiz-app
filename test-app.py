#!/usr/bin/env python3
"""Automatic check: opens the app in a real browser, presses every button on every screen
(phone and computer size) and reports errors. Run before uploading:  python3 test-app.py
Needs:  pip install playwright  &&  playwright install chromium
ElevenLabs is faked, so no credit is used. It reports problems; it does not change any file."""
import subprocess, sys, time, os, random, functools, threading, http.server
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.abspath(__file__))
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = 'http://127.0.0.1:%d/' % srv.server_address[1]
FAKE_VOICES = '{"voices":[{"voice_id":"v","name":"Test","labels":{"gender":"female"}},{"voice_id":"w","name":"Two","labels":{"gender":"male"}}]}'
# buttons that reload the page or leave it are tested separately
SKIP = '#refreshBtn,#oops'
SCREENS = {'home': 'home()', 'guide': 'showGuide()', 'voice': 'showVoiceSetup()', 'review': 'reviewSelect()'}
for m in ('Fill blanks', 'Dictation', 'Words', 'Browse', 'Original'):
    SCREENS[m] = "home();cfg.mode='%s';sentences=withMeta(LIBRARY[0]);baseLabel=LIBRARY[0].name;rounds=[];startQuiz(sentences.map(s=>({s,forced:[]})),baseLabel)" % m
SCREENS['result'] = SCREENS['Fill blanks'] + ";idx=quiz.length-1;answers=[];result()"
SCREENS['dialogue'] = "home();document.querySelector('#dlg')?.remove();[...document.querySelectorAll('.top-actions button')].find(b=>b.textContent.includes('Dialogue')).click()"
problems, clicks = [], 0

def check(page, where, errors):
    wide = page.evaluate('document.documentElement.scrollWidth - innerWidth')
    if wide > 1: errors.append('page is %dpx too wide' % wide)
    for e in errors: problems.append(where + ': ' + e)
    errors.clear()

with sync_playwright() as p:
    browser = p.chromium.launch()
    devices = [('phone', (390, 844), True), ('computer', (1280, 800), False)]
    for device, size, touch in [d for d in devices if len(sys.argv) < 2 or d[0] in sys.argv]:
        for key in [k for k in ('', 'k') if 'nokey' not in sys.argv or not k]:   # without and with an ElevenLabs key
            ctx = browser.new_context(viewport={'width': size[0], 'height': size[1]}, has_touch=touch, service_workers='block', accept_downloads=True)
            page, errors = ctx.new_page(), []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.on('console', lambda m: errors.append(m.text) if m.type == 'error' and 'Failed to load resource' not in m.text else None)
            page.on('dialog', lambda d: d.dismiss())
            ctx.route('**/fonts.g*/**', lambda r: r.abort())
            ctx.route('https://api.elevenlabs.io/**', lambda r: r.fulfill(
                body=FAKE_VOICES if r.request.url.endswith('voices') else b'x' * 2000,
                content_type='application/json' if r.request.url.endswith('voices') else 'audio/mpeg',
                headers={'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*'}))
            page.goto(URL); page.wait_for_timeout(800)
            if key: page.evaluate("localStorage.setItem('sentencequiz-eleven', JSON.stringify({key:'k',voice:'v'}))")
            for name, js in SCREENS.items():
                where = '%s / %s%s' % (device, name, ' / with key' if key else '')
                root = '#dlg' if name == 'dialogue' else 'body'
                page.evaluate("document.querySelectorAll('#dlg, body > div:not([id])').forEach(e => e.remove())")
                page.evaluate(js); page.wait_for_timeout(150)
                total = page.locator(root + ' button:visible').count()
                for i in range(min(total, 32)):
                    page.evaluate("document.querySelectorAll('#dlg, body > div:not([id])').forEach(e => e.remove())")
                    if key: page.evaluate("localStorage.setItem('sentencequiz-eleven', JSON.stringify({key:'k',voice:'v'}))")
                    page.evaluate(js); page.wait_for_timeout(40)
                    b = page.locator(root + ' button:visible').nth(i)
                    try:
                        if not b.count() or not b.is_enabled() or b.evaluate('(e, s) => e.matches(s)', SKIP): continue
                        label = (b.inner_text() or b.get_attribute('aria-label') or '?')[:30].replace('\n', ' ')
                        b.click(timeout=1500); clicks += 1
                        page.wait_for_timeout(60)
                    except Exception as e:
                        errors.append('button "%s" could not be clicked: %s' % (label, str(e).split('\n')[0]))
                    check(page, where, errors)
            # random tapping for the deeper states
            page.evaluate('home()'); random.seed(1)
            for i in range(150):
                loc = page.locator('button:visible:enabled:not(#refreshBtn)')
                n = loc.count()
                if not n: page.evaluate('home()'); continue
                try: loc.nth(random.randrange(n)).click(timeout=400); clicks += 1
                except Exception: page.keyboard.press('Escape')
                if i % 25 == 24: check(page, device + ' / random tapping', errors)
            # damaged saved data must not freeze the app
            for k, v in (('sentencequiz-progress', 'null'), ('sentencequiz-progress', '{"rounds":"x","due":5}'),
                         ('sentencequiz-active-session', '{"libVersion":%d,"quiz":[{}]}' % page.evaluate('LIB_VERSION'))):
                page.evaluate('([k,v]) => { localStorage.clear(); localStorage.setItem(k, v) }', [k, v])
                page.evaluate("window.addEventListener('pagehide', e => e.stopImmediatePropagation(), true)")
                page.reload(); page.wait_for_timeout(700)
                if page.locator('#resumeYes').count(): page.locator('#resumeYes').click(); page.wait_for_timeout(200)
                if not page.locator('#app > *').count(): errors.append('blank screen with damaged data ' + v)
                check(page, device + ' / damaged data ' + v, errors)
            print(device, 'key' if key else 'no key', 'done, problems so far:', len(set(problems)), flush=True)
            for line in sorted(set(problems))[:25]: print('  ', line[:200], flush=True)
            ctx.close()
    browser.close()
srv.shutdown()
print('buttons pressed:', clicks)
for line in sorted(set(problems)): print('PROBLEM', line)
print('PROBLEMS FOUND: %d' % len(set(problems)) if problems else 'ALL GOOD')
sys.exit(1 if problems else 0)
