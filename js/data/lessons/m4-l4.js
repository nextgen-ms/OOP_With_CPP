/* Module 04 — Lesson 04: Getters and Setters */
window.LESSONS['m4-l4'] = {
  ar: 'الـ Getters والـ Setters',
  meta: { min: 40, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'بعد أن أخفينا الحالة، يبقى سؤال عملي: كيف يقرأ الآخرون قيمة ما، وكيف يغيّرونها؟ الجواب التقليدي دوال تسمى <span class="en">getters</span> و<span class="en">setters</span>. هي أبسط جسر بين الداخل والخارج، وأكثر الأدوات إساءة استعمال أيضًا.' },
      { t: 'p', h: 'إن كتبت لكل حقل getter وsetter يقبل أي قيمة فقد صنعت <code>struct</code> مكشوفًا بحروف أكثر. وإن كتبتها بوعي فهي تحمي الحالة وتسمح بتطوير الصنف. هذا الدرس يعلّمك الفرق، ومتى تكتب الدالة ومتى تكتب عملية بدلها.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['كتابة getter صحيح: <code>const</code> وبنوع إرجاع مناسب.', 'كتابة setter يفرض قاعدة ويُبلغ بالفشل عند الحاجة.', 'تسمية الدوال بمعناها (<code>balance()</code>) لا بأسلوب <code>get</code> الحرفي فقط.', 'التمييز بين الخاصية المقروءة فقط والمشتقة والقابلة للتعديل.', 'فهم متى يكون الأفضل عملية (<code>deposit</code>) لا setter (<code>setBalance</code>).', 'تجنب تسريب الحالة عبر getters تُرجع مراجع غير ثابتة.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'التعريف' },
      { t: 'def', term: 'Getter / Accessor', h: 'دالة عضوة <code>const</code> تُرجع قيمة (أو عرضًا لها) من حالة الكائن دون تغييرها.' },
      { t: 'def', term: 'Setter / Mutator', h: 'دالة عضوة تغيّر جزءًا من الحالة، والأفضل أن تفرض قاعدة قبل التغيير.' },
      { t: 'h3', h: 'ثلاثة أنواع من الخصائص' },
      { t: 'ul', items: ['<strong>مقروءة فقط:</strong> getter بلا setter (مثل <code>id()</code> بعد الإنشاء).', '<strong>مشتقة:</strong> تُحسب ولا تُخزَّن (مثل <code>area()</code> من العرض والارتفاع).', '<strong>قابلة للتعديل:</strong> getter وsetter يفرض قاعدة (مثل <code>setSpeed</code> ضمن حد أقصى).'] },
      { t: 'callout', k: 'key', title: 'قاعدة الإبهام', h: 'لا تكتب setter حتى تعرف القاعدة التي سيفرضها أو سبب حاجة الخارج لتغيير هذا العضو. وإن كان الغرض عملية ذات معنى فاكتب العملية.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'البداية: getter وsetter بقاعدة' },
      { t: 'code', level: 'BASIC', title: 'getter وsetter ببساطة', code: String.raw`#include <iostream>
using namespace std;

class Speaker {
    int volume_ = 5;                         // allowed: 0..10
public:
    int volume() const { return volume_; }   // getter: const, no side effect
    void setVolume(int v) {                   // setter: enforces the rule
        if (v < 0) v = 0;
        if (v > 10) v = 10;
        volume_ = v;
    }
};

int main() {
    Speaker s;
    cout << s.volume() << " ";
    s.setVolume(8);   cout << s.volume() << " ";
    s.setVolume(99);  cout << s.volume() << " ";
    s.setVolume(-3);  cout << s.volume() << endl;
}`,
        output: '5 8 10 0',
        steps: ['<code>volume()</code> <code>const</code>: يمكن استدعاؤها على كائن ثابت ولا تغيّر شيئًا.', '<code>setVolume</code> تقصّ القيمة إلى المدى 0..10 قبل التخزين.', 'القيم المطبوعة: 5 ثم 8 ثم 10 ثم 0.'],
        why: 'الـ setter هنا ليس مجرد إسناد، بل نقطة تطبيق القاعدة.' },
      { t: 'h3', h: 'ماذا يفعل الـ setter عند الرفض؟' },
      { t: 'p', h: 'هناك ثلاثة خيارات، وكلٌّ له موضعه: <strong>التصحيح</strong> (قص القيمة كما فوق)، <strong>الرفض مع إشارة</strong> (إرجاع <code>bool</code>)، أو <strong>إلقاء استثناء</strong> (<code>throw</code>) عند خطأ لا يُتوقع. سنفصل الاستثناءات لاحقًا، والآن نركز على الأولين:' },
      { t: 'code', level: 'INTERMEDIATE', title: 'setter يُعلم بالرفض', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Profile {
    string name_ = "anon";
    int age_ = 0;
public:
    const string& name() const { return name_; }       // large value: const&
    int age() const { return age_; }                  // small value: by value

    bool setName(const string& n) {
        if (n.empty() || n.size() > 12) return false;
        name_ = n;
        return true;
    }
    bool setAge(int a) {
        if (a < 0 || a > 120) return false;
        age_ = a;
        return true;
    }
};

int main() {
    Profile p;
    cout << p.setName("Salma") << p.setName("") << p.setAge(31) << p.setAge(200) << endl;
    cout << p.name() << " " << p.age() << endl;
}`,
        output: '1010\nSalma 31',
        steps: ['الـ getter للنص يُرجع <code>const string&amp;</code> لتجنب النسخ، وللعدد بالقيمة.', 'كل setter يتحقق ويُرجع <code>true</code> عند القبول و<code>false</code> عند الرفض.', 'النتيجة <code>1010</code>: الاسم <code>Salma</code> والعمر 31 قُبلا (1)، والاسم الفارغ والعمر 200 رُفضا (0).', 'الحالة النهائية: <code>Salma</code> و<code>31</code>.'],
        why: 'المستدعي يعرف نتيجة محاولته ويستطيع التصرف، والحالة لا تُصاب بقيمة خاطئة.' },
      { t: 'h3', h: 'الخاصية المشتقة: لا تخزّن ما يمكن حسابه' },
      { t: 'code', level: 'INTERMEDIATE', title: 'getter يحسب ولا يخزّن', code: String.raw`#include <iostream>
using namespace std;

class Rect {
    double w_ = 1, h_ = 1;
public:
    void setSize(double w, double h) { if (w > 0 && h > 0) { w_ = w; h_ = h; } }
    double area() const { return w_ * h_; }           // derived: never goes stale
    double perimeter() const { return 2 * (w_ + h_); }
};

int main() {
    Rect r;
    r.setSize(4, 3);
    cout << r.area() << " " << r.perimeter() << endl;
    r.setSize(5, 2);
    cout << r.area() << " " << r.perimeter() << endl;
}`,
        output: '12 14\n10 14',
        steps: ['<code>area</code> و<code>perimeter</code> تُحسبان عند الطلب من العرض والارتفاع.', 'لا يوجد عضو <code>area_</code> يمكن أن يتخلف عن القيم الأساسية.', 'بعد التغيير إلى 5×2 تتحدث النتائج تلقائيًا: 12 و14 ثم 10 و14.'],
        why: 'تخزين المشتق يعني أن تتذكر تحديثه في كل دالة تغيّر الأساس، وهذا مصدر أخطاء كلاسيكي.' },
      { t: 'h3', h: 'متى تكون العملية أفضل من الـ setter؟' },
      { t: 'p', h: '<code>setBalance(x)</code> تعني «اجعل الرصيد كذا»، وهو يمنح المستدعي صلاحية كاملة ويطلب منه أن يقرر. بينما <code>deposit(x)</code> و<code>withdraw(x)</code> تعبّران عن <em>ما يحدث في العمل</em> وتحفظان القواعد (لا سحب أكثر من الرصيد). هذا المبدأ يُسمى «أخبر ولا تسأل» (<span class="en">Tell, don\'t ask</span>):' },
      { t: 'code', level: 'ADVANCED', title: 'setter مقابل عملية ذات معنى', code: String.raw`#include <iostream>
using namespace std;

// Version A: exposes state through get/set; the caller must remember the rules
class AccountA {
    double balance_ = 100;
public:
    double getBalance() const { return balance_; }
    void setBalance(double b) { balance_ = b; }
};

// Version B: exposes operations; the rule lives in one place
class AccountB {
    double balance_ = 100;
public:
    bool withdraw(double a) {
        if (a <= 0 || a > balance_) return false;
        balance_ -= a;
        return true;
    }
    double balance() const { return balance_; }
};

int main() {
    AccountA a;
    a.setBalance(a.getBalance() - 250);       // legal call, impossible state
    cout << a.getBalance() << " ";

    AccountB b;
    bool ok = b.withdraw(250);
    cout << ok << " " << b.balance() << endl;
}`,
        output: '-150 0 100',
        steps: ['في النسخة A يحسب المستدعي الرصيد الجديد بنفسه ثم يضبطه، فيصل إلى <code>-150</code>.', 'في النسخة B الدالة <code>withdraw</code> تملك القاعدة، فترفض السحب (<code>0</code>) والرصيد يبقى 100.', 'الناتج <code>-150 0 100</code>.'],
        why: 'الـ setter ينقل المسؤولية إلى الخارج، والعملية تُبقيها في الصنف.' },
      { t: 'callout', k: 'warn', title: 'هل setter لكل حقل جريمة؟', h: 'لا. لكن إن وجدت أن كل حقل له getter وsetter بلا قواعد، فالصنف على الأرجح <code>struct</code> متنكر. اسأل: ما <em>العمليات</em> التي يقوم بها هذا الكائن؟' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm4a-capsule', title: 'الواجهة هي التي تقرر ما يُقرأ وما يُغيَّر', cap: 'يمر كل تغيير عبر الدوال العامة. الأفضل أن تعبّر هذه الدوال عن عمليات لا عن مجرد إسناد حقول.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'p', h: 'موظف يبيّن الأنواع الثلاثة معًا: مقروء فقط (<code>name</code>)، قابل للتعديل بقاعدة (<code>setSalary</code>)، ومشتق (<code>annual</code>):' },
      { t: 'code', level: 'REAL-WORLD', title: 'موظف: ثلاثة أنواع من الخصائص', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Employee {
    const string name_;                 // read-only after construction
    double salary_;                     // 1000..20000
public:
    Employee(string name, double salary) : name_(std::move(name)), salary_(1000) { setSalary(salary); }

    const string& name() const { return name_; }
    double salary() const { return salary_; }
    bool setSalary(double s) {
        if (s < 1000 || s > 20000) return false;
        salary_ = s;
        return true;
    }
    double annual() const { return salary_ * 12; }
};

int main() {
    Employee e("Omar", 4500);
    cout << e.name() << " " << e.salary() << " " << e.annual() << endl;
    cout << boolalpha << e.setSalary(50) << " " << e.setSalary(6000) << " " << e.annual() << endl;
}`,
        output: 'Omar 4500 54000\nfalse true 72000',
        steps: ['الاسم <code>const</code> يُضبط مرة واحدة في قائمة التهيئة ولا يوجد setter له.', 'الـ constructor يمر على <code>setSalary</code> لنفس القاعدة، فلا تتكرر القاعدة في مكانين.', '<code>annual</code> مشتقة: 12 مرة الراتب.', 'التعديل إلى 50 يُرفض، وإلى 6000 يُقبل فيصير السنوي 72000.'],
        why: 'كل خاصية لها الدرجة المناسبة من الانكشاف: بعضها يُقرأ فقط وبعضها يُغيَّر بقاعدة وبعضها يُحسب.',
        notes: ['استدعاء دالة عضوة من الـ constructor أسلوب جيد لتوحيد القاعدة، لكن تأكد أن الأعضاء الأخرى مهيّأة بقيمة صالحة قبل ذلك.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'getter/setter مقابل عملية مباشرة', head: ['الجانب', 'getter وsetter عاديان', 'عملية ذات معنى'], rows: [
        ['الاسم', '<code>setBalance</code>', '<code>withdraw</code>'],
        ['من يطبّق القاعدة', 'المستدعي يحسب ويتذكر', 'الصنف نفسه'],
        ['فرصة الحالة المستحيلة', 'عالية', 'منخفضة'],
        ['تغيير التنفيذ', 'أصعب (المستعملون يعرفون الحقول)', 'أسهل'],
        ['متى مناسب', 'خصائص بسيطة بقاعدة مدى', 'أي سلوك تجاري له قواعد']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'cpu', t: 'أجهزة', h: 'مستوى الصوت والسطوع لهما setter يقصّ القيمة ضمن مدى الجهاز.' },
        { ic: 'bank', t: 'مال', h: 'تُستعمل عمليات (<code>deposit</code> و<code>transfer</code>) لا <code>setBalance</code>.' },
        { ic: 'user', t: 'ملف شخصي', h: 'الاسم الظاهر له setter بقواعد طول، والمعرّف للقراءة فقط.' },
        { ic: 'shapes', t: 'أشكال', h: 'المساحة والمحيط خصائص مشتقة تُحسب من الأبعاد.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class A {
    int x_;
public:
    int x() { return x_; }           // ✗ ليست const
};
const A a;
// a.x();   خطأ ترجمة`, why: 'الـ getter غير الثابت لا يُستدعى على كائن ثابت، وهو يوحي بأنه قد يغيّر الحالة.', right: String.raw`class A {
    int x_ = 0;
public:
    int x() const { return x_; }     // ✓
};`, avoid: 'اجعل كل دالة لا تغيّر الحالة <code>const</code>.' },
      { t: 'fix', wrong: String.raw`class A {
    vector<int> v_;
public:
    vector<int>& values() { return v_; }   // ✗ getter يسرّب`, why: 'المرجع غير الثابت يتيح تغيير الحالة دون قواعد.', right: String.raw`class A {
    vector<int> v_;
public:
    const vector<int>& values() const { return v_; }   // ✓`, avoid: 'أرجع <code>const&amp;</code> أو قيمة.' },
      { t: 'fix', wrong: String.raw`class A {
    int x_;
public:
    void setX(int v) { x_ = v; }     // ✗ بلا قاعدة`, why: 'الـ setter الذي يقبل كل شيء لا يضيف حماية، فهو عضو عام بتكلفة أكبر.', right: String.raw`class A {
    int x_ = 0;
public:
    bool setX(int v) { if (v < 0) return false; x_ = v; return true; }   // ✓`, avoid: 'لا تكتب setter ما لم يفرض قاعدة أو يؤدي عملًا إضافيًا (تحديث حالة مرتبطة).' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['اجعل كل getter <code>const</code>، وأرجع الأنواع الصغيرة بالقيمة والكبيرة بـ <code>const&amp;</code>.', 'سمِّ الدوال بمعناها (<code>balance()</code> و<code>isEmpty()</code>)، وتجنب أن تكرر اسم الحقل بحرفه إن لم يخدم المعنى.', 'اكتب setter فقط حين توجد قاعدة أو حاجة حقيقية للتغيير من الخارج.', 'فضّل عمليات تعبر عن العمل (<code>deposit</code>، <code>cancel</code>) على <code>setStatus</code>.', 'اجعل الـ constructor يمر على نفس قواعد الـ setter حتى لا تتكرر.', 'لا تخزّن ما يمكن اشتقاقه إلا لسبب أداء مُثبت.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الـ getter <code>const</code> يقرأ دون تغيير، والـ setter يغيّر مع فرض قاعدة.', 'للخصائص ثلاثة أنواع: مقروءة فقط ومشتقة وقابلة للتعديل.', 'الـ setter عند الرفض يصحّح أو يُرجع <code>bool</code> (أو يستثني).', 'العملية ذات المعنى (<code>withdraw</code>) أفضل من <code>setBalance</code> لأنها تبقي القاعدة في الصنف.', 'getter يُرجع مرجعًا غير ثابت يهدم التغليف.', 'لا setter بلا قاعدة.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الآن نتعمق في أهم وظيفة للـ setters: <span class="en">Validation Through Setters</span>. كيف نختار بين التصحيح والرفض والاستثناء؟ وكيف نبني قواعد تحقق نظيفة تُعاد استعمالها؟' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>class Light</code> بعضو <code>level_</code> وgetter <code>level()</code> وsetter <code>setLevel(int)</code> يقبل 0..100 فقط ويُرجع <code>bool</code>. اطبع النتيجة بعد <code>setLevel(50)</code> و<code>setLevel(120)</code> ثم المستوى.',
      hint: 'أرجع <code>false</code> بلا تغيير عند القيمة الخارجة عن المدى.',
      solution: { h: 'الناتج <code>1 0 50</code>.', code: String.raw`#include <iostream>
using namespace std;

class Light {
    int level_ = 0;
public:
    int level() const { return level_; }
    bool setLevel(int v) {
        if (v < 0 || v > 100) return false;
        level_ = v;
        return true;
    }
};

int main() {
    Light l;
    bool a = l.setLevel(50);
    bool b = l.setLevel(120);
    cout << a << " " << b << " " << l.level() << endl;
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'أضف إلى <code>Rect</code> خاصية مشتقة <code>isSquare() const</code>. اختبرها بعد <code>setSize(4,4)</code> ثم <code>setSize(4,5)</code>.',
      hint: 'قارن العرض بالارتفاع.',
      solution: { h: 'الناتج <code>true false</code>.', code: String.raw`#include <iostream>
using namespace std;

class Rect {
    double w_ = 1, h_ = 1;
public:
    void setSize(double w, double h) { if (w > 0 && h > 0) { w_ = w; h_ = h; } }
    bool isSquare() const { return w_ == h_; }
};

int main() {
    Rect r;
    r.setSize(4, 4);
    cout << boolalpha << r.isSquare() << " ";
    r.setSize(4, 5);
    cout << r.isSquare() << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'حوّل <code>setStock(int)</code> إلى عمليتين <code>receive(int)</code> و<code>ship(int)</code> في صنف <code>Item</code> تبدأ كميته بـ 10. <code>ship</code> ترفض إن زادت على المتاح. اطبع نتائج <code>receive(5)</code> و<code>ship(20)</code> و<code>ship(7)</code> والكمية.',
      hint: 'الاستقبال يقبل الموجب فقط، والشحن لا يتجاوز المتاح.',
      solution: { h: 'الناتج <code>1 0 1 8</code>.', code: String.raw`#include <iostream>
using namespace std;

class Item {
    int qty_ = 10;
public:
    bool receive(int n) { if (n <= 0) return false; qty_ += n; return true; }
    bool ship(int n) { if (n <= 0 || n > qty_) return false; qty_ -= n; return true; }
    int qty() const { return qty_; }
};

int main() {
    Item it;
    bool a = it.receive(5), b = it.ship(20), c = it.ship(7);
    cout << a << " " << b << " " << c << " " << it.qty() << endl;
}` } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الصفة التي يجب أن تتوفر في كل getter؟',
      options: ['<code>static</code>', '<code>const</code>', '<code>virtual</code>', '<code>inline</code> فقط'], answer: 1,
      explain: 'الـ getter لا يغيّر الحالة فيُعلَن <code>const</code>.',
      wrong: { 0: 'static لا يصل إلى الحالة.', 2: 'غير لازم.', 3: 'لا علاقة له بالتغيير.' } },
    { type: 'mcq', q: 'ما أفضل بديل لـ <code>setBalance(double)</code> في حساب بنكي؟',
      options: ['حذف الرصيد', 'عمليات <code>deposit</code> و<code>withdraw</code> تفرض القواعد', 'جعل الرصيد عامًا', 'إرجاع الرصيد بمرجع'], answer: 1,
      explain: 'العمليات ذات المعنى تُبقي القواعد داخل الصنف.',
      wrong: { 0: 'لا يحل الحاجة.', 2: 'يزيد المشكلة.', 3: 'يسرّب الحالة.' } },
    { type: 'tf', q: 'setter يقبل أي قيمة يعطي الصنف حماية كاملة.', answer: false,
      explain: 'هو يعادل عضوًا عامًا؛ الحماية في القاعدة.' },
    { type: 'tf', q: 'تخزين <code>area_</code> بجانب العرض والارتفاع قد يؤدي إلى قيم متخلفة إن نُسي تحديثها.', answer: true,
      explain: 'المشتق يُحسب عند الطلب فلا يتخلف.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
class V {
    int v_ = 5;
public:
    bool set(int x) { if (x < 0 || x > 10) return false; v_ = x; return true; }
    int get() const { return v_; }
};
int main() {
    V a;
    a.set(8);
    a.set(11);
    a.set(-1);
    cout << a.get() << endl;
}`,
      options: ['8', '11', '5', '-1'], answer: 0,
      explain: 'القيمتان 11 و-1 مرفوضتان، فتبقى 8.',
      wrong: { 1: '11 خارج المدى.', 2: 'القيمة 8 قُبلت.', 3: 'مرفوضة.' } },
    { type: 'error', q: 'لماذا يفشل <code>cc.x()</code> على كائن ثابت؟', code: String.raw`class A {
    int x_ = 3;
public:
    int x() { return x_; }
};
int main() {
    const A cc;
    int v = cc.x();
}`,
      options: ['لأن <code>x_</code> خاص', 'لأن <code>x()</code> ليست <code>const</code> فلا تُستدعى على كائن ثابت', 'لأن A بلا constructor', 'لأن النوع int'], answer: 1,
      explain: 'الدالة غير الثابتة لا تُستدعى على كائن ثابت.',
      wrong: { 0: 'الدالة عضو فتصل إليه.', 2: 'يوجد افتراضي.', 3: 'النوع سليم.' } },
    { type: 'complete', q: 'أكمل توقيع getter صحيح.', code: 'class A {\n    int n_ = 0;\npublic:\n    int n() ________ { return n_; }\n};', accepted: ['const'],
      explain: '<code>const</code> بعد قائمة المعاملات تجعل الدالة لا تغيّر الحالة.' },
    { type: 'analysis', q: 'أي مما يلي خاصية مشتقة؟',
      options: ['<code>setWidth</code>', '<code>area()</code> تحسب العرض × الارتفاع', '<code>id()</code> المخزَّن', '<code>setName</code>'], answer: 1,
      explain: 'المشتقة تُحسب من حالة أساسية ولا تُخزَّن.',
      wrong: { 0: 'setter.', 2: 'قيمة مخزنة.', 3: 'setter.' } },
    { type: 'thinking', q: 'لماذا يمرر الـ constructor القيمة عبر <code>setSalary</code>؟',
      options: ['لإبطاء البرنامج', 'لتوحيد قاعدة التحقق في مكان واحد', 'لأن C++ تفرض ذلك', 'لتخزين نسختين'], answer: 1,
      explain: 'التوحيد يمنع تكرار القاعدة وتناقضها.',
      wrong: { 0: 'ليس الهدف.', 2: 'غير مفروض.', 3: 'لا نسختين.' } }
  ]
};
