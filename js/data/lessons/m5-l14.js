/* Module 05 — Lesson 14: Dependency Between Classes */
window.LESSONS['m5-l14'] = {
  ar: 'الاعتماد بين الأصناف (Dependency Between Classes)',
  meta: { min: 40, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'أضعف العلاقات بين الأصناف هي <em>الاعتماد</em> (<span class="en">Dependency</span>): صنف يستعمل صنفًا آخر <strong>مؤقتًا</strong> داخل دالة فقط، دون أن يحتفظ به كعضو. مثل <code>Printer</code> الذي يستقبل <code>Report</code> ليطبعه ثم ينساه، أو <code>Cart</code> الذي يستعمل <code>PriceCalculator</code> لحظة الحساب.' },
      { t: 'p', h: 'الاعتماد ضروري، لكن كثرته وتشابكه يجعل البرنامج هشًا: تغيير في صنف يكسر عشرة غيره. الدرس يعلّم كيف تعبّر عنه، وكيف تقلله.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['تعريف الاعتماد (<span class="en">dependency</span>) وتمييزه عن الارتباط.', 'التعرف على صوره: معامل، متغير محلي، قيمة راجعة.', 'فهم أثر الاعتماد على إعادة الترجمة والاختبار.', 'تقليل الاعتماد بالتصريح الأمامي والواجهات.', 'حقن الاعتماد (<span class="en">dependency injection</span>) بالمُنشئ.', 'تجنب الاعتماد الدائري.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'def', term: 'الاعتماد (Dependency)', h: 'علاقة استعمال مؤقتة: صنف A يستعمل صنف B داخل دالة (معامل أو متغير محلي أو قيمة راجعة) دون أن يخزنه كعضو.' },
      { t: 'table', cap: 'الاعتماد والارتباط', head: ['', 'اعتماد', 'ارتباط'], rows: [
        ['المدة', 'أثناء الدالة', 'طوال عمر الكائن'],
        ['التخزين', 'لا يُخزَّن', 'عضو (مؤشر/مرجع)'],
        ['UML', 'سهم متقطع', 'خط'],
        ['القوة', 'الأضعف', 'أقوى']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'كلما قلّ ما يعرفه الصنف عن غيره قلّ ما ينكسر عند التغيير. الاعتماد على <strong>واجهة</strong> أفضل من الاعتماد على صنف محدد.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'صور الاعتماد' },
      { t: 'code', level: 'BASIC', title: 'معامل ومتغير محلي', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Report { string title; int pages; };

class Printer {
public:
    void print(const Report& r) const {               // dependency: parameter
        cout << r.title << " (" << r.pages << ")" << endl;
    }
};

class Archive {
public:
    string summarize(const string& t) const {
        Report tmp{t, 1};                              // dependency: local variable
        return tmp.title + "/" + to_string(tmp.pages);
    }
};

int main() {
    Printer p;
    p.print(Report{"Q3", 12});
    Archive a;
    cout << a.summarize("Memo") << endl;
}`,
        output: 'Q3 (12)\nMemo/1',
        steps: ['<code>Printer</code> لا يخزن <code>Report</code> بل يستعمله أثناء <code>print</code> فقط.', '<code>Archive</code> ينشئ <code>Report</code> محليًا ويتخلص منه.', 'الناتج: <code>Q3 (12)</code> ثم <code>Memo/1</code>.'],
        why: 'لا عضو في الصنف من النوع الآخر = اعتماد، لا ارتباط.' },
      { t: 'h3', h: 'حقن الاعتماد' },
      { t: 'p', h: 'بدل أن ينشئ الصنف ما يحتاجه بنفسه (فيرتبط به إلى الأبد)، نمرره له. هذا يسهل الاستبدال والاختبار:' },
      { t: 'code', level: 'INTERMEDIATE', title: 'مرر ما تحتاجه', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Logger {
public:
    virtual ~Logger() = default;
    virtual void log(const string& m) const = 0;
};

class ConsoleLogger : public Logger {
public:
    void log(const string& m) const override { cout << "[console] " << m << endl; }
};

class SilentLogger : public Logger {
public:
    void log(const string&) const override {}
};

class Service {
    const Logger& logger_;                              // injected
public:
    explicit Service(const Logger& l) : logger_(l) {}
    void run() const { logger_.log("service started"); }
};

int main() {
    ConsoleLogger c;
    SilentLogger s;
    Service a(c), b(s);
    a.run();
    b.run();
    cout << "done" << endl;
}`,
        output: '[console] service started\ndone',
        steps: ['<code>Service</code> يعتمد على الواجهة <code>Logger</code> لا على صنف محدد.', 'نمرر <code>ConsoleLogger</code> في الإنتاج و<code>SilentLogger</code> في الاختبار.', 'الناتج: <code>[console] service started</code> ثم <code>done</code>.'],
        why: 'الحقن هو التطبيق العملي لمبدأ «اعتمد على الواجهات».' },
      { t: 'h3', h: 'تقليل الاعتماد عند الترجمة: التصريح الأمامي' },
      { t: 'code', level: 'ADVANCED', title: 'لا تُضمِّن الرأس إذا يكفي الاسم', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Customer;                               // forward declaration: no full definition needed

class Invoice {
    int no_;
public:
    explicit Invoice(int n) : no_(n) {}
    void print(const Customer& c) const;       // reference/pointer params need only the name
    int no() const { return no_; }
};

class Customer {
public:
    string name = "Samir";
};

void Invoice::print(const Customer& c) const {   // full type needed only here
    cout << "#" << no_ << " " << c.name << endl;
}

int main() {
    Invoice inv(77);
    Customer c;
    inv.print(c);
}`,
        output: '#77 Samir',
        steps: ['الإعلان في الرأس يكفيه التصريح الأمامي لأن المعامل مرجع.', 'التعريف الكامل مطلوب في ملف الـ <code>.cpp</code> فقط.', 'في المشاريع الكبيرة يقلل هذا إعادة الترجمة عند تغيير <code>Customer</code>.', 'الناتج: <code>#77 Samir</code>.'],
        why: 'التصريح الأمامي يمنع التضمين غير الضروري.' },
      { t: 'h3', h: 'الاعتماد الدائري' },
      { t: 'callout', k: 'warn', title: 'تنبيه', h: 'لو اعتمد <code>A</code> على <code>B</code> و<code>B</code> على <code>A</code> بالقيمة، لا يمكن ترجمتهما. الحل: كسر الدورة بمرجع/مؤشر وتصريح أمامي، أو استخراج واجهة مشتركة، أو إعادة النظر في المسؤوليات.' },
      { t: 'code', level: 'ADVANCED', title: 'كسر دورة باعتماد على واجهة', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Listener {
public:
    virtual ~Listener() = default;
    virtual void onDone(const string& what) = 0;
};

class Task {
    string name_;
    Listener* listener_;                              // depends on interface only
public:
    Task(string n, Listener* l) : name_(std::move(n)), listener_(l) {}
    void run() { if (listener_) listener_->onDone(name_); }
};

class Dashboard : public Listener {
    int done_ = 0;
public:
    void onDone(const string& what) override { ++done_; cout << "done: " << what << " (" << done_ << ")" << endl; }
};

int main() {
    Dashboard d;
    Task a("build", &d), b("test", &d);
    a.run();
    b.run();
}`,
        output: 'done: build (1)\ndone: test (2)',
        steps: ['<code>Task</code> يعرف <code>Listener</code> فقط ولا يعرف <code>Dashboard</code>.', '<code>Dashboard</code> يعتمد على <code>Listener</code> الذي لا يعتمد عليهما.', 'لا دورة بين الصنفين.', 'الناتج: <code>done: build (1)</code> ثم <code>done: test (2)</code>.'],
        why: 'الواجهة المشتركة تعكس اتجاه الاعتماد وتكسر الدورة.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm5a-relations', title: 'الاعتماد بين الأصناف', cap: 'سهم متقطع: صنف يستعمل آخر دون أن يحتفظ به.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'سلة تستعمل حاسبة خصم', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

class DiscountPolicy {
public:
    virtual ~DiscountPolicy() = default;
    virtual double apply(double total) const = 0;
};

class NoDiscount : public DiscountPolicy {
public:
    double apply(double t) const override { return t; }
};

class PercentDiscount : public DiscountPolicy {
    double p_;
public:
    explicit PercentDiscount(double p) : p_(p) {}
    double apply(double t) const override { return t * (1 - p_ / 100); }
};

class Cart {
    vector<double> prices_;
public:
    void add(double p) { prices_.push_back(p); }
    double checkout(const DiscountPolicy& policy) const {   // dependency by parameter
        double t = 0;
        for (double p : prices_) t += p;
        return policy.apply(t);
    }
};

int main() {
    Cart c;
    c.add(100); c.add(50);
    cout << c.checkout(NoDiscount()) << " " << c.checkout(PercentDiscount(20)) << endl;
}`,
        output: '150 120',
        steps: ['<code>Cart</code> لا يخزن سياسة الخصم، بل يستعملها أثناء <code>checkout</code>.', 'يمكن تغيير السياسة دون تعديل <code>Cart</code>.', '150 دون خصم، و120 بعد خصم 20%.'],
        why: 'هذا اعتماد مرن: على واجهة وبمعامل.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'اعتماد على صنف أم على واجهة؟', head: ['', 'على صنف محدد', 'على واجهة'], rows: [
        ['المرونة', 'قليلة', 'عالية'],
        ['الاختبار', 'صعب', 'سهل (بدائل)'],
        ['إعادة الترجمة', 'كثيرة', 'أقل'],
        ['التعقيد', 'أقل', 'واجهة إضافية']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'print', t: 'طباعة', h: 'طابعة تستقبل تقريرًا مؤقتًا.' },
        { ic: 'log', t: 'تسجيل', h: 'خدمة تعتمد على Logger مُمرَّر.' },
        { ic: 'discount', t: 'خصم', h: 'سلة تستعمل سياسة خصم مُمرَّرة.' },
        { ic: 'event', t: 'أحداث', h: 'مهمة تُخطر مستمعًا عبر واجهة.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Service {
    ConsoleLogger logger_;   // ✗ مرتبط بصنف محدد`, why: 'يصعب الاستبدال والاختبار.', right: String.raw`explicit Service(const Logger& l);   // ✓ حقن`, avoid: 'مرّر الاعتماد.' },
      { t: 'fix', wrong: String.raw`#include "Customer.h"   // ✗ في كل رأس بلا حاجة`, why: 'ترتفع أوقات الترجمة والاعتماد.', right: String.raw`class Customer;   // ✓ تصريح أمامي`, avoid: 'اكتفِ بالاسم عند المرجع أو المؤشر.' },
      { t: 'fix', wrong: String.raw`class A { B b_; };
class B { A a_; };   // ✗ دورة بالقيمة`, why: 'حجم لا نهائي ولا يُترجم.', right: String.raw`class B { A* a_; };   // ✓ أو واجهة`, avoid: 'اكسر الدورة.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['اعتمد على الواجهات لا على الأصناف المحددة.', 'مرّر الاعتمادات عبر المُنشئ أو المعاملات.', 'استعمل التصريح الأمامي في الرؤوس.', 'تجنب الاعتماد الدائري.', 'قلّل عدد الأصناف التي يعرفها كل صنف.', 'اجعل الاعتماد في اتجاه واحد نحو الأكثر ثباتًا.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الاعتماد: استعمال مؤقت بلا تخزين.', 'صوره: معامل أو متغير محلي أو قيمة راجعة.', 'الحقن يسهّل الاستبدال والاختبار.', 'التصريح الأمامي يقلل الاعتماد وقت الترجمة.', 'الواجهة تكسر الاعتماد الدائري.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'أنهيت الوحدة الخامسة: الأعضاء الساكنة، والصداقة، وعلاقات الكائنات. في الوحدة السادسة ننتقل إلى <strong>الوراثة والتعدد الشكلي</strong>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>Reporter</code> بدالة <code>show(const Data&amp;)</code> تطبع قيمة <code>Data</code> دون تخزينها.',
      hint: 'معامل فقط.',
      solution: { h: 'الناتج <code>data=9</code>.', code: String.raw`#include <iostream>
using namespace std;

struct Data { int v; };

class Reporter {
public:
    void show(const Data& d) const { cout << "data=" << d.v << endl; }
};

int main() { Reporter().show(Data{9}); }` } },
    { type: 'practical', level: 'متوسط',
      q: 'أنشئ واجهة <code>Greeter</code> بصنفين، ومرّر أحدهما إلى دالة <code>welcome</code>.',
      hint: 'حقن بالمعامل.',
      solution: { h: 'الناتج <code>Hello Sara</code> ثم <code>Hi Sara</code>.', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Greeter {
public:
    virtual ~Greeter() = default;
    virtual string greet(const string& n) const = 0;
};
class Formal : public Greeter {
public:
    string greet(const string& n) const override { return "Hello " + n; }
};
class Casual : public Greeter {
public:
    string greet(const string& n) const override { return "Hi " + n; }
};

void welcome(const Greeter& g) { cout << g.greet("Sara") << endl; }

int main() { welcome(Formal()); welcome(Casual()); }` } },
    { type: 'practical', level: 'متقدم',
      q: 'كيف تكسر الاعتماد الدائري بين <code>Order</code> و<code>Customer</code> لو أراد كل منهما الإشارة للآخر؟',
      hint: 'تصريح أمامي ومؤشر.',
      solution: { h: 'نعلن <code>class Customer;</code> في رأس Order ونستعمل مؤشرًا/مرجعًا، أو نستخرج واجهة مشتركة، أو نجعل الرابط في اتجاه واحد فقط.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الفرق بين الاعتماد والارتباط؟',
      options: ['الاعتماد مؤقت بلا تخزين', 'الاعتماد يملك', 'الارتباط مؤقت', 'لا فرق'], answer: 0,
      explain: 'يُستعمل أثناء الدالة فقط.',
      wrong: { 1: 'لا يملك.', 2: 'العكس.', 3: 'يوجد فرق.' } },
    { type: 'mcq', q: 'ما فائدة حقن الاعتماد؟',
      options: ['سهولة الاستبدال والاختبار', 'سرعة التنفيذ', 'تقليل الأسطر', 'منع الوراثة'], answer: 0,
      explain: 'نمرر البديل.',
      wrong: { 1: 'لا.', 2: 'لا.', 3: 'لا.' } },
    { type: 'tf', q: 'التصريح الأمامي يكفي عند استعمال مرجع أو مؤشر في إعلان دالة.', answer: true,
      explain: 'لا حاجة للتعريف الكامل.' },
    { type: 'tf', q: 'الاعتماد الدائري بالقيمة بين صنفين يُترجم.', answer: false,
      explain: 'حجم لا نهائي.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct P { virtual int f() const = 0; virtual ~P() = default; };
struct A : P { int f() const override { return 3; } };
struct B : P { int f() const override { return 5; } };
int run(const P& p) { return p.f() * 2; }
int main() { cout << run(A()) << " " << run(B()) << endl; }`,
      options: ['6 10', '3 5', '10 6', '6 6'], answer: 0,
      explain: 'الضعف: 6 و10.',
      wrong: { 1: 'بلا ضرب.', 2: 'ترتيب خاطئ.', 3: 'B يعطي 5.' } },
    { type: 'error', q: 'ما مشكلة هذا الكود؟', code: String.raw`class A { B b_; };
class B { A a_; };`,
      options: ['دورة بالقيمة لا تُترجم', 'لأن class', 'لأن private', 'لا مشكلة'], answer: 0,
      explain: 'حجم لا نهائي.',
      wrong: { 1: 'ليس السبب.', 2: 'ليس السبب.', 3: 'خطأ ترجمة.' } },
    { type: 'complete', q: 'أكمل التصريح الأمامي.', code: '______ Customer;', accepted: ['class'],
      explain: '<code>class Customer;</code>.' },
    { type: 'analysis', q: 'لماذا نعتمد على واجهة <code>Logger</code> لا على <code>ConsoleLogger</code>؟',
      options: ['لنستبدل التنفيذ بسهولة', 'لأنها أسرع', 'لأنها أصغر', 'لأنها ساكنة'], answer: 0,
      explain: 'مرونة واختبار.',
      wrong: { 1: 'لا.', 2: 'لا.', 3: 'لا.' } },
    { type: 'thinking', q: 'أي اتجاه اعتماد أفضل؟',
      options: ['نحو الأكثر ثباتًا (الواجهات)', 'نحو الأكثر تغيرًا', 'دائري', 'عشوائي'], answer: 0,
      explain: 'الواجهات أثبت.',
      wrong: { 1: 'ينكسر كثيرًا.', 2: 'ممنوع.', 3: 'لا.' } }
  ]
};
