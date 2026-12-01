# 여행 일본어 study.html 눌러 보기 시험 (저장소 막고 이 폰 기록만) — 사진 캡처 없음
import sys, json
from playwright.sync_api import sync_playwright
BASE = sys.argv[1]
R = []
def ok(name, cond, extra=''):
    R.append((name, bool(cond))); print(('PASS ' if cond else 'FAIL ') + name, extra)
FAKE = """
window.__say=null; window.__sayErr=null;
class FakeSR{ constructor(){this.lang='';} start(){ const me=this; setTimeout(()=>{
  if(window.__sayErr){ me.onerror&&me.onerror({error:window.__sayErr}); me.onend&&me.onend(); return; }
  const ab=document.querySelector('#autoBox:not([hidden]) [data-ans]'); const alts=(ab&&!window.__say?[ab.textContent]:(window.__say||[''])).map(t=>({transcript:t}));
  me.onresult&&me.onresult({results:[alts]}); me.onend&&me.onend(); },30);} stop(){} abort(){} }
window.webkitSpeechRecognition=FakeSR; window.SpeechRecognition=FakeSR;
try{Object.defineProperty(window,'speechSynthesis',{value:undefined,configurable:true})}catch(e){}
"""
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'])
    ctx = b.new_context(viewport={'width':390,'height':844}, device_scale_factor=2)
    ctx.route('**/cdn.jsdelivr.net/**', lambda r: r.abort())
    ctx.add_init_script(FAKE)
    pg = ctx.new_page(); errs=[]
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(BASE + 'study.html'); pg.wait_for_timeout(500)
    ov = lambda: pg.evaluate('document.documentElement.scrollWidth - innerWidth')
    ok('1 글자 탭 열림 · 넘침 0', ov() <= 0, ov())
    g = pg.evaluate("""()=>{const J=__jp,P=Object.fromEntries(J.PH.map(p=>[p.id,p]));const t=(id,s)=>J.grade(P[id],[s]);
      return {a:t('air1','はい、観光です'),b:t('air1','はいかんこうです'),c:t('air2','3日間です'),d:t('air1','ありがとう'),e:t('cvs1','袋は要りません'),f:t('eat1','4人です'),g:t('sta4','すみませんありがとうございます'),h:t('cli3','5mgです'), n:J.PH.length, sc:new Set(J.PH.map(p=>p.s)).size, empty:J.PH.filter(p=>!p.q[0]||!p.q[1]||!p.t||p.a.some(x=>!x)).length}}""")
    ok('2 채점 정답(한자) 맞음', g['a']['ok']); ok('2 채점 히라가나로 들림 맞음', g['b']['ok']); ok('2 채점 숫자 다른 말투 맞음', g['c']['ok'])
    ok('2 채점 엉뚱한 말 틀림', not g['d']['ok'], round(g['d']['score'],2)); ok('2 채점 한자 다름(要る) 맞음', g['e']['ok']); ok('2 4人です 맞음', g['f']['ok'])
    ok('2 앞에 말 붙여도 맞음', g['g']['ok']); ok('2 5mg 맞음', g['h']['ok'])
    ok('3 문장 57 · 장면 12 · 빈칸 0', g['n']==57 and g['sc']==12 and g['empty']==0, (g['n'],g['sc'],g['empty']))
    ok('4 기본 글자 46칸', pg.locator('#kGrid .kc:not(.empty)').count()==46)
    pg.click('#kSet button[data-v=d]'); ok('4 탁음 25칸', pg.locator('#kGrid .kc:not(.empty)').count()==25)
    pg.click('#kSet button[data-v=b]')
    pg.click('#kQuizBtn'); ok('5 사람 안 고르면 퀴즈 안 열림', pg.locator('#kQuiz').is_hidden())
    pg.click('[data-w=dad]'); ok('5 아빠 고름', pg.locator('[data-w=dad].on').count()==1 and pg.evaluate("localStorage.getItem('tokyoWho')")=='아빠')
    pg.click('#kQuizBtn')
    for i in range(10):
        pg.wait_for_selector('#kQuiz .qopts')
        c = pg.evaluate("""()=>{const big=document.querySelector('#kQuiz .qbig');return big?big.textContent:window.__lastSpeak}""")
        pg.locator(f'#kQuiz .qopts button[data-c="{c}"]').click()
        pg.wait_for_timeout(1000)
    txt = pg.inner_text('#kQuiz')
    ok('6 글자 퀴즈 10/10', '10 / 10' in txt, txt[:20])
    st = pg.evaluate("JSON.parse(localStorage.getItem('jp.dad'))")
    ok('6 글자 기록 10개 저장', len(st['kana'])==10, len(st['kana']))
    ok('6 한 번 맞힘은 ✓ 아님', pg.locator('#kGrid .kc.got').count()==0)
    pg.click('#tabs [data-t=study]'); ok('7 공부 탭 넘침 0', ov()<=0, ov())
    ok('7 공항 문장 4장', pg.locator('#phList .ph').count()==4)
    pg.evaluate("window.__say=['はい、観光です']")
    pg.locator('[data-p=air1] [data-mic]').click(); pg.wait_for_timeout(300)
    ok('8 따라 말하기 맞음 표시', '맞았어요' in pg.inner_text('[data-p=air1] .out'))
    ok('8 카드 상태 ✓ 익힘', pg.inner_text('[data-p=air1] .st')=='✓ 익힘')
    ok('8 장면 칩 1/4', '1/4' in pg.inner_text('#scn button[data-s=air]'))
    pg.evaluate("window.__say=['こんにちは']")
    pg.locator('[data-p=air2] [data-mic]').click(); pg.wait_for_timeout(300)
    o = pg.inner_text('[data-p=air2] .out')
    ok('9 틀린 말 → 들린 말 + 정답', '조금 달라요' in o and 'こんにちは' in o and '三日間です' in o)
    pg.evaluate("window.__sayErr='not-allowed'")
    pg.locator('[data-p=air3] [data-mic]').click(); pg.wait_for_timeout(300)
    ok('10 마이크 막힘 → 입력칸', pg.locator('[data-p=air3] .typed input').count()==1)
    pg.fill('[data-p=air3] .typed input','浅草のホテルです'); pg.locator('[data-p=air3] .typed button').click()
    ok('10 입력으로 채점 맞음', '맞았어요' in pg.inner_text('[data-p=air3] .out'))
    pg.evaluate("window.__sayErr=null")
    pg.click('#scn button[data-s=rev]'); first = pg.locator('#phList .ph').first.get_attribute('data-p')
    ok('11 복습 10개 · 틀린 문장 먼저', pg.locator('#phList .ph').count()==10 and first=='air2', first)
    pg.evaluate("window.__sayErr='not-allowed'")
    pg.click('#tabs [data-t=test]'); pg.click('#tGo')
    for i in range(10):
        pg.wait_for_selector('#tMic')
        q = pg.evaluate("""()=>{const t=document.querySelector('#tBox .task').textContent;return __jp.PH.filter(p=>t.includes('「'+p.t+'」'))[0].a[0]}""")
        pg.click('#tMic'); pg.wait_for_selector('#tOut .typed input')
        pg.fill('#tOut .typed input', q if i<7 else 'ぜんぜんちがう'); pg.locator('#tOut .typed button').click()
        pg.wait_for_selector('#tOut .btn.main'); pg.locator('#tOut .btn.main').click()
    t = pg.inner_text('#tBox')
    pg.evaluate("window.__sayErr=null")
    ok('12 시험 7 / 10', '7 / 10' in t, t[:30])
    ok('12 시험 결과 줄 10개', pg.locator('#tBox .res').count()==10)
    ok('12 시험 넘침 0', ov()<=0)
    pg.click('#tFam'); pg.wait_for_timeout(300)
    ok('13 가족 카드 4장', pg.locator('#famBox .fc').count()==4)
    jh = pg.locator('#famBox .fc').nth(1).inner_text()
    ok('13 아빠 카드: 시험 최근 7/10 · 문장 57', '최근 7/10' in jh and '1번 봄' in jh and '/ 57' in jh, jh.replace('\n',' | ')[:200])
    ok('13 엄마 카드: 아직 안 봄', '아직 안 봄' in pg.locator('#famBox .fc').nth(0).inner_text())
    ok('13 가족 넘침 0', ov()<=0)
    ok('14 페이지 오류 0', not errs, errs[:3])
    pg.set_viewport_size({'width':1280,'height':900}); pg.wait_for_timeout(200)
    ok('15 1280 넘침 0', ov()<=0)
    # 여행 페이지 단추
    pg.set_viewport_size({'width':390,'height':844})
    pg.goto(BASE + 'index.html'); pg.wait_for_timeout(500)
    a = pg.locator('.vnav a.j')
    ok('16 여행 페이지 「일본어 공부」 단추', a.count()==1 and a.get_attribute('href')=='study.html')
    ok('16 여행 페이지 390 넘침 0', ov()<=0, ov())
    bb = a.bounding_box(); ok('16 단추 높이 44 이상', bb and bb['height']>=44, bb)
    # 17 자동 따라 하기 · 글자 자동 넘기기 · 힌트 · 제미나이 단추
    import re as _re
    pg.set_viewport_size({'width':390,'height':844})
    pg.goto(BASE + 'study.html#study'); pg.wait_for_timeout(500)
    pg.evaluate("window.__say=null; window.__sayErr=null")
    pg.click('#autoGo'); pg.wait_for_timeout(9000)
    st = pg.inner_text('#autoBox .muted.num') if pg.locator('#autoBox .muted.num').count() else ''
    m = _re.search(r'오늘 (\d+)문장 · 맞음 (\d+)', st)
    ok('17 자동 따라 하기 저절로 2문장 이상 맞음', bool(m) and int(m.group(2))>=2, st)
    ok('17 자동 중 넘침 0', ov()<=0, ov())
    pg.click('#tabs [data-t=kana]'); pg.wait_for_timeout(300)
    ok('17 다른 탭 가면 자동 멈춤', pg.locator('#autoBox').is_hidden())
    pg.click('#kAuto'); pg.wait_for_timeout(2600)
    h = pg.inner_text('#kHint')
    ok('18 글자 자동 넘기기 힌트 보임', '→' in h or '소리' in h, h[:40])
    pg.click('#kAuto'); ok('18 멈추기', '▶' in pg.inner_text('#kAuto'))
    miss = pg.evaluate("""()=>{let m=[];['h','k'].forEach(t=>['b','d'].forEach(s=>{document.querySelector('#kType [data-v='+t+']').click();document.querySelector('#kSet [data-v='+s+']').click();
      document.querySelectorAll('#kGrid [data-c]').forEach(b=>{b.click();const x=document.getElementById('kHint').textContent;if(!/→|소리/.test(x))m.push(b.dataset.c)})}));return m}""")
    ok('18 글자 142자 모두 힌트 있음', not miss, miss[:10])
    pg.click('#tabs [data-t=study]')
    pg.click('#chatGo'); pg.wait_for_timeout(300)
    ok('19 🤖 대화 칸 열림 · 장면 10개(쇼핑·면세·🎲 포함)', pg.locator('#chatBox [data-cs]').count()==10 and pg.locator('#chatBox [data-cs=shp]').count()==1)
    pg.click('#chatBox [data-cs=cvs]'); pg.wait_for_timeout(200)
    ok('19 점원 첫 마디 바로(한글 발음 크게)', len(pg.inner_text('#chatBox .cl .pr2'))>3 and pg.locator('#chMic').count()==1)
    pg.click('#chHintB'); ok('19 💡 대답 후보 2개', pg.locator('#chHint [data-h]').count()==2 and pg.locator('#chHint').is_visible())
    ok('19 대화 중 넘침 0', ov()<=0, ov())
    pg.click('#chatGo'); ok('19 닫기', pg.locator('#chatBox').is_hidden())
    ok('19 옛 복사 단추 없음', pg.locator('#gemLink').count()==0 and pg.locator('#liveCopy').count()==0)
    ok('19 페이지 오류 0 (자동 포함)', not errs, errs[:3])
    # 20 앱 안 브라우저 → 크롬·사파리로 / 인식 없는 브라우저 안내 / 마이크 막힘 안내
    for ua, want in [('Mozilla/5.0 (Linux; Android 14; SM-S911N; wv) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36 KAKAOTALK 10.4.0', 'kakaotalk://web/openExternal'),
                     ('Mozilla/5.0 (Linux; Android 14; SM-S911N; wv) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36 Instagram 300.0', 'intent://'),
                     ('Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 KAKAOTALK 10.4.0', 'kakaotalk://web/openExternal')]:
        c2 = b.new_context(viewport={'width':390,'height':844}, user_agent=ua); c2.route('**/cdn.jsdelivr.net/**', lambda r: r.abort()); c2.add_init_script("try{sessionStorage.setItem('jpOut','1')}catch(e){}")
        p2 = c2.new_page(); e2=[]; p2.on('pageerror', lambda e: e2.append(str(e)))
        p2.goto(BASE + 'study.html'); p2.wait_for_timeout(600)
        u = p2.evaluate('window.__jpOutside && window.__jpOutside()') or ''
        ok('20 앱 안 브라우저 → ' + want.split(':')[0] + ' 로 넘김 주소', u.startswith(want), u[:50])
        ok('20 앱 안 안내 띠 보임', p2.locator('#micBan').count()==1 and '마이크' in p2.inner_text('#micBan'))
        ok('20 오류 0 · 넘침 0', not e2 and p2.evaluate('document.documentElement.scrollWidth-innerWidth')<=0, e2[:2])
        c2.close()
    # 21 인식 없는 브라우저 / 인식 서비스 막힘 → 녹음(가짜 마이크) → 받아쓰기 서버(가짜 응답) → 같은 채점
    import base64
    for kind, init in [('인식 없음', "delete window.webkitSpeechRecognition; delete window.SpeechRecognition; window.webkitSpeechRecognition=undefined; window.SpeechRecognition=undefined;"),
                       ('서비스 막힘', FAKE + "window.__sayErr='service-not-allowed';")]:
        c3 = b.new_context(viewport={'width':390,'height':844}, permissions=['microphone']); c3.route('**/cdn.jsdelivr.net/**', lambda r: r.abort())
        # 가짜 마이크 = 1.5초 「아—」 뒤 조용 (말하고 멈춤 흉내)
        c3.add_init_script(init + """;navigator.mediaDevices.getUserMedia=async()=>{const ac=new AudioContext();await ac.resume();const o=ac.createOscillator(),g=ac.createGain();g.gain.value=0.5;o.connect(g);const d=ac.createMediaStreamDestination();g.connect(d);o.start();setTimeout(()=>{g.gain.value=0},1500);return d.stream};""")
        sent = []; mode = {'v': 'ok'}
        def stt(r):
            if r.request.method == 'OPTIONS': return r.fulfill(status=200, headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'content-type'}, body='ok')
            sent.append(json.loads(r.request.post_data or '{}'))
            if mode['v'] == 'ok': r.fulfill(status=200, headers={'Access-Control-Allow-Origin':'*'}, content_type='application/json', body=json.dumps({'text':'はい、観光です'}))
            else: r.fulfill(status=503, headers={'Access-Control-Allow-Origin':'*'}, content_type='application/json', body='{"error":"no-key"}')
        c3.route('**/functions/v1/jp-stt', stt)
        p3 = c3.new_page(); e3 = []; p3.on('pageerror', lambda e: e3.append(str(e)))
        p3.goto(BASE + 'study.html'); p3.wait_for_timeout(500)
        if kind == '인식 없음': ok('20 인식 없는 브라우저 → 안내 띠 없음(녹음으로 됨)', p3.locator('#micBan').count()==0)
        p3.click('[data-w=dad]'); p3.click('#tabs [data-t=study]')
        p3.locator('[data-p=air1] [data-mic]').click()
        try: p3.wait_for_function("document.querySelector('[data-p=air1] .out').innerText.includes('맞았어요')", timeout=15000); good = True
        except Exception: good = False
        a = sent[0] if sent else {}
        raw = base64.b64decode(a.get('audio','')) if a.get('audio') else b''
        ok(f'21 {kind} → 녹음 받아쓰기로 맞음', good, p3.inner_text('[data-p=air1] .out')[:40])
        ok(f'21 {kind} 보낸 소리 = wav 16kHz · 크기 적당', raw[:4]==b'RIFF' and raw[8:12]==b'WAVE' and int.from_bytes(raw[24:28],'little')==16000 and 20000 < len(raw) < 520000 and a.get('mime')=='audio/wav', (len(raw), a.get('mime')))
        mode['v'] = 'down'
        p3.locator('[data-p=air2] [data-mic]').click()
        try: p3.wait_for_selector('[data-p=air2] .typed input', timeout=15000); fb = True
        except Exception: fb = False
        ok(f'21 {kind} 서버 안 될 때 → 입력칸 + 안내', fb and '받아쓰기 서버' in p3.inner_text('[data-p=air2] .out'))
        ok(f'21 {kind} 오류 0', not e3, e3[:2])
        c3.close()
    # 22 🤖 대화: 가짜 마이크 → 녹음 → 가짜 서버(mode chat) → 맞음→다음 말 / 2번 틀림→모범 답·다음 / 끝→도장 · 서버 실패 안내
    c4 = b.new_context(viewport={'width':390,'height':844}, permissions=['microphone']); c4.route('**/cdn.jsdelivr.net/**', lambda r: r.abort())
    c4.add_init_script("""navigator.mediaDevices.getUserMedia=async()=>{const ac=new AudioContext();await ac.resume();const o=ac.createOscillator(),g=ac.createGain();g.gain.value=0.5;o.connect(g);const d=ac.createMediaStreamDestination();g.connect(d);o.start();setTimeout(()=>{g.gain.value=0},1200);return d.stream};""")
    sent4 = []; seq = [True, False, False, 'fin', 'down']
    def L(ja): return {'ja': ja, 'pron': '하이', 'ko': '뜻'}
    def chat(r):
        if r.request.method == 'OPTIONS': return r.fulfill(status=200, headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'content-type'}, body='ok')
        sent4.append(json.loads(r.request.post_data or '{}')); v = seq[min(len(sent4)-1, len(seq)-1)]
        if v == 'down': return r.fulfill(status=503, headers={'Access-Control-Allow-Origin':'*'}, content_type='application/json', body='{"error":"no-key"}')
        body = {'heard':'はい、お願いします','ok': v is True or v=='fin','fix_ko':'좋아요','model':L('はい、お願いします'),'next':L('次の言葉%d' % len(sent4)),'hints':[L('はい'),L('いいえ')],'finished': v=='fin'}
        r.fulfill(status=200, headers={'Access-Control-Allow-Origin':'*'}, content_type='application/json', body=json.dumps(body))
    c4.route('**/functions/v1/jp-stt', chat)
    p4 = c4.new_page(); e4 = []; p4.on('pageerror', lambda e: e4.append(str(e)))
    p4.goto(BASE + 'study.html'); p4.wait_for_timeout(500)
    p4.click('[data-w=mom]'); p4.click('#tabs [data-t=study]'); p4.click('#chatGo'); p4.click('#chatBox [data-cs=pay]')
    first = p4.inner_text('#chatBox .cl .ja2')
    p4.click('#chMic')
    try: p4.wait_for_function("document.querySelector('#chatBox .cl .ja2') && document.querySelector('#chatBox .cl .ja2').innerText.includes('次の言葉1')", timeout=15000); g1 = True
    except Exception: g1 = False
    a = sent4[0] if sent4 else {}
    raw = base64.b64decode(a.get('audio','')) if a.get('audio') else b''
    ok('22 맞음 → 점원 다음 말로 넘어감', g1, p4.inner_text('#chatBox')[:60])
    ok('22 보낸 것 = mode chat · 장면 · 점원 말 · wav', a.get('mode')=='chat' and a.get('scene')=='계산' and a.get('clerk',{}).get('ja')==first and raw[:4]==b'RIFF', (a.get('scene'), len(raw)))
    ok('22 진행 점 2번째', p4.inner_text('#chatBox .cdots').startswith('●●'))
    p4.click('#chMic'); p4.wait_for_function("document.getElementById('chOut').innerText.includes('다시 해 봐요')", timeout=15000)
    ok('22 1번 틀림 → 모범 답 + 다시', p4.locator('#chOut .cl.me').count()==1 and p4.locator('#chGo').count()==0)
    p4.click('#chMic')
    try: p4.wait_for_selector('#chGo', timeout=15000); g2 = True
    except Exception: g2 = False
    ok('22 2번 틀림 → 따라 읽고 「다음 ▶」', g2)
    p4.click('#chGo'); p4.wait_for_timeout(200)
    ok('22 다음 ▶ → 점원 다음 말 + 기록에 이전 대화', '次の言葉3' in p4.inner_text('#chatBox .cl .ja2'))
    p4.click('#chMic')
    try: p4.wait_for_selector('#chatBox .stamp', timeout=15000); g3 = True
    except Exception: g3 = False
    ok('22 끝 → 도장', g3)
    ok('22 history 넘김(최근 대화 글만)', len(sent4)>=4 and len(sent4[3].get('history',[]))==2 and all('audio' not in h for h in sent4[3].get('history',[])), sent4[3].get('history') if len(sent4)>3 else None)
    p4.click('#chAgain'); import time as _t; n0=len(sent4); p4.click('#chMic'); p4.wait_for_timeout(700)
    lbl = p4.inner_text('#chMic'); t1=_t.time(); p4.click('#chMic')
    try: p4.wait_for_function("document.getElementById('chOut').innerText.includes('서버에 연결을 못')", timeout=15000); g4 = True
    except Exception: g4 = False
    ok('22 서버 안 될 때 안내', g4)
    ok('22 녹음 중 초 표시 + 다시 누르면 바로 보냄', '초' in lbl and len(sent4)==n0+1 and _t.time()-t1 < 3, (lbl, round(_t.time()-t1,1)))
    ok('22 몇 번째 보냄(turn)', [x.get('turn') for x in sent4[:4]]==[1,2,2,3], [x.get('turn') for x in sent4[:4]])
    p4.click('#tabs [data-t=fam]'); p4.wait_for_timeout(300)
    ok('22 가족 탭에 🤖 대화 횟수', '🤖 대화' in p4.inner_text('#famBox') and '끝낸 장면 1번' in p4.inner_text('#famBox'))
    ok('22 넘침 0 · 오류 0', p4.evaluate('document.documentElement.scrollWidth-innerWidth')<=0 and not e4, e4[:2])
    c4.close()
    # 23 💴 값 듣기 + 아이들 병원 빼기 + 가족 카드 글자 숫자
    c5 = b.new_context(viewport={'width':390,'height':844}); c5.route('**/cdn.jsdelivr.net/**', lambda r: r.abort()); c5.add_init_script(FAKE)
    p5 = c5.new_page(); e5 = []; p5.on('pageerror', lambda e: e5.append(str(e)))
    p5.goto(BASE + 'study.html'); p5.wait_for_timeout(500)
    y = p5.evaluate("()=>[300,600,800,1000,3000,8000,1280,4,14,104,9990,10000,12345,23800].map(n=>__yen(n).k)")
    want = ['さんびゃくえん','ろっぴゃくえん','はっぴゃくえん','せんえん','さんぜんえん','はっせんえん','せんにひゃくはちじゅうえん','よえん','じゅうよえん','ひゃくよえん','きゅうせんきゅうひゃくきゅうじゅうえん','いちまんえん','いちまんにせんさんびゃくよんじゅうごえん','にまんさんぜんはっぴゃくえん']
    ok('23 값 읽기 14개(300·600·800·3000·8000·4엔 등) 맞음', y == want, [(a,b2) for a,b2 in zip(y,want) if a!=b2][:3])
    ok('23 한글 발음', p5.evaluate("__yen(1280).p") == '센 니햐쿠 하치쥬- 엔')
    p5.click('[data-w=dad]'); p5.click('#tabs [data-t=study]'); p5.click('#priceGo'); p5.wait_for_timeout(200)
    ok('24 💴 누르면 먼저 숫자 배우기 1단계(1~10, 4·7 주황)', '숫자 배우기 1/6' in p5.inner_text('#priceBox') and p5.locator('#priceBox .nbox button').count()==10 and p5.locator('#priceBox .nbox button.warn').count()==2)
    p5.click('#priceBox .nbox [data-j="3"]'); p5.wait_for_timeout(100); ok('24 누르면 그 숫자 소리', (p5.evaluate("window.__lastSpeak")) == 'よん')
    for _ in range(2): p5.click('#lNext'); p5.wait_for_timeout(80)
    ok('24 3단계 100 단위 · 300·600·800 주황', '3/6' in p5.inner_text('#priceBox') and [b2.get_attribute('class') for b2 in p5.locator('#priceBox .nbox button.warn').all()].__len__()==3 and '삼뱌쿠' in p5.inner_text('#priceBox'))
    for _ in range(3): p5.click('#lNext'); p5.wait_for_timeout(80)
    ok('24 6단계 합치기 · 덩어리 나누기', '6/6' in p5.inner_text('#priceBox') and p5.evaluate("__pieces('せんにひゃくはちじゅうえん').join('|')") == 'せん|にひゃく|はちじゅう|えん' and p5.evaluate("__pieces('いちまんにせんはっぴゃくえん').join('|')") == 'いちまん|にせん|はっぴゃく|えん', p5.evaluate("__pieces('いちまんにせんはっぴゃくえん').join('|')"))
    p5.click('#lPrev'); ok('24 ◀ 이전', '5/6' in p5.inner_text('#priceBox')); p5.click('#lNext')
    p5.click('#lNext'); p5.wait_for_timeout(150)
    ok('24 마지막 → 듣기 평가 시작 · 📘 다시 배우기 단추', p5.locator('#pOpt [data-n]').count()==4 and p5.locator('#pBack').count()==1)
    opts = p5.evaluate("[...document.querySelectorAll('#pOpt [data-n]')].map(b=>+b.dataset.n)")
    said = p5.evaluate("window.__lastSpeak||''")
    ok('23 보기 4개 · 서로 다름 · 점원 말 소리', len(opts)==4 and len(set(opts))==4 and 'えん' in said, (opts, said))
    right = 0
    for i in range(6):
        n = p5.evaluate("(()=>{const s=window.__lastSpeak||'';const o=[...document.querySelectorAll('#pOpt [data-n]')].map(b=>+b.dataset.n);return o.filter(x=>s.includes(__yen(x).k)).sort((x,y)=>__yen(y).k.length-__yen(x).k.length)[0]})()")
        p5.click(f'#pOpt [data-n="{n}"]'); p5.wait_for_timeout(100)
        right += 1 if '맞았어요' in p5.inner_text('#pOut') else 0
        p5.click('#pNx'); p5.wait_for_timeout(100)
    ok('23 들린 값 고르면 맞음 6/6 · 5연속이면 보통으로', right == 6 and p5.get_attribute('#pLv button.on','data-v') == '1', (right, p5.get_attribute('#pLv button.on','data-v')))
    n = p5.evaluate("(()=>{const s=window.__lastSpeak||'';const o=[...document.querySelectorAll('#pOpt [data-n]')].map(b=>+b.dataset.n);return o.find(x=>!s.includes(__yen(x).k))})()")
    p5.click(f'#pOpt [data-n="{n}"]'); p5.wait_for_timeout(100)
    ok('23 틀리면 한 번 더 기회', '한 번 더' in p5.inner_text('#pOut'))
    p5.click('#chatGo'); ok('23 대화 열면 값 듣기 닫힘', p5.locator('#priceBox').is_hidden())
    p5.click('#chatGo')
    kid = {}
    for w in ['mom','js','jh']:
        p5.click(f'[data-w={w}]'); p5.wait_for_timeout(150); kid[w] = p5.locator('#scn [data-s=cli]').count()
    ok('23 병원 장면 = 엄마만 보임, 준선·지혜 안 보임', kid == {'mom':1,'js':0,'jh':0}, kid)
    p5.click('[data-w=mom]'); p5.click('#scn [data-s=cli]'); p5.click('[data-w=jh]'); p5.wait_for_timeout(150)
    ok('23 엄마가 병원 보다가 지혜로 바꾸면 복습으로', p5.get_attribute('#scn button.on','data-s') == 'rev' and p5.locator('#phList [data-p^=cli]').count() == 0)
    p5.click('[data-w=mom]'); p5.click('#tabs [data-t=fam]'); p5.wait_for_timeout(200); ft = p5.inner_text('#famBox')
    ok('23 가족 카드 글자 숫자(undefined 없음) · 값 듣기 줄 · 배우기 6/6', 'undefined' not in ft and '💴 값 듣기' in ft and '배우기 6/6' in ft, ft[:80])
    ok('23 오류 0 · 넘침 0', not e5 and p5.evaluate('document.documentElement.scrollWidth-innerWidth') <= 0, e5[:2])
    c5.close()
    # 25 🎌 학습용돈 — 하루 한도 = 남은 돈 ÷ 남은 날(100엔 올림) · 마지막 날 남은 돈 전부 · 출발일 0 · 같은 미션 하루 1번·모두 4번 · 엄마 0
    c6 = b.new_context(viewport={'width':390,'height':844}); c6.route('**/cdn.jsdelivr.net/**', lambda r: r.abort()); c6.add_init_script(FAKE)
    p6 = c6.new_page(); e6 = []; p6.on('pageerror', lambda e: e6.append(str(e)))
    p6.goto(BASE + 'study.html'); p6.wait_for_timeout(500)
    p6.click('[data-w=js]'); p6.evaluate("window.__TODAY='2026-12-01'")
    a1 = p6.evaluate("__allow.today()")
    ok('25 12/1 오늘 한도 = 5000÷7일 → 800', a1['cap'] == 800 and a1['left'] == 7, a1)
    g = p6.evaluate("[__allow.give('kh',100),__allow.give('kh',100),__allow.give('kh',100)]")
    ok('25 같은 공부 같은 날 세 번 → 두 번만', g == [100, 100, 0], g)
    g = p6.evaluate("['t','pt','c:cvs','c:pay'].map(m=>__allow.give(m,300))")
    ok('25 하루 한도 넘김 0 (200+300+300 = 800)', g == [300, 300, 0, 0] and p6.evaluate("__allow.today().got") == 800, g)
    p6.evaluate("window.__TODAY='2026-12-02'"); a2 = p6.evaluate("__allow.today()")
    ok('25 12/2 = 남은 4200÷6일 → 700', a2['cap'] == 700 and a2['rem'] == 4200, a2)
    n4 = []
    for d in ['02','03','04','05','06','07']:
        p6.evaluate("window.__TODAY='2026-12-" + d + "'"); n4 += p6.evaluate("[__allow.give('kk',100),__allow.give('kk',100)]")
    p6.evaluate("__allow.A.perDay=3"); n4.append(p6.evaluate("__allow.give('kk',100)")); p6.evaluate("__allow.A.perDay=2")
    ok('25 같은 공부 하루 2번씩 6일 = 12번 받음 · 13번째 0', n4 == [100]*12 + [0], n4)
    a7 = p6.evaluate("__allow.today()")
    ok('25 마지막 날(12/7) 한도 = 남은 돈 전부', a7['cap'] == a7['rem'] == 5000-800-1000 and a7['left'] == 1, a7)
    gs = p6.evaluate("['c:eat','c:htl','c:sta','c:taxi','c:phr','c:shp','c:road','s:air','s:sta','s:htl','s:eat','s:cvs','s:pay','s:shp','s:phr','s:taxi','s:road','s:sos','nl'].map(m=>__allow.give(m,300))")
    ok('25 마지막 날 다 받으면 5,000엔에서 멈춤', p6.evaluate("__allow.today().total") == 5000 and p6.evaluate("__allow.today().can") == 0, (sum(gs), gs))
    p6.evaluate("window.__TODAY='2026-12-08'"); a8 = p6.evaluate("__allow.today()")
    ok('25 출발일(12/8)부터 0', a8['cap'] == 0 and a8['after'] and p6.evaluate("__allow.give('kh',100)") == 0, a8)
    p6.click('[data-w=mom]'); p6.evaluate("window.__TODAY='2026-12-03'")
    ok('25 엄마는 0', p6.evaluate("__allow.give('kh',100)") == 0)
    A = p6.evaluate("__allow.A"); AP, AC, AT = A['practice'], A['chat'], A['test']
    full = p6.evaluate("(()=>{let s=0;__allow.list(true).forEach(g=>g[2].forEach(m=>s+=__allow.A[m[2]]));return s*__allow.A.max})()")
    ok('27 아이 공부 '+str(A['n'])+'가지 × 12번 다 해야 5,000엔, 11번씩이면 모자람 (연습 '+str(AP)+' · 대화 '+str(AC)+' · 시험 '+str(AT)+')', A['n'] == 14 and A['max'] == 12 and full >= 5000 and full * 11 / 12 < 5000 and AP < AC < AT, (A, full))
    # 실제로 해서 받기: 지혜 · 💴 값 듣기 10문제 다 맞힘 → 300 · 계산 장면 문장 다 맞힘 → 100
    p6.click('[data-w=jh]'); p6.evaluate("window.__TODAY='2026-12-03'")
    ok('26 아이는 탭 2개(글자·단계별 공부)', p6.locator('#tabs button:visible').count() == 2 and p6.locator('#tabs [data-t=msn]').is_visible())
    p6.click('#tabs [data-t=msn]'); p6.click('#msnList [data-go="pt"]'); p6.wait_for_timeout(200)
    ok('26 단계 「하기」 → 값 듣기 바로 · 위에 「단계별 공부 목록으로」', p6.locator('#pOpt [data-n]').count() == 4 and p6.locator('#kidBack').is_visible() and p6.get_attribute('#tabs button.on', 'data-t') == 'msn')
    for i in range(10):
        n = p6.evaluate("(()=>{const s=window.__lastSpeak||'';const o=[...document.querySelectorAll('#pOpt [data-n]')].map(b=>+b.dataset.n);return o.filter(x=>s.includes(__yen(x).k)).sort((x,y)=>__yen(y).k.length-__yen(x).k.length)[0]})()")
        p6.click('#pOpt [data-n="' + str(n) + '"]'); p6.wait_for_timeout(60); p6.click('#pNx'); p6.wait_for_timeout(60)
    p6.wait_for_timeout(800); jh = p6.evaluate("JSON.parse(localStorage.getItem('jp.jh')||'{}').allow||[]")
    ok('25 값 듣기 10문제 맞히면 학습용돈 = 시험 값', [x['m'] for x in jh] == ['pt'] and jh[0]['yen'] == AT and jh[0]['d'] == '2026-12-03', jh)
    p6.click('#kidBack'); p6.click('#msnList [data-go="s:pay"]'); p6.wait_for_timeout(150)
    sc = p6.evaluate("[...document.querySelectorAll('#scn [data-s]')].map(b=>b.dataset.s).join(',')")
    ok('26 아이 장면 = 복습·식당·편의점·계산·쇼핑·급할 때만', sc == 'rev,eat,cvs,pay,shp,sos', sc)
    ans = p6.evaluate("__jp.PH.filter(p=>p.s==='pay').map(p=>[p.id,p.a[0]])")
    for pid, a in ans:
        p6.evaluate("window.__say=" + json.dumps([a])); p6.click('#phList [data-p="' + pid + '"] [data-mic]'); p6.wait_for_timeout(120)
    p6.evaluate("window.__say=null"); p6.wait_for_timeout(800)
    jh = p6.evaluate("JSON.parse(localStorage.getItem('jp.jh')||'{}').allow||[]")
    ok('25 계산 장면 문장 ' + str(len(ans)) + '개 다 맞히면 100엔', 's:pay' in [x['m'] for x in jh], jh)
    p6.click('#tabs [data-t=msn]'); p6.wait_for_timeout(150); mt = p6.inner_text('#p-msn')
    ok('25 🎌 단계별 공부: 모은 돈 · 오늘 한도 줄 · 받은 횟수 · 5단계 · 14가지 4번씩', str(AT+AP)+'엔' in mt and '14가지 공부를 모두 12번씩' in mt and '오늘 더 받을 수 있는 돈' in mt and '받은 횟수 1/12' in mt and '5단계' in mt, mt[:160])
    ok('26 줄마다 「맞히면 💰 +N엔」 · 호텔·약국·병원·택시 없음', mt.count('맞히면 💰 +') == len(p6.locator('#msnList .mrow').all()) and '+'+str(AT)+'엔' in mt and not any(w in mt for w in ['호텔','약국','병원','택시']), mt.count('맞히면'))
    p6.click('#msnList [data-go="c:cvs"]'); p6.wait_for_timeout(150)
    ok('25 미션 「하기」 → 그 대화 장면 바로 열림', not p6.locator('#chatBox').is_hidden() and '편의점' in p6.inner_text('#chatBox'))
    p6.click('[data-w=mom]'); p6.click('#tabs [data-t=fam]'); p6.wait_for_timeout(150); ft = p6.inner_text('#famBox')
    ok('25 가족 카드 🎌 학습용돈 (아이 2명만)', ft.count('🎌 학습용돈') == 2 and str(AT+AP)+' / 5,000엔' in ft, ft[-200:])
    ok('25 오류 0 · 엄마 탭 5개 · 넘침 0', not e6 and p6.evaluate('document.documentElement.scrollWidth-innerWidth') <= 0 and p6.locator('#tabs button:visible').count() == 5, e6[:2])
    p6.click('#tabs [data-t=fam]'); p6.click('[data-w=js]'); p6.wait_for_timeout(150)
    ok('26 가족 탭 보다가 아이로 바꾸면 단계별 공부로', p6.get_attribute('#tabs button.on', 'data-t') == 'msn' and not p6.locator('#p-msn').is_hidden())
    c6.close()
    b.close()
print(json.dumps({'pass':sum(1 for _,c in R if c),'total':len(R)}))
