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
  {id:'e01',ig:[{c:'DCwa3GmzWan',u:'gurume_tokage',l:2722,m:9},{c:'DVxAa93Ae2H',u:'heyyou0325',l:2500,m:60},{c:'DfCSP_vn4Np',u:'okawari_japan',l:29,m:2}],n:'아사쿠사 이마한 본점',jp:'浅草今半',r:'kura',menu:'와규 스키야키',st:'아사쿠사역·다와라마치역',tip:'점심은 예약이 안 돼 줄 섬 · 저녁은 예약 권장 · 11:30~21:30',course:true,src:[S.LJA,S.CRS]},
  {id:'e02',ig:[{c:'C4xskc9ypoZ',u:'tatsuya_tokyo_taipei',l:4411,m:33},{c:'C55w28GPBD6',u:'mr.k24_',l:2896,m:25},{c:'CnRa5xENTwk',u:'syuger0726',l:1207,m:11}],n:'돈카츠 스기타',jp:'とんかつ すぎ田',r:'kura',menu:'로스카츠(국산 돼지)',st:'쿠라마에역 도보 3분',tip:'미쉐린 빕 구르망 2026으로 소개',src:[S.WEB]},
  {id:'e03',ig:[{c:'DAfYAtkSB5l',u:'dama.dessert',l:7036,m:113},{c:'DEOaZZrTjl-',u:'dama.dessert',l:2387,m:99},{c:'DgE1_9kyh6E',u:'manzokuu_gurume',l:2189,m:21}],n:'펠리칸 카페',jp:'ペリカンカフェ',r:'kura',menu:'후르츠 샌드·타마고 샌드',st:'다와라마치역·쿠라마에역',tip:'아침 일찍부터 동네 사람 줄',src:[S.ELLE]},
  {id:'e04',ig:[{c:'C1eZpgJS-Ai',u:'penchan_vlog',l:1067,m:5},{c:'DVI1EQHEyJG',u:'asakusa.gourmet',l:151,m:0}],n:'킷사 한게츠',jp:'喫茶半月',r:'kura',menu:'계절 슈크림 빵',st:'쿠라마에역',tip:'',src:[S.ELLE]},
  {id:'e05',ig:[{c:'CzgOHyQB474',u:'nontabi_mie',l:21000,m:47},{c:'DQ3viufE9_p',u:'piko_food_',l:11000,m:0},{c:'DfJ0TolS5Gc',u:'tokyo_cafe_mania',l:2609,m:9}],n:'단델리온 초콜릿 쿠라마에',jp:'Dandelion Chocolate',r:'kura',menu:'크래프트 초콜릿·핫초코',st:'쿠라마에역',tip:'',src:[S.ELLE]},
  {id:'e06',ig:[{c:'DgCHK7IDBRx',u:'easttokyo.gourmet',l:546,m:9},{c:'DCIrAK1T9fx',u:'sakebero_niki',l:410,m:3},{c:'CvTfDrxOnfC',u:'laputaaa',l:361,m:15}],n:'아사쿠사 마에카와',jp:'浅草 前川',r:'kura',menu:'장어덮밥',price:'비싼 편',st:'아사쿠사역(고마가타 강변)',tip:'11:30~21:00 (LO 20:30)',src:[S.LJA]},
  {id:'e07',ig:[{c:'C5iXkiDv7UK',u:'rshen117',l:11000,m:51},{c:'DalhmzjSJM1',u:'kakuhideki8',l:724,m:19},{c:'C3FYAtSyc30',u:'sqe_food_611k',l:452,m:10}],n:'고마가타 도제우',jp:'駒形どぜう',r:'kura',menu:'미꾸라지 전골(200년 넘은 집)',st:'아사쿠사역·쿠라마에역',tip:'',src:[S.LJD]},
  {id:'e08',ig:[{c:'DHLGaBfzplb',u:'tamaran_gourmet',l:17000,m:44},{c:'DeoN8XOzXYd',u:'tamaran_gourmet',l:10000,m:10},{c:'DYjm1WTmG-x',u:'0925_cafe',l:56,m:0}],n:'아사쿠사 무기토로',jp:'浅草むぎとろ',r:'kura',menu:'마 간 것 올린 보리밥',st:'아사쿠사역',tip:'평일 한정 뷔페도 인기',src:[S.LJA]},
  {id:'e09',ig:[{c:'DBtGsBcTFXE',u:'tokyo__gourmet__rendezvous',l:3103,m:5},{c:'CYySjZaDtk1',u:'suppy_umasugi',l:858,m:0},{c:'CkqP5t-Sz-E',u:'pinkmilk.1231',l:261,m:16}],n:'오타후쿠',jp:'大多福',r:'kura',menu:'오뎅(35~40가지)',st:'아사쿠사 북쪽 센조쿠',tip:'1915년 창업',src:[S.LJA]},
  {id:'e10',ig:[{c:'C-t_Mk4pcci',u:'starry_sky_nurse',l:722,m:16},{c:'CqIQRK3v1dv',u:'tokyo_nemo',l:666,m:15},{c:'DT9PTnwATmc',u:'wonderful_gourmet_time',l:477,m:22}],n:'원조 가마메시 하루',jp:'元祖 釜めし春',r:'kura',menu:'솥밥',st:'아사쿠사역',tip:'주문 뒤 약 30분 — 배고프기 전에',src:[S.LJA]},
  {id:'e11',n:'헤이조엔',jp:'平城苑',r:'kura',menu:'A5 와규 야키니쿠',st:'아사쿠사역',tip:'11:30~23:00 · 온라인 예약 가능',src:[S.LJA]},
  // ⛩ 센소지·나카미세
  {id:'e12',ig:[{c:'C8JhShhydaN',u:'cafeguru17',l:6830,m:20},{c:'DUfouNJEwCv',u:'connect_tokyo_',l:2728,m:37},{c:'DUpka8gk3pE',u:'yuri.ouka.39',l:143,m:3}],n:'칭야',jp:'ちんや',r:'sensoji',menu:'스키야키',st:'가미나리몬 옆',tip:'평일 11~15시·16:30~22시 · 주말 11~22시',src:[S.LJA]},
  {id:'e13',ig:[{c:'DfLlDXYSSsV',u:'chae_yeooonii',l:879,m:233}],n:'아사쿠사 멘치',jp:'浅草メンチ',r:'sensoji',menu:'멘치카츠(고로케)',st:'센소지 앞 골목',tip:'10~19시 · 다 팔리면 끝 — 오전에',src:[S.LJA]},
  {id:'e14',ig:[{c:'Co9u06nDLUe',u:'bassy_gurume',l:48000,m:100},{c:'DShpwI9k2Xu',u:'yyuu.eat',l:8211,m:18},{c:'DVDxJMkE151',u:'keit_gourmet',l:8154,m:3}],n:'스즈키엔 × 나나야',jp:'壽々喜園×ななや',r:'sensoji',menu:'말차 젤라토(진하기 7단계)',st:'센소지 뒤쪽',tip:'10~17시 · 셋째 수요일 쉼',src:[S.LJA]},
  {id:'e15',ig:[{c:'CowjoAjsBB4',u:'syuger0726',l:3989,m:36},{c:'DOyapedk4gD',u:'salty_gourmets',l:350,m:1},{c:'C8b8nF-vz3r',u:'mr.k24_',l:261,m:4}],n:'오와리야 본점',jp:'尾張屋 本店',r:'sensoji',menu:'20cm 새우튀김 소바',price:'1,600엔',st:'아사쿠사역 도보 4분',tip:'11:30~20:30 · 금요일 쉼',src:[S.LJA]},
  {id:'e16',ig:[{c:'CpFP05pvYoz',u:'bassy_gurume',l:29000,m:50},{c:'CphhQCrSmYp',u:'bassy_gurume',l:11000,m:7},{c:'DHVvGgYSQlz',u:'gyeongboki_',l:5890,m:63}],n:'다이코쿠야 덴푸라',jp:'大黒家天麩羅',r:'sensoji',menu:'새우튀김 덮밥(에비텐동)',price:'1,950엔',st:'아사쿠사역 · 덴보인 거리',tip:'',src:[S.LJA]},
  {id:'e17',ig:[{c:'DECYgCIzHzo',u:'salty_gourmets',l:1012,m:11},{c:'DMsH5-nzXHt',u:'chitamachi_gourmet',l:450,m:6},{c:'DQehkYMEiN7',u:'kobakia_foodlog',l:355,m:0}],n:'가미나리몬 산사다',jp:'雷門 三定',r:'sensoji',menu:'조텐동(튀김덮밥)',price:'1,820엔',st:'가미나리몬 바로 옆',tip:'1837년 창업',src:[S.LJA]},
  {id:'e18',n:'야마토야',jp:'大和屋',r:'sensoji',menu:'말차 아이스 모나카',st:'센소지 근처',tip:'10~18시 · 목요일 쉼',src:[S.LJA]},
  {id:'e19',ig:[{c:'CxP3XRZS-3B',u:'gourmet_uni_japan',l:80000,m:426},{c:'C0yeWDkpyfK',u:'candy_apple_official',l:75000,m:155},{c:'DDtu5WDJvMC',u:'candyapple.korea',l:7863,m:59}],n:'캔디애플 아사쿠사',jp:'代官山Candy apple',r:'sensoji',menu:'사과 사탕(캔디 애플)',st:'아사쿠사역',tip:'11~19시 · 다 팔리면 끝',src:[S.LJA]},
  // 🐼 우에노
  {id:'e20',ig:[{c:'C8kBZ_KvTS7',u:'everlasting707',l:495,m:12},{c:'DMh-RZ-zxN7',u:'food_fat_plan',l:436,m:14},{c:'DeF-tCEP9wn',u:'dailybitelog',l:41,m:0}],n:'규카츠 모토무라',jp:'牛かつもと村',r:'ueno',menu:'규카츠 정식 130g',price:'1,630엔~',st:'우에노점 = 아메요코 입구 · 하라주쿠점도 있음',tip:'밥 한 번 무료 리필 · 100엔 더 내면 명란',course:true,src:[S.TSU,S.CRS]},
  {id:'e21',ig:[{c:'DgCHK7IDBRx',u:'easttokyo.gourmet',l:546,m:9},{c:'DgBhbhyOtSW',u:'ueno_gourmet',l:198,m:6},{c:'Dd6NO8FEk04',u:'saaaa_gourmet',l:152,m:2}],n:'이즈에이 본점',jp:'伊豆栄 本店',r:'ueno',menu:'장어덮밥(우나쥬)',price:'3,300엔~',st:'시노바즈 연못 바로 앞',tip:'점심 1시간 넘게 대기 → 11시 오픈이나 15~16시 · 쉬는 시간 없음',src:[S.TSU]},
  {id:'e22',ig:[{c:'DDei5InSIBk',u:'gashaponboss',l:437,m:0},{c:'DehIZe1srTs',u:'tokyo_sanpo_oishii',l:194,m:4}],n:'니쿠노 오야마',jp:'肉の大山',r:'ueno',menu:'멘치카츠·크로켓',price:'크로켓 80엔',st:'아메요코',tip:'11~22시 · 포장 가능',src:[S.TCU,S.TSU]},
  {id:'e23',ig:[{c:'C6x_QMayBh1',u:'tokyo._gourmet',l:29000,m:70},{c:'DDZ7guUzYzr',u:'salty_gourmets',l:15000,m:53},{c:'C86g8HlyWn-',u:'tamaran_gourmet',l:5820,m:19}],n:'미우라 미사키코 우에노점',jp:'三浦三崎港',r:'ueno',menu:'회전초밥(참치 군함)',price:'1접시 340엔~ · 1인 약 1,500엔~',st:'우에노역 도보 3분',tip:'태블릿 한국어 주문 · 붐비면 1~2시간',src:[S.TSU,S.TCU]},
  {id:'e24',ig:[{c:'C19IE8-yce-',u:'cospa_meshi_kanto',l:1634,m:6},{c:'CiHvZ7RjTSQ',u:'nadai_unatoto',l:878,m:6},{c:'DXopp6kjTL6',u:'nadai_unatoto',l:122,m:0}],n:'우나토토 우에노점',jp:'名代 宇奈とと',r:'ueno',menu:'싼 장어덮밥',price:'590엔~ · 장어덮밥 1,100엔',st:'아메요코 근처',tip:'11~22:30 · 식사 시간엔 줄',src:[S.TCU]},
  {id:'e25',ig:[{c:'Db-f0gGD1B_',u:'sweeet.hakase',l:3086,m:92},{c:'Cdfgr5ijFip',u:'mizuki_osako',l:2691,m:38},{c:'Db7zUS7x0sT',u:'makimaki0503',l:1397,m:107}],n:'우사기야',jp:'うさぎや',r:'ueno',menu:'도라야키',price:'240엔',st:'우에노히로코지역',tip:'9~18시 · 수요일 쉼 · 현금만',src:[S.TCU]},
  {id:'e26',ig:[{c:'C5I3GeAPHOy',u:'yuumikuroi_official',l:161,m:2},{c:'DJWg05sSYhX',u:'shiomeshi_',l:11,m:0}],n:'우에노 세이요켄',jp:'上野精養軒',r:'ueno',menu:'비프 블랙카레',price:'1,580엔',st:'우에노 공원 안',tip:'11~17시 · 월요일 쉼',src:[S.TCU]},
  {id:'e27',ig:[{c:'DTaFhPFk0e3',u:'kandou_gourmet_',l:4360,m:47},{c:'Dbara_-Sh2P',u:'yuzangurume2',l:3869,m:123},{c:'DV8dMrnk8_G',u:'kandou_gourmet_',l:1591,m:19}],n:'폰타 혼케',jp:'ぽん多本家',r:'ueno',menu:'돈카츠(1905년 창업)',st:'우에노히로코지역',tip:'11~14시·16:30~20:20 · 월요일 쉼 · 미쉐린 빕 구르망',src:[S.TCU]},
  {id:'e28',ig:[{c:'DdbPfttzTxp',u:'anko_watanpe',l:2549,m:18},{c:'Df1j4WGDYZ_',u:'easttokyo.gourmet',l:629,m:4},{c:'DDG8MRAT9mm',u:'wonderful_gourmet_time',l:566,m:26}],n:'미하시 본점',jp:'みはし 本店',r:'ueno',menu:'앙미츠(팥 디저트)',price:'520엔',st:'우에노역',tip:'10:30~21시',src:[S.TCU]},
  {id:'e29',ig:[{c:'C-NAGjZyDOV',u:'charles_0516',l:4865,m:7},{c:'DRLzBm6CbCp',u:'ginevrazinevura',l:143,m:1},{c:'DT7WxFmE8v3',u:'asakusa.gourmet',l:108,m:0}],n:'우에노 야부소바',jp:'上野藪そば',r:'ueno',menu:'오리 소바',price:'1,955엔',st:'우에노역',tip:'11:30~21시 · 화·수 쉼',src:[S.TCU]},
  {id:'e30',ig:[{c:'DZeEPMshoBl',u:'wonderful_gourmet_time',l:378,m:16},{c:'C4QDV1YPtIs',u:'yoshio.com_channel',l:106,m:0},{c:'DOYNIGrkj0X',u:'gurume_nontan.osaka',l:93,m:2}],n:'규탄 리큐 우에노',jp:'牛たん炭焼 利久',r:'ueno',menu:'우설 구이',st:'우에노 파르코야 6층',tip:'11~21:30',src:[S.TCU]},
  // 🚦 시부야
  {id:'e31',ig:[{c:'Cy5uJsny3pu',u:'food._.lan',l:1070,m:163},{c:'DUDLrDUEZSG',u:'oknavely_tour',l:478,m:41},{c:'C-5M_nFSE8-',u:'muk.gongjyu',l:201,m:65}],n:'츠루동탄',jp:'つるとんたん',r:'shibuya',menu:'우동(면 추가 무료)',st:'스크램블 스퀘어 12~13층',tip:'아이와 나눠 먹기 좋음',course:true,src:[S.CRS]},
  {id:'e32',ig:[{c:'C_PPHVCy-ZD',u:'hanba_tang_',l:4112,m:107},{c:'C9W2kMmpIoF',u:'nppip_japan',l:965,m:33},{c:'Cot3auBy8Mh',u:'eat._.wat',l:141,m:23}],n:'나베조 시부야 코엔도리',jp:'鍋ぞう',r:'shibuya',menu:'샤브샤브·스키야키 무한리필 + 샐러드바',st:'시부야역 도보 3분(디즈니 스토어 위)',tip:'런치 11:30~15시 · 디너 17~22:30',src:[S.LJS]},
  {id:'e33',ig:[{c:'CujlNelynXQ',u:'nikushoku_ol',l:14125,m:31},{c:'Cf3osooDLAK',u:'tokyogourmet3',l:10300,m:5},{c:'Ci7QsXFLjGL',u:'bassy_gurume',l:5638,m:5}],n:'우시하치 시부야',jp:'USHIHACHI',r:'shibuya',menu:'와규 야키니쿠·두부 푸딩',st:'시부야역 도보 1분',tip:'평일 11~15:30·17~23시 · 주말 11~23시',src:[S.LJS]},
  {id:'e34',ig:[{c:'Dfo24EHkhNz',u:'live_intokyo',l:1757,m:16},{c:'DJBzQXpPQkw',u:'enotokyo.1001',l:289,m:3},{c:'C8tot6ZS0ex',u:'sisacookacademy',l:244,m:6}],n:'회전초밥 카츠 세이부 시부야',jp:'回し寿司 活',r:'shibuya',menu:'참치·연어 초밥, 차완무시',st:'시부야역 도보 5분(세이부 A동 8층)',tip:'11~22시',src:[S.LJS]},
  {id:'e35',ig:[{c:'C0tNE6SPLxd',u:'koinosuke_h',l:3863,m:29},{c:'DbWfz5nTF3u',u:'gourmet_robin',l:1615,m:29},{c:'DWr34HlEzPH',u:'ped1mogu',l:512,m:1}],n:'하쿠리타바이 한베이',jp:'半兵ヱ',r:'shibuya',menu:'닭날개 튀김·꼬치튀김·오뎅',price:'대부분 500엔 이하',st:'하치코 출구 도보 3분',tip:'온라인 예약 가능',src:[S.LJS]},
  {id:'e36',n:'우사기 라멘',jp:'らぁ麺 うさぎ',r:'shibuya',menu:'쇼유 라멘',st:'시부야역 도보 10분(오쿠시부야)',tip:'평일 점심만(11:30~14:30) · 주말 쉼',src:[S.LJS]},
  {id:'e37',ig:[{c:'DdZAv4uIpRF',u:'ovaltine_fooddiary',l:14077,m:438},{c:'DfraYV6TXKd',u:'linlin_japan',l:3492,m:818}],n:'샤부젠 시부야',jp:'しゃぶ禅',r:'shibuya',menu:'샤브샤브·스키야키 무제한',st:'시부야역 도보 8분',tip:'17~23:30 · 120분',src:[S.LJS]},
  {id:'e38',ig:[{c:'DbXqT9sTs8S',u:'ohitorisama0770',l:971,m:68},{c:'DVdNQHZEl9I',u:'ikebukuro.media',l:750,m:2},{c:'C9jvPhRNQ87',u:'koala_tokyo_gourmet',l:123,m:36}],n:'니쿠야노 다이도코로',jp:'肉屋の台所',r:'shibuya',menu:'A4·A5 와규 무한리필',st:'시부야역 근처(2곳)',tip:'평일 16~23시 · 주말 12~23시 · 예약 때 지점 확인',src:[S.LJS]},
  {id:'e39',ig:[{c:'DECbbFOS80o',u:'tokyodategourmet',l:30762,m:49},{c:'C2RzKbMylsR',u:'tokyodategourmet',l:27438,m:127},{c:'C5iuOVcvyvr',u:'gs__vlog__',l:16753,m:96}],n:'스시 곤파치 시부야',jp:'権八',r:'shibuya',menu:'초밥·와규·튀김·소바',st:'시부야역 도보 8분(14층)',tip:'17시~새벽 2시 · 영어 메뉴',src:[S.LJS]},
  {id:'e40',ig:[{c:'DfV9o-XB4e_',u:'tokyo23_gourmet',l:14874,m:140},{c:'DfReHt4JC-8',u:'shinmani_a',l:9637,m:98},{c:'DfegwiwvNOX',u:'tokyo_zeppin_gourmet',l:789,m:0}],n:'사루타히코 커피 도겐자카',jp:'猿田彦珈琲',r:'shibuya',menu:'스페셜티 커피',st:'시부야역 도보 5분',tip:'7:30~22시 · 붐빔',src:[S.LJS]},
  // 🎀 하라주쿠·오모테산도
  {id:'e41',ig:[{c:'CzVGn7xv6zD',u:'tokyotokyooldmeetsnew',l:1029,m:8},{c:'DUlEzjhAe5o',u:'japan796',l:91,m:1},{c:'CruP7Uns-93',u:'maisenjp',l:56,m:0}],n:'마이센 아오야마 본점',jp:'まい泉',r:'harajuku',menu:'돈카츠(어린이 메뉴 있음)',st:'오모테산도역',tip:'11:15 전 도착',course:true,src:[S.CRS]},
  {id:'e42',ig:[{c:'CjsFxN-uxak',u:'tokyopass',l:741,m:50}],n:'쿠라스시 하라주쿠',jp:'くら寿司 原宿',r:'harajuku',menu:'초밥 크레페·연어·참치 뱃살',st:'메이지진구마에역 도보 6~8분',tip:'인기점 — 온라인 예약 권장',src:[S.LJH]},
  {id:'e43',ig:[{c:'CpLBG0mj3wm',u:'angiedointhings',l:5822,m:51},{c:'CEZ7m7cJfcZ',u:'gronda',l:3873,m:12},{c:'BjhE0e5lS6g',u:'kokuari_gourmet',l:569,m:0}],n:'곤파치 노리테마키',jp:'権八 NORI-TEMAKI',r:'harajuku',menu:'직접 말아 먹는 김초밥 29가지',st:'JR 하라주쿠역 도보 2분',tip:'11:30~23시 · 현금 안 받음',src:[S.LJH]},
  {id:'e44',ig:[{c:'C53BGKhJEEK',u:'haru_sanpo628',l:9333,m:35},{c:'C9qlf9Zh2jL',u:'tabe.buro.ke__',l:69,m:0},{c:'DX5qZBZgY2u',u:'thebestfood.tokyo',l:67,m:4}],n:'이치란 하라주쿠',jp:'一蘭 原宿店',r:'harajuku',menu:'돈코츠 라멘',st:'메이지진구마에역 7번 출구 1분',tip:'9~22시 · 현금만',src:[S.LJH]},
  {id:'e45',ig:[{c:'CqaMyp2jhQz',u:'tokyogourmet3',l:10926,m:48},{c:'DUGCRIOiR9h',u:'daily.suhyun',l:72,m:4},{c:'DNdKJdxhWSM',u:'lets.eat.pom',l:67,m:6}],n:'규슈 장가라',jp:'九州じゃんがら',r:'harajuku',menu:'돈코츠·비건 라멘',st:'JR 하라주쿠역 도보 2~3분',tip:'10~22시 · 기본이 제일 매운 맛',src:[S.LJH]},
  {id:'e46',ig:[{c:'CX1UIPpIPGC',u:'bokksuboutique',l:910,m:4},{c:'Dek9MhrPyj6',u:'afuri_karakurenai',l:237,m:0},{c:'CztVYWXv0jl',u:'konei.foodie',l:235,m:5}],n:'아후리 하라주쿠',jp:'AFURI 原宿',r:'harajuku',menu:'유자 라멘',st:'JR 하라주쿠역 도보 3분',tip:'11~23시 · 대기 많음',src:[S.LJH]},
  {id:'e47',ig:[{c:'CrshfV4AZ41',u:'gensen_gurume',l:14139,m:58},{c:'CcfJImEJHQw',u:'flieseat2020',l:5814,m:2},{c:'CtJexykSB1p',u:'gourmet_uni_japan',l:3733,m:3}],n:'멘치라시',jp:'麺散',r:'harajuku',menu:'크림 베이컨 달걀 우동',st:'메이지진구마에역 도보 5분',tip:'11:30~23시 · 화요일 쉼 · 식사 시간 긴 줄',src:[S.LJH]},
  {id:'e48',ig:[{c:'C68rvMDMEYE',u:'japanexperience_en',l:104,m:1},{c:'DNSvOj9PIPl',u:'vegeand',l:60,m:0},{c:'Dcf10m-h8H0',u:'vegeand',l:48,m:1}],n:'사쿠라테이',jp:'さくら亭',r:'harajuku',menu:'오코노미야키·몬자 직접 굽기',st:'하라주쿠',tip:'11~23시 · 점심 뷔페 · 온라인 예약',src:[S.LJH]},
  {id:'e49',n:'스위트 박스 2호점',jp:'スウィートボックス',r:'harajuku',menu:'크레페',price:'약 700엔',st:'다케시타 거리',tip:'10~21시 · 모형 보고 번호로 주문',src:[S.LJH]},
  {id:'e50',ig:[{c:'C2LIMYVv1dt',u:'angi.susu',l:45939,m:163},{c:'Da8HsONoUhw',u:'korea__table',l:13827,m:166},{c:'DBqQu_KTN6y',u:'totticandyfactory',l:709,m:7}],n:'토티 캔디 팩토리',jp:'TOTTI CANDY FACTORY',r:'harajuku',menu:'무지개 솜사탕',st:'다케시타 거리',tip:'사진용 인기 간식',src:[S.GTI]},
  {id:'e51',ig:[{c:'Ci2U1Z6unSh',u:'fluke_gourmet',l:9387,m:5},{c:'CrxnInJpnSX',u:'fluke_gourmet',l:1688,m:0},{c:'C29i1PxSC8K',u:'gourmet___chan',l:799,m:1}],n:'버터밀크 채널 하라주쿠',jp:'BUTTERMILK CHANNEL',r:'harajuku',menu:'버터밀크 팬케이크',st:'메이지진구마에역 5번 출구',tip:'11~22:30 · 온라인 예약',src:[S.LJH]}
];

/* 📍 가볼 곳 20 */
GUIDE.sights = [
  {id:'s01',ig:[{c:'C4Ky2wup1rC',u:'kakimori_tokyoshop',l:71819,m:334},{c:'Dc5rURzTynQ',u:'hidamari_date',l:3427,m:31},{c:'Da6bm8KE-H-',u:'nabi.__media',l:1119,m:0}],n:'카키모리',jp:'カキモリ',r:'kura',what:'나만의 노트 주문 제작·잉크·만년필',st:'쿠라마에역 도보 3분',hours:'평일 12~19시 · 주말 11~19시 · 월요일 쉼',src:[S.LJK]},
  {id:'s02',ig:[{c:'DZ6rLzhyivf',u:'otonano_hitorigoto',l:13236,m:62},{c:'DBpzzBdvXk0',u:'kobakia_foodlog',l:11701,m:27},{c:'DeoZSM9TAQX',u:'ekubo__room',l:11360,m:16}],n:'쿠라마에 창고 거리',jp:'蔵前',r:'kura',what:'옛 창고를 고친 카페·소품샵(툴숍 노보리·Koncent) — 「도쿄의 브루클린」',st:'쿠라마에역',tip:'호텔 앞 아침 산책 코스',src:[S.ELLE,S.LJK]},
  {id:'s03',ig:[{c:'DfMwCkmyCOY',u:'dream_injapan',l:7888,m:77},{c:'DNQKOntxlsg',u:'coco_tabilife',l:5050,m:18},{c:'C58LC5JSt8j',u:'odaiba_date',l:372,m:24}],n:'수상버스 호타루나',jp:'ホタルナ',r:'kura',what:'마쓰모토 레이지가 디자인한 배로 스미다강 → 히노데 부두',st:'아사쿠사역 도보 3분',src:[S.GTA]},
  {id:'s04',ig:[{c:'DaDA8yITHLF',u:'noko_noko_kinoko0',l:12511,m:2},{c:'De_zsHKNFYs',u:'shopping_monster1224',l:4640,m:38},{c:'DZ4mxXcPxKz',u:'kodo._.oji',l:1116,m:4}],n:'갓파바시 도구 거리',jp:'かっぱ橋道具街',r:'kura',what:'주방용품·음식 모형 가게 거리',st:'다와라마치역',hours:'가게마다 다름',src:[S.GTA]},
  {id:'s05',ig:[{c:'ChZT98KjNpP',u:'kubo_tabi_',l:31053,m:13},{c:'DA3I5S2hBde',u:'hidamari_date',l:3624,m:5},{c:'DB31rOAPp0f',u:'shitaikoto_trip',l:2826,m:3}],n:'아사쿠사 하나야시키',jp:'浅草花やしき',r:'kura',what:'오래된 작은 놀이공원 — 아이들 좋아함',st:'아사쿠사역',src:[S.GTA]},
  {id:'s06',ig:[{c:'DRRb8gXEY7K',u:'yevel_travel',l:4215,m:305},{c:'C4zJK25ScmH',u:'rainbowholic',l:2865,m:18},{c:'DbSpHV7xAdZ',u:'bingu.moments',l:741,m:12}],n:'아사쿠사 문화관광센터 8층 전망대',jp:'浅草文化観光センター',r:'sensoji',what:'나카미세·센소지·스카이트리가 한 번에',st:'가미나리몬 맞은편',hours:'9~22시 · 무료 · 쉬는 날 없음',src:[S.TTI]},
  {id:'s07',ig:[{c:'CwFlQmULX0R',u:'tokyopass',l:2430,m:177},{c:'DLKCi9Cv___',u:'smallfangg',l:2398,m:25},{c:'DF99puITqu3',u:'kobakia_foodlog',l:1496,m:4}],n:'가미나리몬',jp:'雷門',r:'sensoji',what:'큰 빨간 제등 문 — 가족사진',st:'아사쿠사역',tip:'15시 넘으면 사람 많아짐 → 사진 먼저',course:true,src:[S.GTA,S.CRS]},
  {id:'s08',ig:[{c:'DQyKbALk82A',u:'maazitravel_official',l:8195,m:23},{c:'Dbk7S7uyQRh',u:'tokyogourmet3',l:1252,m:0},{c:'DXgfhPOlPU6',u:'goma_asakusa_gourmet',l:750,m:45}],n:'나카미세 거리',jp:'仲見世通り',r:'sensoji',what:'닌교야키·센베이·기념품 가게 길',st:'아사쿠사역',hours:'9:30~18시쯤',course:true,src:[S.GTA,S.SHP]},
  {id:'s09',ig:[{c:'CxSqH-oSSgF',u:'kyoko1903',l:95766,m:354},{c:'DNahX4Mz8d5',u:'ir47363',l:12698,m:44},{c:'C1JqOroB3RC',u:'mogumogu__tokyo',l:6969,m:2}],n:'센소지',jp:'浅草寺',r:'sensoji',what:'도쿄에서 가장 오래된 절 · 기모노 사진 명소',st:'아사쿠사역',tip:'기모노 대여는 일찍 예약',course:true,src:[S.GTA,S.GTI]},
  {id:'s10',ig:[{c:'DVhhWT7gQ3Y',u:'_kanagourmet',l:9984,m:16},{c:'C6hbip0Sskg',u:'i_am_taka.journey',l:2230,m:2},{c:'C08_Sf-pR7H',u:'sonoko_tabi',l:1048,m:1}],n:'아메요코 시장',jp:'アメ横',r:'ueno',what:'과자 도매·신발·약·길거리 음식',st:'우에노역·오카치마치역',tip:'니키노카시(과자) · OS드럭',course:true,src:[S.SHP,S.CRS]},
  {id:'s11',ig:[{c:'DV5EFrzCYgS',u:'ygt1016',l:51281,m:295},{c:'DXJe_bDmIri',u:'enomoneyaya',l:26589,m:41},{c:'C5gFSM0JZzY',u:'yuyubaobao520',l:3905,m:20}],n:'야마시로야',jp:'ヤマシロヤ',r:'ueno',what:'6층 장난감 백화점 — 토미카·포켓몬·산리오·가챠',st:'우에노역 앞',hours:'10~21:30 · 면세',course:true,src:[S.SHP]},
  {id:'s12',ig:[{c:'Dey7sJBk-kx',u:'tokyopass',l:1615,m:30},{c:'DbSpHV7xAdZ',u:'bingu.moments',l:741,m:12}],n:'우에노 공원·시노바즈 연못',jp:'上野恩賜公園',r:'ueno',what:'연못 산책 · 공원 안 세이요켄',st:'우에노역',src:[S.TSU,S.TCU]},
  {id:'s13',ig:[{c:'Cu6Y3FtJ-Tg',u:'by_muo',l:604974,m:3414},{c:'C2HvhJCvk62',u:'hwung_travel',l:25456,m:275},{c:'CzYrpebPlUW',u:'leesutory',l:1535,m:90}],n:'시부야 스크램블 교차로',jp:'渋谷スクランブル交差点',r:'shibuya',what:'한 번에 수천 명이 건너는 교차로',st:'시부야역',course:true,src:[S.GTI,S.CRS]},
  {id:'s14',ig:[{c:'DeD2GpJolpf',u:'hichem_airways',l:1982,m:78},{c:'DGStV0HyFLf',u:'shibuya_news',l:1035,m:36},{c:'Df9zWkZKn0n',u:'nihongoeveryday1',l:386,m:19}],n:'하치코 동상',jp:'忠犬ハチ公像',r:'shibuya',what:'충견 하치 — 만남의 장소',st:'시부야역 하치코 출구',course:true,src:[S.CRS]},
  {id:'s15',ig:[{c:'C2HvhJCvk62',u:'hwung_travel',l:25456,m:275},{c:'C-fPo3SRnSz',u:'horeng_travel',l:4670,m:117},{c:'C3u2_2lRU3i',u:'tokyopass',l:3300,m:133}],n:'시부야 스카이',jp:'SHIBUYA SKY',r:'shibuya',what:'옥상 전망대 · 일몰 16:28 무렵 야경',st:'스크램블 스퀘어',tip:'옥상은 모자·셀카봉 금지 → 코인로커 · 비 오면 옥상 닫힐 수 있음',course:true,src:[S.CRS]},
  {id:'s16',ig:[{c:'Dd75ZMLivdY',u:'tomin_spot',l:5653,m:2},{c:'ClQ3M5_JeSE',u:'tokyoexperiences',l:962,m:5},{c:'DewWMvVKma_',u:'bloom_shibuya',l:608,m:3}],n:'시부야 파르코 6층',jp:'渋谷PARCO',r:'shibuya',what:'닌텐도 도쿄·포켓몬센터·점프숍 한 층',st:'시부야역',hours:'10~21시 · 면세',tip:'닌텐도는 입장 줄',course:true,src:[S.SHP,S.TSK]},
  {id:'s17',ig:[{c:'DYqM1r2E_Fs',u:'yans__world',l:1315,m:24},{c:'Dfor01YmqNZ',u:'trip_note_official',l:316,m:2},{c:'DSZyjSNEgAv',u:'azzapi_',l:50,m:5}],n:'메이지진구',jp:'明治神宮',r:'harajuku',what:'숲속 신사 · 입구 도리이~본전',st:'메이지진구마에역',hours:'무료',tip:'자갈길이라 아이 다리 아픔 → 본전까지만',course:true,src:[S.CRS,S.GTI]},
  {id:'s18',ig:[{c:'Ct_PqPrgeYD',u:'brave97s',l:17066,m:855},{c:'Dd_p85gTCUP',u:'_seriousfoodblog_',l:8210,m:17},{c:'DeOcpjMCW8M',u:'tomin_spot',l:2995,m:5}],n:'다케시타 거리',jp:'竹下通り',r:'harajuku',what:'가와이 문화·크레페·다이소',st:'JR 하라주쿠역',tip:'큰길만 · 사람 사진은 먼저 물어보기',course:true,src:[S.GTI,S.CRS]},
  {id:'s19',ig:[{c:'DeqKrZiTchc',u:'fattsai',l:1050,m:7},{c:'DaFWpKeSRJ9',u:'hamoni_trip',l:141,m:0},{c:'C9eo1vWJm-a',u:'checknflower',l:0,m:3}],n:'키디랜드 하라주쿠',jp:'キデイランド原宿',r:'harajuku',what:'치이카와·스누피·리락쿠마·산리오 층별',st:'메이지진구마에역',hours:'11~20시 · 면세',course:true,src:[S.SHP]},
  {id:'s20',ig:[{c:'DanP9YXlOJU',u:'dosankim_',l:702,m:25},{c:'DF5Vfa9yqOj',u:'travel_soyoungkim',l:26,m:1},{c:'C7MhCznBhVS',u:'ain__nai',l:20,m:0}],n:'도큐플라자 거울 에스컬레이터',jp:'東急プラザ表参道',r:'harajuku',what:'만화경 같은 거울 터널 — 사진 명소',st:'오모테산도·메이지진구마에역',src:[S.GTI]}
];

/* 🛒 마트 3 — 로컬 마트 · 식료품 마트 · 드럭스토어 */
GUIDE.marts = [
  {id:'m01',n:'오제키 아사쿠사 가미나리몬점',jp:'オオゼキ',r:'sensoji',st:'가미나리몬에서 약 100m',feat:'바이어가 시장에서 직접 고르는 식료품 마트',buy:'과일·반찬·조미료·술·기념품 식품',src:[S.LJM]},
  {id:'m02',n:'로저스 아사쿠사점',jp:'ロヂャース',r:'kura',st:'신나카미세 상점가',feat:'싸기로 유명한 동네 할인 마트',buy:'과자·음료·레트로 식품·생활용품',src:[S.LJM]},
  {id:'m03',ig:[{c:'DJtf3nlpFCg',u:'jinie.jpg',l:1697,m:10},{c:'DgYkoCizS-A',u:'osaka.nattsu',l:616,m:18},{c:'DXm4T6Dka35',u:'travelsenary',l:434,m:1}],n:'OS드럭 우에노',jp:'OSドラッグ',r:'ueno',st:'아메요코(우에노·오카치마치)',feat:'면세는 안 되지만 원래 값이 쌈',buy:'상비약·파스·화장품',src:[S.SHP]}
];

/* 🛍 꼭 살 것 30 — 갈래마다 6 */
GUIDE.buys = [
  // 👕 옷·패션
  {id:'b01',ig:[{c:'DgKX3uZMdT4',u:'mosi_trip',l:107,m:0},{c:'DgKuQZ_zhoq',u:'doori_able',l:88,m:7},{c:'DN4Xd9ZzPXl',u:'jptripseo',l:23,m:0}],n:'키즈 히트텍',cat:'fashion',where:'유니클로·GU',why:'12월 도쿄 아침 8~10°C — 아이 속옷으로',inList:true,src:[S.SHP]},
  {id:'b02',ig:[{c:'Ddux5VZk8bB',u:'dailyfashion_news',l:4387,m:36},{c:'CoOhbipP55J',u:'nawonny',l:178,m:1},{c:'C3fHPxlPiya',u:'shanebsy',l:117,m:0}],n:'휴먼메이드 모자·반팔티',cat:'fashion',where:'시부야 파르코',why:'일본 스트릿 브랜드 — 한정 모자는 금방 품절',opt:'오픈 직후에 가야 사이즈 있음',src:[S.TSF]},
  {id:'b03',ig:[{c:'DGkDoLGPnrU',u:'locally.official',l:427,m:2},{c:'DFKbAajz9QP',u:'mimmoo_ving',l:266,m:35},{c:'DQLiBpVEbas',u:'_mylime',l:192,m:1}],n:'빔즈 재팬 한정 토트백',cat:'fashion',where:'빔즈 재팬(신주쿠) 1층',why:'매장 한정 에코백·굿즈',src:[S.TSF]},
  {id:'b04',ig:[{c:'Cy0XdPAJTNT',u:'daily_seolah',l:2871,m:173},{c:'C0Vbck8vDuC',u:'trip_mapsi',l:1909,m:23},{c:'DATdm5BSbyx',u:'22u.zip',l:1595,m:50}],n:'꼼데가르송 가디건',cat:'fashion',where:'긴자·오모테산도 매장',why:'나를 위한 선물로 인기',src:[S.TS26]},
  {id:'b05',ig:[{c:'CXFkZGuJNrO',u:'croket_official',l:2842,m:237},{c:'Cys4R6aJjTQ',u:'croket_official',l:723,m:0},{c:'DErqa-wJ7c9',u:'mokomom_dailyfashion',l:124,m:18}],n:'비비안웨스트우드 레드라벨 스타킹',cat:'fashion',where:'긴자·오모테산도 매장',why:'부담 없는 값의 명품 선물',src:[S.TS26]},
  {id:'b06',ig:[{c:'DJYihCMT71g',u:'nppip_japan',l:450,m:0},{c:'Dah_HmvzU56',u:'so.affection',l:359,m:7},{c:'DHSzklRgvFV',u:'socks.digging.club',l:169,m:6}],n:'캐릭터 양말',cat:'fashion',where:'다케시타 거리 다이소',why:'싸고 종류 많음(다이소는 면세 안 됨)',src:[S.SHP]},
  // 🧸 잡화·소품
  {id:'b07',ig:[{c:'C2GvMTeyCUf',u:'commahana1030',l:275,m:82},{c:'CfsXg5xpu-w',u:'tokyotomin',l:71,m:9},{c:'Dfl_YvNTGZm',u:'yejamae_',l:60,m:1}],n:'닌텐도 도쿄 한정 굿즈',cat:'goods',where:'시부야 파르코 6층',why:'마리오·젤다·동물의 숲 식기·티셔츠·인형 — 한정판',opt:'입장 줄',src:[S.TSK]},
  {id:'b08',ig:[{c:'DZH96OwklBz',u:'poketlog',l:1099,m:1336},{c:'Dc-yQK1pFMp',u:'busan_osori',l:166,m:6},{c:'Dch8kHFzenG',u:'ffunnyggang',l:143,m:2}],n:'포켓몬 카드 팩',cat:'goods',where:'포켓몬센터(시부야 파르코 6층)',why:'아이 선물',inList:true,src:[S.SHP]},
  {id:'b09',ig:[{c:'C_xIE-JSaH4',u:'jinlly_log',l:34996,m:367},{c:'DRZlxtzDyrz',u:'72.in',l:3673,m:43},{c:'DENBnj0ydRr',u:'72.in',l:745,m:8}],n:'가챠(캡슐토이)',cat:'goods',where:'야마시로야 · 대형 가챠 매장',why:'동전으로 뽑는 작은 피규어 — 아이들 최애',opt:'100엔 동전 준비',src:[S.FJG,S.SHP]},
  {id:'b10',ig:[{c:'C4Ky2wup1rC',u:'kakimori_tokyoshop',l:71819,m:334},{c:'CxBmkLIBN7W',u:'greenriver_stationery',l:69,m:4},{c:'C3jM83UPez3',u:'navr_studio',l:25,m:0}],n:'카키모리 나만의 노트',cat:'goods',where:'카키모리(쿠라마에)',why:'표지·속지·링 골라 그 자리에서 제작',src:[S.LJK]},
  {id:'b11',ig:[{c:'DQO5pZvD315',u:'life_cheatkey',l:4776,m:6},{c:'DZFUq6jP4uF',u:'freeiaan',l:3602,m:320},{c:'DQRecmfjRvC',u:'useful.folder',l:653,m:0}],n:'사라사·제트스트림 볼펜',cat:'goods',where:'로프트',why:'한국보다 싸고 색이 많음',inList:true,src:[S.SHP]},
  {id:'b12',ig:[{c:'DNUZ27hStAS',u:'zojirushi_korea',l:80,m:2},{c:'DKdkXBIzzpV',u:'umma_lida',l:56,m:81},{c:'C3rM5I0Pi2W',u:'luv.ggyukong',l:0,m:2}],n:'조지루시·써모스 텀블러',cat:'goods',where:'로프트',why:'가볍고 보온 잘 됨',inList:true,src:[S.SHP]},
  // 💄 화장품·뷰티
  {id:'b13',ig:[{c:'DWbcNNTCQ6G',u:'bodlee_',l:929,m:8},{c:'Dbx5OnLzW_B',u:'bbi.bbo_cosmetic',l:233,m:10},{c:'DW0noY3iYdc',u:'hello_fukuoka',l:39,m:5}],n:'비오레 UV 아쿠아리치 선크림',cat:'beauty',where:'돈키호테·마츠모토키요시·선드럭',why:'끈적임·백탁 적음',price:'약 700~900엔',inList:true,src:[S.TSD]},
  {id:'b14',ig:[{c:'DaP6nSYz9gc',u:'hayun_cosme',l:6128,m:21},{c:'DB8VDn3x5P_',u:'nppip_japan',l:769,m:2},{c:'C4xDYJjvIpD',u:'cdcm.wool',l:185,m:5}],n:'퍼펙트 휩 폼클렌징',cat:'beauty',where:'돈키호테',why:'선물용으로 좋음',src:[S.TS26]},
  {id:'b15',ig:[{c:'Dfrkt3LI2Q4',u:'yean_pick',l:364,m:80},{c:'Bvu4aDkAse6',u:'unnine_sunghee',l:359,m:6},{c:'DDddOtLzpWV',u:'zzangco_21',l:264,m:15}],n:'세잔느 소프트 블러셔',cat:'beauty',where:'드럭스토어',why:'가벼운 화장용 · 펄 있음/없음',src:[S.TCS]},
  {id:'b16',ig:[{c:'CrA9bIXuX2f',u:'moka.3o',l:20285,m:53},{c:'CttcUGAy_MO',u:'mwnail.kt',l:11330,m:25},{c:'Ctf6pcXBcxt',u:'u_k_a_2',l:5431,m:3}],n:'&be 컨실러·아이섀도 팔레트',cat:'beauty',where:'드럭스토어',why:'4색 팔레트 인기',src:[S.TCS]},
  {id:'b17',ig:[{c:'C06SDszhsT3',u:'futago.cosme',l:4859,m:2},{c:'Cl0cbnhgasl',u:'koharun.rooom',l:1390,m:6},{c:'CslifkbJo5z',u:'maquia.magazine',l:1139,m:2}],n:'비세 립 플럼핑 글로스',cat:'beauty',where:'드럭스토어',why:'입술 볼륨·보습, 립스틱 밑에도',src:[S.TCS]},
  {id:'b18',ig:[{c:'DSKX-ONEqJD',u:'corecty_net',l:29183,m:89},{c:'DgZwu9tErnb',u:'tagright_official',l:2509,m:64},{c:'DWTYi3zDokV',u:'brave97s',l:1891,m:23}],n:'이하다 약용 파우더',cat:'beauty',where:'약국·드럭스토어',why:'민감 피부용 자외선 차단 파우더',src:[S.TCS]},
  // 🍫 간식·식품·디저트
  {id:'b19',ig:[{c:'DEovo-8vXtl',u:'matbangeae',l:16885,m:221},{c:'Dah5hDXpdY7',u:'me.at_arineve',l:4863,m:45},{c:'DbnXbT2pGDa',u:'may_0823_love',l:4051,m:36}],n:'도쿄바나나',cat:'food',where:'도쿄역·나리타 공항 면세점',why:'기본 기념 과자 · 한정 포장',price:'4개 594엔 · 8개 1,166엔 · 12개 1,728엔',inList:true,src:[S.TCS,S.SHP]},
  {id:'b20',ig:[{c:'DELy8ekygbx',u:'kkutti_h',l:27469,m:650},{c:'DFCPE3dSAtt',u:'mukpresident',l:13683,m:163},{c:'DQoiC7hE9bY',u:'jjuudy._.c',l:1506,m:96}],n:'뉴욕 퍼펙트 치즈',cat:'food',where:'도쿄역',why:'줄 서는 치즈 쿠키 — 오전에 자주 매진',price:'5개 775엔 · 8개 1,080엔',src:[S.TCS]},
  {id:'b21',ig:[{c:'BfDUFc7AopH',u:'dinnerqueen',l:1034,m:74},{c:'Bly8KJcg_xL',u:'jyj_6',l:594,m:8},{c:'DNXNbJayon_',u:'_______emi__',l:473,m:83}],n:'프레스 버터 샌드',cat:'food',where:'도쿄역·시부야역',why:'홋카이도 버터크림 샌드',price:'5개 1,000엔 · 9개 1,710엔',src:[S.TCS,S.TS26]},
  {id:'b22',ig:[{c:'DJuD-2jTqyw',u:'live_intokyo',l:7842,m:22},{c:'Cjtn4r0vHFs',u:'maccha_lover',l:7592,m:6},{c:'CwcpyqVRXqq',u:'gachagacha_365',l:2989,m:7}],n:'로이스 생초콜릿',cat:'food',where:'나리타 제3터미널 면세점',why:'냉장이라 마지막 날 공항에서',inList:true,src:[S.SHP,S.CRS]},
  {id:'b23',ig:[{c:'C1_LtkTLDuH',u:'jmt_zero',l:3104,m:29},{c:'C3HHSJDSnLY',u:'someda._.ily',l:951,m:224},{c:'DPX19XSkY3L',u:'mureung._.dowon',l:281,m:27}],n:'킷캣 말차',cat:'food',where:'돈키호테·드럭스토어',why:'일본 맛 킷캣 — 나눠 주기 좋음',inList:true,src:[S.SHP]},
  {id:'b24',ig:[{c:'DB-3HY3yLnr',u:'jobsick_eat',l:537,m:3},{c:'DJEJ1duzmRD',u:'nppip_japan',l:491,m:1},{c:'DGpoN50vSWf',u:'camping_foodmd',l:307,m:7}],n:'이치란 라멘 키트',cat:'food',where:'돈키호테·이치란 매장',why:'집에서 먹는 이치란',inList:true,src:[S.SHP]},
  // 💊 약·생활용품·기타
  {id:'b25',ig:[{c:'C-P255yiLwB',u:'daero._.nana',l:3296,m:120},{c:'DQGb-LjASC1',u:'rose_salrim',l:2396,m:37},{c:'DKg543YxHt2',u:'japan_realtrip',l:1832,m:3}],n:'오타이산',cat:'med',where:'드럭스토어·돈키호테',why:'생약 소화제 — 과식·속쓰림',price:'48포 약 1,200~1,400엔',inList:true,src:[S.TSD,S.SHP]},
  {id:'b26',ig:[{c:'Crhmr0bppke',u:'nppip_japan',l:1358,m:1},{c:'DPMAlG7E5wM',u:'hyunjudal',l:136,m:7},{c:'DCmX3AzzmHV',u:'fag0922',l:52,m:2}],n:'이브 퀵',cat:'med',where:'드럭스토어',why:'두통·생리통 · 위 보호 성분',price:'40정 약 800~1,000엔',src:[S.TSD,S.TCS]},
  {id:'b27',ig:[{c:'C-P255yiLwB',u:'daero._.nana',l:3296,m:120},{c:'DZ3yHKOvixc',u:'jjonghee_lee',l:2145,m:108},{c:'DHf-cHPzjtt',u:'daero._.nana',l:1474,m:149}],n:'동전 파스(로이히츠보코)',cat:'med',where:'드럭스토어·돈키호테',why:'강한 온열감 — 어르신 선물',price:'156매 약 500~700엔',inList:true,src:[S.TSD,S.SHP]},
  {id:'b28',ig:[{c:'DbaiJHCB6uS',u:'yunitrip_',l:3665,m:28},{c:'DHf-cHPzjtt',u:'daero._.nana',l:1474,m:149},{c:'DCZAbOvyg1b',u:'mochimochi_jpn',l:1431,m:2}],n:'휴족시간',cat:'med',where:'드럭스토어',why:'종아리에 붙여 다리 피로 풀기',inList:true,src:[S.TSD,S.SHP]},
  {id:'b29',ig:[{c:'DfYgxiZBkA9',u:'bbo__rida',l:640,m:7},{c:'DJjEVwKRYya',u:'freeiaan',l:518,m:4},{c:'Df6VnN_IjNj',u:'hey.ynch',l:306,m:23}],n:'메구리즘 스팀 아이마스크',cat:'med',where:'드럭스토어',why:'뜯으면 40도 스팀 · 무향·유자·라벤더',src:[S.TSD]},
  {id:'b30',ig:[{c:'DXwm4G_Ej-u',u:'hari.hour',l:1964,m:35},{c:'DfcKSr8k1Yb',u:'ho.ongs_',l:672,m:5},{c:'DUrhRshE0N5',u:'nyong_tour',l:327,m:62}],n:'카베진',cat:'med',where:'드럭스토어',why:'위장약 — 가성비 선물',inList:true,src:[S.TS26,S.SHP]}
];
GUIDE.posts = ['C8kBZ_KvTS7','DMh-RZ-zxN7','DeF-tCEP9wn','DCwa3GmzWan','DVxAa93Ae2H','DfCSP_vn4Np','C4xskc9ypoZ','C55w28GPBD6','CnRa5xENTwk','DAfYAtkSB5l','DEOaZZrTjl-','DgE1_9kyh6E','C1eZpgJS-Ai','DVI1EQHEyJG','CzgOHyQB474','DQ3viufE9_p','DfJ0TolS5Gc','DgCHK7IDBRx','DCIrAK1T9fx','CvTfDrxOnfC','C5iXkiDv7UK','DalhmzjSJM1','C3FYAtSyc30','DHLGaBfzplb','DeoN8XOzXYd','DYjm1WTmG-x','DBtGsBcTFXE','CYySjZaDtk1','CkqP5t-Sz-E','C-t_Mk4pcci','CqIQRK3v1dv','DT9PTnwATmc','C8JhShhydaN','DUfouNJEwCv','DUpka8gk3pE','DfLlDXYSSsV','Co9u06nDLUe','DShpwI9k2Xu','DVDxJMkE151','CowjoAjsBB4','DOyapedk4gD','C8b8nF-vz3r','CpFP05pvYoz','CphhQCrSmYp','DHVvGgYSQlz','DECYgCIzHzo','DMsH5-nzXHt','DQehkYMEiN7','CxP3XRZS-3B','C0yeWDkpyfK','DDtu5WDJvMC','DgBhbhyOtSW','Dd6NO8FEk04','DDei5InSIBk','DehIZe1srTs','C6x_QMayBh1','DDZ7guUzYzr','C86g8HlyWn-','C19IE8-yce-','CiHvZ7RjTSQ','DXopp6kjTL6','Db-f0gGD1B_','Cdfgr5ijFip','Db7zUS7x0sT','C5I3GeAPHOy','DJWg05sSYhX','DTaFhPFk0e3','Dbara_-Sh2P','DV8dMrnk8_G','DdbPfttzTxp','Df1j4WGDYZ_','DDG8MRAT9mm','C-NAGjZyDOV','DRLzBm6CbCp','DT7WxFmE8v3','DZeEPMshoBl','C4QDV1YPtIs','DOYNIGrkj0X','Cy5uJsny3pu','DUDLrDUEZSG','C-5M_nFSE8-','C_PPHVCy-ZD','C9W2kMmpIoF','Cot3auBy8Mh','CujlNelynXQ','Cf3osooDLAK','Ci7QsXFLjGL','Dfo24EHkhNz','DJBzQXpPQkw','C8tot6ZS0ex','C0tNE6SPLxd','DbWfz5nTF3u','DWr34HlEzPH','DdZAv4uIpRF','DfraYV6TXKd','DbXqT9sTs8S','DVdNQHZEl9I','C9jvPhRNQ87','DECbbFOS80o','C2RzKbMylsR','C5iuOVcvyvr','DfV9o-XB4e_','DfReHt4JC-8','DfegwiwvNOX','CzVGn7xv6zD','DUlEzjhAe5o','CruP7Uns-93','CjsFxN-uxak','CpLBG0mj3wm','CEZ7m7cJfcZ','BjhE0e5lS6g','C53BGKhJEEK','C9qlf9Zh2jL','DX5qZBZgY2u','CqaMyp2jhQz','DUGCRIOiR9h','DNdKJdxhWSM','CX1UIPpIPGC','Dek9MhrPyj6','CztVYWXv0jl','CrshfV4AZ41','CcfJImEJHQw','CtJexykSB1p','C68rvMDMEYE','DNSvOj9PIPl','Dcf10m-h8H0','C2LIMYVv1dt','Da8HsONoUhw','DBqQu_KTN6y','Ci2U1Z6unSh','CrxnInJpnSX','C29i1PxSC8K','C4Ky2wup1rC','Dc5rURzTynQ','Da6bm8KE-H-','DZ6rLzhyivf','DBpzzBdvXk0','DeoZSM9TAQX','DfMwCkmyCOY','DNQKOntxlsg','C58LC5JSt8j','DaDA8yITHLF','De_zsHKNFYs','DZ4mxXcPxKz','ChZT98KjNpP','DA3I5S2hBde','DB31rOAPp0f','DRRb8gXEY7K','C4zJK25ScmH','DbSpHV7xAdZ','CwFlQmULX0R','DLKCi9Cv___','DF99puITqu3','DQyKbALk82A','Dbk7S7uyQRh','DXgfhPOlPU6','CxSqH-oSSgF','DNahX4Mz8d5','C1JqOroB3RC','DVhhWT7gQ3Y','C6hbip0Sskg','C08_Sf-pR7H','DV5EFrzCYgS','DXJe_bDmIri','C5gFSM0JZzY','Dey7sJBk-kx','Cu6Y3FtJ-Tg','C2HvhJCvk62','CzYrpebPlUW','DeD2GpJolpf','DGStV0HyFLf','Df9zWkZKn0n','C-fPo3SRnSz','C3u2_2lRU3i','Dd75ZMLivdY','ClQ3M5_JeSE','DewWMvVKma_','DYqM1r2E_Fs','Dfor01YmqNZ','DSZyjSNEgAv','Ct_PqPrgeYD','Dd_p85gTCUP','DeOcpjMCW8M','DeqKrZiTchc','DaFWpKeSRJ9','C9eo1vWJm-a','DanP9YXlOJU','DF5Vfa9yqOj','C7MhCznBhVS','DJtf3nlpFCg','DgYkoCizS-A','DXm4T6Dka35','DgKX3uZMdT4','DgKuQZ_zhoq','DN4Xd9ZzPXl','Ddux5VZk8bB','CoOhbipP55J','C3fHPxlPiya','DGkDoLGPnrU','DFKbAajz9QP','DQLiBpVEbas','Cy0XdPAJTNT','C0Vbck8vDuC','DATdm5BSbyx','CXFkZGuJNrO','Cys4R6aJjTQ','DErqa-wJ7c9','DJYihCMT71g','Dah_HmvzU56','DHSzklRgvFV','C2GvMTeyCUf','CfsXg5xpu-w','Dfl_YvNTGZm','DZH96OwklBz','Dc-yQK1pFMp','Dch8kHFzenG','C_xIE-JSaH4','DRZlxtzDyrz','DENBnj0ydRr','CxBmkLIBN7W','C3jM83UPez3','DQO5pZvD315','DZFUq6jP4uF','DQRecmfjRvC','DNUZ27hStAS','DKdkXBIzzpV','C3rM5I0Pi2W','DWbcNNTCQ6G','Dbx5OnLzW_B','DW0noY3iYdc','DaP6nSYz9gc','DB8VDn3x5P_','C4xDYJjvIpD','Dfrkt3LI2Q4','Bvu4aDkAse6','DDddOtLzpWV','CrA9bIXuX2f','CttcUGAy_MO','Ctf6pcXBcxt','C06SDszhsT3','Cl0cbnhgasl','CslifkbJo5z','DSKX-ONEqJD','DgZwu9tErnb','DWTYi3zDokV','DEovo-8vXtl','Dah5hDXpdY7','DbnXbT2pGDa','DELy8ekygbx','DFCPE3dSAtt','DQoiC7hE9bY','BfDUFc7AopH','Bly8KJcg_xL','DNXNbJayon_','DJuD-2jTqyw','Cjtn4r0vHFs','CwcpyqVRXqq','C1_LtkTLDuH','C3HHSJDSnLY','DPX19XSkY3L','DB-3HY3yLnr','DJEJ1duzmRD','DGpoN50vSWf','C-P255yiLwB','DQGb-LjASC1','DKg543YxHt2','Crhmr0bppke','DPMAlG7E5wM','DCmX3AzzmHV','DZ3yHKOvixc','DHf-cHPzjtt','DbaiJHCB6uS','DCZAbOvyg1b','DfYgxiZBkA9','DJjEVwKRYya','Df6VnN_IjNj','DXwm4G_Ej-u','DfcKSr8k1Yb','DUrhRshE0N5']; /* 인스타 근거 게시물 279개 — 2026-12-02 조회 · 일본어 이름 검색 → 글에 가게·물건 이름이 있는 것만 · #광고·협찬 글 뺌 · 좋아요 많은 순 3개 */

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

/* ===== 66판 (2026-12-02 밤) — 🏬 가게별 쇼핑 · 🌅 아침·장보기 · 📅 일정 따라 =====
   사장님 「돈키호테 30 · 피규어·장난감 10 · 무인양품 · GU · 유니클로 30씩 · 아침 맛집 · 마트 장보기 3곳 이상 · 일정 따라 근처 연결」
   shop = donki·toy·muji·gu·uq · p = 출처에 적힌 값 그대로(없으면 빈칸) · who = 여·남·키즈 · meat = 고기 들어감(한국 반입 안 됨)
   collab = 협업 상품(시기마다 바뀜) · src = 실제로 읽은 글만 */
Object.assign(S, {
  HOL:['홀라플라이 돈키호테 쇼핑리스트(2025-03)','https://esim.holafly.com/ko/travel-tips/japan-don-quijote-shopping-list/'],
  LJD:['LIVE JAPAN 돈키호테 화장품 10선(2026)','https://livejapan.com/ko/article-a0005789/'],
  JWM:['Japan Web Magazine 무인양품 가이드(2026-10)','https://jw-webmagazine.com/tips/muji-japan-shopping-guide-what-to-buy/'],
  MJ49:['MATCHA 무인양품 추천 49(2026-10)','https://matcha-jp.com/jp/27790'],
  JWG:['Japan Web Magazine GU 가이드(2026-10)','https://jw-webmagazine.com/tips/best-things-to-buy-in-gu'],
  NLG:['ねとらぼ GU 패디드 파카(2025 겨울 상품)','https://nlab.itmedia.co.jp/research/articles/4056177/'],
  JWU:['Japan Web Magazine 유니클로 가이드(2026-11)','https://jw-webmagazine.com/tips/best-things-to-buy-in-uniqlo-japan/'],
  B321:['beauty321 일본 유니클로 추천 15(2026-11)','https://www.beauty321.com/post/73638'],
  FJT:['FUN JAPAN 도쿄 토이쇼 2025','https://www.fun-japan.jp/ko/articles/14250'],
  TBA:['타베로그 아사쿠사 모닝 30(2025-02)','https://tabelog.com/matome/28024/'],
  TBK:['타베로그 쿠라마에 아침 카페 8(2018)','https://tabelog.com/matome/11466/'],
  TKU:['トクバイ 쿠라마에역 밤늦게 여는 마트','https://tokubai.co.jp/transit/rail_lines/station_groups/6426/opening_hour/overnight_opening'],
  MAF:['농식품부 휴대 축산물 검역(2026-07)','https://www.mafra.go.kr/bbs/home/792/578526/artclView.do']
});

/* 가게 칩 — where = 일정에 있는 매장 · maps = 일정 근처 매장 지도 검색 [이름, 검색어] */
GUIDE.shopCats = [
  {k:'donki', l:'🐧 돈키호테', where:'📅 2일 차 19:30 돈키호테 아사쿠사점 (코스 · 면세 카운터)', maps:[['아사쿠사점','ドン・キホーテ 浅草店']]},
  {k:'toy', l:'🧸 피규어·장난감', where:'📅 1일 차 15:30 야마시로야(우에노) · 2일 차 12:10 키디랜드(하라주쿠) · 14:00 시부야 파르코 6층 (닌텐도·포켓몬센터)', maps:[['야마시로야','ヤマシロヤ 上野'],['키디랜드','キデイランド 原宿店']]},
  {k:'muji', l:'🏷 무인양품', where:'코스에 따로 없음 — 지나가는 동네 매장 지도', maps:[['우에노','無印良品 上野'],['하라주쿠','無印良品 原宿'],['시부야','無印良品 渋谷']]},
  {k:'gu', l:'👖 GU', where:'코스에 따로 없음 — 지나가는 동네 매장 지도', maps:[['우에노','GU 上野'],['하라주쿠','GU 原宿'],['시부야','GU 渋谷']]},
  {k:'uq', l:'👕 유니클로', where:'코스에 따로 없음 — 지나가는 동네 매장 지도', maps:[['우에노','ユニクロ 上野'],['하라주쿠','ユニクロ 原宿'],['시부야','ユニクロ 渋谷']]}
];

/* 🏬 가게별 130 — 돈키호테 30 · 장난감 10 · 무인양품 30 · GU 30 · 유니클로 30 */
GUIDE.shops = [
  // 🐧 돈키호테 30 — 약 8 · 화장품 15 · 먹을 것 7
  {id:'dq01',shop:'donki',n:'파브론 골드 A',jp:'パブロンゴールドA',why:'종합 감기약 — 초기 감기·콧물·기침·목 아픔',src:[S.HOL]},
  {id:'dq02',shop:'donki',n:'카베진 코와 알파',jp:'キャベジンコーワα',why:'위장약 — 속 쓰림·소화 불량',src:[S.HOL]},
  {id:'dq03',shop:'donki',n:'오타이산',jp:'太田胃散',why:'국민 소화제 — 더부룩할 때',src:[S.HOL]},
  {id:'dq04',shop:'donki',n:'샤론파스',jp:'サロンパス',why:'파스 — 근육통·어깨 결림 (쿨·핫)',src:[S.HOL]},
  {id:'dq05',shop:'donki',n:'메구리즘 스팀 아이마스크',jp:'めぐりズム',why:'눈 피로·숙면 — 따뜻한 수면 안대',src:[S.HOL]},
  {id:'dq06',shop:'donki',n:'이브 진통제',jp:'イブ',why:'두통·생리통 — 빠르고 순한 진통제',src:[S.HOL]},
  {id:'dq07',shop:'donki',n:'로이히 츠보코 동전파스',jp:'ロイヒつぼ膏',why:'동전 모양 핫파스 — 혈액순환',src:[S.HOL]},
  {id:'dq08',shop:'donki',n:'스토파 설사약',jp:'ストッパ',why:'효과가 빠른 설사약 — 여행 비상약',src:[S.HOL]},
  {id:'dq09',shop:'donki',n:'사보리노 메가샷 나이트 마스크',jp:'サボリーノ',p:'2,530엔',why:'자기 전 붙이는 시트 마스크 — 요즘 주목',src:[S.LJD]},
  {id:'dq10',shop:'donki',n:'신비 메소드 더마 세럼',jp:'SHIMBI METHOD',p:'3,520엔',why:'바쿠치올·레티놀 유도체 세럼',src:[S.LJD]},
  {id:'dq11',shop:'donki',n:'더 리포 비타민C 딥 캡슐',jp:'ロート THE LYPO',p:'3,240엔',why:'로토 제약 비타민C 캡슐',src:[S.LJD]},
  {id:'dq12',shop:'donki',n:'히로인 메이크 롱앤컬 마스카라',jp:'ヒロインメイク',p:'1,320엔',why:'번지지 않는 필름 마스카라',src:[S.LJD]},
  {id:'dq13',shop:'donki',n:'VT 미니 레드 리들 S',jp:'VT',p:'979엔',why:'돈키호테 한정',src:[S.LJD]},
  {id:'dq14',shop:'donki',n:'케아나 나데시코 쌀 마스크',jp:'毛穴撫子 お米のマスク',p:'715엔',why:'돈코스 어워드 2025 가을·겨울 「세계가 사랑한」 1위',src:[S.LJD]},
  {id:'dq15',shop:'donki',n:'퀄리티 퍼스트 VC100 마스크',jp:'クオリティファースト',p:'770엔',why:'같은 어워드 2위',src:[S.LJD]},
  {id:'dq16',shop:'donki',n:'피노 헤어 마스크',jp:'フィーノ',why:'같은 어워드 3위 — 손상모 트리트먼트',src:[S.LJD]},
  {id:'dq17',shop:'donki',n:'케아나 나데시코 쌀 팩',jp:'毛穴撫子 お米のパック',p:'1,375엔',why:'같은 어워드 4위',src:[S.LJD]},
  {id:'dq18',shop:'donki',n:'비오레 UV 아쿠아 리치 워터리 에센스',jp:'ビオレUV アクアリッチ',p:'968엔',why:'같은 어워드 5위 — 매일 바르는 선크림',src:[S.LJD,S.HOL]},
  {id:'dq19',shop:'donki',n:'퍼펙트 휩 폼클렌징',jp:'パーフェクトホイップ',why:'쫀쫀한 거품 세안제',src:[S.HOL]},
  {id:'dq20',shop:'donki',n:'시루콧토 화장솜',jp:'シルコット',why:'스킨·팩용 화장솜',src:[S.HOL]},
  {id:'dq21',shop:'donki',n:'세잔느 메이크업 베이스',jp:'セザンヌ',why:'싼 값에 톤업·자외선 차단',src:[S.HOL]},
  {id:'dq22',shop:'donki',n:'캔메이크 립 틴트',jp:'キャンメイク',why:'지속력 좋은 립 틴트',src:[S.HOL]},
  {id:'dq23',shop:'donki',n:'케이트 아이섀도',jp:'ケイト',why:'한국에 없는 색이 많음',src:[S.HOL]},
  {id:'dq24',shop:'donki',n:'킷캣 (말차 등 일본 맛)',jp:'キットカット',why:'선물용 — 일본에만 있는 맛',src:[S.HOL]},
  {id:'dq25',shop:'donki',n:'모리나가 베이크 치즈',jp:'ベイク',why:'겉은 바삭 속은 촉촉한 진한 치즈 과자',src:[S.HOL]},
  {id:'dq26',shop:'donki',n:'훈와리 메이진 콩가루 모찌',jp:'ふんわり名人 きなこ餅',why:'입에서 녹는 콩가루 과자',src:[S.HOL]},
  {id:'dq27',shop:'donki',n:'이치란 라멘 (집에서 끓이는 것)',jp:'一蘭',why:'이치란 맛을 집에서',src:[S.HOL]},
  {id:'dq28',shop:'donki',n:'바몬드 카레 · 골든 카레',jp:'バーモントカレー',why:'일본 가정식 카레 고형 루',src:[S.HOL]},
  {id:'dq29',shop:'donki',n:'나가타니엔 오차즈케',jp:'永谷園 お茶づけ海苔',why:'밥에 뿌리고 뜨거운 물만 — 간단한 아침',src:[S.HOL]},
  {id:'dq30',shop:'donki',n:'후리카케',jp:'ふりかけ',why:'밥에 뿌려 먹는 — 맛 종류가 많음',src:[S.HOL]},

  // 🧸 피규어·장난감 10
  {id:'ty01',shop:'toy',n:'다마고치 파라다이스',jp:'たまごっちパラダイス',why:'옛날 다마고치가 새 기능으로 다시 나옴',where:'장난감 가게 — 야마시로야·키디랜드에서 찾아보기(재고는 매장마다)',kid:true,src:[S.FJT]},
  {id:'ty02',shop:'toy',n:'베이블레이드 X',jp:'BEYBLADE X',why:'2023년부터 나온 4세대 팽이 — 아이들 대결',where:'장난감 가게 — 야마시로야·키디랜드에서 찾아보기',kid:true,src:[S.FJT]},
  {id:'ty03',shop:'toy',n:'리카짱 × 산리오 콜라보',jp:'リカちゃん×サンリオ',why:'토이쇼 2025에서 아이 눈길을 끈 인형',where:'장난감 가게 — 야마시로야·키디랜드에서 찾아보기',kid:true,src:[S.FJT]},
  {id:'ty04',shop:'toy',n:'리카짱 × 명탐정 코난',jp:'リカちゃん×名探偵コナン',why:'같은 콜라보 시리즈',where:'장난감 가게 — 야마시로야·키디랜드에서 찾아보기',kid:true,src:[S.FJT]},
  {id:'ty05',shop:'toy',n:'프린트 카메라 프리카',jp:'PRINT CAMERA Purika',why:'찍으면 바로 인쇄되는 아이 카메라',where:'장난감 가게 — 야마시로야에서 찾아보기',kid:true,src:[S.FJT]},
  {id:'ty06',shop:'toy',n:'부타민톤',jp:'ブタミントン',why:'쇼와·헤이세이 때 장난감이 다시 나온 것',where:'장난감 가게 — 야마시로야에서 찾아보기',kid:true,src:[S.FJT]},
  {id:'ty07',shop:'toy',n:'건담 프라모델 (건프라)',jp:'ガンプラ',why:'어른·아이 같이 만드는 조립 모형',where:'장난감 가게 프라모델 층',src:[S.FJT,S.TSK]},
  {id:'ty08',shop:'toy',n:'닌텐도 도쿄 한정 굿즈',jp:'Nintendo TOKYO',why:'닌텐도 공식 매장 굿즈',where:'📅 2일 차 14:00 시부야 파르코 6층',src:[S.TSK,S.CRS]},
  {id:'ty09',shop:'toy',n:'포켓몬 카드 · 포켓몬 굿즈',jp:'ポケモンセンター',why:'포켓몬센터 공식 상품',where:'📅 2일 차 14:00 시부야 파르코 6층 포켓몬센터',kid:true,src:[S.CRS]},
  {id:'ty10',shop:'toy',n:'가챠 (캡슐 토이)',jp:'ガチャ',why:'동전 넣고 돌리는 미니 피규어 — 아이 용돈으로',where:'📅 1일 차 15:30 야마시로야 · 가챠 매장',kid:true,src:[S.FJG,S.CRS]},

  // 🏷 무인양품 30 — 먹을 것 11 · 화장품 6 · 생활·여행 13
  {id:'mj01',shop:'muji',n:'버터치킨 카레',jp:'素材を生かしたカレー バターチキン',p:'¥390',why:'2025년 무인양품 전체 판매 1위 · 순한 맛(2辛)',meat:true,src:[S.JWM,S.MJ49,S.MAF]},
  {id:'mj02',shop:'muji',n:'밥에 붓는 팔보채',jp:'ごはんにかける 八宝菜',p:'¥350',why:'재료 9가지 덮밥 소스',meat:true,src:[S.JWM,S.MAF]},
  {id:'mj03',shop:'muji',n:'토마토 조림 함박스테이크',jp:'素材を生かした トマトの煮込みハンバーグ',p:'¥390',why:'일본식 함박 — 호텔에서 데워 먹기',meat:true,src:[S.JWM,S.MAF]},
  {id:'mj04',shop:'muji',n:'돈지루 (돼지고기 된장국) 4인분',jp:'素材を生かした味噌汁 豚汁',p:'¥450',why:'뜨거운 물만 부으면 됨',meat:true,src:[S.JWM,S.MAF]},
  {id:'mj05',shop:'muji',n:'숙성 건면 라멘 해산물 간장 2인분',jp:'生麺を熟成乾燥させたラーメン 魚介しょうゆ',p:'¥390',why:'생면을 말린 라멘 — 수프에 닭기름',src:[S.JWM]},
  {id:'mj06',shop:'muji',n:'발효버터 바움쿠헨',jp:'不揃い 発酵バターバウム',p:'¥190',why:'싸고 가벼운 간식 — 「不揃い」 시리즈',src:[S.JWM,S.MJ49]},
  {id:'mj07',shop:'muji',n:'화이트초코 딸기',jp:'不揃い ホワイトチョコがけいちご',p:'¥420',why:'매장 앞에 늘 있는 대표 간식',src:[S.JWM,S.MJ49]},
  {id:'mj08',shop:'muji',n:'얼그레이 초코 딸기',jp:'不揃い アールグレイチョコがけいちご',why:'홍차 향 초코 딸기',src:[S.MJ49]},
  {id:'mj09',shop:'muji',n:'이모켄피 (고구마 스틱)',jp:'芋けんぴ',p:'¥130',why:'설탕 입힌 바삭한 고구마 과자',src:[S.JWM,S.MJ49]},
  {id:'mj10',shop:'muji',n:'소금 센베이',jp:'塩せんべい',p:'¥450',why:'단 걸 안 좋아하는 사람 선물',src:[S.JWM]},
  {id:'mj11',shop:'muji',n:'초코 양갱',jp:'備蓄おやつ チョコようかん',p:'¥950',why:'오래 두고 먹는 초코 양갱',src:[S.JWM]},
  {id:'mj12',shop:'muji',n:'발효 도입 미용액',jp:'発酵導入美容液',p:'¥1,990 (50mL)',why:'세안 뒤 처음 바르는 인기 미용액',src:[S.JWM,S.MJ49]},
  {id:'mj13',shop:'muji',n:'발효 도입 화장액',jp:'発酵導入化粧液',p:'¥1,590',why:'같은 발효 시리즈 화장수',src:[S.JWM]},
  {id:'mj14',shop:'muji',n:'전신용 미스트 (피부의 천연수)',jp:'肌の天然水 全身用ミスト',p:'¥690',why:'몸 전체에 뿌리는 보습 미스트',src:[S.JWM]},
  {id:'mj15',shop:'muji',n:'마일드 젤 클렌징 대용량',jp:'マイルドジェルクレンジング',p:'¥850 (220g)',why:'순한 젤 클렌징',src:[S.JWM,S.MJ49]},
  {id:'mj16',shop:'muji',n:'립 에센스 핑크',jp:'リップエッセンス ピンク',p:'¥890',why:'촉촉한 립 에센스',src:[S.JWM]},
  {id:'mj17',shop:'muji',n:'세안 겸용 시트 마스크',jp:'洗顔もできるすっきりマスク',p:'¥1,290 (30장)',why:'세안도 되는 시트 마스크',src:[S.JWM]},
  {id:'mj18',shop:'muji',n:'젤잉크 볼펜 (노크식)',jp:'さらさら描けるゲルインキボールペン ノック式',p:'¥120',why:'2025년 무인양품 문구 판매 1위',src:[S.JWM]},
  {id:'mj19',shop:'muji',n:'더블링 노트 A5',jp:'植林木ペーパー ダブルリングノート',p:'¥150',why:'싼 무지 노트',src:[S.JWM]},
  {id:'mj20',shop:'muji',n:'발 모양 직각 양말',jp:'足なり直角靴下',why:'뒤꿈치가 90도라 안 벗겨짐',src:[S.JWM,S.MJ49]},
  {id:'mj21',shop:'muji',n:'여권 케이스 (투명 포켓)',jp:'ポリエステル パスポートケース クリアポケット付',p:'¥2,290',why:'여권·카드·표를 한곳에',src:[S.JWM]},
  {id:'mj22',shop:'muji',n:'압축 정리 케이스',jp:'再生ポリエステル仕分けケース 圧縮タイプ',p:'¥1,690',why:'옷 부피를 줄여 캐리어 정리',src:[S.JWM]},
  {id:'mj23',shop:'muji',n:'실리콘 식별 밴드',jp:'シリコーン識別バンド',p:'¥390',why:'내 물건 표시용 밴드',src:[S.JWM]},
  {id:'mj24',shop:'muji',n:'실리콘 멀티 밴드',jp:'シリコーン マルチバンド',p:'¥290',why:'봉지 입구·전선 묶기',src:[S.JWM,S.MJ49]},
  {id:'mj25',shop:'muji',n:'물 없는 샴푸',jp:'水のいらないシャンプー',p:'¥890',why:'물 없이 쓰는 샴푸',src:[S.JWM]},
  {id:'mj26',shop:'muji',n:'트래블 S자 고리',jp:'トラベルS字フック',why:'숙소 욕실·옷장에 짐 걸기',src:[S.MJ49]},
  {id:'mj27',shop:'muji',n:'걸어 쓰는 세면 파우치',jp:'ポリエステル 吊るして使える洗面用具ケース',why:'좁은 호텔 욕실에 걸어 두기',src:[S.MJ49]},
  {id:'mj28',shop:'muji',n:'벚나무 팔각 젓가락',jp:'和桜 八角箸',p:'¥790',why:'선물하기 좋은 일본 젓가락',src:[S.JWM]},
  {id:'mj29',shop:'muji',n:'옻칠 나무 도시락',jp:'木製 漆塗り弁当箱',p:'¥3,900',why:'옻칠한 나무 도시락',src:[S.JWM]},
  {id:'mj30',shop:'muji',n:'대나무 찜기',jp:'竹材 蒸篭',p:'¥2,380 (몸통+뚜껑)',why:'몸통·뚜껑 따로 팔아요 — 둘 다 사기',src:[S.JWM]},

  // 👖 GU 30 — 2026 가을 신상 14 · 늘 파는 것 3 · 겨울 겉옷 1 · 캐릭터 협업 12
  {id:'gu01',shop:'gu',n:'소프트 시어 크루넥 T',jp:'GU',who:'여',p:'¥990',why:'1,000엔 안 되는 겹쳐 입는 티',src:[S.JWG]},
  {id:'gu02',shop:'gu',n:'3D 배럴 진',jp:'GU',who:'여·남',p:'¥2,990',why:'GU 대표 둥근 실루엣 청바지',src:[S.JWG]},
  {id:'gu03',shop:'gu',n:'퍼피 터치 니트 폴로 카디건',jp:'GU',who:'여',p:'¥2,990',why:'카라 달린 보들보들 카디건',src:[S.JWG]},
  {id:'gu04',shop:'gu',n:'턱 와이드 팬츠',jp:'GU',who:'여',p:'¥2,990',why:'앞 주름 와이드 바지',src:[S.JWG]},
  {id:'gu05',shop:'gu',n:'개더 발레 스니커즈',jp:'GU',who:'여',p:'¥2,990',why:'발레 슈즈 모양 운동화',src:[S.JWG]},
  {id:'gu06',shop:'gu',n:'소프트 코튼 크루넥 T',jp:'GU',who:'남',p:'¥1,290',why:'색깔별로 여러 장 사기 좋은 면 티',src:[S.JWG]},
  {id:'gu07',shop:'gu',n:'스무스 스웨트 3D 배럴 팬츠',jp:'GU',who:'남',p:'¥2,990',why:'편한 스웨트 바지',src:[S.JWG]},
  {id:'gu08',shop:'gu',n:'퍼피 터치 니트 헨리넥 스웨터',jp:'GU',who:'남',p:'¥2,990',why:'단추 목선 니트',src:[S.JWG]},
  {id:'gu09',shop:'gu',n:'스웨트 라운지 세트',jp:'GU',who:'남',p:'¥2,990',why:'호텔에서 입는 위아래 세트',src:[S.JWG]},
  {id:'gu10',shop:'gu',n:'키즈 3D 배럴 진',jp:'GU',who:'키즈',p:'¥1,990',why:'움직이기 편한 아이 청바지',kid:true,src:[S.JWG]},
  {id:'gu11',shop:'gu',n:'헤비웨이트 스웨트 집업 후디',jp:'GU',who:'키즈·틴',p:'¥2,990',why:'학교·여행에 걸치기',kid:true,src:[S.JWG]},
  {id:'gu12',shop:'gu',n:'퍼프 스웨트 카고 배럴 팬츠',jp:'GU',who:'키즈',p:'¥1,990',why:'주머니 많은 아이 바지',kid:true,src:[S.JWG]},
  {id:'gu13',shop:'gu',n:'키즈 코튼 포켓 T',jp:'GU',who:'키즈',p:'¥990',why:'금방 크는 아이 — 여러 장',kid:true,src:[S.JWG]},
  {id:'gu14',shop:'gu',n:'플리츠 랩 미니 스커트 (속바지)',jp:'GU',who:'키즈',p:'¥1,990',why:'속바지가 있어 뛰어놀기 편함',kid:true,src:[S.JWG]},
  {id:'gu15',shop:'gu',n:'웜 시리즈 발열 내의',jp:'GU',why:'얇은데 따뜻한 겨울 속옷 — 12월 도쿄 아침 8~10°',src:[S.JWG]},
  {id:'gu16',shop:'gu',n:'니트 · 카디건',jp:'GU',p:'¥1,990~2,990',why:'가을·겨울에 종류가 가장 많음',src:[S.JWG]},
  {id:'gu17',shop:'gu',n:'신발 · 가방 · 머플러 · 양말',jp:'GU',why:'싼 선물용 소품',src:[S.JWG]},
  {id:'gu18',shop:'gu',n:'웜 패디드 파카',jp:'ウォームパデッドパーカ',p:'4,990엔',why:'「해마다 산다」는 후기 — 바람 막고 물 튕기는 솜 점퍼',src:[S.NLG]},
  {id:'gu19',shop:'gu',n:'치이카와 그래픽 T',jp:'GU × ちいかわ',p:'1,290엔',why:'캐릭터 협업',collab:true,src:[S.JWG]},
  {id:'gu20',shop:'gu',n:'치이카와 셔츠',jp:'GU × ちいかわ',p:'2,290엔',why:'캐릭터 협업',collab:true,src:[S.JWG]},
  {id:'gu21',shop:'gu',n:'치이카와 파자마',jp:'GU × ちいかわ',p:'2,990엔',why:'캐릭터 협업 잠옷',collab:true,kid:true,src:[S.JWG]},
  {id:'gu22',shop:'gu',n:'치이카와 양말 · 소품',jp:'GU × ちいかわ',p:'390~1,990엔',why:'캐릭터 협업',collab:true,src:[S.JWG]},
  {id:'gu23',shop:'gu',n:'커비 키즈 그래픽 스웻셔츠',jp:'GU × 星のカービィ',who:'키즈',p:'1,990엔',why:'캐릭터 협업',collab:true,kid:true,src:[S.JWG]},
  {id:'gu24',shop:'gu',n:'커비 키즈 스웨트 후디',jp:'GU × 星のカービィ',who:'키즈',p:'2,290엔',why:'캐릭터 협업',collab:true,kid:true,src:[S.JWG]},
  {id:'gu25',shop:'gu',n:'커비 케이블 니트 조끼',jp:'GU × 星のカービィ',who:'여',p:'2,290엔',why:'캐릭터 협업',collab:true,src:[S.JWG]},
  {id:'gu26',shop:'gu',n:'해리포터 스웨트 파카',jp:'GU × ハリー・ポッター',who:'여',p:'2,990엔',why:'캐릭터 협업',collab:true,src:[S.JWG]},
  {id:'gu27',shop:'gu',n:'해리포터 키즈 자카드 스웨터',jp:'GU × ハリー・ポッター',who:'키즈',p:'2,290엔',why:'캐릭터 협업',collab:true,kid:true,src:[S.JWG]},
  {id:'gu28',shop:'gu',n:'포켓몬 하프집 플리스',jp:'GU × ポケモン',p:'¥2,990',why:'캐릭터 협업',collab:true,src:[S.JWG]},
  {id:'gu29',shop:'gu',n:'포켓몬 풀집 니트 재킷',jp:'GU × ポケモン',p:'¥4,990',why:'캐릭터 협업',collab:true,src:[S.JWG]},
  {id:'gu30',shop:'gu',n:'포켓몬 키즈 스웨트 풀오버',jp:'GU × ポケモン',who:'키즈',p:'¥1,990',why:'캐릭터 협업',collab:true,kid:true,src:[S.JWG]},

  // 👕 유니클로 30 — 늘 잘 팔리는 것 7 · 2026 가을 신상 14 · 대만 여행자 추천 9
  {id:'uq01',shop:'uq',n:'히트텍 이너',jp:'ヒートテック',p:'¥1,290~',why:'얇은데 따뜻한 속옷 — 12월 필수',src:[S.JWU]},
  {id:'uq02',shop:'uq',n:'울트라 라이트 다운 · 퍼프테크 재킷',jp:'ウルトラライトダウン',p:'¥6,990~7,990',why:'가볍고 따뜻한 점퍼',src:[S.JWU]},
  {id:'uq03',shop:'uq',n:'캐시미어 스웨터',jp:'カシミヤ',p:'¥10,900~',why:'캐시미어 니트',src:[S.JWU,S.B321]},
  {id:'uq04',shop:'uq',n:'스웨트 풀오버 후디',jp:'UNIQLO',p:'¥3,990~4,990',why:'늘 잘 팔리는 후드티',src:[S.JWU]},
  {id:'uq05',shop:'uq',n:'라운드 미니 숄더백',jp:'ラウンドミニショルダーバッグ',p:'¥1,500',why:'가볍고 많이 들어가는 베스트셀러 가방',src:[S.JWU]},
  {id:'uq06',shop:'uq',n:'UT 그래픽 티 (애니·캐릭터)',jp:'UT',p:'¥1,500~1,990',why:'일본 애니·게임 그림 티',kid:true,src:[S.JWU]},
  {id:'uq07',shop:'uq',n:'50컬러 양말',jp:'UNIQLO',p:'¥290~390',why:'50가지 색 양말',src:[S.JWU]},
  {id:'uq08',shop:'uq',n:'립 헨리넥 T',jp:'UNIQLO',who:'여',p:'¥1,990',why:'단독으로도 겹쳐서도',src:[S.JWU]},
  {id:'uq09',shop:'uq',n:'배기 커브 진',jp:'UNIQLO',who:'여',p:'¥4,990',why:'요즘 가장 인기 있는 둥근 청바지',src:[S.JWU]},
  {id:'uq10',shop:'uq',n:'후드 립 T',jp:'UNIQLO',who:'여',p:'¥1,990',why:'몸에 붙는 후드 티',src:[S.JWU]},
  {id:'uq11',shop:'uq',n:'저지 배럴 레그 팬츠',jp:'UNIQLO',who:'여',p:'¥4,990',why:'편한 저지 소재 둥근 바지',src:[S.JWU]},
  {id:'uq12',shop:'uq',n:'스마트 이지 팬츠',jp:'UNIQLO',who:'여',p:'¥3,990',why:'오래 걸어도 편한 허리',src:[S.JWU]},
  {id:'uq13',shop:'uq',n:'와플 헨리넥 T',jp:'UNIQLO',who:'남',p:'¥1,990',why:'와플 짜임이라 조금 더 따뜻',src:[S.JWU]},
  {id:'uq14',shop:'uq',n:'스웨트 와이드 팬츠',jp:'UNIQLO',who:'남',p:'¥3,990',why:'조거보다 덜 운동복 같은 바지',src:[S.JWU]},
  {id:'uq15',shop:'uq',n:'스웨트 풀집 파카',jp:'UNIQLO',who:'남',p:'¥4,990',why:'쌀쌀한 아침에 걸치기',src:[S.JWU]},
  {id:'uq16',shop:'uq',n:'감도(KANDO) 팬츠',jp:'感動パンツ',who:'남',p:'¥3,990',why:'가볍고 잘 늘어나 관광에 편함',src:[S.JWU]},
  {id:'uq17',shop:'uq',n:'에어리즘 코튼 크루넥 T',jp:'エアリズム',who:'남',p:'¥1,990',why:'면 같은데 빨리 마름',src:[S.JWU]},
  {id:'uq18',shop:'uq',n:'키즈 드라이 스웨트 팬츠',jp:'UNIQLO',who:'키즈',p:'¥1,990',why:'잘 뛰는 아이용, 빨리 마름',kid:true,src:[S.JWU]},
  {id:'uq19',shop:'uq',n:'키즈 배럴 레그 진',jp:'UNIQLO',who:'키즈',p:'¥2,490',why:'어른 유행 청바지 아이 버전',kid:true,src:[S.JWU]},
  {id:'uq20',shop:'uq',n:'키즈 파자마',jp:'UNIQLO',who:'키즈',p:'¥2,490',why:'귀여운 무늬, 빨기 쉬움',kid:true,src:[S.JWU]},
  {id:'uq21',shop:'uq',n:'키즈 레깅스',jp:'UNIQLO',who:'키즈',p:'¥790',why:'싸서 색깔별로',kid:true,src:[S.JWU]},
  {id:'uq22',shop:'uq',n:'퍼프테크 경량 조끼',jp:'パフテック',p:'¥4,990',why:'가볍고 따뜻한 조끼',src:[S.B321]},
  {id:'uq23',shop:'uq',n:'코듀로이 숏 재킷',jp:'UNIQLO',p:'¥6,990',why:'대만 여행자 추천 2위',src:[S.B321]},
  {id:'uq24',shop:'uq',n:'UNIQLO : C 울 블렌드 해링턴 재킷',jp:'UNIQLO : C',p:'¥6,990',why:'UNIQLO : C 라인 재킷',src:[S.B321]},
  {id:'uq25',shop:'uq',n:'3D 메리노 블렌드 립 폴로',jp:'UNIQLO',p:'¥3,990',why:'메리노 울 폴로 니트',src:[S.B321]},
  {id:'uq26',shop:'uq',n:'히트텍 담요 (싱글)',jp:'ヒートテック 毛布',p:'¥4,990',why:'집에서 덮는 히트텍 담요',src:[S.B321]},
  {id:'uq27',shop:'uq',n:'캐시미어 머플러',jp:'カシミヤ',p:'¥5,990',why:'캐시미어 머플러',src:[S.B321]},
  {id:'uq28',shop:'uq',n:'와이어리스 브라 (3D 서포트)',jp:'ワイヤレスブラ',who:'여',p:'¥2,490',why:'와이어 없는 편한 속옷',src:[S.B321]},
  {id:'uq29',shop:'uq',n:'니트 코쿤 팬츠',jp:'UNIQLO',who:'여',p:'¥3,990',why:'니트 소재 둥근 바지',src:[S.B321]},
  {id:'uq30',shop:'uq',n:'히트텍 U넥 브라톱',jp:'ヒートテック ブラトップ',who:'여',p:'¥2,990',why:'일본 한정으로 소개된 것',src:[S.B321]}
];

/* 🌅 아침 · 🛒 장보기 — kind am = 아침 가게 · mart = 장봐서 먹기 (호텔 = 토세이 호텔 코코네 아사쿠사 쿠라마에) */
GUIDE.am = [
  {id:'am01',kind:'am',n:'카페 하레쿠라',jp:'Cafe 晴蔵',r:'sensoji',open:'7:00~',what:'서비스 모닝 — 그날 수프·음료 세트',st:'아사쿠사 쪽 (🗺 지도 확인)',src:[S.TBA]},
  {id:'am02',kind:'am',n:'카리브',jp:'CARIB',r:'sensoji',open:'7:00~',what:'토스트·샐러드·삶은 달걀 모닝 세트 (펠리칸 식빵)',st:'아사쿠사',src:[S.TBA]},
  {id:'am03',kind:'am',n:'이치마루이치',jp:'ICHI MARU ICHI',r:'kura',open:'7:00~',what:'에그 베네딕트',st:'다와라마치 · 아고라 플레이스 호텔 1층 (台東区寿)',src:[S.TBA]},
  {id:'am04',kind:'am',n:'페브러리 카페',jp:'FEBRUARY CAFE',r:'kura',open:'8시대 · 아침 빵 세트는 11시까지',what:'펠리칸 빵 치즈 토스트 세트',st:'쿠라마에역 걸어서 5분 (고마가타)',src:[S.TBA,S.TBK]},
  {id:'am05',kind:'am',n:'스케로쿠 다이너',jp:'スケロク ダイナー',r:'sensoji',open:'8:00~',what:'같은 건물 3층 빵집의 갓 구운 빵',st:'아사쿠사역 북쪽 출구 · 스미다강 쪽',src:[S.TBA]},
  {id:'am06',kind:'am',n:'페브즈 커피 & 스콘',jp:'フェブズ コーヒー&スコーン',r:'sensoji',open:'8:00~',what:'직접 볶은 커피·스콘 모닝 세트',st:'센소지 뒤 우마미치 교차로',src:[S.TBA]},
  {id:'am07',kind:'am',n:'푸글렌 아사쿠사',jp:'フグレン ASAKUSA',r:'sensoji',open:'8시대',what:'노르웨이 커피 카페',st:'아사쿠사',src:[S.TBA]},
  {id:'mk01',kind:'mart',n:'라이프 신오카치마치점',jp:'ライフ 新御徒町店',r:'kura',open:'9:30~24:00',what:'밤 12시까지 — 반찬·과일 사서 호텔에서',st:'쿠라마에역 약 600m',src:[S.TKU]},
  {id:'mk02',kind:'mart',n:'서밋 료고쿠 이시하라점',jp:'サミット 両国石原店',r:'kura',open:'9:00~24:00',what:'밤 12시까지 여는 슈퍼',st:'쿠라마에역 약 700m (강 건너)',src:[S.TKU]},
  {id:'mk03',kind:'mart',n:'세이유 아사쿠사 ROX 식품관',jp:'西友 浅草ROX食品館',r:'sensoji',open:'24시간',what:'24시간 — 3일 차 이른 아침에도 열려 있음',st:'TX 아사쿠사역 걸어서 1분 · ROX 지하 1층',src:[S.LJM]},
  {id:'mk04',kind:'mart',n:'마이바스켓 가미나리몬 2초메점',jp:'まいばすけっと 雷門2丁目店',r:'sensoji',open:'7:00~24:00',what:'작은 슈퍼 — 아침 7시부터',st:'가미나리몬 근처',src:[S.LJM]},
  {id:'mk05',kind:'mart',n:'마루에츠 히가시우에노점',jp:'マルエツ 東上野店',r:'ueno',open:'24시간',what:'24시간 슈퍼 — 우에노 쪽',st:'쿠라마에역 약 1.4km',src:[S.TKU]}
];

/* 📅 일정 따라 — 코스 줄(c = index.html id)마다 근처 것을 이어 줌
   r = 근처 권역 · k = 보여 줄 탭(eats·sights·buys·marts) · am = 아침·장보기 줄 · shop = 가게별 칩 · tip = 한 줄 도움말 */
GUIDE.plan = [
  {d:'1일 차 · 12/8(화)', s:[
    {c:'c-d1-1300',t:'13:00',x:'점심 (아사쿠사)',r:['sensoji','kura'],k:['eats']},
    {c:'c-d1-1400',t:'14:00',x:'가미나리몬 · 나카미세 · 센소지',r:['sensoji'],k:['sights','buys','marts']},
    {c:'c-d1-1530',t:'15:30',x:'야마시로야 · 아메요코',r:['ueno'],k:['buys','marts','sights'],shop:'toy'},
    {c:'c-d1-1730',t:'17:30',x:'이른 저녁 (우에노)',r:['ueno'],k:['eats']},
    {c:'c-d1-1900',t:'19:00',x:'체크인 · 휴식',am:['mk01','mk02','mk04'],tip:'내일 아침거리는 오늘 밤 장보기로'}
  ]},
  {d:'2일 차 · 12/9(수)', s:[
    {c:'c-d2-0830',t:'08:30',x:'조식',am:['am03','am04','am01','am02','am05','am06','am07'],tip:'아침 카페는 7시부터 — 호텔 가까운 곳이 위에'},
    {c:'c-d2-1020',t:'10:20',x:'메이지진구',r:['harajuku'],k:['sights']},
    {c:'c-d2-1110',t:'11:10',x:'이른 점심 (하라주쿠·오모테산도)',r:['harajuku'],k:['eats']},
    {c:'c-d2-1210',t:'12:10',x:'키디랜드 · 다케시타 거리',r:['harajuku'],k:['buys','sights'],shop:'toy'},
    {c:'c-d2-1400',t:'14:00',x:'시부야 파르코 6층 · 디즈니스토어 · 로프트',r:['shibuya'],k:['buys','sights'],shop:'toy'},
    {c:'c-d2-1730',t:'17:30',x:'저녁 (시부야)',r:['shibuya'],k:['eats']},
    {c:'c-d2-1930',t:'19:30',x:'돈키호테 아사쿠사점',shop:'donki',tip:'면세 카운터 — 여권 챙기기'},
    {c:'c-d2-2040',t:'20:40',x:'숙소 · 짐 싸기',am:['mk01','mk03','mk04'],tip:'3일 차 06:30 아침거리 — 밤늦게·24시간 여는 마트'}
  ]},
  {d:'3일 차 · 12/10(목)', s:[
    {c:'c-d3-0630',t:'06:30',x:'기상 · 아침',am:['mk03','mk05'],tip:'아침 카페는 7시부터라 06:30엔 전날 산 것 · 24시간 마트'},
    {c:'c-d3-1015',t:'10:15',x:'면세점',r:['etc'],k:['buys']}
  ]}
];
GUIDE.meatNote = '🚫 고기 들어간 것은 한국에 못 가져가요 — 일본에서 먹기 (불법 반입 적발 땐 과태료 최고 1,000만 원, 농식품부 2026-07)';
