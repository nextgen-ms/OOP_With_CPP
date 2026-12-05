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
