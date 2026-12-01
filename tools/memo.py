"""💬 주석 읽기·지우기 (클로드용)
python tools/memo.py            → 남은 주석 전부 (id · 시각 · 자리 · 자리 이름 · 내용)
python tools/memo.py del <id>   → 고친 주석 지우기
python tools/memo.py dump <col> → 그 묶음 전부(ledger·shop·todo·ledgerMeta) JSON"""
import json, sys, urllib.request

BASE = 'https://bpwuyrhnntlbjgkqilho.supabase.co/rest/v1/tokyo_docs'
KEY = 'sb_publishable_ULOt_kHQlZhQ8f13PA9-0g_Wnb85ocQ'
H = {'apikey': KEY, 'Authorization': 'Bearer ' + KEY}
sys.stdout.reconfigure(encoding='utf-8')

def call(url, method='GET'):
    with urllib.request.urlopen(urllib.request.Request(url, method=method, headers=H)) as r:
        b = r.read()
        return json.loads(b) if b else None

a = sys.argv[1:]
if a[:1] == ['del']:
    call(BASE + '?col=eq.memo&id=eq.' + a[1], 'DELETE'); print('지움', a[1])
elif a[:1] == ['dump']:
    print(json.dumps(call(BASE + '?col=eq.%s&select=id,data,updated_at' % a[1]), ensure_ascii=False, indent=1))
else:
    rows = call(BASE + '?col=eq.memo&select=id,data')
    rows.sort(key=lambda x: x['data'].get('at', ''))
    print('주석', len(rows), '개')
    for x in rows:
        d = x['data']; print('-', x['id'], d.get('at', '')[:16], d.get('place', ''), '|', d.get('label', ''), '|', d.get('text', ''))
