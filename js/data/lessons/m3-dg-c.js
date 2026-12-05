/* رسومات الوحدة 3 (c): ملء الوسائط الافتراضية، مواضع استدعاء الـ copy constructor، النسخ السطحي ومؤشر مشترك */

(window.NG_DG = window.NG_DG || []).push(['m3c-default-args', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(320, 18, 'Box(int w = 1, int h = 1, int d = 1)', { s: 13, b: 1, c: '#ffc86b' });
  const row = (y, call, given, key, note) => {
    let g = D.rect(8, y, 150, 36, 'blue', { r: 9 }) + D.text(83, y + 23, call, { s: 12.5, b: 1, c: '#fff' });
    const vals = [['w', 1], ['h', 1], ['d', 1]];
    vals.forEach((v, i) => {
      const x = 214 + i * 104, passed = i < given.length;
      g += D.rect(x, y, 92, 36, passed ? 'green' : 'orange', { r: 9, dash: !passed });
      g += D.text(x + 46, y + 23, passed ? v[0] + ' = ' + given[i] : v[0] + ' = ' + v[1], { s: 12.5, b: 1, c: passed ? '#c8f7e6' : '#ffe0b3' });
    });
    g += D.line(160, y + 18, 212, y + 18, { m: 'dgArr' });
    return D.part(key, g) + D.text(540, y + 23, note, { s: 10.5, c: '#8fa5d8', a: 'start' });
  };
  s += row(34, 'Box a;', [], 'none', 'all filled');
  s += row(80, 'Box b(4);', [4], 'one', 'h, d filled');
  s += row(126, 'Box c(4, 3);', [4, 3], 'two', 'd filled');
  s += row(172, 'Box d(4, 3, 2);', [4, 3, 2], 'all', 'nothing filled');
  s += D.part('skip', D.rect(8, 222, 300, 40, 'red', { r: 10, dash: 1 }) +
    D.text(158, 238, 'Box e(4, , 2);', { s: 12.5, b: 1, c: '#ffd0d5' }) +
    D.text(158, 254, 'no skipping in the middle: syntax error', { s: 10.5, c: '#ffd0d5' }));
  s += D.part('amb', D.rect(328, 222, 304, 40, 'red', { r: 10 }) +
    D.text(480, 238, 'Box() + Box(int = 1, ...)', { s: 12.5, b: 1, c: '#ffd0d5' }) +
    D.text(480, 254, 'Box a; matches both = ambiguous', { s: 10.5, c: '#ffd0d5' }));
  s += D.text(320, 286, 'the compiler fills the missing arguments from the right, at the call site', { s: 10.5, c: '#8fa5d8' });
  return {
    svg: D.wrap(640, 298, s, 'ملء الوسائط الافتراضية من اليمين عند موضع الاستدعاء، وحالتا الخطأ: تخطي وسيط أوسط، والغموض مع التحميل الزائد'),
    parts: {
      none: 'لا وسائط: يملأ المترجم الثلاثة من القيم الافتراضية، فيصبح الاستدعاء Box(1, 1, 1). الـ constructor هنا هو أيضًا default constructor.',
      one: 'وسيط واحد يذهب إلى أول معامل (w). ما بقي من اليمين، h و d، يؤخذ من القيم الافتراضية.',
      two: 'وسيطان يربطان w ثم h بالترتيب. المعامل الأخير d وحده يُملأ تلقائيًا.',
      all: 'كل الوسائط مكتوبة: لا يستخدم المترجم أي قيمة افتراضية، ولا يُنفَّذ أي تعبير افتراضي.',
      skip: 'الوسائط تُربط بالمعاملات حسب الموضع، لذلك لا يمكن ترك فراغ في الوسط. إن أردت d فاكتب w و h قبله.',
      amb: 'الاستدعاء بلا وسائط يطابق constructor بلا معاملات و constructor كل معاملاته افتراضية بالدرجة نفسها، فيتوقف المترجم بخطأ غموض. أبقِ واحدًا منهما.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m3c-copy-ctor', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(110, 16, 'three situations', { s: 12, b: 1, c: '#ffc86b' });
  const trig = (y, code, sub, key) => D.part(key, D.rect(8, y, 204, 52, 'blue', { r: 10 }) +
    D.text(110, y + 22, code, { s: 12.5, b: 1, c: '#fff' }) + D.text(110, y + 40, sub, { s: 10.5, c: '#cfe0ff' }));
  s += trig(28, 'Book b = a;', 'initialize from an object', 'init');
  s += trig(94, 'show(a)', 'pass by value', 'pass');
  s += trig(160, 'return local;', 'return by value', 'ret');
  s += D.path('M214 54 C250 54 250 120 288 120', { c: '#27b4ff', m: 'dgArr' });
  s += D.path('M214 120 H288', { c: '#27b4ff', m: 'dgArr' });
  s += D.path('M214 186 C250 186 250 120 288 120', { c: '#27b4ff', m: 'dgArr' });
  s += D.part('cc', D.rect(290, 88, 170, 64, 'orange', { r: 10 }) +
    D.text(375, 114, 'Book(const Book&)', { s: 12.5, b: 1, c: '#fff' }) +
    D.text(375, 134, 'copy constructor', { s: 10.5, c: '#ffe0b3' }));
  s += D.path('M462 120 H516', { c: '#ff9a1f', m: 'dgArrO' });
  s += D.part('newobj', D.rect(518, 88, 114, 64, 'green', { r: 10 }) +
    D.text(575, 114, 'new object', { s: 12.5, b: 1, c: '#fff' }) +
    D.text(575, 134, 'copy of a', { s: 10.5, c: '#c8f7e6' }));
  s += D.part('byval', D.rect(290, 176, 170, 52, 'red', { r: 10, dash: 1 }) +
    D.text(375, 197, 'Book(Book other)', { s: 12, b: 1, c: '#ffd0d5' }) +
    D.text(375, 215, 'copy needs a copy: endless', { s: 10, c: '#ffd0d5' }));
  s += D.part('elide', D.rect(496, 176, 136, 52, 'green', { r: 10, dash: 1 }) +
    D.text(564, 197, 'C++17: prvalue', { s: 11.5, b: 1, c: '#c8f7e6' }) +
    D.text(564, 215, 'built in place: no copy', { s: 10, c: '#c8f7e6' }));
  s += D.text(320, 252, 'the parameter is const T&: no copy to make the copy, and the source stays untouched', { s: 10.5, c: '#8fa5d8' });
  return {
    svg: D.wrap(640, 266, s, 'المواضع الثلاثة التي يُستدعى فيها الـ copy constructor وسبب أن معامله مرجع ثابت'),
    parts: {
      init: 'إنشاء كائن جديد من كائن موجود من النوع نفسه: Book b = a; أو Book b(a); أو Book b{a}; كلها تستدعي الـ copy constructor.',
      pass: 'عندما تستقبل الدالة معاملها بالقيمة (void show(Book x)) يُبنى x من الوسيط بنسخة جديدة عند كل استدعاء.',
      ret: 'إعادة كائن محلي مسمّى بالقيمة قد تتطلب نسخًا إن لم يحذفه المترجم (NRVO)، وهو حذف مسموح لا مضمون.',
      cc: 'المترجم يولده تلقائيًا إن لم تكتب واحدًا، وينسخ كل عضو بدوره. نكتبه بأنفسنا عندما لا يكفي نسخ الأعضاء كما هي.',
      newobj: 'الكائن الجديد مستقل في ذاكرته. المهم هو ما إذا كان نسخ الأعضاء كافيًا أم أن بعضها يشير إلى موارد مشتركة (الدرس القادم).',
      byval: 'لو كان المعامل بالقيمة لاحتاج استدعاء الـ copy constructor إلى نسخ وسيطه، أي إلى استدعائه مرة أخرى بلا نهاية. لذلك يرفض المترجم هذا الإعلان.',
      elide: 'منذ C++17، إنشاء كائن من prvalue (مثل نتيجة make() بلا اسم) لا ينسخ ولا ينقل: الكائن يُبنى مباشرة في مكانه النهائي.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m3c-shallow', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(100, 16, 'stack', { s: 12, b: 1, c: '#ffc86b' });
  s += D.text(480, 16, 'heap', { s: 12, b: 1, c: '#7ff0c5' });
  const obj = (y, name, key) => D.part(key, D.rect(8, y, 184, 56, 'blue', { r: 10 }) +
    D.text(50, y + 24, name, { s: 13, b: 1, c: '#fff' }) +
    D.rect(98, y + 12, 84, 32, 'plain', { r: 6 }) + D.text(140, y + 33, 'data_', { s: 12, c: '#c3d2f5' }) +
    D.text(50, y + 44, 'object', { s: 9.5, c: '#8fa5d8' }));
  s += obj(30, 'a', 'a');
  s += obj(130, 'b = a', 'b');
  s += D.part('block', D.rect(360, 70, 260, 80, 'green', { r: 10 }) +
    [0, 1, 2].map(i => D.rect(378 + i * 76, 96, 68, 36, 'green', { r: 6, fill: '#071f19' }) + D.text(412 + i * 76, 119, String(10 * (i + 1)), { s: 13, b: 1, c: '#c8f7e6' })).join('') +
    D.text(490, 87, 'one block of 3 ints', { s: 10.5, c: '#c8f7e6' }));
  s += D.path('M182 58 C270 58 290 100 358 104', { c: '#2fd09a', m: 'dgArr' });
  s += D.path('M182 158 C270 158 290 120 358 118', { c: '#ff9a1f', m: 'dgArrO' });
  s += D.part('same', D.rect(208, 96, 136, 38, 'orange', { r: 9 }) +
    D.text(276, 113, 'a.data == b.data', { s: 11, b: 1, c: '#fff' }) + D.text(276, 127, 'true', { s: 10.5, c: '#ffe0b3' }));
  s += D.part('dangle', D.rect(8, 214, 304, 48, 'red', { r: 10 }) +
    D.text(160, 235, '~a() frees the block', { s: 12, b: 1, c: '#ffd0d5' }) +
    D.text(160, 252, 'b.data now dangles', { s: 10.5, c: '#ffd0d5' }));
  s += D.part('double', D.rect(328, 214, 304, 48, 'red', { r: 10, dash: 1 }) +
    D.text(480, 235, '~b() frees it again', { s: 12, b: 1, c: '#ffd0d5' }) +
    D.text(480, 252, 'double free: undefined behavior', { s: 10.5, c: '#ffd0d5' }));
  s += D.text(320, 286, 'the default copy copies the pointer value, not what it points to', { s: 10.5, c: '#8fa5d8' });
  return {
    svg: D.wrap(640, 298, s, 'النسخ السطحي: كائنان يحملان المؤشر نفسه إلى كتلة واحدة في الـ heap، فيحرّرها كل منهما'),
    parts: {
      a: 'الكائن الأصلي: عضوه data_ مؤشر يملك كتلة حجزها الـ constructor بـ new[].',
      b: 'النسخة التي ولّدها المترجم: نسخت قيمة المؤشر فقط (العنوان) بالحرف، بلا حجز كتلة جديدة.',
      block: 'كتلة واحدة فقط في الذاكرة. الكائنان يشيران إليها معًا، فأي تعديل عبر أحدهما يظهر في الآخر.',
      same: 'مقارنة المؤشرين تعطي true لأن لهما العنوان نفسه. هذا هو دليل أن النسخة سطحية.',
      dangle: 'عند تدمير أول كائن يُحرَّر الكتلة بـ delete[]. الكائن الثاني ما زال يحمل عنوانًا لذاكرة لم تعد ملكه (dangling pointer).',
      double: 'تدمير الكائن الثاني يحرر الكتلة نفسها مرة ثانية: سلوك غير معرَّف قد ينتهي بانهيار. الحل في الدرس 9: نسخة عميقة بحجز كتلة مستقلة.'
    }
  };
}]);
