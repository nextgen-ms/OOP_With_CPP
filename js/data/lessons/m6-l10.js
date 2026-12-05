/* Module 06 — Lesson 10: Hierarchical Inheritance */
window.LESSONS['m6-l10'] = {
  ar: 'الوراثة الهرمية (Hierarchical Inheritance)',
  meta: { min: 30, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'في الوراثة الهرمية يرث <strong>عدة أصناف</strong> من أساس واحد: <code>Circle</code> و<code>Rect</code> و<code>Triangle</code> من <code>Shape</code>. هي أساس التعامل الموحد مع أنواع مختلفة: نكتب دالة تعمل على <code>Shape</code> فتعمل مع كل المشتقات.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['بناء هرم من أساس ومشتقات متعددة.', 'استعمال الأساس كواجهة موحدة.', 'تخزين مشتقات مختلفة في حاوية من مؤشرات الأساس.', 'فهم أن المشتقات مستقلة عن بعضها.', 'تفادي التقطيع (slicing).'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'المشتقات الشقيقة (siblings) لا تعرف بعضها ولا تؤثر في بعضها. كل ما تشترك فيه يوضع في الأساس.' },
      { t: 'table', cap: 'خصائص', head: ['الخاصية', 'الهرمية'], rows: [
        ['الأساس', 'واحد'],
        ['المشتقات', 'عدة'],
        ['الاستعمال', 'أشكال، موظفون، مركبات']
      ] }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'عدة مشتقات', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Shape { string name; };
struct Circle : Shape { double r = 1; Circle() { name = "circle"; } };
struct Rect : Shape { double w = 2, h = 3; Rect() { name = "rect"; } };

int main() {
    Circle c; Rect r;
    cout << c.name << " " << r.name << endl;
}`,
        output: 'circle rect',
        steps: ['المشتقان يشتركان في <code>name</code> من الأساس.', 'كل منهما يضيف أعضاءه.', 'الناتج: <code>circle rect</code>.'],
        why: 'الاشتراك في الأساس لا يربطهما ببعض.' },
      { t: 'h3', h: 'حاوية للأساس' },
      { t: 'code', level: 'INTERMEDIATE', title: 'مشتقات مختلفة في قائمة واحدة', code: String.raw`#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct Shape { virtual ~Shape() = default; virtual double area() const = 0; };
struct Circle : Shape { double r; explicit Circle(double r) : r(r) {} double area() const override { return 3 * r * r; } };
struct Rect : Shape { double w, h; Rect(double w, double h) : w(w), h(h) {} double area() const override { return w * h; } };

int main() {
    vector<unique_ptr<Shape>> v;
    v.push_back(make_unique<Circle>(2));
    v.push_back(make_unique<Rect>(3, 4));
    double t = 0;
    for (auto& s : v) t += s->area();
    cout << t << endl;
}`,
        output: '24',
        steps: ['القائمة تحمل مؤشرات إلى <code>Shape</code> تشير لمشتقات مختلفة.', '<code>area</code> تُنفذ بحسب النوع الحقيقي.', 'الناتج: <code>24</code> (12 + 12).'],
        why: 'هذه هي القوة الحقيقية للوراثة الهرمية مع virtual.' },
      { t: 'h3', h: 'تغيير في الأساس يصل للجميع' },
      { t: 'code', level: 'ADVANCED', title: 'مكان واحد للتعديل', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Employee {
protected:
    string name_;
    double base_;
public:
    Employee(string n, double b) : name_(std::move(n)), base_(b) {}
    virtual ~Employee() = default;
    virtual double pay() const { return base_; }
    const string& name() const { return name_; }
};
class Engineer : public Employee {
public:
    using Employee::Employee;
    double pay() const override { return base_ + 500; }
};
class Intern : public Employee {
public:
    using Employee::Employee;
    double pay() const override { return base_ * 0.5; }
};

int main() {
    Engineer e("Sara", 3000);
    Intern i("Omar", 2000);
    cout << e.name() << ":" << e.pay() << " " << i.name() << ":" << i.pay() << endl;
}`,
        output: 'Sara:3500 Omar:1000',
        steps: ['الاسم والمُنشئ مشتركان في الأساس.', 'كل مشتق يعيد تعريف <code>pay</code>.', 'الناتج: <code>Sara:3500 Omar:1000</code>.'],
        why: 'الجزء المشترك لا يتكرر.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm6a-hierarchy', title: 'Hierarchical Inheritance', cap: 'أساس واحد وعدة مشتقات تحته.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'حسابات بنكية', code: String.raw`#include <iostream>
using namespace std;

struct Account { double bal = 100; virtual ~Account() = default; virtual double fee() const = 0; };
struct Basic : Account { double fee() const override { return 5; } };
struct Premium : Account { double fee() const override { return 0; } };

int main() {
    Basic b; Premium p;
    const Account* a[2] = {&b, &p};
    for (auto* x : a) cout << x->bal - x->fee() << " ";
    cout << endl;
}`,
        output: '95 100 ',
        steps: ['نفس التعامل مع حسابين مختلفين.'],
        why: 'مشتقات متعددة بواجهة واحدة.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'هرمية مقابل مفردة', head: ['', 'مفردة', 'هرمية'], rows: [
        ['المشتقات', '1', 'أكثر من 1'],
        ['الحاوية الموحدة', 'قليلة الفائدة', 'أساسية'],
        ['الاستعمال', 'بسيط', 'تعدد الأشكال']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'shape', t: 'أشكال', h: 'Circle وRect من Shape.' },
        { ic: 'emp', t: 'موظفون', h: 'Engineer وIntern من Employee.' },
        { ic: 'acct', t: 'حسابات', h: 'Basic وPremium.' },
        { ic: 'ui', t: 'واجهة', h: 'Button وLabel من Widget.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`vector<Shape> v;   // ✗ تقطيع`, why: 'تُخزَّن نسخ الأساس فقط.', right: String.raw`vector<unique_ptr<Shape>> v;   // ✓`, avoid: 'استعمل مؤشرات.' },
      { t: 'fix', wrong: String.raw`struct Circle : Shape { void helpRect(Rect&) {} };   // ✗ يعرف شقيقه`, why: 'المشتقات الشقيقة يجب ألا تعتمد على بعضها.', right: String.raw`// ضع المشترك في Shape`, avoid: 'أبقِ المشتقات مستقلة.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['ضع المشترك في الأساس.', 'تعامل مع الأساس عبر مؤشر أو مرجع.', 'اجعل المشتقات مستقلة.', 'هادم افتراضي للأساس.', 'لا تخزن بالقيمة.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['أساس واحد وعدة مشتقات.', 'واجهة موحدة لأنواع مختلفة.', 'المشتقات الشقيقة مستقلة.', 'التعديل في الأساس يصل للجميع.', 'احذر التقطيع.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Hybrid Inheritance</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب Base بـ <code>hi()</code> ومشتقين فارغين، واستدعها من كليهما.',
      hint: 'هرمية.',
      solution: { h: 'الناتج <code>hi hi</code>.', code: String.raw`#include <iostream>
using namespace std;

struct Base { void hi() const { cout << "hi "; } };
struct A : Base {};
struct B : Base {};

int main() { A a; B b; a.hi(); b.hi(); cout << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'احسب مجموع مساحات مربع ضلعه 2 ومستطيل 3×5 عبر مؤشرات الأساس.',
      hint: 'virtual.',
      solution: { h: 'الناتج <code>19</code>.', code: String.raw`#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct S { virtual ~S() = default; virtual double a() const = 0; };
struct Sq : S { double s; Sq(double s) : s(s) {} double a() const override { return s * s; } };
struct Re : S { double w, h; Re(double w, double h) : w(w), h(h) {} double a() const override { return w * h; } };

int main() {
    vector<unique_ptr<S>> v;
    v.push_back(make_unique<Sq>(2));
    v.push_back(make_unique<Re>(3, 5));
    double t = 0;
    for (auto& p : v) t += p->a();
    cout << t << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا لا يجوز <code>vector&lt;Shape&gt;</code> لتخزين مشتقات؟',
      hint: 'التقطيع.',
      solution: { h: 'لأن التخزين بالقيمة يقطع كل عنصر إلى جزء Shape فتضيع بيانات المشتق وسلوكه الافتراضي.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الوراثة الهرمية؟',
      options: ['أساس واحد وعدة مشتقات', 'عدة أسس', 'سلسلة', 'لا وراثة'], answer: 0,
      explain: 'هرم.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. هرم.', 2: 'هذا الخيار لا يطابق القاعدة. هرم.', 3: 'هذا الخيار لا يطابق القاعدة. هرم.' } },
    { type: 'mcq', q: 'كيف نخزن مشتقات مختلفة معًا؟',
      options: ['مؤشرات للأساس', 'بالقيمة', 'متغيرات ساكنة', 'ثوابت'], answer: 0,
      explain: 'تجنب التقطيع.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تجنب التقطيع.', 2: 'هذا الخيار لا يطابق القاعدة. تجنب التقطيع.', 3: 'هذا الخيار لا يطابق القاعدة. تجنب التقطيع.' } },
    { type: 'tf', q: 'المشتقات الشقيقة يجب أن تعتمد على بعضها.', answer: false,
      explain: 'مستقلة.' },
    { type: 'tf', q: 'تعديل الأساس قد يؤثر على كل المشتقات.', answer: true,
      explain: 'لذلك نصمم بحذر.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct B { int v = 1; };
struct X : B {};
struct Y : B {};
int main() { X x; Y y; x.v = 5; cout << x.v + y.v << endl; }`,
      options: ['6', '10', '2', '5'], answer: 0,
      explain: 'x.v=5 و y.v=1.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. x.v=5 و y.v=1.', 2: 'هذا الخيار لا يطابق القاعدة. x.v=5 و y.v=1.', 3: 'هذا الخيار لا يطابق القاعدة. x.v=5 و y.v=1.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`vector<Shape> v;
v.push_back(Circle(2));`,
      options: ['تقطيع', 'لا يُترجم دائمًا', 'تسريع', 'لا مشكلة'], answer: 0,
      explain: 'يُنسخ جزء Shape فقط.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. يُنسخ جزء Shape فقط.', 2: 'هذا الخيار لا يطابق القاعدة. يُنسخ جزء Shape فقط.', 3: 'هذا الخيار لا يطابق القاعدة. يُنسخ جزء Shape فقط.' } },
    { type: 'complete', q: 'أكمل لتخزين متعدد الأشكال.', code: 'vector<______<Shape>> v;', accepted: ['unique_ptr'],
      explain: 'unique_ptr.' },
    { type: 'analysis', q: 'ما فائدة الواجهة الموحدة؟',
      options: ['التعامل مع أنواع مختلفة بكود واحد', 'سرعة', 'تقليل الأصناف', 'إخفاء is-a'], answer: 0,
      explain: 'تعدد الأشكال.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تعدد الأشكال.', 2: 'هذا الخيار لا يطابق القاعدة. تعدد الأشكال.', 3: 'هذا الخيار لا يطابق القاعدة. تعدد الأشكال.' } },
    { type: 'thinking', q: 'لماذا هادم افتراضي؟',
      options: ['لحذف المشتقات عبر مؤشر الأساس بأمان', 'للسرعة', 'لإخفاء', 'لـ const'], answer: 0,
      explain: 'هدم كامل.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. هدم كامل.', 2: 'هذا الخيار لا يطابق القاعدة. هدم كامل.', 3: 'هذا الخيار لا يطابق القاعدة. هدم كامل.' } }
  ]
};
