#!/usr/bin/env python3
"""Headless-Chrome behavior checks for the TRPO post: served preview, packaged review file opened
locally, and the packaged file inside a sandboxed viewer that blocks fetch() (strict CSP).

Usage: verify_browser.py --site <preview dir> --html <review html> --out <json> [--browser <chrome>]
"""
import argparse, functools, http.server, json, pathlib, threading
from playwright.sync_api import sync_playwright

URL = '/blog/rl-from-zero/trpo/'
CSP = ("sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; "
       "img-src data: blob:; media-src data: blob:; font-src data:")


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
                    page.wait_for_function('document.documentElement.dataset.trpoReady === "true"', timeout=30000); ready = True
                except Exception:
                    ready = False
                check(f'{label}: every figure loads its data and starts', ready, page.evaluate('document.documentElement.dataset.trpoReady || "never"'))
                check(f'{label}: no page errors', not errors, '; '.join(errors)[:200])
                check(f'{label}: no external requests', not external, ', '.join(external)[:200])
                state = page.evaluate('''() => ({
                  notes: [...document.querySelectorAll('.rltr-figure .rltr-fallback')].filter(n => !n.closest('noscript')).length,
                  lab: (document.querySelector('[data-lab-headline]') || {}).textContent || '',
                  update: ((document.querySelector('[data-trpo-update] [data-step-title]') || {}).textContent || ''),
                  kl: document.querySelectorAll('[data-kl-chart] rect').length,
                  sweep: document.querySelectorAll('[data-sweep-table] tbody tr').length })''')
                check(f'{label}: all five figures render with no failure notes', state['notes'] == 0 and '0.0031' in state['lab'] and 'Update 24' in state['update'] and state['kl'] >= 49 and state['sweep'] == 3, json.dumps(state))
                if label != 'served':
                    img = page.locator('[data-native-image]'); img.scroll_into_view_if_needed(); page.wait_for_timeout(800)
                    check(f'{label}: the real agent GIF starts when it scrolls into view', (img.get_attribute('src') or '').startswith('data:image/gif'))
                    page.close(); continue
                # Figure 1: the lab.
                f1 = page.locator('[data-trpo-lab]')
                f1.locator('[data-lab-start] button').nth(2).click()
                check('fig 1: a confident policy barely moves with the plain step (KL 0.0002)', 'plain step: 0.0002' in f1.locator('[data-lab-headline]').inner_text(), f1.locator('[data-lab-headline]').inner_text())
                f1.locator('[data-lab-lr] button').nth(1).click()
                check('fig 1: a larger learning rate moves it more', '0.0033' in f1.locator('[data-lab-headline]').inner_text(), f1.locator('[data-lab-headline]').inner_text())
                f1.locator('[data-lab-delta] button').nth(2).click()
                check('fig 1: a larger bound gives TRPO a larger step', 'TRPO bound' in f1.inner_text() and float(f1.locator('[data-lab-headline]').inner_text().split("TRPO's step: ")[1].rstrip('.').replace('\u2212', '-')) > 0.03)
                check('fig 1: the trust ellipse and both arrows are drawn', f1.locator('[data-lab-plane] polygon').count() == 1 and f1.locator('[data-lab-plane] path').count() >= 2)
                # Figure 2: one recorded update.
                f2 = page.locator('[data-trpo-update]')
                f2.locator('[data-phases] button').nth(1).click()
                n = f2.locator('[data-numbers]').inner_text()
                check('fig 2: the goal advantage matches the article (11.06, 9.777)', '11.06' in n and '9.777' in n, n[:160])
                f2.locator('[data-phases] button').nth(3).click()
                n = f2.locator('[data-numbers]').inner_text()
                check('fig 2: the step scale matches the article (3.353)', '3.353' in n and '0.00553' in n, n[:200])
                f2.locator('[data-phases] button').nth(4).click()
                check('fig 2: the line search accepts the full step', 'accepted' in f2.locator('[data-numbers]').inner_text())
                f2.locator('[data-update-chips] button').nth(2).click(); f2.locator('[data-phases] button').nth(5).click()
                c = f2.locator('[data-step-copy]').inner_text()
                check('fig 2: update 48 changes the most likely torque at 223 states', '223 of 8,192' in c, c[:200])
                f2.locator('[data-update-chips] button').nth(0).click(); f2.locator('[data-phases] button').nth(1).click()
                n = f2.locator('[data-numbers]').inner_text()
                check('fig 2: update 1 bootstraps a time limit (0.2667, \u22120.908)', '0.2667' in n and '0.9079' in n, n[:200])
                f2.locator('[data-action="play"]').click(); page.wait_for_timeout(300)
                playing = f2.locator('[data-action="play"]').inner_text() == 'Pause'
                f2.locator('[data-action="play"]').click()
                check('fig 2: play toggles to pause and back', playing and f2.locator('[data-action="play"]').inner_text() == 'Play this update')
                # Figure 3: all updates.
                f3 = page.locator('[data-trpo-training]')
                f3.locator('[data-snapshot-slider]').evaluate("(el) => { el.value = '40'; el.dispatchEvent(new Event('input', { bubbles: true })); }")
                f3.locator('[data-mode-chips] button').nth(1).click(); page.wait_for_function("() => !document.querySelector('[data-trpo-training] [data-flight-outcome]').textContent.includes('of the flight')", timeout=20000)
                o = f3.locator('[data-flight-outcome]').inner_text()
                check('fig 3: greedy play after update 40 never reaches the goal from start 1', 'did not reach the goal in 500 steps' in o, o)
                f3.locator('[data-mode-chips] button').nth(0).click(); page.wait_for_function("() => !document.querySelector('[data-trpo-training] [data-flight-outcome]').textContent.includes('of the flight')", timeout=20000)
                check('fig 3: sampled play after update 40 reaches the goal from start 1', 'reached the goal' in f3.locator('[data-flight-outcome]').inner_text(), f3.locator('[data-flight-outcome]').inner_text())
                f3.locator('[data-start-chips] button').nth(3).click()
                check('fig 3: the outcome line follows the flight as it plays', 'of the flight' in f3.locator('[data-flight-outcome]').inner_text())
                check('fig 3: start chips change the flight', f3.locator('[data-flight-outcome]').inner_text().startswith('Start 4'))
                check('fig 3: caption quotes the KL range and the greedy peak', '0.0032' in f3.inner_text() and '\u221275.5' in f3.inner_text())
                f3.locator('[data-snapshot-slider]').evaluate("(el) => { el.value = '0'; el.dispatchEvent(new Event('input', { bubbles: true })); }")
                f3.locator('[data-action="play-training"]').click(); page.wait_for_timeout(1300)
                sv = int(f3.locator('[data-snapshot-slider]').input_value()); lbl = f3.locator('[data-snapshot-label]').inner_text()
                f3.locator('[data-action="play-training"]').click()
                check('fig 3: playing keeps the slider and the label on the same update', sv >= 1 and f'Update {sv} of' in lbl, f'{sv} / {lbl}')
                # Figure 4: the sweep.
                f4 = page.locator('[data-trpo-sweep]')
                t4 = f4.locator('[data-sweep-table]').inner_text()
                check('fig 4: the table reports the three bounds and their final scores', '\u2212123.9' in t4 and '\u221290.3' in t4 and '\u221290.7' in t4, t4[:200])
                check('fig 4: nine run lines plus three averages', f4.locator('[data-sweep-chart] path').count() == 12)
                check('code: every excerpt has a copy button', page.locator('.rlql-code-toolbar button').count() == page.locator('.rlql-prose .highlight').count() >= 6, str(page.locator('.rlql-code-toolbar button').count()))
                img = page.locator('[data-native-image]'); img.scroll_into_view_if_needed(); page.wait_for_timeout(800)
                check('fig 5: the real agent GIF starts when it scrolls into view', (img.get_attribute('src') or '').endswith('.gif'))
                page.close()
            ctx = browser.new_context(viewport={'width': 1440, 'height': 900}, reduced_motion='reduce')
            page = ctx.new_page(); page.goto(base, wait_until='networkidle'); page.wait_for_function('document.documentElement.dataset.trpoReady === "true"', timeout=30000)
            img = page.locator('[data-native-image]'); img.scroll_into_view_if_needed(); page.wait_for_timeout(800)
            check('reduced motion: the GIF stays a still until the reader presses play', (img.get_attribute('src') or '').endswith('.png'))
            ctx.close()
            ctx = browser.new_context(viewport={'width': 1440, 'height': 900}, java_script_enabled=False)
            page = ctx.new_page(); page.goto(base, wait_until='load')
            body = page.locator('body').inner_text().replace('\u00a0', ' ')
            check('no JavaScript: fallbacks present and the worked examples still readable', page.locator('noscript').count() >= 5 and 'A = 0 \u2212 (\u221211.062) = 11.062' in body)
            ctx.close()
            page = browser.new_page(viewport={'width': 390, 'height': 844})
            page.goto(base, wait_until='networkidle'); page.wait_for_function('document.documentElement.dataset.trpoReady === "true"', timeout=30000)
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
