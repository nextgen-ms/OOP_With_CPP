/* رسومات الوحدة 4 (a): مدخل التغليف وإخفاء البيانات */

(window.NG_DG = window.NG_DG || []).push(['m4a-capsule', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(150, 18, 'exposed struct', { s: 12, b: 1, c: '#ff9aa6' });
  s += D.text(490, 18, 'encapsulated class', { s: 12, b: 1, c: '#7ff0c5' });
  /* left: data open to every caller */
  s += D.part('open', D.rect(20, 30, 260, 150, 'red', { r: 10, dash: 1 }) +
    D.text(150, 56, 'struct Account', { s: 13, b: 1, c: '#fff' }) +
    D.rect(60, 70, 180, 34, 'plain', { r: 6 }) + D.text(150, 92, 'double balance', { s: 12, b: 1, c: '#ffe0b3' }) +
    D.rect(60, 114, 180, 34, 'plain', { r: 6 }) + D.text(150, 136, 'bool frozen', { s: 12, b: 1, c: '#ffe0b3' }) +
    D.text(150, 168, 'no rule lives here', { s: 11, c: '#ff8f9b' }));
  s += D.part('callersOpen',
    D.rect(20, 200, 80, 30, 'blue', { r: 7 }) + D.text(60, 220, 'main()', { s: 11, b: 1, c: '#fff' }) +
    D.rect(110, 200, 80, 30, 'blue', { r: 7 }) + D.text(150, 220, 'report()', { s: 11, b: 1, c: '#fff' }) +
    D.rect(200, 200, 80, 30, 'blue', { r: 7 }) + D.text(240, 220, 'audit()', { s: 11, b: 1, c: '#fff' }) +
    D.path('M60 198 L90 108', { c: '#ff5d6c', m: 'dgArr' }) +
    D.path('M150 198 L150 152', { c: '#ff5d6c', m: 'dgArr' }) +
    D.path('M240 198 L210 108', { c: '#ff5d6c', m: 'dgArr' }));
  /* right: capsule */
  s += D.part('capsule', D.rect(350, 30, 280, 150, 'green', { r: 40 }) +
    D.text(490, 54, 'class Account', { s: 13, b: 1, c: '#fff' }) +
    D.rect(400, 66, 180, 56, 'plain', { r: 6, dash: 1 }) +
    D.text(490, 86, 'private: balance_', { s: 11.5, b: 1, c: '#ffe0b3' }) +
    D.text(490, 106, 'private: frozen_', { s: 11.5, b: 1, c: '#ffe0b3' }) +
    D.text(490, 146, 'rules checked inside', { s: 11, c: '#7ff0c5' }) +
    D.text(490, 164, 'deposit  withdraw  balance', { s: 10.5, b: 1, c: '#c8f7e6' }));
  s += D.part('callersGate',
    D.rect(350, 200, 80, 30, 'blue', { r: 7 }) + D.text(390, 220, 'main()', { s: 11, b: 1, c: '#fff' }) +
    D.rect(440, 200, 80, 30, 'blue', { r: 7 }) + D.text(480, 220, 'report()', { s: 11, b: 1, c: '#fff' }) +
    D.rect(530, 200, 80, 30, 'blue', { r: 7 }) + D.text(570, 220, 'audit()', { s: 11, b: 1, c: '#fff' }) +
    D.path('M390 198 L420 166', { c: '#2fd09a', m: 'dgArr' }) +
    D.path('M480 198 L480 172', { c: '#2fd09a', m: 'dgArr' }) +
    D.path('M570 198 L545 166', { c: '#2fd09a', m: 'dgArr' }));
  s += D.part('rule', D.rect(60, 250, 520, 30, 'plain', { r: 8 }) +
    D.text(320, 270, 'data and the code that guards it live together; callers use only the public edge', { s: 11, b: 1, c: '#ffc86b' }));
  return {
    svg: D.wrap(640, 292, s, 'مقارنة بين struct مكشوف يصل إليه أي دالة مباشرة، وصنف مغلَّف تحيط به واجهة عامة تمر منها الدوال إلى البيانات الخاصة'),
    parts: {
      open: 'في الـ struct المكشوف الحقول كلها عامة. من يكتب الكود يستطيع أن يضع أي قيمة، والصنف نفسه لا يعرف ما حدث.',
      callersOpen: 'كل دالة تصل إلى الحقول مباشرة: main و report و audit. إن اختل شرط (مثل رصيد سالب) فلا يُعرف أي منها فعل ذلك، والبحث يشمل البرنامج كله.',
      capsule: 'في الصنف المغلَّف تبقى البيانات خاصة، والدوال العامة (deposit و withdraw و balance) هي الحدّ الوحيد. القواعد مكتوبة داخل الصنف مرة واحدة.',
      callersGate: 'الدوال الخارجية تخاطب الواجهة فقط. إن أخطأت دالة فالأخطاء محصورة في أقل مكان ممكن: دوال الصنف.',
      rule: 'التغليف يجمع البيانات والكود الذي يحميها في وحدة واحدة، ويجعل الواجهة العامة الباب الوحيد إليها.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m4a-hiding', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(90, 18, 'client code', { s: 12, b: 1, c: '#fff' });
  s += D.text(300, 18, 'public interface', { s: 12, b: 1, c: '#8fd8ff' });
  s += D.text(530, 18, 'hidden implementation', { s: 12, b: 1, c: '#ffc86b' });
  s += D.part('client', D.rect(20, 40, 140, 100, 'blue', { r: 10 }) +
    D.text(90, 70, 'acc.deposit(50)', { s: 11.5, b: 1, c: '#fff' }) +
    D.text(90, 94, 'acc.balance()', { s: 11.5, b: 1, c: '#fff' }) +
    D.text(90, 122, 'acc.balance_ = 9', { s: 11, b: 1, c: '#ff9aa6' }));
  s += D.path('M162 70 L228 70', { c: '#27b4ff', m: 'dgArr' });
  s += D.path('M162 94 L228 94', { c: '#27b4ff', m: 'dgArr' });
  s += D.part('wall', D.rect(232, 30, 140, 120, 'sky', { r: 10 }) +
    D.text(302, 62, 'deposit()', { s: 12, b: 1, c: '#fff' }) +
    D.text(302, 88, 'withdraw()', { s: 12, b: 1, c: '#fff' }) +
    D.text(302, 114, 'balance()', { s: 12, b: 1, c: '#fff' }) +
    D.text(302, 138, 'public', { s: 10.5, c: '#8fd8ff' }));
  s += D.path('M374 90 L428 90', { c: '#ff9a1f', m: 'dgArrO' });
  s += D.part('hidden', D.rect(432, 30, 190, 120, 'orange', { r: 10 }) +
    D.text(527, 62, 'private', { s: 11, c: '#e0b070' }) +
    D.text(527, 88, 'long balance_', { s: 12, b: 1, c: '#ffe0b3' }) +
    D.text(527, 114, 'checks, logging', { s: 12, b: 1, c: '#ffe0b3' }));
  /* blocked access */
  s += D.part('blocked', D.path('M90 142 L90 190 L527 190 L527 152', { c: '#ff5d6c', dash: 1 }) +
    D.rect(250, 176, 120, 28, 'red', { r: 14 }) + D.text(310, 195, 'error: private', { s: 11, b: 1, c: '#fff' }));
  s += D.part('rule', D.rect(60, 224, 520, 30, 'plain', { r: 8 }) +
    D.text(320, 244, 'the client sees what the object does, never how it stores it', { s: 11, b: 1, c: '#ffc86b' }));
  return {
    svg: D.wrap(640, 266, s, 'العميل يستدعي دوال الواجهة العامة فقط، أما التنفيذ الخاص خلفها فمحجوب، والوصول المباشر إلى الحقل الخاص يعطي خطأ ترجمة'),
    parts: {
      client: 'كود العميل يستعمل الكائن عبر دوال. محاولة كتابة acc.balance_ مباشرة مرفوضة وقت الترجمة.',
      wall: 'الواجهة العامة هي ما نعد به المستخدمين. تبقى ثابتة حتى لو تغير ما وراءها.',
      hidden: 'التنفيذ الخاص يتغير بحرية: نوع الحقل، طريقة الحفظ، التحقق، التسجيل، دون أن يلمس كود العميل.',
      blocked: 'المسار المباشر إلى الحقل الخاص مغلق: يرفضه المترجم بخطأ "is private within this context".',
      rule: 'الإخفاء يعني أن يعتمد العميل على الواجهة لا على التفاصيل، فتتغير التفاصيل متى شئنا.'
    }
  };
}]);

