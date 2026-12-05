(function () {
  const { $, esc } = NGUI;
  const G = [
    ['Class', 'مخطط (نوع) يصف بيانات ودوال الكائنات.', 'm1-l1'],
    ['Object', 'نسخة فعلية من class لها حالة وسلوك وهوية.', 'm1-l1'],
    ['Instance / Instantiation', 'كائن منشأ من class / عملية إنشائه.', 'm2-l1'],
    ['Data member', 'متغير معرّف داخل الـ class يمثل جزءًا من حالة الكائن.', 'm2-l1'],
    ['Member function (Method)', 'دالة معرّفة داخل الـ class تمثل سلوك الكائن.', 'm2-l1'],
    ['State', 'قيم بيانات الكائن في لحظة معينة.', 'm1-l2'],
    ['Behavior', 'ما يستطيع الكائن فعله (دواله).', 'm1-l2'],
    ['Identity', 'ما يميز كائنًا عن آخر؛ في C++ عنوانه في الذاكرة.', 'm1-l2'],
    ['Encapsulation', 'ربط البيانات بدوالها وإخفاء التفاصيل الداخلية.', 'm1-l1'],
    ['Abstraction', 'إظهار ما يفعله الكائن وإخفاء كيفية فعله.', 'm1-l1'],
    ['Inheritance', 'إنشاء class جديد يرث أعضاء class موجود (علاقة is-a).', 'm1-l1'],
    ['Polymorphism', 'نفس الاستدعاء بسلوك مختلف بحسب النوع الحقيقي للكائن.', 'm1-l1'],
    ['Procedural Programming', 'أسلوب يقسم البرنامج لدوال تعمل على بيانات منفصلة.', 'm1-l4'],
    ['Programming Paradigm', 'أسلوب في التفكير وتنظيم البرامج.', 'm1-l1'],
    ['Declaration', 'إخبار المترجم بوجود شيء وشكله دون تنفيذه.', 'm2-l2'],
    ['Definition', 'التنفيذ الفعلي لدالة أو إنشاء الشيء نفسه.', 'm2-l2'],
    ['Header file', 'ملف (.h) يحتوي تصريح الـ class وواجهته.', 'm2-l2'],
    ['Include guard', 'ماكرو يمنع تضمين نفس الـ header أكثر من مرة.', 'm2-l2'],
    ['Scope resolution operator (::)', 'عامل يحدد النطاق الذي ينتمي إليه الاسم (مثل Student::print).', 'm2-l2'],
    ['Linker', 'أداة تربط ملفات الـ object وتحل مراجع الدوال.', 'm2-l2'],
    ['UML Class Diagram', 'رسم قياسي للـ class في ثلاثة أقسام: الاسم والخصائص والدوال.', 'm2-l1'],
    ['Padding', 'فراغات يضيفها المترجم بين الحقول لمحاذاتها في الذاكرة.', 'm2-l1'],
    ['Access modifier', 'public / private / protected: تحدد من يصل للأعضاء.', 'm2-l1'],
    ['Constructor', 'دالة خاصة تُنفَّذ عند إنشاء الكائن لتهيئته.', ''],
    ['Destructor', 'دالة تُنفَّذ عند هدم الكائن لتحرير الموارد.', ''],
    ['RAII', 'ربط عمر المورد بعمر الكائن، فيُحرَّر تلقائيًا.', ''],
    ['Virtual function', 'دالة تُربط ديناميكيًا بحسب النوع الحقيقي وقت التشغيل.', ''],
    ['Smart pointer', 'كائن يدير ملكية مورد ديناميكي تلقائيًا (unique_ptr, shared_ptr).', '']
  ];
  const list = $('#gl-list');
  function render(q) {
    q = (q || '').toLowerCase().trim();
    const r = G.filter(g => !q || g[0].toLowerCase().indexOf(q) >= 0 || g[1].indexOf(q) >= 0).sort((a, b) => a[0].localeCompare(b[0]));
    list.innerHTML = r.length ? r.map(g => '<div class="gl"><h3>' + esc(g[0]) + '</h3><p>' + esc(g[1]) + '</p>' +
      (g[2] && NGCourse.hasContent(g[2]) ? '<small><a href="learn.html?l=' + g[2] + '">الدرس المرتبط: ' + esc(NGCourse.byId[g[2]].title) + '</a></small>' : '<small>سيُشرح في الوحدة المخصصة له</small>') + '</div>').join('') : '<div class="empty">لا نتائج.</div>';
  }
  $('#gl-q').addEventListener('input', e => render(e.target.value));
  render('');
})();
