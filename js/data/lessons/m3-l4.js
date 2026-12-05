/* Module 03 — Lesson 4: Constructor Overloading */
window.LESSONS['m3-l4'] = {
  ar: 'التحميل الزائد للـ Constructors',
  meta: { min: 35, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'في الدرسين السابقين رأينا نوعين من الـ constructors: واحد بلا وسائط يعطي حالة موحدة، وواحد بوسائط يعطي حالة محددة. لكن الحياة العملية تحتاج الاثنين معًا وأكثر. حساب بنكي قد يُفتح باسم المالك فقط، أو باسمه ومبلغ افتتاحي، أو بلا شيء عند قراءته من ملف ثم تعبئته. تاريخ قد يُبنى من ثلاثة أرقام، أو من نص مثل <code>"2024-03-15"</code>، أو بلا وسائط ليمثل «بداية الزمن». كتابة class مختلف لكل حالة غير معقول.' },
      { t: 'p', h: 'الحل هو <strong>التحميل الزائد</strong> (<span class="en">overloading</span>): أن يحمل الـ class عدة constructors بالاسم نفسه ما دامت قوائم معاملاتها مختلفة. المترجم هو من يختار الأنسب عند كل تعريف كائن. هذا الدرس يشرح قواعد هذا الاختيار بدقة، لأن أخطاءه من أغرب أخطاء C++: كود يترجم ويعمل لكنه يستدعي constructor غير الذي قصدته.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'كتابة عدة <span class="en">constructors</span> متحملة زائدًا في class واحد وتوزيع المسؤوليات بينها.',
        'فهم ما يميّز توقيعين عن بعضهما: عدد المعاملات وأنواعها، لا النوع المُعاد ولا أسماء المعاملات.',
        'تتبع خوارزمية المترجم في اختيار الـ constructor: مطابقة تامة ثم ترقية ثم تحويل قياسي ثم تحويل معرَّف من المستخدم.',
        'التعرف على <span class="en">ambiguity</span> (الغموض) وعلاجه بتحويل صريح أو بـ constructor إضافي.',
        'معرفة مفاجآت شائعة: <code>const char*</code> إلى <code>bool</code>، والأفضلية المطلقة لـ <code>initializer_list</code> مع الأقواس المعقوفة.',
        'التحميل بحسب ثبات المرجع (<code>T&amp;</code> مقابل <code>const T&amp;</code>).',
        'معرفة متى لا ينفع التحميل الزائد (توقيعان متطابقان بمعنيين مختلفين) واستخدام الـ static factory بدلًا منه.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'ما هو التحميل الزائد؟' },
      { t: 'def', term: 'Constructor Overloading', h: 'وجود أكثر من <span class="en">constructor</span> في الـ class نفسه، كلها باسم الـ class، وتختلف عن بعضها في <strong>قائمة المعاملات</strong> (العدد أو الأنواع أو الترتيب). المترجم يختار واحدًا منها لكل تعريف كائن بحسب الوسائط المكتوبة.' },
      { t: 'p', h: 'الفكرة نفسها مألوفة من الدوال العادية، لكن في الـ constructors هي أشد أهمية لسببين: أن الـ constructor لا يملك اسمًا مميزًا يختاره المبرمج (كلها تسمى باسم الـ class)، وأن هذا هو المكان الوحيد الذي تُحدد فيه كيف يمكن أن يولد الكائن. مجموع الـ constructors المتاحة هو في الحقيقة <strong>قائمة الطرق المسموحة لإنشاء الكائن</strong>.' },
      { t: 'h3', h: 'ما الذي يميّز توقيعًا عن آخر؟' },
      { t: 'table', head: ['يميّز التوقيع؟', 'مثال', 'ملاحظة'], rows: [
        ['عدد المعاملات', '<code>T()</code> و<code>T(int)</code> و<code>T(int, int)</code>', 'الأوضح والأكثر استعمالًا'],
        ['أنواع المعاملات', '<code>T(int)</code> و<code>T(double)</code> و<code>T(const string&amp;)</code>', 'المترجم يطابق نوع الوسيط الفعلي'],
        ['ترتيب الأنواع', '<code>T(int, string)</code> و<code>T(string, int)</code>', 'مسموح لكنه مربك؛ يصعب تذكره'],
        ['ثبات المرجع أو المؤشر', '<code>T(int&amp;)</code> و<code>T(const int&amp;)</code>', 'مسموح: الثبات هنا جزء من النوع'],
        ['<code>const</code> على معامل بالقيمة', '<code>T(int)</code> و<code>T(const int)</code>', '✗ لا يميّز: هما توقيع واحد (تعريف مكرر)'],
        ['أسماء المعاملات', '<code>T(int a)</code> و<code>T(int b)</code>', '✗ لا تميّز'],
        ['القيم الافتراضية', '<code>T(int)</code> و<code>T(int = 0)</code>', '✗ لا تميّز، وتسبب غموضًا (الدرس القادم)']
      ]},
      { t: 'p', h: 'لاحظ أن الـ constructor بلا نوع إرجاع أصلًا، فلا يمكن أن يختلف توقيعان بنوع الإرجاع كما يحدث مع الدوال في بعض اللغات. كل ما يميّز هو قائمة المعاملات.' },
      { t: 'h3', h: 'كيف يختار المترجم؟ ثلاث خطوات' },
      { t: 'ul', items: [
        '<strong>(1) المرشحون</strong> (<span class="en">candidates</span>): كل constructors الـ class.',
        '<strong>(2) الصالحون</strong> (<span class="en">viable</span>): من يقبل عدد الوسائط، وتوجد لكل وسيط طريقة تحويل ضمنية إلى نوع معامله.',
        '<strong>(3) الأفضل</strong>: يقارن المترجم الصالحين وسيطًا وسيطًا بحسب «رتبة» التحويل. إن وُجد constructor لا يوجد من هو أفضل منه فهو المختار. وإن لم يوجد (تعادل) فالخطأ: <span class="en">ambiguous call</span>. وإن لم يوجد صالح أصلًا فالخطأ: <span class="en">no matching constructor</span>.'
      ]},
      { t: 'callout', k: 'key', title: 'ترتيب الرتب', h: 'من الأفضل إلى الأسوأ: <strong>مطابقة تامة</strong> (نفس النوع، أو إضافة <code>const</code>) ثم <strong>ترقية</strong> (<code>char</code> و<code>short</code> و<code>bool</code> إلى <code>int</code>، و<code>float</code> إلى <code>double</code>) ثم <strong>تحويل قياسي</strong> (<code>long</code> إلى <code>int</code> أو <code>double</code>، ومؤشر إلى <code>bool</code>) ثم <strong>تحويل معرَّف من المستخدم</strong> (مثل <code>const char*</code> إلى <code>std::string</code> عبر constructor الـ string). المهم: المترجم لا ينظر إلى ترتيب كتابة الـ constructors في الـ class.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'الغموض: عندما يتعادل مرشحان' },
      { t: 'p', h: 'إذا كان لـ class الـ constructors <code>Num(int)</code> و<code>Num(double)</code> وكتبت <code>Num n(3L)</code> بمتغير من نوع <code>long</code> فالتحويلان (long إلى int، و long إلى double) كلاهما من رتبة «تحويل قياسي»، ولا أفضلية لأحدهما. المترجم لا يخمن بل يتوقف بخطأ غموض. العلاج واحد من اثنين: تحويل صريح عند الاستدعاء <code>Num n(static_cast&lt;int&gt;(v))</code>، أو إضافة constructor ثالث يطابق النوع (<code>Num(long)</code>).' },
      { t: 'h3', h: 'فخ: من النص الحرفي إلى bool' },
      { t: 'p', h: 'النص الحرفي <code>"hello"</code> نوعه <code>const char[6]</code> ويتحلل إلى <code>const char*</code>. التحويل من <code>const char*</code> إلى <code>bool</code> <strong>تحويل قياسي</strong> (أي مؤشر غير صفري يعطي true)، أما التحويل إلى <code>std::string</code> فهو <strong>معرَّف من المستخدم</strong> لأنه يمر عبر constructor الـ string. القاعدة تقول إن القياسي يتفوق على المعرَّف، فيُختار <code>T(bool)</code> على <code>T(const string&amp;)</code> رغم أن القصد واضح لكل قارئ. هذا الفخ يظهر في كود حقيقي كثيرًا عند التحميل بين <code>bool</code> و<code>string</code>.' },
      { t: 'h3', h: 'الأقواس المعقوفة وـ initializer_list' },
      { t: 'p', h: 'إذا وجد في الـ class constructor يقبل <code>std::initializer_list&lt;T&gt;</code> فإن التهيئة بالأقواس المعقوفة <code>{}</code> تحاول أولًا هذا الـ constructor <strong>قبل أي مرشح آخر</strong>، حتى لو كان غيره مطابقة تامة أفضل. لذلك <code>Bag b{3}</code> لا تستدعي <code>Bag(int)</code> بل constructor القائمة بعنصر واحد. وهذا بالضبط ما يحدث مع <code>vector&lt;int&gt; v(3)</code> (ثلاثة أصفار) مقابل <code>vector&lt;int&gt; v{3}</code> (عنصر واحد قيمته 3).' },
      { t: 'h3', h: 'ثبات المرجع كوسيلة للتمييز' },
      { t: 'p', h: 'الـ constructors <code>T(int&amp;)</code> و<code>T(const int&amp;)</code> مختلفان. المترجم يمرر متغيرًا عاديًا إلى الأول، وكل ما عداه (ثابت، قيمة مؤقتة مثل <code>10</code>) إلى الثاني، لأن القيمة المؤقتة لا ترتبط بمرجع غير ثابت. هذا النمط أساس ما سنراه في الـ copy constructor (<code>T(const T&amp;)</code>) وفي الـ move constructor لاحقًا.' },
      { t: 'callout', k: 'warn', title: 'الـ const على معامل بالقيمة لا يميّز', h: 'التوقيع <code>T(const int a)</code> هو نفسه <code>T(int a)</code> لأن المعامل نسخة محلية، ولا يعني المستدعي أن تكون النسخة ثابتة. كتابتهما معًا تعطي خطأ <span class="en">redefinition</span>. أما <code>const</code> مع المراجع والمؤشرات (<code>const int&amp;</code> و<code>const char*</code>) فجزء من النوع ويميّز.' },
      { t: 'h3', h: 'تجنب التكرار بين الـ constructors' },
      { t: 'p', h: 'كلما زاد عدد الـ constructors تكرر فيها نفس فحوص الصحة والتهيئة. حلّان: دالة خاصة مساعدة (<code>set</code> أو <code>init</code>) تستدعيها كل الـ constructors، كما سنفعل في المثال الواقعي أدناه؛ أو أن يستدعي constructor آخر مباشرة، وهو ما يسمى <span class="en">delegation</span> وسنخصص له الدرس 14. وفي الدرس القادم سنرى أن القيم الافتراضية تختصر عدة constructors في واحد.' },
      { t: 'h3', h: 'متى لا ينفع التحميل الزائد؟' },
      { t: 'p', h: 'التحميل الزائد يعتمد على اختلاف <em>الأنواع</em>، لا اختلاف <em>المعنى</em>. إن أردت أن تبني <code>Temperature</code> من درجة مئوية، أو من فهرنهايت، أو من كلفن، فكلها <code>double</code>: توقيع واحد بثلاثة معانٍ. حينها لا يجدي أي تحميل. الحل المعتمد هو <strong>الـ static factory</strong> (<span class="en">named constructor idiom</span>): تجعل الـ constructor خاصًا وتوفر دوالًا ساكنة بأسماء معبرة <code>fromCelsius</code> و<code>fromKelvin</code> تعيد كائنًا.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm3b-overload-rank', title: 'سلم اختيار الـ constructor', cap: 'المترجم يرتّب كل مرشح بحسب رتبة التحويل لكل وسيط: المطابقة التامة أولًا، وإن تعادل مرشحان في أفضل رتبة فالخطأ غموض.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'ثلاثة constructors لحساب واحد', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Account {
    string owner_;
    double balance_;
public:
    Account() {
        owner_ = "unknown"; balance_ = 0;
        cout << "Account()" << endl;
    }
    Account(const string& owner) {
        owner_ = owner; balance_ = 0;
        cout << "Account(string)" << endl;
    }
    Account(const string& owner, double opening) {
        owner_ = owner; balance_ = opening;
        cout << "Account(string, double)" << endl;
    }
    void print() const { cout << owner_ << ": " << balance_ << endl; }
};

int main() {
    Account a;                              // بلا وسائط
    Account b("Sara");                      // وسيط واحد
    Account c("Omar", 250);                 // وسيطان
    a.print();
    b.print();
    c.print();
}`,
        output: 'Account()\nAccount(string)\nAccount(string, double)\nunknown: 0\nSara: 0\nOmar: 250',
        steps: ['كل تعريف يحمل عدد وسائط مختلفًا، فيختار المترجم الـ constructor الذي يطابق العدد: صفر ثم واحد ثم اثنان.', 'في <code>b("Sara")</code> يتحول النص الحرفي إلى <code>string</code> مؤقتة تُربط بالمعامل <code>const string&amp;</code>.', 'الطباعة داخل الـ constructors تكشف أيها استُدعي، وبعدها <code>print()</code> تعرض الحالة النهائية.'],
        why: 'نفس الـ class يخدم ثلاث حالات استخدام دون أن يضطر المستدعي لتمرير قيم لا معنى لها (مثل مالك فارغ ورصيد صفر في كل مرة).',
        notes: ['الـ constructor الأول يوفر الـ default constructor صراحة، لأن وجود الاثنين الآخرين أطفأ الضمني.', 'التكرار بين الثلاثة واضح (كلها تسند المالك والرصيد). سنعالجه بقائمة التهيئة وبالـ delegation في دروس قادمة.'] },
      { t: 'code', level: 'BASIC', title: 'الاختيار بحسب نوع الوسيط', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Value {
public:
    Value(int v)           { cout << "int " << v << endl; }
    Value(double v)        { cout << "double " << v << endl; }
    Value(const string& v) { cout << "string " << v << endl; }
};

int main() {
    Value a(5);                             // مطابقة تامة: int
    Value b(2.5);                           // مطابقة تامة: double
    Value c(string("hi"));                  // مطابقة تامة: string
    Value d('A');                           // char -> int (ترقية)
    Value e(1.5f);                          // float -> double (ترقية)
    Value f(true);                          // bool -> int (ترقية)
}`,
        output: 'int 5\ndouble 2.5\nstring hi\nint 65\ndouble 1.5\nint 1',
        steps: ['الأسطر الثلاثة الأولى فيها مطابقة تامة، فلا نقاش.', '<code>char</code> لا يوجد له constructor خاص، لكنه يترقّى إلى <code>int</code> ويبقى أفضل من التحويل إلى <code>double</code>، فتُطبع القيمة العددية 65 لحرف A.', '<code>float</code> يترقّى إلى <code>double</code> بلا فقد، و<code>bool</code> يترقّى إلى <code>int</code>.'],
        why: 'يوضح أن «عدم وجود مطابقة تامة» لا يعني خطأ: توجد ترقيات مألوفة تحكم الاختيار، ويجب أن تعرفها حتى لا تتفاجأ بخرج الحرف رقمًا.',
        notes: ['لو أردت التعامل مع <code>char</code> بشكل خاص فأضف <code>Value(char)</code>؛ حينها تصبح مطابقة تامة.', 'لا ترتبط النتيجة بترتيب كتابة الـ constructors في الـ class.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'الترقية مقابل التحويل: متى ينشأ الغموض', code: String.raw`#include <iostream>
using namespace std;

class Num {
public:
    Num(int)    { cout << "Num(int)" << endl; }
    Num(double) { cout << "Num(double)" << endl; }
};

int main() {
    short s = 7;
    float f = 1.5f;
    Num a(s);                               // short -> int: ترقية
    Num b(f);                               // float -> double: ترقية
    Num c(3);                               // مطابقة تامة
    Num d(3.0);                             // مطابقة تامة
    long n = 3;
    Num e(static_cast<int>(n));             // قرار صريح بدل الغموض
    // Num g(n);                            // ✗ ERROR: ambiguous (long->int و long->double تحويلان متساويان)
}`,
        output: 'Num(int)\nNum(double)\nNum(int)\nNum(double)\nNum(int)',
        steps: ['<code>short</code> يترقى إلى <code>int</code> (رتبة ترقية)، و<code>float</code> يترقى إلى <code>double</code>.', 'المتغير <code>long</code> لا يترقى إلى أي منهما؛ كلا الخيارين «تحويل قياسي» من رتبة واحدة. لذلك السطر المعلّق خطأ غموض.', 'التحويل الصريح <code>static_cast&lt;int&gt;</code> يزيل الغموض ويوضح القرار للقارئ.'],
        why: 'الغموض لا يظهر مع <code>int</code> و<code>double</code> بل مع أي نوع ثالث (long وunsigned وsize_t). يتكرر هذا كثيرًا عند تمرير نتيجة <code>.size()</code> أو أي نوع عددي غير مألوف.',
        notes: ['الحل الأنظف عند تكرار المشكلة: اكتب <code>Num(long)</code> مباشرة، أو غيّر الـ class لقبول نوع واحد.', 'تحذيرات <code>-Wall -Wextra</code> لا تلتقط الغموض لأنه خطأ ترجمة أصلًا، بل تلتقط التحويلات الصامتة الأخرى.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'التحميل بحسب ثبات المرجع', code: String.raw`#include <iostream>
using namespace std;

class Slot {
public:
    Slot(int& v)       { cout << "int&" << endl; v++; }
    Slot(const int& v) { cout << "const int&" << endl; }
};

int main() {
    int x = 1;
    const int y = 2;
    Slot a(x);                              // متغير عادي: يمكن تعديله
    Slot b(y);                              // ثابت
    Slot c(10);                             // قيمة مؤقتة (rvalue)
    cout << "x = " << x << endl;
}`,
        output: 'int&\nconst int&\nconst int&\nx = 2',
        steps: ['<code>x</code> متغير غير ثابت، فيُفضَّل <code>int&amp;</code> لأنه مطابقة أدق من <code>const int&amp;</code>.', '<code>y</code> ثابت فلا يرتبط بمرجع غير ثابت، فيبقى <code>const int&amp;</code> الوحيد الصالح.', 'الرقم <code>10</code> قيمة مؤقتة لا يمكن ربطها إلا بمرجع ثابت. والـ constructor الأول عدّل <code>x</code> فصار 2.'],
        why: 'هذا هو النمط الذي سيحكم الـ copy constructor في الدرس السابع: <code>T(T&amp;)</code> و<code>T(const T&amp;)</code> يتعاملان مع المصدر القابل للتعديل والمصدر الثابت.',
        notes: ['قد لا تحتاج هذا النوع من التحميل كثيرًا في الـ constructors، لكن فهمه ضروري لقراءة كود المكتبات.', 'الـ constructor الذي يعدّل وسيطه (مثل <code>v++</code>) نادر ويُستحسن تجنبه لأنه جانبي الأثر على المستدعي.'] },
      { t: 'code', level: 'ADVANCED', title: 'فخ const char* إلى bool', code: String.raw`#include <iostream>
#include <string>
using namespace std;
using namespace std::string_literals;

class Label {
public:
    Label(bool)          { cout << "bool" << endl; }
    Label(const string&) { cout << "string" << endl; }
};

int main() {
    Label a("hello");                       // const char* -> bool (تحويل قياسي)
    Label b(string("hello"));               // مطابقة تامة
    Label c("hello"s);                      // اللاحقة s تصنع std::string
}`,
        output: 'bool\nstring\nstring',
        steps: ['<code>"hello"</code> ليس <code>string</code>. الوصول إلى <code>bool</code> تحويل قياسي (المؤشر غير صفري)، والوصول إلى <code>string</code> تحويل معرَّف من المستخدم (يمر بـ constructor الـ string).', 'القاعدة: التحويل القياسي أفضل من المعرَّف من المستخدم، فيُختار <code>Label(bool)</code> دون أي تحذير.', 'السطران التاليان يمرران <code>std::string</code> فعليًا، فتحدث مطابقة تامة مع <code>Label(const string&amp;)</code>.'],
        why: 'أشد أخطاء الـ overloading مكرًا لأنها تعمل بلا شكوى. الوعي بهذه القاعدة ينقذك من ساعات تنقيح عند التحميل بين <code>bool</code> وأي class يمكن بناؤه من نص.',
        notes: ['الحل الأبسط: لا تحمّل <code>bool</code> مع <code>string</code> في constructors متجاورة، أو أضف <code>Label(const char*)</code> صراحة.', 'اللاحقة <code>s</code> تتطلب <code>using namespace std::string_literals;</code> وهي متاحة منذ C++14.'] },
      { t: 'code', level: 'ADVANCED', title: 'أولوية initializer_list مع الأقواس المعقوفة', code: String.raw`#include <iostream>
#include <initializer_list>
using namespace std;

class Bag {
public:
    Bag(int n)        { cout << "Bag(int) " << n << endl; }
    Bag(int a, int b) { cout << "Bag(int, int) " << a << " " << b << endl; }
    Bag(initializer_list<int> l) { cout << "Bag(list) size " << l.size() << endl; }
};

int main() {
    Bag a(3);                               // الأقواس العادية: لا أولوية للقائمة
    Bag b{3};                               // الأقواس المعقوفة: القائمة أولًا
    Bag c(3, 4);
    Bag d{3, 4};
}`,
        output: 'Bag(int) 3\nBag(list) size 1\nBag(int, int) 3 4\nBag(list) size 2',
        steps: ['<code>Bag a(3)</code> بالأقواس العادية تدخل مباراة الرتب العادية، فيفوز <code>Bag(int)</code> بالمطابقة التامة.', 'مع <code>Bag b{3}</code> يجرّب المترجم أولًا الـ constructors التي تقبل <code>initializer_list</code>. فوجد واحدًا صالحًا (عنصر واحد من نوع int) فاختاره دون النظر لغيره.', 'الأمر نفسه مع <code>d{3, 4}</code>: قائمة بعنصرين، رغم وجود <code>Bag(int, int)</code> المطابق تمامًا.'],
        why: 'لذلك قد تحصل على سلوكين مختلفين من سطرين يختلفان بنوع الأقواس فقط. وهذا سلوك مقصود في حاويات المكتبة القياسية، فاعرفه قبل أن تضيف constructor قائمة إلى class كتبته.',
        notes: ['لو لم يمكن تحويل عناصر القائمة إلى النوع المطلوب (مثلًا <code>Bag b{3.5}</code>) تعذّر استخدام الـ constructor القائمة وتُجرَّب الباقي، لكن تحويل ضيق يعطي خطأ.', 'قاعدة عملية: إن كان لـ class constructor قائمة فاستخدم <code>()</code> لاستدعاء غيره و<code>{}</code> للقوائم.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'تاريخ بأربع طرق ولا تكرار في الفحص', code: String.raw`#include <iomanip>
#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

class Date {
    int y_, m_, d_;
    void set(int y, int m, int d) {         // مكان واحد للفحص
        if (m < 1 || m > 12) throw invalid_argument("month out of range");
        if (d < 1 || d > 31) throw invalid_argument("day out of range");
        y_ = y; m_ = m; d_ = d;
    }
public:
    Date()           { set(1970, 1, 1); }
    Date(int year)   { set(year, 1, 1); }
    Date(int y, int m, int d) { set(y, m, d); }
    Date(const string& iso) {               // "YYYY-MM-DD"
        if (iso.size() != 10) throw invalid_argument("bad format");
        set(stoi(iso.substr(0, 4)), stoi(iso.substr(5, 2)), stoi(iso.substr(8, 2)));
    }
    void print() const {
        cout << setfill('0') << setw(4) << y_ << "-" << setw(2) << m_
             << "-" << setw(2) << d_ << endl;
    }
};

int main() {
    Date a;
    Date b(2025);
    Date c(2024, 3, 15);
    Date d("1999-12-31");
    a.print(); b.print(); c.print(); d.print();
    try {
        Date e(2024, 13, 1);
        e.print();
    } catch (const invalid_argument& ex) {
        cout << "rejected: " << ex.what() << endl;
    }
}`,
        output: '1970-01-01\n2025-01-01\n2024-03-15\n1999-12-31\nrejected: month out of range',
        steps: ['أربعة constructors: بلا وسائط (بداية الزمن)، وبسنة فقط، وبثلاثة أرقام، وبنص ISO.', 'كلها تنتهي باستدعاء الدالة الخاصة <code>set</code> التي تحتوي قواعد الصحة مرة واحدة، فلا تتباين القواعد بين طرق الإنشاء.', 'الشهر 13 يرمي استثناء داخل <code>set</code> فلا يولد الكائن <code>e</code>.'],
        why: 'هذا هو الشكل العملي للتحميل الزائد: واجهات متعددة للإنشاء، وقلب مشترك واحد يفرض الـ invariants. إضافة طريقة خامسة لاحقًا لن تتطلب نسخ القواعد.',
        notes: ['فحص اليوم هنا مبسّط (31 دائمًا)؛ التحقق الحقيقي يراعي طول كل شهر والسنة الكبيسة.', 'الدالة <code>stoi</code> ترمي <code>invalid_argument</code> إن لم يكن النص رقمًا، فيصل خطأ صياغة النص إلى المستدعي بنفس نوع الاستثناء.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'عندما يفشل التحميل: static factory', code: String.raw`#include <iostream>
using namespace std;

class Temperature {
    double celsius_;
    Temperature(double c) { celsius_ = c; }           // خاص: لا يُستدعى من الخارج
public:
    static Temperature fromCelsius(double c)    { return Temperature(c); }
    static Temperature fromFahrenheit(double f) { return Temperature((f - 32) * 5 / 9); }
    static Temperature fromKelvin(double k)     { return Temperature(k - 273.15); }
    double celsius() const { return celsius_; }
    double kelvin() const  { return celsius_ + 273.15; }
};

int main() {
    Temperature a = Temperature::fromCelsius(25);
    Temperature b = Temperature::fromFahrenheit(212);
    Temperature c = Temperature::fromKelvin(300);
    cout << a.celsius() << " " << b.celsius() << " " << c.celsius() << endl;
    cout << a.kelvin() << endl;
}`,
        output: '25 100 26.85\n298.15',
        steps: ['الـ constructor الوحيد خاص ويقبل درجة مئوية، فلا يمكن للمستدعي كتابة <code>Temperature t(25)</code> ثم تخمين الوحدة.', 'ثلاث دوال ساكنة كل منها باسم يصرّح بالوحدة، وتحول القيمة إلى مئوية قبل بناء الكائن.', 'كل تحويل يتم في مكان واحد ثم يستخدم الكائن مئويًا داخليًا فقط.'],
        why: 'ثلاث وحدات كلها <code>double</code>: لا طريقة لتمييز ثلاثة constructors بالأنواع. الاسم هنا يؤدي ما لا تؤديه التواقيع، ويجعل الكود المقروء أوضح من <code>Temperature(25)</code>.',
        notes: ['الدوال الساكنة تعمل داخل الـ class فتستطيع الوصول إلى الـ constructor الخاص.', 'سنعرف في الدرس 15 كلمة <code>explicit</code> التي تمنع تحويل <code>double</code> إلى <code>Temperature</code> ضمنيًا.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'أدوات التنويع في طرق إنشاء الكائن', head: ['الأداة', 'مثال', 'تناسب', 'عيبها'], rows: [
        ['تحميل زائد بالعدد', '<code>T()</code> و<code>T(a)</code> و<code>T(a, b)</code>', 'مستويات من التفصيل بأنواع مختلفة', 'تكرار القيم الافتراضية في كل constructor'],
        ['تحميل زائد بالنوع', '<code>T(int)</code> و<code>T(const string&amp;)</code>', 'أنواع مختلفة المعنى لنفس الحقل', 'قابل للغموض والتحويلات المفاجئة'],
        ['قيم افتراضية', '<code>T(a, b = 0)</code>', 'دمج constructors تختلف بقيمة اختيارية', 'تتعارض مع التحميل الزائد (الدرس 6)'],
        ['static factory', '<code>T::fromKelvin(k)</code>', 'تواقيع متطابقة بمعانٍ مختلفة', 'صياغة أطول، وتحتاج constructor خاصًا'],
        ['tag type', '<code>T(Polar{}, r, a)</code>', 'تمييز النوايا دون أسماء دوال', 'تحتاج struct فارغ لكل نية']
      ]},
      { t: 'table', cap: 'ماذا يحدث عند الاستدعاء؟', head: ['الاستدعاء', 'الـ constructors المتاحة', 'النتيجة'], rows: [
        ['<code>Num n(3);</code>', '<code>Num(int)</code>, <code>Num(double)</code>', 'مطابقة تامة: <code>Num(int)</code>'],
        ['<code>Num n(\'a\');</code>', '<code>Num(int)</code>, <code>Num(double)</code>', 'ترقية إلى int'],
        ['<code>Num n(3L);</code>', '<code>Num(int)</code>, <code>Num(double)</code>', '✗ ERROR: ambiguous'],
        ['<code>Num n("x");</code>', '<code>Num(int)</code>, <code>Num(double)</code>', '✗ ERROR: no matching constructor'],
        ['<code>Label l("x");</code>', '<code>Label(bool)</code>, <code>Label(const string&amp;)</code>', 'يُستدعى <code>Label(bool)</code> دون تحذير']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'bank', t: 'فتح الحسابات', h: 'حساب جديد باسم المالك، أو بمبلغ افتتاحي، أو حساب فارغ يُملأ من قاعدة البيانات. ثلاثة constructors لثلاث حالات حقيقية.' },
        { ic: 'cart', t: 'الطلبات والبنود', h: 'بند يُبنى بالمنتج فقط (كمية 1)، أو بالمنتج والكمية، أو بالمنتج والكمية والخصم. كل مستوى تفصيل له constructor.' },
        { ic: 'school', t: 'تواريخ وأوقات', h: 'تاريخ من ثلاثة أرقام، أو من نص ISO، أو من عدد أيام. كلها طرق مختلفة لبناء القيمة نفسها وتنتهي بنفس الفحوص.' },
        { ic: 'shapes', t: 'الأشكال', h: 'مربع بضلع واحد، ومستطيل بعرضين، ونقطة بإحداثيين. بعضها بمعامل واحد وبعضها باثنين، والتحميل يعبّر عن الفرق.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Box {
public:
    Box(int side)       { /* ... */ }
    Box(const int side) { /* ... */ }   // ✗ ERROR: redefinition
};`, why: 'الـ <code>const</code> على معامل يُمرَّر بالقيمة ليس جزءًا من التوقيع، فهما constructor واحد معرَّف مرتين.', right: String.raw`class Box {
public:
    Box(int side)          { /* ... */ }
    Box(int w, int h)      { /* ... */ }   // ✓ العدد يميّز
};`, avoid: 'اختلف بالعدد أو بنوع المعامل الفعلي (<code>const&amp;</code> مع المراجع)، لا بإضافة <code>const</code> على معامل بالقيمة.' },
      { t: 'fix', wrong: String.raw`class Num {
public:
    Num(int);
    Num(double);
};

int main() {
    long n = 42;
    Num a(n);                      // ✗ ERROR: ambiguous
}`, why: 'التحويلان من <code>long</code> إلى <code>int</code> وإلى <code>double</code> من الرتبة نفسها (قياسي)، فلا أفضلية. المترجم يتوقف ولا يخمن.', right: String.raw`int main() {
    long n = 42;
    Num a(static_cast<int>(n));    // ✓ نحدد القرار
}
// أو أضف Num(long) إلى الـ class`, avoid: 'عند تحميل <code>int</code> و<code>double</code> أضف الأنواع المتوسطة أيضًا إن كانت تُستخدم، أو اعمل تحويلًا صريحًا عند الاستدعاء.' },
      { t: 'fix', wrong: String.raw`class Label {
public:
    Label(bool b);
    Label(const std::string& s);
};

int main() {
    Label l("ready");              // ✗ يستدعي Label(bool) دون تحذير
}`, why: 'النص الحرفي يتحول إلى <code>bool</code> بتحويل قياسي، وهو أقوى من التحويل المعرَّف من المستخدم إلى <code>string</code>. يعمل الكود لكنه يخالف القصد.', right: String.raw`class Label {
public:
    Label(bool b);
    Label(const std::string& s);
    Label(const char* s) : Label(std::string(s)) {}   // ✓ يلتقط النص مباشرة
};`, avoid: 'اكتب constructor صريحًا لـ <code>const char*</code>، أو لا تحمّل <code>bool</code> مع <code>string</code> أصلًا. (الصيغة التفويضية في الـ constructor الأخير ستُشرح في الدرس 14.)' },
      { t: 'fix', wrong: String.raw`class Temperature {
public:
    Temperature(double celsius);
    Temperature(double fahrenheit);   // ✗ ERROR: نفس التوقيع
};`, why: 'تغيير اسم المعامل لا يغير التوقيع. توقيعان متطابقان يعنيان تعريفًا مكررًا، حتى لو كان المعنى مختلفًا عندك.', right: String.raw`class Temperature {
    explicit Temperature(double celsius);
public:
    static Temperature fromCelsius(double c);
    static Temperature fromFahrenheit(double f);
};`, avoid: 'عندما يختلف المعنى ولا يختلف النوع، استخدم static factory بأسماء مفصحة، لا محاولات تحميل.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'اجعل كل constructor يمثل طريقة <em>واضحة</em> مختلفة لإنشاء الكائن، لا اختلافًا شكليًا في الأنواع.',
        'ضع قواعد الصحة والتهيئة في مكان واحد (دالة خاصة أو constructor أساسي) واجعل الباقي يستدعيه.',
        'لا تحمّل constructors متشابهة الأنواع المتجاورة (<code>int</code> و<code>long</code> و<code>double</code>) إلا لو توقعت الاستدعاء بكل منها.',
        'احذر <code>bool</code> مع <code>string</code> أو مع أي نوع يُبنى من <code>const char*</code>.',
        'تجنب constructors بترتيب أنواع مختلف <code>T(int, string)</code> و<code>T(string, int)</code> لأنها تُنسى وتخطئ.',
        'إن احتجت وحدات أو أنماطًا مختلفة لنفس النوع فاستخدم <span class="en">static factory</span> بأسماء معبرة.',
        'لا تُضف constructor يقبل <code>initializer_list</code> دون قصد، فهو يغيّر معنى <code>{}</code> لكل المستخدمين.',
        'اختبر كل constructor بحالة واحدة على الأقل، وحاول استدعاءه بنوع «مجاور» (<code>long</code> أو <code>char</code>) لترى النتيجة.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'التحميل الزائد يسمح بعدة constructors في class واحد تختلف في عدد المعاملات أو أنواعها.',
        'لا يميّز التوقيع: نوع الإرجاع (غير موجود)، أسماء المعاملات، <code>const</code> على معامل بالقيمة، القيم الافتراضية.',
        'المترجم يرتّب الصالحين برتب: مطابقة تامة، ترقية، تحويل قياسي، تحويل معرَّف من المستخدم؛ ويتجاهل ترتيب كتابة الـ constructors.',
        'تعادل مرشحين في أفضل رتبة يعني خطأ <span class="en">ambiguous</span>؛ يُحل بتحويل صريح أو constructor مطابق.',
        '<code>const char*</code> يتحول إلى <code>bool</code> قبل <code>string</code>، و<code>{}</code> تفضّل <code>initializer_list</code> على كل ما عداه.',
        'ثبات المرجع (<code>T&amp;</code> مقابل <code>const T&amp;</code>) يميّز، وهو أساس الـ copy constructor.',
        'عندما تتطابق التواقيع ويختلف المعنى استخدم <span class="en">static factory</span>.'
      ]}
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'لاحظنا طوال الدرس أن الـ constructors تكرر كثيرًا نفس الأسطر: <code>owner_ = owner; balance_ = 0;</code>. وفي كل مرة نبدأ الأعضاء ثم نعدّلها، بدل أن «تولد» بقيمها الصحيحة. ثم هناك أعضاء لا يمكن أصلًا إسنادها في الجسم: الثوابت، والمراجع، والأعضاء التي ليس لها default constructor. الأداة التي تحل ذلك كله هي <span class="en">Constructor Initialization List</span>، وهي موضوع الدرس القادم.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>class Rectangle</code> بثلاثة constructors: بلا وسائط (مستطيل 1×1)، وبوسيط واحد <code>side</code> (مربع)، وبوسيطين <code>w</code> و<code>h</code>. أضف <code>area() const</code>. أنشئ ثلاثة كائنات بالطرق الثلاث واطبع مساحة كل منها.',
      hint: 'ثلاثة constructors بأعداد مختلفة من المعاملات: لا غموض. استخدم <code>double</code> للمعاملات.',
      solution: { h: 'العدد المختلف للمعاملات يجعل اختيار المترجم واضحًا: صفر، واحد، اثنان.', code: String.raw`#include <iostream>
using namespace std;

class Rectangle {
    double w_, h_;
public:
    Rectangle()                { w_ = 1;    h_ = 1; }
    Rectangle(double side)     { w_ = side; h_ = side; }
    Rectangle(double w, double h) { w_ = w; h_ = h; }
    double area() const { return w_ * h_; }
};

int main() {
    Rectangle a;
    Rectangle b(4);
    Rectangle c(3, 2.5);
    cout << a.area() << " " << b.area() << " " << c.area() << endl;   // 1 16 7.5
}` } },
    { type: 'practical', level: 'متوسط', q: 'اكتب <code>class Fraction</code> بثلاثة constructors: <code>Fraction()</code> يبني 0/1، و<code>Fraction(int n)</code> يبني n/1، و<code>Fraction(int n, int d)</code> يرمي <code>invalid_argument</code> إذا كان <code>d == 0</code> ويختصر الكسر بقاسم مشترك أكبر (<code>std::gcd</code> من <code>&lt;numeric&gt;</code>). اطبع الكسور <code>Fraction()</code> و<code>Fraction(5)</code> و<code>Fraction(6, 8)</code> ثم جرّب <code>Fraction(1, 0)</code>.',
      hint: 'ضع الاختصار والفحص في دالة خاصة <code>set</code> تستدعيها الـ constructors، ولا تنسَ أن المقام يجب أن يبقى موجبًا.',
      solution: { h: 'المنطق المشترك في دالة خاصة، والـ constructors الثلاثة طرق مختلفة لتمرير القيم.', code: String.raw`#include <iostream>
#include <numeric>
#include <stdexcept>
using namespace std;

class Fraction {
    int n_, d_;
    void set(int n, int d) {
        if (d == 0) throw invalid_argument("zero denominator");
        if (d < 0) { n = -n; d = -d; }
        int g = gcd(n, d);
        if (g == 0) g = 1;
        n_ = n / g;
        d_ = d / g;
    }
public:
    Fraction()          { set(0, 1); }
    Fraction(int n)     { set(n, 1); }
    Fraction(int n, int d) { set(n, d); }
    void print() const { cout << n_ << "/" << d_ << endl; }
};

int main() {
    Fraction().print();          // 0/1
    Fraction(5).print();         // 5/1
    Fraction(6, 8).print();      // 3/4
    try {
        Fraction f(1, 0);
        f.print();
    } catch (const invalid_argument& e) {
        cout << e.what() << endl;   // zero denominator
    }
}` } },
    { type: 'analysis', level: 'متقدم', q: 'للـ class المعطى constructors لـ <code>int</code> و<code>double</code>. لكل سطر في <code>main</code>: هل يترجم؟ وإن ترجم فأي constructor يُستدعى؟',
      code: String.raw`class Shape {
public:
    Shape(int);
    Shape(double);
};

int main() {
    Shape a(1);
    Shape b(1.0f);
    Shape c(1L);
    Shape d('x');
    Shape e("x");
}`,
      hint: 'صنّف كل تحويل: مطابقة تامة؟ ترقية؟ تحويل قياسي؟ هل يوجد تحويل أصلًا؟',
      solution: { h: '<code>a</code>: مطابقة تامة مع <code>Shape(int)</code>. <code>b</code>: <code>float</code> يترقى إلى <code>double</code> فيُستدعى <code>Shape(double)</code>. <code>c</code>: خطأ غموض لأن <code>long</code> يتحول إلى <code>int</code> وإلى <code>double</code> بتحويلين قياسيين متعادلين. <code>d</code>: <code>char</code> يترقى إلى <code>int</code> فيُستدعى <code>Shape(int)</code>. <code>e</code>: خطأ لعدم وجود constructor صالح، إذ لا يتحول <code>const char*</code> إلى <code>int</code> ولا <code>double</code>.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'أي مما يلي <strong>يكفي</strong> لتمييز constructor عن آخر في الـ class نفسه؟', options: ['اختلاف أسماء المعاملات', 'اختلاف نوع الإرجاع', 'اختلاف عدد المعاملات أو أنواعها', 'اختلاف ترتيب كتابتهما في الـ class'], answer: 2,
      explain: 'التوقيع يتكون من عدد المعاملات وأنواعها وترتيبها. الأسماء لا تدخل فيه، ولا يوجد نوع إرجاع للـ constructor، وترتيب الكتابة لا أثر له.',
      wrong: { 0: 'أسماء المعاملات لا تدخل في التوقيع.', 1: 'الـ constructor بلا نوع إرجاع أصلًا.', 3: 'ترتيب كتابة الـ constructors لا يؤثر على الاختيار.' } },
    { type: 'mcq', q: 'لدينا <code>Num(int)</code> و<code>Num(double)</code> ومتغير <code>long n</code>. ما نتيجة <code>Num a(n);</code>؟', options: ['يُستدعى <code>Num(int)</code>', 'يُستدعى <code>Num(double)</code>', 'خطأ ترجمة: استدعاء غامض', 'يُستدعى الـ default constructor'], answer: 2,
      explain: 'تحويل long إلى int وإلى double كلاهما «تحويل قياسي» بالرتبة نفسها، فلا يوجد أفضل ويعلن المترجم الغموض.',
      wrong: { 0: 'ليس هناك أفضلية للـ int.', 1: 'ولا للـ double.', 3: 'الـ default constructor لا يقبل وسائط.' } },
    { type: 'tf', q: 'يمكن كتابة <code>Box(int a)</code> و<code>Box(const int a)</code> معًا في الـ class نفسه لأن <code>const</code> يميّز بينهما.', answer: false, explain: 'الـ const على معامل بالقيمة لا يدخل التوقيع، فهما تعريف مكرر وتظهر رسالة redefinition.' },
    { type: 'tf', q: 'إذا وجد constructor يقبل <code>initializer_list</code>، فإن <code>T t{3, 4};</code> تفضله على <code>T(int, int)</code> رغم أنه مطابقة تامة.', answer: true, explain: 'التهيئة بالأقواس المعقوفة تجرّب constructors الـ initializer_list أولًا، ولا تنتقل لغيرها إلا إن لم تصلح.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`class Label {
public:
    Label(bool)          { cout << "B"; }
    Label(const string&) { cout << "S"; }
};

int main() {
    Label a("x");
    Label b(string("x"));
    Label c(2.5);
}`, options: ['BSB', 'SSS', 'SSB', 'BSS'], answer: 0,
      explain: '<code>"x"</code> يتحول إلى bool بتحويل قياسي (يتفوق على المعرَّف من المستخدم) فيطبع B. <code>string("x")</code> مطابقة تامة فيطبع S. <code>2.5</code> يتحول إلى bool (ولا يتحول إلى string) فيطبع B.',
      wrong: { 1: 'النص الحرفي ليس string، فلا تحدث مطابقة تامة له.', 2: 'الرقم العشري لا يتحول إلى string.', 3: 'الرقم العشري يتحول إلى bool لا string.' } },
    { type: 'error', q: 'ما سبب فشل ترجمة هذا الكود؟', code: String.raw`class Temperature {
public:
    Temperature(double celsius) { }
    Temperature(double fahrenheit) { }
};`, options: ['لأن double لا يصلح معاملًا', 'لأن التوقيعين متطابقان (<code>Temperature(double)</code> مرتين) فهو تعريف مكرر', 'لأن الـ constructor يجب أن يحمل نوع إرجاع', 'لأن اسم المعامل يجب أن يكون متطابقًا'], answer: 1,
      explain: 'الأسماء لا تغير التوقيع. الحل: static factory <code>fromCelsius</code> و<code>fromFahrenheit</code> بدل التحميل.',
      wrong: { 0: 'double معامل صالح.', 2: 'الـ constructor بلا نوع إرجاع.', 3: 'الأسماء لا تهم أصلًا.' } },
    { type: 'complete', q: 'أكمل لاستدعاء <code>Label(const string&amp;)</code> بدل <code>Label(bool)</code> باستخدام لاحقة النص الحرفي (مع <code>using namespace std::string_literals;</code>):', code: String.raw`Label l("hello"____);`, accepted: ['s', 'S'], explain: 'الكتابة <code>"hello"s</code> تصنع <code>std::string</code> فتحدث مطابقة تامة مع <code>Label(const string&amp;)</code>.' },
    { type: 'analysis', q: 'ما الذي سيُطبع في الكود أدناه ولماذا؟', code: String.raw`class Slot {
public:
    Slot(int& v)       { cout << "A"; }
    Slot(const int& v) { cout << "B"; }
};

int x = 1;
const int y = 2;
Slot s1(x);
Slot s2(y);
Slot s3(10);`,
      options: ['ABB: المتغير العادي يفضّل المرجع غير الثابت، والثابت والقيمة المؤقتة لا يرتبطان إلا بمرجع ثابت', 'AAA: كل الاستدعاءات تذهب لأول constructor', 'BBB: المرجع الثابت دائمًا هو الأفضل', 'خطأ غموض'], answer: 0,
      explain: 'ثبات المرجع جزء من النوع: <code>x</code> غير ثابت فيطابق <code>int&amp;</code> بدقة أكبر. <code>y</code> ثابت و<code>10</code> قيمة مؤقتة، وكلاهما لا يمكن ربطه بمرجع غير ثابت.',
      wrong: { 1: 'لا يرتبط الثابت ولا المؤقت بـ <code>int&amp;</code>.', 2: 'المتغير العادي يطابق <code>int&amp;</code> بأفضلية.', 3: 'لا يوجد تعادل: كل استدعاء له فائز واحد.' } },
    { type: 'thinking', q: 'تريد class <code>Distance</code> يُبنى من أمتار أو من كيلومترات أو من أميال، وكلها <code>double</code>. ما أفضل تصميم؟', options: ['ثلاثة constructors بمعامل <code>double</code> وتسمية المعاملات meters وkm وmiles', 'constructor خاص واحد ودوال ساكنة <code>fromMeters</code> و<code>fromKm</code> و<code>fromMiles</code>', 'constructor واحد بمعامل ثانٍ نصي للوحدة ("km") يُفحص في الجسم', 'ثلاثة constructors يختلف كل منها بعدد المعاملات'], answer: 1,
      explain: 'التواقيع متطابقة فلا ينفع التحميل. الـ static factory يعطي أسماء تكشف النية ويحوّل إلى وحدة داخلية واحدة ولا يسمح بوحدة خاطئة.',
      wrong: { 0: 'ثلاثة تواقيع متطابقة تعني تعريفًا مكررًا.', 2: 'نص الوحدة يؤجل الخطأ إلى وقت التشغيل ويسمح بقيم خاطئة.', 3: 'عدد المعاملات لا علاقة له بالوحدة، وسيجبر المستخدم على قيم وهمية.' } }
  ]
};
