/* 브라보 목록 — 검색 · 거르개 · 정렬 (틀 없이 어디에나 붙는다)
   출처: sample-list\index.html (상품 카드 거르기 canView/filter, 2026-08-16 수확)
         study-cat\src\앱\공부하는고양이.html renderVocab (칩 거르개 V_CHIPS, 가장 깨끗한 본보기)
   짝꿍 스타일: _목록.css

   생각의 뼈대: 원본 배열은 절대 건드리지 않는다. 검색·거르개·정렬은 「보는 방법」일 뿐이라
   순서를 바꿔도 저장된 자료는 그대로다. 그래서 새로고침하면 원래대로 돌아온다.

   쓰는 법:
     var lb = ListBox.attach({
       list:'#줄',            // 줄이 그려질 자리 (필수)
       search:'#찾기',        // <input> — 없으면 검색 없음
       chips:'#거르개',       // 알약 단추가 생길 빈 칸
       sort:'#정렬',          // <select> — 없으면 정렬 없음
       count:'#개수',         // "N개" 찍을 자리
       empty:'아직 없어요',
       items:[...],
       text:  it => it.name + ' ' + it.memo,          // 검색이 훑을 글자
       chipList:[{k:'all',l:'전체'},{k:'new',l:'새 것',f:it=>it.box===0}],
       sortList:[{k:'new',l:'최신순',c:(a,b)=>b.at-a.at}],
       render: it => '<div class="lb-row">…</div>'    // 글자 또는 DOM
     });
     lb.set(다른배열)  -> 자료만 갈아끼우기 (검색어·칩·정렬은 그대로)
     lb.view()         -> 지금 화면에 보이는 것만 배열로 (내려받기·인쇄에 쓴다)
     lb.paint()        -> 다시 그리기
*/
(function (global) {
  'use strict';

  function $(v) { return typeof v === 'string' ? document.querySelector(v) : v; }

  // 검색용으로 글자를 눕힌다 — 공백·기호를 없애고 소문자로.
  // ⚠ 「아이폰 15」를 「아이폰15」로도 찾게 하려면 공백을 지워야 한다. 지우지 마라.
  function flat(s) { return String(s == null ? '' : s).replace(/[\s.,·\-_/]+/g, '').toLowerCase(); }

  function attach(opt) {
    opt = opt || {};
    var listEl = $(opt.list);
    if (!listEl) throw new Error('ListBox.attach: list 는 반드시 있어야 합니다');
    var searchEl = $(opt.search), chipsEl = $(opt.chips), sortEl = $(opt.sort), countEl = $(opt.count);

    var items = (opt.items || []).slice();
    var chipList = opt.chipList || [];
    var sortList = opt.sortList || [];
    var q = '', chip = chipList.length ? chipList[0].k : '', sortK = sortList.length ? sortList[0].k : '';
    var shown = [];

    var textOf = opt.text || function (it) { return it && (it.name || it.label || it.title || ''); };
    var render = opt.render || function (it) { return '<div class="lb-row">' + textOf(it) + '</div>'; };

    // ── 거르개 알약 ──
    function paintChips() {
      if (!chipsEl || !chipList.length) return;
      chipsEl.innerHTML = '';
      chipsEl.classList.add('lb-chips');
      chipList.forEach(function (c) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'lb-chip' + (chip === c.k ? ' on' : '');
        b.textContent = c.l;
        b.onclick = function () { chip = c.k; paintChips(); paint(); };
        chipsEl.appendChild(b);
      });
    }

    // ── 정렬 고르개 ──
    if (sortEl && sortList.length) {
      sortEl.innerHTML = '';
      sortList.forEach(function (s) {
        var o = document.createElement('option');
        o.value = s.k; o.textContent = s.l;
        sortEl.appendChild(o);
      });
      sortEl.value = sortK;
      sortEl.onchange = function () { sortK = sortEl.value; paint(); };
    }

    // ── 검색칸 ──
    // ⚠ 한글은 「input」만 듣고 그리면 안 된다. 「강아지」를 치는 동안 ㄱ→가→강… 이
    //   전부 검색어로 들어와 아무것도 안 나오다가 마지막에 툭 뜬다.
    //   조합 중(composing)에는 쉬고, 조합이 끝날 때 한 번 그린다.
    if (searchEl) {
      var composing = false, timer = null;
      var fire = function () {
        clearTimeout(timer);
        timer = setTimeout(function () { q = flat(searchEl.value); paint(); }, 120);
      };
      searchEl.addEventListener('compositionstart', function () { composing = true; });
      searchEl.addEventListener('compositionend', function () { composing = false; fire(); });
      searchEl.addEventListener('input', function () { if (!composing) fire(); });
      // 지우개(✕)를 누르거나 Esc 를 눌렀을 때 — input 이 안 뛰는 브라우저가 있다
      searchEl.addEventListener('search', fire);
      searchEl.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { searchEl.value = ''; q = ''; paint(); }
      });
    }

    function paint() {
      var c = chipList.filter(function (x) { return x.k === chip; })[0];
      var s = sortList.filter(function (x) { return x.k === sortK; })[0];

      shown = items.filter(function (it) {
        if (c && c.f && !c.f(it)) return false;
        if (q && flat(textOf(it)).indexOf(q) < 0) return false;
        return true;
      });
      if (s && s.c) shown = shown.slice().sort(s.c);   // ⚠ slice — 원본 순서를 뒤집지 않는다

      listEl.innerHTML = '';
      if (!shown.length) {
        var e = document.createElement('div');
        e.className = 'lb-empty';
        // 찾다가 없는 것과 애초에 없는 것은 다른 말이다 — 사장님이 「고장난 줄 알았다」 하실 자리
        e.textContent = (q || (c && c.f)) ? '조건에 맞는 것이 없어요' : (opt.empty || '아직 없어요');
        listEl.appendChild(e);
      } else {
        var frag = document.createDocumentFragment();
        shown.forEach(function (it, i) {
          var r = render(it, i);
          if (typeof r === 'string') {
            var box = document.createElement('div');
            box.innerHTML = r;
            while (box.firstChild) frag.appendChild(box.firstChild);
          } else if (r) frag.appendChild(r);
        });
        listEl.appendChild(frag);
      }
      if (countEl) countEl.textContent = shown.length === items.length
        ? items.length + '개'
        : shown.length + ' / ' + items.length + '개';
      if (opt.onPaint) opt.onPaint(shown);
    }

    paintChips();
    paint();

    return {
      set: function (arr) { items = (arr || []).slice(); paint(); },
      all: function () { return items.slice(); },
      view: function () { return shown.slice(); },
      paint: paint,
      q: function () { return q; },
      chip: function (k) { if (k != null) { chip = k; paintChips(); paint(); } return chip; },
    };
  }

  global.ListBox = { attach: attach, flat: flat };
})(window);
