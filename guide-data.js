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

/* 출처 묶음 — [이름(날짜), 주소] */
var S = {
  LJA:['LIVE JAPAN 아사쿠사 맛집(2023-12)','https://livejapan.com/ko/in-tokyo/in-pref-tokyo/in-asakusa/article-a0005415/'],
  LJS:['LIVE JAPAN 시부야 맛집(2024-03)','https://livejapan.com/ko/in-tokyo/in-pref-tokyo/in-shibuya/article-a0005428/'],
  LJH:['LIVE JAPAN 하라주쿠 맛집(2024-08)','https://livejapan.com/ko/in-tokyo/in-pref-tokyo/in-harajuku/article-a0005437/'],
  TCU:['트립닷컴 우에노 맛집 TOP20','https://kr.trip.com/blog/tokyo-ueno-food-guide'],
  TSU:['트립스토어 우에노 맛집(2026-04)','https://www.tripstore.kr/blog/%EC%9A%B0%EC%97%90%EB%85%B8-%EB%A7%9B%EC%A7%91-%EC%B6%94%EC%B2%9C-%EB%A6%AC%EC%8A%A4%ED%8A%B8'],
  ELLE:['엘르코리아 구라마에(2023)','https://www.elle.co.kr/article/83030'],
  LJK:['LIVE JAPAN 구라마에(2019)','https://livejapan.com/ko/in-tokyo/in-pref-tokyo/in-asakusa/article-a0002026/'],
  LJD:['LIVE JAPAN 고마가타 도제우','https://livejapan.com/ko/article-a0000055/'],
  GTA:['GO TOKYO 아사쿠사(2026-02)','https://www.gotokyo.org/kr/destinations/eastern-tokyo/asakusa/index.html'],
  GTI:['GO TOKYO 인스타 명소(2019)','https://www.gotokyo.org/kr/story/guide/tokyos-top-instagram-worthy-spots/index.html'],
  TTI:['도쿄 관광정보센터','https://tokyotouristinfo.com/kr/detail/K0002'],
  LJM:['LIVE JAPAN 아사쿠사 슈퍼 5곳','https://livejapan.com/ko/in-tokyo/in-pref-tokyo/in-asakusa/article-a0003472/'],
  TCS:['트립닷컴 도쿄 쇼핑리스트 40','https://kr.trip.com/blog/tokyo-shopping-list/'],
  TSD:['트립스토어 드럭스토어템(2026-04)','https://www.tripstore.kr/blog/%EC%9D%BC%EB%B3%B8-%EB%93%9C%EB%9F%AD%EC%8A%A4%ED%86%A0%EC%96%B4-%EC%B6%94%EC%B2%9C%ED%85%9C-%EC%87%BC%ED%95%91%EB%A6%AC%EC%8A%A4%ED%8A%B8-%EB%A9%B4%EC%84%B8%ED%8C%81'],
  TS26:['트립스토어 도쿄 쇼핑리스트 2026(2026-02)','https://www.tripstore.kr/blog/%EB%8F%84%EC%BF%84-%EC%87%BC%ED%95%91%EB%A6%AC%EC%8A%A4%ED%8A%B8-2026-%EC%99%84%EC%A0%84-%EC%A0%95%EB%B3%B5-%EB%82%A0%EC%94%A8%EB%B6%80%ED%84%B0-%ED%95%84%EC%88%98-%EC%BD%94%EC%8A%A4-%EC%B4%9D%EC%A0%95%EB%A6%AC'],
  TSF:['트립스토어 시부야·신주쿠 패션','https://www.tripstore.kr/blog/%EB%8F%84%EC%BF%84-%EC%87%BC%ED%95%91-%EB%A6%AC%EC%8A%A4%ED%8A%B8-%EC%8B%A0%EC%A3%BC%EC%BF%A0-%EC%8B%9C%EB%B6%80%EC%95%BC-%EC%8A%A4%ED%8A%B8%EB%A6%BF-%ED%8C%A8%EC%85%98'],
  TSK:['트립스토어 키덜트 쇼핑','https://www.tripstore.kr/blog/%EB%8F%84%EC%BF%84-%EC%87%BC%ED%95%91-%EC%B6%94%EC%B2%9C-%ED%82%A4%EB%8D%9C%ED%8A%B8-%EB%94%94%EC%A6%88%EB%8B%88%EB%9E%9C%EB%93%9C-%EA%B1%B4%EB%8B%B4-%EB%8B%8C%ED%85%90%EB%8F%84'],
  FJG:['fun-japan 가챠 매장 10선(2026)','https://www.fun-japan.jp/ko/articles/13963'],
  CRS:['여행 페이지 코스','index.html#course'],
  SHP:['여행 페이지 쇼핑 리스트','index.html#shop'],
  WEB:['웹 검색 요약 — 원문 확인필요','https://www.google.com/search?q=%E3%81%A8%E3%82%93%E3%81%8B%E3%81%A4%E3%81%99%E3%81%8E%E7%94%B0+%E8%94%B5%E5%89%8D']
};
GUIDE.note = '인스타 좋아요 수는 크롬 연결 뒤 추가';

/* 🍜 맛집 51 — 권역 순 */
GUIDE.eats = [
  // 🏨 쿠라마에·아사쿠사 (호텔 근처)
  {id:'e01',n:'아사쿠사 이마한 본점',jp:'浅草今半',r:'kura',menu:'와규 스키야키',st:'아사쿠사역·다와라마치역',tip:'점심은 예약이 안 돼 줄 섬 · 저녁은 예약 권장 · 11:30~21:30',course:true,src:[S.LJA,S.CRS]},
  {id:'e02',n:'돈카츠 스기타',jp:'とんかつ すぎ田',r:'kura',menu:'로스카츠(국산 돼지)',st:'쿠라마에역 도보 3분',tip:'미쉐린 빕 구르망 2026으로 소개',src:[S.WEB]},
  {id:'e03',n:'펠리칸 카페',jp:'ペリカンカフェ',r:'kura',menu:'후르츠 샌드·타마고 샌드',st:'다와라마치역·쿠라마에역',tip:'아침 일찍부터 동네 사람 줄',src:[S.ELLE]},
  {id:'e04',n:'킷사 한게츠',jp:'喫茶半月',r:'kura',menu:'계절 슈크림 빵',st:'쿠라마에역',tip:'',src:[S.ELLE]},
  {id:'e05',n:'단델리온 초콜릿 쿠라마에',jp:'Dandelion Chocolate',r:'kura',menu:'크래프트 초콜릿·핫초코',st:'쿠라마에역',tip:'',src:[S.ELLE]},
  {id:'e06',n:'아사쿠사 마에카와',jp:'浅草 前川',r:'kura',menu:'장어덮밥',price:'비싼 편',st:'아사쿠사역(고마가타 강변)',tip:'11:30~21:00 (LO 20:30)',src:[S.LJA]},
  {id:'e07',n:'고마가타 도제우',jp:'駒形どぜう',r:'kura',menu:'미꾸라지 전골(200년 넘은 집)',st:'아사쿠사역·쿠라마에역',tip:'',src:[S.LJD]},
  {id:'e08',n:'아사쿠사 무기토로',jp:'浅草むぎとろ',r:'kura',menu:'마 간 것 올린 보리밥',st:'아사쿠사역',tip:'평일 한정 뷔페도 인기',src:[S.LJA]},
  {id:'e09',n:'오타후쿠',jp:'大多福',r:'kura',menu:'오뎅(35~40가지)',st:'아사쿠사 북쪽 센조쿠',tip:'1915년 창업',src:[S.LJA]},
  {id:'e10',n:'원조 가마메시 하루',jp:'元祖 釜めし春',r:'kura',menu:'솥밥',st:'아사쿠사역',tip:'주문 뒤 약 30분 — 배고프기 전에',src:[S.LJA]},
  {id:'e11',n:'헤이조엔',jp:'平城苑',r:'kura',menu:'A5 와규 야키니쿠',st:'아사쿠사역',tip:'11:30~23:00 · 온라인 예약 가능',src:[S.LJA]},
  // ⛩ 센소지·나카미세
  {id:'e12',n:'칭야',jp:'ちんや',r:'sensoji',menu:'스키야키',st:'가미나리몬 옆',tip:'평일 11~15시·16:30~22시 · 주말 11~22시',src:[S.LJA]},
  {id:'e13',n:'아사쿠사 멘치',jp:'浅草メンチ',r:'sensoji',menu:'멘치카츠(고로케)',st:'센소지 앞 골목',tip:'10~19시 · 다 팔리면 끝 — 오전에',src:[S.LJA]},
  {id:'e14',n:'스즈키엔 × 나나야',jp:'壽々喜園×ななや',r:'sensoji',menu:'말차 젤라토(진하기 7단계)',st:'센소지 뒤쪽',tip:'10~17시 · 셋째 수요일 쉼',src:[S.LJA]},
  {id:'e15',n:'오와리야 본점',jp:'尾張屋 本店',r:'sensoji',menu:'20cm 새우튀김 소바',price:'1,600엔',st:'아사쿠사역 도보 4분',tip:'11:30~20:30 · 금요일 쉼',src:[S.LJA]},
  {id:'e16',n:'다이코쿠야 덴푸라',jp:'大黒家天麩羅',r:'sensoji',menu:'새우튀김 덮밥(에비텐동)',price:'1,950엔',st:'아사쿠사역 · 덴보인 거리',tip:'',src:[S.LJA]},
  {id:'e17',n:'가미나리몬 산사다',jp:'雷門 三定',r:'sensoji',menu:'조텐동(튀김덮밥)',price:'1,820엔',st:'가미나리몬 바로 옆',tip:'1837년 창업',src:[S.LJA]},
  {id:'e18',n:'야마토야',jp:'大和屋',r:'sensoji',menu:'말차 아이스 모나카',st:'센소지 근처',tip:'10~18시 · 목요일 쉼',src:[S.LJA]},
  {id:'e19',n:'캔디애플 아사쿠사',jp:'代官山Candy apple',r:'sensoji',menu:'사과 사탕(캔디 애플)',st:'아사쿠사역',tip:'11~19시 · 다 팔리면 끝',src:[S.LJA]},
  // 🐼 우에노
  {id:'e20',n:'규카츠 모토무라',jp:'牛かつもと村',r:'ueno',menu:'규카츠 정식 130g',price:'1,630엔~',st:'우에노점 = 아메요코 입구 · 하라주쿠점도 있음',tip:'밥 한 번 무료 리필 · 100엔 더 내면 명란',course:true,src:[S.TSU,S.CRS]},
  {id:'e21',n:'이즈에이 본점',jp:'伊豆栄 本店',r:'ueno',menu:'장어덮밥(우나쥬)',price:'3,300엔~',st:'시노바즈 연못 바로 앞',tip:'점심 1시간 넘게 대기 → 11시 오픈이나 15~16시 · 쉬는 시간 없음',src:[S.TSU]},
  {id:'e22',n:'니쿠노 오야마',jp:'肉の大山',r:'ueno',menu:'멘치카츠·크로켓',price:'크로켓 80엔',st:'아메요코',tip:'11~22시 · 포장 가능',src:[S.TCU,S.TSU]},
  {id:'e23',n:'미우라 미사키코 우에노점',jp:'三浦三崎港',r:'ueno',menu:'회전초밥(참치 군함)',price:'1접시 340엔~ · 1인 약 1,500엔~',st:'우에노역 도보 3분',tip:'태블릿 한국어 주문 · 붐비면 1~2시간',src:[S.TSU,S.TCU]},
  {id:'e24',n:'우나토토 우에노점',jp:'名代 宇奈とと',r:'ueno',menu:'싼 장어덮밥',price:'590엔~ · 장어덮밥 1,100엔',st:'아메요코 근처',tip:'11~22:30 · 식사 시간엔 줄',src:[S.TCU]},
  {id:'e25',n:'우사기야',jp:'うさぎや',r:'ueno',menu:'도라야키',price:'240엔',st:'우에노히로코지역',tip:'9~18시 · 수요일 쉼 · 현금만',src:[S.TCU]},
  {id:'e26',n:'우에노 세이요켄',jp:'上野精養軒',r:'ueno',menu:'비프 블랙카레',price:'1,580엔',st:'우에노 공원 안',tip:'11~17시 · 월요일 쉼',src:[S.TCU]},
  {id:'e27',n:'폰타 혼케',jp:'ぽん多本家',r:'ueno',menu:'돈카츠(1905년 창업)',st:'우에노히로코지역',tip:'11~14시·16:30~20:20 · 월요일 쉼 · 미쉐린 빕 구르망',src:[S.TCU]},
  {id:'e28',n:'미하시 본점',jp:'みはし 本店',r:'ueno',menu:'앙미츠(팥 디저트)',price:'520엔',st:'우에노역',tip:'10:30~21시',src:[S.TCU]},
  {id:'e29',n:'우에노 야부소바',jp:'上野藪そば',r:'ueno',menu:'오리 소바',price:'1,955엔',st:'우에노역',tip:'11:30~21시 · 화·수 쉼',src:[S.TCU]},
  {id:'e30',n:'규탄 리큐 우에노',jp:'牛たん炭焼 利久',r:'ueno',menu:'우설 구이',st:'우에노 파르코야 6층',tip:'11~21:30',src:[S.TCU]},
  // 🚦 시부야
  {id:'e31',n:'츠루동탄',jp:'つるとんたん',r:'shibuya',menu:'우동(면 추가 무료)',st:'스크램블 스퀘어 12~13층',tip:'아이와 나눠 먹기 좋음',course:true,src:[S.CRS]},
  {id:'e32',n:'나베조 시부야 코엔도리',jp:'鍋ぞう',r:'shibuya',menu:'샤브샤브·스키야키 무한리필 + 샐러드바',st:'시부야역 도보 3분(디즈니 스토어 위)',tip:'런치 11:30~15시 · 디너 17~22:30',src:[S.LJS]},
  {id:'e33',n:'우시하치 시부야',jp:'USHIHACHI',r:'shibuya',menu:'와규 야키니쿠·두부 푸딩',st:'시부야역 도보 1분',tip:'평일 11~15:30·17~23시 · 주말 11~23시',src:[S.LJS]},
  {id:'e34',n:'회전초밥 카츠 세이부 시부야',jp:'回し寿司 活',r:'shibuya',menu:'참치·연어 초밥, 차완무시',st:'시부야역 도보 5분(세이부 A동 8층)',tip:'11~22시',src:[S.LJS]},
  {id:'e35',n:'하쿠리타바이 한베이',jp:'半兵ヱ',r:'shibuya',menu:'닭날개 튀김·꼬치튀김·오뎅',price:'대부분 500엔 이하',st:'하치코 출구 도보 3분',tip:'온라인 예약 가능',src:[S.LJS]},
  {id:'e36',n:'우사기 라멘',jp:'らぁ麺 うさぎ',r:'shibuya',menu:'쇼유 라멘',st:'시부야역 도보 10분(오쿠시부야)',tip:'평일 점심만(11:30~14:30) · 주말 쉼',src:[S.LJS]},
  {id:'e37',n:'샤부젠 시부야',jp:'しゃぶ禅',r:'shibuya',menu:'샤브샤브·스키야키 무제한',st:'시부야역 도보 8분',tip:'17~23:30 · 120분',src:[S.LJS]},
  {id:'e38',n:'니쿠야노 다이도코로',jp:'肉屋の台所',r:'shibuya',menu:'A4·A5 와규 무한리필',st:'시부야역 근처(2곳)',tip:'평일 16~23시 · 주말 12~23시 · 예약 때 지점 확인',src:[S.LJS]},
  {id:'e39',n:'스시 곤파치 시부야',jp:'権八',r:'shibuya',menu:'초밥·와규·튀김·소바',st:'시부야역 도보 8분(14층)',tip:'17시~새벽 2시 · 영어 메뉴',src:[S.LJS]},
  {id:'e40',n:'사루타히코 커피 도겐자카',jp:'猿田彦珈琲',r:'shibuya',menu:'스페셜티 커피',st:'시부야역 도보 5분',tip:'7:30~22시 · 붐빔',src:[S.LJS]},
  // 🎀 하라주쿠·오모테산도
  {id:'e41',n:'마이센 아오야마 본점',jp:'まい泉',r:'harajuku',menu:'돈카츠(어린이 메뉴 있음)',st:'오모테산도역',tip:'11:15 전 도착',course:true,src:[S.CRS]},
  {id:'e42',n:'쿠라스시 하라주쿠',jp:'くら寿司 原宿',r:'harajuku',menu:'초밥 크레페·연어·참치 뱃살',st:'메이지진구마에역 도보 6~8분',tip:'인기점 — 온라인 예약 권장',src:[S.LJH]},
  {id:'e43',n:'곤파치 노리테마키',jp:'権八 NORI-TEMAKI',r:'harajuku',menu:'직접 말아 먹는 김초밥 29가지',st:'JR 하라주쿠역 도보 2분',tip:'11:30~23시 · 현금 안 받음',src:[S.LJH]},
  {id:'e44',n:'이치란 하라주쿠',jp:'一蘭 原宿店',r:'harajuku',menu:'돈코츠 라멘',st:'메이지진구마에역 7번 출구 1분',tip:'9~22시 · 현금만',src:[S.LJH]},
  {id:'e45',n:'규슈 장가라',jp:'九州じゃんがら',r:'harajuku',menu:'돈코츠·비건 라멘',st:'JR 하라주쿠역 도보 2~3분',tip:'10~22시 · 기본이 제일 매운 맛',src:[S.LJH]},
  {id:'e46',n:'아후리 하라주쿠',jp:'AFURI 原宿',r:'harajuku',menu:'유자 라멘',st:'JR 하라주쿠역 도보 3분',tip:'11~23시 · 대기 많음',src:[S.LJH]},
  {id:'e47',n:'멘치라시',jp:'麺散',r:'harajuku',menu:'크림 베이컨 달걀 우동',st:'메이지진구마에역 도보 5분',tip:'11:30~23시 · 화요일 쉼 · 식사 시간 긴 줄',src:[S.LJH]},
  {id:'e48',n:'사쿠라테이',jp:'さくら亭',r:'harajuku',menu:'오코노미야키·몬자 직접 굽기',st:'하라주쿠',tip:'11~23시 · 점심 뷔페 · 온라인 예약',src:[S.LJH]},
  {id:'e49',n:'스위트 박스 2호점',jp:'スウィートボックス',r:'harajuku',menu:'크레페',price:'약 700엔',st:'다케시타 거리',tip:'10~21시 · 모형 보고 번호로 주문',src:[S.LJH]},
  {id:'e50',n:'토티 캔디 팩토리',jp:'TOTTI CANDY FACTORY',r:'harajuku',menu:'무지개 솜사탕',st:'다케시타 거리',tip:'사진용 인기 간식',src:[S.GTI]},
  {id:'e51',n:'버터밀크 채널 하라주쿠',jp:'BUTTERMILK CHANNEL',r:'harajuku',menu:'버터밀크 팬케이크',st:'메이지진구마에역 5번 출구',tip:'11~22:30 · 온라인 예약',src:[S.LJH]}
];

/* 📍 가볼 곳 20 */
GUIDE.sights = [
  {id:'s01',n:'카키모리',jp:'カキモリ',r:'kura',what:'나만의 노트 주문 제작·잉크·만년필',st:'쿠라마에역 도보 3분',hours:'평일 12~19시 · 주말 11~19시 · 월요일 쉼',src:[S.LJK]},
  {id:'s02',n:'쿠라마에 창고 거리',jp:'蔵前',r:'kura',what:'옛 창고를 고친 카페·소품샵(툴숍 노보리·Koncent) — 「도쿄의 브루클린」',st:'쿠라마에역',tip:'호텔 앞 아침 산책 코스',src:[S.ELLE,S.LJK]},
  {id:'s03',n:'수상버스 호타루나',jp:'ホタルナ',r:'kura',what:'마쓰모토 레이지가 디자인한 배로 스미다강 → 히노데 부두',st:'아사쿠사역 도보 3분',src:[S.GTA]},
  {id:'s04',n:'갓파바시 도구 거리',jp:'かっぱ橋道具街',r:'kura',what:'주방용품·음식 모형 가게 거리',st:'다와라마치역',hours:'가게마다 다름',src:[S.GTA]},
  {id:'s05',n:'아사쿠사 하나야시키',jp:'浅草花やしき',r:'kura',what:'오래된 작은 놀이공원 — 아이들 좋아함',st:'아사쿠사역',src:[S.GTA]},
  {id:'s06',n:'아사쿠사 문화관광센터 8층 전망대',jp:'浅草文化観光センター',r:'sensoji',what:'나카미세·센소지·스카이트리가 한 번에',st:'가미나리몬 맞은편',hours:'9~22시 · 무료 · 쉬는 날 없음',src:[S.TTI]},
  {id:'s07',n:'가미나리몬',jp:'雷門',r:'sensoji',what:'큰 빨간 제등 문 — 가족사진',st:'아사쿠사역',tip:'15시 넘으면 사람 많아짐 → 사진 먼저',course:true,src:[S.GTA,S.CRS]},
  {id:'s08',n:'나카미세 거리',jp:'仲見世通り',r:'sensoji',what:'닌교야키·센베이·기념품 가게 길',st:'아사쿠사역',hours:'9:30~18시쯤',course:true,src:[S.GTA,S.SHP]},
  {id:'s09',n:'센소지',jp:'浅草寺',r:'sensoji',what:'도쿄에서 가장 오래된 절 · 기모노 사진 명소',st:'아사쿠사역',tip:'기모노 대여는 일찍 예약',course:true,src:[S.GTA,S.GTI]},
  {id:'s10',n:'아메요코 시장',jp:'アメ横',r:'ueno',what:'과자 도매·신발·약·길거리 음식',st:'우에노역·오카치마치역',tip:'니키노카시(과자) · OS드럭',course:true,src:[S.SHP,S.CRS]},
  {id:'s11',n:'야마시로야',jp:'ヤマシロヤ',r:'ueno',what:'6층 장난감 백화점 — 토미카·포켓몬·산리오·가챠',st:'우에노역 앞',hours:'10~21:30 · 면세',course:true,src:[S.SHP]},
  {id:'s12',n:'우에노 공원·시노바즈 연못',jp:'上野恩賜公園',r:'ueno',what:'연못 산책 · 공원 안 세이요켄',st:'우에노역',src:[S.TSU,S.TCU]},
  {id:'s13',n:'시부야 스크램블 교차로',jp:'渋谷スクランブル交差点',r:'shibuya',what:'한 번에 수천 명이 건너는 교차로',st:'시부야역',course:true,src:[S.GTI,S.CRS]},
  {id:'s14',n:'하치코 동상',jp:'忠犬ハチ公像',r:'shibuya',what:'충견 하치 — 만남의 장소',st:'시부야역 하치코 출구',course:true,src:[S.CRS]},
  {id:'s15',n:'시부야 스카이',jp:'SHIBUYA SKY',r:'shibuya',what:'옥상 전망대 · 일몰 16:28 무렵 야경',st:'스크램블 스퀘어',tip:'옥상은 모자·셀카봉 금지 → 코인로커 · 비 오면 옥상 닫힐 수 있음',course:true,src:[S.CRS]},
  {id:'s16',n:'시부야 파르코 6층',jp:'渋谷PARCO',r:'shibuya',what:'닌텐도 도쿄·포켓몬센터·점프숍 한 층',st:'시부야역',hours:'10~21시 · 면세',tip:'닌텐도는 입장 줄',course:true,src:[S.SHP,S.TSK]},
  {id:'s17',n:'메이지진구',jp:'明治神宮',r:'harajuku',what:'숲속 신사 · 입구 도리이~본전',st:'메이지진구마에역',hours:'무료',tip:'자갈길이라 아이 다리 아픔 → 본전까지만',course:true,src:[S.CRS,S.GTI]},
  {id:'s18',n:'다케시타 거리',jp:'竹下通り',r:'harajuku',what:'가와이 문화·크레페·다이소',st:'JR 하라주쿠역',tip:'큰길만 · 사람 사진은 먼저 물어보기',course:true,src:[S.GTI,S.CRS]},
  {id:'s19',n:'키디랜드 하라주쿠',jp:'キデイランド原宿',r:'harajuku',what:'치이카와·스누피·리락쿠마·산리오 층별',st:'메이지진구마에역',hours:'11~20시 · 면세',course:true,src:[S.SHP]},
  {id:'s20',n:'도큐플라자 거울 에스컬레이터',jp:'東急プラザ表参道',r:'harajuku',what:'만화경 같은 거울 터널 — 사진 명소',st:'오모테산도·메이지진구마에역',src:[S.GTI]}
];

/* 🛒 마트 3 — 로컬 마트 · 식료품 마트 · 드럭스토어 */
GUIDE.marts = [
  {id:'m01',n:'오제키 아사쿠사 가미나리몬점',jp:'オオゼキ',r:'sensoji',st:'가미나리몬에서 약 100m',feat:'바이어가 시장에서 직접 고르는 식료품 마트',buy:'과일·반찬·조미료·술·기념품 식품',src:[S.LJM]},
  {id:'m02',n:'로저스 아사쿠사점',jp:'ロヂャース',r:'kura',st:'신나카미세 상점가',feat:'싸기로 유명한 동네 할인 마트',buy:'과자·음료·레트로 식품·생활용품',src:[S.LJM]},
  {id:'m03',n:'OS드럭 우에노',jp:'OSドラッグ',r:'ueno',st:'아메요코(우에노·오카치마치)',feat:'면세는 안 되지만 원래 값이 쌈',buy:'상비약·파스·화장품',src:[S.SHP]}
];

/* 🛍 꼭 살 것 30 — 갈래마다 6 */
GUIDE.buys = [
  // 👕 옷·패션
  {id:'b01',n:'키즈 히트텍',cat:'fashion',where:'유니클로·GU',why:'12월 도쿄 아침 8~10°C — 아이 속옷으로',inList:true,src:[S.SHP]},
  {id:'b02',n:'휴먼메이드 모자·반팔티',cat:'fashion',where:'시부야 파르코',why:'일본 스트릿 브랜드 — 한정 모자는 금방 품절',opt:'오픈 직후에 가야 사이즈 있음',src:[S.TSF]},
  {id:'b03',n:'빔즈 재팬 한정 토트백',cat:'fashion',where:'빔즈 재팬(신주쿠) 1층',why:'매장 한정 에코백·굿즈',src:[S.TSF]},
  {id:'b04',n:'꼼데가르송 가디건',cat:'fashion',where:'긴자·오모테산도 매장',why:'나를 위한 선물로 인기',src:[S.TS26]},
  {id:'b05',n:'비비안웨스트우드 레드라벨 스타킹',cat:'fashion',where:'긴자·오모테산도 매장',why:'부담 없는 값의 명품 선물',src:[S.TS26]},
  {id:'b06',n:'캐릭터 양말',cat:'fashion',where:'다케시타 거리 다이소',why:'싸고 종류 많음(다이소는 면세 안 됨)',src:[S.SHP]},
  // 🧸 잡화·소품
  {id:'b07',n:'닌텐도 도쿄 한정 굿즈',cat:'goods',where:'시부야 파르코 6층',why:'마리오·젤다·동물의 숲 식기·티셔츠·인형 — 한정판',opt:'입장 줄',src:[S.TSK]},
  {id:'b08',n:'포켓몬 카드 팩',cat:'goods',where:'포켓몬센터(시부야 파르코 6층)',why:'아이 선물',inList:true,src:[S.SHP]},
  {id:'b09',n:'가챠(캡슐토이)',cat:'goods',where:'야마시로야 · 대형 가챠 매장',why:'동전으로 뽑는 작은 피규어 — 아이들 최애',opt:'100엔 동전 준비',src:[S.FJG,S.SHP]},
  {id:'b10',n:'카키모리 나만의 노트',cat:'goods',where:'카키모리(쿠라마에)',why:'표지·속지·링 골라 그 자리에서 제작',src:[S.LJK]},
  {id:'b11',n:'사라사·제트스트림 볼펜',cat:'goods',where:'로프트',why:'한국보다 싸고 색이 많음',inList:true,src:[S.SHP]},
  {id:'b12',n:'조지루시·써모스 텀블러',cat:'goods',where:'로프트',why:'가볍고 보온 잘 됨',inList:true,src:[S.SHP]},
  // 💄 화장품·뷰티
  {id:'b13',n:'비오레 UV 아쿠아리치 선크림',cat:'beauty',where:'돈키호테·마츠모토키요시·선드럭',why:'끈적임·백탁 적음',price:'약 700~900엔',inList:true,src:[S.TSD]},
  {id:'b14',n:'퍼펙트 휩 폼클렌징',cat:'beauty',where:'돈키호테',why:'선물용으로 좋음',src:[S.TS26]},
  {id:'b15',n:'세잔느 소프트 블러셔',cat:'beauty',where:'드럭스토어',why:'가벼운 화장용 · 펄 있음/없음',src:[S.TCS]},
  {id:'b16',n:'&be 컨실러·아이섀도 팔레트',cat:'beauty',where:'드럭스토어',why:'4색 팔레트 인기',src:[S.TCS]},
  {id:'b17',n:'비세 립 플럼핑 글로스',cat:'beauty',where:'드럭스토어',why:'입술 볼륨·보습, 립스틱 밑에도',src:[S.TCS]},
  {id:'b18',n:'이하다 약용 파우더',cat:'beauty',where:'약국·드럭스토어',why:'민감 피부용 자외선 차단 파우더',src:[S.TCS]},
  // 🍫 간식·식품·디저트
  {id:'b19',n:'도쿄바나나',cat:'food',where:'도쿄역·나리타 공항 면세점',why:'기본 기념 과자 · 한정 포장',price:'4개 594엔 · 8개 1,166엔 · 12개 1,728엔',inList:true,src:[S.TCS,S.SHP]},
  {id:'b20',n:'뉴욕 퍼펙트 치즈',cat:'food',where:'도쿄역',why:'줄 서는 치즈 쿠키 — 오전에 자주 매진',price:'5개 775엔 · 8개 1,080엔',src:[S.TCS]},
  {id:'b21',n:'프레스 버터 샌드',cat:'food',where:'도쿄역·시부야역',why:'홋카이도 버터크림 샌드',price:'5개 1,000엔 · 9개 1,710엔',src:[S.TCS,S.TS26]},
  {id:'b22',n:'로이스 생초콜릿',cat:'food',where:'나리타 제3터미널 면세점',why:'냉장이라 마지막 날 공항에서',inList:true,src:[S.SHP,S.CRS]},
  {id:'b23',n:'킷캣 말차',cat:'food',where:'돈키호테·드럭스토어',why:'일본 맛 킷캣 — 나눠 주기 좋음',inList:true,src:[S.SHP]},
  {id:'b24',n:'이치란 라멘 키트',cat:'food',where:'돈키호테·이치란 매장',why:'집에서 먹는 이치란',inList:true,src:[S.SHP]},
  // 💊 약·생활용품·기타
  {id:'b25',n:'오타이산',cat:'med',where:'드럭스토어·돈키호테',why:'생약 소화제 — 과식·속쓰림',price:'48포 약 1,200~1,400엔',inList:true,src:[S.TSD,S.SHP]},
  {id:'b26',n:'이브 퀵',cat:'med',where:'드럭스토어',why:'두통·생리통 · 위 보호 성분',price:'40정 약 800~1,000엔',src:[S.TSD,S.TCS]},
  {id:'b27',n:'동전 파스(로이히츠보코)',cat:'med',where:'드럭스토어·돈키호테',why:'강한 온열감 — 어르신 선물',price:'156매 약 500~700엔',inList:true,src:[S.TSD,S.SHP]},
  {id:'b28',n:'휴족시간',cat:'med',where:'드럭스토어',why:'종아리에 붙여 다리 피로 풀기',inList:true,src:[S.TSD,S.SHP]},
  {id:'b29',n:'메구리즘 스팀 아이마스크',cat:'med',where:'드럭스토어',why:'뜯으면 40도 스팀 · 무향·유자·라벤더',src:[S.TSD]},
  {id:'b30',n:'카베진',cat:'med',where:'드럭스토어',why:'위장약 — 가성비 선물',inList:true,src:[S.TS26,S.SHP]}
];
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
  {k:'etc', t:'💡 그 밖에 바로 쓰는 꿀팁', items:[
    {h:'돼지코(변환 플러그) 챙기기', b:'일본 콘센트는 납작한 11자 모양 — 충전기용 변환 플러그 필수.', src:[['트립스토어 도쿄 쇼핑리스트 2026','https://www.tripstore.kr/blog/%EB%8F%84%EC%BF%84-%EC%87%BC%ED%95%91%EB%A6%AC%EC%8A%A4%ED%8A%B8-2026-%EC%99%84%EC%A0%84-%EC%A0%95%EB%B3%B5-%EB%82%A0%EC%94%A8%EB%B6%80%ED%84%B0-%ED%95%84%EC%88%98-%EC%BD%94%EC%8A%A4-%EC%B4%9D%EC%A0%95%EB%A6%AC']]},
    {h:'접이식 장바구니 + 목도리·장갑', b:'쇼핑 짐 나르기·봉투값 아끼기. 12월 저녁엔 쌀쌀하니 방한용품.', src:[['트립스토어 도쿄 쇼핑리스트 2026','https://www.tripstore.kr/blog/%EB%8F%84%EC%BF%84-%EC%87%BC%ED%95%91%EB%A6%AC%EC%8A%A4%ED%8A%B8-2026-%EC%99%84%EC%A0%84-%EC%A0%95%EB%B3%B5-%EB%82%A0%EC%94%A8%EB%B6%80%ED%84%B0-%ED%95%84%EC%88%98-%EC%BD%94%EC%8A%A4-%EC%B4%9D%EC%A0%95%EB%A6%AC']]},
    {h:'드럭스토어는 쿠폰 먼저', b:'마츠모토키요시·선드럭·토모즈는 관광객 쿠폰이 있어요 — 계산 전에 쿠폰 화면 보여 주기.', src:[['LIVE JAPAN 드럭스토어','https://livejapan.com/ko/in-tokyo/in-pref-tokyo/in-shibuya/article-a0005746/']]},
    {h:'인기 감기약은 1인 구매 제한', b:'파브론 골드 A 같은 약은 1인 1~2개까지만 파는 곳이 있어요 — 가족 수만큼 나눠 계산.', src:[['트립스토어 드럭스토어템(2026-04)','https://www.tripstore.kr/blog/%EC%9D%BC%EB%B3%B8-%EB%93%9C%EB%9F%AD%EC%8A%A4%ED%86%A0%EC%96%B4-%EC%B6%94%EC%B2%9C%ED%85%9C-%EC%87%BC%ED%95%91%EB%A6%AC%EC%8A%A4%ED%8A%B8-%EB%A9%B4%EC%84%B8%ED%8C%81']]},
    {h:'도쿄역 과자는 오전에', b:'뉴욕 퍼펙트 치즈 등 인기 과자는 오전에 자주 매진 — 우리 코스엔 도쿄역이 없어 공항 면세점(도쿄바나나·로이스)이 현실적.', src:[['트립닷컴 쇼핑리스트','https://kr.trip.com/blog/tokyo-shopping-list/'],['여행 페이지 코스 3일 차','index.html#course']]}
  ]}
];
