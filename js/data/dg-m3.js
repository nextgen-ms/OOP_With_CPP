/* رسومات الوحدة 3 (a): مراحل إنشاء الكائن، شجرة الـ default constructor، تدفق الوسائط في الـ parameterized constructor */

(window.NG_DG = window.NG_DG || []).push(['m3a-ctor-lifecycle', function () {
  const D = NGDiagrams;
  let s = '';
  const step = (x, n, title, sub, c, key) => D.part(key,
    D.rect(x, 52, 112, 92, c) +
    '<circle cx="' + (x + 56) + '" cy="52" r="13" fill="#070f27" stroke="' + D.COL[c][1] + '" stroke-width="1.6"/>' +
    D.text(x + 56, 57, String(n), { s: 13, b: 1, c: '#fff' }) +
    D.text(x + 56, 94, title, { s: 12.5, b: 1, c: '#fff' }) +
    D.text(x + 56, 118, sub, { s: 10.5, c: D.COL[c][2] }));
  s += step(8, 1, 'Declaration', 'Account a;', 'blue', 'decl');
  s += step(134, 2, 'Allocate', 'raw storage', 'plain', 'alloc');
  s += step(260, 3, 'Constructor', 'runs once', 'orange', 'ctor');
  s += step(386, 4, 'Valid object', 'invariant holds', 'green', 'valid');
  s += step(512, 5, 'Use', 'a.deposit(10)', 'sky', 'use');
  for (let i = 0; i < 4; i++) { const x = 8 + i * 126 + 112; s += D.line(x + 1, 98, x + 12, 98, { m: 'dgArr' }); }
  s += D.part('gap', D.rect(134, 170, 238, 46, 'red', { r: 10, dash: 1 }) +
    D.text(253, 191, 'indeterminate memory', { s: 11.5, b: 1, c: '#ffd0d5' }) +
    D.text(253, 208, 'no code may see it', { s: 10.5, c: '#ffd0d5' }));
  s += D.part('guarantee', D.rect(386, 170, 238, 46, 'green', { r: 10 }) +
    D.text(505, 191, 'from here on: always valid', { s: 11.5, b: 1, c: '#c8f7e6' }) +
    D.text(505, 208, 'every member function relies on it', { s: 10.5, c: '#c8f7e6' }));
  s += D.path('M190 150 V170', { c: '#ff5d6c', dash: 1 }) + D.path('M442 150 V170', { c: '#2fd09a', dash: 1 });
  s += D.text(320, 248, 'the constructor is the only gap between "memory exists" and "object is valid"', { s: 11, c: '#8fa5d8' });
  return {
    svg: D.wrap(640, 262, s, 'مراحل إنشاء كائن: تصريح، حجز ذاكرة، تنفيذ الـ constructor، كائن صالح، استخدام'),
    parts: {
      decl: 'السطر الذي تكتبه: يطلب من المترجم كائنًا جديدًا من النوع Account.',
      alloc: 'تُحجز مساحة بحجم الكائن (على الـ stack أو الـ heap أو في المنطقة الساكنة). محتواها في هذه اللحظة بقايا لا معنى لها.',
      ctor: 'تُنفَّذ دالة البناء مرة واحدة تلقائيًا: تضع القيم الابتدائية وتتحقق من صحتها، وإن فشلت ترمي استثناءً فلا يولد الكائن أصلًا.',
      valid: 'بعد انتهاء الـ constructor يصبح الكائن موجودًا رسميًا وحالته تحقق الـ invariants.',
      use: 'من الآن يمكن استدعاء الدوال الأعضاء بثقة لأنها تفترض حالة سليمة.',
      gap: 'الفترة بين الحجز والتهيئة تبقى داخل الـ constructor، ولا يصل إليها أي كود خارجي.',
      guarantee: 'هذا هو سبب وجود الـ constructor: ضمان أن لا يرى أي كود كائنًا نصف مبني.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m3a-default-ctor', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.part('q1', D.rect(170, 8, 300, 44, 'blue') + D.text(320, 28, 'does the class declare', { s: 12, c: '#cfe0ff' }) + D.text(320, 44, 'ANY constructor?', { s: 13, b: 1, c: '#fff' }));
  s += D.path('M320 52 C320 80 150 76 150 108', { c: '#46619c', m: 'dgArr' }) + D.path('M320 52 C320 80 480 76 480 108', { c: '#46619c', m: 'dgArr' });
  s += D.text(205, 82, 'No', { s: 12, b: 1, c: '#ffc86b' }) + D.text(430, 82, 'Yes', { s: 12, b: 1, c: '#ffc86b' });
  s += D.part('implicit', D.rect(30, 108, 240, 72, 'green') + D.text(150, 134, 'compiler generates', { s: 12, c: '#c8f7e6' }) +
    D.text(150, 154, 'implicit T()', { s: 14, b: 1, c: '#fff' }) + D.text(150, 171, 'T t;  → OK', { s: 11, c: '#c8f7e6' }));
  s += D.part('q2', D.rect(350, 108, 260, 52, 'orange') + D.text(480, 129, 'is there a constructor callable', { s: 11.5, c: '#ffe0b3' }) +
    D.text(480, 147, 'with no arguments?', { s: 13, b: 1, c: '#fff' }));
  s += D.path('M440 160 C440 186 400 190 400 208', { c: '#46619c', m: 'dgArr' }) + D.path('M520 160 C520 186 560 190 560 208', { c: '#46619c', m: 'dgArr' });
  s += D.text(405, 184, 'Yes', { s: 12, b: 1, c: '#ffc86b' }) + D.text(558, 184, 'No', { s: 12, b: 1, c: '#ffc86b' });
  s += D.part('ok', D.rect(330, 208, 140, 56, 'green') + D.text(400, 232, 'T t;', { s: 13, b: 1, c: '#fff' }) + D.text(400, 250, 'OK', { s: 12, c: '#c8f7e6' }));
  s += D.part('err', D.rect(490, 208, 120, 56, 'red') + D.text(550, 232, 'T t;', { s: 13, b: 1, c: '#fff' }) + D.text(550, 250, 'ERROR', { s: 12, b: 1, c: '#ffd0d5' }));
  s += D.part('default', D.rect(30, 214, 270, 50, 'sky', { dash: 1 }) + D.text(165, 236, 'T() = default;', { s: 13, b: 1, c: '#fff' }) +
    D.text(165, 254, 'ask for the generated one explicitly', { s: 10.5, c: '#d6f1ff' }));
  s += D.text(320, 288, 'declaring any constructor switches off the implicit default constructor', { s: 11, c: '#8fa5d8' });
  return {
    svg: D.wrap(640, 302, s, 'شجرة قرار: متى يولّد المترجم الـ default constructor ومتى يصبح T t; خطأ'),
    parts: {
      q1: 'السؤال الأول الذي يطرحه المترجم: هل كتبت أي constructor في الـ class مهما كانت وسائطه؟',
      implicit: 'إن لم تكتب أي constructor يولّد المترجم واحدًا بلا وسائط. يترك الأنواع الأساسية بلا تهيئة ويستدعي الـ default constructor للأعضاء من أصناف.',
      q2: 'إن كتبت constructor واحدًا على الأقل يختفي الضمني، فننظر هل كتبت أنت واحدًا يُستدعى بلا وسائط (أو كل وسائطه لها قيم افتراضية).',
      ok: 'يوجد constructor قابل للاستدعاء بلا وسائط، فتعريف T t; صحيح.',
      err: 'كل الـ constructors تطلب وسائط، فلا يوجد من يبني كائنًا من T t; ويفشل الترجمة.',
      default: 'الصيغة = default تطلب من المترجم توليد الـ default constructor حتى مع وجود constructors أخرى.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m3a-param-ctor', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.part('call', D.rect(8, 40, 180, 130, 'blue') + D.text(98, 62, 'call site', { s: 12, b: 1, c: '#cfe0ff' }) +
    D.text(98, 92, 'Account a(', { s: 13, c: '#fff' }) + D.text(98, 114, '"Sara", 500', { s: 13, b: 1, c: '#ffc86b' }) + D.text(98, 136, ');', { s: 13, c: '#fff' }));
  s += D.part('params', D.rect(228, 40, 190, 130, 'orange') + D.text(323, 62, 'constructor', { s: 12, b: 1, c: '#ffe0b3' }) +
    D.text(323, 88, 'owner = "Sara"', { s: 12, c: '#fff' }) + D.text(323, 108, 'initial = 500', { s: 12, c: '#fff' }) +
    D.rect(244, 120, 158, 36, 'plain', { r: 8 }) + D.text(323, 143, 'validate', { s: 12, b: 1, c: '#c3d2f5' }));
  s += D.part('members', D.rect(458, 40, 174, 130, 'green') + D.text(545, 62, 'members', { s: 12, b: 1, c: '#c8f7e6' }) +
    D.text(545, 98, 'owner_ = "Sara"', { s: 12, c: '#fff' }) + D.text(545, 122, 'balance_ = 500', { s: 12, c: '#fff' }) + D.text(545, 146, 'ready to use', { s: 11, c: '#c8f7e6' }));
  s += D.line(190, 105, 226, 105, { m: 'dgArr' }) + D.line(420, 105, 456, 105, { m: 'dgArr' });
  s += D.part('bad', D.rect(228, 204, 190, 56, 'red', { dash: 1 }) + D.text(323, 226, 'invalid argument', { s: 12, b: 1, c: '#ffd0d5' }) +
    D.text(323, 245, 'clamp or throw', { s: 11, c: '#ffd0d5' }));
  s += D.path('M323 170 V204', { c: '#ff5d6c', dash: 1, m: 'dgArrO' });
  s += D.part('rule', D.rect(8, 204, 190, 56, 'plain', { r: 10 }) + D.text(103, 226, 'one object, one call', { s: 12, b: 1, c: '#c3d2f5' }) + D.text(103, 245, 'args decide the state', { s: 11, c: '#9fb4e6' }));
  s += D.text(320, 288, 'the arguments of the declaration become the constructor parameters', { s: 11, c: '#8fa5d8' });
  return {
    svg: D.wrap(640, 302, s, 'تدفق الوسائط من سطر التعريف إلى معاملات الـ constructor ثم إلى الأعضاء'),
    parts: {
      call: 'القيم التي تكتبها بين القوسين عند تعريف الكائن، وهي الوسائط (arguments).',
      params: 'تُنسخ الوسائط إلى معاملات الـ constructor (parameters) بنفس ترتيبها وأنواعها، وهنا يتحقق الـ constructor من صحتها.',
      members: 'القيم المقبولة تُخزَّن في الأعضاء الخاصة، فيولد الكائن بحالة محددة بدل حالة افتراضية موحدة.',
      bad: 'إن كانت القيمة مخالفة للقواعد فالـ constructor يصححها (clamp) أو يرفضها برمي استثناء، فلا يولد كائن غير صالح.',
      rule: 'كل تعريف كائن يستدعي الـ constructor المناسب مرة واحدة، والوسائط هي ما يحدد الحالة الأولى.'
    }
  };
}]);

;
/* رسومات الوحدة 3 (b): ترتيب اختيار الـ constructor المحمّل زائدًا، ترتيب تهيئة الأعضاء، ثنائية القيم الافتراضية والتحميل الزائد */

(window.NG_DG = window.NG_DG || []).push(['m3b-overload-rank', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.part('call', D.rect(8, 40, 150, 150, 'blue') + D.text(83, 66, 'call site', { s: 12, b: 1, c: '#cfe0ff' }) +
    D.text(83, 100, 'Num n(x);', { s: 14, b: 1, c: '#fff' }) + D.text(83, 128, 'type of x', { s: 11, c: '#cfe0ff' }) + D.text(83, 146, 'decides everything', { s: 11, c: '#cfe0ff' }));
  const row = (y, n, title, sub, c, key) => D.part(key,
    D.rect(214, y, 270, 40, c, { r: 9 }) +
    D.text(236, y + 25, String(n), { s: 14, b: 1, c: '#fff' }) +
    D.text(256, y + 18, title, { s: 12, b: 1, c: '#fff', a: 'start' }) +
    D.text(256, y + 33, sub, { s: 10, c: D.COL[c][2], a: 'start' }));
  s += row(14, 1, 'Exact match', 'int → Num(int)', 'green', 'exact');
  s += row(62, 2, 'Promotion', 'char/short → int, float → double', 'sky', 'promo');
  s += row(110, 3, 'Standard conversion', 'long → int or double', 'orange', 'conv');
  s += row(158, 4, 'User-defined conversion', 'const char* → std::string', 'plain', 'user');
  s += D.line(160, 115, 212, 115, { m: 'dgArr' });
  s += D.path('M486 34 H520', { c: '#2fd09a', m: 'dgArr' });
  s += D.part('win', D.rect(524, 14, 108, 40, 'green', { r: 9 }) + D.text(578, 31, 'best rank wins', { s: 11, b: 1, c: '#c8f7e6' }) + D.text(578, 46, 'one constructor', { s: 10, c: '#c8f7e6' }));
  s += D.path('M486 130 H520', { c: '#ff5d6c', dash: 1, m: 'dgArrO' });
  s += D.part('amb', D.rect(524, 100, 108, 60, 'red', { r: 9 }) + D.text(578, 122, 'tie in same', { s: 11, c: '#ffd0d5' }) + D.text(578, 138, 'rank = ERROR', { s: 11, b: 1, c: '#ffd0d5' }) + D.text(578, 153, 'ambiguous', { s: 10, c: '#ffd0d5' }));
  s += D.text(320, 226, 'each constructor is ranked per argument; declaration order never matters', { s: 10.5, c: '#8fa5d8' });
  return {
    svg: D.wrap(640, 244, s, 'سلم ترتيب المطابقة عند اختيار الـ constructor المناسب: مطابقة تامة، ترقية، تحويل قياسي، تحويل معرَّف من المستخدم'),
    parts: {
      call: 'يبدأ الاختيار من نوع الوسيط الفعلي، لا من اسم المتغير ولا من ترتيب كتابة الـ constructors في الـ class.',
      exact: 'أفضل حالة: نوع الوسيط يطابق نوع المعامل تمامًا (أو يضيف const فقط). تفوز دائمًا على ما دونها.',
      promo: 'ترقية: char وshort وbool تتحول إلى int، وfloat يتحول إلى double، بلا فقد للقيمة. أفضل من التحويل القياسي.',
      conv: 'تحويل قياسي: مثل long إلى int أو إلى double. المرشحان من هذه الرتبة متساويان، لذلك يحدث غموض إن اجتمعا.',
      user: 'تحويل يستدعي constructor أو عامل تحويل آخر، مثل const char* إلى std::string. هو آخر الخيارات، ولذلك تفوز عليه أي رتبة أعلى حتى لو كانت غير مقصودة (مثل char* إلى bool).',
      win: 'إذا كان لأحد المرشحين رتبة أفضل في وسيط واحد على الأقل وليست أسوأ في الباقي فهو الفائز ويُستدعى.',
      amb: 'إذا تساوى مرشحان ولم يتفوق أحدهما، يتوقف المترجم بخطأ غموض بدل أن يخمّن. الحل: تحويل صريح للوسيط أو constructor إضافي.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m3b-init-order', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(176, 22, 'what you wrote (init list)', { s: 12, b: 1, c: '#ffc86b' });
  s += D.text(496, 22, 'what really runs (declaration order)', { s: 12, b: 1, c: '#7ff0c5' });
  // written order: c, a, b (left column)
  s += D.part('written',
    D.rect(60, 38, 232, 44, 'orange', { r: 9, dash: 1 }) + D.text(176, 66, ': c_(3)', { s: 14, c: '#fff' }) +
    D.rect(60, 94, 232, 44, 'orange', { r: 9, dash: 1 }) + D.text(176, 122, ', a_(1)', { s: 14, c: '#fff' }) +
    D.rect(60, 150, 232, 44, 'orange', { r: 9, dash: 1 }) + D.text(176, 178, ', b_(2)', { s: 14, c: '#fff' }));
  // actual order: a, b, c (right column)
  const act = (y, n, name, key) => D.part(key,
    D.rect(380, y, 232, 44, 'green', { r: 9 }) +
    '<circle cx="404" cy="' + (y + 22) + '" r="12" fill="#070f27" stroke="#2fd09a" stroke-width="1.6"/>' +
    D.text(404, y + 27, String(n), { s: 13, b: 1, c: '#fff' }) +
    D.text(440, y + 28, name, { s: 14, b: 1, c: '#fff', a: 'start' }));
  s += act(38, 1, 'int a_;', 'first');
  s += act(94, 2, 'int b_;', 'second');
  s += act(150, 3, 'int c_;', 'third');
  // crossing arrows: c -> third, a -> first, b -> second
  s += D.path('M294 60 C336 60 336 172 378 172', { c: '#ffb454', dash: 1, m: 'dgArrO' });
  s += D.path('M294 116 C336 116 336 60 378 60', { c: '#ffb454', dash: 1, m: 'dgArrO' });
  s += D.path('M294 172 C336 172 336 116 378 116', { c: '#ffb454', dash: 1, m: 'dgArrO' });
  s += D.part('rule', D.rect(60, 214, 552, 40, 'plain', { r: 10 }) +
    D.text(336, 238, 'the order of the list is ignored: only the order of the member declarations counts', { s: 11.5, b: 1, c: '#c3d2f5' }));
  s += D.text(336, 276, 'dependencies between members are safe only when the dependency is declared first', { s: 10.5, c: '#8fa5d8' });
  return {
    svg: D.wrap(640, 290, s, 'ترتيب تهيئة الأعضاء يتبع ترتيب الإعلان في الـ class لا ترتيب كتابتها في قائمة التهيئة'),
    parts: {
      written: 'ترتيب القائمة كما كتبته أنت. هنا كُتب c_ أولًا ثم a_ ثم b_. هذا الترتيب لا يؤثر في التنفيذ، وقد يخدع القارئ.',
      first: 'يُهيَّأ أولًا لأنه أول عضو في الإعلان داخل الـ class، بغض النظر عن موضعه في القائمة.',
      second: 'يُهيَّأ ثانيًا بحسب مكانه في الإعلان.',
      third: 'يُهيَّأ أخيرًا لأنه آخر من أُعلن. إن اعتمد على a_ أو b_ فقيمتهما جاهزتان.',
      rule: 'القاعدة: الأعضاء تُبنى بترتيب إعلانها دائمًا. المترجم يحذّر بـ -Wreorder حين تخالف القائمة هذا الترتيب لأن الكود يوحي بغير ما يحدث.'
    }
  };
}]);

;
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

;
/* رسومات الوحدة 3 (d): النسخ العميق، ومسار الـ destructor عند نهاية النطاق */

(window.NG_DG = window.NG_DG || []).push(['m3d-deep-copy', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(100, 16, 'stack', { s: 12, b: 1, c: '#ffc86b' });
  s += D.text(480, 16, 'heap', { s: 12, b: 1, c: '#7ff0c5' });
  const obj = (y, name, key) => D.part(key, D.rect(8, y, 184, 56, 'blue', { r: 10 }) +
    D.text(50, y + 24, name, { s: 13, b: 1, c: '#fff' }) +
    D.rect(98, y + 12, 84, 32, 'plain', { r: 6 }) + D.text(140, y + 33, 'data_', { s: 12, c: '#c3d2f5' }) +
    D.text(50, y + 44, 'object', { s: 9.5, c: '#8fa5d8' }));
  const blk = (y, vals, key, note) => D.part(key, D.rect(360, y, 260, 62, 'green', { r: 10 }) +
    vals.map((v, i) => D.rect(378 + i * 76, y + 18, 68, 32, 'green', { r: 6, fill: '#071f19' }) + D.text(412 + i * 76, y + 39, String(v), { s: 13, b: 1, c: '#c8f7e6' })).join('') +
    D.text(490, y + 13, note, { s: 10.5, c: '#c8f7e6' }));
  s += obj(30, 'a', 'a');
  s += obj(130, 'b = a', 'b');
  s += blk(26, [10, 20, 30], 'blockA', 'block owned by a');
  s += blk(126, [10, 20, 30], 'blockB', 'block owned by b');
  s += D.path('M182 58 C260 58 290 56 358 56', { c: '#2fd09a', m: 'dgArr' });
  s += D.path('M182 158 C260 158 290 156 358 156', { c: '#2fd09a', m: 'dgArr' });
  s += D.part('diff', D.rect(208, 90, 136, 38, 'green', { r: 9 }) +
    D.text(276, 107, 'a.data_ != b.data_', { s: 11, b: 1, c: '#fff' }) + D.text(276, 121, 'true', { s: 10.5, c: '#c8f7e6' }));
  s += D.part('steps', D.rect(8, 206, 304, 56, 'orange', { r: 10 }) +
    D.text(160, 226, 'copy constructor', { s: 12, b: 1, c: '#fff' }) +
    D.text(160, 246, '1) new int[n]   2) copy elements', { s: 10.5, c: '#ffe0b3' }));
  s += D.part('safe', D.rect(328, 206, 304, 56, 'green', { r: 10 }) +
    D.text(480, 226, '~a() frees block A', { s: 12, b: 1, c: '#fff' }) +
    D.text(480, 246, '~b() frees block B: no double free', { s: 10.5, c: '#c8f7e6' }));
  s += D.text(320, 286, 'each object owns its own block, so each destructor frees exactly what it allocated', { s: 10.5, c: '#8fa5d8' });
  return {
    svg: D.wrap(640, 298, s, 'النسخ العميق: كل كائن يملك كتلة مستقلة في الـ heap بمحتوى مطابق، فيحرر كل destructor كتلته وحدها'),
    parts: {
      a: 'الكائن الأصلي ويملك الكتلة الأولى التي حجزها الـ constructor.',
      b: 'النسخة: بنى الـ copy constructor الذي كتبناه كتلة جديدة، ثم نسخ إليها العناصر واحدًا واحدًا.',
      blockA: 'كتلة الأصل. تعديلها لا يمس النسخة.',
      blockB: 'كتلة النسخة: عناوينها مختلفة عن كتلة الأصل لكن قيمها مطابقة وقت النسخ.',
      diff: 'مقارنة المؤشرين تعطي «مختلفان». هذا دليل أن النسخة عميقة، وهو عكس نتيجة الدرس السابق.',
      steps: 'الخطوتان معًا هما النسخ العميق: حجز ذاكرة جديدة بحجم المصدر ثم نسخ المحتوى، لا نسخ العنوان.',
      safe: 'لكل كائن كتلة واحدة يحررها destructor واحد، فلا تحرير مزدوج ولا مؤشر معلَّق.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m3d-destructor', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(320, 16, 'int main() { ... }', { s: 12.5, b: 1, c: '#ffc86b' });
  const ev = (y, kind, txt, sub, key) => D.part(key, D.rect(8, y, 300, 40, kind, { r: 9 }) +
    D.text(158, y + 18, txt, { s: 12, b: 1, c: '#fff' }) + D.text(158, y + 33, sub, { s: 10, c: '#cfe0ff' }));
  s += ev(28, 'blue', 'Res a("A");', 'constructor runs: acquire', 'ctorA');
  s += ev(78, 'blue', 'Res b("B");', 'constructor runs: acquire', 'ctorB');
  s += ev(128, 'plain', 'use a and b ...', 'the objects are alive', 'use');
  s += ev(178, 'orange', '} // closing brace', 'scope ends: automatic cleanup', 'end');
  s += D.part('dtorB', D.rect(332, 150, 300, 40, 'green', { r: 9 }) +
    D.text(482, 168, '~Res() for b  (first)', { s: 12, b: 1, c: '#fff' }) + D.text(482, 183, 'release B', { s: 10, c: '#c8f7e6' }));
  s += D.part('dtorA', D.rect(332, 204, 300, 40, 'green', { r: 9 }) +
    D.text(482, 222, '~Res() for a  (second)', { s: 12, b: 1, c: '#fff' }) + D.text(482, 237, 'release A', { s: 10, c: '#c8f7e6' }));
  s += D.path('M310 198 C324 198 324 170 330 170', { c: '#ff9a1f', m: 'dgArrO' });
  s += D.path('M310 198 C324 198 324 224 330 224', { c: '#ff9a1f', m: 'dgArrO' });
  s += D.part('order', D.rect(332, 28, 300, 90, 'plain', { r: 10 }) +
    D.text(482, 52, 'destruction order', { s: 12, b: 1, c: '#ffc86b' }) +
    D.text(482, 74, 'reverse of construction', { s: 11.5, c: '#fff' }) +
    D.text(482, 94, 'a, b built  ->  b, a destroyed', { s: 10.5, c: '#8fa5d8' }));
  s += D.part('manual', D.rect(8, 252, 624, 30, 'red', { r: 10, dash: 1 }) +
    D.text(320, 272, 'a.~Res();  then the closing brace runs it again: double release', { s: 11, b: 1, c: '#ffd0d5' }));
  s += D.text(320, 300, 'the compiler inserts the destructor calls at every exit from the scope', { s: 10.5, c: '#8fa5d8' });
  return {
    svg: D.wrap(640, 312, s, 'استدعاء الـ destructor تلقائيًا عند نهاية النطاق بترتيب عكسي لترتيب الإنشاء'),
    parts: {
      ctorA: 'الـ constructor يحصل على المورد (ذاكرة أو ملف ...) ويضع الكائن في حالة صالحة.',
      ctorB: 'الكائن الثاني يُبنى بعد الأول، فيدخل ترتيب الإنشاء: a ثم b.',
      use: 'ما بين الإنشاء والهدم يعمل الكود بالكائنين كالمعتاد.',
      end: 'عند الوصول إلى القوس الذي ينتهي به النطاق يُدخل المترجم استدعاءات الـ destructor، سواء خرجنا بالنهاية الطبيعية أو بـ return أو بـ exception.',
      dtorB: 'آخر كائن أُنشئ هو أول من يُهدم: b ثم a.',
      dtorA: 'ثم يُهدم a. بهذا تُحرَّر الموارد بعكس ترتيب الحصول عليها، وهو الترتيب الآمن عند اعتماد بعضها على بعض.',
      order: 'القاعدة: الترتيب العكسي للإنشاء (LIFO). تذكّره عند تتبع مخرجات الطباعة داخل الـ destructor.',
      manual: 'استدعاء الـ destructor يدويًا لا يعني أن الكائن اختفى: سيُنفَّذ الـ destructor مرة ثانية عند نهاية النطاق، فيتكرر تحرير المورد (سلوك غير معرَّف).'
    }
  };
}]);

;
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

;
/* رسومات الوحدة 3 (f): عمر الكائن المؤقت، وتفويض الـ constructor */

(window.NG_DG = window.NG_DG || []).push(['m3f-temporary', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.part('expr', D.rect(60, 8, 520, 34, 'plain', { r: 10 }) +
    D.text(320, 30, 'show( make(3) );        // full-expression', { s: 13, b: 1, c: '#ffc86b' }));
  s += D.text(20, 72, 'plain temporary', { s: 11, b: 1, c: '#fff', a: 'start' });
  s += D.part('plainbar', D.rect(170, 56, 250, 28, 'orange', { r: 6 }) +
    D.text(295, 75, 'T(3) alive', { s: 11.5, b: 1, c: '#ffe0b3' }));
  s += D.part('semi', D.path('M420 50 L420 150', { c: '#ff6b7a', dash: 1 }) +
    D.text(420, 164, 'end of the full-expression  ;', { s: 10.5, b: 1, c: '#ff9aa6' }));
  s += D.text(170, 104, 'born', { s: 10, c: '#c8f7e6', a: 'middle' });
  s += D.text(420, 104, '~T()', { s: 10.5, b: 1, c: '#ff9aa6', a: 'middle' });
  s += D.text(20, 122, 'bound to const&', { s: 11, b: 1, c: '#fff', a: 'start' });
  s += D.part('extbar', D.rect(170, 106, 400, 28, 'green', { r: 6 }) +
    D.text(370, 125, 'T(4) alive: lifetime extended to the end of the reference scope', { s: 10.5, b: 1, c: '#c8f7e6' }));
  s += D.part('scope', D.path('M570 98 L570 150', { c: '#27b4ff', dash: 1 }) +
    D.text(570, 164, '} scope of r', { s: 10.5, b: 1, c: '#8fd8ff' }));
  s += D.part('rule', D.rect(100, 186, 440, 30, 'plain', { r: 8 }) +
    D.text(320, 206, 'a temporary dies where its full-expression ends, unless a const& keeps it', { s: 11, b: 1, c: '#ffc86b' }));
  return {
    svg: D.wrap(640, 226, s, 'عمر الكائن المؤقت: يموت عند نهاية العبارة الكاملة، إلا إذا ربطناه بمرجع ثابت فيمتد عمره إلى نهاية نطاق المرجع'),
    parts: {
      expr: 'العبارة الكاملة تنتهي عند الفاصلة المنقوطة. كل مؤقت أُنشئ داخلها يبقى حيًا طوال تنفيذها كلها، بما فيها استدعاء الدالة الذي يستعمله.',
      plainbar: 'المؤقت العادي يُبنى حين يُقيَّم التعبير الذي ينشئه، ويصلح للاستعمال داخل العبارة نفسها فقط.',
      semi: 'عند الفاصلة المنقوطة يعمل destructor المؤقت. أي مؤشر أو مرجع إليه يصبح معلَّقًا من هذه اللحظة.',
      extbar: 'حين نكتب const T& r = make(); يُربط المؤقت بالمرجع مباشرة فيمتد عمره ليبقى ما بقي r في نطاقه.',
      scope: 'عند نهاية نطاق المرجع يُهدم المؤقت الممتد، وهو لا ينتقل إلى مرجع آخر ولا إلى خارج الدالة.',
      rule: 'القاعدة المختصرة: العبارة الكاملة هي حدّ عمر المؤقت، والمرجع الثابت المحلي هو الاستثناء الوحيد الذي نعتمد عليه.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m3f-delegation', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(320, 16, 'Widget w(7);   // the call enters at the outermost constructor', { s: 11, b: 1, c: '#ffc86b' });
  const box = (y, title, sub, kind, key) => D.part(key, D.rect(20, y, 270, 50, kind, { r: 9 }) +
    D.text(155, y + 22, title, { s: 12.5, b: 1, c: '#fff' }) + D.text(155, y + 40, sub, { s: 10, c: '#d6e4ff' }));
  s += box(32, 'Widget(int a)', ': Widget(a, 0)', 'sky', 'c1');
  s += box(100, 'Widget(int a, int b)', ': Widget(a, b, 0)', 'sky', 'c2');
  s += box(168, 'Widget(int a, int b, int c)', ': first_(...), second_(...)', 'green', 'c3');
  s += D.path('M155 82 L155 98', { c: '#27b4ff', m: 'dgArr' });
  s += D.path('M155 150 L155 166', { c: '#27b4ff', m: 'dgArr' });
  s += D.text(330, 60, 'run order', { s: 12, b: 1, c: '#7ff0c5', a: 'start' });
  const step = (y, n, txt, kind, key) => D.part(key, D.rect(330, y, 290, 30, kind, { r: 8 }) +
    D.text(350, y + 20, n, { s: 13, b: 1, c: '#fff' }) + D.text(372, y + 20, txt, { s: 11, c: '#fff', a: 'start' }));
  s += step(72, '1', 'members built once (target)', 'green', 's1');
  s += step(108, '2', 'target body (level 3)', 'green', 's2');
  s += step(144, '3', 'body of Widget(a, b)', 'blue', 's3');
  s += step(180, '4', 'body of Widget(a), the entry', 'blue', 's4');
  s += D.part('once', D.rect(60, 232, 520, 30, 'plain', { r: 8 }) +
    D.text(320, 252, 'the target initializes everything, the delegating constructors only add their bodies', { s: 11, b: 1, c: '#ffc86b' }));
  return {
    svg: D.wrap(640, 272, s, 'سلسلة تفويض بين ثلاثة constructors: الهدف يهيئ الأعضاء ثم تعمل أجسام المفوِّضين بالتتابع من الأعمق إلى المدخل'),
    parts: {
      c1: 'المدخل: الـ constructor الذي استُدعي من main. قائمة تهيئته لا تحوي سوى استدعاء constructor آخر في الصنف نفسه.',
      c2: 'حلقة وسيطة في السلسلة. هي أيضًا تفوِّض ولا تهيئ أي عضو بنفسها.',
      c3: 'الـ constructor الهدف (target): هو الوحيد الذي يهيئ الأعضاء، فتُبنى مرة واحدة فقط.',
      s1: 'الأعضاء تُبنى بحسب ترتيب إعلانها داخل الهدف، قبل أي جسم.',
      s2: 'بعد اكتمال تهيئة الأعضاء ينفذ جسم الهدف أولًا.',
      s3: 'ثم تعود السلسلة للخلف، فيعمل جسم الـ constructor الذي فوَّض إليه المدخل.',
      s4: 'وآخرها جسم المدخل. لهذا ترى أجسام المفوِّضين تطبع بعد جسم الهدف لا قبله.',
      once: 'الفائدة: كود التهيئة والتحقق مكتوب في مكان واحد، وبقية الـ constructors تمرر القيم الافتراضية فقط.'
    }
  };
}]);

;
/* رسومات الوحدة 3 (g): الـ constructors الصريحة، ومنع التحويلات الضمنية */

(window.NG_DG = window.NG_DG || []).push(['m3g-explicit', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(20, 18, 'initialization form', { s: 11, b: 1, c: '#fff', a: 'start' });
  s += D.text(365, 18, 'Rect(int)', { s: 11, b: 1, c: '#8fd8ff', a: 'middle' });
  s += D.text(530, 18, 'explicit Rect(int)', { s: 11, b: 1, c: '#ffc86b', a: 'middle' });
  const row = (y, key, stmt, kind, a, b) => {
    const cell = (x, w, ok) => D.rect(x, y, w, 30, ok ? 'green' : 'red', { r: 7 }) +
      D.text(x + w / 2, y + 20, ok ? 'OK' : 'error', { s: 11.5, b: 1, c: '#fff' });
    return D.part(key, D.rect(20, y, 250, 30, 'plain', { r: 7 }) +
      D.text(32, y + 20, stmt, { s: 11.5, b: 1, c: '#ffe0b3', a: 'start' }) +
      cell(290, 150, a) + cell(455, 150, b));
  };
  s += row(30, 'direct', 'Rect r(5);', 'd', true, true);
  s += row(68, 'brace', 'Rect r{5};', 'd', true, true);
  s += row(106, 'copy', 'Rect r = 5;', 'c', true, false);
  s += row(144, 'arg', 'show(5);   // Rect parameter', 'c', true, false);
  s += row(182, 'ret', 'return 5;   // returns Rect', 'c', true, false);
  s += row(220, 'cast', 'static_cast<Rect>(5)', 'd', true, true);
  s += D.part('rule', D.rect(60, 266, 520, 30, 'plain', { r: 8 }) +
    D.text(320, 286, 'explicit removes only the silent paths: copy-initialization and implicit arguments', { s: 11, b: 1, c: '#ffc86b' }));
  return {
    svg: D.wrap(640, 306, s, 'جدول يقارن صيغ التهيئة: التهيئة المباشرة والقوسية والتحويل الصريح تعمل مع الحالتين، أما التهيئة بالنسخ وتمرير الوسيط والإرجاع فتفشل مع constructor صريح'),
    parts: {
      direct: 'التهيئة المباشرة تذكر نوع الكائن صراحة، فتُعدّ طلبًا واضحًا من المبرمج. الـ constructor الصريح يعمل هنا بلا مشكلة.',
      brace: 'التهيئة بالأقواس المعقوفة المباشرة (direct-list-initialization) تعمل أيضًا مع الصريح، وتضيف حماية من التضييق (narrowing).',
      copy: 'التهيئة بالنسخ (copy-initialization) هي الشكل الذي يستعمل التحويل الضمني. الـ constructor الصريح لا يُنظر فيه، فيرفض المترجم.',
      arg: 'تمرير وسيط لدالة معاملها من الصنف يُهيّئ المعامل بالنسخ. التحويل الضمني من int يحدث هنا بلا أن ينتبه القارئ، وهذا ما يمنعه explicit.',
      ret: 'الإرجاع يُهيّئ الكائن المُرجَع بالنسخ كذلك. مع constructor صريح يجب أن تكتب نوع الكائن في عبارة return.',
      cast: 'التحويل الصريح بـ static_cast أو بصيغة الدالة طلب واضح من المبرمج، فهو مسموح في الحالتين.',
      rule: 'القاعدة: explicit لا يمنع بناء الكائن، يمنع فقط البناء الذي لا يظهر في الكود. وكل ما عليك أن تكتب اسم الصنف.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m3g-conversions', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(120, 16, 'argument', { s: 11, b: 1, c: '#fff' });
  s += D.text(390, 16, 'overload chosen for  Counter c(arg);', { s: 11, b: 1, c: '#fff' });
  s += D.text(560, 16, 'result', { s: 11, b: 1, c: '#fff' });
  const row = (y, key, arg, pick, kind, res) => D.part(key,
    D.rect(20, y, 200, 40, 'blue', { r: 8 }) + D.text(120, y + 25, arg, { s: 12, b: 1, c: '#fff' }) +
    D.path('M222 ' + (y + 20) + ' L262 ' + (y + 20), { c: '#27b4ff', m: 'dgArr' }) +
    D.rect(266, y, 250, 40, kind === 'green' ? 'green' : 'red', { r: 8 }) +
    D.text(391, y + 25, pick, { s: 11.5, b: 1, c: '#fff' }) +
    D.text(560, y + 25, res, { s: 11.5, b: 1, c: kind === 'green' ? '#7ff0c5' : '#ff9aa6' }));
  s += row(30, 'rint', '3   (int)', 'Counter(int)', 'green', 'compiles');
  s += row(82, 'rdbl', '3.9   (double)', 'Counter(double) = delete', 'red', 'error');
  s += row(134, 'rbool', 'true   (bool)', 'Counter(bool) = delete', 'red', 'error');
  s += row(186, 'rchar', "'A'   (char)", 'Counter(int)  (promotion)', 'green', 'compiles: 65');
  s += D.part('rule', D.rect(60, 242, 520, 30, 'plain', { r: 8 }) +
    D.text(320, 262, 'a deleted overload still takes part in the choice: if it wins, the call is rejected', { s: 11, b: 1, c: '#ffc86b' }));
  return {
    svg: D.wrap(640, 282, s, 'اختيار الدالة المحمّلة عند استدعاء Counter: العدد الصحيح يطابق Counter(int)، والـ double والـ bool يفوزان بالـ constructors المحذوفة فيُرفض الاستدعاء، والحرف char يُرقّى إلى int فيمر'),
    parts: {
      rint: 'المطابقة التامة: int إلى Counter(int). لا تحويل ولا مشكلة.',
      rdbl: 'الوسيط double يطابق Counter(double) تمامًا. هذا الـ constructor محذوف، فيفوز بالاختيار ثم يرفض المترجم الاستدعاء بدل أن يقص الكسر بصمت.',
      rbool: 'الوسيط bool يطابق Counter(bool) تمامًا. من غير الحذف كان سيُحوَّل إلى 1 ويمر بلا خطأ.',
      rchar: 'الحرف char يُرقّى (promotion) إلى int، والترقية أفضل من التحويل إلى double أو bool. لذلك يختار المترجم Counter(int) ويمر الاستدعاء بالقيمة 65 إلا إذا حذفنا Counter(char) أيضًا.',
      rule: 'الحذف لا يزيل الدالة من قائمة المرشحين، بل يجعل اختيارها خطأ. لذلك يجب أن تحذف النوع الذي تقصده حتى يفوز بالمطابقة.'
    }
  };
}]);

;
/* رسومات الوحدة 3 (h): دورة حياة الكائن، التطبيقات العملية */

(window.NG_DG = window.NG_DG || []).push(['m3h-lifecycle', function () {
  const D = NGDiagrams;
  let s = '';
  const box = (key, x, title, l1, l2, kind) => D.part(key,
    D.rect(x, 26, 140, 120, kind, { r: 10 }) +
    D.text(x + 70, 50, title, { s: 12.5, b: 1, c: '#fff' }) +
    D.text(x + 70, 78, l1, { s: 10.5, c: '#d6e4ff' }) +
    D.text(x + 70, 96, l2, { s: 10.5, c: '#d6e4ff' }));
  s += box('birth', 10, '1. birth', 'default / parameterized', 'init-list / delegating', 'blue');
  s += box('copy', 170, '2. copy', 'copy constructor', 'new object, deep copy', 'orange');
  s += box('assign', 330, '3. assign', 'operator=', 'existing object, no leak', 'orange');
  s += box('death', 490, '4. death', 'destructor', 'reverse order, release', 'red');
  [150, 310, 470].forEach((x, i) => { s += D.path('M' + x + ' 86 L' + (x + 18) + ' 86', { c: '#27b4ff', m: 'dgArr' }); });
  s += D.part('rule3', D.rect(170, 170, 300, 34, 'plain', { r: 8, dash: 1 }) +
    D.text(320, 192, 'Rule of Three: destructor + copy ctor + operator=', { s: 11, b: 1, c: '#ffc86b' }));
  s += D.path('M240 146 L240 168', { c: '#ffc86b', m: 'dgArr' });
  s += D.path('M400 146 L400 168', { c: '#ffc86b', m: 'dgArr' });
  s += D.path('M560 146 L470 187', { c: '#ffc86b', m: 'dgArr' });
  s += D.part('order', D.rect(10, 224, 620, 30, 'plain', { r: 8 }) +
    D.text(320, 244, 'members are built in declaration order and destroyed in the reverse order', { s: 11, b: 1, c: '#7ff0c5' }));
  return {
    svg: D.wrap(640, 266, s, 'دورة حياة الكائن: بناء بالـ constructors ثم نسخ بالـ copy constructor ثم إسناد بـ operator= ثم هدم بالـ destructor، والثلاثة الأخيرة تُكتب معًا حين يملك الصنف موردًا'),
    parts: {
      birth: 'الولادة: الـ default constructor والمعامَل (مع قيم افتراضية) وقائمة التهيئة initializer_list وconstructor المفوِّض. كلها تنتهي بكائن صالح يحقق شروطه (invariants).',
      copy: 'النسخ ينشئ كائنًا جديدًا من كائن موجود. إن كان في الصنف مؤشر لمورد فالنسخة الافتراضية تنسخ العنوان فقط، فيجب كتابة copy constructor تنسخ المورد نفسه (deep copy).',
      assign: 'الإسناد يعمل على كائن موجود سلفًا: لا بد أن يتخلص مما يملكه ثم يأخذ نسخة مما يُسند إليه. أسلوب copy-and-swap يجعله آمنًا من الإسناد الذاتي ومن الاستثناءات.',
      death: 'الهدم: الـ destructor يحرّر الموارد التي يملكها الكائن، ثم تُهدم الأعضاء بترتيب عكس ترتيب بنائها.',
      rule3: 'قاعدة الثلاثة: إن احتجت إلى أي من الثلاثة (destructor وcopy constructor وcopy assignment) لأن الصنف يملك موردًا، فاكتب الثلاثة كلها.',
      order: 'ترتيب بناء الأعضاء هو ترتيب إعلانها في الصنف، لا ترتيب كتابتها في قائمة التهيئة، والهدم عكسه تمامًا.'
    }
  };
}]);

