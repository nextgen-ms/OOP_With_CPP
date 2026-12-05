/* Module 07 — Lesson 16: Object Slicing */
window.LESSONS['m7-l16'] = {
  ar: 'تقطيع الكائنات (Object Slicing)',
  meta: { min: 30, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'حين ننسخ كائنًا مشتقًا <strong>بالقيمة</strong> إلى متغير من نوع الأساس يُنسخ جزء الأساس فقط ويُفقد الباقي: هذا هو <strong>التقطيع</strong> (<span class="en">slicing</span>). النتيجة كائن من الأساس حقًا، فيضيع السلوك المتعدد الأشكال، وربما بيانات المشتق. تحدث في تمرير المعاملات والتخزين في حاويات وفي الإسناد.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['إدراك متى يحدث التقطيع.', 'رؤية أثره على الدوال الافتراضية والبيانات.', 'تجنبه بالمراجع والمؤشرات.', 'تجنبه بتعطيل النسخ أو بـ <code>clone</code>.', 'تحويل الحاويات إلى مؤشرات ذكية.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'مواضع التقطيع', head: ['الموضع', 'مثال'], rows: [
        ['تمرير بالقيمة', '<code>void f(Base b)</code>'],
        ['إسناد', '<code>Base b = d;</code>'],
        ['حاوية', '<code>vector&lt;Base&gt;</code>'],
        ['إرجاع بالقيمة', '<code>Base make()</code>']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'النسخ بالقيمة <strong>يبني كائن Base جديدًا</strong>، فلا يوجد أي أثر لـ Derived في النسخة.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'فقدان السلوك', code: String.raw`#include <iostream>
using namespace std;

struct Animal { virtual ~Animal() = default; virtual const char* sound() const { return "..."; } };
struct Dog : Animal { const char* sound() const override { return "woof"; } };

int main() {
    Dog d;
    Animal sliced = d;           // copy by value: Dog part discarded
    const Animal& ref = d;       // reference keeps the real object
    cout << sliced.sound() << " " << ref.sound() << endl;
}`,
        output: '... woof',
        steps: ['<code>sliced</code> كائن <code>Animal</code> فعلًا.', 'المرجع يشير للكائن الحقيقي.', 'الناتج: <code>... woof</code>.'],
        why: 'لا تعدد أشكال بعد التقطيع.' },
      { t: 'h3', h: 'فقدان البيانات' },
      { t: 'code', level: 'INTERMEDIATE', title: 'تضيع الأعضاء الإضافية', code: String.raw`#include <iostream>
using namespace std;

struct Base { int a = 1; };
struct Derived : Base { int b = 99; };

int main() {
    Derived d;
    Base s = d;
    cout << sizeof(Derived) << " " << sizeof(s) << " " << s.a << endl;
}`,
        output: '8 4 1',
        steps: ['<code>Derived</code> فيه <code>b</code> أيضًا.', '<code>s</code> فيه جزء <code>Base</code> فقط.', 'الناتج: <code>8 4 1</code>.'],
        why: 'النسخة أصغر لأن جزء المشتق لم يُنسخ.' },
      { t: 'h3', h: 'الحاويات' },
      { t: 'code', level: 'ADVANCED', title: 'vector بالقيمة وبالمؤشر', code: String.raw`#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct Shape { virtual ~Shape() = default; virtual double area() const { return 0; } };
struct Sq : Shape { double s; explicit Sq(double s) : s(s) {} double area() const override { return s * s; } };

int main() {
    vector<Shape> bad;
    bad.push_back(Sq(3));                     // sliced
    vector<unique_ptr<Shape>> good;
    good.push_back(make_unique<Sq>(3));
    cout << bad[0].area() << " " << good[0]->area() << endl;
}`,
        output: '0 9',
        steps: ['<code>vector&lt;Shape&gt;</code> يخزّن كائنات <code>Shape</code> فقط.', '<code>unique_ptr</code> يحفظ المشتق الحقيقي.', 'الناتج: <code>0 9</code>.'],
        why: 'القاعدة: مؤشرات ذكية في الحاويات المتعددة الأشكال.' },
      { t: 'h3', h: 'تعطيل النسخ في الأساس' },
      { t: 'code', level: 'ADVANCED', title: 'منع التقطيع بالتصميم', code: String.raw`#include <iostream>
#include <memory>
using namespace std;

class Shape {
public:
    Shape() = default;
    virtual ~Shape() = default;
    virtual unique_ptr<Shape> clone() const = 0;
    virtual double area() const = 0;
protected:
    Shape(const Shape&) = default;                 // only derived classes may copy
    Shape& operator=(const Shape&) = default;
};
class Circle : public Shape {
public:
    Circle() = default;
    unique_ptr<Shape> clone() const override { return make_unique<Circle>(*this); }
    double area() const override { return 3; }
};

int main() {
    unique_ptr<Shape> a = make_unique<Circle>();
    auto b = a->clone();
    cout << b->area() << endl;
    // Shape s = *a;   // error: copy constructor is protected
}`,
        output: '3',
        steps: ['نسخ الأساس محمي: لا يستطيع الخارج نسخ <code>Shape</code> بالقيمة.', 'النسخ الحقيقي عبر <code>clone</code>.', 'الناتج: <code>3</code>.'],
        why: 'الخطأ يظهر وقت الترجمة بدل السلوك الخفي.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm7a-slicing', title: 'Object Slicing', cap: 'النسخ بالقيمة إلى الأساس يقطع جزء المشتق.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'أحداث', code: String.raw`#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

struct Event { virtual ~Event() = default; virtual string name() const { return "event"; } };
struct Click : Event { string name() const override { return "click"; } };
struct Key : Event { string name() const override { return "key"; } };

int main() {
    vector<unique_ptr<Event>> q;
    q.push_back(make_unique<Click>());
    q.push_back(make_unique<Key>());
    for (auto& e : q) cout << e->name() << " ";
    cout << endl;
}`,
        output: 'click key ',
        steps: ['مؤشرات ذكية تحفظ نوع كل حدث.'],
        why: 'نمط صحيح لقوائم الأحداث.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'الحلول', head: ['الحل', 'ملاحظة'], rows: [
        ['مرجع/مؤشر', 'الأبسط'],
        ['unique_ptr في الحاوية', 'للملكية'],
        ['تعطيل نسخ الأساس', 'منع الخطأ'],
        ['clone', 'نسخ بالنوع الحقيقي']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'vec', t: 'حاويات', h: 'vector&lt;unique_ptr&lt;Base&gt;&gt;.' },
        { ic: 'args', t: 'معاملات', h: 'const Base&amp;.' },
        { ic: 'ret', t: 'إرجاع', h: 'unique_ptr.' },
        { ic: 'events', t: 'أحداث', h: 'قوائم متعددة الأنواع.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`void draw(Shape s) { s.area(); }   // ✗ تقطيع`, why: 'نسخة Shape.', right: String.raw`void draw(const Shape& s) { s.area(); }   // ✓`, avoid: 'مرجع.' },
      { t: 'fix', wrong: String.raw`vector<Shape> v; v.push_back(Circle());   // ✗`, why: 'تقطيع.', right: String.raw`vector<unique_ptr<Shape>> v;   // ✓`, avoid: 'مؤشرات ذكية.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['مرّر بالمرجع.', 'مؤشرات ذكية في الحاويات.', 'عطّل نسخ الأساس.', 'clone للنسخ.', 'فعّل التحذيرات.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['النسخ بالقيمة يقطع المشتق.', 'يضيع السلوك والبيانات.', 'المراجع والمؤشرات هي الحل.', 'تعطيل النسخ يمنعه.', 'clone لنسخ بالنوع الحقيقي.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Upcasting and Downcasting</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'أثبت التقطيع بمقارنة نداء النسخة والمرجع.',
      hint: 'virtual.',
      solution: { h: 'الناتج <code>A B</code>.', code: String.raw`#include <iostream>
using namespace std;

struct A { virtual ~A() = default; virtual const char* n() const { return "A"; } };
struct B : A { const char* n() const override { return "B"; } };

int main() { B b; A s = b; const A& r = b; cout << s.n() << " " << r.n() << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'اجمع مساحات مربعين في <code>vector&lt;unique_ptr&lt;Shape&gt;&gt;</code>.',
      hint: 'مؤشرات.',
      solution: { h: 'الناتج <code>13</code>.', code: String.raw`#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct S { virtual ~S() = default; virtual double a() const = 0; };
struct Sq : S { double s; explicit Sq(double s) : s(s) {} double a() const override { return s * s; } };

int main() { vector<unique_ptr<S>> v; v.push_back(make_unique<Sq>(2)); v.push_back(make_unique<Sq>(3)); double t = 0; for (auto& p : v) t += p->a(); cout << t << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا يمنع تعطيل نسخ الأساس التقطيع؟',
      hint: 'يتحول لخطأ ترجمة.',
      solution: { h: 'لأن أي محاولة نسخ بالقيمة إلى الأساس لن تُترجم، فيظهر الخطأ مبكرًا بدل أن يحدث تقطيع صامت.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما التقطيع؟',
      options: ['نسخ الأساس فقط من كائن مشتق', 'حذف الأساس', 'نسخ عميق', 'تحويل ديناميكي'], answer: 0,
      explain: 'يقطع.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. يقطع.', 2: 'هذا الخيار لا يطابق القاعدة. يقطع.', 3: 'هذا الخيار لا يطابق القاعدة. يقطع.' } },
    { type: 'mcq', q: 'كيف نتجنبه؟',
      options: ['مراجع ومؤشرات', 'نسخ بالقيمة', 'static', 'friend'], answer: 0,
      explain: 'مرجع.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. مرجع.', 2: 'هذا الخيار لا يطابق القاعدة. مرجع.', 3: 'هذا الخيار لا يطابق القاعدة. مرجع.' } },
    { type: 'tf', q: 'vector&lt;Base&gt; يحفظ المشتقات.', answer: false,
      explain: 'يقطعها.' },
    { type: 'tf', q: 'clone يحفظ النوع الحقيقي.', answer: true,
      explain: 'نعم.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct A { virtual int f() const { return 1; } virtual ~A() = default; };
struct B : A { int f() const override { return 2; } };
void g(A a) { cout << a.f(); }
void h(const A& a) { cout << a.f(); }
int main() { B b; g(b); h(b); cout << endl; }`,
      options: ['12', '22', '11', '21'], answer: 0,
      explain: 'تقطيع ثم مرجع.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تقطيع ثم مرجع.', 2: 'هذا الخيار لا يطابق القاعدة. تقطيع ثم مرجع.', 3: 'هذا الخيار لا يطابق القاعدة. تقطيع ثم مرجع.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`vector<Animal> v;
v.push_back(Dog());`,
      options: ['تقطيع', 'لا مشكلة', 'بطء', 'تسريب'], answer: 0,
      explain: 'يُنسخ Animal.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. يُنسخ Animal.', 2: 'هذا الخيار لا يطابق القاعدة. يُنسخ Animal.', 3: 'هذا الخيار لا يطابق القاعدة. يُنسخ Animal.' } },
    { type: 'complete', q: 'أكمل.', code: 'void f(const Base______ b);', accepted: ['&'],
      explain: 'مرجع.' },
    { type: 'analysis', q: 'لماذا يعد التقطيع خطرًا؟',
      options: ['يحدث بصمت ويضيع السلوك', 'بطيء', 'لا يُترجم', 'تسريب'], answer: 0,
      explain: 'صامت.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. صامت.', 2: 'هذا الخيار لا يطابق القاعدة. صامت.', 3: 'هذا الخيار لا يطابق القاعدة. صامت.' } },
    { type: 'thinking', q: 'ما أفضل وقاية؟',
      options: ['تعطيل نسخ الأساس وclone', 'تجاهله', 'static', 'نسخ كثير'], answer: 0,
      explain: 'خطأ مبكر.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. خطأ مبكر.', 2: 'هذا الخيار لا يطابق القاعدة. خطأ مبكر.', 3: 'هذا الخيار لا يطابق القاعدة. خطأ مبكر.' } }
  ]
};
