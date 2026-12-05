/* Module 07 — Lesson 20: Polymorphism Through References */
window.LESSONS['m7-l20'] = {
  ar: 'تعدد الأشكال عبر المراجع (Polymorphism Through References)',
  meta: { min: 30, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'المرجع <code>Base&amp;</code> يعمل مثل المؤشر في التعدد الشكلي، لكنه <strong>لا يكون فارغًا</strong> و<strong>لا يُعاد ربطه</strong> بعد التهيئة. لذلك هو الأنسب لمعاملات الدوال حين يكون الكائن موجودًا دائمًا. كما أنه يمنع التقطيع في التمرير.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['تمرير مشتقات لدالة تأخذ <code>Base&amp;</code>.', 'الفرق بين المرجع والمؤشر.', 'المرجع الثابت <code>const Base&amp;</code>.', 'المراجع في الحلقات.', 'حدود المرجع: لا تخزين في حاويات.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'مرجع أم مؤشر؟', head: ['', 'مرجع', 'مؤشر'], rows: [
        ['فارغ', 'لا', 'نعم'],
        ['إعادة ربط', 'لا', 'نعم'],
        ['الصيغة', '<code>.</code>', '<code>-&gt;</code>'],
        ['في حاوية', 'لا مباشرة', 'نعم']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'استعمل <code>const Base&amp;</code> لمعاملات الدوال حين لا تعدّل ولا تحتاج حالة الفراغ.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'معامل بمرجع', code: String.raw`#include <iostream>
using namespace std;

struct Shape { virtual ~Shape() = default; virtual double area() const = 0; };
struct Sq : Shape { double s; explicit Sq(double s) : s(s) {} double area() const override { return s * s; } };
struct Ci : Shape { double r; explicit Ci(double r) : r(r) {} double area() const override { return 3 * r * r; } };

void report(const Shape& s) { cout << s.area() << " "; }

int main() {
    Sq a(2); Ci b(1);
    report(a);
    report(b);
    cout << endl;
}`,
        output: '4 3 ',
        steps: ['<code>report</code> تقبل أي <code>Shape</code>.', 'لا تقطيع لأن التمرير بمرجع.', 'الناتج: <code>4 3</code>.'],
        why: 'الأسلوب الأكثر شيوعًا.' },
      { t: 'h3', h: 'تعديل عبر مرجع' },
      { t: 'code', level: 'INTERMEDIATE', title: 'مرجع غير ثابت', code: String.raw`#include <iostream>
using namespace std;

struct Counter { virtual ~Counter() = default; virtual void tick() = 0; virtual int value() const = 0; };
struct Step1 : Counter { int n = 0; void tick() override { n += 1; } int value() const override { return n; } };
struct Step5 : Counter { int n = 0; void tick() override { n += 5; } int value() const override { return n; } };

void run(Counter& c, int times) { for (int i = 0; i < times; ++i) c.tick(); }

int main() {
    Step1 a; Step5 b;
    run(a, 3); run(b, 3);
    cout << a.value() << " " << b.value() << endl;
}`,
        output: '3 15',
        steps: ['المرجع غير الثابت يسمح بالتعديل.', 'كل كائن يعدّل نفسه بطريقته.', 'الناتج: <code>3 15</code>.'],
        why: 'تأثير حقيقي على الكائن الأصلي.' },
      { t: 'h3', h: 'لا حاويات بمراجع' },
      { t: 'code', level: 'ADVANCED', title: 'reference_wrapper', code: String.raw`#include <functional>
#include <iostream>
#include <vector>
using namespace std;

struct Shape { virtual ~Shape() = default; virtual double area() const = 0; };
struct Sq : Shape { double s; explicit Sq(double s) : s(s) {} double area() const override { return s * s; } };
struct Ci : Shape { double r; explicit Ci(double r) : r(r) {} double area() const override { return 3 * r * r; } };

int main() {
    Sq a(2); Ci b(2);
    vector<reference_wrapper<const Shape>> v{a, b};        // references in a container
    double t = 0;
    for (const Shape& s : v) t += s.area();
    cout << t << endl;
}`,
        output: '16',
        steps: ['<code>vector&lt;Shape&amp;&gt;</code> غير ممكن.', '<code>reference_wrapper</code> يغلّف المرجع.', 'الناتج: <code>16</code> (4 + 12).'],
        why: 'الكائنات يجب أن تعيش أطول من الحاوية.' },
      { t: 'h3', h: 'الإرجاع بمرجع' },
      { t: 'code', level: 'ADVANCED', title: 'مرجع للأساس من دالة عضو', code: String.raw`#include <iostream>
#include <memory>
#include <string>
using namespace std;

struct Engine { virtual ~Engine() = default; virtual string name() const = 0; };
struct Electric : Engine { string name() const override { return "electric"; } };

class Car {
    unique_ptr<Engine> e_;
public:
    explicit Car(unique_ptr<Engine> e) : e_(std::move(e)) {}
    const Engine& engine() const { return *e_; }            // expose as reference: never null
};

int main() { Car c(make_unique<Electric>()); cout << c.engine().name() << endl; }`,
        output: 'electric',
        steps: ['الدالة تعيد مرجعًا للأساس دون كشف الملكية.', 'المستعمل لا يستطيع حذفه ولا يتوقع فراغه.', 'الناتج: <code>electric</code>.'],
        why: 'عقد واضح: موجود دائمًا.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm7a-dispatch', title: 'Polymorphism Through References', cap: 'المرجع لا يكون فارغًا ولا يُعاد ربطه.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'معالجات', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Handler { virtual ~Handler() = default; virtual string handle(const string& r) const = 0; };
struct Auth : Handler { string handle(const string& r) const override { return "auth(" + r + ")"; } };
struct Log : Handler { string handle(const string& r) const override { return "log(" + r + ")"; } };

string process(const Handler& h, const string& req) { return h.handle(req); }

int main() { Auth a; Log l; cout << process(a, "x") << " " << process(l, "y") << endl; }`,
        output: 'auth(x) log(y)',
        steps: ['نفس الدالة بمعالجات مختلفة.'],
        why: 'مرجع ثابت مناسب.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'متى المرجع؟', head: ['الحالة', 'القرار'], rows: [
        ['معامل موجود دائمًا', 'const Base&'],
        ['قد يغيب', 'Base*'],
        ['ملكية', 'unique_ptr'],
        ['حاوية بلا ملكية', 'reference_wrapper']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'args', t: 'معاملات', h: 'const Base&.' },
        { ic: 'ret', t: 'إرجاع', h: 'const Base&.' },
        { ic: 'hand', t: 'معالجات', h: 'رسائل.' },
        { ic: 'ui', t: 'واجهة', h: 'عناصر.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`const Shape& make() { Sq s(1); return s; }   // ✗ مرجع لمحلي`, why: 'معلق.', right: String.raw`unique_ptr<Shape> make() {...}   // ✓`, avoid: 'أعد مؤشرًا ذكيًا.' },
      { t: 'fix', wrong: String.raw`void f(Shape s);   // ✗ تقطيع`, why: 'نسخ بالقيمة.', right: String.raw`void f(const Shape& s);   // ✓`, avoid: 'مرجع.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['const Base& لمعاملات القراءة.', 'Base& للتعديل.', 'لا تعد مرجعًا لمحلي.', 'reference_wrapper للحاويات.', 'استعمل المؤشر عند احتمال الغياب.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['المرجع لا يكون فارغًا.', 'لا يُعاد ربطه.', 'يمنع التقطيع.', 'لا في حاويات مباشرة.', 'المعامل الأنسب.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Practical Polymorphic Design</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب دالة تأخذ <code>const Animal&amp;</code> وتطبع صوته.',
      hint: 'مرجع.',
      solution: { h: 'الناتج <code>woof</code>.', code: String.raw`#include <iostream>
using namespace std;

struct A { virtual ~A() = default; virtual const char* s() const = 0; };
struct Dog : A { const char* s() const override { return "woof"; } };

void speak(const A& a) { cout << a.s() << endl; }

int main() { speak(Dog()); }` } },
    { type: 'practical', level: 'متوسط',
      q: 'عدّل كائنًا عبر مرجع غير ثابت.',
      hint: 'Counter&.',
      solution: { h: 'الناتج <code>3</code>.', code: String.raw`#include <iostream>
using namespace std;

struct C { virtual ~C() = default; virtual void t() = 0; virtual int v() const = 0; };
struct S : C { int n = 0; void t() override { ++n; } int v() const override { return n; } };

void run(C& c) { for (int i = 0; i < 3; ++i) c.t(); }

int main() { S s; run(s); cout << s.v() << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا لا يمكن <code>vector&lt;Shape&amp;&gt;</code>؟',
      hint: 'عناصر قابلة للإسناد.',
      solution: { h: 'لأن عناصر الحاوية يجب أن تكون قابلة للإسناد وإعادة الربط والمراجع لا تُعاد ربطها. نستعمل reference_wrapper أو مؤشرات.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما ميزة المرجع على المؤشر؟',
      options: ['لا يكون فارغًا', 'يُعاد ربطه', 'أسرع', 'يملك'], answer: 0,
      explain: 'أمان.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. أمان.', 2: 'هذا الخيار لا يطابق القاعدة. أمان.', 3: 'هذا الخيار لا يطابق القاعدة. أمان.' } },
    { type: 'mcq', q: 'ما الأنسب لمعامل قراءة؟',
      options: ['const Base&', 'Base', 'Base*', 'void*'], answer: 0,
      explain: 'مرجع ثابت.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. مرجع ثابت.', 2: 'هذا الخيار لا يطابق القاعدة. مرجع ثابت.', 3: 'هذا الخيار لا يطابق القاعدة. مرجع ثابت.' } },
    { type: 'tf', q: 'يمكن إعادة ربط مرجع بكائن آخر.', answer: false,
      explain: 'لا.' },
    { type: 'tf', q: 'التمرير بمرجع يمنع التقطيع.', answer: true,
      explain: 'نعم.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct S { virtual ~S() = default; virtual int v() const = 0; };
struct A : S { int v() const override { return 4; } };
void f(const S& s) { cout << s.v() * 2 << endl; }
int main() { A a; f(a); }`,
      options: ['8', '4', '0', 'خطأ'], answer: 0,
      explain: '4×2.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. 4×2.', 2: 'هذا الخيار لا يطابق القاعدة. 4×2.', 3: 'هذا الخيار لا يطابق القاعدة. 4×2.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`const Shape& make() { Sq s(1); return s; }`,
      options: ['مرجع لكائن محلي', 'لا مشكلة', 'بطء', 'لا يُترجم'], answer: 0,
      explain: 'معلق.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. معلق.', 2: 'هذا الخيار لا يطابق القاعدة. معلق.', 3: 'هذا الخيار لا يطابق القاعدة. معلق.' } },
    { type: 'complete', q: 'أكمل.', code: 'void f(const Base______ b);', accepted: ['&'],
      explain: 'مرجع.' },
    { type: 'analysis', q: 'متى نفضل المؤشر؟',
      options: ['حين يمكن غياب الكائن', 'دائمًا', 'أبدًا', 'للسرعة'], answer: 0,
      explain: 'nullptr.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. nullptr.', 2: 'هذا الخيار لا يطابق القاعدة. nullptr.', 3: 'هذا الخيار لا يطابق القاعدة. nullptr.' } },
    { type: 'thinking', q: 'لماذا reference_wrapper؟',
      options: ['لوضع مراجع في حاوية', 'للسرعة', 'لحذف', 'للنسخ'], answer: 0,
      explain: 'غلاف.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. غلاف.', 2: 'هذا الخيار لا يطابق القاعدة. غلاف.', 3: 'هذا الخيار لا يطابق القاعدة. غلاف.' } }
  ]
};
