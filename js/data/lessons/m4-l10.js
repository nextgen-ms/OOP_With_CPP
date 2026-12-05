/* Module 04 — Lesson 10: Designing Public Interfaces */
window.LESSONS['m4-l10'] = {
  ar: 'تصميم الواجهات العامة (Designing Public Interfaces)',
  meta: { min: 45, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'الواجهة العامة هي العقد بين الصنف وكل من سيستعمله، وغالبًا ستبقى بعد أن يتغير كل ما في الداخل. هي الجزء الذي يصعب تغييره لاحقًا لأن غيرك يعتمد عليه. لذلك يستحق وقتًا من التفكير أكثر من أي سطر آخر.' },
      { t: 'p', h: 'مقولة مشهورة في التصميم: <em>اجعل الاستعمال الصحيح سهلًا والاستعمال الخاطئ صعبًا</em>. في هذا الدرس نطبقها: أسماء، معاملات، قيم إرجاع، طريقة الإبلاغ عن الأخطاء، ودوال لا تترك المستعمل يحتاج دليلًا ليعرف كيف يبدأ.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['تصميم واجهة صغيرة ومتسقة بأسماء تعبر عن الغاية.', 'تجنب الواجهات التي تتطلب ترتيب استدعاء خفيًّا (<code>init()</code> قبل الاستعمال).', 'تفادي معاملات <code>bool</code> الغامضة واستبدالها بأسماء دوال أو enum.', 'اختيار طريقة إبلاغ الخطأ: <code>bool</code> أو <code>std::optional</code> أو استثناء.', 'استعمال الأنواع القوية لمنع خلط المعاملات.', 'مراجعة واجهة بسؤال المستعمل: هل أستطيع استعمالها دون قراءة التنفيذ؟'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'خمسة مبادئ' },
      { t: 'ol', items: ['<strong>الحد الأدنى:</strong> اكشف ما يلزم فقط، فكل شيء تضيفه التزام.', '<strong>الاتساق:</strong> أسماء وأنماط متشابهة في الصنف كله (<code>size()</code> في كل مكان لا <code>length()</code> مرة و<code>count()</code> أخرى).', '<strong>الوضوح:</strong> الاسم يقول ما تفعله الدالة بلا حاجة لقراءة جسمها.', '<strong>الأمان:</strong> الكائن صالح فور بنائه ولا يمكن إساءة استعماله بسهولة.', '<strong>الاكتمال:</strong> تكفي الواجهة للمهام المقصودة دون التفاف.'] },
      { t: 'callout', k: 'key', title: 'المعيار', h: 'اكتب الكود الذي سيستعمل الصنف <em>قبل</em> أن تكتب الصنف. فإن بدا الاستعمال مرهقًا أو غامضًا فأعد تصميم الواجهة.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'لا تترك المستعمل يتذكر ترتيبًا خفيًا' },
      { t: 'p', h: 'أسوأ واجهة هي التي تعمل فقط إن استدعيت دوالها بترتيب معين لا يُكتب في أي مكان. الكائن الذي يحتاج <code>init()</code> بعد البناء يمكن أن يُستعمل قبلها فيقع الخطأ في وقت التشغيل:' },
      { t: 'code', level: 'BASIC', title: 'واجهة تتطلب init مقابل constructor كامل', code: String.raw`#include <iostream>
using namespace std;

// Weak: two-phase construction, easy to misuse
class ReaderBad {
    bool ready_ = false;
    int pos_ = 0;
public:
    void init(int start) { pos_ = start; ready_ = true; }
    bool next(int& out) { if (!ready_) return false; out = pos_++; return true; }
};

// Better: valid from the moment it exists
class Reader {
    int pos_;
public:
    explicit Reader(int start) : pos_(start) {}
    int next() { return pos_++; }
};

int main() {
    ReaderBad bad;
    int v = 0;
    cout << bad.next(v) << " ";           // forgot init: silently refused
    Reader good(10);
    cout << good.next() << " " << good.next() << endl;
}`,
        output: '0 10 11',
        steps: ['<code>ReaderBad</code> يعمل فقط بعد <code>init</code>، ونسيانه يعطي رفضًا صامتًا (0).', '<code>Reader</code> مهيّأ فور بنائه: لا يوجد ترتيب يُنسى.', 'الناتج <code>0 10 11</code>.'],
        why: 'اجعل الـ constructor يؤسس كل ما يلزم لتكون الحالة صالحة بعده مباشرة.' },
      { t: 'h3', h: 'معاملات bool الغامضة' },
      { t: 'p', h: 'هل تفهم <code>render(true, false, true)</code> دون النظر إلى التوقيع؟ المعامل <code>bool</code> يخفي المعنى عند موضع الاستدعاء. الحلول: دوال بأسماء واضحة أو <code>enum class</code>:' },
      { t: 'code', level: 'INTERMEDIATE', title: 'أسماء واضحة بدل أعلام منطقية', code: String.raw`#include <iostream>
#include <string>
using namespace std;

enum class Case { Keep, Upper };
enum class Trim { No, Yes };

class Text {
    string s_;
public:
    explicit Text(string s) : s_(std::move(s)) {}

    string render(Case c, Trim t) const {                 // call site reads clearly
        string r = s_;
        if (t == Trim::Yes) {
            size_t a = r.find_first_not_of(' '), b = r.find_last_not_of(' ');
            r = (a == string::npos) ? "" : r.substr(a, b - a + 1);
        }
        if (c == Case::Upper) for (char& ch : r) if (ch >= 'a' && ch <= 'z') ch -= 32;
        return r;
    }
};

int main() {
    Text t("  hello  ");
    cout << "[" << t.render(Case::Upper, Trim::Yes) << "]"
         << "[" << t.render(Case::Keep, Trim::No) << "]" << endl;
}`,
        output: '[HELLO][  hello  ]',
        steps: ['<code>render(Case::Upper, Trim::Yes)</code> يشرح نفسه عند الاستدعاء بينما <code>render(true, true)</code> لا يفعل.', 'الخيار الأول يقص المسافات ويحول الحروف إلى كبيرة: <code>[HELLO]</code>.', 'الثاني يترك النص كما هو بمسافاته.'],
        why: 'الأسماء عند موضع الاستدعاء جزء من الواجهة، فصمّمها.' },
      { t: 'h3', h: 'الإبلاغ عن الأخطاء' },
      { t: 'p', h: 'لكل نوع خطأ طريقة: <code>bool</code> مع معامل خارج، أو <code>std::optional&lt;T&gt;</code> (C++17) حين قد لا توجد نتيجة، أو استثناء عند خطأ لا يُتوقع. أيّها أوضح للمستعمل؟' },
      { t: 'code', level: 'ADVANCED', title: 'optional بدل bool مع معامل خارج', code: String.raw`#include <iostream>
#include <optional>
#include <string>
#include <vector>
using namespace std;

class Directory {
    vector<pair<string, int>> entries_;
public:
    void add(const string& name, int phone) { entries_.push_back({name, phone}); }

    // Old style: bool + out parameter
    bool find(const string& name, int& phone) const {
        for (auto& e : entries_) if (e.first == name) { phone = e.second; return true; }
        return false;
    }
    // Clearer: the return type says "maybe a value"
    optional<int> lookup(const string& name) const {
        for (auto& e : entries_) if (e.first == name) return e.second;
        return nullopt;
    }
};

int main() {
    Directory d;
    d.add("Mona", 555);
    int p = 0;
    cout << d.find("Mona", p) << " " << p << " ";
    if (auto r = d.lookup("Mona")) cout << *r << " ";
    cout << d.lookup("Zed").has_value() << " " << d.lookup("Zed").value_or(-1) << endl;
}`,
        output: '1 555 555 0 -1',
        steps: ['<code>find</code> تتطلب متغيرًا جاهزًا يملؤه الصنف، وقد ينسى المستدعي فحص النتيجة.', '<code>lookup</code> تُرجع <code>optional&lt;int&gt;</code>: إما قيمة وإما <code>nullopt</code>، والنوع نفسه يشرح الاحتمالين.', 'الناتج <code>1 555 555 0 -1</code>.'],
        why: 'اختيار نوع الإرجاع المناسب يجعل الاستعمال الصحيح أسهل.',
        notes: ['<code>std::optional</code> متاحة من C++17 في <code>&lt;optional&gt;</code>.'] },
      { t: 'h3', h: 'أنواع قوية تمنع الخلط' },
      { t: 'p', h: '<code>Rect(int w, int h)</code> تقبل <code>Rect(h, w)</code> بلا اعتراض. أنواع صغيرة للمعاملات تجعل الخلط خطأ ترجمة:' },
      { t: 'code', level: 'ADVANCED', title: 'Width وHeight نوعان مختلفان', code: String.raw`#include <iostream>
using namespace std;

struct Width  { explicit Width(int v)  : value(v) {} int value; };
struct Height { explicit Height(int v) : value(v) {} int value; };

class Rect {
    int w_, h_;
public:
    Rect(Width w, Height h) : w_(w.value), h_(h.value) {}
    int area() const { return w_ * h_; }
};

int main() {
    Rect r(Width(4), Height(7));
    // Rect bad(Height(7), Width(4));        // error: no matching constructor
    cout << r.area() << endl;
}`,
        output: '28',
        steps: ['<code>Width</code> و<code>Height</code> نوعان مستقلان لكل منهما constructor صريح.', '<code>Rect(Width, Height)</code> لا تقبل ترتيبًا مقلوبًا: الخطأ يظهر عند الترجمة.', 'الناتج 28.'],
        why: 'نقلنا فحص الصواب من اليقظة البشرية إلى المترجم.' },
      { t: 'callout', k: 'tip', title: 'تحقق أخير', h: 'اطلب من زميل أن يستعمل صنفك دون أن يرى جسم الدوال. إن سألك «كيف أبدأ؟» أو «ما معنى هذا المعامل؟» فالواجهة تحتاج تحسينًا.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm4a-capsule', title: 'الواجهة هي ما يراه كل مستعمل', cap: 'كل ما يكشفه الصنف التزام. اجعله قليلًا ومعبرًا ومتسقًا.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'p', h: 'صنف عنوان بريد إلكتروني يُنشأ صالحًا دائمًا: لا بناء مباشر بنص خاطئ، بل دالة <code>parse</code> تُرجع <code>optional</code>:' },
      { t: 'code', level: 'REAL-WORLD', title: 'كائن صالح دائمًا بواجهة صغيرة', code: String.raw`#include <iostream>
#include <optional>
#include <string>
using namespace std;

class Email {
    string addr_;
    explicit Email(string a) : addr_(std::move(a)) {}      // private: only parse() can build one
public:
    static optional<Email> parse(const string& s) {
        size_t at = s.find('@');
        if (at == string::npos || at == 0 || at + 1 >= s.size()) return nullopt;
        if (s.find('@', at + 1) != string::npos) return nullopt;
        return Email(s);
    }
    const string& str() const { return addr_; }
    string domain() const { return addr_.substr(addr_.find('@') + 1); }
};

int main() {
    for (string s : {"ali@site.com", "bad@", "@x", "a@b@c"}) {
        if (auto e = Email::parse(s)) cout << e->domain() << " ";
        else cout << "invalid ";
    }
    cout << endl;
}`,
        output: 'site.com invalid invalid invalid ',
        steps: ['الـ constructor خاص: لا يمكن إنشاء <code>Email</code> إلا عبر <code>parse</code>.', '<code>parse</code> تُرجع <code>nullopt</code> إن كان النص غير صالح.', 'الأول صالح فيطبع النطاق <code>site.com</code>، والبقية <code>invalid</code>.', 'كل كائن <code>Email</code> موجود يضمن أنه صالح، فلا يلزم فحصه ثانية.'],
        why: 'الواجهة تجعل الحالة غير الصالحة غير قابلة للتمثيل: لا يوجد <code>Email</code> سيئ.',
        notes: ['العودة بـ <code>optional&lt;Email&gt;</code> ممكنة لأن <code>Email</code> قابل للنسخ والنقل افتراضيًا.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'واجهة ضعيفة مقابل قوية', head: ['الجانب', 'ضعيفة', 'قوية'], rows: [
        ['البدء', '<code>init()</code> بعد البناء', 'constructor يؤسس كل شيء'],
        ['المعاملات', '<code>f(true, false)</code>', '<code>f(Case::Upper, Trim::No)</code>'],
        ['الأخطاء', 'قيم سحرية (-1)', '<code>optional</code> أو استثناء أو enum'],
        ['الأنواع', '<code>int</code> لكل شيء', 'أنواع مستقلة (<code>Width</code>، <code>Height</code>)'],
        ['الحجم', 'عشرات الدوال العامة', 'عمليات قليلة معبّرة']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'code', t: 'مكتبات', h: 'واجهة <code>std::vector</code> مثال على الاتساق: <code>size</code> و<code>empty</code> و<code>at</code> في كل الحاويات.' },
        { ic: 'user', t: 'تسجيل مستخدمين', h: 'كائن <code>Email</code> صالح دائمًا بدل <code>string</code> يُفحص في كل مكان.' },
        { ic: 'network', t: 'واجهات بين الفرق', h: 'واجهة صنف تفصل بين فريقين يعملان بالتوازي.' },
        { ic: 'shield', t: 'مدفوعات', h: 'أنواع <code>Money</code> و<code>Currency</code> بدل <code>double</code> للتفريق بين القيم.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`void render(bool upper, bool trim, bool wrap);
render(true, false, true);     // ✗ ماذا يعني كل واحد؟`, why: 'المعاملات المنطقية تخفي المعنى عند الاستدعاء، وتسهل قلب الترتيب بلا ملاحظة.', right: String.raw`enum class Case { Keep, Upper };
void render(Case c, Trim t, Wrap w);
render(Case::Upper, Trim::No, Wrap::Yes);   // ✓`, avoid: 'استعمل enum أو دوال مسماة.' },
      { t: 'fix', wrong: String.raw`int find(const string& k);    // ✗ يرجع -1 عند الغياب
int idx = find("x");
data[idx] = 5;               // -1 !`, why: 'القيمة السحرية قد تُستعمل كفهرس صالح دون فحص.', right: String.raw`optional<int> find(const string& k) const;   // ✓
if (auto i = find("x")) data[*i] = 5;`, avoid: 'اجعل النوع يعبّر عن احتمال الغياب.' },
      { t: 'fix', wrong: String.raw`class Config {
public:
    void load(); void validate(); void apply();   // ✗ يجب بهذا الترتيب
};`, why: 'المستعمل مضطر لتذكر ترتيب خفي، وأي نسيان يعطي سلوكًا خاطئًا.', right: String.raw`class Config {
public:
    static Config fromFile(const string& path);   // ✓ يحمّل ويتحقق
    void apply() const;
};`, avoid: 'اجعل الكائن صالحًا فور بنائه ولا تفرض ترتيبًا.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['اكتب كود الاستعمال أولًا ثم صمم الصنف ليجعله جميلًا.', 'اجعل الكائن صالحًا بعد الـ constructor مباشرة، وتجنب <code>init()</code>.', 'استبدل المعاملات <code>bool</code> بـ <code>enum class</code> أو دوال مسماة.', 'استعمل <code>optional</code> لـ «قد لا توجد نتيجة»، والاستثناء للأخطاء غير المتوقعة.', 'اجعل أنواع المعاملات تمنع الخلط (<code>Width</code>/<code>Height</code>).', 'حافظ على الاتساق في الأسماء ونمط الإرجاع عبر الصنف.', 'ابدأ بواجهة صغيرة وأضف عند الحاجة: الإضافة سهلة والحذف مستحيل.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الواجهة العامة عقد طويل الأمد، فصممها بعناية.', 'الاستعمال الصحيح سهل والخاطئ صعب: هذه هي القاعدة.', 'لا ترتيب خفيًا: الكائن صالح بعد البناء.', 'المعاملات الغامضة (<code>bool</code>) تُستبدل بأسماء أو enum.', 'نوع الإرجاع يعبّر عن الاحتمالات (<code>optional</code>، enum).', 'الأنواع القوية تنقل أخطاء الخلط من وقت التشغيل إلى الترجمة.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'بعد أن صممنا ما نكشفه، ننظر إلى الوجه الآخر: ما الذي نخفيه ولماذا؟ في الدرس القادم، <span class="en">Information Hiding</span>، نتعمق في مبدأ إخفاء القرارات التصميمية التي قد تتغير، وكيف يحدد ذلك حدود الأصناف.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'حوّل <code>ReaderBad</code> إلى <code>Reader</code> بـ constructor صريح يأخذ البداية، وأضف <code>int next()</code>. اطبع ثلاث قراءات متتالية بدءًا من 5.',
      hint: 'لا حاجة لـ <code>init</code> ولا لعلم <code>ready_</code>.',
      solution: { h: 'الناتج <code>5 6 7</code>.', code: String.raw`#include <iostream>
using namespace std;

class Reader {
    int pos_;
public:
    explicit Reader(int start) : pos_(start) {}
    int next() { return pos_++; }
};

int main() {
    Reader r(5);
    cout << r.next() << " " << r.next() << " " << r.next() << endl;
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'اكتب <code>enum class Order { Asc, Desc }</code> ودالة <code>sorted(vector&lt;int&gt; v, Order o)</code> تعيد المتجه مرتبًا. اطبع <code>sorted({3,1,2}, Order::Desc)</code>.',
      hint: 'استعمل <code>std::sort</code> مع <code>greater&lt;int&gt;</code> للتنازلي.',
      solution: { h: 'الناتج <code>3 2 1</code>.', code: String.raw`#include <algorithm>
#include <functional>
#include <iostream>
#include <vector>
using namespace std;

enum class Order { Asc, Desc };

vector<int> sorted(vector<int> v, Order o) {
    if (o == Order::Asc) sort(v.begin(), v.end());
    else sort(v.begin(), v.end(), greater<int>());
    return v;
}

int main() {
    for (int x : sorted({3, 1, 2}, Order::Desc)) cout << x << " ";
    cout << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'اكتب <code>optional&lt;int&gt; parseAge(const string&amp;)</code> تُرجع العمر إن كان كل النص أرقامًا وبين 0 و130، وإلا <code>nullopt</code>. جرّب <code>"42"</code> و<code>"4x"</code> و<code>"200"</code>.',
      hint: 'حوّل بحلقة على الأرقام وافحص المدى.',
      solution: { h: 'الناتج <code>42 none none</code>.', code: String.raw`#include <iostream>
#include <optional>
#include <string>
using namespace std;

optional<int> parseAge(const string& s) {
    if (s.empty() || s.size() > 3) return nullopt;
    int v = 0;
    for (char c : s) {
        if (c < '0' || c > '9') return nullopt;
        v = v * 10 + (c - '0');
    }
    if (v > 130) return nullopt;
    return v;
}

int main() {
    for (string s : {"42", "4x", "200"}) {
        auto r = parseAge(s);
        if (r) cout << *r << " "; else cout << "none ";
    }
    cout << endl;
}` } }
  ],
  quiz: [
    { type: 'mcq', q: 'أي ممارسة تجعل الاستعمال الصحيح أسهل؟',
      options: ['مطالبة المستعمل باستدعاء <code>init()</code> بعد البناء', 'الـ constructor الذي يهيّئ كل شيء', 'معاملات <code>bool</code> عديدة', 'قيم إرجاع سحرية'], answer: 1,
      explain: 'الكائن صالح فور بنائه.',
      wrong: { 0: 'يفرض ترتيبًا خفيًا.', 2: 'يخفي المعنى.', 3: 'تسبب أخطاء.' } },
    { type: 'mcq', q: 'ما الأفضل لدالة قد لا تجد نتيجة؟',
      options: ['إرجاع -1', 'إرجاع <code>std::optional&lt;T&gt;</code>', 'طباعة رسالة', 'إيقاف البرنامج'], answer: 1,
      explain: 'النوع يعبر عن احتمال الغياب.',
      wrong: { 0: 'قيمة سحرية.', 2: 'لا تفيد المستدعي.', 3: 'مبالغ فيه.' } },
    { type: 'tf', q: 'معامل <code>bool</code> في <code>render(true, false)</code> يوضح المعنى عند الاستدعاء.', answer: false,
      explain: 'يخفي المعنى، والأفضل enum أو أسماء.' },
    { type: 'tf', q: 'الأنواع القوية (<code>Width</code> و<code>Height</code>) تنقل خطأ الخلط إلى وقت الترجمة.', answer: true,
      explain: 'المترجم يرفض الترتيب المقلوب.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
#include <optional>
using namespace std;
optional<int> half(int x) { if (x % 2) return nullopt; return x / 2; }
int main() {
    cout << half(8).value_or(-1) << " " << half(7).value_or(-1) << endl;
}`,
      options: ['4 -1', '4 7', '-1 4', '8 -1'], answer: 0,
      explain: '8 زوجي فنصفه 4، و7 فردي فيعود <code>nullopt</code> وتُستعمل القيمة الافتراضية -1.',
      wrong: { 1: '7 لا تُرجع 7.', 2: 'الترتيب معكوس.', 3: 'النصف 4.' } },
    { type: 'error', q: 'لماذا لا يُترجم السطر <code>Rect r(Height(7), Width(4));</code>؟', code: String.raw`struct Width  { explicit Width(int v) : v(v) {} int v; };
struct Height { explicit Height(int v) : v(v) {} int v; };
class Rect { public: Rect(Width, Height) {} };
int main() { Rect r(Height(7), Width(4)); }`,
      options: ['لأن 7 كبيرة', 'لأن الأنواع بترتيب مقلوب ولا يوجد constructor مطابق', 'لأن Rect ثابت', 'لأن Width خاصة'], answer: 1,
      explain: 'الـ constructor يتطلب <code>Width</code> ثم <code>Height</code>.',
      wrong: { 0: 'لا علاقة.', 2: 'لا علاقة.', 3: 'ليست خاصة.' } },
    { type: 'complete', q: 'أكمل النوع الذي يعبّر عن «قد لا توجد قيمة».', code: '________<int> lookup(const string& k) const;', accepted: ['optional', 'std::optional'],
      explain: '<code>std::optional&lt;int&gt;</code> تحمل قيمة أو لا شيء.' },
    { type: 'analysis', q: 'أي واجهة أفضل؟',
      options: ['<code>init(); load(); validate(); run();</code>', '<code>static Config fromFile(path); void run() const;</code>', '<code>f(bool,bool,bool)</code>', '<code>int find()</code> يرجع -1'], answer: 1,
      explain: 'تؤسس كل شيء في خطوة واحدة.',
      wrong: { 0: 'ترتيب خفي.', 2: 'غامضة.', 3: 'قيمة سحرية.' } },
    { type: 'thinking', q: 'لماذا يجعل الـ constructor الخاص مع <code>parse</code> الصنف أكثر أمانًا؟',
      options: ['لأنه أسرع', 'لأن كل كائن موجود يكون صالحًا بالضرورة', 'لأنه يمنع الاستعمال', 'لأنه static'], answer: 1,
      explain: 'لا يمكن بناء كائن بحالة غير صالحة.',
      wrong: { 0: 'ليس السبب.', 2: 'يسمح بالاستعمال عبر parse.', 3: 'ليس السبب.' } }
  ]
};
