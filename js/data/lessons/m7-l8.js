/* Module 07 — Lesson 08: Virtual Functions */
window.LESSONS['m7-l8'] = {
  ar: 'الدوال الافتراضية (Virtual Functions)',
  meta: { min: 35, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'الدالة الافتراضية (<span class="en">virtual function</span>) هي الأساس الذي يقوم عليه تعدد الأشكال. نعلنها في الأساس بـ <code>virtual</code>، فتصبح كل الدوال المطابقة في المشتقات افتراضية تلقائيًا. نرى هنا أين تعمل وأين لا تعمل: داخل المُنشئ والهادم، والدوال الساكنة، والخاصة.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['إعلان دالة افتراضية وإعادة تعريفها.', 'معرفة أن virtual موروثة.', 'سلوك الدوال الافتراضية داخل المُنشئ والهادم.', 'أن الدوال الساكنة وغير الأعضاء لا تكون افتراضية.', 'الدالة الافتراضية الخاصة.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'أين لا تكون الدالة افتراضية؟', head: ['الحالة', 'السبب'], rows: [
        ['<code>static</code>', 'لا كائن ولا <code>this</code>'],
        ['مُنشئ', 'الكائن لم يكتمل'],
        ['دالة حرة', 'ليست عضوًا'],
        ['قالب دالة عضو', 'يُحسم وقت الترجمة']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'الدالة التي تطابق افتراضية في الأساس تبقى افتراضية في كل المشتقات حتى لو لم تكتب <code>virtual</code>. اكتب <code>override</code> للوضوح.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'virtual موروثة', code: String.raw`#include <iostream>
using namespace std;

struct A { virtual void who() const { cout << "A "; } virtual ~A() = default; };
struct B : A { void who() const override { cout << "B "; } };
struct C : B { void who() const override { cout << "C "; } };

int main() {
    C c;
    const A& a = c;
    const B& b = c;
    a.who();
    b.who();
    cout << endl;
}`,
        output: 'C C ',
        steps: ['كلتا الإشارتين تؤديان إلى <code>C::who</code>.', 'الناتج: <code>C C</code>.'],
        why: 'الاستدعاء بالنوع الحقيقي مهما كان نوع الإشارة.' },
      { t: 'h3', h: 'داخل المُنشئ' },
      { t: 'code', level: 'INTERMEDIATE', title: 'لا تعدد أشكال في المُنشئ', code: String.raw`#include <iostream>
using namespace std;

struct Base {
    Base() { hello(); }                          // calls Base::hello, not Derived's
    virtual void hello() const { cout << "Base hello" << endl; }
    virtual ~Base() = default;
};
struct Derived : Base {
    void hello() const override { cout << "Derived hello" << endl; }
};

int main() { Derived d; d.hello(); }`,
        output: 'Base hello\nDerived hello',
        steps: ['أثناء بناء <code>Base</code> لم يُبنَ <code>Derived</code> بعد.', 'لذلك تُستدعى نسخة <code>Base</code>.', 'الناتج: <code>Base hello</code> ثم <code>Derived hello</code>.'],
        why: 'لا تستدع دوالًا افتراضية من المُنشئ أو الهادم.' },
      { t: 'h3', h: 'virtual خاصة: NVI' },
      { t: 'code', level: 'ADVANCED', title: 'الواجهة العامة غير الافتراضية', code: String.raw`#include <iostream>
using namespace std;

class Plugin {
public:
    virtual ~Plugin() = default;
    void execute() const { cout << "<"; doExecute(); cout << ">" << endl; }
private:
    virtual void doExecute() const = 0;
};
class Echo : public Plugin {
    void doExecute() const override { cout << "echo"; }
};

int main() { Echo e; e.execute(); }`,
        output: '<echo>',
        steps: ['الدالة الافتراضية يمكن أن تكون خاصة وتُخصَّص رغم ذلك.', 'الواجهة العامة تضبط الخطوات الثابتة.', 'الناتج: <code>&lt;echo&gt;</code>.'],
        why: 'نمط NVI.' },
      { t: 'h3', h: 'virtual مع المرجع والمؤشر فقط' },
      { t: 'code', level: 'ADVANCED', title: 'النداء عبر كائن مباشر', code: String.raw`#include <iostream>
using namespace std;

struct A { virtual const char* n() const { return "A"; } virtual ~A() = default; };
struct B : A { const char* n() const override { return "B"; } };

int main() {
    B b;
    A copy = b;                // slicing
    const A& r = b;
    cout << copy.n() << r.n() << endl;
}`,
        output: 'AB',
        steps: ['النسخة <code>copy</code> كائن <code>A</code> فعلًا بعد التقطيع.', 'المرجع يحتفظ بالنوع الحقيقي.', 'الناتج: <code>AB</code>.'],
        why: 'التعدد الشكلي يتطلب مؤشرًا أو مرجعًا.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm7a-dispatch', title: 'Virtual Functions', cap: 'virtual تجعل الاستدعاء يتبع النوع الحقيقي.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'نظام شكل', code: String.raw`#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct Shape { virtual ~Shape() = default; virtual double area() const = 0; virtual const char* name() const = 0; };
struct Sq : Shape { double s; explicit Sq(double s) : s(s) {} double area() const override { return s * s; } const char* name() const override { return "sq"; } };
struct Ci : Shape { double r; explicit Ci(double r) : r(r) {} double area() const override { return 3 * r * r; } const char* name() const override { return "ci"; } };

int main() {
    vector<unique_ptr<Shape>> v;
    v.push_back(make_unique<Sq>(2));
    v.push_back(make_unique<Ci>(1));
    for (auto& s : v) cout << s->name() << ":" << s->area() << " ";
    cout << endl;
}`,
        output: 'sq:4 ci:3 ',
        steps: ['دالتان افتراضيتان في الواجهة.'],
        why: 'نموذج نمطي.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'الكلفة', head: ['العنصر', 'الأثر'], rows: [
        ['كائن', '+ vptr'],
        ['صنف', '+ vtable'],
        ['نداء', 'قفزة غير مباشرة']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'shape', t: 'أشكال', h: 'area وname.' },
        { ic: 'ui', t: 'واجهة', h: 'draw.' },
        { ic: 'game', t: 'لعبة', h: 'update.' },
        { ic: 'io', t: 'ملفات', h: 'read/write.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`Base() { init(); }   // init افتراضية ✗`, why: 'لن تصل لنسخة المشتق.', right: String.raw`// استدعها بعد البناء، أو دالة create ثنائية الخطوة`, avoid: 'لا تعتمد على virtual في المُنشئ.' },
      { t: 'fix', wrong: String.raw`static virtual void f();   // ✗ ممنوع`, why: 'لا معنى لها.', right: String.raw`virtual void f();   // ✓`, avoid: 'اجعلها عضوًا عاديًا.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['هادم virtual.', 'override.', 'لا virtual في المُنشئ.', 'واجهة صغيرة.', 'NVI عند الحاجة.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['virtual أساس التعدد.', 'موروثة.', 'لا تعمل في المُنشئ كما تتوقع.', 'لا static virtual.', 'تتطلب مؤشرًا/مرجعًا.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Dynamic Binding</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب هرمًا بثلاثة مستويات واستدعِ عبر الأساس.',
      hint: 'virtual موروثة.',
      solution: { h: 'الناتج <code>C</code>.', code: String.raw`#include <iostream>
using namespace std;

struct A { virtual ~A() = default; virtual void f() const { cout << "A" << endl; } };
struct B : A { void f() const override { cout << "B" << endl; } };
struct C : B { void f() const override { cout << "C" << endl; } };

int main() { C c; const A& a = c; a.f(); }` } },
    { type: 'practical', level: 'متوسط',
      q: 'أثبت أن نداء virtual داخل المُنشئ يصل للأساس.',
      hint: 'البناء.',
      solution: { h: 'الناتج <code>Base</code>.', code: String.raw`#include <iostream>
using namespace std;

struct Base { Base() { who(); } virtual void who() const { cout << "Base" << endl; } virtual ~Base() = default; };
struct D : Base { void who() const override { cout << "D" << endl; } };

int main() { D d; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا لا يمكن أن تكون دالة المُنشئ افتراضية؟',
      hint: 'الكائن لم يُبنَ.',
      solution: { h: 'لأن المُنشئ يُنشئ الكائن والـ vptr لم يُهيَّأ بعد، فلا يوجد جدول يُبحث فيه.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الذي تفعله virtual؟',
      options: ['تجعل الحسم بالنوع الحقيقي', 'تسرّع', 'تخفي', 'تحذف'], answer: 0,
      explain: 'ديناميكي.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. ديناميكي.', 2: 'هذا الخيار لا يطابق القاعدة. ديناميكي.', 3: 'هذا الخيار لا يطابق القاعدة. ديناميكي.' } },
    { type: 'mcq', q: 'أي دالة لا تكون افتراضية؟',
      options: ['static', 'عضو عادي', 'هادم', 'دالة const'], answer: 0,
      explain: 'static.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. static.', 2: 'هذا الخيار لا يطابق القاعدة. static.', 3: 'هذا الخيار لا يطابق القاعدة. static.' } },
    { type: 'tf', q: 'الدالة المطابقة في المشتق تبقى افتراضية.', answer: true,
      explain: 'نعم.' },
    { type: 'tf', q: 'virtual تعمل داخل المُنشئ كما في المشتق.', answer: false,
      explain: 'تصل للأساس.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct A { virtual const char* n() const { return "A"; } virtual ~A() = default; };
struct B : A { const char* n() const override { return "B"; } };
int main() { B b; A a = b; cout << a.n() << endl; }`,
      options: ['A', 'B', 'AB', 'خطأ'], answer: 0,
      explain: 'تقطيع.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تقطيع.', 2: 'هذا الخيار لا يطابق القاعدة. تقطيع.', 3: 'هذا الخيار لا يطابق القاعدة. تقطيع.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`static virtual void f();`,
      options: ['static لا تجتمع مع virtual', 'لا مشكلة', 'بطء', 'تسريب'], answer: 0,
      explain: 'ممنوع.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. ممنوع.', 2: 'هذا الخيار لا يطابق القاعدة. ممنوع.', 3: 'هذا الخيار لا يطابق القاعدة. ممنوع.' } },
    { type: 'complete', q: 'أكمل.', code: '______ void draw() const;', accepted: ['virtual'],
      explain: 'virtual.' },
    { type: 'analysis', q: 'لماذا لا نستدعي virtual من المُنشئ؟',
      options: ['المشتق لم يُبنَ', 'بطء', 'خطأ ترجمة', 'تسريب'], answer: 0,
      explain: 'ستصل للأساس.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. ستصل للأساس.', 2: 'هذا الخيار لا يطابق القاعدة. ستصل للأساس.', 3: 'هذا الخيار لا يطابق القاعدة. ستصل للأساس.' } },
    { type: 'thinking', q: 'ما فائدة NVI؟',
      options: ['تثبيت خطوات الواجهة', 'السرعة', 'تقليل الأصناف', 'إخفاء'], answer: 0,
      explain: 'تحكم.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تحكم.', 2: 'هذا الخيار لا يطابق القاعدة. تحكم.', 3: 'هذا الخيار لا يطابق القاعدة. تحكم.' } }
  ]
};
