/* Module 07 — Lesson 06: Operator Overloading */
window.LESSONS['m7-l6'] = {
  ar: 'التحميل الزائد للمعاملات (Operator Overloading)',
  meta: { min: 40, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'تحميل المعاملات (<span class="en">Operator Overloading</span>) يسمح لأصنافنا باستعمال صيغة الرياضيات: <code>a + b</code> و<code>cout &lt;&lt; a</code>. هو شكل من تعدد الأشكال وقت الترجمة. نكتب دوال باسم <code>operator+</code> إلخ. الهدف: <strong>معنى بديهي</strong> للمستعمل.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['كتابة معامل عضو وحر.', 'تحميل <code>&lt;&lt;</code> و<code>==</code> و<code>+=</code>.', 'معرفة المعاملات التي لا تُحمَّل.', 'اتباع قواعد المعنى الطبيعي.', 'معاملات المقارنة و<code>&lt;=&gt;</code> (C++20 اختياري).'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'قواعد', head: ['القاعدة', 'التفصيل'], rows: [
        ['لا نخترع معاملات جديدة', 'نحمّل الموجود فقط'],
        ['لا نغيّر الأولوية', 'ثابتة'],
        ['لا تُحمَّل', '<code>::</code> <code>.</code> <code>.*</code> <code>?:</code> <code>sizeof</code>'],
        ['الأعضاء إلزامًا', '<code>=</code> <code>[]</code> <code>()</code> <code>-&gt;</code>']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'حمّل المعامل فقط إذا كان معناه بديهيًا لصنفك. <code>a + b</code> للنقود مقبولة، و<code>a + b</code> لموظفين غير مقبولة.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'Vec2', code: String.raw`#include <iostream>
using namespace std;

struct Vec2 {
    double x, y;
    Vec2 operator+(const Vec2& o) const { return {x + o.x, y + o.y}; }
    Vec2 operator*(double k) const { return {x * k, y * k}; }
    bool operator==(const Vec2& o) const { return x == o.x && y == o.y; }
};

ostream& operator<<(ostream& os, const Vec2& v) { return os << "(" << v.x << ", " << v.y << ")"; }

int main() {
    Vec2 a{1, 2}, b{3, 4};
    cout << a + b << " " << a * 2 << " " << boolalpha << (a == Vec2{1, 2}) << endl;
}`,
        output: '(4, 6) (2, 4) true',
        steps: ['المعاملات الحسابية أعضاء تُعيد قيمة جديدة.', '<code>&lt;&lt;</code> دالة حرة.', 'الناتج: <code>(4, 6) (2, 4) true</code>.'],
        why: 'اجعل <code>operator+</code> <code>const</code>.' },
      { t: 'h3', h: 'المعاملات المركبة' },
      { t: 'code', level: 'INTERMEDIATE', title: '+= و ++', code: String.raw`#include <iostream>
using namespace std;

class Counter {
    int n_ = 0;
public:
    Counter& operator+=(int k) { n_ += k; return *this; }
    Counter& operator++() { ++n_; return *this; }          // prefix
    Counter operator++(int) { Counter t = *this; ++n_; return t; }   // postfix
    int value() const { return n_; }
};

int main() {
    Counter c;
    c += 5;
    ++c;
    Counter old = c++;
    cout << old.value() << " " << c.value() << endl;
}`,
        output: '6 7',
        steps: ['<code>+=</code> و<code>++</code> يعدّلان الكائن ويعيدان مرجعًا (للبادئة).', 'اللاحقة تعيد نسخة قديمة.', 'الناتج: <code>6 7</code>.'],
        why: 'اللاحقة تأخذ <code>int</code> وهمي.' },
      { t: 'h3', h: 'المقارنة والفهرسة' },
      { t: 'code', level: 'ADVANCED', title: '== و < و []', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Version {
    int major_, minor_;
public:
    Version(int a, int b) : major_(a), minor_(b) {}
    bool operator<(const Version& o) const { return major_ != o.major_ ? major_ < o.major_ : minor_ < o.minor_; }
    bool operator==(const Version& o) const { return major_ == o.major_ && minor_ == o.minor_; }
};

class Row {
    vector<int> v_;
public:
    Row(initializer_list<int> l) : v_(l) {}
    int& operator[](size_t i) { return v_[i]; }
    const int& operator[](size_t i) const { return v_[i]; }
};

int main() {
    cout << boolalpha << (Version(1, 2) < Version(1, 5)) << " " << (Version(2, 0) == Version(2, 0)) << " ";
    Row r{10, 20, 30};
    r[1] = 99;
    cout << r[1] << endl;
}`,
        output: 'true true 99',
        steps: ['المقارنة تُعرّف بمعاملين فقط ويُشتق الباقي.', '<code>operator[]</code> عضو إلزامي.', 'الناتج: <code>true true 99</code>.'],
        why: 'للمقارنات الكاملة يمكن استعمال <code>&lt;=&gt;</code> في C++20.' },
      { t: 'h3', h: 'المعامل الحر للتماثل' },
      { t: 'code', level: 'ADVANCED', title: '2 * v', code: String.raw`#include <iostream>
using namespace std;

struct V { double x; };
V operator*(double k, const V& v) { return {k * v.x}; }     // free: lets 2 * v work
V operator*(const V& v, double k) { return k * v; }

int main() { V v{3}; cout << (2 * v).x << " " << (v * 4).x << endl; }`,
        output: '6 12',
        steps: ['المعامل الحر يسمح بالعدد على اليسار.', 'الناتج: <code>6 12</code>.'],
        why: 'تذكير بدرس الوصول والصداقة.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm7a-binding', title: 'Operator Overloading', cap: 'نعيد تعريف +,-,<<,== لأصنافنا.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'نقود', code: String.raw`#include <iostream>
using namespace std;

class Money {
    long cents_;
public:
    explicit Money(long c = 0) : cents_(c) {}
    Money& operator+=(const Money& o) { cents_ += o.cents_; return *this; }
    friend Money operator+(Money a, const Money& b) { return a += b; }
    friend ostream& operator<<(ostream& os, const Money& m) { return os << m.cents_ / 100 << "." << (m.cents_ % 100 < 10 ? "0" : "") << m.cents_ % 100; }
};

int main() { Money a(1050), b(275); cout << a + b << endl; }`,
        output: '13.25',
        steps: ['صنف نقود مع جمع وطباعة طبيعيين.'],
        why: 'هذا استعمال سليم.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'عضو أم حر', head: ['المعامل', 'الأنسب'], rows: [
        ['<code>+=</code> <code>++</code>', 'عضو'],
        ['<code>+</code> <code>==</code>', 'حر أو عضو const'],
        ['<code>&lt;&lt;</code>', 'حر'],
        ['<code>[]</code> <code>()</code>', 'عضو']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'math', t: 'رياضيات', h: 'Vec وMatrix.' },
        { ic: 'money', t: 'مالية', h: 'Money.' },
        { ic: 'io', t: 'طباعة', h: '<< للأصناف.' },
        { ic: 'str', t: 'نصوص', h: '+ و==.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`Vec2 operator+(const Vec2& o) { ... }   // ✗ بلا const`, why: 'لا تعمل مع كائنات const.', right: String.raw`Vec2 operator+(const Vec2& o) const {...}   // ✓`, avoid: 'اجعلها const.' },
      { t: 'fix', wrong: String.raw`Employee operator+(Employee) {}   // ✗ معنى غير بديهي`, why: 'يربك القارئ.', right: String.raw`Employee merge(Employee) {}   // ✓`, avoid: 'سمّها باسم واضح.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['حمّل ما معناه بديهي.', 'const للمعاملات التي لا تعدل.', 'حمّل << حرًا.', 'ابنِ + على +=.', 'لا تغيّر دلالة المعامل.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['نحمّل المعاملات الموجودة.', 'أعضاء أو حرة بحسب الحاجة.', 'للمعنى البديهي فقط.', '= [] () -> أعضاء إلزامًا.', 'نوع من تعدد الأشكال وقت الترجمة.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Function Overriding</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>operator+</code> لصنف <code>P</code> ذي <code>x</code>.',
      hint: 'عضو.',
      solution: { h: 'الناتج <code>5</code>.', code: String.raw`#include <iostream>
using namespace std;

struct P { int x; P operator+(const P& o) const { return {x + o.x}; } };

int main() { cout << (P{2} + P{3}).x << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'حمّل <code>&lt;&lt;</code> لطباعة <code>P(2)</code>.',
      hint: 'دالة حرة.',
      solution: { h: 'الناتج <code>P(2)</code>.', code: String.raw`#include <iostream>
using namespace std;

struct P { int x; };
ostream& operator<<(ostream& os, const P& p) { return os << "P(" << p.x << ")"; }

int main() { cout << P{2} << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا نحمّل <code>&lt;&lt;</code> كدالة حرة؟',
      hint: 'الطرف الأيسر.',
      solution: { h: 'لأن الطرف الأيسر هو ostream وليس صنفنا فلا يمكن أن يكون عضوًا فيه.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الغرض من تحميل المعاملات؟',
      options: ['صيغة طبيعية لأصنافنا', 'سرعة', 'حذف الدوال', 'إخفاء'], answer: 0,
      explain: 'قراءة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. قراءة.', 2: 'هذا الخيار لا يطابق القاعدة. قراءة.', 3: 'هذا الخيار لا يطابق القاعدة. قراءة.' } },
    { type: 'mcq', q: 'أيها لا يُحمَّل؟',
      options: ['::', '+', '==', '[]'], answer: 0,
      explain: 'محظور.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. محظور.', 2: 'هذا الخيار لا يطابق القاعدة. محظور.', 3: 'هذا الخيار لا يطابق القاعدة. محظور.' } },
    { type: 'tf', q: 'يمكن اختراع معامل جديد.', answer: false,
      explain: 'لا.' },
    { type: 'tf', q: '+= تُنفَّذ غالبًا كعضو.', answer: true,
      explain: 'نعم.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct C { int n = 0; C& operator++() { ++n; return *this; } C operator++(int) { C t = *this; ++n; return t; } };
int main() { C c; ++c; C o = c++; cout << o.n << c.n << endl; }`,
      options: ['12', '21', '11', '22'], answer: 0,
      explain: 'o=1 وc=2.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. o=1 وc=2.', 2: 'هذا الخيار لا يطابق القاعدة. o=1 وc=2.', 3: 'هذا الخيار لا يطابق القاعدة. o=1 وc=2.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`struct V { int x; };
V a, b;
auto c = a + b;`,
      options: ['لا operator+ معرّف', 'لا مشكلة', 'بطء', 'تسريب'], answer: 0,
      explain: 'يجب تعريفه.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. يجب تعريفه.', 2: 'هذا الخيار لا يطابق القاعدة. يجب تعريفه.', 3: 'هذا الخيار لا يطابق القاعدة. يجب تعريفه.' } },
    { type: 'complete', q: 'أكمل.', code: 'V operator+(const V& o) ______ { return {}; }', accepted: ['const'],
      explain: 'const.' },
    { type: 'analysis', q: 'متى نحمّل المعامل؟',
      options: ['حين يكون معناه بديهيًا', 'دائمًا', 'أبدًا', 'لتقليل الأسطر'], answer: 0,
      explain: 'قراءة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. قراءة.', 2: 'هذا الخيار لا يطابق القاعدة. قراءة.', 3: 'هذا الخيار لا يطابق القاعدة. قراءة.' } },
    { type: 'thinking', q: 'لماذا نبني + على +=؟',
      options: ['لتقليل التكرار', 'للسرعة', 'لتقليل الذاكرة', 'لأنه إلزامي'], answer: 0,
      explain: 'مصدر واحد.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. مصدر واحد.', 2: 'هذا الخيار لا يطابق القاعدة. مصدر واحد.', 3: 'هذا الخيار لا يطابق القاعدة. مصدر واحد.' } }
  ]
};
