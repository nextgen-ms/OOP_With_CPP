/* Module 07 — Lesson 02: Types of Polymorphism */
window.LESSONS['m7-l2'] = {
  ar: 'أنواع تعدد الأشكال (Types of Polymorphism)',
  meta: { min: 30, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'في C++ يوجد نوعان رئيسيان: <strong>تعدد أشكال وقت الترجمة</strong> (<span class="en">compile-time</span>) ويُحسم فيه الاختيار قبل التشغيل (التحميل الزائد، القوالب)، و<strong>تعدد أشكال وقت التشغيل</strong> (<span class="en">runtime</span>) ويُحسم عبر الدوال الافتراضية. نضع الخريطة هنا وسنفصّل كلًا في دروسه.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['التمييز بين النوعين.', 'ربط كل نوع بآليته (overload، template، virtual).', 'معرفة الكلفة والمرونة.', 'اختيار النوع المناسب لمشكلة.', 'قراءة مثال لكل نوع.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'الخريطة', head: ['النوع', 'الآلية', 'الحسم'], rows: [
        ['وقت الترجمة', 'Function/Operator overloading، Templates', 'المترجم'],
        ['وقت التشغيل', 'virtual + override', 'البرنامج وقت التشغيل']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'وقت الترجمة: أسرع وأقل مرونة. وقت التشغيل: أكثر مرونة وفيه كلفة بسيطة.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'وقت الترجمة: overloading', code: String.raw`#include <iostream>
using namespace std;

void show(int x) { cout << "int " << x << endl; }
void show(double x) { cout << "double " << x << endl; }

int main() { show(3); show(2.5); }`,
        output: 'int 3\ndouble 2.5',
        steps: ['المترجم يختار النسخة من نوع المعامل.', 'لا كلفة وقت تشغيل.', 'الناتج: <code>int 3</code> ثم <code>double 2.5</code>.'],
        why: 'الاختيار محسوم قبل التشغيل.' },
      { t: 'h3', h: 'وقت الترجمة: القوالب' },
      { t: 'code', level: 'INTERMEDIATE', title: 'template', code: String.raw`#include <iostream>
#include <string>
using namespace std;

template <typename T>
T bigger(T a, T b) { return a > b ? a : b; }

int main() { cout << bigger(3, 7) << " " << bigger(2.5, 1.5) << " " << bigger(string("a"), string("b")) << endl; }`,
        output: '7 2.5 b',
        steps: ['نكتب الدالة مرة وتُولَّد نسخة لكل نوع.', 'لا تحتاج وراثة.', 'الناتج: <code>7 2.5 b</code>.'],
        why: 'تعدد أشكال بلا virtual.' },
      { t: 'h3', h: 'وقت التشغيل: virtual' },
      { t: 'code', level: 'ADVANCED', title: 'القرار وقت التشغيل', code: String.raw`#include <iostream>
#include <memory>
using namespace std;

struct Op { virtual ~Op() = default; virtual int apply(int a, int b) const = 0; };
struct Add : Op { int apply(int a, int b) const override { return a + b; } };
struct Mul : Op { int apply(int a, int b) const override { return a * b; } };

int main() {
    int choice = 2;                                  // decided at run time (e.g. user input)
    unique_ptr<Op> op = choice == 1 ? unique_ptr<Op>(make_unique<Add>()) : unique_ptr<Op>(make_unique<Mul>());
    cout << op->apply(3, 4) << endl;
}`,
        output: '12',
        steps: ['النوع الحقيقي يُعرف أثناء التشغيل.', 'لا يمكن حسمه بالقوالب.', 'الناتج: <code>12</code>.'],
        why: 'نستعمله حين يتغير السلوك بحسب بيانات وقت التشغيل.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm7a-binding', title: 'Types of Polymorphism', cap: 'وقت الترجمة ووقت التشغيل.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'مقارنة عملية', code: String.raw`#include <iostream>
using namespace std;

template <typename T> T twice(T v) { return v + v; }        // compile-time

struct Greeter { virtual ~Greeter() = default; virtual const char* hi() const = 0; };
struct En : Greeter { const char* hi() const override { return "hello"; } };
struct Ar : Greeter { const char* hi() const override { return "marhaba"; } };

int main() {
    const Greeter* g[] = { new En, new Ar };
    cout << twice(21) << " " << g[0]->hi() << " " << g[1]->hi() << endl;
    delete g[0]; delete g[1];
}`,
        output: '42 hello marhaba',
        steps: ['القالب يحسم النوع وقت الترجمة.', 'الدالة الافتراضية تحسمه وقت التشغيل.'],
        why: 'لكل نوع مكانه.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'مقارنة', head: ['', 'وقت الترجمة', 'وقت التشغيل'], rows: [
        ['السرعة', 'أعلى', 'أبطأ قليلًا'],
        ['المرونة', 'محدودة', 'عالية'],
        ['يتطلب', 'نوعًا معروفًا', 'واجهة وراثة'],
        ['حجم الكود', 'قد يزيد', 'أقل']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'lib', t: 'مكتبات', h: 'قوالب STL.' },
        { ic: 'ui', t: 'واجهة', h: 'عناصر بسلوك متغير.' },
        { ic: 'math', t: 'رياضيات', h: 'overloading.' },
        { ic: 'plugin', t: 'إضافات', h: 'virtual.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`template <typename T> void f(T& obj) { obj.draw(); }   // يتطلب النوع المعروف`, why: 'لا يصلح لقائمة غير متجانسة.', right: String.raw`vector<unique_ptr<Shape>>   // ✓ virtual`, avoid: 'virtual للأنواع غير المعروفة وقت الترجمة.' },
      { t: 'fix', wrong: String.raw`virtual double add(double a, double b);   // ✗ لمجرد جمع أرقام`, why: 'كلفة بلا حاجة.', right: String.raw`template<class T> T add(T a, T b);   // ✓`, avoid: 'القالب أنسب.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['استعمل القوالب حين يُعرف النوع وقت الترجمة.', 'virtual حين لا يُعرف.', 'تجنب التعقيد.', 'قس الأداء عند الشك.', 'اختر الأبسط.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['نوعان: ترجمة وتشغيل.', 'الترجمة بالتحميل الزائد والقوالب.', 'التشغيل بـ virtual.', 'التشغيل أكثر مرونة.', 'الترجمة أسرع.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Compile-Time Polymorphism</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب دالتين overload وجرّبهما.',
      hint: 'overloading.',
      solution: { h: 'الناتج <code>i d</code>.', code: String.raw`#include <iostream>
using namespace std;

void f(int) { cout << "i "; }
void f(double) { cout << "d"; }

int main() { f(1); f(1.5); cout << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'اكتب قالب <code>smaller</code> وجرّبه مع int وdouble.',
      hint: 'template.',
      solution: { h: 'الناتج <code>3 1.5</code>.', code: String.raw`#include <iostream>
using namespace std;

template <typename T> T smaller(T a, T b) { return a < b ? a : b; }

int main() { cout << smaller(3, 9) << " " << smaller(1.5, 2.5) << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'متى لا يكفي القالب ونحتاج virtual؟',
      hint: 'النوع وقت التشغيل.',
      solution: { h: 'حين لا يُعرف النوع إلا وقت التشغيل (قائمة غير متجانسة أو اختيار من مدخلات المستخدم).' } }
  ],
  quiz: [
    { type: 'mcq', q: 'أي منهما يُحسم وقت الترجمة؟',
      options: ['overloading', 'virtual', 'override', 'dynamic_cast'], answer: 0,
      explain: 'overloading.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. overloading.', 2: 'هذا الخيار لا يطابق القاعدة. overloading.', 3: 'هذا الخيار لا يطابق القاعدة. overloading.' } },
    { type: 'mcq', q: 'أي منهما وقت التشغيل؟',
      options: ['virtual', 'template', 'overload', 'constexpr'], answer: 0,
      explain: 'virtual.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. virtual.', 2: 'هذا الخيار لا يطابق القاعدة. virtual.', 3: 'هذا الخيار لا يطابق القاعدة. virtual.' } },
    { type: 'tf', q: 'القوالب شكل من تعدد الأشكال.', answer: true,
      explain: 'وقت الترجمة.' },
    { type: 'tf', q: 'virtual أسرع من التحميل الزائد.', answer: false,
      explain: 'أبطأ قليلًا.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
template <typename T> T dbl(T x) { return x * 2; }
int main() { cout << dbl(4) << " " << dbl(1.5) << endl; }`,
      options: ['8 3', '4 1.5', '8 1.5', '4 3'], answer: 0,
      explain: 'ضعف كل قيمة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. ضعف كل قيمة.', 2: 'هذا الخيار لا يطابق القاعدة. ضعف كل قيمة.', 3: 'هذا الخيار لا يطابق القاعدة. ضعف كل قيمة.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`template <typename T> T f(T a, T b) { return a + b; }
int main() { f(1, 2.5); }`,
      options: ['نوعان مختلفان لـ T', 'لا يُترجم لأن int', 'لا مشكلة', 'تسريب'], answer: 0,
      explain: 'تعارض استنتاج T.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تعارض استنتاج T.', 2: 'هذا الخيار لا يطابق القاعدة. تعارض استنتاج T.', 3: 'هذا الخيار لا يطابق القاعدة. تعارض استنتاج T.' } },
    { type: 'complete', q: 'أكمل.', code: 'template <typename ______> T f(T x);', accepted: ['T'],
      explain: 'اسم المعامل.' },
    { type: 'analysis', q: 'متى نختار القالب؟',
      options: ['النوع معروف وقت الترجمة', 'النوع مجهول', 'لقائمة غير متجانسة', 'لمشتقات'], answer: 0,
      explain: 'أسرع.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. أسرع.', 2: 'هذا الخيار لا يطابق القاعدة. أسرع.', 3: 'هذا الخيار لا يطابق القاعدة. أسرع.' } },
    { type: 'thinking', q: 'متى نختار virtual؟',
      options: ['النوع مجهول إلا وقت التشغيل', 'دائمًا', 'أبدًا', 'لجمع الأعداد'], answer: 0,
      explain: 'مرونة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. مرونة.', 2: 'هذا الخيار لا يطابق القاعدة. مرونة.', 3: 'هذا الخيار لا يطابق القاعدة. مرونة.' } }
  ]
};
