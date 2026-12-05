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

;
/* رسومات إضافية للوحدة 2 (b): دروس الوصول لأعضاء الـ class والـ public والـ private */

/* ---- m2-l6: العامل . مقابل العامل -> ---- */
(window.NG_DG = window.NG_DG || []).push(['m2b-dot-arrow', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.part('obj', D.rect(40, 40, 200, 120, 'orange') + D.text(140, 64, 's : Student', { s: 14, b: 1, c: '#fff' }) +
    '<line x1="40" y1="74" x2="240" y2="74" stroke="#ff9a1f" stroke-opacity=".6"/>' +
    D.text(56, 102, 'id   = 101', { a: 'start', s: 13, c: '#bcd6ff' }) + D.text(56, 126, 'name = "Sara"', { a: 'start', s: 13, c: '#bcd6ff' }) +
    D.text(140, 150, '0x1000', { s: 10.5, c: '#e0b070' }));
  s += D.part('ptr', D.rect(40, 230, 120, 56, 'sky') + D.text(100, 254, 'p', { s: 15, b: 1, c: '#fff' }) + D.text(100, 274, '= 0x1000', { s: 11.5, c: '#bfe6ff' }));
  s += D.part('ref', D.rect(190, 230, 100, 56, 'green') + D.text(240, 254, 'r', { s: 15, b: 1, c: '#fff' }) + D.text(240, 274, 'alias of s', { s: 11, c: '#8fe0c0' }));
  s += D.path('M100 230 C100 200 120 190 130 162', { m: 'dgArr' });
  s += D.path('M240 230 C250 200 220 190 200 162', { c: '#2fd09a', m: 'dgArr', dash: 1 });
  s += D.part('dot', D.rect(340, 40, 280, 58, 'blue') + D.text(480, 64, 'object / reference', { s: 12, c: '#9fb4e6' }) + D.text(480, 86, 's.name     r.name', { s: 14, b: 1, c: '#fff' }));
  s += D.part('arrow', D.rect(340, 118, 280, 58, 'sky') + D.text(480, 142, 'pointer', { s: 12, c: '#9fb4e6' }) + D.text(480, 164, 'p->name', { s: 14, b: 1, c: '#fff' }));
  s += D.part('deref', D.rect(340, 196, 280, 58, 'orange') + D.text(480, 220, 'same thing, written the long way', { s: 11.5, c: '#e0b070' }) + D.text(480, 242, '(*p).name', { s: 14, b: 1, c: '#ffe0b3' }));
  s += D.text(480, 282, 'p->name  ≡  (*p).name', { s: 12.5, c: '#ffc86b' });
  return {
    svg: D.wrap(640, 300, s, 'الفرق بين العامل النقطة والسهم'),
    parts: {
      obj: 'الـ Object نفسه في الذاكرة (هنا عنوانه 0x1000). كل الوصول الصحيح ينتهي عنده.',
      ptr: 'المؤشر p يخزن عنوان الـ Object ولا يحمل بياناته. يجب أن يشير إلى كائن حي قبل أن نستخدمه.',
      ref: 'المرجع r اسم بديل لنفس الـ Object، ولذلك نستعمل معه النقطة تمامًا كالكائن.',
      dot: 'العامل النقطة . يُستخدم مع الكائن أو المرجع مباشرة.',
      arrow: 'العامل السهم -> يُستخدم مع المؤشر: يتبع العنوان ثم يصل للعضو.',
      deref: 'p->name هو اختصار لـ (*p).name: فك المؤشر أولًا ثم النقطة. الأقواس ضرورية لأن النقطة أعلى أولوية من *.'
    }
  };
}]);

/* ---- m2-l7: واجهة public ---- */
(window.NG_DG = window.NG_DG || []).push(['m2b-public-iface', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.part('client', D.rect(10, 90, 120, 120, 'green') + D.text(70, 134, 'Client', { s: 14, b: 1, c: '#fff' }) + D.text(70, 156, 'main()', { s: 12, c: '#8fe0c0' }) + D.text(70, 178, 'other classes', { s: 10.5, c: '#8fe0c0' }));
  s += D.part('class', D.rect(200, 20, 410, 260, 'blue', { fill: '#0b1a47', r: 18 }) + D.text(405, 46, 'class BankAccount', { s: 14, b: 1, c: '#fff' }));
  s += D.part('public', D.rect(214, 62, 140, 200, 'orange') + D.text(284, 86, 'public', { s: 13, b: 1, c: '#ffe0b3' }) + D.text(284, 104, 'the interface', { s: 10.5, c: '#e0b070' }) +
    D.text(224, 140, 'deposit()', { a: 'start', s: 12.5, c: '#ffd699' }) + D.text(224, 170, 'withdraw()', { a: 'start', s: 12.5, c: '#ffd699' }) + D.text(224, 200, 'getBalance()', { a: 'start', s: 12.5, c: '#ffd699' }) + D.text(224, 230, 'owner()', { a: 'start', s: 12.5, c: '#ffd699' }));
  s += D.part('private', D.rect(412, 62, 186, 200, 'plain', { dash: 1 }) + D.text(505, 86, 'private', { s: 13, b: 1, c: '#c3d2f5' }) + D.text(505, 104, 'the hidden details', { s: 10.5, c: '#8aa0d8' }) +
    D.text(424, 140, 'balance_', { a: 'start', s: 12.5, c: '#9fb4e6' }) + D.text(424, 170, 'history_', { a: 'start', s: 12.5, c: '#9fb4e6' }) + D.text(424, 200, 'validate()', { a: 'start', s: 12.5, c: '#9fb4e6' }));
  s += D.path('M130 150 H214', { c: '#2fd09a', m: 'dgArr', w: 2.4 });
  s += D.path('M354 160 H412', { c: '#ff9a1f', m: 'dgArrO', dash: 1 });
  s += D.text(405, 296, 'clients talk to the interface only; the details can change freely', { s: 11, c: '#8fa5d8' });
  return {
    svg: D.wrap(640, 310, s, 'الواجهة العامة تفصل الـ client عن تفاصيل التنفيذ'),
    parts: {
      client: 'أي كود خارج الـ class. لا يرى إلا ما أعلنه الـ class public.',
      class: 'الـ class يحدد بنفسه ما يظهر وما يختفي.',
      public: 'الواجهة (Interface): قائمة صغيرة ومستقرة من العمليات التي يعد الـ class بها الآخرين. كل عنصر هنا التزام يصعب سحبه لاحقًا.',
      private: 'التفاصيل الداخلية: البيانات والدوال المساعدة. يمكن تغييرها أو حذفها دون كسر أي client.'
    }
  };
}]);

/* ---- m2-l8: جدار private ---- */
(window.NG_DG = window.NG_DG || []).push(['m2b-private-wall', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.part('outside', D.rect(10, 20, 130, 90, 'green') + D.text(75, 52, 'outside code', { s: 12.5, b: 1, c: '#fff' }) + D.text(75, 76, 'acc.balance_ = -5', { s: 10.5, c: '#ffb3bb' }) + D.text(75, 96, 'acc.deposit(50)', { s: 10.5, c: '#8fe0c0' }));
  s += D.part('class', D.rect(220, 10, 400, 290, 'blue', { fill: '#0b1a47', r: 18 }) + D.text(420, 34, 'class Account', { s: 14, b: 1, c: '#fff' }));
  s += D.part('gate', D.rect(232, 56, 130, 60, 'orange') + D.text(297, 82, 'deposit()', { s: 13, b: 1, c: '#ffe0b3' }) + D.text(297, 102, 'checks, then writes', { s: 10, c: '#e0b070' }));
  s += D.part('wall', '<rect x="206" y="130" width="24" height="160" rx="4" fill="#3a1018" stroke="#ff5d6c"/>' + D.text(218, 215, '✗', { s: 18, b: 1, c: '#ff5d6c' }));
  s += D.part('data', D.rect(250, 140, 150, 80, 'plain', { dash: 1 }) + D.text(325, 168, 'private data', { s: 12, c: '#c3d2f5' }) + D.text(325, 196, 'balance_', { s: 14, b: 1, c: '#fff' }));
  s += D.part('helper', D.rect(250, 232, 150, 54, 'plain', { dash: 1 }) + D.text(325, 256, 'private helper', { s: 11, c: '#c3d2f5' }) + D.text(325, 276, 'isValid(x)', { s: 12.5, b: 1, c: '#fff' }));
  s += D.part('peer', D.rect(440, 56, 164, 100, 'sky') + D.text(522, 80, 'other : Account', { s: 12.5, b: 1, c: '#fff' }) + D.text(522, 106, 'balance_ = 900', { s: 12, c: '#bfe6ff' }) + D.text(522, 138, 'visible to Account code', { s: 9.5, c: '#8dd6ff' }));
  s += D.path('M140 90 H206', { c: '#ff5d6c', dash: 1 }) + D.text(168, 82, '✗', { s: 14, b: 1, c: '#ff5d6c' });
  s += D.path('M140 66 C180 40 200 80 232 82', { c: '#2fd09a', m: 'dgArr', w: 2.2 });
  s += D.path('M297 116 V140', { c: '#ff9a1f', m: 'dgArrO' });
  s += D.path('M362 86 C400 86 420 100 440 100', { c: '#27b4ff', m: 'dgArr', dash: 1 });
  return {
    svg: D.wrap(640, 316, s, 'private: جدار يمنع الخارج، ويسمح لكود الـ class نفسه'),
    parts: {
      outside: 'كود خارجي لا ينتمي للـ class: يستطيع استدعاء الدوال public فقط.',
      class: 'حدود الـ class. كل ما بداخله يستطيع رؤية كل أعضاء الـ class حتى private.',
      wall: 'مستوى private: يرفض المترجم أي وصول من الخارج بخطأ ترجمة (compile error) قبل تشغيل البرنامج.',
      gate: 'الدالة public هي البوابة: تتحقق من صحة العملية ثم تغيّر الحالة الخاصة.',
      data: 'البيانات الخاصة لا يعدّلها إلا كود الـ class، فيتحكم في صحتها.',
      helper: 'دالة مساعدة private: تفصيلة داخلية لا تُعرض للعالم.',
      peer: 'private على مستوى الـ class لا الكائن: دالة داخل Account تستطيع قراءة balance_ لكائن Account آخر.'
    }
  };
}]);

;
/* رسومات إضافية للوحدة 2 (c): protected / مصفوفة الوصول / كائنات متعددة في الذاكرة */

/* ---------- m2c-protected-flow : من يصل إلى ماذا (public / protected / private) ---------- */
(window.NG_DG = window.NG_DG || []).push(['m2c-protected-flow', function () {
  const D = NGDiagrams;
  let s = '';
  /* Base class */
  s += D.part('base',
    D.rect(190, 10, 260, 150, 'blue') +
    D.text(320, 34, 'Account', { s: 16, b: 1, c: '#fff' }) +
    '<line x1="190" y1="44" x2="450" y2="44" stroke="#2f6bff" stroke-opacity=".6"/>');
  s += D.part('pub', D.rect(204, 54, 232, 30, 'green', { r: 8 }) + D.text(220, 74, '+ deposit()', { a: 'start', s: 13, c: '#c8f7e6' }) + D.text(424, 74, 'public', { a: 'end', s: 10.5, c: '#8fe0c0' }));
  s += D.part('prot', D.rect(204, 90, 232, 30, 'orange', { r: 8 }) + D.text(220, 110, '# balance', { a: 'start', s: 13, c: '#ffe0b3' }) + D.text(424, 110, 'protected', { a: 'end', s: 10.5, c: '#e0b070' }));
  s += D.part('priv', D.rect(204, 126, 232, 28, 'red', { r: 8 }) + D.text(220, 145, '- pin', { a: 'start', s: 13, c: '#ffd0d5' }) + D.text(424, 145, 'private', { a: 'end', s: 10.5, c: '#ff9aa3' }));
  /* Derived class */
  s += D.part('derived', D.rect(190, 270, 260, 64, 'sky') + D.text(320, 296, 'SavingsAccount', { s: 15, b: 1, c: '#fff' }) + D.text(320, 317, ': public Account', { s: 11.5, c: '#bfe6ff' }));
  s += D.path('M320 270 V164', { c: '#27b4ff', m: 'dgTri' });
  /* derived -> protected (allowed) */
  s += D.path('M190 290 H160 V105 H200', { c: '#2fd09a', m: 'dgArr', w: 2.2 });
  s += D.text(150, 200, 'allowed', { a: 'end', s: 11, c: '#8fe0c0' });
  /* derived -> private (blocked) */
  s += D.path('M190 318 H110 V140 H200', { c: '#ff5d6c', dash: 1, w: 2 });
  s += D.text(100, 230, 'blocked', { a: 'end', s: 11, c: '#ff8f9b' });
  s += D.text(100, 245, 'private', { a: 'end', s: 11, c: '#ff8f9b' });
  /* outside */
  s += D.part('outside', D.rect(520, 60, 100, 58, 'plain') + D.text(570, 86, 'main()', { s: 14, b: 1, c: '#fff' }) + D.text(570, 106, 'outside code', { s: 10.5, c: '#9fb4e6' }));
  s += D.path('M520 69 H436', { c: '#2fd09a', m: 'dgArr', w: 2.2 });
  s += D.path('M520 100 H470 V105 H440', { c: '#ff5d6c', dash: 1, w: 2 });
  s += D.text(500, 56, 'ok', { s: 11, c: '#8fe0c0' });
  s += D.text(560, 138, 'blocked', { s: 11, c: '#ff8f9b' });
  s += D.text(320, 356, '+ everyone     # the class and its derived classes     - the class only', { s: 11, c: '#7f93c4' });
  return {
    svg: D.wrap(640, 366, s, 'من يستطيع الوصول إلى أعضاء public وprotected وprivate'),
    parts: {
      base: 'الـ Account هو الـ base class: يحدد ثلاثة مستويات وصول لأعضائه.',
      pub: 'public: يراها الجميع، بما فيهم main() والـ derived classes. هي واجهة الـ class.',
      prot: 'protected: يراها الـ class نفسه والـ classes المشتقة منه فقط. الكود الخارجي (main) لا يراها.',
      priv: 'private: لا يراها إلا الـ class نفسه. حتى الـ derived class لا تصل إليها مباشرة.',
      derived: 'SavingsAccount ترث من Account، فتصل إلى public وprotected عبر كائناتها، لكن ليس إلى private.',
      outside: 'الكود الخارجي يصل إلى public فقط. محاولة الوصول إلى balance تعطي خطأ ترجمة.'
    }
  };
}]);

/* ---------- m2c-access-matrix : مصفوفة الوصول ---------- */
(window.NG_DG = window.NG_DG || []).push(['m2c-access-matrix', function () {
  const D = NGDiagrams;
  const cols = [['cpub', 'public', 'green'], ['cprot', 'protected', 'orange'], ['cpriv', 'private', 'red']];
  const rows = [
    ['rself', 'داخل نفس الـ class', [1, 1, 1]],
    ['rfriend', 'friend', [1, 1, 1]],
    ['rderived', 'derived class', [1, 1, 0]],
    ['routside', 'الكود الخارجي', [1, 0, 0]]
  ];
  const x0 = 20, lw = 190, cw = 140, y0 = 20, rh = 56;
  let s = '';
  s += D.text(x0 + lw / 2, y0 + 30, 'Who is accessing?', { s: 12, c: '#7f93c4' });
  cols.forEach((c, i) => {
    const x = x0 + lw + i * cw;
    s += D.part(c[0], D.rect(x + 4, y0 + 4, cw - 8, 40, c[2], { r: 10 }) + D.text(x + cw / 2, y0 + 30, c[1], { s: 14, b: 1, c: '#fff' }));
  });
  rows.forEach((r, ri) => {
    const y = y0 + 52 + ri * rh;
    s += D.part(r[0], D.rect(x0, y + 4, lw - 8, rh - 8, 'blue', { r: 10 }) + D.text(x0 + (lw - 8) / 2, y + rh / 2 + 6, r[1], { s: 13, b: 1, c: '#fff', ar: 1 }));
    r[2].forEach((ok, ci) => {
      const x = x0 + lw + ci * cw;
      s += D.rect(x + 4, y + 4, cw - 8, rh - 8, ok ? 'green' : 'red', { r: 10, fill: ok ? '#0b3328' : '#3a1018' });
      s += D.text(x + cw / 2, y + rh / 2 + 9, ok ? '✓' : '✗', { s: 26, b: 1, c: ok ? '#2fd09a' : '#ff5d6c' });
    });
  });
  s += D.text(320, y0 + 52 + rows.length * rh + 22, 'friend preview: access granted explicitly by the class itself', { s: 11, c: '#7f93c4' });
  return {
    svg: D.wrap(640, y0 + 52 + rows.length * rh + 40, s, 'مصفوفة الوصول بين المحددات الثلاثة وأنواع الكود المختلفة'),
    parts: {
      cpub: 'public: متاح للجميع دون استثناء.',
      cprot: 'protected: متاح للـ class وfriends والـ derived classes، ممنوع على الكود الخارجي.',
      cpriv: 'private: متاح للـ class نفسه وfriends فقط.',
      rself: 'دوال الـ class نفسه ترى كل أعضائه، وهذا يشمل أعضاء كائن آخر من نفس الـ class.',
      rfriend: 'friend: دالة أو class يمنحه الـ class الوصول صراحة (سنشرحه في الوحدة الخامسة).',
      rderived: 'الـ derived class ترى public وprotected في الـ base، ولا ترى private.',
      routside: 'الكود الخارجي (مثل main) لا يرى إلا public.'
    }
  };
}]);

/* ---------- m2c-objects-array : كائنات متعددة في vector ---------- */
(window.NG_DG = window.NG_DG || []).push(['m2c-objects-array', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(100, 18, 'Stack', { s: 12.5, b: 1, c: '#9fe0ff' });
  s += D.text(440, 18, 'Heap — one contiguous block', { s: 12.5, b: 1, c: '#ffc86b' });
  s += D.part('vec',
    D.rect(20, 30, 170, 120, 'sky') +
    D.text(105, 54, 'vector<Student>', { s: 12.5, b: 1, c: '#fff' }) +
    D.rect(34, 66, 142, 24, 'plain', { r: 6 }) + D.text(105, 83, 'data  = 0x5a10', { s: 11.5, c: '#bcd6ff' }) +
    D.rect(34, 94, 142, 24, 'plain', { r: 6 }) + D.text(105, 111, 'size = 3', { s: 11.5, c: '#bcd6ff' }) +
    D.rect(34, 122, 142, 22, 'plain', { r: 6 }) + D.text(105, 138, 'capacity = 4', { s: 11, c: '#bcd6ff' }));
  const cx = 250, cw = 94;
  const names = [['Sara', '3.8'], ['Omar', '3.2'], ['Lina', '3.9']];
  names.forEach((n, i) => {
    const x = cx + i * cw;
    s += D.part('el' + i, D.rect(x, 40, cw - 6, 82, 'orange') + D.text(x + (cw - 6) / 2, 62, '[' + i + ']', { s: 11, c: '#e0b070' }) + D.text(x + (cw - 6) / 2, 84, n[0], { s: 13, b: 1, c: '#fff' }) + D.text(x + (cw - 6) / 2, 106, 'gpa ' + n[1], { s: 11.5, c: '#bcd6ff' }));
  });
  s += D.part('spare', D.rect(cx + 3 * cw, 40, cw - 6, 82, 'plain', { dash: 1 }) + D.text(cx + 3 * cw + (cw - 6) / 2, 86, 'spare', { s: 12, c: '#7f93c4' }) + D.text(cx + 3 * cw + (cw - 6) / 2, 104, 'capacity', { s: 10.5, c: '#6f84b8' }));
  s += D.path('M176 78 C215 78 215 70 246 74', { c: '#ff9a1f', m: 'dgArrO', dash: 1 });
  /* pointer */
  s += D.part('ptr', D.rect(250, 190, 150, 40, 'green') + D.text(325, 215, 'Student* p = &v[1]', { s: 12, b: 1, c: '#c8f7e6' }));
  s += D.path('M325 190 V126', { c: '#2fd09a', m: 'dgArr', w: 2.2 });
  /* realloc note */
  s += D.part('realloc', D.rect(430, 170, 190, 62, 'red') + D.text(525, 194, 'push_back when full', { s: 11.5, b: 1, c: '#ffd0d5' }) + D.text(525, 214, 'new block → old p dangles', { s: 10.5, c: '#ff9aa3' }));
  s += D.text(320, 262, 'elements sit side by side · each element is an independent object', { s: 11, c: '#7f93c4' });
  return {
    svg: D.wrap(640, 276, s, 'تخزين كائنات متعددة في vector داخل ذاكرة متصلة'),
    parts: {
      vec: 'كائن الـ vector نفسه صغير (مؤشر + size + capacity) ويعيش في الـ stack. البيانات الفعلية في الـ heap.',
      el0: 'العنصر 0: كائن Student كامل بحالته الخاصة.',
      el1: 'العنصر 1: كائن مستقل؛ تعديله لا يغير العنصرين الآخرين.',
      el2: 'العنصر 2: العناصر متجاورة في الذاكرة، مما يجعل المرور عليها سريعًا.',
      spare: 'مساحة محجوزة مسبقًا (capacity) لم تُستخدم بعد، فتجنب إعادة التخصيص مع كل push_back.',
      ptr: 'مؤشر إلى عنصر داخل الـ vector. يظل صالحًا فقط ما دام الـ vector لم يُعد تخصيص ذاكرته.',
      realloc: 'عند امتلاء السعة وإضافة عنصر جديد، ينقل الـ vector كل العناصر إلى كتلة جديدة، فتصبح المؤشرات والمراجع القديمة غير صالحة (dangling).'
    }
  };
}]);

;
/* رسومات إضافية للوحدة 2 (d): النوع مقابل القيمة، آلة الحالات، تخطيط الذاكرة */
(window.NG_DG = window.NG_DG || []).push(['m2d-type-vs-value', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(160, 22, 'Compile time — the type', { s: 13, b: 1, c: '#9fe0ff' });
  s += D.text(480, 22, 'Run time — the objects', { s: 13, b: 1, c: '#ffc86b' });
  s += '<line x1="320" y1="10" x2="320" y2="330" stroke="#2c4180" stroke-dasharray="4 6"/>';
  const c = D.uml(35, 44, 250, 'Point', ['+ x : int', '+ y : int'], [], 'blue', 'type', { stereo: '«class»' });
  s += c.svg;
  s += D.part('sizeof', D.rect(35, c.y + c.h + 18, 250, 40, 'sky') + D.text(160, c.y + c.h + 43, 'sizeof(Point) == 8', { s: 13, b: 1, c: '#d6f1ff' }));
  s += D.text(160, 318, 'one description · no values · no address', { s: 11, c: '#8fa5d8' });
  const objs = [['a : Point', 'x = 1', 'y = 2', 44], ['b : Point', 'x = 7', 'y = 9', 130], ['c : Point', 'x = 0', 'y = 0', 216]];
  objs.forEach((o, i) => {
    s += D.part('o' + (i + 1), D.rect(380, o[3], 200, 76, 'orange') + D.text(480, o[3] + 22, o[0], { s: 13, b: 1, c: '#fff' }) +
      D.text(400, o[3] + 46, o[1], { a: 'start', s: 12.5, c: '#bcd6ff' }) + D.text(400, o[3] + 64, o[2], { a: 'start', s: 12.5, c: '#bcd6ff' }) +
      D.text(560, o[3] + 54, '8 B', { a: 'end', s: 10.5, c: '#e0b070' }));
    s += D.path('M285 ' + (c.y + 60) + ' C330 ' + (c.y + 60) + ' 340 ' + (o[3] + 38) + ' 380 ' + (o[3] + 38), { m: 'dgArr', dash: 1 });
  });
  s += D.text(480, 318, 'each object: own values · own address', { s: 11, c: '#8fa5d8' });
  return {
    svg: D.wrap(640, 336, s, 'النوع (Class) مقابل الكائنات (Objects)'),
    parts: {
      type: 'الـ Class يوجد في الكود المصدري ويفهمه المترجم وقت الترجمة: أسماء الأعضاء وأنواعها وحجمها. لا يحمل قيمًا.',
      sizeof: 'sizeof(Point) معلومة على مستوى النوع: تُحسب وقت الترجمة وتتشابه عند كل الكائنات.',
      o1: 'كائن a: مساحة ذاكرة خاصة وقيم خاصة (x=1, y=2). يُنشأ وقت التشغيل.',
      o2: 'كائن b: من نفس النوع لكن قيمه مختلفة، وهويته (عنوانه) مختلفة.',
      o3: 'كائن c: كل كائن جديد ينسخ البنية من النوع ويضيف قيمه الخاصة.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m2d-order-states', function () {
  const D = NGDiagrams;
  let s = '';
  const st = (x, y, name, c, key, fin) => D.part(key, (fin ? D.rect(x - 5, y - 5, 130, 58, c, { r: 28, sw: 1 }) : '') + D.rect(x, y, 120, 48, c, { r: 24 }) + D.text(x + 60, y + 30, name, { s: 14, b: 1, c: '#fff' }));
  s += '<circle cx="90" cy="38" r="9" fill="#e6efff"/>';
  s += D.line(90, 47, 90, 108, { m: 'dgArr' });
  s += st(30, 110, 'Created', 'blue', 'created');
  s += st(250, 110, 'Paid', 'sky', 'paid');
  s += st(470, 110, 'Shipped', 'green', 'shipped', true);
  s += st(250, 240, 'Cancelled', 'red', 'cancelled', true);
  s += D.line(150, 134, 250, 134, { m: 'dgArr', w: 2.4 }) + D.text(200, 124, 'pay()', { s: 12, b: 1, c: '#ffd699' });
  s += D.line(370, 134, 470, 134, { m: 'dgArr', w: 2.4 }) + D.text(420, 124, 'ship()', { s: 12, b: 1, c: '#ffd699' });
  s += D.line(310, 158, 310, 240, { m: 'dgArrO', c: '#ff9a1f', w: 2.2 }) + D.text(322, 205, 'cancel()', { a: 'start', s: 12, b: 1, c: '#ffd699' });
  s += D.path('M90 158 V264 H250', { m: 'dgArrO', c: '#ff9a1f', w: 2.2 }) + D.text(100, 255, 'cancel()', { a: 'start', s: 12, b: 1, c: '#ffd699' });
  s += D.text(530, 215, 'ship() on Created ✗', { s: 11, c: '#ff8f9b' }) + D.text(530, 232, 'pay() on Shipped ✗', { s: 11, c: '#ff8f9b' });
  s += D.text(530, 249, '→ rejected, state unchanged', { s: 11, c: '#8fa5d8' });
  return {
    svg: D.wrap(640, 310, s, 'مخطط حالات الطلب Order'),
    parts: {
      created: 'Created: الحالة الابتدائية عند إنشاء الطلب. المسموح منها: pay() أو cancel().',
      paid: 'Paid: تم الدفع. المسموح منها: ship() أو cancel().',
      shipped: 'Shipped: حالة نهائية (الإطار المزدوج). لا يُسمح بأي انتقال بعدها.',
      cancelled: 'Cancelled: حالة نهائية. لا رجوع منها لأي حالة.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m2d-padding', function () {
  const D = NGDiagrams;
  let s = '';
  const cell = (x, y, label, c, o) => D.rect(x, y, 40, 40, c, o || { r: 5 }) + D.text(x + 20, y + 25, label, { s: 11, c: '#fff' });
  const X = 80;
  for (let i = 0; i < 12; i++) s += D.text(X + i * 40 + 20, 44, String(i), { s: 10, c: '#7f93c4' });
  s += D.text(320, 22, 'class A { char c; int i; char d; }  →  sizeof(A) = 12', { s: 12.5, b: 1, c: '#fff' });
  s += D.part('c', cell(X, 52, 'c', 'sky'));
  s += D.part('pad', [1, 2, 3].map(i => cell(X + i * 40, 52, 'pad', 'red', { r: 5, dash: 1, fill: '#1c0a10' })).join(''));
  s += D.part('int', [4, 5, 6, 7].map(i => cell(X + i * 40, 52, i === 4 ? 'int i' : '', 'orange')).join(''));
  s += D.part('d', cell(X + 8 * 40, 52, 'd', 'sky'));
  s += D.part('pad', [9, 10, 11].map(i => cell(X + i * 40, 52, 'pad', 'red', { r: 5, dash: 1, fill: '#1c0a10' })).join(''));
  s += D.text(320, 128, 'int must start at an address divisible by 4 → padding after c', { s: 11, c: '#8fa5d8' });
  s += D.text(320, 175, 'class B { int i; char c; char d; }  →  sizeof(B) = 8', { s: 12.5, b: 1, c: '#fff' });
  s += D.part('bint', [0, 1, 2, 3].map(i => cell(X + i * 40, 190, i === 0 ? 'int i' : '', 'orange')).join(''));
  s += D.part('bchars', cell(X + 160, 190, 'c', 'sky') + cell(X + 200, 190, 'd', 'sky'));
  s += D.part('bpad', [6, 7].map(i => cell(X + i * 40, 190, 'pad', 'red', { r: 5, dash: 1, fill: '#1c0a10' })).join(''));
  s += D.text(320, 262, 'same members, better order → 4 bytes less per object', { s: 11, c: '#8fa5d8' });
  s += D.text(320, 290, 'alignof(A) = alignof(B) = 4 · size is a multiple of alignment', { s: 11, c: '#8fa5d8' });
  return {
    svg: D.wrap(640, 306, s, 'الـ padding وتأثير ترتيب الأعضاء على حجم الكائن'),
    parts: {
      c: 'العضو الأول char يشغل بايتًا واحدًا عند الإزاحة 0.',
      pad: 'فراغات يضيفها المترجم (padding) حتى يبدأ العضو التالي عند عنوان مضاعف لمحاذاته، وحتى يصير حجم الكائن مضاعفًا لأكبر محاذاة.',
      int: 'الـ int يحتاج محاذاة 4 بايت، فيبدأ عند الإزاحة 4 لا 1.',
      d: 'عضو char بعد الـ int عند الإزاحة 8، ثم يأتي padding في النهاية ليصبح الحجم 12.',
      bint: 'عند وضع الـ int أولًا يبدأ عند 0 بلا أي padding قبله.',
      bchars: 'الحرفان متجاوران مباشرة بعد الـ int.',
      bpad: 'يبقى padding واحد في النهاية فقط (بايتان) ليصبح الحجم 8 مضاعفًا للمحاذاة 4.'
    }
  };
}]);

;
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

;
/* رسومات إضافية للوحدة 2 (f): struct مقابل class، هيكل المشروع، نظرة UML على التطبيقات الخمسة */

(window.NG_DG = window.NG_DG || []).push(['m2f-struct-class', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(160, 22, 'struct', { s: 15, b: 1, c: '#ffc86b' });
  s += D.text(480, 22, 'class', { s: 15, b: 1, c: '#9fe0ff' });
  s += '<line x1="320" y1="10" x2="320" y2="300" stroke="#2c4180" stroke-dasharray="4 6"/>';
  s += D.part('s-members', D.rect(40, 44, 240, 110, 'orange') + D.text(160, 68, 'members', { s: 12, b: 1, c: '#ffe0b3' }) +
    D.rect(60, 80, 200, 28, 'plain', { r: 8 }) + D.text(160, 99, 'x, y  → public', { s: 12.5, c: '#c3d2f5' }) +
    D.rect(60, 114, 200, 28, 'plain', { r: 8, dash: 1 }) + D.text(160, 133, 'default = public', { s: 11, c: '#ffd699' }));
  s += D.part('c-members', D.rect(360, 44, 240, 110, 'sky') + D.text(480, 68, 'members', { s: 12, b: 1, c: '#d6f1ff' }) +
    D.rect(380, 80, 200, 28, 'plain', { r: 8 }) + D.text(480, 99, 'x, y  → private', { s: 12.5, c: '#c3d2f5' }) +
    D.rect(380, 114, 200, 28, 'plain', { r: 8, dash: 1 }) + D.text(480, 133, 'default = private', { s: 11, c: '#bfe6ff' }));
  s += D.part('s-inh', D.rect(40, 180, 240, 74, 'orange') + D.text(160, 204, 'struct D : B', { s: 13, b: 1, c: '#fff' }) +
    D.text(160, 230, 'inheritance → public', { s: 12, c: '#ffd699' }));
  s += D.part('c-inh', D.rect(360, 180, 240, 74, 'sky') + D.text(480, 204, 'class D : B', { s: 13, b: 1, c: '#fff' }) +
    D.text(480, 230, 'inheritance → private', { s: 12, c: '#bfe6ff' }));
  s += D.part('same', D.rect(150, 268, 340, 28, 'green', { r: 14 }) + D.text(320, 287, 'everything else is identical', { s: 12, b: 1, c: '#c8f7e6' }));
  return {
    svg: D.wrap(640, 306, s, 'الفرق الوحيد بين struct و class في C++: الوصول الافتراضي'),
    parts: {
      's-members': 'في struct أي عضو لا تكتب له محدد وصول يكون public.',
      'c-members': 'في class أي عضو لا تكتب له محدد وصول يكون private.',
      's-inh': 'عند الوراثة بلا كتابة محدد: struct يرث public.',
      'c-inh': 'عند الوراثة بلا كتابة محدد: class يرث private.',
      same: 'الاثنان يدعمان الدوال والـ constructors والوراثة والـ virtual والـ templates بلا أي فرق آخر.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m2f-project-tree', function () {
  const D = NGDiagrams;
  let s = '';
  const dir = (x, y, name) => D.part('dir', D.rect(x, y, 150, 34, 'orange', { r: 9 }) + D.text(x + 75, y + 22, name, { s: 13, b: 1, c: '#ffe0b3' }));
  const file = (x, y, name, k) => D.part(k, D.rect(x, y, 150, 30, k === 'hdr' ? 'blue' : (k === 'src' ? 'sky' : 'green'), { r: 8 }) + D.text(x + 75, y + 20, name, { s: 12, c: '#e6efff' }));
  s += D.part('root', D.rect(250, 8, 150, 36, 'plain') + D.text(325, 31, 'library_app/', { s: 13, b: 1, c: '#fff' }));
  s += dir(20, 90, 'include/library/') + dir(250, 90, 'src/') + dir(480, 90, 'tests/ , build/');
  s += D.path('M325 44 V66 H95 V90', { c: '#46619c' }) + D.path('M325 66 H325 V90', { c: '#46619c' }) + D.path('M325 66 H555 V90', { c: '#46619c' });
  ['Book.h', 'Member.h', 'Loan.h'].forEach((n, i) => { s += file(20, 146 + i * 42, n, 'hdr'); s += D.path('M95 124 V' + (146 + i * 42 - 0), { c: '#46619c', dash: 1 }); });
  ['Book.cpp', 'Member.cpp', 'Loan.cpp', 'main.cpp'].forEach((n, i) => { s += file(250, 146 + i * 42, n, n === 'main.cpp' ? 'main' : 'src'); });
  s += D.part('tests', D.rect(480, 146, 150, 30, 'plain', { r: 8 }) + D.text(555, 166, 'build artifacts', { s: 11.5, c: '#9fb4e6' }));
  s += D.text(95, 290, 'public interface', { s: 10.5, c: '#8fa5d8' }) + D.text(325, 330, 'implementation + entry point', { s: 10.5, c: '#8fa5d8' });
  s += D.path('M170 160 C210 160 210 160 250 160', { c: '#27b4ff', dash: 1, m: 'dgArr' });
  s += D.text(210, 152, '#include', { s: 9.5, c: '#8fa5d8' });
  return {
    svg: D.wrap(650, 345, s, 'هيكل مشروع C++ منظم: headers في include وتنفيذ في src'),
    parts: {
      root: 'جذر المشروع: يضم كل شيء، وعادة يحتوي أيضًا ملف الإعداد (CMakeLists.txt أو Makefile).',
      dir: 'المجلدات تفصل الواجهة (include) عن التنفيذ (src) عن الاختبارات والناتج المبني.',
      hdr: 'Header واحد لكل class: يحتوي تصريح الـ class وواجهته العامة، ويُضمَّن بمسار ثابت مثل #include "library/Book.h".',
      src: 'ملف .cpp مقابل لكل header: يحتوي تعريفات الدوال، ويُترجم مرة واحدة إلى object file.',
      main: 'main.cpp نقطة الدخول: يضمّن الـ headers التي يحتاجها فقط ويجمع الأجزاء.',
      tests: 'الاختبارات والملفات المبنية خارج src حتى لا تختلط بالمصدر.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m2f-five-classes', function () {
  const D = NGDiagrams;
  let s = '';
  const box = (x, y, t, a, m, c, k) => D.uml(x, y, 190, t, a, m, c, k).svg;
  s += box(10, 10, 'Student', ['- id : int', '- name : string', '- gpa : double'], ['+ setGpa(g)', '+ print() const'], 'blue', 'student');
  s += box(225, 10, 'BankAccount', ['- owner : string', '- balance : double'], ['+ deposit(x) : bool', '+ withdraw(x) : bool'], 'sky', 'account');
  s += box(440, 10, 'Product', ['- name : string', '- price : double', '- stock : int'], ['+ sell(n) : bool', '+ restock(n)'], 'orange', 'product');
  s += box(118, 200, 'Employee', ['- name : string', '- baseSalary : double'], ['+ raise(pct) : bool', '+ netSalary() const'], 'green', 'employee');
  s += box(333, 200, 'Rectangle', ['- w : double', '- h : double'], ['+ area() const', '+ scale(f) : bool'], 'plain', 'rect');
  s += D.text(325, 372, 'five independent classes: private state, small public interface', { s: 11.5, c: '#8fa5d8' });
  return {
    svg: D.wrap(650, 385, s, 'مخطط UML للأصناف الخمسة في تطبيقات الوحدة'),
    parts: {
      student: 'Student: الحالة خاصة، والمعدل لا يُقبل إلا بين 0 و4 عبر setGpa.',
      account: 'BankAccount: الرصيد لا يتغير إلا بـ deposit/withdraw بعد التحقق.',
      product: 'Product: المخزون لا ينقص عن صفر ولا يُباع إلا ما هو متاح.',
      employee: 'Employee: الراتب الأساسي موجب، والعلاوة بنسبة محددة منطقيًا.',
      rect: 'Rectangle: الأبعاد دائمًا غير سالبة، وscale يرفض معاملًا غير موجب.'
    }
  };
}]);

;
/* رسومات إضافية (g) — اتبع نمط m2-dg-a.js في التسجيل */

;
/* رسومات إضافية (h) — اتبع نمط m2-dg-a.js في التسجيل */

;
/* رسومات إضافية (i) — اتبع نمط m2-dg-a.js في التسجيل */

;
/* رسومات إضافية (j) — اتبع نمط m2-dg-a.js في التسجيل */

