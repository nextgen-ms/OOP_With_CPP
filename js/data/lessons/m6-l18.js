/* Module 06 — Lesson 18: The Scope Resolution Operator */
window.LESSONS['m6-l18'] = {
  ar: 'عامل تحديد النطاق (The Scope Resolution Operator)',
  meta: { min: 30, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'العامل <code>::</code> هو أداتنا لتحديد <strong>من أين</strong> يأتي الاسم: من الصنف الأساسي أو المشتق أو النطاق العام أو فضاء الأسماء. في الوراثة نستعمله لحل الغموض، ولاستدعاء نسخة الأساس، ولتعريف الدوال خارج الصنف.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['استعمال <code>Base::f()</code> لتحديد دالة الأساس.', 'استعمال <code>::f()</code> للنطاق العام.', 'حل غموض الوراثة المتعددة.', 'تعريف دوال الأعضاء خارج الصنف.', 'الاستدعاء غير الافتراضي لدالة افتراضية.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'استعمالات ::', head: ['الصيغة', 'المعنى'], rows: [
        ['<code>Base::f()</code>', 'دالة الأساس'],
        ['<code>::f()</code>', 'النطاق العام'],
        ['<code>ns::f()</code>', 'فضاء أسماء'],
        ['<code>Class::f()</code> في التعريف', 'دالة عضو']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'النداء <code>Base::f()</code> <strong>يتجاوز</strong> الربط الديناميكي ويستدعي تنفيذ <code>Base</code> مباشرة حتى لو كانت الدالة افتراضية.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'نطاق عام ونطاق صنف', code: String.raw`#include <iostream>
using namespace std;

int value = 100;                        // global

struct S {
    int value = 1;
    void show() const { cout << value << " " << ::value << endl; }
};

int main() { S().show(); }`,
        output: '1 100',
        steps: ['<code>value</code> داخل الدالة هي عضو الصنف.', '<code>::value</code> هي العامة.', 'الناتج: <code>1 100</code>.'],
        why: '<code>::</code> بدون اسم قبلها تعني النطاق العام.' },
      { t: 'h3', h: 'تجاوز الربط الديناميكي' },
      { t: 'code', level: 'INTERMEDIATE', title: 'Base::f مقابل f', code: String.raw`#include <iostream>
using namespace std;

struct Base { virtual ~Base() = default; virtual void who() const { cout << "Base" << endl; } };
struct D : Base {
    void who() const override { cout << "D" << endl; }
    void test() const { who(); Base::who(); }
};

int main() { D().test(); }`,
        output: 'D\nBase',
        steps: ['<code>who()</code> داخل <code>D</code> تستدعي نسخة <code>D</code>.', '<code>Base::who()</code> تستدعي نسخة الأساس بلا ديناميكية.', 'الناتج: <code>D</code> ثم <code>Base</code>.'],
        why: 'نستعمله لتوسيع سلوك الأساس لا لتجاهله.' },
      { t: 'h3', h: 'حل الغموض' },
      { t: 'code', level: 'ADVANCED', title: 'أكثر من أساس', code: String.raw`#include <iostream>
using namespace std;

struct Camera { void start() const { cout << "camera on" << endl; } };
struct Phone { void start() const { cout << "phone on" << endl; } };
struct SmartPhone : Camera, Phone {
    void start() const { Phone::start(); Camera::start(); }
};

int main() { SmartPhone().start(); }`,
        output: 'phone on\ncamera on',
        steps: ['<code>start</code> معرّفة في الأساسين.', 'نحدد الأساس في كل نداء.', 'الناتج: <code>phone on</code> ثم <code>camera on</code>.'],
        why: 'بدون تحديد النداء غامض.' },
      { t: 'h3', h: 'تعريف خارج الصنف' },
      { t: 'code', level: 'ADVANCED', title: 'Class::member', code: String.raw`#include <iostream>
using namespace std;

class Counter {
    int n_ = 0;
public:
    void inc();
    int get() const;
};

void Counter::inc() { ++n_; }
int Counter::get() const { return n_; }

int main() {
    Counter c;
    c.inc(); c.inc();
    cout << c.get() << endl;
}`,
        output: '2',
        steps: ['<code>Counter::inc</code> تعني دالة <code>inc</code> التابعة للصنف.', 'نفس العامل يربط التعريف بالصنف.', 'الناتج: <code>2</code>.'],
        why: 'هو العامل نفسه بوظيفة مختلفة قليلًا.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm6a-hierarchy', title: 'The Scope Resolution Operator', cap: 'العامل :: يحدد من أي صنف أو نطاق نريد الاسم.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'سجل مضاف إليه', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Logger { void log(const string& m) const { cout << "[log] " << m << endl; } };
struct Timed : Logger {
    void log(const string& m) const { Logger::log("12:00 " + m); }
};

int main() { Timed().log("boot"); }`,
        output: '[log] 12:00 boot',
        steps: ['<code>Logger::log</code> أعاد استعمال الأساس.'],
        why: 'توسيع بدل نسخ.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: '::', head: ['السياق', 'مثال'], rows: [
        ['أساس', 'Base::f()'],
        ['عام', '::x'],
        ['فضاء', 'std::cout'],
        ['تعريف', 'C::f()']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'base', t: 'أساس', h: 'توسيع سلوك الأساس.' },
        { ic: 'glob', t: 'عام', h: 'تجاوز إخفاء محلي.' },
        { ic: 'multi', t: 'متعددة', h: 'تحديد الأساس.' },
        { ic: 'def', t: 'تعريف', h: 'ربط الدالة بصنفها.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`who();   // داخل override يظن أنه يستدعي الأساس ✗ (تكرار لا نهائي)`, why: 'يستدعي نفسه.', right: String.raw`Base::who();   // ✓`, avoid: 'حدد الأساس.' },
      { t: 'fix', wrong: String.raw`int x = 1; struct S { int x; void f() { x = ::x; } };   // ✓ لكن بلا :: تحدث الغموض`, why: 'الاسم المحلي يخفي العام.', right: String.raw`x = ::x;   // ✓`, avoid: 'استعمل :: للعام.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['حدد الأساس عند توسيع السلوك.', 'لا تتجاوز virtual دون سبب.', 'استعمل :: للنطاق العام عند الإخفاء.', 'لا تكرر أسماء متعارضة.', 'اكتب التعريف خارج الصنف بـ Class::.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['<code>::</code> يحدد النطاق.', 'Base::f تتجاوز الربط الديناميكي.', 'يحل الغموض.', 'يربط التعريف بالصنف.', '::x للنطاق العام.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Diamond Problem</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اطبع المتغير العام والمحلي معًا.',
      hint: '::.',
      solution: { h: 'الناتج <code>2 7</code>.', code: String.raw`#include <iostream>
using namespace std;

int v = 7;
int main() { int v = 2; cout << v << " " << ::v << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'في <code>D::f()</code> استدعِ <code>Base::f()</code> قبل رسالتك.',
      hint: 'Base::f.',
      solution: { h: 'الناتج <code>base then d</code>.', code: String.raw`#include <iostream>
using namespace std;

struct B { void f() const { cout << "base then "; } };
struct D : B { void f() const { B::f(); cout << "d" << endl; } };

int main() { D().f(); }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا لا يجوز كتابة <code>who()</code> بدل <code>Base::who()</code> داخل override عند الرغبة بالتوسعة؟',
      hint: 'تكرار لا نهائي.',
      solution: { h: 'لأن who() داخل who() تستدعي نفسها (تكرار لا نهائي)، أما Base::who() فتستدعي نسخة الأساس.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ماذا يفعل <code>::x</code>؟',
      options: ['يصل للمتغير العام', 'يصل للعضو', 'يحذف x', 'يعرّف x'], answer: 0,
      explain: 'النطاق العام.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. النطاق العام.', 2: 'هذا الخيار لا يطابق القاعدة. النطاق العام.', 3: 'هذا الخيار لا يطابق القاعدة. النطاق العام.' } },
    { type: 'mcq', q: 'ماذا يفعل <code>Base::f()</code> مع دالة افتراضية؟',
      options: ['يستدعي نسخة الأساس مباشرة', 'نسخة المشتق', 'لا شيء', 'يحذفها'], answer: 0,
      explain: 'يتجاوز الديناميكية.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. يتجاوز الديناميكية.', 2: 'هذا الخيار لا يطابق القاعدة. يتجاوز الديناميكية.', 3: 'هذا الخيار لا يطابق القاعدة. يتجاوز الديناميكية.' } },
    { type: 'tf', q: '<code>Class::f</code> تربط التعريف بالصنف.', answer: true,
      explain: 'نعم.' },
    { type: 'tf', q: '<code>::</code> تعمل فقط مع الأصناف.', answer: false,
      explain: 'تعمل مع الفضاءات والنطاق العام.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
int x = 10;
struct S { int x = 3; int f() const { return x + ::x; } };
int main() { cout << S().f() << endl; }`,
      options: ['13', '6', '20', '3'], answer: 0,
      explain: '3 + 10.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. 3 + 10.', 2: 'هذا الخيار لا يطابق القاعدة. 3 + 10.', 3: 'هذا الخيار لا يطابق القاعدة. 3 + 10.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`struct B { virtual void f() { } };
struct D : B { void f() override { f(); } };`,
      options: ['تكرار لا نهائي', 'لا يُترجم', 'لا مشكلة', 'تسريب'], answer: 0,
      explain: 'يستدعي نفسه.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. يستدعي نفسه.', 2: 'هذا الخيار لا يطابق القاعدة. يستدعي نفسه.', 3: 'هذا الخيار لا يطابق القاعدة. يستدعي نفسه.' } },
    { type: 'complete', q: 'أكمل.', code: '______::f();', accepted: ['Base'],
      explain: 'اسم الأساس.' },
    { type: 'analysis', q: 'متى نستعمل ::؟',
      options: ['لتحديد مصدر الاسم', 'للسرعة', 'لتقليل الكود', 'للثوابت فقط'], answer: 0,
      explain: 'تحديد.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تحديد.', 2: 'هذا الخيار لا يطابق القاعدة. تحديد.', 3: 'هذا الخيار لا يطابق القاعدة. تحديد.' } },
    { type: 'thinking', q: 'ما أثر Base::f على الدوال الافتراضية؟',
      options: ['يلغي الربط الديناميكي', 'يسرعه', 'يعدّل الأساس', 'لا شيء'], answer: 0,
      explain: 'يستدعي نسخة الأساس.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. يستدعي نسخة الأساس.', 2: 'هذا الخيار لا يطابق القاعدة. يستدعي نسخة الأساس.', 3: 'هذا الخيار لا يطابق القاعدة. يستدعي نسخة الأساس.' } }
  ]
};
