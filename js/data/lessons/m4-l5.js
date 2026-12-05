/* Module 04 — Lesson 05: Validation Through Setters */
window.LESSONS['m4-l5'] = {
  ar: 'التحقق من القيم عبر الـ Setters (Validation Through Setters)',
  meta: { min: 45, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'أي setter يستحق اسمه يتحقق من القيمة قبل أن يخزنها. لكن «يتحقق» تحتمل قرارات: ماذا نفعل بالقيمة الخاطئة؟ نرفضها بصمت؟ نصححها؟ نُخبر المستدعي؟ نوقف البرنامج؟ لكل خيار ثمنه، واختيار الخيار الخاطئ يخلق أخطاء يصعب تتبعها.' },
      { t: 'p', h: 'في هذا الدرس نبني قواعد تحقق نظيفة: ثلاث استراتيجيات للتعامل مع القيمة الخاطئة، وكيف نتحقق من حقول مترابطة معًا، وكيف نجعل قاعدة واحدة تخدم الـ constructor والـ setters.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['تطبيق ثلاث استراتيجيات: الرفض بـ <code>bool</code> والتصحيح (<span class="en">clamp</span>) وإلقاء الاستثناء.', 'اختيار الاستراتيجية بحسب نوع الخطأ والمستعمل.', 'التحقق من حقول مترابطة بدالة واحدة تغيّرها معًا أو لا تغيّرها.', 'إرجاع سبب الرفض بنوع <code>enum class</code> بدل <code>bool</code> مبهم.', 'جعل القاعدة تعيش في مكان واحد تستعمله الـ constructor والـ setters.', 'فهم أن فشل الـ setter يجب ألا يترك الكائن نصف معدَّل.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'ثلاث طرق للتعامل مع القيمة الخاطئة' },
      { t: 'table', cap: 'الاستراتيجيات', head: ['الطريقة', 'ماذا يحدث', 'متى تناسب'], rows: [
        ['الرفض مع إشارة (<code>bool</code>)', 'الحالة لا تتغير ويعرف المستدعي', 'أخطاء متوقعة من إدخال المستخدم'],
        ['التصحيح (clamp)', 'تُقصّ القيمة إلى أقرب صالح', 'قيم متدرجة مثل الصوت والسطوع'],
        ['الاستثناء (<code>throw</code>)', 'يتوقف المسار العادي ويُعالَج الخطأ في مكان آخر', 'خطأ برمجي أو حالة لا يمكن الاستمرار معها']
      ] },
      { t: 'callout', k: 'key', title: 'القاعدة الذهبية', h: 'أيًّا كانت الطريقة، <strong>لا يُترك الكائن في حالة نصف معدَّلة</strong>. إما أن ينجح التعديل كاملًا أو لا يتغير شيء.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'الرفض مع إشارة' },
      { t: 'code', level: 'BASIC', title: 'setter يرفض ولا يغيّر', code: String.raw`#include <iostream>
using namespace std;

class Age {
    int years_ = 18;
public:
    bool set(int y) {
        if (y < 0 || y > 130) return false;      // rejected: state untouched
        years_ = y;
        return true;
    }
    int get() const { return years_; }
};

int main() {
    Age a;
    cout << a.set(40) << a.set(-5) << a.set(200) << " " << a.get() << endl;
}`,
        output: '100 40',
        steps: ['القيمة 40 مقبولة فتُخزن.', '-5 و200 خارج المدى فتُرفضان دون لمس الحالة.', 'الناتج <code>100 40</code>: نتائج الاستدعاءات الثلاثة ثم القيمة المخزنة.'],
        why: 'الإشارة تسمح للمستدعي أن يعرض رسالة للمستخدم أو يحاول مرة أخرى.' },
      { t: 'h3', h: 'مقارنة الطرق الثلاث على قاعدة واحدة' },
      { t: 'code', level: 'INTERMEDIATE', title: 'الرفض والتصحيح والاستثناء جنبًا إلى جنب', code: String.raw`#include <iostream>
#include <stdexcept>
using namespace std;

class Dial {
    int v_ = 5;                                  // rule: 0..10
public:
    bool trySet(int x) {                         // 1) reject
        if (x < 0 || x > 10) return false;
        v_ = x; return true;
    }
    void clampSet(int x) {                       // 2) correct
        v_ = x < 0 ? 0 : (x > 10 ? 10 : x);
    }
    void strictSet(int x) {                      // 3) throw
        if (x < 0 || x > 10) throw invalid_argument("dial out of range");
        v_ = x;
    }
    int get() const { return v_; }
};

int main() {
    Dial d;
    cout << d.trySet(99) << " " << d.get() << endl;
    d.clampSet(99);
    cout << d.get() << endl;
    try {
        d.strictSet(-1);
    } catch (const invalid_argument& e) {
        cout << "caught: " << e.what() << " | " << d.get() << endl;
    }
}`,
        output: '0 5\n10\ncaught: dial out of range | 10',
        steps: ['<code>trySet(99)</code> تُرجع <code>false</code> والقيمة تبقى 5.', '<code>clampSet(99)</code> تقصّ القيمة إلى 10.', '<code>strictSet(-1)</code> تُلقي استثناء، والـ <code>catch</code> يلتقطه، والقيمة تبقى 10 (لم تتغير).'],
        why: 'نفس القاعدة بثلاث لغات تعامل مختلفة. اختر ما يوافق من سيستعمل الصنف.',
        notes: ['سنعود إلى الاستثناءات بتفصيل في وحدة لاحقة. يكفي هنا أن تعرف أن <code>throw</code> يقطع الدالة قبل أي تعديل.'] },
      { t: 'h3', h: 'الحقول المترابطة: كل شيء أو لا شيء' },
      { t: 'p', h: 'حين تكون القاعدة على حقلين معًا (البداية قبل النهاية) فالـ setters المنفصلة لا تكفي: لا تستطيع <code>setStart</code> أن تعرف النهاية الجديدة التي ستأتي لاحقًا. الحل دالة واحدة تغيّر الحقلين معًا:' },
      { t: 'code', level: 'ADVANCED', title: 'قاعدة تشمل حقلين: setRange', code: String.raw`#include <iostream>
using namespace std;

class Interval {
    int start_ = 0, end_ = 10;                    // invariant: start_ <= end_
public:
    bool setRange(int s, int e) {
        if (s > e) return false;                   // validate both before changing either
        start_ = s;
        end_ = e;
        return true;
    }
    int length() const { return end_ - start_; }
    int start() const { return start_; }
    int end() const { return end_; }
};

int main() {
    Interval iv;
    cout << iv.setRange(20, 30) << iv.setRange(50, 40) << " ";
    cout << iv.start() << ".." << iv.end() << " len " << iv.length() << endl;
}`,
        output: '10 20..30 len 10',
        steps: ['الفحص يتم على القيمتين الجديدتين قبل تغيير أي منهما.', '<code>setRange(20, 30)</code> تنجح، و<code>setRange(50, 40)</code> تفشل فلا تتغير الحالة.', 'النتيجة <code>10 20..30 len 10</code>.'],
        why: 'لو كتبنا <code>setStart(50)</code> ثم <code>setEnd(40)</code> لمرّ الكائن بحالة مستحيلة بينهما.' },
      { t: 'h3', h: 'سبب الرفض: enum بدل bool' },
      { t: 'p', h: '<code>false</code> تخبرك أن شيئًا فشل ولا تخبرك بما هو. حين يكون للفشل أسباب متعددة يريد المستدعي أن يميّز بينها استعمل <code>enum class</code>:' },
      { t: 'code', level: 'ADVANCED', title: 'نتيجة تحقق معبّرة', code: String.raw`#include <iostream>
#include <string>
using namespace std;

enum class PwResult { Ok, TooShort, NoDigit };

class Account {
    string pw_;
    static PwResult check(const string& p) {
        if (p.size() < 6) return PwResult::TooShort;
        bool digit = false;
        for (char c : p) if (c >= '0' && c <= '9') digit = true;
        return digit ? PwResult::Ok : PwResult::NoDigit;
    }
public:
    PwResult setPassword(const string& p) {
        PwResult r = check(p);
        if (r == PwResult::Ok) pw_ = p;
        return r;
    }
    bool hasPassword() const { return !pw_.empty(); }
};

const char* text(PwResult r) {
    switch (r) {
        case PwResult::Ok: return "ok";
        case PwResult::TooShort: return "too short";
        case PwResult::NoDigit: return "needs a digit";
    }
    return "?";
}

int main() {
    Account a;
    cout << text(a.setPassword("abc")) << ", ";
    cout << text(a.setPassword("abcdefgh")) << ", ";
    cout << text(a.setPassword("abcdef1")) << endl;
    cout << boolalpha << a.hasPassword() << endl;
}`,
        output: 'too short, needs a digit, ok\ntrue',
        steps: ['<code>check</code> دالة مساعدة خاصة تحدد القاعدة وتُرجع السبب.', '<code>setPassword</code> تحفظ القيمة فقط عند <code>Ok</code>.', 'المحاولات الثلاث تعطي: قصيرة، بلا رقم، ثم مقبولة.', 'في النهاية <code>hasPassword()</code> صحيحة لأن آخر محاولة نجحت.'],
        why: 'المستدعي يستطيع أن يعرض رسالة مناسبة لكل سبب بدلًا من «حدث خطأ».' },
      { t: 'callout', k: 'tip', title: 'اجعل القاعدة تعيش في مكان واحد', h: 'دالة <code>check</code> الخاصة تُستدعى من الـ setter ومن الـ constructor. حين تتغير القاعدة تعدّلها مرة واحدة.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm4a-capsule', title: 'الباب الوحيد إلى الحالة', cap: 'كل تعديل يمر من دالة عامة تتحقق أولًا. إن فشل التحقق بقيت الحالة كما هي.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'p', h: 'منتج يستعمل دالة تحقق واحدة في الـ constructor والـ setters. الـ constructor هنا يُلقي استثناء لأن بناء كائن بحالة خاطئة لا معنى له، بينما الـ setter يُرجع <code>bool</code>:' },
      { t: 'code', level: 'REAL-WORLD', title: 'منتج: قاعدة واحدة لكل المسارات', code: String.raw`#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

class Product {
    string name_;
    double price_;
    static bool validPrice(double p) { return p > 0 && p < 1000000; }
public:
    Product(string name, double price) : name_(std::move(name)), price_(price) {
        if (name_.empty() || !validPrice(price_))
            throw invalid_argument("invalid product");
    }
    bool setPrice(double p) {
        if (!validPrice(p)) return false;
        price_ = p;
        return true;
    }
    double price() const { return price_; }
    const string& name() const { return name_; }
};

int main() {
    Product p("Mouse", 150);
    cout << p.setPrice(-5) << p.setPrice(180) << " " << p.price() << endl;
    try {
        Product bad("", 10);
        cout << "unreachable" << endl;
    } catch (const invalid_argument& e) {
        cout << "error: " << e.what() << endl;
    }
}`,
        output: '01 180\nerror: invalid product',
        steps: ['<code>validPrice</code> خاصة وتُستعمل في الـ constructor والـ setter.', 'الـ constructor يرفض الكائن الخاطئ بإلقاء استثناء فلا يوجد كائن بحالة مستحيلة.', '<code>setPrice(-5)</code> مرفوضة و<code>setPrice(180)</code> مقبولة، فيبقى السعر 180.', 'محاولة بناء منتج باسم فارغ تنتهي بالاستثناء المطبوع.'],
        why: 'الكائن إما صالح تمامًا أو لا يوجد، والـ setter يحميه بعد ولادته.',
        notes: ['استثناء الـ constructor يلغي بناء الكائن، فلا يوجد كائن نصف مبني تحاول استعماله.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'اختيار استراتيجية التحقق', head: ['الحالة', 'الأنسب', 'لماذا'], rows: [
        ['إدخال مستخدم يتوقع الخطأ', 'رفض مع <code>bool</code> أو enum', 'المستدعي يعرض رسالة ويحاول ثانية'],
        ['قيمة متدرجة (صوت، سطوع)', 'تصحيح (clamp)', 'أقرب قيمة صالحة تكفي'],
        ['بناء كائن بمعطيات خاطئة', 'استثناء في الـ constructor', 'لا نريد كائنًا غير صالح'],
        ['خطأ برمجي لا يجب أن يحدث', 'استثناء أو <code>assert</code>', 'يكشف الخلل مبكرًا'],
        ['حقول مترابطة', 'دالة واحدة تغيّرها معًا', 'تفادي حالة وسيطة مستحيلة']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'user', t: 'نموذج تسجيل', h: 'كلمة المرور والاسم تُفحص قواعدها ويُعاد سبب الرفض لعرضه.' },
        { ic: 'cart', t: 'سلة تسوق', h: 'الكمية لا تقل عن 1 ولا تزيد على المتاح، والفحص في الصنف.' },
        { ic: 'chart', t: 'فترات زمنية', h: 'بداية قبل نهاية دائمًا، بدالة واحدة تضبطهما.' },
        { ic: 'cpu', t: 'ضبط جهاز', h: 'كل إعداد له مدى، ويقصّه الصنف قبل إرساله للجهاز.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`void setRange(int s, int e) {
    start_ = s;                  // ✗ تغيير قبل التحقق
    if (s > e) return;           // الحالة تغيرت جزئيًا
    end_ = e;
}`, why: 'التغيير يسبق التحقق فيتحول الفشل إلى كائن نصف معدَّل.', right: String.raw`bool setRange(int s, int e) {
    if (s > e) return false;     // ✓ تحقق أولًا
    start_ = s;
    end_ = e;
    return true;
}`, avoid: 'تحقق من كل شيء، ثم غيّر كل شيء.' },
      { t: 'fix', wrong: String.raw`void set(int v) {
    if (v < 0) return;           // ✗ رفض صامت`, why: 'المستدعي لا يعرف أن قيمته رُفضت فيستمر بافتراض أنها حُفظت.', right: String.raw`bool set(int v) {
    if (v < 0) return false;     // ✓
    v_ = v; return true;
}`, avoid: 'أخبر المستدعي بالنتيجة (<code>bool</code> أو enum أو استثناء).' },
      { t: 'fix', wrong: String.raw`Product::Product(string n, double p) : name_(n), price_(p) {}
bool Product::setPrice(double p) { if (p <= 0) return false; price_ = p; return true; }
// ✗ الـ constructor بلا تحقق`, why: 'الـ constructor يقبل ما ترفضه الـ setter، فيمكن بناء كائن بحالة مستحيلة.', right: String.raw`Product::Product(string n, double p) : name_(n), price_(p) {
    if (!validPrice(price_)) throw invalid_argument("bad price");   // ✓
}`, avoid: 'طبّق القاعدة نفسها في الـ constructor وكل المسارات.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['ضع قواعد التحقق في دوال مساعدة خاصة وأعد استعمالها.', 'تحقق قبل أي تعديل. لا تترك الكائن نصف معدَّل أبدًا.', 'للحقول المترابطة اكتب دالة واحدة تغيّرها معًا.', 'اختر الرفض لأخطاء المستخدم المتوقعة، والاستثناء للأخطاء البرمجية ولبناء الكائنات.', 'اجعل الفشل معبّرًا: enum أو رسالة بدل <code>false</code> مبهمة عند تعدد الأسباب.', 'طبّق نفس القواعد في الـ constructor.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['التحقق في الـ setter يتم قبل التخزين، وله ثلاث استراتيجيات: رفض وتصحيح واستثناء.', 'لا يُترك الكائن نصف معدَّل: كل شيء أو لا شيء.', 'الحقول المترابطة تُغيَّر بدالة واحدة بعد التحقق من الجميع.', 'enum يوضح سبب الرفض بدل <code>bool</code> مبهم.', 'القاعدة الواحدة تخدم الـ constructor والـ setters عبر دالة مساعدة خاصة.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'أصبح عندنا ما يلزم لحماية كل حقل. لكن بعض القواعد لا تخص حقلًا واحدًا بل الكائن كله وتبقى صحيحة طوال حياته. في الدرس القادم، <span class="en">Maintaining Object Invariants</span>، نتعلم تسمية هذه القواعد وتصميم الصنف حولها.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>class Seats</code> بـ <code>set(int)</code> تقبل 1..50 فقط وتُرجع <code>bool</code>. اطبع نتائج <code>set(30)</code> و<code>set(0)</code> و<code>set(51)</code> ثم القيمة.',
      hint: 'الحدّان 1 و50 شاملان.',
      solution: { h: 'الناتج <code>100 30</code>.', code: String.raw`#include <iostream>
using namespace std;

class Seats {
    int n_ = 1;
public:
    bool set(int v) { if (v < 1 || v > 50) return false; n_ = v; return true; }
    int get() const { return n_; }
};

int main() {
    Seats s;
    bool a = s.set(30), b = s.set(0), c = s.set(51);
    cout << a << b << c << " " << s.get() << endl;
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'أضف إلى <code>Interval</code> دالة <code>shift(int d)</code> تزيح الحدّين معًا بمقدار <code>d</code> وترفض إن صار الحد الأدنى سالبًا. جرّب <code>shift(5)</code> ثم <code>shift(-100)</code>.',
      hint: 'احسب الحدين الجديدين أولًا ثم افحص.',
      solution: { h: 'الناتج <code>1 0 5..15</code>.', code: String.raw`#include <iostream>
using namespace std;

class Interval {
    int s_ = 0, e_ = 10;
public:
    bool shift(int d) {
        int ns = s_ + d, ne = e_ + d;
        if (ns < 0) return false;
        s_ = ns; e_ = ne;
        return true;
    }
    int start() const { return s_; }
    int end() const { return e_; }
};

int main() {
    Interval iv;
    bool a = iv.shift(5), b = iv.shift(-100);
    cout << a << " " << b << " " << iv.start() << ".." << iv.end() << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'اكتب دالة <code>PwResult check(const string&amp;)</code> مماثلة لما في الدرس لكنها تضيف حالة <code>NoUpper</code> إن لم يوجد حرف كبير. اطبع نتيجة فحص <code>"abcdef1"</code> و<code>"Abcdef1"</code> كأرقام enum.',
      hint: 'أضف قيمة جديدة إلى enum وفحصًا قبل الإرجاع الناجح.',
      solution: { h: 'الناتج <code>3 0</code> (حيث NoUpper = 3).', code: String.raw`#include <iostream>
#include <string>
using namespace std;

enum class PwResult { Ok, TooShort, NoDigit, NoUpper };

PwResult check(const string& p) {
    if (p.size() < 6) return PwResult::TooShort;
    bool digit = false, upper = false;
    for (char c : p) {
        if (c >= '0' && c <= '9') digit = true;
        if (c >= 'A' && c <= 'Z') upper = true;
    }
    if (!digit) return PwResult::NoDigit;
    if (!upper) return PwResult::NoUpper;
    return PwResult::Ok;
}

int main() {
    cout << static_cast<int>(check("abcdef1")) << " " << static_cast<int>(check("Abcdef1")) << endl;
}` } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الأنسب لقيمة متدرجة كمستوى الصوت عند إدخال قيمة خارج المدى؟',
      options: ['استثناء دائمًا', 'تصحيح بقصّ القيمة إلى أقرب صالح', 'تجاهل صامت', 'إيقاف البرنامج'], answer: 1,
      explain: 'القيم المتدرجة يكفيها أقرب قيمة صالحة.',
      wrong: { 0: 'مبالغ فيه.', 2: 'يخفي الخطأ.', 3: 'مبالغ فيه.' } },
    { type: 'mcq', q: 'لماذا نكتب <code>setRange(s, e)</code> بدل <code>setStart</code> و<code>setEnd</code> منفصلين؟',
      options: ['لتوفير أسطر', 'لأن القاعدة تشمل الحقلين معًا ويلزم فحصها قبل تغيير أي منهما', 'لأن C++ تمنع setters متعددة', 'لأن الاسم أقصر'], answer: 1,
      explain: 'الفحص المنفصل يسمح بحالة وسيطة مستحيلة.',
      wrong: { 0: 'ليس السبب.', 2: 'غير ممنوع.', 3: 'ليس السبب.' } },
    { type: 'tf', q: 'من الجيد أن تغيّر الدالة بعض الحقول ثم تكتشف الخطأ وتتوقف.', answer: false,
      explain: 'يجب التحقق قبل أي تغيير لئلا يبقى الكائن نصف معدَّل.' },
    { type: 'tf', q: 'الـ constructor يجب أن يطبق قواعد الـ setters نفسها.', answer: true,
      explain: 'وإلا أمكن بناء كائن بحالة ترفضها الـ setters.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
class I {
    int s_ = 0, e_ = 5;
public:
    bool set(int s, int e) { if (s > e) return false; s_ = s; e_ = e; return true; }
    int len() const { return e_ - s_; }
};
int main() {
    I i;
    bool a = i.set(10, 4);
    bool b = i.set(2, 9);
    cout << a << b << " " << i.len() << endl;
}`,
      options: ['01 7', '11 7', '00 5', '01 5'], answer: 0,
      explain: 'الأولى مرفوضة (0) والثانية مقبولة (1)، والطول 9-2=7.',
      wrong: { 1: 'الأولى مرفوضة.', 2: 'الثانية مقبولة.', 3: 'الطول يتحدث بعد الثانية.' } },
    { type: 'error', q: 'ما العيب في هذا الـ setter؟', code: String.raw`bool set(int s, int e) {
    start_ = s;
    if (s > e) return false;
    end_ = e;
    return true;
}`,
      options: ['لا يُترجم', 'يغيّر <code>start_</code> قبل التحقق فيترك الكائن نصف معدَّل عند الفشل', 'يُرجع bool', 'يستعمل int'], answer: 1,
      explain: 'التغيير يجب أن يأتي بعد التحقق من كل شيء.',
      wrong: { 0: 'يُترجم.', 2: 'ليس عيبًا.', 3: 'ليس عيبًا.' } },
    { type: 'complete', q: 'أكمل الكلمة لإلقاء استثناء عند خطأ.', code: 'void set(int v) {\n    if (v < 0) ________ invalid_argument("neg");\n    v_ = v;\n}', accepted: ['throw'],
      explain: '<code>throw</code> يُلقي الاستثناء ويقطع الدالة قبل التعديل.' },
    { type: 'analysis', q: 'متى يُفضّل <code>enum class</code> نتيجةً لـ setter بدل <code>bool</code>؟',
      options: ['حين تتعدد أسباب الفشل ويريد المستدعي التمييز', 'دائمًا', 'عندما لا توجد قاعدة', 'عندما نريد استثناء'], answer: 0,
      explain: 'يخبر السبب بدقة.',
      wrong: { 1: 'bool يكفي أحيانًا.', 2: 'بلا قاعدة لا نحتاج نتيجة.', 3: 'الاستثناء بديل آخر.' } },
    { type: 'thinking', q: 'ما فائدة دالة التحقق الخاصة المشتركة بين الـ constructor والـ setter؟',
      options: ['تزيد الكود', 'تُبقي القاعدة في مكان واحد فلا تتناقض', 'تمنع التعديل', 'تسرّع الترجمة'], answer: 1,
      explain: 'التوحيد يمنع تكرار القاعدة وتناقضها.',
      wrong: { 0: 'تقلله.', 2: 'لا تمنعه.', 3: 'لا علاقة.' } }
  ]
};
