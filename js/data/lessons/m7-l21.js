/* Module 07 — Lesson 21: Practical Polymorphic Design */
window.LESSONS['m7-l21'] = {
  ar: 'تصميم عملي متعدد الأشكال (Practical Polymorphic Design)',
  meta: { min: 45, level: 'متقدم' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'نختم الوحدة بتصميم نظام صغير <strong>قابل للتوسع</strong> يجمع ما تعلمناه: واجهة صغيرة، أساس بهادم افتراضي، مشتقات بـ <code>override</code>، تخزين بمؤشرات ذكية، مصنع، وتمرير بمراجع. المثال: نظام دفع وإشعارات يمكن أن نضيف له أنواعًا جديدة دون تعديل الكود القديم.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['تصميم واجهة وهرم نظيفين.', 'بناء مصنع يعيد مؤشرات ذكية.', 'تخزين وتنفيذ مجموعة غير متجانسة.', 'إضافة نوع جديد دون تعديل القديم.', 'مراجعة قائمة تحقق التصميم.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'قائمة التحقق', head: ['البند', 'تحقق'], rows: [
        ['واجهة صغيرة', 'نعم'],
        ['هادم virtual', 'نعم'],
        ['override في المشتقات', 'نعم'],
        ['مؤشرات ذكية للملكية', 'نعم'],
        ['مراجع للمعاملات', 'نعم'],
        ['لا downcast', 'نعم']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'التصميم الجيد: <strong>مفتوح للتوسع، مغلق للتعديل</strong>.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'نظام دفع', code: String.raw`#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

class PaymentMethod {
public:
    virtual ~PaymentMethod() = default;
    virtual string name() const = 0;
    virtual double fee(double amount) const = 0;
};

class Card : public PaymentMethod {
public:
    string name() const override { return "card"; }
    double fee(double a) const override { return a * 0.02; }
};
class Wallet : public PaymentMethod {
public:
    string name() const override { return "wallet"; }
    double fee(double) const override { return 1; }
};
class Cash : public PaymentMethod {
public:
    string name() const override { return "cash"; }
    double fee(double) const override { return 0; }
};

int main() {
    vector<unique_ptr<PaymentMethod>> methods;
    methods.push_back(make_unique<Card>());
    methods.push_back(make_unique<Wallet>());
    methods.push_back(make_unique<Cash>());
    for (const auto& m : methods) cout << m->name() << ":" << m->fee(200) << " ";
    cout << endl;
}`,
        output: 'card:4 wallet:1 cash:0 ',
        steps: ['واجهة بدالتين، وثلاثة تنفيذات.', 'الحلقة لا تعرف الأنواع.', 'الناتج: <code>card:4 wallet:1 cash:0</code>.'],
        why: 'إضافة <code>Crypto</code> مثلًا لا تغيّر الحلقة.' },
      { t: 'h3', h: 'المصنع' },
      { t: 'code', level: 'INTERMEDIATE', title: 'إنشاء بحسب نص', code: String.raw`#include <iostream>
#include <memory>
#include <string>
using namespace std;

struct Notifier { virtual ~Notifier() = default; virtual void send(const string& m) const = 0; };
struct Email : Notifier { void send(const string& m) const override { cout << "email: " << m << endl; } };
struct Sms : Notifier { void send(const string& m) const override { cout << "sms: " << m << endl; } };
struct Push : Notifier { void send(const string& m) const override { cout << "push: " << m << endl; } };

unique_ptr<Notifier> create(const string& kind) {
    if (kind == "email") return make_unique<Email>();
    if (kind == "sms") return make_unique<Sms>();
    if (kind == "push") return make_unique<Push>();
    return nullptr;
}

int main() {
    for (string k : {"email", "sms", "push", "fax"}) {
        auto n = create(k);
        if (n) n->send("order shipped");
        else cout << "unknown channel: " << k << endl;
    }
}`,
        output: 'email: order shipped\nsms: order shipped\npush: order shipped\nunknown channel: fax',
        steps: ['المصنع يحوّل نصًا إلى كائن بالنوع الحقيقي.', 'يعيد <code>nullptr</code> للنوع المجهول فنفحصه.', 'الناتج: أربعة أسطر، آخرها <code>unknown channel: fax</code>.'],
        why: 'نقطة واحدة تعرف كل الأنواع.' },
      { t: 'h3', h: 'التوسع بلا تعديل' },
      { t: 'code', level: 'ADVANCED', title: 'نوع جديد في ملف آخر', code: String.raw`#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct Discount { virtual ~Discount() = default; virtual double apply(double p) const = 0; };
struct None : Discount { double apply(double p) const override { return p; } };
struct Percent : Discount {
    double pct;
    explicit Percent(double p) : pct(p) {}
    double apply(double p) const override { return p * (1 - pct / 100); }
};
// --- later: a new rule is added without touching the code above or below ---
struct Bulk : Discount { double apply(double p) const override { return p > 100 ? p - 10 : p; } };

double checkout(double total, const vector<unique_ptr<Discount>>& rules) {
    for (const auto& r : rules) total = r->apply(total);
    return total;
}

int main() {
    vector<unique_ptr<Discount>> rules;
    rules.push_back(make_unique<Percent>(10));
    rules.push_back(make_unique<Bulk>());
    cout << checkout(200, rules) << endl;
}`,
        output: '170',
        steps: ['<code>checkout</code> كُتبت قبل <code>Bulk</code> ولم تتغير.', 'القواعد تُطبق بالتتابع: 200 → 180 → 170.', 'الناتج: <code>170</code>.'],
        why: 'هذا هو معنى «مفتوح للتوسع».' },
      { t: 'h3', h: 'مراجعة نهائية: ما الذي تجنبناه؟' },
      { t: 'code', level: 'ADVANCED', title: 'قبل التعدد الشكلي', code: String.raw`#include <iostream>
#include <string>
using namespace std;

double fee(const string& kind, double a) {
    if (kind == "card") return a * 0.02;
    if (kind == "wallet") return 1;
    if (kind == "cash") return 0;
    return -1;                 // every new method edits this function
}

int main() { cout << fee("card", 200) << " " << fee("wallet", 200) << " " << fee("x", 1) << endl; }`,
        output: '4 1 -1',
        steps: ['نفس المنطق بشروط.', 'أي طريقة دفع جديدة تعني تعديل هذه الدالة.', 'الناتج: <code>4 1 -1</code>.'],
        why: 'قارنه بالتصميم الأول.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm7a-dispatch', title: 'Practical Polymorphic Design', cap: 'نجمع الوحدة في نظام صغير متكامل.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'خط معالجة طلب', code: String.raw`#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

struct Step { virtual ~Step() = default; virtual string run(string in) const = 0; };
struct Trim : Step { string run(string in) const override { while (!in.empty() && in.front() == ' ') in.erase(in.begin()); while (!in.empty() && in.back() == ' ') in.pop_back(); return in; } };
struct Upper : Step { string run(string in) const override { for (char& c : in) c = static_cast<char>(toupper(c)); return in; } };
struct Wrap : Step { string run(string in) const override { return "[" + in + "]"; } };

int main() {
    vector<unique_ptr<Step>> pipeline;
    pipeline.push_back(make_unique<Trim>());
    pipeline.push_back(make_unique<Upper>());
    pipeline.push_back(make_unique<Wrap>());
    string v = "  hello ";
    for (const auto& s : pipeline) v = s->run(v);
    cout << v << endl;
}`,
        output: '[HELLO]',
        steps: ['خط معالجة مكوّن من خطوات قابلة للترتيب والتبديل.'],
        why: 'نمط Pipeline بالتعدد الشكلي.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'قبل وبعد', head: ['', 'بدون تعدد أشكال', 'معه'], rows: [
        ['إضافة نوع', 'تعديل دالة', 'صنف جديد'],
        ['الاختبار', 'معقد', 'لكل صنف'],
        ['القراءة', 'شروط متراكمة', 'واجهة واضحة']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'pay', t: 'دفع', h: 'طرق متعددة.' },
        { ic: 'notify', t: 'إشعارات', h: 'قنوات متعددة.' },
        { ic: 'disc', t: 'خصومات', h: 'قواعد متتابعة.' },
        { ic: 'pipe', t: 'معالجة', h: 'خطوات.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`if (kind == "card") ... else if (kind == "wallet") ...   // ✗`, why: 'يتضخم مع كل نوع.', right: String.raw`for (auto& m : methods) m->fee(a);   // ✓`, avoid: 'واجهة موحدة.' },
      { t: 'fix', wrong: String.raw`struct Base { virtual void f(); };   // بلا هادم virtual ✗`, why: 'حذف غير آمن.', right: String.raw`virtual ~Base() = default;   // ✓`, avoid: 'هادم افتراضي.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['واجهة صغيرة.', 'هادم virtual.', 'override.', 'مؤشرات ذكية.', 'مراجع للمعاملات.', 'مصنع واحد للإنشاء.', 'تجنب downcast.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['واجهة + مشتقات + مؤشرات ذكية.', 'المصنع يخفي الأنواع.', 'التوسع بلا تعديل.', 'قائمة تحقق للتصميم.', 'التعدد الشكلي يلغي سلاسل الشروط.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'أنهيت الوحدة السابعة وأنهيت المنهج كله. راجع الدروس السابقة وجرّب بناء مشروع صغير يجمع كل ما تعلمته.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'أضف طريقة دفع <code>Crypto</code> برسوم 3 دون تعديل الحلقة.',
      hint: 'مشتق جديد.',
      solution: { h: 'الناتج <code>crypto:3</code>.', code: String.raw`#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

struct P { virtual ~P() = default; virtual string name() const = 0; virtual double fee(double) const = 0; };
struct Crypto : P { string name() const override { return "crypto"; } double fee(double) const override { return 3; } };

int main() { vector<unique_ptr<P>> v; v.push_back(make_unique<Crypto>()); for (auto& m : v) cout << m->name() << ":" << m->fee(10) << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'اكتب مصنعًا يعيد <code>Email</code> أو <code>Sms</code> أو <code>nullptr</code>.',
      hint: 'unique_ptr.',
      solution: { h: 'الناتج <code>email sms none</code>.', code: String.raw`#include <iostream>
#include <memory>
#include <string>
using namespace std;

struct N { virtual ~N() = default; virtual const char* n() const = 0; };
struct E : N { const char* n() const override { return "email"; } };
struct S : N { const char* n() const override { return "sms"; } };

unique_ptr<N> mk(const string& k) { if (k == "e") return make_unique<E>(); if (k == "s") return make_unique<S>(); return nullptr; }

int main() { for (string k : {"e", "s", "x"}) { auto p = mk(k); cout << (p ? p->n() : "none") << (k == "x" ? "\n" : " "); } }` } },
    { type: 'practical', level: 'متقدم',
      q: 'اشرح كيف يحقق هذا التصميم مبدأ «مفتوح للتوسع مغلق للتعديل».',
      hint: 'نوع جديد.',
      solution: { h: 'نضيف صنفًا جديدًا ينفذ الواجهة فقط، فتعمل الحلقة والمصنع (إن لزم تسجيله) دون تعديل المنطق القديم.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما فائدة الواجهة الموحدة؟',
      options: ['إضافة أنواع بلا تعديل القديم', 'السرعة', 'تقليل الأصناف', 'إخفاء'], answer: 0,
      explain: 'توسع.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. توسع.', 2: 'هذا الخيار لا يطابق القاعدة. توسع.', 3: 'هذا الخيار لا يطابق القاعدة. توسع.' } },
    { type: 'mcq', q: 'كيف نخزن أنواعًا متعددة؟',
      options: ['vector&lt;unique_ptr&lt;Base&gt;&gt;', 'vector&lt;Base&gt;', 'static', 'friend'], answer: 0,
      explain: 'تجنب التقطيع.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تجنب التقطيع.', 2: 'هذا الخيار لا يطابق القاعدة. تجنب التقطيع.', 3: 'هذا الخيار لا يطابق القاعدة. تجنب التقطيع.' } },
    { type: 'tf', q: 'المصنع يمكن أن يعيد nullptr لنوع مجهول.', answer: true,
      explain: 'نعم.' },
    { type: 'tf', q: 'سلاسل if أفضل للتوسع من الواجهات.', answer: false,
      explain: 'أسوأ.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
#include <memory>
#include <vector>
using namespace std;
struct D { virtual ~D() = default; virtual int a(int p) const = 0; };
struct Half : D { int a(int p) const override { return p / 2; } };
struct Minus : D { int a(int p) const override { return p - 1; } };
int main() { vector<unique_ptr<D>> v; v.push_back(make_unique<Half>()); v.push_back(make_unique<Minus>()); int p = 20; for (auto& d : v) p = d->a(p); cout << p << endl; }`,
      options: ['9', '10', '19', '0'], answer: 0,
      explain: '20 → 10 → 9.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. 20 → 10 → 9.', 2: 'هذا الخيار لا يطابق القاعدة. 20 → 10 → 9.', 3: 'هذا الخيار لا يطابق القاعدة. 20 → 10 → 9.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`struct Base { virtual void f(); };
Base* p = new Derived; delete p;`,
      options: ['لا هادم virtual', 'لا مشكلة', 'بطء', 'لا يُترجم'], answer: 0,
      explain: 'سلوك غير معرّف.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. سلوك غير معرّف.', 2: 'هذا الخيار لا يطابق القاعدة. سلوك غير معرّف.', 3: 'هذا الخيار لا يطابق القاعدة. سلوك غير معرّف.' } },
    { type: 'complete', q: 'أكمل.', code: 'vector<______<Base>> v;', accepted: ['unique_ptr'],
      explain: 'مؤشر ذكي.' },
    { type: 'analysis', q: 'ما معنى «مفتوح للتوسع»؟',
      options: ['نضيف أنواعًا بلا تعديل القديم', 'نغير كل الكود', 'نحذف الأساس', 'نكرر الكود'], answer: 0,
      explain: 'توسع.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. توسع.', 2: 'هذا الخيار لا يطابق القاعدة. توسع.', 3: 'هذا الخيار لا يطابق القاعدة. توسع.' } },
    { type: 'thinking', q: 'ما دور المصنع؟',
      options: ['تركيز معرفة الأنواع في مكان واحد', 'السرعة', 'الحذف', 'النسخ'], answer: 0,
      explain: 'فصل.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. فصل.', 2: 'هذا الخيار لا يطابق القاعدة. فصل.', 3: 'هذا الخيار لا يطابق القاعدة. فصل.' } }
  ]
};
