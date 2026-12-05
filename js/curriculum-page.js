(function () {
  const { $, $$, esc } = NGUI, I = NGIcons.icon, C = NGCourse, S = NGStore;
  const acc = $('#acc');
  function render(q) {
    q = (q || '').trim().toLowerCase();
    let shown = 0;
    acc.innerHTML = C.modules.map((m, i) => {
      const ls = m.lessons.filter(l => !q || l.title.toLowerCase().indexOf(q) >= 0);
      if (q && !ls.length) return '';
      shown += ls.length;
      const pub = m.lessons.filter(l => C.hasContent(l.id)).length, done = m.lessons.filter(l => S.isDone(l.id)).length;
      return '<div class="macc' + (q || i === 0 ? ' open' : '') + '" data-m="' + m.id + '"><button type="button" class="macc-h" aria-expanded="' + (q || i === 0 ? 'true' : 'false') + '">' +
        '<span class="card-icon' + (i % 2 ? ' warm' : '') + '">' + I(m.icon) + '</span><span class="t"><small>MODULE 0' + m.n + '</small><b>' + esc(m.title) + '</b><span>' + esc(m.ar) + '</span></span>' +
        '<span class="cnt">' + m.lessons.length + ' درسًا' + (pub ? ' · ' + pub + ' متاح' : '') + '</span>' + I('chevDown', 'chev') + '</button>' +
        '<div class="macc-b"><p>' + esc(m.desc) + '</p>' +
        '<div class="lgrid">' + ls.map(l => '<a class="lrow" href="learn.html?l=' + l.id + '"><span class="no">' + String(l.n).padStart(2, '0') + '</span><span class="ti">' + esc(l.title) + '</span>' +
          (S.isDone(l.id) ? '<span class="tag">مكتمل</span>' : (C.hasContent(l.id) ? '<span class="tag">متاح</span>' : '<span class="tag s">قريبًا</span>')) + '</a>').join('') + '</div>' +
        '<h4 style="margin-top:1rem;font-size:1rem">تطبيقات الوحدة</h4><div class="apps">' + m.apps.map(a => '<span class="badge">' + esc(a) + '</span>').join('') + '</div>' +
        '<div style="margin-top:1.1rem;display:flex;gap:.6rem;flex-wrap:wrap"><a class="btn ghost sm" href="learn.html?view=module&m=' + m.id + '">ملخص الوحدة</a><a class="btn ghost sm" href="learn.html?view=review&m=' + m.id + '">مراجعة شاملة</a>' + (done ? '<span class="note" style="align-self:center">أكملت ' + done + ' / ' + m.lessons.length + '</span>' : '') + '</div></div></div>';
    }).join('') || '<div class="empty">لا توجد دروس مطابقة.</div>';
    $('#cur-stat').textContent = C.total + ' درسًا في ' + C.modules.length + ' وحدات · ' + C.published().length + ' منشورة حاليًا';
  }
  acc.addEventListener('click', e => {
    const h = e.target.closest('.macc-h'); if (!h) return;
    const m = h.parentElement; m.classList.toggle('open'); h.setAttribute('aria-expanded', m.classList.contains('open'));
  });
  $('#cur-q').addEventListener('input', e => render(e.target.value));
  $('#expand-all').addEventListener('click', () => $$('.macc').forEach(x => x.classList.add('open')));
  $('#collapse-all').addEventListener('click', () => $$('.macc').forEach(x => x.classList.remove('open')));
  $('#cur-start').href = NGUI.startHref();
  render('');
  NGUI.hydrateIcons();
})();
