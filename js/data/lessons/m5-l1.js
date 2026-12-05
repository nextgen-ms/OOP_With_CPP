/* Module 05 — Lesson 01: Static Data Members */
window.LESSONS['m5-l1'] = {
  ar: 'الأعضاء البيانات الساكنة (Static Data Members)',
  meta: { min: 40, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'حتى الآن كان لكل كائن نسخته الخاصة من كل عضو. لكن هناك معلومات لا تخص كائنًا بعينه بل الصنف كله: كم كائنًا أُنشئ؟ ما الرقم التالي المتاح؟ ما نسبة الضريبة التي تشترك فيها كل الفواتير؟ هذه قيم <strong>مشتركة</strong>، ولا معنى لتكرارها داخل كل كائن.' },
      { t: 'p', h: 'الأعضاء الساكنة (<span class="en">static data members</span>) هي الحل: عضو واحد ينتمي إلى الصنف، وتراه كل الكائنات نفسه. سنتعلم كيف نعرّفه ونعطيه قيمة ابتدائية ونستعمله دون أن نخلط بينه وبين الأعضاء العادية.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['تعريف العضو الساكن وفهم أن له نسخة واحدة مشتركة.', 'التفريق بين عضو عادي (لكل كائن) وساكن (للصنف).', 'تعريفه وتهيئته بالطريقة الصحيحة (<code>inline static</code> في C++17 أو تعريف خارجي).', 'الوصول إليه عبر اسم الصنف <code>Class::member</code> أو عبر الكائن.', 'بناء عدّاد كائنات ومولّد معرّفات فريدة.', 'معرفة مخاطر الحالة المشتركة (تغيير غير متوقع، تعدد الخيوط).'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'def', term: 'Static Data Member', h: 'متغير يُعلن داخل الصنف بالكلمة <code>static</code>، له نسخة واحدة فقط يشترك فيها كل كائنات الصنف، ويوجد حتى لو لم يُنشأ أي كائن.' },
      { t: 'ul', items: ['العضو العادي: نسخة لكل كائن، يُحجز مع الكائن.', 'العضو الساكن: نسخة واحدة للصنف، تُحجز مرة واحدة في ذاكرة البرنامج.'] },
      { t: 'table', cap: 'مقارنة سريعة', head: ['', 'عضو عادي', 'عضو ساكن'], rows: [
        ['عدد النسخ', 'واحدة لكل كائن', 'واحدة للصنف كله'],
        ['يوجد بلا كائن؟', 'لا', 'نعم'],
        ['يدخل في حجم الكائن؟', 'نعم', 'لا'],
        ['الوصول', '<code>obj.x</code>', '<code>Class::x</code> (أو <code>obj.x</code>)']
      ] },
      { t: 'callout', k: 'key', title: 'سؤال الاختيار', h: 'هل هذه القيمة تخص كائنًا بعينه أم الصنف كله؟ الأولى عضو عادي، والثانية ساكن.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'عدّاد الكائنات' },
      { t: 'code', level: 'BASIC', title: 'عضو ساكن يعدّ الكائنات', code: String.raw`#include <iostream>
using namespace std;

class Counter {
public:
    inline static int created = 0;              // C++17: defined right here
    Counter() { ++created; }
};

int main() {
    cout << Counter::created << " ";            // exists before any object
    Counter a, b, c;
    cout << Counter::created << " " << a.created << endl;
}`,
        output: '0 3 3',
        steps: ['<code>inline static</code> تعرّف العضو وتهيّئه داخل الصنف مباشرة (من C++17).', 'يمكن قراءته بدون كائن: <code>Counter::created</code> تساوي 0.', 'كل constructor يزيد نفس المتغير المشترك، فبعد ثلاثة كائنات يصير 3 ويراه <code>a.created</code> أيضًا.'],
        why: 'نسخة واحدة تراها كل الكائنات والصنف نفسه.' },
      { t: 'h3', h: 'التعريف خارج الصنف (قبل C++17)' },
      { t: 'p', h: 'الإعلان داخل الصنف <code>static int count;</code> مجرد <em>إعلان</em> فلا يحجز ذاكرة. قبل C++17 كان لا بد من تعريف في ملف <code>.cpp</code> واحد: <code>int Counter::count = 0;</code>. نسيانه يعطي خطأ ربط (<span class="en">undefined reference</span>):' },
      { t: 'code', level: 'INTERMEDIATE', title: 'تعريف خارجي ومولّد معرّفات', code: String.raw`#include <iostream>
using namespace std;

class Ticket {
    static int nextId_;                          // declaration only
    int id_;
public:
    Ticket() : id_(nextId_++) {}
    int id() const { return id_; }
};
int Ticket::nextId_ = 100;                       // the one definition (in a .cpp file in real projects)

int main() {
    Ticket a, b, c;
    cout << a.id() << " " << b.id() << " " << c.id() << endl;
}`,
        output: '100 101 102',
        steps: ['<code>nextId_</code> ساكن وخاص: لا يصل إليه أحد غير الصنف.', 'التعريف <code>int Ticket::nextId_ = 100;</code> يحجز الذاكرة ويعطي القيمة الابتدائية.', 'كل كائن جديد يأخذ المعرّف الحالي ثم يزيده: 100 و101 و102.'],
        why: 'مولّد المعرّفات أشهر استعمال للأعضاء الساكنة: كل كائن فريد دون أن يتابع المستخدم الأرقام.',
        notes: ['يوضع التعريف الخارجي في ملف <code>.cpp</code> واحد فقط، وإلا ظهر خطأ «multiple definition».'] },
      { t: 'h3', h: 'عدّاد الكائنات الحية' },
      { t: 'code', level: 'ADVANCED', title: 'يزيد في البناء وينقص في الهدم', code: String.raw`#include <iostream>
using namespace std;

class Connection {
    inline static int alive_ = 0;
    inline static int totalCreated_ = 0;
public:
    Connection() { ++alive_; ++totalCreated_; }
    Connection(const Connection&) { ++alive_; ++totalCreated_; }      // copies count too
    ~Connection() { --alive_; }
    static int alive() { return alive_; }
    static int total() { return totalCreated_; }
};

int main() {
    Connection a;
    {
        Connection b;
        Connection c = b;
        cout << Connection::alive() << " ";
    }
    cout << Connection::alive() << " " << Connection::total() << endl;
}`,
        output: '3 1 3',
        steps: ['عددان ساكنان: الأحياء الآن والمنشأ إجمالًا.', 'الـ copy constructor يجب أن يزيدهما أيضًا وإلا اختل العدّ (مفتاح من الوحدة السابقة).', 'داخل الكتلة: a وb وc أحياء (3). بعد نهايتها يبقى a فقط (1) والإجمالي 3.'],
        why: 'الـ destructor هو ما يجعل العدّاد يعكس الواقع. بدونه نعد المنشأ فقط.' },
      { t: 'h3', h: 'ثوابت ساكنة' },
      { t: 'code', level: 'ADVANCED', title: 'static constexpr وسجل مشترك', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class User {
    static constexpr int kMaxUsers = 3;                // compile-time constant, one copy
    inline static vector<string> registry_;            // shared list of every name
    string name_;
public:
    static bool create(const string& n) {
        if (registry_.size() >= kMaxUsers) return false;
        registry_.push_back(n);
        return true;
    }
    static size_t count() { return registry_.size(); }
};

int main() {
    cout << User::create("a") << User::create("b") << User::create("c") << User::create("d") << " ";
    cout << User::count() << endl;
}`,
        output: '1110 3',
        steps: ['<code>kMaxUsers</code> ثابت ساكن مسمى فلا نكرره.', '<code>registry_</code> سجل مشترك يحفظ كل الأسماء المنشأة.', 'الأسماء الثلاثة الأولى تُقبل والرابعة تُرفض: <code>1110</code> والعدد 3.'],
        why: 'صنف يملك حالة مشتركة بين كل مستعمليه، وهنا حدّها الأقصى جزء من التصميم.' },
      { t: 'callout', k: 'warn', title: 'حالة مشتركة = حذر', h: 'الساكن يشبه متغيرًا عامًا مقيّدًا بالصنف. أي كود يغيره يؤثر على الجميع، وفي البرامج متعددة الخيوط يحتاج حماية (<code>mutex</code> أو <code>atomic</code>). استعمله حين تكون المشاركة جزءًا حقيقيًا من التصميم، لا تجنبًا لتمرير معامل.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm5a-static', title: 'نسخة واحدة وكائنات كثيرة', cap: 'العضو الساكن في الأعلى ينتمي إلى الصنف، والكائنات الثلاثة تصل إليه، ولكل منها <code>id</code> خاص.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'p', h: 'نسبة الضريبة مثال واقعي: كل الفواتير تشترك فيها، وتغييرها مرة واحدة يغيّر حساب الجميع:' },
      { t: 'code', level: 'REAL-WORLD', title: 'نسبة ضريبة مشتركة', code: String.raw`#include <iostream>
using namespace std;

class Invoice {
    inline static double taxRate_ = 0.10;
    double amount_;
public:
    explicit Invoice(double a) : amount_(a) {}
    static void setTaxRate(double r) { if (r >= 0 && r <= 0.5) taxRate_ = r; }
    double total() const { return amount_ * (1 + taxRate_); }
};

int main() {
    Invoice a(100), b(200);
    cout << a.total() << " " << b.total() << " | ";
    Invoice::setTaxRate(0.20);
    cout << a.total() << " " << b.total() << endl;
}`,
        output: '110 220 | 120 240',
        steps: ['<code>taxRate_</code> مشتركة وخاصة، وتغييرها عبر دالة ساكنة تتحقق من المدى.', 'قبل التغيير: 110 و220. بعد رفع النسبة إلى 20%: 120 و240، دون أن نلمس الفاتورتين.'],
        why: 'تغيير واحد في مكان واحد يشمل كل الكائنات، وهذا مقصود هنا.',
        notes: ['الدوال الساكنة موضوع الدرس القادم، وهنا نستعمل واحدة فقط لضبط القيمة.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'أين نضع القيمة؟', head: ['القيمة', 'المكان', 'السبب'], rows: [
        ['رقم الحساب', 'عضو عادي', 'يخص كل كائن'],
        ['عدد الحسابات المنشأة', 'ساكن', 'يخص الصنف كله'],
        ['الرقم التالي المتاح', 'ساكن (خاص)', 'يتشاركه كل المنشئين'],
        ['حد أقصى ثابت', '<code>static constexpr</code>', 'لا يتغير ولا يُكرَّر'],
        ['نسبة ضريبة قابلة للتغيير', 'ساكن مع دالة ضبط', 'سياسة مشتركة']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'hash', t: 'معرّفات فريدة', h: 'كل طلب أو تذكرة يأخذ رقمًا تلقائيًا.' },
        { ic: 'chart', t: 'إحصاءات', h: 'عدد الكائنات النشطة وعدد ما أُنشئ منها.' },
        { ic: 'shield', t: 'ثوابت الصنف', h: 'الحدود القصوى والمُعامِلات الثابتة.' },
        { ic: 'file', t: 'سجل مشترك', h: 'قائمة بكل الأسماء أو الاتصالات المفتوحة.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class A {
    static int n;           // ✗ إعلان بلا تعريف
public:
    A() { ++n; }
};
int main() { A a; }          // undefined reference to A::n`, why: 'الإعلان لا يحجز ذاكرة. بلا تعريف يفشل الربط.', right: String.raw`class A {
    inline static int n = 0;   // ✓ C++17
public:
    A() { ++n; }
};`, avoid: 'استعمل <code>inline static</code> أو اكتب التعريف الخارجي مرة واحدة.' },
      { t: 'fix', wrong: String.raw`class A {
public:
    A() { ++count; }
    ~A() {}                // ✗ لا ينقص العدّاد
    static int count;
};`, why: 'العدّاد لا يعكس الكائنات الحية لأن الهدم لا ينقصه.', right: String.raw`~A() { --count; }          // ✓`, avoid: 'زد في كل constructor (بما فيها النسخ) وأنقص في الـ destructor.' },
      { t: 'fix', wrong: String.raw`class A { int total_; };    // ✗ لكل كائن نسخة
// ثم نتوقع أن تتشارك القيمة`, why: 'العضو العادي لا يشترك بين الكائنات، فيحسب كل كائن لنفسه.', right: String.raw`class A { inline static int total_ = 0; };   // ✓`, avoid: 'إن كان القصد مشاركة القيمة فاجعلها ساكنة.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['استعمل الساكن للمعلومات التي تخص الصنف كله فقط.', 'اجعله <code>private</code> وقدّم دوالًا ساكنة للوصول عند الحاجة.', 'فضّل <code>inline static</code> (C++17) على التعريف الخارجي.', 'ثوابت الصنف تُعلن <code>static constexpr</code>.', 'في العدّادات: زد في كل constructor (بما فيها النسخ والنقل) وأنقص في الـ destructor.', 'احذر من الحالة المشتركة المتغيرة في البرامج متعددة الخيوط.', 'اقرأه بـ <code>Class::member</code> لتُظهر أنه ساكن.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['العضو الساكن له نسخة واحدة مشتركة ويوجد دون كائن.', 'لا يدخل في حجم الكائن، ويُصل إليه بـ <code>Class::name</code>.', 'يُعرَّف بـ <code>inline static</code> أو بتعريف خارجي في <code>.cpp</code>.', 'أشهر استعمالاته: عدّاد الكائنات ومولّد المعرّفات والثوابت والسجلات.', 'يتطلب حذرًا لأنه حالة مشتركة قابلة للتغيير.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الأعضاء الساكنة تحتاج دوالًا تعمل عليها دون كائن. في الدرس القادم، <span class="en">Static Member Functions</span>، نرى كيف تعمل الدالة الساكنة بلا <code>this</code> وماذا تستطيع وماذا لا تستطيع.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>class Dog</code> بعضو ساكن <code>count</code> يزيد في كل constructor. أنشئ ثلاثة كلاب واطبع العدد.',
      hint: 'استعمل <code>inline static</code>.',
      solution: { h: 'الناتج <code>3</code>.', code: String.raw`#include <iostream>
using namespace std;

class Dog {
public:
    inline static int count = 0;
    Dog() { ++count; }
};

int main() {
    Dog a, b, c;
    cout << Dog::count << endl;
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'اكتب <code>class Order</code> بمعرّف فريد يبدأ من 1000. أنشئ ثلاثة طلبات واطبع معرّفاتها.',
      hint: 'عضو ساكن خاص <code>next_</code>.',
      solution: { h: 'الناتج <code>1000 1001 1002</code>.', code: String.raw`#include <iostream>
using namespace std;

class Order {
    inline static int next_ = 1000;
    int id_;
public:
    Order() : id_(next_++) {}
    int id() const { return id_; }
};

int main() {
    Order a, b, c;
    cout << a.id() << " " << b.id() << " " << c.id() << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'عدّل <code>Connection</code> ليعدّ الأحياء بشكل صحيح مع النقل أيضًا (move constructor). ما الذي يجب أن تضيفه؟',
      hint: 'الـ move constructor يُنشئ كائنًا جديدًا أيضًا.',
      solution: { h: 'يجب إضافة <code>Connection(Connection&amp;&amp;) noexcept { ++alive_; ++total_; }</code> أو حذف النقل (<code>= delete</code>) وإلا فقد يتجاوز المترجم العدّاد حين يُنشئ كائنًا بالنقل، فيصبح عدد الأحياء أقل من الواقع بعد الهدم.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'كم نسخة من العضو الساكن توجد؟',
      options: ['واحدة لكل كائن', 'واحدة للصنف كله', 'اثنتان', 'لا شيء'], answer: 1,
      explain: 'نسخة واحدة مشتركة.',
      wrong: { 0: 'هذا للعضو العادي.', 2: 'لا.', 3: 'يوجد حتى بلا كائن.' } },
    { type: 'mcq', q: 'كيف نقرأ ساكنًا عامًا اسمه <code>count</code> في <code>Dog</code> دون كائن؟',
      options: ['<code>Dog.count</code>', '<code>Dog::count</code>', '<code>count</code> فقط', '<code>this-&gt;count</code>'], answer: 1,
      explain: 'نستعمل معامل النطاق.',
      wrong: { 0: 'النقطة للكائنات.', 2: 'خارج الصنف لا يُعرف.', 3: 'لا يوجد this.' } },
    { type: 'tf', q: 'العضو الساكن يزيد حجم كل كائن في الذاكرة.', answer: false,
      explain: 'لا يدخل في حجم الكائن.' },
    { type: 'tf', q: 'الإعلان <code>static int n;</code> داخل الصنف يحجز ذاكرة بنفسه (قبل C++17).', answer: false,
      explain: 'إعلان فقط ويحتاج تعريفًا خارجيًا أو <code>inline</code>.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
class T {
    inline static int n = 5;
    int id_;
public:
    T() : id_(n++) {}
    int id() const { return id_; }
};
int main() {
    T a, b;
    T c;
    cout << a.id() << b.id() << c.id() << endl;
}`,
      options: ['567', '555', '678', '056'], answer: 0,
      explain: 'تبدأ n من 5: a تأخذ 5، b تأخذ 6، c تأخذ 7.',
      wrong: { 1: 'n تزيد.', 2: 'تبدأ من 5.', 3: 'ليست 0.' } },
    { type: 'error', q: 'لماذا يفشل ربط هذا البرنامج (قبل C++17)؟', code: String.raw`class A {
    static int n;
public:
    A() { ++n; }
};
int main() { A a; }`,
      options: ['لأن n خاص', 'لأن n أُعلن ولم يُعرَّف خارج الصنف', 'لأن A بلا destructor', 'لأن main'], answer: 1,
      explain: 'الإعلان وحده لا يحجز ذاكرة.',
      wrong: { 0: 'الصنف يصل إليه.', 2: 'غير لازم.', 3: 'سليم.' } },
    { type: 'complete', q: 'أكمل الكلمة لتعريف عضو ساكن داخل الصنف في C++17.', code: 'class A {\n    ________ static int n = 0;\n};', accepted: ['inline'],
      explain: '<code>inline static</code> تعرّفه داخل الصنف.' },
    { type: 'analysis', q: 'أي قيمة يجب أن تكون ساكنة؟',
      options: ['اسم الطالب', 'رقم التسجيل الخاص بالكائن', 'عدد الطلاب المسجلين الإجمالي', 'درجة الطالب'], answer: 2,
      explain: 'تخص الصنف كله.',
      wrong: { 0: 'يخص الكائن.', 1: 'يخص الكائن.', 3: 'تخص الكائن.' } },
    { type: 'thinking', q: 'لماذا يجب أن يزيد الـ copy constructor العدّاد الساكن؟',
      options: ['لأن النسخ كائن جديد يجب عدّه', 'لتسريع النسخ', 'لأن المترجم يطلب ذلك', 'لأنه static'], answer: 0,
      explain: 'كل كائن جديد (بما فيه النسخ) يغيّر عدد الأحياء.',
      wrong: { 1: 'لا علاقة.', 2: 'لا يطلب.', 3: 'ليس السبب.' } }
  ]
};
