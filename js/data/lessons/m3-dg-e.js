/* رسومات الوحدة 3 (e): ترتيب الإنشاء والهدم، وأعمار الكائنات حسب مدة التخزين */

(window.NG_DG = window.NG_DG || []).push(['m3e-order', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.part('decl', D.rect(190, 8, 260, 58, 'plain', { r: 10 }) +
    D.text(320, 26, 'class Widget {', { s: 11.5, c: '#8fa5d8' }) +
    D.text(320, 42, 'A a_;   B b_;   C c_;', { s: 12.5, b: 1, c: '#ffc86b' }) +
    D.text(320, 58, '};   // declaration order', { s: 11, c: '#8fa5d8' }));
  s += D.text(150, 88, 'construction', { s: 12.5, b: 1, c: '#7ff0c5' });
  s += D.text(490, 88, 'destruction', { s: 12.5, b: 1, c: '#ffc86b' });
  const L = (y, n, txt, sub, kind, key) => D.part(key, D.rect(20, y, 260, 44, kind, { r: 9 }) +
    D.text(44, y + 28, n, { s: 15, b: 1, c: '#fff' }) +
    D.text(168, y + 20, txt, { s: 12, b: 1, c: '#fff' }) + D.text(168, y + 36, sub, { s: 10, c: '#c8f7e6' }));
  const R = (y, n, txt, sub, kind, key) => D.part(key, D.rect(360, y, 260, 44, kind, { r: 9 }) +
    D.text(384, y + 28, n, { s: 15, b: 1, c: '#fff' }) +
    D.text(508, y + 20, txt, { s: 12, b: 1, c: '#fff' }) + D.text(508, y + 36, sub, { s: 10, c: '#ffe0b3' }));
  s += L(98, '1', 'a_  : A()', 'first declared', 'green', 'ca');
  s += L(150, '2', 'b_  : B()', 'second declared', 'green', 'cb');
  s += L(202, '3', 'c_  : C()', 'third declared', 'green', 'cc');
  s += L(254, '4', 'Widget() { ... }', 'constructor body, last', 'blue', 'cbody');
  s += R(98, '1', '~Widget() { ... }', 'destructor body, first', 'blue', 'dbody');
  s += R(150, '2', '~C()  for c_', 'last declared', 'orange', 'dc');
  s += R(202, '3', '~B()  for b_', '', 'orange', 'db');
  s += R(254, '4', '~A()  for a_', 'first declared, last to go', 'orange', 'da');
  s += D.path('M284 276 C318 276 322 120 356 120', { c: '#27b4ff', m: 'dgArr', dash: 1 });
  s += D.part('mirror', D.rect(214, 306, 212, 28, 'plain', { r: 8 }) +
    D.text(320, 325, 'destruction mirrors construction', { s: 11, b: 1, c: '#ffc86b' }));
  return {
    svg: D.wrap(640, 344, s, 'ترتيب إنشاء الأعضاء بحسب ترتيب إعلانها ثم جسم الـ constructor، والهدم بالعكس تمامًا'),
    parts: {
      decl: 'الترتيب الذي كُتبت به الأعضاء داخل الـ class هو المرجع الوحيد. لا يؤثر عليه ترتيب كتابتها في قائمة التهيئة.',
      ca: 'أول عضو معلن يُبنى أولًا، قبل أي عضو آخر وقبل جسم الـ constructor.',
      cb: 'ثم العضو الثاني، وهكذا بالتسلسل نفسه الذي كُتب في الـ class.',
      cc: 'آخر عضو يُبنى قبل أن يبدأ جسم الـ constructor.',
      cbody: 'جسم الـ constructor آخر ما يُنفَّذ، وعنده تكون كل الأعضاء حية وجاهزة للاستعمال.',
      dbody: 'عند الهدم يبدأ جسم الـ destructor أولًا، والأعضاء ما زالت حية فيمكن استعمالها داخله.',
      dc: 'بعد انتهاء الجسم تُهدم الأعضاء بعكس ترتيب الإعلان: آخر عضو معلن أولًا.',
      db: 'ثم الذي قبله.',
      da: 'العضو الأول إعلانًا هو آخر من يُهدم. لذلك ضع في أول الـ class ما يعتمد عليه غيره.',
      mirror: 'قاعدة التذكر: الهدم هو صورة معكوسة للإنشاء. ما بُني أولًا يبقى أطول وما بُني أخيرًا يزول أولًا.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m3e-lifetime', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(40, 16, 'program start', { s: 10.5, c: '#8fa5d8', a: 'start' });
  s += D.text(600, 16, 'program end', { s: 10.5, c: '#8fa5d8', a: 'end' });
  s += D.part('mainspan', D.rect(130, 26, 360, 22, 'plain', { r: 6, dash: 1 }) +
    D.text(310, 42, 'main() runs', { s: 11, c: '#c3d2f5' }));
  const row = (y, label, key) => D.text(20, y + 21, label, { s: 11, b: 1, c: '#fff', a: 'start' });
  const X0 = 150;
  s += D.text(20, 76, 'static / global', { s: 11, b: 1, c: '#fff', a: 'start' });
  s += D.part('stat', D.rect(X0 - 20, 60, 470, 26, 'blue', { r: 6 }) + D.text(X0 + 215, 78, 'built before main, destroyed after main', { s: 10.5, c: '#cfe0ff' }));
  s += D.text(20, 120, 'static local', { s: 11, b: 1, c: '#fff', a: 'start' });
  s += D.part('slocal', D.rect(250, 104, 370 - 20, 26, 'sky', { r: 6 }) + D.text(240, 122, '1st call', { s: 10, c: '#d6f1ff', a: 'end' }) + D.text(435, 122, 'once, until program end', { s: 10.5, c: '#d6f1ff' }));
  s += D.text(20, 164, 'automatic (block)', { s: 11, b: 1, c: '#fff', a: 'start' });
  s += D.part('auto', D.rect(210, 148, 120, 26, 'green', { r: 6 }) + D.text(270, 166, '{ ... }', { s: 11, b: 1, c: '#c8f7e6' }) +
    D.text(200, 166, 'enter', { s: 10, c: '#c8f7e6', a: 'end' }) + D.text(340, 166, 'exit: ~T()', { s: 10, c: '#c8f7e6', a: 'start' }));
  s += D.text(20, 208, 'dynamic (heap)', { s: 11, b: 1, c: '#fff', a: 'start' });
  s += D.part('heap', D.rect(300, 192, 180, 26, 'orange', { r: 6, dash: 1 }) + D.text(290, 210, 'new', { s: 11, b: 1, c: '#ffe0b3', a: 'end' }) +
    D.text(390, 210, 'until delete', { s: 10.5, c: '#ffe0b3' }) + D.text(490, 210, 'delete: ~T()', { s: 10, c: '#ffe0b3', a: 'start' }));
  s += D.text(20, 252, 'thread_local', { s: 11, b: 1, c: '#fff', a: 'start' });
  s += D.part('tls', D.rect(190, 236, 330, 26, 'red', { r: 6 }) + D.text(355, 254, 'one copy per thread, thread start to end', { s: 10.5, c: '#ffd0d5' }));
  s += D.part('rule', D.rect(110, 276, 420, 30, 'plain', { r: 8 }) +
    D.text(320, 296, 'the storage duration decides when the destructor runs', { s: 11, b: 1, c: '#ffc86b' }));
  return {
    svg: D.wrap(640, 316, s, 'مدد التخزين الأربع للكائنات على خط زمني: ساكن، محلي ساكن، تلقائي، ديناميكي، وخاص بالخيط'),
    parts: {
      mainspan: 'الشريط المتقطع هو الوقت الذي تعمل فيه main. بعض الكائنات تبدأ قبله وتنتهي بعده، وبعضها داخله.',
      stat: 'الكائن العام أو الساكن في النطاق: يُنشأ قبل بدء main (في الحالة العادية) ويُهدم بعد انتهائها، بترتيب عكس ترتيب إنشائه.',
      slocal: 'المتغير الساكن داخل دالة يُنشأ عند أول مرور على تعريفه، ولمرة واحدة فقط، ثم يبقى إلى نهاية البرنامج.',
      auto: 'المتغير المحلي العادي: عمره هو النطاق الذي أُعلن فيه. عند القوس الأخير يُنفَّذ destructor.',
      heap: 'كائن new لا ينتهي بانتهاء النطاق. عمره بيد المبرمج وينتهي عند delete، ولو لم يُستدع فلا destructor ولا تحرير.',
      tls: 'المتغير thread_local له نسخة مستقلة لكل خيط، وتنتهي نسخة كل خيط بانتهاء ذلك الخيط. نكتفي بالتعريف هنا.',
      rule: 'اسأل دائمًا: ما مدة تخزين هذا الكائن؟ الجواب يحدد متى يبدأ عمره ومتى يعمل الـ destructor.'
    }
  };
}]);
