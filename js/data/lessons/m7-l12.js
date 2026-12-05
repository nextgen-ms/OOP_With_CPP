/* Module 07 — Lesson 12: Pure Virtual Functions */
window.LESSONS['m7-l12'] = {
  ar: 'الدوال الافتراضية الصرفة (Pure Virtual Functions)',
  meta: { min: 30, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'الدالة الافتراضية الصرفة (<span class="en">pure virtual</span>) تُعلن بـ <code>= 0</code> وتعني: «لا تنفيذ لها هنا، وعلى كل مشتق غير مجرد أن يعرّفها». صنف فيه دالة صرفة واحدة على الأقل يصبح <strong>مجردًا</strong> ولا يمكن إنشاء كائن منه.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['إعلان دالة صرفة بـ <code>= 0</code>.', 'إجبار المشتقات على التنفيذ.', 'معرفة أن الصنف المجرد لا يُنشأ منه كائن.', 'إمكانية إعطاء تنفيذ للدالة الصرفة.', 'ما يحدث إذا لم يُنفذها المشتق.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'def', term: 'دالة افتراضية صرفة', h: 'دالة افتراضية بلا تنفيذ ملزم، تُعلن <code>virtual R f() = 0;</code>، وتجعل الصنف مجردًا.' },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'المشتق الذي لا ينفذ كل الدوال الصرفة يبقى <strong>مجردًا</strong> هو أيضًا.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'أول دالة صرفة', code: String.raw`#include <iostream>
using namespace std;

struct Shape {
    virtual ~Shape() = default;
    virtual double area() const = 0;         // pure
};
struct Square : Shape {
    double s;
    explicit Square(double s) : s(s) {}
    double area() const override { return s * s; }
};

int main() {
    Square q(3);
    const Shape& r = q;
    cout << r.area() << endl;
    // Shape s;   // error: abstract
}`,
        output: '9',
        steps: ['<code>Shape</code> بلا تنفيذ لـ <code>area</code>.', '<code>Square</code> ينفذها.', 'الناتج: <code>9</code>.'],
        why: 'لا يمكن إنشاء <code>Shape</code> مباشرة.' },
      { t: 'h3', h: 'مشتق ناقص' },
      { t: 'code', level: 'INTERMEDIATE', title: 'مشتق يبقى مجردًا', code: String.raw`#include <iostream>
using namespace std;

struct Base { virtual ~Base() = default; virtual int a() const = 0; virtual int b() const = 0; };
struct Half : Base { int a() const override { return 1; } };                     // still abstract
struct Full : Half { int b() const override { return 2; } };

int main() {
    Full f;
    cout << f.a() << f.b() << endl;
    // Half h;   // error: b() not implemented
}`,
        output: '12',
        steps: ['<code>Half</code> نفذ <code>a</code> فقط فبقي مجردًا.', '<code>Full</code> أكمل <code>b</code> فصار قابلًا للإنشاء.', 'الناتج: <code>12</code>.'],
        why: 'لا تُنشأ كائنات حتى تكتمل كل الدوال.' },
      { t: 'h3', h: 'تنفيذ لدالة صرفة' },
      { t: 'code', level: 'ADVANCED', title: 'لها جسم يُستدعى صراحة', code: String.raw`#include <iostream>
using namespace std;

struct Logger {
    virtual ~Logger() = default;
    virtual void log() const = 0;
};
void Logger::log() const { cout << "[base] "; }          // definition of a pure virtual

struct Console : Logger {
    void log() const override { Logger::log(); cout << "console" << endl; }
};

int main() { Console().log(); }`,
        output: '[base] console',
        steps: ['يمكن إعطاء الدالة الصرفة جسمًا خارج الصنف.', 'لا يُستعمل إلا باستدعاء صريح <code>Logger::log()</code>.', 'الناتج: <code>[base] console</code>.'],
        why: 'مفيد لسلوك افتراضي مشترك مع إلزام التخصيص.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm7a-dispatch', title: 'Pure Virtual Functions', cap: 'دالة بلا تنفيذ تُجبر المشتقات على تعريفها.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'دفع', code: String.raw`#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct Payment { virtual ~Payment() = default; virtual double charge(double amount) const = 0; };
struct Card : Payment { double charge(double a) const override { return a * 1.02; } };
struct Cash : Payment { double charge(double a) const override { return a; } };

int main() {
    vector<unique_ptr<Payment>> v;
    v.push_back(make_unique<Card>());
    v.push_back(make_unique<Cash>());
    for (auto& p : v) cout << p->charge(100) << " ";
    cout << endl;
}`,
        output: '102 100 ',
        steps: ['واجهة تُلزم كل وسيلة بحساب الرسوم.'],
        why: 'عقد واضح.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'صرفة مقابل عادية', head: ['', 'عادية', 'صرفة'], rows: [
        ['تنفيذ في الأساس', 'نعم', 'اختياري'],
        ['إلزام المشتق', 'لا', 'نعم'],
        ['كائن من الأساس', 'ممكن', 'ممنوع']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'iface', t: 'واجهات', h: 'عقد للمشتقات.' },
        { ic: 'shape', t: 'أشكال', h: 'area إلزامية.' },
        { ic: 'pay', t: 'دفع', h: 'charge إلزامية.' },
        { ic: 'plug', t: 'إضافات', h: 'run إلزامية.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`Shape s;   // ✗ مجرد`, why: 'لا يمكن إنشاء كائن.', right: String.raw`unique_ptr<Shape> s = make_unique<Circle>(1);   // ✓`, avoid: 'أنشئ مشتقًا.' },
      { t: 'fix', wrong: String.raw`struct D : Base {};   // لم ينفذ الصرفة ثم D d; ✗`, why: 'D مجرد.', right: String.raw`int a() const override {...}   // ✓`, avoid: 'نفّذ كل الدوال الصرفة.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['استعمل = 0 للدوال الإلزامية.', 'هادم virtual.', 'واجهة صغيرة.', 'override في المشتق.', 'لا تكثر من الدوال الصرفة.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['دالة صرفة بـ = 0.', 'تجعل الصنف مجردًا.', 'المشتق الناقص يبقى مجردًا.', 'يمكن إعطاؤها جسمًا.', 'تفرض عقدًا.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Abstract Classes</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>Animal</code> بدالة صرفة <code>sound</code> و<code>Dog</code> ينفذها.',
      hint: '= 0.',
      solution: { h: 'الناتج <code>woof</code>.', code: String.raw`#include <iostream>
using namespace std;

struct Animal { virtual ~Animal() = default; virtual const char* sound() const = 0; };
struct Dog : Animal { const char* sound() const override { return "woof"; } };

int main() { Dog d; const Animal& a = d; cout << a.sound() << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'أعط الدالة الصرفة جسمًا واستدعه من المشتق.',
      hint: 'Base::f.',
      solution: { h: 'الناتج <code>base+derived</code>.', code: String.raw`#include <iostream>
using namespace std;

struct A { virtual ~A() = default; virtual void f() const = 0; };
void A::f() const { cout << "base+"; }
struct B : A { void f() const override { A::f(); cout << "derived" << endl; } };

int main() { B b; b.f(); }` } },
    { type: 'practical', level: 'متقدم',
      q: 'متى يبقى المشتق مجردًا؟',
      hint: 'لم ينفذ كل الصرفات.',
      solution: { h: 'حين لا ينفذ كل الدوال الصرفة الموروثة، فلا يمكن إنشاء كائن منه.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'كيف نعلن دالة صرفة؟',
      options: ['= 0', '= delete', '= default', 'static'], answer: 0,
      explain: '= 0.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. = 0.', 2: 'هذا الخيار لا يطابق القاعدة. = 0.', 3: 'هذا الخيار لا يطابق القاعدة. = 0.' } },
    { type: 'mcq', q: 'ماذا يصبح الصنف؟',
      options: ['مجرد', 'نهائي', 'ساكن', 'خاص'], answer: 0,
      explain: 'مجرد.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. مجرد.', 2: 'هذا الخيار لا يطابق القاعدة. مجرد.', 3: 'هذا الخيار لا يطابق القاعدة. مجرد.' } },
    { type: 'tf', q: 'يمكن إنشاء كائن من صنف فيه دالة صرفة.', answer: false,
      explain: 'ممنوع.' },
    { type: 'tf', q: 'للدالة الصرفة جسم اختياري.', answer: true,
      explain: 'يمكن.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct B { virtual ~B() = default; virtual int f() const = 0; };
struct D : B { int f() const override { return 7; } };
int main() { D d; cout << d.f() << endl; }`,
      options: ['7', '0', 'خطأ', '1'], answer: 0,
      explain: 'D ينفذ.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. D ينفذ.', 2: 'هذا الخيار لا يطابق القاعدة. D ينفذ.', 3: 'هذا الخيار لا يطابق القاعدة. D ينفذ.' } },
    { type: 'error', q: 'لماذا لا يُترجم؟', code: String.raw`struct B { virtual void f() = 0; };
B b;`,
      options: ['صنف مجرد', 'لا مشكلة', 'بطء', 'تسريب'], answer: 0,
      explain: 'لا كائنات.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. لا كائنات.', 2: 'هذا الخيار لا يطابق القاعدة. لا كائنات.', 3: 'هذا الخيار لا يطابق القاعدة. لا كائنات.' } },
    { type: 'complete', q: 'أكمل.', code: 'virtual void f() const ______ 0;', accepted: ['='],
      explain: '= 0.' },
    { type: 'analysis', q: 'ما فائدة الدوال الصرفة؟',
      options: ['فرض عقد على المشتقات', 'السرعة', 'تقليل الذاكرة', 'إخفاء'], answer: 0,
      explain: 'إلزام.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. إلزام.', 2: 'هذا الخيار لا يطابق القاعدة. إلزام.', 3: 'هذا الخيار لا يطابق القاعدة. إلزام.' } },
    { type: 'thinking', q: 'متى نعطيها جسمًا؟',
      options: ['سلوك مشترك مع إلزام التخصيص', 'دائمًا', 'أبدًا', 'للسرعة'], answer: 0,
      explain: 'نادر.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. نادر.', 2: 'هذا الخيار لا يطابق القاعدة. نادر.', 3: 'هذا الخيار لا يطابق القاعدة. نادر.' } }
  ]
};
