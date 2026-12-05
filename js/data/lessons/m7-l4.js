/* Module 07 — Lesson 04: Runtime Polymorphism */
window.LESSONS['m7-l4'] = {
  ar: 'تعدد الأشكال وقت التشغيل (Runtime Polymorphism)',
  meta: { min: 35, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'في تعدد الأشكال وقت التشغيل لا يعرف المترجم أي دالة ستُنفَّذ؛ يقرر البرنامج <strong>أثناء التشغيل</strong> بحسب النوع الحقيقي للكائن الذي يشير إليه المؤشر. الوسيلة: دوال <code>virtual</code>. هذا يتيح كودًا يعمل مع أنواع لم تُكتب بعد.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['كتابة هرم بدالة افتراضية.', 'النداء عبر مؤشر ومرجع.', 'التمييز بين النوع الساكن والنوع الحقيقي.', 'اختيار النوع وقت التشغيل.', 'معرفة الكلفة البسيطة.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'نوعان لكل مؤشر', head: ['النوع', 'معناه'], rows: [
        ['الساكن (static type)', 'ما كُتب في التعريف: <code>Shape*</code>'],
        ['الديناميكي (dynamic type)', 'النوع الحقيقي: <code>Circle</code>']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'مع <code>virtual</code> يُحسم الاستدعاء بالنوع <strong>الديناميكي</strong>. وبدونه بالنوع الساكن.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'الأنواع الساكن والديناميكي', code: String.raw`#include <iostream>
using namespace std;

struct Animal { virtual ~Animal() = default; virtual const char* sound() const { return "..."; } };
struct Dog : Animal { const char* sound() const override { return "woof"; } };

int main() {
    Dog d;
    Animal* p = &d;                 // static type Animal*, dynamic type Dog
    cout << p->sound() << endl;
}`,
        output: 'woof',
        steps: ['النوع الساكن <code>Animal*</code>، والحقيقي <code>Dog</code>.', 'يُنفذ <code>Dog::sound</code>.', 'الناتج: <code>woof</code>.'],
        why: 'virtual تجعل الحسم وقت التشغيل.' },
      { t: 'h3', h: 'الاختيار وقت التشغيل' },
      { t: 'code', level: 'INTERMEDIATE', title: 'نوع من مدخل', code: String.raw`#include <iostream>
#include <memory>
#include <string>
using namespace std;

struct Format { virtual ~Format() = default; virtual string apply(const string& s) const = 0; };
struct Upper : Format { string apply(const string& s) const override { string r = s; for (char& c : r) c = static_cast<char>(toupper(c)); return r; } };
struct Wrap : Format { string apply(const string& s) const override { return "[" + s + "]"; } };

unique_ptr<Format> make(char code) {
    if (code == 'u') return make_unique<Upper>();
    return make_unique<Wrap>();
}

int main() {
    for (char c : {'u', 'w'}) cout << make(c)->apply("hi") << " ";
    cout << endl;
}`,
        output: 'HI [hi] ',
        steps: ['الدالة <code>make</code> تقرر النوع من قيمة وقت التشغيل.', 'لا يعرف المستعمل النوع الحقيقي.', 'الناتج: <code>HI [hi]</code>.'],
        why: 'مصنع بسيط (Factory).' },
      { t: 'h3', h: 'الكلفة' },
      { t: 'code', level: 'ADVANCED', title: 'حجم الكائن', code: String.raw`#include <iostream>
using namespace std;

struct Plain { int a; };
struct Poly { int a; virtual void f() {} virtual ~Poly() = default; };

int main() { cout << (sizeof(Poly) > sizeof(Plain)) << endl; }`,
        output: '1',
        steps: ['وجود دالة افتراضية يضيف مؤشرًا خفيًا (vptr) لكل كائن.', 'الناتج: <code>1</code>.'],
        why: 'الكلفة: مؤشر لكل كائن وقفزة غير مباشرة لكل نداء.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm7a-dispatch', title: 'Runtime Polymorphism', cap: 'الدالة المنفذة تتحدد بنوع الكائن الحقيقي.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'دفع', code: String.raw`#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct Pay { virtual ~Pay() = default; virtual double fee(double a) const = 0; };
struct Card : Pay { double fee(double a) const override { return a * 0.02; } };
struct Cash : Pay { double fee(double) const override { return 0; } };

int main() {
    vector<unique_ptr<Pay>> v;
    v.push_back(make_unique<Card>());
    v.push_back(make_unique<Cash>());
    for (auto& p : v) cout << p->fee(100) << " ";
    cout << endl;
}`,
        output: '2 0 ',
        steps: ['الرسوم تُحسب بحسب وسيلة الدفع الحقيقية.'],
        why: 'هذا نظام دفع صغير.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'الكلفة والفائدة', head: ['الكلفة', 'الفائدة'], rows: [
        ['vptr لكل كائن', 'مرونة وقت التشغيل'],
        ['نداء غير مباشر', 'توسع بلا تعديل'],
        ['لا inline غالبًا', 'واجهات موحدة']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'pay', t: 'دفع', h: 'Card وCash.' },
        { ic: 'media', t: 'وسائط', h: 'Mp3 وVideo.' },
        { ic: 'ui', t: 'واجهة', h: 'Button وLabel.' },
        { ic: 'game', t: 'لعبة', h: 'Enemy أنواع.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`Animal a = dog;   // ✗ تقطيع`, why: 'يُنسخ جزء Animal.', right: String.raw`Animal& a = dog;   // ✓`, avoid: 'مرجع أو مؤشر.' },
      { t: 'fix', wrong: String.raw`struct A { void f(); };   // بلا virtual ✗`, why: 'لا تعدد.', right: String.raw`virtual void f();   // ✓`, avoid: 'virtual.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['استعمل مؤشرًا أو مرجعًا.', 'هادم virtual.', 'override.', 'لا تستعمله حيث يكفي القالب.', 'صمم واجهة صغيرة.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الحسم بالنوع الديناميكي.', 'virtual آلية.', 'كلفة صغيرة.', 'يسمح بالتوسع.', 'المصنع يختار النوع.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Function Overloading</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اطبع نوع الحيوان عبر مؤشر الأساس.',
      hint: 'virtual.',
      solution: { h: 'الناتج <code>meow</code>.', code: String.raw`#include <iostream>
using namespace std;

struct A { virtual ~A() = default; virtual const char* s() const { return "..."; } };
struct Cat : A { const char* s() const override { return "meow"; } };

int main() { Cat c; A* p = &c; cout << p->s() << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'اكتب مصنعًا يعيد <code>Add</code> أو <code>Mul</code> بحسب حرف.',
      hint: 'unique_ptr.',
      solution: { h: 'الناتج <code>7 12</code>.', code: String.raw`#include <iostream>
#include <memory>
using namespace std;

struct Op { virtual ~Op() = default; virtual int f(int a, int b) const = 0; };
struct Add : Op { int f(int a, int b) const override { return a + b; } };
struct Mul : Op { int f(int a, int b) const override { return a * b; } };

unique_ptr<Op> make(char c) { if (c == '+') return make_unique<Add>(); return make_unique<Mul>(); }

int main() { cout << make('+')->f(3, 4) << " " << make('*')->f(3, 4) << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'ما كلفة تعدد الأشكال وقت التشغيل؟',
      hint: 'vptr.',
      solution: { h: 'مؤشر إضافي لكل كائن ونداء غير مباشر عبر الجدول، وتعذر inline غالبًا.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الذي يحسم الدالة المنفذة مع virtual؟',
      options: ['النوع الحقيقي', 'نوع المؤشر', 'الاسم', 'الحجم'], answer: 0,
      explain: 'ديناميكي.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. ديناميكي.', 2: 'هذا الخيار لا يطابق القاعدة. ديناميكي.', 3: 'هذا الخيار لا يطابق القاعدة. ديناميكي.' } },
    { type: 'mcq', q: 'ما الكلفة؟',
      options: ['vptr ونداء غير مباشر', 'لا شيء', 'نسخ الكائن', 'هادم'], answer: 0,
      explain: 'صغيرة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. صغيرة.', 2: 'هذا الخيار لا يطابق القاعدة. صغيرة.', 3: 'هذا الخيار لا يطابق القاعدة. صغيرة.' } },
    { type: 'tf', q: 'مصنع يختار النوع وقت التشغيل مثال لهذا النوع.', answer: true,
      explain: 'نعم.' },
    { type: 'tf', q: 'الأساس بلا virtual يعطي تعدد تشغيل.', answer: false,
      explain: 'لا.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct A { virtual int f() const { return 1; } virtual ~A() = default; };
struct B : A { int f() const override { return 2; } };
int main() { B b; A* p = &b; A& r = b; A a = b; cout << p->f() << r.f() << a.f() << endl; }`,
      options: ['221', '222', '111', '212'], answer: 0,
      explain: 'التقطيع في a.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. التقطيع في a.', 2: 'هذا الخيار لا يطابق القاعدة. التقطيع في a.', 3: 'هذا الخيار لا يطابق القاعدة. التقطيع في a.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`Animal a = dog;
a.speak();`,
      options: ['تقطيع', 'لا يُترجم', 'تسريب', 'لا مشكلة'], answer: 0,
      explain: 'يفقد المشتق.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. يفقد المشتق.', 2: 'هذا الخيار لا يطابق القاعدة. يفقد المشتق.', 3: 'هذا الخيار لا يطابق القاعدة. يفقد المشتق.' } },
    { type: 'complete', q: 'أكمل.', code: 'Animal* p = &______;', accepted: ['dog'],
      explain: 'عنوان الكائن.' },
    { type: 'analysis', q: 'ما النوع الذي يحسم مع virtual؟',
      options: ['الديناميكي', 'الساكن', 'الأول', 'العشوائي'], answer: 0,
      explain: 'الحقيقي.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. الحقيقي.', 2: 'هذا الخيار لا يطابق القاعدة. الحقيقي.', 3: 'هذا الخيار لا يطابق القاعدة. الحقيقي.' } },
    { type: 'thinking', q: 'متى نفضل القوالب؟',
      options: ['النوع معروف وقت الترجمة', 'النوع مجهول', 'قائمة غير متجانسة', 'لمشتقات'], answer: 0,
      explain: 'أسرع.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. أسرع.', 2: 'هذا الخيار لا يطابق القاعدة. أسرع.', 3: 'هذا الخيار لا يطابق القاعدة. أسرع.' } }
  ]
};
