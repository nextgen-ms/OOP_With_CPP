/* Module 04 — Lesson 07: Introduction to Abstraction */
window.LESSONS['m4-l7'] = {
  ar: 'مقدمة في التجريد (Introduction to Abstraction)',
  meta: { min: 40, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'عندما تضغط زر «إرسال» في تطبيق الرسائل لا تفكر في الشبكة والبروتوكولات والتشفير. وعندما تستعمل <code>std::vector</code> لا تقرأ كيف يعيد تخصيص الذاكرة. وعندما تقود سيارة لا تحتاج أن تعرف كيف يشتعل الوقود. هذا هو <strong>التجريد</strong> (<span class="en">Abstraction</span>): أن تتعامل مع الشيء من خلال ما يفعله لا من خلال كيف يفعله.' },
      { t: 'p', h: 'إذا كان التغليف عن <em>الحماية</em> فإن التجريد عن <em>التبسيط</em>: اختيار الأجزاء المهمة من المشكلة وإخفاء الباقي. وفي هذا الدرس نضع الأساس: ما هو التجريد، وكيف نقرر ما نُبقيه وما نخفيه، وكيف يظهر في الأصناف التي نكتبها.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['تعريف التجريد بأنه التركيز على «ماذا» وإخفاء «كيف».', 'اختيار مستوى التجريد المناسب لمشكلة ما، بإبقاء الجوهر وإسقاط ما لا يخدم المستعمل.', 'كتابة صنف تُخفي دالته العامة سلسلة خطوات داخلية.', 'التفريق بين النوع المجرد (<span class="en">ADT</span>) وتنفيذه.', 'بناء نموذج مبسط لشيء واقعي (مصعد، سلة) يحتفظ بما يهم فقط.', 'معرفة أن التجريد الجيد يبقى ثابتًا ولو تغيّر التنفيذ.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'ما هو التجريد؟' },
      { t: 'def', term: 'Abstraction', h: 'تمثيل شيء بخصائصه وسلوكياته <strong>الجوهرية</strong> فقط، وتجاهل ما لا يلزم المستعمل. نتيجته واجهة صغيرة تعبّر عن «ماذا» يفعل الشيء.' },
      { t: 'ul', items: ['<strong>الجوهري:</strong> ما يحتاجه المستعمل ليحقق هدفه.', '<strong>العرضي:</strong> التفاصيل التي لا تغيّر ما يراه المستعمل.'] },
      { t: 'h3', h: 'مستويات التجريد' },
      { t: 'p', h: 'كل طبقة في البرنامج تعتمد على طبقة أدنى وتخفيها: واجهة المستخدم تستعمل «الطلب»، والطلب يستعمل «السلة»، والسلة تستعمل «المنتج»، وهكذا حتى تصل إلى الذاكرة والمعالج. لا يحتاج أحد أن يعرف المستويات السفلى كلها.' },
      { t: 'callout', k: 'key', title: 'الفكرة الأساسية', h: 'التجريد الجيد يجعل الاستعمال سهلًا حتى لو كان التنفيذ معقدًا. وبمقدار ما تخفي من تفاصيل تكسب مرونة لتغييرها دون أن تكسر المستعملين.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'عملية واحدة تخفي خطوات كثيرة' },
      { t: 'p', h: 'آلة قهوة تحتاج طحنًا وتسخينًا وصبًّا. المستعمل يريد «قهوة». الدالة العامة <code>brew()</code> تقدم الهدف، والخطوات خاصة:' },
      { t: 'code', level: 'BASIC', title: 'دالة عامة واحدة تخفي ثلاث خطوات', code: String.raw`#include <iostream>
using namespace std;

class CoffeeMachine {
    int beans_ = 3;
    int cups_ = 0;
    void grind()  { --beans_; cout << "grind "; }
    void heat()   { cout << "heat "; }
    void pour()   { ++cups_;  cout << "pour"; }
public:
    bool brew() {
        if (beans_ == 0) { cout << "refill beans" << endl; return false; }
        grind(); heat(); pour();
        cout << endl;
        return true;
    }
    int cups() const { return cups_; }
};

int main() {
    CoffeeMachine m;
    m.brew();
    m.brew();
    cout << "cups: " << m.cups() << endl;
}`,
        output: 'grind heat pour\ngrind heat pour\ncups: 2',
        steps: ['الدوال <code>grind</code> و<code>heat</code> و<code>pour</code> خاصة، لا يعرفها المستعمل.', '<code>brew()</code> هي الواجهة: تنسّق الخطوات وتتحقق أن هناك حبوبًا.', 'كل <code>brew</code> ناجحة تطبع الخطوات الثلاث، ثم <code>cups: 2</code> في النهاية.'],
        why: 'لو غيّرنا الآلة لتطحن وتسخن معًا فلن يتغير <code>main</code>.' },
      { t: 'h3', h: 'النوع المجرد: ماذا يفعل لا كيف' },
      { t: 'p', h: '<strong>النوع المجرد للبيانات</strong> (<span class="en">Abstract Data Type</span>) يعرّف نوعًا بعملياته لا بتخزينه. المكدس (<span class="en">Stack</span>) تعريفه: <code>push</code> يضيف و<code>pop</code> يُخرج آخر ما أُضيف. لا يهم إن كان التخزين مصفوفة أو قائمة:' },
      { t: 'code', level: 'INTERMEDIATE', title: 'مكدس بواجهة مجردة', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

class IntStack {
    vector<int> data_;                       // implementation detail
public:
    void push(int v) { data_.push_back(v); }
    bool pop(int& out) {
        if (data_.empty()) return false;
        out = data_.back();
        data_.pop_back();
        return true;
    }
    bool empty() const { return data_.empty(); }
    int size() const { return static_cast<int>(data_.size()); }
};

int main() {
    IntStack s;
    for (int i = 1; i <= 4; ++i) s.push(i * i);
    int v = 0;
    while (s.pop(v)) cout << v << " ";
    cout << "| " << boolalpha << s.empty() << endl;
}`,
        output: '16 9 4 1 | true',
        steps: ['المستعمل يعرف <code>push</code> و<code>pop</code> و<code>empty</code> و<code>size</code> فقط.', 'التخزين في <code>vector</code> تفصيل يمكن استبداله بمصفوفة أو قائمة.', 'الدفع بـ 1 و4 و9 و16 ثم السحب يعيدها بترتيب عكسي: <code>16 9 4 1</code> وفي النهاية المكدس فارغ.'],
        why: 'العقد هو سلوك LIFO. أي تنفيذ يحققه صالح، فالمستعمل مرتبط بالسلوك لا بالتخزين.' },
      { t: 'h3', h: 'اختيار ما يُبقى: نموذج مبسط' },
      { t: 'p', h: 'كل تجريد نموذج، والنموذج الجيد يحتفظ بما يهم فقط. مصعد في برنامج محاكاة يهمنا فيه الطابق والاتجاه والطلبات؛ لا يهمنا لون الأزرار ولا قطر الكابل. إدخال ما لا يلزم يعقّد الصنف بلا فائدة:' },
      { t: 'code', level: 'ADVANCED', title: 'نموذج مصعد: ما يهم فقط', code: String.raw`#include <iostream>
#include <set>
using namespace std;

class Elevator {
    int floor_ = 0;
    int top_;
    set<int> requests_;                         // abstraction: just the requested floors
public:
    explicit Elevator(int top) : top_(top) {}
    bool request(int f) {
        if (f < 0 || f > top_) return false;
        requests_.insert(f);
        return true;
    }
    void run() {
        for (int f : requests_) {               // visits the floors in ascending order
            floor_ = f;
            cout << "stop " << floor_ << " ";
        }
        requests_.clear();
        cout << endl;
    }
    int floor() const { return floor_; }
};

int main() {
    Elevator e(10);
    e.request(7); e.request(3); e.request(99); e.request(7);
    e.run();
    cout << "at " << e.floor() << endl;
}`,
        output: 'stop 3 stop 7 \nat 7',
        steps: ['النموذج يخزن الطلبات في <code>set</code> فلا تتكرر ولا يهم ترتيب وصولها.', 'الطلب 99 يُرفض لأنه فوق الحد، والطلب المكرر 7 لا يضيف شيئًا.', '<code>run()</code> يمر على الأدوار بترتيب تصاعدي: توقف عند 3 ثم 7، والمصعد يستقر في 7.'],
        why: 'اكتفينا بما يلزم لنتائج المحاكاة. لو أضفنا تفاصيل المحرك والأبواب لانتفت الفائدة.' },
      { t: 'callout', k: 'tip', title: 'اسأل دائمًا', h: '«هل يحتاج مستعمل هذا الصنف أن يعرف هذا؟» إن كانت الإجابة لا فأخفِه. وإن كانت نعم فاجعله واجهة واضحة.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm4a-hiding', title: 'ما فوق الجدار وما تحته', cap: 'المستعمل يرى الأفعال التي تحقق هدفه (فوق)، والتفاصيل التي تنجزها تبقى خلف الجدار.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'p', h: 'أخيرًا، سلة شراء تقدم <code>checkout()</code> واحدة تخفي حساب المجموع والخصم والضريبة:' },
      { t: 'code', level: 'REAL-WORLD', title: 'checkout تخفي ثلاث مراحل حساب', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

class Cart {
    vector<double> prices_;
    static double discount(double sub) { return sub >= 100 ? sub * 0.10 : 0.0; }
    static double tax(double amount)   { return amount * 0.14; }
    double subtotal() const { double s = 0; for (double p : prices_) s += p; return s; }
public:
    void add(double p) { if (p > 0) prices_.push_back(p); }
    double checkout() const {
        double sub = subtotal();
        double afterDiscount = sub - discount(sub);
        return afterDiscount + tax(afterDiscount);
    }
};

int main() {
    Cart c;
    c.add(60); c.add(70); c.add(-5);
    cout << c.checkout() << endl;
}`,
        output: '133.38',
        steps: ['المستعمل يستدعي <code>add</code> و<code>checkout</code> فقط.', 'المجموع الجزئي 130 (السعر السالب رُفض).', 'الخصم 13 لأن المجموع يزيد على 100، فيصير 117.', 'الضريبة 14% من 117 تساوي 16.38، والإجمالي 133.38.'],
        why: 'قواعد الخصم والضريبة تُغيَّر داخل الصنف في أي وقت دون أن يتغير كود الواجهة.',
        notes: ['النسب هنا للتوضيح فقط. في مشروع حقيقي تُقرأ من إعدادات لا تُكتب في الكود.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'التجريد والتغليف: من الجانب العملي', head: ['الجانب', 'التجريد', 'التغليف'], rows: [
        ['الهدف', 'تبسيط: «ماذا» بلا «كيف»', 'حماية: منع الوصول المباشر للحالة'],
        ['السؤال', 'ما الجوهري هنا؟', 'من يحق له تغيير هذا؟'],
        ['مستوى العمل', 'تصميم الواجهة والنموذج', 'آلية اللغة (<code>private</code>)'],
        ['الناتج', 'واجهة صغيرة معبّرة', 'حالة محمية بقواعد'],
        ['العلاقة', 'يعتمد على التغليف ليخفي', 'يخدم التجريد بإتاحة الإخفاء']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'car', t: 'قيادة سيارة', h: 'الدواسة والمقود واجهتك، والاحتراق والتروس مخفية.' },
        { ic: 'network', t: 'طلب شبكة', h: '<code>send()</code> تخفي الاتصال والتشفير وإعادة المحاولة.' },
        { ic: 'file', t: 'قراءة ملف', h: '<code>read()</code> تخفي مخازن الذاكرة وتقسيم الأقراص.' },
        { ic: 'cart', t: 'مشتريات', h: '<code>checkout()</code> تخفي الخصم والضريبة والعملة.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Cart {
public:
    double subtotal();
    double discount(double);
    double tax(double);
    double finalTotal(double, double, double);   // ✗ كل الخطوات عامة
};`, why: 'المستعمل مضطر لتنسيق الخطوات بنفسه وبالترتيب الصحيح، وكل خطوة التزام للصنف.', right: String.raw`class Cart {
    double subtotal() const;
    static double discount(double);
    static double tax(double);
public:
    double checkout() const;    // ✓ عملية واحدة
};`, avoid: 'اكشف الأهداف لا الخطوات.' },
      { t: 'fix', wrong: String.raw`class Stack {
public:
    int* data;                 // ✗ التخزين في الواجهة
    int top;
};`, why: 'المستعمل سيعتمد على المصفوفة والمؤشر، فلن تستطيع تغيير التنفيذ.', right: String.raw`class Stack {
    vector<int> data_;
public:
    void push(int); bool pop(int&);
};`, avoid: 'الواجهة تعبّر عن العمليات، لا عن الحقول.' },
      { t: 'fix', wrong: String.raw`class Elevator {
    string buttonColor_;
    double cableDiameter_;     // ✗ تفاصيل لا تخدم المحاكاة
    int floor_;
};`, why: 'إدخال ما لا يلزم يعقّد الصنف ويُدخل أخطاء لا فائدة منها.', right: String.raw`class Elevator {
    int floor_;
    set<int> requests_;
};`, avoid: 'اسأل: هل تؤثر هذه الخاصية في سلوك مهم للمستعمل؟' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['ابدأ بسؤال: ما الذي يريد المستعمل أن يفعله؟ ثم صمم عمليات بهذه الأسماء.', 'أخفِ الخطوات الوسيطة واجعل الدالة العامة تنجز الهدف كاملًا.', 'اجعل الواجهة صغيرة: كل ما تضيفه التزام.', 'سمِّ الدوال باسم الغاية (<code>checkout</code>) لا باسم الآلية (<code>computeSubtotalThenTax</code>).', 'انمذج ما يهم فقط، وأسقط التفاصيل الأخرى.', 'جرّب تغيير التنفيذ: إن كسر كود المستعمل فالتجريد ضعيف.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['التجريد: التركيز على الجوهري (ماذا) وإخفاء العرضي (كيف).', 'يظهر في الأصناف كواجهة قليلة العمليات بأسماء تعبر عن الغاية.', 'النوع المجرد للبيانات يُعرَّف بعملياته لا بتخزينه.', 'كل تجريد نموذج: يُبقي ما يهم ويُسقط الباقي.', 'التجريد الجيد يبقى ثابتًا بينما التنفيذ يتغير.', 'يعتمد التجريد على التغليف في آلية الإخفاء.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'كثيرًا ما يُخلط بين التجريد والتغليف. في الدرس القادم، <span class="en">Abstraction vs Encapsulation</span>، نضعهما جنبًا إلى جنب بأمثلة تبين أين يتقاطعان وأين يفترقان، حتى لا تخلط بينهما في المقابلات أو في التصميم.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>class Kettle</code> بدالة عامة <code>boil()</code> تستدعي دالتين خاصتين <code>fill()</code> و<code>heat()</code> وتطبع <code>ready</code>. استدعِ <code>boil()</code> مرتين وارجع عدد مرات الغلي <code>count()</code>.',
      hint: 'الدوال المساعدة في القسم الخاص.',
      solution: { h: 'الناتج: <code>fill heat ready</code> مرتين ثم <code>2</code>.', code: String.raw`#include <iostream>
using namespace std;

class Kettle {
    int boils_ = 0;
    void fill() { cout << "fill "; }
    void heat() { cout << "heat "; }
public:
    void boil() { fill(); heat(); ++boils_; cout << "ready" << endl; }
    int count() const { return boils_; }
};

int main() {
    Kettle k;
    k.boil();
    k.boil();
    cout << k.count() << endl;
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'أضف إلى <code>IntStack</code> دالة <code>peek(int&amp;)</code> تعيد آخر عنصر دون إخراجه. ادفع 5 و8 ثم اقرأ بـ <code>peek</code> واطبع الحجم.',
      hint: 'استعمل <code>back()</code> دون <code>pop_back()</code>.',
      solution: { h: 'الناتج <code>8 2</code>.', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

class IntStack {
    vector<int> d_;
public:
    void push(int v) { d_.push_back(v); }
    bool peek(int& out) const {
        if (d_.empty()) return false;
        out = d_.back();
        return true;
    }
    int size() const { return static_cast<int>(d_.size()); }
};

int main() {
    IntStack s;
    s.push(5); s.push(8);
    int v = 0;
    s.peek(v);
    cout << v << " " << s.size() << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'اشرح كيف يمكن تغيير تنفيذ <code>IntStack</code> من <code>vector</code> إلى مصفوفة ثابتة دون تعديل كود المستعمل، وما الذي يجب أن تحافظ عليه الواجهة.',
      hint: 'ما الذي يعتمد عليه المستعمل: العمليات أم نوع التخزين؟',
      solution: { h: 'يعتمد المستعمل على سلوك العمليات (LIFO، قيمة الإرجاع عند الفراغ). إذن يمكن استبدال التخزين بأي تنفيذ يحافظ على هذا السلوك وعلى توقيعات الدوال العامة.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الذي يركز عليه التجريد؟',
      options: ['كيف تُخزَّن البيانات', 'ماذا يفعل الشيء مع إخفاء كيف يفعله', 'سرعة المعالج', 'عدد الأسطر'], answer: 1,
      explain: 'التجريد يعرض الجوهري ويخفي التفاصيل.',
      wrong: { 0: 'هذا تنفيذ.', 2: 'لا علاقة.', 3: 'لا علاقة.' } },
    { type: 'mcq', q: 'أي دالة تمثل تجريدًا أفضل لعملية الدفع؟',
      options: ['<code>computeSubtotal()</code>', '<code>checkout()</code>', '<code>step1()</code>', '<code>applyTax14Percent()</code>'], answer: 1,
      explain: 'اسم الغاية أفضل من اسم الآلية.',
      wrong: { 0: 'خطوة وسيطة.', 2: 'اسم غير معبر.', 3: 'يكشف قاعدة داخلية.' } },
    { type: 'tf', q: 'يمكن تغيير تنفيذ النوع المجرد دون تغيير كود المستعمل ما دام السلوك ثابتًا.', answer: true,
      explain: 'هذا من فوائد التجريد.' },
    { type: 'tf', q: 'التجريد يعني إضافة كل التفاصيل الممكنة إلى الصنف.', answer: false,
      explain: 'هو اختيار الجوهري وإسقاط الباقي.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
#include <vector>
using namespace std;
class S {
    vector<int> d_;
public:
    void push(int v) { d_.push_back(v); }
    bool pop(int& o) { if (d_.empty()) return false; o = d_.back(); d_.pop_back(); return true; }
};
int main() {
    S s;
    s.push(1); s.push(2); s.push(3);
    int v = 0;
    s.pop(v); s.pop(v);
    cout << v << endl;
}`,
      options: ['1', '2', '3', '0'], answer: 1,
      explain: 'أول <code>pop</code> تخرج 3، والثانية تخرج 2، فتبقى <code>v = 2</code>.',
      wrong: { 0: '1 لم تُخرج بعد.', 2: '3 خرجت في الأولى فقط.', 3: 'القيمة تغيّرت.' } },
    { type: 'error', q: 'لماذا لا يُترجم هذا الاستدعاء؟', code: String.raw`class M {
    void grind() {}
public:
    void brew() { grind(); }
};
int main() {
    M m;
    m.grind();
}`,
      options: ['لأن <code>brew</code> عامة', 'لأن <code>grind</code> خاصة وهي تفصيل مخفي', 'لأن M بلا حقول', 'لأن <code>main</code> ثابتة'], answer: 1,
      explain: 'الدوال الداخلية خاصة فلا تُستدعى من الخارج.',
      wrong: { 0: 'هذا صحيح.', 2: 'لا علاقة.', 3: 'لا علاقة.' } },
    { type: 'complete', q: 'أكمل المحدد ليكون <code>grind</code> تفصيلًا مخفيًا.', code: 'class M {\n________:\n    void grind();\npublic:\n    void brew();\n};', accepted: ['private'],
      explain: '<code>private</code> يخفي الدالة عن الخارج.' },
    { type: 'analysis', q: 'أي خاصية يمكن إسقاطها بأمان في نموذج مصعد للمحاكاة؟',
      options: ['الطابق الحالي', 'الطلبات', 'لون الأزرار', 'أعلى طابق'], answer: 2,
      explain: 'اللون لا يؤثر في سلوك المحاكاة.',
      wrong: { 0: 'مهم.', 1: 'مهم.', 3: 'مهم.' } },
    { type: 'thinking', q: 'ما الدليل على تجريد جيد؟',
      options: ['يتغير كود المستعمل كلما غيرنا التنفيذ', 'لا يتغير كود المستعمل رغم تغيير التنفيذ', 'يزيد عدد الدوال العامة', 'يستعمل المستعمل أعضاء خاصة'], answer: 1,
      explain: 'ثبات الواجهة مع تغير التنفيذ علامة التجريد الجيد.',
      wrong: { 0: 'هذا تجريد ضعيف.', 2: 'يزيد التعقيد.', 3: 'غير ممكن.' } }
  ]
};
