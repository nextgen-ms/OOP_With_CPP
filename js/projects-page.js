(function () {
  const { $, esc } = NGUI, I = NGIcons.icon, D = NGDiagrams;
  const LV = [
    ['Beginner Projects', 'مبتدئ', 'code', [
      ['Student Class System', 'school', 'Student · Course · Grade', 'Classes & Objects وتهيئة الكائنات.'],
      ['Bank Account', 'bank', 'Account · Transaction', 'حماية الرصيد بـ Encapsulation وقواعد الإيداع والسحب.'],
      ['Rectangle and Circle', 'shapes', 'Rectangle · Circle', 'مقارنة تصميمين مختلفين لحساب المساحة، تمهيدًا للوراثة.'],
      ['Product Management', 'cart', 'Product · Inventory', 'مخزون منتجات وحساب القيم والكميات.']
    ]],
    ['Intermediate Projects', 'متوسط', 'layers', [
      ['Employee Management', 'briefcase', 'Employee · Manager · Payroll', 'الوراثة وإعادة الاستخدام.'],
      ['Library Management', 'book', 'Book · Member · Loan', 'علاقات Association وAggregation.'],
      ['School Management', 'school', 'Person · Student · Teacher', 'هرم وراثة وتصميم علاقات.'],
      ['Vehicle Rental System', 'car', 'Vehicle · Customer · Rental', 'Polymorphism بسيط وحساب تكلفة الإيجار.']
    ]],
    ['Advanced Projects', 'متقدم', 'rocket', [
      ['Banking Management System', 'bank', 'Customer · Account · Transaction', 'تصميم متكامل مع الوراثة والـ Polymorphism.'],
      ['E-Commerce System', 'cart', 'Product · Cart · Order · Payment', 'تصميم قابل للتوسع بطرق دفع متعددة.'],
      ['Hospital Management System', 'heart', 'Patient · Doctor · Appointment', 'علاقات متعددة وإدارة المواعيد.'],
      ['Hotel Management System', 'hotel', 'Room · Booking · Guest', 'تصميم يسهل إضافة أنواع غرف جديدة.']
    ]]
  ];
  let h = '';
  let n = 0;
  LV.forEach((g, gi) => {
    h += '<section class="lvl-sec"><h2><span class="sec-ic">' + I(g[2]) + '</span><span class="en">' + g[0] + '</span> <span class="badge' + (gi === 2 ? ' orange' : '') + '">' + g[1] + '</span></h2><div class="grid c4">' +
      g[3].map((p, i) => { n++; return '<article class="card proj-card reveal" style="padding:0"><div class="proj-art' + (i % 2 ? ' w' : '') + '" style="height:110px"><i data-ic="' + p[1] + '" data-cls="big"></i><span class="badge lv en" style="position:absolute;top:10px;inset-inline-end:10px">#' + n + '</span></div><div class="proj-body"><h3 style="font-size:1rem">' + esc(p[0]) + '</h3><p style="font-size:.9rem">' + p[3] + '</p><div class="classes">' + p[2].split(' · ').map(c => '<span>' + c + '</span>').join('') + '</div></div></article>'; }).join('') + '</div></section>';
  });

  /* UML للمشروع النهائي */
  const person = D.uml(210, 10, 230, 'Person', ['# name : string', '# id : int'], ['+ describe() : void {abstract}'], 'blue', 'person', { stereo: '«abstract»' });
  const member = D.uml(20, 220, 250, 'Member', ['- borrowed : vector<Loan*>'], ['+ borrow(Book&) : bool', '+ giveBack(Book&) : void'], 'sky', 'member');
  const lib = D.uml(380, 220, 250, 'Librarian', ['- employeeNo : int'], ['+ addBook(Book&) : void', '+ describe() : void'], 'sky', 'lib');
  const book = D.uml(20, 400, 250, 'Book', ['- title : string', '- isbn : string', '- available : bool'], ['+ isAvailable() : bool'], 'orange', 'book');
  const loan = D.uml(380, 400, 250, 'Loan', ['- member : Member*', '- book : Book*', '- days : int'], ['+ fee() : double'], 'green', 'loan');
  let svg = person.svg + member.svg + lib.svg + book.svg + loan.svg;
  svg += D.path('M145 220 V190 H325 V' + (person.y + person.h + 2), { m: 'dgTri' }) + D.path('M505 220 V190 H325', {});
  svg += D.path('M145 ' + (member.y + member.h) + ' V400', { c: '#27b4ff', dash: 1 }) + D.text(168, 385, 'uses', { s: 11, c: '#8fa5d8' });
  svg += D.path('M380 460 H270', { c: '#27b4ff', m: 'dgArr' }) + D.text(325, 452, 'refers to', { s: 11, c: '#8fa5d8' });
  svg += D.path('M505 ' + (lib.y + lib.h) + ' V400', { c: '#27b4ff', dash: 1 }) + D.text(530, 385, 'manages', { s: 11, c: '#8fa5d8' });
  const umlSvg = D.wrap(650, 620, svg, 'مخطط UML أولي لنظام مكتبة كمثال على تصميم المشروع النهائي');

  h += '<section class="lvl-sec"><div class="final-proj reveal"><span class="eyebrow">Final Project</span><h2>المشروع النهائي: نظام متكامل بـ OOP</h2>' +
    '<p style="color:var(--muted)">تختار نظامًا (مكتبة، فندق، متجر…) وتبنيه بحيث يحتوي على:</p><ul>' +
    ['Multiple Classes', 'Encapsulation', 'Inheritance', 'Polymorphism', 'Composition', 'Constructors and Destructors', 'Operator Overloading عند الحاجة', 'Proper Class Relationships', 'Clean and Maintainable Code'].map(x => '<li class="en" style="direction:ltr;text-align:start">' + x + '</li>').join('') + '</ul>' +
    '<h3>مراحل العمل</h3><ol class="stages"><li>تحليل المتطلبات واستخراج الكيانات من الوصف.</li><li>رسم <span class="en">UML Class Diagram</span> وتحديد العلاقات ونوع كل علاقة.</li><li>كتابة الـ headers (الواجهات) أولًا.</li><li>تنفيذ الـ classes واحدًا تلو الآخر مع اختبارها منفردة.</li><li>ربط الأجزاء وتطبيق الوراثة والـ polymorphism.</li><li>مراجعة التصميم وتحسينه (Refactoring).</li></ol>' +
    '<h3>مثال على مخطط تصميم أولي (نظام مكتبة)</h3><div class="uml-wrap" data-diagram-wrap>' + umlSvg + '</div>' +
    '<p class="note">هذا مخطط توضيحي لأسلوب التصميم فقط. شرح التنفيذ الكامل خطوة بخطوة يُنشر مع اكتمال وحدات الكورس.</p></div></section>';
  $('#proj-root').innerHTML = h;
  NGUI.hydrateIcons();
  NGUI.initReveal();
})();
