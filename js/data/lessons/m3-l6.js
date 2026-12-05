/* Module 03 — Lesson 6: Default Arguments in Constructors */
window.LESSONS['m3-l6'] = {
  ar: 'القيم الافتراضية للمعاملات في الـ Constructor',
  meta: { min: 35, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'في الدرس الرابع كتبنا للـ <code>Account</code> ثلاثة constructors: بلا وسائط، وباسم فقط، وباسم ورصيد. وكانت الثلاثة تفعل الشيء نفسه تقريبًا: تضع اسمًا ورصيدًا، وما الفرق إلا في الأرقام التي نكتبها نحن بدل المستخدم. تعلّمنا في الدرس الماضي أن القيم الافتراضية عند <em>إعلان العضو</em> تختصر بعض هذا التكرار. وفي هذا الدرس نتعلم أداة ثانية تعمل في موضع مختلف: <strong>القيم الافتراضية للمعاملات</strong> (<span class="en">default arguments</span>).' },
      { t: 'p', h: 'الفكرة بسيطة: تكتب القيمة بجانب المعامل في إعلان الـ constructor، فإن نسي المستدعي تمريرها ملأها المترجم عنه. بهذا يصبح constructor واحد قادرًا على خدمة ثلاث صيغ استدعاء. لكن البساطة مضللة: هناك قواعد صارمة عن المكان الذي تُكتب فيه القيم، وعن الأعطال التي تظهر حين تجتمع مع التحميل الزائد، وعن لحظة حساب القيمة. سنمر عليها كلها، ثم نرى متى تكون الأداة الصحيحة ومتى يكون التحميل الزائد أفضل منها.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'كتابة constructor بقيم افتراضية، وفهم أن المترجم هو من يملأ الوسائط الناقصة عند موضع الاستدعاء.',
        'تطبيق قاعدة «الأقصى يمينًا»: متى يجوز ترك وسيط، ولماذا لا يمكن تخطي وسيط في المنتصف.',
        'معرفة أن القيمة تُكتب <strong>مرة واحدة</strong> في الإعلان، وأن تكرارها في التعريف خارج الـ class خطأ.',
        'إدراك أن constructor كل معاملاته افتراضية يصبح <span class="en">default constructor</span> أيضًا، وتجنب الغموض مع <code>T()</code> الصريح.',
        'فهم أن قيمة المعامل تُحسب عند كل استدعاء يستعملها، وأنها لا تستطيع الاعتماد على الأعضاء أو المعاملات الأخرى.',
        'الموازنة بين القيم الافتراضية والتحميل الزائد والقيم الافتراضية للأعضاء، واختيار الأنسب.',
        'اكتشاف الفخاخ الشائعة: الغموض، وتحويل الأنواع الصامت، والتغيير الذي يتطلب إعادة ترجمة المستدعين.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'ما هو الوسيط الافتراضي؟' },
      { t: 'def', term: 'Default Argument', h: 'قيمة تُكتب بعد علامة <code>=</code> بجانب المعامل في <em>إعلان</em> الدالة (أو الـ constructor). حين يستدعي أحدهم الدالة ويحذف هذا الوسيط، يضيف المترجم القيمة المكتوبة بدلًا منه عند موضع الاستدعاء. المستدعي يرى دالة بعدة صيغ استدعاء، والمترجم يرى دالة واحدة بكل معاملاتها.' },
      { t: 'p', h: 'مثال: <code>Account(const string&amp; owner = "unknown", double balance = 0.0)</code>. الاستدعاء <code>Account a;</code> يصبح فعليًا <code>Account a("unknown", 0.0)</code>، والاستدعاء <code>Account b("Sara");</code> يصبح <code>Account b("Sara", 0.0)</code>. لا يوجد في البرنامج النهائي ثلاثة constructors، بل واحد، وما اختلف هو ما يكتبه المستدعي.' },
      { t: 'h3', h: 'القواعد الأربع' },
      { t: 'ul', items: [
        '<strong>الأقصى يمينًا:</strong> إذا كان لمعامل قيمة افتراضية فلكل معامل يأتي بعده قيمة افتراضية أيضًا. <code>Account(string o = "x", double b)</code> خطأ ترجمة.',
        '<strong>التخطي من اليمين فقط:</strong> الوسائط تُملأ من اليسار بالترتيب، ولا يمكنك أن تمرر الثالث وتترك الثاني: لا يوجد في C++ شيء مثل <code>Box(4, , 2)</code>.',
        '<strong>تُكتب مرة واحدة:</strong> في الإعلان داخل الـ class (أو في أول إعلان ظاهر). إذا عرّفت الـ constructor خارج الـ class فلا تكررها، وإلا فخطأ «redefinition of default argument».',
        '<strong>كل المعاملات افتراضية = default constructor:</strong> يصبح الـ constructor قابلًا للاستدعاء بلا وسائط، وبالتالي يُعدّ <span class="en">default constructor</span> للـ class.'
      ]},
      { t: 'callout', k: 'key', title: 'لماذا «من اليمين»؟', h: 'لأن المترجم يربط الوسائط بالمعاملات بحسب موضعها فقط. لو سمح بترك المنتصف فلا طريقة لمعرفة أي معامل يقابله الوسيط الذي مررته. لذلك ضع المعاملات الأكثر تغيّرًا من استدعاء لآخر <strong>أولًا</strong>، والأقل تغيّرًا (التي نادرًا ما تتغير عن قيمتها) أخيرًا.' },
      { t: 'h3', h: 'متى تُحسب القيمة؟' },
      { t: 'p', h: 'القيمة الافتراضية ليست ثابتة مخزنة مرة واحدة بالضرورة: هي تعبير (<span class="en">expression</span>) يُحسب في كل استدعاء <em>يحتاجها</em>. لذلك يجوز أن تكون ثابتًا حرفيًا (<code>0.0</code>)، أو عضوًا ساكنًا (<code>kDefault</code>)، أو استدعاء دالة (<code>nextId()</code>). وإن مرر المستدعي الوسيط فلا يُنفَّذ هذا التعبير أصلًا. لكنها لا تستطيع استخدام معامل آخر من المعاملات ولا عضوًا غير ساكن، لأن الكائن لم يُبنَ بعد في تلك اللحظة.' },
      { t: 'h3', h: 'الموازنة مع الأدوات الأخرى' },
      { t: 'table', head: ['', 'تحميل زائد (Overloading)', 'قيم افتراضية للمعاملات', 'قيم افتراضية للأعضاء (NSDMI)'], rows: [
        ['عدد الـ constructors', 'واحد لكل صيغة', 'واحد للجميع', 'لا علاقة له بعددها'],
        ['أين تُكتب القيمة؟', 'في جسم أو قائمة كل constructor', 'في إعلان المعامل', 'في إعلان العضو'],
        ['تُحدد بماذا؟', 'نوع الوسائط وعددها', 'عدد الوسائط الناقصة من اليمين', 'الأعضاء التي لم يذكرها الـ constructor'],
        ['منطق مختلف بين الصيغ', 'ممكن', 'غير ممكن (المنطق واحد)', 'غير ممكن'],
        ['خطر الغموض', 'عند تساوي المرشحين', 'عند اجتماعها مع تحميل زائد', 'لا يوجد']
      ]}
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'الغموض عند الجمع مع التحميل الزائد' },
      { t: 'p', h: 'الجمع بين الأداتين مسموح، لكنه أشهر مصدر لأخطاء «ambiguous call». المثال الكلاسيكي: <code>Point()</code> و<code>Point(int x = 0, int y = 0)</code> في الـ class نفسه. الاستدعاء <code>Point p;</code> يطابق الاثنين تمامًا بلا أي تحويل، فلا مفاضلة بينهما ويتوقف المترجم. القاعدة العملية: <strong>إذا أعطيت الـ constructor قيمًا افتراضية لكل معاملاته فلا تكتب بجانبه constructor بلا معاملات</strong>، ومن الأفضل أن تفحص ما يصلح لاستدعاء بلا وسائط، أو بوسيط واحد، أو بوسيطين، وأن لا يطابقه إلا constructor واحد.' },
      { t: 'p', h: 'الجمع الآمن هو أن تختلف الأنواع بوضوح: <code>Log(const string&amp; msg, int level = 1)</code> مع <code>Log(int code)</code>. الاستدعاء <code>Log("x")</code> يذهب للأول، و<code>Log(404)</code> للثاني، ولا يتنافسان على الشيء نفسه.' },
      { t: 'h3', h: 'كل constructor بمعامل واحد يتصرف كمحوِّل' },
      { t: 'p', h: 'تذكر من الدرس الثالث أن constructor يمكن استدعاؤه بوسيط واحد يسمح بالتحويل الضمني. القيم الافتراضية توسع هذا الباب دون أن تنتبه: <code>Meters(double v = 0, const string&amp; unit = "m")</code> يمكن استدعاؤه بوسيط واحد، فيصبح <code>Meters m = 5.0;</code> مقبولًا وفيه تحويل ضمني من <code>double</code>. كل constructor يمكن استدعاؤه بوسيط واحد (حتى لو كان له معاملات افتراضية أخرى) يخضع لهذه القاعدة، وسنضبطها بالكلمة <code>explicit</code> في الدرس الخامس عشر.' },
      { t: 'h3', h: 'فخ تحويل الأنواع الصامت' },
      { t: 'p', h: 'لو كان لدينا <code>Buffer(size_t n = 4, char fill = ".")</code> فإن <code>Buffer b("x");</code>... لاحظ الفرق: <code>\'x\'</code> هو <code>char</code> يقبل التحويل إلى <code>size_t</code>، فيُستدعى الـ constructor بالمعامل الأول (<code>n = 120</code>) لا بالثاني. لا خطأ ولا تحذير افتراضي، والنتيجة 120 خانة. لأن المترجم يملأ من اليسار. إن كان معاملان من أنواع تتحول لبعضها (<code>int</code> و<code>char</code> و<code>bool</code> و<code>double</code>) فاحذر أن يوضع واحد منهما قبل الآخر دون حاجة.' },
      { t: 'h3', h: 'القيم الافتراضية تُخبَّأ عند المستدعي' },
      { t: 'p', h: 'لأن المترجم يكتب القيمة في كود المستدعي، فإن غيّرت القيمة الافتراضية في ملف الـ header فلا يتغير سلوك أي ملف مترجم سابقًا حتى تعيد ترجمته. في مشروع كبير يعني هذا أن بعض الملفات قد تحمل القيمة القديمة وبعضها الجديدة. هذا أحد أسباب تفضيل بعض الفرق للتحميل الزائد في الواجهات المنشورة كمكتبات: الدالة هناك تحمل القيمة داخل جسمها.' },
      { t: 'h3', h: 'الوسائط الافتراضية مع قائمة التهيئة' },
      { t: 'p', h: 'لا تعارض بين الأداتين: القائمة من الدرس الماضي تستقبل المعاملات كما هي بعد أن ملأها المترجم. فالـ constructor الواحد <code>Account(const string&amp; o = "unknown", double b = 0.0) : owner_(o), balance_(b) {}</code> يجمع الأفضل: صيغ استدعاء متعددة وتهيئة مباشرة للأعضاء بلا إسناد.' },
      { t: 'h3', h: 'متى لا تصلح؟' },
      { t: 'ul', items: [
        'حين يختلف <strong>المنطق</strong> بين الصيغ، لا القيم فقط (مثلًا constructor يقرأ من ملف وآخر ينسخ من كائن).',
        'حين لا توجد قيمة افتراضية منطقية. «حساب بلا مالك» قد يكون خطأً تصميميًا، وعندها اجعل المالك معاملًا إلزاميًا بلا قيمة.',
        'حين تختلف الأنواع اختلافًا جوهريًا: constructor من <code>string</code> وآخر من <code>int</code> يعني تحميلًا زائدًا لا قيمًا افتراضية.',
        'حين تتجاوز المعاملات الافتراضية ثلاثة أو أربعة: عندها يصعب على القارئ تذكر ترتيبها، والأفضل struct للإعدادات (<span class="en">options struct</span>) أو أسماء أوضح.'
      ]},
      { t: 'callout', k: 'warn', title: 'ثلاث علامات تحذير', h: 'إذا رأيت <code>= 0</code> أو <code>= false</code> بجانب أكثر من معاملين متتاليين من الأنواع نفسها فالاستدعاء <code>Shape(1, 0, 1)</code> سيصبح غير مقروء. وإن وجدت <code>T()</code> بجانب constructor بقيم افتراضية كاملة فهناك غموض. وإن كتبت قيمة افتراضية تحتاج عضوًا غير ساكن فانتقل إلى تحميل زائد.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm3c-default-args', title: 'من يملأ الوسائط الناقصة؟', cap: 'المترجم يملأ من اليمين: ما لم تكتبه عند الاستدعاء يؤخذ من القيمة الافتراضية للمعامل.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'constructor واحد بثلاث صيغ استدعاء', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Account {
    string owner_;
    double balance_;
public:
    Account(const string& owner = "unknown", double balance = 0.0)
        : owner_(owner), balance_(balance) {
        cout << "Account(" << owner_ << ", " << balance_ << ")" << endl;
    }
};

int main() {
    Account a;                      // لا وسائط
    Account b("Sara");              // وسيط واحد
    Account c("Omar", 250.5);       // الوسيطان
}`,
        output: 'Account(unknown, 0)\nAccount(Sara, 0)\nAccount(Omar, 250.5)',
        steps: ['للـ class constructor واحد فقط، لكن كل معاملاته لها قيم افتراضية، فيقبل صفرًا أو واحدًا أو اثنين من الوسائط.', '<code>Account a;</code> يُحوَّل إلى <code>Account a("unknown", 0.0)</code>: المترجم هو من يكمل الوسيطين.', '<code>Account b("Sara")</code> يمرر الأول فقط، فيُملأ الرصيد بـ 0. والثالث يمرر الاثنين فلا يُستخدم أي افتراضي.'],
        why: 'هذا ما كان يتطلب ثلاثة constructors في الدرس الرابع، وصار الآن سطرين. كما أن المنطق (الطباعة والقائمة) مكتوب مرة واحدة، فلا يمكن أن يختلف سلوك الصيغ الثلاث بالخطأ.',
        notes: ['القيمة 0.0 تُطبع «0» لأن <code>cout</code> لا يطبع الكسور الصفرية افتراضيًا.', 'بما أن كل المعاملات افتراضية فهذا الـ constructor هو أيضًا الـ default constructor الذي تعلمناه في الدرس الثاني.'] },
      { t: 'code', level: 'BASIC', title: 'ما يمكن تركه وما لا يمكن', code: String.raw`#include <iostream>
using namespace std;

class Box {
    int w_, h_, d_;
public:
    Box(int w = 1, int h = 1, int d = 1) : w_(w), h_(h), d_(d) {}
    void print() const {
        cout << w_ << "x" << h_ << "x" << d_ << " = " << w_ * h_ * d_ << endl;
    }
};

int main() {
    Box a;
    Box b(4);
    Box c(4, 3);
    Box d(4, 3, 2);
    // Box e(4, , 2);   // لا يجوز: لا يمكن ترك الوسيط الأوسط
    a.print(); b.print(); c.print(); d.print();
}`,
        output: '1x1x1 = 1\n4x1x1 = 4\n4x3x1 = 12\n4x3x2 = 24',
        steps: ['الوسائط تُربط بالمعاملات من اليسار: الأول <code>w</code> ثم الثاني <code>h</code> ثم الثالث <code>d</code>.', 'ما لم نكتبه (من اليمين) يؤخذ من القيم الافتراضية: <code>Box b(4)</code> يعني 4 ثم 1 ثم 1.', 'السطر المعلَّق لا يترجم. إن أردت <code>d = 2</code> فلا بد أن تكتب <code>w</code> و<code>h</code> قبله.'],
        why: 'لهذا السبب نرتب المعاملات من الأكثر أهمية (التي يقصدها المستدعي غالبًا) إلى الأقل. الصندوق «المكعب الوحدة» حالة افتراضية معقولة.',
        notes: ['لو كان أحد معاملاتك يتغير كثيرًا ويقع آخرًا فكر في إعادة ترتيب المعاملات أو في تحميل زائد.', 'الوسائط الافتراضية تُملأ حتى لو كان الـ constructor مكتوبًا بقائمة تهيئة، فلا تأثير على القائمة.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'الإعلان في الـ class والتعريف خارجه', code: String.raw`#include <iostream>
#include <iomanip>
using namespace std;

class Timer {
    int h_, m_, s_;
public:
    Timer(int h = 0, int m = 0, int s = 0);     // القيم هنا فقط
    void print() const;
};

Timer::Timer(int h, int m, int s)               // لا تكررها هنا
    : h_(h), m_(m), s_(s) {}

void Timer::print() const {
    cout << setfill('0') << setw(2) << h_ << ":"
         << setw(2) << m_ << ":" << setw(2) << s_ << endl;
}

int main() {
    Timer a, b(2), c(2, 30), d(2, 30, 45);
    a.print(); b.print(); c.print(); d.print();
}`,
        output: '00:00:00\n02:00:00\n02:30:00\n02:30:45',
        steps: ['الإعلان داخل الـ class يحمل القيم الافتراضية الثلاث، لأن المستدعي يرى الإعلان لا التعريف.', 'التعريف <code>Timer::Timer(int h, int m, int s)</code> خارج الـ class لا يحمل أي قيمة. تكرارها هناك خطأ «redefinition of default argument».', 'الاستدعاءات الأربعة تعمل كلها بصيغ مختلفة، والمنطق واحد في التعريف.'],
        why: 'في المشاريع الحقيقية يكون الإعلان في ملف header والتعريف في ملف cpp. القاعدة تضمن أن تُكتب القيمة في المكان الذي يراه المستدعي، ولا تتضارب بين الملفين.',
        notes: ['<code>setfill(\'0\')</code> يبقى فعالًا على <code>cout</code> بعد السطر الأول، ونحتاج <code>setw(2)</code> قبل كل رقم لأنه يُلغى بعد كل إخراج.', 'إذا أردت قراءة مختصرة فاترك التعريف داخل الـ class مع الإعلان في المكان نفسه، فالقيمة مكتوبة مرة واحدة أيضًا.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'القيمة تُحسب عند الاستدعاء فقط', code: String.raw`#include <iostream>
#include <string>
using namespace std;

int nextId() {
    static int n = 100;
    return ++n;
}

class Ticket {
    string zone_;
    int id_;
public:
    Ticket(const string& zone = "General", int id = nextId())
        : zone_(zone), id_(id) {}
    void print() const { cout << zone_ << " #" << id_ << endl; }
};

int main() {
    Ticket a;                       // يستدعي nextId()
    Ticket b("VIP");                // يستدعي nextId()
    Ticket c("VIP", 7);             // لا يستدعي nextId()
    Ticket d("Press");              // يستدعي nextId()
    a.print(); b.print(); c.print(); d.print();
}`,
        output: 'General #101\nVIP #102\nVIP #7\nPress #103',
        steps: ['القيمة الافتراضية للمعامل <code>id</code> هي استدعاء <code>nextId()</code> بالذات، لا الرقم 101.', 'عند <code>Ticket a;</code> يحتاج المترجم قيمة، فينفذ <code>nextId()</code> ويعطي 101. وكذلك الثاني: 102.', 'في <code>Ticket c("VIP", 7)</code> مررنا الرقم بأنفسنا، فلا يُنفَّذ <code>nextId()</code> ويبقى العدّاد على 102. لذلك يأخذ الرابع 103.'],
        why: 'هذا يثبت أن القيمة تعبير يُنفَّذ عند الحاجة. هذه ميزة مفيدة (أرقام تسلسلية، وقت الآن) لكنها تذكّر أيضًا بأن الاستدعاء قد يحمل أثرًا جانبيًا مخفيًا.',
        notes: ['لو أُعيد استخدام الدالة في عدة أماكن فإن الأثر الجانبي يتبع عدد الاستدعاءات التي حذفت الوسيط، لا عدد الكائنات المنشأة بالضرورة.', 'لا تضع في القيمة الافتراضية ما يصعب التنبؤ بأثره، فالقارئ لا يرى الاستدعاء في سطر الإنشاء.'] },
      { t: 'code', level: 'ADVANCED', title: 'جمع آمن بين القيم الافتراضية والتحميل الزائد', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Log {
public:
    Log(const string& msg, int level = 1) {
        cout << "text[" << level << "]: " << msg << endl;
    }
    Log(int code) {
        cout << "code: " << code << endl;
    }
};

int main() {
    Log a("disk full");             // الأول، بالمستوى الافتراضي
    Log b("disk full", 3);          // الأول، بالمستوى 3
    Log c(404);                     // الثاني
}`,
        output: 'text[1]: disk full\ntext[3]: disk full\ncode: 404',
        steps: ['<code>Log("disk full")</code> مرشحه الوحيد الأول: النص <code>const char*</code> يتحول إلى <code>string</code>، ولا يتحول إلى <code>int</code>.', '<code>Log(404)</code>: الثاني يطابق <code>int</code> مطابقة تامة، أما الأول فيحتاج تحويل <code>int</code> إلى <code>string</code> وهو غير موجود أصلًا.', 'لا يوجد استدعاء يطابق الاثنين بالتساوي، فلا غموض.'],
        why: 'الجمع بين الأداتين لا يخطئ إذا اختلفت أنواع الوسائط اختلافًا يفصل بين الصيغ. الخطر الحقيقي حين تتطابق الصيغ على استدعاء بالعدد نفسه من الوسائط.',
        notes: ['اختبر كل صيغة استدعاء مقصودة في ذهنك: هل يطابقها constructor واحد فقط؟', 'حذارِ من <code>Log(0)</code> في بيئات أخرى: <code>0</code> قد يتحول إلى مؤشر فارغ. هنا يفوز <code>int</code> لأنه مطابقة تامة.'] },
      { t: 'code', level: 'ADVANCED', title: 'عضو ساكن كقيمة افتراضية وفخ char', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Buffer {
    string data_;
public:
    static constexpr size_t kDefault = 4;
    Buffer(size_t n = kDefault, char fill = '.') : data_(n, fill) {}
    void print() const {
        cout << "n=" << data_.size() << " fill=" << (data_.empty() ? '-' : data_[0]) << endl;
    }
};

int main() {
    Buffer a;
    Buffer b(6);
    Buffer c(3, '*');
    Buffer d('x');                  // char يتحول إلى size_t!
    a.print(); b.print(); c.print(); d.print();
}`,
        output: 'n=4 fill=.\nn=6 fill=.\nn=3 fill=*\nn=120 fill=.',
        steps: ['القيمة الافتراضية للحجم هي ثابت ساكن <code>kDefault</code>: يجوز استخدام الأعضاء الساكنة لأنها لا تحتاج كائنًا.', 'ثلاثة استدعاءات تتصرف كما نتوقع، والرابع <code>Buffer(\'x\')</code> يربط الحرف بالمعامل الأول (الحجم).', 'الحرف <code>x</code> رمزه 120 في جدول ASCII، فيُبنى نص طوله 120 بدل حرف واحد.'],
        why: 'المترجم لا يعرف نيتك. التحويل من <code>char</code> إلى <code>size_t</code> قياسي مسموح، فلا يعد خطأً. ولو أردنا الحماية لجعلنا ترتيب المعاملات أو نوعها يمنع الخلط.',
        notes: ['العلاج: صنف خاص للحجم، أو تحميل زائد <code>Buffer(char fill)</code> حذفه <code>= delete</code>، وهذا ما سنتعلمه لاحقًا.', 'تفعيل <code>-Wconversion</code> قد يكشف مثل هذه التحويلات في مشروعك.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'تقرير: قيم افتراضية مع enum وتحقق', code: String.raw`#include <iostream>
#include <string>
using namespace std;

enum class Format { Text, Csv, Json };

class Report {
    string title_;
    Format fmt_;
    int copies_;

    static const char* name(Format f) {
        switch (f) {
            case Format::Text: return "text";
            case Format::Csv:  return "csv";
            default:           return "json";
        }
    }
public:
    Report(const string& title, Format fmt = Format::Text, int copies = 1)
        : title_(title), fmt_(fmt), copies_(copies < 1 ? 1 : copies) {}
    void print() const {
        cout << title_ << " -> " << name(fmt_) << " x" << copies_ << endl;
    }
};

int main() {
    Report a("Sales");
    Report b("Sales", Format::Csv);
    Report c("Stock", Format::Json, 3);
    Report d("Audit", Format::Text, 0);
    a.print(); b.print(); c.print(); d.print();
}`,
        output: 'Sales -> text x1\nSales -> csv x1\nStock -> json x3\nAudit -> text x1',
        steps: ['العنوان إلزامي بلا قيمة افتراضية، لأن تقريرًا بلا عنوان لا معنى له. أما الصيغة وعدد النسخ فلهما قيم معقولة.', 'استخدام <code>enum class</code> بدل أرقام أو قيم منطقية يجعل الاستدعاء مقروءًا: <code>Format::Csv</code> أوضح من <code>1</code>.', 'قائمة التهيئة تتحقق من عدد النسخ: القيمة 0 تُرفع إلى 1، فيبقى الكائن صالحًا دائمًا.'],
        why: 'هذا هو الاستخدام الأمثل: معاملات إلزامية في البداية، ثم خيارات بقيم افتراضية معقولة، بأنواع واضحة (enum) تمنع خلط الترتيب.',
        notes: ['مع أكثر من ثلاثة خيارات من هذا النوع انتقل إلى struct للإعدادات.', 'الدالة <code>name</code> ساكنة خاصة: مساعدة لا تحتاج كائنًا ولا تظهر في الواجهة العامة.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'إعادة هيكلة ثلاثة constructors إلى واحد', code: String.raw`#include <iostream>
#include <sstream>
#include <string>
using namespace std;

class AccountOld {                  // قبل: ثلاثة constructors
    string owner_;
    double balance_;
public:
    AccountOld() : owner_("unknown"), balance_(0.0) {}
    AccountOld(const string& o) : owner_(o), balance_(0.0) {}
    AccountOld(const string& o, double b) : owner_(o), balance_(b) {}
    string str() const { ostringstream ss; ss << owner_ << ":" << balance_; return ss.str(); }
};

class AccountNew {                  // بعد: constructor واحد
    string owner_;
    double balance_;
public:
    AccountNew(const string& o = "unknown", double b = 0.0) : owner_(o), balance_(b) {}
    string str() const { ostringstream ss; ss << owner_ << ":" << balance_; return ss.str(); }
};

int main() {
    cout << boolalpha;
    AccountOld o1;           AccountNew n1;
    AccountOld o2("Sara");   AccountNew n2("Sara");
    AccountOld o3("Omar", 75.5); AccountNew n3("Omar", 75.5);
    cout << o1.str() << " | " << n1.str() << " | " << (o1.str() == n1.str()) << endl;
    cout << o2.str() << " | " << n2.str() << " | " << (o2.str() == n2.str()) << endl;
    cout << o3.str() << " | " << n3.str() << " | " << (o3.str() == n3.str()) << endl;
}`,
        output: 'unknown:0 | unknown:0 | true\nSara:0 | Sara:0 | true\nOmar:75.5 | Omar:75.5 | true',
        steps: ['<code>AccountOld</code> هو ما كتبناه في الدرس الرابع: ثلاثة constructors وثلاث قوائم تهيئة متشابهة.', '<code>AccountNew</code> يدمجها في واحد بقيمتين افتراضيتين، وكل الاستدعاءات الثلاثة نفسها تعمل بلا تعديل.', 'المقارنة تثبت أن الصيغتين متكافئتان في السلوك لكل استدعاء، وأن إعادة الهيكلة لم تغيّر شيئًا للمستخدمين.'],
        why: 'هذا ما تفعله في مشروع حقيقي: تحذف التكرار دون أن تكسر المستدعين. ولكن لا تدمج إلا إذا تطابق المنطق تمامًا بين الصيغ، وإلا بقي التحميل الزائد هو الأصح.',
        notes: ['<code>AccountNew</code> لا يصلح إذا كان أحد القرارات يختلف باختلاف عدد الوسائط، مثل رسالة تسجيل خاصة بالحساب الجديد.', 'الدمج يزيل أيضًا أخطاء النسخ واللصق: لا يمكن أن تنسى أحد الـ constructors عند تعديل المنطق.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'أي أداة لأي حالة؟', head: ['الحالة', 'قيم افتراضية للمعاملات', 'تحميل زائد'], rows: [
        ['صيغ تختلف في عدد الوسائط فقط والمنطق واحد', 'الأنسب', 'يكرر الكود'],
        ['صيغ تختلف في <strong>نوع</strong> الوسيط', '✗ لا تصلح', 'الأنسب'],
        ['منطق مختلف لكل صيغة', '✗ لا تصلح', 'الأنسب'],
        ['مكتبة منشورة وقيمة قد تتغير', 'خطر: القيمة تُخبَّأ في المستدعين', 'أسلم'],
        ['معاملان أو ثلاثة بقيم واضحة', 'الأنسب', 'ممكن'],
        ['خمسة معاملات أو أكثر بقيم افتراضية', 'يصعب الاستدعاء', 'struct للإعدادات أفضل']
      ]},
      { t: 'table', cap: 'ما الذي يطابق أي استدعاء؟ (<code>T(int a = 0, int b = 0)</code>)', head: ['الاستدعاء', 'يُقرأ كـ', 'مقبول؟'], rows: [
        ['<code>T t;</code>', '<code>T(0, 0)</code>', 'نعم، فهو default constructor'],
        ['<code>T t(5);</code>', '<code>T(5, 0)</code>', 'نعم'],
        ['<code>T t(5, 6);</code>', '<code>T(5, 6)</code>', 'نعم'],
        ['<code>T t(, 6);</code>', 'غير موجود', '✗ خطأ صياغة'],
        ['<code>T t(1, 2, 3);</code>', 'وسائط زائدة', '✗ خطأ: no matching constructor']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'bank', t: 'حساب افتراضي', h: 'حساب باسم «unknown» وبرصيد صفر عند الفتح السريع، ويحدد المستدعي ما يعرفه فقط.' },
        { ic: 'cpu', t: 'إعداد الاتصال', h: 'اتصال بمضيف إلزامي ومنفذ ومهلة وتشفير بقيم عامة معقولة، يبدّل المستخدم ما يحتاجه وحده.' },
        { ic: 'building', t: 'أحجام الصناديق', h: 'صندوق بأبعاد وحدة عند الإنشاء بلا وسائط، يعدل المستخدم الأبعاد التي تهمه من اليسار.' },
        { ic: 'school', t: 'تقرير بصيغ', h: 'عنوان إلزامي، وصيغة وعدد نسخ بقيمتين افتراضيتين، فيكتب المستخدم ما يختلف عن المعتاد.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Account {
    string owner_;
    double balance_;
public:
    Account(const string& o = "unknown", double b)   // ✗ ERROR: default argument missing for parameter 2
        : owner_(o), balance_(b) {}
};`, why: 'إذا كان لمعامل قيمة افتراضية وجب أن تكون لكل ما بعده قيمة افتراضية. المترجم لا يعرف كيف يستدعي <code>Account("Sara", 5)</code> و<code>Account()</code> معًا.', right: String.raw`class Account {
    string owner_;
    double balance_;
public:
    Account(const string& o = "unknown", double b = 0.0)   // ✓
        : owner_(o), balance_(b) {}
};`, avoid: 'اكتب القيم من اليمين إلى اليسار ولا تترك فراغًا في الوسط.' },
      { t: 'fix', wrong: String.raw`class Timer {
public:
    Timer(int h = 0, int m = 0);
};

Timer::Timer(int h = 0, int m = 0) {}   // ✗ ERROR: redefinition of default argument`, why: 'القيمة الافتراضية تُكتب مرة واحدة في الإعلان. تكرارها في التعريف خارج الـ class خطأ حتى لو كانت القيمة نفسها.', right: String.raw`class Timer {
public:
    Timer(int h = 0, int m = 0);
};

Timer::Timer(int h, int m) {}           // ✓ بلا قيم`, avoid: 'في التعريف خارج الـ class اكتب النوع والاسم فقط.' },
      { t: 'fix', wrong: String.raw`class Point {
public:
    Point() {}
    Point(int x = 0, int y = 0) {}
};

Point p;      // ✗ ERROR: call of overloaded 'Point()' is ambiguous`, why: 'الاستدعاء بلا وسائط يطابق <code>Point()</code> و<code>Point(int = 0, int = 0)</code> مطابقة تامة، فلا أفضلية لأحدهما ويتوقف المترجم.', right: String.raw`class Point {
public:
    Point(int x = 0, int y = 0) {}   // ✓ يغطي الصيغ الثلاث وحده
};

Point p;      // Point(0, 0)`, avoid: 'اختر واحدًا: إما default constructor صريح أو معاملات افتراضية كاملة، لا الاثنين معًا.' },
      { t: 'fix', wrong: String.raw`class Rect {
    int w_, h_;
public:
    Rect(int w, int h = w)          // ✗ ERROR: 'w' cannot be used as a default argument
        : w_(w), h_(h) {}
};`, why: 'القيمة الافتراضية لا تستطيع الاعتماد على معامل آخر ولا على عضو غير ساكن، لأنه لا وجود لهما وقت تقييمها.', right: String.raw`class Rect {
    int w_, h_;
public:
    Rect(int w, int h) : w_(w), h_(h) {}
    Rect(int side)     : w_(side), h_(side) {}   // ✓ تحميل زائد للمربع
};`, avoid: 'حين تعتمد قيمة على قيمة أخرى فهذا تحميل زائد وليس قيمة افتراضية. وفي الدرس 13 سنرى التفويض (<span class="en">delegation</span>) لتجنب التكرار.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'ضع المعاملات الإلزامية أولًا ثم الاختيارية، والأكثر تغيّرًا من استدعاء لآخر قبل الأقل.',
        'اكتب القيمة الافتراضية في الإعلان فقط، ولا تكررها في التعريف خارج الـ class.',
        'لا تُبقِ <code>T()</code> بجانب constructor كل معاملاته افتراضية: يلتبس الاستدعاء بلا وسائط.',
        'اختبر ذهنيًا كل صيغة استدعاء (صفر، واحد، اثنان…) وتأكد أن constructor واحدًا فقط يطابقها.',
        'استعمل أنواعًا مميزة (<code>enum class</code> أو struct) بدل عدة <code>bool</code> أو <code>int</code> متتالية يسهل خلطها.',
        'لا تتجاوز ثلاثة أو أربعة معاملات افتراضية: بعدها استعمل struct للإعدادات.',
        'لا تضع في القيمة الافتراضية استدعاءات ذات أثر جانبي إلا إذا كان الأثر مقصودًا وموثقًا.',
        'في مكتبة منشورة فكّر في أن القيم تُخبَّأ عند المستدعي، فاعتبر تغييرها تغييرًا في الواجهة.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'القيمة الافتراضية للمعامل تُكتب في إعلان الـ constructor، والمترجم يملأ بها الوسائط الناقصة عند موضع الاستدعاء.',
        'لا بد أن تكون القيم من اليمين: لا يجوز معامل بلا قيمة بعد معامل بقيمة، ولا يمكن تخطي وسيط أوسط عند الاستدعاء.',
        'تُكتب القيمة مرة واحدة في الإعلان، وتكرارها في التعريف خارج الـ class خطأ.',
        'constructor كل معاملاته افتراضية هو أيضًا default constructor، فلا تضف <code>T()</code> بجانبه (غموض).',
        'القيمة تعبير يُحسب عند كل استدعاء يحتاجه، ويجوز أن يستخدم ثوابت وأعضاء ساكنة ودوالًا، لا معاملات ولا أعضاء عادية.',
        'القيم الافتراضية تناسب الصيغ التي يتطابق منطقها، والتحميل الزائد يناسب اختلاف الأنواع أو المنطق.',
        'من المخاطر: الغموض مع التحميل الزائد، وتحويل الأنواع الصامت (<code>char</code> إلى <code>size_t</code>)، وتخبئة القيمة عند المستدعين.'
      ]}
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'كل constructors هذه الدروس أنشأت كائنًا جديدًا من قيم نمررها بأيدينا. لكن هناك صيغة أخرى لا بد منها: أن يُنشأ كائن جديد <strong>من كائن موجود</strong>. <code>Account b = a;</code> و<code>show(a)</code> حين تستقبل الدالة نسخة و<code>return</code> لكائن محلي. كل هذه تستدعي constructor خاصًا لا نكتبه عادة لأن المترجم يكتبه عنا. في الدرس القادم نعرف كيف يعمل، ومتى يُنفَّذ بالضبط، ومتى يجب أن نكتبه بأنفسنا: <span class="en">Copy Constructor</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'ادمج هذه الـ constructors الثلاثة في constructor واحد بقيم افتراضية: <code>Product()</code> (الاسم «item» والسعر 0 والكمية 1)، <code>Product(string n)</code> (السعر 0 والكمية 1)، <code>Product(string n, double p, int q)</code>. اطبع منتجًا بلا وسائط ومنتجًا بالاسم والسعر والكمية كلها.',
      hint: 'ثلاثة معاملات بقيمها: <code>"item"</code> و<code>0.0</code> و<code>1</code>. تذكر أن <code>Product()</code> القديم يُحذف.',
      solution: { h: 'constructor واحد يغطي الصيغ الثلاث، والبقية محذوفة لتجنب الغموض.', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Product {
    string name_;
    double price_;
    int qty_;
public:
    Product(const string& n = "item", double p = 0.0, int q = 1)
        : name_(n), price_(p), qty_(q) {}
    void print() const { cout << name_ << " " << price_ << " x" << qty_ << endl; }
};

int main() {
    Product a;
    Product b("pen", 1.5, 10);
    a.print();     // item 0 x1
    b.print();     // pen 1.5 x10
}` } },
    { type: 'practical', level: 'متوسط', q: 'اكتب <code>class Coffee</code> بالمعاملات: <code>size</code> نص بقيمة افتراضية <code>"medium"</code>، و<code>sugar</code> عدد بقيمة 1، و<code>milk</code> منطقي بقيمة <code>false</code>. عرّف الـ constructor <strong>خارج</strong> الـ class بقائمة تهيئة، واطبع ثلاثة كائنات بوسائط مختلفة.',
      hint: 'القيم الافتراضية في الإعلان داخل الـ class فقط. في التعريف الخارجي اكتب <code>Coffee::Coffee(const string&amp; size, int sugar, bool milk)</code> بلا قيم.',
      solution: { h: 'الإعلان يحمل القيم، والتعريف الخارجي بلا قيم، وقائمة التهيئة تبني الأعضاء مباشرة.', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Coffee {
    string size_;
    int sugar_;
    bool milk_;
public:
    Coffee(const string& size = "medium", int sugar = 1, bool milk = false);
    void print() const {
        cout << size_ << ", sugar " << sugar_ << (milk_ ? ", milk" : ", black") << endl;
    }
};

Coffee::Coffee(const string& size, int sugar, bool milk)
    : size_(size), sugar_(sugar), milk_(milk) {}

int main() {
    Coffee a;
    Coffee b("large");
    Coffee c("small", 0, true);
    a.print();     // medium, sugar 1, black
    b.print();     // large, sugar 1, black
    c.print();     // small, sugar 0, milk
}` } },
    { type: 'analysis', level: 'متقدم', q: 'ما سبب فشل ترجمة السطر الأخير؟ وكيف تصلح الـ class مع الإبقاء على الاستدعاءات الثلاثة؟',
      code: String.raw`class Counter {
    int start_, step_;
public:
    Counter(int start = 0, int step = 1) : start_(start), step_(step) {}
    Counter(int start) : start_(start), step_(1) {}
};

int main() {
    Counter a;
    Counter b(5, 2);
    Counter c(5);
}`,
      hint: 'ما الـ constructors التي تقبل استدعاءً بوسيط واحد؟',
      solution: { h: 'السطر <code>Counter c(5);</code> يطابق <code>Counter(int start = 0, int step = 1)</code> (بعد ملء <code>step</code>) و<code>Counter(int start)</code> مطابقة تامة، فهما متساويان في الرتبة والمترجم يعلن «ambiguous». الـ constructor الثاني زائد أصلًا لأن الأول يؤدي عمله نفسه. الحل: حذف <code>Counter(int start)</code>، فتبقى الاستدعاءات الثلاثة (<code>a</code> و<code>b</code> و<code>c</code>) كلها صحيحة بـ constructor واحد.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'أي إعلان لـ constructor يخالف قواعد القيم الافتراضية؟', options: ['<code>T(int a = 1, int b = 2)</code>', '<code>T(int a, int b = 2)</code>', '<code>T(int a = 1, int b)</code>', '<code>T(int a, int b)</code>'], answer: 2,
      explain: 'بعد معامل له قيمة افتراضية لا يجوز معامل بلا قيمة، فالقيم تُكتب من اليمين.',
      wrong: { 0: 'كل المعاملات لها قيمة: صحيح.', 1: 'القيمة على المعامل الأخير فقط: صحيح.', 3: 'لا قيم إطلاقًا: صحيح أيضًا.' } },
    { type: 'mcq', q: 'ماذا يحدث إذا أعطيت كل معاملات الـ constructor قيمًا افتراضية؟', options: ['يرفض المترجم الـ class', 'يصبح الـ constructor أيضًا default constructor يمكن استدعاؤه بلا وسائط', 'يتوقف الـ constructor عن قبول الوسائط', 'يحتاج المستدعي إلى تمرير وسيط واحد على الأقل'], answer: 1,
      explain: 'أي constructor يمكن استدعاؤه بلا وسائط هو default constructor، حتى لو كان له معاملات كلها افتراضية.',
      wrong: { 0: 'هذا الشكل شائع ومقبول.', 2: 'بل يقبل الوسائط كلها كما هي.', 3: 'يمكن استدعاؤه بلا وسائط.' } },
    { type: 'tf', q: 'عند تعريف الـ constructor خارج الـ class يجب تكرار القيم الافتراضية في التعريف أيضًا.', answer: false, explain: 'تكرارها خطأ «redefinition of default argument». تُكتب مرة واحدة في الإعلان.' },
    { type: 'tf', q: 'إذا كانت القيمة الافتراضية استدعاء دالة، فلا تُستدعى الدالة عند تمرير المستدعي للوسيط بنفسه.', answer: true, explain: 'القيمة الافتراضية تعبير يُحسب فقط في الاستدعاءات التي حذفت الوسيط.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`struct P {
    P(int a = 1, int b = 2, int c = 3) { cout << a << b << c << " "; }
};

int main() {
    P x;
    P y(7);
    P z(7, 8);
}`, options: ['123 723 783', '123 723 728', '000 700 780', '123 7 78'], answer: 0,
      explain: 'الوسائط تُملأ من اليسار، وما نقص يؤخذ من القيم الافتراضية: (1,2,3) ثم (7,2,3) ثم (7,8,3).',
      wrong: { 1: 'الثالث هو 3 لا 2، فلا يُعاد استعمال القيمة الثانية.', 2: 'القيم الافتراضية هي 1 و2 و3 لا الأصفار.', 3: 'يُطبع الأرقام الثلاثة دائمًا.' } },
    { type: 'error', q: 'ما سبب فشل ترجمة هذا الكود؟', code: String.raw`class Rect {
    int w_, h_;
public:
    Rect(int w, int h = w) : w_(w), h_(h) {}
};`, options: ['لأن <code>h</code> يجب أن يكون <code>const</code>', 'لأن القيمة الافتراضية لا تستطيع استخدام معامل آخر', 'لأن القيمة الافتراضية يجب أن تكون عددًا حرفيًا فقط', 'لأن الـ constructor لا يقبل معاملين'], answer: 1,
      explain: 'القيمة الافتراضية لا تستعمل المعاملات الأخرى ولا الأعضاء غير الساكنة. الحل: constructor إضافي <code>Rect(int side)</code>.',
      wrong: { 0: 'لا علاقة للـ const.', 2: 'تجوز تعبيرات أخرى كالأعضاء الساكنة والدوال.', 3: 'يقبل أي عدد من المعاملات.' } },
    { type: 'complete', q: 'أكمل ليصبح الرصيد الافتراضي 0.0:', code: String.raw`Account(const string& o, double b ____ 0.0)`, accepted: ['='], explain: 'القيمة الافتراضية تُكتب بعد علامة <code>=</code> مباشرة بجانب المعامل.' },
    { type: 'analysis', q: 'ماذا يحدث عند ترجمة <code>Widget w;</code> مع هذا الـ class؟', code: String.raw`class Widget {
public:
    Widget() {}
    Widget(int size = 10) {}
};`,
      options: ['ينجح، ويُستدعى <code>Widget()</code> لأنه أبسط', 'ينجح، ويُستدعى <code>Widget(10)</code>', 'يفشل: الاستدعاء غامض لأن الصيغتين تطابقان بلا وسائط', 'يفشل: لا يجوز constructor بقيمة افتراضية'], answer: 2,
      explain: 'كلا الـ constructors قابل للاستدعاء بلا وسائط بمطابقة تامة، ولا أفضلية لأحدهما، فيعلن المترجم الغموض.',
      wrong: { 0: 'لا يفضّل المترجم «الأبسط» أبدًا.', 1: 'لا يوجد ترجيح للقيمة الافتراضية.', 3: 'القيمة الافتراضية مسموحة، المشكلة في الجمع.' } },
    { type: 'thinking', q: 'متى تفضّل التحميل الزائد على القيم الافتراضية في الـ constructors؟', options: ['حين تتطابق الصيغ في المنطق وتختلف في عدد الوسائط فقط', 'حين تختلف الصيغ في <strong>نوع</strong> الوسائط أو في المنطق نفسه', 'دائمًا، لأن القيم الافتراضية ممنوعة في الـ constructors', 'لا مكان للتحميل الزائد بعد معرفة القيم الافتراضية'], answer: 1,
      explain: 'القيم الافتراضية تعدل <em>قيم</em> المعاملات لا <em>أنواعها</em> ولا منطقها. إذا اختلف النوع أو المنطق فالتحميل الزائد هو المناسب.',
      wrong: { 0: 'هذه حالة القيم الافتراضية المثالية.', 2: 'القيم الافتراضية مسموحة بلا أي قيد خاص بالـ constructors.', 3: 'ما زالت للتحميل الزائد مواضع لا تغني عنها القيم الافتراضية.' } }
  ]
};
