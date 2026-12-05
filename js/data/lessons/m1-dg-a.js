/* رسومات إضافية للوحدة 1 (a) — تُسجَّل عبر الطابور وتُنفَّذ لاحقًا بعد تحميل diagrams.js */
(window.NG_DG = window.NG_DG || []).push(['m1a-same-task', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(320, 22, 'Same task: sum of squares of the even numbers', { s: 13, b: 1, c: '#fff' });
  s += D.part('input', D.rect(14, 110, 96, 70, 'plain') + D.text(62, 138, 'input', { s: 12, c: '#9fb4e6' }) + D.text(62, 160, '1 2 3 4 5 6', { s: 12, b: 1 }));
  s += D.part('imp', D.rect(170, 40, 300, 62, 'orange') + D.text(320, 64, 'Imperative / Procedural', { s: 13, b: 1, c: '#ffe0b3' }) + D.text(320, 88, 'for + if + total += x*x', { s: 12, c: '#ffd699' }));
  s += D.part('fun', D.rect(170, 118, 300, 62, 'sky') + D.text(320, 142, 'Functional', { s: 13, b: 1, c: '#d6f1ff' }) + D.text(320, 166, 'filter(even) → map(square) → sum', { s: 12, c: '#bfe6ff' }));
  s += D.part('oop', D.rect(170, 196, 300, 62, 'blue') + D.text(320, 220, 'Object-Oriented', { s: 13, b: 1, c: '#cfe0ff' }) + D.text(320, 244, 'stats.add(x) ... stats.result()', { s: 12, c: '#bcd6ff' }));
  s += D.part('out', D.rect(530, 110, 96, 70, 'green') + D.text(578, 138, 'result', { s: 12, c: '#8fe0c0' }) + D.text(578, 162, '56', { s: 20, b: 1, c: '#c8f7e6' }));
  [71, 149, 227].forEach(y => { s += D.path('M110 145 C140 145 140 ' + y + ' 170 ' + y, { m: 'dgArr' }); s += D.path('M470 ' + y + ' C500 ' + y + ' 500 145 530 145', { c: '#2fd09a', m: 'dgArr' }); });
  s += D.text(320, 285, 'Different thinking, identical result', { s: 11.5, c: '#8fa5d8' });
  return {
    svg: D.wrap(640, 300, s, 'ثلاث طرق مختلفة لحل نفس المسألة'),
    parts: {
      input: 'نفس المدخلات تُعطى للأساليب الثلاثة: 1 2 3 4 5 6.',
      imp: 'Imperative: نكتب الخطوات بالتفصيل (حلقة وشرط ومتغير يتغير) ونحرّك حالة البرنامج بأنفسنا.',
      fun: 'Functional: نصف التحويلات المتتالية على البيانات (اختر الزوجي، ربّعه، اجمعه) دون تغيير متغيرات مشتركة.',
      oop: 'Object-Oriented: نضع الحالة والعمليات في كائن، ونتعامل معه عبر دواله فقط.',
      out: 'النتيجة واحدة (4 + 16 + 36 = 56) رغم اختلاف طريقة التفكير.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m1a-ripple', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(160, 20, 'Procedural: field added', { s: 13, b: 1, c: '#ffc86b' });
  s += D.text(480, 20, 'OOP: field added', { s: 13, b: 1, c: '#9fe0ff' });
  s += '<line x1="320" y1="10" x2="320" y2="290" stroke="#2c4180" stroke-dasharray="4 6"/>';
  s += D.part('pstruct', D.rect(60, 40, 200, 44, 'red') + D.text(160, 68, 'struct Account + isFrozen', { s: 12.5, b: 1 }));
  const fn = ['deposit()', 'withdraw()', 'transfer()', 'report()', 'interest()'];
  fn.forEach((f, i) => {
    const x = 14 + (i % 3) * 100, y = 130 + Math.floor(i / 3) * 70;
    s += D.part('pfn', D.rect(x, y, 92, 40, 'orange') + D.text(x + 46, y + 25, f, { s: 10.5, c: '#ffd699' }));
    s += D.line(160, 84, x + 46, y, { c: '#ff5d6c', w: 1.4, m: 'dgArr' });
  });
  s += D.text(160, 285, 'every function must be reviewed', { s: 11, c: '#ff8f9b' });
  s += D.part('ocls', D.rect(380, 40, 200, 150, 'blue') + D.text(480, 62, 'class Account', { s: 13, b: 1, c: '#fff' }) +
    D.rect(396, 74, 168, 34, 'red', { r: 8 }) + D.text(480, 96, '- isFrozen : bool (new)', { s: 11.5 }) +
    D.rect(396, 118, 168, 56, 'orange', { r: 8 }) + D.text(480, 140, 'withdraw() ← edit here', { s: 11.5, c: '#ffd699' }) + D.text(480, 160, 'deposit(), transfer() ...', { s: 11, c: '#ffd699' }));
  s += D.part('oout', D.rect(410, 215, 140, 38, 'green') + D.text(480, 239, 'callers unchanged', { s: 12, c: '#c8f7e6' }));
  s += D.line(480, 190, 480, 215, { c: '#2fd09a', m: 'dgArr' });
  s += D.text(480, 285, 'one place changes, interface stays', { s: 11, c: '#8dd6ff' });
  return {
    svg: D.wrap(640, 300, s, 'أثر إضافة حقل جديد في التصميم الإجرائي مقابل الكائني'),
    parts: {
      pstruct: 'إضافة حقل (مثل isFrozen) إلى struct مكشوف تعني أن أي دالة تلمس الحساب قد تحتاج إلى فحصه.',
      pfn: 'كل دالة معرضة للنسيان: دالة واحدة لا تفحص الحقل الجديد = ثغرة (سحب من حساب مجمّد).',
      ocls: 'في الـ class الدوال العامة هي المسار الوحيد لتعديل الحالة، فالقاعدة الجديدة توضع داخلها.',
      oout: 'الكود الخارجي لا يتغير، لأن واجهة الـ class (أسماء الدوال ومعاملاتها) ثابتة.'
    }
  };
}]);
