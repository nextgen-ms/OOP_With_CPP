/* Module 04 — Lesson 06: Maintaining Object Invariants */
window.LESSONS['m4-l6'] = {
  ar: 'الحفاظ على شروط الكائن الثابتة (Maintaining Object Invariants)',
  meta: { min: 45, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'جرّب أن تسأل أي مبرمج: «ما الذي يجعل الصنف صحيحًا؟» غالبًا يشير إلى أنه يعمل. لكن «يعمل» ليست مواصفة. الإجابة الأدق: الصنف صحيح إن بقيت <strong>شروطه الثابتة</strong> صادقة في كل لحظة يراها فيها أحد. هذه الشروط تسمى <span class="en">Invariants</span>.' },
      { t: 'p', h: 'هذا الدرس يعلّمك أن تحدد الـ invariants لكل صنف تكتبه، وأن تكتبها صراحة، وأن تبني الصنف بحيث يصعب كسرها. وهو الدرس الذي يحول التغليف من عادة إلى منهجية.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['تعريف الـ invariant وتمييزه عن الشرط المؤقت أو الـ precondition.', 'استخراج الـ invariants من وصف المشكلة وتدوينها في تعليق أعلى الصنف.', 'جعل كل constructor يؤسس الـ invariant وكل دالة تحافظ عليه.', 'فحص الـ invariant بدالة خاصة (<code>assert</code> أو <code>check</code>) أثناء التطوير.', 'التعامل مع غموض الحالة الوسيطة داخل الدالة نفسها.', 'فهم أن إرجاع مرجع إلى الحالة يمكن أن يكسر الـ invariant حتى لو كان كل شيء خاصًا.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'ما هو الـ invariant؟' },
      { t: 'def', term: 'Class Invariant', h: 'شرط يجب أن يكون صحيحًا لكل كائن صالح عند كل نقطة <strong>بين</strong> استدعاءات دوال الصنف العامة: بعد البناء، وقبل كل استدعاء وبعده.' },
      { t: 'p', h: 'أمثلة: «الرصيد ≥ 0»، «<code>start ≤ end</code>»، «<code>count</code> بين 0 و<code>capacity</code>»، «المؤشر <code>data_</code> إما <code>nullptr</code> أو يشير إلى <code>size_</code> عنصرًا»، «الكسر لا يكون مقامه صفرًا».' },
      { t: 'table', cap: 'Invariant أم Precondition؟', head: ['المفهوم', 'يخص', 'من يضمنه'], rows: [
        ['Invariant', 'حالة الكائن نفسه دائمًا', 'الصنف (constructor ودوال عامة)'],
        ['Precondition', 'معطيات استدعاء دالة معينة', 'المستدعي'],
        ['Postcondition', 'نتيجة دالة معينة', 'الدالة']
      ] },
      { t: 'callout', k: 'key', title: 'الفكرة الأساسية', h: 'الـ constructor <strong>يُنشئ</strong> الـ invariant، وكل دالة عامة <strong>تفترضه</strong> عند دخولها و<strong>تعيده</strong> عند خروجها. هذه هي «الصفقة» بين الصنف ومستعمله.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'مثال: عدّاد له سعة' },
      { t: 'p', h: 'الشروط الثابتة: <code>0 ≤ count ≤ capacity</code> و<code>capacity &gt; 0</code>. لاحظ كيف يؤسسها الـ constructor وتحافظ عليها كل دالة:' },
      { t: 'code', level: 'BASIC', title: 'صنف بـ invariant مكتوب', code: String.raw`#include <iostream>
using namespace std;

// Invariant: capacity_ > 0 and 0 <= count_ <= capacity_
class Bounded {
    int capacity_;
    int count_ = 0;
public:
    explicit Bounded(int cap) : capacity_(cap > 0 ? cap : 1) {}      // establishes capacity_ > 0
    bool add() {
        if (count_ == capacity_) return false;                       // preserves count_ <= capacity_
        ++count_;
        return true;
    }
    bool remove() {
        if (count_ == 0) return false;                               // preserves count_ >= 0
        --count_;
        return true;
    }
    int count() const { return count_; }
    int capacity() const { return capacity_; }
};

int main() {
    Bounded b(-4);
    cout << b.capacity() << " ";
    cout << b.add() << b.add() << " " << b.count() << " ";
    cout << b.remove() << b.remove() << " " << b.count() << endl;
}`,
        output: '1 10 1 10 0',
        steps: ['السعة السالبة <code>-4</code> تُصحَّح في الـ constructor إلى 1 فيتحقق <code>capacity_ &gt; 0</code>.', 'أول <code>add</code> تنجح (1) والثانية ترفض لأن العدّاد امتلأ (0).', 'أول <code>remove</code> تنجح والثانية ترفض لأن العدّاد صفر.', 'الناتج <code>1 10 1 10 0</code>.'],
        why: 'الشرط مكتوب في تعليق ومحفوظ في كل دالة، فلا يوجد مسار يكسره.' },
      { t: 'h3', h: 'فحص الـ invariant أثناء التطوير' },
      { t: 'p', h: 'دالة خاصة تتحقق من الشرط تُستدعى في نهاية كل دالة تغيّر الحالة يصطاد بها الأخطاء مبكرًا. في الإنتاج يمكن تعطيلها بـ <code>NDEBUG</code> مع <code>assert</code>:' },
      { t: 'code', level: 'INTERMEDIATE', title: 'دالة invariant داخلية', code: String.raw`#include <cassert>
#include <iostream>
using namespace std;

// Invariant: low_ <= high_
class Range {
    int low_, high_;
    bool ok() const { return low_ <= high_; }
public:
    Range(int a, int b) : low_(a < b ? a : b), high_(a < b ? b : a) { assert(ok()); }
    void growHigh(int d) {
        if (d > 0) high_ += d;
        assert(ok());
    }
    void shrinkHigh(int d) {
        if (d > 0 && high_ - d >= low_) high_ -= d;        // never crosses low_
        assert(ok());
    }
    int width() const { return high_ - low_; }
};

int main() {
    Range r(9, 3);                    // constructor orders the pair
    r.growHigh(4);
    r.shrinkHigh(100);                // refused: would cross low_
    r.shrinkHigh(5);
    cout << r.width() << endl;
}`,
        output: '5',
        steps: ['الـ constructor يرتب الرقمين فتصير <code>low_=3</code> و<code>high_=9</code>.', '<code>growHigh(4)</code> ترفع الحد الأعلى إلى 13.', '<code>shrinkHigh(100)</code> تُرفض لأنها تجعل الأعلى أقل من الأدنى، فيبقى 13.', '<code>shrinkHigh(5)</code> تُنزله إلى 8، فالعرض 5.'],
        why: 'الـ <code>assert</code> يوقف البرنامج لحظة اختلال الشرط في وضع التطوير، بدل أن ينتشر الخطأ ويظهر بعيدًا.',
        notes: ['<code>assert</code> للأخطاء البرمجية، وليس لفحص مدخلات المستخدم. الإدخال يُفحص بقواعد عادية كما في الدرس السابق.'] },
      { t: 'h3', h: 'الحالة الوسيطة داخل الدالة' },
      { t: 'p', h: 'أثناء تنفيذ الدالة قد يكون الـ invariant مكسورًا لحظة، وهذا مسموح ما دام يعود صحيحًا قبل أن تنتهي، ولا يراها أحد خلالها. المشكلة في أن تستدعي الدالة دالة عامة أخرى في تلك اللحظة، أو أن يستثني خطأ فتخرج قبل أن تُصلح:' },
      { t: 'code', level: 'ADVANCED', title: 'تبديل رصيدين بحفظ المجموع', code: String.raw`#include <iostream>
using namespace std;

// Invariant: a_ + b_ == total_
class Pair {
    int a_, b_;
    const int total_;
public:
    Pair(int a, int b) : a_(a), b_(b), total_(a + b) {}
    bool move(int amount) {                 // a_ -> b_
        if (amount <= 0 || amount > a_) return false;
        a_ -= amount;                       // here a_ + b_ != total_  (temporary)
        b_ += amount;                       // restored before returning
        return true;
    }
    int a() const { return a_; }
    int b() const { return b_; }
    bool consistent() const { return a_ + b_ == total_; }
};

int main() {
    Pair p(70, 30);
    p.move(25);
    p.move(500);
    cout << p.a() << " " << p.b() << " " << boolalpha << p.consistent() << endl;
}`,
        output: '45 55 true',
        steps: ['<code>move(25)</code> تحرك 25 من <code>a_</code> إلى <code>b_</code>: بين السطرين المجموع ناقص لكن قبل الخروج يعود 100.', '<code>move(500)</code> تُرفض مبكرًا قبل أي تغيير.', 'الناتج <code>45 55 true</code>.'],
        why: 'الاختلال المؤقت مسموح داخل الدالة فقط. المهم ألا يخرج الكائن إلى الخارج وهو مكسور.',
        notes: ['إن كان بين السطرين شيء قد يُلقي استثناء فاحذر: ستحتاج ترتيب الخطوات ليكون الاستثناء قبل أي تعديل (سنراه في وحدة الاستثناءات).'] },
      { t: 'callout', k: 'warn', title: 'قد يكسر الـ invariant من الخارج بلا قصد', h: 'إن أعطيت الخارج مرجعًا أو مؤشرًا إلى جزء من الحالة (<code>int&amp; count()</code>) فلن تعلم متى يغيّره، ولن تستطيع أن تضمن شيئًا. الـ invariants تتطلب أن تكون <em>كل</em> التغييرات داخل دوالك.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm4a-capsule', title: 'من يحمي الـ invariant؟', cap: 'لأن كل مسار للحالة يمر من الصنف، يستطيع الصنف أن يضمن الشروط. أي مسار يتجاوز الواجهة يلغي الضمان.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'p', h: 'مثال تطبيقي: كسر رياضي <code>Fraction</code> له invariants: المقام لا يساوي صفرًا، والمقام موجب دائمًا (الإشارة في البسط)، والكسر مختصر. الـ constructor يؤسس الثلاثة، وكل عملية تعيدها:' },
      { t: 'code', level: 'REAL-WORLD', title: 'كسر بثلاثة invariants', code: String.raw`#include <iostream>
#include <numeric>
#include <stdexcept>
using namespace std;

// Invariants: den_ > 0, and gcd(|num_|, den_) == 1
class Fraction {
    long long num_, den_;
    void normalize() {
        if (den_ < 0) { num_ = -num_; den_ = -den_; }
        long long g = gcd(num_ < 0 ? -num_ : num_, den_);
        if (g > 1) { num_ /= g; den_ /= g; }
    }
public:
    Fraction(long long n, long long d) : num_(n), den_(d) {
        if (d == 0) throw invalid_argument("zero denominator");
        normalize();
    }
    Fraction plus(const Fraction& o) const { return Fraction(num_ * o.den_ + o.num_ * den_, den_ * o.den_); }
    void print() const { cout << num_ << "/" << den_ << endl; }
};

int main() {
    Fraction a(6, -8);
    a.print();
    a.plus(Fraction(1, 4)).print();
    try { Fraction bad(1, 0); } catch (const invalid_argument&) { cout << "rejected" << endl; }
}`,
        output: '-3/4\n-1/2\nrejected',
        steps: ['<code>Fraction(6, -8)</code>: المقام سالب فينتقل الإشارة إلى البسط ثم يُختصر 6/8 إلى 3/4 فتطبع <code>-3/4</code>.', 'الجمع ينتج كسرًا جديدًا عبر الـ constructor نفسه فيخضع للقواعد ذاتها: -3/4 + 1/4 = -1/2.', 'المقام الصفري يُرفض باستثناء قبل بناء الكائن.'],
        why: 'كل كائن من <code>Fraction</code> يولد مختصرًا بمقام موجب، فلا يحتاج أي كود آخر أن يتحقق من ذلك.',
        notes: ['الدالة <code>std::gcd</code> في <code>&lt;numeric&gt;</code> متاحة من C++17.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'ما الذي يضمنه كل جزء؟', head: ['الجزء', 'دوره في الـ invariant'], rows: [
        ['الـ constructor', 'يُنشئ الشرط (أو يرفض بناء الكائن)'],
        ['الدوال المعدِّلة', 'تفترض الشرط عند الدخول وتعيده عند الخروج'],
        ['دوال القراءة <code>const</code>', 'لا تغيّر الحالة فلا تكسر الشرط'],
        ['الـ destructor', 'لا يُشترط الشرط عنده، لكنه يحرر الموارد بأمان'],
        ['الأعضاء <code>private</code>', 'تمنع الخارج من كسر الشرط مباشرة']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'bank', t: 'حساب', h: 'الرصيد لا يقل عن حد السحب، والتجميد يمنع كل عملية.' },
        { ic: 'cart', t: 'طلب شراء', h: 'مجموع الطلب = مجموع بنوده، ولا بند بكمية صفر.' },
        { ic: 'chart', t: 'مصفوفة ديناميكية', h: '<code>size ≤ capacity</code> والمؤشر يشير إلى <code>capacity</code> عنصرًا.' },
        { ic: 'hotel', t: 'حجز فندقي', h: 'تاريخ الخروج بعد تاريخ الدخول وغرف الحجز غير متداخلة.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Range {
public:
    int low_, high_;      // ✗ عامان
};
r.low_ = 100;             // low_ > high_`, why: 'الأعضاء عامة فلا يستطيع الصنف حماية <code>low_ &lt;= high_</code> أبدًا.', right: String.raw`class Range {
    int low_, high_;
public:
    bool set(int l, int h) { if (l > h) return false; low_ = l; high_ = h; return true; }
};`, avoid: 'لا invariant بلا تغليف.' },
      { t: 'fix', wrong: String.raw`Range(int a, int b) : low_(a), high_(b) {}   // ✗ لا يؤسس الشرط`, why: 'الـ constructor لا يتحقق، فيمكن بناء <code>Range(9, 3)</code> بحالة مكسورة منذ الولادة.', right: String.raw`Range(int a, int b) : low_(a < b ? a : b), high_(a < b ? b : a) {}   // ✓`, avoid: 'اجعل الـ constructor يؤسس الـ invariant أو يرفض بناء الكائن.' },
      { t: 'fix', wrong: String.raw`int& count() { return count_; }     // ✗ يسرّب
b.count() = -50;`, why: 'المرجع غير الثابت يتيح تغيير الحالة بلا قواعد فتنكسر الشروط.', right: String.raw`int count() const { return count_; }   // ✓
bool add() { /* يفحص السعة */ return true; }`, avoid: 'أرجع القيم أو <code>const&amp;</code> وقدّم عمليات تحفظ الشرط.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['اكتب الـ invariants في تعليق أعلى الصنف قبل كتابة الدوال.', 'اجعل الـ constructor يؤسس الشرط أو يرفض بناء الكائن.', 'أضف دالة خاصة <code>ok()</code> واستدعِ <code>assert(ok())</code> في نهاية الدوال المعدِّلة أثناء التطوير.', 'اختصر الشروط: كلما قلّ عدد الـ invariants سهل الحفاظ عليها.', 'اشتق ما يمكن اشتقاقه بدل تخزينه، فكل حقل مخزَّن مشتق يضيف invariant.', 'اختبر الحدود (الصفر والامتلاء والقيم الصغرى والكبرى) لأنها حيث تنكسر الشروط.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الـ invariant شرط يجب أن يصدق على كل كائن صالح بين استدعاءات دوال الصنف.', 'الـ constructor يؤسسه، والدوال المعدِّلة تحافظ عليه، وقراءة <code>const</code> لا تكسره.', 'الـ precondition يخص المستدعي، والـ invariant يخص الصنف.', 'الاختلال المؤقت داخل الدالة مقبول ما دام الشرط يعود قبل الخروج.', 'التغليف شرط لازم لأي ضمان: مرجع أو عضو عام يلغي الضمان.', '<code>assert</code> يساعد على اكتشاف كسر الشرط مبكرًا في التطوير.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'بعد أن عرفنا كيف نحمي الحالة، ننتقل إلى الوجه الآخر من الوحدة: <span class="en">Introduction to Abstraction</span>. التجريد لا يتعلق بالحماية بل بالتبسيط: كيف نعرض للمستعمل «ماذا» دون أن نثقله بـ«كيف».' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب الصنف <code>Bounded</code> بسعة وعدّاد، يحافظ على <code>0 &lt;= count &lt;= capacity</code>. ابنِ <code>Bounded b(2)</code>، واستدعِ <code>add()</code> ثلاث مرات واطبع العدّاد.',
      hint: 'الدالة <code>add</code> ترفض عند الامتلاء.',
      solution: { h: 'الناتج <code>1 1 0 2</code>.', code: String.raw`#include <iostream>
using namespace std;

class Bounded {
    int cap_, n_ = 0;
public:
    explicit Bounded(int c) : cap_(c > 0 ? c : 1) {}
    bool add() { if (n_ == cap_) return false; ++n_; return true; }
    int count() const { return n_; }
};

int main() {
    Bounded b(2);
    bool x = b.add(), y = b.add(), z = b.add();
    cout << x << " " << y << " " << z << " " << b.count() << endl;
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'اكتب <code>class Temp</code> يخزن <code>low_</code> و<code>high_</code> ويُرجع <code>mid()</code>. اجعل الـ constructor يرتبهما إن أُعطيا مقلوبين. اطبع <code>Temp(30, 10).mid()</code>.',
      hint: 'استعمل الشرط الثلاثي لاختيار الأصغر والأكبر.',
      solution: { h: 'الناتج <code>20</code>.', code: String.raw`#include <iostream>
using namespace std;

class Temp {
    int low_, high_;
public:
    Temp(int a, int b) : low_(a < b ? a : b), high_(a < b ? b : a) {}
    int mid() const { return (low_ + high_) / 2; }
};

int main() {
    cout << Temp(30, 10).mid() << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'حدد ثلاثة invariants لصنف <code>Cart</code> (مجموع، عدد بنود، حد أقصى للبنود) واشرح أيها قد ينكسر إن أضفنا <code>int&amp; itemCount()</code> عامة.',
      hint: 'ما الذي يربط بين <code>itemCount</code> وعدد العناصر الفعلية؟',
      solution: { h: 'أمثلة: (1) <code>count_ == items_.size()</code>، (2) <code>count_ &lt;= MAX</code>، (3) <code>total_</code> = مجموع الأسعار. إتاحة المرجع <code>itemCount()</code> تسمح بكسر الأول والثاني فورًا، ثم الثالث تبعًا لهما.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الـ class invariant؟',
      options: ['شرط يخص معاملات دالة واحدة', 'شرط صحيح لكل كائن صالح بين استدعاءات دوال الصنف', 'متغير ثابت <code>static</code>', 'نوع تعداد'], answer: 1,
      explain: 'هو الشرط الذي يضمنه الصنف لحالة كائنه دائمًا.',
      wrong: { 0: 'هذا precondition.', 2: 'لا علاقة.', 3: 'لا علاقة.' } },
    { type: 'mcq', q: 'من يؤسس الـ invariant أول مرة؟',
      options: ['المستدعي', 'الـ constructor', 'الـ destructor', 'المترجم'], answer: 1,
      explain: 'الـ constructor يولّد الكائن بحالة تحقق الشرط أو يرفض بناءه.',
      wrong: { 0: 'المستدعي لا يملك الحالة.', 2: 'يهدم لا يؤسس.', 3: 'لا يعرف قواعدك.' } },
    { type: 'tf', q: 'يجوز أن يكون الـ invariant مكسورًا لحظة داخل دالة ما دام يعود صحيحًا قبل الخروج.', answer: true,
      explain: 'الشرط يُضمن بين الاستدعاءات، وليس داخل كل سطر.' },
    { type: 'tf', q: 'وجود عضو بيانات عام لا يؤثر في قدرة الصنف على ضمان الـ invariants.', answer: false,
      explain: 'العضو العام يسمح بتغيير الحالة من الخارج بلا قواعد.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
class B {
    int cap_, n_ = 0;
public:
    explicit B(int c) : cap_(c > 0 ? c : 1) {}
    bool add() { if (n_ == cap_) return false; ++n_; return true; }
    int n() const { return n_; }
};
int main() {
    B b(0);
    b.add(); b.add(); b.add();
    cout << b.n() << endl;
}`,
      options: ['0', '1', '3', '2'], answer: 1,
      explain: 'السعة 0 تُصحَّح إلى 1، فتنجح أول <code>add</code> فقط ويبقى العدّاد 1.',
      wrong: { 0: 'السعة صارت 1.', 2: 'لا تتجاوز السعة.', 3: 'لا تتجاوز السعة.' } },
    { type: 'error', q: 'لماذا ينتهك هذا الصنف الـ invariant <code>low &lt;= high</code>؟', code: String.raw`class R {
    int low_, high_;
public:
    R(int a, int b) : low_(a), high_(b) {}
};
int main() { R r(9, 3); }`,
      options: ['لأن الأعضاء خاصة', 'لأن الـ constructor لا يتحقق فيُبنى الكائن مكسور الشرط', 'لأن R بلا destructor', 'لأن int'], answer: 1,
      explain: 'الـ constructor لم يؤسس الشرط.',
      wrong: { 0: 'هذا طبيعي.', 2: 'لا علاقة.', 3: 'لا علاقة.' } },
    { type: 'complete', q: 'أكمل الدالة المساعدة لتحقق الـ invariant أثناء التطوير.', code: 'bool ok() const { return low_ ________ high_; }', accepted: ['<=', '<= '],
      explain: 'الشرط الثابت: الأدنى لا يزيد على الأعلى.' },
    { type: 'analysis', q: 'أي دالة قد تكسر الـ invariant <code>0 &lt;= count &lt;= cap</code>؟',
      options: ['<code>int count() const</code>', '<code>int&amp; count()</code> تُرجع مرجعًا للعضو', '<code>bool full() const</code>', '<code>int capacity() const</code>'], answer: 1,
      explain: 'المرجع غير الثابت يسمح بأي قيمة.',
      wrong: { 0: 'قراءة.', 2: 'قراءة.', 3: 'قراءة.' } },
    { type: 'thinking', q: 'ما الفرق بين الـ invariant والـ precondition؟',
      options: ['لا فرق', 'الأول يخص حالة الكائن دائمًا والثاني يخص معطيات استدعاء', 'الأول للدوال الخاصة', 'الثاني للـ constructor فقط'], answer: 1,
      explain: 'الأول عقد الصنف مع نفسه، والثاني عقد المستدعي مع الدالة.',
      wrong: { 0: 'يوجد فرق.', 2: 'غير صحيح.', 3: 'غير صحيح.' } }
  ]
};
