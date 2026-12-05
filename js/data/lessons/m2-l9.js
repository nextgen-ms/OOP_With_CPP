/* Module 02 — Lesson 09: Protected Access Modifier */
window.LESSONS['m2-l9'] = {
  ar: 'محدد الوصول protected',
  meta: { min: 26, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'عرفنا <code>public</code> (للجميع) و<code>private</code> (للـ class فقط). يبقى المحدد الثالث <code>protected</code>، وهو يقع في المنتصف: <strong>أخفِ العضو عن العالم الخارجي، لكن اسمح للـ classes المشتقة منه برؤيته</strong>.' },
      { t: 'p', h: 'هذا المحدد لا معنى حقيقيًا له بدون <span class="en">Inheritance</span>، لذلك سنأخذ هنا «نظرة سريعة» على الوراثة بالقدر الذي يكفي لفهمه، ونؤجل تفاصيلها الكاملة للوحدة السادسة. والأهم في هذا الدرس سؤال تصميمي: <strong>متى يكون <code>protected</code> قرارًا جيدًا، ولماذا يُعدّ في الغالب خيارًا يجب التفكير فيه مرتين؟</strong>' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'شرح من يستطيع الوصول إلى عضو <code>protected</code> ومن لا يستطيع.',
        'قراءة صيغة الوراثة <code>class B : public A</code> بالقدر اللازم لفهم <code>protected</code>.',
        'التمييز بين <code>protected</code> data وبين <code>protected</code> member functions.',
        'فهم القاعدة الدقيقة: الوصول إلى <code>protected</code> يكون عبر كائنات من النوع المشتق فقط.',
        'تقييم متى يفضَّل <code>private</code> مع دوال <code>protected</code> بدل كشف البيانات نفسها.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'def', term: 'protected', h: 'عضو يصل إليه <strong>الـ class نفسه</strong> و<strong>الـ classes المشتقة منه</strong> (وكذلك الـ friends)، ولا يصل إليه الكود الخارجي.' },
      { t: 'h3', h: 'نظرة سريعة على الوراثة' },
      { t: 'p', h: 'في <code>class SavingsAccount : public Account</code> نقول إن <code>SavingsAccount</code> <strong>يرث</strong> من <code>Account</code>. يسمى <code>Account</code> الـ <span class="en">base class</span>، ويسمى <code>SavingsAccount</code> الـ <span class="en">derived class</span>. كائن <code>SavingsAccount</code> يحتوي كل ما في <code>Account</code> ويضيف إليه.' },
      { t: 'callout', k: 'info', title: 'ما الذي نؤجله؟', h: 'ترتيب استدعاء الـ constructors، ونوع الوراثة (<code>public</code>/<code>protected</code>/<code>private</code>)، والـ overriding. كلها في الوحدة السادسة. هنا نحتاج فقط أن الـ derived class «ترى» أعضاء الـ base بحسب محدد الوصول.' },
      { t: 'h3', h: 'الأقسام الثلاثة من منظور الـ derived' },
      { t: 'ul', items: [
        '<code>public</code> في الـ base: متاح للـ derived وللجميع.',
        '<code>protected</code> في الـ base: متاح للـ derived، ممنوع على الخارج.',
        '<code>private</code> في الـ base: غير متاح حتى للـ derived (يظل موجودًا في الكائن لكن لا يصل إليه الـ derived مباشرة).'
      ]}
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'لماذا نحتاج مستوى وسطًا؟' },
      { t: 'p', h: 'تخيل class اسمه <code>Account</code> وأنشأت منه <code>SavingsAccount</code> الذي يضيف فوائد على الرصيد. الـ derived يحتاج الوصول إلى <code>balance</code>، لكنك لا تريد أن يعدّله أي كود خارجي. <code>private</code> أشد من اللازم (يمنع الـ derived)، و<code>public</code> أضعف من اللازم (يفتح للجميع). <code>protected</code> هو الحل الظاهر.' },
      { t: 'h3', h: 'المشكلة: protected data يكسر الـ encapsulation' },
      { t: 'p', h: 'الحماية تعني أن الـ class يضمن <span class="en">invariants</span> حالته (مثل «الرصيد لا يكون سالبًا»). عندما تجعل البيانات <code>protected</code> فأنت تسلّم هذا الضمان إلى <strong>كل class سيشتق منه الآن أو مستقبلًا</strong>، وقد يكتبه شخص آخر لا تعرفه. أي derived يستطيع كتابة <code>balance = -500</code> فينكسر الـ invariant دون أن يعلم الـ base.' },
      { t: 'callout', k: 'warn', title: 'توصية مشهورة', h: 'تنصح <span class="en">C++ Core Guidelines</span> (القاعدة C.133) بتجنب <code>protected</code> data. الحل الأفضل غالبًا: البيانات <code>private</code>، وتقديم دوال <code>protected</code> محكمة تتحقق من الصحة.' },
      { t: 'h3', h: 'protected member functions: الاستخدام الأسلم' },
      { t: 'p', h: 'دالة <code>protected</code> هي «أداة مساعدة للمشتقات»: تقدم سلوكًا مشتركًا لا تريد أن تعرضه للخارج. مثل دالة تنسيق أو تحقق أو تسجيل. هنا يكون <code>protected</code> أكثر أمانًا لأن الدالة نفسها تضمن شروطها.' },
      { t: 'h3', h: 'القاعدة الدقيقة للوصول' },
      { t: 'p', h: 'الـ derived class يصل إلى عضو <code>protected</code> في الـ base <strong>عبر كائن من نوعه هو (أو من نوع مشتق منه)</strong>. لا يستطيع الوصول إليه عبر كائن أو مرجع من نوع <code>Base</code> نفسه. السبب: لو سُمح بذلك لاستطاع <code>Derived1</code> العبث بأعضاء <code>protected</code> في كائنات <code>Derived2</code> المشتقة من نفس الـ base، فيُكسر الحاجز بين الأشقاء.' },
      { t: 'h3', h: 'أسئلة تصميمية قبل استخدام protected' },
      { t: 'ul', items: [
        'هل فعلًا سيرث من هذا الـ class أحد؟ إن لم يكن فلا حاجة لـ <code>protected</code>.',
        'هل يكفي أن أعطي الـ derived دالة <code>protected</code> بدل البيانات؟',
        'هل أستطيع تفادي الوراثة أصلًا واستعمال <span class="en">Composition</span>؟ (سنقارن بينهما في الوحدة السادسة).'
      ]}
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm2c-protected-flow', title: 'من يصل إلى ماذا؟', cap: 'الـ derived class يصل إلى protected ولا يصل إلى private، والكود الخارجي لا يصل إلا إلى public.' },
      { t: 'diagram', id: 'uml-notation', title: 'رمز protected في UML', cap: 'يُرمز لـ protected بعلامة # قبل اسم العضو.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'الـ derived يصل إلى protected', code: String.raw`#include <iostream>
using namespace std;

class Account {
protected:
    double balance = 0;                  // مرئي للـ derived فقط
public:
    void deposit(double a) { if (a > 0) balance += a; }
};

class SavingsAccount : public Account {
public:
    void addInterest(double rate) {
        balance += balance * rate;       // ✓ مسموح: balance محمي وليس خاصًا
    }
    double get() const { return balance; }
};

int main() {
    SavingsAccount s;
    s.deposit(1000);
    s.addInterest(0.05);
    cout << s.get() << endl;
    // cout << s.balance;                // ✗ ERROR: balance is protected
}`,
        output: '1050',
        steps: ['<code>balance</code> في القسم <code>protected</code> داخل <code>Account</code>.', '<code>SavingsAccount</code> ترث <code>Account</code> فتستطيع قراءة <code>balance</code> وتعديله داخل دواله.', 'الإيداع يتم عبر <code>deposit</code> الموروثة (public) فيصبح الرصيد 1000، ثم تضيف الفائدة 5% فيصير 1050.', 'السطر الأخير (المعلّق) يوضح أن الكود الخارجي لا يصل إليه.'],
        why: 'الـ derived يحتاج الوصول إلى الحالة ليمدّ سلوك الـ base، بينما يظل العالم الخارجي محجوبًا عنها.',
        notes: ['لاحظ أن <code>SavingsAccount</code> لم يعرّف <code>deposit</code>؛ ورثه كما هو.', 'هذا المثال يعتمد على الوراثة العامة (<code>public</code>)، وهي الأشهر.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'دالة protected كأداة مساعدة', code: String.raw`#include <iostream>
#include <string>
#include <utility>
using namespace std;

class Shape {
    string name_;
protected:
    explicit Shape(string n) : name_(std::move(n)) {}   // لا يُنشأ Shape مباشرة
    void printHeader() const { cout << "== " << name_ << " ==" << endl; }
};

class Circle : public Shape {
    double r_;
public:
    explicit Circle(double r) : Shape("Circle"), r_(r) {}
    void describe() const {
        printHeader();                                   // ✓ أداة مشتركة من الـ base
        cout << "area = " << 3.14159 * r_ * r_ << endl;
    }
};

int main() {
    Circle c(2);
    c.describe();
    // Shape s("x");                                      // ✗ ERROR: constructor is protected
    // c.printHeader();                                   // ✗ ERROR: printHeader is protected
}`,
        output: '== Circle ==\narea = 12.5664',
        steps: ['<code>name_</code> خاص تمامًا: لا يصل إليه حتى <code>Circle</code>.', 'الـ constructor محمي، فلا يمكن إنشاء <code>Shape</code> إلا من داخل class مشتق، وبذلك يصبح <code>Shape</code> «أساسًا» فقط.', '<code>printHeader</code> محمية: أداة يستخدمها المشتقون ولا تظهر في واجهة الكائن للخارج.', '<code>Circle("Circle")</code> يمرر الاسم للـ base عبر قائمة التهيئة.'],
        why: 'أبقينا البيانات private، وأعطينا المشتقات «عمليات» لا «بيانات»، فبقي الـ base هو المتحكم في حالته.',
        notes: ['تهيئة الـ base من الـ derived بهذه الصيغة موضوع الوحدة السادسة.', 'الـ constructor المحمي أسلوب شائع لمنع إنشاء كائنات من class مخصص للوراثة فقط.'] },
      { t: 'code', level: 'ADVANCED', title: 'القاعدة الدقيقة: الوصول عبر النوع المشتق فقط', code: String.raw`#include <iostream>
using namespace std;

class Base {
protected:
    int x = 5;
};

class Derived : public Base {
public:
    void ok(Derived& d) {
        cout << d.x << endl;             // ✓ عبر كائن من النوع Derived
        cout << x << endl;               // ✓ عبر this
    }
    // void bad(Base& b) { cout << b.x; }   // ✗ ERROR: cannot access protected member through Base
};

int main() {
    Derived a;
    a.ok(a);
}`,
        output: '5\n5',
        steps: ['داخل <code>Derived</code> يمكن الوصول إلى <code>x</code> عبر <code>this</code> أو عبر أي كائن من نوع <code>Derived</code>.', 'الدالة المعلّقة <code>bad</code> تحاول الوصول إليه عبر <code>Base&amp;</code> فيرفضها المترجم.', 'لو كانت مسموحة لاستطاع <code>Derived</code> تعديل كائن <code>Base</code> لا علاقة له به، بل وكائنات مشتقة من أشقاء <code>Derived</code>.'],
        why: 'هذه القاعدة تحمي الأشقاء من بعضهم: كل derived يتحكم فقط في الأجزاء المحمية لكائناته هو.',
        notes: ['الرسالة الشائعة من GCC: <code>\'int Base::x\' is protected within this context</code>.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'تصميم أفضل: بيانات private ودالة protected', code: String.raw`#include <iostream>
#include <string>
#include <utility>
using namespace std;

class Employee {
    string name_;
    double base_;                         // private: لا يعدّله أحد خارج Employee
protected:
    double base() const { return base_; } // قراءة فقط للمشتقات
public:
    Employee(string n, double b) : name_(std::move(n)), base_(b) {}
    const string& name() const { return name_; }
};

class Manager : public Employee {
    double bonus_;
public:
    Manager(string n, double b, double bonus)
        : Employee(std::move(n), b), bonus_(bonus) {}
    double total() const { return base() + bonus_; }
};

int main() {
    Manager m("Ali", 5000, 2000);
    cout << m.name() << ": " << m.total() << endl;
}`,
        output: 'Ali: 7000',
        steps: ['<code>base_</code> خاص، فيستحيل أن يغيّره المشتق عن طريق الخطأ.', '<code>base()</code> دالة محمية للقراءة فقط: تعطي المشتق ما يحتاجه (الراتب الأساسي) دون صلاحية تعديله.', '<code>Manager::total()</code> يجمع الراتب الأساسي والمكافأة.', 'لو أراد <code>Employee</code> لاحقًا تخزين الراتب بطريقة مختلفة (مثلًا بالسنت) فيكفي تعديل <code>base()</code> فقط.'],
        why: 'نعطي المشتقات «واجهة محمية» بدل كشف التفاصيل، فتبقى حرية تغيير التنفيذ الداخلي في الـ base.',
        notes: ['هذا هو النمط الذي توصي به الإرشادات: بيانات private + دوال protected عند الحاجة.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'protected data مقابل protected function', head: ['', 'protected data', 'protected function'], rows: [
        ['من يعدّل الحالة؟', 'أي derived بلا قيود', 'الدالة نفسها بشروطها'],
        ['حماية الـ invariants', 'ضعيفة', 'قوية (تتحقق قبل التعديل)'],
        ['مرونة تغيير التنفيذ', 'صعبة: كل المشتقات تعتمد على التمثيل الداخلي', 'سهلة: يتغير داخل الدالة فقط'],
        ['التوصية', 'تجنّبه غالبًا', 'مناسب لمشاركة سلوك مع المشتقات']
      ]},
      { t: 'table', cap: 'protected مقابل private', head: ['', 'private', 'protected'], rows: [
        ['الـ class نفسه', '✓', '✓'],
        ['الـ derived class', '✗', '✓ (عبر النوع المشتق)'],
        ['الكود الخارجي', '✗', '✗'],
        ['متى؟', 'الافتراضي لكل التفاصيل الداخلية', 'عند تصميم class مقصود به أن يُورَّث']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'cpu', t: 'عناصر الواجهة الرسومية', h: 'class أساسي <code>Widget</code> يوفر دالة محمية <code>repaint()</code> تستخدمها الأزرار والقوائم المشتقة ولا يستدعيها الكود الخارجي.' },
        { ic: 'building', t: 'إطار عمل (framework)', h: 'تقدم المكتبة class أساسيًا بدوال محمية (hooks)، ويرثه المستخدم ليخصص السلوك دون أن يصل إلى تفاصيل المكتبة الداخلية.' },
        { ic: 'bank', t: 'حسابات بنكية', h: 'حساب عام بدالة محمية <code>applyFee()</code> يستعملها الحساب الجاري والتوفير كل بطريقته.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Account {
protected:
    double balance = 0;
};

int main() {
    Account a;
    a.balance = 100;          // ✗ ERROR: balance is protected
}`, why: 'ظن شائع أن <code>protected</code> تعني «مفتوح تقريبًا». في الحقيقة الكود الخارجي ممنوع منه تمامًا كما في <code>private</code>؛ الفرق فقط أن الـ derived classes تراه.', right: String.raw`class Account {
    double balance = 0;
public:
    void deposit(double a) { if (a > 0) balance += a; }
    double getBalance() const { return balance; }
};

int main() {
    Account a;
    a.deposit(100);           // ✓ عبر الواجهة العامة
}`, avoid: 'الكود الخارجي يتعامل دائمًا مع الواجهة <code>public</code>. استخدم <code>protected</code> فقط من أجل المشتقات.' },
      { t: 'fix', wrong: String.raw`class Account {
protected:
    double balance = 0;
};

class Hacker : public Account {
public:
    void steal() { balance = -999999; }   // يكسر شرط "الرصيد لا يكون سالبًا"
};`, why: 'كشف <code>balance</code> للمشتقات يعني أن أي class مشتق يستطيع تدمير الـ invariant دون علم الـ base.', right: String.raw`class Account {
    double balance = 0;
protected:
    bool withdrawChecked(double a) {          // تحقق مركزي
        if (a <= 0 || a > balance) return false;
        balance -= a;
        return true;
    }
public:
    void deposit(double a) { if (a > 0) balance += a; }
    double getBalance() const { return balance; }
};`, avoid: 'اجعل البيانات <code>private</code> وقدّم للمشتقات دوالًا <code>protected</code> تفرض القواعد.' },
      { t: 'fix', wrong: String.raw`class Base { protected: int x = 0; };
class Derived : public Base {
public:
    void f(Base& b) { b.x = 1; }     // ✗ ERROR: protected through Base&
};`, why: 'الوصول إلى <code>protected</code> مسموح عبر كائنات <code>Derived</code> فقط، وليس عبر مرجع أو مؤشر من النوع <code>Base</code>.', right: String.raw`class Base { protected: int x = 0; };
class Derived : public Base {
public:
    void f(Derived& d) { d.x = 1; }  // ✓
};`, avoid: 'إن احتجت التعامل مع <code>Base&amp;</code> فأضف دالة <code>public</code> أو <code>protected static</code> في الـ base تقوم بالعمل.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'ابدأ بـ <code>private</code> لكل شيء، وافتح بقدر الحاجة فقط.',
        'لا تجعل <em>بيانات</em> <code>protected</code> إلا لسبب قوي؛ فضّل دوال <code>protected</code>.',
        'إن لم يكن الـ class مصممًا للوراثة فلا حاجة لأي عضو <code>protected</code>.',
        'استخدم constructor <code>protected</code> لمنع إنشاء classes أساسية مجردة المعنى.',
        'وثّق ما يُتوقع من المشتقات فعله بالأعضاء المحمية.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        '<code>protected</code> = مرئي للـ class والـ derived classes، مخفي عن الكود الخارجي.',
        'الـ derived تصل إلى <code>protected</code> عبر كائنات من نوعها فقط.',
        'كشف البيانات للمشتقات يضعف الـ encapsulation؛ فضّل بيانات private ودوال protected.',
        'الرمز في UML هو <code>#</code>.',
        'تفاصيل الوراثة (constructors، أنواع الوراثة، overriding) في الوحدة السادسة.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>class Vehicle</code> بعضو <code>protected</code> اسمه <code>speed</code> ودالة عامة <code>getSpeed()</code>. ثم <code>class Car : public Vehicle</code> بدالة <code>accelerate()</code> تزيد <code>speed</code> بمقدار 10. أنشئ <code>Car</code> وسرّعها مرتين واطبع السرعة.',
      hint: 'الـ derived يستطيع تعديل <code>speed</code> مباشرة داخل <code>accelerate()</code>.',
      solution: { h: 'الناتج 20. لاحظ أن <code>main</code> لا تصل إلى <code>speed</code> مباشرة بل عبر <code>getSpeed()</code>.', code: String.raw`#include <iostream>
using namespace std;

class Vehicle {
protected:
    int speed = 0;
public:
    int getSpeed() const { return speed; }
};

class Car : public Vehicle {
public:
    void accelerate() { speed += 10; }
};

int main() {
    Car c;
    c.accelerate();
    c.accelerate();
    cout << c.getSpeed() << endl;   // 20
}` } },
    { type: 'practical', level: 'متوسط', q: 'أعد تصميم <code>Vehicle</code> بحيث تكون <code>speed</code> <code>private</code>، وتقدّم دالة <code>protected</code> اسمها <code>changeSpeed(int delta)</code> ترفض أي تغيير يجعل السرعة سالبة (وتعيد <code>false</code>). استخدمها في <code>Car::brake()</code>.',
      hint: 'احسب <code>speed + delta</code> أولًا وتحقق أنه غير سالب قبل التعيين.',
      solution: { h: 'الآن لا يستطيع أي derived كسر شرط «السرعة غير سالبة».', code: String.raw`class Vehicle {
    int speed = 0;
protected:
    bool changeSpeed(int delta) {
        if (speed + delta < 0) return false;
        speed += delta;
        return true;
    }
public:
    int getSpeed() const { return speed; }
};

class Car : public Vehicle {
public:
    void accelerate() { changeSpeed(10); }
    bool brake()      { return changeSpeed(-10); }
};` } },
    { type: 'thinking', level: 'متقدم', q: 'أضاف زميلك <code>protected: vector&lt;int&gt; items;</code> في class أساسي، وكتب ثلاثة فرق derived classes تعتمد مباشرة على <code>items</code>. بعد شهر تريد تغييره إلى <code>std::list</code>. ما المشكلة، وكيف كنت ستصمم الـ class لتجنبها؟',
      hint: 'فكّر في عدد الأماكن التي تعتمد على التمثيل الداخلي.',
      solution: { h: 'كل derived يعتمد على أن <code>items</code> هي <code>vector</code> (مثل الوصول بالفهرس)، فتغييرها يكسر الفرق الثلاثة. التصميم الأفضل: <code>items</code> private، ودوال <code>protected</code> أو <code>public</code> مثل <code>add()</code> و<code>size()</code> و<code>at(i)</code>. حينها يتغير التمثيل داخل الـ base فقط.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'من يستطيع الوصول إلى عضو <code>protected</code> في class؟', options: ['الجميع', 'الـ class نفسه والـ classes المشتقة منه', 'الـ class نفسه فقط', 'الكود في ملف main فقط'], answer: 1,
      explain: 'protected يفتح العضو للـ class وللمشتقات، ويغلقه عن الكود الخارجي.',
      wrong: { 0: 'هذا public.', 2: 'هذا private.', 3: 'main كود خارجي لا يصل إلى protected.' } },
    { type: 'mcq', q: 'لماذا يُنصح عادة بتجنب <code>protected</code> data members؟', options: ['لأنها تبطئ البرنامج', 'لأنها تسمح لأي class مشتق بكسر الـ invariants وتربطه بالتمثيل الداخلي', 'لأنها غير مدعومة في C++ الحديثة', 'لأنها تمنع الوراثة'], answer: 1,
      explain: 'الـ derived يصبح مسؤولًا عن صحة الحالة وبدون ضمان من الـ base، ويصعب تغيير التمثيل الداخلي لاحقًا.',
      wrong: { 0: 'لا علاقة له بالأداء.', 2: 'مدعومة تمامًا.', 3: 'بل تتيح الوصول للمشتقات.' } },
    { type: 'tf', q: 'يمكن لدالة <code>main</code> قراءة عضو <code>protected</code> من كائن عبر النقطة (مثل <code>obj.x</code>).', answer: false,
      explain: 'الكود الخارجي لا يصل إلا إلى public، وبالتالي تُرفض المحاولة وقت الترجمة.' },
    { type: 'tf', q: 'دالة <code>protected</code> في الـ base مناسبة لتقديم سلوك مساعد مشترك للـ classes المشتقة.', answer: true,
      explain: 'هذا من أفضل استخدامات protected: واجهة موجهة للمشتقات لا تظهر للمستخدم الخارجي.' },
    { type: 'predict', q: 'ما ناتج البرنامج التالي؟', code: String.raw`class A {
protected:
    int v = 1;
public:
    int get() const { return v; }
};

class B : public A {
public:
    void inc() { v += 2; }
};

int main() {
    B b;
    b.inc();
    b.inc();
    cout << b.get();
}`, options: ['3', '5', '4', 'خطأ ترجمة'], answer: 1,
      explain: 'القيمة الابتدائية 1، ثم زيادتان بمقدار 2 فتصبح 5. الوصول إلى v من B مسموح لأنه protected.',
      wrong: { 0: 'هذا بعد زيادة واحدة فقط.', 2: 'لا يوافق حسابًا صحيحًا للزيادات.', 3: 'الكود سليم: B ترث A وتصل إلى protected.' } },
    { type: 'error', q: 'لماذا لا يُترجم هذا الكود؟', code: String.raw`class Base { protected: int x = 0; };
class Derived : public Base {
public:
    void f(Base& b) { b.x = 1; }
};`, options: ['لا خطأ لأن Derived ترث من Base', 'لا يمكن الوصول إلى عضو protected عبر مرجع من النوع Base، فقط عبر Derived', 'لأن x غير مهيأة', 'لأن f يجب أن تكون const'], answer: 1,
      explain: 'القاعدة: الوصول إلى protected يتم عبر كائنات من النوع المشتق نفسه أو ما يشتق منه، وليس عبر Base.',
      wrong: { 0: 'الوراثة وحدها لا تكفي بسبب هذه القاعدة الدقيقة.', 2: 'x مهيأة بقيمة 0.', 3: 'const لا علاقة لها بالخطأ.' } },
    { type: 'complete', q: 'أكمل ليكون <code>v</code> ظاهرًا للـ derived classes ومخفيًا عن الكود الخارجي:', code: String.raw`class A {
____:
    int v = 0;
};
class B : public A {
public:
    void f() { v = 1; }
};`, accepted: ['protected', 'protected:'], explain: 'القسم <code>protected</code> يمنح المشتقات الوصول دون فتحه للخارج.' },
    { type: 'analysis', q: 'ما ميزة هذا التصميم مقارنةً بجعل <code>base_</code> نفسها protected؟', code: String.raw`class Employee {
    double base_;
protected:
    double base() const { return base_; }
public:
    explicit Employee(double b) : base_(b) {}
};`, options: ['يسمح للمشتقات بتعديل base_ بحرية', 'يمنح المشتقات قراءة محكومة ويترك للـ Employee حرية تغيير تمثيل base_ لاحقًا', 'يمنع الوراثة تمامًا', 'يجعل الدالة base() متاحة للجميع'], answer: 1,
      explain: 'الواجهة المحمية تفصل المشتقات عن التمثيل الداخلي، فيمكن تغييره دون كسرها.',
      wrong: { 0: 'العكس: المشتقات لا تعدّل base_ لأنه private.', 2: 'الوراثة تبقى ممكنة.', 3: 'الدالة protected وليست public.' } },
    { type: 'thinking', q: 'تصمم class <code>Vehicle</code> بمتغير <code>fuel</code> يجب ألا يصير سالبًا، وستشتق منه <code>Car</code> و<code>Truck</code> اللذان يحتاجان تعديل الوقود. أنسب تصميم؟', options: ['fuel بوصفه public', 'fuel بوصفه protected وكل derived يتحقق بنفسه', 'fuel بوصفه private مع دالة protected تتحقق من الشرط ثم تعدّله', 'fuel كمتغير عام خارج الـ class'], answer: 2,
      explain: 'الدالة المحمية تفرض الـ invariant في مكان واحد وتحمي الحالة من أخطاء المشتقات.',
      wrong: { 0: 'يفتح الحالة للجميع.', 1: 'يكرر التحقق في كل derived ويسمح بأخطاء.', 3: 'متغير عام: أسوأ خيار تصميمًا.' } }
  ]
};
