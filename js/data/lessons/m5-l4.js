/* Module 05 — Lesson 04: Static Initialization */
window.LESSONS['m5-l4'] = {
  ar: 'التهيئة الساكنة (Static Initialization)',
  meta: { min: 40, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'العضو الساكن له وجود قبل أي كائن، فمتى تُعطى له قيمته الأولى؟ ومن يضمن أن قيمته جاهزة عندما يستعملها كائن عام (<span class="en">global</span>) أو ملف آخر؟' },
      { t: 'p', h: 'هذا الدرس يشرح طرق تهيئة الأعضاء الساكنة، وفروق <code>constexpr</code> و<code>inline</code> والتعريف الخارجي، ومشكلة ترتيب التهيئة بين الملفات (<span class="en">static initialization order fiasco</span>) وحلها بنمط <em>الدالة الساكنة المحلية</em>.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['تهيئة العضو الساكن بثلاث طرق: <code>inline</code> وتعريف خارجي و<code>constexpr</code>.', 'معرفة متى تحدث التهيئة (قبل <code>main</code> للمتغيرات الساكنة العامة).', 'فهم مشكلة ترتيب التهيئة بين ملفات الترجمة.', 'استعمال متغير ساكن محلي داخل دالة (<span class="en">function-local static</span>) لضمان التهيئة عند أول استعمال.', 'تجنب الاعتماد على ترتيب تهيئة كائنات عامة.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'طرق التهيئة' },
      { t: 'table', cap: 'تهيئة العضو الساكن', head: ['الطريقة', 'الصيغة', 'ملاحظة'], rows: [
        ['<code>inline</code> (C++17)', '<code>inline static int n = 0;</code>', 'داخل الصنف، الأبسط'],
        ['تعريف خارجي', '<code>int A::n = 0;</code> في ملف <code>.cpp</code> واحد', 'الأسلوب التقليدي'],
        ['<code>constexpr</code>', '<code>static constexpr int k = 5;</code>', 'ثابت وقت الترجمة، <code>inline</code> ضمنيًا في C++17'],
        ['محلي داخل دالة', '<code>static int x = f();</code>', 'يُهيَّأ عند أول مرور بالسطر']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'في C++17 استعمل <code>inline static</code> للمتغيرات و<code>static constexpr</code> للثوابت. التعريف الخارجي ما زال صحيحًا لكنه أطول.' },
      { t: 'callout', k: 'warn', title: 'تنبيه', h: 'كتابة <code>static int n = 0;</code> داخل الصنف دون <code>inline</code> فقط <strong>إعلان</strong>، ويحتاج تعريفًا خارجيًا وإلا فخطأ ربط (<span class="en">linker error</span>).' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'التهيئة قبل main' },
      { t: 'code', level: 'BASIC', title: 'المتغير الساكن العام يُهيَّأ قبل main', code: String.raw`#include <iostream>
using namespace std;

int make(const char* tag, int v) {
    cout << "init " << tag << endl;
    return v;
}

struct Config {
    inline static int a = make("a", 1);
    inline static int b = make("b", 2);
};

int main() {
    cout << "main " << Config::a + Config::b << endl;
}`,
        output: 'init a\ninit b\nmain 3',
        steps: ['تهيئة <code>a</code> ثم <code>b</code> تتم قبل أن تبدأ <code>main</code>.', 'داخل الملف الواحد الترتيب هو ترتيب الظهور.', 'ثم تطبع <code>main</code> المجموع 3.'],
        why: 'كل ما يُطبع قبل <code>main</code> سببه تهيئة ساكنة.' },
      { t: 'h3', h: 'الدالة الساكنة المحلية: تهيئة عند الحاجة' },
      { t: 'code', level: 'INTERMEDIATE', title: 'تهيئة عند أول استدعاء فقط', code: String.raw`#include <iostream>
using namespace std;

int expensive() {
    cout << "computing" << endl;
    return 42;
}

int cached() {
    static int value = expensive();   // initialized once, on first call
    return value;
}

int main() {
    cout << "start" << endl;
    cout << cached() << endl;
    cout << cached() << endl;
}`,
        output: 'start\ncomputing\n42\n42',
        steps: ['<code>start</code> تُطبع أولًا لأن التهيئة لم تحدث بعد.', 'أول استدعاء ينفذ <code>expensive()</code> مرة واحدة.', 'الاستدعاء الثاني يعيد القيمة المخزنة دون حساب.'],
        why: 'في C++11 وما بعده، تهيئة المتغير الساكن المحلي آمنة بين الخيوط.' },
      { t: 'h3', h: 'مشكلة ترتيب التهيئة بين الملفات' },
      { t: 'p', h: 'ترتيب تهيئة المتغيرات الساكنة العامة <strong>بين ملفين</strong> غير محدد. لو استعمل متغير في <code>a.cpp</code> متغيرًا من <code>b.cpp</code> أثناء تهيئته، فقد يقرأه قبل تهيئته. نحاكي الفكرة في ملف واحد:' },
      { t: 'code', level: 'ADVANCED', title: 'الحل: متغير محلي داخل دالة', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Registry {
    string name_;
    int hits_ = 0;
    explicit Registry(string n) : name_(std::move(n)) { cout << "Registry ready" << endl; }
public:
    static Registry& instance() {
        static Registry r("main");        // built on first use, always before use
        return r;
    }
    void hit() { ++hits_; }
    int hits() const { return hits_; }
    Registry(const Registry&) = delete;
    Registry& operator=(const Registry&) = delete;
};

int main() {
    cout << "begin" << endl;
    Registry::instance().hit();
    Registry::instance().hit();
    cout << Registry::instance().hits() << endl;
}`,
        output: 'begin\nRegistry ready\n2',
        steps: ['المُنشئ خاص والنسخ محذوف: لا يمكن إنشاء إلا الكائن الواحد.', '<code>instance()</code> تبني الكائن عند أول استدعاء فقط.', 'لذلك لا يمكن استعماله قبل تهيئته، أيًا كان ترتيب الملفات.', 'الناتج: begin ثم Registry ready ثم 2.'],
        why: 'هذا النمط يعرف بـ <span class="en">Meyers singleton</span>، وهو يحل مشكلة الترتيب.' },
      { t: 'h3', h: 'تهيئة constexpr وقت الترجمة' },
      { t: 'code', level: 'ADVANCED', title: 'ثوابت وجداول وقت الترجمة', code: String.raw`#include <iostream>
#include <array>
using namespace std;

struct Limits {
    static constexpr int kMax = 5;
    static constexpr array<int, 3> kSteps{10, 20, 30};
};

int main() {
    static_assert(Limits::kMax == 5);
    int sum = 0;
    for (int s : Limits::kSteps) sum += s;
    cout << Limits::kMax << " " << sum << endl;
}`,
        output: '5 60',
        steps: ['<code>static_assert</code> تتحقق وقت الترجمة من قيمة <code>kMax</code>.', 'المصفوفة ثابتة ومشتركة.', 'الناتج: 5 ثم 60.'],
        why: 'القيم <code>constexpr</code> لا مشكلة ترتيب معها لأنها محسوبة وقت الترجمة.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm5a-static', title: 'تهيئة الأعضاء الساكنة', cap: 'العضو الساكن واحد على مستوى الصنف ويُهيَّأ مرة واحدة، لا مع كل كائن.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'مولّد أرقام فواتير', code: String.raw`#include <iostream>
using namespace std;

class Invoice {
    inline static int next_ = 1000;
    int no_;
public:
    Invoice() : no_(next_++) {}
    int no() const { return no_; }
};

int main() {
    Invoice a, b, c;
    cout << a.no() << " " << b.no() << " " << c.no() << endl;
}`,
        output: '1000 1001 1002',
        steps: ['<code>next_</code> يبدأ من 1000 مرة واحدة.', 'كل كائن يأخذ الرقم الحالي ثم يزيد العداد.'],
        why: 'التهيئة <code>= 1000</code> لا تتكرر مع كل كائن.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'inline مقابل خارجي', head: ['', 'inline static', 'تعريف خارجي'], rows: [
        ['الموقع', 'داخل الصنف', 'ملف <code>.cpp</code>'],
        ['المعيار', 'C++17', 'كل الإصدارات'],
        ['الخطأ الشائع', 'لا يوجد', 'نسيان التعريف: خطأ ربط'],
        ['header-only', 'نعم', 'لا']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'cache', t: 'تخزين مؤقت', h: 'متغير ساكن محلي يُحسب عند أول طلب.' },
        { ic: 'log', t: 'سجل', h: 'كائن مشترك يُبنى عند أول استعمال.' },
        { ic: 'config', t: 'إعدادات', h: 'ثوابت <code>constexpr</code> مشتركة.' },
        { ic: 'id', t: 'أرقام', h: 'عداد ساكن يبدأ من قيمة محددة.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class A {
    static int n = 0;   // ✗ خطأ ترجمة`, why: 'لا يمكن تهيئة ساكن غير ثابت داخل الصنف دون <code>inline</code>.', right: String.raw`class A {
    inline static int n = 0;   // ✓`, avoid: 'أضف <code>inline</code> (C++17).' },
      { t: 'fix', wrong: String.raw`class A { static int n; };
// لا تعريف في أي ملف
int main() { return A::n; }   // ✗ linker error`, why: 'الإعلان لا يكفي.', right: String.raw`class A { static int n; };
int A::n = 0;                // ✓`, avoid: 'عرّفه مرة واحدة في ملف <code>.cpp</code>.' },
      { t: 'fix', wrong: String.raw`// a.cpp
Logger g_log;        // ✗ يستعمل في مُنشئه كائنًا من b.cpp`, why: 'ترتيب التهيئة بين الملفات غير محدد.', right: String.raw`Logger& log() { static Logger l; return l; }   // ✓`, avoid: 'استعمل متغيرًا ساكنًا محليًا داخل دالة.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['فضّل <code>inline static</code> و<code>static constexpr</code> في C++17.', 'تجنب كائنات عامة تعتمد على بعضها عبر الملفات.', 'استعمل الدالة الساكنة المحلية للموارد المشتركة.', 'اجعل مُنشئ المفرد (singleton) خاصًا واحذف النسخ.', 'لا تضع منطقًا ثقيلًا في تهيئة ساكنة عامة.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الساكن يُهيَّأ مرة واحدة، لا مع كل كائن.', '<code>inline static</code> أبسط طريقة في C++17.', 'التعريف الخارجي يحتاج ملفًا واحدًا فقط.', 'ترتيب التهيئة بين الملفات غير مضمون.', 'المتغير الساكن المحلي يحل المشكلة ويُهيَّأ عند أول استعمال.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'ننتقل الآن إلى مفهوم مختلف: كيف نسمح لدالة خارجية بالوصول إلى الأعضاء الخاصة؟ الدرس القادم: <span class="en">Friend Functions</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب صنف <code>Ticket</code> بعداد ساكن يبدأ من 500 وأنشئ ثلاث تذاكر واطبع أرقامها.',
      hint: 'استعمل <code>inline static</code>.',
      solution: { h: 'الناتج <code>500 501 502</code>.', code: String.raw`#include <iostream>
using namespace std;

class Ticket {
    inline static int next_ = 500;
    int no_;
public:
    Ticket() : no_(next_++) {}
    int no() const { return no_; }
};

int main() {
    Ticket a, b, c;
    cout << a.no() << " " << b.no() << " " << c.no() << endl;
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'اكتب دالة <code>counter()</code> تستعمل متغيرًا ساكنًا محليًا وتزيده عند كل استدعاء. استدعها أربع مرات.',
      hint: 'المتغير المحلي الساكن يحتفظ بقيمته.',
      solution: { h: 'الناتج <code>1 2 3 4</code>.', code: String.raw`#include <iostream>
using namespace std;

int counter() {
    static int n = 0;
    return ++n;
}

int main() {
    cout << counter() << " " << counter() << " " << counter() << " " << counter() << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا يُفضَّل <code>Registry::instance()</code> على متغير عام <code>Registry g_reg;</code> إذا كان الأخير مستعملًا من ملف آخر أثناء تهيئته؟',
      hint: 'فكر في ترتيب التهيئة.',
      solution: { h: 'المتغير العام قد يُستعمل قبل تهيئته لأن ترتيب التهيئة بين الملفات غير محدد. الدالة تبني الكائن عند أول استدعاء فتضمن جاهزيته.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما أبسط طريقة لتهيئة عداد ساكن داخل الصنف في C++17؟',
      options: ['<code>static int n = 0;</code>', '<code>inline static int n = 0;</code>', '<code>const int n;</code>', 'داخل المُنشئ'], answer: 1,
      explain: '<code>inline</code> تجعله تعريفًا كاملًا.',
      wrong: { 0: 'إعلان فقط ويحتاج تعريفًا خارجيًا.', 2: 'ليس ساكنًا.', 3: 'سيعاد في كل كائن.' } },
    { type: 'mcq', q: 'متى تُهيَّأ المتغيرات الساكنة العامة؟',
      options: ['بعد انتهاء main', 'قبل بدء main', 'عند أول كائن فقط', 'لا تُهيَّأ'], answer: 1,
      explain: 'تُهيَّأ قبل <code>main</code>.',
      wrong: { 0: 'لا.', 2: 'لا.', 3: 'لا.' } },
    { type: 'tf', q: 'ترتيب تهيئة المتغيرات الساكنة بين ملفين مختلفين محدد دائمًا.', answer: false,
      explain: 'غير محدد.' },
    { type: 'tf', q: 'المتغير الساكن المحلي داخل دالة يُهيَّأ عند أول مرور.', answer: true,
      explain: 'وليس قبل <code>main</code>.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
int f() {
    static int n = 10;
    n += 5;
    return n;
}
int main() {
    cout << f() << " " << f() << " " << f() << endl;
}`,
      options: ['15 15 15', '15 20 25', '10 15 20', '25 20 15'], answer: 1,
      explain: 'التهيئة مرة واحدة ثم الزيادة 5 عند كل استدعاء.',
      wrong: { 0: 'القيمة محفوظة.', 2: 'تزيد قبل الإرجاع.', 3: 'الترتيب خاطئ.' } },
    { type: 'error', q: 'ما سبب خطأ الربط هنا؟', code: String.raw`class A { static int n; };
int main() { return A::n; }`,
      options: ['لا تعريف للعضو الساكن', 'لأنه خاص', 'لأن main', 'لأنه int'], answer: 0,
      explain: 'الإعلان بلا تعريف.',
      wrong: { 1: 'ليس السبب.', 2: 'ليس السبب.', 3: 'ليس السبب.' } },
    { type: 'complete', q: 'أكمل لتصبح تهيئة داخل الصنف صحيحة في C++17.', code: 'class A {\n    ______ static int n = 0;\n};', accepted: ['inline'],
      explain: '<code>inline static</code>.' },
    { type: 'analysis', q: 'لماذا يحل المتغير الساكن المحلي مشكلة ترتيب التهيئة؟',
      options: ['لأنه يُبنى عند أول استعمال فيكون جاهزًا', 'لأنه أسرع', 'لأنه خاص', 'لأنه ثابت'], answer: 0,
      explain: 'التهيئة مرتبطة بالاستعمال.',
      wrong: { 1: 'ليس السبب.', 2: 'ليس السبب.', 3: 'ليس السبب.' } },
    { type: 'thinking', q: 'ما فائدة حذف مُنشئ النسخ في <code>Registry</code>؟',
      options: ['منع إنشاء نسخ ثانية من الكائن الوحيد', 'تسريع البرنامج', 'جعله ساكنًا', 'إخفاء الاسم'], answer: 0,
      explain: 'يبقى كائن واحد.',
      wrong: { 1: 'لا.', 2: 'لا.', 3: 'لا.' } }
  ]
};
