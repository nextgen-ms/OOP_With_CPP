/* Module 06 — Lesson 09: Multiple Inheritance */
window.LESSONS['m6-l9'] = {
  ar: 'الوراثة المتعددة (Multiple Inheritance)',
  meta: { min: 35, level: 'متقدم' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'C++ تسمح لصنف أن يرث من <strong>أكثر من أساس</strong>: <code>class C : public A, public B</code>. تفيد عندما يجمع الكائن «أدوارًا» مستقلة (طائر وسباح). لكنها تجلب الغموض (نفس اسم الدالة في أساسين) ومشكلة الماسة. القاعدة العملية: استعملها غالبًا لواجهات (أصناف مجردة)، لا لدمج أصناف تحمل بيانات.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['كتابة صنف يرث من أساسين.', 'فهم ترتيب بناء الأساسات.', 'حل الغموض بـ <code>A::f()</code>.', 'معرفة أن الوراثة المتعددة للواجهات أكثر أمانًا.', 'التعرف على علامة الخطر (الماسة).'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'callout', k: 'warn', title: 'تنبيه', h: 'لو عرّف الأساسان نفس الاسم يصبح استدعاؤه من المشتق <strong>غامضًا</strong> ويجب تحديد الأساس بعامل النطاق.' },
      { t: 'table', cap: 'ترتيب البناء', head: ['الحالة', 'الترتيب'], rows: [
        ['<code>class C : A, B</code>', 'A ثم B ثم C'],
        ['الهدم', 'C ثم B ثم A']
      ] }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'دوران مستقلان', code: String.raw`#include <iostream>
using namespace std;

struct Flyer { void fly() const { cout << "fly" << endl; } };
struct Swimmer { void swim() const { cout << "swim" << endl; } };
struct Duck : Flyer, Swimmer {};

int main() {
    Duck d;
    d.fly();
    d.swim();
}`,
        output: 'fly\nswim',
        steps: ['<code>Duck</code> يحصل على قدرات الأساسين.', 'لا تعارض في الأسماء.', 'الناتج: <code>fly</code> ثم <code>swim</code>.'],
        why: 'الأدوار المستقلة مثال ملائم.' },
      { t: 'h3', h: 'غموض الأسماء' },
      { t: 'code', level: 'INTERMEDIATE', title: 'حل الغموض', code: String.raw`#include <iostream>
using namespace std;

struct A { void hello() const { cout << "A::hello" << endl; } };
struct B { void hello() const { cout << "B::hello" << endl; } };
struct C : A, B {
    void hello() const { A::hello(); B::hello(); }   // resolve explicitly
};

int main() {
    C c;
    c.hello();
    c.B::hello();
}`,
        output: 'A::hello\nB::hello\nB::hello',
        steps: ['<code>c.hello()</code> بلا تعريف في <code>C</code> سيكون غامضًا.', 'عرّفنا دالة في <code>C</code> تستدعي الاثنتين.', 'الناتج: <code>A::hello</code> ثم <code>B::hello</code> ثم <code>B::hello</code>.'],
        why: 'عامل النطاق <code>::</code> يحدد الأساس.' },
      { t: 'h3', h: 'الاستعمال الآمن: واجهات' },
      { t: 'code', level: 'ADVANCED', title: 'عدة واجهات بلا بيانات', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Printable { virtual ~Printable() = default; virtual string str() const = 0; };
struct Comparable { virtual ~Comparable() = default; virtual int key() const = 0; };

class Item : public Printable, public Comparable {
    string n_; int k_;
public:
    Item(string n, int k) : n_(std::move(n)), k_(k) {}
    string str() const override { return n_; }
    int key() const override { return k_; }
};

int main() {
    Item i("pen", 7);
    const Printable& p = i;
    const Comparable& c = i;
    cout << p.str() << " " << c.key() << endl;
}`,
        output: 'pen 7',
        steps: ['الواجهات لا تحمل بيانات فلا غموض ولا ماسة.', '<code>Item</code> ينفّذ الاثنتين.', 'الناتج: <code>pen 7</code>.'],
        why: 'هذا الاستعمال الشائع والآمن.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm6a-diamond', title: 'Multiple Inheritance', cap: 'صنف يرث من أكثر من أساس.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'طابعة ماسحة', code: String.raw`#include <iostream>
using namespace std;

struct Printer { void print() const { cout << "printing" << endl; } };
struct Scanner { void scan() const { cout << "scanning" << endl; } };
struct AllInOne : Printer, Scanner {};

int main() {
    AllInOne a;
    a.print();
    a.scan();
}`,
        output: 'printing\nscanning',
        steps: ['جهاز يجمع دورين مستقلين.'],
        why: 'استعمال مقبول.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'متى؟', head: ['الحالة', 'القرار'], rows: [
        ['واجهات متعددة', 'مناسب'],
        ['أساسان بنفس البيانات', 'خطر (ماسة)'],
        ['إعادة استعمال فقط', 'تركيب']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'dev', t: 'أجهزة', h: 'طابعة + ماسح.' },
        { ic: 'role', t: 'أدوار', h: 'طائر + سباح.' },
        { ic: 'iface', t: 'واجهات', h: 'Printable + Comparable.' },
        { ic: 'mix', t: 'Mixin', h: 'إضافة قدرة مستقلة.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`struct C : A, B {};
C c; c.hello();   // ✗ غامض`, why: 'أساسان بنفس الاسم.', right: String.raw`c.A::hello();   // ✓`, avoid: 'حدد الأساس.' },
      { t: 'fix', wrong: String.raw`struct Person { string name; };
struct Student : Person {};
struct Worker : Person {};
struct Intern : Student, Worker {};   // ✗ نسختان من Person`, why: 'مشكلة الماسة.', right: String.raw`// virtual inheritance (درس لاحق) أو أعد التصميم`, avoid: 'تجنب الأساس المشترك بالبيانات.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['استعملها للواجهات غالبًا.', 'تجنب الأساس المشترك الذي يحمل بيانات.', 'حل الغموض بـ ::.', 'فضّل التركيب عند الشك.', 'سمّ الأدوار بوضوح.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['وراثة من أكثر من أساس.', 'البناء بترتيب الإعلان.', 'الغموض يُحل بعامل النطاق.', 'الواجهات أكثر أمانًا.', 'احذر الماسة.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Hierarchical Inheritance</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>A</code> و<code>B</code> بدالتين مختلفتين و<code>C</code> يرث منهما ويستدعيهما.',
      hint: 'أساسان.',
      solution: { h: 'الناتج <code>a b</code>.', code: String.raw`#include <iostream>
using namespace std;

struct A { void a() const { cout << "a "; } };
struct B { void b() const { cout << "b"; } };
struct C : A, B {};

int main() { C c; c.a(); c.b(); cout << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'حل غموض <code>f()</code> بين أساسين بتحديد الأول.',
      hint: 'A::f.',
      solution: { h: 'الناتج <code>A</code>.', code: String.raw`#include <iostream>
using namespace std;

struct A { void f() const { cout << "A" << endl; } };
struct B { void f() const { cout << "B" << endl; } };
struct C : A, B {};

int main() { C c; c.A::f(); }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا تُعد الواجهات (أصناف مجردة بلا بيانات) أكثر أمانًا في الوراثة المتعددة؟',
      hint: 'لا بيانات مشتركة.',
      solution: { h: 'لأنها لا تحمل بيانات فلا تتكرر نسخ ولا غموض في الأعضاء، فلا تظهر مشكلة الماسة.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما صيغة الوراثة من أساسين؟',
      options: ['class C : A, B', 'class C : A + B', 'class C(A, B)', 'class C : A && B'], answer: 0,
      explain: 'مفصولة بفاصلة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. مفصولة بفاصلة.', 2: 'هذا الخيار لا يطابق القاعدة. مفصولة بفاصلة.', 3: 'هذا الخيار لا يطابق القاعدة. مفصولة بفاصلة.' } },
    { type: 'mcq', q: 'كيف نحل غموض الدالة؟',
      options: ['A::f()', 'this.f()', 'super.f()', 'f()'], answer: 0,
      explain: 'نحدد الأساس.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. نحدد الأساس.', 2: 'هذا الخيار لا يطابق القاعدة. نحدد الأساس.', 3: 'هذا الخيار لا يطابق القاعدة. نحدد الأساس.' } },
    { type: 'tf', q: 'الوراثة المتعددة بلا غموض دائمًا.', answer: false,
      explain: 'قد يوجد غموض.' },
    { type: 'tf', q: 'الواجهات الأنسب للوراثة المتعددة.', answer: true,
      explain: 'بلا بيانات.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct A { A() { cout << "A"; } };
struct B { B() { cout << "B"; } };
struct C : B, A { C() { cout << "C"; } };
int main() { C c; cout << endl; }`,
      options: ['BAC', 'ABC', 'CBA', 'CAB'], answer: 0,
      explain: 'ترتيب الإعلان B ثم A.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. ترتيب الإعلان B ثم A.', 2: 'هذا الخيار لا يطابق القاعدة. ترتيب الإعلان B ثم A.', 3: 'هذا الخيار لا يطابق القاعدة. ترتيب الإعلان B ثم A.' } },
    { type: 'error', q: 'ما الخطأ؟', code: String.raw`struct A { void f() {} };
struct B { void f() {} };
struct C : A, B {};
int main() { C c; c.f(); }`,
      options: ['استدعاء غامض', 'لا يُترجم لأن struct', 'تسريب', 'لا خطأ'], answer: 0,
      explain: 'f موجودة في الأساسين.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. f موجودة في الأساسين.', 2: 'هذا الخيار لا يطابق القاعدة. f موجودة في الأساسين.', 3: 'هذا الخيار لا يطابق القاعدة. f موجودة في الأساسين.' } },
    { type: 'complete', q: 'أكمل.', code: 'struct C : A, B { void f() { ______::f(); } };', accepted: ['A'],
      explain: 'تحديد الأساس.' },
    { type: 'analysis', q: 'لماذا تفضل الواجهات في الوراثة المتعددة؟',
      options: ['لا بيانات فلا ماسة', 'أسرع', 'أقصر', 'تلغي virtual'], answer: 0,
      explain: 'تتجنب التكرار.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تتجنب التكرار.', 2: 'هذا الخيار لا يطابق القاعدة. تتجنب التكرار.', 3: 'هذا الخيار لا يطابق القاعدة. تتجنب التكرار.' } },
    { type: 'thinking', q: 'متى نستبدلها بالتركيب؟',
      options: ['حين نريد إعادة الاستعمال فقط', 'حين نريد واجهات', 'حين نريد is-a', 'أبدًا'], answer: 0,
      explain: 'اقتران أضعف.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. اقتران أضعف.', 2: 'هذا الخيار لا يطابق القاعدة. اقتران أضعف.', 3: 'هذا الخيار لا يطابق القاعدة. اقتران أضعف.' } }
  ]
};
