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
