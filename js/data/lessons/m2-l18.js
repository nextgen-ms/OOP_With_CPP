/* Module 02 — Lesson 18: Struct vs Class in C++ */
window.LESSONS['m2-l18'] = {
  ar: 'الفرق بين struct و class في C++',
  meta: { min: 26, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'إن جئت من لغة C فأنت تعرف <code>struct</code> كحاوية لمتغيرات متجاورة. وإن جئت من Java أو C# فأنت تتوقع أن الـ <span class="en">class</span> شيء مختلف تمامًا عن الـ <span class="en">struct</span>. في <span class="en">C++</span> الصورة أبسط وأغرب في آن واحد: الكلمتان تنشئان <strong>نفس النوع من الأشياء</strong>، ويختلفان في تفصيلتين صغيرتين فقط.' },
      { t: 'p', h: 'لماذا يهم هذا؟ لأن الاختيار بين الكلمتين في C++ ليس قرارًا تقنيًا بل قرار <strong>تواصل</strong>: أنت تخبر من يقرأ كودك بنيّتك. في هذا الدرس نعرف الفرق الحقيقي، ثم القواعد العرفية التي يتبعها المحترفون، ثم متى يصبح الـ <span class="en">struct</span> هو الأنسب.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'ذكر الفرقين الوحيدين بين <code>struct</code> و<code>class</code> (الوصول الافتراضي والوراثة الافتراضية).',
        'إثبات أن <code>struct</code> في C++ يدعم الدوال والـ constructors والوراثة والـ virtual.',
        'فهم مصطلحات <span class="en">Aggregate</span> و<span class="en">POD / Trivial / Standard-layout</span> وفائدتها العملية.',
        'اختيار الكلمة المناسبة بحسب وجود <span class="en">invariants</span> أو كون البيانات سلبية.',
        'معرفة حدود التوافق مع لغة C، ومتى يجوز نسخ الـ struct بـ <code>memcpy</code>.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'الفرق الأول: محدد الوصول الافتراضي' },
      { t: 'def', term: 'Default access', h: 'الأعضاء التي لا يسبقها محدد وصول صريح تكون <strong>public</strong> في <code>struct</code>، و<strong>private</strong> في <code>class</code>.' },
      { t: 'h3', h: 'الفرق الثاني: الوراثة الافتراضية' },
      { t: 'def', term: 'Default inheritance', h: 'إذا كتبت <code>struct D : B</code> فالوراثة <strong>public</strong>، وإذا كتبت <code>class D : B</code> فالوراثة <strong>private</strong>. (سنفصّل أنواع الوراثة في الوحدة السادسة.)' },
      { t: 'callout', k: 'key', title: 'هذا كل شيء', h: 'لا فرق في أي شيء آخر: الدوال، الـ constructors، الـ destructors، <code>virtual</code>، الـ <code>static</code>، الـ templates، العوامل المحمّلة (operators)، كلها متاحة في الاثنين بلا استثناء.' },
      { t: 'h3', h: 'ما معنى أن «الاختيار تواصل»؟' },
      { t: 'p', h: 'عندما يرى المبرمج كلمة <code>struct</code> يفترض أنها <strong>حزمة بيانات بسيطة</strong>: الحقول مكشوفة وأي قيمة فيها مقبولة. وعندما يرى <code>class</code> يفترض أن هناك <strong>غرضًا وحالة محمية</strong> وقواعد (invariants) يحرسها الـ class. اتباع هذا العُرف يجعل الكود يتحدث عن نفسه.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'Aggregate و POD: مصطلحات تتكرر في المراجع' },
      { t: 'p', h: 'الـ <span class="en">Aggregate</span> (C++17) هو نوع بسيط بلا constructors مُعرَّفة من المستخدم، وبلا أعضاء <code>private</code> أو <code>protected</code> غير ساكنة، وبلا دوال <code>virtual</code>. فائدته أنك تهيّئه بالأقواس مباشرة: <code>Point p{3, 4};</code>.' },
      { t: 'p', h: 'أما <span class="en">POD</span> (Plain Old Data) فمصطلح قديم تفكّك في C++11 إلى شرطين: <span class="en">Trivial</span> (لا شيء غير تافه في النسخ والإنشاء والهدم) و<span class="en">Standard-layout</span> (ترتيب الحقول في الذاكرة متوقع وملائم لـ C). كلاهما يمكن فحصه بـ <code>std::is_trivial_v</code> و<code>std::is_standard_layout_v</code>.' },
      { t: 'table', head: ['المصطلح', 'ماذا يضمن؟', 'مثال يكسره'], rows: [
        ['<span class="en">Aggregate</span>', 'تهيئة بالأقواس <code>{}</code>', 'وجود constructor أو عضو private'],
        ['<span class="en">Trivial</span>', 'نسخ وإنشاء بلا كود مخصص', 'عضو <code>std::string</code> أو دالة virtual'],
        ['<span class="en">Standard-layout</span>', 'ترتيب ذاكرة قابل للتنبؤ والتوافق مع C', 'أعضاء بمستويات وصول مختلطة أو virtual']
      ]},
      { t: 'h3', h: 'القاعدة العرفية: بيانات سلبية أم Invariants؟' },
      { t: 'ul', items: [
        '<strong>struct</strong> عندما لا توجد قيود على القيم: <code>Point</code>، <code>Color</code>، <code>PacketHeader</code>، سجل نتائج، معاملات إعداد.',
        '<strong>class</strong> عندما توجد قاعدة يجب أن تبقى صحيحة دائمًا (<span class="en">invariant</span>): الرصيد غير سالب، الوقت بين 0 و23، المؤشر يملك مورده.',
        'إذا أضفت دوالًا قليلة مساعدة إلى struct بيانات (مثل <code>length()</code> لـ <code>Point</code>) فلا بأس، ما دام لا يوجد invariant يحتاج حماية.',
        'لا تخلط: struct فيه حقول private ومنطق معقد يربك القارئ. حوّله إلى class.'
      ]},
      { t: 'h3', h: 'التوافق مع لغة C' },
      { t: 'p', h: 'C تعرف <code>struct</code> فقط. فإذا كنت تمرر بنية بيانات إلى مكتبة C أو إلى الشبكة أو الملفات، فاجعلها <span class="en">struct</span> بسيطًا من الأنواع الأساسية (standard-layout)، ويمكن حينها نسخه بـ <code>memcpy</code> بأمان. أما إن احتوى <code>std::string</code> أو <code>std::vector</code> فلا تنسخه بالبايتات أبدًا: ستنسخ مؤشرات داخلية فقط وتحصل على سلوك غير معرّف.' },
      { t: 'callout', k: 'warn', title: 'احذر', h: 'حجم الـ struct وحدود الـ padding تعتمد على المترجم والمنصة. لا تفترض أن <code>sizeof</code> يساوي مجموع أحجام حقوله عند الكتابة في ملف أو على الشبكة؛ استخدم صيغة تسلسل (serialization) صريحة للتبادل بين أنظمة مختلفة.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm2f-struct-class', title: 'ما الذي يختلف فعلًا؟', cap: 'اختلاف واحد في الوصول الافتراضي، وآخر في الوراثة الافتراضية. وما عدا ذلك لا فرق.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'الوصول الافتراضي في كل منهما', code: String.raw`#include <iostream>
using namespace std;

struct P {
    int x = 1;          // public افتراضيًا
    int y = 2;
};

class Q {
    int x = 1;          // private افتراضيًا
    int y = 2;
public:
    int sum() const { return x + y; }
};

int main() {
    P p;
    p.x = 10;           // مسموح: عضو public
    Q q;
    // q.x = 10;        // ✗ ERROR: x is private
    cout << p.x + p.y << " " << q.sum() << endl;
}`,
        output: '12 3',
        steps: ['في <code>P</code> لم نكتب محدد وصول، فالأعضاء public ونستطيع كتابة <code>p.x = 10</code> من <code>main</code>.', 'في <code>Q</code> الأعضاء private، فلا يصل إليها إلا <code>sum()</code>.', 'مجموع <code>p</code> هو 10 + 2 = 12، ومجموع <code>q</code> هو 1 + 2 = 3.', 'لو أضفنا <code>public:</code> قبل أعضاء <code>Q</code> لصار مطابقًا لـ <code>P</code> تمامًا.'],
        why: 'نريد أن نثبت أن الفرق في الافتراضي فقط. الكود المكتوب بمحددات صريحة لا يختلف بين الكلمتين.',
        notes: ['اكتب محددات الوصول صراحة في الـ class حتى لا يعتمد القارئ على حفظ الافتراضي.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'الوراثة الافتراضية: public مقابل private', code: String.raw`#include <iostream>
#include <type_traits>
using namespace std;

struct Base { int v = 7; };

struct S1 : Base {};                          // وراثة public افتراضيًا
class  C1 : Base {                            // وراثة private افتراضيًا
public:
    int read() const { return v; }            // الوصول لـ v داخل الـ class فقط
};

int main() {
    S1 s;
    C1 c;
    cout << s.v << " " << c.read() << endl;   // s.v متاح للخارج، c.v غير متاح
    cout << boolalpha
         << is_convertible<S1*, Base*>::value << " "
         << is_convertible<C1*, Base*>::value << endl;
}`,
        output: '7 7\ntrue false',
        steps: ['<code>S1</code> يرث <code>Base</code> بشكل public، فيرى الخارج العضو <code>v</code> ويمكن تحويل <code>S1*</code> إلى <code>Base*</code>.', '<code>C1</code> يرث private، فالعضو <code>v</code> داخلي ولا يصل إليه الخارج، لذلك كتبنا <code>read()</code>.', 'الفحص <code>is_convertible</code> يؤكد أن التحويل إلى الـ Base مسموح في الحالة الأولى فقط.'],
        why: 'الوراثة العامة تعني علاقة «is-a» التي يراها الجميع، والخاصة تعني أن الـ Base مجرد تفصيلة تنفيذ. الافتراضي المختلف يعكس هذا الفرق في النية.',
        notes: ['الأفضل أن تكتب <code>: public Base</code> صراحة في الحالتين.', 'سنشرح أنواع الوراثة وأثرها في الوحدة السادسة.'] },
      { t: 'code', level: 'ADVANCED', title: 'Aggregate و Trivial و Standard-layout', code: String.raw`#include <iostream>
#include <string>
#include <type_traits>
using namespace std;

struct Point { int x; int y; };               // بيانات سلبية
struct Named { string name; int id; };        // يحتوي نوعًا غير تافه
class  Guarded {
    int v;
public:
    explicit Guarded(int a) : v(a) {}
    int get() const { return v; }
};

int main() {
    Point p{3, 4};                            // تهيئة aggregate
    Named n{"Sara", 7};
    Guarded g(5);
    cout << p.x << "," << p.y << " " << n.name << n.id << " " << g.get() << endl;
    cout << boolalpha
         << is_aggregate_v<Point> << " "
         << is_aggregate_v<Guarded> << " "
         << is_trivial_v<Point> << " "
         << is_standard_layout_v<Point> << " "
         << is_trivial_v<Named> << endl;
}`,
        output: '3,4 Sara7 5\ntrue false true true false',
        steps: ['<code>Point</code> يحقق الشروط كلها: aggregate وtrivial وstandard-layout.', '<code>Named</code> aggregate (نستطيع كتابة <code>Named{"Sara", 7}</code>) لكنه ليس trivial لأن <code>std::string</code> له constructor وdestructor مخصصان.', '<code>Guarded</code> ليس aggregate بسبب وجود constructor وعضو private، فنُنشئه بالـ constructor فقط.', 'تُطبع نتائج الفحوص بالترتيب: true false true true false.'],
        why: 'معرفة هذه الخصائص تساعدك على قرار عملي: هل يجوز نسخ هذا النوع بالبايتات؟ هل يمكن تهيئته بالأقواس؟ هل هو مناسب للتبادل مع C؟',
        notes: ['<code>is_aggregate_v</code> متاح منذ C++17.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'رأس حزمة شبكية بحجم ثابت', code: String.raw`#include <cstdint>
#include <cstring>
#include <iostream>
using namespace std;

struct PacketHeader {
    uint16_t id;
    uint16_t length;
};
static_assert(sizeof(PacketHeader) == 4, "unexpected padding");

int main() {
    PacketHeader h{42, 128};

    unsigned char buffer[sizeof(PacketHeader)];
    memcpy(buffer, &h, sizeof h);             // آمن: النوع trivially copyable

    PacketHeader back{};
    memcpy(&back, buffer, sizeof back);

    cout << back.id << " " << back.length << " " << sizeof(PacketHeader) << endl;
}`,
        output: '42 128 4',
        steps: ['الـ struct يحوي أنواعًا صحيحة ذات عرض ثابت فقط، فهو مناسب كرأس حزمة أو ملف.', '<code>static_assert</code> يتأكد وقت الترجمة من عدم وجود padding غير متوقع، فيفشل البناء مبكرًا إن تغيرت المنصة.', 'نسخنا الـ struct إلى مخزن بايتات ثم عدنا ونسخناه إلى كائن جديد، فتطابقت القيم.'],
        why: 'هذا هو الاستخدام الأصيل للـ struct: وصف تخطيط ذاكرة بسيط يمكن تبادله مع C والشبكة والملفات.',
        notes: ['لو أضفنا <code>std::string</code> لما صح <code>memcpy</code> إطلاقًا.', 'ترتيب البايتات (endianness) مشكلة أخرى تحتاج معالجة في التبادل بين أجهزة مختلفة.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'اختيار الكلمة بحسب وجود Invariant', code: String.raw`#include <iostream>
using namespace std;

struct Color {                  // بيانات سلبية: أي قيمة مقبولة
    int r, g, b;
};

class Temperature {             // invariant: لا يوجد أقل من الصفر المطلق
    double kelvin_;
public:
    explicit Temperature(double k) : kelvin_(k < 0 ? 0 : k) {}
    double kelvin() const { return kelvin_; }
    double celsius() const { return kelvin_ - 273.15; }
};

int main() {
    Color c{255, 128, 0};
    Temperature t(-5);          // قيمة خاطئة: يصححها الـ class
    cout << c.r << " " << t.kelvin() << " " << t.celsius() << endl;
}`,
        output: '255 0 -273.15',
        steps: ['<code>Color</code> مجرد حزمة قيم، ولا يحتاج لحماية، فكلمة <code>struct</code> تعبر عن ذلك.', '<code>Temperature</code> له قاعدة يجب حراستها، فهو <code>class</code> بحقل private وconstructor يصحح القيمة.', 'تمرير -5 يُصحَّح إلى 0 كلفن، فتصبح الدرجة -273.15 مئوية.'],
        why: 'الكلمة تنقل النية: struct = «افعل بالبيانات ما شئت»، class = «تعامل معي عبر واجهتي».' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'struct مقابل class في C++', head: ['الجانب', 'struct', 'class'], rows: [
        ['الوصول الافتراضي للأعضاء', '<code>public</code>', '<code>private</code>'],
        ['الوراثة الافتراضية', '<code>public</code>', '<code>private</code>'],
        ['دوال وconstructors وvirtual', 'مدعومة', 'مدعومة'],
        ['Templates وoperators', 'مدعومة', 'مدعومة'],
        ['وجودها في لغة C', 'موجودة (بلا دوال)', 'غير موجودة'],
        ['الاستخدام العرفي', 'بيانات سلبية بلا invariants', 'كائنات بحالة محمية وسلوك'],
        ['قابل للتهيئة بـ <code>{}</code>', 'نعم إن كان aggregate', 'نعم إن كان aggregate (نادر)']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'network', t: 'رؤوس الحزم والملفات', h: 'تخطيط ثابت للبيانات يُنسخ بالبايتات أو يُمرَّر لمكتبة C: struct بحقول أساسية.' },
        { ic: 'shapes', t: 'الرسوميات', h: '<code>Vec3</code> و<code>Color</code> و<code>Rect</code>: بيانات بسيطة تُنشأ وتُنسخ بكثرة بلا قيود.' },
        { ic: 'bank', t: 'الحسابات والمال', h: 'رصيد، فاتورة، مخزون: class دائمًا، لأن هناك قواعد يجب ألا تُخرق.' },
        { ic: 'cpu', t: 'إعدادات البرنامج', h: 'struct للإعدادات (<code>width</code>, <code>height</code>, <code>vsync</code>) يُمرَّر بين الأجزاء بسهولة.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Point {
    int x, y;
};

int main() {
    Point p;
    p.x = 3;        // ✗ ERROR: x is private
}`, why: 'نسي المبرمج أن الوصول الافتراضي في <code>class</code> هو private. لأن <code>Point</code> بيانات سلبية فالأنسب أن يكون struct.', right: String.raw`struct Point {
    int x, y;
};

int main() {
    Point p{0, 0};
    p.x = 3;        // ✓ OK
}`, avoid: 'سمِّ بيانات الاستخدام العام بلا invariants باسم <code>struct</code>، وإن كتبت class فاكتب <code>public:</code> صراحة.' },
      { t: 'fix', wrong: String.raw`struct Account {
    double balance;                 // مكشوف للجميع
    void withdraw(double x) { balance -= x; }
};

int main() {
    Account a{100};
    a.balance = -999;               // ✗ يكسر الـ invariant
}`, why: 'استخدام struct لشيء له invariant يكشف الحالة، فيستطيع أي كود كسر قاعدة «الرصيد غير سالب». الكلمة هنا لا تتفق مع النية.', right: String.raw`class Account {
    double balance_ = 0;
public:
    explicit Account(double b) : balance_(b < 0 ? 0 : b) {}
    bool withdraw(double x) {
        if (x <= 0 || x > balance_) return false;
        balance_ -= x;
        return true;
    }
    double balance() const { return balance_; }
};`, avoid: 'اسأل نفسك: هل توجد قيم خاطئة لهذه البيانات؟ إن كان الجواب نعم فاجعله class واحمِ الحالة.' },
      { t: 'fix', wrong: String.raw`struct Record {
    std::string name;
    int id;
};

Record r{"Sara", 1};
char buf[sizeof(Record)];
memcpy(buf, &r, sizeof r);     // ✗ نسخ بايتات لنوع غير trivial`, why: '<code>std::string</code> يحتوي مؤشرات داخلية، ونسخ بايتاته لا ينتج نسخة سليمة، وقد ينتج double free لاحقًا.', right: String.raw`struct Record {
    std::string name;
    int id;
};

Record r{"Sara", 1};
Record copy = r;               // ✓ النسخ الصحيح عبر copy constructor`, avoid: 'استخدم <code>memcpy</code> فقط مع أنواع trivially copyable، وتأكد بـ <code>is_trivially_copyable_v</code>.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'اتبع العُرف: <code>struct</code> لبيانات بلا invariants، و<code>class</code> لكل ما له قاعدة تحتاج حماية.',
        'لا تخلط في نفس النوع بين حقول public وprivate؛ هذا مؤشر أن الاختيار خاطئ.',
        'اكتب محددات الوصول والوراثة صراحة بغض النظر عن الافتراضي.',
        'لا تضع منطقًا كثيرًا في struct. بضع دوال مساعدة تكفي.',
        'استخدم <code>static_assert</code> مع الأنواع التي يجب أن تحافظ على تخطيط ذاكرة معين.',
        'استخدم الـ aggregate initialization مع <code>struct</code> للإعدادات: واضحة وبلا constructors.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'الفرق الحقيقي بين <code>struct</code> و<code>class</code> في C++: الوصول الافتراضي (public/private) والوراثة الافتراضية (public/private).',
        'كل الميزات الأخرى مشتركة: الدوال، constructors، virtual، templates.',
        '<span class="en">Aggregate</span> يسمح بالتهيئة بـ <code>{}</code>، و<span class="en">Trivial + Standard-layout</span> يسمحان بالتبادل مع C ونسخ البايتات.',
        'العُرف الاحترافي: struct للبيانات السلبية، وclass للكائنات التي لها invariants.',
        'لا تنسخ بالبايتات أي نوع يحتوي أعضاء غير تافهة مثل <code>std::string</code>.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>struct Rect</code> فيه <code>w</code> و<code>h</code> من النوع <code>double</code>، ثم دالة حرة <code>double area(const Rect&amp; r)</code>. أنشئ مستطيلًا بتهيئة الأقواس واطبع مساحته.',
      hint: 'التهيئة بالأقواس: <code>Rect r{4, 5};</code>.',
      solution: { h: 'بيانات سلبية بلا قيود، فالأنسب struct مع دالة حرة.', code: String.raw`#include <iostream>
using namespace std;

struct Rect { double w, h; };
double area(const Rect& r) { return r.w * r.h; }

int main() {
    Rect r{4, 5};
    cout << area(r) << endl;    // 20
}` } },
    { type: 'thinking', level: 'متوسط', q: 'لديك الأنواع التالية: <code>ScreenSize</code> (عرض وارتفاع)، <code>Password</code> (نص يجب ألا يقل عن 8 محارف)، <code>NetworkHeader</code> (حقول بعرض ثابت)، <code>Stopwatch</code> (يبدأ ويتوقف). حدد لكل منها struct أم class مع التعليل.',
      hint: 'اسأل: هل توجد قيم خاطئة؟ هل هناك حالة داخلية تتغير بقواعد؟',
      solution: { h: '<code>ScreenSize</code> struct (أي قيم مقبولة). <code>Password</code> class (invariant: الطول ≥ 8). <code>NetworkHeader</code> struct (standard-layout للتبادل). <code>Stopwatch</code> class (حالة داخلية: يعمل أم متوقف، وعمليات تحكم).' } },
    { type: 'analysis', level: 'متقدم', q: 'ما نتيجة الكود التالي؟ وهل يتغير شيء لو استبدلنا <code>struct</code> بـ <code>class</code> مع <code>public:</code>؟',
      code: String.raw`struct A { int v = 1; };
struct B : A { int w = 2; };
class  C : A { public: int w = 3; };

int main() {
    B b; C c;
    std::cout << b.v + b.w + c.w;
}`,
      hint: 'تذكر أن الوراثة الخاصة تخفي أعضاء الـ Base عن الخارج.',
      solution: { h: 'الكود يترجم ويطبع 6: <code>b.v</code> (1) + <code>b.w</code> (2) + <code>c.w</code> (3). لم نصل لـ <code>c.v</code> لأنه غير متاح (وراثة private). لو كتبنا <code>c.v</code> لحدث خطأ ترجمة. لو غيّرنا <code>struct B</code> إلى <code>class B : A { public: int w = 2; }</code> لصار <code>b.v</code> غير متاح، فلا يترجم السطر.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الفرق الوحيد (الفرقان) بين <code>struct</code> و<code>class</code> في C++؟', options: ['struct لا يدعم الدوال', 'الوصول الافتراضي للأعضاء والوراثة الافتراضية', 'class فقط يدعم الوراثة', 'struct فقط يُخزَّن على الـ stack'], answer: 1,
      explain: 'في struct الأعضاء والوراثة public افتراضيًا، وفي class هما private. وكل ما عدا ذلك متطابق.',
      wrong: { 0: 'struct يدعم الدوال والـ constructors في C++.', 2: 'كلاهما يدعم الوراثة.', 3: 'مكان التخزين يتحدد بطريقة الإنشاء لا بالكلمة المستخدمة.' } },
    { type: 'mcq', q: 'متى يكون <code>struct</code> هو الاختيار العرفي الأنسب؟', options: ['عندما يحرس النوع قاعدة invariant', 'عندما نحتاج وراثة متعددة المستويات', 'عندما نمثل بيانات سلبية يقبل أي قيمة فيها', 'عندما نريد إخفاء كل الأعضاء'], answer: 2,
      explain: 'struct يعبر عن بيانات بسيطة مكشوفة. وكلما وُجدت قاعدة يجب حمايتها صار class أنسب.',
      wrong: { 0: 'وجود invariant يستدعي class بحالة private.', 1: 'لا علاقة لعدد مستويات الوراثة بالاختيار.', 3: 'إخفاء الأعضاء هو الافتراضي في class.' } },
    { type: 'tf', q: 'يمكن لـ <code>struct</code> في C++ أن يحتوي على constructor ودوال أعضاء ودوال virtual.', answer: true, explain: 'struct في C++ نوع كامل الميزات، والفرق مع class محصور في الافتراضيات.' },
    { type: 'tf', q: 'نسخ كائن يحتوي <code>std::string</code> باستخدام <code>memcpy</code> آمن ما دام نوعه struct.', answer: false, explain: 'الكلمة struct لا تجعل النوع trivial. string يملك مؤشرات داخلية فالنسخ بالبايتات سلوك غير معرّف.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`struct A { int v = 1; };
class B {
    int v = 2;
public:
    int get() const { return v; }
};

int main() {
    A a;
    B b;
    a.v += 5;
    cout << a.v + b.get();
}`, options: ['8', '6', '7', 'خطأ ترجمة'], answer: 0,
      explain: 'a.v يصبح 6، وb.get() ترجع 2، فالمجموع 8. لم نصل لـ v الخاصة في b إلا عبر الدالة.',
      wrong: { 1: 'نسيت إضافة قيمة b.get() وهي 2.', 2: 'a.v بعد الإضافة 6 وليس 5.', 3: 'لا يوجد وصول لعضو private من الخارج في الكود.' } },
    { type: 'error', q: 'لماذا لا يترجم هذا الكود؟', code: String.raw`class Account {
    double balance;
};

int main() {
    Account a;
    a.balance = 5;
}`, options: ['لأن double لا يصلح كنوع لعضو', 'لأن balance private افتراضيًا في class', 'لأن Account كلمة محجوزة', 'لا يوجد خطأ'], answer: 1,
      explain: 'لم نكتب محدد وصول، فالأعضاء private في class ولا يصل إليها <code>main</code>. الحل: <code>public:</code> أو constructor ودوال، أو استخدام struct.',
      wrong: { 0: 'double نوع صالح.', 2: 'ليست كلمة محجوزة.', 3: 'الخطأ موجود في سطر الإسناد.' } },
    { type: 'complete', q: 'أكمل لجعل الأعضاء مكشوفة افتراضيًا:', code: String.raw`____ Point {
    int x;
    int y;
};`, accepted: ['struct'], explain: 'كلمة <code>struct</code> تجعل الأعضاء public افتراضيًا وتسمح بالتهيئة <code>Point p{1, 2};</code>.' },
    { type: 'analysis', q: 'ما الذي يؤكده <code>static_assert(sizeof(PacketHeader) == 4, ...)</code> في تعريف رأس الحزمة؟', code: String.raw`struct PacketHeader {
    std::uint16_t id;
    std::uint16_t length;
};
static_assert(sizeof(PacketHeader) == 4, "padding");`,
      options: ['أن الكائن سيُنشأ على الـ heap', 'أن حجم الـ struct وتخطيطه كما نتوقع على هذه المنصة', 'أن الـ struct أصبح class', 'أن الدوال أُضيفت إليه'], answer: 1,
      explain: 'يتحقق وقت الترجمة من عدم وجود padding غير متوقع، فيفشل البناء مبكرًا إن اختلف تخطيط الذاكرة.',
      wrong: { 0: 'لا علاقة له بمكان التخزين.', 2: 'static_assert لا يغير نوع التعريف.', 3: 'لا يضيف دوالًا.' } },
    { type: 'thinking', q: 'تصمم نوعًا لتمثيل ساعة اليوم (<code>hour</code> بين 0 و23، <code>minute</code> بين 0 و59). ما الأنسب؟', options: ['struct بحقلين public بلا تحقق', 'class بحقول private وconstructor يتحقق من الحدود', 'struct مع ملف .cpp فقط', 'متغيران عامان منفصلان'], answer: 1,
      explain: 'يوجد invariant واضح (الحدود)، فنحميه بـ class يتحقق عند الإنشاء والتعديل.',
      wrong: { 0: 'يسمح بقيم خاطئة مثل 99:99.', 2: 'تقسيم الملفات لا يحمي القيم.', 3: 'يعيدنا للبيانات المتناثرة غير المحمية.' } }
  ]
};
