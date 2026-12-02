#!/usr/bin/env python3
"""Headless-Chrome behavior checks for the A3C post: served preview, packaged review file opened
locally, and the packaged file inside a sandboxed viewer that blocks fetch() (strict CSP).

Usage: verify_browser.py --site <preview dir> --html <review html> --browser <chrome> --out <json>
"""
import argparse, functools, http.server, json, pathlib, threading
from playwright.sync_api import sync_playwright

URL = '/blog/rl-from-zero/a3c/'
CSP = ("sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; "
       "img-src data: blob:; media-src data: blob:; font-src data:")


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--site', type=pathlib.Path, required=True)
    p.add_argument('--html', type=pathlib.Path, required=True)
    p.add_argument('--browser', required=True)
    p.add_argument('--out', type=pathlib.Path, required=True)
    a = p.parse_args()
    quiet = type('Quiet', (http.server.SimpleHTTPRequestHandler,), {'log_message': lambda *x: None})

    class Sandbox(quiet):
        def end_headers(self):
            self.send_header('Content-Security-Policy', CSP)
            super().end_headers()

    servers = []
    def serve(handler, directory):
        srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(handler, directory=str(directory)))
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        servers.append(srv)
        return srv.server_port
    base = f'http://127.0.0.1:{serve(quiet, a.site)}{URL}'
    sandboxed = f'http://127.0.0.1:{serve(Sandbox, a.html.resolve().parent)}/{a.html.name}'
    checks = []

    def check(name, ok, detail=''):
        checks.append({'check': name, 'passed': bool(ok), 'detail': detail})
        print(('PASS ' if ok else 'FAIL ') + name + (f'  ({detail})' if detail else ''))

    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=a.browser)
            for label, target in (('served', base), ('packaged', a.html.resolve().as_uri()), ('sandboxed viewer', sandboxed)):
                page = browser.new_page(viewport={'width': 1440, 'height': 900})
                errors, external = [], []
                page.on('pageerror', lambda e: errors.append(str(e)))
                page.on('request', lambda r: external.append(r.url) if r.url.startswith('http') and not r.url.startswith('http://127.0.0.1') else None)
                page.goto(target, wait_until='networkidle')
                try:
                    page.wait_for_function('document.documentElement.dataset.a3cReady === "true"', timeout=30000)
                    ready = True
                except Exception:
                    ready = False
                check(f'{label}: every figure loads its data and starts', ready, page.evaluate('document.documentElement.dataset.a3cReady || "never"'))
                check(f'{label}: no page errors', not errors, '; '.join(errors)[:200])
                check(f'{label}: no external requests', not external, ', '.join(external)[:200])
                state = page.evaluate('''() => ({
                  notes: [...document.querySelectorAll('.rla3-figure .rla3-fallback')].filter(n => !n.closest('noscript')).length,
                  lab: (document.querySelector('[data-lab-count]') || {}).textContent || '',
                  update: ((document.querySelector('[data-a3c-update] [data-numbers]') || {}).textContent || '').length,
                  lanes: document.querySelectorAll('[data-async-lanes] circle').length,
                  training: (document.querySelector('[data-training-label]') || {}).textContent || '' })''')
                check(f'{label}: all five figures render with no failure notes', state['notes'] == 0 and state['lab'].startswith('20 of 40') and state['update'] > 0 and state['lanes'] == 60 and 'Step 280,035' in state['training'], json.dumps(state))
                if label != 'served':
                    img = page.locator('[data-native-image]'); img.scroll_into_view_if_needed(); page.wait_for_timeout(800)
                    check(f'{label}: the real agent GIF starts when it scrolls into view', (img.get_attribute('src') or '').startswith('data:image/gif'))
                    page.close()
                    continue
                # Figure 1: the lab.
                f1 = page.locator('[data-a3c-lab]')
                f1.locator('[data-lab-baseline] button').nth(1).click()
                check('fig 1: the learned baseline helps (38 of 40)', f1.locator('[data-lab-count]').inner_text().startswith('38 of 40'))
                f1.locator('[data-lab-step] button').nth(1).click()
                check('fig 1: large steps get learners stuck (17)', '17 learners got stuck' in f1.locator('[data-lab-copy]').inner_text())
                f1.locator('[data-lab-entropy] button').nth(3).click()
                check('fig 1: an entropy bonus of 0.3 cuts that to 6', '6 got stuck' in f1.locator('[data-lab-copy]').inner_text())
                f1.locator('[data-action="seed"]').click()
                check('fig 1: new seed recomputes', 'Seed 4' in f1.locator('[data-lab-seed]').inner_text())
                # Figure 2: one update.
                f2 = page.locator('[data-a3c-update]')
                f2.locator('[data-update-chips] button').nth(1).click()
                f2.locator('[data-phase="1"]').click()
                check('fig 2: crash update, terminal return is the reward', '= <b>' not in f2.inner_text() and '0.99 × (0)' in f2.locator('[data-numbers]').inner_text() and '−1' in f2.locator('[data-numbers]').inner_text(), f2.locator('[data-numbers]').inner_text()[:120])
                f2.locator('[data-phase="2"]').click()
                text = f2.locator('[data-numbers]').inner_text()
                check('fig 2: crash advantage and its rescaling match the article', '−0.942' in text and '1.89' in text and '−1.286' in text, text[:160])
                f2.locator('[data-phase="3"]').click()
                check('fig 2: the loss arithmetic matches the article', '−0.1868' in f2.locator('[data-numbers]').inner_text(), f2.locator('[data-numbers]').inner_text()[-80:])
                f2.locator('[data-update-chips] button').nth(2).click()
                f2.locator('[data-phase="5"]').click()
                check('fig 2: pad landing, the actor learns almost nothing', 'learns almost nothing' in f2.locator('[data-step-copy]').inner_text())
                f2.locator('[data-update-chips] button').nth(0).click()
                f2.locator('[data-phase="4"]').click()
                check('fig 2: first update was made from the starting copy', 'starting network' in f2.locator('[data-step-copy]').inner_text())
                before = f2.locator('[data-numbers]').inner_text()
                f2.locator('[data-phase="0"]').click(); f2.locator('[data-action="track"]').click()
                check('fig 2: tracking another step changes the numbers', 'Step 1 of 20' in f2.locator('[data-numbers]').inner_text())
                f2.locator('[data-action="play"]').click(); page.wait_for_timeout(300)
                playing = f2.locator('[data-action="play"]').inner_text() == 'Pause'
                f2.locator('[data-action="play"]').click()
                check('fig 2: play toggles to pause and back', playing and f2.locator('[data-action="play"]').inner_text() == 'Play this update')
                # Figure 3: asynchrony.
                f3 = page.locator('[data-a3c-async]')
                check('fig 3: staleness caption reports 21,611 of 25,786 (84%)', '21,611 of 25,786 pushes (84%)' in f3.locator('[data-async-hist-caption]').inner_text())
                f3.locator('[data-async-chips] button').nth(2).click()
                check('fig 3: last window starts at update 25,727', 'Update 25,757' in f3.locator('[data-async-caption]').inner_text(), f3.locator('[data-async-caption]').inner_text()[:80])
                f3.locator('[data-async-lanes] circle').nth(5).click()
                check('fig 3: selecting a push updates the caption', 'Update 25,732' in f3.locator('[data-async-caption]').inner_text(), f3.locator('[data-async-caption]').inner_text()[:80])
                check('fig 3: four worker snapshots and three run curves', f3.locator('.rla3-worker').count() == 4 and f3.locator('[data-async-runs] path').count() == 3)
                # Figure 4: training.
                f4 = page.locator('[data-a3c-training]')
                check('fig 4: opens at the best checkpoint on these starts', 'best on these starts' in f4.locator('[data-training-label]').inner_text())
                f4.locator('[data-training-slider]').evaluate("(el) => { el.value = '19'; el.dispatchEvent(new Event('input', { bubbles: true })); }")
                check('fig 4: step 200,016 hovers on all 10 starts', 'Step 200,016' in f4.locator('[data-training-label]').inner_text() and '10 timeout' in f4.locator('[data-training-tally]').inner_text(), f4.locator('[data-training-tally]').inner_text())
                f4.locator('[data-training-starts] button').nth(3).click()
                check('fig 4: start chips change the flight', f4.locator('[data-training-outcome]').inner_text().startswith('Start 4'))
                f2.locator('[data-update-chips] button').nth(2).click()
                f2.locator('[data-phase="5"]').click()
                width = f2.locator('.rla3-effect .rla3-diverge i').first.evaluate('el => parseFloat(el.style.width)')
                check('fig 2: a near-zero average advantage gets a near-zero bar', width < 2, f'{width}%')
                f4.locator('[data-training-slider]').evaluate("(el) => { el.value = '0'; el.dispatchEvent(new Event('input', { bubbles: true })); }")
                f4.locator('[data-action="play-training"]').click(); page.wait_for_timeout(1100)
                slider_value = int(f4.locator('[data-training-slider]').input_value())
                shown = f4.locator('[data-training-label]').inner_text()
                f4.locator('[data-action="play-training"]').click()
                expected = page.evaluate('([i]) => window.A3CPilot.training.checkpoints[i].step', [slider_value])
                check('fig 4: playing keeps the slider, label and scene on the same checkpoint', slider_value >= 1 and f'Step {expected:,}' in shown, f'slider {slider_value}, label {shown}')
                found = page.evaluate('''() => { const api = window.A3CPilot.training, i = api.checkpoints.findIndex(c => c.step === 90034), n = api.pathLength(i, 2);
                  let hits = 0; for (let k = 0; k < n; k += 1) { api.exportFrame(i, 2, k); if (document.querySelector('[data-a3c-training] [data-offscreen]')) hits += 1; }
                  document.querySelector('[data-a3c-training]').dataset.exportMode = 'false'; return { frames: n, marked: hits }; }''')
                check('fig 4: a craft outside the scene gets an edge marker', found['marked'] > 0, json.dumps(found))
                check('code: every excerpt has a copy button', page.locator('.rlql-code-toolbar button').count() == page.locator('.rlql-prose .highlight').count() >= 6, str(page.locator('.rlql-code-toolbar button').count()))
                img = page.locator('[data-native-image]'); img.scroll_into_view_if_needed(); page.wait_for_timeout(800)
                check('fig 5: the real agent GIF starts when it scrolls into view', (img.get_attribute('src') or '').endswith('.gif'))
                page.close()
            ctx = browser.new_context(viewport={'width': 1440, 'height': 900}, reduced_motion='reduce')
            page = ctx.new_page(); page.goto(base, wait_until='networkidle'); page.wait_for_function('document.documentElement.dataset.a3cReady === "true"', timeout=30000)
            img = page.locator('[data-native-image]'); img.scroll_into_view_if_needed(); page.wait_for_timeout(800)
            check('reduced motion: the GIF stays a still until the reader presses play', (img.get_attribute('src') or '').endswith('.png'))
            ctx.close()
            ctx = browser.new_context(viewport={'width': 1440, 'height': 900}, java_script_enabled=False)
            page = ctx.new_page(); page.goto(base, wait_until='load')
            body = page.locator('body').inner_text()
            check('no JavaScript: fallbacks present and the worked example still readable', page.locator('noscript').count() >= 4 and 'A = −1 − (−0.058) = −0.942' in body.replace('\u00a0', ' '))
            ctx.close()
            page = browser.new_page(viewport={'width': 390, 'height': 844})
            page.goto(base, wait_until='networkidle'); page.wait_for_function('document.documentElement.dataset.a3cReady === "true"', timeout=30000)
            check('390 px: no horizontal overflow', page.evaluate('document.documentElement.scrollWidth - innerWidth') <= 0)
            page.close()
            browser.close()
    finally:
        for srv in servers:
            srv.shutdown()
    a.out.write_text(json.dumps({'passed': sum(c['passed'] for c in checks), 'total': len(checks), 'checks': checks}, indent=1))
    print(f"{sum(c['passed'] for c in checks)}/{len(checks)} passed")


if __name__ == '__main__':
    main()
