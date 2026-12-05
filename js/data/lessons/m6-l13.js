/* Module 06 — Lesson 13: Destructor Execution in Inheritance */
window.LESSONS['m6-l13'] = {
  ar: 'تنفيذ دوال الهدم في الوراثة (Destructor Execution in Inheritance)',
  meta: { min: 30, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'يُهدم الكائن المشتق بترتيب <strong>معاكس تمامًا</strong> للبناء: جسم هادم المشتق، ثم أعضاؤه (عكس إعلانها)، ثم هادم الأساس. والخطر الأكبر: حذف كائن مشتق عبر مؤشر أساس بلا <code>virtual ~Base()</code> يؤدي لسلوك غير معرّف.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['حفظ ترتيب الهدم.', 'فهم لماذا يلزم الهادم الافتراضي.', 'حذف مشتق عبر مؤشر الأساس بأمان.', 'استعمال <code>= default</code> مع <code>virtual</code>.', 'ربط الهدم بإدارة الموارد (RAII).'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'ترتيب الهدم', head: ['الخطوة', 'ما يُهدم'], rows: [
        ['1', 'جسم هادم المشتق'],
        ['2', 'أعضاء المشتق (عكس الإعلان)'],
        ['3', 'هادم الأساس']
      ] },
      { t: 'callout', k: 'warn', title: 'تنبيه', h: 'أي صنف يُراد استعماله عبر مؤشر أساس يجب أن يكون هادمه <code>virtual</code>.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'ترتيب الهدم', code: String.raw`#include <iostream>
using namespace std;

struct Base { ~Base() { cout << "~Base "; } };
struct Part { ~Part() { cout << "~Part "; } };
struct Derived : Base {
    Part p;
    ~Derived() { cout << "~Derived "; }
};

int main() { { Derived d; } cout << endl; }`,
        output: '~Derived ~Part ~Base ',
        steps: ['يبدأ بجسم <code>~Derived</code>.', 'ثم العضو <code>p</code>.', 'ثم <code>~Base</code>. الناتج: <code>~Derived ~Part ~Base</code>.'],
        why: 'عكس البناء تمامًا.' },
      { t: 'h3', h: 'بلا virtual: مشكلة' },
      { t: 'code', level: 'INTERMEDIATE', title: 'هادم غير افتراضي', code: String.raw`#include <iostream>
using namespace std;

struct Base { ~Base() { cout << "~Base" << endl; } };
struct Derived : Base { ~Derived() { cout << "~Derived" << endl; } };

int main() {
    Derived* d = new Derived;
    delete d;                 // fine: static type is Derived
    // Base* b = new Derived; delete b;   // undefined behavior: ~Derived not run
}`,
        output: '~Derived\n~Base',
        steps: ['حذف عبر <code>Derived*</code> يعمل بشكل صحيح.', 'حذف عبر <code>Base*</code> بلا virtual سلوك غير معرّف.', 'الناتج: <code>~Derived</code> ثم <code>~Base</code>.'],
        why: 'الخطر ينشأ مع المؤشر للأساس.' },
      { t: 'h3', h: 'الحل' },
      { t: 'code', level: 'ADVANCED', title: 'virtual ~Base', code: String.raw`#include <iostream>
#include <memory>
using namespace std;

struct Base { virtual ~Base() { cout << "~Base" << endl; } };
struct Derived : Base {
    int* data = new int[3];
    ~Derived() override { delete[] data; cout << "~Derived (freed)" << endl; }
};

int main() {
    unique_ptr<Base> p = make_unique<Derived>();
}`,
        output: '~Derived (freed)\n~Base',
        steps: ['<code>unique_ptr&lt;Base&gt;</code> يحذف عبر الأساس.', 'بفضل virtual يُستدعى <code>~Derived</code> أولًا فيحرر المصفوفة.', 'الناتج: <code>~Derived (freed)</code> ثم <code>~Base</code>.'],
        why: 'بدون virtual يتسرب <code>data</code>.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm6a-order', title: 'Destructor Execution in Inheritance', cap: 'الهدم عكس البناء: المشتق ثم الأساس.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'مورد وملف', code: String.raw`#include <iostream>
using namespace std;

struct Resource { virtual ~Resource() { cout << "release base" << endl; } };
struct FileRes : Resource { ~FileRes() override { cout << "close file" << endl; } };

int main() {
    Resource* r = new FileRes;
    delete r;
}`,
        output: 'close file\nrelease base',
        steps: ['الإغلاق يتم لأن الهادم افتراضي.'],
        why: 'RAII يعتمد على الهدم الصحيح.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'الهادم الافتراضي', head: ['', 'بلا virtual', 'virtual'], rows: [
        ['حذف عبر مؤشر الأساس', 'سلوك غير معرّف', 'سليم'],
        ['التكلفة', 'لا شيء', 'مؤشر vtable']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'res', t: 'موارد', h: 'ملفات واتصالات.' },
        { ic: 'mem', t: 'ذاكرة', h: 'تحرير مصفوفات.' },
        { ic: 'ui', t: 'واجهة', h: 'حذف عناصر عبر الأساس.' },
        { ic: 'plugin', t: 'إضافات', h: 'حذف عبر واجهة.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`struct Base { ~Base() {} };
Base* b = new Derived; delete b;   // ✗`, why: 'سلوك غير معرّف.', right: String.raw`struct Base { virtual ~Base() = default; };   // ✓`, avoid: 'اجعل الهادم افتراضيًا.' },
      { t: 'fix', wrong: String.raw`~Derived() { delete data; }   // ✗ new[]`, why: 'حذف مصفوفة بـ delete.', right: String.raw`~Derived() { delete[] data; }   // ✓`, avoid: 'طابق new[] بـ delete[].' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['اجعل هادم الأساس متعدد الأشكال virtual.', 'استعمل unique_ptr بدل delete.', 'لا تُلقِ استثناءات من الهادم.', 'استعمل override للهادم.', 'اكتب = default حين لا حاجة لمنطق.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الهدم عكس البناء.', 'الهادم الافتراضي يحمي الحذف عبر الأساس.', 'unique_ptr يريح من delete.', 'RAII يعتمد على الهدم.', 'طابق new[] مع delete[].'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Access Control in Inheritance</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'أنشئ Base وDerived يطبعان عند الهدم وتحقق من الترتيب.',
      hint: 'المشتق أولًا.',
      solution: { h: 'الناتج <code>D B</code>.', code: String.raw`#include <iostream>
using namespace std;

struct B { ~B() { cout << "B"; } };
struct D : B { ~D() { cout << "D "; } };

int main() { { D d; } cout << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'اجعل الهادم افتراضيًا واحذف عبر <code>unique_ptr&lt;Base&gt;</code>.',
      hint: 'virtual.',
      solution: { h: 'الناتج <code>~D ~B</code>.', code: String.raw`#include <iostream>
#include <memory>
using namespace std;

struct B { virtual ~B() { cout << " ~B"; } };
struct D : B { ~D() override { cout << "~D"; } };

int main() { unique_ptr<B> p = make_unique<D>(); p.reset(); cout << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'ما الذي يحدث لـ <code>data</code> لو نُسي <code>virtual</code> في مثال التسريب؟',
      hint: 'هدم جزئي.',
      solution: { h: 'لا يُستدعى ~Derived فلا يُحرَّر data (تسريب)، والسلوك غير معرّف.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما ترتيب الهدم؟',
      options: ['المشتق ثم الأساس', 'الأساس ثم المشتق', 'عشوائي', 'متزامن'], answer: 0,
      explain: 'عكس البناء.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. عكس البناء.', 2: 'هذا الخيار لا يطابق القاعدة. عكس البناء.', 3: 'هذا الخيار لا يطابق القاعدة. عكس البناء.' } },
    { type: 'mcq', q: 'ما الحل للحذف عبر مؤشر أساس؟',
      options: ['هادم virtual', 'delete[]', 'static', 'friend'], answer: 0,
      explain: 'virtual.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. virtual.', 2: 'هذا الخيار لا يطابق القاعدة. virtual.', 3: 'هذا الخيار لا يطابق القاعدة. virtual.' } },
    { type: 'tf', q: 'الهادم غير الافتراضي آمن مع مؤشر الأساس.', answer: false,
      explain: 'سلوك غير معرّف.' },
    { type: 'tf', q: 'unique_ptr يستدعي الهادم الصحيح إذا كان virtual.', answer: true,
      explain: 'نعم.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct A { virtual ~A() { cout << "a"; } };
struct B : A { ~B() override { cout << "b"; } };
int main() { A* p = new B; delete p; cout << endl; }`,
      options: ['ba', 'ab', 'b', 'a'], answer: 0,
      explain: 'المشتق ثم الأساس.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. المشتق ثم الأساس.', 2: 'هذا الخيار لا يطابق القاعدة. المشتق ثم الأساس.', 3: 'هذا الخيار لا يطابق القاعدة. المشتق ثم الأساس.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`struct A { ~A() {} };
struct B : A { int* d = new int[2]; ~B() { delete[] d; } };
A* p = new B; delete p;`,
      options: ['هادم غير افتراضي', 'لا يُترجم', 'تسريع', 'لا مشكلة'], answer: 0,
      explain: 'لن يُنفذ ~B.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. لن يُنفذ ~B.', 2: 'هذا الخيار لا يطابق القاعدة. لن يُنفذ ~B.', 3: 'هذا الخيار لا يطابق القاعدة. لن يُنفذ ~B.' } },
    { type: 'complete', q: 'أكمل.', code: 'virtual ~Base() = ______;', accepted: ['default'],
      explain: 'default.' },
    { type: 'analysis', q: 'ما أهم قاعدة؟',
      options: ['هادم virtual للأساس', 'هادم private', 'لا هادم', 'static'], answer: 0,
      explain: 'أمان الحذف.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. أمان الحذف.', 2: 'هذا الخيار لا يطابق القاعدة. أمان الحذف.', 3: 'هذا الخيار لا يطابق القاعدة. أمان الحذف.' } },
    { type: 'thinking', q: 'لماذا الهدم عكس البناء؟',
      options: ['المشتق يعتمد على الأساس', 'للسرعة', 'للتسلية', 'قاعدة اعتباطية'], answer: 0,
      explain: 'يجب ألا يُهدم ما يحتاجه المشتق قبله.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. يجب ألا يُهدم ما يحتاجه المشتق قبله.', 2: 'هذا الخيار لا يطابق القاعدة. يجب ألا يُهدم ما يحتاجه المشتق قبله.', 3: 'هذا الخيار لا يطابق القاعدة. يجب ألا يُهدم ما يحتاجه المشتق قبله.' } }
  ]
};
