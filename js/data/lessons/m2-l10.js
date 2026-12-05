/* Module 02 — Lesson 10: Access Modifiers Comparison */
window.LESSONS['m2-l10'] = {
  ar: 'مقارنة المعدِّلات: public و private و protected',
  meta: { min: 30, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'درسنا المعدِّلات الثلاثة كلًّا على حدة: <code>public</code> للواجهة، <code>private</code> للحماية، و<code>protected</code> للوراثة. الآن نضعها <strong>جنبًا إلى جنب</strong> لنجيب عن السؤال الذي يطرحه كل مبرمج عند كتابة عضو جديد: <em>أي معدِّل أختار؟</em>' },
      { t: 'p', h: 'سنبني <strong>مصفوفة وصول</strong> كاملة (من يصل إلى ماذا: الـ class نفسه، الـ derived، الخارج، والـ <code>friend</code> الذي نلقي عليه نظرة أولى)، ثم نصيغ دليلًا للقرار قابلًا للتطبيق، ونحسم الفرق بين <code>struct</code> و<code>class</code>، ونتناول تفاصيل دقيقة يخطئ فيها المحترفون: كالفرق بين الوصول عبر <code>this</code> والوصول عبر كائن من الـ class الأب، وأن الوصول يُفحص <strong>بعد</strong> الـ overload resolution.' },
      { t: 'callout', k: 'key', title: 'الفكرة المحورية', h: 'المعدِّل ليس سؤال «من يجب أن يمنع؟» بل «<strong>من يحق له أن يعتمد على هذا العضو؟</strong>». كل مستوى يوسّع دائرة المعتمدين، وكل توسيع يزيد كلفة التغيير مستقبلًا.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'استظهار مصفوفة الوصول للمعدِّلات الثلاثة عبر أربع جهات: الـ class نفسه، الـ derived، الخارج، <code>friend</code>.',
        'تطبيق دليل قرار من ثلاث أسئلة لاختيار المعدِّل لأي عضو جديد.',
        'تحديد الفرق بين <code>struct</code> و<code>class</code> في الوصول الافتراضي وفي الوراثة الافتراضية.',
        'شرح قاعدة الوصول إلى <code>protected</code> عبر كائن من النوع المشتق لا الأساسي.',
        'معرفة أن <code>friend</code> يتجاوز المعدِّلات لكنه لا يُورَّث ولا يتبادل ولا يتعدى.',
        'اكتشاف مواضع الخطأ الشائعة: <code>protected</code> للبيانات، و<code>public</code> افتراضيًا، والخلط بين الإخفاء (name hiding) والوصول.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'def', term: 'Access Matrix', h: 'جدول يلخص لكل معدِّل من يستطيع الوصول: الـ class نفسه، الأصدقاء، الأبناء، الخارج. هو المرجع الذي تعود إليه عند الشك.' },
      { t: 'table', cap: 'من يصل إلى العضو؟', head: ['الجهة', '<code>public</code>', '<code>protected</code>', '<code>private</code>'], rows: [
        ['دوال الـ class نفسه', 'نعم', 'نعم', 'نعم'],
        ['<code>friend</code> للـ class', 'نعم', 'نعم', 'نعم'],
        ['دوال الـ class المشتق (public inheritance)', 'نعم', 'نعم (عبر كائن مشتق)', 'لا'],
        ['كود خارجي (main، class آخر)', 'نعم', 'لا', 'لا']
      ]},
      { t: 'def', term: 'friend (نظرة أولى)', h: 'إعلان داخل الـ class يمنح دالة أو class آخر حق الوصول إلى <strong>كل</strong> أعضائه حتى الخاصة. سنتناوله بالتفصيل لاحقًا، لكن يلزم فهمه هنا كعمود في المصفوفة.' },
      { t: 'def', term: 'Default access', h: 'المعدِّل المطبَّق قبل أول معدِّل صريح: <code>private</code> في <code>class</code>، و<code>public</code> في <code>struct</code>. وكذلك الوراثة الافتراضية: <code>private</code> في class و<code>public</code> في struct.' },
      { t: 'callout', k: 'info', title: 'تذكير', h: 'الوصول يُفحص وقت الترجمة وعلى <strong>مستوى الـ class</strong> وليس الكائن (انظر <code>m2-l8</code>). وللوراثة قواعد إضافية (public, protected, private inheritance) ستأتي في وحدة الوراثة؛ هنا نفترض <code>public inheritance</code>.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'قاعدة التوسّع: كلما اتسعت الدائرة غلت الكلفة' },
      { t: 'p', h: 'تخيل ثلاث دوائر متداخلة: الصغرى هي كود الـ class (<code>private</code>)، الوسطى تضيف الأبناء (<code>protected</code>)، والكبرى هي العالم (<code>public</code>). كل عضو تضعه في دائرة أكبر يعني أن كودًا أكثر، يكتبه أناس أكثر، قد يعتمد عليه. تغيير عضو <code>private</code> يتطلب مراجعة الـ class وحده، و<code>protected</code> يتطلب مراجعة كل الأبناء، و<code>public</code> يتطلب مراجعة <strong>العالم كله</strong>.' },
      { t: 'h3', h: 'دليل القرار: ثلاثة أسئلة' },
      { t: 'ul', items: [
        '<strong>هل يحتاجه مستخدم الكائن؟</strong> نعم → <code>public</code> (كدالة تعبّر عن العملية غالبًا، لا كبيانات).',
        '<strong>هل يحتاجه فقط مَن يرث الـ class ليخصص سلوكه؟</strong> نعم → <code>protected</code> (غالبًا <em>دالة</em> وليس بيانات).',
        '<strong>غير ذلك؟</strong> → <code>private</code>. هذا هو الافتراضي الذي تعود إليه عند الشك.'
      ]},
      { t: 'p', h: 'وللتسهيل: ابدأ من <code>private</code> ثم <strong>افتح بقدر الحاجة</strong>؛ فالانتقال من private إلى public لاحقًا لا يكسر أحدًا، بينما التضييق يكسر كل من اعتمد عليه.' },
      { t: 'h3', h: 'protected للبيانات: عادة مشبوهة' },
      { t: 'p', h: 'البيانات <code>protected</code> تعني أن كل class مشتق (الحاضر والمستقبلي، ومن أي فريق) يستطيع كسر الـ invariants، فأنت تعيد مشكلة البيانات العامة لكن بنطاق أضيق قليلًا. الأفضل: بيانات <code>private</code> مع دوال <code>protected</code> تتيح للأبناء ما يلزم فقط بقواعد (مثلًا <code>protected: void setStatus(Status)</code> تتحقق من الانتقال).' },
      { t: 'h3', h: 'protected وكائنات الـ Base' },
      { t: 'p', h: 'قاعدة دقيقة: داخل <code>Derived</code> تصل إلى عضو <code>protected</code> من <code>Base</code> عبر <strong>كائن من النوع <code>Derived</code></strong> (أو <code>this</code>)، لا عبر كائن <code>Base</code> مستقل. السبب: لو سُمح لما استطاع أي <code>Derived</code> العبث بحالة <code>Base</code> أو <code>Other : Base</code> آخر لا يعرفه. المترجم يعطي خطأ مثل <code>\'int Base::id\' is protected within this context</code>.' },
      { t: 'h3', h: 'friend: يتجاوز المعدِّلات لكن بحدود' },
      { t: 'ul', items: [
        '<strong>غير مُورَّث:</strong> صديق الأب ليس صديق الابن.',
        '<strong>غير متبادل:</strong> إن كان <code>A</code> صديقًا لـ <code>B</code> فلا يعني ذلك أن <code>B</code> صديق لـ <code>A</code>.',
        '<strong>غير متعدٍّ:</strong> صديق صديقي ليس صديقي.',
        'الإعلان يوضع في الـ class نفسه ومكان كتابته (تحت أي معدِّل) لا يهم؛ فالإعلان ليس عضوًا.'
      ]},
      { t: 'callout', k: 'warn', title: 'friend كسر مقصود للتغليف', h: 'استعمله في أضيق نطاق: <code>operator&lt;&lt;</code>، أو class مساعد وثيق الصلة. كثرة الأصدقاء علامة أن الحدود بين الـ classes مرسومة بشكل سيئ.' },
      { t: 'h3', h: 'الوصول يُفحص بعد البحث عن الاسم' },
      { t: 'p', h: 'المترجم أولًا يجد الاسم ويختار الدالة بـ <span class="en">overload resolution</span> ثم يفحص إمكانية الوصول. لذا إن كانت لديك <code>void f(int)</code> عامة و<code>void f(double)</code> خاصة واستدعيت <code>f(1.5)</code> من الخارج، تُختار الخاصة (الأنسب) ثم يظهر خطأ الوصول، ولا يتراجع المترجم إلى العامة. وجود <code>private</code> لا يخفي الاسم، بل يمنع استعماله فقط.' },
      { t: 'h3', h: 'struct مقابل class: لا فرق إلا في الافتراضي' },
      { t: 'p', h: 'الفرق الوحيد بين <code>struct</code> و<code>class</code> في <span class="en">C++</span> هو المعدِّل الافتراضي للأعضاء وللوراثة. كلاهما يملك دوال وconstructors ووراثة وvirtual. الاتفاق الشائع (وبه تلتزم أدلة الأسلوب مثل C++ Core Guidelines): <code>struct</code> للتجميعات البسيطة بلا invariants، و<code>class</code> لكل ما له واجهة وحالة محمية.' },
      { t: 'callout', k: 'tip', title: 'اختبار سريع', h: 'إن احتجتَ أن تكتب <code>private:</code> في أول <code>struct</code> فهذه علامة أن النوع يستحق أن يكون <code>class</code>. وإن كتبت <code>public:</code> في أول <code>class</code> بلا سبب فاسأل نفسك لماذا لا تكون هذه <code>struct</code>.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm2c-access-matrix', title: 'مصفوفة الوصول', cap: 'من الداخل إلى الخارج: الـ class نفسه يرى كل شيء، والـ derived يرى public وprotected، والكود الخارجي يرى public فقط.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'نفس الأعضاء من ثلاث جهات', code: String.raw`#include <iostream>
using namespace std;

class Demo {
    int a = 1;                           // private
protected:
    int b = 2;                           // protected
public:
    int c = 3;                           // public
    int sum() const { return a + b + c; }   // داخل الـ class: الثلاثة متاحة
};

class Child : public Demo {
public:
    int viewB() const { return b; }      // protected: متاحة
    // int viewA() const { return a; }   // ✗ ERROR: 'int Demo::a' is private within this context
};

int main() {
    Demo d;
    cout << d.c << endl;                 // public من الخارج
    cout << d.sum() << endl;             // دالة عامة تصل إلى الثلاثة
    Child ch;
    cout << ch.viewB() << endl;          // الابن يمرر protected عبر واجهته
    // cout << d.b;                      // ✗ ERROR: 'int Demo::b' is protected within this context
}`,
        output: '3\n6\n2',
        steps: ['<code>sum()</code> داخل الـ class فتصل إلى الأعضاء الثلاثة، والخارج يرى نتيجتها فقط.', '<code>Child</code> يصل إلى <code>b</code> (protected) لكن ليس إلى <code>a</code> (private).', 'من <code>main</code> لا يُرى إلا <code>c</code>؛ السطر الأخير المعلَّق لا يُترجم.', 'الـ derived يقرر بنفسه هل يعرض <code>b</code> للخارج عبر <code>viewB</code>.'],
        why: 'هذه هي المصفوفة في صورة كود: ثلاث جهات، ثلاث نتائج مختلفة لنفس العنصر.',
        notes: ['السطران المعلّقان يوضحان نصي رسالتي الخطأ المختلفتين: private مقابل protected.', 'الوصول عبر دالة عامة (<code>sum</code>) طريقة لإظهار نتيجة تعتمد على أعضاء لا يراها الخارج.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'struct مقابل class: الافتراضي فقط', code: String.raw`#include <iostream>
#include <type_traits>
using namespace std;

struct S {                               // الافتراضي: public
    int x = 1;
    int get() const { return x; }
};

class C {                                // الافتراضي: private
    int x = 2;
public:
    int get() const { return x; }
};

struct Mixed {                           // struct قابل لإخفاء بيانات أيضًا
private:
    int hidden = 5;
public:
    int reveal() const { return hidden; }
};

struct Base { int v = 0; };
struct D1 : Base {};                     // وراثة public افتراضيًا
class  D2 : Base {};                     // وراثة private افتراضيًا

int main() {
    S s;
    C c;
    Mixed m;
    cout << s.x << " " << s.get() << endl;       // x متاح مباشرة
    cout << c.get() << " " << m.reveal() << endl;
    cout << boolalpha;
    cout << (sizeof(S) == sizeof(C)) << endl;    // لا فرق في التخطيط
    cout << is_convertible<D1*, Base*>::value << " "
         << is_convertible<D2*, Base*>::value << endl;
}`,
        output: '1 1\n2 5\ntrue\ntrue false',
        steps: ['<code>s.x</code> مسموح مباشرة لأن <code>struct</code> عام افتراضيًا؛ ولو كان <code>class C</code> لفشل.', '<code>Mixed</code> يثبت أن <code>struct</code> يمكنه إخفاء أعضاء: الفرق في الافتراضي لا في القدرة.', 'حجم النوعين متساوٍ: لا فرق في التخطيط في الذاكرة بسبب المعدِّل.', '<code>D1</code> يمكن تحويل مؤشره إلى <code>Base*</code> لأن الوراثة public، أما <code>D2</code> فلا لأنها private افتراضيًا في class.'],
        why: 'أهم ما تتعلمه: ليس هناك «نوعان من الأنواع»؛ هناك فقط افتراضيان مختلفان. تذكرهما كي لا تفاجئك الوراثة غير العامة بالخطأ.',
        notes: ['اعتمدنا <code>is_convertible</code> بدل محاولة التحويل مباشرةً لأنها تختبر الإمكان دون أن تفشل الترجمة.', 'اكتب <code>: public Base</code> صراحةً مع الـ class دائمًا لتجنب مفاجأة الوراثة الافتراضية.'] },
      { t: 'code', level: 'ADVANCED', title: 'friend وprotected عبر كائن مشتق', code: String.raw`#include <iostream>
using namespace std;

class Account {
    double balance = 0;                  // private
protected:
    int id = 0;                          // protected
public:
    Account(int i, double b) : balance(b), id(i) {}
    friend void audit(const Account& a); // دالة صديقة
    friend class Auditor;                // class صديق
};

void audit(const Account& a) {
    cout << "audit " << a.id << ": " << a.balance << endl;   // تصل إلى protected وprivate
}

class Auditor {
public:
    static double peek(const Account& a) { return a.balance; }
};

class Savings : public Account {
public:
    Savings(int i, double b) : Account(i, b) {}
    bool sameId(const Savings& o) const { return id == o.id; }   // عبر كائن Savings: مسموح
    // bool sameIdBase(const Account& o) const { return id == o.id; }
    // ✗ ERROR: 'int Account::id' is protected within this context
    // double bal() const { return balance; }
    // ✗ ERROR: 'double Account::balance' is private within this context
};

int main() {
    Account a(7, 100);
    audit(a);
    cout << Auditor::peek(a) << endl;
    Savings s1(1, 50), s2(1, 80), s3(2, 10);
    cout << boolalpha << s1.sameId(s2) << " " << s1.sameId(s3) << endl;
}`,
        output: 'audit 7: 100\n100\ntrue false',
        steps: ['<code>audit</code> دالة حرة لكنها صديقة، فتصل إلى <code>balance</code> الخاص و<code>id</code> المحمي.', '<code>Auditor</code> صديق كله: كل دواله (حتى static) تصل إلى الأعضاء الخاصة.', '<code>Savings::sameId</code> تقارن <code>id</code> للكائنين لأن الثاني من النوع <code>Savings</code> نفسه.', 'النسخة المعلّقة التي تأخذ <code>Account&amp;</code> مرفوضة: الوصول إلى protected عبر كائن الأب غير مسموح.', 'لاحظ أن <code>Savings</code> لا يرث صداقة <code>audit</code> أو <code>Auditor</code>.'],
        why: 'تُظهر الحالة الخامسة أن الوصول ليس «نعم/لا» للعضو بل يعتمد على <strong>من يطلبه وعبر أي كائن</strong>.',
        notes: ['ترتيب قائمة التهيئة يوافق ترتيب التصريح (<code>balance</code> ثم <code>id</code>) لتجنب تحذير الترتيب.', 'الصداقة تُعلَن داخل الـ class لكنها ليست عضوًا فيه؛ <code>audit</code> تُعرَّف خارجه.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'تصميم موظفين: protected للتخصيص فقط', code: String.raw`#include <iostream>
#include <string>
#include <vector>
#include <memory>
using namespace std;

class Employee {
    string name;                         // private: حالة الـ class
    double base;                         // private: لا يلمسها الأبناء مباشرة
protected:
    virtual double bonusRate() const { return 0.0; }    // نقطة تخصيص للأبناء فقط
public:
    Employee(string n, double b) : name(std::move(n)), base(b) {}
    virtual ~Employee() = default;
    const string& getName() const { return name; }      // واجهة للجميع
    double pay() const { return base * (1 + bonusRate()); }
};

class Manager : public Employee {
protected:
    double bonusRate() const override { return 0.25; }  // الابن يخصص بلا لمس البيانات
public:
    using Employee::Employee;
};

class Intern : public Employee {
public:
    using Employee::Employee;
};

int main() {
    vector<unique_ptr<Employee>> staff;
    staff.push_back(make_unique<Employee>("Ali", 1000));
    staff.push_back(make_unique<Manager>("Sara", 2000));
    staff.push_back(make_unique<Intern>("Omar", 500));
    for (const auto& e : staff)
        cout << e->getName() << " " << e->pay() << endl;
    // staff[0]->bonusRate();            // ✗ ERROR: 'double Employee::bonusRate() const' is protected within this context
}`,
        output: 'Ali 1000\nSara 2500\nOmar 500',
        steps: ['<code>name</code> و<code>base</code> خاصان: لا الأبناء ولا الخارج يغيّرهما؛ تبقى الحماية عند الأب.', '<code>bonusRate</code> دالة <code>protected virtual</code>: عقد مع الأبناء فقط يسمح لهم بتغيير السلوك دون لمس البيانات.', 'الواجهة العامة هي <code>getName</code> و<code>pay</code>؛ أما حساب العلاوة فتفصيل داخلي قابل للتخصيص.', 'الاستدعاء عبر المؤشر الأساسي يطبق التخصيص الصحيح (<span class="en">polymorphism</span>).'],
        why: 'هذا هو الاستخدام السليم لـ protected: <strong>دوال خطّاف (hooks)</strong> للأبناء لا بيانات مكشوفة. هكذا يبقى الـ invariant عند الأب.',
        notes: ['<code>using Employee::Employee;</code> يرث الـ constructors (C++11).', 'سنتعمق في <code>virtual</code> و<code>override</code> في وحدة الوراثة؛ هنا يكفي فهم دور protected.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'ملخص مقارن للمعدِّلات الثلاثة', head: ['المعيار', '<code>public</code>', '<code>protected</code>', '<code>private</code>'], rows: [
        ['من يعتمد عليه', 'أي أحد', 'الـ class وأبناؤه', 'الـ class فقط (والأصدقاء)'],
        ['كلفة تغييره', 'مرتفعة جدًا', 'متوسطة (كل الأبناء)', 'منخفضة'],
        ['الاستخدام النموذجي', 'دوال الواجهة', 'دوال تخصيص للأبناء', 'البيانات والمساعدات'],
        ['البيانات به', 'نادرًا (سجلات)', 'عادة مشبوهة', 'الأصل'],
        ['رسالة الخطأ', '—', '<code>is protected within this context</code>', '<code>is private within this context</code>'],
        ['افتراضي في', '<code>struct</code>', 'لا شيء', '<code>class</code>']
      ]},
      { t: 'table', cap: 'struct مقابل class', head: ['الجانب', '<code>struct</code>', '<code>class</code>'], rows: [
        ['الوصول الافتراضي للأعضاء', 'public', 'private'],
        ['الوراثة الافتراضية', 'public', 'private'],
        ['الدوال والـ constructors والـ virtual', 'مسموح', 'مسموح'],
        ['التخطيط في الذاكرة', 'مماثل', 'مماثل'],
        ['الاستعمال المعتاد', 'سجلات بيانات، aggregates', 'أنواع لها invariants وواجهة']
      ]},
      { t: 'table', cap: 'دليل اختيار سريع حسب نوع العضو', head: ['نوع العضو', 'المعدِّل الأول', 'متى أرفعه؟'], rows: [
        ['بيانات (حقل)', '<code>private</code>', 'نادرًا؛ فقط في سجل بلا قواعد'],
        ['دالة استعلام / عملية للمستخدم', '<code>public</code>', '—'],
        ['دالة مساعدة للتنفيذ', '<code>private</code>', 'إن احتاجها الأبناء فاجعلها protected'],
        ['نقطة تخصيص للأبناء', '<code>protected</code>', '—'],
        ['constructor النسخ والتهيئة', '<code>public</code> عادة', 'قد يكون <code>private</code> لأنماط مثل Singleton']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'bank', t: 'نظام مالي', h: 'الرصيد <code>private</code>، والعمليات <code>public</code> بقواعدها، وحدّ السحب اليومي دالة <code>protected</code> تخصصها أنواع الحسابات المشتقة.' },
        { ic: 'cpu', t: 'إطار رسوميات', h: 'الـ class الأساسي يعرّض <code>draw()</code> عامة، ويترك <code>protected virtual onResize()</code> لمن يرث، ويخفي كل البيانات.' },
        { ic: 'cart', t: 'نقطة 2D', h: '<code>struct Point { double x, y; };</code> بيانات عامة لأن أي زوج قيم صالح، فلا invariants.' },
        { ic: 'building', t: 'اختبار الوحدة', h: 'تُعلَن <code>friend class AccountTest</code> لدخول داخلي محدود في الاختبارات، مع إبقاء كود الإنتاج بعيدًا عن الخصوصيات.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Shape {
protected:
    double area = 0;             // ✗ بيانات protected
public:
    virtual ~Shape() = default;
};

class Circle : public Shape {
public:
    void bad() { area = -10; }   // أي ابن يكسر الشرط
};`, why: 'البيانات <code>protected</code> تمنح كل ابن حرية كاملة؛ الأب لم يعد يستطيع ضمان أي invariant (هنا مساحة سالبة).', right: String.raw`class Shape {
    double area = 0;             // private
protected:
    void setArea(double a) { if (a >= 0) area = a; }   // نقطة وصول تتحقق
public:
    double getArea() const { return area; }
    virtual ~Shape() = default;
};`, avoid: 'اجعل البيانات <code>private</code> وأعطِ الأبناء دوال <code>protected</code> تتحقق.' },
      { t: 'fix', wrong: String.raw`class Base {
protected:
    int id = 0;
};
class Derived : public Base {
public:
    bool same(const Base& o) const { return id == o.id; }   // ✗ ERROR: 'int Base::id' is protected within this context
};`, why: 'الوصول إلى <code>protected</code> مسموح فقط عبر كائن من النوع <code>Derived</code> (أو أبنائه)، لا عبر <code>Base</code> عام.', right: String.raw`class Base {
    int id = 0;
public:
    int getId() const { return id; }
};
class Derived : public Base {
public:
    bool same(const Base& o) const { return getId() == o.getId(); }   // ✓ عبر الواجهة
};`, avoid: 'أعطِ الأب getter عامًا إن كان المقصود مقارنة الأنواع المختلفة، أو اجعل المعامل <code>const Derived&amp;</code>.' },
      { t: 'fix', wrong: String.raw`class Config {
    int port = 80;
    friend class Server;
    friend class Client;
    friend class Logger;
    friend class Tester;          // ✗ كثرة الأصدقاء
};`, why: 'كل صديق يعني أن الحماية لا تعمل ضده؛ كثرة الأصدقاء تدمّر الـ invariants وتربط الـ classes ببعضها.', right: String.raw`class Config {
    int port = 80;
public:
    int getPort() const { return port; }
    bool setPort(int p) {
        if (p < 1 || p > 65535) return false;
        port = p;
        return true;
    }
};`, avoid: 'اكتب واجهة عامة صغيرة، واحتفظ بـ <code>friend</code> للحالات الاستثنائية الصغيرة.' },
      { t: 'fix', wrong: String.raw`class Logger {
    void log(const string& s) { cout << s; }
};

int main() {
    Logger l;
    l.log("hi");                 // ✗ ERROR: 'void Logger::log(const std::string&)' is private within this context
}`, why: 'نسيت أن <code>class</code> خاص افتراضيًا فصارت كل دوالها private؛ الخطأ شائع لدى من ينتقل من <code>struct</code>.', right: String.raw`class Logger {
public:
    void log(const string& s) { cout << s; }
};`, avoid: 'اكتب <code>public:</code> صراحةً بعد البيانات الخاصة أولًا، ولا تعتمد على الافتراضي في الواجهة.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'ابدأ كل عضو <code>private</code> ثم ارفعه بقدر الحاجة؛ والارتفاع يمكن عمله لاحقًا، أما التضييق فمكلف.',
        'خصص <code>protected</code> لـ <strong>الدوال</strong> التي تخصص الأبناء، ولا تضع بياناتك فيه.',
        'اكتب أقسام الـ class بالترتيب: <code>public</code> ثم <code>protected</code> ثم <code>private</code>، مرة واحدة لكل قسم.',
        'اكتب المعدِّل في الوراثة صراحةً: <code>class D : public B</code>.',
        'استعمل <code>struct</code> للـ aggregates بلا invariants، و<code>class</code> لما له حالة محمية.',
        'اعتبر كل <code>friend</code> استثناءً يحتاج تبريرًا مكتوبًا في تعليق.',
        'لا تُغيّر المعدِّل لتخلص من خطأ ترجمة؛ اسأل أولًا: هل الاعتماد صحيح؟ وهل ينقصني دالة في الواجهة؟',
        'راجع واجهتك دوريًا: كل عضو public لم يعد أحد يستعمله مرشح للتضييق.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'الوصول: الـ class نفسه يرى الكل، والـ derived يرى public وprotected، والخارج يرى public فقط، والـ friend يرى الكل.',
        'اختر المعدِّل بثلاثة أسئلة: يحتاجه المستخدم؟ (public)، يحتاجه الأبناء؟ (protected)، وإلا private.',
        '<code>protected</code> يناسب دوال التخصيص لا البيانات، والوصول إليه عبر كائن مشتق فقط.',
        '<code>struct</code> و<code>class</code> متطابقان إلا في الافتراضي: public/private للأعضاء وللوراثة.',
        '<code>friend</code> يتجاوز المعدِّلات لكنه لا يُورَّث ولا يتبادل ولا يتعدى؛ استعمله باقتصاد.',
        'الوصول يُفحص بعد اختيار الدالة بالـ overload resolution وليس قبله.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>class Vehicle</code> فيه: <code>wheels</code> (private)، <code>speed</code> (protected)، ودالة public <code>int getWheels() const</code>. ثم <code>class Car : public Vehicle</code> فيه دالة <code>bool isFast() const</code> تعيد <code>speed &gt; 100</code>. جرّب من <code>main</code> وحدد أي أسطر يرفضها المترجم لو أضفتَ <code>v.speed</code> أو <code>c.wheels</code>.',
      hint: 'استخدم قيمًا ابتدائية داخل الـ class. الابن يصل إلى protected لا إلى private.',
      solution: { h: '<code>Car</code> يقرأ <code>speed</code> مباشرة لأنه protected، لكن <code>wheels</code> يحتاج <code>getWheels()</code>. من <code>main</code> يُرفض <code>c.speed</code> و<code>c.wheels</code> معًا.', code: String.raw`#include <iostream>
using namespace std;

class Vehicle {
    int wheels = 4;
protected:
    int speed = 120;
public:
    int getWheels() const { return wheels; }
};

class Car : public Vehicle {
public:
    bool isFast() const { return speed > 100; }
};

int main() {
    Car c;
    cout << boolalpha << c.isFast() << " " << c.getWheels() << endl;
    // c.speed;   // ✗ protected
    // c.wheels;  // ✗ private
}` } },
    { type: 'thinking', level: 'متوسط', q: 'لكل عضو من أعضاء <code>class Document</code> اختر المعدِّل وبرر: <code>title</code>، <code>content</code>، <code>save()</code>، <code>validateFormat()</code> (يفحص الصيغة داخليًا)، <code>onSaved()</code> (تخصصه الأنواع المشتقة مثل <code>Report</code>)، و<code>revisionCount</code> (عدد النسخ؛ لا يجب أن يتحكم به أحد).',
      hint: 'اسأل الأسئلة الثلاثة: يحتاجه المستخدم؟ تحتاجه الأنواع المشتقة؟ وإلا فهو private.',
      solution: { h: '<code>title</code> و<code>content</code> و<code>revisionCount</code>: <code>private</code> (حالة؛ تُعرض عبر getters عند الحاجة، و<code>revisionCount</code> بلا setter). <code>save()</code>: <code>public</code> (واجهة المستخدم). <code>validateFormat()</code>: <code>private</code> (مساعدة تنفيذ). <code>onSaved()</code>: <code>protected virtual</code> (نقطة تخصيص للأبناء فقط، لا يجب أن يستدعيها الخارج مباشرة).' } },
    { type: 'analysis', level: 'متقدم', q: 'اشرح لماذا يرفض المترجم الدالة <code>equalsBase</code> بينما يقبل <code>equalsSame</code>، ثم اقترح حلًّا يجعل المقارنة بين كائنات من أنواع مشتقة مختلفة ممكنة دون كشف الحقل.',
      code: String.raw`class Base {
protected:
    int key = 0;
};
class A : public Base {
public:
    bool equalsSame(const A& o) const { return key == o.key; }   // يعمل
    bool equalsBase(const Base& o) const { return key == o.key; } // خطأ
};`,
      hint: 'الوصول إلى protected مشروط بنوع الكائن الذي تصل عبره: مشتق أم أساسي؟',
      solution: { h: 'داخل <code>A</code> يمكن الوصول إلى <code>key</code> فقط عبر كائن من النوع <code>A</code> (أو مشتق منه). <code>Base&amp;</code> قد يكون كائنًا من فرع آخر <code>B : Base</code> لا تملك <code>A</code> حق التعديل على حالته، فمُنع. الحل: getter عام صغير في <code>Base</code> يعيد <code>key</code> (إن كان كشف القيمة مقبولًا)، وتستعمله المقارنة:', code: String.raw`class Base {
    int key = 0;
public:
    int getKey() const { return key; }
};
class A : public Base {
public:
    bool equalsBase(const Base& o) const { return getKey() == o.getKey(); }
};` } }
  ],
  quiz: [
    { type: 'mcq', q: 'من أي جهة يمكن الوصول إلى عضو <code>protected</code> في class <code>B</code>؟', options: ['من دوال <code>B</code> ومن الـ classes المشتقة منه (وأصدقائه)', 'من أي مكان في البرنامج', 'من دوال <code>B</code> فقط', 'من الـ classes المشتقة فقط دون <code>B</code> نفسه'], answer: 0,
      explain: 'الـ protected يضيف الأبناء إلى دائرة الـ private؛ والـ class نفسه والأصدقاء لهم حق الوصول دائمًا.',
      wrong: { 1: 'هذا public.', 2: 'هذا private.', 3: 'الـ class نفسه يصل دائمًا إلى أعضائه.' } },
    { type: 'mcq', q: 'ما الفرق الوحيد بين <code>struct</code> و<code>class</code> في C++؟', options: ['المعدِّل الافتراضي للأعضاء وللوراثة', 'الـ struct لا يدعم الدوال', 'الـ class فقط يدعم الوراثة', 'الـ struct أسرع في الذاكرة'], answer: 0,
      explain: 'في <code>struct</code> الافتراضي public وفي <code>class</code> private (للأعضاء والوراثة)، وكل شيء آخر متطابق.',
      wrong: { 1: 'الـ struct يدعم الدوال والـ constructors.', 2: 'الـ struct يرث ويُورَّث أيضًا.', 3: 'لا فرق في الأداء أو التخطيط.' } },
    { type: 'tf', q: 'الـ <code>friend</code> يُورَّث، فصديق <code>Base</code> هو صديق <code>Derived</code> تلقائيًا.', answer: false,
      explain: 'الصداقة لا تُورَّث ولا تتبادل ولا تتعدى؛ يجب إعلانها صراحةً لكل class.' },
    { type: 'tf', q: 'إن استدعيت دالة <code>private</code> من الخارج وكانت هناك overload عامة أخرى أقل ملاءمة فإن المترجم يختار العامة تلقائيًا.', answer: false,
      explain: 'الاختيار يتم بالـ overload resolution أولًا ثم يُفحص الوصول؛ فإن اختيرت الخاصة يظهر خطأ ولا يحدث رجوع إلى العامة.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`class P {
    int a = 1;
protected:
    int b = 2;
public:
    int c = 3;
    int all() const { return a + b + c; }
};
class Q : public P {
public:
    int mine() const { return b * 10; }
};
int main() {
    Q q;
    cout << q.c << " " << q.mine() << " " << q.all();
}`, options: ['3 20 6', '3 2 6', '1 20 6', 'خطأ ترجمة'], answer: 0,
      explain: '<code>q.c</code> هي 3 (public). <code>mine()</code> تقرأ b=2 فتعيد 20. <code>all()</code> دالة في <code>P</code> تجمع 1+2+3 = 6.',
      wrong: { 1: '<code>mine</code> تضرب في 10 فتعيد 20.', 2: 'القيمة الأولى هي <code>c</code> وتساوي 3 وليس <code>a</code>.', 3: 'لا يوجد وصول مخالف؛ <code>Q</code> يصل إلى protected عبر نفسه.' } },
    { type: 'error', q: 'لماذا لا يُترجم هذا الكود؟', code: String.raw`class Base {
    int secret = 7;
protected:
    int shared = 8;
};
class Child : public Base {
public:
    int f() const { return secret + shared; }
};`, options: ['لأن <code>secret</code> خاص في <code>Base</code> فلا يصل إليه <code>Child</code>', 'لأن <code>shared</code> محمي ولا يمكن قراءته', 'لأن <code>Base</code> بلا constructor', 'لأن الوراثة public غير مسموحة'], answer: 0,
      explain: 'الـ derived يصل إلى public وprotected فقط، أما <code>secret</code> فخاص بالـ class الأب (حتى لو كان الابن يملك الأب).',
      wrong: { 1: '<code>shared</code> متاح للـ derived.', 2: 'المُنشئ الافتراضي يُولَّد تلقائيًا.', 3: 'الوراثة العامة مسموحة وهي الأكثر شيوعًا.' } },
    { type: 'complete', q: 'أكمل ليتمكن <code>Derived</code> من قراءة <code>x</code> لكن لا يتمكن الخارج:', code: String.raw`class Base {
____:
    int x = 5;
};
class Derived : public Base {
public:
    int get() const { return x; }
};`, accepted: ['protected'], explain: 'المعدِّل <code>protected</code> يتيح للأبناء الوصول ويمنع الكود الخارجي.' },
    { type: 'analysis', q: 'أي تصميم هو الأقرب للممارسة الجيدة لـ class أساسي يريد أن يتيح للأبناء تخصيص حساب الرسوم؟', options: ['<code>protected: double fee;</code> يغيّره كل ابن كما يشاء', '<code>public: double fee;</code>', 'بيانات private و<code>protected virtual double feeRate() const</code> تخصصها الأبناء', 'دالة <code>friend</code> لكل ابن'], answer: 2,
      explain: 'بيانات خاصة مع دالة خطّاف محمية: الأب يحتفظ بالتحكم، والأبناء يخصصون السلوك فقط.',
      wrong: { 0: 'بيانات protected تدع كل ابن يكسر الـ invariants.', 1: 'بيانات public أسوأ.', 3: 'الأصدقاء لا يحلون مشكلة التخصيص ويتكاثرون.' } },
    { type: 'thinking', q: 'عضو جديد تكتبه ولست متأكدًا من معدِّله. أي قاعدة تتبع؟', options: ['اجعله public لأن ذلك أسهل في الاستعمال', 'ابدأ private وافتحه عند الحاجة الفعلية', 'اجعله protected احتياطًا للوراثة', 'استعمل friend لكل من قد يحتاجه'], answer: 1,
      explain: 'رفع الوصول لاحقًا لا يكسر أحدًا، أما تضييقه فيكسر كل من اعتمد عليه؛ لذلك الأقل وصولًا هو نقطة البداية الآمنة.',
      wrong: { 0: 'كل عضو public التزام دائم.', 2: 'protected احتياط غير مبرر يوسّع الاعتماد على الأبناء.', 3: 'الأصدقاء استثناء لا قاعدة.' } }
  ]
};
