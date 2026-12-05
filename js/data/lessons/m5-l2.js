/* Module 05 — Lesson 02: Static Member Functions */
window.LESSONS['m5-l2'] = {
  ar: 'الدوال الساكنة (Static Member Functions)',
  meta: { min: 40, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'الأعضاء الساكنة تحتاج دوالًا تتعامل معها دون أن ننشئ كائنًا. تخيل أن تسأل «كم حسابًا أُنشئ؟» فتضطر إلى إنشاء حساب فقط لتسأل! الدالة الساكنة (<span class="en">static member function</span>) هي الحل: دالة تنتمي إلى الصنف لا إلى كائن، وتُستدعى بـ <code>Class::function()</code>.' },
      { t: 'p', h: 'وهي أيضًا الأساس لنمط شائع: دوال المصنع (<span class="en">factory functions</span>) التي تنشئ الكائنات بأسماء معبّرة. في هذا الدرس نتعلم ما تستطيع الدالة الساكنة فعله وما لا تستطيعه، ولماذا.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['تعريف الدالة الساكنة واستدعاؤها بدون كائن.', 'فهم أنها لا تملك <code>this</code> ولذلك لا تصل إلى الأعضاء العادية.', 'استعمالها للوصول إلى الأعضاء الساكنة وكدوال مساعدة.', 'بناء دوال مصنع (<span class="en">named constructors</span>) مع constructor خاص.', 'معرفة أن <code>static</code> لا تُكتب في التعريف خارج الصنف، ولا تكون <code>const</code> أو <code>virtual</code>.', 'التمييز بين الدالة الساكنة والدالة الحرة.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'def', term: 'Static Member Function', h: 'دالة عضوة معلنة بـ <code>static</code>: لا ترتبط بكائن، فلا تملك المؤشر <code>this</code>، وتصل مباشرة إلى الأعضاء الساكنة فقط، وتُستدعى باسم الصنف.' },
      { t: 'table', cap: 'ما تستطيعه الدالة الساكنة', head: ['العملية', 'ممكنة؟', 'السبب'], rows: [
        ['قراءة وتعديل عضو ساكن', 'نعم', 'العضو الساكن لا يحتاج كائنًا'],
        ['قراءة عضو عادي مباشرة', 'لا', 'أي كائن؟ لا يوجد <code>this</code>'],
        ['استدعاء دالة عضوة عادية', 'لا', 'تحتاج كائنًا'],
        ['استدعاء ساكنة أخرى', 'نعم', 'لا كائن مطلوب'],
        ['استعمال عضو عادي عبر كائن تُمرَّر إليها', 'نعم', 'الكائن صريح']
      ] },
      { t: 'callout', k: 'key', title: 'القاعدة', h: 'الدالة الساكنة تعمل على الصنف لا على كائن. تتعامل مع الكائنات فقط إن مُرِّرت إليها كمعاملات.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'الدالة الساكنة تُستدعى دون كائن' },
      { t: 'code', level: 'BASIC', title: 'دوال مساعدة داخل الصنف', code: String.raw`#include <iostream>
using namespace std;

class MathUtil {
public:
    static int square(int x) { return x * x; }
    static int clamp(int v, int lo, int hi) { return v < lo ? lo : (v > hi ? hi : v); }
};

int main() {
    cout << MathUtil::square(7) << " " << MathUtil::clamp(150, 0, 100) << endl;
}`,
        output: '49 100',
        steps: ['لا نحتاج كائنًا من <code>MathUtil</code>.', 'الاستدعاء بمعامل النطاق <code>MathUtil::square(7)</code>.', 'الناتج <code>49 100</code>.'],
        why: 'نجمع الدوال المتصلة تحت اسم الصنف بدل دوال حرة متفرقة.' },
      { t: 'h3', h: 'الوصول إلى الأعضاء الساكنة' },
      { t: 'code', level: 'INTERMEDIATE', title: 'دوال ساكنة تعمل على حالة الصنف', code: String.raw`#include <iostream>
using namespace std;

class Session {
    inline static int active_ = 0;
    int id_;
public:
    Session() : id_(++active_) {}
    ~Session() { --active_; }
    static int active() { return active_; }            // no object needed
    static bool full() { return active_ >= 2; }
    int id() const { return id_; }                      // non-static: needs an object
    // static int bad() { return id_; }                // error: no 'this' in a static function
};

int main() {
    cout << Session::active() << " ";
    Session a;
    Session b;
    cout << Session::active() << " " << boolalpha << Session::full() << endl;
}`,
        output: '0 2 true',
        steps: ['<code>active()</code> و<code>full()</code> تقرآن <code>active_</code> الساكن فتعملان بلا كائن.', 'قبل أي كائن: 0. بعد اثنين: 2، والصنف ممتلئ (true).', 'الدالة <code>bad</code> المعلقة تفشل لأن <code>id_</code> عضو عادي ولا يوجد <code>this</code>.'],
        why: 'القاعدة الأساسية: الساكنة لا ترى إلا الساكن.' },
      { t: 'h3', h: 'دوال المصنع: constructors بأسماء' },
      { t: 'p', h: '<code>Temperature(25)</code> هل هي مئوية أم فهرنهايت؟ الـ constructor لا يستطيع أن يحمل اسمًا. نجعله خاصًا ونقدّم دوالًا ساكنة تُرجع الكائن وتشرح نفسها:' },
      { t: 'code', level: 'ADVANCED', title: 'named constructors', code: String.raw`#include <iostream>
using namespace std;

class Temperature {
    double kelvin_;
    explicit Temperature(double k) : kelvin_(k) {}          // private: only factories can build
public:
    static Temperature fromCelsius(double c)    { return Temperature(c + 273.15); }
    static Temperature fromFahrenheit(double f) { return Temperature((f - 32) * 5 / 9 + 273.15); }
    static Temperature fromKelvin(double k)     { return Temperature(k < 0 ? 0 : k); }
    double celsius() const { return kelvin_ - 273.15; }
};

int main() {
    Temperature a = Temperature::fromCelsius(25);
    Temperature b = Temperature::fromFahrenheit(212);
    Temperature c = Temperature::fromKelvin(-5);
    cout << a.celsius() << " " << b.celsius() << " " << c.celsius() << endl;
}`,
        output: '25 100 -273.15',
        steps: ['الـ constructor خاص، فالطريقة الوحيدة للبناء هي دوال المصنع.', 'كل دالة تقول بوضوح ماذا تعني القيمة: مئوية، فهرنهايت، كلفن.', 'النتائج: 25 ثم 100 (212 فهرنهايت) ثم -273.15 (الكلفن السالب صُحح إلى 0).'],
        why: 'الأسماء تمنع الالتباس، والـ constructor الخاص يمنع البناء بطريقة غامضة.' },
      { t: 'h3', h: 'الدالة الساكنة التي تُرجع كائنًا وحيدًا' },
      { t: 'p', h: 'نمط شائع: دالة ساكنة تُرجع مرجعًا إلى كائن محلي ساكن، فيُنشأ عند أول استعمال ويبقى واحدًا. تُسمى «Meyers singleton». استعملها بحذر لأن الحالة العامة تصعّب الاختبار:' },
      { t: 'code', level: 'ADVANCED', title: 'كائن واحد عند الطلب', code: String.raw`#include <iostream>
using namespace std;

class Settings {
    int volume_ = 5;
    Settings() = default;                                  // private
public:
    Settings(const Settings&) = delete;
    Settings& operator=(const Settings&) = delete;
    static Settings& instance() {
        static Settings s;                                  // created on first call, destroyed at exit
        return s;
    }
    int volume() const { return volume_; }
    void setVolume(int v) { volume_ = v < 0 ? 0 : (v > 10 ? 10 : v); }
};

int main() {
    Settings::instance().setVolume(8);
    Settings& again = Settings::instance();
    cout << again.volume() << " " << boolalpha << (&again == &Settings::instance()) << endl;
}`,
        output: '8 true',
        steps: ['الـ constructor خاص ونسخ الكائن محذوف: لا يمكن أن يوجد أكثر من واحد.', '<code>instance()</code> تنشئ الكائن عند أول نداء وتعيده في كل نداء لاحق.', 'التعديل عبر النداء الأول يظهر في الثاني لأنه كائن واحد، والعنوانان متطابقان.'],
        why: 'بدأت الحالة المشتركة هنا في شكل كائن كامل. هي مفيدة للإعدادات، لكن لا تستعملها لكل شيء.',
        notes: ['تهيئة المتغير المحلي الساكن آمنة من تعدد الخيوط في C++11 وما بعدها.'] },
      { t: 'callout', k: 'warn', title: 'قيود الدالة الساكنة', h: 'لا تُعلن <code>const</code> (لا كائن ليكون ثابتًا)، ولا <code>virtual</code>. وعند التعريف خارج الصنف لا تكرر <code>static</code>: <code>int A::f() { … }</code>.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm5a-static', title: 'الدالة الساكنة تتعامل مع الصنف', cap: 'الدالة الساكنة ترى العضو الساكن المشترك في الأعلى، ولا ترى الحقول الخاصة بكل كائن في الأسفل إلا إن مُرِّرت إليها.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'p', h: 'صنف أدوات للتحقق من المدخلات: كله دوال ساكنة مساعدة، مع منع إنشاء كائن منه أصلًا:' },
      { t: 'code', level: 'REAL-WORLD', title: 'صنف أدوات لا يُنشأ منه كائن', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Validate {
    Validate() = delete;                                    // a pure utility: no objects
public:
    static bool isDigits(const string& s) {
        if (s.empty()) return false;
        for (char c : s) if (c < '0' || c > '9') return false;
        return true;
    }
    static bool inRange(int v, int lo, int hi) { return v >= lo && v <= hi; }
    static bool isPhone(const string& s) { return s.size() == 11 && isDigits(s) && s[0] == '0'; }
};

int main() {
    cout << Validate::isPhone("01012345678") << Validate::isPhone("1012345678") << Validate::isPhone("0101234567a")
         << Validate::inRange(5, 1, 10) << endl;
}`,
        output: '1001',
        steps: ['<code>Validate() = delete</code> يمنع إنشاء كائنات فلا معنى لها.', '<code>isPhone</code> تستعمل ساكنة أخرى <code>isDigits</code> مباشرة.', 'الأول صحيح (1)، والثاني ينقصه صفر البداية (0)، والثالث فيه حرف (0)، و<code>inRange</code> صحيحة (1): <code>1001</code>.'],
        why: 'أسهل تجميع للدوال المتصلة في مكان واحد بدون حالة.',
        notes: ['في C++ يمكن استعمال <code>namespace</code> لنفس الغرض حين لا نحتاج أعضاء خاصة.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'دالة ساكنة مقابل عادية مقابل حرة', head: ['الجانب', 'عادية', 'ساكنة', 'حرة'], rows: [
        ['تحتاج كائنًا', 'نعم', 'لا', 'لا'],
        ['<code>this</code>', 'نعم', 'لا', 'لا'],
        ['تصل للخاص', 'نعم', 'نعم (في الصنف)', 'لا (إلا <code>friend</code>)'],
        ['الاستدعاء', '<code>obj.f()</code>', '<code>Class::f()</code>', '<code>f()</code>'],
        ['الأنسب', 'سلوك كائن', 'عمل يخص الصنف أو مصنع', 'أداة عامة بلا صلة بصنف']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'factory', t: 'دوال المصنع', h: '<code>fromCelsius</code> و<code>fromHex</code> و<code>parse</code>.' },
        { ic: 'wrench', t: 'أدوات مساعدة', h: 'التحقق والتحويل والتنسيق في صنف أدوات.' },
        { ic: 'hash', t: 'مولّدات', h: '<code>nextId()</code> تُرجع المعرّف التالي.' },
        { ic: 'settings', t: 'إعدادات عامة', h: 'كائن واحد للإعدادات عبر <code>instance()</code>.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class A {
    int x_ = 0;
public:
    static int get() { return x_; }     // ✗ لا this`, why: 'الدالة الساكنة لا ترتبط بكائن فلا تعرف أي <code>x_</code> تقصد.', right: String.raw`class A {
    int x_ = 0;
public:
    int get() const { return x_; }       // ✓ عادية`, avoid: 'إن احتجت عضوًا عاديًا فاجعل الدالة عادية.' },
      { t: 'fix', wrong: String.raw`class A {
public:
    static int f() const;               // ✗`, why: 'الساكنة لا تُعلن <code>const</code> لأنه لا يوجد كائن ليكون ثابتًا.', right: String.raw`class A {
public:
    static int f();                      // ✓`, avoid: 'اكتب <code>static</code> بلا <code>const</code>.' },
      { t: 'fix', wrong: String.raw`// في ملف .cpp
static int A::f() { return 1; }         // ✗ static مكررة`, why: 'الكلمة <code>static</code> تُكتب في الإعلان داخل الصنف فقط.', right: String.raw`int A::f() { return 1; }                 // ✓`, avoid: 'في التعريف الخارجي احذف <code>static</code>.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['اجعل الدالة ساكنة إن لم تحتج كائنًا (لا تستعمل <code>this</code> ولا عضوًا عاديًا).', 'استعمل دوال المصنع بأسماء واضحة حين تتعدد طرق البناء.', 'اجعل الـ constructor خاصًا إن أردت أن تتحكم في طريقة البناء.', 'لصنف الأدوات الصرف احذف الـ constructor (<code>= delete</code>) أو استعمل <code>namespace</code>.', 'تجنب Singleton إلا للإعدادات الحقيقية المشتركة.', 'استدعِها بـ <code>Class::f()</code> لتظهر أنها ساكنة.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الدالة الساكنة تنتمي إلى الصنف وتُستدعى بدون كائن.', 'لا تملك <code>this</code> فلا تصل إلا إلى الأعضاء الساكنة (أو كائنات تُمرَّر إليها).', 'لا تُعلن <code>const</code> أو <code>virtual</code>، ولا يُكرَّر <code>static</code> في التعريف الخارجي.', 'تُستعمل لدوال المصنع والأدوات والحالة المشتركة.', 'constructor خاص مع مصانع ساكنة يعطي أسماءً معبرة للبناء.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الآن نجمع الفرق كله. في الدرس القادم، <span class="en">Class-Level vs Object-Level Members</span>، نضع الأعضاء العادية والساكنة جنبًا إلى جنب ونتعلم أسئلة تحدد لأيها ينتمي كل عضو.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب صنف <code>Geo</code> بدالتين ساكنتين <code>double toKm(double miles)</code> و<code>double toMiles(double km)</code> (العامل 1.609). اطبع تحويل 10 أميال.',
      hint: 'دالتان ساكنتان بلا كائن.',
      solution: { h: 'الناتج <code>16.09</code>.', code: String.raw`#include <iostream>
using namespace std;

class Geo {
public:
    static double toKm(double miles) { return miles * 1.609; }
    static double toMiles(double km) { return km / 1.609; }
};

int main() {
    cout << Geo::toKm(10) << endl;
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'أضف إلى <code>Session</code> دالة ساكنة <code>reset()</code> تصفّر عدد الجلسات النشطة. استدعِها بعد إنشاء جلستين واطبع العدد.',
      hint: 'تعدّل العضو الساكن مباشرة.',
      solution: { h: 'الناتج <code>2 0</code>.', code: String.raw`#include <iostream>
using namespace std;

class Session {
    inline static int active_ = 0;
public:
    Session() { ++active_; }
    static int active() { return active_; }
    static void reset() { active_ = 0; }
};

int main() {
    Session a, b;
    cout << Session::active() << " ";
    Session::reset();
    cout << Session::active() << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'أضف إلى <code>Temperature</code> دالة مصنع <code>fromString(const string&amp;)</code> تفهم نصًا مثل <code>"25C"</code> أو <code>"77F"</code> وتبني الكائن. ما نوع الإرجاع الأنسب إن كان النص غير صالح؟',
      hint: 'فكّر في <code>optional</code>.',
      solution: { h: 'النوع الأنسب <code>std::optional&lt;Temperature&gt;</code> لأن الفشل متوقع. تُقسَّم الدالة إلى الرقم والحرف الأخير، ثم تستدعي <code>fromCelsius</code> أو <code>fromFahrenheit</code> وتُرجع <code>nullopt</code> عند غير ذلك.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'أي ما يلي صحيح للدالة الساكنة؟',
      options: ['لها <code>this</code>', 'تُستدعى بدون كائن', 'تُعلن <code>const</code>', 'تصل إلى كل الأعضاء العادية'], answer: 1,
      explain: 'تنتمي إلى الصنف لا إلى كائن.',
      wrong: { 0: 'لا this.', 2: 'لا const.', 3: 'لا تصل إلى العادية.' } },
    { type: 'mcq', q: 'ما فائدة constructor خاص مع دوال مصنع ساكنة؟',
      options: ['تسريع البرنامج', 'التحكم في البناء وأسماء معبّرة', 'منع الهدم', 'حجم أصغر'], answer: 1,
      explain: 'الأسماء تبيّن المعنى والـ constructor الخاص يمنع غيرها.',
      wrong: { 0: 'ليس الهدف.', 2: 'لا علاقة.', 3: 'لا علاقة.' } },
    { type: 'tf', q: 'الدالة الساكنة تستطيع قراءة عضو عادي مباشرة.', answer: false,
      explain: 'لا تملك this فلا تعرف أي كائن.' },
    { type: 'tf', q: 'يمكن استدعاء دالة ساكنة بـ <code>Class::f()</code> دون إنشاء كائن.', answer: true,
      explain: 'هذا هو الاستعمال المعتاد.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
class S {
    inline static int n = 0;
public:
    S() { ++n; }
    ~S() { --n; }
    static int count() { return n; }
};
int main() {
    cout << S::count();
    S a;
    { S b; cout << S::count(); }
    cout << S::count() << endl;
}`,
      options: ['021', '012', '010', '121'], answer: 0,
      explain: 'يطبع 0 قبل أي كائن، ثم 2 مع a وb الحيّين، ثم 1 بعد هدم b: <code>021</code>.',
      wrong: { 1: 'الترتيب معكوس.', 2: 'بعد b المرتين الثانية 2.', 3: 'يبدأ بـ 0 لا 1.' } },
    { type: 'error', q: 'لماذا لا يُترجم هذا الكود؟', code: String.raw`class A {
    int x_ = 1;
public:
    static int get() { return x_; }
};`,
      options: ['لأن get عامة', 'لأن الدالة الساكنة لا تملك this فلا تصل إلى x_', 'لأن x_ خاص', 'لأن int'], answer: 1,
      explain: 'الساكنة لا ترى الأعضاء العادية.',
      wrong: { 0: 'سليم.', 2: 'سليم داخل الصنف.', 3: 'سليم.' } },
    { type: 'complete', q: 'أكمل الكلمة لتكون الدالة ساكنة.', code: 'class A {\npublic:\n    ________ int f();\n};', accepted: ['static'],
      explain: '<code>static</code> تجعلها تنتمي إلى الصنف.' },
    { type: 'analysis', q: 'أي دالة يجب أن تكون ساكنة؟',
      options: ['<code>balance() const</code> في حساب', '<code>fromCelsius(double)</code> التي تبني كائنًا', '<code>deposit(double)</code>', '<code>name() const</code>'], answer: 1,
      explain: 'دالة مصنع لا تحتاج كائنًا قائمًا.',
      wrong: { 0: 'تحتاج كائنًا.', 2: 'تحتاج كائنًا.', 3: 'تحتاج كائنًا.' } },
    { type: 'thinking', q: 'لماذا تُعد الحالة المشتركة (Singleton) خطرة؟',
      options: ['لأنها بطيئة', 'لأنها تصعّب الاختبار وتخفي الاعتماد على حالة عامة', 'لأنها لا تُترجم', 'لأنها تستهلك ذاكرة كبيرة'], answer: 1,
      explain: 'تُدخل اعتمادًا عامًا خفيًا.',
      wrong: { 0: 'ليس السبب.', 2: 'تُترجم.', 3: 'ليس السبب.' } }
  ]
};
