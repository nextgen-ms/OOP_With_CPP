/* Module 06 — Lesson 15: Function Hiding */
window.LESSONS['m6-l15'] = {
  ar: 'إخفاء الدوال (Function Hiding)',
  meta: { min: 30, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'إذا عرّف المشتق دالة باسم <code>f</code> فإن <strong>كل</strong> الدوال المسماة <code>f</code> في الأساس تُخفى (ولو بتوقيع مختلف). هذا يفاجئ كثيرين. وهو يختلف عن إعادة التعريف (override) التي تتطلب <code>virtual</code> وتوقيعًا مطابقًا.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['فهم أن الإخفاء يكون بالاسم لا بالتوقيع.', 'الوصول للمخفية بـ <code>Base::f</code>.', 'إعادة إظهارها بـ <code>using Base::f</code>.', 'التمييز بين hiding وoverriding.', 'التعرف على تحذير -Woverloaded-virtual.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'الإخفاء بالاسم: أي دالة بنفس الاسم في المشتق تحجب كل نسخ هذا الاسم في الأساس، حتى المحمَّلة بتوقيعات أخرى.' },
      { t: 'table', cap: 'الإخفاء مقابل override', head: ['', 'Hiding', 'Overriding'], rows: [
        ['يحتاج virtual', 'لا', 'نعم'],
        ['التوقيع', 'أي', 'مطابق'],
        ['البت', 'وقت الترجمة', 'وقت التشغيل']
      ] }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'الإخفاء', code: String.raw`#include <iostream>
using namespace std;

struct Base {
    void f(int) const { cout << "Base::f(int)" << endl; }
    void f(double) const { cout << "Base::f(double)" << endl; }
};
struct D : Base {
    void f(const char*) const { cout << "D::f(const char*)" << endl; }
};

int main() {
    D d;
    d.f("x");
    // d.f(1);        // error: both Base::f hidden
    d.Base::f(1);
}`,
        output: 'D::f(const char*)\nBase::f(int)',
        steps: ['<code>D::f</code> أخفت <code>Base::f(int)</code> و<code>Base::f(double)</code>.', 'نصل للمخفية بـ <code>Base::f</code>.', 'الناتج: <code>D::f(const char*)</code> ثم <code>Base::f(int)</code>.'],
        why: 'الاسم هو ما يُخفى.' },
      { t: 'h3', h: 'إظهارها بـ using' },
      { t: 'code', level: 'INTERMEDIATE', title: 'using Base::f', code: String.raw`#include <iostream>
using namespace std;

struct Base {
    void f(int) const { cout << "int" << endl; }
};
struct D : Base {
    using Base::f;                       // bring Base::f back
    void f(double) const { cout << "double" << endl; }
};

int main() {
    D d;
    d.f(1);
    d.f(1.5);
}`,
        output: 'int\ndouble',
        steps: ['<code>using Base::f</code> يضيف <code>f(int)</code> للتحميل الزائد.', 'النداءان يختاران الأنسب.', 'الناتج: <code>int</code> ثم <code>double</code>.'],
        why: 'الحل المعتاد للإخفاء غير المقصود.' },
      { t: 'h3', h: 'الإخفاء مع virtual' },
      { t: 'code', level: 'ADVANCED', title: 'توقيع مختلف يخفي ولا يعيد التعريف', code: String.raw`#include <iostream>
using namespace std;

struct Base { virtual void g(int) const { cout << "Base::g(int)" << endl; } virtual ~Base() = default; };
struct D : Base { void g(double) const { cout << "D::g(double)" << endl; } };   // different signature

int main() {
    D d;
    const Base& b = d;
    b.g(1);                 // Base::g(int): not overridden
    d.g(1);                 // D::g(double): hides Base::g
}`,
        output: 'Base::g(int)\nD::g(double)',
        steps: ['التوقيع مختلف (double) فلا override ويصبح إخفاءً.', 'عبر <code>Base&amp;</code> يستدعي النسخة الأصلية.', 'عبر <code>D</code> تُستدعى <code>g(double)</code> بعد تحويل 1.', 'الناتج: <code>Base::g(int)</code> ثم <code>D::g(double)</code>.'],
        why: 'اكتب <code>override</code> لينبهك المترجم.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm6a-hierarchy', title: 'Function Hiding', cap: 'دالة بنفس الاسم في المشتق تخفي كل دوال الأساس بذلك الاسم.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'طابعة', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Printer {
    void print(int v) const { cout << "int " << v << endl; }
    void print(const string& s) const { cout << "str " << s << endl; }
};
struct ColorPrinter : Printer {
    using Printer::print;
    void print(double d) const { cout << "dbl " << d << endl; }
};

int main() {
    ColorPrinter c;
    c.print(3);
    c.print(2.5);
    c.print(string("hi"));
}`,
        output: 'int 3\ndbl 2.5\nstr hi',
        steps: ['<code>using</code> تحفظ النسخ الموروثة مع الجديدة.'],
        why: 'ممارسة سليمة عند الإضافة.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'مقارنة', head: ['المفهوم', 'تحميل زائد', 'إخفاء', 'override'], rows: [
        ['نطاق واحد', 'نعم', 'لا', 'لا'],
        ['نطاقان', 'لا', 'نعم', 'نعم'],
        ['virtual', 'لا', 'لا', 'نعم']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'lib', t: 'مكتبات', h: 'توسيع صنف دون فقد دوال الأساس.' },
        { ic: 'bug', t: 'أخطاء', h: 'دالة جديدة تحجب القديمة.' },
        { ic: 'api', t: 'واجهة', h: 'using لاستعادة التحميل الزائد.' },
        { ic: 'virt', t: 'virtual', h: 'override للتأكيد.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`struct D : Base { void f(const char*) {} };
D d; d.f(1);   // ✗ f(int) مخفية`, why: 'الإخفاء بالاسم.', right: String.raw`using Base::f;   // ✓`, avoid: 'استعمل using.' },
      { t: 'fix', wrong: String.raw`void g(double) const;   // يظن override ✗`, why: 'لا يتطابق التوقيع.', right: String.raw`void g(int) const override;   // ✓`, avoid: 'اكتب override.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['استعمل using لاستعادة التحميل الزائد.', 'اكتب override.', 'لا تعرّف دالة بنفس اسم الأساس دون قصد.', 'فعّل التحذيرات.', 'سمّ الدوال بوضوح.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الإخفاء بالاسم.', 'Base::f تصل للمخفية.', 'using Base::f تعيدها.', 'override يتطلب virtual وتوقيعًا مطابقًا.', 'التحذيرات تكشف الأخطاء.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Function Overriding</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اجعل المشتق يخفي <code>f(int)</code> ثم استدعِ نسخة الأساس بـ <code>Base::f</code>.',
      hint: 'النطاق.',
      solution: { h: 'الناتج <code>base</code>.', code: String.raw`#include <iostream>
using namespace std;

struct B { void f(int) const { cout << "base" << endl; } };
struct D : B { void f(const char*) const {} };

int main() { D d; d.B::f(1); }` } },
    { type: 'practical', level: 'متوسط',
      q: 'أعد إظهار <code>f(int)</code> بـ using وأضف <code>f(double)</code>.',
      hint: 'using.',
      solution: { h: 'الناتج <code>int</code>.', code: String.raw`#include <iostream>
using namespace std;

struct B { void f(int) const { cout << "int" << endl; } };
struct D : B { using B::f; void f(double) const { cout << "double" << endl; } };

int main() { D d; d.f(1); }` } },
    { type: 'practical', level: 'متقدم',
      q: 'ما الفرق بين hiding وoverriding؟',
      hint: 'virtual.',
      solution: { h: 'الإخفاء بالاسم ويُحسم وقت الترجمة، أما override فيتطلب virtual وتوقيعًا مطابقًا ويُحسم وقت التشغيل.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الذي يُخفى عند تعريف دالة بنفس الاسم في المشتق؟',
      options: ['كل دوال الأساس بذلك الاسم', 'الدالة المطابقة فقط', 'لا شيء', 'الأساس كله'], answer: 0,
      explain: 'بالاسم.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. بالاسم.', 2: 'هذا الخيار لا يطابق القاعدة. بالاسم.', 3: 'هذا الخيار لا يطابق القاعدة. بالاسم.' } },
    { type: 'mcq', q: 'كيف نعيدها؟',
      options: ['using Base::f', 'friend', 'static', 'virtual'], answer: 0,
      explain: 'using.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. using.', 2: 'هذا الخيار لا يطابق القاعدة. using.', 3: 'هذا الخيار لا يطابق القاعدة. using.' } },
    { type: 'tf', q: 'الإخفاء يتطلب virtual.', answer: false,
      explain: 'لا.' },
    { type: 'tf', q: 'override يتطلب توقيعًا مطابقًا.', answer: true,
      explain: 'نعم.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct B { void f(int) const { cout << "B"; } };
struct D : B { using B::f; void f(double) const { cout << "D"; } };
int main() { D d; d.f(1); d.f(1.0); cout << endl; }`,
      options: ['BD', 'DB', 'BB', 'DD'], answer: 0,
      explain: 'int للأساس وdouble للمشتق.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. int للأساس وdouble للمشتق.', 2: 'هذا الخيار لا يطابق القاعدة. int للأساس وdouble للمشتق.', 3: 'هذا الخيار لا يطابق القاعدة. int للأساس وdouble للمشتق.' } },
    { type: 'error', q: 'لماذا خطأ ترجمة؟', code: String.raw`struct B { void f(int) {} };
struct D : B { void f(const char*) {} };
int main() { D d; d.f(1); }`,
      options: ['f(int) مخفية', 'لأن struct', 'لأن int', 'لا خطأ'], answer: 0,
      explain: 'الإخفاء.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. الإخفاء.', 2: 'هذا الخيار لا يطابق القاعدة. الإخفاء.', 3: 'هذا الخيار لا يطابق القاعدة. الإخفاء.' } },
    { type: 'complete', q: 'أكمل.', code: 'using ______::f;', accepted: ['B'],
      explain: 'اسم الأساس.' },
    { type: 'analysis', q: 'لماذا نكتب override؟',
      options: ['لكشف عدم التطابق', 'للسرعة', 'لإخفاء', 'لتحميل زائد'], answer: 0,
      explain: 'تحقق المترجم.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تحقق المترجم.', 2: 'هذا الخيار لا يطابق القاعدة. تحقق المترجم.', 3: 'هذا الخيار لا يطابق القاعدة. تحقق المترجم.' } },
    { type: 'thinking', q: 'ما أثر الإخفاء على التحميل الزائد؟',
      options: ['يحجب كل النسخ الموروثة', 'لا أثر', 'يضيف نسخًا', 'يحذف المشتق'], answer: 0,
      explain: 'إلا مع using.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. إلا مع using.', 2: 'هذا الخيار لا يطابق القاعدة. إلا مع using.', 3: 'هذا الخيار لا يطابق القاعدة. إلا مع using.' } }
  ]
};
