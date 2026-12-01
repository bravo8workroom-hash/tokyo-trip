/* 도쿄여행 저장소 — claude.ai 아티팩트의 claude.use('db') 대신 Supabase 표 tokyo_docs 를 쓴다 (2026-12-01)
   같은 모양: db.collection(c).orderBy(f).onSnapshot(cb,err) · .add(d) · .doc(id).get/set/update/delete · db.doc('c/id')
   표 = tokyo_docs(col, id, data jsonb) · 고치기 = tokyo_patch(c,i,p) (data || p) · 실시간 = supabase realtime
   로그인 없음 — 주소를 아는 사람은 누구나 보고 고침(사장님 12-01 동의) */
(function () {
  var C = {
    url: 'https://bpwuyrhnntlbjgkqilho.supabase.co',
    key: 'sb_publishable_ULOt_kHQlZhQ8f13PA9-0g_Wnb85ocQ'
  };
  var T = 'tokyo_docs';
  var sb = null, subs = {}, chan = null;

  function client() {
    if (!sb) sb = window.supabase.createClient(C.url, C.key, { auth: { persistSession: false, autoRefreshToken: false } });
    return sb;
  }
  function chk(r) { if (r.error) throw r.error; return r; }
  function copy(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function uid() { return 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function docSnap(id, data) {
    return { id: id, exists: data != null, data: function () { return copy(data); } };
  }

  // 한 묶음(col)을 다시 읽어 그 묶음을 보는 화면 모두에게 알림
  function refresh(col) {
    var list = subs[col]; if (!list || !list.length) return;
    client().from(T).select('id,data').eq('col', col).then(function (r) {
      if (r.error) { list.forEach(function (s) { s.err && s.err(r.error); }); return; }
      list.forEach(function (s) {
        var rows = (r.data || []).slice();
        if (s.order) rows.sort(function (a, b) {
          var x = a.data[s.order], y = b.data[s.order];
          return (x > y) - (x < y) || (a.id > b.id) - (a.id < b.id);
        });
        s.cb({
          empty: rows.length === 0, size: rows.length,
          metadata: { fromCache: false, hasPendingWrites: false },
          docs: rows.map(function (x) { return docSnap(x.id, x.data); })
        });
      });
    });
  }
  var timers = {};
  function soon(col) { clearTimeout(timers[col]); timers[col] = setTimeout(function () { refresh(col); }, 120); }

  function listen() {
    if (chan) return;
    chan = client().channel('tokyo-docs')
      .on('postgres_changes', { event: '*', schema: 'public', table: T }, function (p) {
        var row = p.new && p.new.col ? p.new : p.old;
        if (row && row.col) soon(row.col); else Object.keys(subs).forEach(soon);
      })
      .subscribe();
    // 실시간이 끊겼다 돌아와도 맞도록: 창으로 돌아오면 다시 읽기
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) Object.keys(subs).forEach(soon);
    });
  }

  function Doc(col, id) {
    return {
      id: id,
      get: function () {
        return client().from(T).select('data').eq('col', col).eq('id', id).maybeSingle()
          .then(chk).then(function (r) { return docSnap(id, r.data ? r.data.data : null); });
      },
      set: function (d) {
        return client().from(T).upsert({ col: col, id: id, data: copy(d), updated_at: new Date().toISOString() })
          .then(chk).then(function () { soon(col); });
      },
      update: function (p) {
        return client().rpc('tokyo_patch', { c: col, i: id, p: copy(p) })
          .then(chk).then(function () { soon(col); });
      },
      delete: function () {
        return client().from(T).delete().eq('col', col).eq('id', id)
          .then(chk).then(function () { soon(col); });
      }
    };
  }

  function Query(col, order) {
    return {
      orderBy: function (f) { return Query(col, f); },
      onSnapshot: function (cb, err) {
        listen();
        var s = { cb: cb, err: err, order: order };
        (subs[col] = subs[col] || []).push(s);
        refresh(col);
        return function () { subs[col] = subs[col].filter(function (x) { return x !== s; }); };
      }
    };
  }
  function Collection(col) {
    var q = Query(col, null);
    q.doc = function (id) { return Doc(col, id); };
    q.add = function (d) {
      var id = uid();
      return Doc(col, id).set(d).then(function () { return { id: id }; });
    };
    return q;
  }

  var DB = {
    collection: Collection,
    doc: function (path) { var p = String(path).split('/'); return Doc(p[0], p[1]); }
  };

  window.claude = window.claude || {};
  window.claude.use = function (name) {
    if (name === 'db') return Promise.resolve(window.supabase ? DB : null);
    return Promise.resolve(null); // comments·user 는 여기 없음 → 페이지 자체 주석 상자를 씀
  };
})();
