/* Module 02 — Lesson 03: Creating Objects */
window.LESSONS['m2-l3'] = {
  ar: 'إنشاء الكائنات: Stack وHeap والتهيئة',
  meta: { min: 32, level: 'مبتدئ - متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'في الدرسين السابقين عرّفنا <span class="en">class</span> وكتبنا <code>Student s;</code> دون أن نسأل: <strong>أين</strong> يعيش هذا الكائن؟ ومتى يولد ومتى يموت؟ وما قيم بياناته لحظة ولادته؟ هذه الأسئلة تحدد كثيرًا من أخطاء <span class="en">C++</span> الشائعة: قيم عشوائية، ومؤشرات معلّقة، وذاكرة تتسرب.' },
      { t: 'p', h: 'في هذا الدرس نتعلم الطرق المختلفة لإنشاء الكائنات: على الـ <span class="en">stack</span> وعلى الـ <span class="en">heap</span>، وفي مصفوفات و<code>vector</code>، وكيف نهيّئها بأمان، وكيف نتعامل معها عبر مؤشرات ومراجع.' },
      { t: 'callout', k: 'key', title: 'السؤال الذي يجب أن تسأله دائمًا', h: 'عند كل كائن: <strong>من يملكه؟ ومتى يُهدَم؟ وبأي قيم يبدأ؟</strong> الإجابة الصحيحة عن هذه الأسئلة الثلاثة هي أساس الكود الآمن.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'التمييز بين الكائن على الـ <span class="en">stack</span> (automatic) والكائن على الـ <span class="en">heap</span> (dynamic) واختيار المناسب.',
        'استخدام <code>new</code> و<code>delete</code> بشكل صحيح، وفهم لماذا يفضَّل <code>std::unique_ptr</code>.',
        'إنشاء مصفوفات وـ<code>vector</code> من الكائنات وتهيئتها.',
        'فهم الفرق بين <span class="en">default-initialization</span> و<span class="en">value-initialization</span> وتجنب القيم العشوائية.',
        'استخدام <span class="en">brace initialization</span> <code>{}</code> وفهم مزاياه وقيوده.',
        'التعامل مع الكائنات عبر المؤشرات (<code>-&gt;</code>) والمراجع وتمريرها للدوال بشكل صحيح.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'مدة التخزين (Storage Duration)' },
      { t: 'p', h: 'كل كائن في <span class="en">C++</span> له مدة تخزين تحدد عمره. الأنواع الثلاثة الأهم لنا الآن:' },
      { t: 'table', head: ['النوع', 'كيف ننشئه', 'متى يُهدَم؟'], rows: [
        ['<span class="en">Automatic</span> (stack)', '<code>Point p;</code>', 'تلقائيًا عند نهاية الـ scope الذي عُرِّف فيه'],
        ['<span class="en">Dynamic</span> (heap)', '<code>new Point</code>', 'يدويًا عند <code>delete</code>، أو تلقائيًا إن أدارَه smart pointer'],
        ['<span class="en">Static</span>', '<code>static Point p;</code> أو متغير عام', 'عند انتهاء البرنامج']
      ]},
      { t: 'h3', h: 'طرق إنشاء الكائن' },
      { t: 'ul', items: [
        '<code>Point a;</code> — تهيئة افتراضية (default-initialization).',
        '<code>Point a{};</code> — تهيئة بالقيمة (value-initialization) فتُصفَّر الأنواع الأساسية.',
        '<code>Point a{3, 4};</code> أو <code>Point a = {3, 4};</code> — تهيئة بالأقواس المعقوفة (قيمة لكل عضو بالترتيب).',
        '<code>Point b(a);</code> أو <code>Point b = a;</code> — نسخ كائن موجود (copy).',
        '<code>new Point</code> / <code>std::make_unique&lt;Point&gt;()</code> — إنشاء على الـ heap.'
      ]},
      { t: 'callout', k: 'info', title: 'ملاحظة', h: 'التهيئة بالأقواس <code>{3, 4}</code> على <code>Point</code> تعمل هنا لأنه <span class="en">aggregate</span>: أعضاؤه كلها <code>public</code> وليس فيه constructor مكتوب بيدك. حين نضيف constructors في الوحدة الثالثة ستتحكم أنت في طريقة التهيئة بالكامل.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'Stack: الخيار الافتراضي' },
      { t: 'p', h: 'الكائن العادي (<code>Point p;</code>) يُحجز على الـ stack وهو أسرع وأبسط: لا <code>new</code> ولا <code>delete</code> ولا احتمال نسيان تحرير. يُهدَم تلقائيًا بترتيب عكسي لإنشائه عند نهاية الـ scope. استخدمه <strong>ما لم يكن لديك سبب واضح</strong> لغير ذلك.' },
      { t: 'h3', h: 'متى نحتاج الـ Heap؟' },
      { t: 'ul', items: [
        'عندما يجب أن <strong>يعيش الكائن بعد خروجنا من الدالة</strong> التي أنشأته.',
        'عندما يكون حجم الكائن كبيرًا جدًا (الـ stack محدودة الحجم، غالبًا ميغابايتات قليلة).',
        'عندما لا يُعرف عدد الكائنات إلا وقت التشغيل (وغالبًا يحل <code>std::vector</code> هذه المشكلة دون تعامل يدوي).',
        'عندما نحتاج <span class="en">polymorphism</span> عبر مؤشرات للـ base class (سنرى ذلك في الوحدة السابعة).'
      ]},
      { t: 'h3', h: 'new و delete' },
      { t: 'p', h: '<code>new Point</code> يحجز مساحة على الـ heap، وينشئ الكائن فيها، ويرجع <strong>مؤشرًا</strong> إليه. كل <code>new</code> يجب أن يقابله <code>delete</code> واحد بالضبط. هناك ثلاثة أخطاء كلاسيكية:' },
      { t: 'ul', items: [
        '<strong>Memory leak:</strong> نسيان <code>delete</code> فتبقى الذاكرة محجوزة حتى نهاية البرنامج.',
        '<strong>Double delete:</strong> استدعاء <code>delete</code> مرتين على نفس العنوان (سلوك غير معرّف).',
        '<strong>Dangling pointer:</strong> استخدام المؤشر بعد <code>delete</code>.',
        'وللمصفوفات الديناميكية: <code>new T[n]</code> يقابله <code>delete[] p</code> وليس <code>delete p</code>.'
      ]},
      { t: 'p', h: 'لذلك يوصي <span class="en">C++</span> الحديثة بتجنب <code>new</code> و<code>delete</code> المباشرين، واستخدام <code>std::unique_ptr</code> (مع <code>std::make_unique</code>) الذي يستدعي <code>delete</code> لك تلقائيًا عندما يخرج من النطاق. سنتعمق في هذا في الوحدة الثالثة تحت اسم <span class="en">RAII</span>.' },
      { t: 'h3', h: 'القيم الابتدائية: أخطر فخ للمبتدئين' },
      { t: 'p', h: 'عندما تكتب <code>int x;</code> داخل دالة فقيمة <code>x</code> <strong>غير معرّفة</strong> (قد تكون أي رقم)، وقراءتها سلوك غير معرّف. نفس الشيء ينطبق على أعضاء الكائن من الأنواع الأساسية إن لم يكن للـ class constructor يهيّئها أو قيم ابتدائية افتراضية.' },
      { t: 'table', head: ['الصيغة', 'ماذا يحدث لأعضاء int بلا قيم ابتدائية؟'], rows: [
        ['<code>Point p;</code> (كائن محلي)', 'قيم عشوائية (indeterminate)'],
        ['<code>Point p{};</code>', 'تُصفَّر (value-initialization)'],
        ['<code>new Point</code>', 'قيم عشوائية'],
        ['<code>new Point()</code> أو <code>new Point{}</code>', 'تُصفَّر'],
        ['<code>Point</code> فيه <code>int x = 0;</code>', 'تأخذ القيمة الافتراضية دائمًا']
      ]},
      { t: 'p', h: 'القاعدة العملية: <strong>أعطِ كل عضو قيمة ابتدائية</strong> داخل الـ class أو في constructor، فلا يهمك بعدها نوع الإنشاء.' },
      { t: 'h3', h: 'مزايا التهيئة بالأقواس {}' },
      { t: 'ul', items: [
        'تمنع <span class="en">narrowing</span>: <code>Point p{3.5, 2};</code> خطأ ترجمة لأن تحويل <code>double</code> إلى <code>int</code> يفقد معلومات، بينما <code>Point p = ...</code> بأقواس عادية تسكت عنه غالبًا.',
        'تحل مشكلة <span class="en">most vexing parse</span>: <code>Counter c();</code> تُفسَّر كتصريح دالة، أما <code>Counter c{};</code> فتنشئ كائنًا.',
        'صيغة موحدة تعمل مع الأنواع الأساسية والـ classes والحاويات.'
      ]},
      { t: 'h3', h: 'المؤشرات والمراجع للكائنات' },
      { t: 'ul', items: [
        'للوصول لعضو عبر كائن: <code>obj.member</code>. وعبر مؤشر: <code>ptr-&gt;member</code> وهي اختصار لـ <code>(*ptr).member</code>.',
        'المرجع (<code>Point&amp; r = p;</code>) اسم بديل لنفس الكائن، لا يكون null ولا يعاد ربطه.',
        'تمرير كائن لدالة <strong>بالقيمة</strong> ينسخه (قد يكون مكلفًا وتعديله لا يؤثر على الأصل). <strong>بالمرجع</strong> أو <strong>بمؤشر</strong> لا ينسخ. و<code>const&amp;</code> ممتاز للقراءة فقط.'
      ]},
      { t: 'callout', k: 'warn', title: 'لا تُرجع عنوان متغير محلي', h: 'الكائن المحلي يُهدَم عند نهاية الدالة، فأي مؤشر أو مرجع إليه يصبح <span class="en">dangling</span>. أرجع الكائن <strong>بالقيمة</strong> (والمترجمات الحديثة تتجنب النسخ فعليًا) أو أرجع <code>unique_ptr</code>.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm2a-stack-heap', title: 'Stack مقابل Heap', cap: 'المؤشر نفسه على الـ stack، لكنه يشير إلى كائن على الـ heap لا يُهدَم إلا بـ delete.' },
      { t: 'diagram', id: 'class-to-objects', title: 'Class واحد وعدة Objects', cap: 'تذكير بالدرس الأول من الوحدة: كل كائن بنسخته الخاصة من البيانات، سواء كان على الـ stack أو الـ heap.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'طرق التهيئة المختلفة على الـ stack', code: String.raw`#include <iostream>
using namespace std;

class Point {
public:
    int x = 0;
    int y = 0;
    void print() const { cout << "(" << x << ", " << y << ")" << endl; }
};

int main() {
    Point a;               // default-initialization (القيم الافتراضية للأعضاء)
    Point b{3, 4};         // brace initialization
    Point c = {5, 6};      // نفس الفكرة بصيغة =
    Point d(b);            // نسخ b
    Point e{};             // value-initialization

    a.print();
    b.print();
    c.print();
    d.print();
    e.print();
}`,
        output: '(0, 0)\n(3, 4)\n(5, 6)\n(3, 4)\n(0, 0)',
        steps: ['كل عضو له قيمة افتراضية <code>= 0</code> فالكائنات <code>a</code> و<code>e</code> تبدأ بصفر.', 'في <code>b{3, 4}</code> تُسنَد القيم بالترتيب الذي عُرِّفت به الأعضاء: <code>x</code> ثم <code>y</code>.', '<code>d(b)</code> ينشئ كائنًا جديدًا مستقلًا بنفس قيم <code>b</code> (نسخ).', 'كل الكائنات هنا على الـ stack، وتُهدَم تلقائيًا عند نهاية <code>main</code>.'],
        why: 'استخدمنا القيم الافتراضية داخل الـ class لنتجنب القيم العشوائية مهما اختلفت طريقة الإنشاء.',
        notes: ['التهيئة بـ <code>{3, 4}</code> تعمل مع <code>Point</code> لأنه aggregate (أعضاؤه public بلا constructor). منذ C++14 يبقى الـ class aggregate حتى مع وجود قيم افتراضية داخلية.', 'الترتيب يتبع ترتيب التعريف في الـ class لا ترتيب أسماء الأعضاء.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'مصفوفات و vector من الكائنات', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

class Point {
public:
    int x = 0, y = 0;
};

int main() {
    Point arr[3];                          // 3 كائنات، كلها (0,0)
    arr[1].x = 5;

    Point arr2[3] = {{1, 2}, {3, 4}};      // الثالث يبقى (0,0)

    vector<Point> v(2);                    // كائنان افتراضيان
    v.push_back({7, 8});                   // الثالث (7,8)

    for (const auto& p : arr2) cout << p.x << "," << p.y << " ";
    cout << endl;
    cout << v.size() << " " << v[2].x << " " << arr[1].x << endl;
}`,
        output: '1,2 3,4 0,0\n3 7 5',
        steps: ['<code>Point arr[3];</code> ينشئ ثلاثة كائنات متجاورة في الذاكرة، ويهيّئها بالقيم الافتراضية للأعضاء.', 'في <code>arr2</code> أعطينا عنصرين فقط، والعنصر الثالث يُهيَّأ بالقيمة (صفر).', '<code>vector&lt;Point&gt; v(2)</code> ينشئ كائنين، ثم <code>push_back</code> يضيف ثالثًا.', 'حلقة <code>for (const auto&amp; p : arr2)</code> تمر على الكائنات بالمرجع الثابت دون نسخ.'],
        why: 'الـ <code>vector</code> يدير الذاكرة الديناميكية بنفسه، فنحصل على كائنات على الـ heap بدون أي <code>new</code> أو <code>delete</code>.',
        notes: ['حجم المصفوفة العادية ثابت وقت الترجمة، بينما الـ <code>vector</code> يكبر ويصغر.', 'إذا كان للـ class constructor بمعاملات فقط (بدون default constructor) فلن يعمل <code>Point arr[3];</code>. سنرى ذلك في الوحدة الثالثة.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'عمر الكائن: stack مقابل new/delete', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Tracker {
    string name;
public:
    Tracker(const string& n) : name(n) { cout << "create " << name << endl; }
    ~Tracker() { cout << "destroy " << name << endl; }
    void hello() const { cout << "hello from " << name << endl; }
};

int main() {
    Tracker a("A");
    {
        Tracker b("B");
        b.hello();
    }                                  // هنا يُهدَم b تلقائيًا
    Tracker* p = new Tracker("C");
    p->hello();
    delete p;                          // هنا يُهدَم C بأمرنا
    cout << "end of main" << endl;
}                                      // هنا يُهدَم a`,
        output: 'create A\ncreate B\nhello from B\ndestroy B\ncreate C\nhello from C\ndestroy C\nend of main\ndestroy A',
        steps: ['<code>Constructor</code> (الدالة التي باسم الـ class) تُنفَّذ عند الإنشاء، و<code>destructor</code> (<code>~Tracker</code>) عند الهدم. سنشرحهما بالتفصيل في الوحدة الثالثة؛ نستخدمهما هنا فقط لنرى أعمار الكائنات.', '<code>b</code> يعيش داخل القوسين فقط، ويُهدَم عند الوصول إلى <code>}</code>.', '<code>new Tracker("C")</code> أنشأ كائنًا على الـ heap، ولا يُهدَم إلا حين نكتب <code>delete p</code>.', '<code>p-&gt;hello()</code> تعني استدعاء الدالة على الكائن الذي يشير إليه المؤشر.', '<code>a</code> الذي أُنشئ أولًا يُهدَم آخر شيء، بعد انتهاء <code>main</code>.'],
        why: 'الطباعة داخل الـ constructor والـ destructor تجعل «عمر الكائن» شيئًا مرئيًا نراه بأعيننا.',
        notes: ['لو حذفنا سطر <code>delete p;</code> لما ظهر <code>destroy C</code> أبدًا؛ وهذا هو تسرب الذاكرة.', 'الكائنات على الـ stack تُهدَم بترتيب عكسي لإنشائها.'] },
      { t: 'code', level: 'ADVANCED', title: 'unique_ptr و vector: ملكية آمنة', code: String.raw`#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

class Player {
    string name;
    int score = 0;
public:
    explicit Player(const string& n) : name(n) {}
    void add(int p) { score += p; }
    void print() const { cout << name << ": " << score << endl; }
};

int main() {
    auto p1 = make_unique<Player>("Sara");       // heap + إدارة تلقائية
    p1->add(10);
    p1->print();

    vector<Player> team;                          // كائنات داخل vector
    team.emplace_back("Omar");
    team.emplace_back("Lina");
    team[1].add(7);
    for (const auto& p : team) p.print();

    vector<unique_ptr<Player>> ptrs;              // مؤشرات ذكية داخل vector
    ptrs.push_back(make_unique<Player>("Zed"));
    ptrs[0]->add(3);
    ptrs[0]->print();
}                                                 // كل شيء يُحرَّر تلقائيًا`,
        output: 'Sara: 10\nOmar: 0\nLina: 7\nZed: 3',
        steps: ['<code>make_unique&lt;Player&gt;("Sara")</code> ينشئ الكائن على الـ heap ويضعه في <code>unique_ptr</code> الذي يملكه وحده.', 'عند نهاية <code>main</code> يخرج <code>p1</code> من النطاق فيستدعي <code>delete</code> نيابة عنك.', '<code>emplace_back("Omar")</code> ينشئ الكائن مباشرة داخل الـ vector بدل إنشائه ثم نسخه.', '<code>vector&lt;unique_ptr&lt;Player&gt;&gt;</code> مفيد حين نحتاج مؤشرات (مثلًا لأنواع مختلفة تشترك في base class).'],
        why: 'لا يوجد <code>new</code> ولا <code>delete</code> في الكود، فلا تسرب ولا double delete. هذا هو أسلوب C++ الحديث.',
        notes: ['<code>unique_ptr</code> لا يُنسَخ، بل يُنقَل فقط (ملكية فردية)، وهذا ما يمنع الحذف المزدوج.', 'ستجد التفاصيل الكاملة للـ smart pointers في وحدة لاحقة.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'تمرير الكائنات للدوال: قيمة، مرجع، مؤشر', code: String.raw`#include <iostream>
using namespace std;

class Counter {
    int n = 0;
public:
    void inc() { ++n; }
    int get() const { return n; }
};

void incByValue(Counter c)   { c.inc(); }            // يعدّل نسخة
void incByRef(Counter& c)    { c.inc(); }            // يعدّل الأصل
void incByPtr(Counter* c)    { if (c) c->inc(); }    // مؤشر (قد يكون null)
void show(const Counter& c)  { cout << c.get() << endl; }   // للقراءة فقط

int main() {
    Counter c;
    incByValue(c);   show(c);      // 0
    incByRef(c);     show(c);      // 1
    incByPtr(&c);    show(c);      // 2
    incByPtr(nullptr);             // آمنة بسبب الفحص
    Counter& r = c;
    r.inc();
    show(c);                       // 3
}`,
        output: '0\n1\n2\n3',
        steps: ['التمرير بالقيمة ينسخ الكائن، فالتعديل يضيع عند نهاية الدالة والأصل يبقى 0.', 'التمرير بالمرجع يعدّل الأصل مباشرة، ولا يمكن أن يكون المرجع null.', 'المؤشر يسمح بقيمة <code>nullptr</code> فنفحصه قبل الاستخدام.', 'المرجع <code>r</code> مجرد اسم آخر للكائن <code>c</code>، فالتعديل عبره يغيّر <code>c</code>.'],
        why: 'هذه الأنماط الأربعة هي ما ستستخدمه يوميًا. القاعدة: <code>const&amp;</code> للقراءة، <code>&amp;</code> للتعديل، بالقيمة للأنواع الصغيرة أو حين تحتاج نسخة.',
        notes: ['الكائنات الكبيرة (مثل <code>string</code> طويل أو <code>vector</code>) تُمرَّر عادة بـ <code>const&amp;</code> لتجنب النسخ.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'الكائن على Stack مقابل Heap', head: ['', 'Stack', 'Heap (new / make_unique)'], rows: [
        ['السرعة', 'سريع جدًا', 'أبطأ (حجز وتحرير)'],
        ['العمر', 'ينتهي بنهاية الـ scope', 'يبقى حتى تحرره أو يحرره smart pointer'],
        ['الإدارة', 'تلقائية', 'يدوية مع <code>new</code>، تلقائية مع smart pointers'],
        ['الحجم', 'محدود (مساحة الـ stack صغيرة)', 'محدود بذاكرة الجهاز'],
        ['أخطاء شائعة', 'إرجاع مرجع لمتغير محلي', 'تسرب، حذف مزدوج، مؤشر معلّق'],
        ['متى نختاره؟', 'الافتراضي لمعظم الكائنات', 'عمر ممتد، أحجام كبيرة، أو polymorphism']
      ]},
      { t: 'table', cap: 'طرق تمرير الكائن إلى دالة', head: ['الطريقة', 'نسخ؟', 'تعديل الأصل؟', 'تقبل null؟'], rows: [
        ['<code>f(T t)</code>', 'نعم', 'لا', 'لا'],
        ['<code>f(const T&amp; t)</code>', 'لا', 'لا (ممنوع)', 'لا'],
        ['<code>f(T&amp; t)</code>', 'لا', 'نعم', 'لا'],
        ['<code>f(T* t)</code>', 'لا (ينسخ العنوان فقط)', 'نعم', 'نعم']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'cpu', t: 'ألعاب الفيديو', h: 'لاعب وأعداء يُنشأون ويُحذفون أثناء اللعب: عمرهم لا يرتبط بدالة واحدة، فيُخزَّنون في vector أو smart pointers.' },
        { ic: 'cart', t: 'متجر إلكتروني', h: 'عدد عناصر السلة غير معروف سلفًا، فنستخدم vector يدير الذاكرة بنفسه.' },
        { ic: 'bank', t: 'معالجة معاملة', h: 'كائن Transaction محلي داخل دالة المعالجة على الـ stack، يختفي بانتهاء المعالجة.' },
        { ic: 'building', t: 'واجهة رسومية', h: 'عناصر الواجهة تعيش طوال عمر النافذة، فيملكها كائن النافذة عبر unique_ptr.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Counter {
public:
    int n = 0;
    void inc() { ++n; }
};

int main() {
    Counter c();      // ✗ ERROR: هذا تصريح دالة وليس كائنًا
    c.inc();
}`, why: 'الصيغة <code>Counter c();</code> تُفسَّر كتصريح لدالة اسمها <code>c</code> ترجع <code>Counter</code> (تُعرف بـ <span class="en">most vexing parse</span>). لذلك فشل <code>c.inc()</code>.', right: String.raw`int main() {
    Counter c;        // ✓ تهيئة افتراضية
    Counter d{};      // ✓ أو بالأقواس المعقوفة
    c.inc();
    d.inc();
}`, avoid: 'لا تضع أقواسًا فارغة <code>()</code> عند إنشاء كائن بالتهيئة الافتراضية. استخدم <code>Counter c;</code> أو <code>Counter c{};</code>.' },
      { t: 'fix', wrong: String.raw`Point* makePoint() {
    Point p;
    p.x = 1; p.y = 2;
    return &p;        // ✗ عنوان متغير محلي سيُهدَم
}`, why: 'الكائن <code>p</code> على الـ stack يُهدَم عند خروج الدالة، فالمؤشر المرجع يشير إلى ذاكرة لم تعد صالحة (<span class="en">dangling pointer</span>). استخدامه سلوك غير معرّف.', right: String.raw`Point makePoint() {         // ✓ أرجع بالقيمة
    Point p;
    p.x = 1; p.y = 2;
    return p;
}
// أو عند الحاجة لعمر ممتد:
// unique_ptr<Point> makePointPtr() { return make_unique<Point>(); }`, avoid: 'لا تُرجع أبدًا مؤشرًا أو مرجعًا إلى متغير محلي. أرجع بالقيمة أو أرجع smart pointer.' },
      { t: 'fix', wrong: String.raw`void process() {
    Point* p = new Point;
    p->x = 5;
    if (p->x > 3) return;     // ✗ خرجنا دون delete
    delete p;
}`, why: 'عندما تخرج الدالة بمسار مبكر (أو يرمي استثناء) لا يصل التنفيذ إلى <code>delete</code>، فتتسرب الذاكرة.', right: String.raw`void process() {
    auto p = make_unique<Point>();   // ✓ يُحرَّر تلقائيًا في كل المسارات
    p->x = 5;
    if (p->x > 3) return;
}`, avoid: 'اجعل الـ smart pointer هو القاعدة، ولا تكتب <code>new</code> و<code>delete</code> يدويين إلا عند الضرورة القصوى.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'ابدأ بالكائنات على الـ <span class="en">stack</span>، وانتقل للـ heap فقط عند وجود سبب واضح.',
        'اجعل <code>std::vector</code> و<code>std::unique_ptr</code> وسائلك الأساسية بدل <code>new[]</code> و<code>new</code>.',
        'أعطِ كل عضو قيمة ابتدائية فلا تعتمد على الحظ.',
        'فضّل التهيئة بالأقواس <code>{}</code> لأنها تمنع الـ narrowing.',
        'مرّر الكائنات الكبيرة بـ <code>const&amp;</code>، وبالمرجع غير الثابت فقط عند الحاجة لتعديلها.',
        'إن استخدمت <code>new</code> فاكتب <code>delete</code> المقابل فورًا في ذهنك (أو الأفضل: لا تكتبه واستخدم smart pointer).',
        'لا تعد مؤشرًا أو مرجعًا إلى متغير محلي.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'الكائن على الـ stack يُهدَم تلقائيًا بنهاية الـ scope؛ وعلى الـ heap يبقى حتى يُحرَّر.',
        '<code>Point p;</code> قد تترك الأنواع الأساسية بقيم عشوائية، و<code>Point p{};</code> تصفّرها، والقيم الافتراضية داخل الـ class تحلّ المشكلة من جذرها.',
        '<code>new</code> يلزمه <code>delete</code>، لكن الأفضل <code>make_unique</code> و<code>vector</code>.',
        'المصفوفات و<code>vector</code> تخزن كائنات متجاورة ويمكن تهيئتها بالأقواس المعقوفة.',
        'مرّر بالمرجع الثابت للقراءة، وبالمرجع للتعديل، وبالقيمة لنسخة مستقلة.',
        '<code>Counter c();</code> ليست كائنًا بل تصريح دالة.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'عرّف <code>class Book</code> بالعضوين <code>title</code> (string) و<code>pages</code> (int = 0) ودالة <code>print() const</code>. ثم أنشئ في <code>main</code>: كتابًا على الـ stack، وكتابًا آخر عبر <code>make_unique</code>، واطبع بيانات كل منهما.',
      hint: 'تحتاج <code>&lt;memory&gt;</code> للـ <code>make_unique</code>، وتصل لأعضاء الكائن بالمؤشر عبر <code>-&gt;</code>.',
      solution: { h: 'الكائن الأول يُهدَم عند نهاية <code>main</code> بحكم الـ scope، والثاني يُحرَّر تلقائيًا بواسطة <code>unique_ptr</code>.', code: String.raw`#include <iostream>
#include <memory>
#include <string>
using namespace std;

class Book {
public:
    string title;
    int pages = 0;
    void print() const { cout << title << " (" << pages << ")" << endl; }
};

int main() {
    Book a;
    a.title = "C++ Basics";
    a.pages = 300;
    a.print();

    auto b = make_unique<Book>();
    b->title = "OOP Design";
    b->pages = 450;
    b->print();
}` } },
    { type: 'thinking', level: 'متوسط', q: 'لكل حالة اختر: stack أم heap (أم vector)، وعلّل: (1) كائن مؤقت لحساب ضريبة داخل دالة واحدة. (2) عدد غير معروف من الرسائل الواردة. (3) كائن ضخم حجمه عدة ميغابايتات. (4) كائن ينشئه مصنع (factory) ويجب أن يبقى بعد عودة الدالة.',
      hint: 'اسأل: من يملك الكائن؟ وكم يعيش؟ وكم حجمه؟',
      solution: { h: '(1) stack: عمره قصير ومحلي. (2) vector: يدير عددًا متغيرًا ويحرر الذاكرة تلقائيًا. (3) heap (عبر vector أو unique_ptr) لأن الـ stack محدودة. (4) unique_ptr يُرجع من المصنع لتنتقل ملكيته للمستدعي.' } },
    { type: 'analysis', level: 'متقدم', q: 'ما المشكلة في الكود التالي؟ وكيف تصلحه بدون استخدام new؟',
      code: String.raw`vector<Point*> makePoints() {
    vector<Point*> v;
    for (int i = 0; i < 3; ++i) {
        Point p;
        p.x = i;
        v.push_back(&p);
    }
    return v;
}`,
      hint: 'ماذا يحدث للمتغير <code>p</code> في نهاية كل دورة؟',
      solution: { h: 'كل <code>p</code> يُهدَم في نهاية دورته، فتحتفظ المؤشرات داخل الـ vector بعناوين معلّقة. الحل: تخزين الكائنات نفسها بدل مؤشراتها، وهذا أبسط وأسرع:', code: String.raw`vector<Point> makePoints() {
    vector<Point> v;
    for (int i = 0; i < 3; ++i) {
        Point p;
        p.x = i;
        v.push_back(p);     // نسخة تعيش داخل الـ vector
    }
    return v;
}` } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الذي يحدث للكائن المعرَّف محليًا <code>Point p;</code> عند نهاية الدالة؟', options: ['يبقى في الذاكرة حتى نهاية البرنامج', 'يُهدَم تلقائيًا لأنه على الـ stack', 'يجب أن نحذفه بـ delete', 'يتحول إلى مؤشر'], answer: 1,
      explain: 'الكائنات ذات مدة التخزين التلقائية (automatic) تُهدَم عند الخروج من الـ scope الذي عُرِّفت فيه.',
      wrong: { 0: 'هذا ينطبق على الكائنات static فقط.', 2: 'delete يُستخدم مع new فقط، واستخدامه هنا خطأ.', 3: 'لا يتحول إلى شيء؛ بل يُهدَم.' } },
    { type: 'mcq', q: 'أي الخيارات أفضل لإنشاء كائن على الـ heap في C++ الحديثة؟', options: ['<code>Point* p = new Point;</code> ونتذكر delete', '<code>auto p = std::make_unique&lt;Point&gt;();</code>', '<code>Point p();</code>', '<code>Point* p = &amp;Point();</code>'], answer: 1,
      explain: '<code>make_unique</code> ينشئ الكائن ويضمن تحريره تلقائيًا عند خروج المؤشر من النطاق، فلا تسرب ولا حذف مزدوج.',
      wrong: { 0: 'يعمل لكنه عرضة للتسرب عند أي مسار خروج مبكر.', 2: 'هذا تصريح دالة وليس كائنًا.', 3: 'لا يجوز أخذ عنوان كائن مؤقت.' } },
    { type: 'tf', q: 'في class بلا constructor وبلا قيم ابتدائية للأعضاء، الكائن المحلي <code>Point p;</code> يجعل أعضاءه من نوع <code>int</code> تساوي صفرًا دائمًا.', answer: false,
      explain: 'التهيئة الافتراضية للأنواع الأساسية تترك قيمًا عشوائية؛ والتصفير يحدث مع <code>Point p{};</code> أو مع قيم ابتدائية داخل الـ class.' },
    { type: 'tf', q: 'الكائن المنشأ بـ <code>new</code> يُهدَم تلقائيًا عند نهاية الدالة.', answer: false,
      explain: 'كائن الـ heap يبقى حتى يُستدعى عليه <code>delete</code> (أو يديره smart pointer). نسيان ذلك يسبب تسرب ذاكرة.' },
    { type: 'predict', q: 'ما ناتج البرنامج التالي؟', code: String.raw`class T {
    int id;
public:
    T(int i) : id(i) { cout << "C" << id << " "; }
    ~T() { cout << "D" << id << " "; }
};
int main() {
    T a(1);
    {
        T b(2);
    }
    T* p = new T(3);
    delete p;
}`, options: ['C1 C2 D2 C3 D3 D1', 'C1 C2 C3 D3 D2 D1', 'C1 D1 C2 D2 C3 D3', 'C1 C2 D2 C3 D1'], answer: 0,
      explain: 'يُنشأ a ثم b ويُهدَم b عند نهاية القوسين، ثم يُنشأ كائن الـ heap ويُهدَم بـ delete، وأخيرًا يُهدَم a في نهاية main.',
      wrong: { 1: 'b يُهدَم عند نهاية القوسين وليس في نهاية main.', 2: 'a لا يُهدَم قبل نهاية main.', 3: 'ينقص D3 لأن delete تستدعي destructor كائن الـ heap.' } },
    { type: 'error', q: 'ما الخطأ في هذا الكود؟', code: String.raw`class Counter {
public:
    int n = 0;
    void inc() { n++; }
};
int main() {
    Counter c();
    c.inc();
}`, options: ['<code>c()</code> تُفسَّر كتصريح دالة لا كائن (most vexing parse)', 'الدالة inc يجب أن تكون const', 'لا يمكن تهيئة n داخل الـ class', 'لا يوجد خطأ'], answer: 0,
      explain: 'الأقواس الفارغة بعد اسم الكائن تجعل المترجم يفسّرها كتصريح دالة. الصحيح <code>Counter c;</code> أو <code>Counter c{};</code>.',
      wrong: { 1: 'inc تعدّل الكائن فلا يجوز أن تكون const.', 2: 'القيم الابتدائية داخل الـ class مسموحة منذ C++11.', 3: 'يوجد خطأ ترجمة عند c.inc().' } },
    { type: 'complete', q: 'أكمل السطر لتحرير الكائن المنشأ بـ new:', code: String.raw`Point* p = new Point;
p->x = 3;
____ p;`, accepted: ['delete'], explain: 'نستخدم <code>delete p;</code> لتحرير كائن واحد أُنشئ بـ <code>new</code>. وللمصفوفات <code>delete[]</code>.' },
    { type: 'analysis', q: 'ما الفائدة الأساسية من استخدام <code>make_unique</code> في الكود التالي؟', code: String.raw`void f() {
    auto p = make_unique<Point>();
    if (cond()) return;
    p->x = 1;
}`, options: ['تسريع تنفيذ البرنامج', 'تحرير الكائن تلقائيًا في كل مسارات الخروج بما فيها return المبكر', 'السماح بنسخ المؤشر إلى عدة أماكن', 'منع تعديل الكائن'], answer: 1,
      explain: 'مُدمِّر <code>unique_ptr</code> يستدعي delete تلقائيًا عند خروجه من النطاق، أيًّا كان مسار الخروج.',
      wrong: { 0: 'الغرض هو الأمان لا السرعة.', 2: 'unique_ptr لا يُنسخ؛ ملكيته فردية.', 3: 'يمكن تعديل الكائن عبره.' } },
    { type: 'thinking', q: 'تحتاج دالة تُنشئ كائنًا وتعيده للمستدعي ليعيش بعد انتهاء الدالة. أي حل صحيح وآمن؟', options: ['إرجاع عنوان كائن محلي', 'إرجاع الكائن بالقيمة (أو unique_ptr إن كان الكائن ثقيلًا أو polymorphic)', 'إرجاع مرجع إلى كائن محلي', 'جعل الكائن محليًا وعدم إرجاعه'], answer: 1,
      explain: 'الإرجاع بالقيمة يقدّم كائنًا مستقلًا يملكه المستدعي، و<code>unique_ptr</code> ينقل ملكية كائن الـ heap بأمان.',
      wrong: { 0: 'الكائن المحلي يُهدَم فيصبح المؤشر معلّقًا.', 2: 'نفس مشكلة المؤشر المعلّق.', 3: 'لا يحقق المطلوب.' } }
  ]
};
