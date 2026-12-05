/* Module 04 — Lesson 03: Public and Private Members */
window.LESSONS['m4-l3'] = {
  ar: 'الأعضاء العامة والخاصة (Public and Private Members)',
  meta: { min: 40, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'استعملنا <code>public</code> و<code>private</code> منذ الوحدة الثانية، وفي هذه الوحدة صارتا الأداة التي ينبني عليها كل شيء. لكن كثيرين يستعملونهما بالحدس: «الحقول خاصة والدوال عامة»، دون أن يعرفوا ماذا تعنيان بدقة وما الذي لا تفعلانه. هذا الدرس يضبط الفهم.' },
      { t: 'p', h: 'سنجيب عن أسئلة محددة: ما الفرق الفعلي بين <code>struct</code> و<code>class</code>؟ هل <code>private</code> يمنع كائنًا من الصنف نفسه أن يرى كائنًا آخر؟ ما الذي يدخل القسم الخاص غير الحقول؟ ولماذا نضع الواجهة أولًا؟' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['شرح معنى <code>public</code> و<code>private</code> ومن يملك حق الوصول في كل حالة.', 'معرفة الافتراضي: <code>class</code> خاص و<code>struct</code> عام، وأنه الفرق الوحيد بينهما.', 'فهم أن الوصول يُحدَّد <strong>بالصنف</strong> لا بالكائن: كائنان من الصنف نفسه يريان خاص بعضهما.', 'وضع الدوال المساعدة الداخلية في القسم الخاص.', 'ترتيب الصنف بحيث تُقرأ الواجهة العامة أولًا.', 'معرفة أن الوصول يُفحص بعد اختيار الدالة (access لا يؤثر في الـ overload resolution).'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'محددات الوصول' },
      { t: 'def', term: 'Access Specifier', h: 'كلمة (<code>public</code> أو <code>private</code> أو <code>protected</code>) تحدد من يملك حق الوصول إلى الأعضاء التي بعدها حتى المحدد التالي أو نهاية الصنف.' },
      { t: 'ul', items: ['<code>public</code>: يصل إليه أي كود.', '<code>private</code>: يصل إليه كود الصنف نفسه (دواله العضوة والأصدقاء) فقط.', '<code>protected</code>: مثل private مع إتاحته للأصناف المشتقة (نراه في وحدة الوراثة).'] },
      { t: 'callout', k: 'key', title: 'الفرق بين class وstruct', h: 'الفرق الوحيد: الوصول الافتراضي. في <code>class</code> كل ما لم يُحدَّد خاص، وفي <code>struct</code> كل ما لم يُحدَّد عام. وكذلك الوراثة الافتراضية. لا فرق في الذاكرة ولا في الإمكانات.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'ما يُسمح وما يُرفض' },
      { t: 'code', level: 'BASIC', title: 'الأقسام الثلاثة في صنف واحد', code: String.raw`#include <iostream>
using namespace std;

class Account {
    int id_ = 7;                       // private by default in a class
public:
    int id() const { return id_; }
    void rename(int newId) { if (newId > 0) id_ = newId; }
private:
    int attempts_ = 0;                 // explicit private section
public:
    void touch() { ++attempts_; }
    int touches() const { return attempts_; }
};

int main() {
    Account a;
    a.touch();
    a.touch();
    a.rename(42);
    // a.id_ = 5;                       // error: 'id_' is private
    // a.attempts_ = 0;                 // error: 'attempts_' is private
    cout << a.id() << " " << a.touches() << endl;
}`,
        output: '42 2',
        steps: ['<code>id_</code> خاص لأنه قبل أي محدد داخل <code>class</code>.', 'يمكن تكرار المحددات وتبديلها، فالقسم الأخير <code>public</code> أيضًا.', 'أسطر الوصول المباشر مغلقة بالتعليق لأنها ستفشل في الترجمة.', 'الناتج <code>42 2</code>: الاسم المتغير وعدد اللمسات.'],
        why: 'المحدد يؤثر في كل ما بعده حتى المحدد التالي، ويمكن تكراره، لكن الأفضل جمع كل قسم في مكان واحد.' },
      { t: 'h3', h: 'struct مقابل class في الممارسة' },
      { t: 'code', level: 'INTERMEDIATE', title: 'نفس الشيء بقيمتين افتراضيتين مختلفتين', code: String.raw`#include <iostream>
using namespace std;

struct P1 { int x; int y; };                   // public by default
class  P2 { int x; int y; public: P2() : x(1), y(2) {} int sum() const { return x + y; } };

int main() {
    P1 a{3, 4};
    cout << a.x + a.y << " ";                  // direct access: fine for a struct
    P2 b;
    cout << b.sum() << " ";                    // class needs an interface
    cout << sizeof(P1) << " " << sizeof(P2) << endl;
}`,
        output: '7 3 8 8',
        steps: ['<code>P1</code> struct فأعضاؤه عامة، فنقرأ <code>a.x</code> مباشرة (7).', '<code>P2</code> class فأعضاؤه خاصة، فنتعامل معه عبر <code>sum()</code> (3).', 'الحجمان متساويان (8 و8 على الأنظمة الشائعة): لا أثر لـ struct أو class على التخطيط.'],
        why: 'الاختيار بينهما عن المعنى: struct لتجميع قيم بلا قواعد، وclass لما له شروط ثابتة.',
        notes: ['قيمة <code>sizeof</code> تعتمد على النظام؛ المهم تساويها في الصنفين المتماثلين.'] },
      { t: 'h3', h: 'الوصول بحسب الصنف لا بحسب الكائن' },
      { t: 'p', h: 'عبارة «خاص» تعني خاصًّا عن <strong>الأصناف الأخرى</strong>، وليس عن كائنات الصنف نفسه. لذلك تستطيع دالة عضوة أن تقرأ الأعضاء الخاصة في كائن آخر من النوع نفسه:' },
      { t: 'code', level: 'ADVANCED', title: 'كائنان من نفس الصنف يريان خاص بعضهما', code: String.raw`#include <iostream>
using namespace std;

class Money {
    long long cents_;
public:
    explicit Money(long long c) : cents_(c) {}
    bool equals(const Money& o) const { return cents_ == o.cents_; }   // reads o's private member
    Money plus(const Money& o) const { return Money(cents_ + o.cents_); }
    long long cents() const { return cents_; }
};

int main() {
    Money a(250), b(250), c(100);
    cout << boolalpha << a.equals(b) << " " << a.equals(c) << " " << a.plus(c).cents() << endl;
}`,
        output: 'true false 350',
        steps: ['<code>equals</code> دالة في <code>Money</code> فتصل إلى <code>o.cents_</code> مباشرة رغم أنه خاص بالكائن <code>o</code>.', 'لا حاجة لـ getter داخل الصنف نفسه.', 'النتائج: تساوي 250 و250 (true)، ومع 100 (false)، ومجموع 250 و100 هو 350.'],
        why: 'هذا ما يتيح كتابة <code>operator==</code> ودوال المقارنة والنسخ بسلاسة دون كشف التمثيل للعالم.' },
      { t: 'h3', h: 'الدوال المساعدة الخاصة' },
      { t: 'p', h: 'القسم الخاص ليس للحقول فقط. الدوال التي هي تفاصيل داخلية (تحقق، حساب مساعد، تنسيق) تُوضع فيه أيضًا، فلا تتحول إلى جزء من الواجهة يلتزم به الصنف للأبد:' },
      { t: 'code', level: 'ADVANCED', title: 'دالة مساعدة خاصة', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Username {
    string name_;
    static bool valid(const string& s) {              // private helper: not part of the interface
        if (s.size() < 3 || s.size() > 8) return false;
        for (char c : s) if (c < 'a' || c > 'z') return false;
        return true;
    }
public:
    bool set(const string& s) {
        if (!valid(s)) return false;
        name_ = s;
        return true;
    }
    const string& get() const { return name_; }
};

int main() {
    Username u;
    cout << u.set("ab") << u.set("Ahmed") << u.set("omar") << " " << u.get() << endl;
}`,
        output: '001 omar',
        steps: ['<code>valid</code> خاصة: لا يستدعيها أحد من الخارج، ولا تُلزمنا بأي عقد.', '<code>set</code> تقبل الاسم فقط إن مر الفحص: الأول قصير جدًا والثاني فيه حرف كبير فتُرفضان، والثالث يُقبل.', 'الناتج <code>001 omar</code>.'],
        why: 'يمكن تغيير <code>valid</code> أو حذفها أو إعادة تسميتها دون أن يتأثر أي مستعمل.' },
      { t: 'callout', k: 'warn', title: 'الوصول لا يؤثر في اختيار الدالة', h: 'عند الاستدعاء يختار المترجم الـ overload الأنسب <strong>أولًا</strong>، ثم يفحص الوصول. فلو كان الأنسب خاصًا فالنتيجة خطأ ترجمة، ولا يتحول المترجم إلى overload عام مناسب آخر. هذا مقصود، وهو سبب أن <code>= delete</code> وprivate يعملان كحاجز.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm4a-hiding', title: 'الجدار بين الواجهة والتنفيذ', cap: 'المحددات هي التي ترسم هذا الجدار: ما فوقه (public) يراه الجميع، وما تحته (private) لا يراه إلا الصنف.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'p', h: 'أخيرًا نموذج صنف مرتب كما نكتب في المشاريع: الواجهة أولًا لأنها ما يقرؤه الناس، ثم الحالة والدوال المساعدة في الأسفل:' },
      { t: 'code', level: 'REAL-WORLD', title: 'كتاب في مكتبة: الواجهة أولًا', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Book {
public:
    Book(string title, int copies) : title_(std::move(title)), copies_(copies < 0 ? 0 : copies) {}

    bool borrow() {
        if (!available()) return false;
        --copies_;
        ++loans_;
        return true;
    }
    void giveBack() { ++copies_; }
    bool available() const { return copies_ > 0; }
    void print() const {
        cout << title_ << ": " << copies_ << " left, " << loans_ << " loans" << endl;
    }

private:
    string title_;
    int copies_;
    int loans_ = 0;
};

int main() {
    Book b("C++", 2);
    b.borrow();
    b.borrow();
    cout << boolalpha << b.borrow() << endl;
    b.giveBack();
    b.print();
}`,
        output: 'false\nC++: 1 left, 2 loans',
        steps: ['القسم العام أولًا: الـ constructor والعمليات التي يحتاجها المستعمل.', 'الحالة الخاصة تأتي تحتها (<code>title_</code> و<code>copies_</code> و<code>loans_</code>).', 'النسخة الأولى والثانية تنجحان، والثالثة تُرفض (<code>false</code>)، ثم <code>giveBack</code> تعيد نسخة.', 'ناتج الطباعة: 1 نسخة متبقية و2 إعارة.'],
        why: 'القارئ يرى ما يستطيع فعله بالصنف قبل أن يرى كيف نخزنه.',
        notes: ['ترتيب الأعضاء في قائمة التهيئة يتبع ترتيب التصريح (title_ ثم copies_)، كما تعلمنا في الوحدة السابقة.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'الوصول لكل نوع من المستعملين', head: ['المحدد', 'دوال الصنف', 'كائن آخر من الصنف', 'أي كود خارجي', 'صنف مشتق'], rows: [
        ['<code>public</code>', 'نعم', 'نعم', 'نعم', 'نعم'],
        ['<code>protected</code>', 'نعم', 'نعم', 'لا', 'نعم'],
        ['<code>private</code>', 'نعم', 'نعم (داخل دوال الصنف)', 'لا', 'لا']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'shield', t: 'أمان الحالة', h: 'القيم التي لها شروط (رصيد، كمية، حالة اتصال) تُحجب خلف <code>private</code>.' },
        { ic: 'code', t: 'دوال مساعدة', h: 'الفحص والتنسيق والحسابات الجزئية تُخفى لتبقى الواجهة صغيرة.' },
        { ic: 'shapes', t: 'نقطة وألوان', h: 'القيم البسيطة بلا قواعد تُكتب <code>struct</code> بأعضاء عامة.' },
        { ic: 'users', t: 'فرق العمل', h: 'واجهة عامة واضحة تتيح للفريق استعمال الصنف دون قراءة تنفيذه.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Config {
    int port = 80;          // ✗ ظن الكاتب أنه عام
};
Config c;
c.port = 8080;`, why: 'في <code>class</code> كل ما لا يُسبق بمحدد خاص. السطر الأخير لا يُترجم.', right: String.raw`class Config {
public:
    int port = 80;          // ✓ مقصود عام
};
// أو الأفضل: خاص مع واجهة
class Config2 {
    int port_ = 80;
public:
    int port() const { return port_; }
    void setPort(int p) { if (p > 0 && p < 65536) port_ = p; }
};`, avoid: 'اكتب المحدد صراحة ولا تعتمد على الافتراضي، واسأل: هل يحتاج هذا العضو أصلًا إلى قاعدة؟' },
      { t: 'fix', wrong: String.raw`struct Account {
    double balance;              // ✗ struct لشيء له قواعد
    void withdraw(double a) { balance -= a; }
};`, why: 'الـ struct يوحي للقارئ أن الأعضاء عامة بلا قواعد، وهنا للقيمة شروط. الاسم لا يعبّر عن النية.', right: String.raw`class Account {
    double balance_ = 0;
public:
    bool withdraw(double a) { if (a <= 0 || a > balance_) return false; balance_ -= a; return true; }
    double balance() const { return balance_; }
};`, avoid: 'اختر <code>class</code> لكل شيء له شروط ثابتة، و<code>struct</code> لمجرد تجميع قيم.' },
      { t: 'fix', wrong: String.raw`class A {
public:
    int x_;              // ✗ كل شيء عام
    int y_;
    void helper();       // دالة داخلية صارت واجهة
};`, why: 'كل ما وُضع في <code>public</code> صار عقدًا مع المستعملين: لا تستطيع تغييره أو حذفه دون كسر أحد.', right: String.raw`class A {
    int x_;
    int y_;
    void helper();       // ✓ داخلية
public:
    int x() const { return x_; }
};`, avoid: 'ابدأ كل عضو خاصًا، ثم انقله إلى العام عند الحاجة فقط.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['اكتب المحدد صراحة في أول الصنف: <code>public:</code> للواجهة ثم <code>private:</code> للتنفيذ (أو العكس حسب أسلوب الفريق، لكن بثبات).', 'اجعل الواجهة العامة صغيرة: كل عضو عام التزام طويل المدى.', 'ضع الدوال المساعدة والحقول في القسم الخاص.', 'استعمل <code>struct</code> لتجميعات القيم البسيطة بلا قواعد، و<code>class</code> لما سواها.', 'لا تكتب عضوًا عامًا لأن «الكود يحتاجه الآن»؛ فكّر في ما تعنيه العملية.', 'جمّع كل قسم في مكان واحد بدل تبديل المحددات مرارًا.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['<code>public</code> للجميع، <code>private</code> للصنف نفسه، و<code>protected</code> للصنف والمشتقات.', 'الافتراضي في <code>class</code> خاص وفي <code>struct</code> عام، ولا فرق آخر.', 'الوصول يُحدَّد بالصنف: كائنان من نفس الصنف يريان خاص بعضهما.', 'الدوال المساعدة الداخلية تُخفى مع الحالة.', 'فحص الوصول يحدث بعد اختيار الـ overload.', 'كل عضو عام التزام، فاجعل الواجهة صغيرة ومقصودة.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الآن نتناول الدوال التي تقف عند الحدّ بين الداخل والخارج: <span class="en">Getters and Setters</span>. متى تكتبها ومتى لا تكتبها؟ وكيف تفرق بين getter مفيد وgetter يهدم التغليف؟' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>class Account</code> بعضو <code>id_</code> بلا محدد صريح (يتخذ الخاص افتراضيًا) ودالة عامة <code>id()</code>. هل يُترجم <code>a.id_ = 5;</code> في <code>main</code>؟ وماذا لو غيّرنا <code>class</code> إلى <code>struct</code>؟',
      hint: 'تذكر الافتراضي في كل منهما.',
      solution: { h: 'لا يُترجم مع <code>class</code> لأن <code>id_</code> خاص. ومع <code>struct</code> يُترجم لأنه عام افتراضيًا.', code: String.raw`#include <iostream>
using namespace std;

class Account {
    int id_ = 7;
public:
    int id() const { return id_; }
};

int main() {
    Account a;
    cout << a.id() << endl;
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'أضف إلى <code>Money</code> دالة <code>bool less(const Money&amp; o) const</code> تقارن الأعضاء الخاصة مباشرة. قارن <code>Money(100)</code> مع <code>Money(250)</code> في الاتجاهين.',
      hint: 'لا تحتاج getter: الدالة عضو في الصنف.',
      solution: { h: 'الناتج <code>true false</code>.', code: String.raw`#include <iostream>
using namespace std;

class Money {
    long long cents_;
public:
    explicit Money(long long c) : cents_(c) {}
    bool less(const Money& o) const { return cents_ < o.cents_; }
};

int main() {
    Money a(100), b(250);
    cout << boolalpha << a.less(b) << " " << b.less(a) << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'اكتب صنف <code>Percent</code> يخزن عددًا بين 0 و100، وتكون دالة <code>clamp</code> الخاصة هي التي تقصّ القيمة، و<code>set</code> العامة تستعملها. اطبع القيمة بعد <code>set(130)</code> و<code>set(-9)</code> و<code>set(45)</code>.',
      hint: 'الدالة المساعدة <code>static int clamp(int v)</code> في القسم الخاص.',
      solution: { h: 'الناتج <code>100 0 45</code>.', code: String.raw`#include <iostream>
using namespace std;

class Percent {
    int v_ = 0;
    static int clamp(int v) { return v < 0 ? 0 : (v > 100 ? 100 : v); }
public:
    void set(int v) { v_ = clamp(v); }
    int get() const { return v_; }
};

int main() {
    Percent p;
    p.set(130); cout << p.get() << " ";
    p.set(-9);  cout << p.get() << " ";
    p.set(45);  cout << p.get() << endl;
}` } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الوصول الافتراضي للأعضاء في <code>class</code>؟',
      options: ['public', 'private', 'protected', 'لا يوجد افتراضي'], answer: 1,
      explain: 'الأعضاء في class خاصة افتراضيًا، وفي struct عامة.',
      wrong: { 0: 'هذا افتراضي struct.', 2: 'protected لا يكون افتراضيًا.', 3: 'يوجد افتراضي.' } },
    { type: 'mcq', q: 'من يصل إلى الأعضاء <code>private</code> لصنف ما؟',
      options: ['أي كود', 'دوال الصنف نفسه (وأصدقاؤه) فقط', 'الأصناف المشتقة دائمًا', 'كائنات الصنف نفسه فقط دون الدوال'], answer: 1,
      explain: 'الخاص يصل إليه كود الصنف (دواله العضوة والأصدقاء).',
      wrong: { 0: 'هذا public.', 2: 'المشتقات لا تصل إلى private.', 3: 'الدوال هي التي تصل.' } },
    { type: 'tf', q: 'دالة عضوة في <code>Money</code> تستطيع قراءة <code>o.cents_</code> الخاص لكائن آخر من <code>Money</code>.', answer: true,
      explain: 'الوصول بحسب الصنف لا بحسب الكائن.' },
    { type: 'tf', q: 'الفرق بين struct وclass يشمل حجم الكائن في الذاكرة.', answer: false,
      explain: 'الفرق في الوصول الافتراضي فقط.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
class C {
    int n_ = 3;
public:
    bool same(const C& o) const { return n_ == o.n_; }
    void set(int v) { n_ = v; }
};
int main() {
    C a, b;
    b.set(9);
    cout << a.same(b) << b.same(b) << endl;
}`,
      options: ['00', '01', '10', '11'], answer: 1,
      explain: '<code>a.same(b)</code> تقارن 3 مع 9 فتعطي 0، و<code>b.same(b)</code> تقارن 9 مع 9 فتعطي 1.',
      wrong: { 0: 'المقارنة الثانية مع الكائن نفسه تعطي 1.', 2: 'الترتيب معكوس.', 3: 'القيمتان مختلفتان في الأولى.' } },
    { type: 'error', q: 'لماذا لا يُترجم هذا الكود؟', code: String.raw`class A {
    int x = 1;
};
int main() {
    A a;
    a.x = 5;
}`,
      options: ['لأن <code>x</code> بلا نوع', 'لأن <code>x</code> خاص في class ولا يُوصل إليه من main', 'لأن <code>A</code> بلا constructor', 'لأن 5 كبيرة'], answer: 1,
      explain: 'في class الأعضاء خاصة افتراضيًا.',
      wrong: { 0: 'له نوع <code>int</code>.', 2: 'يوجد افتراضي.', 3: 'القيمة صحيحة.' } },
    { type: 'complete', q: 'أكمل الكلمة حتى يصبح <code>x</code> قابلًا للقراءة من الخارج.', code: 'class A {\n________:\n    int x = 1;\n};', accepted: ['public'],
      explain: '<code>public:</code> يجعل ما بعدها متاحًا لأي كود.' },
    { type: 'analysis', q: 'أي استعمال مناسب لـ <code>struct</code>؟',
      options: ['حساب بنكي بقواعد صارمة', 'نقطة (x, y) بلا قواعد', 'كائن يدير ملفًا', 'مخزن يحافظ على شرط ثابت'], answer: 1,
      explain: 'الـ struct لتجميع قيم بسيطة بلا شروط.',
      wrong: { 0: 'يحتاج class.', 2: 'يحتاج class.', 3: 'يحتاج class.' } },
    { type: 'thinking', q: 'إذا وُجد overload عام وآخر خاص، واختار المترجم الخاص لأنه الأنسب، فماذا يحدث؟',
      options: ['يستعمل العام بدلًا منه', 'يعطي خطأ ترجمة', 'يتجاهل الاستدعاء', 'يختار الخاص بنجاح'], answer: 1,
      explain: 'الوصول يُفحص بعد اختيار الدالة، فالخاص المختار يعطي خطأ.',
      wrong: { 0: 'لا يتحول إلى آخر.', 2: 'لا يتجاهل.', 3: 'الوصول مرفوض.' } }
  ]
};
