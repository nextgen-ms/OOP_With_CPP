/* Module 04 — Lesson 13: Real-World Applications */
window.LESSONS['m4-l13'] = {
  ar: 'تطبيقات واقعية (Real-World Applications)',
  meta: { min: 50, level: 'متقدم' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'أنهينا الجانب النظري للتغليف والتجريد، وحان وقت التطبيق على أنظمة تشبه ما ستكتبه في عمل حقيقي. سنبني أربعة أنظمة صغيرة كاملة: <strong>منتج بمخزون</strong>، <strong>درجات طلاب</strong>، <strong>رواتب موظفين</strong>، و<strong>حساب بنكي آمن</strong>.' },
      { t: 'p', h: 'المنهج في كل نظام واحد: نحدد الكيان والـ invariants، ثم نصمم الواجهة العامة بعمليات ذات معنى، ثم نخفي الحالة ونكتب التنفيذ. اقرأ كل مثال وسؤال «لماذا اختار الكاتب هذا الشكل؟» قبل النظر إلى الشرح.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['تطبيق خطوات تصميم صنف: كيان، ثوابت، واجهة، تنفيذ.', 'بناء أربعة أنظمة بتغليف وتجريد ومحافظة على الثوابت.', 'اختيار طريقة الإبلاغ عن الخطأ المناسبة في كل نظام.', 'تتبع الحالة عبر سيناريو كامل بقراءة مخرجات البرنامج.', 'مراجعة كل صنف بقائمة تحقق للجودة.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'أربع خطوات لتصميم صنف' },
      { t: 'ol', items: ['<strong>الكيان:</strong> ما الشيء الذي نمثله؟ ما بياناته؟', '<strong>الثوابت:</strong> ما الشروط التي يجب أن تصدق دائمًا؟', '<strong>الواجهة:</strong> ما العمليات التي يحتاجها المستعمل بأسماء تعبر عن الغاية؟', '<strong>التنفيذ:</strong> حالة خاصة، constructor يؤسس الثوابت، دوال تحافظ عليها.'] },
      { t: 'table', cap: 'ملخص الأنظمة الأربعة', head: ['النظام', 'أهم الثوابت', 'عمليات الواجهة'], rows: [
        ['منتج بمخزون', 'الكمية ≥ 0، السعر > 0', '<code>receive</code>، <code>sell</code>، <code>needsReorder</code>'],
        ['درجات طلاب', 'كل درجة بين 0 و100', '<code>addScore</code>، <code>average</code>، <code>grade</code>'],
        ['رواتب موظفين', 'الراتب الأساسي ضمن مدى، المكافأة ≥ 0', '<code>raise</code>، <code>bonus</code>، <code>net</code>'],
        ['حساب بنكي', 'الرصيد ≥ 0، الحساب المجمد لا يتحرك', '<code>deposit</code>، <code>withdraw</code>، <code>freeze</code>، <code>history</code>']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'لا تبدأ بالحقول. ابدأ بالعمليات التي يريدها المستعمل ثم اشتق منها الحقول.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: '1. منتج بمخزون' },
      { t: 'code', level: 'BASIC', title: 'Inventory Product', code: String.raw`#include <iostream>
#include <string>
using namespace std;

// Invariants: price_ > 0, qty_ >= 0
class Product {
    string name_;
    double price_;
    int qty_;
    int reorderAt_;
public:
    Product(string name, double price, int qty, int reorderAt)
        : name_(std::move(name)), price_(price > 0 ? price : 1), qty_(qty < 0 ? 0 : qty), reorderAt_(reorderAt) {}

    void receive(int n) { if (n > 0) qty_ += n; }
    bool sell(int n) {
        if (n <= 0 || n > qty_) return false;
        qty_ -= n;
        return true;
    }
    bool needsReorder() const { return qty_ <= reorderAt_; }
    double stockValue() const { return price_ * qty_; }
    void print() const {
        cout << name_ << ": " << qty_ << " in stock, value " << stockValue()
             << (needsReorder() ? " [reorder]" : "") << endl;
    }
};

int main() {
    Product p("Notebook", 15.0, 10, 4);
    p.print();
    cout << boolalpha << p.sell(7) << " " << p.sell(5) << endl;
    p.print();
    p.receive(20);
    p.print();
}`,
        output: 'Notebook: 10 in stock, value 150\ntrue false\nNotebook: 3 in stock, value 45 [reorder]\nNotebook: 23 in stock, value 345',
        steps: ['الثوابت: السعر موجب والكمية غير سالبة. الـ constructor يصححهما.', '<code>sell</code> ترفض إن زاد الطلب على المتاح فلا تنزل الكمية تحت الصفر.', 'المخزون يبدأ بـ 10 بقيمة 150. بيع 7 ينجح (يبقى 3 فيظهر <code>[reorder]</code>)، وبيع 5 يفشل.', 'بعد استقبال 20 يصير المخزون 23 بقيمة 345 ويختفي التنبيه.'],
        why: '<code>needsReorder</code> و<code>stockValue</code> مشتقتان ولا تُخزنان.' },
      { t: 'h3', h: '2. درجات طلاب' },
      { t: 'code', level: 'INTERMEDIATE', title: 'Student Grade Management', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

// Invariant: every stored score is in 0..100
class Student {
    string name_;
    vector<int> scores_;
public:
    explicit Student(string name) : name_(std::move(name)) {}

    bool addScore(int s) {
        if (s < 0 || s > 100) return false;
        scores_.push_back(s);
        return true;
    }
    double average() const {
        if (scores_.empty()) return 0;
        int sum = 0;
        for (int s : scores_) sum += s;
        return static_cast<double>(sum) / scores_.size();
    }
    char grade() const {
        double a = average();
        return a >= 90 ? 'A' : a >= 75 ? 'B' : a >= 50 ? 'C' : 'F';
    }
    const string& name() const { return name_; }
};

int main() {
    Student s("Dina");
    int input[] = {92, 85, 140, 70, -5};
    for (int x : input) s.addScore(x);
    cout << s.name() << " avg=" << s.average() << " grade=" << s.grade() << endl;
}`,
        output: 'Dina avg=82.3333 grade=B',
        steps: ['الدرجات 140 و-5 مرفوضة، فتبقى 92 و85 و70.', 'المتوسط (92+85+70)/3 = 82.3333.', 'التقدير B لأن المتوسط بين 75 و90.'],
        why: 'التقدير والمتوسط مشتقان من الدرجات، فلا يوجد حقل مخزَّن يمكن أن يخالفها.' },
      { t: 'h3', h: '3. نظام رواتب' },
      { t: 'code', level: 'ADVANCED', title: 'Employee Salary System', code: String.raw`#include <iostream>
#include <string>
using namespace std;

// Invariants: base_ in [3000, 30000]; bonus_ >= 0; taxRate_ fixed by the system
class Employee {
    static constexpr double kMinBase = 3000, kMaxBase = 30000, kTaxRate = 0.10;
    string name_;
    double base_;
    double bonus_ = 0;

    static double clampBase(double b) { return b < kMinBase ? kMinBase : (b > kMaxBase ? kMaxBase : b); }
public:
    Employee(string name, double base) : name_(std::move(name)), base_(clampBase(base)) {}

    void raise(double percent) {                         // operation, not setBase
        if (percent <= 0) return;
        base_ = clampBase(base_ * (1 + percent / 100));
    }
    bool giveBonus(double amount) {
        if (amount <= 0) return false;
        bonus_ += amount;
        return true;
    }
    double gross() const { return base_ + bonus_; }
    double net() const { return gross() * (1 - kTaxRate); }
    void print() const { cout << name_ << ": gross " << gross() << ", net " << net() << endl; }
};

int main() {
    Employee e("Karim", 5000);
    e.print();
    e.raise(10);
    e.giveBonus(500);
    e.giveBonus(-50);
    e.print();
    Employee boss("Mona", 99999);
    boss.print();
}`,
        output: 'Karim: gross 5000, net 4500\nKarim: gross 6000, net 5400\nMona: gross 30000, net 27000',
        steps: ['الراتب الأساسي يُصحَّح ضمن [3000, 30000] في الـ constructor وفي <code>raise</code>.', '<code>raise(10)</code> عملية بمعنى، وليست <code>setBase</code> التي تفتح الباب لقيم حرة.', 'Karim يبدأ بـ 5000: صافي 4500. بعد زيادة 10% (5500) ومكافأة 500 يصير الإجمالي 6000 والصافي 5400.', 'Mona أُعطيت 99999 فقُصّت إلى 30000: صافي 27000.'],
        why: 'نسبة الضريبة والحدود ثوابت مسماة في مكان واحد.' },
      { t: 'h3', h: '4. حساب بنكي آمن' },
      { t: 'code', level: 'REAL-WORLD', title: 'Secure Bank Account', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

// Invariants: balance_ >= 0; a frozen account never changes; history_ records every success
class SecureAccount {
    string owner_;
    double balance_ = 0;
    bool frozen_ = false;
    vector<string> history_;

    bool allowed(double amount) const { return !frozen_ && amount > 0; }
    void record(const string& what, double amount) { history_.push_back(what + " " + to_string(static_cast<int>(amount))); }
public:
    explicit SecureAccount(string owner) : owner_(std::move(owner)) {}

    bool deposit(double a) {
        if (!allowed(a)) return false;
        balance_ += a;
        record("deposit", a);
        return true;
    }
    bool withdraw(double a) {
        if (!allowed(a) || a > balance_) return false;
        balance_ -= a;
        record("withdraw", a);
        return true;
    }
    bool transferTo(SecureAccount& to, double a) {
        if (!allowed(a) || a > balance_ || to.frozen_) return false;
        balance_ -= a;
        to.balance_ += a;
        record("transfer-out", a);
        to.record("transfer-in", a);
        return true;
    }
    void freeze() { frozen_ = true; }
    double balance() const { return balance_; }
    const vector<string>& history() const { return history_; }
};

int main() {
    SecureAccount a("Ola"), b("Sami");
    a.deposit(500);
    a.withdraw(700);                     // refused: exceeds balance
    a.transferTo(b, 200);
    b.freeze();
    cout << boolalpha << a.transferTo(b, 50) << " " << a.balance() << " " << b.balance() << endl;
    for (const string& h : a.history()) cout << h << "; ";
    cout << endl;
    for (const string& h : b.history()) cout << h << "; ";
    cout << endl;
}`,
        output: 'false 300 200\ndeposit 500; transfer-out 200; \ntransfer-in 200; ',
        steps: ['الحالة كلها خاصة، ولا يوجد setter للرصيد: كل التغييرات تمر عبر عمليات.', 'دالة <code>allowed</code> الخاصة تجمع قاعدتي «ليس مجمدًا» و«المبلغ موجب» في مكان واحد.', '<code>transferTo</code> تتحقق من الطرفين قبل أي تغيير، فتتحرك الأموال كلها أو لا تتحرك.', 'السيناريو: إيداع 500، سحب 700 مرفوض، تحويل 200 لـ Sami ينجح، ثم يُجمَّد Sami فيُرفض التحويل الثاني. الرصيدان 300 و200.', 'سجل Ola: إيداع وتحويل صادر. سجل Sami: تحويل وارد.'],
        why: '<code>history()</code> تُرجع <code>const&amp;</code> فلا يستطيع الخارج تعديل السجل. هذا التغليف الكامل.',
        notes: ['دالة <code>transferTo</code> تصل إلى أعضاء الحساب الآخر الخاصة لأن الوصول بحسب الصنف لا بحسب الكائن (الدرس الثالث).'] },
      { t: 'callout', k: 'tip', title: 'راجع نفسك', h: 'بعد كتابة كل نظام: هل أستطيع كسر ثابت من الخارج؟ هل الأسماء تعبّر عن الغاية؟ هل يمكن تغيير التمثيل دون كسر المستعمل؟ إن كانت الإجابات «لا، نعم، نعم» فالتصميم جيد.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm4a-capsule', title: 'الأنظمة الأربعة تتشارك البنية نفسها', cap: 'كل نظام يجمع حالة خاصة وواجهة عمليات تحرس الثوابت.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'p', h: 'انظر إلى ما يتكرر في الأنظمة الأربعة، وهو القالب الذي ستعيد استعماله في كل صنف:' },
      { t: 'code', level: 'REAL-WORLD', title: 'القالب العام للصنف المغلَّف', code: String.raw`#include <iostream>
using namespace std;

// Invariant: <state the rule here>
class Template {
    static constexpr int kLimit = 10;          // named constants
    int value_;                                // private state
    static int fix(int v) { return v < 0 ? 0 : (v > kLimit ? kLimit : v); }   // private helper
public:
    explicit Template(int v) : value_(fix(v)) {}                              // establishes the invariant
    bool change(int by) {                      // meaningful operation, preserves the invariant
        int next = value_ + by;
        if (next < 0 || next > kLimit) return false;
        value_ = next;
        return true;
    }
    int value() const { return value_; }       // const getter
};

int main() {
    Template t(50);
    cout << t.value() << " " << t.change(-3) << " " << t.value() << " " << t.change(-100) << endl;
}`,
        output: '10 1 7 0',
        steps: ['ثابت: القيمة بين 0 و10.', 'الـ constructor يصحح 50 إلى 10.', '<code>change(-3)</code> تنجح فتصير 7، و<code>change(-100)</code> ترفض فتبقى كما هي.', 'الناتج <code>10 1 7 0</code>.'],
        why: 'الأربع خطوات تظهر مجتمعة: ثوابت، حالة خاصة، constructor يؤسس، عمليات تحافظ.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'اختيار طريقة الخطأ في كل نظام', head: ['النظام', 'الأسلوب', 'السبب'], rows: [
        ['منتج', '<code>bool</code> من <code>sell</code>', 'الرفض متوقع (طلب أكبر من المخزون)'],
        ['درجات', '<code>bool</code> من <code>addScore</code>', 'الإدخال قد يخطئ'],
        ['رواتب', 'تصحيح (clamp) وتجاهل الطلب غير المنطقي', 'الحدود سياسة لا خطأ'],
        ['حساب بنكي', '<code>bool</code> وسجل للنجاح', 'العمليات المرفوضة متوقعة ولا تُسجل']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'cart', t: 'متاجر', h: 'المنتج والمخزون والطلب أصناف مغلَّفة تتفاعل عبر عمليات.' },
        { ic: 'school', t: 'مدارس', h: 'الدرجات والمتوسطات والتقديرات تُشتق ولا تُخزَّن.' },
        { ic: 'users', t: 'موارد بشرية', h: 'الرواتب والمكافآت والضرائب بقواعد في مكان واحد.' },
        { ic: 'bank', t: 'بنوك', h: 'الأرصدة والتحويلات والسجلات بثوابت صارمة.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`struct Account { double balance; };
a.balance -= 1000;                // ✗`, why: 'لا شيء يمنع رصيدًا سالبًا أو تغيير حساب مجمد.', right: String.raw`class SecureAccount { /* balance_ خاص */ public: bool withdraw(double a); };`, avoid: 'اجعل الحالة خاصة وقدّم عمليات.' },
      { t: 'fix', wrong: String.raw`void setBalance(double b) { balance_ = b; }       // ✗`, why: 'يتخطى كل القواعد: التجميد والحد والتسجيل.', right: String.raw`bool deposit(double a);
bool withdraw(double a);`, avoid: 'استعمل عمليات ذات معنى.' },
      { t: 'fix', wrong: String.raw`const double TAX = 0.1;                            // ✗ ثابت عام مبعثر
double net = gross * (1 - 0.1);                   // ✗ ورقم سحري`, why: 'التكرار والأرقام السحرية تؤدي إلى تناقض عند تغيير النسبة.', right: String.raw`static constexpr double kTaxRate = 0.10;         // ✓ في الصنف
double net() const { return gross() * (1 - kTaxRate); }`, avoid: 'اجعل الثابت مسمى ومحصورًا في الصنف.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['ابدأ بالكيان والثوابت قبل أي حقل.', 'أخفِ الحالة وقدم عمليات لا setters.', 'اجعل المشتقات تُحسب ولا تُخزَّن.', 'اجمع شرط السماح في دالة خاصة واحدة (<code>allowed</code>).', 'تأكد من كل شيء قبل تغيير أي شيء في العمليات التي تمس كائنين (<code>transferTo</code>).', 'أرجع السجلات بـ <code>const&amp;</code> لتبقى القراءة فقط.', 'اختبر السيناريو كاملًا واقرأ المخرجات للتأكد أن الثوابت صدقت في كل خطوة.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['تصميم الصنف: كيان، ثوابت، واجهة بعمليات، تنفيذ بحالة خاصة.', 'أربعة أنظمة طبقناها: منتج، درجات، رواتب، حساب بنكي.', 'الثوابت تُؤسس في الـ constructor وتُحفظ في كل عملية.', 'المشتق يُحسب (المتوسط، الصافي، قيمة المخزون).', 'كل عملية تمس كائنين تتحقق من الطرفين أولًا.', 'القالب العام قابل لإعادة الاستعمال في أي صنف جديد.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'بهذا نختم وحدة التغليف والتجريد. الوحدة القادمة تبدأ من حيث تنتهي هذه: كيف تتعاون الأصناف معًا؟ العلاقات بين الأصناف، من الارتباط والتجميع إلى التركيب، تصنع أنظمة أكبر من صنف واحد.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'أضف إلى <code>Product</code> دالة <code>discount(double percent)</code> تخفض السعر (بين 1% و50% فقط). اختبرها بـ 20 ثم 90 واطبع القيمة المخزنة.',
      hint: 'عدّل <code>price_</code> الخاص داخل الدالة بعد التحقق.',
      solution: { h: 'الناتج <code>80 80</code> لسعر ابتدائي 100.', code: String.raw`#include <iostream>
using namespace std;

class Product {
    double price_;
public:
    explicit Product(double p) : price_(p > 0 ? p : 1) {}
    bool discount(double percent) {
        if (percent < 1 || percent > 50) return false;
        price_ -= price_ * percent / 100;
        return true;
    }
    double price() const { return price_; }
};

int main() {
    Product p(100);
    p.discount(20);
    double a = p.price();
    p.discount(90);
    cout << a << " " << p.price() << endl;
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'أضف إلى <code>Student</code> دالة <code>best()</code> تُرجع أعلى درجة (0 إن لم توجد). أضف 70 و95 و60.',
      hint: 'احسب الأعلى بحلقة.',
      solution: { h: 'الناتج <code>95</code>.', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

class Student {
    vector<int> s_;
public:
    bool add(int v) { if (v < 0 || v > 100) return false; s_.push_back(v); return true; }
    int best() const {
        int b = 0;
        for (int v : s_) if (v > b) b = v;
        return b;
    }
};

int main() {
    Student s;
    s.add(70); s.add(95); s.add(60);
    cout << s.best() << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'في <code>SecureAccount</code> أضف حدًا يوميًا للسحب (مثلًا 1000) بعضو <code>withdrawnToday_</code>، وارفض السحب إن تجاوز الحد. ما الثابت الجديد؟ وأين تضعه؟',
      hint: 'الثابت الجديد: <code>withdrawnToday_ &lt;= kDailyLimit</code>.',
      solution: { h: 'الثابت الجديد: <code>withdrawnToday_ &lt;= kDailyLimit</code>. يُفحص في <code>withdraw</code> قبل التعديل، ويُصفَّر عبر عملية <code>newDay()</code> عامة تُعرَّف في الصنف.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما أول خطوة في تصميم صنف جديد؟',
      options: ['كتابة الحقول', 'تحديد الكيان والثوابت ثم الواجهة', 'كتابة الـ destructor', 'جعل كل شيء عامًا'], answer: 1,
      explain: 'الثوابت والعمليات قبل التنفيذ.',
      wrong: { 0: 'الحقول تأتي أخيرًا.', 2: 'ليست البداية.', 3: 'خطأ.' } },
    { type: 'mcq', q: 'لماذا تتحقق <code>transferTo</code> من الطرفين قبل أي تغيير؟',
      options: ['لتتجنب الأخطاء النحوية', 'لتنجح العملية كلها أو لا تتغير حالة أي منهما', 'لتسريع التنفيذ', 'لأنها static'], answer: 1,
      explain: 'كل شيء أو لا شيء.',
      wrong: { 0: 'لا علاقة.', 2: 'لا علاقة.', 3: 'ليست static.' } },
    { type: 'tf', q: 'يُفضّل تخزين المتوسط في حقل بجانب الدرجات وتحديثه عند كل إضافة.', answer: false,
      explain: 'يُشتق عند الطلب لئلا يتخلف.' },
    { type: 'tf', q: 'الدالة <code>history()</code> التي تُرجع <code>const vector&lt;string&gt;&amp;</code> تحمي السجل من التعديل الخارجي.', answer: true,
      explain: 'المرجع الثابت للقراءة فقط.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
class P {
    int q_;
public:
    explicit P(int q) : q_(q < 0 ? 0 : q) {}
    bool sell(int n) { if (n <= 0 || n > q_) return false; q_ -= n; return true; }
    int q() const { return q_; }
};
int main() {
    P p(-4);
    p.sell(1);
    cout << p.q() << " ";
    P r(5);
    r.sell(2); r.sell(9);
    cout << r.q() << endl;
}`,
      options: ['0 3', '-4 3', '0 5', '-5 3'], answer: 0,
      explain: 'الكمية -4 تُصحَّح إلى 0 فلا بيع. و5: بيع 2 ينجح فتصير 3، وبيع 9 يفشل.',
      wrong: { 1: 'الـ constructor يصحح.', 2: 'بيع 2 ينجح.', 3: 'لا كمية سالبة.' } },
    { type: 'error', q: 'ما العيب في هذه الدالة من منظور التغليف؟', code: String.raw`class Account {
public:
    void setBalance(double b) { balance_ = b; }
private:
    double balance_ = 0;
};`,
      options: ['لا تُترجم', 'تتجاوز قواعد الحساب (التجميد والحد والتسجيل) بإسناد حر', 'balance_ خاص', 'void'], answer: 1,
      explain: 'setter بلا قواعد يفتح الباب لكل شيء.',
      wrong: { 0: 'تُترجم.', 2: 'هذا جيد.', 3: 'ليس العيب.' } },
    { type: 'complete', q: 'أكمل الكلمة لتكون الدالة قراءة فقط.', code: 'double balance() ________ { return balance_; }', accepted: ['const'],
      explain: '<code>const</code> تضمن عدم تغيير الحالة.' },
    { type: 'analysis', q: 'أي خاصية يجب أن تكون مشتقة لا مخزّنة؟',
      options: ['اسم الطالب', 'متوسط الدرجات', 'معرّف الطالب', 'تاريخ الميلاد'], answer: 1,
      explain: 'المتوسط يُحسب من الدرجات.',
      wrong: { 0: 'بيانات أساسية.', 2: 'بيانات أساسية.', 3: 'بيانات أساسية.' } },
    { type: 'thinking', q: 'ما فائدة دالة <code>allowed()</code> الخاصة في <code>SecureAccount</code>؟',
      options: ['زيادة الدوال العامة', 'جمع شرط السماح في مكان واحد وإعادة استعماله', 'منع النسخ', 'إخفاء الاسم'], answer: 1,
      explain: 'القاعدة الواحدة تُطبق في كل العمليات.',
      wrong: { 0: 'خاصة لا عامة.', 2: 'لا علاقة.', 3: 'لا علاقة.' } }
  ]
};
