/* ==========================================================
   مكتبة الرسومات التوضيحية (SVG أصلية — كلها مرتبطة بمفاهيم OOP)
   كل رسم: { viewBox, svg, parts:{ key: 'شرح العنصر' } }
   العناصر ذات data-part قابلة للنقر/المرور لعرض شرحها.
   ========================================================== */
(function () {
  const COL = {
    blue: ['#0f2766', '#2f6bff', '#cfe0ff'],
    sky: ['#0b2a52', '#27b4ff', '#d6f1ff'],
    orange: ['#3a2108', '#ff9a1f', '#ffe0b3'],
    green: ['#0b3328', '#2fd09a', '#c8f7e6'],
    red: ['#3a1018', '#ff5d6c', '#ffd0d5'],
    plain: ['#0d1a3d', '#46619c', '#c3d2f5']
  };
  const defs =
    '<defs>' +
    '<marker id="dgArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M1 1l8 4-8 4z" fill="#27b4ff"/></marker>' +
    '<marker id="dgArrO" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M1 1l8 4-8 4z" fill="#ff9a1f"/></marker>' +
    '<marker id="dgTri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="12" markerHeight="12" orient="auto"><path d="M1 1.5L11 6 1 10.5z" fill="#070f27" stroke="#27b4ff" stroke-width="1.5"/></marker>' +
    '<marker id="dgDiaF" viewBox="0 0 16 12" refX="15" refY="6" markerWidth="16" markerHeight="12" orient="auto"><path d="M1 6l7-5 7 5-7 5z" fill="#27b4ff" stroke="#27b4ff"/></marker>' +
    '<marker id="dgDiaH" viewBox="0 0 16 12" refX="15" refY="6" markerWidth="16" markerHeight="12" orient="auto"><path d="M1 6l7-5 7 5-7 5z" fill="#070f27" stroke="#27b4ff" stroke-width="1.5"/></marker>' +
    '</defs>';

  const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const wrap = (w, h, inner, label) =>
    '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + e(label) + '" style="direction:ltr" font-family="JetBrains Mono, Consolas, monospace">' + defs + inner + '</svg>';

  function rect(x, y, w, h, c, o) {
    o = o || {};
    const k = COL[c || 'blue'];
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.r == null ? 12 : o.r) + '" fill="' + (o.fill || k[0]) + '" stroke="' + k[1] + '" stroke-width="' + (o.sw || 1.6) + '"' + (o.dash ? ' stroke-dasharray="6 5"' : '') + '/>';
  }
  function text(x, y, s, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.a || 'middle') + '" font-size="' + (o.s || 14) + '" fill="' + (o.c || '#e6efff') + '"' + (o.b ? ' font-weight="700"' : '') + (o.ar ? ' font-family="Cairo, Tajawal, sans-serif"' : '') + (o.ls ? ' letter-spacing="' + o.ls + '"' : '') + '>' + e(s) + '</text>';
  }
  const part = (k, inner) => '<g class="dg-part" data-part="' + k + '" tabindex="0" role="button">' + inner + '</g>';
  const line = (x1, y1, x2, y2, o) => {
    o = o || {};
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (o.c || '#27b4ff') + '" stroke-width="' + (o.w || 2) + '"' + (o.dash ? ' stroke-dasharray="6 6"' : '') + (o.m ? ' marker-end="url(#' + o.m + ')"' : '') + '/>';
  };
  const path = (d, o) => {
    o = o || {};
    return '<path d="' + d + '" fill="none" stroke="' + (o.c || '#27b4ff') + '" stroke-width="' + (o.w || 2) + '"' + (o.dash ? ' stroke-dasharray="6 6"' : '') + (o.m ? ' marker-end="url(#' + o.m + ')"' : '') + (o.ms ? ' marker-start="url(#' + o.ms + ')"' : '') + '/>';
  };
  /* صندوق UML: title, attrs[], methods[] */
  function uml(x, y, w, title, attrs, methods, c, key, o) {
    o = o || {};
    const k = COL[c || 'blue'], rh = 22, head = o.stereo ? 52 : 38;
    const ah = Math.max(1, attrs.length) * rh + 12, mh = Math.max(1, methods.length) * rh + 12;
    const h = head + ah + mh;
    let s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + k[0] + '" stroke="' + k[1] + '" stroke-width="1.6"/>';
    s += '<path d="M' + x + ' ' + (y + head) + 'v-' + (head - 12) + 'a12 12 0 0 1 12-12h' + (w - 24) + 'a12 12 0 0 1 12 12v' + (head - 12) + 'z" fill="' + k[1] + '" fill-opacity=".28"/>';
    if (o.stereo) s += text(x + w / 2, y + 19, o.stereo, { s: 11, c: k[2], ls: 1 });
    s += text(x + w / 2, y + (o.stereo ? 41 : 25), title, { s: 15, b: 1, c: '#fff' });
    s += '<line x1="' + x + '" y1="' + (y + head) + '" x2="' + (x + w) + '" y2="' + (y + head) + '" stroke="' + k[1] + '" stroke-opacity=".6"/>';
    attrs.forEach((a, i) => { s += text(x + 14, y + head + 22 + i * rh - 2, a, { a: 'start', s: 12.5, c: '#bcd6ff' }); });
    s += '<line x1="' + x + '" y1="' + (y + head + ah) + '" x2="' + (x + w) + '" y2="' + (y + head + ah) + '" stroke="' + k[1] + '" stroke-opacity=".6"/>';
    methods.forEach((m, i) => { s += text(x + 14, y + head + ah + 22 + i * rh - 2, m, { a: 'start', s: 12.5, c: '#ffd699' }); });
    const g = key ? part(key, s) : s;
    return { svg: g, h: h, w: w, x: x, y: y };
  }

  const D = {};

  /* ---------------- M1-L1 : أركان OOP الأربعة حول الـ Object ---------------- */
  D['oop-pillars'] = () => {
    const P = [
      ['Encapsulation', 'التغليف', 'enc', 'blue', 20, 60],
      ['Abstraction', 'التجريد', 'abs', 'sky', 450, 60],
      ['Inheritance', 'الوراثة', 'inh', 'orange', 20, 270],
      ['Polymorphism', 'تعدد الأشكال', 'pol', 'green', 450, 270]
    ];
    let s = '';
    P.forEach(p => { s += line(315, 190, p[4] + 80, p[5] + 36, { c: COL[p[3]][1], dash: 1, w: 1.8 }); });
    s += part('obj', '<circle cx="315" cy="190" r="62" fill="#14297a" stroke="#27b4ff" stroke-width="2"/><circle cx="315" cy="190" r="74" fill="none" stroke="#27b4ff" stroke-opacity=".35" stroke-dasharray="4 6"/>' + text(315, 186, 'Object', { s: 19, b: 1, c: '#fff' }) + text(315, 208, 'data + behavior', { s: 11, c: '#9fc3ff' }));
    P.forEach(p => {
      s += part(p[2], rect(p[4], p[5], 160, 72, p[3]) + text(p[4] + 80, p[5] + 32, p[0], { s: 15, b: 1, c: '#fff' }) + text(p[4] + 80, p[5] + 54, p[1], { s: 14, c: COL[p[3]][2], ar: 1 }));
    });
    return {
      svg: wrap(630, 380, s, 'الركائز الأربع لـ OOP حول الكائن'),
      parts: {
        obj: 'Object هو مركز كل شيء: يجمع البيانات (state) والدوال (behavior) في وحدة واحدة.',
        enc: 'Encapsulation: ربط البيانات بالدوال التي تعمل عليها، وإخفاء التفاصيل الداخلية بوضع الأعضاء في private.',
        abs: 'Abstraction: عرض ما يفعله الـ Object فقط (الواجهة) وإخفاء كيف يفعله.',
        inh: 'Inheritance: إنشاء class جديد يرث الصفات والدوال من class موجود (علاقة is-a).',
        pol: 'Polymorphism: نفس الاستدعاء ينتج سلوكًا مختلفًا بحسب النوع الحقيقي للـ Object.'
      }
    };
  };

  /* ---------------- M1-L2 : تشريح الـ Object ---------------- */
  D['object-anatomy'] = () => {
    let s = '';
    s += part('identity', rect(230, 20, 180, 44, 'orange') + text(320, 48, 'Identity: car1', { s: 14, b: 1, c: '#ffe0b3' }));
    s += part('obj', rect(120, 90, 400, 230, 'blue', { fill: '#0b1a47', r: 18 }));
    s += text(320, 118, 'Object : Car', { s: 15, b: 1, c: '#fff' });
    s += part('state', rect(145, 135, 170, 160, 'sky') + text(230, 160, 'State', { s: 14, b: 1, c: '#d6f1ff' }) + text(230, 178, '(data members)', { s: 10.5, c: '#8dbfe6' }) +
      text(160, 210, 'color = "red"', { a: 'start', s: 12.5, c: '#bcd6ff' }) + text(160, 235, 'speed = 40', { a: 'start', s: 12.5, c: '#bcd6ff' }) + text(160, 260, 'fuel  = 12.5', { a: 'start', s: 12.5, c: '#bcd6ff' }));
    s += part('behavior', rect(325, 135, 170, 160, 'orange') + text(410, 160, 'Behavior', { s: 14, b: 1, c: '#ffe0b3' }) + text(410, 178, '(member functions)', { s: 10.5, c: '#e0b070' }) +
      text(340, 210, 'accelerate()', { a: 'start', s: 12.5, c: '#ffd699' }) + text(340, 235, 'brake()', { a: 'start', s: 12.5, c: '#ffd699' }) + text(340, 260, 'refuel(x)', { a: 'start', s: 12.5, c: '#ffd699' }));
    s += path('M410 135 C410 110 230 110 230 135', { c: '#ff9a1f', m: 'dgArrO', dash: 1 });
    s += text(320, 82, 'behavior reads/changes state', { s: 10.5, c: '#e0b070' });
    s += part('msg', rect(550, 175, 70, 56, 'green') + text(585, 198, 'main()', { s: 13, b: 1, c: '#c8f7e6' }) + text(585, 218, 'caller', { s: 11, c: '#8fe0c0' }));
    s += line(550, 203, 500, 203, { c: '#2fd09a', m: 'dgArr', w: 2.2 });
    s += text(526, 196, 'car1.brake()', { s: 10, c: '#8fe0c0' });
    s += text(320, 345, 'Every object = Identity + State + Behavior', { s: 12, c: '#7f93c4' });
    return {
      svg: wrap(640, 360, s, 'تشريح الكائن: الهوية والحالة والسلوك'),
      parts: {
        obj: 'الـ Object وحدة واحدة تجمع الحالة والسلوك؛ ولا يُفترض أن يعدّل أحد الحالة إلا عبر السلوك.',
        identity: 'Identity: كل Object كيان مستقل له مكان فريد في الذاكرة، حتى لو تطابقت قيم بياناته مع Object آخر.',
        state: 'State: قيم الـ data members في لحظة معينة. تتغير بمرور الوقت (السرعة، الوقود…).',
        behavior: 'Behavior: ما يستطيع الـ Object فعله، أي الـ member functions التي تقرأ الحالة أو تغيّرها.',
        msg: 'الكود الخارجي لا يغيّر البيانات مباشرة؛ يُرسل «رسالة» أي يستدعي دالة (car1.brake()).'
      }
    };
  };

  /* ---------------- M1-L2 : إجرائي مقابل كائني ---------------- */
  D['proc-vs-oop'] = () => {
    let s = '';
    s += text(160, 24, 'Procedural', { s: 14, b: 1, c: '#ffc86b' });
    s += text(480, 24, 'Object-Oriented', { s: 14, b: 1, c: '#9fe0ff' });
    s += '<line x1="320" y1="14" x2="320" y2="300" stroke="#2c4180" stroke-dasharray="4 6"/>';
    /* left : data scattered + functions touching */
    s += part('pdata', rect(30, 50, 120, 44, 'red') + text(90, 70, 'accounts[]', { s: 12.5, b: 1 }) + text(90, 86, 'global data', { s: 10, c: '#ffb3bb' }));
    s += part('pdata', rect(30, 220, 120, 44, 'red') + text(90, 240, 'names[]', { s: 12.5, b: 1 }) + text(90, 256, 'global data', { s: 10, c: '#ffb3bb' }));
    s += part('pfunc', rect(200, 40, 100, 34, 'orange') + text(250, 62, 'deposit()', { s: 12.5, c: '#ffd699' }));
    s += part('pfunc', rect(200, 120, 100, 34, 'orange') + text(250, 142, 'withdraw()', { s: 12.5, c: '#ffd699' }));
    s += part('pfunc', rect(200, 200, 100, 34, 'orange') + text(250, 222, 'print()', { s: 12.5, c: '#ffd699' }));
    [[150, 66, 200, 57], [150, 70, 200, 137], [150, 238, 200, 217], [150, 80, 200, 217], [150, 240, 200, 150], [150, 66, 200, 140]].forEach(a => { s += line(a[0], a[1], a[2], a[3], { c: '#ff5d6c', w: 1.3 }); });
    s += text(160, 292, 'any function can touch any data', { s: 11, c: '#ff8f9b' });
    /* right : objects */
    s += part('obj', rect(360, 44, 120, 100, 'blue') + text(420, 66, 'Account A', { s: 13, b: 1 }) + '<line x1="360" y1="74" x2="480" y2="74" stroke="#2f6bff"/>' + text(420, 94, 'balance', { s: 11.5, c: '#bcd6ff' }) + '<line x1="360" y1="104" x2="480" y2="104" stroke="#2f6bff" stroke-opacity=".5"/>' + text(420, 124, 'deposit()', { s: 11.5, c: '#ffd699' }));
    s += part('obj', rect(500, 44, 120, 100, 'blue') + text(560, 66, 'Account B', { s: 13, b: 1 }) + '<line x1="500" y1="74" x2="620" y2="74" stroke="#2f6bff"/>' + text(560, 94, 'balance', { s: 11.5, c: '#bcd6ff' }) + '<line x1="500" y1="104" x2="620" y2="104" stroke="#2f6bff" stroke-opacity=".5"/>' + text(560, 124, 'deposit()', { s: 11.5, c: '#ffd699' }));
    s += part('obj', rect(430, 170, 120, 100, 'blue') + text(490, 192, 'Customer', { s: 13, b: 1 }) + '<line x1="430" y1="200" x2="550" y2="200" stroke="#2f6bff"/>' + text(490, 220, 'name', { s: 11.5, c: '#bcd6ff' }) + '<line x1="430" y1="230" x2="550" y2="230" stroke="#2f6bff" stroke-opacity=".5"/>' + text(490, 250, 'openAccount()', { s: 11.5, c: '#ffd699' }));
    s += line(490, 170, 430, 144, { c: '#27b4ff', m: 'dgArr' }); s += line(490, 170, 560, 144, { c: '#27b4ff', m: 'dgArr' });
    s += text(480, 292, 'data lives inside the object that owns it', { s: 11, c: '#8dd6ff' });
    return {
      svg: wrap(640, 306, s, 'مقارنة بين التصميم الإجرائي والكائني'),
      parts: {
        pdata: 'في الأسلوب الإجرائي البيانات غالبًا مصفوفات أو متغيرات عامة منفصلة عن الدوال، فأي دالة تستطيع تعديلها.',
        pfunc: 'الدوال مستقلة، وكل دالة تفترض شكل البيانات. إن تغير شكل البيانات وجب فحص كل الدوال.',
        obj: 'في OOP كل Object يملك بياناته ودواله، والتعامل معه يتم عبر واجهته فقط. التغيير داخل الـ class لا ينتشر خارجه.'
      }
    };
  };

  /* ---------------- M1-L3 : شجرة النماذج البرمجية ---------------- */
  D['paradigm-tree'] = () => {
    let s = '';
    s += part('root', rect(240, 10, 160, 44, 'blue') + text(320, 38, 'Programming Paradigms', { s: 13.5, b: 1, c: '#fff' }));
    s += part('imp', rect(70, 100, 150, 44, 'orange') + text(145, 128, 'Imperative', { s: 14, b: 1, c: '#ffe0b3' }));
    s += part('dec', rect(420, 100, 150, 44, 'sky') + text(495, 128, 'Declarative', { s: 14, b: 1, c: '#d6f1ff' }));
    s += path('M320 54 V76 H145 V100', { c: '#46619c' }) + path('M320 76 H495 V100', { c: '#46619c' });
    const kids = [['Procedural', 'proc', 'orange', 20], ['Object-Oriented', 'oop', 'orange', 140], ['Functional', 'fun', 'sky', 360], ['Logic', 'log', 'sky', 500]];
    kids.forEach(k => {
      const cx = k[3] + 60;
      s += part(k[1], rect(k[3], 200, 120, 52, k[2], k[1] === 'oop' ? { sw: 3, fill: '#4a2a08' } : {}) + text(cx, 232, k[0], { s: 12.5, b: 1, c: '#fff' }));
    });
    s += path('M145 144 V172 H80 V200', { c: '#46619c' }) + path('M145 172 H200 V200', { c: '#46619c' });
    s += path('M495 144 V172 H420 V200', { c: '#46619c' }) + path('M495 172 H560 V200', { c: '#46619c' });
    s += text(200, 276, 'C++ supports several paradigms at once', { s: 12, c: '#ffc86b' });
    s += text(80, 294, 'C, Pascal', { s: 10.5, c: '#8296c4' }) + text(200, 294, 'C++, Java, C#', { s: 10.5, c: '#8296c4' }) + text(420, 294, 'Haskell, Lisp', { s: 10.5, c: '#8296c4' }) + text(560, 294, 'Prolog', { s: 10.5, c: '#8296c4' });
    return {
      svg: wrap(640, 310, s, 'شجرة النماذج البرمجية'),
      parts: {
        root: 'Programming Paradigm = أسلوب في التفكير وتنظيم البرنامج. اللغة الواحدة قد تدعم عدة نماذج.',
        imp: 'Imperative: تكتب «كيف» تُنفَّذ الخطوات واحدة بعد الأخرى وتغيّر حالة البرنامج.',
        dec: 'Declarative: تصف «ماذا» تريد، وتترك التنفيذ للنظام.',
        proc: 'Procedural: ينظم الكود في دوال تعمل على بيانات (C مثالًا).',
        oop: 'Object-Oriented: ينظم الكود في كائنات تجمع البيانات والسلوك. هو موضوع هذا الكورس وهو من فرع Imperative.',
        fun: 'Functional: يبني البرنامج من دوال نقية دون تغيير حالة مشتركة.',
        log: 'Logic: يعرّف حقائق وقواعد ويستنتج منها النتائج (مثل Prolog).'
      }
    };
  };

  /* ---------------- M2-L1 : Class → Objects ---------------- */
  D['class-to-objects'] = () => {
    const c = uml(200, 10, 240, 'Car', ['- color : string', '- speed : int'], ['+ accelerate() : void', '+ getSpeed() : int'], 'blue', 'cls', { stereo: '«class» — blueprint' });
    let s = c.svg;
    const oy = 255;
    const objs = [['car1 : Car', '"red"', '40', 20], ['car2 : Car', '"blue"', '0', 230], ['car3 : Car', '"black"', '90', 440]];
    objs.forEach((o, i) => {
      s += path('M320 ' + (c.y + c.h) + ' C320 ' + (oy - 30) + ' ' + (o[3] + 90) + ' ' + (oy - 40) + ' ' + (o[3] + 90) + ' ' + (oy - 2), { c: '#27b4ff', m: 'dgArr', dash: 1 });
      s += part('o' + (i + 1), rect(o[3], oy, 180, 104, 'orange') + text(o[3] + 90, oy + 24, o[0], { s: 14, b: 1, c: '#fff' }) + '<line x1="' + o[3] + '" y1="' + (oy + 34) + '" x2="' + (o[3] + 180) + '" y2="' + (oy + 34) + '" stroke="#ff9a1f" stroke-opacity=".6"/>' +
        text(o[3] + 16, oy + 58, 'color = ' + o[1], { a: 'start', s: 12.5, c: '#bcd6ff' }) + text(o[3] + 16, oy + 80, 'speed = ' + o[2], { a: 'start', s: 12.5, c: '#bcd6ff' }));
    });
    s += text(320, 240, 'instantiate (3 times)', { s: 11, c: '#ffc86b' });
    return {
      svg: wrap(640, 380, s, 'Class واحد ينتج عدة Objects'),
      parts: {
        cls: 'الـ Class مجرد وصف (Blueprint): يحدد ما هي الصفات وما هي الدوال. لا يحجز ذاكرة للبيانات بحد ذاته.',
        o1: 'car1: Object حقيقي له نسخته الخاصة من color وspeed.',
        o2: 'car2: من نفس الـ Class لكن حالته مختلفة، وتغيير car1 لا يؤثر عليه.',
        o3: 'car3: يمكنك إنشاء أي عدد من الـ Objects من Class واحد.'
      }
    };
  };

  /* ---------------- M2-L1 : الذاكرة ---------------- */
  D['object-memory'] = () => {
    let s = '';
    s += text(160, 20, 'Stack — data of each object', { s: 12.5, b: 1, c: '#9fe0ff' });
    s += text(480, 20, 'Code segment — shared', { s: 12.5, b: 1, c: '#ffc86b' });
    s += part('stack', rect(30, 36, 260, 238, 'sky', { fill: '#08203f', r: 14 }));
    s += part('s1', rect(46, 52, 228, 96, 'blue') + text(160, 72, 's1  (Student)', { s: 12.5, b: 1, c: '#fff' }) +
      rect(60, 82, 100, 26, 'plain', { r: 6 }) + text(110, 100, 'id = 1', { s: 12, c: '#bcd6ff' }) + rect(166, 82, 94, 26, 'plain', { r: 6 }) + text(213, 100, 'gpa=3.8', { s: 12, c: '#bcd6ff' }) +
      text(110, 128, '0x7ffc…10', { s: 10.5, c: '#7f93c4' }) + text(213, 128, '+4 bytes', { s: 10.5, c: '#7f93c4' }));
    s += part('s2', rect(46, 164, 228, 96, 'blue') + text(160, 184, 's2  (Student)', { s: 12.5, b: 1, c: '#fff' }) +
      rect(60, 194, 100, 26, 'plain', { r: 6 }) + text(110, 212, 'id = 2', { s: 12, c: '#bcd6ff' }) + rect(166, 194, 94, 26, 'plain', { r: 6 }) + text(213, 212, 'gpa=3.2', { s: 12, c: '#bcd6ff' }) +
      text(110, 240, '0x7ffc…20', { s: 10.5, c: '#7f93c4' }) + text(213, 240, '+4 bytes', { s: 10.5, c: '#7f93c4' }));
    s += part('code', rect(350, 36, 260, 238, 'orange', { fill: '#2a1a06', r: 14 }) +
      rect(370, 62, 220, 40, 'orange', { r: 8 }) + text(480, 87, 'Student::study()', { s: 13, c: '#ffe0b3' }) +
      rect(370, 116, 220, 40, 'orange', { r: 8 }) + text(480, 141, 'Student::getGPA()', { s: 13, c: '#ffe0b3' }) +
      text(480, 196, 'machine code stored ONCE', { s: 11.5, c: '#e0b070' }) + text(480, 216, 'for the whole class', { s: 11.5, c: '#e0b070' }));
    s += path('M274 100 C310 100 320 84 366 84', { c: '#ff9a1f', m: 'dgArrO', dash: 1 });
    s += path('M274 212 C310 212 330 130 366 134', { c: '#ff9a1f', m: 'dgArrO', dash: 1 });
    s += text(320, 296, 'each object has its own data · all objects share the functions', { s: 11.5, c: '#8fa5d8' });
    return {
      svg: wrap(640, 312, s, 'تمثيل الكائنات في الذاكرة'),
      parts: {
        stack: 'عند كتابة Student s1; يُحجز في الذاكرة مكان يتسع لكل الـ data members فقط.',
        s1: 'حجم الـ Object ≈ مجموع أحجام أعضاء البيانات (مع إضافة padding للمحاذاة أحيانًا).',
        s2: 'Object آخر = مساحة منفصلة في الذاكرة ونسخة مستقلة من البيانات.',
        code: 'الدوال ليست مخزنة داخل كل Object؛ توجد نسخة واحدة من كودها، ويعرف الـ compiler لمن تعمل عبر المؤشر this.'
      }
    };
  };

  /* ---------------- M2-L2 : تقسيم الملفات والترجمة ---------------- */
  D['file-split'] = () => {
    let s = '';
    const f = (x, y, name, sub, c, key) => part(key, rect(x, y, 150, 62, c) + text(x + 75, y + 28, name, { s: 14, b: 1, c: '#fff' }) + text(x + 75, y + 48, sub, { s: 10.5, c: COL[c][2] }));
    s += f(20, 20, 'Student.h', 'declaration', 'blue', 'h');
    s += f(20, 120, 'Student.cpp', 'definition', 'orange', 'cpp');
    s += f(20, 220, 'main.cpp', 'usage', 'green', 'main');
    s += path('M170 51 H215 V151 H170', { c: '#46619c', dash: 1 }) + text(236, 104, '#include', { s: 10.5, c: '#8fa5d8' });
    s += path('M170 51 H260 V251 H170', { c: '#46619c', dash: 1 });
    s += part('obj', rect(330, 120, 120, 62, 'plain') + text(390, 148, 'Student.o', { s: 13, b: 1 }) + text(390, 168, 'object file', { s: 10.5, c: '#9fb4e6' }));
    s += part('obj', rect(330, 220, 120, 62, 'plain') + text(390, 248, 'main.o', { s: 13, b: 1 }) + text(390, 268, 'object file', { s: 10.5, c: '#9fb4e6' }));
    s += line(170, 151, 330, 151, { m: 'dgArr' }) + line(170, 251, 330, 251, { m: 'dgArr' });
    s += text(250, 143, 'compile', { s: 10.5, c: '#27b4ff' });
    s += part('link', rect(500, 160, 120, 62, 'sky') + text(560, 188, 'Linker', { s: 14, b: 1, c: '#fff' }) + text(560, 208, 'links the .o files', { s: 10, c: '#bfe6ff' }));
    s += path('M450 151 C480 151 480 180 500 184', { m: 'dgArr' }) + path('M450 251 C480 251 480 205 500 200', { m: 'dgArr' });
    s += part('exe', rect(500, 260, 120, 50, 'orange') + text(560, 290, 'program.exe', { s: 13, b: 1, c: '#ffe0b3' }));
    s += line(560, 222, 560, 260, { m: 'dgArrO', c: '#ff9a1f' });
    return {
      svg: wrap(640, 330, s, 'تقسيم الـ class إلى ملفات وكيف تتم ترجمتها'),
      parts: {
        h: 'ملف الـ header (.h): يحتوي تصريح الـ class (ما هي أعضاؤه) فقط. يُضمَّن في كل ملف يستخدم الـ class.',
        cpp: 'ملف الـ source (.cpp): يحتوي تعريف (تنفيذ) الدوال. يُترجم مرة واحدة فقط.',
        main: 'main.cpp يستخدم الـ class بعد #include للـ header، ولا يرى التنفيذ.',
        obj: 'كل ملف .cpp يُترجم منفردًا إلى object file. لذلك تعديل تنفيذ دالة لا يستلزم إعادة ترجمة كل المشروع.',
        link: 'الـ Linker يربط الـ object files ويحل استدعاءات الدوال إلى أماكن تعريفها.',
        exe: 'الناتج: برنامج تنفيذي واحد.'
      }
    };
  };

  /* ---------------- M2-L2 : رموز UML ---------------- */
  D['uml-notation'] = () => {
    const c = uml(30, 20, 300, 'BankAccount', ['- owner : string', '- balance : double', '# id : int'], ['+ deposit(amount : double) : void', '+ getBalance() : double {query}', '- validate(x : double) : bool'], 'blue', 'box', { });
    let s = c.svg;
    const R = [
      ['name', 8, 'Class name', 'sky'], ['attrs', 70, 'Attributes', 'sky'], ['meths', 150, 'Methods', 'orange'], ['vis', 240, 'Visibility', 'green']
    ];
    s += text(500, 30, 'Legend', { s: 13, b: 1, c: '#fff' });
    s += part('vis', rect(380, 50, 240, 150, 'green') + text(500, 76, 'Visibility symbols', { s: 12.5, b: 1, c: '#c8f7e6' }) +
      text(400, 108, '+  public', { a: 'start', s: 13, c: '#e6efff' }) + text(400, 138, '-  private', { a: 'start', s: 13, c: '#e6efff' }) + text(400, 168, '#  protected', { a: 'start', s: 13, c: '#e6efff' }));
    s += part('syntax', rect(380, 215, 240, 100, 'orange') + text(500, 240, 'Member syntax', { s: 12.5, b: 1, c: '#ffe0b3' }) +
      text(396, 268, 'name : type', { a: 'start', s: 12.5, c: '#bcd6ff' }) + text(396, 292, 'method(param : type) : return', { a: 'start', s: 10.5, c: '#ffd699' }));
    s += text(180, c.y + c.h + 30, 'Class diagram of one class', { s: 11, c: '#7f93c4' });
    return {
      svg: wrap(640, Math.max(c.h + 60, 340), s, 'قراءة صندوق UML للـ class'),
      parts: {
        box: 'صندوق UML من ثلاثة أقسام: الاسم، ثم الخصائص (Attributes)، ثم الدوال (Methods).',
        vis: '+ تعني public، و- تعني private، و# تعني protected. هي ما تقابل public/private/protected في C++.',
        syntax: 'نكتب النوع بعد النقطتين (على عكس C++ التي تكتب النوع قبل الاسم). هذا اصطلاح UML فقط.'
      }
    };
  };

  window.NGDiagrams = {
    /* تسجيل رسم جديد من ملف درس: NGDiagrams.register('id', () => ({svg, parts})) */
    register: (id, fn) => { D[id] = fn; },
    has: id => !!D[id],
    build: id => D[id] ? D[id]() : null,
    uml: uml, wrap: wrap, part: part, rect: rect, text: text, line: line, path: path, COL: COL
  };
  /* رسومات مسجّلة من ملفات الدروس قبل تحميل هذا الملف */
  (window.NG_DG || []).forEach(x => { D[x[0]] = x[1]; });
  window.NG_DG = { push: x => { D[x[0]] = x[1]; } };
})();
