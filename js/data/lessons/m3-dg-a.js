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
