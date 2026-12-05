/* Module 01 — Lesson 09: Understanding Objects and Classes */
window.LESSONS['m1-l9'] = {
  ar: 'فهم الكائنات والـ Classes في التطبيق العملي',
  meta: { min: 30, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'عرفنا الفرق بين <span class="en">Class</span> و<span class="en">Object</span> في الدروس السابقة. هذا الدرس ينقلك من التعريف إلى <strong>التعامل الفعلي</strong> مع الكائنات: كيف نخزنها في حاويات، كيف نمررها للدوال دون نسخ مكلف، كيف نرجعها من الدوال، ومتى يولد الكائن ومتى يموت.' },
      { t: 'p', h: 'هذه الأسئلة ليست تفاصيل ثانوية؛ فالأخطاء الأكثر شيوعًا عند المبتدئين في <span class="en">C++</span> تأتي من سوء فهم نسخ الكائنات وعمرها.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'تخزين كائنات في <code>vector</code> والمرور عليها بأمان.',
        'الاختيار بين تمرير الكائن <span class="en">by value</span> أو <code>const&amp;</code> أو <code>&amp;</code>.',
        'إرجاع كائن من دالة وفهم أنه قيمة جديدة مستقلة.',
        'تتبع دورة حياة الكائن: إنشاء، استخدام، هدم، بحسب النطاق (<span class="en">scope</span>).',
        'ملاحظة متى تحدث النسخ ومتى يمكن تجنبها.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'الكائنات تُعامَل كقيم' },
      { t: 'p', h: 'في <span class="en">C++</span> الكائن العادي هو <strong>قيمة (value)</strong> مثل <code>int</code>: عند النسخ ينتج كائن جديد مستقل بنسخة من البيانات. هذا يختلف عن لغات يكون فيها المتغير مجرد «مرجع» لكائن مشترك.' },
      { t: 'h3', h: 'ثلاث طرق لتمرير كائن لدالة' },
      { t: 'table', head: ['الطريقة', 'ماذا يحدث؟', 'متى نستخدمها؟'], rows: [
        ['<code>void f(Student s)</code> — by value', 'تُنسخ كل بيانات الكائن', 'نحتاج نسخة نعدّلها دون التأثير على الأصل، أو الكائن صغير جدًا'],
        ['<code>void f(const Student&amp; s)</code>', 'لا نسخ، والقراءة فقط', 'الافتراضي للكائنات حين لا نعدّلها'],
        ['<code>void f(Student&amp; s)</code>', 'لا نسخ، ويمكن التعديل', 'نريد أن تعدّل الدالة الكائن الأصلي']
      ]},
      { t: 'h3', h: 'دورة الحياة' },
      { t: 'def', term: 'Object Lifetime', h: 'يبدأ عمر الكائن عند اكتمال إنشائه (constructor)، وينتهي عند هدمه (destructor). الكائن المحلي يُهدم عند الخروج من النطاق الذي عُرِّف فيه، بترتيب عكسي لترتيب الإنشاء.' },
      { t: 'callout', k: 'info', title: 'تمهيد', h: 'سنفصّل الـ constructors والـ destructors في الوحدة الثالثة. هنا نكتفي بملاحظة <em>متى</em> تُستدعى.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'الكائنات داخل vector' },
      { t: 'p', h: '<code>vector&lt;Student&gt;</code> يخزن الكائنات نفسها متجاورة في الذاكرة (لا مؤشرات). لذلك <code>push_back</code> ينسخ (أو ينقل) الكائن إلى داخل الحاوية، و<code>emplace_back</code> ينشئه في مكانه مباشرة من وسائط الـ constructor.' },
      { t: 'h3', h: 'لماذا نفضل <code>const auto&amp;</code> في الحلقات؟' },
      { t: 'p', h: 'الحلقة <code>for (auto s : v)</code> تنسخ كل عنصر في كل دورة. أما <code>for (const auto&amp; s : v)</code> فتقرأ العنصر نفسه دون نسخ، وتمنع التعديل غير المقصود.' },
      { t: 'h3', h: 'إرجاع الكائنات' },
      { t: 'p', h: 'الدالة التي ترجع كائنًا <em>by value</em> تعيد قيمة جديدة. وفي C++ الحديثة غالبًا لا يحدث نسخ فعلي بفضل تحسينات المترجم (<span class="en">copy elision</span>) أو النقل (<span class="en">move</span>)، فلا تخف من إرجاع الكائنات بالقيمة.' },
      { t: 'callout', k: 'warn', title: 'لا ترجع مرجعًا إلى متغير محلي', h: 'الكائن المحلي يُهدم عند انتهاء الدالة، فإرجاع مرجع أو مؤشر إليه ينتج <span class="en">dangling reference</span> وسلوكًا غير معرّف.' },
      { t: 'h3', h: 'الربط بالدروس السابقة' },
      { t: 'p', h: 'تذكّر من درس الذاكرة أن لكل كائن نسخته من البيانات. هذا بالضبط ما يجعل النسخ <em>ينتج كائنًا مستقلًا</em>، وما يجعل تمرير كائن كبير بالقيمة مكلفًا.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm1c-lifecycle', title: 'دورة حياة الكائن', cap: 'من الإنشاء إلى الهدم، ومتى يُستدعى كل من الـ constructor والـ destructor.' },
      { t: 'diagram', id: 'object-memory', title: 'أين تعيش البيانات والدوال؟', cap: 'لكل كائن بياناته الخاصة، ودوال الـ class مشتركة.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'كائنات داخل vector', code: String.raw`#include <iostream>
#include <string>
#include <utility>
#include <vector>
using namespace std;

class Student {
    string name;
    double gpa;
public:
    Student(string n, double g) : name(std::move(n)), gpa(g) {}
    const string& getName() const { return name; }
    double getGpa() const { return gpa; }
};

int main() {
    vector<Student> v;
    v.emplace_back("Sara", 3.8);          // إنشاء في مكانه
    v.emplace_back("Omar", 3.2);
    v.push_back(Student("Lina", 3.9));    // إنشاء مؤقت ثم نقله

    double sum = 0;
    for (const auto& s : v) sum += s.getGpa();   // قراءة دون نسخ
    cout << v.size() << " " << sum / v.size() << endl;
}`,
        output: '3 3.63333',
        steps: ['<code>emplace_back("Sara", 3.8)</code> يمرر الوسائط للـ constructor وينشئ الكائن داخل الـ vector مباشرة.', '<code>push_back(Student(...))</code> ينشئ كائنًا مؤقتًا ثم ينقله إلى الحاوية.', 'الحلقة بـ <code>const auto&amp;</code> لا تنسخ الطلاب.', 'المتوسط = (3.8 + 3.2 + 3.9) / 3 ≈ 3.63333.'],
        why: 'الـ vector يملك الكائنات، وعند تدميره تُهدم الكائنات داخله تلقائيًا.',
        notes: ['<code>getName()</code> ترجع <code>const string&amp;</code> لتجنب نسخ الاسم، وهي آمنة لأن الاسم عضو يعيش مع الكائن.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'تتبع النسخ: by value مقابل const&', code: String.raw`#include <iostream>
using namespace std;

class Tracer {
public:
    Tracer()                { cout << "ctor\n"; }
    Tracer(const Tracer&)   { cout << "copy\n"; }
    ~Tracer()               { cout << "dtor\n"; }
};

void byValue(Tracer t)       { cout << "in byValue\n"; }
void byRef(const Tracer& t)  { cout << "in byRef\n"; }

int main() {
    Tracer t;
    byValue(t);
    byRef(t);
    cout << "end\n";
}`,
        output: 'ctor\ncopy\nin byValue\ndtor\nin byRef\nend\ndtor',
        steps: ['<code>Tracer t;</code> يستدعي الـ constructor العادي (<code>ctor</code>).', '<code>byValue(t)</code> ينشئ نسخة جديدة للمعامل (<code>copy</code>)، ثم تُهدم هذه النسخة عند عودة الدالة (<code>dtor</code>).', '<code>byRef(t)</code> لا ينتج أي نسخة ولا أي هدم.', 'عند نهاية <code>main</code> يُهدم <code>t</code> الأصلي (<code>dtor</code> الأخير).'],
        why: 'الكائنات الكبيرة (مثل التي تحتوي string أو vector) يكون نسخها مكلفًا، فنمررها بـ <code>const&amp;</code> افتراضيًا.',
        notes: ['الـ copy constructor نفصّله في الوحدة الثالثة.'] },
      { t: 'code', level: 'ADVANCED', title: 'إرجاع كائن جديد بدل تعديل القديم', code: String.raw`#include <iostream>
using namespace std;

class Point {
    int x, y;
public:
    Point(int x, int y) : x(x), y(y) {}

    Point moved(int dx, int dy) const {      // لا تغيّر this
        return Point(x + dx, y + dy);        // ترجع كائنًا جديدًا
    }
    void print() const { cout << "(" << x << ", " << y << ")" << endl; }
};

int main() {
    Point a(1, 2);
    Point b = a.moved(3, 4);
    a.print();
    b.print();
}`,
        output: '(1, 2)\n(4, 6)',
        steps: ['<code>moved</code> معلّمة <code>const</code> فلا تغير <code>a</code>.', 'ترجع كائنًا جديدًا مستقلًا فيحتفظ <code>a</code> بقيمته الأصلية.', 'لا حاجة للقلق من «نسخ» عند الإرجاع؛ المترجم غالبًا ينشئ الكائن مباشرة في مكان المستلم.'],
        why: 'هذا أسلوب الكائنات «غير القابلة للتغيير» (immutable) وهو يبسط التفكير في الكود ويقلل الأخطاء.',
        notes: ['الوسيط <code>x</code> في constructor يخفي العضو <code>x</code>، لكن <code>x(x)</code> في قائمة التهيئة تعمل بشكل صحيح: الأول العضو والثاني الوسيط.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'تتبع النطاق: Session', code: String.raw`#include <iostream>
#include <string>
#include <utility>
using namespace std;

class Session {
    string user;
public:
    explicit Session(string u) : user(std::move(u)) { cout << "open " << user << endl; }
    ~Session() { cout << "close " << user << endl; }
};

int main() {
    Session a("admin");
    {
        Session b("guest");
        cout << "working" << endl;
    }                                // هنا يُهدم b
    cout << "done" << endl;
}                                    // هنا يُهدم a`,
        output: 'open admin\nopen guest\nworking\nclose guest\ndone\nclose admin',
        steps: ['<code>a</code> يُنشأ أولًا ويعيش حتى نهاية <code>main</code>.', '<code>b</code> يعيش داخل الأقواس الداخلية فقط، ويُهدم عند إغلاقها قبل طباعة <code>done</code>.', 'الهدم بترتيب عكسي للإنشاء: آخر من فُتح أول من يُغلق.'],
        why: 'هذا هو أساس <span class="en">RAII</span>: ربط إدارة المورد (فتح/إغلاق جلسة، ملف، قفل) بعمر الكائن فيُغلق تلقائيًا دون نسيان.',
        notes: ['سنبني على هذه الفكرة في الوحدة الثالثة تحت اسم RAII.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'Pass by value مقابل const& مقابل &', head: ['', 'by value', 'const&amp;', '&amp;'], rows: [
        ['النسخ', 'نعم', 'لا', 'لا'],
        ['تعديل الأصل', 'لا (نسخة)', 'لا (ممنوع)', 'نعم'],
        ['التكلفة للكائن الكبير', 'مرتفعة', 'منخفضة', 'منخفضة'],
        ['قبول مؤقت (rvalue)', 'نعم', 'نعم', 'لا']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'school', t: 'قائمة طلاب', h: 'vector&lt;Student&gt; يمثل الفصل، وتُمرَّر إلى دوال الإحصاء بـ const&amp; دون نسخ.' },
        { ic: 'bank', t: 'عملية على حساب', h: 'دالة تعدّل الحساب الأصلي تأخذه بـ Account&amp;، أما دالة التقرير فتأخذه بـ const Account&amp;.' },
        { ic: 'cpu', t: 'إدارة الموارد', h: 'جلسة قاعدة بيانات أو ملف يُغلق تلقائيًا عند خروج الكائن من نطاقه.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`void rename(Student s) {
    s.setName("Ali");          // يعدّل النسخة فقط
}
rename(student);               // الأصل لم يتغير!`, why: 'التمرير بالقيمة ينسخ الكائن، فالتعديل داخل الدالة يقع على النسخة ثم تُهدم.', right: String.raw`void rename(Student& s) {      // مرجع: نعدّل الأصل
    s.setName("Ali");
}`, avoid: 'اسأل: هل أريد تعديل الأصل؟ إن نعم فالمرجع، وإن لا فـ const& للقراءة.' },
      { t: 'fix', wrong: String.raw`const Student& makeStudent() {
    Student s("Ali", 3.0);
    return s;                  // مرجع إلى متغير محلي!
}`, why: 'المتغير <code>s</code> يُهدم عند نهاية الدالة، فالمرجع المرجَع يشير إلى كائن ميت (dangling reference).', right: String.raw`Student makeStudent() {        // ✓ نرجع بالقيمة
    Student s("Ali", 3.0);
    return s;
}`, avoid: 'لا ترجع مرجعًا ولا مؤشرًا إلى متغير محلي أبدًا.' },
      { t: 'fix', wrong: String.raw`for (auto s : students) {      // نسخة في كل دورة
    total += s.getGpa();
}`, why: '<code>auto</code> بدون مرجع ينسخ كل كائن في كل دورة، وهو إهدار مجاني.', right: String.raw`for (const auto& s : students) {   // ✓ لا نسخ
    total += s.getGpa();
}`, avoid: 'اجعل <code>const auto&amp;</code> عادتك الافتراضية في حلقات range-for.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'مرّر الكائنات الكبيرة بـ <code>const&amp;</code> افتراضيًا، وبالقيمة فقط للأنواع الصغيرة أو عند الحاجة لنسخة.',
        'استخدم <code>emplace_back</code> لإنشاء الكائنات داخل الحاوية مباشرة.',
        'أرجع الكائنات بالقيمة ودع المترجم يحسّن النسخ.',
        'لا ترجع مرجعًا إلى متغير محلي.',
        'اجعل الدوال التي لا تعدّل الكائن <code>const</code>.',
        'اربط عمر الموارد بعمر الكائنات (RAII).'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'الكائنات في C++ قيم؛ النسخ ينتج كائنًا مستقلًا.',
        '<code>vector&lt;T&gt;</code> يخزن الكائنات نفسها ويملكها.',
        'التمرير: <code>const&amp;</code> للقراءة، <code>&amp;</code> للتعديل، وبالقيمة عند الحاجة لنسخة.',
        'الإرجاع بالقيمة آمن وغالبًا بلا تكلفة نسخ حقيقية.',
        'الكائن المحلي يُهدم عند نهاية نطاقه بترتيب عكسي للإنشاء.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'أنشئ <code>class Product</code> (name, price)، ثم <code>vector&lt;Product&gt;</code> بثلاثة منتجات، واكتب دالة <code>double total(const vector&lt;Product&gt;&amp;)</code> تجمع الأسعار.',
      hint: 'مرّر الـ vector بـ const&amp; وابدأ المجموع من 0.0.',
      solution: { h: 'التمرير بـ const&amp; يمنع نسخ القائمة ويمنع تعديلها.', code: String.raw`class Product {
    std::string name; double price;
public:
    Product(std::string n, double p) : name(std::move(n)), price(p) {}
    double getPrice() const { return price; }
};

double total(const std::vector<Product>& items) {
    double sum = 0;
    for (const auto& p : items) sum += p.getPrice();
    return sum;
}` } },
    { type: 'analysis', level: 'متوسط', q: 'تتبع ماذا يطبع هذا الكود بدقة وبأي ترتيب:', code: String.raw`struct T {
    T()  { cout << "C "; }
    ~T() { cout << "D "; }
};
int main() {
    T a;
    { T b; }
    cout << "| ";
}`,
      hint: 'ارسم النطاقات: متى يُنشأ ومتى يُهدم كل كائن؟',
      solution: { h: 'يطبع: <code>C C D | D</code>. يُنشأ a ثم b، وعند إغلاق القوس الداخلي يُهدم b فتظهر D، ثم تُطبع | ثم عند نهاية main يُهدم a.' } },
    { type: 'thinking', level: 'متقدم', q: 'لديك دالة تعيد أكبر عنصر في <code>vector&lt;Student&gt;</code> بحسب المعدل. ما الأنسب: إرجاع <code>Student</code> بالقيمة أم <code>const Student&amp;</code>؟ ومتى يكون كل منهما آمنًا؟',
      hint: 'فكّر في عمر الكائن المرجَع وفي حالة الـ vector الفارغ.',
      solution: { h: 'إرجاع <code>const Student&amp;</code> آمن إن كان المرجَع يشير إلى عنصر داخل الـ vector الذي يعيش بعد الدالة ولم يُعدَّل حجمه (وإلا قد يُبطَل المرجع). أما الإرجاع بالقيمة فأبسط وأكثر أمانًا، وتكلفته مقبولة غالبًا. كلاهما يحتاج معالجة حالة الـ vector الفارغ (مثلًا exception أو <code>std::optional</code>).' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الطريقة الأنسب لتمرير كائن كبير لدالة تقرأه فقط؟', options: ['by value', 'const&amp;', 'بدون const &amp;', 'مؤشر خام بدون const'], answer: 1,
      explain: '<code>const&amp;</code> يتجنب النسخ ويمنع التعديل غير المقصود.',
      wrong: { 0: 'ينسخ الكائن كاملًا بلا داعٍ.', 2: 'يسمح بالتعديل دون حاجة.', 3: 'يسمح بالتعديل ويحتمل null.' } },
    { type: 'mcq', q: 'متى يُهدم كائن محلي معرّف داخل قوسين <code>{ }</code>؟', options: ['عند نهاية البرنامج', 'عند الخروج من هذين القوسين', 'عند إنشاء الكائن التالي', 'لا يُهدم إلا يدويًا'], answer: 1,
      explain: 'الكائن المحلي يعيش بقدر نطاقه ويُهدم تلقائيًا عند مغادرته.',
      wrong: { 0: 'ذلك لكائنات النطاق الأكبر.', 2: 'لا علاقة بإنشاء كائن آخر.', 3: 'الهدم تلقائي للكائنات المحلية.' } },
    { type: 'tf', q: 'تعديل معامل مُمرَّر <em>by value</em> داخل الدالة يغيّر الكائن الأصلي.', answer: false,
      explain: 'التمرير بالقيمة ينسخ الكائن، فالتعديل يقع على النسخة فقط.' },
    { type: 'tf', q: 'إرجاع مرجع إلى متغير محلي من دالة آمن لأن المترجم يمدد عمره.', answer: false,
      explain: 'المتغير المحلي يُهدم عند نهاية الدالة، والمرجع يصبح dangling وسلوكه غير معرّف.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`struct T {
    T()  { cout << "C "; }
    T(const T&) { cout << "K "; }
    ~T() { cout << "D "; }
};
void f(T t) {}
int main() {
    T x;
    f(x);
    cout << "| ";
}`, options: ['C K D | D', 'C | D', 'C K | D D', 'C D | K D'], answer: 0,
      explain: 'x يُنشأ (C)، f تنسخه (K) وتهدم النسخة عند الانتهاء (D)، ثم يُطبع |، وفي النهاية يُهدم x (D).',
      wrong: { 1: 'تجاهل نسخة المعامل.', 2: 'النسخة تُهدم عند عودة f لا في النهاية.', 3: 'ترتيب خاطئ.' } },
    { type: 'error', q: 'ما الخطأ في هذه الدالة؟', code: String.raw`const string& getGreeting() {
    string s = "Hello";
    return s;
}`, options: ['لا يجوز استخدام string', 'ترجع مرجعًا إلى متغير محلي سيُهدم', 'يجب أن تكون void', 'لا يوجد خطأ'], answer: 1,
      explain: 'المرجع يشير إلى <code>s</code> الذي يُهدم عند نهاية الدالة، فالاستخدام اللاحق سلوك غير معرّف.',
      wrong: { 0: 'string مناسب.', 2: 'الدالة تُرجع قيمة.', 3: 'يوجد خطأ خطير.' } },
    { type: 'complete', q: 'أكمل ليمر range-for على الكائنات دون نسخ ودون تعديل:', code: String.raw`for (____ s : students) total += s.getGpa();`,
      accepted: ['const auto&', 'const auto &', 'const Student&', 'const Student &'], explain: 'نستخدم <code>const auto&amp;</code> لقراءة العناصر مباشرة.' },
    { type: 'analysis', q: 'لماذا تُهدم الكائنات المحلية بترتيب عكسي لترتيب إنشائها؟', code: String.raw`{ Session a("A"); Session b("B"); }   // close B ثم close A`,
      options: ['عشوائيًا بحسب المترجم', 'لأن الكائن اللاحق قد يعتمد على السابق، فيجب إغلاقه أولًا', 'لتوفير الذاكرة فقط', 'لأن القواعد تمنع الترتيب الطبيعي'], answer: 1,
      explain: 'الكائن الذي أُنشئ لاحقًا قد يستخدم الأول، فتفكيكه بالعكس يحفظ سلامة الاعتمادات.',
      wrong: { 0: 'الترتيب محدد في اللغة.', 2: 'السبب ليس توفير الذاكرة.', 3: 'ليس هناك منع.' } },
    { type: 'thinking', q: 'دالة تحتاج نسخة خاصة من الكائن لتعدّلها ثم ترجعها دون المساس بالأصل. ما الأنسب؟', options: ['Student&amp; s', 'const Student&amp; s ثم const_cast', 'Student s (بالقيمة)', 'مؤشر خام'], answer: 2,
      explain: 'التمرير بالقيمة ينتج نسخة جاهزة للتعديل وإرجاعها، ويبقي الأصل سليمًا.',
      wrong: { 0: 'يعدّل الأصل.', 1: 'const_cast أسلوب سيئ وخطر.', 3: 'يعدّل الأصل ويحتمل null.' } }
  ]
};
