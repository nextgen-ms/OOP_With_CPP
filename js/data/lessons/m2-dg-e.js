/* رسومات الوحدة 2 (e): this / const — تُسجَّل عبر الطابور وتُنفَّذ بعد تحميل diagrams.js */
(window.NG_DG = window.NG_DG || []).push(['m2e-this-call', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(320, 20, 'How the compiler passes "this"', { s: 13, b: 1, c: '#fff' });
  /* objects */
  s += D.part('a', D.rect(20, 50, 150, 70, 'orange') + D.text(95, 74, 'a : Account', { s: 13, b: 1, c: '#fff' }) + D.text(95, 96, 'balance = 100', { s: 12, c: '#bcd6ff' }) + D.text(95, 113, '@ 0x1000', { s: 10.5, c: '#e0b070' }));
  s += D.part('b', D.rect(20, 170, 150, 70, 'orange') + D.text(95, 194, 'b : Account', { s: 13, b: 1, c: '#fff' }) + D.text(95, 216, 'balance = 500', { s: 12, c: '#bcd6ff' }) + D.text(95, 233, '@ 0x1040', { s: 10.5, c: '#e0b070' }));
  /* source calls */
  s += D.part('src', D.rect(215, 50, 190, 36, 'blue') + D.text(310, 73, 'a.deposit(50);', { s: 13, c: '#cfe0ff' }));
  s += D.part('src', D.rect(215, 170, 190, 36, 'blue') + D.text(310, 193, 'b.deposit(20);', { s: 13, c: '#cfe0ff' }));
  s += D.path('M170 85 H215', { c: '#ff9a1f', m: 'dgArrO' }) + D.path('M170 188 H215', { c: '#ff9a1f', m: 'dgArrO' });
  /* translated */
  s += D.part('tr', D.rect(215, 100, 190, 44, 'sky') + D.text(310, 118, 'deposit(&a, 50)', { s: 12.5, c: '#d6f1ff' }) + D.text(310, 135, 'hidden 1st argument', { s: 10, c: '#8dbfe6' }));
  s += D.part('tr', D.rect(215, 220, 190, 44, 'sky') + D.text(310, 238, 'deposit(&b, 20)', { s: 12.5, c: '#d6f1ff' }) + D.text(310, 255, 'hidden 1st argument', { s: 10, c: '#8dbfe6' }));
  s += D.line(310, 86, 310, 100, { m: 'dgArr' }) + D.line(310, 206, 310, 220, { m: 'dgArr' });
  /* function */
  s += D.part('fn', D.rect(450, 70, 180, 150, 'green') + D.text(540, 96, 'Account::deposit', { s: 12.5, b: 1, c: '#c8f7e6' }) +
    D.text(540, 120, '(Account* const this,', { s: 11, c: '#bfeedd' }) + D.text(540, 137, ' double amount)', { s: 11, c: '#bfeedd' }) +
    D.line(458, 150, 622, 150, { c: '#2fd09a' }) + D.text(540, 175, 'this->balance += amount', { s: 11, c: '#ffd699' }) + D.text(540, 200, 'one copy of the code', { s: 10.5, c: '#8fe0c0' }));
  s += D.path('M405 122 C430 122 430 140 450 140', { c: '#27b4ff', m: 'dgArr' }) + D.path('M405 242 C430 242 430 175 450 175', { c: '#27b4ff', m: 'dgArr' });
  s += D.text(320, 290, 'same function code · different "this" each call', { s: 11.5, c: '#8fa5d8' });
  return {
    svg: D.wrap(650, 305, s, 'كيف يمرر المترجم المؤشر this إلى الدالة'),
    parts: {
      a: 'الكائن a في العنوان الافتراضي 0x1000، وله نسخته الخاصة من balance.',
      b: 'الكائن b كائن آخر في عنوان مختلف، وبياناته مستقلة.',
      src: 'هكذا تكتب أنت الاستدعاء: الكائن ثم نقطة ثم اسم الدالة.',
      tr: 'يحوّل المترجم الاستدعاء إلى استدعاء دالة عادية يأخذ عنوان الكائن كأول معامل مخفي.',
      fn: 'الدالة واحدة في الذاكرة. داخلها this هو المعامل المخفي من النوع Account* const، فكل balance تعني this->balance.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m2e-const-matrix', function () {
  const D = NGDiagrams;
  let s = '';
  const ok = (x, y) => D.rect(x, y, 150, 48, 'green') + D.text(x + 75, y + 30, '✓ allowed', { s: 13, b: 1, c: '#c8f7e6' });
  const no = (x, y) => D.rect(x, y, 150, 48, 'red') + D.text(x + 75, y + 30, '✗ compile error', { s: 12.5, b: 1, c: '#ffd0d5' });
  s += D.text(320, 20, 'Who can call what?', { s: 13, b: 1, c: '#fff' });
  s += D.rect(190, 40, 190, 44, 'sky') + D.text(285, 68, 'get() const', { s: 13, b: 1, c: '#d6f1ff' });
  s += D.rect(400, 40, 190, 44, 'orange') + D.text(495, 68, 'set(int)  (non-const)', { s: 12.5, b: 1, c: '#ffe0b3' });
  s += D.part('nc', D.rect(20, 100, 150, 48, 'blue') + D.text(95, 130, 'Counter c;', { s: 13, b: 1 }));
  s += D.part('cc', D.rect(20, 170, 150, 48, 'plain') + D.text(95, 200, 'const Counter k;', { s: 13, b: 1 }));
  s += D.part('r1', ok(210, 100)) + D.part('r2', ok(420, 100));
  s += D.part('r3', ok(210, 170)) + D.part('r4', no(420, 170));
  s += D.text(320, 250, 'const object → only const member functions', { s: 11.5, c: '#8fa5d8' });
  return {
    svg: D.wrap(640, 266, s, 'جدول يوضح الدوال التي يستطيع كل نوع من الكائنات استدعاءها'),
    parts: {
      nc: 'كائن عادي (غير const): يستطيع استدعاء كل الدوال.',
      cc: 'كائن const: يعد بألا تتغير حالته، فلا يُسمح له إلا بالدوال التي تعد بالمثل.',
      r1: 'الدالة const تُستدعى على أي كائن.',
      r2: 'الدالة غير const تُستدعى على كائن غير const.',
      r3: 'ممتاز: الكائن const يستدعي دالة const لأنها لا تعدل شيئًا.',
      r4: 'خطأ ترجمة: دالة قد تعدل الحالة لا يجوز استدعاؤها على كائن const.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m2e-const-pointers', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(320, 20, 'Reading const next to pointers', { s: 13, b: 1, c: '#fff' });
  const box = (x, y, title, decl, c, k, a, b) => D.part(k,
    D.rect(x, y, 290, 112, c) + D.text(x + 145, y + 24, title, { s: 13, b: 1, c: '#fff' }) + D.text(x + 145, y + 46, decl, { s: 12.5, c: '#ffd699' }) +
    D.line(x + 12, y + 56, x + 278, y + 56, { c: '#46619c', w: 1 }) +
    D.text(x + 145, y + 78, a, { s: 11.5, c: '#bcd6ff' }) + D.text(x + 145, y + 98, b, { s: 11.5, c: '#bcd6ff' }));
  s += box(20, 36, 'const T*', 'const int* p', 'sky', 'p1', '*p = 1   ✗ (value locked)', 'p = &x   ✓ (can repoint)');
  s += box(330, 36, 'T* const', 'int* const p', 'orange', 'p2', '*p = 1   ✓ (value editable)', 'p = &x   ✗ (address locked)');
  s += box(20, 164, 'const T* const', 'const int* const p', 'green', 'p3', '*p = 1   ✗ (value locked)', 'p = &x   ✗ (address locked)');
  s += box(330, 164, 'T*', 'int* p', 'plain', 'p4', '*p = 1   ✓', 'p = &x   ✓');
  s += D.text(320, 296, 'Rule: read the declaration from right to left', { s: 11.5, c: '#8fa5d8' });
  return {
    svg: D.wrap(640, 310, s, 'أنواع المؤشرات مع const'),
    parts: {
      p1: 'const int* p: «مؤشر إلى int ثابت». لا يمكنك تعديل القيمة عبره، لكن يمكنك جعله يشير إلى عنصر آخر.',
      p2: 'int* const p: «مؤشر ثابت إلى int». عنوانه مقفل، لكن القيمة التي يشير إليها قابلة للتعديل.',
      p3: 'const int* const p: لا القيمة ولا العنوان يتغيران.',
      p4: 'int* p: مؤشر عادي، كل شيء قابل للتعديل.'
    }
  };
}]);
