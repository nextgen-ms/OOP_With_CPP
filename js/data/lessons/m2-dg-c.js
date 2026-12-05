/* رسومات إضافية للوحدة 2 (c): protected / مصفوفة الوصول / كائنات متعددة في الذاكرة */

/* ---------- m2c-protected-flow : من يصل إلى ماذا (public / protected / private) ---------- */
(window.NG_DG = window.NG_DG || []).push(['m2c-protected-flow', function () {
  const D = NGDiagrams;
  let s = '';
  /* Base class */
  s += D.part('base',
    D.rect(190, 10, 260, 150, 'blue') +
    D.text(320, 34, 'Account', { s: 16, b: 1, c: '#fff' }) +
    '<line x1="190" y1="44" x2="450" y2="44" stroke="#2f6bff" stroke-opacity=".6"/>');
  s += D.part('pub', D.rect(204, 54, 232, 30, 'green', { r: 8 }) + D.text(220, 74, '+ deposit()', { a: 'start', s: 13, c: '#c8f7e6' }) + D.text(424, 74, 'public', { a: 'end', s: 10.5, c: '#8fe0c0' }));
  s += D.part('prot', D.rect(204, 90, 232, 30, 'orange', { r: 8 }) + D.text(220, 110, '# balance', { a: 'start', s: 13, c: '#ffe0b3' }) + D.text(424, 110, 'protected', { a: 'end', s: 10.5, c: '#e0b070' }));
  s += D.part('priv', D.rect(204, 126, 232, 28, 'red', { r: 8 }) + D.text(220, 145, '- pin', { a: 'start', s: 13, c: '#ffd0d5' }) + D.text(424, 145, 'private', { a: 'end', s: 10.5, c: '#ff9aa3' }));
  /* Derived class */
  s += D.part('derived', D.rect(190, 270, 260, 64, 'sky') + D.text(320, 296, 'SavingsAccount', { s: 15, b: 1, c: '#fff' }) + D.text(320, 317, ': public Account', { s: 11.5, c: '#bfe6ff' }));
  s += D.path('M320 270 V164', { c: '#27b4ff', m: 'dgTri' });
  /* derived -> protected (allowed) */
  s += D.path('M190 290 H160 V105 H200', { c: '#2fd09a', m: 'dgArr', w: 2.2 });
  s += D.text(150, 200, 'allowed', { a: 'end', s: 11, c: '#8fe0c0' });
  /* derived -> private (blocked) */
  s += D.path('M190 318 H110 V140 H200', { c: '#ff5d6c', dash: 1, w: 2 });
  s += D.text(100, 230, 'blocked', { a: 'end', s: 11, c: '#ff8f9b' });
  s += D.text(100, 245, 'private', { a: 'end', s: 11, c: '#ff8f9b' });
  /* outside */
  s += D.part('outside', D.rect(520, 60, 100, 58, 'plain') + D.text(570, 86, 'main()', { s: 14, b: 1, c: '#fff' }) + D.text(570, 106, 'outside code', { s: 10.5, c: '#9fb4e6' }));
  s += D.path('M520 69 H436', { c: '#2fd09a', m: 'dgArr', w: 2.2 });
  s += D.path('M520 100 H470 V105 H440', { c: '#ff5d6c', dash: 1, w: 2 });
  s += D.text(500, 56, 'ok', { s: 11, c: '#8fe0c0' });
  s += D.text(560, 138, 'blocked', { s: 11, c: '#ff8f9b' });
  s += D.text(320, 356, '+ everyone     # the class and its derived classes     - the class only', { s: 11, c: '#7f93c4' });
  return {
    svg: D.wrap(640, 366, s, 'من يستطيع الوصول إلى أعضاء public وprotected وprivate'),
    parts: {
      base: 'الـ Account هو الـ base class: يحدد ثلاثة مستويات وصول لأعضائه.',
      pub: 'public: يراها الجميع، بما فيهم main() والـ derived classes. هي واجهة الـ class.',
      prot: 'protected: يراها الـ class نفسه والـ classes المشتقة منه فقط. الكود الخارجي (main) لا يراها.',
      priv: 'private: لا يراها إلا الـ class نفسه. حتى الـ derived class لا تصل إليها مباشرة.',
      derived: 'SavingsAccount ترث من Account، فتصل إلى public وprotected عبر كائناتها، لكن ليس إلى private.',
      outside: 'الكود الخارجي يصل إلى public فقط. محاولة الوصول إلى balance تعطي خطأ ترجمة.'
    }
  };
}]);

/* ---------- m2c-access-matrix : مصفوفة الوصول ---------- */
(window.NG_DG = window.NG_DG || []).push(['m2c-access-matrix', function () {
  const D = NGDiagrams;
  const cols = [['cpub', 'public', 'green'], ['cprot', 'protected', 'orange'], ['cpriv', 'private', 'red']];
  const rows = [
    ['rself', 'داخل نفس الـ class', [1, 1, 1]],
    ['rfriend', 'friend', [1, 1, 1]],
    ['rderived', 'derived class', [1, 1, 0]],
    ['routside', 'الكود الخارجي', [1, 0, 0]]
  ];
  const x0 = 20, lw = 190, cw = 140, y0 = 20, rh = 56;
  let s = '';
  s += D.text(x0 + lw / 2, y0 + 30, 'Who is accessing?', { s: 12, c: '#7f93c4' });
  cols.forEach((c, i) => {
    const x = x0 + lw + i * cw;
    s += D.part(c[0], D.rect(x + 4, y0 + 4, cw - 8, 40, c[2], { r: 10 }) + D.text(x + cw / 2, y0 + 30, c[1], { s: 14, b: 1, c: '#fff' }));
  });
  rows.forEach((r, ri) => {
    const y = y0 + 52 + ri * rh;
    s += D.part(r[0], D.rect(x0, y + 4, lw - 8, rh - 8, 'blue', { r: 10 }) + D.text(x0 + (lw - 8) / 2, y + rh / 2 + 6, r[1], { s: 13, b: 1, c: '#fff', ar: 1 }));
    r[2].forEach((ok, ci) => {
      const x = x0 + lw + ci * cw;
      s += D.rect(x + 4, y + 4, cw - 8, rh - 8, ok ? 'green' : 'red', { r: 10, fill: ok ? '#0b3328' : '#3a1018' });
      s += D.text(x + cw / 2, y + rh / 2 + 9, ok ? '✓' : '✗', { s: 26, b: 1, c: ok ? '#2fd09a' : '#ff5d6c' });
    });
  });
  s += D.text(320, y0 + 52 + rows.length * rh + 22, 'friend preview: access granted explicitly by the class itself', { s: 11, c: '#7f93c4' });
  return {
    svg: D.wrap(640, y0 + 52 + rows.length * rh + 40, s, 'مصفوفة الوصول بين المحددات الثلاثة وأنواع الكود المختلفة'),
    parts: {
      cpub: 'public: متاح للجميع دون استثناء.',
      cprot: 'protected: متاح للـ class وfriends والـ derived classes، ممنوع على الكود الخارجي.',
      cpriv: 'private: متاح للـ class نفسه وfriends فقط.',
      rself: 'دوال الـ class نفسه ترى كل أعضائه، وهذا يشمل أعضاء كائن آخر من نفس الـ class.',
      rfriend: 'friend: دالة أو class يمنحه الـ class الوصول صراحة (سنشرحه في الوحدة الخامسة).',
      rderived: 'الـ derived class ترى public وprotected في الـ base، ولا ترى private.',
      routside: 'الكود الخارجي (مثل main) لا يرى إلا public.'
    }
  };
}]);

/* ---------- m2c-objects-array : كائنات متعددة في vector ---------- */
(window.NG_DG = window.NG_DG || []).push(['m2c-objects-array', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(100, 18, 'Stack', { s: 12.5, b: 1, c: '#9fe0ff' });
  s += D.text(440, 18, 'Heap — one contiguous block', { s: 12.5, b: 1, c: '#ffc86b' });
  s += D.part('vec',
    D.rect(20, 30, 170, 120, 'sky') +
    D.text(105, 54, 'vector<Student>', { s: 12.5, b: 1, c: '#fff' }) +
    D.rect(34, 66, 142, 24, 'plain', { r: 6 }) + D.text(105, 83, 'data  = 0x5a10', { s: 11.5, c: '#bcd6ff' }) +
    D.rect(34, 94, 142, 24, 'plain', { r: 6 }) + D.text(105, 111, 'size = 3', { s: 11.5, c: '#bcd6ff' }) +
    D.rect(34, 122, 142, 22, 'plain', { r: 6 }) + D.text(105, 138, 'capacity = 4', { s: 11, c: '#bcd6ff' }));
  const cx = 250, cw = 94;
  const names = [['Sara', '3.8'], ['Omar', '3.2'], ['Lina', '3.9']];
  names.forEach((n, i) => {
    const x = cx + i * cw;
    s += D.part('el' + i, D.rect(x, 40, cw - 6, 82, 'orange') + D.text(x + (cw - 6) / 2, 62, '[' + i + ']', { s: 11, c: '#e0b070' }) + D.text(x + (cw - 6) / 2, 84, n[0], { s: 13, b: 1, c: '#fff' }) + D.text(x + (cw - 6) / 2, 106, 'gpa ' + n[1], { s: 11.5, c: '#bcd6ff' }));
  });
  s += D.part('spare', D.rect(cx + 3 * cw, 40, cw - 6, 82, 'plain', { dash: 1 }) + D.text(cx + 3 * cw + (cw - 6) / 2, 86, 'spare', { s: 12, c: '#7f93c4' }) + D.text(cx + 3 * cw + (cw - 6) / 2, 104, 'capacity', { s: 10.5, c: '#6f84b8' }));
  s += D.path('M176 78 C215 78 215 70 246 74', { c: '#ff9a1f', m: 'dgArrO', dash: 1 });
  /* pointer */
  s += D.part('ptr', D.rect(250, 190, 150, 40, 'green') + D.text(325, 215, 'Student* p = &v[1]', { s: 12, b: 1, c: '#c8f7e6' }));
  s += D.path('M325 190 V126', { c: '#2fd09a', m: 'dgArr', w: 2.2 });
  /* realloc note */
  s += D.part('realloc', D.rect(430, 170, 190, 62, 'red') + D.text(525, 194, 'push_back when full', { s: 11.5, b: 1, c: '#ffd0d5' }) + D.text(525, 214, 'new block → old p dangles', { s: 10.5, c: '#ff9aa3' }));
  s += D.text(320, 262, 'elements sit side by side · each element is an independent object', { s: 11, c: '#7f93c4' });
  return {
    svg: D.wrap(640, 276, s, 'تخزين كائنات متعددة في vector داخل ذاكرة متصلة'),
    parts: {
      vec: 'كائن الـ vector نفسه صغير (مؤشر + size + capacity) ويعيش في الـ stack. البيانات الفعلية في الـ heap.',
      el0: 'العنصر 0: كائن Student كامل بحالته الخاصة.',
      el1: 'العنصر 1: كائن مستقل؛ تعديله لا يغير العنصرين الآخرين.',
      el2: 'العنصر 2: العناصر متجاورة في الذاكرة، مما يجعل المرور عليها سريعًا.',
      spare: 'مساحة محجوزة مسبقًا (capacity) لم تُستخدم بعد، فتجنب إعادة التخصيص مع كل push_back.',
      ptr: 'مؤشر إلى عنصر داخل الـ vector. يظل صالحًا فقط ما دام الـ vector لم يُعد تخصيص ذاكرته.',
      realloc: 'عند امتلاء السعة وإضافة عنصر جديد، ينقل الـ vector كل العناصر إلى كتلة جديدة، فتصبح المؤشرات والمراجع القديمة غير صالحة (dangling).'
    }
  };
}]);
