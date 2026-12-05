/* ==========================================================
   واجهة مشتركة: Header / Drawer / Footer / Toast / Reveal / ملف الطالب
   ========================================================== */
(function () {
  const C = window.NG_CONFIG, I = window.NGIcons.icon, S = window.NGIcons.social;
  const page = document.body.dataset.page || '';

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- روابط التواصل (من ملف الإعدادات فقط) ---------- */
  const SOCIAL_DEFS = [
    { k: 'telegram', label: 'Telegram', sub: C.telegramHandle },
    { k: 'whatsapp', label: 'WhatsApp' },
    { k: 'facebook', label: 'Facebook' },
    { k: 'academy', label: 'NextGen Academy Page', key: 'academyPage' }
  ];
  function socialList() {
    return SOCIAL_DEFS.map(d => ({ k: d.k, label: d.label, sub: d.sub, url: (C.links[d.key || d.k] || '').trim() })).filter(x => x.url);
  }
  function socialIcon(k) { return k === 'academy' ? I('globe') : S(k); }
  function socialButtons(cls) {
    return socialList().map(s =>
      '<a class="social-btn ' + (cls || '') + '" data-k="' + s.k + '" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(s.label) + '" title="' + esc(s.label) + '">' + socialIcon(s.k) + '</a>'
    ).join('');
  }
  function socialLabels() {
    return socialList().map(s =>
      '<a class="social-label" data-k="' + s.k + '" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + socialIcon(s.k) + '<span>' + esc(s.label) + (s.sub ? ' <span class="en" style="opacity:.75;font-weight:600">' + esc(s.sub) + '</span>' : '') + '</span></a>'
    ).join('');
  }

  /* ---------- نقطة البدء ---------- */
  function startHref() {
    const s = window.NGStore && NGStore.get();
    const last = s && s.lastLesson;
    return 'learn.html?l=' + (last && window.NGCourse && NGCourse.hasContent(last) ? last : 'm1-l1');
  }

  const NAV = [
    { href: 'index.html', t: 'الرئيسية', key: 'home' },
    { href: 'index.html#about', t: 'عن الكورس', key: 'about' },
    { href: 'curriculum.html', t: 'المنهج', key: 'curriculum' },
    { href: 'index.html#features', t: 'مميزات التعلم', key: 'features' },
    { href: 'instructor.html', t: 'عن المهندس', key: 'instructor' },
    { href: 'index.html#contact', t: 'تواصل معنا', key: 'contact' }
  ];
  const DRAWER_EXTRA = [
    { href: 'dashboard.html', t: 'لوحة الطالب', ic: 'chart', key: 'dashboard' },
    { href: 'projects.html', t: 'المشروعات العملية', ic: 'rocket', key: 'projects' },
    { href: 'glossary.html', t: 'قاموس المصطلحات', ic: 'book', key: 'glossary' },
    { href: 'academy.html', t: 'NextGen Academy', ic: 'building', key: 'academy' }
  ];
  const DRAWER_ICONS = { home: 'home', about: 'info', curriculum: 'list', features: 'sparkles', instructor: 'user', contact: 'send' };

  function buildHeader() {
    const solid = document.body.dataset.header === 'solid';
    const h = document.createElement('header');
    h.className = 'site-header' + (solid ? ' solid' : '');
    h.id = 'site-header';
    h.innerHTML =
      '<div class="container nav-inner">' +
      '<button class="icon-btn menu-toggle" id="menu-open" aria-label="فتح القائمة" aria-controls="drawer" aria-expanded="false">' + I('menu') + '</button>' +
      '<a class="brand" href="index.html" aria-label="NextGen Academy — الرئيسية"><img src="assets/img/logo-sm.webp" srcset="assets/img/logo-sm.webp 1x, assets/img/logo.webp 2x" alt="NextGen Academy" height="54"></a>' +
      '<nav class="nav-links" aria-label="التنقل الرئيسي">' +
      NAV.map(n => '<a href="' + n.href + '"' + (n.key === page ? ' class="active"' : '') + '>' + n.t + '</a>').join('') +
      '</nav>' +
      '<div class="nav-actions">' +
      '<div class="nav-social">' + socialButtons() + '</div>' +
      '<button class="btn ghost sm" id="login-btn" type="button">' + I('user') + '<span id="login-label">تسجيل الدخول</span></button>' +
      '<a class="btn primary sm" id="start-btn" href="' + startHref() + '">ابدأ التعلم ' + I('arrowLeft', 'arrow') + '</a>' +
      '</div></div>';
    document.body.prepend(h);

    const d = document.createElement('div');
    d.className = 'drawer'; d.id = 'drawer'; d.setAttribute('aria-hidden', 'true');
    d.innerHTML =
      '<div class="drawer-bg" data-close></div>' +
      '<aside class="drawer-panel" role="dialog" aria-label="القائمة">' +
      '<div class="drawer-top"><img src="assets/img/logo-sm.webp" alt="NextGen Academy"><button class="icon-btn" data-close aria-label="إغلاق القائمة">' + I('x') + '</button></div>' +
      NAV.map(n => '<a class="dl' + (n.key === page ? ' active' : '') + '" href="' + n.href + '">' + I(DRAWER_ICONS[n.key] || 'chevLeft') + n.t + '</a>').join('') +
      '<hr style="border:0;border-top:1px solid var(--line);margin:.5rem 0;width:100%">' +
      DRAWER_EXTRA.map(n => '<a class="dl' + (n.key === page ? ' active' : '') + '" href="' + n.href + '">' + I(n.ic) + n.t + '</a>').join('') +
      '<div class="drawer-cta">' +
      '<button class="btn ghost" id="login-btn-m" type="button">' + I('user') + 'تسجيل الدخول / ملفي</button>' +
      '<a class="btn primary" href="' + startHref() + '">ابدأ التعلم ' + I('arrowLeft', 'arrow') + '</a></div>' +
      '<div class="drawer-social">' + socialButtons() + '</div>' +
      '</aside>';
    document.body.appendChild(d);

    const open = () => { d.classList.add('open'); d.setAttribute('aria-hidden', 'false'); $('#menu-open').setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; };
    const close = () => { d.classList.remove('open'); d.setAttribute('aria-hidden', 'true'); $('#menu-open').setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; };
    $('#menu-open').addEventListener('click', open);
    $$('[data-close]', d).forEach(b => b.addEventListener('click', close));
    $$('a', d).forEach(a => a.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && d.classList.contains('open')) close(); });

    if (!solid) {
      const onScroll = () => h.classList.toggle('scrolled', window.scrollY > 24);
      onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    }
    ['#login-btn', '#login-btn-m'].forEach(s => { const b = $(s); if (b) b.addEventListener('click', () => { close(); openProfile(); }); });
    refreshLogin();
  }

  function refreshLogin() {
    const n = window.NGStore ? NGStore.name() : '';
    const l = $('#login-label');
    if (l) l.textContent = n ? n.split(' ')[0] : 'تسجيل الدخول';
  }

  /* ---------- ملف الطالب (محلي على الجهاز) ---------- */
  function openProfile() {
    let dlg = $('#profile-dlg');
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'ng-dialog'; dlg.id = 'profile-dlg';
      dlg.innerHTML =
        '<form method="dialog" class="dlg-body" id="profile-form">' +
        '<div class="dlg-head"><h3>ملف الطالب</h3><button type="button" class="icon-btn" data-x aria-label="إغلاق">' + I('x') + '</button></div>' +
        '<p class="note" style="margin-bottom:1rem">لا يوجد خادم ولا حسابات سحابية؛ يُحفظ اسمك وتقدمك في متصفح هذا الجهاز فقط. إن مسحت بيانات المتصفح سيُمسح التقدم.</p>' +
        '<div class="field"><label for="pf-name">اسمك</label><input class="input" id="pf-name" maxlength="40" placeholder="مثال: أحمد" autocomplete="name"></div>' +
        '<div style="display:flex;gap:.6rem;flex-wrap:wrap">' +
        '<button class="btn primary" type="submit" value="save">حفظ</button>' +
        '<button class="btn ghost" type="button" id="pf-export">' + I('download') + 'نسخة احتياطية (JSON)</button>' +
        '<button class="btn ghost" type="button" id="pf-reset" style="color:#ff9aa3;margin-inline-start:auto">' + I('trash') + 'مسح التقدم</button>' +
        '</div></form>';
      document.body.appendChild(dlg);
      $('[data-x]', dlg).addEventListener('click', () => dlg.close());
      $('#profile-form', dlg).addEventListener('submit', () => {
        NGStore.setName($('#pf-name', dlg).value); refreshLogin(); toast('تم حفظ ملفك', 'ok');
        document.dispatchEvent(new CustomEvent('ng:profile'));
      });
      $('#pf-export', dlg).addEventListener('click', () => {
        const blob = new Blob([NGStore.exportJSON()], { type: 'application/json' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'nextgen-oop-progress.json';
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      });
      $('#pf-reset', dlg).addEventListener('click', () => {
        if (confirm('سيتم مسح كل تقدمك ونتائجك من هذا الجهاز. هل أنت متأكد؟')) { NGStore.reset(); refreshLogin(); dlg.close(); toast('تم مسح التقدم'); location.reload(); }
      });
    }
    $('#pf-name', dlg).value = NGStore.name();
    dlg.showModal();
  }

  /* ---------- Toast ---------- */
  function toast(msg, kind) {
    let w = $('.toast-wrap');
    if (!w) { w = document.createElement('div'); w.className = 'toast-wrap'; w.setAttribute('role', 'status'); w.setAttribute('aria-live', 'polite'); document.body.appendChild(w); }
    const t = document.createElement('div');
    t.className = 'toast ' + (kind || '');
    t.innerHTML = (kind === 'ok' ? I('checkCircle') : '') + '<span>' + esc(msg) + '</span>';
    w.appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 350); }, 2600);
  }

  /* ---------- Footer ---------- */
  function buildFooter() {
    if (document.body.dataset.footer === 'none') return;
    const f = document.createElement('footer');
    f.className = 'site-footer'; f.id = 'footer';
    const soc = socialLabels();
    f.innerHTML =
      '<div class="container">' +
      '<div class="footer-grid">' +
      '<div class="footer-brand"><img src="assets/img/logo.webp" alt="NextGen Academy" loading="lazy" height="84">' +
      '<p><strong class="en">' + esc(C.academyTagline) + '</strong><br>أكاديمية متخصصة في تعليم البرمجة وتطوير البرمجيات بمنهج يجمع بين الفهم العميق والتطبيق العملي.</p>' +
      '<p style="margin-top:.8rem;font-weight:700;color:#fff">إعداد وشرح: <span class="en">' + esc(C.instructorName) + '</span></p></div>' +
      '<div><h4>صفحات الموقع</h4><ul>' +
      '<li><a href="index.html">الرئيسية</a></li><li><a href="curriculum.html">المنهج الكامل</a></li><li><a href="learn.html?l=m1-l1">بيئة الدروس</a></li>' +
      '<li><a href="projects.html">المشروعات العملية</a></li><li><a href="dashboard.html">لوحة الطالب</a></li><li><a href="glossary.html">قاموس المصطلحات</a></li></ul></div>' +
      '<div><h4>الأكاديمية</h4><ul>' +
      '<li><a href="academy.html">عن NextGen Academy</a></li><li><a href="instructor.html">عن المهندس</a></li><li><a href="index.html#faq">الأسئلة الشائعة</a></li><li><a href="index.html#contact">تواصل معنا</a></li>' +
      (C.links.academyPage ? '<li><a href="' + esc(C.links.academyPage) + '" target="_blank" rel="noopener noreferrer">صفحة الأكاديمية</a></li>' : '') + '</ul></div>' +
      '<div><h4>تواصل اجتماعي</h4>' + (soc ? '<div class="social-row" style="flex-direction:column;align-items:flex-start">' + soc + '</div>' : '') + '</div>' +
      '</div>' +
      '<div class="footer-bottom"><span><span class="en">NextGen Academy</span> — جميع الحقوق محفوظة.</span><span class="en">Think in Objects. Design Better Software.</span></div>' +
      '</div>';
    document.body.appendChild(f);
  }

  /* ---------- Reveal + spotlight + counters ---------- */
  function initReveal() {
    const els = $$('.reveal');
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { els.forEach(e => e.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(e => io.observe(e));
  }
  function initSpotlight() {
    document.addEventListener('pointermove', e => {
      const c = e.target.closest && e.target.closest('.card');
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }
  function countUp(el) {
    const to = parseFloat(el.dataset.count), dec = (String(el.dataset.count).split('.')[1] || '').length;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = to.toFixed(dec); return; }
    const t0 = performance.now(), dur = 1400;
    (function step(t) {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = (to * e).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  function initCounters() {
    const els = $$('[data-count]');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) { els.forEach(e => { e.textContent = e.dataset.count; }); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { countUp(e.target); io.unobserve(e.target); } }), { threshold: .5 });
    els.forEach(e => io.observe(e));
  }

  /* ---------- Active hash link on landing ---------- */
  function initSectionSpy() {
    if (page !== 'home') return;
    const links = $$('.nav-links a');
    const map = {}; links.forEach(a => { const h = a.getAttribute('href'); if (h.indexOf('index.html#') === 0) map[h.split('#')[1]] = a; });
    const secs = Object.keys(map).map(id => document.getElementById(id)).filter(Boolean);
    if (!secs.length || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { links.forEach(a => a.classList.remove('active')); map[e.target.id].classList.add('active'); }
    }), { rootMargin: '-40% 0px -55% 0px' });
    secs.forEach(s => io.observe(s));
  }

  /* <i data-ic="name" data-cls="extra"></i> → أيقونة SVG ; data-soc="telegram" → أيقونة اجتماعية */
  function hydrateIcons(root) {
    $$('[data-ic]', root).forEach(el => { el.outerHTML = I(el.dataset.ic, el.dataset.cls || ''); });
    $$('[data-soc]', root).forEach(el => { el.outerHTML = S(el.dataset.soc); });
  }

  window.NGUI = { $, $$, esc, toast, socialButtons, socialLabels, socialList, startHref, openProfile, refreshLogin, initReveal, initCounters, hydrateIcons };

  document.documentElement.classList.remove('no-js');
  hydrateIcons();
  buildHeader();
  buildFooter();
  initReveal(); initSpotlight(); initCounters(); initSectionSpy();
})();
