"""💬 댓글 읽기·답·해결 (클로드용) — 저장 = tokyo_docs col='memo' {at,place,label,text,who,parent,done}
python tools/memo.py                → 안 끝난 댓글 (id · 시각 · 누가 · 자리 이름 · 내용, 답은 들여 씀)
python tools/memo.py all            → 해결된 것까지 전부
python tools/memo.py reply <id> <글> → 클로드 답 달고 원 댓글 「해결됨」 (사장님 12-01 「응 + a」: 지우지 않음)
python tools/memo.py done <id>      → 답 없이 해결됨만
python tools/memo.py undone <id>    → 해결됨 되돌리기
python tools/memo.py del <id>       → 지우기 (시험 줄 정리용 — 가족 댓글엔 쓰지 않음)
python tools/memo.py dump <col>     → 그 묶음 전부(ledger·shop·todo·ledgerMeta·memo) JSON"""
import json, sys, time, random, string, urllib.request
from datetime import datetime, timezone

BASE = 'https://bpwuyrhnntlbjgkqilho.supabase.co/rest/v1/tokyo_docs'
RPC = 'https://bpwuyrhnntlbjgkqilho.supabase.co/rest/v1/rpc/tokyo_patch'
KEY = 'sb_publishable_ULOt_kHQlZhQ8f13PA9-0g_Wnb85ocQ'
H = {'apikey': KEY, 'Authorization': 'Bearer ' + KEY, 'Content-Type': 'application/json'}
sys.stdout.reconfigure(encoding='utf-8')


def call(url, method='GET', body=None, extra=None):
    h = dict(H, **(extra or {}))
    data = json.dumps(body).encode() if body is not None else None
    with urllib.request.urlopen(urllib.request.Request(url, data=data, method=method, headers=h)) as r:
        b = r.read()
        return json.loads(b) if b else None


def rows():
    r = call(BASE + '?col=eq.memo&select=id,data')
    r.sort(key=lambda x: x['data'].get('at', ''))
    return r


def patch(i, p):
    call(RPC, 'POST', {'c': 'memo', 'i': i, 'p': p})


def now():
    return datetime.now(timezone.utc).isoformat(timespec='milliseconds').replace('+00:00', 'Z')


def show(everything):
    r = rows()
    top = [x for x in r if not x['data'].get('parent')]
    live = [x for x in top if not x['data'].get('done')]
    print('댓글', len(live), '개 남음 · 해결', len(top) - len(live), '개')
    for x in (top if everything else live):
        d = x['data']
        print('-', x['id'], d.get('at', '')[:16], d.get('who', '?'), '| 해결됨' if d.get('done') else '|',
              d.get('place', ''), '|', d.get('label', ''), '|', d.get('text', ''))
        for y in r:
            if y['data'].get('parent') == x['id']:
                e = y['data']
                print('    ↳', y['id'], e.get('at', '')[:16], e.get('who', '?'), '|', e.get('text', ''))


a = sys.argv[1:]
if a[:1] == ['reply']:
    pid, text = a[1], ' '.join(a[2:]).strip()
    assert text, '글이 비었어요'
    par = next(x for x in rows() if x['id'] == pid)['data']
    nid = 'c' + format(int(time.time() * 1000), 'x') + ''.join(random.choices(string.ascii_lowercase + string.digits, k=5))
    call(BASE, 'POST', {'col': 'memo', 'id': nid, 'data': {
        'at': now(), 'place': par.get('place', ''), 'label': par.get('label', ''),
        'text': text, 'who': '클로드', 'parent': pid, 'done': False}}, {'Prefer': 'return=minimal'})
    patch(pid, {'done': True})
    print('답 달고 해결됨', pid, '←', nid)
elif a[:1] == ['done']:
    patch(a[1], {'done': True}); print('해결됨', a[1])
elif a[:1] == ['undone']:
    patch(a[1], {'done': False}); print('되돌림', a[1])
elif a[:1] == ['del']:
    call(BASE + '?col=eq.memo&id=eq.' + a[1], 'DELETE'); print('지움', a[1])
elif a[:1] == ['dump']:
    print(json.dumps(call(BASE + '?col=eq.%s&select=id,data,updated_at' % a[1]), ensure_ascii=False, indent=1))
else:
    show(a[:1] == ['all'])
