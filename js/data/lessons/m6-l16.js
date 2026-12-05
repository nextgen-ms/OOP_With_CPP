/* Module 06 — Lesson 16: Function Overriding */
window.LESSONS['m6-l16'] = {
  ar: 'إعادة تعريف الدوال (Function Overriding)',
  meta: { min: 35, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'إعادة التعريف (<span class="en">overriding</span>) تعني أن المشتق يقدم تنفيذًا خاصًا لدالة <strong>افتراضية</strong> (<code>virtual</code>) في الأساس بنفس التوقيع. عند النداء عبر مؤشر أو مرجع للأساس يُنفَّذ تعريف <em>النوع الحقيقي</em> للكائن. هذا قلب التعدد الشكلي.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['كتابة دالة <code>virtual</code> وإعادة تعريفها بـ <code>override</code>.', 'فهم الفرق بين النداء عبر كائن وعبر مرجع.', 'استعمال <code>final</code> لمنع إعادة التعريف.', 'استدعاء نسخة الأساس من داخل المشتق.', 'قواعد التوقيع (const وأنواع الإرجاع المتغايرة).'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'شروط override', head: ['الشرط', 'التفصيل'], rows: [
        ['virtual في الأساس', 'مطلوب'],
        ['نفس الاسم والمعاملات', 'مطلوب (وconst)'],
        ['الإرجاع', 'نفسه أو covariant'],
        ['override', 'يُنصح به']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'اكتب <code>override</code> دائمًا: لو لم تتطابق الدالة مع افتراضية في الأساس يعطيك المترجم خطأً بدل أن تُخفي دالة دون قصد.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'أول override', code: String.raw`#include <iostream>
using namespace std;

struct Animal {
    virtual ~Animal() = default;
    virtual void speak() const { cout << "..." << endl; }
};
struct Dog : Animal { void speak() const override { cout << "woof" << endl; } };
struct Cat : Animal { void speak() const override { cout << "meow" << endl; } };

int main() {
    Dog d; Cat c; Animal a;
    const Animal* v[3] = {&d, &c, &a};
    for (auto* x : v) x->speak();
}`,
        output: 'woof\nmeow\n...',
        steps: ['النداء عبر <code>Animal*</code> يصل لنسخة النوع الحقيقي.', '<code>Animal</code> نفسه يستعمل الأصلية.', 'الناتج: <code>woof</code> ثم <code>meow</code> ثم <code>...</code>.'],
        why: 'نفس الشفرة تعمل بسلوكيات مختلفة.' },
      { t: 'h3', h: 'بلا virtual: لا تعدد' },
      { t: 'code', level: 'INTERMEDIATE', title: 'الفرق الجوهري', code: String.raw`#include <iostream>
using namespace std;

struct A { void f() const { cout << "A "; } virtual void g() const { cout << "A "; } virtual ~A() = default; };
struct B : A { void f() const { cout << "B "; } void g() const override { cout << "B "; } };

int main() {
    B b;
    const A& r = b;
    r.f();      // non-virtual: static type A
    r.g();      // virtual: real type B
    cout << endl;
}`,
        output: 'A B ',
        steps: ['<code>f</code> غير افتراضية فتُحسم بنوع المرجع <code>A</code>.', '<code>g</code> افتراضية فتُحسم بالنوع الحقيقي <code>B</code>.', 'الناتج: <code>A B</code>.'],
        why: 'virtual شرط لإعادة التعريف.' },
      { t: 'h3', h: 'final وتوسيع الأساس' },
      { t: 'code', level: 'ADVANCED', title: 'final واستدعاء الأساس', code: String.raw`#include <iostream>
using namespace std;

struct Base {
    virtual ~Base() = default;
    virtual void run() const { cout << "base-run "; }
};
struct Mid : Base {
    void run() const override { Base::run(); cout << "mid-run "; }
};
struct Leaf final : Mid {                   // cannot be derived from
    void run() const override { Mid::run(); cout << "leaf-run"; }
};

int main() {
    Leaf l;
    const Base& b = l;
    b.run();
    cout << endl;
}`,
        output: 'base-run mid-run leaf-run',
        steps: ['كل مستوى يوسع الذي قبله بدل أن يستبدله.', '<code>final</code> يمنع الاشتقاق من <code>Leaf</code>.', 'الناتج: <code>base-run mid-run leaf-run</code>.'],
        why: '<code>final</code> على دالة أو صنف يغلق التوسعة.' },
      { t: 'h3', h: 'نوع إرجاع متغاير' },
      { t: 'code', level: 'ADVANCED', title: 'covariant return', code: String.raw`#include <iostream>
using namespace std;

struct Doc { virtual ~Doc() = default; virtual Doc* clone() const { return new Doc(*this); } virtual const char* name() const { return "Doc"; } };
struct Pdf : Doc {
    Pdf* clone() const override { return new Pdf(*this); }        // covariant: Pdf* is-a Doc*
    const char* name() const override { return "Pdf"; }
};

int main() {
    Pdf p;
    Doc* c = static_cast<const Doc&>(p).clone();
    cout << c->name() << endl;
    delete c;
}`,
        output: 'Pdf',
        steps: ['يمكن للمشتق أن يعيد مؤشرًا لنوع أكثر تخصصًا.', 'النداء عبر <code>Doc</code> أعاد نسخة <code>Pdf</code> فعلًا.', 'الناتج: <code>Pdf</code>.'],
        why: 'نمط <code>clone()</code> الشائع.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm6a-hierarchy', title: 'Function Overriding', cap: 'المشتق يعيد تعريف سلوك دالة افتراضية في الأساس.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'حاسبة رواتب', code: String.raw`#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct Employee { virtual ~Employee() = default; virtual double pay() const { return 1000; } };
struct Dev : Employee { double pay() const override { return Employee::pay() + 500; } };
struct Boss : Employee { double pay() const override { return Employee::pay() * 3; } };

int main() {
    vector<unique_ptr<Employee>> v;
    v.push_back(make_unique<Employee>());
    v.push_back(make_unique<Dev>());
    v.push_back(make_unique<Boss>());
    for (auto& e : v) cout << e->pay() << " ";
    cout << endl;
}`,
        output: '1000 1500 3000 ',
        steps: ['كل نوع يحسب راتبه بقاعدته.'],
        why: 'نفس الحلقة لثلاثة أنواع.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'overriding مقابل hiding', head: ['', 'override', 'hiding'], rows: [
        ['virtual', 'نعم', 'لا'],
        ['وقت الحسم', 'التشغيل', 'الترجمة'],
        ['الاستعمال', 'تعدد الأشكال', 'غالبًا خطأ']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'pay', t: 'رواتب', h: 'قاعدة لكل نوع.' },
        { ic: 'shape', t: 'أشكال', h: 'area لكل شكل.' },
        { ic: 'ui', t: 'واجهة', h: 'draw لكل عنصر.' },
        { ic: 'game', t: 'لعبة', h: 'update لكل كيان.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`struct D : B { void f() {} };   // B::f غير virtual ✗`, why: 'لا تعدد شكلي.', right: String.raw`virtual void f();   // ✓ في الأساس`, avoid: 'اجعلها virtual.' },
      { t: 'fix', wrong: String.raw`void f() override;   // الأساس: void f() const ✗`, why: 'const مفقودة.', right: String.raw`void f() const override;   // ✓`, avoid: 'طابق التوقيع كاملًا.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['اكتب override دائمًا.', 'هادم virtual في الأساس.', 'استدعِ Base::f لتوسيع السلوك.', 'استعمل final عند إغلاق التصميم.', 'لا تغيّر دلالة الدالة.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['override يتطلب virtual.', 'النداء عبر الأساس ينفذ نسخة النوع الحقيقي.', 'override يحمي من أخطاء التوقيع.', 'final يمنع التوسعة.', 'covariant يسمح بإرجاع أخص.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Using Base Class Members</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اجعل <code>Dog</code> يعيد تعريف <code>speak</code>.',
      hint: 'override.',
      solution: { h: 'الناتج <code>woof</code>.', code: String.raw`#include <iostream>
using namespace std;

struct A { virtual ~A() = default; virtual void speak() const { cout << "..." << endl; } };
struct Dog : A { void speak() const override { cout << "woof" << endl; } };

int main() { Dog d; const A& a = d; a.speak(); }` } },
    { type: 'practical', level: 'متوسط',
      q: 'وسّع نسخة الأساس: اطبع <code>base+</code> ثم <code>derived</code>.',
      hint: 'Base::f.',
      solution: { h: 'الناتج <code>base+derived</code>.', code: String.raw`#include <iostream>
using namespace std;

struct A { virtual ~A() = default; virtual void f() const { cout << "base+"; } };
struct B : A { void f() const override { A::f(); cout << "derived" << endl; } };

int main() { B b; b.f(); }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا تفيد <code>override</code> عند تعديل توقيع الأساس لاحقًا؟',
      hint: 'التحقق.',
      solution: { h: 'لأن المترجم سيعطي خطأً فورًا في كل مشتق لم يعد يطابق، بدل أن تتحول الدالة بصمت إلى دالة جديدة تُخفي الأساس.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما شرط إعادة التعريف؟',
      options: ['دالة virtual بنفس التوقيع', 'static', 'private', 'friend'], answer: 0,
      explain: 'virtual.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. virtual.', 2: 'هذا الخيار لا يطابق القاعدة. virtual.', 3: 'هذا الخيار لا يطابق القاعدة. virtual.' } },
    { type: 'mcq', q: 'ماذا يحسم النداء عبر مرجع الأساس؟',
      options: ['النوع الحقيقي للكائن', 'نوع المرجع', 'العنوان', 'الاسم'], answer: 0,
      explain: 'للدوال الافتراضية.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. للدوال الافتراضية.', 2: 'هذا الخيار لا يطابق القاعدة. للدوال الافتراضية.', 3: 'هذا الخيار لا يطابق القاعدة. للدوال الافتراضية.' } },
    { type: 'tf', q: 'override بلا virtual في الأساس يُترجم.', answer: false,
      explain: 'خطأ.' },
    { type: 'tf', q: 'final تمنع الاشتقاق أو إعادة التعريف.', answer: true,
      explain: 'نعم.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct A { virtual void f() const { cout << "A"; } virtual ~A() = default; };
struct B : A { void f() const override { cout << "B"; } };
int main() { B b; const A& r = b; r.f(); cout << endl; }`,
      options: ['B', 'A', 'AB', 'خطأ'], answer: 0,
      explain: 'النوع الحقيقي.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. النوع الحقيقي.', 2: 'هذا الخيار لا يطابق القاعدة. النوع الحقيقي.', 3: 'هذا الخيار لا يطابق القاعدة. النوع الحقيقي.' } },
    { type: 'error', q: 'ما الخطأ؟', code: String.raw`struct A { virtual void f() const {} virtual ~A() = default; };
struct B : A { void f() override {} };`,
      options: ['const مفقودة فلا تطابق', 'لا خطأ', 'لأن struct', 'virtual ناقصة'], answer: 0,
      explain: 'override يفشل.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. override يفشل.', 2: 'هذا الخيار لا يطابق القاعدة. override يفشل.', 3: 'هذا الخيار لا يطابق القاعدة. override يفشل.' } },
    { type: 'complete', q: 'أكمل.', code: 'void run() const ______;', accepted: ['override'],
      explain: 'override.' },
    { type: 'analysis', q: 'ما فائدة override؟',
      options: ['كشف عدم التطابق', 'سرعة', 'تقليل الأسطر', 'حذف الأساس'], answer: 0,
      explain: 'أمان.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. أمان.', 2: 'هذا الخيار لا يطابق القاعدة. أمان.', 3: 'هذا الخيار لا يطابق القاعدة. أمان.' } },
    { type: 'thinking', q: 'متى نستعمل final؟',
      options: ['حين نغلق التوسعة', 'دائمًا', 'أبدًا', 'للثوابت'], answer: 0,
      explain: 'تصميم نهائي.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تصميم نهائي.', 2: 'هذا الخيار لا يطابق القاعدة. تصميم نهائي.', 3: 'هذا الخيار لا يطابق القاعدة. تصميم نهائي.' } }
  ]
};
