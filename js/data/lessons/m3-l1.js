/* Module 03 — Lesson 1: Introduction to Constructors */
window.LESSONS['m3-l1'] = {
  ar: 'مقدمة في الـ Constructors',
  meta: { min: 28, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'في الوحدة الثانية بنينا أصنافًا كاملة: حقول خاصة، ودوال أعضاء، وتحكمًا في الوصول. لكن كل أمثلتنا كانت تخفي مشكلة صامتة: <strong>ماذا يحدث في اللحظة الأولى من حياة الكائن؟</strong> عندما تكتب <code>Account a;</code> تُحجز له مساحة في الذاكرة، لكن محتوى هذه المساحة قد يكون بقايا عشوائية من استخدام سابق. فإذا استدعيت <code>a.balance()</code> قبل أن تضع قيمة، فقد تحصل على أي رقم.' },
      { t: 'p', h: 'الحل الساذج أن نكتب دالة <code>init()</code> ونذكّر أنفسنا باستدعائها بعد كل تعريف. هذا حل هش: يكفي أن ينسى مبرمج واحد في مكان واحد ليصبح لدينا كائن «نصف مبني» يعمل بقيم عشوائية. لغة C++ تعطيك حلًا أقوى: دالة خاصة اسمها <span class="en">Constructor</span> تُنفَّذ <strong>تلقائيًا</strong> لحظة ولادة الكائن، ولا يمكن للمبرمج أن يتجاوزها.' },
      { t: 'p', h: 'هذا الدرس هو مدخل الوحدة الثالثة: ما هو الـ constructor، ما قواعد كتابته، متى يُستدعى بالضبط، ولماذا يُعد أهم أداة لضمان أن كل كائن يولد في <span class="en">valid state</span>. في الدرسين التاليين سنفصّل نوعيه الأساسيين: الـ default والـ parameterized.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'تعريف الـ <span class="en">Constructor</span> وذكر قواعد كتابته: نفس اسم الـ class، بلا نوع إرجاع، واستدعاء تلقائي.',
        'شرح مراحل إنشاء الكائن: حجز الذاكرة ثم تنفيذ الـ constructor ثم الاستخدام.',
        'تحديد المواضع التي يُستدعى فيها الـ constructor: كائن عام، محلي، داخل مصفوفة، على الـ heap.',
        'التمييز بين تعريف مؤشر أو مرجع (لا ينشئ كائنًا) وتعريف كائن فعلي.',
        'تفسير لماذا يتفوق الـ constructor على نمط <code>init()</code> المنفصل.',
        'استخدام الـ constructor لفرض <span class="en">invariants</span> وإعطاء الكائن حالة ابتدائية سليمة.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'ما هو الـ Constructor؟' },
      { t: 'def', term: 'Constructor', h: 'دالة عضو خاصة تُستدعى <strong>تلقائيًا مرة واحدة</strong> عند إنشاء كل كائن من الـ class، ومهمتها وضع الكائن في حالة ابتدائية صالحة قبل أن يراه أي كود آخر.' },
      { t: 'h3', h: 'قواعد كتابته' },
      { t: 'ul', items: [
        '<strong>الاسم</strong> مطابق تمامًا لاسم الـ class (بما في ذلك حالة الأحرف).',
        '<strong>بلا نوع إرجاع</strong>، ولا حتى <code>void</code>. كتابة <code>void</code> تحوّله إلى دالة عادية تصادف أن اسمها مثل الـ class.',
        '<strong>يُستدعى تلقائيًا</strong> من المترجم، ولا يمكنك استدعاؤه يدويًا على كائن موجود.',
        '<strong>يمكن أن يكون له معاملات</strong> وأن يتعدد (overloading)، وهذا ما سنراه في الدروس القادمة.',
        'لا يمكن أن يكون <code>virtual</code> ولا <code>static</code> ولا <code>const</code>.',
        'عادة يكون في قسم <code>public</code> ليتمكن الآخرون من إنشاء كائنات، وإذا وضعته <code>private</code> فأنت تمنع الإنشاء من الخارج عن قصد.'
      ]},
      { t: 'h3', h: 'أين يُستدعى؟' },
      { t: 'p', h: 'كلما وُجد <strong>كائن جديد</strong> وُجد استدعاء constructor واحد له، بغض النظر عن مكان تخزينه:' },
      { t: 'ul', items: [
        'كائن <strong>عام</strong> (global): يُبنى قبل بدء <code>main</code>.',
        'كائن <strong>محلي</strong> (local): يُبنى عند وصول التنفيذ إلى سطر تعريفه.',
        'عنصر في <strong>مصفوفة</strong>: يُستدعى constructor لكل عنصر على حدة بترتيب الفهارس.',
        'كائن على الـ <strong>heap</strong>: يُبنى عند <code>new</code> بعد حجز الذاكرة.',
        'عضو داخل كائن آخر: يُبنى قبل أن ينفذ جسم constructor الكائن الحاوي.'
      ]},
      { t: 'callout', k: 'key', title: 'قاعدة ذهبية', h: 'لا كائن بلا constructor. إن لم تكتب أنت واحدًا فالمترجم يولّد لك constructor ضمنيًا في حالات معينة (سنفصلها في الدرس القادم)، لكن عملية البناء نفسها تحدث دائمًا.' },
      { t: 'h3', h: 'مفهوم الـ Valid State' },
      { t: 'p', h: 'الـ <span class="en">invariant</span> هو شرط يجب أن يبقى صحيحًا طوال حياة الكائن: «الرصيد لا يقل عن صفر»، «الساعة بين 0 و23»، «المؤشر إما <code>nullptr</code> وإما يشير إلى ذاكرة صالحة». الـ constructor هو المكان الوحيد الذي <strong>يُنشئ</strong> هذه الحقيقة لأول مرة، والدوال الأخرى مهمتها فقط <strong>الحفاظ</strong> عليها. من دون constructor جيد لا يوجد شيء تحافظ عليه الدوال.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'ماذا يحدث فعلًا عند تعريف كائن؟' },
      { t: 'p', h: 'عندما يصل التنفيذ إلى سطر مثل <code>Account a;</code> تحدث ثلاث خطوات مرتبة: (1) تُحجز مساحة بحجم <code>sizeof(Account)</code> في المكان المناسب، (2) تُنفَّذ دالة البناء على تلك المساحة، (3) يصبح الاسم <code>a</code> يشير إلى كائن حي. الخطوة الثانية هي التي تحول «بايتات بلا معنى» إلى «كائن له حالة». وإن كانت المساحة محجوزة فقط، ولم يعمل الـ constructor، فنحن أمام ما تسميه المعايير <em>storage</em> وليس <em>object</em>.' },
      { t: 'h3', h: 'المؤشرات والمراجع لا تنشئ كائنات' },
      { t: 'p', h: 'السطر <code>Account* p;</code> ينشئ <strong>مؤشرًا</strong> فقط، أي متغيرًا يحمل عنوانًا. لا يوجد <code>Account</code> هنا، فلا constructor. وكذلك <code>Account&amp; r = a;</code> ينشئ اسمًا بديلًا لكائن موجود. وتمرير كائن إلى دالة بالمرجع أو بالمؤشر لا يبني كائنًا جديدًا، بينما التمرير <em>بالقيمة</em> يبني نسخة بواسطة <span class="en">copy constructor</span> (درس لاحق).' },
      { t: 'h3', h: 'لماذا لا تكفي دالة init()؟' },
      { t: 'table', head: ['المعيار', 'Constructor', 'دالة <code>init()</code> منفصلة'], rows: [
        ['من يستدعيها؟', 'المترجم تلقائيًا', 'المبرمج يدويًا'],
        ['احتمال النسيان', 'مستحيل', 'وارد في كل مكان يُعرَّف فيه كائن'],
        ['حالة الكائن بين التعريف والاستدعاء', 'لا توجد فترة غير صالحة', 'كائن نصف مبني قد يُستخدم بالخطأ'],
        ['تهيئة أعضاء <code>const</code> والمراجع', 'ممكنة (initialization list)', 'غير ممكنة، فالتهيئة لا تكون بالإسناد'],
        ['الاستدعاء مرتين', 'غير ممكن', 'ممكن ويفسد الحالة']
      ]},
      { t: 'p', h: 'يُسمى نمط <code>init()</code> هذا <strong>التهيئة على مرحلتين</strong> (two-phase initialization)، وهو من أشهر مصادر الأخطاء في الأكواد القديمة. عندما تجد نفسك تكتب دالة اسمها <code>init</code> أو <code>setup</code> أو <code>open</code> يجب استدعاؤها بعد التعريف، فاعرف أن شيئًا من مسؤولية الـ constructor قد تسرّب إلى الخارج.' },
      { t: 'h3', h: 'ماذا لو فشلت التهيئة؟' },
      { t: 'p', h: 'الـ constructor لا يملك قيمة إرجاع تُبلّغ الفشل. لذلك لديه خياران: أن <strong>يصحّح</strong> القيمة بصمت (مثل تحويل الرقم السالب إلى صفر)، أو أن <strong>يرمي استثناء</strong> (<span class="en">exception</span>) فيُلغى بناء الكائن بالكامل ولا يصل إلى المستخدم أي كائن معطوب. الخيار الثاني أنظف عندما تكون القيمة الخاطئة خطأ برمجيًا حقيقيًا، وسنرى مثالًا عليه في هذا الدرس.' },
      { t: 'callout', k: 'tip', title: 'فكرة التصميم', h: 'اجعل من المستحيل بناء كائن غير صالح، بدل أن تطلب من كل دالة أن تتحقق من صلاحيته في كل مرة.' },
      { t: 'callout', k: 'warn', title: 'ترتيب البناء', h: 'أعضاء الـ class من نوع class آخر تُبنى <strong>قبل</strong> دخول جسم الـ constructor، لا بعده. هذه نقطة محورية ستتضح في درس الـ Initialization List.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm3a-ctor-lifecycle', title: 'من التصريح إلى كائن صالح', cap: 'الـ constructor هو الفجوة الوحيدة بين وجود الذاكرة وصلاحية الكائن، ولا يصل إليها أي كود خارجي.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'أول constructor: يعمل دون أن تستدعيه', code: String.raw`#include <iostream>
using namespace std;

class Greeter {
public:
    Greeter() {                           // constructor: اسمه كاسم الـ class
        cout << "Greeter created" << endl;
    }
    void hello() const { cout << "hello" << endl; }
};

int main() {
    cout << "before" << endl;
    Greeter g;                            // هنا يُستدعى الـ constructor تلقائيًا
    cout << "after" << endl;
    g.hello();
}`,
        output: 'before\nGreeter created\nafter\nhello',
        steps: ['الـ constructor <code>Greeter()</code> بلا نوع إرجاع واسمه كاسم الـ class.', 'طُبعت كلمة <code>before</code> أولًا لأننا لم نعرّف الكائن بعد.', 'السطر <code>Greeter g;</code> لم يحتوِ أي استدعاء ظاهر، ومع ذلك ظهرت رسالة الإنشاء: المترجم استدعى الـ constructor.', 'بعده طُبعت <code>after</code> ثم استدعينا <code>hello()</code> الذي هو دالة عادية.'],
        why: 'نريد أن نرى بالعين أن الاستدعاء يحدث تلقائيًا وفي لحظة التعريف تحديدًا، لا قبلها ولا بعدها.',
        notes: ['لا حاجة لكتابة <code>g.Greeter()</code> وهو في الواقع خطأ ترجمة.', 'طباعة رسالة داخل الـ constructor أسلوب ممتاز للتعلم، لكنها لا تُستخدم في الكود الحقيقي إلا لأغراض التتبع.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'أين ومتى يُستدعى؟ عام ومحلي ومصفوفة وheap', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Tag {
    string name_;
public:
    Tag(const string& n) {
        name_ = n;
        cout << "ctor " << name_ << endl;
    }
};

Tag globalTag("global");                  // كائن عام

int main() {
    cout << "main begins" << endl;
    Tag local("local");                   // كائن محلي
    Tag arr[2] = { Tag("a0"), Tag("a1") };// عنصران في مصفوفة
    Tag* p = new Tag("heap");             // كائن على الـ heap
    delete p;
    cout << "main ends" << endl;
}`,
        output: 'ctor global\nmain begins\nctor local\nctor a0\nctor a1\nctor heap\nmain ends',
        steps: ['الكائن العام <code>globalTag</code> بُني <strong>قبل</strong> أن يبدأ <code>main</code>، لذلك ظهر أول سطر قبل <code>main begins</code>.', 'الكائن المحلي بُني عند وصول التنفيذ إلى سطر تعريفه.', 'المصفوفة استدعت constructor لكل عنصر بالترتيب: <code>a0</code> ثم <code>a1</code>.', 'الـ <code>new</code> يحجز ذاكرة على الـ heap ثم ينفذ الـ constructor على تلك الذاكرة.', 'لا توجد رسائل هدم لأننا لم نكتب destructors بعد (درس لاحق).'],
        why: 'كي نكوّن قاعدة ذهنية: كل كائن، بغض النظر عن مكانه، له بناء واحد في لحظة محددة يمكن التنبؤ بها.',
        notes: ['ترتيب بناء الكائنات العامة بين ملفات مختلفة غير مضمون، فتجنب جعل بعضها يعتمد على بعض.', 'هنا لم نستخدم <code>name_(n)</code> في initialization list بل الإسناد داخل الجسم، لأن تلك القائمة موضوع الدرس الخامس.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'مؤشر ومرجع ليسا كائنين جديدين', code: String.raw`#include <iostream>
using namespace std;

int created = 0;                          // عداد بسيط لعدد مرات البناء

class Probe {
public:
    Probe() { ++created; }
};

int main() {
    Probe a;                              // كائن حقيقي: بناء واحد
    Probe* p = nullptr;                   // مؤشر فقط: لا كائن
    Probe& r = a;                         // اسم بديل: لا كائن
    Probe arr[3];                         // ثلاثة كائنات
    cout << created << endl;

    Probe* h = new Probe;                 // كائن رابع على الـ heap
    cout << created << endl;

    delete h;
    (void)p; (void)r;                     // لإسكات تحذير عدم الاستخدام
}`,
        output: '4\n5',
        steps: ['<code>Probe a;</code> يرفع العداد إلى 1.', 'تعريف المؤشر والمرجع لم يستدعِ أي constructor، فبقي العداد كما هو.', 'المصفوفة بنت ثلاثة كائنات فصار العداد 4.', 'بعد <code>new Probe</code> صار العداد 5.'],
        why: 'نفرّق بين «اسم يشير إلى كائن» و«كائن جديد». الأول لا يعني بناء، والثاني دائمًا يعني استدعاء constructor.',
        notes: ['العداد العام هنا للتبسيط فقط. الطريقة الأنظف هي عضو <code>static</code>.'] },
      { t: 'code', level: 'ADVANCED', title: 'الـ constructor يمنع ولادة كائن غير صالح', code: String.raw`#include <iostream>
#include <stdexcept>
using namespace std;

class Percentage {
    int value_;
public:
    Percentage(int v) {
        if (v < 0 || v > 100)
            throw invalid_argument("percentage out of range");
        value_ = v;
    }
    int value() const { return value_; }
};

int main() {
    try {
        Percentage ok(80);
        cout << "ok = " << ok.value() << endl;
        Percentage bad(150);              // يرمي استثناءً قبل أن يكتمل الكائن
        cout << "unreachable" << endl;
    } catch (const invalid_argument& e) {
        cout << "error: " << e.what() << endl;
    }
}`,
        output: 'ok = 80\nerror: percentage out of range',
        steps: ['الـ constructor يتحقق أن القيمة بين 0 و100، ثم يخزنها.', 'الكائن <code>ok</code> بُني بنجاح وطبعنا قيمته.', 'عند <code>bad(150)</code> رمى الـ constructor استثناءً، فلم يكتمل بناء الكائن ولا يمكن استخدامه.', 'الانتقال إلى <code>catch</code> تجاوز السطر الذي يطبع <code>unreachable</code>.'],
        why: 'هكذا يتحول الـ invariant من وعد في التعليقات إلى قاعدة يفرضها الكود نفسه: لا يوجد كائن <code>Percentage</code> خارج المجال 0..100.',
        notes: ['الاستثناءات موضوع وحدة لاحقة، يكفي هنا أن تعرف أنها تلغي ولادة الكائن.', 'خيار بديل هو تصحيح القيمة بصمت، لكنه يخفي الخطأ عن المستدعي.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'طلب شراء يولد بحالة ابتدائية جاهزة', code: String.raw`#include <iostream>
#include <string>
using namespace std;

int nextOrderId = 1001;                   // مولّد أرقام الطلبات

class Order {
    int id_;
    string status_;
    double total_;
public:
    Order() {
        id_ = nextOrderId++;              // رقم فريد لكل طلب
        status_ = "NEW";                  // حالة ابتدائية ثابتة
        total_ = 0;                       // لا قيمة عشوائية أبدًا
    }
    void addItem(double price) {
        if (price > 0) total_ += price;
    }
    void print() const {
        cout << "Order #" << id_ << " [" << status_ << "] total=" << total_ << endl;
    }
};

int main() {
    Order a;
    Order b;
    a.addItem(25.5);
    a.addItem(10);
    b.addItem(-3);                        // سعر سالب يُتجاهل
    a.print();
    b.print();
}`,
        output: 'Order #1001 [NEW] total=35.5\nOrder #1002 [NEW] total=0',
        steps: ['كل <code>Order</code> يمر عبر الـ constructor الذي يعطيه رقمًا فريدًا ويضبط الحالة والمجموع.', 'لا يحتاج المستخدم إلى أن يتذكر شيئًا: يكتب <code>Order a;</code> فيحصل على طلب جاهز.', 'الدالة <code>addItem</code> تفترض أن <code>total_</code> قيمة سليمة ولا تتحقق من وجودها.', 'الطلب الثاني لم يتلقَّ أي بند صالح فبقي مجموعه 0.'],
        why: 'الـ constructor هنا يحمل سياسة العمل: كل طلب جديد يبدأ بحالة NEW ورقم جديد. تغيير هذه السياسة يتم في مكان واحد.',
        notes: ['في الكود الحقيقي نفضل <code>static</code> داخل الـ class بدل متغير عام.', 'سنرى في الدرس الثالث كيف نمرر بيانات ابتدائية مثل اسم العميل عبر وسائط الـ constructor.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'الـ constructor مقارنةً بالبدائل الشائعة لتهيئة الكائن', head: ['الجانب', 'Constructor', 'دالة <code>init()</code>', 'Default member initializer'], rows: [
        ['الاستدعاء', 'تلقائي', 'يدوي', 'تلقائي'],
        ['يسمح بمنطق وتحقق', 'نعم', 'نعم', 'لا (قيمة ثابتة فقط)'],
        ['يمنع كائنًا غير صالح', 'نعم', 'لا', 'جزئيًا (قيم افتراضية فقط)'],
        ['تهيئة <code>const</code> والمراجع', 'نعم', 'لا', 'نعم'],
        ['يمكن استدعاؤه على كائن موجود', 'لا', 'نعم (وقد يفسد الحالة)', 'لا'],
        ['الاستخدام النموذجي', 'فرض الـ invariants وقيم الإنشاء', 'يُتجنب غالبًا', 'قيم افتراضية بسيطة للأعضاء']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'bank', t: 'الحسابات المصرفية', h: 'كل حساب يولد برصيد ابتدائي صالح وحالة «نشط»، ولا يمكن أن يوجد حساب برصيد غير معرّف.' },
        { ic: 'cart', t: 'الطلبات والفواتير', h: 'رقم فريد وحالة NEW ومجموع صفر عند الإنشاء، فلا يبدأ أي طلب بحالة غامضة.' },
        { ic: 'cpu', t: 'الموارد والملفات', h: 'ملف أو اتصال يُفتح عند الإنشاء، فلا يوجد كائن «اتصال» غير متصل ينتظر استدعاء <code>open()</code>.' },
        { ic: 'school', t: 'سجلات الطلاب', h: 'اسم غير فارغ ومعدل ضمن المجال المسموح، يُفحصان لحظة الإنشاء مرة واحدة.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Counter {
    int n;
public:
    void Counter() { n = 0; }          // ✗ ليس constructor: له نوع إرجاع
    int get() const { return n; }
};

int main() {
    Counter c;                         // لا constructor مكتوب، فـ n بقيمة غير معرّفة
    std::cout << c.get();              // سلوك غير معرّف
}`, why: 'وضع <code>void</code> قبل الاسم يجعل الدالة عادية تمامًا، فلا تُستدعى تلقائيًا، ويبقى <code>n</code> بلا تهيئة.', right: String.raw`class Counter {
    int n;
public:
    Counter() { n = 0; }               // ✓ constructor: لا نوع إرجاع
    int get() const { return n; }
};

int main() {
    Counter c;
    std::cout << c.get();              // 0
}`, avoid: 'لا تكتب أي نوع إرجاع قبل اسم الـ constructor، ولا حتى <code>void</code>. ولا تنسَ مطابقة اسم الـ class حرفًا بحرف.' },
      { t: 'fix', wrong: String.raw`class Account {
    double balance_;
public:
    Account() { balance_ = 0; }
};

int main() {
    Account a;
    a.Account();                       // ✗ ERROR: invalid use of constructor
}`, why: 'الـ constructor يُستدعى مرة واحدة عند الإنشاء فقط، ولا يمكن استدعاؤه على كائن موجود لإعادة ضبطه.', right: String.raw`class Account {
    double balance_;
public:
    Account() { reset(); }
    void reset() { balance_ = 0; }     // دالة عادية لإعادة الضبط
};

int main() {
    Account a;
    a.reset();                         // ✓ OK
}`, avoid: 'إذا احتجت لإعادة ضبط الحالة لاحقًا فاكتب دالة عادية مثل <code>reset()</code> واستدعِها من الـ constructor أيضًا.' },
      { t: 'fix', wrong: String.raw`class Connection {
    bool open_;
public:
    void open() { open_ = true; }
    void send(const std::string& m) { /* يفترض أن open_ صحيحة */ }
};

int main() {
    Connection c;
    c.send("hi");                      // ✗ نسينا open(): الحالة غير معرّفة
}`, why: 'أبقينا مسؤولية التهيئة خارج الـ class. أي مستخدم ينسى استدعاء <code>open()</code> يحصل على كائن معطوب.', right: String.raw`class Connection {
    bool open_;
public:
    Connection() { open_ = true; }     // الكائن يولد جاهزًا
    void send(const std::string& m) { /* open_ صحيحة دائمًا */ }
};

int main() {
    Connection c;
    c.send("hi");                      // ✓ آمن
}`, avoid: 'ضع كل ما يلزم لكي يكون الكائن صالحًا داخل الـ constructor، ولا تعتمد على أن المستخدم سيستدعي دالة تهيئة بعده.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'اجعل كل كائن يولد في حالة صالحة: لا حقول بلا قيمة، ولا حاجة لدالة تهيئة منفصلة.',
        'استخدم الـ constructor لفرض الـ invariants: صحّح القيمة أو ارمِ استثناءً، ولا تترك قيمة خاطئة تدخل الكائن.',
        'لا تكتب نوع إرجاع للـ constructor، وطابق اسم الـ class بدقة.',
        'ضع الـ constructors في قسم <code>public</code> إلا إذا كنت تقصد منع الإنشاء من الخارج.',
        'تجنب الكود الثقيل أو الذي قد يفشل لأسباب خارجية (شبكة، ملفات) داخل الـ constructor إلا إذا كان الفشل يُعالج بالاستثناءات.',
        'لا تستدعِ دوالًا virtual من داخل الـ constructor، لأن النسخة المشتقة لم تُبنَ بعد (سنوضح ذلك في وحدة الوراثة).',
        'عند التعلم، أضف رسالة طباعة مؤقتة داخل الـ constructor لتتبع متى يُبنى كل كائن.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'الـ <span class="en">Constructor</span> دالة خاصة باسم الـ class وبلا نوع إرجاع، يستدعيها المترجم تلقائيًا مرة واحدة لكل كائن.',
        'الإنشاء مرحلتان: حجز الذاكرة ثم تنفيذ الـ constructor الذي يحوّلها إلى كائن صالح.',
        'يُستدعى للكائنات العامة (قبل <code>main</code>) والمحلية وعناصر المصفوفة والـ heap، أما المؤشرات والمراجع فلا تبني كائنات.',
        'يتفوق على دالة <code>init()</code> لأنه لا يُنسى ولا يترك فترة يكون فيها الكائن معطوبًا.',
        'يفرض الـ invariants بالتصحيح أو برمي استثناء يمنع ولادة كائن غير صالح.',
        'لا يُستدعى يدويًا على كائن موجود؛ لإعادة الضبط نستخدم دالة عادية.'
      ]}
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'عرفنا الآن ما هو الـ constructor ومتى يُستدعى. السؤال الطبيعي التالي: ماذا يحدث إذا لم نكتب أي constructor؟ ومتى يولد المترجم واحدًا لنا؟ ومتى يختفي؟ هذا هو موضوع الدرس القادم: <strong>الـ Default Constructor</strong>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب class اسمه <code>Lamp</code> فيه عضو <code>bool on_</code>. اكتب له constructor يجعل المصباح مطفأً عند الإنشاء، ودالة <code>toggle()</code> تقلب الحالة، ودالة <code>print() const</code> تطبع <code>ON</code> أو <code>OFF</code>. أنشئ مصباحًا واحدًا، اطبعه، اقلبه، ثم اطبعه.',
      hint: 'الـ constructor يحمل اسم <code>Lamp</code> بلا نوع إرجاع. القلب: <code>on_ = !on_;</code>.',
      solution: { h: 'الـ constructor يضمن أن أول طباعة تعطي OFF دائمًا، ولا نعتمد على قيمة عشوائية.', code: String.raw`#include <iostream>
using namespace std;

class Lamp {
    bool on_;
public:
    Lamp() { on_ = false; }
    void toggle() { on_ = !on_; }
    void print() const { cout << (on_ ? "ON" : "OFF") << endl; }
};

int main() {
    Lamp l;
    l.print();      // OFF
    l.toggle();
    l.print();      // ON
}` } },
    { type: 'analysis', level: 'متوسط', q: 'ما ناتج البرنامج التالي بالضبط؟ فسّر عدد مرات استدعاء الـ constructor وترتيبها.',
      code: String.raw`#include <iostream>

struct T {
    T() { std::cout << "T "; }
};

T g;

int main() {
    std::cout << "M ";
    T a;
    T* p;
    T arr[2];
}`,
      hint: 'ابدأ بما يُبنى قبل <code>main</code>، ثم عدّ الكائنات الفعلية فقط، ولا تعدّ المؤشرات.',
      solution: { h: 'الناتج: <code>T M T T T </code>. الكائن العام <code>g</code> يُبنى قبل <code>main</code> فتظهر <code>T</code> أولًا، ثم <code>M</code>. بعد ذلك يُبنى <code>a</code> (T)، والمؤشر <code>p</code> لا يبني شيئًا، وعنصرا المصفوفة يبنيان معًا T T. المجموع أربع استدعاءات: واحد قبل <code>main</code> وثلاثة بعده.' } },
    { type: 'thinking', level: 'متقدم', q: 'يقترح زميلك تصميم <code>class Student</code> بدون constructor، مع دالة <code>init(name, gpa)</code> يجب على المستخدم استدعاؤها بعد التعريف «حتى يكون الكود مرنًا». اكتب ثلاث مشكلات في هذا التصميم، وكيف يعالجها الـ constructor.',
      hint: 'فكر في النسيان، وفي الاستدعاء المتكرر، وفي أعضاء const، وفيما يحدث بين التعريف والاستدعاء.',
      solution: { h: '(1) يمكن نسيان <code>init</code> فيصبح الكائن بقيم عشوائية، أما الـ constructor فيُستدعى دائمًا. (2) توجد فترة بين التعريف والاستدعاء يكون فيها الكائن غير صالح، والـ constructor لا يترك هذه الفترة. (3) لا يمكن تهيئة أعضاء <code>const</code> أو المراجع عبر <code>init</code>، ويمكن استدعاؤه أكثر من مرة فتُكسر القواعد. والمرونة المزعومة تُعوَّض بتعدد الـ constructors (درس لاحق).' } }
  ],
  quiz: [
    { type: 'mcq', q: 'أي مما يلي يصف الـ constructor بشكل صحيح؟', options: ['دالة عادية باسم دال على الإنشاء يستدعيها المبرمج عند الحاجة', 'دالة خاصة باسم الـ class وبلا نوع إرجاع تُستدعى تلقائيًا عند إنشاء الكائن', 'دالة تُستدعى عند تدمير الكائن لتحرير موارده', 'دالة <code>static</code> ترجع كائنًا جديدًا'], answer: 1,
      explain: 'الـ constructor يحمل اسم الـ class ولا يعيد قيمة، ويُنفَّذ تلقائيًا من المترجم مرة واحدة لكل كائن.',
      wrong: { 0: 'لا يُستدعى يدويًا ولا يحمل اسمًا مختلفًا.', 2: 'هذا وصف الـ destructor وليس الـ constructor.', 3: 'ليس static ولا يرجع قيمة.' } },
    { type: 'mcq', q: 'متى يُبنى كائن عام (global) من class له constructor؟', options: ['عند أول استدعاء لدالة عضو عليه', 'عند وصول التنفيذ إلى نهاية الملف', 'قبل بدء تنفيذ <code>main</code>', 'عند الاستدعاء اليدوي لـ <code>obj.ClassName()</code>'], answer: 2,
      explain: 'الكائنات العامة تُبنى أثناء تهيئة البرنامج قبل أن تبدأ <code>main</code>.',
      wrong: { 0: 'البناء لا ينتظر استدعاء أي دالة.', 1: 'لا علاقة له بنهاية الملف.', 3: 'لا يمكن استدعاء الـ constructor يدويًا.' } },
    { type: 'tf', q: 'تعريف المؤشر <code>Account* p = nullptr;</code> يستدعي constructor الـ <code>Account</code>.', answer: false, explain: 'المؤشر مجرد متغير يحمل عنوانًا، ولا ينشأ كائن <code>Account</code> إلا عند <code>new</code> أو عند تعريف كائن مباشرة.' },
    { type: 'tf', q: 'كتابة <code>void</code> قبل اسم الـ constructor مسموحة وتبقيه constructor.', answer: false, explain: 'إضافة نوع إرجاع ولو <code>void</code> تجعل الدالة عادية، ولا تُستدعى تلقائيًا عند الإنشاء.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`#include <iostream>
using namespace std;

class A {
public:
    A() { cout << "A"; }
};

int main() {
    A x;
    A* p = nullptr;
    A y[2];
    cout << "|";
}`, options: ['AAA|', 'AAAA|', 'A|', 'AA|'], answer: 0,
      explain: 'الكائن x يطبع A، والمؤشر p لا يبني شيئًا، وعنصرا المصفوفة y يطبعان AA، ثم تطبع main الشرطة العمودية: AAA|.',
      wrong: { 1: 'المؤشر لا ينشئ كائنًا، فلا يضيف A رابعًا.', 2: 'نسيت عنصري المصفوفة.', 3: 'نسيت الكائن x أو أحد عنصري المصفوفة.' } },
    { type: 'error', q: 'ما سبب فشل بناء هذا البرنامج؟', code: String.raw`class P {
public:
    P();
};

int main() {
    P p;
}`, options: ['لأن <code>P</code> لا يملك أي دوال أخرى', 'لأن الـ constructor مُصرَّح به ولم يُعرَّف جسمه، فيفشل الربط (linker)', 'لأن الـ constructor لا يمكن أن يكون public', 'لا يوجد خطأ ويطبع البرنامج شيئًا'], answer: 1,
      explain: 'التصريح <code>P();</code> لا يكفي، يجب تعريف الجسم (<code>P() {}</code>) أو في ملف .cpp. وإلا ينتج خطأ <code>undefined reference to P::P()</code> أثناء الربط.',
      wrong: { 0: 'لا يشترط وجود دوال أخرى.', 2: 'الـ constructor العام هو الحالة الطبيعية.', 3: 'الربط يفشل لعدم وجود التعريف.' } },
    { type: 'complete', q: 'أكمل الـ constructor الذي يجعل المصباح مطفأً عند الإنشاء:', code: String.raw`class Light {
    bool on_;
public:
    ____() { on_ = false; }
};`, accepted: ['Light'], explain: 'اسم الـ constructor مطابق لاسم الـ class: <code>Light</code>، وبلا نوع إرجاع.' },
    { type: 'analysis', q: 'ما عدد مرات استدعاء constructor الـ <code>Probe</code> في هذا المقطع؟', code: String.raw`Probe a;
Probe* p = nullptr;
Probe& r = a;
Probe arr[3];
Probe* h = new Probe;`,
      options: ['5', '4', '3', '6'], answer: 1,
      explain: 'أربعة: <code>a</code> (1) + ثلاثة عناصر مصفوفة (3) + الكائن على الـ heap (1) = 5. وبما أن المؤشر والمرجع لا يبنيان كائنات فالعدد 5 وليس 4. ',
      wrong: { 0: 'هذا هو الجواب الصحيح الحقيقي، راجع الحساب: 1 + 3 + 1.', 2: 'نسيت الكائن a أو الكائن على الـ heap.', 3: 'المؤشر والمرجع لا يضيفان استدعاءات.' } },
    { type: 'thinking', q: 'تصمم class لـ <code>Temperature</code> يجب ألا يقل عن الصفر المطلق. ما الأنسب لضمان ذلك؟', options: ['دالة <code>init()</code> يُنصح المستخدم باستدعائها', 'تعليق في الكود يشرح القيد', 'constructor يتحقق من القيمة (يصححها أو يرمي استثناء)', 'عضو public يمكن لأي كود تعديله بحرية'], answer: 2,
      explain: 'الـ constructor يُنفَّذ دائمًا ويمنع ولادة كائن مخالف للقاعدة، بينما التعليقات والتوصيات لا تُلزم أحدًا.',
      wrong: { 0: 'قد ينسى المستخدم استدعاءها.', 1: 'التعليق لا يفرض شيئًا.', 3: 'يتيح كسر القاعدة في أي لحظة.' } }
  ]
};
