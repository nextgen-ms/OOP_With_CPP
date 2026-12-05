/* رسومات الدروس 3–5 من الوحدة 2 — تُسجَّل عبر الطابور وتُنفَّذ بعد تحميل diagrams.js */
(window.NG_DG = window.NG_DG || []).push(['m2a-stack-heap', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(150, 20, 'Stack (automatic)', { s: 13, b: 1, c: '#9fe0ff' });
  s += D.text(470, 20, 'Heap (dynamic)', { s: 13, b: 1, c: '#ffc86b' });
  s += D.part('stack', D.rect(20, 34, 260, 240, 'sky', { fill: '#08203f', r: 14 }));
  s += D.part('local', D.rect(40, 52, 220, 78, 'blue') + D.text(150, 74, 'Point p;  (object)', { s: 12.5, b: 1 }) + D.text(150, 100, 'x = 3   y = 4', { s: 12, c: '#bcd6ff' }) + D.text(150, 120, 'dies at end of scope', { s: 10.5, c: '#8fa5d8' }));
  s += D.part('ptr', D.rect(40, 150, 220, 90, 'orange') + D.text(150, 172, 'Point* q;  (pointer)', { s: 12.5, b: 1, c: '#ffe0b3' }) + D.text(150, 198, 'q = 0x5581…a0', { s: 12, c: '#ffd699' }) + D.text(150, 224, 'the pointer itself is on the stack', { s: 10, c: '#e0b070' }));
  s += D.part('heap', D.rect(350, 34, 260, 240, 'orange', { fill: '#2a1a06', r: 14 }));
  s += D.part('hobj', D.rect(380, 90, 200, 90, 'green') + D.text(480, 114, 'Point  (new Point)', { s: 12.5, b: 1, c: '#c8f7e6' }) + D.text(480, 142, 'x = 10   y = 20', { s: 12, c: '#bfeedd' }) + D.text(480, 166, 'lives until delete', { s: 10.5, c: '#8fe0c0' }));
  s += D.path('M260 195 C310 195 320 135 380 135', { c: '#ff9a1f', m: 'dgArrO', w: 2.4 });
  s += D.text(320, 292, 'new → allocates on the heap · delete → releases it · unique_ptr does that for you', { s: 11, c: '#8fa5d8' });
  return {
    svg: D.wrap(640, 306, s, 'الفرق بين الكائن على الـ stack والكائن على الـ heap'),
    parts: {
      stack: 'الـ stack مكان سريع ومنظم: كل متغير محلي يُحجز عند تعريفه ويُحرَّر تلقائيًا عند نهاية النطاق (scope).',
      local: 'كائن عادي (automatic storage): يُنشأ عند تعريفه ويُهدَم عند خروج البرنامج من الـ scope الذي عُرِّف فيه.',
      ptr: 'المؤشر نفسه متغير عادي على الـ stack، لكنه يخزن عنوان كائن آخر.',
      heap: 'الـ heap مساحة للكائنات التي نريد التحكم في عمرها يدويًا (dynamic storage).',
      hobj: 'الكائن المنشأ بـ new يبقى حيًا حتى تستدعي delete عليه (أو يديره smart pointer)، حتى لو خرجنا من الدالة.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m2a-member-layout', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(160, 20, 'class A { char c; int i; char d; }', { s: 12, b: 1, c: '#ffc86b' });
  s += D.text(480, 20, 'class B { int i; char c; char d; }', { s: 12, b: 1, c: '#9fe0ff' });
  const cell = (x, y, w, lbl, c) => D.part(c === 'pad' ? 'pad' : 'fld', '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="46" fill="' + (c === 'pad' ? '#2b1020' : '#0f2766') + '" stroke="' + (c === 'pad' ? '#ff5d6c' : '#2f6bff') + '" stroke-width="1.5"' + (c === 'pad' ? ' stroke-dasharray="4 4"' : '') + '/>' + D.text(x + w / 2, y + 28, lbl, { s: 11.5, c: c === 'pad' ? '#ff9aa6' : '#e6efff' }));
  /* A: 12 bytes — c(1) pad(3) i(4) d(1) pad(3) */
  const u = 22;
  let x = 10;
  [['c', 1, 'f'], ['pad', 3, 'pad'], ['i', 4, 'f'], ['d', 1, 'f'], ['pad', 3, 'pad']].forEach(b => { s += cell(x, 60, b[1] * u, b[0], b[2]); x += b[1] * u; });
  s += D.text(10 + 6 * u, 130, '12 bytes', { s: 13, b: 1, c: '#ffc86b' });
  /* B: 8 bytes — i(4) c(1) d(1) pad(2) */
  x = 330;
  [['i', 4, 'f'], ['c', 1, 'f'], ['d', 1, 'f'], ['pad', 2, 'pad']].forEach(b => { s += cell(x, 60, b[1] * u, b[0], b[2]); x += b[1] * u; });
  s += D.text(330 + 4 * u, 130, '8 bytes', { s: 13, b: 1, c: '#9fe0ff' });
  s += D.text(10, 160, 'byte offsets:', { a: 'start', s: 10.5, c: '#7f93c4' });
  [0, 4, 8, 12].forEach(o => { s += D.text(10 + o * u, 178, String(o), { s: 10.5, c: '#7f93c4' }); });
  [0, 4, 6, 8].forEach(o => { s += D.text(330 + o * u, 178, String(o), { s: 10.5, c: '#7f93c4' }); });
  s += D.text(320, 215, 'Same fields · different order · different size', { s: 12, c: '#8fa5d8' });
  s += D.text(320, 238, 'dashed red = padding inserted by the compiler (typical 4-byte int)', { s: 10.5, c: '#ff8f9b' });
  return {
    svg: D.wrap(640, 256, s, 'أثر ترتيب الأعضاء على حجم الكائن'),
    parts: {
      fld: 'حقل بيانات حقيقي. الـ int عادة يحتاج أن يبدأ عند عنوان مضاعف للرقم 4 (محاذاة alignment).',
      pad: 'Padding: فراغ يضيفه المترجم لمحاذاة الحقل التالي. لا يحمل بيانات لكنه يُحسب ضمن حجم الكائن.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m2a-method-call', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.part('caller', D.rect(10, 20, 150, 60, 'green') + D.text(85, 46, 'main()', { s: 13, b: 1, c: '#c8f7e6' }) + D.text(85, 66, 'acc.deposit(50)', { s: 11, c: '#8fe0c0' }));
  s += D.part('hidden', D.rect(210, 14, 220, 72, 'orange') + D.text(320, 38, 'compiler rewrites to', { s: 10.5, c: '#e0b070' }) + D.text(320, 62, 'Account::deposit(&acc, 50)', { s: 12, b: 1, c: '#ffe0b3' }));
  s += D.part('func', D.rect(480, 20, 150, 60, 'blue') + D.text(555, 46, 'deposit(this, x)', { s: 12.5, b: 1 }) + D.text(555, 66, 'one copy of code', { s: 10.5, c: '#bcd6ff' }));
  s += D.line(160, 50, 210, 50, { m: 'dgArr' }) + D.line(430, 50, 480, 50, { m: 'dgArr' });
  s += D.part('obj1', D.rect(40, 150, 220, 70, 'sky') + D.text(150, 176, 'acc1', { s: 13, b: 1, c: '#fff' }) + D.text(150, 200, 'balance = 100', { s: 12, c: '#bfe6ff' }));
  s += D.part('obj2', D.rect(380, 150, 220, 70, 'sky') + D.text(490, 176, 'acc2', { s: 13, b: 1, c: '#fff' }) + D.text(490, 200, 'balance = 900', { s: 12, c: '#bfe6ff' }));
  s += D.path('M555 80 C555 120 200 110 150 150', { c: '#ff9a1f', m: 'dgArrO', dash: 1 });
  s += D.path('M555 80 C570 120 520 120 490 150', { c: '#ff9a1f', m: 'dgArrO', dash: 1 });
  s += D.text(320, 250, 'this points to the object the call was made on', { s: 11.5, c: '#ffc86b' });
  return {
    svg: D.wrap(640, 266, s, 'كيف تعرف الدالة العضو على أي كائن تعمل'),
    parts: {
      caller: 'نكتب acc.deposit(50): الكائن acc هو «صاحب الاستدعاء».',
      hidden: 'المترجم يحوّل الاستدعاء إلى دالة عادية يُمرَّر لها عنوان الكائن كمعامل أول مخفي.',
      func: 'يوجد نسخة واحدة من كود الدالة. المعامل المخفي this يخبرها أي كائن تعدّل.',
      obj1: 'نفس الدالة عند استدعائها على acc1 تعدّل بيانات acc1 فقط.',
      obj2: 'وعند استدعائها على acc2 تعدّل بيانات acc2 فقط.'
    }
  };
}]);
