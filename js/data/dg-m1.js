/* رسومات إضافية للوحدة 1 (a) — تُسجَّل عبر الطابور وتُنفَّذ لاحقًا بعد تحميل diagrams.js */
(window.NG_DG = window.NG_DG || []).push(['m1a-same-task', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(320, 22, 'Same task: sum of squares of the even numbers', { s: 13, b: 1, c: '#fff' });
  s += D.part('input', D.rect(14, 110, 96, 70, 'plain') + D.text(62, 138, 'input', { s: 12, c: '#9fb4e6' }) + D.text(62, 160, '1 2 3 4 5 6', { s: 12, b: 1 }));
  s += D.part('imp', D.rect(170, 40, 300, 62, 'orange') + D.text(320, 64, 'Imperative / Procedural', { s: 13, b: 1, c: '#ffe0b3' }) + D.text(320, 88, 'for + if + total += x*x', { s: 12, c: '#ffd699' }));
  s += D.part('fun', D.rect(170, 118, 300, 62, 'sky') + D.text(320, 142, 'Functional', { s: 13, b: 1, c: '#d6f1ff' }) + D.text(320, 166, 'filter(even) → map(square) → sum', { s: 12, c: '#bfe6ff' }));
  s += D.part('oop', D.rect(170, 196, 300, 62, 'blue') + D.text(320, 220, 'Object-Oriented', { s: 13, b: 1, c: '#cfe0ff' }) + D.text(320, 244, 'stats.add(x) ... stats.result()', { s: 12, c: '#bcd6ff' }));
  s += D.part('out', D.rect(530, 110, 96, 70, 'green') + D.text(578, 138, 'result', { s: 12, c: '#8fe0c0' }) + D.text(578, 162, '56', { s: 20, b: 1, c: '#c8f7e6' }));
  [71, 149, 227].forEach(y => { s += D.path('M110 145 C140 145 140 ' + y + ' 170 ' + y, { m: 'dgArr' }); s += D.path('M470 ' + y + ' C500 ' + y + ' 500 145 530 145', { c: '#2fd09a', m: 'dgArr' }); });
  s += D.text(320, 285, 'Different thinking, identical result', { s: 11.5, c: '#8fa5d8' });
  return {
    svg: D.wrap(640, 300, s, 'ثلاث طرق مختلفة لحل نفس المسألة'),
    parts: {
      input: 'نفس المدخلات تُعطى للأساليب الثلاثة: 1 2 3 4 5 6.',
      imp: 'Imperative: نكتب الخطوات بالتفصيل (حلقة وشرط ومتغير يتغير) ونحرّك حالة البرنامج بأنفسنا.',
      fun: 'Functional: نصف التحويلات المتتالية على البيانات (اختر الزوجي، ربّعه، اجمعه) دون تغيير متغيرات مشتركة.',
      oop: 'Object-Oriented: نضع الحالة والعمليات في كائن، ونتعامل معه عبر دواله فقط.',
      out: 'النتيجة واحدة (4 + 16 + 36 = 56) رغم اختلاف طريقة التفكير.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m1a-ripple', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(160, 20, 'Procedural: field added', { s: 13, b: 1, c: '#ffc86b' });
  s += D.text(480, 20, 'OOP: field added', { s: 13, b: 1, c: '#9fe0ff' });
  s += '<line x1="320" y1="10" x2="320" y2="290" stroke="#2c4180" stroke-dasharray="4 6"/>';
  s += D.part('pstruct', D.rect(60, 40, 200, 44, 'red') + D.text(160, 68, 'struct Account + isFrozen', { s: 12.5, b: 1 }));
  const fn = ['deposit()', 'withdraw()', 'transfer()', 'report()', 'interest()'];
  fn.forEach((f, i) => {
    const x = 14 + (i % 3) * 100, y = 130 + Math.floor(i / 3) * 70;
    s += D.part('pfn', D.rect(x, y, 92, 40, 'orange') + D.text(x + 46, y + 25, f, { s: 10.5, c: '#ffd699' }));
    s += D.line(160, 84, x + 46, y, { c: '#ff5d6c', w: 1.4, m: 'dgArr' });
  });
  s += D.text(160, 285, 'every function must be reviewed', { s: 11, c: '#ff8f9b' });
  s += D.part('ocls', D.rect(380, 40, 200, 150, 'blue') + D.text(480, 62, 'class Account', { s: 13, b: 1, c: '#fff' }) +
    D.rect(396, 74, 168, 34, 'red', { r: 8 }) + D.text(480, 96, '- isFrozen : bool (new)', { s: 11.5 }) +
    D.rect(396, 118, 168, 56, 'orange', { r: 8 }) + D.text(480, 140, 'withdraw() ← edit here', { s: 11.5, c: '#ffd699' }) + D.text(480, 160, 'deposit(), transfer() ...', { s: 11, c: '#ffd699' }));
  s += D.part('oout', D.rect(410, 215, 140, 38, 'green') + D.text(480, 239, 'callers unchanged', { s: 12, c: '#c8f7e6' }));
  s += D.line(480, 190, 480, 215, { c: '#2fd09a', m: 'dgArr' });
  s += D.text(480, 285, 'one place changes, interface stays', { s: 11, c: '#8dd6ff' });
  return {
    svg: D.wrap(640, 300, s, 'أثر إضافة حقل جديد في التصميم الإجرائي مقابل الكائني'),
    parts: {
      pstruct: 'إضافة حقل (مثل isFrozen) إلى struct مكشوف تعني أن أي دالة تلمس الحساب قد تحتاج إلى فحصه.',
      pfn: 'كل دالة معرضة للنسيان: دالة واحدة لا تفحص الحقل الجديد = ثغرة (سحب من حساب مجمّد).',
      ocls: 'في الـ class الدوال العامة هي المسار الوحيد لتعديل الحالة، فالقاعدة الجديدة توضع داخلها.',
      oout: 'الكود الخارجي لا يتغير، لأن واجهة الـ class (أسماء الدوال ومعاملاتها) ثابتة.'
    }
  };
}]);

;
/* رسومات إضافية للدرسين m1-l6 و m1-l7 */
(window.NG_DG = window.NG_DG || []).push(['m1b-change-ripple', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(170, 22, 'Procedural', { s: 14, b: 1, c: '#ffc86b' }) + D.text(480, 22, 'Object-Oriented', { s: 14, b: 1, c: '#9fe0ff' });
  s += '<line x1="325" y1="10" x2="325" y2="300" stroke="#2c4180" stroke-dasharray="4 6"/>';
  s += D.part('req', D.rect(95, 38, 150, 34, 'orange') + D.text(170, 60, 'New rule: frozen', { s: 12.5, b: 1, c: '#ffe0b3' }));
  [['withdraw()', 100], ['transfer()', 150], ['applyInterest()', 200], ['printStatement()', 250]].forEach(f => {
    s += D.line(170, 72, 170, 72);
    s += D.part('pfn', D.rect(80, f[1], 180, 34, 'red') + D.text(170, f[1] + 22, f[0], { s: 12.5, c: '#ffd0d5' }));
    s += D.path('M245 55 C300 55 300 ' + (f[1] + 17) + ' 262 ' + (f[1] + 17), { c: '#ff5d6c', m: 'dgArr', w: 1.5 });
  });
  s += D.text(170, 300, '4 places to edit — miss one = bug', { s: 11, c: '#ff8f9b' });
  s += D.part('req', D.rect(405, 38, 150, 34, 'orange') + D.text(480, 60, 'New rule: frozen', { s: 12.5, b: 1, c: '#ffe0b3' }));
  s += D.part('cls', D.rect(380, 110, 200, 120, 'green') + D.text(480, 134, 'class Account', { s: 14, b: 1, c: '#fff' }) +
    '<line x1="380" y1="144" x2="580" y2="144" stroke="#2fd09a" stroke-opacity=".6"/>' +
    D.text(480, 170, '- balance, - frozen', { s: 12, c: '#c8f7e6' }) + D.text(480, 196, '+ withdraw() ✎', { s: 12, c: '#ffe0b3' }) + D.text(480, 216, '+ transfer(), …', { s: 12, c: '#c3d2f5' }));
  s += D.path('M480 72 V110', { c: '#2fd09a', m: 'dgArr' });
  s += D.part('rest', D.rect(380, 250, 200, 34, 'plain') + D.text(480, 272, 'other code: unchanged', { s: 12, c: '#c3d2f5' }));
  s += D.text(480, 300, '1 place to edit', { s: 11, c: '#8fe0c0' });
  return {
    svg: D.wrap(650, 316, s, 'أثر تغيير متطلب في الأسلوب الإجرائي مقابل الكائني'),
    parts: {
      req: 'متطلب جديد: الحساب المجمّد لا يُسحب منه. السؤال: كم مكانًا في الكود سنضطر لتعديله؟',
      pfn: 'في الأسلوب الإجرائي كل دالة تلمس الرصيد تحتاج الفحص بنفسها. نسيان واحدة = ثغرة.',
      cls: 'في OOP كل وصول للرصيد يمر عبر دوال الـ class، فتضع القاعدة داخلها مرة واحدة.',
      rest: 'بقية البرنامج تستمر بنفس الاستدعاءات دون أي تعديل لأن الواجهة لم تتغير.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m1b-nouns-verbs', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.part('sent', D.rect(20, 10, 600, 56, 'blue') + D.text(320, 34, '"A student enrolls in a course taught by a teacher"', { s: 14, b: 1, c: '#fff' }) +
    D.text(320, 55, 'requirement sentence', { s: 10.5, c: '#9fb4e6' }));
  const cols = [
    ['noun', 20, 'Nouns', '→ Classes', 'sky', ['Student', 'Course', 'Teacher']],
    ['attr', 225, 'Details / info', '→ Attributes', 'orange', ['name', 'id', 'code', 'capacity']],
    ['verb', 430, 'Verbs', '→ Methods', 'green', ['enroll()', 'teach()', 'hasSeat()']]
  ];
  cols.forEach(c => {
    s += D.path('M320 66 L' + (c[1] + 95) + ' 110', { c: '#46619c', m: 'dgArr', w: 1.6 });
    s += D.part(c[0], D.rect(c[1], 112, 190, 190, c[4]) + D.text(c[1] + 95, 138, c[2], { s: 14, b: 1, c: '#fff' }) + D.text(c[1] + 95, 158, c[3], { s: 11.5, c: '#ffd699' }));
    c[5].forEach((w, i) => { s += D.rect(c[1] + 25, 176 + i * 30, 140, 24, 'plain', { r: 7 }) + D.text(c[1] + 95, 193 + i * 30, w, { s: 12, c: '#e6efff' }); });
  });
  return {
    svg: D.wrap(640, 320, s, 'استخراج الكائنات من وصف نصي'),
    parts: {
      sent: 'نبدأ دائمًا من وصف المتطلبات بلغة بشرية، ثم نقرؤه جملة جملة.',
      noun: 'الأسماء ذات الحالة والسلوك هي classes مرشحة، لكن ليس كل اسم يستحق class.',
      attr: 'الصفات والمعلومات التي «يعرفها» الكائن تصبح data members.',
      verb: 'الأفعال هي ما «يفعله» الكائن وتصبح member functions، وتُسنَد للكائن الذي يملك البيانات اللازمة.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m1b-student-uml', function () {
  const D = NGDiagrams;
  const st = D.uml(15, 20, 205, 'Student', ['- id : int', '- name : string', '- courses : vector<Enrollment>'], ['+ enroll(Course&) : bool', '+ gpa() : double'], 'sky', 'student');
  const en = D.uml(265, 20, 205, 'Enrollment', ['- course : Course*', '- grade : double', '- credits : int'], ['+ setGrade(double) : void'], 'green', 'enroll');
  const co = D.uml(515, 20, 205, 'Course', ['- code : string', '- capacity : int', '- teacher : Teacher*'], ['+ hasSeat() : bool'], 'orange', 'course');
  const te = D.uml(515, 235, 205, 'Teacher', ['- name : string'], ['+ teach(Course&) : void'], 'blue', 'teacher');
  let s = st.svg + en.svg + co.svg + te.svg;
  s += D.path('M220 95 H265', { c: '#27b4ff', ms: 'dgDiaF' }) + D.text(232, 87, '1', { s: 11, c: '#8fa5d8' }) + D.text(254, 87, '*', { s: 13, c: '#8fa5d8' });
  s += D.path('M470 95 H515', { c: '#27b4ff', m: 'dgArr' }) + D.text(482, 87, '*', { s: 13, c: '#8fa5d8' }) + D.text(505, 87, '1', { s: 11, c: '#8fa5d8' });
  s += D.path('M617 ' + (co.y + co.h) + ' V235', { c: '#27b4ff', m: 'dgArr' }) + D.text(630, 205, '1', { s: 11, c: '#8fa5d8' }) + D.text(630, 228, '*', { s: 13, c: '#8fa5d8' });
  s += D.text(20, 270, 'Student has Enrollments (composition)', { a: 'start', s: 10.5, c: '#7f93c4' }) + D.text(20, 288, 'Enrollment refers to a Course (association)', { a: 'start', s: 10.5, c: '#7f93c4' });
  s += D.text(20, 306, 'Teacher teaches many Courses', { a: 'start', s: 10.5, c: '#7f93c4' });
  return {
    svg: D.wrap(740, 360, s, 'مخطط UML لنظام إدارة الطلاب'),
    parts: {
      student: 'Student يعرف بياناته وقائمة تسجيلاته، ويقدر على التسجيل في مقرر وحساب معدله.',
      enroll: 'Enrollment كيان وسيط يمثل «تسجيل طالب في مقرر» ويحمل ما لا ينتمي لأي من الطرفين وحده: الدرجة وساعات المقرر.',
      course: 'Course يعرف كوده وسعته ومدرسه، ويقرر هل يوجد مقعد.',
      teacher: 'Teacher يدرّس عدة مقررات؛ ولكل مقرر مدرس واحد في هذا التصميم.'
    }
  };
}]);

;
/* رسومات إضافية للوحدة 1 (c) — تُسجَّل عبر الطابور وتُنفَّذ بعد تحميل NGDiagrams */
(window.NG_DG = window.NG_DG || []).push(['m1c-shape-poly', function () {
  const D = NGDiagrams;
  const par = D.uml(190, 10, 260, 'Shape', [], ['+ area() const : double {abstract}', '+ name() const : string'], 'blue', 'shape', { stereo: '«abstract»' });
  const cir = D.uml(20, 250, 270, 'Circle', ['- r : double'], ['+ area() const : double'], 'sky', 'circle');
  const rec = D.uml(350, 250, 270, 'Rectangle', ['- w : double', '- h : double'], ['+ area() const : double'], 'orange', 'rect');
  const py = par.y + par.h;
  let s = par.svg + cir.svg + rec.svg;
  s += D.path('M155 250 V' + (py + 36) + ' H320 V' + (py + 2), { m: 'dgTri' });
  s += D.path('M485 250 V' + (py + 36) + ' H320', {});
  s += D.part('ptr', D.rect(215, 400, 210, 44, 'green') + D.text(320, 427, 'Shape* p / Shape& r', { s: 13, b: 1, c: '#c8f7e6' }));
  s += D.path('M320 400 C320 380 200 380 170 ' + (250 + cir.h + 4), { c: '#2fd09a', dash: 1 });
  s += D.path('M320 400 C320 380 440 380 470 ' + (250 + rec.h + 4), { c: '#2fd09a', dash: 1 });
  return {
    svg: D.wrap(640, 460, s, 'مخطط وراثة: Shape يرثه Circle وRectangle ويُستخدم عبر مؤشر للأب'),
    parts: {
      shape: 'Shape يعرّف «العقد»: كل شكل يستطيع حساب مساحته. الدالة area مجردة (pure virtual) فلا يوجد Shape عام يمكن إنشاؤه.',
      circle: 'Circle يرث من Shape وينفّذ area بقانون الدائرة. هذه علاقة «Circle هو Shape» (is-a).',
      rect: 'Rectangle يرث أيضًا وينفّذ area بقانون المستطيل. نفس الاستدعاء، سلوك مختلف.',
      ptr: 'الكود المستخدم يتعامل مع Shape فقط. عند استدعاء p->area() يختار البرنامج وقت التشغيل دالة النوع الحقيقي (Polymorphism).'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m1c-lifecycle', function () {
  const D = NGDiagrams;
  const steps = [
    ['Declare', 'class', 'blue', 'تعريف الـ class: وصف فقط ولا كائن بعد.', 'class Tracker { … };'],
    ['Construct', 'ctor', 'orange', 'عند تعريف المتغير يُحجز مكانه وتُنفَّذ دالة البناء لتهيئة الحالة.', 'Tracker t("A");'],
    ['Use', 'use', 'green', 'نستدعي دوال الكائن، وتتغير حالته مع الوقت.', 't.doWork();'],
    ['Destroy', 'dtor', 'red', 'عند نهاية النطاق (scope) تُنفَّذ دالة الهدم ثم تُحرَّر الذاكرة.', '} // نهاية الـ scope']
  ];
  let s = '';
  steps.forEach((st, i) => {
    const x = 10 + i * 158;
    s += D.part(st[1], D.rect(x, 40, 140, 70, st[2]) + D.text(x + 70, 70, st[0], { s: 15, b: 1, c: '#fff' }) + D.text(x + 70, 92, '0' + (i + 1), { s: 11, c: '#9fb4e6' }));
    s += D.text(x + 70, 145, st[4], { s: 10.5, c: '#bcd6ff' });
    if (i < 3) s += D.line(x + 140, 75, x + 158, 75, { m: 'dgArr', w: 2.4 });
  });
  s += D.path('M168 170 H640', { c: '#46619c', dash: 1 });
  s += D.text(320, 200, 'Object lifetime: from construction to destruction', { s: 12, c: '#8fa5d8' });
  s += D.path('M168 215 H482', { c: '#ff9a1f', w: 3 });
  s += D.text(325, 240, 'الكائن «حي» هنا فقط', { s: 12, c: '#ffc86b', ar: 1 });
  return {
    svg: D.wrap(640, 260, s, 'دورة حياة الكائن من التعريف حتى الهدم'),
    parts: {
      class: 'الـ class لا يحجز ذاكرة للبيانات؛ هو مجرد وصف يعرفه المترجم.',
      ctor: 'لحظة الميلاد: تُحجز الذاكرة وتعمل دالة البناء، فيبدأ الكائن في حالة صالحة.',
      use: 'حياة الكائن العملية: رسائل (دوال) تغيّر حالته.',
      dtor: 'عند الخروج من النطاق ينفَّذ الهدم تلقائيًا للكائنات المحلية، بترتيب عكسي لترتيب الإنشاء.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m1c-layers', function () {
  const D = NGDiagrams;
  let s = '';
  const layer = (y, h, c, key, title, items) => {
    let g = D.rect(20, y, 600, h, c, { r: 16 }) + D.text(40, y + 26, title, { a: 'start', s: 13, b: 1, c: D.COL[c][2] });
    items.forEach((it, i) => { const w = 540 / items.length - 10, x = 40 + i * (w + 10); g += D.rect(x, y + 40, w, h - 56, 'plain', { r: 10 }) + D.text(x + w / 2, y + 40 + (h - 56) / 2 + 5, it, { s: 12.5, c: '#e6efff' }); });
    return D.part(key, g);
  };
  s += layer(10, 100, 'sky', 'ui', 'Presentation layer — واجهة المستخدم', ['Button', 'TextBox', 'OrderView']);
  s += layer(150, 100, 'orange', 'domain', 'Domain layer — كائنات النظام', ['Customer', 'Cart', 'Order', 'Payment']);
  s += layer(290, 100, 'green', 'data', 'Data layer — التخزين', ['Repository', 'FileStorage', 'Database']);
  s += D.line(320, 112, 320, 148, { m: 'dgArr', w: 2.4 }) + D.line(320, 252, 320, 288, { m: 'dgArr', w: 2.4 });
  s += D.text(350, 135, 'messages', { s: 10.5, c: '#8fa5d8', a: 'start' }) + D.text(350, 275, 'messages', { s: 10.5, c: '#8fa5d8', a: 'start' });
  return {
    svg: D.wrap(640, 410, s, 'طبقات تطبيق حقيقي مبني على الكائنات'),
    parts: {
      ui: 'كائنات الواجهة (أزرار، حقول، شاشات). تعرض البيانات وتستقبل أفعال المستخدم، ولا تحتوي قواعد العمل.',
      domain: 'قلب النظام: كائنات تمثل كيانات المشكلة وتحمل قواعدها (الدفع، السلة، الطلب).',
      data: 'كائنات تتولى الحفظ والاسترجاع، فيمكن تغيير نوع التخزين دون المساس بباقي النظام.'
    }
  };
}]);

