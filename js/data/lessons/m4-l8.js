/* Module 04 — Lesson 08: Abstraction vs Encapsulation */
window.LESSONS['m4-l8'] = {
  ar: 'التجريد مقابل التغليف (Abstraction vs Encapsulation)',
  meta: { min: 40, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: '«ما الفرق بين التجريد والتغليف؟» سؤال يتكرر في كل مقابلة عمل، وتتكرر الإجابات المتشابهة المتداخلة: «كلاهما إخفاء». الواقع أن بينهما علاقة وثيقة وفرقًا حقيقيًا، وفهمه يغيّر طريقة تصميمك للأصناف.' },
      { t: 'p', h: 'ببساطة: التجريد قرار تصميم عن <em>ما تعرضه</em>، والتغليف آلية تنفيذية عن <em>ما تحميه</em>. قد يوجد أحدهما بلا الآخر، ولذلك نراهما مفصولين في هذا الدرس بأمثلة قابلة للتشغيل.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['التفريق بين التجريد (تصميم الواجهة) والتغليف (حماية الحالة).', 'تمييز صنف مغلَّف لكنه بتجريد ضعيف (getters وsetters لكل شيء).', 'تمييز واجهة مجردة جيدة يغلفها تنفيذ يمكن تغييره.', 'إجابة سؤال المقابلة بمثال لا بتعريف محفوظ.', 'معرفة كيف يخدم كل منهما الآخر.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'كلمتان، سؤالان' },
      { t: 'table', cap: 'كيف نميّز بينهما؟', head: ['', 'Abstraction', 'Encapsulation'], rows: [
        ['السؤال الذي يجيب', 'ماذا يحتاج المستعمل أن يرى؟', 'من يحق له أن يغيّر الحالة؟'],
        ['يعمل على مستوى', 'التصميم (الواجهة والنموذج)', 'التنفيذ (المحددات وإخفاء الحالة)'],
        ['الأداة', 'واجهة عامة بعمليات ذات معنى', '<code>private</code> وتحكم في الوصول'],
        ['يمنع', 'التعقيد على المستعمل', 'التعديل غير المنضبط للحالة'],
        ['مثال', '<code>brew()</code> تخفي خطوات', '<code>balance_</code> لا تُعدَّل إلا عبر الدوال']
      ] },
      { t: 'callout', k: 'key', title: 'الصيغة المختصرة', h: '<strong>التجريد يقرر ما يظهر. والتغليف يضمن ألا يظهر إلا ذلك.</strong> الأول يصمم الواجهة والثاني يبني الجدار حولها.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'حالة 1: تغليف بلا تجريد جيد' },
      { t: 'p', h: 'الأعضاء خاصة، لكن الواجهة تعرض كل حقل عبر getter وsetter. المستعمل يحسب بنفسه، والصنف مجرد صندوق:' },
      { t: 'code', level: 'BASIC', title: 'مغلَّف شكلًا لكن الواجهة تكشف الحقول', code: String.raw`#include <iostream>
using namespace std;

class CounterA {
    int n_ = 0;
public:
    int getN() const { return n_; }
    void setN(int v) { n_ = v; }
};

int main() {
    CounterA c;
    c.setN(c.getN() + 1);          // caller implements "increment"
    c.setN(c.getN() + 1);
    c.setN(c.getN() + 1);
    cout << c.getN() << endl;
}`,
        output: '3',
        steps: ['<code>n_</code> خاص فالتغليف قائم شكلًا.', 'لكن الواجهة هي «اقرأ الرقم واكتب الرقم»، وليست «زِد العدّاد».', 'المستعمل ينفذ منطق الزيادة بنفسه في كل مكان.', 'الناتج 3، لكن القاعدة موزعة على المستعمل.'],
        why: 'التغليف وحده لا يكفي: يلزم تصميم واجهة تعبر عن المعنى.' },
      { t: 'h3', h: 'حالة 2: تجريد جيد فوق تغليف' },
      { t: 'code', level: 'INTERMEDIATE', title: 'واجهة تعبّر عن العمليات', code: String.raw`#include <iostream>
using namespace std;

class CounterB {
    int n_ = 0;
public:
    void increment() { ++n_; }
    void reset() { n_ = 0; }
    int value() const { return n_; }
};

int main() {
    CounterB c;
    c.increment();
    c.increment();
    c.increment();
    cout << c.value() << endl;
}`,
        output: '3',
        steps: ['الواجهة الآن: <code>increment</code> و<code>reset</code> و<code>value</code>: كلها أفعال بمعنى.', 'المستعمل لا يعرف أن العدّاد عدد صحيح.', 'الناتج 3 بدون أن يكتب المستعمل منطق الزيادة.'],
        why: 'لو أردنا لاحقًا حدًا أقصى أو تسجيل كل زيادة أضفناه داخل <code>increment</code> وحدها.' },
      { t: 'h3', h: 'حالة 3: واجهة واحدة وتغليفان مختلفان' },
      { t: 'p', h: 'الواجهة (التجريد) ثابتة: <code>setCelsius</code> و<code>fahrenheit</code>. التغليف يخبئ طريقتين مختلفتين للتخزين، وكود المستعمل واحد في الحالتين:' },
      { t: 'code', level: 'ADVANCED', title: 'نفس الواجهة، تخزين بالمئوي', code: String.raw`#include <iostream>
using namespace std;

class Temp {
    double c_ = 0;                                     // hidden: stored in Celsius
public:
    void setCelsius(double c) { c_ = c; }
    double fahrenheit() const { return c_ * 9 / 5 + 32; }
};

int main() {
    Temp t;
    t.setCelsius(100);
    cout << t.fahrenheit() << endl;
}`,
        output: '212',
        steps: ['التخزين بالمئوي في <code>c_</code>.', '<code>fahrenheit()</code> تحسب عند الطلب: 100 مئوية = 212 فهرنهايت.'],
        why: 'هذه النسخة الأولى.' },
      { t: 'code', level: 'ADVANCED', title: 'نفس الواجهة، تخزين بالفهرنهايت', code: String.raw`#include <iostream>
using namespace std;

class Temp {
    double f_ = 32;                                    // hidden: stored in Fahrenheit
public:
    void setCelsius(double c) { f_ = c * 9 / 5 + 32; }
    double fahrenheit() const { return f_; }
};

int main() {
    Temp t;
    t.setCelsius(100);
    cout << t.fahrenheit() << endl;
}`,
        output: '212',
        steps: ['التخزين الآن بالفهرنهايت.', 'الواجهة نفسها، و<code>main</code> لم يتغير، والناتج نفسه 212.'],
        why: 'التجريد (الواجهة) هو العقد. والتغليف هو ما أتاح تغيير الداخل دون كسره.' },
      { t: 'callout', k: 'tip', title: 'قاعدة سريعة', h: 'لو كان التنفيذ يتغير والواجهة لا تتغير فالتجريد والتغليف يؤديان عملهما. إن اضطررت لتعديل المستعمل عند تغيير التنفيذ فإما أن التجريد ضعيف وإما أن التغليف مخروق.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm4a-hiding', title: 'الواجهة (التجريد) والجدار (التغليف)', cap: 'الواجهة العامة هي ما قرره التجريد. وخلف الجدار تعيش الحالة التي يحميها التغليف.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'p', h: 'نموذج واقعي: بوابة دفع تقدم عملية واحدة <code>pay</code> (التجريد)، وتحمي داخليًا حد المبلغ اليومي وعدّاد الإيصالات (التغليف):' },
      { t: 'code', level: 'REAL-WORLD', title: 'دفع بحد يومي', code: String.raw`#include <iostream>
using namespace std;

class PayGate {
    double limit_;
    double spent_ = 0;
    int receipts_ = 0;
public:
    explicit PayGate(double dailyLimit) : limit_(dailyLimit) {}

    int pay(double amount) {                    // returns receipt number, or 0 on refusal
        if (amount <= 0 || spent_ + amount > limit_) return 0;
        spent_ += amount;
        return ++receipts_;
    }
    double remaining() const { return limit_ - spent_; }
};

int main() {
    PayGate g(500);
    cout << g.pay(200) << " " << g.pay(250) << " " << g.pay(100) << " " << g.pay(50) << endl;
    cout << g.remaining() << endl;
}`,
        output: '1 2 0 3\n0',
        steps: ['الواجهة عملية واحدة: <code>pay</code> تُرجع رقم الإيصال أو 0 عند الرفض.', 'الحد اليومي والمصروف وعدّاد الإيصالات حالة خاصة تتغير فقط داخل الصنف.', 'المدفوعات: 200 (إيصال 1)، 250 (إيصال 2)، 100 تُرفض لأنها تتجاوز الحد، 50 تُقبل (إيصال 3).', 'المتبقي 0.'],
        why: 'المستعمل لا يعرف كيف يُحسب الحد ولا يستطيع تعديله: تجريد وتغليف معًا.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'الأربع حالات الممكنة', head: ['', 'تغليف جيد', 'تغليف ضعيف'], rows: [
        ['<strong>تجريد جيد</strong>', 'الهدف: واجهة معبّرة وحالة محمية', 'واجهة جيدة لكن المستعمل قد يكسر الحالة (حقل عام)'],
        ['<strong>تجريد ضعيف</strong>', 'حالة محمية لكن الواجهة getters وsetters فقط', 'فوضى: كل شيء مكشوف بلا معنى']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'bank', t: 'بنك', h: 'التجريد: <code>transfer</code>. والتغليف: الرصيد لا يتغير إلا من داخل الصنف.' },
        { ic: 'car', t: 'سيارة', h: 'التجريد: دواسة ومقود. والتغليف: المحرك داخل غطاء مغلق.' },
        { ic: 'network', t: 'شبكة', h: 'التجريد: <code>send</code>. والتغليف: أن حالة الاتصال لا تُعدّل خارجيًا.' },
        { ic: 'user', t: 'مستخدم', h: 'التجريد: <code>login</code>. والتغليف: كلمة المرور المشفّرة خاصة.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`// «التجريد هو إخفاء البيانات»  ✗
// «التغليف هو إخفاء التنفيذ»   ✗ (خلط شائع)`, why: 'الخلط شائع لأن كليهما ينتهي بإخفاء شيء، لكنهما يجيبان عن سؤالين مختلفين.', right: String.raw`// التجريد: قرار عمّا نعرضه (الواجهة)  ✓
// التغليف: آلية تحمي الحالة من الخارج  ✓`, avoid: 'حين تسأل نفسك: «أي سؤال أجيب عنه الآن؟» ستعرف أيهما تفعل.' },
      { t: 'fix', wrong: String.raw`class A {
    int x_;
public:
    int getX() const;  void setX(int);
    int getY() const;  void setY(int);
};   // ✗ مغلَّف شكلًا بلا تجريد`, why: 'الواجهة تعكس الحقول لا السلوك، فكل منطق العمل يتسرب إلى المستعمل.', right: String.raw`class A {
    int x_, y_;
public:
    void moveBy(int dx, int dy);   // ✓ عملية ذات معنى
    int distanceFromOrigin() const;
};`, avoid: 'صمم من الأفعال لا من الحقول.' },
      { t: 'fix', wrong: String.raw`class Stack {
public:
    int top;            // ✗ واجهة مجردة لكن بلا تغليف
    void push(int);
};`, why: 'للواجهة أفعال جيدة، لكن الحقل العام يسمح بتجاوزها.', right: String.raw`class Stack {
    int top_ = -1;
public:
    void push(int);
};`, avoid: 'أي واجهة جيدة تحتاج جدارًا حولها.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['صمم الواجهة أولًا (التجريد)، ثم اختر التنفيذ وأخفِه (التغليف).', 'سمِّ الدوال بالأفعال التي يفهمها المستعمل لا بأسماء الحقول.', 'اختبر تصميمك: غيّر التنفيذ ولاحظ إن تغيّر كود المستعمل.', 'حين تُسأل عن الفرق في مقابلة، اشرحه بمثال صغير من الأمثلة أعلاه.', 'لا تعدّ <code>private</code> وحده تصميمًا: قد يكون الصنف مغلَّفًا وسيئ التجريد.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['التجريد: ما نعرضه. والتغليف: ما نحميه.', 'قد يوجد التغليف بلا تجريد جيد (getters/setters لكل شيء) والعكس.', 'التجريد الجيد فوق التغليف الجيد يسمح بتغيير التنفيذ دون كسر المستعملين.', 'المقاييس العملية: ثبات الواجهة، وعدم وجود طريقة لكسر الحالة.', 'الخلط بينهما شائع، والحل الأمثل بالأسئلة: «ماذا أعرض؟» و«من يغيّر؟»'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الآن نطبق التجريد على أنظمة أكبر. في الدرس القادم، <span class="en">Abstracting Complex Systems</span>، نتعلم كيف نقسّم نظامًا معقدًا إلى طبقات، كل منها يقدم تجريدًا بسيطًا للطبقة التي فوقه.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'حوّل <code>CounterA</code> (بـ <code>getN</code>/<code>setN</code>) إلى صنف بعمليات <code>increment</code> و<code>decrement</code> و<code>value</code>، حيث لا ينزل العدّاد عن الصفر. استدعِ decrement مرتين ثم increment مرة وارجع القيمة.',
      hint: 'الدالة <code>decrement</code> ترفض عند الصفر.',
      solution: { h: 'الناتج <code>1</code>.', code: String.raw`#include <iostream>
using namespace std;

class Counter {
    int n_ = 0;
public:
    void increment() { ++n_; }
    void decrement() { if (n_ > 0) --n_; }
    int value() const { return n_; }
};

int main() {
    Counter c;
    c.decrement(); c.decrement();
    c.increment();
    cout << c.value() << endl;
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'في <code>PayGate</code> أضف <code>refund(int receipt)</code> مبسطة تعيد المبلغ الأخير إن كان الإيصال هو الأخير. (خزّن آخر مبلغ في عضو خاص). اختبر ذلك.',
      hint: 'يحتاج الصنف عضوين جديدين: <code>lastAmount_</code> و<code>lastReceipt_</code>.',
      solution: { h: 'الناتج <code>1 true 500</code>.', code: String.raw`#include <iostream>
using namespace std;

class PayGate {
    double limit_, spent_ = 0, last_ = 0;
    int receipts_ = 0;
public:
    explicit PayGate(double l) : limit_(l) {}
    int pay(double a) {
        if (a <= 0 || spent_ + a > limit_) return 0;
        spent_ += a; last_ = a;
        return ++receipts_;
    }
    bool refund(int r) {
        if (r != receipts_ || last_ == 0) return false;
        spent_ -= last_; last_ = 0;
        return true;
    }
    double remaining() const { return limit_ - spent_; }
};

int main() {
    PayGate g(500);
    int r = g.pay(200);
    bool ok = g.refund(r);
    cout << r << " " << boolalpha << ok << " " << g.remaining() << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'اشرح في فقرتين لماذا تُعد الصنف <code>class A { int x_; public: int getX() const; void setX(int); };</code> مغلَّفًا شكلًا لكنه ضعيف التجريد، وكيف تحسنه.',
      hint: 'ما العملية التي يريدها المستعمل فعلًا بالقيمة <code>x</code>؟',
      solution: { h: 'الأعضاء خاصة لكن الواجهة تعكس الحقل نفسه، فالمستعمل يقرأ ويكتب ويطبق المنطق بنفسه. التحسين بإضافة عمليات تعبر عن غرض <code>x</code> (مثل <code>increaseBy</code> أو <code>reset</code>) وتفرض قواعده داخل الصنف.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'أي جملة أدق؟',
      options: ['التجريد والتغليف اسمان للشيء نفسه', 'التجريد قرار عمّا نعرضه، والتغليف حماية للحالة', 'التغليف يخص الوراثة فقط', 'التجريد يخص الذاكرة فقط'], answer: 1,
      explain: 'الأول تصميم واجهة والثاني حماية حالة.',
      wrong: { 0: 'يختلفان.', 2: 'لا علاقة.', 3: 'لا علاقة.' } },
    { type: 'mcq', q: 'صنف يملك <code>getX/setX</code> لكل حقل ولا شيء غيرها. ما وصفه؟',
      options: ['تجريد ممتاز', 'تغليف شكلي بتجريد ضعيف', 'لا تغليف ولا تجريد', 'وراثة'], answer: 1,
      explain: 'الحقول خاصة لكن الواجهة لا تعبّر عن عمليات.',
      wrong: { 0: 'ليست معبرة.', 2: 'الحقول خاصة.', 3: 'غير ذلك.' } },
    { type: 'tf', q: 'يمكن أن يوجد تغليف بلا تجريد جيد.', answer: true,
      explain: 'مثل حقول خاصة بـ getters وsetters تكشفها كلها.' },
    { type: 'tf', q: 'التجريد يعتمد على <code>private</code> مباشرة كأداة وحيدة.', answer: false,
      explain: 'التجريد قرار تصميم عن الواجهة، و<code>private</code> أداة التغليف.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
class G {
    double limit_, spent_ = 0;
public:
    explicit G(double l) : limit_(l) {}
    bool pay(double a) { if (a <= 0 || spent_ + a > limit_) return false; spent_ += a; return true; }
    double left() const { return limit_ - spent_; }
};
int main() {
    G g(100);
    g.pay(60); g.pay(50); g.pay(40);
    cout << g.left() << endl;
}`,
      options: ['0', '40', '-10', '10'], answer: 0,
      explain: '60 تُقبل، 50 تُرفض (تتجاوز 100)، 40 تُقبل فيصير المصروف 100 والمتبقي 0.',
      wrong: { 1: 'الدفعة 40 قُبلت.', 2: 'لا يتجاوز الحد.', 3: 'القيمة 0 لا 10.' } },
    { type: 'error', q: 'ما المشكلة في تصميم هذا الصنف؟', code: String.raw`class Stack {
public:
    int top;
    void push(int v);
};`,
      options: ['<code>push</code> عامة', '<code>top</code> عام فيمكن تجاوز الواجهة وكسر الحالة (تغليف ناقص)', 'اسم الصنف', 'لا constructor'], answer: 1,
      explain: 'الحقل العام يلغي الحماية.',
      wrong: { 0: 'هذا مقبول.', 2: 'سليم.', 3: 'ليست المشكلة.' } },
    { type: 'complete', q: 'أكمل المحدد ليُغلَّف <code>top_</code>.', code: 'class Stack {\n________:\n    int top_ = -1;\npublic:\n    void push(int v);\n};', accepted: ['private'],
      explain: '<code>private</code> يبني الجدار حول الحالة.' },
    { type: 'analysis', q: 'أي تغيير يدل على نجاح التجريد والتغليف معًا؟',
      options: ['تغيّر <code>main</code> عند تغيير التخزين', 'بقاء <code>main</code> كما هو عند تغيير التخزين الداخلي', 'زيادة عدد الدوال العامة', 'جعل الحقول عامة'], answer: 1,
      explain: 'ثبات المستعمل مع تغيّر الداخل علامة النجاح.',
      wrong: { 0: 'علامة فشل.', 2: 'لا تدل.', 3: 'يهدم الحماية.' } },
    { type: 'thinking', q: 'سؤال المقابلة: ما الفرق بين التجريد والتغليف؟ أي إجابة أفضل؟',
      options: ['«هما نفس الشيء»', '«التجريد يقرر ما نعرضه، والتغليف يحمي الحالة المخفية»', '«التغليف أسرع»', '«التجريد للـ struct فقط»'], answer: 1,
      explain: 'الإجابة تشرح الفرق وعلاقة كل منهما.',
      wrong: { 0: 'غير صحيح.', 2: 'لا علاقة.', 3: 'غير صحيح.' } }
  ]
};
