/* منطق الصفحة الرئيسية */
(function () {
  const { $, $$, esc } = NGUI, I = NGIcons.icon;
  const C = NGCourse;

  /* إحصاءات هيكلية حقيقية من المنهج */
  $('#hero-stats').innerHTML =
    '<div><b data-count="' + C.modules.length + '">0</b><span>وحدات تعليمية</span></div>' +
    '<div><b data-count="' + C.total + '">0</b><span>درسًا في المنهج</span></div>' +
    '<div><b data-count="13">0</b><span>مشروعًا عمليًا</span></div>';

  /* المحاور */
  const TOPICS = [
    ['boxes', 'Classes & Objects', 'تعريف الأصناف وإنشاء الكائنات وفهم الحالة والسلوك والذاكرة.', 'class Student { … };'],
    ['lock', 'Encapsulation', 'حماية البيانات وتصميم واجهات تمنع الاستخدام الخاطئ.', 'private / public'],
    ['eye', 'Abstraction', 'إخفاء التفاصيل المعقدة وإظهار ما يحتاجه المستخدم فقط.', 'interface'],
    ['inheritance', 'Inheritance', 'بناء تسلسلات هرمية وإعادة استخدام الكود بعلاقة is-a.', 'class B : public A'],
    ['shapes', 'Polymorphism', 'التعامل مع النوع العام وتنفيذ سلوك النوع الحقيقي.', 'Base* p = new Derived;'],
    ['repeat', 'Constructors & Destructors', 'دورة حياة الكائن: الإنشاء والنسخ والهدم وتحرير الموارد.', '~Class() { … }'],
    ['puzzle', 'Composition', 'بناء الكائنات المعقدة من أجزاء أبسط وتحديد الملكية.', 'has-a relationship'],
    ['code', 'Operator Overloading', 'تعريف سلوك العوامل للأنواع الخاصة بك بشكل طبيعي.', 'operator+(…)'],
    ['layers', 'Virtual Functions', 'الربط الديناميكي والدوال الافتراضية الصرفة والفئات المجردة.', 'virtual void f() = 0;']
  ];
  $('#topics').innerHTML = TOPICS.map((t, i) =>
    '<article class="card topic-card reveal" style="--d:' + (i % 4) * 70 + 'ms"><div class="card-icon' + (i % 3 === 1 ? ' warm' : '') + '">' + I(t[0]) + '</div><h3 class="en" style="direction:ltr;text-align:start">' + esc(t[1]) + '</h3><p>' + t[2] + '</p><span class="tag">' + esc(t[3]) + '</span></article>'
  ).join('');

  /* الرحلة */
  const STEPS = [
    ['Programming Fundamentals', 'الأساس الذي تحتاجه قبل البدء: متغيرات ودوال ومؤشرات ومراجع و struct.', 'code'],
    ['Classes & Objects', 'تبدأ بتعريف أول Class وإنشاء Objects والتحكم في الوصول.', 'boxes'],
    ['Encapsulation & Abstraction', 'تتعلم حماية الحالة وتصميم واجهة عامة نظيفة.', 'shield'],
    ['Inheritance', 'تبني تسلسلات هرمية وتفهم متى تصح الوراثة ومتى تضر.', 'inheritance'],
    ['Polymorphism', 'تكتب كودًا يتعامل مع النوع العام ويتصرف بحسب النوع الحقيقي.', 'shapes'],
    ['Real-World Projects', 'تجمع كل ما تعلمته في أنظمة كاملة ومشروع نهائي.', 'target']
  ];
  const jl = $('#journey-line');
  jl.insertAdjacentHTML('beforeend', STEPS.map((s, i) =>
    '<div class="j-step reveal"><div class="j-card card"><span class="num">STEP 0' + (i + 1) + '</span><h3>' + esc(s[0]) + '</h3><p>' + s[1] + '</p></div><div class="j-node">' + I(s[2]) + '</div></div>'
  ).join(''));
  const prog = $('#journey-prog');
  function journeyScroll() {
    const r = jl.getBoundingClientRect(), vh = innerHeight;
    const p = Math.min(1, Math.max(0, (vh * .6 - r.top) / r.height));
    prog.style.height = (p * (r.height - 20)) + 'px';
  }
  journeyScroll();
  addEventListener('scroll', journeyScroll, { passive: true });
  addEventListener('resize', journeyScroll);

  /* معاينة المنهج */
  $('#mod-grid').innerHTML = C.modules.map((m, i) => {
    const avail = m.lessons.filter(l => C.hasContent(l.id)).length;
    return '<article class="card mod-card reveal" style="--d:' + (i % 4) * 60 + 'ms">' +
      '<div class="top"><span class="mod-no">MODULE 0' + m.n + '</span><span class="mod-count">' + m.lessons.length + ' درسًا</span></div>' +
      '<div class="card-icon' + (i % 2 ? ' warm' : '') + '">' + I(m.icon) + '</div>' +
      '<h3>' + esc(m.title) + '</h3><div class="ar">' + esc(m.ar) + '</div><p>' + esc(m.desc) + '</p>' +
      '<div class="avail">' + (avail ? I('checkCircle') + '<span><b>' + avail + '</b> دروس منشورة الآن</span>' : I('clock') + '<span>قيد الإعداد</span>') + '</div></article>';
  }).join('');

  /* التواصل من ملف الإعدادات */
  const soc = NGUI.socialLabels();
  $('#contact-social').innerHTML = soc || '<p class="note">ستظهر قنوات التواصل هنا فور إضافتها في ملف الإعدادات.</p>';
  $('#inst-social').innerHTML = NGUI.socialButtons();
  const ac = (NG_CONFIG.links.academyPage || '').trim();
  $('#academy-visit').innerHTML = ac ? '<a class="btn accent" href="' + esc(ac) + '" target="_blank" rel="noopener noreferrer">زيارة صفحة الأكاديمية ' + I('arrowLeft', 'arrow') + '</a>' : '';

  /* روابط "ابدأ" تستأنف من آخر درس */
  const href = NGUI.startHref();
  ['#hero-start', '#final-start'].forEach(s => { const a = $(s); if (a) a.href = href; });

  NGUI.hydrateIcons();
  NGUI.initReveal();
  NGUI.initCounters();
})();
