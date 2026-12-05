/* Module 05 — Lesson 07: Operator Access and Friendship */
window.LESSONS['m5-l7'] = {
  ar: 'الوصول والصداقة في المعاملات (Operator Access and Friendship)',
  meta: { min: 40, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'تحميل المعاملات (<span class="en">operator overloading</span>) يجعل الكائنات تُستعمل بصيغة الرياضيات: <code>a + b</code> و<code>cout &lt;&lt; a</code>. السؤال التصميمي: هل يكون المعامل <em>عضوًا</em> في الصنف أم <em>دالة حرة</em>؟ وهل تحتاج الدالة الحرة إلى <code>friend</code>؟' },
      { t: 'p', h: 'هذا الدرس يرسم القاعدة العملية لاختيار الشكل، ويبين أين تلزم الصداقة وأين لا تلزم.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['التمييز بين معامل عضو ومعامل حر.', 'معرفة لماذا <code>operator&lt;&lt;</code> لا يكون عضوًا.', 'جعل المعاملات المتماثلة (مثل <code>2 * v</code>) دوال حرة.', 'تقليل الحاجة إلى <code>friend</code> بدوال عامة صغيرة.', 'استعمال نمط <code>+=</code> عضو و<code>+</code> حر.', 'تطبيق قاعدة الاختيار على أمثلة.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'عضو أم حر؟', head: ['المعامل', 'الشكل المقترح', 'السبب'], rows: [
        ['<code>=</code> <code>[]</code> <code>()</code> <code>-&gt;</code>', 'عضو (إلزامي)', 'اللغة تشترط ذلك'],
        ['<code>+=</code> <code>-=</code> <code>++</code>', 'عضو', 'يغيّر الكائن'],
        ['<code>+</code> <code>-</code> <code>==</code>', 'حر', 'تماثل المعاملين'],
        ['<code>&lt;&lt;</code> <code>&gt;&gt;</code>', 'حر', 'الطرف الأيسر ليس صنفك']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'المعامل الذي <em>يعدّل</em> الكائن عضو. المعامل الذي <em>يُنتج</em> قيمة جديدة من اثنين حر. وإن احتاج الحر إلى الخاص بلا بديل عام فاجعله <code>friend</code>.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'العضو: الطرف الأيسر هو الكائن' },
      { t: 'code', level: 'BASIC', title: 'operator+ عضو وحدوده', code: String.raw`#include <iostream>
using namespace std;

class Money {
    int v_;
public:
    Money(int v = 0) : v_(v) {}
    Money operator+(const Money& o) const { return Money(v_ + o.v_); }
    int value() const { return v_; }
};

int main() {
    Money a(10), b(5);
    cout << (a + b).value() << " " << (a + 3).value() << endl;   // a + 3 works
    // (3 + a) would NOT compile with a member operator+
}`,
        output: '15 13',
        steps: ['<code>a + b</code> يستدعي <code>a.operator+(b)</code>.', '<code>a + 3</code> تعمل لأن <code>3</code> تتحول إلى <code>Money</code> ضمنيًا.', '<code>3 + a</code> لن تعمل مع العضو لأن الطرف الأيسر ليس كائنًا.', 'الناتج: <code>15 13</code>.'],
        why: 'التحويل الضمني يعمل على المعامل الأيمن فقط عند العضو.' },
      { t: 'h3', h: 'الحر: يعالج الطرفين بتماثل' },
      { t: 'code', level: 'INTERMEDIATE', title: 'operator+ حر', code: String.raw`#include <iostream>
using namespace std;

class Money {
    int v_;
public:
    Money(int v = 0) : v_(v) {}
    int value() const { return v_; }
    Money& operator+=(const Money& o) { v_ += o.v_; return *this; }   // member
};

Money operator+(Money a, const Money& b) { return a += b; }          // free, uses public API

int main() {
    Money a(10);
    cout << (a + 5).value() << " " << (5 + a).value() << endl;
}`,
        output: '15 15',
        steps: ['<code>+=</code> عضو يغيّر الكائن.', '<code>+</code> حر مبني على <code>+=</code> وهو لا يحتاج <code>friend</code>.', 'الآن <code>5 + a</code> تعمل أيضًا لأن كلا الطرفين يخضع للتحويل.', 'الناتج: <code>15 15</code>.'],
        why: 'نمط <code>+</code> فوق <code>+=</code> يقلل التكرار ويتجنب الصداقة.' },
      { t: 'h3', h: 'operator&lt;&lt;: friend أو دالة عامة' },
      { t: 'code', level: 'ADVANCED', title: 'خياران للطباعة', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Temp {
    double c_;
public:
    explicit Temp(double c) : c_(c) {}
    double celsius() const { return c_; }
    void print(ostream& os) const { os << c_ << " C"; }     // public helper
};

ostream& operator<<(ostream& os, const Temp& t) {            // free, NO friend
    t.print(os);
    return os;
}

class Pair {
    int a_, b_;
public:
    Pair(int a, int b) : a_(a), b_(b) {}
    friend ostream& operator<<(ostream& os, const Pair& p) { // friend version
        return os << "<" << p.a_ << "," << p.b_ << ">";
    }
};

int main() {
    cout << Temp(36.5) << " " << Pair(1, 2) << endl;
}`,
        output: '36.5 C <1,2>',
        steps: ['<code>Temp</code> يوفر <code>print</code> عامة فلا تحتاج الدالة الحرة صداقة.', '<code>Pair</code> لا يوفر واجهة فيحتاج <code>friend</code>.', 'كلاهما يعيد <code>ostream&amp;</code> لإمكان التسلسل.', 'الناتج: <code>36.5 C &lt;1,2&gt;</code>.'],
        why: 'اختر friend فقط إذا كان البديل كشف أعضاء لا تريد كشفها.' },
      { t: 'h3', h: 'مقارنة مع المعاملات العضو الخاصة' },
      { t: 'code', level: 'ADVANCED', title: '== و != و <', code: String.raw`#include <iostream>
using namespace std;

class Version {
    int major_, minor_;
public:
    Version(int a, int b) : major_(a), minor_(b) {}
    friend bool operator==(const Version& l, const Version& r) {
        return l.major_ == r.major_ && l.minor_ == r.minor_;
    }
    friend bool operator<(const Version& l, const Version& r) {
        return l.major_ != r.major_ ? l.major_ < r.major_ : l.minor_ < r.minor_;
    }
};

bool operator!=(const Version& l, const Version& r) { return !(l == r); }
bool operator>(const Version& l, const Version& r) { return r < l; }

int main() {
    Version a(1, 2), b(1, 5), c(1, 2);
    cout << boolalpha << (a == c) << " " << (a != b) << " " << (a < b) << " " << (b > a) << endl;
}`,
        output: 'true true true true',
        steps: ['<code>==</code> و<code>&lt;</code> صديقان لأنهما يحتاجان الخاص.', '<code>!=</code> و<code>&gt;</code> مشتقان منهما فلا يحتاجان friend.', 'الناتج: <code>true true true true</code>.'],
        why: 'اكتب أقل عدد من المعاملات الأصلية ثم اشتق الباقي.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm5a-relations', title: 'الوصول في المعاملات', cap: 'معامل عضو يصل للخاص مباشرة، ومعامل حر يحتاج friend أو واجهة عامة.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'متجه ثنائي الأبعاد', code: String.raw`#include <iostream>
using namespace std;

class Vec2 {
    double x_, y_;
public:
    Vec2(double x = 0, double y = 0) : x_(x), y_(y) {}
    Vec2& operator*=(double k) { x_ *= k; y_ *= k; return *this; }
    friend ostream& operator<<(ostream& os, const Vec2& v) {
        return os << "(" << v.x_ << ", " << v.y_ << ")";
    }
};

Vec2 operator*(Vec2 v, double k) { return v *= k; }
Vec2 operator*(double k, Vec2 v) { return v *= k; }

int main() {
    Vec2 v(1, 2);
    cout << v * 3 << " " << 2 * v << endl;
}`,
        output: '(3, 6) (2, 4)',
        steps: ['<code>*=</code> عضو، و<code>*</code> حر بنسختين لتماثل الطرفين.', '<code>&lt;&lt;</code> صديق لأنه يحتاج الإحداثيات.', 'الناتج: <code>(3, 6) (2, 4)</code>.'],
        why: 'التماثل <code>v*3</code> و<code>3*v</code> هو أكبر سبب لاختيار الدالة الحرة.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'عضو مقابل حر مقابل friend', head: ['', 'عضو', 'حر عادي', 'حر friend'], rows: [
        ['الطرف الأيسر', 'كائن الصنف', 'أي نوع', 'أي نوع'],
        ['الوصول للخاص', 'مباشر', 'عبر واجهة عامة', 'مباشر'],
        ['التحويل الضمني للأيسر', 'لا', 'نعم', 'نعم'],
        ['مثال', '<code>+=</code> <code>[]</code>', '<code>+</code> فوق <code>+=</code>', '<code>&lt;&lt;</code>']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'vec', t: 'رياضيات', h: '<code>2 * v</code> و<code>v * 2</code> معًا.' },
        { ic: 'log', t: 'طباعة', h: '<code>cout &lt;&lt; obj</code> بصيغة موحدة.' },
        { ic: 'sort', t: 'ترتيب', h: '<code>operator&lt;</code> للمقارنة في <code>sort</code>.' },
        { ic: 'money', t: 'عملات', h: '<code>+=</code> عضو و<code>+</code> حر.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class A {
    ostream& operator<<(ostream& os) const;   // ✗ تُستعمل a << cout`, why: 'الطرف الأيسر سيكون الكائن لا <code>cout</code>.', right: String.raw`friend ostream& operator<<(ostream& os, const A& a);   // ✓`, avoid: 'اجعله حرًا.' },
      { t: 'fix', wrong: String.raw`Money operator+(const Money& o) const;   // عضو
// 5 + a  ✗`, why: 'الطرف الأيسر لا يتحول ضمنيًا مع العضو.', right: String.raw`Money operator+(Money a, const Money& b);   // ✓ حر`, avoid: 'اجعل المتماثلة حرة.' },
      { t: 'fix', wrong: String.raw`ostream& operator<<(ostream& os, const A& a) { return os << a.x_; }   // ✗ x_ خاص`, why: 'لا صداقة ولا واجهة عامة.', right: String.raw`friend ostream& operator<<(ostream&, const A&);   // ✓ أو print عامة`, avoid: 'أعطها وصولًا.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['المعاملات التي تعدّل الكائن أعضاء.', 'المتماثلة (<code>+</code> <code>==</code>) دوال حرة.', '<code>&lt;&lt;</code> دالة حرة، وfriend فقط عند الحاجة.', 'ابنِ <code>+</code> على <code>+=</code>.', 'اشتق <code>!=</code> و<code>&gt;</code> من <code>==</code> و<code>&lt;</code>.', 'أعد <code>ostream&amp;</code> لتتسلسل الطباعة.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['المعامل العضو يجعل الكائن طرفه الأيسر.', 'الدوال الحرة تعطي تماثلًا وتحويلًا للطرفين.', '<code>operator&lt;&lt;</code> حر دائمًا.', 'friend فقط حين لا يكفي الوصول العام.', 'نمط <code>+</code> فوق <code>+=</code> يقلل التكرار.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'أنهينا الصداقة. ننتقل الآن إلى <strong>العلاقات بين الكائنات</strong>، ونبدأ بأوسعها: <span class="en">Association</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>Score</code> بـ <code>operator&lt;&lt;</code> صديق يطبع <code>Score: 90</code>.',
      hint: 'الطرف الأيسر ostream.',
      solution: { h: 'الناتج <code>Score: 90</code>.', code: String.raw`#include <iostream>
using namespace std;

class Score {
    int v_;
public:
    explicit Score(int v) : v_(v) {}
    friend ostream& operator<<(ostream& os, const Score& s) { return os << "Score: " << s.v_; }
};

int main() { cout << Score(90) << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'اكتب <code>Meters</code> بـ <code>+=</code> عضو و<code>+</code> حر وجرّب <code>Meters(2) + Meters(3)</code>.',
      hint: 'ابنِ + على +=.',
      solution: { h: 'الناتج <code>5</code>.', code: String.raw`#include <iostream>
using namespace std;

class Meters {
    int m_;
public:
    Meters(int m = 0) : m_(m) {}
    int value() const { return m_; }
    Meters& operator+=(const Meters& o) { m_ += o.m_; return *this; }
};

Meters operator+(Meters a, const Meters& b) { return a += b; }

int main() { cout << (Meters(2) + Meters(3)).value() << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا لا تعمل <code>5 + a</code> مع <code>operator+</code> عضو؟ وما الحل؟',
      hint: 'الطرف الأيسر.',
      solution: { h: 'لأن العضو يتطلب أن يكون الطرف الأيسر كائنًا من الصنف ولا يحدث تحويل ضمني له. الحل: جعل <code>operator+</code> دالة حرة.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'أي معامل لا يمكن أن يكون إلا عضوًا؟',
      options: ['<code>+</code>', '<code>[]</code>', '<code>&lt;&lt;</code>', '<code>==</code>'], answer: 1,
      explain: '<code>=</code> و<code>[]</code> و<code>()</code> و<code>-&gt;</code> أعضاء إلزاميًا.',
      wrong: { 0: 'يمكن أن يكون حرًا.', 2: 'حر.', 3: 'يمكن أن يكون حرًا.' } },
    { type: 'mcq', q: 'لماذا يكون <code>operator&lt;&lt;</code> حرًا؟',
      options: ['الطرف الأيسر ostream ليس صنفنا', 'لأنه أسرع', 'لأنه خاص', 'لأنه ساكن'], answer: 0,
      explain: 'لا يمكننا إضافة عضو إلى ostream.',
      wrong: { 1: 'لا.', 2: 'لا.', 3: 'لا.' } },
    { type: 'tf', q: 'نمط + حر مبني على += عضو لا يحتاج friend.', answer: true,
      explain: 'يستعمل الواجهة العامة.' },
    { type: 'tf', q: 'معامل + العضو يدعم <code>5 + a</code>.', answer: false,
      explain: 'الطرف الأيسر ليس كائنًا.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
class N {
    int v_;
public:
    N(int v = 0) : v_(v) {}
    int v() const { return v_; }
    N& operator+=(const N& o) { v_ += o.v_; return *this; }
};
N operator+(N a, const N& b) { return a += b; }
int main() { cout << (4 + N(6)).v() << endl; }`,
      options: ['4', '6', '10', 'خطأ ترجمة'], answer: 2,
      explain: '<code>4</code> تتحول إلى <code>N</code> فيكون المجموع 10.',
      wrong: { 0: 'يُجمع.', 1: 'يُجمع.', 3: 'المعامل الحر يقبل التحويل.' } },
    { type: 'error', q: 'ما الخطأ هنا؟', code: String.raw`class A {
    int x_ = 1;
};
ostream& operator<<(ostream& os, const A& a) { return os << a.x_; }`,
      options: ['x_ خاص ولا صداقة', 'لأن os', 'لأنها حرة', 'لا خطأ'], answer: 0,
      explain: 'يلزم friend أو دالة عامة.',
      wrong: { 1: 'ليس السبب.', 2: 'مسموح.', 3: 'خطأ ترجمة.' } },
    { type: 'complete', q: 'أكمل ليتمكن المعامل من الوصول إلى الخاص.', code: 'class A {\n    int x_;\n    ______ ostream& operator<<(ostream&, const A&);\n};', accepted: ['friend'],
      explain: '<code>friend</code>.' },
    { type: 'analysis', q: 'أيّ المعاملات الأنسب كعضو؟',
      options: ['<code>+=</code>', '<code>&lt;&lt;</code>', '<code>==</code> المتماثلة', '<code>+</code> المتماثلة'], answer: 0,
      explain: 'يعدّل الكائن نفسه.',
      wrong: { 1: 'حر.', 2: 'الأفضل حر.', 3: 'الأفضل حر.' } },
    { type: 'thinking', q: 'لماذا نشتق <code>!=</code> من <code>==</code>؟',
      options: ['لتقليل التكرار وضمان الاتساق', 'لأنه أسرع', 'لأنه خاص', 'لأنه إلزامي'], answer: 0,
      explain: 'مصدر واحد للحقيقة.',
      wrong: { 1: 'لا.', 2: 'لا.', 3: 'لا.' } }
  ]
};
