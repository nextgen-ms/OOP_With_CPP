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
