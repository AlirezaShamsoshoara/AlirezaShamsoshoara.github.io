#!/usr/bin/env python3
"""Headless-Chrome behavior checks for the PPO post: served preview, packaged review file opened
locally, and the packaged file inside a sandboxed viewer that blocks fetch() (strict CSP).

Usage: verify_browser.py --site <preview dir> --html <review html> --out <json> [--browser <chrome>]
"""
import argparse, functools, http.server, json, pathlib, threading
from playwright.sync_api import sync_playwright

URL = '/blog/rl-from-zero/ppo/'
CSP = ("sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; "
       "img-src data: blob:; media-src data: blob:; font-src data:")
READY = 'document.documentElement.dataset.ppoReady === "true"'


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--site', type=pathlib.Path, required=True)
    p.add_argument('--html', type=pathlib.Path, required=True)
    p.add_argument('--browser')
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
        print(('PASS ' if ok else 'FAIL ') + name + (f'  ({detail})' if detail and not ok else ''))

    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=a.browser) if a.browser else pw.chromium.launch()
            for label, target in (('served', base), ('packaged', a.html.resolve().as_uri()), ('sandboxed viewer', sandboxed)):
                page = browser.new_page(viewport={'width': 1440, 'height': 900})
                errors, external = [], []
                page.on('pageerror', lambda e: errors.append(str(e)))
                page.on('request', lambda r: external.append(r.url) if r.url.startswith('http') and not r.url.startswith('http://127.0.0.1') else None)
                page.goto(target, wait_until='networkidle')
                try:
                    page.wait_for_function(READY, timeout=30000); ready = True
                except Exception:
                    ready = False
                check(f'{label}: every figure loads its data and starts', ready, page.evaluate('document.documentElement.dataset.ppoReady || "never"'))
                check(f'{label}: no page errors', not errors, '; '.join(errors)[:200])
                check(f'{label}: no external requests', not external, ', '.join(external)[:200])
                state = page.evaluate('''() => ({
                  notes: [...document.querySelectorAll('.rlpp-figure .rlpp-fallback')].filter(n => !n.closest('noscript')).length,
                  lab: (document.querySelector('[data-lab-headline]') || {}).textContent || '',
                  update: (document.querySelector('[data-ppo-update] [data-step-title]') || {}).textContent || '',
                  kl: document.querySelectorAll('[data-kl-chart] rect').length,
                  sweep: document.querySelectorAll('[data-sweep-table] tbody tr').length })''')
                check(f'{label}: all five figures render with no failure notes', state['notes'] == 0 and '0.757' in state['lab'] and 'Update 1 of 123' in state['update'] and state['kl'] >= 124 and state['sweep'] == 4, json.dumps(state))
                if label != 'served':
                    img = page.locator('[data-native-image]'); img.scroll_into_view_if_needed(); page.wait_for_timeout(800)
                    check(f'{label}: the real agent GIF starts when it scrolls into view', (img.get_attribute('src') or '').startswith('data:image/gif'))
                    page.close(); continue
                # Figure 1: the lab.
                f1 = page.locator('[data-ppo-lab]')
                head = lambda: f1.locator('[data-lab-headline]').inner_text()
                check('fig 1: default run quotes the article (0.757 plain, 0.621 clipped)', '0.757' in head() and '0.621' in head(), head())
                f1.locator('[data-lab-clip] button').nth(3).click()
                check('fig 1: with the clip off both runs agree', head().count('0.757') == 2, head())
                f1.locator('[data-lab-clip] button').nth(1).click(); f1.locator('[data-lab-start] button').nth(1).click(); f1.locator('[data-lab-passes] button').nth(3).click()
                check('fig 1: leaning wrong, 30 passes: the right ratio ends at 1.81', '1.81' in f1.locator('[data-lab-table]').inner_text(), f1.locator('[data-lab-table]').inner_text()[:160])
                f1.locator('[data-lab-start] button').nth(2).click()
                check('fig 1: a confident policy: the clip cannot stop the right push', 'cannot stop pushing' in f1.locator('[data-lab-copy]').inner_text())
                # Figure 2: one recorded update.
                f2 = page.locator('[data-ppo-update]')
                f2.locator('[data-phases] button').nth(1).click()
                n = f2.locator('[data-numbers]').inner_text()
                check('fig 2: the fall advantage matches the article (1.0207, 1.9478)', '1.0207' in n and '1.9478' in n, n[:200])
                f2.locator('[data-phases] button').nth(3).click()
                n = f2.locator('[data-numbers]').inner_text()
                check('fig 2: four passes quote the clip shares and the KL', '10.0%' in n and '0.0086' in n, n[:220])
                check('fig 2: the scatter draws 600 samples', f2.locator('[data-phase-chart] circle').count() >= 600)
                f2.locator('[data-phases] button').nth(5).click()
                c = f2.locator('[data-step-copy]').inner_text(); n = f2.locator('[data-numbers]').inner_text()
                check('fig 2: the effect names 261 samples outside the band and sample 1,116', '261 of the 2,048' in c and '1,116' in n and '1.36' in n, (c + n)[:240])
                f2.locator('[data-update-chips] button').nth(2).click(); f2.locator('[data-phases] button').nth(1).click()
                n = f2.locator('[data-numbers]').inner_text()
                check('fig 2: update 119 bootstraps a time limit (48.4085, 0.7492)', '48.4085' in n and '0.7492' in n, n[:200])
                f2.locator('[data-update-chips] button').nth(0).click()
                f2.locator('[data-action="play"]').click(); page.wait_for_timeout(500)
                playing = f2.locator('[data-action="play"]').inner_text() == 'Pause'
                f2.locator('[data-action="play"]').click()
                check('fig 2: play toggles to pause and back', playing and f2.locator('[data-action="play"]').inner_text() == 'Play this update')
                # Figure 3: all updates.
                f3 = page.locator('[data-ppo-training]')
                done = "page => !document.querySelector('[data-ppo-training] [data-flight-outcome]').textContent.includes(': step ')"
                f3.locator('[data-snapshot-slider]').evaluate("(el) => { el.value = '0'; el.dispatchEvent(new Event('input', { bubbles: true })); }")
                page.wait_for_function("() => !document.querySelector('[data-ppo-training] [data-flight-outcome]').textContent.includes(': step ')", timeout=20000)
                o = f3.locator('[data-flight-outcome]').inner_text()
                check('fig 3: before training the episode fails quickly', 'tipped past 12 degrees' in o or 'left the track' in o, o)
                f3.locator('[data-snapshot-slider]').evaluate("(el) => { el.value = '19'; el.dispatchEvent(new Event('input', { bubbles: true })); }")
                page.wait_for_function("() => !document.querySelector('[data-ppo-training] [data-flight-outcome]').textContent.includes(': step ')", timeout=20000)
                check('fig 3: greedy after update 38 balances for 500 steps', 'balanced for all 500 steps' in f3.locator('[data-flight-outcome]').inner_text() and 'update 38' in f3.locator('[data-snapshot-label]').inner_text())
                f3.locator('[data-start-chips] button').nth(3).click()
                check('fig 3: start chips change the flight', f3.locator('[data-flight-outcome]').inner_text().startswith('Start 4'))
                check('fig 3: caption quotes the median KL and update 38', '0.0037' in f3.inner_text() and 'update 38' in f3.inner_text())
                f3.locator('[data-action="play-training"]').click(); page.wait_for_timeout(1600)
                lbl = f3.locator('[data-snapshot-label]').inner_text(); f3.locator('[data-action="play-training"]').click()
                check('fig 3: playing moves through the saved policies', 'update' in lbl and 'update 38' not in lbl, lbl)
                # Figure 4: the sweep.
                f4 = page.locator('[data-ppo-sweep]')
                t4 = f4.locator('[data-sweep-table]').inner_text()
                check('fig 4: the table reports both settings with their scores', '0.0033 to 0.0037' in t4 and '12.8' in t4 and '396.7' in t4 and 'never' in t4, t4[:240])
                check('fig 4: twelve runs in each chart', f4.locator('[data-sweep-chart] [data-run]').count() == 12 and f4.locator('[data-sweep-kl] [data-run]').count() == 12)
                f4.locator('[data-sweep-configs] button').nth(0).click()
                page.wait_for_function("() => !document.querySelector('[data-ppo-sweep] [data-sweep-outcome]').textContent.includes(': step ')", timeout=20000)
                check('fig 4: with the clip, seed 42 balances for 500 steps', 'balanced for all 500 steps' in f4.locator('[data-sweep-outcome]').inner_text(), f4.locator('[data-sweep-outcome]').inner_text())
                f4.locator('[data-sweep-configs] button').nth(2).click()
                page.wait_for_function("() => !document.querySelector('[data-ppo-sweep] [data-sweep-outcome]').textContent.includes(': step ')", timeout=20000)
                check('fig 4: without the clip, seed 42 tips past 12 degrees after 13 steps', 'tipped past 12 degrees after 13 steps' in f4.locator('[data-sweep-outcome]').inner_text(), f4.locator('[data-sweep-outcome]').inner_text())
                f4.locator('[data-sweep-configs] button').nth(3).click()
                page.wait_for_function("() => !document.querySelector('[data-ppo-sweep] [data-sweep-outcome]').textContent.includes(': step ')", timeout=20000)
                check('fig 4: the 10-pass run without the clip leaves the track', 'the cart left the track after 122 steps' in f4.locator('[data-sweep-outcome]').inner_text(), f4.locator('[data-sweep-outcome]').inner_text())
                check('code: every excerpt has a copy button', page.locator('.rlql-code-toolbar button').count() == page.locator('.rlql-prose .highlight').count() >= 4, str(page.locator('.rlql-code-toolbar button').count()))
                img = page.locator('[data-native-image]'); img.scroll_into_view_if_needed(); page.wait_for_timeout(800)
                check('fig 5: the real agent GIF starts when it scrolls into view', (img.get_attribute('src') or '').endswith('.gif'))
                page.close()
            ctx = browser.new_context(viewport={'width': 1440, 'height': 900}, reduced_motion='reduce')
            page = ctx.new_page(); page.goto(base, wait_until='networkidle'); page.wait_for_function(READY, timeout=30000)
            img = page.locator('[data-native-image]'); img.scroll_into_view_if_needed(); page.wait_for_timeout(800)
            check('reduced motion: the GIF stays a still until the reader presses play', (img.get_attribute('src') or '').endswith('.png'))
            ctx.close()
            ctx = browser.new_context(viewport={'width': 1440, 'height': 900}, java_script_enabled=False)
            page = ctx.new_page(); page.goto(base, wait_until='load')
            body = page.locator('body').inner_text().replace('\u00a0', ' ')
            check('no JavaScript: fallbacks present and the worked examples still readable', page.locator('noscript').count() >= 5 and 'A = 1 − (−0.0207) = 1.0207' in body)
            ctx.close()
            page = browser.new_page(viewport={'width': 390, 'height': 844})
            page.goto(base, wait_until='networkidle'); page.wait_for_function(READY, timeout=30000)
            check('390 px: no horizontal overflow', page.evaluate('document.documentElement.scrollWidth - innerWidth') <= 0)
            check('390 px: the phone title image is served', 'ppo-hero-mobile' in (page.evaluate("document.querySelector('.rlql-title-figure img').currentSrc") or ''))
            page.close()
            browser.close()
    finally:
        for srv in servers:
            srv.shutdown()
    a.out.write_text(json.dumps({'passed': sum(c['passed'] for c in checks), 'total': len(checks), 'checks': checks}, indent=1))
    print(f"{sum(c['passed'] for c in checks)}/{len(checks)} passed")


if __name__ == '__main__':
    main()
