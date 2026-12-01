# 실제 저장소 왕복: 폰 A(지혜)가 따라 말하기 → 폰 B 가족 탭에 보임 · 끝나면 시험 줄 지움(밖에서 curl)
import sys, json
from playwright.sync_api import sync_playwright
BASE = sys.argv[1]; R=[]
def ok(n,c,x=''): R.append(c); print(('PASS ' if c else 'FAIL ')+n, x)
FAKE = "class F{start(){setTimeout(()=>{this.onresult({results:[[{transcript:'はい、観光です'}]]});this.onend()},30)}stop(){}abort(){}};window.webkitSpeechRecognition=F;window.SpeechRecognition=F;"
with sync_playwright() as p:
    b = p.chromium.launch()
    A = b.new_context(viewport={'width':390,'height':844}); A.add_init_script(FAKE)
    B = b.new_context(viewport={'width':390,'height':844})
    pa = A.new_page(); pb = B.new_page(); errs=[]
    for pg in (pa,pb): pg.on('pageerror', lambda e: errs.append(str(e)))
    pb.goto(BASE+'study.html#fam'); pb.wait_for_timeout(2500)
    ok('B 처음 지혜 아직 안 함', '아직 안 함' in pb.locator('#famBox .fc').nth(3).inner_text())
    pa.goto(BASE+'study.html#study'); pa.wait_for_timeout(2500)
    pa.click('[data-w=jh]'); pa.locator('[data-p=air1] [data-mic]').click(); pa.wait_for_timeout(3500)
    ok('A 맞음', '맞았어요' in pa.inner_text('[data-p=air1] .out'))
    t = ''
    for i in range(10):
        pb.wait_for_timeout(1000); t = pb.locator('#famBox .fc').nth(3).inner_text()
        if '1 / 57' in t: break
    ok('B 새로고침 없이 지혜 문장 1/57 보임', '1 / 57' in t, t.replace('\n',' | ')[:160])
    pb.reload(); pb.wait_for_timeout(2500)
    ok('B 다시 열어도 그대로', '1 / 57' in pb.locator('#famBox .fc').nth(3).inner_text())
    ok('오류 0', not errs, errs[:3])
    b.close()
print(json.dumps({'pass':sum(R),'total':len(R)}))
