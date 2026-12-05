/* رسومات إضافية للوحدة 2 (f): struct مقابل class، هيكل المشروع، نظرة UML على التطبيقات الخمسة */

(window.NG_DG = window.NG_DG || []).push(['m2f-struct-class', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(160, 22, 'struct', { s: 15, b: 1, c: '#ffc86b' });
  s += D.text(480, 22, 'class', { s: 15, b: 1, c: '#9fe0ff' });
  s += '<line x1="320" y1="10" x2="320" y2="300" stroke="#2c4180" stroke-dasharray="4 6"/>';
  s += D.part('s-members', D.rect(40, 44, 240, 110, 'orange') + D.text(160, 68, 'members', { s: 12, b: 1, c: '#ffe0b3' }) +
    D.rect(60, 80, 200, 28, 'plain', { r: 8 }) + D.text(160, 99, 'x, y  → public', { s: 12.5, c: '#c3d2f5' }) +
    D.rect(60, 114, 200, 28, 'plain', { r: 8, dash: 1 }) + D.text(160, 133, 'default = public', { s: 11, c: '#ffd699' }));
  s += D.part('c-members', D.rect(360, 44, 240, 110, 'sky') + D.text(480, 68, 'members', { s: 12, b: 1, c: '#d6f1ff' }) +
    D.rect(380, 80, 200, 28, 'plain', { r: 8 }) + D.text(480, 99, 'x, y  → private', { s: 12.5, c: '#c3d2f5' }) +
    D.rect(380, 114, 200, 28, 'plain', { r: 8, dash: 1 }) + D.text(480, 133, 'default = private', { s: 11, c: '#bfe6ff' }));
  s += D.part('s-inh', D.rect(40, 180, 240, 74, 'orange') + D.text(160, 204, 'struct D : B', { s: 13, b: 1, c: '#fff' }) +
    D.text(160, 230, 'inheritance → public', { s: 12, c: '#ffd699' }));
  s += D.part('c-inh', D.rect(360, 180, 240, 74, 'sky') + D.text(480, 204, 'class D : B', { s: 13, b: 1, c: '#fff' }) +
    D.text(480, 230, 'inheritance → private', { s: 12, c: '#bfe6ff' }));
  s += D.part('same', D.rect(150, 268, 340, 28, 'green', { r: 14 }) + D.text(320, 287, 'everything else is identical', { s: 12, b: 1, c: '#c8f7e6' }));
  return {
    svg: D.wrap(640, 306, s, 'الفرق الوحيد بين struct و class في C++: الوصول الافتراضي'),
    parts: {
      's-members': 'في struct أي عضو لا تكتب له محدد وصول يكون public.',
      'c-members': 'في class أي عضو لا تكتب له محدد وصول يكون private.',
      's-inh': 'عند الوراثة بلا كتابة محدد: struct يرث public.',
      'c-inh': 'عند الوراثة بلا كتابة محدد: class يرث private.',
      same: 'الاثنان يدعمان الدوال والـ constructors والوراثة والـ virtual والـ templates بلا أي فرق آخر.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m2f-project-tree', function () {
  const D = NGDiagrams;
  let s = '';
  const dir = (x, y, name) => D.part('dir', D.rect(x, y, 150, 34, 'orange', { r: 9 }) + D.text(x + 75, y + 22, name, { s: 13, b: 1, c: '#ffe0b3' }));
  const file = (x, y, name, k) => D.part(k, D.rect(x, y, 150, 30, k === 'hdr' ? 'blue' : (k === 'src' ? 'sky' : 'green'), { r: 8 }) + D.text(x + 75, y + 20, name, { s: 12, c: '#e6efff' }));
  s += D.part('root', D.rect(250, 8, 150, 36, 'plain') + D.text(325, 31, 'library_app/', { s: 13, b: 1, c: '#fff' }));
  s += dir(20, 90, 'include/library/') + dir(250, 90, 'src/') + dir(480, 90, 'tests/ , build/');
  s += D.path('M325 44 V66 H95 V90', { c: '#46619c' }) + D.path('M325 66 H325 V90', { c: '#46619c' }) + D.path('M325 66 H555 V90', { c: '#46619c' });
  ['Book.h', 'Member.h', 'Loan.h'].forEach((n, i) => { s += file(20, 146 + i * 42, n, 'hdr'); s += D.path('M95 124 V' + (146 + i * 42 - 0), { c: '#46619c', dash: 1 }); });
  ['Book.cpp', 'Member.cpp', 'Loan.cpp', 'main.cpp'].forEach((n, i) => { s += file(250, 146 + i * 42, n, n === 'main.cpp' ? 'main' : 'src'); });
  s += D.part('tests', D.rect(480, 146, 150, 30, 'plain', { r: 8 }) + D.text(555, 166, 'build artifacts', { s: 11.5, c: '#9fb4e6' }));
  s += D.text(95, 290, 'public interface', { s: 10.5, c: '#8fa5d8' }) + D.text(325, 330, 'implementation + entry point', { s: 10.5, c: '#8fa5d8' });
  s += D.path('M170 160 C210 160 210 160 250 160', { c: '#27b4ff', dash: 1, m: 'dgArr' });
  s += D.text(210, 152, '#include', { s: 9.5, c: '#8fa5d8' });
  return {
    svg: D.wrap(650, 345, s, 'هيكل مشروع C++ منظم: headers في include وتنفيذ في src'),
    parts: {
      root: 'جذر المشروع: يضم كل شيء، وعادة يحتوي أيضًا ملف الإعداد (CMakeLists.txt أو Makefile).',
      dir: 'المجلدات تفصل الواجهة (include) عن التنفيذ (src) عن الاختبارات والناتج المبني.',
      hdr: 'Header واحد لكل class: يحتوي تصريح الـ class وواجهته العامة، ويُضمَّن بمسار ثابت مثل #include "library/Book.h".',
      src: 'ملف .cpp مقابل لكل header: يحتوي تعريفات الدوال، ويُترجم مرة واحدة إلى object file.',
      main: 'main.cpp نقطة الدخول: يضمّن الـ headers التي يحتاجها فقط ويجمع الأجزاء.',
      tests: 'الاختبارات والملفات المبنية خارج src حتى لا تختلط بالمصدر.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m2f-five-classes', function () {
  const D = NGDiagrams;
  let s = '';
  const box = (x, y, t, a, m, c, k) => D.uml(x, y, 190, t, a, m, c, k).svg;
  s += box(10, 10, 'Student', ['- id : int', '- name : string', '- gpa : double'], ['+ setGpa(g)', '+ print() const'], 'blue', 'student');
  s += box(225, 10, 'BankAccount', ['- owner : string', '- balance : double'], ['+ deposit(x) : bool', '+ withdraw(x) : bool'], 'sky', 'account');
  s += box(440, 10, 'Product', ['- name : string', '- price : double', '- stock : int'], ['+ sell(n) : bool', '+ restock(n)'], 'orange', 'product');
  s += box(118, 200, 'Employee', ['- name : string', '- baseSalary : double'], ['+ raise(pct) : bool', '+ netSalary() const'], 'green', 'employee');
  s += box(333, 200, 'Rectangle', ['- w : double', '- h : double'], ['+ area() const', '+ scale(f) : bool'], 'plain', 'rect');
  s += D.text(325, 372, 'five independent classes: private state, small public interface', { s: 11.5, c: '#8fa5d8' });
  return {
    svg: D.wrap(650, 385, s, 'مخطط UML للأصناف الخمسة في تطبيقات الوحدة'),
    parts: {
      student: 'Student: الحالة خاصة، والمعدل لا يُقبل إلا بين 0 و4 عبر setGpa.',
      account: 'BankAccount: الرصيد لا يتغير إلا بـ deposit/withdraw بعد التحقق.',
      product: 'Product: المخزون لا ينقص عن صفر ولا يُباع إلا ما هو متاح.',
      employee: 'Employee: الراتب الأساسي موجب، والعلاوة بنسبة محددة منطقيًا.',
      rect: 'Rectangle: الأبعاد دائمًا غير سالبة، وscale يرفض معاملًا غير موجب.'
    }
  };
}]);
