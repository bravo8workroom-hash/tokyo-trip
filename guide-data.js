/* 📍 도쿄 정보 — guide.html 자료 (2026-12-02 처음 만듦)
   r = 권역: kura 쿠라마에·아사쿠사(호텔 근처) · sensoji 센소지·나카미세 · ueno 우에노 · shibuya 시부야 · harajuku 하라주쿠·오모테산도 · etc 그 밖
   ig = 인스타 근거 [{c:게시물코드, u:계정, l:좋아요, m:댓글, s:공유(보이면)}] — 좋아요 많은 순
   course = 여행 코스에 이미 있음 · inList = 쇼핑 리스트에 이미 있음
   src = [이름, 주소] · 날짜 = 조회일 */
window.GUIDE = window.GUIDE || {};
GUIDE.asof = '2026-12-02';
GUIDE.regions = [
  {k:'kura', l:'🏨 쿠라마에·아사쿠사'},
  {k:'sensoji', l:'⛩ 센소지·나카미세'},
  {k:'ueno', l:'🐼 우에노'},
  {k:'shibuya', l:'🚦 시부야'},
  {k:'harajuku', l:'🎀 하라주쿠'},
  {k:'etc', l:'🗼 그 밖'}
];
GUIDE.buyCats = [
  {k:'fashion', l:'👕 옷·패션'},
  {k:'goods', l:'🧸 잡화·소품'},
  {k:'beauty', l:'💄 화장품·뷰티'},
  {k:'food', l:'🍫 간식·식품'},
  {k:'med', l:'💊 약·생활용품'}
];

GUIDE.eats = [];
GUIDE.sights = [];
GUIDE.marts = [];
GUIDE.buys = [];
GUIDE.posts = [];

/* 🧳 귀국·교통·환전·면세 꿀팁 — hi:true = 꼭 볼 것(노랑) */
GUIDE.tips = [
  {k:'home', t:'🧳 집 갈 때 — 12/10(목)', items:[
    {h:'전날 밤 — 면세로 산 물건 한 가방에', b:'영수증·환급 안내지와 같이 모아 두고 <b>뜯거나 먹지 않기</b>. 공항 세관에서 보여 줘야 할 수 있어요. 로이스처럼 냉장 과자는 공항 면세점에서 사기.',
      src:[['관광청 리펀드 방식','https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00021.html']]},
    {h:'07:30 체크아웃 → 쿠라마에역', b:'캐리어는 들고 바로 역으로 — 엘리베이터 출구 이용. 시간이 남는 날 짐만 맡기려면 호텔 프런트(체크아웃 뒤 보관되는지는 <b>확인필요</b>) · 역 코인로커·앱 보관은 여행 페이지 「짐 맡기기」 칸.',
      src:[['여행 페이지 코스 3일 차','index.html#course']]},
    {h:'07:45 액세스 특급 — 쿠라마에 → 나리타 (갈아타기 없음)', b:'약 65~70분 · 가족 4,795엔. 전광판에서 <b>アクセス特急 · 成田空港</b> 행인지 확인하고 타기. 내리는 역 = <b>空港第2ビル(제2터미널)</b>.',
      src:[['여행 페이지 코스 3일 차','index.html#course']]},
    {h:'스카이라이너로 갈 때 (대안)', b:'쿠라마에 → 우에노오카치마치(오에도선) → 걸어서 게이세이 우에노역 → 스카이라이너(전 좌석 지정). 어른 2,580엔 · 온라인 할인 2,310엔 · 어린이 1,290엔(할인 1,150엔). 인터넷에서 산 QR은 <b>실물 표로 바꿔야</b> 타요 — 공항역 창구·발권기에서는 확실, 우에노역 발권기 교환은 후기 1건뿐(확인필요). 우리 가족은 갈아타기 없는 액세스 특급이 편해요.',
      src:[['게이세이 공식 할인 안내','https://www.keisei.co.jp/keisei/tetudou/skyliner/kr/tickets/coupon.php'],['트립닷컴 교환 방법','https://kr.trip.com/blog/skyliner/']]},
    {h:'제2터미널역 → 제3터미널 (이스타항공)', b:'이스타항공은 2025-03-30부터 <b>제3터미널</b>. 무료 셔틀 또는 걸어서 약 650m — 아이 있으면 셔틀.',
      src:[['뉴스핌 2025-02-25','https://newspim.com/news/view/20250225000201']]},
    {h:'⭐ 짐 부치기 전에 — 면세 세관 확인', hi:true, b:'출발 로비 <b>세관 키오스크에 여권</b> → 초록 = 끝 · 빨강 = 검사장에서 물건 보여 주기. 나리타는 Visit Japan Web 온라인 확인도 돼요(출발 로비 전용 와이파이, 보안검색 전까지). <b>짐을 부친 뒤에는 확인을 못 받아 환급이 안 돼요.</b>',
      src:[['관광청 자료(PDF)','https://www.mlit.go.jp/kankocho/tax-free/content/001978459.pdf'],['센트레아 안내','https://www.centrair.jp/ko/taxrefund/']]},
    {h:'체크인 → 보안검색 → 출국심사 → 면세점', b:'액체는 100mL 이하만 기내로. 11:50 출발 → 14:45 인천 제1터미널.',
      src:[['여행 페이지 코스 3일 차','index.html#course']]},
    {h:'인천 도착 — 세관', b:'1인 <b>800달러</b>까지 면세(가족 합산 안 됨) · 술은 2병·2L·400달러 이하 · 향수 100mL. 넘으면 자진신고하면 관세 30% 감면(최대 20만 원), 안 하고 걸리면 가산세 40%.',
      src:[['대한민국 정책브리핑','https://www.korea.kr/news/policyNewsView.do?newsId=148963434']]},
    {h:'집까지', b:'오후 5시 전후라 퇴근길과 겹쳐요. 공항철도·공항버스 시간은 출발 전날 한 번 확인.', src:[]}
  ]},
  {k:'money', t:'💴 엔화 바꾸기·결제', items:[
    {h:'트래블카드 한 장은 필수', b:'앱에서 원 → 엔 충전 → 가게에선 카드 결제, 현금은 편의점 ATM. <b>트래블로그 = 세븐은행 ATM</b>, <b>트래블월렛 = 이온 ATM</b>이 수수료 아끼는 짝. 다른 ATM(E-net·로손 등)은 기기 수수료 110~220엔이 붙을 수 있어요(블로그). 무료 한도·수수료는 카드 앱에서 확인.',
      src:[['다음 — 트래블로그 무료 출금','https://v.daum.net/v/zVd9A8wMSz'],['다음 — 트래블월렛 지하철','https://v.daum.net/v/ufyLZux2nV'],['innno 수수료 비교','https://innno.co.kr/2026-japan-travel-log-vs-travel-wallet-atm-fees/']]},
    {h:'현금이 꼭 필요한 곳', b:'가챠(100엔 동전) · 버스 현금 · 작은 식당 식권 자판기 · 신사 오미쿠지 · 아메요코 노점. <b>동전 지갑</b> 하나 챙기기.', src:[]},
    {h:'환율', b:'이 페이지는 <b>100엔 = 830원</b>으로 계산(2026-12-01 하나은행 매매기준율 830.30원).', src:[['여행 페이지 61판','index.html#yesan']]}
  ]},
  {k:'subway', t:'🚇 지하철 타는 법', items:[
    {h:'어른은 카드 터치로 바로 통과', hi:true, b:'2026-03-25부터 도쿄메트로·도에이 등 간토 11개 회사가 <b>신용·체크카드 터치 승차</b>(Visa·Master·JCB 등). 카드에 와이파이 모양 터치 표시가 있어야 해요. <b>어른 요금만 · 1인 1카드 · JR은 안 됨.</b> 트래블카드 터치 지원은 카드 앱에서 확인. 아이폰은 Wallet 익스프레스 모드를 켜야 빨리 통과.',
      src:[['fun-japan 2026','https://www.fun-japan.jp/ko/articlesPromotion/14474'],['도에이 공식 안내','https://www.kotsu.metro.tokyo.jp/eng/guides/contactless/']]},
    {h:'초등학생(지혜)은 어린이 교통카드', b:'터치 승차는 어른 요금이라 아이는 <b>어린이 Suica·PASMO</b>(공항역 창구에서 여권 내고) 또는 어린이 표. 중학생(준선)은 어른 요금.', src:[['여행 페이지 코스 1일 차','index.html#course']]},
    {h:'아이폰 = Welcome Suica Mobile 앱', b:'애플페이에 등록된 <b>본인 명의 카드</b>로 충전 · 한 번에 최대 2만 엔 · 남은 돈은 환불 안 됨 → 조금씩 충전.', src:[['JR동일본 앱 안내','https://www.jreast.co.jp/multi/wsmlp/index.html'],['App Store','https://apps.apple.com/app/id6738336566']]},
    {h:'패스권(도쿄 서브웨이 티켓)은 우리 코스엔 손해', b:'24시간 1,000엔 · 48시간 1,500엔 · 72시간 2,000엔(어린이 반값), 메트로·도에이만. 우리 코스 지하철은 하루 어른 <b>360엔(1일 차)·510엔(2일 차)</b>이라 그냥 터치·교통카드가 싸요.',
      src:[['도쿄메트로 공식','https://www.tokyometro.jp/tst/kr/'],['코스 요금(가족 630·875·910엔)','index.html#course']]},
    {h:'갈아탈 때', b:'메트로 ↔ 도에이 갈아타면 환승 할인 70엔(터치·교통카드 그대로). 출구는 노란 표지판 번호, 캐리어 있으면 <b>エレベーター</b> 표시 따라가기.', src:[['fun-japan 2026','https://www.fun-japan.jp/ko/articlesPromotion/14474']]}
  ]},
  {k:'bus', t:'🚌 버스 타는 법 (도에이 버스)', items:[
    {h:'앞문으로 타고, 탈 때 낸다', b:'도심(23구)은 <b>요금이 같아서 탈 때</b> 운전석 옆에서 냄 — 어른 210엔 · 어린이 110엔. 교통카드 터치 또는 현금(동전·1,000엔 지폐만).', src:[['도에이 버스 타는 법','https://www.kotsu.metro.tokyo.jp/bus/routes/sp/eng/pg_howto'],['도에이 FAQ','https://www.kotsu.metro.tokyo.jp/bus/shitamachi/english/faq/index.html']]},
    {h:'내릴 때', b:'안내 방송에 내릴 정류장이 나오면 <b>버튼(とまります)</b> 누르고 가운데·뒷문으로 내림.', src:[['도에이 버스 타는 법','https://www.kotsu.metro.tokyo.jp/bus/routes/sp/eng/pg_howto']]},
    {h:'버스 1일권', b:'어른 500엔 · 어린이 250엔(23구 안 도에이 버스 하루 무제한). 하루 3번 이상 탈 때만 이득.', src:[['도에이 1일권','https://www.kotsu.metro.tokyo.jp/bus/routes/sp/eng/pg_ticket']]}
  ]},
  {k:'taxfree', t:'🧾 면세 (2026-11-01부터 바뀜)', items:[
    {h:'이제는 「먼저 다 내고 → 출국 때 돌려받기」', hi:true, b:'가게에서 바로 세금을 빼 주던 방식이 끝났어요. <b>세금 포함해서 결제 → 공항 세관 확인 → 소비세만큼 환급.</b> 구매 후 90일 안에 출국.', src:[['관광청 리펀드 방식','https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00021.html'],['국세청 안내(한국어 PDF)','https://www.nta.go.jp/publication/pamph/shohi/menzei/201805/pdf/caution_kr.pdf']]},
    {h:'계산할 때', b:'<b>여권 실물</b> 보여 주기 · 같은 날 같은 가게 5,000엔(세금 빼고) 이상. 환급을 어떻게 받는지(카드 취소·앱·현금) 가게마다 달라요 → 안내지·영수증 보관. 돈키호테·빅카메라는 환급 수수료 없다고 발표.', src:[['JAPANODE 2026','https://thejapanode.com/ko/guides/japan-tax-free-shopping-guide-2026'],['fun-japan','https://www.fun-japan.jp/ko/articles/14790']]},
    {h:'필수 앱 = Visit Japan Web', b:'입국 QR + 나리타 출발 로비에서 <b>온라인 세관 확인</b>(전용 와이파이, 보안검색 전까지).', src:[['관광청 자료(PDF)','https://www.mlit.go.jp/kankocho/tax-free/content/001978459.pdf']]},
    {h:'출국 전엔 쓰지 말기', b:'밀봉 봉투 의무는 없어졌지만, <b>세관이 물건을 확인해야 환급</b>돼요 → 먹거나 쓴 만큼은 못 돌려받아요. 면세품 든 캐리어는 <b>부치기 전에</b> 키오스크부터.', src:[['관광청 리펀드 방식','https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00021.html'],['국세청 안내(한국어 PDF)','https://www.nta.go.jp/publication/pamph/shohi/menzei/201805/pdf/caution_kr.pdf']]}
  ]},
  {k:'etc', t:'💡 그 밖에 바로 쓰는 꿀팁', items:[]}
];
