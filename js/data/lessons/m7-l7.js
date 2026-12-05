/* Module 07 — Lesson 07: Function Overriding */
window.LESSONS['m7-l7'] = {
  ar: 'إعادة تعريف الدوال في التعدد الشكلي (Function Overriding)',
  meta: { min: 35, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'رأينا override في وحدة الوراثة. هنا نركز على <strong>القواعد الدقيقة</strong> التي تقرر هل ستُعيد الدالة التعريف فعلًا أم تتحول إلى دالة جديدة تخفي الأساس: التوقيع الكامل، <code>const</code>، القيم الافتراضية للمعاملات، والوصول، وإعادة التعريف جزئيًا.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['معرفة شروط التطابق الدقيقة.', 'كشف الأخطاء بـ <code>override</code>.', 'فخ القيم الافتراضية للمعاملات.', 'إعادة التعريف مع تغيير مستوى الوصول.', 'استدعاء نسخة الأساس لتوسيع السلوك.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'ما يجب أن يتطابق', head: ['العنصر', 'مطلوب'], rows: [
        ['الاسم', 'نفسه'],
        ['قائمة المعاملات', 'نفسها'],
        ['<code>const</code>', 'نفسه'],
        ['النوع المرجعي (&/&&)', 'نفسه'],
        ['الإرجاع', 'نفسه أو covariant']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'اكتب <code>override</code> دائمًا. أي اختلاف بسيط يتحول بدونها إلى دالة جديدة لا تُعيد التعريف.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'فخ const', code: String.raw`#include <iostream>
using namespace std;

struct A { virtual void f() const { cout << "A::f" << endl; } virtual ~A() = default; };
struct B : A {
    void f() { cout << "B::f (not an override)" << endl; }      // missing const: a NEW function
};

int main() {
    B b;
    const A& r = b;
    r.f();            // calls A::f
    b.f();            // calls B::f
}`,
        output: 'A::f\nB::f (not an override)',
        steps: ['<code>f</code> في <code>B</code> بلا <code>const</code> دالة مختلفة.', 'عبر المرجع للأساس تُستدعى نسخة الأساس.', 'الناتج: <code>A::f</code> ثم <code>B::f (not an override)</code>. لو كتبنا <code>override</code> لظهر الخطأ فورًا.'],
        why: '<code>override</code> كانت ستوقف الترجمة هنا.' },
      { t: 'h3', h: 'فخ القيم الافتراضية' },
      { t: 'code', level: 'INTERMEDIATE', title: 'الافتراضي يُحسم بالنوع الساكن', code: String.raw`#include <iostream>
using namespace std;

struct A { virtual void f(int x = 1) const { cout << "A " << x << endl; } virtual ~A() = default; };
struct B : A { void f(int x = 2) const override { cout << "B " << x << endl; } };

int main() {
    B b;
    const A& r = b;
    r.f();          // B::f body, but A's default argument
    b.f();          // B::f with B's default
}`,
        output: 'B 1\nB 2',
        steps: ['الدالة تُحسم بالنوع الحقيقي لكن القيمة الافتراضية تُحسم بالنوع الساكن.', 'عبر <code>A&amp;</code> نحصل على جسم <code>B</code> مع قيمة <code>1</code>.', 'الناتج: <code>B 1</code> ثم <code>B 2</code>.'],
        why: 'لا تغيّر القيم الافتراضية في المشتقات.' },
      { t: 'h3', h: 'تغيير مستوى الوصول' },
      { t: 'code', level: 'ADVANCED', title: 'الوصول لا يُحسم ديناميكيًا', code: String.raw`#include <iostream>
using namespace std;

struct Base { virtual void run() const { cout << "base run" << endl; } virtual ~Base() = default; };
class Derived : public Base {
    void run() const override { cout << "derived run" << endl; }   // private in Derived
};

int main() {
    Derived d;
    const Base& b = d;
    b.run();          // access checked on Base: public, so allowed
    // d.run();       // error: private in Derived
}`,
        output: 'derived run',
        steps: ['الوصول يُفحص بنوع المؤشر الساكن.', 'عبر <code>Base&amp;</code> تُستدعى الدالة حتى لو كانت خاصة في <code>Derived</code>.', 'الناتج: <code>derived run</code>.'],
        why: 'اجعل الوصول متطابقًا لتجنب الارتباك.' },
      { t: 'h3', h: 'توسيع السلوك' },
      { t: 'code', level: 'ADVANCED', title: 'استدعاء الأساس', code: String.raw`#include <iostream>
using namespace std;

struct Report {
    virtual ~Report() = default;
    virtual void print() const { cout << "header "; }
};
struct Sales : Report {
    void print() const override { Report::print(); cout << "sales-data" << endl; }
};

int main() { Sales s; const Report& r = s; r.print(); }`,
        output: 'header sales-data',
        steps: ['المشتق يعيد استعمال سلوك الأساس ثم يضيف.', 'الناتج: <code>header sales-data</code>.'],
        why: 'الأفضل من نسخ الكود.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm7a-dispatch', title: 'Function Overriding', cap: 'قواعد إعادة التعريف الدقيقة التي تجعل التعدد الشكلي يعمل.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'فاتورة', code: String.raw`#include <iostream>
using namespace std;

struct Invoice {
    virtual ~Invoice() = default;
    virtual double tax(double a) const { return a * 0.14; }
};
struct ExportInvoice : Invoice {
    double tax(double) const override { return 0; }
};

int main() {
    Invoice a; ExportInvoice b;
    const Invoice* v[] = {&a, &b};
    for (auto* i : v) cout << i->tax(100) << " ";
    cout << endl;
}`,
        output: '14 0 ',
        steps: ['الضريبة تتغير بحسب نوع الفاتورة.'],
        why: 'قاعدة عمل متغيرة.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'الأخطاء الشائعة', head: ['الخطأ', 'العلاج'], rows: [
        ['نسيان const', 'override'],
        ['اسم مختلف حرفًا', 'override'],
        ['قيمة افتراضية مختلفة', 'لا تعدلها'],
        ['نسيان virtual', 'اجعل الأساس virtual']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'ui', t: 'واجهة', h: 'draw لكل عنصر.' },
        { ic: 'pay', t: 'دفع', h: 'fee لكل وسيلة.' },
        { ic: 'tax', t: 'ضرائب', h: 'قاعدة لكل نوع.' },
        { ic: 'game', t: 'لعبة', h: 'update لكل كيان.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`void f();   // الأساس: void f() const ✗`, why: 'const مفقودة.', right: String.raw`void f() const override;   // ✓`, avoid: 'طابق التوقيع.' },
      { t: 'fix', wrong: String.raw`void f(int x = 2) override;   // الأساس: x = 1 ✗`, why: 'سلوك مربك.', right: String.raw`void f(int x = 1) const override;   // ✓ أو بلا افتراضي`, avoid: 'لا تعدل الافتراضي.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['override دائمًا.', 'طابق التوقيع كاملًا.', 'لا تعدل القيم الافتراضية.', 'استدعِ الأساس عند التوسيع.', 'اجعل الوصول متسقًا.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['override يتطلب تطابقًا كاملًا.', 'const جزء من التوقيع.', 'القيم الافتراضية تُحسم بالنوع الساكن.', 'الوصول يُفحص بنوع المؤشر.', 'Base::f لتوسيع السلوك.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Virtual Functions</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب override صحيحة مع <code>const</code>.',
      hint: 'التوقيع.',
      solution: { h: 'الناتج <code>D</code>.', code: String.raw`#include <iostream>
using namespace std;

struct B { virtual ~B() = default; virtual void f() const { cout << "B" << endl; } };
struct D : B { void f() const override { cout << "D" << endl; } };

int main() { D d; const B& r = d; r.f(); }` } },
    { type: 'practical', level: 'متوسط',
      q: 'أثبت فخ القيمة الافتراضية: اطبع قيمتي النداء عبر الأساس والمشتق.',
      hint: 'حسم ساكن.',
      solution: { h: 'الناتج <code>1 2</code>.', code: String.raw`#include <iostream>
using namespace std;

struct A { virtual int f(int x = 1) const { return x; } virtual ~A() = default; };
struct B : A { int f(int x = 2) const override { return x; } };

int main() { B b; const A& r = b; cout << r.f() << " " << b.f() << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا لا يُنصح بتغيير القيم الافتراضية في المشتق؟',
      hint: 'النوع الساكن.',
      solution: { h: 'لأن القيمة الافتراضية تُحسم بالنوع الساكن للمؤشر بينما الجسم بالنوع الحقيقي، فينتج سلوك مربك يختلف بحسب طريقة النداء.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما فائدة override؟',
      options: ['يكشف عدم التطابق', 'يسرع', 'يخفي', 'يحذف'], answer: 0,
      explain: 'أمان.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. أمان.', 2: 'هذا الخيار لا يطابق القاعدة. أمان.', 3: 'هذا الخيار لا يطابق القاعدة. أمان.' } },
    { type: 'mcq', q: 'ما الذي يُحسم بالنوع الساكن؟',
      options: ['القيمة الافتراضية للمعاملات', 'جسم الدالة', 'الهادم', 'الاسم'], answer: 0,
      explain: 'فخ.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. فخ.', 2: 'هذا الخيار لا يطابق القاعدة. فخ.', 3: 'هذا الخيار لا يطابق القاعدة. فخ.' } },
    { type: 'tf', q: 'const جزء من توقيع الدالة.', answer: true,
      explain: 'نعم.' },
    { type: 'tf', q: 'الوصول يُفحص بالنوع الحقيقي.', answer: false,
      explain: 'بالنوع الساكن.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct A { virtual int f(int x = 3) const { return x; } virtual ~A() = default; };
struct B : A { int f(int x = 5) const override { return x * 10; } };
int main() { B b; const A& r = b; cout << r.f() << endl; }`,
      options: ['30', '50', '3', '5'], answer: 0,
      explain: 'جسم B بقيمة A.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. جسم B بقيمة A.', 2: 'هذا الخيار لا يطابق القاعدة. جسم B بقيمة A.', 3: 'هذا الخيار لا يطابق القاعدة. جسم B بقيمة A.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`struct A { virtual void f() const {} };
struct B : A { void f() override {} };`,
      options: ['const مفقودة فلا تطابق', 'لا مشكلة', 'لأن struct', 'لأن virtual'], answer: 0,
      explain: 'override يفشل.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. override يفشل.', 2: 'هذا الخيار لا يطابق القاعدة. override يفشل.', 3: 'هذا الخيار لا يطابق القاعدة. override يفشل.' } },
    { type: 'complete', q: 'أكمل.', code: 'void f() const ______;', accepted: ['override'],
      explain: 'override.' },
    { type: 'analysis', q: 'لماذا نستدعي Base::f؟',
      options: ['لتوسيع السلوك بلا نسخ', 'للسرعة', 'لإخفاء', 'لحذف'], answer: 0,
      explain: 'إعادة استعمال.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. إعادة استعمال.', 2: 'هذا الخيار لا يطابق القاعدة. إعادة استعمال.', 3: 'هذا الخيار لا يطابق القاعدة. إعادة استعمال.' } },
    { type: 'thinking', q: 'ما الأفضل للقيم الافتراضية؟',
      options: ['عدم تعديلها في المشتق', 'تغييرها دائمًا', 'حذفها', 'استعمال static'], answer: 0,
      explain: 'تجنب الالتباس.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تجنب الالتباس.', 2: 'هذا الخيار لا يطابق القاعدة. تجنب الالتباس.', 3: 'هذا الخيار لا يطابق القاعدة. تجنب الالتباس.' } }
  ]
};
