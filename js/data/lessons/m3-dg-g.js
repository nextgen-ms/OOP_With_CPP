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
