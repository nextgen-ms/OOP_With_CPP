/* Module 04 — Lesson 02: Data Hiding */
window.LESSONS['m4-l2'] = {
  ar: 'إخفاء البيانات (Data Hiding)',
  meta: { min: 40, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'في الدرس السابق رأينا أن التغليف يجمع الحالة والعمليات في صنف. هذا الدرس يركز على نصفه الثاني: <strong>إخفاء البيانات</strong> (<span class="en">Data Hiding</span>). السؤال هنا ليس «أين وضعنا الحقول؟» بل «ماذا يعرف المستعمل عن طريقة تخزيننا؟». كلما عرف أقل، كان أمامك حرية أكبر لتغيير طريقة التخزين غدًا دون أن ينكسر شيء.' },
      { t: 'p', h: 'وسنرى فخًّا يقع فيه كثيرون: حقل <code>private</code> فعلًا، لكن دالة بريئة تُرجع مرجعًا إليه فتفتح الباب الذي أغلقناه.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['التفريق بين التغليف (التجميع) وإخفاء البيانات (حجب التمثيل الداخلي).', 'فهم لماذا يجب ألا يعتمد المستعمل على <strong>كيفية</strong> التخزين، بل على <strong>ماذا</strong> تقدمه الواجهة.', 'تغيير تمثيل داخلي (من <code>double</code> إلى عدد صحيح بالقروش) دون تعديل سطر واحد في كود المستعمل.', 'اكتشاف التسرب عبر إرجاع مرجع غير ثابت إلى حالة خاصة.', 'الاختيار بين الإرجاع بالقيمة وبمرجع ثابت <code>const&</code> وبمرجع عادي.', 'معرفة أن <code>friend</code> يفتح ثغرة مقصودة ولا يُستعمل إلا بحذر.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'ما الفرق بين التغليف وإخفاء البيانات؟' },
      { t: 'def', term: 'Data Hiding', h: 'منع الكود الخارجي من الاطلاع على <strong>تمثيل</strong> الحالة الداخلية أو الاعتماد عليه. يتحقق بجعل الأعضاء <code>private</code> وعدم تسريبها عبر أي دالة عامة.' },
      { t: 'ul', items: ['<strong>التغليف:</strong> تجميع الحالة والسلوك وإنشاء حدود حول الصنف.', '<strong>إخفاء البيانات:</strong> ما نضعه خلف هذا الحدود: التمثيل الذي لا يراه أحد.'] },
      { t: 'p', h: 'يمكن أن تعتبر الأول بنية (حدّ حول الصنف) والثاني سياسة (ما يُسمح بمعرفته). صنف مغلَّف بلا إخفاء يشبه خزنة شفافة: الباب مغلق لكن الجميع يرى ما بداخلها ويبني قراراته عليه.' },
      { t: 'callout', k: 'key', title: 'الفكرة الأساسية', h: 'المستعمل يعرف <strong>ماذا</strong> يفعل الصنف ولا يعرف <strong>كيف</strong>. هذا الجهل المقصود هو ما يمنحك حرية تغيير الداخل.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'مثال أول: الواجهة وحدها' },
      { t: 'p', h: 'الصنف التالي يخبئ طريقة حساب الرصيد. المستعمل يرى <code>deposit</code> و<code>balance</code> فقط، ولا يعرف كم عضوًا وراءهما:' },
      { t: 'code', level: 'BASIC', title: 'الواجهة هي كل ما يراه المستعمل', code: String.raw`#include <iostream>
using namespace std;

class Wallet {
    double coins_ = 0;                  // hidden: how the money is stored
public:
    void deposit(double a) { if (a > 0) coins_ += a; }
    double balance() const { return coins_; }
};

int main() {
    Wallet w;
    w.deposit(12.5);
    w.deposit(7.5);
    // w.coins_ = 1000;                 // error: 'coins_' is private
    cout << w.balance() << endl;
}`,
        output: '20',
        steps: ['المستعمل يستدعي <code>deposit</code> و<code>balance</code> فقط.', 'محاولة الوصول إلى <code>coins_</code> مباشرة تتوقف عند الترجمة.', 'الناتج 20 هو مجموع الإيداعين.'],
        why: 'كود <code>main</code> لا يذكر <code>coins_</code> أبدًا، فنستطيع تغيير اسمه ونوعه وطريقة حسابه بحرية.' },
      { t: 'h3', h: 'القوة الحقيقية: تغيير التمثيل دون كسر أحد' },
      { t: 'p', h: 'تخيل أن الشركة اكتشفت أن <code>double</code> يعطي أخطاء تقريب في الحسابات المالية، وقررت تخزين المبلغ بعدد صحيح من القروش. إن كان التمثيل مخفيًا فالتغيير يتم داخل الصنف فقط. هنا النسخة الأولى بـ <code>double</code> والثانية بعدد صحيح، وكود المستعمل متطابق حرفيًا:' },
      { t: 'code', level: 'INTERMEDIATE', title: 'النسخة الأولى: التخزين بـ double', code: String.raw`#include <iostream>
using namespace std;

class Price {
    double value_;
public:
    explicit Price(double v) : value_(v) {}
    void add(double v) { value_ += v; }
    double amount() const { return value_; }
};

int main() {
    Price p(10.25);
    p.add(4.5);
    p.add(0.25);
    cout << p.amount() << endl;
}`,
        output: '15',
        steps: ['<code>Price</code> يخزن المبلغ في <code>value_</code> من النوع <code>double</code>.', 'المستعمل يجمع ثلاث قيم ويطبع المجموع 15.'],
        why: 'هذه نقطة البداية: واجهة <code>add</code> و<code>amount</code> وتمثيل <code>double</code>.' },
      { t: 'code', level: 'INTERMEDIATE', title: 'النسخة الثانية: التخزين بعدد صحيح من القروش (نفس main)', code: String.raw`#include <iostream>
using namespace std;

class Price {
    long long cents_;                       // new hidden representation
public:
    explicit Price(double v) : cents_(static_cast<long long>(v * 100 + 0.5)) {}
    void add(double v) { cents_ += static_cast<long long>(v * 100 + 0.5); }
    double amount() const { return cents_ / 100.0; }
};

int main() {
    Price p(10.25);
    p.add(4.5);
    p.add(0.25);
    cout << p.amount() << endl;
}`,
        output: '15',
        steps: ['الصنف الآن يخزن عددًا صحيحًا من القروش في <code>cents_</code>.', 'الدالتان <code>add</code> و<code>amount</code> تحافظان على نفس الواجهة وتترجمان بين الأموال والقروش.', 'دالة <code>main</code> لم تتغير حرفيًا، والناتج لا يتغير.'],
        why: 'هذا هو الهدف من إخفاء البيانات: غيّرنا الداخل بالكامل وبقي كل المستعملين يعملون كما هم.',
        notes: ['التقريب بإضافة <code>0.5</code> يحوّل القيمة إلى أقرب قرش. في مشروع حقيقي يفضل أن تأخذ الواجهة القروش مباشرة.'] },
      { t: 'callout', k: 'tip', title: 'قاعدة التصميم', h: 'لو ظهر اسم عضو خاص (<code>cents_</code>) في أي كود خارج الصنف، فالتمثيل لم يعد مخفيًا.' },
      { t: 'h3', h: 'تسرب الحالة: private لا يكفي وحده' },
      { t: 'p', h: 'الحقل الخاص يحمي من الوصول المباشر، لكنه لا يحمي إن أعطيت الخارج <strong>مرجعًا</strong> إليه. المرجع العادي (غير الثابت) هو مقبض تعديل كامل:' },
      { t: 'code', level: 'ADVANCED', title: 'دالة تسرّب الحالة عبر مرجع', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

class Scores {                          // invariant: every score is in 0..100
    vector<int> v_;
public:
    void add(int s) { if (s >= 0 && s <= 100) v_.push_back(s); }
    vector<int>& all() { return v_; }   // leak: caller gets a handle to the state
    int count() const { return static_cast<int>(v_.size()); }
    int at(int i) const { return v_[i]; }
};

int main() {
    Scores sc;
    sc.add(90);
    sc.add(150);                        // rejected by add
    sc.all().push_back(-40);            // bypasses every rule
    cout << sc.count() << " " << sc.at(1) << endl;
}`,
        output: '2 -40',
        steps: ['<code>add(150)</code> مرفوضة كما هو متوقع، فيبقى في الصنف 90 فقط.', 'لكن <code>all()</code> تُرجع مرجعًا إلى المتجه الداخلي نفسه.', '<code>push_back(-40)</code> تعمل مباشرة على الحالة الخاصة وتتجاوز شرط المدى.', 'الناتج <code>2 -40</code>: صار في الصنف درجة مستحيلة.'],
        why: 'الحقل كان خاصًا، لكن القاعدة سقطت لأن الواجهة أعطت الخارج وصولًا كاملًا إلى الحالة.' },
      { t: 'p', h: 'والإصلاح بأحد طريقين: ترجع <code>const&</code> (قراءة فقط) أو لا تكشف الحاوية أصلًا وتقدم عمليات (<code>count</code> و<code>at</code>). هنا نسخة آمنة:' },
      { t: 'code', level: 'ADVANCED', title: 'الإرجاع بمرجع ثابت يمنع التسرب', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

class Scores {
    vector<int> v_;
public:
    void add(int s) { if (s >= 0 && s <= 100) v_.push_back(s); }
    const vector<int>& all() const { return v_; }   // read-only view
};

int main() {
    Scores sc;
    sc.add(90);
    sc.add(150);
    sc.add(70);
    // sc.all().push_back(-40);       // error: passing 'const vector<int>' discards qualifiers
    int sum = 0;
    for (int s : sc.all()) sum += s;
    cout << sc.all().size() << " " << sum << endl;
}`,
        output: '2 160',
        steps: ['<code>all()</code> الآن <code>const</code> وتُرجع <code>const vector&lt;int&gt;&amp;</code>: عرض للقراءة فقط.', 'محاولة <code>push_back</code> عليه خطأ ترجمة.', 'الحلقة تقرأ القيم لتجمعها: الدرجتان 90 و70 فقط، والمجموع 160.'],
        why: 'القراءة مسموحة والتعديل ممنوع، فبقيت القاعدة تحرس الحالة.',
        notes: ['الإرجاع <code>const&amp;</code> سريع (لا نسخ) لكن المرجع يصير باطلًا لو دُمّر الكائن أو أُعيد تخصيص المتجه. الإرجاع بالقيمة آمن لكنه ينسخ.'] },
      { t: 'h3', h: 'اختيار طريقة الإرجاع' },
      { t: 'table', cap: 'ما الذي تعطيه للمستعمل؟', head: ['الإرجاع', 'التعديل ممكن؟', 'التكلفة', 'متى'], rows: [
        ['بالقيمة <code>T</code>', 'لا (نسخة)', 'نسخ', 'قيم صغيرة أو حين تريد عزل المستعمل تمامًا'],
        ['<code>const T&amp;</code>', 'لا', 'لا نسخ', 'قراءة كائنات كبيرة مع بقاء الكائن حيًا'],
        ['<code>T&amp;</code>', 'نعم، على الحالة الأصلية', 'لا نسخ', 'نادرًا: يكسر التغليف إلا لمهمة مقصودة (مثل <code>operator[]</code> بفحص)']
      ] },
      { t: 'h3', h: 'وماذا عن friend؟' },
      { t: 'p', h: '<code>friend</code> يمنح دالة أو صنفًا آخر حق الوصول إلى الأعضاء الخاصة. هو ثغرة مقصودة في الحدّ، ومقبولة حين يشكل الصنفان معًا وحدة واحدة (مثل <code>operator&lt;&lt;</code> للطباعة)، لكنها تزيد الاعتماد على التمثيل الداخلي. لا نستعملها اختصارًا لتجنب تصميم واجهة. سنراها بتفصيل في وحدة لاحقة.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm4a-hiding', title: 'ما الذي يراه المستعمل وما الذي يختفي؟', cap: 'المستعمل يتكلم مع الواجهة العامة فقط. أما التمثيل المخفي (<code>balance_</code> وطريقة تخزينه) فيمكن تغييره لاحقًا دون أن يلاحظ.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'p', h: 'مثال عملي أخير: درجة حرارة تُخزَّن داخليًا بالكلفن لأنه الأنسب للحسابات، بينما الواجهة تتعامل بالمئوي والفهرنهايت كما يتوقع المستعمل:' },
      { t: 'code', level: 'REAL-WORLD', title: 'حرارة بتمثيل داخلي مختلف عن الواجهة', code: String.raw`#include <iostream>
using namespace std;

class Temperature {
    double kelvin_;                          // hidden representation
public:
    static Temperature fromCelsius(double c) {
        Temperature t; t.kelvin_ = c + 273.15; return t;
    }
    double celsius() const    { return kelvin_ - 273.15; }
    double fahrenheit() const { return celsius() * 9 / 5 + 32; }
    bool isFreezing() const   { return celsius() <= 0; }
private:
    Temperature() : kelvin_(0) {}
};

int main() {
    Temperature t = Temperature::fromCelsius(25);
    cout << t.celsius() << " " << t.fahrenheit() << " " << boolalpha << t.isFreezing() << endl;
    Temperature z = Temperature::fromCelsius(-5);
    cout << z.celsius() << " " << z.isFreezing() << endl;
}`,
        output: '25 77 false\n-5 true',
        steps: ['الحالة الداخلية <code>kelvin_</code> لا يراها المستعمل.', 'المصنع الثابت <code>fromCelsius</code> يبني الكائن من المئوي ويحوّله إلى كلفن.', 'دوال القراءة تعيد حساب المئوي والفهرنهايت من الكلفن.', 'القيمة 25 مئوي تعطي 77 فهرنهايت والكائن ليس متجمدًا؛ و-5 تعطي متجمدًا.'],
        why: 'لو أردنا تخزين المئوي بدل الكلفن لاحقًا لم يتغير سطر في <code>main</code>.',
        notes: ['الـ constructor الافتراضي خاص هنا ليمر البناء كله من المصنع. هذا نمط شائع لإنشاء كائنات بقواعد خاصة.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'إخفاء البيانات مقابل التغليف', head: ['الجانب', 'التغليف', 'إخفاء البيانات'], rows: [
        ['الفكرة', 'تجميع الحالة والسلوك في صنف', 'حجب تمثيل الحالة عن الخارج'],
        ['الأداة', 'الصنف والدوال العضوة', '<code>private</code> وعدم تسريب المراجع'],
        ['السؤال الذي يجيب', 'أين يسكن الكود المرتبط؟', 'ماذا يُسمح للمستعمل أن يعرف؟'],
        ['الفائدة', 'قواعد في مكان واحد', 'حرية تغيير التمثيل'],
        ['ما يكسره', 'حقول عامة', 'getter يُرجع <code>T&amp;</code> أو الاعتماد على اسم عضو خاص']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'bank', t: 'مبالغ مالية', h: 'التخزين بالقروش كعدد صحيح لتجنب أخطاء التقريب، دون أن يعرف المستعملون.' },
        { ic: 'file', t: 'تنسيق ملف', h: 'صنف يقرأ ملفًا ويخزن محتواه بأي هيكل، ويمكن تبديل الهيكل بعد اختبار الأداء.' },
        { ic: 'cpu', t: 'قراءات حساسات', h: 'الحساس يخزن قراءات خام ويعرض قيمًا معايَرة؛ يمكن تغيير المعايرة دون تعديل المستعملين.' },
        { ic: 'users', t: 'قوائم المستخدمين', h: 'تُخزن في متجه اليوم وتنتقل إلى خريطة غدًا لتسريع البحث، والواجهة ثابتة.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Scores {
    vector<int> v_;
public:
    vector<int>& all() { return v_; }     // ✗
};`, why: 'المرجع غير الثابت يعطي الخارج صلاحية تعديل كاملة، فتسقط كل القواعد التي تكتبها في بقية الدوال.', right: String.raw`class Scores {
    vector<int> v_;
public:
    const vector<int>& all() const { return v_; }   // ✓
    void add(int s) { if (s >= 0 && s <= 100) v_.push_back(s); }
};`, avoid: 'أرجع <code>const&amp;</code> أو قيمة. وإن احتجت التعديل فاكتب دالة تفرض القاعدة.' },
      { t: 'fix', wrong: String.raw`class Price {
public:
    long long cents_;              // ✗ عام
};
// main: p.cents_ = 1500;`, why: 'حين يكتب المستعملون <code>p.cents_</code> يصير التمثيل جزءًا من الواجهة، ولن تستطيع تغييره دون كسرهم.', right: String.raw`class Price {
    long long cents_;              // ✓ خاص
public:
    long long cents() const { return cents_; }
};`, avoid: 'اجعل التمثيل خاصًا وأعطِ واجهة تعبر عن المعنى لا عن التخزين.' },
      { t: 'fix', wrong: String.raw`class Registry {
    int* data_;
public:
    int* raw() { return data_; }   // ✗ مؤشر خام إلى الداخل
};`, why: 'المؤشر الخام يسمح بالكتابة خارج الحدود وبتعديل الحالة دون قواعد، وقد يصير معلقًا لو أُعيد تخصيص الذاكرة.', right: String.raw`class Registry {
    int* data_;
    int n_;
public:
    int at(int i) const { return data_[i]; }   // ✓ قراءة بقيمة
    int size() const { return n_; }
};`, avoid: 'لا تكشف مؤشرات إلى الذاكرة الداخلية. قدّم عمليات على القيم.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['اسأل عند كل دالة عامة: هل تكشف <em>كيف</em> نخزن؟ إن كشفته فأعد تصميمها لتعبر عن <em>ماذا</em>.', 'لا تُرجع مرجعًا غير ثابت أو مؤشرًا إلى حالة خاصة ما لم يكن ذلك العقد المقصود (مثل <code>operator[]</code> بفحص حدود).', 'أرجع بالقيمة للأنواع الصغيرة، وبـ <code>const&amp;</code> للكبيرة حين تضمن بقاء الكائن حيًا.', 'سمِّ الدوال بمعنى العملية (<code>amount()</code>) لا باسم الحقل (<code>getValue_()</code>).', 'اكتب اختبارًا يستعمل الصنف عبر الواجهة فقط، فإذا تغيّر التمثيل ظل الاختبار صالحًا.', 'استعمل <code>friend</code> بحذر وبأضيق نطاق ممكن.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['إخفاء البيانات يحجب تمثيل الحالة عن المستعمل، وهو أخص من التغليف.', 'الحرية في تغيير التمثيل (double إلى قروش) مبنية على أن الخارج لا يعتمد عليه.', 'الحقل <code>private</code> لا يكفي إن سُرّب بمرجع غير ثابت أو مؤشر خام.', 'الإرجاع بالقيمة أو بـ <code>const&amp;</code> يحافظ على القواعد؛ المرجع العادي يكسرها.', '<code>friend</code> ثغرة مقصودة ومحدودة ولا تُستعمل اختصارًا.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'عرفنا ما نخفيه ولماذا. في الدرس القادم، <span class="en">Public and Private Members</span>، نتعمق في مواصفات الوصول نفسها: ما معنى <code>public</code> و<code>private</code> بدقة، وما الذي يُكتب في كل قسم، وكيف نرتّب الصنف ليقرأه الآخرون بسهولة.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب الصنف <code>Wallet</code> الذي يخزن الرصيد في <code>coins_</code> خاص، وفيه <code>deposit(double)</code> يرفض القيم غير الموجبة و<code>balance()</code>. أودع 12.5 ثم -3 ثم 7.5 واطبع الرصيد.',
      hint: 'الشرط <code>a &gt; 0</code> داخل <code>deposit</code>.',
      solution: { h: 'الناتج <code>20</code>: الإيداع السالب رُفض.', code: String.raw`#include <iostream>
using namespace std;

class Wallet {
    double coins_ = 0;
public:
    void deposit(double a) { if (a > 0) coins_ += a; }
    double balance() const { return coins_; }
};

int main() {
    Wallet w;
    w.deposit(12.5);
    w.deposit(-3);
    w.deposit(7.5);
    cout << w.balance() << endl;
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'عدّل الصنف <code>Price</code> (نسخة القروش) بإضافة دالة <code>subtract(double)</code> ترفض إن كان الناتج سالبًا وتُرجع <code>bool</code>. أنشئ <code>Price p(5)</code> واستدعِ <code>subtract(2)</code> ثم <code>subtract(10)</code> واطبع نتيجتيهما والمبلغ.',
      hint: 'قارن <code>cents_</code> بقيمة المبلغ المطلوب بالقروش قبل الطرح.',
      solution: { h: 'الناتج <code>1 0 3</code> بترتيب: نجاح، رفض، المبلغ المتبقي.', code: String.raw`#include <iostream>
using namespace std;

class Price {
    long long cents_;
public:
    explicit Price(double v) : cents_(static_cast<long long>(v * 100 + 0.5)) {}
    bool subtract(double v) {
        long long c = static_cast<long long>(v * 100 + 0.5);
        if (c > cents_) return false;
        cents_ -= c;
        return true;
    }
    double amount() const { return cents_ / 100.0; }
};

int main() {
    Price p(5);
    bool a = p.subtract(2);
    bool b = p.subtract(10);
    cout << a << " " << b << " " << p.amount() << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'لدينا <code>class Playlist { vector&lt;string&gt; songs_; public: vector&lt;string&gt;&amp; songs() { return songs_; } };</code>. اشرح كيف تُسرّب هذه الدالة الحالة، واكتب نسخة آمنة تسمح بالقراءة وبإضافة أغنية غير فارغة فقط.',
      hint: 'أضف <code>add</code> تفرض القاعدة، وأرجع الحاوية بـ <code>const&amp;</code>.',
      solution: { h: 'المرجع غير الثابت يسمح للمستدعي بإضافة أغنية فارغة أو مسح القائمة. النسخة الآمنة تعرض قراءة فقط وتفرض القاعدة في <code>add</code>.', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Playlist {
    vector<string> songs_;
public:
    void add(const string& s) { if (!s.empty()) songs_.push_back(s); }
    const vector<string>& songs() const { return songs_; }
};

int main() {
    Playlist p;
    p.add("A");
    p.add("");
    p.add("B");
    cout << p.songs().size() << endl;
}` } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الذي يهدف إليه إخفاء البيانات تحديدًا؟',
      options: ['تسريع البرنامج', 'حجب تمثيل الحالة الداخلية عن المستعمل ليبقى تغييره حرًّا', 'منع إنشاء الكائنات', 'كتابة كود أقصر'], answer: 1,
      explain: 'إخفاء البيانات يجعل المستعمل يعتمد على الواجهة لا على طريقة التخزين، فيمكن تغيير التمثيل لاحقًا بلا كسر.',
      wrong: { 0: 'لا علاقة بالسرعة.', 2: 'لا يمنع الإنشاء.', 3: 'قد يزيد الكود أحيانًا.' } },
    { type: 'mcq', q: 'أي دالة تسرّب الحالة الخاصة؟',
      options: ['<code>int size() const</code>', '<code>vector&lt;int&gt;&amp; items()</code>', '<code>const vector&lt;int&gt;&amp; items() const</code>', '<code>bool empty() const</code>'], answer: 1,
      explain: 'المرجع غير الثابت يسمح للمستدعي بتعديل الحاوية الداخلية مباشرة.',
      wrong: { 0: 'تُرجع نسخة من قيمة.', 2: 'مرجع ثابت للقراءة فقط.', 3: 'تُرجع قيمة منطقية.' } },
    { type: 'tf', q: 'إذا كان العضو <code>private</code> فلا يمكن لأي كود خارجي أن يعدّله بأي طريقة.', answer: false,
      explain: 'يمكن تعديله عبر مرجع غير ثابت أو مؤشر خام تُرجعه دالة عامة، أو عبر <code>friend</code>.' },
    { type: 'tf', q: 'يمكن تغيير تمثيل الحالة الخاصة دون كسر كود المستعملين ما دامت الواجهة ثابتة.', answer: true,
      explain: 'هذا هو المقصود بإخفاء البيانات.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
#include <vector>
using namespace std;
class S {
    vector<int> v_;
public:
    void add(int x) { if (x >= 0) v_.push_back(x); }
    vector<int>& all() { return v_; }
};
int main() {
    S s;
    s.add(5);
    s.add(-1);
    s.all().push_back(-1);
    cout << s.all().size() << endl;
}`,
      options: ['1', '2', '3', '0'], answer: 1,
      explain: '<code>add(-1)</code> مرفوضة، فيبقى 5. ثم <code>all().push_back(-1)</code> تتجاوز القاعدة، فيصير الحجم 2.',
      wrong: { 0: 'تجاهلت الإضافة عبر المرجع.', 2: 'الإضافة المرفوضة لا تُحسب.', 3: 'أُضيف عنصر فعلًا.' } },
    { type: 'error', q: 'لماذا لا تُترجم هذه الدالة <code>main</code>؟', code: String.raw`class Price {
    long long cents_ = 0;
public:
    long long cents() const { return cents_; }
};
int main() {
    Price p;
    p.cents_ = 100;
}`,
      options: ['لأن <code>cents()</code> ثابتة', 'لأن <code>cents_</code> خاص ولا يُوصل إليه من <code>main</code>', 'لأن 100 كبيرة', 'لأن لا constructor'], answer: 1,
      explain: 'الوصول المباشر لعضو خاص من خارج الصنف خطأ ترجمة.',
      wrong: { 0: 'الدالة الثابتة سليمة.', 2: 'القيمة مقبولة.', 3: 'يوجد constructor افتراضي.' } },
    { type: 'complete', q: 'أكمل النوع المُرجَع حتى يكون عرض القراءة فقط آمنًا.', code: 'class A {\n    vector<int> v_;\npublic:\n    ________ all() const { return v_; }\n};', accepted: ['const vector<int>&', 'const std::vector<int>&', 'const vector<int> &'],
      explain: 'الإرجاع بمرجع ثابت يعطي قراءة دون نسخ ويمنع التعديل.' },
    { type: 'analysis', q: 'أي تغيير يكسر كود المستعملين حتمًا؟',
      options: ['تغيير <code>double value_</code> الخاص إلى <code>long long cents_</code> مع بقاء الواجهة', 'تغيير اسم دالة عامة يستعملها الجميع', 'إضافة دالة عامة جديدة', 'تعديل جسم دالة عامة دون تغيير توقيعها'], answer: 1,
      explain: 'اسم الدالة العامة جزء من الواجهة؛ تغييره يكسر من يستدعيها. أما تغيير التمثيل الخاص وجسم الدوال فلا يكسر.',
      wrong: { 0: 'تمثيل خاص: آمن.', 2: 'الإضافة لا تكسر القديم.', 3: 'الجسم تنفيذ داخلي.' } },
    { type: 'thinking', q: 'لماذا يفضَّل <code>const&amp;</code> على الإرجاع بالقيمة لمتجه كبير؟',
      options: ['لأنه يسمح بالتعديل', 'لأنه يتجنب نسخ المتجه مع منع التعديل', 'لأنه أبطأ دائمًا', 'لأنه يُرجع مؤشرًا'], answer: 1,
      explain: 'المرجع الثابت يعطي وصولًا للقراءة دون نسخ، بشرط أن يبقى الكائن حيًا.',
      wrong: { 0: 'هو للقراءة فقط.', 2: 'هو أسرع لأنه لا ينسخ.', 3: 'هو مرجع لا مؤشر.' } }
  ]
};
