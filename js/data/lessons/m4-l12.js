/* Module 04 — Lesson 12: Building Maintainable Classes */
window.LESSONS['m4-l12'] = {
  ar: 'بناء أصناف قابلة للصيانة (Building Maintainable Classes)',
  meta: { min: 45, level: 'متقدم' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'كتابة صنف يعمل اليوم سهلة. الصعب أن يبقى مفهومًا وقابلًا للتعديل بعد ستة أشهر، حين يعود إليه زميل لم يكتبه، أو حين تعود أنت ولا تذكر لماذا كتبته هكذا. معظم عمر أي برنامج يُقضى في القراءة والتعديل لا في الكتابة الأولى.' },
      { t: 'p', h: 'في هذا الدرس نجمع ما تعلمناه في الوحدة في معايير عملية للصنف القابل للصيانة: تماسك عالٍ، اعتماد منخفض، اتساق، ثوابت مسماة، وقابلية للاختبار. ثم نرى إعادة هيكلة (<span class="en">Refactoring</span>) كاملة لصنف رديء.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['قياس جودة الصنف بالتماسك (<span class="en">Cohesion</span>) والاعتماد (<span class="en">Coupling</span>).', 'فصل الحساب عن الإدخال والإخراج ليسهل اختبار الصنف.', 'استبدال الأرقام السحرية بثوابت مسماة.', 'تمرير الاعتمادات (مثل الساعة) عبر الـ constructor ليمكن اختبارها.', 'التنظيف المنهجي لصنف رديء مع الحفاظ على سلوكه.', 'استعمال قائمة تحقق قبل اعتماد أي صنف.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'مقياسان' },
      { t: 'table', cap: 'تماسك واعتماد', head: ['المقياس', 'المعنى', 'الهدف'], rows: [
        ['التماسك (Cohesion)', 'هل أجزاء الصنف كلها تخدم غرضًا واحدًا؟', 'عالٍ'],
        ['الاعتماد (Coupling)', 'كم يعرف الصنف عن غيره، وكم يعتمد على تفاصيله؟', 'منخفض']
      ] },
      { t: 'h3', h: 'علامات الصنف السهل الصيانة' },
      { t: 'ul', items: ['اسمه يصف غرضه الواحد، ويمكن شرحه في جملة.', 'واجهته صغيرة ومتسقة.', 'الثوابت لها أسماء، ولا أرقام مبهمة في الكود.', 'لا يعتمد على التفاصيل الخفية لغيره (لا طباعة داخلية، لا ساعة النظام مباشرة).', 'كل دالة قصيرة وتفعل شيئًا واحدًا.', 'ثوابته (invariants) مكتوبة ومحمية.'] },
      { t: 'callout', k: 'key', title: 'الاختبار العملي', h: 'هل يمكنك كتابة اختبار للصنف دون تشغيل برنامج كامل وقراءة شاشة؟ إن كانت الإجابة لا فالصنف يعتمد على أشياء كثيرة.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'فصل المنطق عن الطباعة' },
      { t: 'p', h: 'صنف يحسب ويطبع معًا لا يمكن استعمال حسابه في مكان آخر (ملف، شاشة رسومية، اختبار) دون أن يطبع على الشاشة. الأفضل أن يُرجع الصنف القيم، وغيره يقرر العرض:' },
      { t: 'code', level: 'BASIC', title: 'حساب منفصل عن العرض', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

class Stats {                                   // cohesive: only computes
    vector<double> v_;
public:
    void add(double x) { v_.push_back(x); }
    double mean() const {
        if (v_.empty()) return 0;
        double s = 0;
        for (double x : v_) s += x;
        return s / v_.size();
    }
    double max() const {
        double m = v_.empty() ? 0 : v_[0];
        for (double x : v_) if (x > m) m = x;
        return m;
    }
};

void show(const Stats& s) {                      // presentation lives elsewhere
    cout << "mean=" << s.mean() << " max=" << s.max() << endl;
}

int main() {
    Stats s;
    s.add(10); s.add(20); s.add(60);
    show(s);
}`,
        output: 'mean=30 max=60',
        steps: ['<code>Stats</code> يحسب فقط ولا يعرف شيئًا عن <code>cout</code>.', '<code>show</code> دالة منفصلة للعرض، ويمكن استبدالها بتصدير إلى ملف دون المساس بالحساب.', 'الناتج: المتوسط 30 والأكبر 60.'],
        why: 'لو أردنا نتائج في ملف JSON غدًا لن نغيّر <code>Stats</code>.' },
      { t: 'h3', h: 'ثوابت مسماة بدل أرقام سحرية' },
      { t: 'code', level: 'INTERMEDIATE', title: 'أرقام لها أسماء', code: String.raw`#include <iostream>
using namespace std;

class Grade {
    static constexpr int kMax = 100;
    static constexpr int kPass = 50;
    int score_ = 0;
public:
    bool set(int s) { if (s < 0 || s > kMax) return false; score_ = s; return true; }
    bool passed() const { return score_ >= kPass; }
    char letter() const {
        if (score_ >= 90) return 'A';
        if (score_ >= 75) return 'B';
        if (score_ >= kPass) return 'C';
        return 'F';
    }
};

int main() {
    Grade g;
    int scores[] = {95, 78, 50, 49, 120};
    for (int s : scores) {
        if (g.set(s)) cout << g.letter() << (g.passed() ? "+" : "-") << " ";
        else cout << "? ";
    }
    cout << endl;
}`,
        output: 'A+ B+ C+ F- ? ',
        steps: ['<code>kMax</code> و<code>kPass</code> ثوابت مسماة مرة واحدة، بدل <code>100</code> و<code>50</code> متفرقة.', 'تغيير درجة النجاح يتم في سطر واحد.', 'النتائج: 95 تعطي A+، و78 تعطي B+، و50 تعطي C+، و49 تعطي F-، و120 مرفوضة (<code>?</code>).'],
        why: 'الاسم يشرح المعنى، والتغيير في مكان واحد.',
        notes: ['<code>static constexpr</code> داخل الصنف ثابت تُحسب قيمته وقت الترجمة ولا يشغل مساحة في كل كائن.'] },
      { t: 'h3', h: 'قابلية الاختبار: مرّر الاعتمادات' },
      { t: 'p', h: 'صنف يقرأ الساعة بنفسه يصعب اختباره: ماذا لو أردت التأكد من سلوك الصباح وأنت تعمل مساءً؟ الحل تمرير مصدر الوقت إلى الـ constructor، فتمرر ساعة حقيقية في الإنتاج وساعة مزيفة في الاختبار:' },
      { t: 'code', level: 'ADVANCED', title: 'مصدر الوقت يُمرَّر من الخارج', code: String.raw`#include <functional>
#include <iostream>
#include <string>
using namespace std;

class Greeter {
    function<int()> hour_;                         // dependency injected from outside
public:
    explicit Greeter(function<int()> hour) : hour_(std::move(hour)) {}
    string greet(const string& name) const {
        int h = hour_();
        string part = h < 12 ? "Good morning" : (h < 18 ? "Good afternoon" : "Good evening");
        return part + ", " + name;
    }
};

int main() {
    Greeter morning([] { return 8; });             // fake clocks for testing
    Greeter evening([] { return 21; });
    cout << morning.greet("Lina") << " | " << evening.greet("Lina") << endl;
}`,
        output: 'Good morning, Lina | Good evening, Lina',
        steps: ['<code>Greeter</code> لا يقرأ الساعة بنفسه؛ يستدعي دالة تُمرَّر إليه.', 'في الإنتاج نمرر دالة تقرأ الوقت الحقيقي. في الاختبار نمرر دوال تعيد 8 و21 دائمًا.', 'النتيجة تثبت السلوك في الصباح والمساء دون انتظار الوقت.'],
        why: 'قل اعتماد الصنف على العالم الخارجي، فصار اختباره سهلًا وسلوكه قابلًا للتكرار.',
        notes: ['<code>std::function</code> في <code>&lt;functional&gt;</code> تقبل لامدا أو دالة عادية.'] },
      { t: 'h3', h: 'إعادة هيكلة: من رديء إلى نظيف' },
      { t: 'p', h: 'الإعادة الهيكلية تحسّن الشكل الداخلي <strong>دون تغيير السلوك الظاهر</strong>. أول خطوة دائمًا أن تتأكد من الناتج الحالي، ثم تحسّن، ثم تتأكد أن الناتج لم يتغير. هنا نسخة رديئة، ثم نسخة منظفة بالناتج نفسه:' },
      { t: 'code', level: 'ADVANCED', title: 'قبل: كل شيء عام وصيغة مكررة', code: String.raw`#include <iostream>
using namespace std;

struct Order {
    double price;
    int qty;
    double total;           // must be kept in sync by hand
};

int main() {
    Order o{25.0, 4, 0};
    o.total = o.price * o.qty;
    o.total = o.total - (o.total >= 100 ? o.total * 0.1 : 0);      // duplicated rule
    Order p{30.0, 2, 0};
    p.total = p.price * p.qty;
    p.total = p.total - (p.total >= 100 ? p.total * 0.1 : 0);
    cout << o.total << " " << p.total << endl;
}`,
        output: '90 60',
        steps: ['<code>total</code> حقل مخزَّن يجب أن يُحدَّث يدويًا بعد كل تغيير.', 'قاعدة الخصم نُسخت مرتين، وإذا تغيّرت يجب تغييرها في كل نسخة.', 'الناتج الحالي: <code>90 60</code> (الطلب الأول تجاوز 100 فنال خصمًا).'],
        why: 'هذه هي النقطة المرجعية. سنحافظ على هذا الناتج بعد التحسين.' },
      { t: 'code', level: 'ADVANCED', title: 'بعد: صنف مغلَّف وقاعدة واحدة', code: String.raw`#include <iostream>
using namespace std;

class Order {
    static constexpr double kDiscountFrom = 100.0;
    static constexpr double kDiscountRate = 0.10;
    double price_;
    int qty_;
public:
    Order(double price, int qty) : price_(price > 0 ? price : 0), qty_(qty > 0 ? qty : 0) {}
    double subtotal() const { return price_ * qty_; }
    double total() const {                                    // derived, never stale
        double s = subtotal();
        return s >= kDiscountFrom ? s - s * kDiscountRate : s;
    }
};

int main() {
    Order o(25.0, 4), p(30.0, 2);
    cout << o.total() << " " << p.total() << endl;
}`,
        output: '90 60',
        steps: ['صار <code>total</code> مشتقًا يُحسب عند الطلب فلا يتخلف.', 'قاعدة الخصم في مكان واحد وثوابتها مسماة.', 'المدخلات تُصحَّح في الـ constructor فلا تُبنى طلبات بقيم سالبة.', 'الناتج نفسه <code>90 60</code> والسلوك لم يتغير.'],
        why: 'سلوك البرنامج كما هو، لكن الصيانة أسهل بكثير.' },
      { t: 'callout', k: 'tip', title: 'قاعدة الكشافة', h: 'اترك الكود أنظف مما وجدته. كل مرة تلمس صنفًا حسّن شيئًا صغيرًا واحدًا (اسمًا، ثابتًا، دالة طويلة).' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm4a-capsule', title: 'صنف متماسك بحدود واضحة', cap: 'صنف يحمي حالته ويعرض واجهة صغيرة هو الأسهل في الفهم والتعديل والاختبار.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'p', h: 'نموذج واقعي لصنف يجمع المعايير: ثوابت مسماة، constructor يضمن الصحة، واجهة متسقة، وحساب مشتق:' },
      { t: 'code', level: 'REAL-WORLD', title: 'قائمة تسوق متسقة وقابلة للصيانة', code: String.raw`#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

class ShoppingList {
    static constexpr size_t kMaxItems = 3;
    vector<string> items_;
public:
    bool add(const string& item) {
        if (item.empty() || contains(item) || full()) return false;
        items_.push_back(item);
        return true;
    }
    bool remove(const string& item) {
        auto it = find(items_.begin(), items_.end(), item);
        if (it == items_.end()) return false;
        items_.erase(it);
        return true;
    }
    bool contains(const string& item) const { return find(items_.begin(), items_.end(), item) != items_.end(); }
    bool full() const { return items_.size() >= kMaxItems; }
    size_t size() const { return items_.size(); }
};

int main() {
    ShoppingList l;
    cout << l.add("milk") << l.add("milk") << l.add("eggs") << l.add("tea") << l.add("rice") << " ";
    cout << l.remove("tea") << l.remove("jam") << " " << l.size() << endl;
}`,
        output: '10110 10 2',
        steps: ['الواجهة متسقة: <code>add</code> و<code>remove</code> و<code>contains</code> تُرجع <code>bool</code> أو نتيجة واضحة.', '<code>add</code> ترفض الفارغ والمكرر وعند الامتلاء (3 عناصر).', 'النتائج: milk تنجح، المكرر يفشل، eggs تنجح، tea تنجح، rice تفشل لأن القائمة ممتلئة: <code>10110</code>.', 'ثم <code>remove("tea")</code> تنجح و<code>remove("jam")</code> تفشل: <code>10</code>، والحجم 2.'],
        why: 'كل قرار (الحد الأقصى، رفض المكرر) في مكان واحد ويحمل اسمًا.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'صنف سهل الصيانة مقابل صعب', head: ['الجانب', 'سهل الصيانة', 'صعب الصيانة'], rows: [
        ['الغرض', 'واحد وواضح', 'عدة مسؤوليات'],
        ['الأرقام', 'ثوابت مسماة', 'أرقام سحرية متفرقة'],
        ['الاعتماد', 'ممرَّر من الخارج', 'ثابت داخل الكود (ساعة، ملف)'],
        ['المشتق', 'يُحسب عند الطلب', 'مخزَّن ويُحدَّث يدويًا'],
        ['الدوال', 'قصيرة بغرض واحد', 'طويلة تفعل أشياء كثيرة'],
        ['الاختبار', 'سهل ومنفصل', 'يحتاج تشغيل النظام كله']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'wrench', t: 'تعديل المتطلبات', h: 'لو تغيرت نسبة الخصم عدّلنا ثابتًا واحدًا، وتجنبنا البحث في الكود كله.' },
        { ic: 'users', t: 'عمل الفريق', h: 'صنف متسق الأسماء يفهمه زميل جديد في دقائق.' },
        { ic: 'check', t: 'اختبارات آلية', h: 'صنف بلا طباعة داخلية وبساعة ممرَّرة يُختبر في ملي ثانية.' },
        { ic: 'refresh', t: 'إعادة الهيكلة', h: 'نظافة الواجهة تسمح بتغيير الداخل بثقة.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`if (score >= 50) pass();          // ✗ ما هذا الـ 50؟
if (qty > 3) reject();            // ✗ ولهذا الـ 3؟`, why: 'الرقم المنفرد لا يشرح نفسه، وتغييره يعني البحث عن كل مواضعه.', right: String.raw`static constexpr int kPassMark = 50;
static constexpr int kMaxQty = 3;
if (score >= kPassMark) pass();
if (qty > kMaxQty) reject();`, avoid: 'سمِّ كل رقم يحمل معنى.' },
      { t: 'fix', wrong: String.raw`class Report {
public:
    void compute() { /* ... */ cout << result_; }   // ✗ يحسب ويطبع`, why: 'لا يمكن إعادة استعمال الحساب دون الطباعة، ولا يمكن اختباره بسهولة.', right: String.raw`class Report {
public:
    double compute() const;          // ✓ يحسب فقط
};
void print(const Report& r);          // العرض منفصل`, avoid: 'افصل الحساب عن الإدخال والإخراج.' },
      { t: 'fix', wrong: String.raw`class Greeter {
public:
    string greet() { int h = currentHourFromSystem(); /* ... */ }   // ✗ ساعة مدمجة`, why: 'لا يمكن اختبار حالة الصباح إلا في الصباح، فتصبح النتيجة غير قابلة للتكرار.', right: String.raw`class Greeter {
    function<int()> hour_;
public:
    explicit Greeter(function<int()> hour);   // ✓ تُمرَّر`, avoid: 'مرّر الاعتماد الخارجي عبر الـ constructor.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['اجعل لكل صنف غرضًا واحدًا يمكن وصفه في جملة.', 'سمِّ الثوابت ولا تترك أرقامًا سحرية.', 'افصل الحساب عن الإدخال والإخراج.', 'مرّر الاعتمادات المتغيرة (الوقت، الملفات، الشبكة) عبر الـ constructor.', 'اشتق ما يمكن اشتقاقه بدل تخزينه.', 'حسّن بخطوات صغيرة وتأكد من بقاء السلوك بعد كل خطوة.', 'اكتب الـ invariants في تعليق أعلى الصنف وحافظ عليها.', 'اقرأ صنفك بعد أسبوع كأنك زميل لم يره: أين يتعثر القارئ؟'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الصنف الجيد متماسك (غرض واحد) وقليل الاعتماد.', 'الحساب منفصل عن العرض، والاعتمادات تُمرَّر لا تُدمَج.', 'الأرقام السحرية تُستبدل بثوابت مسماة.', 'المشتق يُحسب ولا يُخزَّن.', 'الإعادة الهيكلة تحسّن الشكل مع الحفاظ على السلوك.', 'قائمة التحقق: تغليف، واجهة صغيرة، ثوابت، اختبار.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'جاء وقت التطبيق. في الدرس الأخير من الوحدة، <span class="en">Real-World Applications</span>، نبني أربعة أنظمة كاملة: حساب بنكي آمن، نظام رواتب، منتج بمخزون، وإدارة درجات طلاب، ونستعمل فيها كل ما تعلمناه في الوحدة.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب صنف <code>Stats</code> بـ <code>add</code> و<code>min()</code> ثم دالة منفصلة <code>show</code> تطبع القيمة الصغرى. أضف 5 و2 و9.',
      hint: 'لا طباعة داخل الصنف.',
      solution: { h: 'الناتج <code>min=2</code>.', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

class Stats {
    vector<int> v_;
public:
    void add(int x) { v_.push_back(x); }
    int min() const {
        int m = v_.empty() ? 0 : v_[0];
        for (int x : v_) if (x < m) m = x;
        return m;
    }
};

void show(const Stats& s) { cout << "min=" << s.min() << endl; }

int main() {
    Stats s;
    s.add(5); s.add(2); s.add(9);
    show(s);
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'أضف إلى <code>Grade</code> ثابتًا مسمى <code>kDistinction = 90</code> ودالة <code>distinction()</code>. اختبرها لـ 91 و89.',
      hint: 'استعمل <code>static constexpr</code>.',
      solution: { h: 'الناتج <code>true false</code>.', code: String.raw`#include <iostream>
using namespace std;

class Grade {
    static constexpr int kDistinction = 90;
    int s_ = 0;
public:
    void set(int v) { if (v >= 0 && v <= 100) s_ = v; }
    bool distinction() const { return s_ >= kDistinction; }
};

int main() {
    Grade g;
    g.set(91); cout << boolalpha << g.distinction() << " ";
    g.set(89); cout << g.distinction() << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'اكتب صنفًا <code>Timer</code> يأخذ في الـ constructor دالة <code>now()</code> تُرجع ثواني، ويعطي <code>elapsed()</code> الفرق بين الآن ووقت البداية. اختبره بساعة مزيفة تزيد 5 كل استدعاء.',
      hint: 'احفظ وقت البداية عند البناء.',
      solution: { h: 'الناتج <code>5</code> ثم <code>10</code>.', code: String.raw`#include <functional>
#include <iostream>
using namespace std;

class Timer {
    function<int()> now_;
    int start_;
public:
    explicit Timer(function<int()> now) : now_(std::move(now)), start_(now_()) {}
    int elapsed() const { return now_() - start_; }
};

int main() {
    int t = 0;
    Timer tm([&t] { return t += 5; });     // fake clock: +5 per call
    cout << tm.elapsed() << " " << tm.elapsed() << endl;
}` } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما التماسك العالي (High Cohesion)؟',
      options: ['أن يعتمد الصنف على كثير من الأصناف', 'أن تخدم كل أجزاء الصنف غرضًا واحدًا', 'أن تكون كل الدوال عامة', 'أن يحتوي الصنف أرقامًا سحرية'], answer: 1,
      explain: 'الأجزاء كلها تعمل لغرض واحد.',
      wrong: { 0: 'هذا اعتماد عالٍ.', 2: 'ليس معيارًا.', 3: 'عيب.' } },
    { type: 'mcq', q: 'أي فائدة لتمرير الساعة عبر الـ constructor؟',
      options: ['سرعة أعلى', 'إمكانية اختبار السلوك بوقت مزيف', 'حجم أصغر', 'منع النسخ'], answer: 1,
      explain: 'التحكم في الاعتماد الخارجي يجعل الاختبار متكررًا.',
      wrong: { 0: 'ليس الهدف.', 2: 'ليس الهدف.', 3: 'لا علاقة.' } },
    { type: 'tf', q: 'الإعادة الهيكلة (Refactoring) تغيّر السلوك الظاهر للبرنامج.', answer: false,
      explain: 'تحسّن الشكل الداخلي مع بقاء السلوك.' },
    { type: 'tf', q: 'الأفضل اشتقاق <code>total</code> عند الطلب بدل تخزينه وتحديثه يدويًا.', answer: true,
      explain: 'المشتق لا يتخلف عن الحالة الأساسية.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
class G {
    static constexpr int kPass = 50;
    int s_ = 0;
public:
    void set(int v) { if (v >= 0 && v <= 100) s_ = v; }
    bool pass() const { return s_ >= kPass; }
};
int main() {
    G g;
    int xs[] = {50, 49, 150};
    for (int x : xs) { g.set(x); cout << g.pass(); }
    cout << endl;
}`,
      options: ['101', '100', '110', '011'], answer: 1,
      explain: '50 تنجح (1)، و49 تفشل (0)، و150 مرفوضة فتبقى القيمة 49 فتعطي 0 أيضًا: <code>100</code>.',
      wrong: { 0: 'الثالثة: 150 مرفوضة والقيمة 49 لا تنجح.', 2: 'الثانية 49 لا تنجح.', 3: 'الأولى 50 تنجح.' } },
    { type: 'error', q: 'ما المشكلة في هذا الصنف؟', code: String.raw`class Report {
public:
    void compute() {
        double r = 42;
        cout << r;
    }
};`,
      options: ['لا يُترجم', 'يخلط الحساب بالطباعة فلا يُعاد استعماله ولا يُختبر بسهولة', 'اسمه', 'لا constructor'], answer: 1,
      explain: 'الحساب والعرض يجب أن يفترقا.',
      wrong: { 0: 'يُترجم.', 2: 'سليم.', 3: 'ليس العيب.' } },
    { type: 'complete', q: 'أكمل الكلمات لإنشاء ثابت داخل الصنف.', code: 'class A {\n    static ________ int kMax = 10;\n};', accepted: ['constexpr'],
      explain: '<code>static constexpr</code> ثابت وقت الترجمة.' },
    { type: 'analysis', q: 'أي تغيير يُعد إعادة هيكلة؟',
      options: ['إضافة ميزة جديدة', 'استبدال تكرار الصيغة بدالة واحدة دون تغيير الناتج', 'حذف اختبار', 'تغيير الناتج'], answer: 1,
      explain: 'تحسين البنية مع بقاء السلوك.',
      wrong: { 0: 'إضافة ميزة.', 2: 'ليس تحسينًا.', 3: 'يغيّر السلوك.' } },
    { type: 'thinking', q: 'لماذا يُفضَّل تمرير الاعتماد (الساعة) بدل استدعائها داخل الصنف؟',
      options: ['لأن الاستدعاء محظور', 'لأن الصنف يصير أقل اعتمادًا وأسهل في الاختبار', 'لأن الأداء أفضل دائمًا', 'لأنه يقصّر الكود'], answer: 1,
      explain: 'الاعتماد المنخفض وقابلية الاختبار.',
      wrong: { 0: 'غير محظور.', 2: 'ليس السبب.', 3: 'ليس السبب.' } }
  ]
};
