# 📍 도쿄 정보 66판 검사 — 🏬 가게별 · 📅 일정 따라 (사진 캡처 없음)
# 쓰는 법: python -I -X utf8 tools/guide-test66.py            → 이 PC 파일로
#          python -I -X utf8 tools/guide-test66.py https://bravo8workroom-hash.github.io/tokyo-trip/
import sys, threading, functools, http.server, os
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = sys.argv[1] if len(sys.argv) > 1 else 'local'
if BASE == 'local':
    H = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
    http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    BASE = 'http://127.0.0.1:%d/' % srv.server_address[1]
BASE = BASE.rstrip('/') + '/'
RES = []
def ok(name, cond, extra=''):
    RES.append((name, bool(cond))); print(('PASS ' if cond else 'FAIL ') + name, extra)
SHOPS = {'돈키호테': 30, '장난감': 10, '무인양품': 30, 'GU': 30, '유니클로': 30}
with sync_playwright() as p:
    b = p.chromium.launch()
    for w in (390, 1100):
        ctx = b.new_context(viewport={'width': w, 'height': 860})
        ctx.route('**/instagram.com/**', lambda r: r.abort())
        pg = ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(BASE + 'guide.html?nc=66', wait_until='domcontentloaded'); pg.wait_for_timeout(1200)
        ok(f'{w} 탭 7개', pg.locator('.tab').count() == 7, str(pg.locator('.tab').count()))
        # 🏬 가게별
        pg.click('.tab[data-k="shops"]'); pg.wait_for_timeout(300)
        ok(f'{w} 가게별 기본 칩 = 돈키호테 30', '돈키호테' in pg.inner_text('#ch-shops .lb-chip.on') and pg.locator('#l-shops .it').count() == 30)
        ok(f'{w} 가게별 칩 6개(가게 5 + 전체)', pg.locator('#ch-shops .lb-chip').count() == 6)
        for name, n in SHOPS.items():
            pg.click(f'#ch-shops .lb-chip:has-text("{name}")'); pg.wait_for_timeout(150)
            c = pg.locator('#l-shops .it').count()
            ok(f'{w} {name} {n}개', c == n, str(c))
        pg.click('#ch-shops .lb-chip:has-text("전체")'); pg.wait_for_timeout(200)
        st = pg.evaluate("""() => { const r=[...document.querySelectorAll('#l-shops .it')];
          return {n:r.length, src:r.filter(x=>x.querySelector('.srcs a')).length, meat:r.filter(x=>x.querySelector('.wn')).length,
            collab:r.filter(x=>x.textContent.includes('협업 상품')).length, kid:r.filter(x=>x.textContent.includes('🧒')).length,
            maps:document.querySelectorAll('#p-shops .shw a').length, dup:r.filter(x=>x.textContent.includes('꼭 살 것에도')).length}; }""")
        ok(f'{w} 전체 130 · 모든 줄 출처', st['n'] == 130 and st['src'] == 130, str(st))
        ok(f'{w} 고기 줄 4개 반입 안내', st['meat'] == 4)
        ok(f'{w} 협업 줄 12개 안내', st['collab'] == 12)
        ok(f'{w} 매장 지도 링크 12개', st['maps'] == 12)
        ok(f'{w} 꼭 살 것 겹침 표시 있음', st['dup'] >= 5, str(st['dup']))
        pg.fill('#q-shops', '히트텍'); pg.wait_for_timeout(200)
        ok(f'{w} 검색 「히트텍」', pg.locator('#l-shops .it').count() >= 3, str(pg.locator('#l-shops .it').count()))
        # 📅 일정 따라
        pg.click('.tab[data-k="plan"]'); pg.wait_for_timeout(300)
        pl = pg.evaluate("""() => { const s=[...document.querySelectorAll('#p-plan .stp')];
          return {stops:s.length, days:document.querySelectorAll('#p-plan .pl h2').length, amc:document.querySelectorAll('#p-plan .amc').length,
            amcSrc:[...document.querySelectorAll('#p-plan .amc')].filter(x=>x.querySelector('.s a')).length,
            empty:s.filter(x=>!x.querySelector('.amc,.pk')).map(x=>x.id), course:s.filter(x=>x.querySelector('a.cl[href^="index.html#c-d"]')).length,
            sp:document.querySelectorAll('#p-plan .pk.sp').length}; }""")
        ok(f'{w} 코스 줄 15 · 3일', pl['stops'] == 15 and pl['days'] == 3, str(pl))
        ok(f'{w} 줄마다 이어 준 것 있음', not pl['empty'], str(pl['empty']))
        ok(f'{w} 아침·장보기 카드 15장 · 출처', pl['amc'] == 15 and pl['amcSrc'] == 15)
        ok(f'{w} 코스에서 보기 링크 15', pl['course'] == 15)
        ok(f'{w} 가게별 단추 4개(장난감 3 · 돈키호테 1)', pl['sp'] == 4)
        # 누르면 그 탭의 그 줄로
        bt = pg.locator('#s-c-d1-1300 .pk[data-id]').first; gid = bt.get_attribute('data-id')
        bt.click(); pg.wait_for_timeout(400)
        vis = pg.evaluate("""id => { const e=document.getElementById('g-'+id); if(!e) return null; const r=e.getBoundingClientRect();
          return {on:document.querySelector('.tab.on').dataset.k, top:r.top, bot:r.bottom, h:innerHeight, flash:e.classList.contains('flash')}; }""", gid)
        ok(f'{w} 맛집 칩 누르면 맛집 탭 그 줄이 화면 안', vis and vis['on'] == 'eats' and vis['top'] >= 0 and vis['bot'] <= vis['h'] and vis['flash'], str(vis))
        pg.click('.tab[data-k="plan"]'); pg.wait_for_timeout(200)
        pg.click('#s-c-d2-1930 .pk.sp'); pg.wait_for_timeout(300)
        ok(f'{w} 돈키호테 단추 → 가게별 돈키호테 30', pg.evaluate("document.querySelector('.tab.on').dataset.k") == 'shops'
           and '돈키호테' in pg.inner_text('#ch-shops .lb-chip.on') and pg.locator('#l-shops .it').count() == 30)
        pg.click('.tab[data-k="plan"]'); pg.wait_for_timeout(200)
        pg.click('#s-c-d1-1530 .pk.sp'); pg.wait_for_timeout(300)
        ok(f'{w} 야마시로야 단추 → 장난감 10', '장난감' in pg.inner_text('#ch-shops .lb-chip.on') and pg.locator('#l-shops .it').count() == 10)
        ov = pg.evaluate('document.documentElement.scrollWidth - innerWidth')
        ok(f'{w} 가로 넘침 0', ov <= 0, str(ov))
        pg.click('.tab[data-k="plan"]'); pg.wait_for_timeout(200)
        small = pg.evaluate("""() => [...document.querySelectorAll('#p-plan .pk')].filter(e=>e.getBoundingClientRect().height < (innerWidth<=600?44:40)).length""")
        ok(f'{w} 누르는 칩 높이 충분', small == 0, str(small))
        ok(f'{w} 맨 아래 안내 = 가게별 출처 한 줄', '실제로 읽은 글' in pg.inner_text('#foot'))
        ok(f'{w} 오류 0', not errs, '; '.join(errs)[:200])
        ctx.close()
    # 주소 #plan 으로 바로 열기
    ctx = b.new_context(viewport={'width': 390, 'height': 860}); pg = ctx.new_page()
    pg.goto(BASE + 'guide.html?nc=66b#plan', wait_until='domcontentloaded'); pg.wait_for_timeout(800)
    ok('주소 #plan → 일정 따라 탭', pg.evaluate("document.querySelector('.tab.on').dataset.k") == 'plan')
    ctx.close(); b.close()
print(f"{sum(c for _, c in RES)}/{len(RES)}"); print('실패:', [n for n, c in RES if not c])
