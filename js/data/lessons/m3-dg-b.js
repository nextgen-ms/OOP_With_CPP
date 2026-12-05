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
