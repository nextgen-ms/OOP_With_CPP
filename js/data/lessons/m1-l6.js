/* Module 01 — Lesson 06: Why Do We Need OOP? */
window.LESSONS['m1-l6'] = {
  ar: 'لماذا نحتاج إلى البرمجة كائنية التوجه؟',
  meta: { min: 28, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'درسنا في الدروس السابقة <strong>ما هي</strong> <span class="en">OOP</span> و<strong>أين تتعثر</strong> البرمجة الإجرائية. بقي السؤال الأهم الذي يطرحه كل مبرمج متأمل: <em>لماذا أتحمل عناء تصميم classes بدل أن أكتب دوالي وأنتهي؟</em>' },
      { t: 'p', h: 'الإجابة الصادقة: لأن <strong>كتابة الكود هي الجزء الأسهل</strong> في حياة أي برنامج. معظم الوقت والتكلفة تُصرف على <strong>فهم الكود وتعديله وصيانته</strong> بعد كتابته، وغالبًا على يد شخص غير كاتبه. وهنا تصنع <span class="en">OOP</span> الفرق.' },
      { t: 'callout', k: 'key', title: 'الفكرة المحورية', h: 'نحتاج <span class="en">OOP</span> لا لأنها تجعل البرنامج يعمل، بل لأنها تجعله <strong>قابلًا للتغيير بأمان</strong> عندما تتغير المتطلبات، وهي تتغير دائمًا.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'p', h: 'بعد هذا الدرس ستكون قادرًا على:' },
      { t: 'ul', items: [
        'ذكر الأسباب الستة الرئيسية لوجود <span class="en">OOP</span> وإعطاء مثال لكل سبب.',
        'شرح مفهوم <span class="en">Invariant</span> ولماذا يحتاج الـ class إلى حمايته.',
        'تقدير أثر تغيير متطلب على الكود في الأسلوبين الإجرائي والكائني.',
        'فهم كيف يسمح <span class="en">Polymorphism</span> بإضافة سلوك جديد دون تعديل الكود القديم.',
        'تحديد متى يكون استخدام <span class="en">OOP</span> مبررًا ومتى يكون تعقيدًا زائدًا.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'الأسباب الستة' },
      { t: 'table', cap: 'من المشكلة إلى الحل', head: ['المشكلة', 'ما تقدمه OOP', 'الأداة'], rows: [
        ['بيانات تُفسَد بتعديلات عشوائية', 'حماية الحالة وفرض قواعد صحتها', '<span class="en">Encapsulation</span> + <code>private</code>'],
        ['تعقيد النظام الكبير', 'تقسيمه إلى كائنات صغيرة بمسؤوليات واضحة', '<span class="en">Classes</span> + <span class="en">Abstraction</span>'],
        ['تغيير متطلب يمس أماكن كثيرة', 'حصر القاعدة في مكان واحد', 'واجهة ثابتة + تنفيذ مخفي'],
        ['تكرار الكود بين أنواع متشابهة', 'مشاركة الكود الأساسي', '<span class="en">Inheritance</span> / <span class="en">Composition</span>'],
        ['إضافة نوع جديد تعني تعديل كل <code>if</code> و<code>switch</code>', 'إضافة class جديد دون لمس القديم', '<span class="en">Polymorphism</span>'],
        ['فريق يعمل على الكود نفسه', 'حدود واضحة تسمح بتقسيم العمل', 'الواجهات (<span class="en">Interfaces</span>)']
      ]},
      { t: 'h3', h: 'ما هو الـ Invariant؟' },
      { t: 'def', term: 'Invariant', h: 'شرط يجب أن يبقى صحيحًا <strong>طوال حياة الكائن</strong>. أمثلة: «رصيد الحساب لا يكون سالبًا»، «عدد العناصر في السلة = مجموع كمياتها»، «السرعة بين 0 و220».' },
      { t: 'p', h: 'في الأسلوب الإجرائي يقع حفظ الـ invariants على عاتق <strong>كل</strong> من يلمس البيانات. في <span class="en">OOP</span> يقع على عاتق <strong>الـ class وحده</strong>، لأنه الوحيد الذي يصل إلى البيانات. وهذا ما يجعل الصحة قابلة للضمان.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: '1) التكلفة الحقيقية للبرمجيات هي الصيانة' },
      { t: 'p', h: 'البرنامج الناجح يعيش سنوات ويُعدَّل مئات المرات. لذلك يُقاس جودة التصميم بسؤال بسيط: <strong>كم مكانًا سأعدّل عندما يتغير هذا المتطلب؟</strong> كلما قل العدد قل احتمال الخطأ.' },
      { t: 'h3', h: '2) إدارة التعقيد' },
      { t: 'p', h: 'عقل الإنسان يستوعب عددًا محدودًا من الأفكار في وقت واحد. تقسيم النظام إلى كائنات يتيح لك التفكير في جزء واحد في كل مرة، مع الثقة بأن الأجزاء الأخرى تؤدي ما وُعدت به عبر واجهاتها (<span class="en">Abstraction</span>).' },
      { t: 'h3', h: '3) التوسع دون كسر' },
      { t: 'p', h: 'يُعرف هذا المبدأ لاحقًا باسم <span class="en">Open/Closed Principle</span>: الكود <strong>مفتوح للتوسعة، مغلق للتعديل</strong>. مثلًا نظام إشعارات يرسل عبر Email، ثم نريد SMS: في الأسلوب الإجرائي نعدّل دالة الإرسال ونضيف فرعًا في <code>switch</code>، وفي <span class="en">OOP</span> نضيف class جديدًا فقط.' },
      { t: 'h3', h: '4) العمل الجماعي' },
      { t: 'p', h: 'عندما تُتفق الواجهة أولًا (ماذا تفعل الـ class)، يستطيع مبرمجان العمل بالتوازي: أحدهما ينفّذ والآخر يستخدم. الحدود بين الـ classes هي حدود بين المسؤوليات.' },
      { t: 'h3', h: 'متى لا نحتاجها؟' },
      { t: 'callout', k: 'warn', title: 'توازن', h: 'لو كان برنامجك 50 سطرًا ولن يتغير، فإضافة classes وواجهات تعقيد بلا مقابل. <span class="en">OOP</span> تدفع ثمنها مقدمًا (تصميم أكثر) لتربح لاحقًا (تغيير أسهل). اربح الصفقة فقط عندما يكون هناك «لاحقًا».' },
      { t: 'table', head: ['', 'المكاسب', 'التكلفة'], rows: [
        ['<span class="en">Encapsulation</span>', 'حماية الصحة، حرية تغيير التنفيذ', 'دوال getters/setters إضافية'],
        ['<span class="en">Inheritance</span>', 'مشاركة الكود', 'اقتران قوي بين الأب والابن'],
        ['<span class="en">Polymorphism</span>', 'توسعة دون تعديل', 'تكلفة وقت تشغيل طفيفة وصعوبة تتبع أحيانًا'],
        ['<span class="en">Abstraction</span>', 'تقليل ما يجب فهمه', 'طبقات إضافية يجب تصميمها بعناية']
      ]}
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm1b-change-ripple', title: 'كم مكانًا سأعدّل؟', cap: 'متطلب «الحساب المجمّد»: أربع دوال إجرائية تحتاج تعديلًا مقابل مكان واحد في class.' },
      { t: 'diagram', id: 'oop-pillars', title: 'الركائز الأربع تخدم هذه الأسباب', cap: 'كل ركيزة تعالج مشكلة محددة من المشكلات المذكورة في الجدول.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'حماية الـ Invariant', code: String.raw`#include <iostream>
using namespace std;

class Thermostat {
    int target_ = 20;                      // invariant: 10 <= target_ <= 30
public:
    bool setTarget(int t) {
        if (t < 10 || t > 30) return false;
        target_ = t;
        return true;
    }
    int target() const { return target_; }
};

int main() {
    Thermostat th;
    th.setTarget(25);
    bool ok = th.setTarget(80);            // مرفوض
    cout << boolalpha << ok << " " << th.target() << endl;
}`,
        output: 'false 25',
        steps: ['الـ invariant: درجة الهدف بين 10 و30، ومكتوب في تعليق بجوار العضو.', '<code>target_</code> private فلا يمكن كتابة قيمة خارج النطاق إلا عبر <code>setTarget</code>.', 'القيمة 80 رُفضت فبقيت 25.'],
        why: 'لو كان العضو public لاحتاج كل كود يستخدم الـ thermostat إلى تذكر النطاق. هنا القاعدة تُفرض تلقائيًا.',
        notes: ['الشرطة السفلية في آخر الاسم (<code>target_</code>) اصطلاح شائع للأعضاء الخاصة.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'تغيير متطلب في مكان واحد', code: String.raw`#include <iostream>
using namespace std;

class Account {
    double balance_ = 0;
    bool frozen_ = false;                  // المتطلب الجديد
public:
    void deposit(double x) { if (x > 0 && !frozen_) balance_ += x; }
    bool withdraw(double x) {
        if (frozen_ || x <= 0 || x > balance_) return false;
        balance_ -= x;
        return true;
    }
    bool transfer(Account& to, double x) {  // تعتمد على withdraw فتستفيد من القاعدة
        if (!withdraw(x)) return false;
        to.deposit(x);
        return true;
    }
    void freeze() { frozen_ = true; }
    double balance() const { return balance_; }
};

int main() {
    Account a, b;
    a.deposit(500);
    a.freeze();
    bool ok = a.transfer(b, 100);
    cout << boolalpha << ok << " " << a.balance() << " " << b.balance() << endl;
}`,
        output: 'false 500 0',
        steps: ['أضفنا <code>frozen_</code> وفحصه في <code>deposit</code> و<code>withdraw</code> فقط.', '<code>transfer</code> لم نعدّلها أصلًا، لكنها استفادت من القاعدة لأنها تستخدم <code>withdraw</code>.', 'التحويل رُفض، ولم يتغير أي رصيد.'],
        why: 'هذا ما يعنيه «حصر القاعدة في مكان واحد»: الدوال الأخرى تبني على الدوال الحارسة، فلا تحتاج لتكرار الفحص.',
        notes: ['لاحظ أن الاستدعاء من الداخل (<code>withdraw</code> داخل <code>transfer</code>) يمر بالقواعد نفسها.'] },
      { t: 'code', level: 'ADVANCED', title: 'إضافة نوع جديد دون تعديل الكود القديم', code: String.raw`#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

class Notifier {                           // الواجهة
public:
    virtual ~Notifier() = default;
    virtual void send(const string& msg) const = 0;
};

class EmailNotifier : public Notifier {
public:
    void send(const string& msg) const override { cout << "[Email] " << msg << endl; }
};

class SmsNotifier : public Notifier {      // نوع جديد: لم نلمس أي كود قديم
public:
    void send(const string& msg) const override { cout << "[SMS] " << msg << endl; }
};

void broadcast(const vector<unique_ptr<Notifier>>& all, const string& msg) {
    for (const auto& n : all) n->send(msg);   // لا يعرف أي نوع
}

int main() {
    vector<unique_ptr<Notifier>> all;
    all.push_back(make_unique<EmailNotifier>());
    all.push_back(make_unique<SmsNotifier>());
    broadcast(all, "Server restarted");
}`,
        output: '[Email] Server restarted\n[SMS] Server restarted',
        steps: ['<code>Notifier</code> يعرّف العقد: أي نوع إشعار يجب أن يملك <code>send</code>.', '<code>broadcast</code> تتعامل مع الواجهة فقط ولا تعرف الأنواع الفعلية.', 'إضافة <code>SmsNotifier</code> لم تتطلب أي تعديل في <code>broadcast</code> ولا في <code>EmailNotifier</code>.', 'الـ destructor الافتراضي (virtual) ضروري عند الحذف عبر مؤشر للأب، وسنشرحه في وحدة الـ Polymorphism.'],
        why: 'في الأسلوب الإجرائي كانت <code>broadcast</code> ستحتوي <code>switch</code> على نوع الإشعار، ويُعدَّل عند كل نوع جديد.',
        notes: ['لا تقلق من <code>virtual</code> و<code>unique_ptr</code> الآن؛ المقصود رؤية الفكرة، والتفاصيل في وحدات لاحقة.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'اتفاق الفريق على واجهة', code: String.raw`#include <iostream>
#include <string>
using namespace std;

// المبرمج A يعرّف الواجهة ويتفق عليها مع B
class PaymentGateway {
public:
    virtual ~PaymentGateway() = default;
    virtual bool charge(const string& card, double amount) = 0;
};

// المبرمج B ينفّذها لاحقًا، وفي الأثناء يستخدمها A مع نسخة تجريبية
class FakeGateway : public PaymentGateway {
public:
    bool charge(const string& card, double amount) override {
        cout << "Fake charge " << amount << " on " << card << endl;
        return amount < 1000;
    }
};

class Checkout {
    PaymentGateway& gateway_;
public:
    explicit Checkout(PaymentGateway& g) : gateway_(g) {}
    bool pay(const string& card, double total) { return gateway_.charge(card, total); }
};

int main() {
    FakeGateway fake;
    Checkout c(fake);
    cout << boolalpha << c.pay("4111-XXXX", 250.0) << endl;
}`,
        output: 'Fake charge 250 on 4111-XXXX\ntrue',
        steps: ['<code>PaymentGateway</code> هو العقد المتفق عليه بين الفريقين.', '<code>Checkout</code> يعتمد على الواجهة وليس على بوابة دفع حقيقية.', 'يمكن اختبار <code>Checkout</code> بنسخة تجريبية قبل أن تكتمل البوابة الحقيقية.', 'عند اكتمال التنفيذ الحقيقي يُمرَّر بدل <code>FakeGateway</code> دون تعديل <code>Checkout</code>.'],
        why: 'الواجهة تفصل بين فريقين زمنيًا وتقنيًا، وتجعل الاختبار أسهل.',
        notes: ['الاعتماد على الواجهة بدل التنفيذ هو أساس مبدأ <span class="en">Dependency Inversion</span> وهو مبدأ عام في التصميم الجيد.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'إضافة نوع إشعار جديد', head: ['', 'إجرائي (switch)', 'كائني (polymorphism)'], rows: [
        ['ما نعدّله', 'دالة الإرسال + كل <code>switch</code> مشابه', 'نضيف class جديدًا فقط'],
        ['خطر كسر الكود القديم', 'مرتفع', 'منخفض'],
        ['الاختبار', 'نعيد اختبار الدالة كلها', 'نختبر الـ class الجديد منفردًا'],
        ['الأنسب لـ', 'أنواع قليلة وثابتة', 'أنواع تزيد مع الوقت']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'bank', t: 'البنوك', h: 'قواعد صارمة على الأرصدة تُفرض في class الحساب، فلا يستطيع أي كود آخر تجاوزها.' },
        { ic: 'cart', t: 'المتاجر', h: 'طرق دفع وشحن تتزايد؛ polymorphism تتيح إضافة طريقة جديدة دون المساس بما يعمل.' },
        { ic: 'users', t: 'فرق كبيرة', h: 'كل فريق يملك مجموعة classes وواجهات واضحة، فيقل التعارض عند الدمج.' },
        { ic: 'shapes', t: 'الألعاب', h: 'عشرات أنواع الأعداء تشترك في واجهة واحدة، فتُضاف أنواع جديدة بسهولة.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Thermostat {
public:
    int target = 20;                      // لا حماية
};
// في أي مكان:
th.target = 500;                          // قيمة مستحيلة`, why: 'الـ invariant (10 إلى 30) لا يحميه أحد؛ يستطيع أي كود كسره، ويصعب معرفة من فعل ذلك.', right: String.raw`class Thermostat {
    int target_ = 20;
public:
    bool setTarget(int t) {
        if (t < 10 || t > 30) return false;
        target_ = t; return true;
    }
    int target() const { return target_; }
};`, avoid: 'عند تصميم أي class اسأل: ما الشروط التي يجب أن تبقى صحيحة دائمًا؟ ثم اجعل الـ class وحده مسؤولًا عنها.' },
      { t: 'fix', wrong: String.raw`void notify(const string& type, const string& msg) {
    if (type == "email")      sendEmail(msg);
    else if (type == "sms")   sendSms(msg);
    // كل نوع جديد = تعديل هذه الدالة (وغيرها)
}`, why: 'سلسلة <code>if/else</code> على الأنواع تتكرر في أماكن كثيرة، وكل نوع جديد يستلزم البحث عنها جميعًا، ونسيان واحدة يسبب خطأ صامتًا.', right: String.raw`class Notifier {
public:
    virtual ~Notifier() = default;
    virtual void send(const string& msg) const = 0;
};
// نوع جديد = class جديد يرث من Notifier`, avoid: 'إذا لاحظت <code>switch</code> أو <code>if</code> متكررة على «نوع» الكائن، ففكر في polymorphism.' },
      { t: 'fix', wrong: String.raw`// "كل شيء class" حتى المشاكل الصغيرة
class Adder { public: int add(int a, int b) { return a + b; } };
Adder adder; int r = adder.add(2, 3);`, why: 'class بلا حالة ولا invariants لا يضيف شيئًا؛ هذا تعقيد زائد ينتج عن تطبيق OOP بالإكراه.', right: String.raw`int add(int a, int b) { return a + b; }   // دالة عادية تكفي
int r = add(2, 3);`, avoid: 'اسأل: هل هناك حالة تتغير وقواعد تحتاج حماية؟ إن لم يكن فاستخدم دالة عادية.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'عرّف الـ invariants قبل كتابة الـ class واكتبها كتعليق بجوار الأعضاء.',
        'قيّم أي تصميم بسؤال: كم مكانًا سأعدّل إذا تغيّر هذا المتطلب؟',
        'اجعل الواجهة العامة صغيرة ومستقرة، والتنفيذ حرًّا في التغيّر.',
        'استبدل سلاسل <code>if/switch</code> على النوع بـ polymorphism عندما تتكاثر الأنواع.',
        'لا تُنشئ class إلا إذا كانت له حالة أو مسؤولية تستحق الحماية.',
        'اتفق على الواجهات أولًا في الفرق، ثم وزّعوا التنفيذ.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'نحتاج <span class="en">OOP</span> لأن الصيانة والتغيير هما التكلفة الحقيقية للبرمجيات.',
        'الستة: حماية الحالة، إدارة التعقيد، تغيير في مكان واحد، إعادة الاستخدام، التوسعة، العمل الجماعي.',
        'الـ <span class="en">invariant</span> شرط ثابت الصحة، والـ class هو حارسه.',
        'Polymorphism تتيح إضافة أنواع دون تعديل الكود القديم (مفتوح للتوسعة، مغلق للتعديل).',
        'الواجهات تفصل بين الفرق وتسهّل الاختبار.',
        'للمشكلات الصغيرة والثابتة دالة عادية قد تكون الأفضل.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'thinking', level: 'مبتدئ', q: 'اكتب ثلاثة invariants لـ <code>class ShoppingCart</code> (سلة تسوق) وبيّن لماذا يصعب ضمانها لو كانت بيانات السلة public.',
      hint: 'فكر في الكمية والإجمالي وعدد العناصر.',
      solution: { h: 'أمثلة: (1) لا كمية سالبة أو صفرية لأي عنصر. (2) الإجمالي يساوي مجموع (السعر × الكمية) دائمًا. (3) لا يتجاوز عدد العناصر حدًا معينًا. لو كانت البيانات public لاستطاع أي كود تعديل الكمية دون تحديث الإجمالي، فينكسر الشرط (2) دون أن يعلم أحد.' } },
    { type: 'practical', level: 'متوسط', q: 'أضف إلى <code>Notifier</code> نوعًا ثالثًا <code>PushNotifier</code> يطبع <code>[Push] msg</code>، ثم أضفه إلى الـ vector في <code>main</code>. ما عدد الدوال القديمة التي احتجت تعديلها؟',
      hint: 'ورّث من <code>Notifier</code> ونفّذ <code>send</code>.',
      solution: { h: 'لا دالة قديمة تحتاج تعديلًا (الصفر)؛ فقط أضفنا class جديدًا وسطرًا في <code>main</code> لإنشائه.', code: String.raw`class PushNotifier : public Notifier {
public:
    void send(const string& msg) const override { cout << "[Push] " << msg << endl; }
};

// في main:
all.push_back(make_unique<PushNotifier>());` } },
    { type: 'analysis', level: 'متقدم', q: 'حلّل التصميم: ما الذي يضمنه الكود التالي وما الذي لا يضمنه؟',
      code: String.raw`class Temperature {
    double celsius_;
public:
    explicit Temperature(double c) : celsius_(c) {}
    double celsius() const { return celsius_; }
    void setCelsius(double c) { celsius_ = c; }
};`,
      hint: 'هل هناك أي شرط على القيم؟ ماذا لو أُدخلت −500؟',
      solution: { h: 'يضمن أن الحقل لا يُعدَّل إلا عبر الدوال، لكن لا يوجد أي invariant: يمكن وضع −500 مئوية (أقل من الصفر المطلق −273.15). الأفضل رفض القيم الأدنى من −273.15 في الـ constructor وفي <code>setCelsius</code>. الـ private وحده لا يكفي إن لم تكن هناك قاعدة تُفرض.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما التكلفة الأكبر عادةً في عمر البرنامج؟', options: ['كتابة النسخة الأولى', 'الصيانة والتعديل لاحقًا', 'شراء المترجم', 'اختيار اسم المشروع'], answer: 1,
      explain: 'البرنامج يُكتب مرة ويُعدَّل مرات كثيرة، وأغلب الجهد يذهب في فهم الكود الموجود وتعديله بأمان.',
      wrong: { 0: 'الكتابة الأولى جزء صغير نسبيًا من العمر الكلي.', 2: 'المترجمات الرئيسية مجانية غالبًا.', 3: 'لا علاقة له بالتكلفة.' } },
    { type: 'mcq', q: 'ما الـ <span class="en">Invariant</span>؟', options: ['دالة لا ترجع قيمة', 'شرط يجب أن يبقى صحيحًا طوال حياة الكائن', 'نوع بيانات ثابت الحجم', 'متغير static'], answer: 1,
      explain: 'مثل «الرصيد لا يكون سالبًا». الـ class مسؤول عن الحفاظ عليه عند كل تعديل.',
      wrong: { 0: 'هذا وصف للدالة من نوع void.', 2: 'لا علاقة له بحجم النوع.', 3: 'static مفهوم مختلف نتعلمه لاحقًا.' } },
    { type: 'tf', q: 'تطبيق OOP يضمن دائمًا برنامجًا أسرع في التنفيذ.', answer: false, explain: 'فائدتها الأساسية هي سهولة الفهم والصيانة والتوسعة، لا السرعة، وقد تضيف تكلفة طفيفة أحيانًا (مثل virtual).' },
    { type: 'tf', q: 'إضافة نوع جديد في تصميم polymorphic قد لا تتطلب تعديل الكود القديم.', answer: true, explain: 'إذا كان الكود القديم يتعامل مع الواجهة فقط، يكفي إضافة class جديد ينفّذها.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`class Counter {
    int n_ = 0;
public:
    bool add(int x) { if (x < 0) return false; n_ += x; return true; }
    int value() const { return n_; }
};
int main() {
    Counter c;
    c.add(5);
    c.add(-2);
    c.add(3);
    cout << c.value();
}`, options: ['6', '8', '5', '10'], answer: 1,
      explain: 'القيمة −2 مرفوضة (invariant: لا إضافة سالبة)، فيكون المجموع 5 + 3 = 8.',
      wrong: { 0: 'هذا لو حُسبت −2 فعلًا (5 − 2 + 3).', 2: 'نسيت الإضافة الأخيرة 3.', 3: 'لا مبرر لهذا الناتج.' } },
    { type: 'error', q: 'ما العيب التصميمي في هذا الكود بالنسبة لإضافة أنواع جديدة؟', code: String.raw`double area(const string& kind, double a, double b) {
    if (kind == "rect")        return a * b;
    else if (kind == "circle") return 3.14159 * a * a;
    return 0;
}`, options: ['لا يوجد return في كل المسارات', 'كل نوع جديد يستلزم تعديل هذه الدالة (وأي دالة مشابهة)', 'يجب أن تكون الدالة void', 'المقارنة بين النصوص غير مسموحة'], answer: 1,
      explain: 'تكرار الفحص على «النوع» يجعل كل إضافة تعديلًا في كود قديم. polymorphism تحل ذلك بإضافة class.',
      wrong: { 0: 'هناك return نهائي.', 2: 'الدالة ترجع قيمة double بشكل صحيح.', 3: 'مقارنة string مسموحة في C++.' } },
    { type: 'complete', q: 'أكمل الكلمة المناسبة لحماية الحالة من الخارج:', code: String.raw`class Account {
____:
    double balance_ = 0;
public:
    double balance() const { return balance_; }
};`, accepted: ['private', 'private:'], explain: 'القسم <code>private</code> يمنع الوصول المباشر للعضو من خارج الـ class.' },
    { type: 'analysis', q: 'لماذا لم نحتج لتعديل <code>transfer</code> عند إضافة قاعدة الحساب المجمّد؟', code: String.raw`bool transfer(Account& to, double x) {
    if (!withdraw(x)) return false;
    to.deposit(x);
    return true;
}`, options: ['لأن transfer لا تتعامل مع الأرصدة', 'لأنها تستدعي withdraw وdeposit اللتين تفرضان القاعدة أصلًا', 'لأن القاعدة لا تنطبق على التحويلات', 'لأن المترجم يضيف القاعدة تلقائيًا'], answer: 1,
      explain: 'الدوال الحارسة تحمل القاعدة، وأي دالة تبني عليها تستفيد منها دون تكرار.',
      wrong: { 0: 'بل تتعامل معها عبر الدالتين الأخريين.', 2: 'القاعدة تنطبق وتعمل فعلًا.', 3: 'المترجم لا يضيف قواعد العمل.' } },
    { type: 'thinking', q: 'برنامج صغير يقرأ ملفًا نصيًا ويطبع عدد أسطره ولن يتغير. أي تصميم أنسب؟', options: ['hierarchy من خمسة classes', 'دالة أو اثنتان إجرائيتان', 'class لكل حرف في الملف', 'واجهة وثلاث تنفيذات'], answer: 1,
      explain: 'المشكلة صغيرة وثابتة وبلا كيانات ذات حالة؛ فالحل البسيط أفضل، وOOP تدفع تكلفتها مقدمًا دون مكسب.',
      wrong: { 0: 'تعقيد زائد بلا مبرر.', 2: 'تقسيم مفرط بلا معنى.', 3: 'لا حاجة لتعدد التنفيذات هنا.' } }
  ]
};
