/* ==========================================================
   بيئة الدروس: التنقل، القوائم، الفهرس، Scroll Spy، البحث، العروض
   ========================================================== */
(function () {
  const { $, $$, esc } = NGUI, I = NGIcons.icon, C = NGCourse, S = NGStore;
  const root = $('#lesson');
  const UI_KEY = 'ng_oop_ui';
  let ui = { open: {}, collapsed: false };
  try { ui = Object.assign(ui, JSON.parse(localStorage.getItem(UI_KEY) || '{}')); } catch (e) { /* ignore */ }
  const saveUI = () => { try { localStorage.setItem(UI_KEY, JSON.stringify(ui)); } catch (e) { /* ignore */ } };
  let cur = { type: 'lesson', id: null, m: null };
  let filter = null; // 'bm' | 'rev' | null
  let tocItems = [];

  /* ---------- أسئلة موحّدة بمعرفات ثابتة ---------- */
  function questionsOf(lid) {
    const c = C.content(lid);
    return ((c && c.quiz) || []).map((q, i) => Object.assign({}, q, { id: q.id || (lid + '-q' + (i + 1)), _lesson: lid }));
  }
  function allQuestions(modId) {
    const out = [];
    C.published().forEach(l => { if (!modId || l.module === modId) questionsOf(l.id).forEach(q => out.push(q)); });
    return out;
  }
  const sample = (arr, n) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); };

  /* ---------- التوجيه ---------- */
  function parse() {
    const p = new URLSearchParams(location.search);
    const view = p.get('view'), l = p.get('l'), m = p.get('m');
    if (view === 'module' && C.modById[m]) return { type: 'module', m, s: p.get('s') };
    if (view === 'review' && C.modById[m]) return { type: 'review', m };
    if (view === 'final') return { type: 'final' };
    if (view === 'mistakes') return { type: 'mistakes' };
    if (l && C.byId[l]) return { type: 'lesson', id: l, s: p.get('s') };
    const last = S.get().lastLesson;
    return { type: 'lesson', id: last && C.byId[last] ? last : 'm1-l1' };
  }
  function go(url, replace) {
    history[replace ? 'replaceState' : 'pushState'](null, '', url);
    route();
  }
  let routeTok = 0;
  function needIds() {
    if (cur.type === 'lesson') return C.hasContent(cur.id) ? [cur.id] : [];
    if (cur.type === 'review') return C.published().filter(l => l.module === cur.m).map(l => l.id);
    if (cur.type === 'final') return C.published().map(l => l.id);
    if (cur.type === 'mistakes') { const o = {}; S.unresolvedMistakes().forEach(m => { if (C.hasContent(m.lessonId)) o[m.lessonId] = 1; }); return Object.keys(o); }
    return [];
  }
  function route() {
    cur = parse();
    closePanels();
    const tk = ++routeTok, ids = needIds().filter(id => !C.content(id));
    const run = () => {
      if (tk !== routeTok) return;
      if (cur.type === 'lesson') renderLesson(cur.id, cur.s);
      else if (cur.type === 'module') renderModule(cur.m);
      else if (cur.type === 'review') renderReview(cur.m);
      else if (cur.type === 'final') renderFinal();
      else renderMistakes();
      markNav();
      if (!cur.s) window.scrollTo({ top: 0, behavior: 'auto' });
    };
    if (!ids.length) return run();
    root.innerHTML = '<div class="lesson-inner"><div class="loading" role="status"><i></i><span>جارٍ تحميل الدرس…</span></div></div>';
    C.loadMany(ids).then(run);
  }

  /* ---------- الشريط الجانبي ---------- */
  function lessonRow(l) {
    const has = C.hasContent(l.id), mins = C.minutes(l.id);
    const done = S.isDone(l.id), bm = S.isBookmarked(l.id), rev = has && S.needsReview(l.id);
    return '<li><a href="learn.html?l=' + l.id + '" data-nav data-lid="' + l.id + '" class="' + (has ? '' : 'soon') + '">' +
      '<span class="no">' + String(l.n).padStart(2, '0') + '</span><span class="nm-title">' + esc(l.title) + '</span>' +
      '<span class="st">' +
      (bm ? '<span class="bm" title="محفوظ">' + I('bookmark') + '</span>' : '') +
      (rev ? '<span class="rev" title="يحتاج مراجعة">' + I('refresh') + '</span>' : '') +
      (done ? '<span class="done" title="مكتمل">' + I('checkCircle') + '</span>' : (has ? '<span title="غير مكتمل">' + I('circle') + '</span>' : '')) +
      (has && mins ? '<span class="min">' + mins + 'د</span>' : (!has ? '<span class="soon-t">قريبًا</span>' : '')) +
      '</span></a></li>';
  }
  function buildSide() {
    const nav = $('#nav-mods');
    let h = '';
    C.modules.forEach(m => {
      const lessons = m.lessons.filter(l => !filter || (filter === 'bm' ? S.isBookmarked(l.id) : (C.hasContent(l.id) && S.needsReview(l.id))));
      if (filter && !lessons.length) return;
      const pub = m.lessons.filter(l => C.hasContent(l.id)), done = m.lessons.filter(l => S.isDone(l.id)).length;
      const open = filter ? true : (ui.open[m.id] != null ? ui.open[m.id] : (cur.m === m.id || (cur.id && C.byId[cur.id] && C.byId[cur.id].module === m.id)));
      h += '<div class="nm' + (open ? ' open' : '') + '" data-mod="' + m.id + '">' +
        '<button type="button" class="nm-head" aria-expanded="' + open + '"><span class="nm-ic">' + I(m.icon) + '</span>' +
        '<span class="nm-t"><b>' + String(m.n).padStart(2, '0') + ' · ' + esc(m.title) + '</b><small>' + done + ' / ' + m.lessons.length + ' مكتمل' + (pub.length ? ' · ' + pub.length + ' منشور' : '') + '</small></span>' + I('chevDown', 'nm-chev') + '</button>' +
        '<div class="nm-bar"><i style="width:' + (m.lessons.length ? done / m.lessons.length * 100 : 0) + '%"></i></div>' +
        '<div class="nm-body"><ul class="ls">' + lessons.map(lessonRow).join('') + '</ul>' +
        (filter ? '' : '<div class="nm-extra"><a href="learn.html?view=module&m=' + m.id + '" data-nav data-view="module:' + m.id + '">' + I('list') + 'ملخص الوحدة</a><a href="learn.html?view=review&m=' + m.id + '" data-nav data-view="review:' + m.id + '">' + I('refresh') + 'مراجعة شاملة للوحدة</a></div>') +
        '</div></div>';
    });
    if (!filter) {
      const mis = S.unresolvedMistakes().length;
      h += '<div class="nm"><div class="nm-extra" style="padding:.4rem 0"><a href="learn.html?view=final" data-nav data-view="final">' + I('trophy') + 'الامتحان النهائي</a>' +
        '<a href="learn.html?view=mistakes" data-nav data-view="mistakes">' + I('warn') + 'مراجعة أخطائي' + (mis ? ' (' + mis + ')' : '') + '</a>' +
        '<a href="glossary.html">' + I('book') + 'قاموس المصطلحات</a></div></div>';
    } else if (!nav.children.length && !h) {
      h = '<p class="note" style="padding:1rem">لا توجد دروس مطابقة حاليًا.</p>';
    }
    nav.innerHTML = h || '<p class="note" style="padding:1rem">لا توجد دروس مطابقة حاليًا.</p>';
    updateSideProgress();
  }
  function updateSideProgress() {
    const pub = C.published(), done = pub.filter(l => S.isDone(l.id)).length;
    const pct = pub.length ? Math.round(done / pub.length * 100) : 0;
    $('#side-pct').textContent = pct + '% (' + done + '/' + pub.length + ')';
    $('#side-bar').style.width = pct + '%';
  }
  function markNav() {
    $$('#nav-mods a.cur').forEach(a => a.classList.remove('cur'));
    let a = null;
    if (cur.type === 'lesson') a = $('#nav-mods a[data-lid="' + cur.id + '"]');
    else a = $('#nav-mods a[data-view="' + (cur.type === 'module' || cur.type === 'review' ? cur.type + ':' + cur.m : cur.type) + '"]');
    if (a) {
      a.classList.add('cur');
      const nm = a.closest('.nm');
      if (nm && !nm.classList.contains('open')) { nm.classList.add('open'); }
      const side = $('#side'), r = a.getBoundingClientRect(), sr = side.getBoundingClientRect();
      if (r.top < sr.top + 120 || r.bottom > sr.bottom - 40) side.scrollTop += r.top - sr.top - sr.height / 3;
    }
  }

  /* ---------- الفهرس + Scroll Spy ---------- */
  function buildTOC(items) {
    tocItems = items;
    $('#toc').innerHTML = items.length ?
      '<h4>' + I('toc') + 'في هذا الدرس</h4><ul>' + items.map(t => '<li><a href="#' + t.id + '" data-toc="' + t.id + '" class="l' + t.level + '">' + esc(t.title) + '</a></li>').join('') + '</ul>' : '';
  }
  function spy() {
    if (!tocItems.length) return;
    const y = 140;
    let active = tocItems[0].id;
    for (const t of tocItems) {
      const el = document.getElementById(t.id);
      if (el && el.getBoundingClientRect().top <= y) active = t.id; else if (el) break;
    }
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) active = tocItems[tocItems.length - 1].id;
    $$('#toc a.active').forEach(a => a.classList.remove('active'));
    const a = $('#toc a[data-toc="' + active + '"]');
    if (a) {
      a.classList.add('active');
      const t = $('#toc'), r = a.getBoundingClientRect(), tr = t.getBoundingClientRect();
      if (r.top < tr.top + 60 || r.bottom > tr.bottom - 60) t.scrollTop += r.top - tr.top - tr.height / 2;
    }
    const doc = document.documentElement, max = doc.scrollHeight - innerHeight;
    $('#read-prog').style.width = (max > 0 ? Math.min(100, scrollY / max * 100) : 0) + '%';
  }
  let ticking = false;
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { spy(); ticking = false; }); } }, { passive: true });

  /* ---------- عرض الدرس ---------- */
  function metaChips(l, c) {
    const m = C.modById[l.module];
    return '<span class="badge"><span class="dot"></span>Module ' + String(m.n).padStart(2, '0') + '</span>' +
      '<span class="badge">درس ' + l.n + ' من ' + m.lessons.length + '</span>' +
      (c && c.meta && c.meta.min ? '<span class="badge orange">' + I('clock') + c.meta.min + ' دقيقة تقريبًا</span>' : '') +
      (c && c.meta && c.meta.level ? '<span class="badge">' + c.meta.level + '</span>' : '');
  }
  function navCards(l) {
    const p = C.prev(l.id), n = C.next(l.id);
    const card = (x, dir) => x ?
      '<a class="np ' + dir + '" href="learn.html?l=' + x.id + '" data-nav><small>' + (dir === 'next' ? 'الدرس التالي ←' : '→ الدرس السابق') + '</small><b>' + esc(x.title) + '</b>' + (C.hasContent(x.id) ? '' : '<small>قريبًا</small>') + '</a>' :
      '<span class="np ' + dir + ' disabled"><small>' + (dir === 'next' ? 'لا يوجد درس تالٍ' : 'هذا أول درس') + '</small></span>';
    return '<div class="nextprev">' + card(p, 'prev') + card(n, 'next') + '</div>';
  }
  function renderLesson(id, sec) {
    const l = C.byId[id], m = C.modById[l.module], c = C.content(id);
    S.visit(id);
    document.title = l.title + ' | OOP in C++ — NextGen Academy';
    let head = '<div class="lesson-inner" data-lesson="' + id + '">' +
      '<nav class="crumbs" aria-label="مسار التنقل"><a href="curriculum.html">المنهج</a>' + I('chevLeft') + '<a href="learn.html?view=module&m=' + m.id + '" data-nav>' + String(m.n).padStart(2, '0') + ' · <span class="en">' + esc(m.title) + '</span></a></nav>' +
      '<h1 class="lesson-title">' + esc(l.title) + '</h1>' + (c && c.ar ? '<div class="lesson-ar">' + c.ar + '</div>' : '') +
      '<div class="lesson-meta">' + metaChips(l, c) + '</div>';
    if (!c) {
      const avail = C.published().slice(0, 6);
      root.innerHTML = head + '<div class="soon-box">' + I('clock') + '<h3>هذا الدرس قيد الإعداد</h3><p style="color:var(--muted)">لم يُنشر محتوى هذا الدرس بعد، ولن يُحتسب في تقدمك حتى يُنشر. يمكنك متابعة الدروس المتاحة حاليًا:</p>' +
        '<div class="list-cards" style="max-width:520px;margin-inline:auto;text-align:start">' + avail.map(a => '<a class="lc" href="learn.html?l=' + a.id + '" data-nav><span class="no">' + a.id.replace('m', 'M').replace('-l', '·L') + '</span><b>' + esc(a.title) + '</b>' + I('chevLeft') + '</a>').join('') + '</div></div>' + navCards(l) + '</div>';
      buildTOC([]);
      $('#read-prog').style.width = '0';
      return;
    }
    const r = NGRender.renderLesson(c, { id: id });
    head += '<div class="lesson-actions">' +
      '<button type="button" class="btn ghost done-btn" id="btn-done" aria-pressed="' + S.isDone(id) + '">' + I('checkCircle') + '<span>' + (S.isDone(id) ? 'مكتمل ✓' : 'تحديد كمكتمل') + '</span></button>' +
      '<button type="button" class="btn ghost" id="btn-bm" aria-pressed="' + S.isBookmarked(id) + '">' + I('bookmark') + '<span>' + (S.isBookmarked(id) ? 'محفوظ' : 'حفظ للمراجعة') + '</span></button>' +
      '<button type="button" class="btn ghost desk-only" id="btn-collapse">' + I('sidebar') + '<span>إخفاء/إظهار القائمة</span></button></div>';
    root.innerHTML = head + r.html + '</div>';
    NGRender.bind(root);
    buildTOC(r.toc);

    /* اختبار الدرس */
    const qm = $('#quiz-mount');
    if (qm) NGQuiz.mount(qm, {
      lessonId: id, title: 'اختبار: ' + l.title, questions: questionsOf(id),
      onFinish: res => {
        if (res.extra) {
          if (res.pct >= 70 && !S.isDone(id)) {
            res.extra.innerHTML = '<button type="button" class="btn accent" id="quiz-done">' + I('check') + 'أكمل الدرس</button>';
            $('#quiz-done').addEventListener('click', () => setDone(id, true));
          } else if (res.pct < 70) res.extra.innerHTML = '<a class="btn ghost" href="#" data-toc-go="sec-concepts">' + I('book') + 'راجع المفاهيم الأساسية</a>';
        }
        buildSide(); markNav();
      }
    });
    $('#next-mount').innerHTML = navCards(l);

    $('#btn-done').addEventListener('click', () => setDone(id, !S.isDone(id)));
    $('#btn-bm').addEventListener('click', () => {
      const on = S.toggleBookmark(id);
      $('#btn-bm').setAttribute('aria-pressed', on); $('#btn-bm span').textContent = on ? 'محفوظ' : 'حفظ للمراجعة';
      NGUI.toast(on ? 'أُضيف الدرس إلى المحفوظات' : 'أُزيل من المحفوظات', on ? 'ok' : '');
      buildSide(); markNav();
    });
    $('#btn-collapse').addEventListener('click', toggleSide);

    requestAnimationFrame(() => {
      if (sec) { const el = document.getElementById(sec); if (el) el.scrollIntoView(); }
      spy();
    });
  }
  function setDone(id, v) {
    const l = C.byId[id];
    S.setDone(id, v, l.title);
    const b = $('#btn-done');
    if (b) { b.setAttribute('aria-pressed', v); $('span', b).textContent = v ? 'مكتمل ✓' : 'تحديد كمكتمل'; }
    NGUI.toast(v ? 'أحسنت! أُكمل الدرس وحُفظ تقدمك' : 'أُلغي إكمال الدرس', v ? 'ok' : '');
    buildSide(); markNav();
  }

  /* ---------- عرض الوحدة ---------- */
  function renderModule(mid) {
    const m = C.modById[mid];
    document.title = 'Module ' + m.n + ' | OOP in C++';
    S.get();
    root.innerHTML = '<div class="lesson-inner"><nav class="crumbs"><a href="curriculum.html">المنهج</a>' + I('chevLeft') + '<span>Module ' + String(m.n).padStart(2, '0') + '</span></nav>' +
      '<h1 class="lesson-title">' + esc(m.title) + '</h1><div class="lesson-ar">' + esc(m.ar) + '</div><p>' + esc(m.desc) + '</p>' +
      '<section class="lsec" id="sec-sum"><h2 class="sec-h"><span class="sec-ic">' + I('list') + '</span>ملخص الوحدة</h2><ul class="lst">' + m.summary.map(s => '<li>' + esc(s) + '</li>').join('') + '</ul>' +
      '<aside class="callout info">' + I('info') + '<div>هذا ملخص المفاهيم الرئيسية للوحدة. التفاصيل الكاملة والأمثلة داخل الدروس نفسها.</div></aside></section>' +
      '<section class="lsec" id="sec-apps"><h2 class="sec-h"><span class="sec-ic">' + I('rocket') + '</span>تطبيقات الوحدة</h2><ul class="lst">' + m.apps.map(s => '<li class="en" style="direction:ltr;text-align:start">' + esc(s) + '</li>').join('') + '</ul></section>' +
      '<section class="lsec" id="sec-lessons"><h2 class="sec-h"><span class="sec-ic">' + I('book') + '</span>دروس الوحدة (' + m.lessons.length + ')</h2><div class="list-cards">' +
      m.lessons.map(l => '<a class="lc" href="learn.html?l=' + l.id + '" data-nav><span class="no">' + String(l.n).padStart(2, '0') + '</span><b>' + esc(l.title) + '</b>' +
        (S.isDone(l.id) ? '<span class="badge" style="border-color:rgba(47,208,154,.5);color:#9ff0cc">مكتمل</span>' : (C.hasContent(l.id) ? '<span class="badge">متاح</span>' : '<span class="badge orange">قريبًا</span>')) + '</a>').join('') + '</div></section>' +
      '<div class="qz-actions"><a class="btn primary" href="learn.html?view=review&m=' + m.id + '" data-nav>' + I('refresh') + 'مراجعة شاملة للوحدة</a></div></div>';
    buildTOC([{ id: 'sec-sum', title: 'ملخص الوحدة', level: 1 }, { id: 'sec-apps', title: 'تطبيقات الوحدة', level: 1 }, { id: 'sec-lessons', title: 'دروس الوحدة', level: 1 }]);
  }

  /* ---------- مراجعة / امتحان / أخطاء ---------- */
  function simplePage(title, sub, body) {
    root.innerHTML = '<div class="lesson-inner"><nav class="crumbs"><a href="curriculum.html">المنهج</a></nav><h1 class="lesson-title">' + esc(title) + '</h1><div class="lesson-ar">' + sub + '</div>' + body + '<div id="quiz-mount"></div></div>';
    buildTOC([]);
  }
  function soon(msg) { return '<div class="soon-box">' + I('clock') + '<h3>لا توجد أسئلة متاحة بعد</h3><p style="color:var(--muted)">' + msg + '</p></div>'; }
  function renderReview(mid) {
    const m = C.modById[mid];
    document.title = 'مراجعة Module ' + m.n;
    const pool = allQuestions(mid);
    simplePage('Module ' + String(m.n).padStart(2, '0') + ' — Comprehensive Review', 'مراجعة شاملة مبنية على أسئلة دروس الوحدة', pool.length ? '<p>تجمع هذه المراجعة أسئلة من كل دروس الوحدة المنشورة (حتى 15 سؤالًا عشوائيًا في كل محاولة).</p>' : soon('ستتوفر المراجعة فور نشر دروس هذه الوحدة.'));
    if (pool.length) NGQuiz.mount($('#quiz-mount'), { lessonId: 'review:' + mid, title: 'مراجعة شاملة — Module ' + m.n, questions: sample(pool, 15) });
  }
  function renderFinal() {
    document.title = 'الامتحان النهائي';
    const pool = allQuestions();
    simplePage('Final Exam', 'الامتحان النهائي', pool.length ? '<aside class="callout key">' + I('info') + '<div>الامتحان مبني على أسئلة الدروس المنشورة حاليًا (' + C.published().length + ' دروس)، وسيتسع تلقائيًا كلما نُشرت دروس جديدة.</div></aside>' : soon('ينشأ الامتحان تلقائيًا من أسئلة الدروس المنشورة.'));
    if (pool.length) NGQuiz.mount($('#quiz-mount'), { lessonId: 'final', title: 'الامتحان النهائي', questions: sample(pool, 25) });
  }
  function renderMistakes() {
    document.title = 'مراجعة أخطائي';
    const byId = {}; allQuestions().forEach(q => { byId[q.id] = q; });
    const un = S.unresolvedMistakes().map(m => byId[m.qid]).filter(Boolean);
    simplePage('Review My Mistakes', 'مراجعة أخطائك السابقة', un.length ? '<p>الأسئلة التالية أخطأت فيها سابقًا ولم تجبها صحيحة بعد. إن أجبت صحيحًا تُزال من القائمة.</p>' : '<div class="soon-box">' + I('trophy') + '<h3>لا أخطاء للمراجعة</h3><p style="color:var(--muted)">لا توجد أسئلة غير محلولة. أكمل اختبارات الدروس لتظهر هنا أخطاؤك إن وجدت.</p></div>');
    if (un.length) NGQuiz.mount($('#quiz-mount'), { lessonId: null, title: 'مراجعة الأخطاء (' + un.length + ')', questions: un });
  }

  /* ---------- لوحات الجوال + طي القائمة ---------- */
  function closePanels() { document.body.classList.remove('side-open', 'toc-open'); }
  function toggleSide() {
    if (matchMedia('(max-width:1180px)').matches) document.body.classList.toggle('side-open');
    else { ui.collapsed = !ui.collapsed; document.body.classList.toggle('side-collapsed', ui.collapsed); saveUI(); }
  }
  document.body.classList.toggle('side-collapsed', !!ui.collapsed);
  $('#open-side').addEventListener('click', () => { document.body.classList.remove('toc-open'); document.body.classList.add('side-open'); });
  $('#open-toc').addEventListener('click', () => { document.body.classList.remove('side-open'); document.body.classList.add('toc-open'); });
  $('#side-bg').addEventListener('click', closePanels);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closePanels(); });

  /* ---------- أحداث عامة ---------- */
  document.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (a && a.hasAttribute('data-nav') && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) { e.preventDefault(); go(a.getAttribute('href')); return; }
    const t = e.target.closest('#toc a[data-toc], a[data-toc-go]');
    if (t) {
      e.preventDefault();
      const id = t.dataset.toc || t.dataset.tocGo, el = document.getElementById(id);
      if (el) { el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }
      document.body.classList.remove('toc-open');
    }
    const h = e.target.closest('.nm-head');
    if (h) {
      const nm = h.parentElement; nm.classList.toggle('open');
      h.setAttribute('aria-expanded', nm.classList.contains('open'));
      if (!filter) { ui.open[nm.dataset.mod] = nm.classList.contains('open'); saveUI(); }
    }
  });
  addEventListener('popstate', route);
  document.addEventListener('ng:progress', () => { buildSide(); markNav(); });
  $('#f-bm').addEventListener('click', e => { filter = filter === 'bm' ? null : 'bm'; e.currentTarget.classList.toggle('on', filter === 'bm'); $('#f-rev').classList.remove('on'); buildSide(); markNav(); });
  $('#f-rev').addEventListener('click', e => { filter = filter === 'rev' ? null : 'rev'; e.currentTarget.classList.toggle('on', filter === 'rev'); $('#f-bm').classList.remove('on'); buildSide(); markNav(); });

  /* ---------- البحث داخل الدروس ---------- */
  let index = null, indexLoading = null;
  function ensureIndex() {
    if (index) return Promise.resolve();
    if (indexLoading) return indexLoading;
    return (indexLoading = new Promise(res => {
      const build = () => {
        index = C.flat.map(l => ({ lid: l.id, lt: l.title, sid: null, st: '', text: l.title + ' ' + C.modById[l.module].title }));
        (window.NG_SEARCH || []).forEach(r => index.push({ lid: r[0], lt: C.byId[r[0]] ? C.byId[r[0]].title : r[0], sid: r[1], st: r[2], text: r[3] }));
        res();
      };
      const sc = document.createElement('script'); sc.src = 'js/data/search-index.js'; sc.onload = build; sc.onerror = build; document.head.appendChild(sc);
    }));
  }
  function openSearch() {
    let dlg = $('#search-dlg');
    if (!dlg) {
      dlg = document.createElement('dialog'); dlg.id = 'search-dlg'; dlg.className = 'ng-dialog search';
      dlg.innerHTML = '<div class="sr-input">' + I('search') + '<input id="sr-q" type="search" placeholder="ابحث في الدروس: Constructor، this، private…" autocomplete="off" aria-label="بحث"><button type="button" class="icon-btn sm" data-x aria-label="إغلاق">' + I('x') + '</button></div><div class="sr-res" id="sr-res"></div>';
      document.body.appendChild(dlg);
      dlg.querySelector('[data-x]').addEventListener('click', () => dlg.close());
      dlg.addEventListener('click', ev => { if (ev.target === dlg) dlg.close(); });
      const q = $('#sr-q', dlg);
      q.addEventListener('input', () => doSearch(q.value));
      dlg.addEventListener('click', ev => {
        const a = ev.target.closest('a[data-nav]');
        if (a) { ev.preventDefault(); dlg.close(); go(a.getAttribute('href')); }
      });
      dlg.addEventListener('keydown', ev => {
        if (ev.key !== 'ArrowDown' && ev.key !== 'ArrowUp') return;
        const items = $$('.sr-item', dlg); if (!items.length) return;
        const i = items.indexOf(document.activeElement);
        ev.preventDefault();
        (ev.key === 'ArrowDown' ? items[Math.min(items.length - 1, i + 1)] : (i <= 0 ? q : items[i - 1])).focus();
      });
    }
    dlg.showModal();
    $('#sr-q', dlg).focus();
    $('#sr-res').innerHTML = '<div class="sr-empty">جارٍ تحميل الفهرس…</div>';
    ensureIndex().then(() => doSearch($('#sr-q', dlg).value));
  }
  function doSearch(q) {
    const res = $('#sr-res'); q = q.trim().toLowerCase();
    if (!index) return;
    if (!q) { res.innerHTML = '<div class="sr-empty">اكتب كلمة للبحث في عناوين الدروس ومحتواها (' + C.published().length + ' دروس منشورة).</div>'; return; }
    const toks = q.split(/\s+/);
    const hits = [];
    index.forEach(e => {
      const hay = (e.text + ' ' + e.st).toLowerCase();
      if (toks.every(t => hay.indexOf(t) >= 0)) {
        const score = (e.sid ? 0 : 5) + (e.lt.toLowerCase().indexOf(toks[0]) >= 0 ? 3 : 0);
        hits.push({ e, score });
      }
    });
    hits.sort((a, b) => b.score - a.score);
    const top = hits.slice(0, 30);
    if (!top.length) { res.innerHTML = '<div class="sr-empty">لا نتائج لـ «' + esc(q) + '».</div>'; return; }
    const hl = s => { let o = esc(s); toks.forEach(t => { o = o.replace(new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); }); return o; };
    res.innerHTML = top.map(h => {
      const e = h.e; let snip = '';
      if (e.sid) { const i = e.text.toLowerCase().indexOf(toks[0]); snip = e.text.slice(Math.max(0, i - 40), i + 110); }
      else snip = C.moduleOf(e.lid) ? C.moduleOf(e.lid).title : '';
      return '<a class="sr-item" href="learn.html?l=' + e.lid + (e.sid ? '&s=' + e.sid : '') + '" data-nav><small>' + hl(e.lt) + (e.st ? ' › ' + esc(e.st) : '') + (C.hasContent(e.lid) ? '' : ' (قريبًا)') + '</small><span>' + hl(snip) + '</span></a>';
    }).join('');
  }
  ['#open-search', '#side-search'].forEach(s => $(s).addEventListener('click', openSearch));
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
    else if (e.key === '/' && !/INPUT|TEXTAREA/.test((document.activeElement || {}).tagName || '')) { e.preventDefault(); openSearch(); }
  });

  NGUI.hydrateIcons();
  route();
  buildSide();
  markNav();
})();
