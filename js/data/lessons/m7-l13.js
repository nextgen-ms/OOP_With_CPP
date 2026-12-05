/* Module 07 — Lesson 13: Abstract Classes */
window.LESSONS['m7-l13'] = {
  ar: 'الأصناف المجردة (Abstract Classes)',
  meta: { min: 35, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'الصنف المجرد (<span class="en">abstract class</span>) هو صنف فيه دالة صرفة واحدة على الأقل. لا نُنشئ منه كائنات، لكنه يصلح كـ <strong>أساس</strong> يصف ما يجب أن تفعله المشتقات. يمكن أن يحمل أيضًا بيانات ودوال منفذة مشتركة، وهنا يختلف عن «الواجهة الخالصة».' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['التعرف على الصنف المجرد وخصائصه.', 'حمل بيانات ودوال منفذة في الأساس المجرد.', 'مُنشئ الصنف المجرد.', 'مؤشرات ومراجع الصنف المجرد.', 'الفرق بين المجرد والواجهة الخالصة.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'خصائص', head: ['الخاصية', 'التفصيل'], rows: [
        ['إنشاء كائن', 'ممنوع'],
        ['مؤشر/مرجع', 'مسموح'],
        ['مُنشئ', 'مسموح (يُستدعى من المشتق)'],
        ['بيانات وسلوك منفذ', 'مسموح']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'الصنف المجرد يوفر <strong>جزءًا مشتركًا منفذًا</strong> وجزءًا <strong>يُترك للمشتقات</strong>.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'أساس مجرد بالبيانات', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Shape {
    string name_;
public:
    explicit Shape(string n) : name_(std::move(n)) {}
    virtual ~Shape() = default;
    const string& name() const { return name_; }          // shared, implemented
    virtual double area() const = 0;                       // left to derived classes
};

class Rect : public Shape {
    double w_, h_;
public:
    Rect(double w, double h) : Shape("rect"), w_(w), h_(h) {}
    double area() const override { return w_ * h_; }
};

int main() {
    Rect r(3, 4);
    const Shape& s = r;
    cout << s.name() << " " << s.area() << endl;
}`,
        output: 'rect 12',
        steps: ['الأساس يحمل <code>name_</code> و<code>name()</code> منفذتين.', '<code>area</code> تُترك للمشتق.', 'الناتج: <code>rect 12</code>.'],
        why: 'مجرد لكنه ليس فارغًا.' },
      { t: 'h3', h: 'Template Method' },
      { t: 'code', level: 'INTERMEDIATE', title: 'هيكل ثابت وخطوات متغيرة', code: String.raw`#include <iostream>
using namespace std;

class Report {
public:
    virtual ~Report() = default;
    void print() const {                       // fixed skeleton
        cout << header() << " | " << body() << " | " << footer() << endl;
    }
protected:
    virtual string header() const { return "H"; }
    virtual string body() const = 0;
    virtual string footer() const { return "F"; }
};
class Sales : public Report {
protected:
    string body() const override { return "sales"; }
};

int main() { Sales().print(); }`,
        output: 'H | sales | F',
        steps: ['<code>print</code> هيكل ثابت يستدعي خطوات.', '<code>body</code> إلزامية، والباقي اختياري التخصيص.', 'الناتج: <code>H | sales | F</code>.'],
        why: 'نمط Template Method.' },
      { t: 'h3', h: 'المؤشرات والمراجع' },
      { t: 'code', level: 'ADVANCED', title: 'لا كائن لكن مؤشر مسموح', code: String.raw`#include <iostream>
#include <memory>
using namespace std;

struct Tool { virtual ~Tool() = default; virtual void use() const = 0; };
struct Hammer : Tool { void use() const override { cout << "hit" << endl; } };

void work(const Tool& t) { t.use(); }              // reference to abstract: fine
void workPtr(const unique_ptr<Tool>& t) { t->use(); }

int main() {
    Hammer h;
    work(h);
    unique_ptr<Tool> p = make_unique<Hammer>();
    workPtr(p);
    // Tool t;    // error: abstract
    // void bad(Tool t);   // error: by-value parameter of abstract type
}`,
        output: 'hit\nhit',
        steps: ['المراجع والمؤشرات إلى المجرد مسموحة.', 'تمرير المجرد بالقيمة ممنوع.', 'الناتج: <code>hit</code> مرتين.'],
        why: 'هذا يمنع التقطيع تلقائيًا.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm7a-dispatch', title: 'Abstract Classes', cap: 'صنف لا يُنشأ منه كائن ويصف عقدًا.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'حسابات', code: String.raw`#include <iostream>
#include <memory>
#include <vector>
using namespace std;

class Account {
protected:
    double bal_ = 0;
public:
    virtual ~Account() = default;
    void deposit(double a) { bal_ += a; }
    double balance() const { return bal_; }
    virtual double monthlyFee() const = 0;
};
class Basic : public Account { public: double monthlyFee() const override { return 5; } };
class Gold : public Account { public: double monthlyFee() const override { return 0; } };

int main() {
    vector<unique_ptr<Account>> v;
    v.push_back(make_unique<Basic>());
    v.push_back(make_unique<Gold>());
    for (auto& a : v) { a->deposit(100); cout << a->balance() - a->monthlyFee() << " "; }
    cout << endl;
}`,
        output: '95 100 ',
        steps: ['الإيداع مشترك والرسوم تتخصص.'],
        why: 'أساس مجرد عملي.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'مجرد مقابل واجهة خالصة', head: ['', 'مجرد', 'واجهة خالصة'], rows: [
        ['بيانات', 'نعم', 'لا'],
        ['دوال منفذة', 'نعم', 'لا (أو قليلة)'],
        ['وراثة متعددة', 'حذر', 'آمنة']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'acct', t: 'حسابات', h: 'Account.' },
        { ic: 'shape', t: 'أشكال', h: 'Shape.' },
        { ic: 'report', t: 'تقارير', h: 'Report.' },
        { ic: 'ui', t: 'واجهة', h: 'Widget.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`Shape s("x");   // ✗ مجرد`, why: 'لا إنشاء.', right: String.raw`Rect s(1, 2);   // ✓`, avoid: 'أنشئ مشتقًا.' },
      { t: 'fix', wrong: String.raw`void draw(Shape s);   // ✗ بالقيمة`, why: 'لا يُترجم.', right: String.raw`void draw(const Shape& s);   // ✓`, avoid: 'مرجع.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['اجعل الأساس مجردًا إن لم يكن له معنى وحده.', 'هادم virtual.', 'اترك المشترك منفذًا.', 'مرّر بالمرجع.', 'استعمل Template Method للهيكل.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الصنف المجرد فيه دالة صرفة.', 'لا كائنات منه.', 'مؤشرات ومراجع مسموحة.', 'يحمل بيانات ودوال.', 'Template Method نمط مفيد.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Interface Design in C++</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>Vehicle</code> مجردًا بدالة <code>wheels()</code> و<code>Car</code> يعيد 4.',
      hint: '= 0.',
      solution: { h: 'الناتج <code>4</code>.', code: String.raw`#include <iostream>
using namespace std;

struct Vehicle { virtual ~Vehicle() = default; virtual int wheels() const = 0; };
struct Car : Vehicle { int wheels() const override { return 4; } };

int main() { Car c; const Vehicle& v = c; cout << v.wheels() << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'أضف اسمًا مشتركًا في الأساس المجرد.',
      hint: 'بيانات.',
      solution: { h: 'الناتج <code>car 4</code>.', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class V { string n_; public: explicit V(string n) : n_(std::move(n)) {} virtual ~V() = default; const string& name() const { return n_; } virtual int w() const = 0; };
class Car : public V { public: Car() : V("car") {} int w() const override { return 4; } };

int main() { Car c; cout << c.name() << " " << c.w() << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا لا يُسمح بتمرير الصنف المجرد بالقيمة؟',
      hint: 'التقطيع.',
      solution: { h: 'لأن التمرير بالقيمة يتطلب إنشاء كائن مجرد وهو ممنوع، وهذا يحميك من التقطيع.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الصنف المجرد؟',
      options: ['فيه دالة صرفة', 'بلا بيانات', 'نهائي', 'ساكن'], answer: 0,
      explain: '= 0.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. = 0.', 2: 'هذا الخيار لا يطابق القاعدة. = 0.', 3: 'هذا الخيار لا يطابق القاعدة. = 0.' } },
    { type: 'mcq', q: 'ماذا يمكن أن يحمل؟',
      options: ['بيانات ودوال منفذة', 'دوال فقط', 'لا شيء', 'static فقط'], answer: 0,
      explain: 'مرن.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. مرن.', 2: 'هذا الخيار لا يطابق القاعدة. مرن.', 3: 'هذا الخيار لا يطابق القاعدة. مرن.' } },
    { type: 'tf', q: 'يمكن إنشاء كائن من صنف مجرد.', answer: false,
      explain: 'ممنوع.' },
    { type: 'tf', q: 'مرجع إلى صنف مجرد مسموح.', answer: true,
      explain: 'نعم.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct A { virtual ~A() = default; virtual int f() const = 0; int g() const { return f() * 2; } };
struct B : A { int f() const override { return 4; } };
int main() { cout << B().g() << endl; }`,
      options: ['8', '4', '0', 'خطأ'], answer: 0,
      explain: 'g تستدعي f.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. g تستدعي f.', 2: 'هذا الخيار لا يطابق القاعدة. g تستدعي f.', 3: 'هذا الخيار لا يطابق القاعدة. g تستدعي f.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`void f(Shape s) {}`,
      options: ['معامل بالقيمة من صنف مجرد', 'لا مشكلة', 'بطء', 'تسريب'], answer: 0,
      explain: 'ممنوع.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. ممنوع.', 2: 'هذا الخيار لا يطابق القاعدة. ممنوع.', 3: 'هذا الخيار لا يطابق القاعدة. ممنوع.' } },
    { type: 'complete', q: 'أكمل.', code: 'virtual double area() const ______ 0;', accepted: ['='],
      explain: '= 0.' },
    { type: 'analysis', q: 'ما فائدة Template Method؟',
      options: ['هيكل ثابت وخطوات متغيرة', 'السرعة', 'تقليل الأصناف', 'إخفاء'], answer: 0,
      explain: 'تحكم.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تحكم.', 2: 'هذا الخيار لا يطابق القاعدة. تحكم.', 3: 'هذا الخيار لا يطابق القاعدة. تحكم.' } },
    { type: 'thinking', q: 'ما الفرق بين المجرد والواجهة؟',
      options: ['المجرد قد يحمل بيانات وتنفيذًا', 'لا فرق', 'الواجهة أبطأ', 'المجرد أصغر'], answer: 0,
      explain: 'مرونة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. مرونة.', 2: 'هذا الخيار لا يطابق القاعدة. مرونة.', 3: 'هذا الخيار لا يطابق القاعدة. مرونة.' } }
  ]
};
