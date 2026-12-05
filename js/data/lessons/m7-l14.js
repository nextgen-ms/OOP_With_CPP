/* Module 07 — Lesson 14: Interface Design in C++ */
window.LESSONS['m7-l14'] = {
  ar: 'تصميم الواجهات (Interface Design in C++)',
  meta: { min: 35, level: 'متقدم' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'C++ لا تملك كلمة <code>interface</code>. نصنعها بصنف <strong>مجرد خالص</strong>: كل دواله صرفة، بلا بيانات، وهادم افتراضي. نصمم الواجهة <strong>صغيرة</strong> تعكس دورًا واحدًا. الصنف قد ينفذ عدة واجهات، والمستعمل لا يرى إلا الدور الذي يحتاجه.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['كتابة واجهة خالصة.', 'تنفيذ عدة واجهات في صنف واحد.', 'الفصل بين الواجهات (Interface Segregation).', 'حقن واجهة في صنف مستعمل.', 'الواجهة الصغيرة مقابل الكبيرة.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'مواصفات الواجهة', head: ['المواصفة', 'سبب'], rows: [
        ['كل الدوال صرفة', 'عقد بلا تنفيذ'],
        ['لا بيانات', 'لا ماسة في الوراثة المتعددة'],
        ['هادم virtual', 'حذف آمن'],
        ['صغيرة', 'يسهل تنفيذها واستبدالها']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'سمّ الواجهة بالدور: <code>Printable</code> و<code>Drawable</code>. وكل مستعمل يعتمد على الواجهة الأصغر التي يحتاجها.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'واجهة خالصة', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Printable {
public:
    virtual ~Printable() = default;
    virtual string str() const = 0;
};

class Invoice : public Printable {
    int no_;
public:
    explicit Invoice(int n) : no_(n) {}
    string str() const override { return "invoice#" + to_string(no_); }
};

void show(const Printable& p) { cout << p.str() << endl; }

int main() { show(Invoice(7)); }`,
        output: 'invoice#7',
        steps: ['<code>show</code> تعتمد على الواجهة فقط.', 'أي صنف ينفذ <code>Printable</code> يعمل معها.', 'الناتج: <code>invoice#7</code>.'],
        why: 'عقد بسيط.' },
      { t: 'h3', h: 'عدة واجهات' },
      { t: 'code', level: 'INTERMEDIATE', title: 'صنف يلعب عدة أدوار', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Printable { virtual ~Printable() = default; virtual string str() const = 0; };
struct Comparable { virtual ~Comparable() = default; virtual int key() const = 0; };

class Item : public Printable, public Comparable {
    string n_; int k_;
public:
    Item(string n, int k) : n_(std::move(n)), k_(k) {}
    string str() const override { return n_; }
    int key() const override { return k_; }
};

bool before(const Comparable& a, const Comparable& b) { return a.key() < b.key(); }

int main() {
    Item a("pen", 3), b("book", 8);
    cout << boolalpha << before(a, b) << " " << static_cast<const Printable&>(b).str() << endl;
}`,
        output: 'true book',
        steps: ['<code>before</code> ترى <code>Comparable</code> فقط.', 'نفس الكائن يُرى بدور آخر كـ <code>Printable</code>.', 'الناتج: <code>true book</code>.'],
        why: 'كل مستعمل يرى الدور الذي يحتاجه.' },
      { t: 'h3', h: 'الحقن' },
      { t: 'code', level: 'ADVANCED', title: 'واجهة تُمرَّر', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Clock { virtual ~Clock() = default; virtual int hour() const = 0; };
struct RealClock : Clock { int hour() const override { return 14; } };
struct FakeClock : Clock { int h; explicit FakeClock(int h) : h(h) {} int hour() const override { return h; } };

class Greeter {
    const Clock& c_;
public:
    explicit Greeter(const Clock& c) : c_(c) {}
    string greet() const { return c_.hour() < 12 ? "morning" : "afternoon"; }
};

int main() {
    FakeClock f(9);
    RealClock r;
    cout << Greeter(f).greet() << " " << Greeter(r).greet() << endl;
}`,
        output: 'morning afternoon',
        steps: ['<code>Greeter</code> لا تعرف الساعة الحقيقية من المزيفة.', 'يسهل الاختبار.', 'الناتج: <code>morning afternoon</code>.'],
        why: 'الواجهة تفصل الاعتماد عن التنفيذ.' },
      { t: 'h3', h: 'صغيرة أم كبيرة؟' },
      { t: 'code', level: 'ADVANCED', title: 'فصل الأدوار', code: String.raw`#include <iostream>
using namespace std;

struct Reader { virtual ~Reader() = default; virtual int read() const = 0; };
struct Writer { virtual ~Writer() = default; virtual void write(int) = 0; };

class Cell : public Reader, public Writer {
    int v_ = 0;
public:
    int read() const override { return v_; }
    void write(int x) override { v_ = x; }
};

void show(const Reader& r) { cout << r.read() << endl; }      // cannot write: safer
void set(Writer& w) { w.write(42); }

int main() {
    Cell c;
    set(c);
    show(c);
}`,
        output: '42',
        steps: ['<code>show</code> لا يستطيع التعديل لأنها ترى <code>Reader</code> فقط.', 'الواجهة الصغيرة تحمي من الاستعمال الخاطئ.', 'الناتج: <code>42</code>.'],
        why: 'مبدأ فصل الواجهات.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm7a-dispatch', title: 'Interface Design in C++', cap: 'واجهة خالصة: دوال صرفة وهادم افتراضي بلا بيانات.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'مخزن بيانات', code: String.raw`#include <iostream>
#include <map>
#include <string>
using namespace std;

struct Store { virtual ~Store() = default; virtual void put(const string&, int) = 0; virtual int get(const string&) const = 0; };

class MemoryStore : public Store {
    map<string, int> m_;
public:
    void put(const string& k, int v) override { m_[k] = v; }
    int get(const string& k) const override { auto it = m_.find(k); return it == m_.end() ? -1 : it->second; }
};

int main() {
    MemoryStore s;
    s.put("a", 5);
    cout << s.get("a") << " " << s.get("zz") << endl;
}`,
        output: '5 -1',
        steps: ['يمكن استبدال <code>MemoryStore</code> بقاعدة بيانات دون تغيير المستعمل.'],
        why: 'واجهة تفصل التنفيذ.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'تصميم جيد', head: ['الفكرة', 'الفائدة'], rows: [
        ['واجهة صغيرة', 'سهولة التنفيذ'],
        ['عدة واجهات', 'أدوار واضحة'],
        ['حقن', 'قابلية اختبار'],
        ['بلا بيانات', 'أمان']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'io', t: 'تخزين', h: 'Store.' },
        { ic: 'time', t: 'وقت', h: 'Clock.' },
        { ic: 'ui', t: 'واجهة', h: 'Drawable.' },
        { ic: 'plug', t: 'إضافات', h: 'Plugin.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`struct IBig { virtual void a()=0; virtual void b()=0; ... 20 دالة };   // ✗`, why: 'واجهة متضخمة.', right: String.raw`struct IReader { ... }; struct IWriter { ... };   // ✓`, avoid: 'قسّمها.' },
      { t: 'fix', wrong: String.raw`struct IFace { int data; virtual void f()=0; };   // ✗ بيانات`, why: 'تخالف النقاء.', right: String.raw`struct IFace { virtual ~IFace()=default; virtual void f()=0; };   // ✓`, avoid: 'بلا بيانات.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['واجهة صغيرة بدور واحد.', 'هادم virtual.', 'بلا بيانات.', 'اعتمد على الواجهة لا التنفيذ.', 'سمّ بالدور.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الواجهة صنف مجرد خالص.', 'صغيرة ومحددة الدور.', 'صنف واحد ينفذ عدة واجهات.', 'الحقن يفصل الاعتماد.', 'فصل الواجهات يحمي.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Virtual Destructors</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب واجهة <code>Speaker</code> ونفذها في صنفين.',
      hint: 'واجهة.',
      solution: { h: 'الناتج <code>hi bye</code>.', code: String.raw`#include <iostream>
using namespace std;

struct Speaker { virtual ~Speaker() = default; virtual const char* say() const = 0; };
struct A : Speaker { const char* say() const override { return "hi"; } };
struct B : Speaker { const char* say() const override { return "bye"; } };

int main() { A a; B b; cout << a.say() << " " << b.say() << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'اجعل صنفًا ينفذ <code>Reader</code> و<code>Writer</code> واستعمل كل واحدة بدالة.',
      hint: 'فصل.',
      solution: { h: 'الناتج <code>9</code>.', code: String.raw`#include <iostream>
using namespace std;

struct R { virtual ~R() = default; virtual int r() const = 0; };
struct W { virtual ~W() = default; virtual void w(int) = 0; };
class C : public R, public W { int v_ = 0; public: int r() const override { return v_; } void w(int x) override { v_ = x; } };

void setIt(W& w) { w.w(9); }
void showIt(const R& r) { cout << r.r() << endl; }

int main() { C c; setIt(c); showIt(c); }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا تفضل الواجهات الصغيرة؟',
      hint: 'فصل الواجهات.',
      solution: { h: 'لأن المستعمل يعتمد على ما يحتاجه فقط، ويسهل تنفيذها واستبدالها واختبارها.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'كيف نصنع واجهة في C++؟',
      options: ['صنف مجرد خالص', 'interface', 'namespace', 'template'], answer: 0,
      explain: 'لا كلمة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. لا كلمة.', 2: 'هذا الخيار لا يطابق القاعدة. لا كلمة.', 3: 'هذا الخيار لا يطابق القاعدة. لا كلمة.' } },
    { type: 'mcq', q: 'ماذا يجب أن تتضمن الواجهة الخالصة؟',
      options: ['هادمًا افتراضيًا', 'بيانات', 'دوال منفذة', 'static'], answer: 0,
      explain: 'حذف آمن.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. حذف آمن.', 2: 'هذا الخيار لا يطابق القاعدة. حذف آمن.', 3: 'هذا الخيار لا يطابق القاعدة. حذف آمن.' } },
    { type: 'tf', q: 'الواجهة الخالصة تحمل بيانات.', answer: false,
      explain: 'لا.' },
    { type: 'tf', q: 'صنف واحد يمكنه تنفيذ عدة واجهات.', answer: true,
      explain: 'نعم.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct I { virtual ~I() = default; virtual int v() const = 0; };
struct A : I { int v() const override { return 3; } };
void f(const I& i) { cout << i.v() * 2 << endl; }
int main() { f(A()); }`,
      options: ['6', '3', '0', 'خطأ'], answer: 0,
      explain: '3×2.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. 3×2.', 2: 'هذا الخيار لا يطابق القاعدة. 3×2.', 3: 'هذا الخيار لا يطابق القاعدة. 3×2.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`struct I { int data; virtual void f() = 0; };`,
      options: ['بيانات في واجهة', 'لا مشكلة', 'بطء', 'تسريب'], answer: 0,
      explain: 'لا تخلط.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. لا تخلط.', 2: 'هذا الخيار لا يطابق القاعدة. لا تخلط.', 3: 'هذا الخيار لا يطابق القاعدة. لا تخلط.' } },
    { type: 'complete', q: 'أكمل.', code: 'virtual ~I() = ______;', accepted: ['default'],
      explain: 'default.' },
    { type: 'analysis', q: 'ما فائدة الحقن بواجهة؟',
      options: ['فصل الاعتماد وسهولة الاختبار', 'السرعة', 'تقليل الأصناف', 'إخفاء'], answer: 0,
      explain: 'مرونة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. مرونة.', 2: 'هذا الخيار لا يطابق القاعدة. مرونة.', 3: 'هذا الخيار لا يطابق القاعدة. مرونة.' } },
    { type: 'thinking', q: 'ما فائدة فصل Reader وWriter؟',
      options: ['منع التعديل حيث لا يلزم', 'السرعة', 'تقليل الأسطر', 'قلة الأصناف'], answer: 0,
      explain: 'أمان.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. أمان.', 2: 'هذا الخيار لا يطابق القاعدة. أمان.', 3: 'هذا الخيار لا يطابق القاعدة. أمان.' } }
  ]
};
