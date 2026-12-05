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
