/* لوحة الطالب — كل الأرقام محسوبة من NGStore (بيانات فعلية فقط) */
(function () {
  const { $, esc } = NGUI, I = NGIcons.icon, C = NGCourse, S = NGStore;
  const root = $('#dash-root');
  const fmt = ts => new Date(ts).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' });

  function render() {
    const st = S.get(), pub = C.published(), done = pub.filter(l => S.isDone(l.id));
    const pct = pub.length ? Math.round(done.length / pub.length * 100) : 0;
    const totalDone = Object.keys(st.completed).filter(id => C.byId[id]).length;
    const attempts = st.attempts.filter(a => a.total);
    const avg = attempts.length ? Math.round(attempts.reduce((s, a) => s + a.pct, 0) / attempts.length) : null;
    const solved = Object.values(st.exercises).filter(e => e.status === 'solved').length;
    const modsDone = C.modules.filter(m => m.lessons.every(l => S.isDone(l.id))).length;
    const last = st.lastLesson && C.byId[st.lastLesson] ? C.byId[st.lastLesson] : null;
    const streak = S.streak();
    const name = S.name();
    $('#dash-title').textContent = name ? 'أهلًا ' + name : 'لوحة الطالب';

    let h = '';
    /* Continue */
    h += '<div class="cont-card"><div class="big-ring" style="--p:' + pct + '"><span>' + pct + '%</span></div><div class="grow">' +
      '<h3 style="margin-bottom:.2rem">' + (last ? 'آخر درس درسته' : 'ابدأ رحلتك') + '</h3>' +
      '<p style="margin:0;color:var(--muted)">' + (last ? '<b class="en" style="color:#fff">' + esc(last.title) + '</b>' : 'لم تبدأ أي درس بعد.') + '</p>' +
      '<p class="note" style="margin:.3rem 0 0">التقدم محسوب على الدروس المنشورة حاليًا (' + pub.length + ' من ' + C.total + ').</p></div>' +
      '<a class="btn accent lg" href="' + NGUI.startHref() + '">' + I('play') + 'Continue Learning</a></div>';

    /* Stats */
    h += '<div class="dash-grid">' +
      stat('الدروس المكتملة', totalDone, 'من ' + pub.length + ' منشور') +
      stat('الدروس المتبقية', Math.max(0, pub.length - done.length), 'من المنشور حاليًا') +
      stat('الوحدات المكتملة', modsDone, 'من ' + C.modules.length) +
      stat('متوسط الدرجات', avg == null ? '—' : avg + '%', attempts.length + ' محاولة اختبار') +
      stat('تمارين محلولة', solved, 'سجّلتها بنفسك') +
      stat('سلسلة أيام التعلم', streak, 'يوم متتالٍ') +
      stat('الدروس المحفوظة', Object.keys(st.bookmarks).length, 'Bookmarks') +
      stat('أخطاء للمراجعة', S.unresolvedMistakes().length, 'أسئلة لم تحلها بعد') + '</div>';

    /* Weakness */
    const rec = weak();
    h += '<div class="panel"><h3>' + I('target') + 'نقاط الضعف والتوصيات</h3>' + (rec.length ? rec.map(r =>
      '<div class="rec">' + I('warn') + '<div>' + r.text + '</div><a class="btn ghost sm" href="' + r.href + '">' + r.cta + '</a></div>').join('') :
      '<div class="empty">' + (attempts.length ? 'لا توجد نقاط ضعف ظاهرة حاليًا. أحسنت!' : 'أجرِ اختبارات الدروس لتظهر هنا توصيات مبنية على أدائك.') + '</div>') + '</div>';

    /* Modules + chart */
    h += '<div class="two"><div class="panel"><h3>' + I('layers') + 'التقدم في كل وحدة</h3>' + C.modules.map(m => {
      const d = m.lessons.filter(l => S.isDone(l.id)).length, p = m.lessons.length ? Math.round(d / m.lessons.length * 100) : 0;
      return '<div class="mrow"><b>' + String(m.n).padStart(2, '0') + ' · ' + esc(m.title) + '</b><span>' + d + ' / ' + m.lessons.length + ' (' + p + '%)</span><div class="bar"><i style="width:' + p + '%"></i></div></div>';
    }).join('') + '</div><div class="panel"><h3>' + I('chart') + 'نتائج آخر الاختبارات</h3>' + chart(attempts.slice(-10)) + '</div></div>';

    /* Quiz results table */
    h += '<div class="panel"><h3>' + I('checkCircle') + 'نتائج الاختبارات</h3>';
    if (!attempts.length) h += '<div class="empty">لا توجد محاولات بعد.</div>';
    else {
      h += '<div class="tbl-scroll" style="overflow:auto"><table class="cmp"><thead><tr><th>الاختبار</th><th>الدرجة</th><th>النسبة</th><th>التاريخ</th></tr></thead><tbody>' +
        attempts.slice(-12).reverse().map(a => '<tr><th scope="row" class="en" style="direction:ltr">' + esc(label(a.lessonId)) + '</th><td>' + a.score + ' / ' + a.total + '</td><td>' + a.pct + '%</td><td>' + fmt(a.ts) + '</td></tr>').join('') + '</tbody></table></div>';
    }
    h += '</div>';

    /* Activity + badges */
    h += '<div class="two"><div class="panel"><h3>' + I('clock') + 'سجل النشاط</h3>' + (st.activity.length ? '<ul class="activity">' + st.activity.slice(0, 25).map(a =>
      '<li>' + I(a.type === 'quiz' ? 'checkCircle' : a.type === 'exercise' ? 'pencil' : 'award') + '<div>' + esc(a.text) + '<small>' + fmt(a.ts) + '</small></div></li>').join('') + '</ul>' : '<div class="empty">لا نشاط مسجل بعد.</div>') + '</div>' +
      '<div class="panel"><h3>' + I('trophy') + 'الإنجازات والشارات</h3><div class="badges">' + badges({ totalDone, attempts, solved, streak, modsDone, st }) + '</div></div></div>';

    /* Review list */
    const rv = pub.filter(l => S.needsReview(l.id));
    h += '<div class="panel"><h3>' + I('refresh') + 'دروس تحتاج إلى مراجعة</h3>' + (rv.length ? '<div class="list-cards">' + rv.map(l => '<a class="lc" href="learn.html?l=' + l.id + '"><span class="no">' + l.id.toUpperCase() + '</span><b>' + esc(l.title) + '</b></a>').join('') + '</div>' : '<div class="empty">لا توجد دروس مطلوب مراجعتها.</div>') +
      '<div style="margin-top:1rem"><a class="btn ghost sm" href="learn.html?view=mistakes">مراجعة أخطائي السابقة</a></div></div>';

    root.innerHTML = h;
    NGUI.hydrateIcons();
  }
  const stat = (t, v, s) => '<div class="stat"><small>' + t + '</small><b>' + v + '</b><span>' + s + '</span></div>';
  function label(id) {
    if (C.byId[id]) return C.byId[id].title;
    if (id === 'final') return 'Final Exam';
    if (/^review:/.test(id)) return 'Review ' + id.split(':')[1].toUpperCase();
    return id;
  }
  function weak() {
    const out = [], st = S.get();
    const by = {};
    S.unresolvedMistakes().forEach(m => { const l = C.byId[m.lessonId]; if (l) { by[l.module] = by[l.module] || { n: 0, lessons: {} }; by[l.module].n += m.count; by[l.module].lessons[l.id] = 1; } });
    Object.keys(by).forEach(mid => {
      if (by[mid].n >= 2) {
        const m = C.modById[mid], ids = Object.keys(by[mid].lessons);
        out.push({ text: 'أخفقت في أسئلة <b class="en">' + esc(m.title) + '</b> ' + by[mid].n + ' مرات. نوصيك بمراجعة هذه الدروس.', href: 'learn.html?l=' + ids[0], cta: 'راجع الآن' });
      }
    });
    C.published().forEach(l => { const a = S.lastFor(l.id); if (a && a.pct < 70 && !out.some(o => o.href.indexOf(l.id) >= 0)) out.push({ text: 'نتيجتك الأخيرة في <b class="en">' + esc(l.title) + '</b> هي ' + a.pct + '%.', href: 'learn.html?l=' + l.id, cta: 'أعد الدرس' }); });
    return out;
  }
  function chart(list) {
    if (!list.length) return '<div class="empty">لا توجد محاولات لعرض رسم بياني.</div>';
    const W = 420, H = 230, pad = 34, bw = Math.min(34, (W - pad * 2) / list.length - 8);
    let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="رسم بياني لنتائج آخر الاختبارات" style="width:100%;height:auto">';
    [0, 50, 100].forEach(v => { const y = H - pad - (H - pad * 2) * v / 100; s += '<line x1="' + pad + '" x2="' + (W - 10) + '" y1="' + y + '" y2="' + y + '" stroke="#2c4180" stroke-dasharray="3 5"/><text x="' + (pad - 6) + '" y="' + (y + 4) + '" text-anchor="end" font-size="11" fill="#8aa0d8">' + v + '</text>'; });
    list.forEach((a, i) => {
      const x = pad + 10 + i * ((W - pad * 2 - 10) / list.length), h = (H - pad * 2) * a.pct / 100, y = H - pad - h;
      s += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + h + '" rx="6" fill="' + (a.pct >= 70 ? '#2fd09a' : '#ff9a1f') + '"><title>' + esc(label(a.lessonId)) + ': ' + a.pct + '%</title></rect><text x="' + (x + bw / 2) + '" y="' + (y - 5) + '" text-anchor="middle" font-size="11" fill="#e6efff">' + a.pct + '</text>';
    });
    return s + '</svg><p class="note">الأخضر: 70% فأكثر. البرتقالي: أقل من 70%.</p>';
  }
  function badges(d) {
    const perfect = d.attempts.some(a => a.pct === 100);
    const B = [
      ['rocket', 'البداية', 'أكملت أول درس', d.totalDone >= 1],
      ['checkCircle', 'ممتحن', 'أجريت أول اختبار', d.attempts.length >= 1],
      ['star', 'الدرجة الكاملة', '100% في اختبار', perfect],
      ['pencil', 'المتدرب', 'حللت 3 تمارين', d.solved >= 3],
      ['flame', 'مواظب', '3 أيام متتالية', d.streak >= 3],
      ['trophy', 'وحدة كاملة', 'أكملت وحدة بالكامل', d.modsDone >= 1],
      ['bookmark', 'المنظّم', 'حفظت درسًا', Object.keys(d.st.bookmarks).length >= 1]
    ];
    return B.map(b => '<div class="bdg' + (b[3] ? ' on' : '') + '">' + I(b[0]) + '<b>' + b[1] + '</b><small>' + b[2] + (b[3] ? ' ✓' : '') + '</small></div>').join('');
  }
  document.addEventListener('ng:profile', render);
  render();
})();
