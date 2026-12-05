/* رسومات الوحدة 5 (a): الأعضاء الساكنة والعلاقات */
(window.NG_DG = window.NG_DG || []).push(['m5a-static', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.part('shared', D.rect(200, 14, 240, 74, 'orange', { r: 12 }) +
    D.text(320, 40, 'class Counter', { s: 13, b: 1, c: '#fff' }) +
    D.text(320, 64, 'static int total  (one copy)', { s: 12, b: 1, c: '#ffe0b3' }));
  [[30, 'a'], [235, 'b'], [440, 'c']].forEach(function (o) {
    s += D.part('obj-' + o[1], D.rect(o[0], 150, 170, 70, 'blue', { r: 10 }) +
      D.text(o[0] + 85, 176, 'object ' + o[1], { s: 12, b: 1, c: '#fff' }) +
      D.text(o[0] + 85, 200, 'int id  (own copy)', { s: 11.5, c: '#cfe0ff' }));
    s += D.path('M' + (o[0] + 85) + ' 148 L' + (o[0] + 85) + ' 124 L320 124 L320 90', { c: '#ff9a1f', m: 'dgArrO' });
  });
  s += D.part('rule', D.rect(60, 236, 520, 28, 'plain', { r: 8 }) +
    D.text(320, 255, 'static = one value shared by every object; non-static = one per object', { s: 11, b: 1, c: '#ffc86b' }));
  return {
    svg: D.wrap(640, 276, s, 'عضو ساكن واحد تشترك فيه كل الكائنات، وعضو عادي لكل كائن نسخته الخاصة.'),
    parts: {
      shared: 'العضو الساكن ينتمي إلى الصنف نفسه وله نسخة واحدة في الذاكرة مهما كان عدد الكائنات، حتى لو كان صفرًا.',
      'obj-a': 'كل كائن يملك نسخته من الأعضاء العادية، ويصل إلى العضو الساكن المشترك نفسه.',
      'obj-b': 'تغيير الساكن من أي كائن يظهر أثره عند كل الكائنات الأخرى لأنه مكان واحد.',
      'obj-c': 'الأعضاء العادية مستقلة: تعديل id هنا لا يمس الكائنين الآخرين.',
      rule: 'اسأل: هل هذه القيمة تخص كائنًا بعينه أم الصنف كله؟ الأولى عادية والثانية ساكنة.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m5a-relations', function () {
  const D = NGDiagrams;
  let s = '';
  function box(x, y, w, t, st) { return D.rect(x, y, w, 40, st, { r: 8 }) + D.text(x + w / 2, y + 25, t, { s: 12, b: 1, c: '#fff' }); }
  s += D.text(320, 16, 'three kinds of relationship', { s: 12, b: 1, c: '#8fd8ff' });
  s += D.part('assoc', box(20, 40, 110, 'Teacher', 'blue') + D.path('M132 60 L228 60', { c: '#27b4ff' }) + box(230, 40, 110, 'Student', 'blue') +
    D.text(180, 54, 'uses', { s: 11, c: '#8fd8ff' }) + D.text(500, 66, 'Association', { s: 13, b: 1, c: '#fff' }) + D.text(500, 86, 'knows / uses', { s: 11, c: '#9fb4e6' }));
  s += D.part('aggr', box(20, 120, 110, 'Team', 'sky') + D.path('M132 140 L148 132 L164 140 L148 148 Z', { c: '#27b4ff' }) +
    D.path('M164 140 L228 140', { c: '#27b4ff' }) + box(230, 120, 110, 'Player', 'sky') +
    D.text(500, 146, 'Aggregation', { s: 13, b: 1, c: '#fff' }) + D.text(500, 166, 'has-a, parts live on', { s: 11, c: '#9fb4e6' }));
  s += D.part('comp', box(20, 200, 110, 'Car', 'orange') + '<path d="M132 220 L148 212 L164 220 L148 228 Z" fill="#ff9a1f" stroke="#ff9a1f" stroke-width="2"/>' +
    D.path('M164 220 L228 220', { c: '#ff9a1f' }) + box(230, 200, 110, 'Engine', 'orange') +
    D.text(500, 226, 'Composition', { s: 13, b: 1, c: '#fff' }) + D.text(500, 246, 'owns, parts die with it', { s: 11, c: '#e0b070' }));
  return {
    svg: D.wrap(640, 262, s, 'ثلاث علاقات: ارتباط بخط، وتجميع بمعين مفرغ، وتركيب بمعين ممتلئ.'),
    parts: {
      assoc: 'الارتباط أضعف علاقة: كائن يعرف كائنًا آخر أو يستعمله، ولا يملكه ولا يتحكم في عمره.',
      aggr: 'التجميع علاقة «له» (has-a): الكل يضم الأجزاء، لكن الأجزاء تعيش بعده وقد تنتمي إلى غيره.',
      comp: 'التركيب علاقة تملك قوية: الجزء لا يوجد خارج الكل، ويُدمَّر عند تدميره.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m5a-ownership', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.part('owner', D.rect(30, 40, 150, 70, 'orange', { r: 12 }) + D.text(105, 70, 'owner', { s: 13, b: 1, c: '#fff' }) + D.text(105, 94, 'destroys parts', { s: 11, c: '#ffe0b3' }));
  s += D.part('owned', D.rect(260, 40, 150, 70, 'blue', { r: 12 }) + D.text(335, 70, 'owned part', { s: 13, b: 1, c: '#fff' }) + D.text(335, 94, 'member / unique_ptr', { s: 11, c: '#cfe0ff' }));
  s += D.path('M182 75 L256 75', { c: '#ff9a1f', m: 'dgArrO' });
  s += D.part('viewer', D.rect(470, 40, 150, 70, 'sky', { r: 12 }) + D.text(545, 70, 'viewer', { s: 13, b: 1, c: '#fff' }) + D.text(545, 94, 'raw pointer / reference', { s: 11, c: '#d6f1ff' }));
  s += D.path('M468 75 L414 75', { c: '#27b4ff', m: 'dgArr', dash: 1 });
  s += D.part('rule', D.rect(60, 140, 520, 30, 'plain', { r: 8 }) + D.text(320, 160, 'one owner decides lifetime; viewers only borrow and must not outlive it', { s: 11, b: 1, c: '#ffc86b' }));
  return {
    svg: D.wrap(640, 184, s, 'مالك واحد يحدد عمر الجزء، ومراقب يستعير الوصول دون أن يملك.'),
    parts: {
      owner: 'المالك مسؤول عن إنشاء الجزء وتدميره. في C++ يكون عضوًا مباشرًا أو مؤشرًا مملوكًا.',
      owned: 'الجزء المملوك يعيش بقدر عمر مالكه، ولا يُحذف من مكان آخر.',
      viewer: 'المراقب يحمل مؤشرًا أو مرجعًا للاستعمال فقط، وعليه ألا يحاول حذفه وألا يبقى بعد زواله.',
      rule: 'سؤال الملكية: من يحذف هذا الكائن؟ الإجابة يجب أن تكون واحدة وواضحة.'
    }
  };
}]);

