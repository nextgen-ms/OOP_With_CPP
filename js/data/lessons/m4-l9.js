/* Module 04 — Lesson 09: Abstracting Complex Systems */
window.LESSONS['m4-l9'] = {
  ar: 'تجريد الأنظمة المعقدة (Abstracting Complex Systems)',
  meta: { min: 45, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'كلما كبر النظام زادت أجزاؤه وتشابكت. لا يوجد إنسان يستطيع أن يحمل في رأسه كل تفاصيل متجر إلكتروني: المخزون والدفع والشحن والإشعارات وحسابات المستخدمين. الطريقة الوحيدة للتعامل مع هذا التعقيد هي <strong>تقسيمه</strong> إلى أجزاء، لكل جزء واجهة بسيطة تُخفي داخله.' },
      { t: 'p', h: 'هذا الدرس يطبق التجريد على الأنظمة: كيف نقسم المشكلة إلى أصناف، وكيف ننظمها في طبقات، وكيف نبني <strong>واجهة موحدة</strong> (<span class="en">Facade</span>) تخفي عشرات الأصناف خلف عملية واحدة.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['تقسيم نظام معقد إلى أصناف صغيرة، لكل منها مسؤولية واضحة.', 'تنظيم الأصناف في طبقات تعتمد كل طبقة على التي تحتها فقط.', 'بناء صنف واجهة (<span class="en">Facade</span>) يوحّد عمليات نظام فرعي.', 'تقليل الاعتماد بين الأجزاء بحيث لا يعرف جزء تفاصيل غيره.', 'تمييز تقسيم جيد (تماسك عالٍ) من تقسيم رديء (أصناف تعرف كل شيء).', 'قراءة نظام وتحديد حدوده من واجهاته.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'أربع أدوات للتعامل مع التعقيد' },
      { t: 'ul', items: ['<strong>التقسيم (Decomposition):</strong> قسّم النظام إلى أجزاء تفهمها منفصلة.', '<strong>الطبقات (Layers):</strong> كل طبقة تقدم تجريدًا للطبقة العليا وتعتمد على التي أسفلها.', '<strong>الواجهة الموحدة (Facade):</strong> صنف واحد يقدم عمليات بسيطة فوق أنظمة فرعية متعددة.', '<strong>المسؤولية الواحدة:</strong> لكل صنف سبب واحد للتغيير.'] },
      { t: 'def', term: 'Facade', h: 'صنف يوفر واجهة مبسطة إلى مجموعة أصناف أو نظام فرعي، فلا يحتاج المستعمل أن يتعامل معها مباشرة.' },
      { t: 'callout', k: 'key', title: 'القاعدة', h: 'تأكد أن كل صنف يمكن شرحه في جملة واحدة. وإن احتجت «و» أكثر من مرة لتصفه فهو يفعل أكثر من اللازم.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'الطبقات: كل مستوى يخفي ما تحته' },
      { t: 'code', level: 'BASIC', title: 'ثلاث طبقات: حساس ثم معايرة ثم منظم', code: String.raw`#include <iostream>
using namespace std;

class RawSensor {                                    // layer 1: raw hardware-like readings
    int tick_ = 0;
public:
    int read() { return 400 + 10 * tick_++; }
};

class CalibratedSensor {                             // layer 2: converts to degrees
    RawSensor raw_;
public:
    double celsius() { return raw_.read() / 20.0; }
};

class Thermostat {                                   // layer 3: decisions
    CalibratedSensor sensor_;
    double target_;
public:
    explicit Thermostat(double target) : target_(target) {}
    const char* decide() { return sensor_.celsius() < target_ ? "heat" : "idle"; }
};

int main() {
    Thermostat t(21);
    for (int i = 0; i < 3; ++i) cout << t.decide() << " ";
    cout << endl;
}`,
        output: 'heat heat idle ',
        steps: ['<code>RawSensor</code> يعطي أرقامًا خامًا (400 ثم 410 ثم 420).', '<code>CalibratedSensor</code> يخفي الخام ويعطي درجات مئوية (20 ثم 20.5 ثم 21).', '<code>Thermostat</code> يتعامل بالدرجات فقط ويقرر.', 'القرارات: heat (20<21) ثم heat (20.5<21) ثم idle (21 ليست أقل من 21).'],
        why: 'كل طبقة تعرف التي تحتها فقط. <code>Thermostat</code> لا يعرف أن هناك قراءة خام أصلًا.' },
      { t: 'h3', h: 'الواجهة الموحدة (Facade)' },
      { t: 'p', h: 'نظام المسرح المنزلي يتكون من مكبر صوت وعارض وجهاز تشغيل. تشغيل فيلم يحتاج ست خطوات بالترتيب. الواجهة الموحدة تقدم عملية <code>watch</code> واحدة:' },
      { t: 'code', level: 'INTERMEDIATE', title: 'واجهة موحدة فوق ثلاثة أنظمة', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Amplifier { public: void on() { cout << "amp on, "; } void volume(int v) { cout << "vol " << v << ", "; } };
class Projector { public: void on() { cout << "projector on, "; } void wide() { cout << "wide, "; } };
class Player    { public: void play(const string& m) { cout << "play " << m; } };

class HomeTheater {                              // Facade
    Amplifier amp_;
    Projector proj_;
    Player player_;
public:
    void watch(const string& movie) {
        amp_.on(); amp_.volume(7);
        proj_.on(); proj_.wide();
        player_.play(movie);
        cout << endl;
    }
};

int main() {
    HomeTheater h;
    h.watch("Matrix");
}`,
        output: 'amp on, vol 7, projector on, wide, play Matrix',
        steps: ['<code>Amplifier</code> و<code>Projector</code> و<code>Player</code> أنظمة فرعية بواجهاتها الخاصة.', '<code>HomeTheater::watch</code> تنسق الخطوات بالترتيب الصحيح.', 'المستعمل يعرف <code>watch</code> فقط.'],
        why: 'لو غيّرنا ترتيب الخطوات أو استبدلنا الجهاز لم يتأثر المستعمل.',
        notes: ['الأنظمة الفرعية ما زالت متاحة لمن يحتاج تحكمًا دقيقًا، فالواجهة الموحدة تسهّل ولا تمنع.'] },
      { t: 'h3', h: 'إخفاء بنية البيانات خلف عملية' },
      { t: 'p', h: 'مكتبة فيها كتب وأعضاء وإعارات. المستعمل يريد «أعِر الكتاب»، لا أن يبحث في خرائط ويطابق معرفات ويحدّث ثلاث بنى. الصنف الأعلى يخفي كل ذلك:' },
      { t: 'code', level: 'ADVANCED', title: 'مكتبة تخفي بحثها وحالاتها', code: String.raw`#include <iostream>
#include <map>
#include <set>
#include <string>
using namespace std;

class Library {
    map<string, int> copies_;                    // isbn -> available copies
    map<int, set<string>> loans_;                // member -> borrowed isbns
public:
    void addBook(const string& isbn, int n) { if (n > 0) copies_[isbn] += n; }
    bool lend(int member, const string& isbn) {
        auto it = copies_.find(isbn);
        if (it == copies_.end() || it->second == 0) return false;
        if (loans_[member].size() >= 2) return false;           // limit per member
        --it->second;
        loans_[member].insert(isbn);
        return true;
    }
    int borrowed(int member) const {
        auto it = loans_.find(member);
        return it == loans_.end() ? 0 : static_cast<int>(it->second.size());
    }
};

int main() {
    Library lib;
    lib.addBook("A", 1);
    lib.addBook("B", 1);
    lib.addBook("C", 1);
    cout << lib.lend(1, "A") << lib.lend(2, "A") << lib.lend(1, "B") << lib.lend(1, "C") << " ";
    cout << lib.borrowed(1) << lib.borrowed(2) << endl;
}`,
        output: '1010 20',
        steps: ['الواجهة: <code>addBook</code> و<code>lend</code> و<code>borrowed</code>.', '<code>lend(1, "A")</code> تنجح؛ <code>lend(2, "A")</code> تفشل لأن النسخة الوحيدة أُعيرت.', '<code>lend(1, "B")</code> تنجح؛ <code>lend(1, "C")</code> تفشل لأن العضو 1 بلغ حده (2).', 'النتيجة <code>1010</code> ثم العضو 1 استعار 2 والعضو 2 لم يستعر شيئًا: <code>20</code>.'],
        why: 'قواعد الإعارة (الحد والتوفر) مخفية. المستعمل يطلب العملية ويحصل على نتيجة.' },
      { t: 'callout', k: 'warn', title: 'حذار من «صنف الإله»', h: 'حين يجمع صنف واحد كل المسؤوليات (مخزون ودفع وشحن وبريد) يصير فهمه واختباره وتعديله مستحيلًا. قسّمه إلى أصناف صغيرة وضع فوقها واجهة موحدة تنسق بينها.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm4a-hiding', title: 'طبقات تخفي ما تحتها', cap: 'كل طبقة تقدم لمن فوقها واجهة بسيطة وتخفي ما أسفلها. لا يعرف المستعمل الأعلى شيئًا عن الأدنى.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'p', h: 'نظام طلبات يتكون من أصناف فرعية للمخزون والدفع والشحن، وصنف <code>OrderService</code> يقدم عملية واحدة <code>place</code>. لاحظ كيف يُلغى حجز المخزون إن فشل الدفع:' },
      { t: 'code', level: 'REAL-WORLD', title: 'معالجة طلب: ثلاثة أنظمة فرعية وواجهة واحدة', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Inventory {
    int stock_ = 3;
public:
    bool reserve() { if (stock_ == 0) return false; --stock_; return true; }
    void release() { ++stock_; }
    int stock() const { return stock_; }
};
class Payment {
    double balance_;
public:
    explicit Payment(double b) : balance_(b) {}
    bool charge(double a) { if (a > balance_) return false; balance_ -= a; return true; }
};
class Shipping {
    int sent_ = 0;
public:
    int ship() { return ++sent_; }
};

class OrderService {                                // Facade
    Inventory inv_;
    Payment pay_;
    Shipping ship_;
public:
    explicit OrderService(double funds) : pay_(funds) {}
    string place(double price) {
        if (!inv_.reserve()) return "out of stock";
        if (!pay_.charge(price)) { inv_.release(); return "payment failed"; }
        return "shipped #" + to_string(ship_.ship());
    }
    int stock() const { return inv_.stock(); }
};

int main() {
    OrderService s(100);
    cout << s.place(60) << " | " << s.place(60) << " | " << s.place(30) << " | stock " << s.stock() << endl;
}`,
        output: 'shipped #1 | payment failed | shipped #2 | stock 1',
        steps: ['<code>place</code> تنسق المخزون ثم الدفع ثم الشحن.', 'الطلب الأول (60) ينجح فيُشحن #1 والرصيد 40.', 'الطلب الثاني (60) يفشل دفعه فيُلغى الحجز ويعود المخزون.', 'الثالث (30) ينجح #2. المخزون النهائي 1 (ثلاثة ناقص طلبين ناجحين).'],
        why: 'المستعمل يرى <code>place</code> فقط. تفاصيل الحجز والتعويض عند الفشل مخفية داخلها.',
        notes: ['لاحظ منطق التراجع: لو فشل الدفع تُحرَّر الحجوزات. هذا ما يحافظ على الـ invariants بين الأنظمة الفرعية.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'تقسيم جيد مقابل تقسيم رديء', head: ['الجانب', 'جيد', 'رديء'], rows: [
        ['حجم الصنف', 'مسؤولية واحدة', 'صنف إله يفعل كل شيء'],
        ['الاعتماد', 'كل طبقة تعرف التي تحتها فقط', 'كل صنف يعرف تفاصيل الجميع'],
        ['تغيير جزء', 'يؤثر في جزء واحد', 'يتتابع عبر النظام كله'],
        ['الاختبار', 'كل جزء منفصلًا', 'لا يمكن عزل شيء'],
        ['الواجهة', 'صغيرة وواضحة', 'عشرات الدوال العامة']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'cart', t: 'متجر', h: 'طلب ← مخزون ← دفع ← شحن، وفوقها <code>OrderService</code>.' },
        { ic: 'school', t: 'جامعة', h: 'تسجيل مقررات يخفي قواعد المتطلبات السابقة وسعة القاعات.' },
        { ic: 'hotel', t: 'فندق', h: '<code>checkIn</code> تخفي الحجز والمفاتيح والفوترة.' },
        { ic: 'network', t: 'تطبيق ويب', h: 'طبقات: عرض ← منطق عمل ← بيانات.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Shop {              // ✗ صنف إله
    void reserveStock();
    void chargeCard();
    void shipParcel();
    void sendEmail();
    void printInvoice();
    /* ... مئة دالة */
};`, why: 'كل تغيير في أي جزء يمس الصنف كله، ولا يمكن فهمه ولا اختباره.', right: String.raw`class Inventory { /* ... */ };
class Payment   { /* ... */ };
class Shipping  { /* ... */ };
class OrderService {   // ✓ ينسق فقط
    Inventory inv_; Payment pay_; Shipping ship_;
public:
    string place(double price);
};`, avoid: 'قسّم حسب المسؤوليات، وضع واجهة صغيرة فوقها.' },
      { t: 'fix', wrong: String.raw`Thermostat t;
t.sensor_.raw_.read();        // ✗ يخترق الطبقات`, why: 'الوصول عبر عدة مستويات يربط المستعمل بتفاصيل داخلية، وأي تغيير يكسره.', right: String.raw`Thermostat t;
t.decide();                   // ✓ يستعمل طبقته فقط`, avoid: 'تحدّث إلى صديقك المباشر فقط. لا تخترق الطبقات.' },
      { t: 'fix', wrong: String.raw`string place(double price) {
    inv_.reserve();
    pay_.charge(price);         // ✗ لا تحقق ولا تراجع
    return "shipped";
}`, why: 'لو فشل الدفع بقي المخزون محجوزًا للأبد، فينكسر الـ invariant بين النظامين.', right: String.raw`string place(double price) {
    if (!inv_.reserve()) return "out of stock";
    if (!pay_.charge(price)) { inv_.release(); return "payment failed"; }   // ✓
    return "shipped";
}`, avoid: 'حين تنسق عدة أنظمة تأكد من التراجع عند فشل منتصف المسار.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['ابدأ بقائمة المسؤوليات ثم حوّل كل مسؤولية إلى صنف.', 'اجعل الاعتماد في اتجاه واحد: الأعلى يعرف الأدنى والعكس لا يكون.', 'ضع واجهة موحدة فوق الأنظمة الفرعية التي يستعملها العملاء معًا.', 'قِس صنفًا بجملة وصف واحدة: إن احتجت «و» كثيرة فقسّمه.', 'عند تنسيق عدة أنظمة فكّر في التراجع عند الفشل.', 'لا تكشف الأنظمة الفرعية من الواجهة الموحدة إلا لمن يحتاج.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['التعامل مع التعقيد يكون بالتقسيم والطبقات والواجهة الموحدة.', 'لكل صنف مسؤولية واحدة وسبب واحد للتغيير.', 'كل طبقة تقدم تجريدًا وتخفي التي تحتها.', 'الواجهة الموحدة تحول سلسلة خطوات إلى عملية واحدة.', 'اجتناب «صنف الإله» والوصول عبر مستويات متعددة.', 'التنسيق بين الأنظمة يتطلب الحفاظ على الـ invariants عند الفشل.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'لدينا الآن أدوات التجريد على مستوى النظام. في الدرس القادم، <span class="en">Designing Public Interfaces</span>، نركز على الجزء الأدق: تصميم الواجهة العامة للصنف نفسه، من أسماء الدوال إلى أنواع المعاملات وقيم الإرجاع وكيفية الإبلاغ عن الأخطاء.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'أنشئ صنفين <code>Engine</code> بدالة <code>start()</code> تطبع <code>engine on</code> وصنف <code>Car</code> يملك <code>Engine</code> ودالة <code>drive()</code> تستدعيها ثم تطبع <code>moving</code>.',
      hint: 'الصنف الأعلى يحتفظ بالأدنى كعضو خاص.',
      solution: { h: 'الناتج <code>engine on</code> ثم <code>moving</code>.', code: String.raw`#include <iostream>
using namespace std;

class Engine {
public:
    void start() { cout << "engine on" << endl; }
};

class Car {
    Engine engine_;
public:
    void drive() { engine_.start(); cout << "moving" << endl; }
};

int main() {
    Car c;
    c.drive();
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'أضف إلى <code>HomeTheater</code> دالة <code>stop()</code> تطبع <code>stopped</code> وتستدعي <code>amp_.off()</code> (أضفها إلى <code>Amplifier</code> لتطبع <code>amp off</code>).',
      hint: 'ما الذي يتغير في الأنظمة الفرعية وما الذي يتغير في الواجهة؟',
      solution: { h: 'الناتج <code>amp off, stopped</code>.', code: String.raw`#include <iostream>
using namespace std;

class Amplifier { public: void off() { cout << "amp off, "; } };

class HomeTheater {
    Amplifier amp_;
public:
    void stop() { amp_.off(); cout << "stopped" << endl; }
};

int main() {
    HomeTheater h;
    h.stop();
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'في <code>OrderService</code> أضف تراجعًا إضافيًا: لو نجح الدفع لكن الشحن فشل (افترض أن <code>ship()</code> تُرجع 0 عند الفشل)، يجب إعادة المال. صف التعديل المطلوب على الأنظمة الفرعية.',
      hint: 'تحتاج <code>Payment::refund</code>.',
      solution: { h: 'تُضاف <code>Payment::refund(double)</code> تُعيد المبلغ. وفي <code>place</code> بعد الدفع: إن كان <code>ship()</code> يساوي 0 ننفذ <code>pay_.refund(price)</code> و<code>inv_.release()</code> ونُرجع <code>shipping failed</code>.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الغرض من الواجهة الموحدة (Facade)؟',
      options: ['إضافة دوال عامة', 'تقديم عملية بسيطة فوق نظام فرعي معقد', 'تسريع الذاكرة', 'منع الوراثة'], answer: 1,
      explain: 'الواجهة الموحدة تبسّط استعمال عدة أصناف.',
      wrong: { 0: 'لا تزيدها.', 2: 'لا علاقة.', 3: 'لا علاقة.' } },
    { type: 'mcq', q: 'أي وصف يدل على صنف إله؟',
      options: ['صنف بمسؤولية واحدة', 'صنف يدير المخزون والدفع والشحن والبريد معًا', 'صنف يعتمد على طبقة واحدة', 'صنف بـ constructor'], answer: 1,
      explain: 'مسؤوليات متعددة في صنف واحد.',
      wrong: { 0: 'جيد.', 2: 'جيد.', 3: 'لا علاقة.' } },
    { type: 'tf', q: 'الاعتماد الجيد بين الطبقات أن تعرف كل طبقة تفاصيل جميع الطبقات الأخرى.', answer: false,
      explain: 'كل طبقة تعرف التي تحتها فقط.' },
    { type: 'tf', q: 'الواجهة الموحدة قد تتولى التراجع عند فشل أحد الأنظمة الفرعية.', answer: true,
      explain: 'لتحافظ على الـ invariants بين الأنظمة.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
class Stock { int n_ = 1; public: bool take() { if (!n_) return false; --n_; return true; } void give() { ++n_; } int n() const { return n_; } };
class Pay { public: bool ok(int a) { return a < 50; } };
class Svc {
    Stock s_; Pay p_;
public:
    bool order(int a) {
        if (!s_.take()) return false;
        if (!p_.ok(a)) { s_.give(); return false; }
        return true;
    }
    int n() const { return s_.n(); }
};
int main() {
    Svc v;
    cout << v.order(80) << v.order(20) << v.order(20) << " " << v.n() << endl;
}`,
      options: ['001 1', '010 0', '100 1', '011 0'], answer: 1,
      explain: 'الأول يفشل دفعه فيعود المخزون (0)، والثاني ينجح (1) فيصير المخزون 0، والثالث لا مخزون (0).',
      wrong: { 0: 'الثاني ينجح.', 2: 'الأول لا ينجح.', 3: 'الثالث لا ينجح.' } },
    { type: 'error', q: 'ما المشكلة في هذا الكود؟', code: String.raw`string place(double price) {
    inv_.reserve();
    pay_.charge(price);
    return "shipped";
}`,
      options: ['لا تحقق من النتائج ولا تراجع عند فشل الدفع', 'اسم الدالة', 'النوع string', 'عدم وجود حلقة'], answer: 0,
      explain: 'نتائج الدوال تُتجاهل فيبقى المخزون محجوزًا إن فشل الدفع.',
      wrong: { 1: 'سليم.', 2: 'سليم.', 3: 'ليست المشكلة.' } },
    { type: 'complete', q: 'أكمل الاسم الشائع لصنف يوفر واجهة مبسطة لنظام فرعي: Class ________.', code: '// design pattern name', accepted: ['Facade', 'facade'],
      explain: 'النمط يسمى Facade (واجهة موحدة).' },
    { type: 'analysis', q: 'أي مثال يمثل طبقات؟',
      options: ['حساس خام ← معايرة ← منظم', 'صنف واحد فيه كل شيء', 'متغيرات عامة', 'دوال بلا أصناف'], answer: 0,
      explain: 'كل طبقة تبني على التي تحتها.',
      wrong: { 1: 'ليس تقسيمًا.', 2: 'ليس تقسيمًا.', 3: 'ليس تقسيمًا.' } },
    { type: 'thinking', q: 'لماذا يُعد <code>t.sensor_.raw_.read()</code> تصميمًا سيئًا؟',
      options: ['لأنه أبطأ', 'لأنه يخترق الطبقات ويربط المستعمل بتفاصيل داخلية', 'لأنه يستعمل نقاطًا', 'لأنه static'], answer: 1,
      explain: 'الوصول عبر مستويات متعددة يكسر التجريد.',
      wrong: { 0: 'ليس السبب.', 2: 'ليس السبب.', 3: 'ليس السبب.' } }
  ]
};
