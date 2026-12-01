"""기본값 넣기 — index.html 안 lgSeed·tdSeed·spSeed 를 Supabase tokyo_docs 에 넣는다.
이미 있는 줄은 건드리지 않음(ignore-duplicates) → 사장님이 고친 값은 안 덮임.
규칙(12-01 사장님 「ㅇㅇ」): g10·g19·g21 = 0엔(아이 몫은 아이 용돈으로), kid1·kid2 = 각 15,500엔.
사용: python tools/seed.py          (--dry 는 보내지 않고 개수만)"""
import io, json, re, sys, urllib.request, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL = 'https://bpwuyrhnntlbjgkqilho.supabase.co/rest/v1/tokyo_docs'
KEY = 'sb_publishable_ULOt_kHQlZhQ8f13PA9-0g_Wnb85ocQ'

c = io.open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
def seed(name):
    m = re.search(r'id="%s">(.*?)</script>' % name, c, re.S)
    return json.loads(m.group(1).replace('<\\/', '</'))

rows = []
for col, name in (('ledger', 'lgSeed'), ('todo', 'tdSeed'), ('shop', 'spSeed')):
    for r in seed(name):
        i = r.pop('id')
        if col == 'ledger' and i in ('g10', 'g19', 'g21'):
            r['unit'] = 0; r['plan'] = 0
            r['memo'] = (r.get('memo') or '') + ' · 아이 몫은 🧒 아이 용돈(준선·지혜)으로 옮김'
        if col == 'ledger' and i in ('kid1', 'kid2'):
            r['unit'] = 15500; r['qty'] = 1; r['plan'] = 15500
        rows.append({'col': col, 'id': i, 'data': r})
rows.append({'col': 'ledgerMeta', 'id': 'rate', 'data': {'rate': 850}})

ids = {r['id'] for r in rows if r['col'] == 'ledger'}
for k in ('kid1', 'kid2'):
    if k not in ids: sys.exit('lgSeed 에 %s 없음' % k)
cnt = {}
for r in rows: cnt[r['col']] = cnt.get(r['col'], 0) + 1
print(cnt, '합계', len(rows), '· 가계부 예산', sum(r['data'].get('plan', 0) for r in rows if r['col'] == 'ledger'), '엔')
if '--dry' in sys.argv: sys.exit(0)

req = urllib.request.Request(URL, data=json.dumps(rows, ensure_ascii=False).encode('utf-8'), method='POST', headers={
    'apikey': KEY, 'Authorization': 'Bearer ' + KEY, 'Content-Type': 'application/json',
    'Prefer': 'resolution=ignore-duplicates,return=minimal'})
with urllib.request.urlopen(req) as res:
    print('보냄', res.status)
