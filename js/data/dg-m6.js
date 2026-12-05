/* رسومات الوحدة 6 (a): الوراثة */
(window.NG_DG = window.NG_DG || []).push(['m6a-hierarchy', function () {
  const D = NGDiagrams;
  let s = '';
  function box(x, y, w, h, t, st, sub) { return D.rect(x, y, w, h, st, { r: 10 }) + D.text(x + w / 2, y + 24, t, { s: 13, b: 1, c: '#fff' }) + (sub ? D.text(x + w / 2, y + 46, sub, { s: 11, c: '#d6e4ff' }) : ''); }
  s += D.part('base', box(220, 12, 200, 64, 'Shape  (Base)', 'orange', 'name, area()'));
  [[40, 'Circle', 'radius'], [235, 'Rectangle', 'w, h'], [430, 'Triangle', 'a, b, c']].forEach(function (o, i) {
    s += D.part('d' + i, box(o[0], 150, 170, 64, o[1] + '  (Derived)', 'blue', o[2]));
    s += D.path('M' + (o[0] + 85) + ' 148 L' + (o[0] + 85) + ' 118 L320 118 L320 80', { c: '#27b4ff', m: 'dgArrO' });
  });
  s += D.text(320, 108, 'is-a', { s: 11, b: 1, c: '#8fd8ff' });
  return {
    svg: D.wrap(640, 232, s, 'الأصناف المشتقة ترث من الصنف الأساسي وتضيف عليه.'),
    parts: {
      base: 'الصنف الأساسي يجمع ما تشترك فيه كل الأشكال، فلا يُكتب مرة أخرى في كل صنف.',
      d0: 'Circle هو Shape، يرث الاسم والدالة المشتركة ويضيف نصف القطر.',
      d1: 'Rectangle هو Shape أيضًا ويضيف الطول والعرض.',
      d2: 'Triangle يرث نفس الأساس ويضيف ما يخصه.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m6a-order', function () {
  const D = NGDiagrams;
  let s = '';
  function box(x, y, w, t, st) { return D.rect(x, y, w, 40, st, { r: 8 }) + D.text(x + w / 2, y + 25, t, { s: 12, b: 1, c: '#fff' }); }
  s += D.text(150, 18, 'construction', { s: 12, b: 1, c: '#8fd8ff' }) + D.text(490, 18, 'destruction', { s: 12, b: 1, c: '#ffc86b' });
  s += D.part('c1', box(60, 36, 180, 'Base()', 'orange'));
  s += D.path('M150 78 L150 100', { c: '#27b4ff', m: 'dgArrO' });
  s += D.part('c2', box(60, 102, 180, 'Derived()', 'blue'));
  s += D.part('d1', box(400, 36, 180, '~Derived()', 'blue'));
  s += D.path('M490 78 L490 100', { c: '#ff9a1f', m: 'dgArrO' });
  s += D.part('d2', box(400, 102, 180, '~Base()', 'orange'));
  s += D.text(320, 170, 'Base first when building, Base last when destroying', { s: 11, b: 1, c: '#ffc86b' });
  return {
    svg: D.wrap(640, 190, s, 'الأساس يُبنى أولًا ويُهدم أخيرًا.'),
    parts: {
      c1: 'قبل أن يُبنى الجزء الخاص بالمشتق يجب أن يكون جزء الأساس جاهزًا.',
      c2: 'بعد انتهاء Base() يبدأ Derived().',
      d1: 'الهدم عكس البناء: يُهدم المشتق أولًا.',
      d2: 'ثم يُهدم الأساس بعد أن انتهى المشتق من استعماله.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m6a-diamond', function () {
  const D = NGDiagrams;
  let s = '';
  function box(x, y, w, t, st) { return D.rect(x, y, w, 40, st, { r: 8 }) + D.text(x + w / 2, y + 25, t, { s: 12, b: 1, c: '#fff' }); }
  s += D.part('top', box(230, 10, 180, 'Animal', 'orange'));
  s += D.part('left', box(60, 90, 160, 'Mammal', 'blue') + D.path('M140 90 L140 70 L290 70 L290 52', { c: '#27b4ff', m: 'dgArrO' }));
  s += D.part('right', box(420, 90, 160, 'Winged', 'blue') + D.path('M500 90 L500 70 L350 70 L350 52', { c: '#27b4ff', m: 'dgArrO' }));
  s += D.part('bottom', box(230, 170, 180, 'Bat', 'sky') + D.path('M290 170 L290 150 L140 150 L140 132', { c: '#27b4ff', m: 'dgArrO' }) + D.path('M350 170 L350 150 L500 150 L500 132', { c: '#27b4ff', m: 'dgArrO' }));
  s += D.text(320, 236, 'without virtual: two Animal subobjects inside Bat', { s: 11, b: 1, c: '#ffc86b' });
  return {
    svg: D.wrap(640, 250, s, 'مشكلة الماسة: Bat يرث Animal من طريقين.'),
    parts: {
      top: 'الأساس المشترك Animal.',
      left: 'Mammal يرث Animal.',
      right: 'Winged يرث Animal أيضًا.',
      bottom: 'Bat يرث الاثنين، فيحصل على نسختين من Animal ما لم نستعمل الوراثة الافتراضية.'
    }
  };
}]);

