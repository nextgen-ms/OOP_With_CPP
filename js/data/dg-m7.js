/* رسومات الوحدة 7 (a): تعدد الأشكال */
(window.NG_DG = window.NG_DG || []).push(['m7a-dispatch', function () {
  const D = NGDiagrams;
  let s = '';
  function box(x, y, w, h, t, st, sub) { return D.rect(x, y, w, h, st, { r: 10 }) + D.text(x + w / 2, y + 24, t, { s: 12.5, b: 1, c: '#fff' }) + (sub ? D.text(x + w / 2, y + 44, sub, { s: 11, c: '#d6e4ff' }) : ''); }
  s += D.part('ptr', box(20, 70, 150, 56, 'Shape* p', 'sky', 'base pointer'));
  s += D.part('obj', box(250, 20, 170, 56, 'Circle object', 'blue', 'vptr'));
  s += D.part('obj2', box(250, 110, 170, 56, 'Square object', 'blue', 'vptr'));
  s += D.path('M172 90 L246 52', { c: '#27b4ff', m: 'dgArrO' });
  s += D.part('tbl', box(470, 20, 150, 56, 'vtable Circle', 'orange', 'area -> Circle::area'));
  s += D.part('tbl2', box(470, 110, 150, 56, 'vtable Square', 'orange', 'area -> Square::area'));
  s += D.path('M422 48 L466 48', { c: '#ff9a1f', m: 'dgArrO' });
  s += D.path('M422 138 L466 138', { c: '#ff9a1f', m: 'dgArrO' });
  s += D.text(320, 196, 'p->area() follows the real object\'s vptr at run time', { s: 11, b: 1, c: '#ffc86b' });
  return {
    svg: D.wrap(640, 212, s, 'النداء عبر مؤشر الأساس يتبع vptr الكائن الحقيقي إلى جدول دوال نوعه.'),
    parts: {
      ptr: 'مؤشر من نوع الأساس يمكن أن يشير لأي مشتق.',
      obj: 'كل كائن لصنف فيه دوال افتراضية يحمل مؤشرًا خفيًا (vptr) إلى جدول صنفه.',
      obj2: 'كائن آخر من نوع مختلف يشير إلى جدول مختلف.',
      tbl: 'جدول الدوال الافتراضية (vtable) يحوي عناوين التنفيذات الخاصة بصنف Circle.',
      tbl2: 'جدول Square يحوي تنفيذاته هو.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m7a-binding', function () {
  const D = NGDiagrams;
  let s = '';
  function box(x, y, w, t, st) { return D.rect(x, y, w, 44, st, { r: 8 }) + D.text(x + w / 2, y + 27, t, { s: 12, b: 1, c: '#fff' }); }
  s += D.text(160, 16, 'Static binding', { s: 12, b: 1, c: '#8fd8ff' }) + D.text(480, 16, 'Dynamic binding', { s: 12, b: 1, c: '#ffc86b' });
  s += D.part('s1', box(40, 34, 240, 'decided by the pointer type', 'blue'));
  s += D.part('s2', box(40, 96, 240, 'resolved at compile time', 'blue'));
  s += D.part('d1', box(360, 34, 240, 'decided by the real object', 'orange'));
  s += D.part('d2', box(360, 96, 240, 'resolved at run time (virtual)', 'orange'));
  s += D.text(320, 176, 'virtual turns static binding into dynamic binding', { s: 11, b: 1, c: '#ffc86b' });
  return {
    svg: D.wrap(640, 192, s, 'الربط الساكن يُحسم وقت الترجمة، والديناميكي وقت التشغيل.'),
    parts: {
      s1: 'بلا virtual يعتمد الاستدعاء على نوع المؤشر أو المرجع.',
      s2: 'المترجم يحدد الدالة المنفذة قبل تشغيل البرنامج.',
      d1: 'مع virtual يعتمد الاستدعاء على نوع الكائن الحقيقي.',
      d2: 'البرنامج يبحث في جدول الدوال وقت التشغيل.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m7a-slicing', function () {
  const D = NGDiagrams;
  let s = '';
  function box(x, y, w, h, t, st, sub) { return D.rect(x, y, w, h, st, { r: 10 }) + D.text(x + w / 2, y + 22, t, { s: 12, b: 1, c: '#fff' }) + (sub ? D.text(x + w / 2, y + 42, sub, { s: 11, c: '#d6e4ff' }) : ''); }
  s += D.part('full', D.rect(30, 30, 230, 100, 'blue', { r: 10 }) + D.text(145, 52, 'Derived object', { s: 12.5, b: 1, c: '#fff' }) + D.rect(46, 66, 198, 26, 'orange', { r: 6 }) + D.text(145, 84, 'Base part', { s: 11.5, b: 1, c: '#fff' }) + D.rect(46, 98, 198, 24, 'sky', { r: 6 }) + D.text(145, 115, 'Derived extras', { s: 11.5, b: 1, c: '#fff' }));
  s += D.path('M262 80 L378 80', { c: '#ff9a1f', m: 'dgArrO' });
  s += D.text(320, 70, 'Base b = d;', { s: 11, b: 1, c: '#ffc86b' });
  s += D.part('sliced', D.rect(382, 54, 230, 52, 'orange', { r: 10 }) + D.text(497, 78, 'Base object only', { s: 12.5, b: 1, c: '#fff' }) + D.text(497, 96, 'extras lost', { s: 11, c: '#ffe0b3' }));
  s += D.text(320, 164, 'copy by value keeps only the Base part', { s: 11, b: 1, c: '#ffc86b' });
  return {
    svg: D.wrap(640, 180, s, 'النسخ بالقيمة إلى الأساس يقطع جزء المشتق.'),
    parts: {
      full: 'الكائن المشتق يحتوي جزء الأساس وإضافاته.',
      sliced: 'النسخ بالقيمة ينسخ جزء الأساس فقط ويُفقد الباقي، ويضيع السلوك الافتراضي.'
    }
  };
}]);

