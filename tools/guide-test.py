# 도쿄 정보(guide.html) 눌러보기 검사 — python -I -X utf8 tools/guide-test.py [주소]  (기본 = 로컬 file:///C:/projects/tokyo-trip/)
import sys
from playwright.sync_api import sync_playwright
BASE=(sys.argv[1] if len(sys.argv)>1 else 'file:///C:/projects/tokyo-trip/').rstrip('/')+'/'
ok=[];bad=[]
def chk(n,c): (ok if c else bad).append(n)
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True)
    for w in (390,1100):
        pg=b.new_page(viewport={'width':w,'height':900}); errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.route('**/instagram.com/**',lambda r:r.abort())
        pg.goto(BASE+'index.html'); pg.wait_for_timeout(800)
        a=pg.locator('nav.vnav a[href="guide.html"]'); chk(f'{w}:여행 페이지에 📍 단추',a.count()==1)
        a.click(); pg.wait_for_timeout(600)
        chk(f'{w}:단추 → guide.html',pg.url.endswith('guide.html'))
        exp={'eats':51,'sights':20,'marts':3,'buys':30}
        for k,n in exp.items():
            pg.click(f'.tab[data-k="{k}"]'); pg.click(f'.tab[data-k="{k}"]'); pg.wait_for_timeout(200)
            cnt=pg.evaluate(f"document.querySelectorAll('#l-{k} .it').length")
            chk(f'{w}:{k} {cnt}/{n}',cnt==n)
            chk(f'{w}:{k} 줄마다 출처 링크',pg.evaluate(f"[...document.querySelectorAll('#l-{k} .it')].every(e=>e.querySelector('.lk a'))"))
            chips=pg.evaluate(f"document.querySelectorAll('#ch-{k} .lb-chip').length")
            chk(f'{w}:{k} 칩 {chips}',chips>=2 if k!='marts' else chips>=2)
        pg.click('.tab[data-k="eats"]'); pg.click('#ch-eats .lb-chip:has-text("쿠라마에")'); pg.wait_for_timeout(200)
        chk(f'{w}:쿠라마에 칩 11',pg.evaluate("document.querySelectorAll('#l-eats .it').length")==11)
        pg.click('#ch-eats .lb-chip:has-text("전체")'); pg.fill('#q-eats','라멘'); pg.wait_for_timeout(300)
        chk(f'{w}:라멘 검색 4',pg.evaluate("document.querySelectorAll('#l-eats .it').length")==4)
        pg.fill('#q-eats',''); pg.wait_for_timeout(200)
        pg.click('.tab[data-k="buys"]'); pg.click('#ch-buys .lb-chip:has-text("약")'); pg.wait_for_timeout(200)
        chk(f'{w}:약 칩 6',pg.evaluate("document.querySelectorAll('#l-buys .it').length")==6)
        pg.click('.tab[data-k="tips"]'); pg.wait_for_timeout(200)
        chk(f'{w}:꿀팁 6칸 29줄',pg.evaluate("[document.querySelectorAll('#p-tips .tp').length,document.querySelectorAll('#p-tips li').length]")==[6,29])
        chk(f'{w}:가로 넘침 없음',pg.evaluate(f"document.documentElement.scrollWidth<={w}"))
        chk(f'{w}:오류 0 {errs}',not errs)
        if w==390:
            pass
        pg.close()
    b.close()
print(f'{len(ok)}/{len(ok)+len(bad)}');print('실패:',bad)
