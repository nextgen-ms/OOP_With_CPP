/* رسومات إضافية للوحدة 2 (b): دروس الوصول لأعضاء الـ class والـ public والـ private */

/* ---- m2-l6: العامل . مقابل العامل -> ---- */
(window.NG_DG = window.NG_DG || []).push(['m2b-dot-arrow', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.part('obj', D.rect(40, 40, 200, 120, 'orange') + D.text(140, 64, 's : Student', { s: 14, b: 1, c: '#fff' }) +
    '<line x1="40" y1="74" x2="240" y2="74" stroke="#ff9a1f" stroke-opacity=".6"/>' +
    D.text(56, 102, 'id   = 101', { a: 'start', s: 13, c: '#bcd6ff' }) + D.text(56, 126, 'name = "Sara"', { a: 'start', s: 13, c: '#bcd6ff' }) +
    D.text(140, 150, '0x1000', { s: 10.5, c: '#e0b070' }));
  s += D.part('ptr', D.rect(40, 230, 120, 56, 'sky') + D.text(100, 254, 'p', { s: 15, b: 1, c: '#fff' }) + D.text(100, 274, '= 0x1000', { s: 11.5, c: '#bfe6ff' }));
  s += D.part('ref', D.rect(190, 230, 100, 56, 'green') + D.text(240, 254, 'r', { s: 15, b: 1, c: '#fff' }) + D.text(240, 274, 'alias of s', { s: 11, c: '#8fe0c0' }));
  s += D.path('M100 230 C100 200 120 190 130 162', { m: 'dgArr' });
  s += D.path('M240 230 C250 200 220 190 200 162', { c: '#2fd09a', m: 'dgArr', dash: 1 });
  s += D.part('dot', D.rect(340, 40, 280, 58, 'blue') + D.text(480, 64, 'object / reference', { s: 12, c: '#9fb4e6' }) + D.text(480, 86, 's.name     r.name', { s: 14, b: 1, c: '#fff' }));
  s += D.part('arrow', D.rect(340, 118, 280, 58, 'sky') + D.text(480, 142, 'pointer', { s: 12, c: '#9fb4e6' }) + D.text(480, 164, 'p->name', { s: 14, b: 1, c: '#fff' }));
  s += D.part('deref', D.rect(340, 196, 280, 58, 'orange') + D.text(480, 220, 'same thing, written the long way', { s: 11.5, c: '#e0b070' }) + D.text(480, 242, '(*p).name', { s: 14, b: 1, c: '#ffe0b3' }));
  s += D.text(480, 282, 'p->name  ≡  (*p).name', { s: 12.5, c: '#ffc86b' });
  return {
    svg: D.wrap(640, 300, s, 'الفرق بين العامل النقطة والسهم'),
    parts: {
      obj: 'الـ Object نفسه في الذاكرة (هنا عنوانه 0x1000). كل الوصول الصحيح ينتهي عنده.',
      ptr: 'المؤشر p يخزن عنوان الـ Object ولا يحمل بياناته. يجب أن يشير إلى كائن حي قبل أن نستخدمه.',
      ref: 'المرجع r اسم بديل لنفس الـ Object، ولذلك نستعمل معه النقطة تمامًا كالكائن.',
      dot: 'العامل النقطة . يُستخدم مع الكائن أو المرجع مباشرة.',
      arrow: 'العامل السهم -> يُستخدم مع المؤشر: يتبع العنوان ثم يصل للعضو.',
      deref: 'p->name هو اختصار لـ (*p).name: فك المؤشر أولًا ثم النقطة. الأقواس ضرورية لأن النقطة أعلى أولوية من *.'
    }
  };
}]);

/* ---- m2-l7: واجهة public ---- */
(window.NG_DG = window.NG_DG || []).push(['m2b-public-iface', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.part('client', D.rect(10, 90, 120, 120, 'green') + D.text(70, 134, 'Client', { s: 14, b: 1, c: '#fff' }) + D.text(70, 156, 'main()', { s: 12, c: '#8fe0c0' }) + D.text(70, 178, 'other classes', { s: 10.5, c: '#8fe0c0' }));
  s += D.part('class', D.rect(200, 20, 410, 260, 'blue', { fill: '#0b1a47', r: 18 }) + D.text(405, 46, 'class BankAccount', { s: 14, b: 1, c: '#fff' }));
  s += D.part('public', D.rect(214, 62, 140, 200, 'orange') + D.text(284, 86, 'public', { s: 13, b: 1, c: '#ffe0b3' }) + D.text(284, 104, 'the interface', { s: 10.5, c: '#e0b070' }) +
    D.text(224, 140, 'deposit()', { a: 'start', s: 12.5, c: '#ffd699' }) + D.text(224, 170, 'withdraw()', { a: 'start', s: 12.5, c: '#ffd699' }) + D.text(224, 200, 'getBalance()', { a: 'start', s: 12.5, c: '#ffd699' }) + D.text(224, 230, 'owner()', { a: 'start', s: 12.5, c: '#ffd699' }));
  s += D.part('private', D.rect(412, 62, 186, 200, 'plain', { dash: 1 }) + D.text(505, 86, 'private', { s: 13, b: 1, c: '#c3d2f5' }) + D.text(505, 104, 'the hidden details', { s: 10.5, c: '#8aa0d8' }) +
    D.text(424, 140, 'balance_', { a: 'start', s: 12.5, c: '#9fb4e6' }) + D.text(424, 170, 'history_', { a: 'start', s: 12.5, c: '#9fb4e6' }) + D.text(424, 200, 'validate()', { a: 'start', s: 12.5, c: '#9fb4e6' }));
  s += D.path('M130 150 H214', { c: '#2fd09a', m: 'dgArr', w: 2.4 });
  s += D.path('M354 160 H412', { c: '#ff9a1f', m: 'dgArrO', dash: 1 });
  s += D.text(405, 296, 'clients talk to the interface only; the details can change freely', { s: 11, c: '#8fa5d8' });
  return {
    svg: D.wrap(640, 310, s, 'الواجهة العامة تفصل الـ client عن تفاصيل التنفيذ'),
    parts: {
      client: 'أي كود خارج الـ class. لا يرى إلا ما أعلنه الـ class public.',
      class: 'الـ class يحدد بنفسه ما يظهر وما يختفي.',
      public: 'الواجهة (Interface): قائمة صغيرة ومستقرة من العمليات التي يعد الـ class بها الآخرين. كل عنصر هنا التزام يصعب سحبه لاحقًا.',
      private: 'التفاصيل الداخلية: البيانات والدوال المساعدة. يمكن تغييرها أو حذفها دون كسر أي client.'
    }
  };
}]);

/* ---- m2-l8: جدار private ---- */
(window.NG_DG = window.NG_DG || []).push(['m2b-private-wall', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.part('outside', D.rect(10, 20, 130, 90, 'green') + D.text(75, 52, 'outside code', { s: 12.5, b: 1, c: '#fff' }) + D.text(75, 76, 'acc.balance_ = -5', { s: 10.5, c: '#ffb3bb' }) + D.text(75, 96, 'acc.deposit(50)', { s: 10.5, c: '#8fe0c0' }));
  s += D.part('class', D.rect(220, 10, 400, 290, 'blue', { fill: '#0b1a47', r: 18 }) + D.text(420, 34, 'class Account', { s: 14, b: 1, c: '#fff' }));
  s += D.part('gate', D.rect(232, 56, 130, 60, 'orange') + D.text(297, 82, 'deposit()', { s: 13, b: 1, c: '#ffe0b3' }) + D.text(297, 102, 'checks, then writes', { s: 10, c: '#e0b070' }));
  s += D.part('wall', '<rect x="206" y="130" width="24" height="160" rx="4" fill="#3a1018" stroke="#ff5d6c"/>' + D.text(218, 215, '✗', { s: 18, b: 1, c: '#ff5d6c' }));
  s += D.part('data', D.rect(250, 140, 150, 80, 'plain', { dash: 1 }) + D.text(325, 168, 'private data', { s: 12, c: '#c3d2f5' }) + D.text(325, 196, 'balance_', { s: 14, b: 1, c: '#fff' }));
  s += D.part('helper', D.rect(250, 232, 150, 54, 'plain', { dash: 1 }) + D.text(325, 256, 'private helper', { s: 11, c: '#c3d2f5' }) + D.text(325, 276, 'isValid(x)', { s: 12.5, b: 1, c: '#fff' }));
  s += D.part('peer', D.rect(440, 56, 164, 100, 'sky') + D.text(522, 80, 'other : Account', { s: 12.5, b: 1, c: '#fff' }) + D.text(522, 106, 'balance_ = 900', { s: 12, c: '#bfe6ff' }) + D.text(522, 138, 'visible to Account code', { s: 9.5, c: '#8dd6ff' }));
  s += D.path('M140 90 H206', { c: '#ff5d6c', dash: 1 }) + D.text(168, 82, '✗', { s: 14, b: 1, c: '#ff5d6c' });
  s += D.path('M140 66 C180 40 200 80 232 82', { c: '#2fd09a', m: 'dgArr', w: 2.2 });
  s += D.path('M297 116 V140', { c: '#ff9a1f', m: 'dgArrO' });
  s += D.path('M362 86 C400 86 420 100 440 100', { c: '#27b4ff', m: 'dgArr', dash: 1 });
  return {
    svg: D.wrap(640, 316, s, 'private: جدار يمنع الخارج، ويسمح لكود الـ class نفسه'),
    parts: {
      outside: 'كود خارجي لا ينتمي للـ class: يستطيع استدعاء الدوال public فقط.',
      class: 'حدود الـ class. كل ما بداخله يستطيع رؤية كل أعضاء الـ class حتى private.',
      wall: 'مستوى private: يرفض المترجم أي وصول من الخارج بخطأ ترجمة (compile error) قبل تشغيل البرنامج.',
      gate: 'الدالة public هي البوابة: تتحقق من صحة العملية ثم تغيّر الحالة الخاصة.',
      data: 'البيانات الخاصة لا يعدّلها إلا كود الـ class، فيتحكم في صحتها.',
      helper: 'دالة مساعدة private: تفصيلة داخلية لا تُعرض للعالم.',
      peer: 'private على مستوى الـ class لا الكائن: دالة داخل Account تستطيع قراءة balance_ لكائن Account آخر.'
    }
  };
}]);
