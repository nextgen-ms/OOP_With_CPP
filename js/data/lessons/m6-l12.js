/* Module 06 — Lesson 12: Constructor Execution in Inheritance */
window.LESSONS['m6-l12'] = {
  ar: 'تنفيذ دوال البناء في الوراثة (Constructor Execution in Inheritance)',
  meta: { min: 35, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'عند إنشاء كائن مشتق يجري البناء بترتيب ثابت: <strong>الأساسات أولًا</strong> (بترتيب إعلانها)، ثم <strong>أعضاء المشتق</strong> (بترتيب إعلانها في الصنف)، ثم <strong>جسم مُنشئ المشتق</strong>. فهم هذا الترتيب يمنع أخطاء القراءة قبل التهيئة.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['حفظ الترتيب: أساسات ← أعضاء ← جسم.', 'تمرير معاملات مُنشئ الأساس.', 'معرفة متى يُستدعى مُنشئ الأساس الافتراضي.', 'وراثة المُنشئات بـ <code>using</code>.', 'تتبع الترتيب بالتجربة.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'ترتيب البناء', head: ['الخطوة', 'ما يُبنى'], rows: [
        ['1', 'الأساسات بترتيب الإعلان'],
        ['2', 'الأعضاء بترتيب إعلانها في الصنف'],
        ['3', 'جسم المُنشئ']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'ترتيب القائمة في <code>: a(1), b(2)</code> لا يهم؛ المهم ترتيب <strong>الإعلان</strong> في الصنف.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'أساس ثم عضو ثم جسم', code: String.raw`#include <iostream>
using namespace std;

struct Part { Part() { cout << "Part "; } };
struct Base { Base() { cout << "Base "; } };
struct Derived : Base {
    Part p;
    Derived() { cout << "Derived"; }
};

int main() { Derived d; cout << endl; }`,
        output: 'Base Part Derived',
        steps: ['<code>Base</code> أولًا.', 'ثم العضو <code>p</code>.', 'ثم جسم <code>Derived</code>. الناتج: <code>Base Part Derived</code>.'],
        why: 'الأساس يسبق الأعضاء.' },
      { t: 'h3', h: 'مُنشئ الأساس ذو المعاملات' },
      { t: 'code', level: 'INTERMEDIATE', title: 'تمرير معاملات', code: String.raw`#include <iostream>
using namespace std;

struct Base {
    int x;
    explicit Base(int v) : x(v) { cout << "Base(" << x << ") "; }
};
struct Derived : Base {
    int y;
    Derived(int a, int b) : Base(a), y(b) { cout << "Derived(" << y << ")"; }
};

int main() { Derived d(1, 2); cout << endl; }`,
        output: 'Base(1) Derived(2)',
        steps: ['قائمة التهيئة تبني <code>Base(a)</code> أولًا.', 'ثم <code>y</code> ثم الجسم.', 'الناتج: <code>Base(1) Derived(2)</code>.'],
        why: 'بدونها يُستدعى الافتراضي، ويفشل الترجمة إن لم يوجد.' },
      { t: 'h3', h: 'ترتيب الإعلان لا القائمة' },
      { t: 'code', level: 'ADVANCED', title: 'فخ ترتيب القائمة', code: String.raw`#include <iostream>
using namespace std;

struct Box {
    int a_;
    int b_;
    Box(int v) : b_(v), a_(b_ + 1) { }     // a_ built first (declaration order) using uninitialized b_
};

struct Safe {
    int a_;
    int b_;
    Safe(int v) : a_(v), b_(a_ + 1) {}      // consistent with declaration order
};

int main() {
    Safe s(10);
    cout << s.a_ << " " << s.b_ << endl;
}`,
        output: '10 11',
        steps: ['في <code>Box</code> يُهيَّأ <code>a_</code> أولًا لأنه مُعلن أولًا، فيقرأ <code>b_</code> قبل تهيئته (خطأ).', '<code>Safe</code> يوافق القائمة ترتيب الإعلان.', 'الناتج: <code>10 11</code>.'],
        why: 'رتّب القائمة كما ترتب الإعلان.' },
      { t: 'h3', h: 'وراثة المُنشئات' },
      { t: 'code', level: 'ADVANCED', title: 'using Base::Base', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Base {
    string n;
    Base(string s) : n(std::move(s)) {}
};
struct Derived : Base {
    using Base::Base;      // inherit constructors
};

int main() {
    Derived d("hi");
    cout << d.n << endl;
}`,
        output: 'hi',
        steps: ['<code>using Base::Base</code> تنقل مُنشئات الأساس.', 'لا حاجة لإعادة كتابتها.', 'الناتج: <code>hi</code>.'],
        why: 'مفيدة حين لا تضيف أعضاء تحتاج تهيئة خاصة.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm6a-order', title: 'Constructor Execution in Inheritance', cap: 'يُبنى الأساس أولًا ثم المشتق.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'موظف', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Person {
    string name_;
public:
    explicit Person(string n) : name_(std::move(n)) { cout << "Person " << name_ << endl; }
    const string& name() const { return name_; }
};
class Employee : public Person {
    double salary_;
public:
    Employee(string n, double s) : Person(std::move(n)), salary_(s) { cout << "Employee " << salary_ << endl; }
};

int main() { Employee e("Mona", 4000); }`,
        output: 'Person Mona\nEmployee 4000',
        steps: ['يظهر ترتيب البناء بوضوح.'],
        why: 'Person ثم Employee.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'ما يُبنى أولًا؟', head: ['العنصر', 'الترتيب'], rows: [
        ['أساس', '1'],
        ['عضو', '2'],
        ['جسم', '3']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'log', t: 'تتبع', h: 'طباعة في المُنشئ لفهم الترتيب.' },
        { ic: 'bug', t: 'أخطاء', h: 'قراءة عضو قبل تهيئته.' },
        { ic: 'api', t: 'تصميم', h: 'ضمان صلاحية الأساس قبل المشتق.' },
        { ic: 'inh', t: 'وراثة', h: 'using Base::Base.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`Derived(int a) : y(a) {}   // ✗ Base بلا مُنشئ افتراضي`, why: 'لا يمكن بناء Base.', right: String.raw`Derived(int a) : Base(a), y(a) {}   // ✓`, avoid: 'استدعِ مُنشئ الأساس.' },
      { t: 'fix', wrong: String.raw`Box(int v) : b_(v), a_(b_ + 1) {}   // ✗`, why: 'a_ يُبنى قبل b_.', right: String.raw`Box(int v) : a_(v), b_(a_ + 1) {}   // ✓`, avoid: 'وافق ترتيب الإعلان.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['استدعِ مُنشئ الأساس صراحة.', 'رتب القائمة كالإعلان.', 'لا تستعمل دوال افتراضية في المُنشئ.', 'استعمل using Base::Base للتبسيط.', 'تتبع الترتيب بطباعة تجريبية.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الأساسات ثم الأعضاء ثم الجسم.', 'القائمة تُنفذ بترتيب الإعلان.', 'مُنشئ الأساس يُستدعى أولًا.', 'يمكن وراثة المُنشئات.', 'الترتيب قاعدة لا تتغير.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Destructor Execution in Inheritance</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب ثلاثة أصناف تتبع ترتيب الأساس والعضو والمشتق.',
      hint: 'أساس ثم عضو.',
      solution: { h: 'الناتج <code>B M D</code>.', code: String.raw`#include <iostream>
using namespace std;

struct B { B() { cout << "B "; } };
struct M { M() { cout << "M "; } };
struct D : B { M m; D() { cout << "D"; } };

int main() { D d; cout << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'مرّر معاملين إلى Base وDerived واطبعهما.',
      hint: 'قائمة التهيئة.',
      solution: { h: 'الناتج <code>3 4</code>.', code: String.raw`#include <iostream>
using namespace std;

struct Base { int a; Base(int a) : a(a) {} };
struct Derived : Base { int b; Derived(int x, int y) : Base(x), b(y) {} };

int main() { Derived d(3, 4); cout << d.a << " " << d.b << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا قد تُنتج <code>Box(int v) : b_(v), a_(b_+1)</code> قيمة خاطئة؟',
      hint: 'ترتيب الإعلان.',
      solution: { h: 'لأن a_ مُعلن أولًا فيُهيَّأ أولًا قبل b_، فيقرأ b_ غير المهيأ.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما أول ما يُبنى؟',
      options: ['الأساس', 'الأعضاء', 'جسم المشتق', 'لا شيء'], answer: 0,
      explain: 'الأساسات.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. الأساسات.', 2: 'هذا الخيار لا يطابق القاعدة. الأساسات.', 3: 'هذا الخيار لا يطابق القاعدة. الأساسات.' } },
    { type: 'mcq', q: 'ما أساس ترتيب تهيئة الأعضاء؟',
      options: ['ترتيب الإعلان', 'ترتيب القائمة', 'ترتيب الأبجدية', 'عشوائي'], answer: 0,
      explain: 'الإعلان.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. الإعلان.', 2: 'هذا الخيار لا يطابق القاعدة. الإعلان.', 3: 'هذا الخيار لا يطابق القاعدة. الإعلان.' } },
    { type: 'tf', q: 'جسم المُنشئ يُنفذ بعد تهيئة الأعضاء.', answer: true,
      explain: 'نعم.' },
    { type: 'tf', q: 'ترتيب قائمة التهيئة هو ترتيب التنفيذ.', answer: false,
      explain: 'الإعلان هو المهم.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct A { A() { cout << "A"; } };
struct M { M() { cout << "M"; } };
struct D : A { M m; D() { cout << "D"; } };
int main() { D d; cout << endl; }`,
      options: ['AMD', 'ADM', 'MAD', 'DAM'], answer: 0,
      explain: 'أساس، عضو، جسم.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. أساس، عضو، جسم.', 2: 'هذا الخيار لا يطابق القاعدة. أساس، عضو، جسم.', 3: 'هذا الخيار لا يطابق القاعدة. أساس، عضو، جسم.' } },
    { type: 'error', q: 'لماذا لا يُترجم؟', code: String.raw`struct B { B(int) {} };
struct D : B { D() {} };`,
      options: ['لا مُنشئ افتراضي للأساس', 'لأن struct', 'لأن D', 'لا خطأ'], answer: 0,
      explain: 'يلزم تمرير معامل.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. يلزم تمرير معامل.', 2: 'هذا الخيار لا يطابق القاعدة. يلزم تمرير معامل.', 3: 'هذا الخيار لا يطابق القاعدة. يلزم تمرير معامل.' } },
    { type: 'complete', q: 'أكمل لوراثة المُنشئات.', code: 'using ______::Base;', accepted: ['Base'],
      explain: '<code>using Base::Base</code>.' },
    { type: 'analysis', q: 'لماذا نكتب القائمة بترتيب الإعلان؟',
      options: ['لتجنب قراءة غير مهيأ', 'للسرعة', 'لتقليل الكود', 'لأنه إلزامي'], answer: 0,
      explain: 'سلامة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. سلامة.', 2: 'هذا الخيار لا يطابق القاعدة. سلامة.', 3: 'هذا الخيار لا يطابق القاعدة. سلامة.' } },
    { type: 'thinking', q: 'لماذا لا نستدعي دالة افتراضية في المُنشئ؟',
      options: ['المشتق لم يُبنَ بعد فلا تصل لنسخته', 'بطء', 'خطأ ترجمة', 'تسريب'], answer: 0,
      explain: 'الأساس يُبنى أولًا.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. الأساس يُبنى أولًا.', 2: 'هذا الخيار لا يطابق القاعدة. الأساس يُبنى أولًا.', 3: 'هذا الخيار لا يطابق القاعدة. الأساس يُبنى أولًا.' } }
  ]
};
