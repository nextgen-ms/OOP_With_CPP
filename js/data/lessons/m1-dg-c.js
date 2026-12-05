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
