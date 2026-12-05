/* Module 03 — Lesson 5: Constructor Initialization List */
window.LESSONS['m3-l5'] = {
  ar: 'قائمة التهيئة في الـ Constructor',
  meta: { min: 35, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'كل constructors الدروس السابقة كتبت هكذا: <code>{ owner_ = owner; balance_ = b; }</code>. يبدو ذلك تهيئة، لكنه في الحقيقة <strong>إسناد</strong> يحدث بعد أن وُلد الكائن بالفعل. في لحظة دخولك للقوس المعقوف تكون كل الأعضاء قد بُنيت، وما تفعله بعدها هو تعديل قيم موجودة. الفرق يبدو لغويًا حتى تواجه عضوًا ثابتًا <code>const</code>، أو مرجعًا، أو كائنًا بلا default constructor: عندها يفشل الكود نهائيًا.' },
      { t: 'p', h: 'الأداة الصحيحة هي <strong>قائمة التهيئة</strong> (<span class="en">member initializer list</span>): تُكتب بين قوس الـ constructor وجسمه بعد نقطتين <code>:</code>، وتحدد كيف <em>يولد</em> كل عضو بدل أن يولد فارغًا ثم يُعدَّل. في هذا الدرس نفهم ما يحدث فعلًا قبل جسم الـ constructor، ومتى تكون القائمة اختيارية ومتى إلزامية، وأخطر قاعدة فيها: <strong>ترتيب التهيئة يتبع ترتيب الإعلان لا ترتيب الكتابة</strong>.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'كتابة قائمة تهيئة بصيغتيها: <code>m_(v)</code> و<code>m_{v}</code>، وفهم ما يجري قبل تنفيذ جسم الـ constructor.',
        'التمييز بين <strong>التهيئة</strong> (<span class="en">initialization</span>) و<strong>الإسناد</strong> (<span class="en">assignment</span>) وتكلفة الفرق بينهما.',
        'تحديد الحالات التي تفرض القائمة: <code>const</code>، والمراجع، والأعضاء بلا default constructor، والـ base class.',
        'إدراك قاعدة الترتيب (الإعلان لا الكتابة) وتجنب الأخطاء الناتجة عن الاعتماد بين الأعضاء.',
        'استخدام القيم الافتراضية للأعضاء (<span class="en">default member initializers</span>) وفهم تفاعلها مع القائمة.',
        'التحقق من القيم داخل القائمة نفسها باستدعاء دوال مساعدة ساكنة.',
        'معرفة ما يحدث عند رمي استثناء أثناء تهيئة أحد الأعضاء.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'ما الذي يحدث قبل جسم الـ constructor؟' },
      { t: 'p', h: 'عندما ينفذ المترجم <code>Account a("Sara", 500)</code> فإنه لا يقفز مباشرة إلى جسم الـ constructor. هناك مرحلة <strong>قبله</strong> تُبنى فيها كل أجزاء الكائن بالترتيب: أولًا الـ base classes (إن وجدت)، ثم كل عضو من أعضاء الـ class واحدًا واحدًا. فقط بعد اكتمال بناء <em>كل</em> الأعضاء يبدأ تنفيذ الأسطر داخل <code>{ }</code>.' },
      { t: 'def', term: 'Member Initializer List', h: 'قائمة تُكتب بعد نقطتين <code>:</code> وقبل جسم الـ constructor، وتحدد لكل عضو (أو base class) الوسائط التي يُبنى بها مباشرة. أي عضو لم يُذكر فيها يُبنى بـ <strong>default initialization</strong>: عضو من class يستدعى له default constructor، وعضو من نوع أساسي (<code>int</code>، <code>double</code>) يبقى بلا قيمة محددة.' },
      { t: 'p', h: 'بمعنى آخر: كل عضو يُبنى <em>دائمًا</em> قبل الجسم، سواء ذكرته في القائمة أو لم تذكره. السؤال الوحيد هو: هل يُبنى بالقيمة التي تريدها مباشرة، أم يُبنى بقيمة افتراضية ثم تُعدّله في الجسم؟' },
      { t: 'h3', h: 'الصيغة' },
      { t: 'ul', items: [
        '<code>Point(int x, int y) : x_(x), y_(y) { }</code> — أقواس عادية: <em>direct initialization</em>.',
        '<code>Point(int x, int y) : x_{x}, y_{y} { }</code> — أقواس معقوفة: <em>list initialization</em> وتمنع التحويلات الضيقة.',
        'تُفصل العناصر بفاصلة، ويمكن أن يكون الجسم فارغًا إن لم يبق شيء ليُفعل.',
        'لو كان الـ constructor مكتوبًا خارج الـ class فالقائمة تظهر في التعريف لا في الإعلان: <code>Point::Point(int x, int y) : x_(x), y_(y) { }</code>.'
      ]},
      { t: 'h3', h: 'تحل مشكلة تطابق الأسماء' },
      { t: 'p', h: 'تذكر من الدرس الثالث أن <code>x = x</code> في الجسم يسند المعامل لنفسه. في القائمة يختلف الأمر: الاسم <em>خارج</em> القوسين يُبحث عنه دائمًا بين الأعضاء، والاسم <em>داخلهما</em> يُبحث عنه أولًا بين المعاملات. لذلك <code>Point(int x, int y) : x(x), y(y) { }</code> صحيح تمامًا، لكن يُفضَّل الاسم <code>x_</code> للعضو حتى لا يحتار القارئ.' },
      { t: 'h3', h: 'التهيئة مقابل الإسناد' },
      { t: 'table', head: ['', 'التهيئة (في القائمة)', 'الإسناد (في الجسم)'], rows: [
        ['متى؟', 'عند بناء العضو', 'بعد أن بُني العضو بالفعل'],
        ['الخطوات للعضو من class', 'خطوة واحدة: constructor بالقيمة المطلوبة', 'خطوتان: default constructor ثم <code>operator=</code> (وغالبًا كائن مؤقت أيضًا)'],
        ['العضو من نوع أساسي', 'يولد بالقيمة مباشرة', 'يولد بقيمة عشوائية ثم يأخذ القيمة'],
        ['<code>const</code> والمراجع', 'ممكن، وهو الوحيد المسموح', '✗ خطأ ترجمة'],
        ['عضو بلا default constructor', 'ممكن', '✗ خطأ ترجمة (يحتاج default constructor ليبنى أولًا)']
      ]}
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'أربع حالات تُجبرك على القائمة' },
      { t: 'ul', items: [
        '<strong>عضو <code>const</code></strong>: القيمة تُعطى عند الولادة فقط، والإسناد بعدها ممنوع بتعريف <code>const</code>.',
        '<strong>عضو مرجع</strong> (<code>T&amp;</code>): المرجع يجب أن يرتبط بشيء لحظة وجوده، ولا يمكن إعادة ربطه.',
        '<strong>عضو كائن بلا default constructor</strong>: كي يُنفَّذ جسم الـ constructor يجب أن يكون العضو مبنيًا، ولا يمكن بناؤه بلا وسائط، فلا مفر من تمريرها في القائمة.',
        '<strong>الـ base class بلا default constructor</strong>: الأساس يُبنى قبل المشتق، وتمرر وسائطه في القائمة بالاسم <code>Base(args)</code> (سنرى الوراثة في الوحدة 6، وهنا نكتفي بنظرة سريعة).'
      ]},
      { t: 'h3', h: 'الترتيب: الإعلان لا الكتابة' },
      { t: 'callout', k: 'warn', title: 'القاعدة التي تسبب أصعب الأخطاء', h: 'الأعضاء تُهيَّأ <strong>بترتيب إعلانها داخل الـ class</strong>، مهما كان الترتيب الذي كتبتها به في القائمة. المترجم لا يغيّر الترتيب ليناسبك، بل يحذّرك بـ <code>-Wreorder</code> فقط.' },
      { t: 'p', h: 'ما المشكلة؟ إن اعتمدت تهيئة عضو على قيمة عضو آخر، فإما أن يكون الآخر قد بُني قبله أو لا. فالكود <code>Span(int n) : cap_(n * 2), len_(cap_ / 2)</code> يبدو مرتبًا، لكن لو أُعلن <code>len_</code> قبل <code>cap_</code> فإن <code>len_</code> يُهيَّأ أولًا ويقرأ <code>cap_</code> وهو لم يبنَ بعد، وهذا سلوك غير معرَّف (<span class="en">undefined behavior</span>). العلاج بسيط: رتّب الإعلان بحسب الاعتماد، واكتب القائمة بالترتيب نفسه، ولا تتجاهل تحذير <code>-Wreorder</code>.' },
      { t: 'h3', h: 'القيم الافتراضية للأعضاء (NSDMI)' },
      { t: 'p', h: 'منذ C++11 يمكن إعطاء قيمة افتراضية مباشرة عند إعلان العضو: <code>int port_ = 80;</code> أو <code>bool tls_{false};</code>. هذه القيمة تُستخدم عند كل constructor <strong>لا يذكر العضو</strong> في قائمته. إن ذكره فقائمة الـ constructor تتفوق. بهذا لا نكرر الأرقام الافتراضية في كل constructor، ولا ننسى تهيئة عضو أساسي.' },
      { t: 'p', h: 'الصيغة تساعد أيضًا في الدرس السابق (التحميل الزائد): بدل أن يكرر كل constructor الأعضاء التي لا يهتم بها، يكتفي بذكر ما يختلف.' },
      { t: 'h3', h: 'كائنات مركبة: قائمة لكل طبقة' },
      { t: 'p', h: 'كلاس <code>Car</code> يحتوي <code>Engine</code> و<code>Wheel</code> أعضاءً. كل عضو من هذه يملك constructor خاصًا قد يطلب وسائط. الـ <code>Car</code> هو المسؤول عن تمرير الوسائط لهما في قائمته: <code>Car(int hp, int inch) : engine_(hp), wheel_(inch) { }</code>. هكذا تتشكل سلاسل البناء: كل class يعرف فقط ما يخص أعضاءه المباشرين.' },
      { t: 'h3', h: 'التحقق داخل القائمة' },
      { t: 'p', h: 'الجسم هو مكان التحقق المعتاد، لكن لا بأس من فحص القيمة أثناء تهيئة العضو نفسه باستدعاء دالة مساعدة <strong>ساكنة</strong> ترجع القيمة إن صحت وترمي استثناء إن لم تصح: <code>balance_(nonNegative(b))</code>. الميزة أن العضو لا يولد أصلًا بقيمة خاطئة، ولا حاجة لأن ينتظر أحد الجسم. ولا تستدعِ دالة عضو عادية من القائمة قبل اكتمال بناء الكائن إلا بحذر، لأن الكائن لم يكتمل بعد.' },
      { t: 'h3', h: 'إن رمى أحد الأعضاء استثناء' },
      { t: 'p', h: 'لو رمى <code>Customer</code> استثناءً أثناء تهيئة العضو الثالث، فالعضوان الأول والثاني اللذان بُنيا بالفعل <strong>يُهدمان تلقائيًا</strong> بترتيب عكسي، ولا يولد الكائن ولا يُنفَّذ له destructor. لكن أثر جانبي مثل <code>id_(next_++)</code> قد حدث ولا يُلغى؛ سنعود لهذا في مثال الدرس.' },
      { t: 'callout', k: 'key', title: 'القاعدة العملية', h: 'اكتب قائمة التهيئة <em>دائمًا</em> لكل عضو يحتاج قيمة عند الولادة، واجعل الجسم لما بعد البناء (تسجيل، اتصال، تحقق معقد). والأفضل في القائمة أن ترتب الأعضاء بحسب إعلانها بالضبط.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm3b-init-order', title: 'من يُهيَّأ أولًا؟', cap: 'ترتيب الكتابة في القائمة لا يغيّر شيئًا: الأعضاء تُبنى بحسب ترتيب إعلانها في الـ class.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'ما الذي يفعله الإسناد في الجسم؟', code: String.raw`#include <iostream>
using namespace std;

class Noisy {
public:
    Noisy()              { cout << "Noisy()" << endl; }
    Noisy(int)           { cout << "Noisy(int)" << endl; }
    Noisy& operator=(const Noisy&) { cout << "operator=" << endl; return *this; }
};

class InBody {
    Noisy n_;
public:
    InBody(int v) { n_ = Noisy(v); }        // إسناد داخل الجسم
};

class InList {
    Noisy n_;
public:
    InList(int v) : n_(v) {}                // تهيئة مباشرة
};

int main() {
    cout << "-- body" << endl;
    InBody a(1);
    cout << "-- list" << endl;
    InList b(1);
}`,
        output: '-- body\nNoisy()\nNoisy(int)\noperator=\n-- list\nNoisy(int)',
        steps: ['في <code>InBody</code> العضو <code>n_</code> يُبنى أولًا بالـ default constructor (<code>Noisy()</code>) قبل دخول الجسم، لأننا لم نذكره في قائمة.', 'داخل الجسم نبني كائنًا مؤقتًا <code>Noisy(v)</code> ثم نسنده إلى العضو بـ <code>operator=</code>: ثلاث عمليات لقيمة واحدة.', 'في <code>InList</code> يُبنى العضو مباشرة بـ <code>Noisy(int)</code> وينتهي الأمر بعملية واحدة.'],
        why: 'مع <code>int</code> الفرق ضئيل، لكن مع كائنات ثقيلة (<code>string</code> طويلة، <code>vector</code>، اتصال) يعني الإسناد بناءً غير مفيد ثم نسخًا. القائمة تجنب كل ذلك.',
        notes: ['الـ <code>operator=</code> هنا مجرد أداة لإظهار الفرق، وسنكتبه حقًا في الوحدات اللاحقة.', 'أخطر من التكلفة: لو لم يكن لـ <code>Noisy</code> default constructor لما ترجم <code>InBody</code> أصلًا.'] },
      { t: 'code', level: 'BASIC', title: 'الصيغة والتطابق في الأسماء', code: String.raw`#include <iostream>
using namespace std;

class Point {
    int x, y;
public:
    Point(int x, int y) : x(x), y(y) {}     // العضو خارج القوسين والمعامل داخلهما
    void print() const { cout << "(" << x << ", " << y << ")" << endl; }
};

class Rect {
    double w_, h_;
public:
    Rect(double w, double h) : w_(w), h_(h) {}
    Rect(double side) : w_(side), h_(side) {}
    double area() const { return w_ * h_; }
};

int main() {
    Point p(3, 4);
    p.print();
    cout << Rect(2, 5).area() << " " << Rect(3).area() << endl;
}`,
        output: '(3, 4)\n10 9',
        steps: ['في <code>x(x)</code> الاسم الأول (خارج القوسين) هو العضو، والثاني (داخلهما) هو المعامل، فتتم التهيئة بلا أي <code>this-&gt;</code>.', 'الجسم فارغ <code>{}</code> لأن كل العمل تم في القائمة، وهذا شائع جدًا.', 'مع <code>Rect(double side)</code> كلا العضوين يُهيَّآن بنفس الوسيط، وهذا تعبير مباشر عن «المربع».'],
        why: 'القائمة هي الحل الأنيق لمشكلة <code>x = x</code> التي أشرنا إليها في الدرس 3، ولا تتطلب أسماء مختلفة وإن كانت أسماء مختلفة أوضح.',
        notes: ['تُفضَّل التسمية <code>x_</code> للعضو في الدورة لأن الكود الذي يخلط الأسماء مربك لمن يقرؤه بسرعة.', 'يمكن كتابة <code>w_{w}</code> بدل <code>w_(w)</code> ومنع التحويلات الضيقة.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'عضو ثابت ومرجع: لا طريق إلا القائمة', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Sensor {
    const int id_;                          // لا يُسند بعد البناء
    int& log_;                              // مرجع: يجب أن يرتبط عند الولادة
    string name_;
public:
    Sensor(int id, int& log, const string& name)
        : id_(id), log_(log), name_(name) {
        log_++;                             // نكتب في المتغير الخارجي
    }
    void report() const {
        cout << "#" << id_ << " " << name_ << " (log=" << log_ << ")" << endl;
    }
};

int main() {
    int created = 0;
    Sensor a(1, created, "temp");
    Sensor b(2, created, "light");
    a.report();
    b.report();
    cout << "created = " << created << endl;
}`,
        output: '#1 temp (log=2)\n#2 light (log=2)\ncreated = 2',
        steps: ['<code>id_</code> و<code>log_</code> عضوان لا يقبلان الإسناد، فلا يُهيَّآن إلا في القائمة.', 'المرجع <code>log_</code> يرتبط بالمتغير <code>created</code> في <code>main</code>، فكل constructor يزيده فعليًا.', 'عند الطباعة يرى الكائنان نفس القيمة 2 لأن كليهما يشير للمتغير نفسه.'],
        why: 'الأعضاء المرجعية نمط شائع لمشاركة خدمة خارجية (سجل أحداث، قاعدة بيانات، إعدادات) دون امتلاكها. القائمة تضمن أن لا يولد الكائن بمرجع غير مرتبط.',
        notes: ['لو حاولنا <code>id_ = id;</code> في الجسم لرفضه المترجم: assignment of read-only member.', 'احذر: المرجع لا يحمي من أن يموت الكائن المشار إليه قبل صاحب المرجع (dangling).'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'الأعضاء المركبة وترتيب بنائها', code: String.raw`#include <iostream>
using namespace std;

class Engine {
public:
    Engine(int hp) { cout << "Engine " << hp << endl; }
};

class Wheel {
public:
    Wheel(int inch) { cout << "Wheel " << inch << endl; }
};

class Car {
    Wheel  wheel_;                          // يُعلن أولًا
    Engine engine_;                         // ثم هذا
public:
    Car(int hp, int inch) : engine_(hp), wheel_(inch) {   // الكتابة معكوسة
        cout << "Car ready" << endl;
    }
};

int main() {
    Car c(150, 17);
}`,
        output: 'Wheel 17\nEngine 150\nCar ready',
        steps: ['ثلاث نقاط: <code>Engine</code> و<code>Wheel</code> ليس لهما default constructor، فيجب تمرير وسائطهما من قائمة <code>Car</code>.', 'رغم أننا كتبنا <code>engine_</code> أولًا في القائمة، فإن <code>wheel_</code> أُعلن أولًا في الـ class فيُبنى هو أولًا.', 'جسم الـ constructor لا يبدأ إلا بعد بناء الجزأين فيُطبع "Car ready" أخيرًا.'],
        why: 'ترتيب الطباعة هنا ما يثبت القاعدة عمليًا. الـ <code>Car</code> يملك أجزاءه ويبنيها بنفسه بالوسائط التي تلزم كلًا منها.',
        notes: ['سيحذّر g++ مع <code>-Wall</code> بأن <code>engine_</code> سيُبنى بعد <code>wheel_</code>، وهو المقصود في هذا المثال التوضيحي.', 'الهدم يحدث بالترتيب العكسي: الجزء الأحدث بناءً يُهدم أولًا (سنراه في الدرس 11).'] },
      { t: 'code', level: 'ADVANCED', title: 'تتبّع الترتيب والاعتماد بين الأعضاء', code: String.raw`#include <iostream>
using namespace std;

int tag(const char* name, int v) {          // تطبع اسمها لتكشف لحظة التنفيذ
    cout << name << " ";
    return v;
}

class Range {
    int len_;
    int cap_;
    int mid_;
public:
    Range(int n) : mid_(tag("mid", cap_ / 2)), cap_(tag("cap", len_ * 2)), len_(tag("len", n)) {
        cout << endl;
    }
    void print() const { cout << len_ << " " << cap_ << " " << mid_ << endl; }
};

int main() {
    Range r(5);
    r.print();
}`,
        output: 'len cap mid \n5 10 5',
        steps: ['القائمة مكتوبة عكسيًا: <code>mid_</code> ثم <code>cap_</code> ثم <code>len_</code>. لكن الإعلان في الـ class هو <code>len_</code> ثم <code>cap_</code> ثم <code>mid_</code>.', 'التنفيذ يتبع الإعلان: <code>len_ = 5</code> أولًا، ثم <code>cap_ = len_ * 2 = 10</code>، ثم <code>mid_ = cap_ / 2 = 5</code>.', 'نجح الاعتماد لأن كل عضو يقرأ من عضو أُعلن قبله. لو عُكس الإعلان لقرأ <code>cap_</code> قيمة غير مهيأة.'],
        why: 'الترتيب لا يُرى في السطر الذي نكتبه، فكثيرًا ما يعمل كود بالصدفة. التتبع بدالة تطبع اسمها طريقة عملية لتتأكد من ما يحدث فعلًا.',
        notes: ['هذا مثال تعليمي: سيحذّر g++ مع <code>-Wall</code> من <code>-Wreorder</code>. في الكود الحقيقي اكتب القائمة بنفس ترتيب الإعلان فلا يحدث التباس.', 'الأفضل تجنب الاعتماد بين الأعضاء إن أمكن، وبدلًا منه احسب القيمة من المعامل مباشرة: <code>cap_(n * 2), mid_(n)</code>.'] },
      { t: 'code', level: 'ADVANCED', title: 'القيم الافتراضية للأعضاء مع القائمة', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Config {
    string host_ = "localhost";             // قيمة افتراضية للعضو
    int    port_ = 80;
    bool   tls_{false};
    vector<int> retries_;
public:
    Config() {}                                             // كل القيم الافتراضية
    Config(int port) : port_(port) {}                       // يتجاوز port_ فقط
    Config(const string& host, int port, bool tls)
        : host_(host), port_(port), tls_(tls), retries_(3, 5) {}   // ثلاث مرات بقيمة 5
    void print() const {
        cout << host_ << ":" << port_ << (tls_ ? " tls" : " plain")
             << " retries=" << retries_.size() << endl;
    }
};

int main() {
    Config a;
    Config b(8080);
    Config c("example.org", 443, true);
    a.print(); b.print(); c.print();
}`,
        output: 'localhost:80 plain retries=0\nlocalhost:8080 plain retries=0\nexample.org:443 tls retries=3',
        steps: ['الـ constructor الأول لا يذكر أي عضو، فتُستعمل القيم المكتوبة عند الإعلان (<code>"localhost"</code> و80 وfalse) و<code>retries_</code> فارغ.', 'الثاني يذكر <code>port_</code> فقط، فيتجاوز قيمته الافتراضية ويبقى الباقي كما هو.', 'الثالث يذكر كل شيء. لاحظ <code>retries_(3, 5)</code> التي تستدعي constructor الـ vector (ثلاثة عناصر بقيمة 5) لا قائمة بعنصرين.'],
        why: 'هذا يختصر التكرار الذي رأيناه في دروس التحميل الزائد: الأرقام الافتراضية تُكتب مرة واحدة في الإعلان، وكل constructor يذكر الاستثناءات فقط.',
        notes: ['قيمة القائمة تتفوق دائمًا على قيمة الإعلان، ولا يُنفَّذ الاثنان معًا.', 'لو كتبت <code>retries_{3, 5}</code> بالأقواس المعقوفة لحصلت على عنصرين (3 و5) لأن <code>initializer_list</code> تتفوق، كما تعلمنا في الدرس السابق.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'عميل: ثابت وكائن مركب وتحقق في القائمة', code: String.raw`#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

class Address {
    string city_, street_;
public:
    Address(const string& city, const string& street) : city_(city), street_(street) {}
    string full() const { return street_ + ", " + city_; }
};

class Customer {
    inline static int next_ = 1;
    const int id_;
    string name_;
    Address address_;                       // لا default constructor له
    double credit_;

    static const string& nonEmpty(const string& s) {
        if (s.empty()) throw invalid_argument("empty name");
        return s;
    }
    static double nonNegative(double v) {
        if (v < 0) throw invalid_argument("negative credit");
        return v;
    }
public:
    Customer(const string& name, const string& city, const string& street, double credit)
        : id_(next_++), name_(nonEmpty(name)), address_(city, street), credit_(nonNegative(credit)) {}
    void print() const {
        cout << "#" << id_ << " " << name_ << " | " << address_.full() << " | " << credit_ << endl;
    }
};

int main() {
    Customer a("Sara", "Amman", "Main St", 100);
    Customer b("Omar", "Cairo", "Nile Rd", 55.5);
    a.print();
    b.print();
    try {
        Customer c("", "Rabat", "Hassan St", 10);
    } catch (const invalid_argument& e) {
        cout << "rejected: " << e.what() << endl;
    }
    Customer d("Lina", "Tunis", "Habib St", 0);
    d.print();
}`,
        output: '#1 Sara | Main St, Amman | 100\n#2 Omar | Nile Rd, Cairo | 55.5\nrejected: empty name\n#4 Lina | Habib St, Tunis | 0',
        steps: ['<code>id_</code> ثابت يأخذ رقمه من عدّاد ساكن، و<code>address_</code> كائن مركب يحتاج وسيطين، فلا بد من القائمة لكليهما.', 'الدالتان الساكنتان <code>nonEmpty</code> و<code>nonNegative</code> تتحققان أثناء تهيئة العضو نفسه: لا يتشكل أي عضو بقيمة خاطئة.', 'الكائن <code>c</code> رمى استثناءً بعد أن استهلك <code>id_(next_++)</code> الرقم 3، لذلك العميل التالي يأخذ 4. لا ينجو العدّاد من الأثر الجانبي.'],
        why: 'هذا ما تبدو عليه الـ constructors في الأنظمة الفعلية: ثوابت، وأعضاء مركبة، وتحقق، كلها في القائمة. الجسم فارغ لأن العمل كله تم قبله.',
        notes: ['ثغرة الأرقام الضائعة تعني أن العدّاد لا يمثل «عدد العملاء» بل «عدد المحاولات». إن كان التسلسل بلا فجوات شرطًا فادمج الرقم بعد نجاح كل الفحوص.', 'تُرجع <code>nonEmpty</code> مرجعًا للنص الأصلي فلا نسخة إضافية قبل النسخ إلى <code>name_</code>.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'نظرة سريعة: الـ base class في القائمة', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Person {
    string name_;
public:
    Person(const string& name) : name_(name) { cout << "Person(" << name_ << ")" << endl; }
    const string& name() const { return name_; }
};

class Manager : public Person {
    int team_;
public:
    Manager(const string& name, int team) : Person(name), team_(team) {   // الأساس أولًا
        cout << "Manager(" << team_ << ")" << endl;
    }
    void print() const { cout << name() << " manages " << team_ << endl; }
};

int main() {
    Manager m("Sara", 6);
    m.print();
}`,
        output: 'Person(Sara)\nManager(6)\nSara manages 6',
        steps: ['<code>Person</code> لا يملك default constructor، فيجب أن يُمرَّر اسمه من قائمة <code>Manager</code> بالصيغة <code>Person(name)</code>.', 'الـ base class يُبنى قبل أعضاء المشتق، ثم يُبنى <code>team_</code>، ثم يدخل جسم <code>Manager</code>.', 'لذلك الطباعة: <code>Person(Sara)</code> ثم <code>Manager(6)</code>.'],
        why: 'هذه نظرة سريعة على ما ستتعلمه كاملًا في وحدة الوراثة: القائمة هي المكان الوحيد لإخبار الأساس بكيفية بنائه.',
        notes: ['لا حاجة الآن لإتقان الوراثة. المهم أن تعرف أن الـ base class يُبنى كأول عنصر في القائمة وفي التنفيذ.', 'لو نسيت <code>Person(name)</code> لحاول المترجم استدعاء <code>Person()</code> فيفشل لعدم وجوده.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'متى تكفي القائمة ومتى يكفي الجسم؟', head: ['الحالة', 'في القائمة', 'في الجسم'], rows: [
        ['عضو <code>const</code>', 'إلزامي', '✗ خطأ'],
        ['عضو مرجع', 'إلزامي', '✗ خطأ'],
        ['عضو كائن بلا default constructor', 'إلزامي', '✗ خطأ'],
        ['عضو أساسي (<code>int</code>)', 'مفضّل', 'ممكن لكن بقيمة عشوائية قبل الإسناد'],
        ['عضو <code>string</code> أو <code>vector</code>', 'مفضّل (بناء مباشر)', 'ممكن لكن بناء ثم إسناد'],
        ['حساب يعتمد على عدة أعضاء', 'ممكن بحذر شديد', 'أنسب (بعد اكتمال كل الأعضاء)'],
        ['استدعاء دوال عادية، طباعة، تسجيل', '✗ لا تناسب', 'مناسب']
      ]},
      { t: 'table', cap: 'ثلاثة مصادر للقيمة الابتدائية للعضو', head: ['المصدر', 'مثال', 'الأولوية'], rows: [
        ['قائمة التهيئة', '<code>T() : port_(8080) {}</code>', 'الأعلى'],
        ['قيمة افتراضية عند الإعلان', '<code>int port_ = 80;</code>', 'تُستعمل إن لم يذكر الـ constructor العضو'],
        ['لا شيء (default initialization)', '<code>int port_;</code>', 'عضو أساسي: قيمة عشوائية. عضو class: default constructor']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'bank', t: 'حساب برقم ثابت', h: 'رقم الحساب <code>const</code> لا يتغير أبدًا بعد الإنشاء، ولا طريقة لتهيئته إلا بالقائمة.' },
        { ic: 'cpu', t: 'تمرير الخدمات', h: 'كائن يستخدم مرجعًا لـ <code>Logger</code> مشتركًا يُمرَّر عند الإنشاء. المرجع يربط الاثنين وقت الولادة.' },
        { ic: 'building', t: 'أجزاء مركبة', h: '<code>Car</code> تحوي <code>Engine</code> و<code>Wheel</code> يطلبان وسائط. كل class يبني أجزاءه بنفسه عبر قائمته.' },
        { ic: 'school', t: 'سجلات الطلاب', h: 'اسم وعنوان ومعدل، وقيم افتراضية عند الإعلان مثل المعدل 0، وقائمة تجاوزها عند الحاجة فقط.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Sensor {
    const int id_;
    int& ref_;
public:
    Sensor(int id, int& r) {
        id_ = id;                  // ✗ ERROR: assignment of read-only member
        ref_ = r;                  // ✗ ERROR: uninitialized reference member
    }
};`, why: 'العضو الثابت والمرجع يجب أن يتهيآ لحظة بنائهما. في الجسم يكونان قد بُنيا فعلًا (المرجع بلا ارتباط!)، فلا يمكن إسنادهما.', right: String.raw`class Sensor {
    const int id_;
    int& ref_;
public:
    Sensor(int id, int& r) : id_(id), ref_(r) {}   // ✓
};`, avoid: 'أي عضو <code>const</code> أو مرجع فمكانه القائمة وحدها.' },
      { t: 'fix', wrong: String.raw`class Span {
    int len_;
    int cap_;
public:
    Span(int n) : cap_(n * 2), len_(cap_ / 2) {}   // ✗ len_ يُهيَّأ أولًا ويقرأ cap_ غير المهيأ
};`, why: 'الترتيب الفعلي هو الإعلان: <code>len_</code> ثم <code>cap_</code>. عند حساب <code>len_</code> لم يكن <code>cap_</code> قد حصل على قيمة، فتكون النتيجة عشوائية (undefined behavior).', right: String.raw`class Span {
    int cap_;
    int len_;
public:
    Span(int n) : cap_(n * 2), len_(cap_ / 2) {}   // ✓ cap_ أُعلن قبل len_
};`, avoid: 'رتّب الإعلان بحسب الاعتماد واكتب القائمة بنفس الترتيب. فعّل <code>-Wall</code> ولا تتجاهل <code>-Wreorder</code>. الأفضل ألا تعتمد على عضو آخر أبدًا: <code>len_(n)</code>.' },
      { t: 'fix', wrong: String.raw`class Engine {
public:
    Engine(int hp) {}
};
class Car {
    Engine engine_;
public:
    Car(int hp) {                  // ✗ ERROR: no matching function for Engine()
        engine_ = Engine(hp);
    }
};`, why: 'قبل دخول الجسم يحاول المترجم بناء <code>engine_</code> بالـ default constructor، ولا يوجد، فيفشل قبل أن يصل إلى سطر الإسناد.', right: String.raw`class Car {
    Engine engine_;
public:
    Car(int hp) : engine_(hp) {}   // ✓ يُبنى بالوسيط مباشرة
};`, avoid: 'عندما لا يملك العضو default constructor فمرر له وسائطه في القائمة دائمًا.' },
      { t: 'fix', wrong: String.raw`class Buffer {
    std::vector<int> data_;
public:
    Buffer(int n) : data_{n} {}    // ✗ vector بعنصر واحد قيمته n، لا n عنصر
};`, why: 'الأقواس المعقوفة تفضّل constructor الـ <code>initializer_list</code> في الـ vector، فنحصل على عنصر واحد قيمته <code>n</code> لا حجز <code>n</code> عنصرًا.', right: String.raw`class Buffer {
    std::vector<int> data_;
public:
    Buffer(int n) : data_(n) {}    // ✓ n عنصرًا مصفّرة
};`, avoid: 'مع الحاويات استخدم الأقواس العادية لتحديد الحجم، والمعقوفة لتحديد العناصر.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'اكتب قائمة التهيئة لكل عضو يحتاج قيمة عند الولادة، ودع الجسم لما بعد اكتمال البناء.',
        'اكتب أعضاء القائمة بنفس ترتيب إعلانها في الـ class، وفعّل <code>-Wall</code> لتلتقط <code>-Wreorder</code>.',
        'رتّب الإعلان بحيث يسبق العضو الذي يعتمد عليه غيره، أو الأفضل تجنب الاعتماد بين الأعضاء.',
        'استخدم القيم الافتراضية عند الإعلان (<code>int count_ = 0;</code>) لتوحيد الأرقام المشتركة بين constructors كثيرة.',
        'فضّل <code>{}</code> للأنواع الأساسية لتكشف التحويلات الضيقة، و<code>()</code> مع الحاويات عند تحديد الحجم.',
        'لا تستدعِ داخل القائمة دالة عضو عادية تعتمد على أعضاء لم تُبنَ بعد، واستخدم دوالًا ساكنة نقية للتحقق.',
        'الجسم الفارغ <code>{}</code> علامة جيدة: كل ما يلزم تم قبله.',
        'في الأعضاء المركبة مرّر لكل عضو وسائطه، ولا تعتمد على default constructor «للتسهيل» إن كان بلا معنى.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'كل عضو يُبنى <strong>قبل</strong> جسم الـ constructor، وقائمة التهيئة تحدد كيف.',
        'التهيئة في القائمة تبني العضو بالقيمة مباشرة، بينما الإسناد في الجسم يبني بقيمة افتراضية ثم يعدّلها.',
        'القائمة إلزامية مع الأعضاء <code>const</code> والمراجع والكائنات بلا default constructor والـ base class بلا default constructor.',
        'الأعضاء تُهيَّأ بترتيب <strong>إعلانها</strong> لا بترتيب كتابتها، والمترجم يحذّر فقط.',
        'الاعتماد بين الأعضاء آمن فقط إن أُعلن المعتمَد عليه أولًا.',
        'القيمة الافتراضية عند الإعلان تُستعمل ما لم تذكر القائمة العضو، والقائمة تتفوق عليها.',
        'استثناء أثناء بناء عضو يهدم ما بُني قبله ولا يولد الكائن، لكن الآثار الجانبية (كالعدّاد) تبقى.'
      ]}
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'رأينا في الدرس الرابع أن عدة constructors تتكرر فيها الأرقام نفسها: حساب بلا رصيد، وحساب برصيد افتتاحي بمالك افتراضي، وغيرها. وتعلّمنا الآن القيم الافتراضية للأعضاء. لكن هناك أداة ثالثة أكثر مباشرة: <strong>القيم الافتراضية للمعاملات</strong>، حيث يستطيع constructor واحد أن يحل محل ثلاثة. لكنها تتصادم مع التحميل الزائد بطرق مزعجة. هذا موضوع الدرس القادم: <span class="en">Default Arguments in Constructors</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'أعد كتابة هذا الـ constructor ليستخدم قائمة تهيئة، واجعل الجسم فارغًا: <code>Book(const string&amp; title, int pages) { title_ = title; pages_ = pages; }</code>. أضف دالة <code>print()</code> وجرّب كتابًا واحدًا.',
      hint: 'الصيغة: <code>Book(...) : title_(title), pages_(pages) {}</code>.',
      solution: { h: 'كل عضو يُبنى بقيمته مباشرة والجسم يصبح فارغًا.', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Book {
    string title_;
    int pages_;
public:
    Book(const string& title, int pages) : title_(title), pages_(pages) {}
    void print() const { cout << title_ << " (" << pages_ << " pages)" << endl; }
};

int main() {
    Book b("C++ Basics", 320);
    b.print();     // C++ Basics (320 pages)
}` } },
    { type: 'practical', level: 'متوسط', q: 'اكتب <code>class Student</code> فيه عضو ثابت <code>const int id_</code> وعضو <code>string name_</code> وعضو <code>double gpa_</code> بقيمة افتراضية 0.0 عند الإعلان. اكتب constructor بـ <code>(id, name)</code> يترك المعدل على قيمته الافتراضية، وآخر بـ <code>(id, name, gpa)</code>. اطبع كائنين.',
      hint: 'الـ <code>const</code> لا يُهيَّأ إلا في القائمة. الـ constructor الأول لا يذكر <code>gpa_</code> في قائمته.',
      solution: { h: 'القائمة إلزامية للعضو الثابت، والقيمة الافتراضية تغطي الـ constructor الذي لا يذكر المعدل.', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Student {
    const int id_;
    string name_;
    double gpa_ = 0.0;
public:
    Student(int id, const string& name) : id_(id), name_(name) {}
    Student(int id, const string& name, double gpa) : id_(id), name_(name), gpa_(gpa) {}
    void print() const { cout << id_ << " " << name_ << " " << gpa_ << endl; }
};

int main() {
    Student a(1, "Sara");
    Student b(2, "Omar", 3.5);
    a.print();     // 1 Sara 0
    b.print();     // 2 Omar 3.5
}` } },
    { type: 'analysis', level: 'متقدم', q: 'ما الناتج المتوقع، وأي تحذير يعطيه المترجم، وهل في الكود خطر؟',
      code: String.raw`#include <iostream>
using namespace std;

class Pair {
    int second_;
    int first_;
public:
    Pair(int v) : first_(v), second_(first_ + 1) {}
    void print() const { cout << first_ << " " << second_ << endl; }
};

int main() {
    Pair p(10);
    p.print();
}`,
      hint: 'أي العضوين أُعلن أولًا؟ ومن يُهيَّأ أولًا؟',
      solution: { h: 'يعطي المترجم تحذير <code>-Wreorder</code> لأن القائمة تكتب <code>first_</code> قبل <code>second_</code> بينما الإعلان معكوس. التنفيذ الفعلي: <code>second_</code> يُهيَّأ أولًا ويقرأ <code>first_ + 1</code> وهو لم يُبنَ بعد، فتكون قيمته عشوائية (undefined behavior)، وطباعة <code>first_</code> تعطي 10 لكن <code>second_</code> غير مضمون. العلاج: إما إعلان <code>first_</code> قبل <code>second_</code>، أو كتابة <code>second_(v + 1)</code> بدل الاعتماد على عضو آخر.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'متى تُبنى الأعضاء بالنسبة لتنفيذ جسم الـ constructor؟', options: ['بعد تنفيذ الجسم', 'أثناء تنفيذ أسطر الجسم، سطرًا سطرًا', 'قبل دخول الجسم، سواء ذُكرت في القائمة أو لم تُذكر', 'فقط إن ذُكرت في القائمة'], answer: 2,
      explain: 'كل الأعضاء (والـ base classes) تُبنى قبل جسم الـ constructor؛ القائمة تحدد بماذا تُبنى فقط.',
      wrong: { 0: 'الجسم هو آخر خطوة.', 1: 'الجسم لا يبني الأعضاء بل يعدّلها.', 3: 'العضو غير المذكور يُبنى بالتهيئة الافتراضية.' } },
    { type: 'mcq', q: 'أي مما يلي <strong>لا</strong> يحتاج قائمة تهيئة؟', options: ['عضو <code>const int</code>', 'عضو من النوع <code>int&amp;</code>', 'عضو <code>int</code> عادي', 'عضو كائن بلا default constructor'], answer: 2,
      explain: 'العضو <code>int</code> العادي يمكن إسناده في الجسم (وإن كانت القائمة أفضل). الثلاثة الأخرى تفشل بلا قائمة.',
      wrong: { 0: 'لا يقبل الإسناد.', 1: 'المرجع يجب ربطه عند الولادة.', 3: 'لا يمكن بناؤه بلا وسائط.' } },
    { type: 'tf', q: 'ترتيب تهيئة الأعضاء يتبع الترتيب الذي كتبتها به في قائمة التهيئة.', answer: false, explain: 'يتبع ترتيب إعلانها داخل الـ class. القائمة المخالفة تعطي تحذير <code>-Wreorder</code> فقط.' },
    { type: 'tf', q: 'إذا ذكر الـ constructor العضو في قائمته وكان للعضو قيمة افتراضية عند الإعلان، فالقيمة التي في القائمة هي المستعملة.', answer: true, explain: 'قيمة القائمة تتفوق على القيمة الافتراضية عند الإعلان، ولا تُنفَّذ الاثنتان معًا.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`struct M {
    M(const char* n) { cout << n; }
};

class T {
    M a_;
    M b_;
    M c_;
public:
    T() : c_("c"), a_("a"), b_("b") { cout << "T"; }
};

int main() {
    T t;
}`, options: ['abcT', 'cabT', 'Tabc', 'cbaT'], answer: 0,
      explain: 'الإعلان <code>a_</code> ثم <code>b_</code> ثم <code>c_</code>، فتُبنى بهذا الترتيب مهما كُتبت القائمة، ثم يدخل الجسم فتُطبع T.',
      wrong: { 1: 'هذا ترتيب كتابة القائمة، وهو لا يؤثر.', 2: 'الجسم يُنفَّذ بعد بناء الأعضاء.', 3: 'لا يوجد ترتيب عكسي في البناء.' } },
    { type: 'error', q: 'ما سبب فشل ترجمة هذا الكود؟', code: String.raw`class Engine {
public:
    Engine(int hp) {}
};

class Car {
    Engine engine_;
public:
    Car(int hp) { engine_ = Engine(hp); }
};`, options: ['لأن Engine لا يمكن أن يكون عضوًا', 'لأن <code>engine_</code> يُبنى قبل الجسم بـ default constructor غير موجود', 'لأن <code>hp</code> يجب أن يكون <code>const</code>', 'لأن الإسناد ممنوع للكائنات'], answer: 1,
      explain: 'لا يوجد <code>Engine()</code>، وكل عضو يُبنى قبل الجسم، فتفشل الترجمة قبل أن نصل لسطر الإسناد. الحل: <code>Car(int hp) : engine_(hp) {}</code>.',
      wrong: { 0: 'يصلح أي class عضوًا.', 2: 'لا علاقة للـ const هنا.', 3: 'الإسناد مسموح للكائنات القابلة له.' } },
    { type: 'complete', q: 'أكمل قائمة التهيئة لتبني <code>name_</code> من المعامل <code>n</code>:', code: String.raw`Person(const string& n) ____ name_(n) {}`, accepted: [':'], explain: 'القائمة تبدأ بنقطتين <code>:</code> بين قوس الـ constructor وجسمه.' },
    { type: 'analysis', q: 'ما قيمة <code>c.cap_</code> في الكود أدناه بعد الإنشاء؟', code: String.raw`class C {
public:
    int len_ = 4;
    int cap_ = 100;
    C() : cap_(len_ * 3) {}
};
C c;`,
      options: ['12، لأن قيمة القائمة تتفوق على القيمة الافتراضية، و<code>len_</code> أُعلن قبل <code>cap_</code> فهو 4', '100، لأن القيمة الافتراضية أقوى', 'غير محدد، لأن <code>len_</code> لم يُهيَّأ', '4'], answer: 0,
      explain: 'يُهيَّأ <code>len_</code> بـ 4 أولًا (إعلانه أسبق وقيمته الافتراضية)، ثم <code>cap_</code> من القائمة: 4 × 3 = 12. القيمة 100 لا تُستخدم.',
      wrong: { 1: 'القائمة تتفوق على القيمة الافتراضية.', 2: 'له قيمة افتراضية 4.', 3: 'هذه قيمة <code>len_</code> لا <code>cap_</code>.' } },
    { type: 'thinking', q: 'عضو <code>std::string name_</code>: لماذا نفضّل <code>: name_(n)</code> على <code>{ name_ = n; }</code> حتى لو عملت الصيغتان؟', options: ['لأن الإسناد يعطي خطأ ترجمة دائمًا مع string', 'لأن الإسناد يبني string فارغة أولًا ثم يعدّلها (عمل مضاعف)، والقائمة تبنيها بالقيمة مباشرة', 'لأن القائمة تجعل الدالة أسرع في كل الأحوال بفارق كبير', 'لا فرق إطلاقًا'], answer: 1,
      explain: 'الإسناد في الجسم يعني بناءً افتراضيًا ثم إسنادًا. القائمة خطوة واحدة. الفرق صغير مع الأنواع الخفيفة، لكن القاعدة الموحدة تحميك مع الأنواع الثقيلة ومع الأعضاء الثابتة والمراجع.',
      wrong: { 0: 'الإسناد يعمل مع string، لكن بلا ميزة.', 2: 'الفارق ليس دائمًا كبيرًا؛ لا ندّعي ذلك.', 3: 'يوجد فرق: خطوة مقابل خطوتين.' } }
  ]
};
