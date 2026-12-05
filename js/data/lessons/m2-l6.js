/* Module 02 — Lesson 06: Accessing Class Members */
window.LESSONS['m2-l6'] = {
  ar: 'الوصول إلى أعضاء الـ Class (النقطة والسهم)',
  meta: { min: 28, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'أنشأنا كائنات وخزّنا فيها بيانات، وكتبنا <code>s.name</code> و<code>s.print()</code> أكثر من مرة دون أن نتوقف عند السؤال: <strong>ما الذي يحدد الصيغة الصحيحة للوصول؟</strong> في C++ لا نصل للعضو بطريقة واحدة؛ فهناك العامل النقطة <code>.</code> والعامل السهم <code>-&gt;</code>، والاختيار بينهما يعتمد على <strong>ما الذي نملكه في يدنا</strong>: كائنًا أم مرجعًا أم مؤشرًا.' },
      { t: 'p', h: 'وهناك سؤال ثانٍ لا يقل أهمية: <strong>من أين</strong> نصل؟ الكود الموجود داخل دوال الـ class يصل لأعضائه بالاسم المجرد، أما الكود الخارجي فيحتاج كائنًا يمر عبره. في هذا الدرس نفكك هذين السؤالين، ونرى الأخطاء التي تنتج عن الخلط بينهما، وعلى رأسها المؤشر الفارغ (<span class="en">null pointer</span>) والمؤشر المعلّق (<span class="en">dangling pointer</span>).' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'اختيار العامل الصحيح (<code>.</code> أو <code>-&gt;</code>) بحسب نوع المتغير الذي بين يديك.',
        'شرح العلاقة بين <code>p-&gt;x</code> و<code>(*p).x</code> ولماذا لا نحذف الأقواس.',
        'التمييز بين الوصول من داخل الـ class (بالاسم المجرد) والوصول من خارجه (عبر كائن).',
        'تمرير الكائنات للدوال بالقيمة وبالمرجع وبالمؤشر وتوقع أثر كل منها على الكائن الأصلي.',
        'تجنّب أخطاء المؤشر الفارغ والمؤشر المعلّق عند الوصول للأعضاء.',
        'التعرف على فكرة المؤشر إلى عضو (<span class="en">pointer to member</span>) بصورة مختصرة.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'العامل النقطة والعامل السهم' },
      { t: 'def', term: 'Member access operator .', h: 'يُستخدم عندما يكون الطرف الأيسر <strong>كائنًا</strong> أو <strong>مرجعًا</strong> إلى كائن: <code>s.name</code> و<code>r.print()</code>.' },
      { t: 'def', term: 'Arrow operator -&gt;', h: 'يُستخدم عندما يكون الطرف الأيسر <strong>مؤشرًا</strong> إلى كائن: <code>p-&gt;name</code>. يتبع العنوان المخزَّن في المؤشر ثم يصل إلى العضو.' },
      { t: 'p', h: 'السهم ليس عاملًا جديدًا بالمعنى العميق؛ إنه <strong>اختصار</strong>: <code>p-&gt;name</code> تعني بالضبط <code>(*p).name</code>. أي: فكّ المؤشر أولًا لنحصل على الكائن، ثم استخدم النقطة عليه.' },
      { t: 'table', cap: 'أي عامل أستخدم؟', head: ['ما الذي أملكه؟', 'مثال تعريف', 'الوصول', 'ملاحظة'], rows: [
        ['كائن (object)', '<code>Student s;</code>', '<code>s.name</code>', 'الحالة الأبسط'],
        ['مرجع (reference)', '<code>Student&amp; r = s;</code>', '<code>r.name</code>', 'المرجع اسم بديل، فنستعمل النقطة'],
        ['مؤشر (pointer)', '<code>Student* p = &amp;s;</code>', '<code>p-&gt;name</code>', 'يجب أن يكون صالحًا وغير فارغ'],
        ['مؤشر ذكي (smart pointer)', '<code>unique_ptr&lt;Student&gt; u;</code>', '<code>u-&gt;name</code>', 'يتصرف كمؤشر عادي في الوصول'],
        ['مكرِّر (iterator)', '<code>auto it = v.begin();</code>', '<code>it-&gt;name</code>', 'المكرِّر يحاكي المؤشر']
      ]},
      { t: 'h3', h: 'من الداخل ومن الخارج' },
      { t: 'p', h: 'داخل دالة عضو، يمكنك كتابة اسم العضو مجردًا: <code>name</code> أو <code>print()</code>. السبب أن المترجم يفهمها ضمنيًا على أنها <code>this-&gt;name</code> (سنفصل المؤشر <code>this</code> في درس مستقل). أما خارج الـ class فلا يوجد «كائن ضمني»، فلا بد أن تذكر الكائن صراحة.' },
      { t: 'callout', k: 'key', title: 'قاعدة اختيار سريعة', h: 'انظر إلى <strong>نوع الطرف الأيسر</strong> فقط: إن كان مؤشرًا (أو شيئًا يتصرف كمؤشر) فالسهم، وإلا فالنقطة. لا يهم كيف أُنشئ الكائن (stack أم heap).' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'لماذا الأقواس في (*p).name ضرورية؟' },
      { t: 'p', h: 'العامل النقطة أعلى أولوية من العامل <code>*</code>. لذلك <code>*p.name</code> تُفهم على أنها <code>*(p.name)</code> أي «فك المؤشر الذي اسمه <code>name</code> داخل p»، وهذا خطأ لأن <code>p</code> مؤشر ولا يملك عضوًا بهذا الاسم. السهم وُجد تحديدًا لتفادي هذه الكتابة المرهقة.' },
      { t: 'h3', h: 'أثر طريقة التمرير على الكائن الأصلي' },
      { t: 'ul', items: [
        '<strong>بالقيمة:</strong> تُنشأ <em>نسخة</em> من الكائن. أي تعديل يقع على النسخة ويختفي بانتهاء الدالة.',
        '<strong>بالمرجع:</strong> الدالة تعمل على الكائن نفسه. التعديل يظهر في الأصل. استخدم <code>const&amp;</code> إن لم تكن تنوي التعديل.',
        '<strong>بالمؤشر:</strong> مثل المرجع في الأثر، لكنه قد يكون فارغًا، فعلى الدالة أن تتحقق منه (أو تضع شرطًا مسبقًا واضحًا).'
      ]},
      { t: 'h3', h: 'المؤشر الفارغ والمؤشر المعلّق' },
      { t: 'ul', items: [
        '<strong>Null pointer:</strong> مؤشر قيمته <code>nullptr</code>. الوصول لعضو عبره سلوك غير معرّف (<span class="en">undefined behavior</span>) وغالبًا ينتهي بانهيار البرنامج.',
        '<strong>Dangling pointer:</strong> مؤشر كان يشير إلى كائن ثم انتهى عمر هذا الكائن (خرج من نطاقه أو حُذف). المؤشر لا «يعرف» ذلك، والوصول عبره سلوك غير معرّف أيضًا، وقد يبدو أحيانًا أنه يعمل مما يجعل الخطأ أخطر.'
      ]},
      { t: 'callout', k: 'warn', title: 'الخطر الصامت', h: 'السلوك غير المعرّف لا يعني «انهيارًا مضمونًا». قد يطبع قيمة قديمة صحيحة اليوم، ويفسد بياناتك غدًا. لا تعتمد على «جرّبته وعمل».' },
      { t: 'h3', h: 'المؤشر إلى عضو (للاطلاع)' },
      { t: 'p', h: 'يمكن في C++ تخزين «موضع عضو» داخل متغير: <code>double Circle::*pm = &amp;Circle::r;</code>. هذا المتغير لا يشير إلى كائن بعينه، بل إلى <em>عضو من الـ class</em>، ونطبّقه على كائن بالعاملين <code>.*</code> (مع الكائن) و<code>-&gt;*</code> (مع المؤشر). استخدامه نادر في الكود اليومي، لكنه يوضح أن العضو له «هوية» مستقلة عن أي كائن. سنكتفي بمثال واحد في الأمثلة المتقدمة.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm2b-dot-arrow', title: 'كائن ومرجع ومؤشر يصلون إلى نفس العضو', cap: 'المرجع اسم بديل فيأخذ النقطة، والمؤشر عنوان فيأخذ السهم، والسهم اختصار لـ (*p).name.' },
      { t: 'diagram', id: 'object-anatomy', title: 'تذكير: الكائن يستقبل رسائل من الخارج', cap: 'استدعاء car1.brake() هو وصول لعضو عبر كائن من خارج الـ class.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'نقطة وسهم ومرجع على نفس الكائن', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Student {
public:
    int id = 0;
    string name;
    void print() const { cout << id << " " << name << endl; }
};

int main() {
    Student s;
    s.id = 101;
    s.name = "Sara";

    Student* p = &s;          // مؤشر إلى s
    p->id = 102;              // السهم مع المؤشر
    (*p).name = "Sarah";      // نفس الشيء بالصيغة الطويلة

    s.print();
    p->print();

    Student& r = s;           // مرجع (اسم بديل)
    r.id = 103;               // النقطة مع المرجع
    s.print();
}`,
        output: '102 Sarah\n102 Sarah\n103 Sarah',
        steps: ['<code>s</code> كائن، فنصل لأعضائه بالنقطة.', '<code>p</code> يحمل عنوان <code>s</code>؛ <code>p-&gt;id</code> تغيّر <code>s.id</code> نفسه وليس نسخة.', '<code>(*p).name</code> تعطي نفس أثر <code>p-&gt;name</code>؛ الأقواس لازمة لأن النقطة أعلى أولوية.', '<code>r</code> مرجع إلى <code>s</code>، فتعديل <code>r.id</code> يظهر في <code>s</code> مباشرة.', 'ثلاث طرق مختلفة (كائن، مؤشر، مرجع) والكائن في الذاكرة واحد.'],
        why: 'أردنا أن نرى أن الاختلاف في «الكيفية التي نصل بها» لا في «ما نصل إليه»: كل الطرق تنتهي عند نفس العضو في نفس الكائن.',
        notes: ['<code>print()</code> معلّمة <code>const</code> لأنها لا تغيّر الكائن، وهذا يسمح باستدعائها حتى على كائنات ثابتة.', 'تهيئة المؤشر بـ <code>&amp;s</code> تعني «عنوان s» وليست مرجعًا.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'التمرير: بالقيمة وبالمرجع وبالمؤشر', code: String.raw`#include <iostream>
using namespace std;

class Counter {
public:
    int n = 0;
    void inc() { ++n; }
};

void byValue(Counter c)  { c.inc(); }                // يعدّل نسخة
void byRef(Counter& c)   { c.inc(); }                // يعدّل الأصل
void byPtr(Counter* c)   { if (c) c->inc(); }        // يعدّل الأصل بشرط عدم الفراغ

int main() {
    Counter c;
    byValue(c);        cout << c.n << " ";
    byRef(c);          cout << c.n << " ";
    byPtr(&c);         cout << c.n << " ";
    byPtr(nullptr);    cout << c.n << endl;
}`,
        output: '0 1 2 2',
        steps: ['<code>byValue</code> تستقبل نسخة، فزيادة النسخة لا تغيّر <code>c</code> (يبقى 0).', '<code>byRef</code> تعمل على <code>c</code> نفسه فيصبح 1.', '<code>byPtr(&amp;c)</code> تصل لـ <code>c</code> عبر عنوانه فيصبح 2.', '<code>byPtr(nullptr)</code> لا تفعل شيئًا بفضل الفحص <code>if (c)</code>؛ فلو حُذف الفحص لانهار البرنامج.'],
        why: 'الدالة التي تقبل مؤشرًا يجب أن تحدد موقفها من الفراغ: إما أن تفحص، أو أن توثّق أنه ممنوع. أما المرجع فلا يكون فارغًا في الاستخدام السليم، وهذا سبب تفضيله حين لا نحتاج فراغًا.' },
      { t: 'code', level: 'ADVANCED', title: 'مؤشرات ذكية ومكرِّرات ومؤشر إلى عضو', code: String.raw`#include <iostream>
#include <memory>
#include <vector>
using namespace std;

class Circle {
public:
    double r = 1;
    double area() const { return 3.14159 * r * r; }
};

int main() {
    auto c = make_unique<Circle>();          // كائن على الـ heap
    c->r = 2;                                // السهم مع المؤشر الذكي
    cout << c->area() << endl;

    vector<Circle> v(2);
    v[1].r = 3;
    for (auto it = v.begin(); it != v.end(); ++it)
        cout << it->r << " ";                // السهم مع المكرِّر
    cout << endl;

    double Circle::*pm = &Circle::r;         // مؤشر إلى عضو بيانات
    Circle k;
    k.*pm = 4;                               // .* مع الكائن
    Circle* kp = &k;
    cout << kp->*pm << endl;                 // ->* مع المؤشر

    double (Circle::*fn)() const = &Circle::area;   // مؤشر إلى دالة عضو
    cout << (k.*fn)() << endl;
}`,
        output: '12.5664\n1 3\n4\n50.2654',
        steps: ['<code>make_unique</code> ينشئ كائنًا ويدير حذفه تلقائيًا، ونصل إليه بالسهم مثل أي مؤشر.', 'المكرِّر <code>it</code> يتصرف كمؤشر إلى العنصر، فنكتب <code>it-&gt;r</code>.', '<code>pm</code> يخزن «العضو r من Circle» وليس عنوان كائن؛ يلزمه كائن عند الاستخدام.', 'الأقواس في <code>(k.*fn)()</code> ضرورية لأن الاستدعاء <code>()</code> أعلى أولوية من <code>.*</code>.'],
        why: 'ليس الهدف أن تستعمل المؤشر إلى عضو يوميًا، بل أن تدرك أن عبارة مثل <code>-&gt;</code> تعمل مع أي شيء يتصرف كمؤشر (smart pointers والمكرِّرات)، وأن العضو نفسه كيان يمكن الإشارة إليه.',
        notes: ['<code>Circle::*pm</code> متاحة للأعضاء العامة (public) فقط من خارج الـ class؛ سنفهم السبب في درس private.', 'الناتج يعتمد على دقة العرض الافتراضية في <code>cout</code> (ست خانات معنوية).'] },
      { t: 'code', level: 'REAL-WORLD', title: 'دالة تبحث وتُرجع مؤشرًا (قد يكون فارغًا)', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Product {
public:
    string name;
    double price = 0;
};

// ترجع مؤشرًا إلى أرخص منتج، أو nullptr إن كانت القائمة فارغة
const Product* findCheapest(const vector<Product>& v) {
    if (v.empty()) return nullptr;
    const Product* best = &v[0];
    for (const auto& p : v)
        if (p.price < best->price) best = &p;
    return best;
}

int main() {
    vector<Product> items{{"Pen", 5}, {"Book", 80}, {"Bag", 300}};
    if (const Product* c = findCheapest(items))
        cout << "Cheapest: " << c->name << " (" << c->price << ")" << endl;

    vector<Product> none;
    if (!findCheapest(none)) cout << "No products" << endl;
}`,
        output: 'Cheapest: Pen (5)\nNo products',
        steps: ['الدالة تُرجع <code>const Product*</code> لتتفادى النسخ ولتمنع المتصل من تعديل المنتج.', 'تعيد <code>nullptr</code> لتعبر عن «لا يوجد شيء»، والمتصل ملزم بالفحص قبل الوصول.', 'المتغير <code>c</code> معرّف داخل <code>if</code> فلا يُستخدم إلا إذا كان غير فارغ.', 'داخل الحلقة <code>best-&gt;price</code> سهم لأن <code>best</code> مؤشر، و<code>p.price</code> نقطة لأن <code>p</code> مرجع.'],
        why: 'هذا نمط واقعي: دوال البحث تحتاج طريقة للتعبير عن «لم أجد». المؤشر الفارغ يؤدي الغرض، بشرط أن يلتزم المتصل بالفحص. (في C++17 يمكن استخدام <code>std::optional</code> بديلًا أوضح.)',
        notes: ['لا تُرجع مؤشرًا أو مرجعًا إلى متغير محلي داخل الدالة؛ هنا نُرجع عنوان عنصر داخل vector يملكه المتصل فهو آمن ما دام الـ vector حيًّا ولم يُعدَّل حجمه.', 'إضافة عناصر إلى الـ vector قد تنقل عناصره في الذاكرة فتصبح المؤشرات السابقة معلّقة.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'التمرير بالقيمة مقابل المرجع مقابل المؤشر', head: ['', 'بالقيمة', 'بالمرجع', 'بالمؤشر'], rows: [
        ['التوقيع', '<code>f(Counter c)</code>', '<code>f(Counter&amp; c)</code>', '<code>f(Counter* c)</code>'],
        ['أثره على الأصل', 'لا يتغير', 'يتغير', 'يتغير'],
        ['التكلفة', 'نسخ كامل', 'لا نسخ', 'لا نسخ (نسخ عنوان فقط)'],
        ['الفراغ', 'غير وارد', 'لا يكون فارغًا عادة', 'قد يكون nullptr'],
        ['الوصول داخل الدالة', '<code>c.n</code>', '<code>c.n</code>', '<code>c-&gt;n</code>'],
        ['متى أستخدمه؟', 'كائن صغير أو أحتاج نسخة', 'الخيار الافتراضي (<code>const&amp;</code> للقراءة)', 'عندما يكون «لا شيء» قيمة مقبولة']
      ]},
      { t: 'table', cap: 'النقطة مقابل السهم', head: ['', 'النقطة .', 'السهم -&gt;'], rows: [
        ['الطرف الأيسر', 'كائن أو مرجع', 'مؤشر (أو smart pointer / iterator)'],
        ['المكافئ', '—', '<code>(*p).x</code>'],
        ['الخطأ الشائع', 'استخدامها مع مؤشر', 'استخدامها مع مؤشر فارغ أو معلّق']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'cart', t: 'قوائم المنتجات', h: 'تُمرَّر القوائم والمنتجات عادة بـ <code>const&amp;</code>، وتُرجَع نتائج البحث كمؤشرات قد تكون فارغة.' },
        { ic: 'building', t: 'واجهات المستخدم', h: 'عناصر النافذة تُخزَّن غالبًا كمؤشرات ذكية، ويُستدعى سلوكها عبر <code>-&gt;</code>.' },
        { ic: 'bank', t: 'نظام بنكي', h: 'دوال التحويل تأخذ حسابين بالمرجع لتعديل الأصلين لا نسختين.' },
        { ic: 'cpu', t: 'مكتبة C++ القياسية', h: 'المكرِّرات (<code>it-&gt;x</code>) هي أشهر استخدام للسهم مع حاويات STL.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`Student s;
Student* p = &s;
p.id = 5;          // ✗ ERROR: p is a pointer
s->id = 5;         // ✗ ERROR: s is not a pointer`, why: 'عكس العاملين: <code>p</code> مؤشر فيحتاج السهم، و<code>s</code> كائن فيحتاج النقطة. يرفض المترجم الصيغتين برسالة تقول إن النوع «pointer» أو «not a pointer».', right: String.raw`Student s;
Student* p = &s;
p->id = 5;         // ✓ مؤشر ← سهم
s.id = 5;          // ✓ كائن ← نقطة`, avoid: 'قبل أن تكتب العامل اسأل: ما نوع الطرف الأيسر؟ ولا تعتمد على الحدس.' },
      { t: 'fix', wrong: String.raw`Student* p = nullptr;
cout << p->name;        // ✗ undefined behavior: null pointer
Student* q;             // غير مهيّأ
q->id = 3;              // ✗ undefined behavior: عنوان عشوائي`, why: 'الوصول عبر مؤشر فارغ أو غير مهيّأ يقرأ أو يكتب في عنوان لا يملكه البرنامج، فيحدث انهيار أو إفساد صامت للبيانات.', right: String.raw`Student* p = nullptr;
if (p) cout << p->name;     // ✓ فحص قبل الاستخدام

Student s;
Student* q = &s;            // ✓ مؤشر مهيّأ بعنوان صالح
q->id = 3;`, avoid: 'هيّئ كل مؤشر عند تعريفه (بعنوان صالح أو <code>nullptr</code>)، وافحصه قبل الوصول إن كان الفراغ ممكنًا، أو فضّل المراجع حين لا يكون الفراغ ممكنًا.' },
      { t: 'fix', wrong: String.raw`Student* makeStudent() {
    Student s;
    s.id = 7;
    return &s;          // ✗ عنوان متغير محلي سيُدمَّر
}
int main() {
    Student* p = makeStudent();
    cout << p->id;      // ✗ dangling pointer: undefined behavior
}`, why: 'المتغير <code>s</code> يعيش في نطاق الدالة فقط. عند خروجها يُهدم الكائن، ويبقى المؤشر يحمل عنوانًا لم يعد صالحًا.', right: String.raw`Student makeStudent() {
    Student s;
    s.id = 7;
    return s;           // ✓ نُرجع نسخة (أو move) بقيمة صحيحة
}
int main() {
    Student s = makeStudent();
    cout << s.id;
}`, avoid: 'لا تُرجع عنوان أو مرجع متغير محلي. أرجع بالقيمة، أو استخدم <code>unique_ptr</code> إن احتجت كائنًا على الـ heap.' },
      { t: 'fix', wrong: String.raw`Student* p = &s;
cout << *p.name;        // ✗ ERROR: يُفهم كـ *(p.name)`, why: 'النقطة أعلى أولوية من <code>*</code>، فيحاول المترجم قراءة <code>p.name</code> أولًا ثم فك مؤشر النتيجة.', right: String.raw`cout << (*p).name;      // ✓
cout << p->name;        // ✓ الأفضل`, avoid: 'استخدم السهم دائمًا مع المؤشرات، ولا تكتب <code>*p.x</code> أبدًا.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'مرّر الكائنات بـ <code>const&amp;</code> للقراءة وبـ <code>&amp;</code> للتعديل، واحتفظ بالمؤشرات للحالات التي يكون فيها «لا شيء» قيمة مقبولة.',
        'هيّئ كل مؤشر عند التعريف، ولا تترك مؤشرًا بلا قيمة.',
        'لا تُرجع مؤشرًا أو مرجعًا إلى متغير محلي.',
        'فضّل المؤشرات الذكية (<code>unique_ptr</code> وغيرها) على <code>new/delete</code> اليدوي.',
        'عند إرجاع مؤشر من دالة بحث، وثّق أنه قد يكون <code>nullptr</code> وافحصه عند الاستدعاء.',
        'داخل دوال الـ class اكتب أسماء الأعضاء مجردة، ولا تكتب <code>this-&gt;</code> إلا عند الحاجة (تعارض أسماء مثلًا).'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'النقطة مع الكائن والمرجع، والسهم مع المؤشر وما يتصرف كمؤشر.',
        '<code>p-&gt;x</code> تساوي <code>(*p).x</code>، والأقواس لازمة لأن النقطة أعلى أولوية من <code>*</code>.',
        'داخل دوال الـ class نصل للأعضاء بأسمائها، وخارجه لا بد من كائن.',
        'التمرير بالقيمة ينسخ، وبالمرجع أو المؤشر يعدّل الأصل.',
        'الوصول عبر مؤشر فارغ أو معلّق سلوك غير معرّف، فهيّئ المؤشرات وافحصها ولا تُرجع عناوين متغيرات محلية.',
        'المؤشر إلى عضو (<code>Class::*</code>) يشير إلى «عضو» لا إلى كائن، ويُطبَّق بـ <code>.*</code> و<code>-&gt;*</code>.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'عرّف <code>class Rectangle</code> بعضوين عامين <code>w</code> و<code>h</code>، ثم اكتب دالة <code>void scale(Rectangle* r, double k)</code> تضرب البعدين في <code>k</code> بشرط أن يكون المؤشر غير فارغ، وجرّبها في <code>main</code>.',
      hint: 'استخدم السهم داخل الدالة، وافحص <code>if (r)</code> قبل التعديل.',
      solution: { h: 'الدالة تعمل على الكائن الأصلي لأننا مررنا عنوانه، وتتجاهل <code>nullptr</code> بأمان.', code: String.raw`#include <iostream>
using namespace std;

class Rectangle {
public:
    double w = 0, h = 0;
};

void scale(Rectangle* r, double k) {
    if (!r) return;
    r->w *= k;
    r->h *= k;
}

int main() {
    Rectangle a;
    a.w = 2; a.h = 3;
    scale(&a, 2);
    scale(nullptr, 5);
    cout << a.w << "x" << a.h << endl;   // 4x6
}` } },
    { type: 'practical', level: 'متوسط', q: 'اكتب نسخة ثانية من الدالة السابقة تأخذ <code>Rectangle&amp;</code> بدل المؤشر، ثم اشرح في تعليق متى تفضّل المرجع ومتى المؤشر.',
      hint: 'مع المرجع تكتب <code>r.w *= k;</code> بالنقطة ولا حاجة لفحص الفراغ.',
      solution: { h: 'المرجع يلغي احتمال الفراغ ويجعل الكود أبسط؛ والمؤشر يلزم فقط عندما نريد التعبير عن «لا يوجد كائن».', code: String.raw`void scale(Rectangle& r, double k) {
    r.w *= k;
    r.h *= k;
}
// المرجع: الكائن موجود دائمًا، صيغة أبسط.
// المؤشر: عندما يكون "لا يوجد كائن" حالة مقبولة (nullptr).` } },
    { type: 'analysis', level: 'متقدم', q: 'ما المشكلة في الكود التالي؟ وكيف تصلحه بطريقتين مختلفتين؟',
      code: String.raw`const Product* best(vector<Product> v) {
    const Product* b = &v[0];
    for (const auto& p : v) if (p.price < b->price) b = &p;
    return b;
}`,
      hint: 'ما الذي يحدث لـ <code>v</code> عند نهاية الدالة؟ وماذا لو كان فارغًا؟',
      solution: { h: '<code>v</code> مُمرَّر <strong>بالقيمة</strong> فهو نسخة محلية تُدمَّر عند الخروج، فيُرجع الكود مؤشرًا معلّقًا. كما أن <code>&amp;v[0]</code> على vector فارغ سلوك غير معرّف. الإصلاح: (1) تمرير <code>const vector&lt;Product&gt;&amp;</code> مع فحص الفراغ وإرجاع <code>nullptr</code>، أو (2) إرجاع نسخة من المنتج (أو <code>optional&lt;Product&gt;</code>) بدل مؤشر.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'لديك <code>Student* p = &amp;s;</code>. أي سطر يصل بشكل صحيح إلى العضو <code>id</code>؟', options: ['<code>p.id</code>', '<code>p-&gt;id</code>', '<code>*p.id</code>', '<code>&amp;p.id</code>'], answer: 1,
      explain: 'المتغير <code>p</code> مؤشر، فنستعمل السهم: <code>p-&gt;id</code> وهو يساوي <code>(*p).id</code>.',
      wrong: { 0: 'النقطة تُستخدم مع كائن أو مرجع، أما <code>p</code> فمؤشر.', 2: 'تُفهم كـ <code>*(p.id)</code> بسبب أولوية العوامل، وهذا خطأ.', 3: 'هذا عنوان وليس وصولًا لقيمة العضو، وهو أيضًا يستخدم نقطة مع مؤشر.' } },
    { type: 'mcq', q: 'ما أثر تمرير كائن <strong>بالقيمة</strong> إلى دالة تعدّل عضوًا فيه؟', options: ['يتغير الكائن الأصلي', 'يتغير نسخة محلية فقط', 'يحدث خطأ ترجمة دائمًا', 'يتغير الأصل إن كان العضو public'], answer: 1,
      explain: 'التمرير بالقيمة ينشئ نسخة، فالتعديل يقع عليها وتختفي مع انتهاء الدالة.',
      wrong: { 0: 'هذا يحدث مع المرجع أو المؤشر فقط.', 2: 'الكود سليم ويُترجم.', 3: 'مستوى الوصول لا علاقة له بنسخ الكائن.' } },
    { type: 'tf', q: 'يمكن استخدام السهم <code>-&gt;</code> مع <code>unique_ptr</code> للوصول إلى أعضاء الكائن الذي يديره.', answer: true,
      explain: 'المؤشرات الذكية والمكرِّرات تحاكي المؤشر العادي، فتدعم العامل <code>-&gt;</code>.' },
    { type: 'tf', q: 'الوصول إلى عضو عبر مؤشر يساوي <code>nullptr</code> يطبع قيمة صفر بأمان.', answer: false,
      explain: 'هذا سلوك غير معرّف (undefined behavior): قد ينهار البرنامج أو يفسد البيانات، ولا توجد قيمة «آمنة» مضمونة.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`class A {
public:
    int v = 1;
};
int main() {
    A a;
    A* p = &a;
    A& r = a;
    p->v += 2;
    r.v *= 3;
    A b = a;
    b.v = 0;
    cout << a.v << " " << b.v;
}`, options: ['3 0', '9 0', '9 9', '0 0'], answer: 1,
      explain: 'الزيادة عبر المؤشر تجعل <code>v = 3</code>، ثم الضرب عبر المرجع يجعلها 9. بعدها <code>b</code> نسخة مستقلة، فتصفيرها لا يغيّر <code>a</code>.',
      wrong: { 0: 'نسيت الضرب في 3 عبر المرجع.', 2: 'خلطت بين <code>b</code> والأصل؛ <code>A b = a;</code> ينشئ نسخة مستقلة.', 3: 'لا يتأثر <code>a</code> بتعديل النسخة.' } },
    { type: 'error', q: 'ما الخطأ في هذا الكود؟', code: String.raw`Student* makeOne() {
    Student s;
    s.id = 1;
    return &s;
}`, options: ['لا يجوز إرجاع مؤشر من دالة', 'يُرجع عنوان متغير محلي يُهدم عند نهاية الدالة (dangling pointer)', 'يجب كتابة <code>s-&gt;id</code>', 'لا يوجد خطأ'], answer: 1,
      explain: 'المتغير <code>s</code> ينتهي عمره عند الخروج من الدالة، فيصير المؤشر المُرجَع معلّقًا والوصول عبره سلوك غير معرّف.',
      wrong: { 0: 'يجوز إرجاع المؤشرات؛ المشكلة فيما يشير إليه.', 2: '<code>s</code> كائن فتصح النقطة، ولا علاقة لذلك بالخطأ.', 3: 'يوجد خطأ خطير حتى لو ترجم الكود.' } },
    { type: 'complete', q: 'أكمل لتصل إلى العضو عبر المؤشر <code>p</code> دون استخدام السهم:', code: String.raw`cout << ____.name;`, accepted: ['(*p)'], explain: 'نفك المؤشر أولًا بين أقواس ثم نستخدم النقطة: <code>(*p).name</code>. الأقواس لازمة بسبب أولوية العوامل.' },
    { type: 'analysis', q: 'لماذا تُفضَّل الدالة <code>void show(const Product&amp; p)</code> على <code>void show(Product p)</code> للكائنات الكبيرة؟', options: ['لأنها تسمح بتعديل الأصل', 'لأنها تتجنب نسخ الكائن وتمنع تعديله', 'لأنها أسرع في الترجمة فقط', 'لا فرق بينهما'], answer: 1,
      explain: 'المرجع الثابت لا ينسخ الكائن ولا يسمح بتعديله، فهو الأكفأ والأوضح للقراءة فقط.',
      wrong: { 0: 'المرجع الثابت يمنع التعديل ولا يسمح به.', 2: 'الفرق في وقت التشغيل (تكلفة النسخ) لا في الترجمة.', 3: 'يوجد فرق في التكلفة وفي ما يسمح به المترجم.' } },
    { type: 'thinking', q: 'دالة بحث قد لا تجد النتيجة. أي توقيع يعبّر عن ذلك بوضوح وبساطة؟', options: ['<code>Product&amp; find(...)</code> وتُرجع مرجعًا إلى متغير محلي عند الفشل', '<code>const Product* find(...)</code> وتُرجع <code>nullptr</code> عند الفشل ويفحصها المتصل', '<code>Product find(...)</code> وتُرجع كائنًا فارغًا غامضًا دون إشارة', '<code>void find(...)</code> وتطبع النتيجة داخلها فقط'], answer: 1,
      explain: 'المؤشر يستطيع أن يكون فارغًا ليعبر عن «لم أجد»، بشرط التزام المتصل بالفحص. (وفي C++17 يمكن استخدام <code>std::optional</code> أيضًا.)',
      wrong: { 0: 'إرجاع مرجع إلى متغير محلي يعطي مرجعًا معلّقًا.', 2: 'كائن «فارغ» لا يُعلم المتصل بوضوح أن البحث فشل.', 3: 'الطباعة داخل الدالة تخلط المنطق بالعرض ولا تُرجع نتيجة قابلة للاستخدام.' } }
  ]
};
