/* Module 01 — Lesson 03: Programming Paradigms */
window.LESSONS['m1-l3'] = {
  ar: 'النماذج البرمجية (Programming Paradigms)',
  meta: { min: 26, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'هل يوجد طريقة «صحيحة» واحدة لكتابة البرامج؟ لا. هناك عدة طرق للتفكير في المشكلة وتنظيم الحل، وكل طريقة اسمها <strong>نموذج برمجي</strong> (<span class="en">Programming Paradigm</span>). اختيار النموذج المناسب يغيّر شكل الكود وسهولة صيانته أكثر مما يغيّره اختيار اللغة نفسها.' },
      { t: 'p', h: 'قبل أن نغوص في <span class="en">OOP</span>، لا بد أن نعرف أين تقف بين النماذج الأخرى، ولماذا تسمح لك <span class="en">C++</span> بأن تجمع أكثر من نموذج في برنامج واحد.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'تعريف <span class="en">Programming Paradigm</span> بكلماتك الخاصة.',
        'التمييز بين <span class="en">Imperative</span> و<span class="en">Declarative</span>، وبين <span class="en">Procedural</span> و<span class="en">Object-Oriented</span> و<span class="en">Functional</span>.',
        'حل مسألة واحدة بثلاثة أساليب في <span class="en">C++</span> ومقارنة النتائج.',
        'فهم معنى <span class="en">Multi-paradigm Language</span> ولماذا <span class="en">C++</span> منها.',
        'اختيار النموذج الأنسب لمشكلة معينة بدل التعصب لأسلوب واحد.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'def', term: 'Programming Paradigm', h: 'أسلوب أو فلسفة في تنظيم البرنامج: ما وحدة البناء الأساسية (دالة؟ كائن؟ تحويل؟) وأين تعيش البيانات ومن يغيّرها.' },
      { t: 'h3', h: 'التصنيف الكبير: Imperative مقابل Declarative' },
      { t: 'ul', items: [
        '<strong>Imperative:</strong> تكتب <em>كيف</em> يُنفَّذ العمل خطوة بخطوة، وتغيّر حالة البرنامج (متغيرات) أثناء التنفيذ.',
        '<strong>Declarative:</strong> تصف <em>ماذا</em> تريد من نتيجة، وتترك آلية التنفيذ للنظام أو للمكتبة.'
      ]},
      { t: 'h3', h: 'أهم النماذج' },
      { t: 'table', head: ['النموذج', 'وحدة البناء', 'الفكرة', 'مثال لغة'], rows: [
        ['<span class="en">Procedural</span>', 'الدالة (procedure)', 'تسلسل خطوات تعمل على بيانات منفصلة', '<span class="en">C</span>, <span class="en">Pascal</span>'],
        ['<span class="en">Object-Oriented</span>', 'الكائن (object)', 'كائنات تجمع الحالة والسلوك وتتراسل', '<span class="en">C++</span>, <span class="en">Java</span>, <span class="en">C#</span>'],
        ['<span class="en">Functional</span>', 'الدالة النقية', 'تحويلات على البيانات دون تغيير حالة مشتركة', '<span class="en">Haskell</span>, <span class="en">Lisp</span>'],
        ['<span class="en">Logic</span>', 'الحقائق والقواعد', 'تعرّف علاقات ويستنتج النظام النتائج', '<span class="en">Prolog</span>'],
        ['<span class="en">Generic</span>', 'القالب (template)', 'كود واحد يعمل على أنواع كثيرة', '<span class="en">C++</span> templates']
      ]},
      { t: 'callout', k: 'key', title: 'نقطة مهمة', h: 'النماذج ليست أحزابًا متنافسة. هي <strong>أدوات تفكير</strong>. المبرمج الجيد يعرف عدة نماذج ويختار منها بحسب المشكلة.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'لماذا توجد نماذج متعددة؟' },
      { t: 'p', h: 'لأن المشكلات تختلف. معالجة بيانات رقمية في سلسلة تحويلات تناسب الأسلوب الوظيفي. محاكاة نظام بنكي بكياناته وقواعده تناسب <span class="en">OOP</span>. سكربت يحول ملفًا إلى آخر يناسبه الأسلوب الإجرائي البسيط. كل نموذج وُلد ليخفف ألمًا محددًا ظهر عند كبر البرامج.' },
      { t: 'h3', h: 'الحالة (State) هي محور الخلاف' },
      { t: 'p', h: 'إذا أردت فهم الفرق بين النماذج بسرعة فاسأل: <strong>أين تُخزَّن الحالة ومن يحق له تغييرها؟</strong>' },
      { t: 'ul', items: [
        'الإجرائي: الحالة في متغيرات (غالبًا عامة أو تُمرَّر للدوال) وأي دالة قد تغيّرها.',
        'الكائني: الحالة داخل الكائن ولا يغيّرها إلا سلوكه.',
        'الوظيفي: تتجنب تغيير الحالة قدر الإمكان، فتُنتج الدالة قيمة جديدة بدل تعديل قديمة.'
      ]},
      { t: 'h3', h: 'C++ لغة متعددة النماذج' },
      { t: 'p', h: '<span class="en">C++</span> تدعم الإجرائي (دوال ومؤشرات)، والكائني (classes)، والعام (templates)، وأدوات وظيفية (lambdas وخوارزميات المكتبة القياسية). لهذا ترى في مشروع <span class="en">C++</span> واحد كل هذه الأساليب معًا، والمهارة هي معرفة متى تستخدم كل واحد.' },
      { t: 'h3', h: 'مميزات وعيوب' },
      { t: 'table', head: ['النموذج', 'يتألق عندما', 'يتعثر عندما'], rows: [
        ['إجرائي', 'المشكلة صغيرة وتسلسلية', 'تتشابك الدوال والبيانات في نظام كبير'],
        ['كائني', 'كيانات بحالة وسلوك وعلاقات', 'يُفرَض على مشكلة بسيطة فيزيد التعقيد'],
        ['وظيفي', 'تحويل البيانات وتوازي المعالجة', 'نمذجة كيانات متغيرة الحالة بشكل طبيعي'],
        ['عام (generic)', 'خوارزميات وحاويات لأنواع متعددة', 'رسائل الأخطاء الطويلة وصعوبة القراءة']
      ]},
      { t: 'callout', k: 'info', title: 'علاقة الدرس بما قبله وبعده', h: 'في الدرس السابق رأينا الفرق بين كائن وبياناته. هنا نضع <span class="en">OOP</span> في سياق أوسع، وفي الدرس التالي نغوص في مقارنتها بالأسلوب الإجرائي تحديدًا.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'paradigm-tree', title: 'شجرة النماذج البرمجية', cap: 'OOP فرع من Imperative، بينما Functional وLogic من Declarative.' },
      { t: 'diagram', id: 'm1a-same-task', title: 'نفس المسألة بثلاثة أساليب', cap: 'الاختلاف في طريقة التفكير والتنظيم، لا في النتيجة النهائية.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'الأسلوب الإجرائي (Imperative)', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v{1, 2, 3, 4, 5, 6};
    int total = 0;                    // حالة تتغير

    for (int x : v) {
        if (x % 2 == 0) {
            total += x * x;
        }
    }
    cout << total << endl;
}`,
        output: '56',
        steps: ['نعرّف متغير <code>total</code> بقيمة 0؛ وهذه هي الحالة التي سنعدّلها.', 'الحلقة تمر على كل عنصر، والشرط يختار الزوجي فقط.', 'نضيف مربع كل عدد زوجي: 4 + 16 + 36 = 56.'],
        why: 'هذا الأسلوب واضح ومباشر: نخبر الحاسوب بالخطوات بالترتيب. وهو الأنسب للحلول القصيرة.',
        notes: ['<code>vector&lt;int&gt; v{1, 2, 3}</code> تهيئة بقائمة (C++11).', 'المتغير <code>total</code> يتغير في كل دورة؛ هذه علامة الأسلوب الإجرائي.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'أسلوب وظيفي بالخوارزميات والـ lambdas', code: String.raw`#include <algorithm>
#include <iostream>
#include <iterator>
#include <numeric>
#include <vector>
using namespace std;

int main() {
    vector<int> v{1, 2, 3, 4, 5, 6};

    vector<int> evens;
    copy_if(v.begin(), v.end(), back_inserter(evens),
            [](int x) { return x % 2 == 0; });          // اختر الزوجي

    int total = accumulate(evens.begin(), evens.end(), 0,
            [](int acc, int x) { return acc + x * x; }); // ربّع واجمع

    cout << total << endl;
}`,
        output: '56',
        steps: ['<code>copy_if</code> تنسخ العناصر التي يحقق فيها الـ lambda الشرط إلى <code>evens</code>.', '<code>accumulate</code> تطوي القائمة إلى قيمة واحدة: تبدأ من 0 وتطبق الـ lambda على كل عنصر.', 'لا توجد حلقة صريحة، ولا نعدل متغيرًا مشتركًا من خارج الدوال.'],
        why: 'نصف «ماذا نريد» (اختر ثم اجمع) ونترك التفاصيل للمكتبة. الكود أسهل في التركيب وإعادة الاستخدام.',
        notes: ['الـ lambda دالة صغيرة مجهولة تُكتب في مكان استخدامها: <code>[](int x) { … }</code>.', '<code>back_inserter</code> تحتاج <code>&lt;iterator&gt;</code>.'] },
      { t: 'code', level: 'ADVANCED', title: 'الأسلوب الكائني: كائن يملك حالته', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

class EvenSquares {
    int total = 0;                    // الحالة محمية داخل الكائن
public:
    void add(int x) {
        if (x % 2 == 0) total += x * x;
    }
    int result() const { return total; }
};

int main() {
    EvenSquares stats;
    for (int x : vector<int>{1, 2, 3, 4, 5, 6}) stats.add(x);
    cout << stats.result() << endl;
}`,
        output: '56',
        steps: ['<code>EvenSquares</code> يجمع الحالة (<code>total</code>) والقاعدة (الزوجي فقط) في مكان واحد.', 'الكود الخارجي يرسل رسائل <code>add</code> ويقرأ <code>result()</code> دون أن يعرف كيف يُحسب الناتج.', 'يمكن إنشاء عدة كائنات مستقلة، لكل منها مجموعه الخاص.'],
        why: 'لو تغيرت القاعدة (مثلًا مضاعفات الثلاثة) نعدّلها في <code>add</code> فقط. وهذا مكسب حقيقي عندما تتكرر العملية في أماكن كثيرة.',
        notes: ['للمسألة الصغيرة هذه، الكائن مبالغة تعليمية؛ استخدمناه لنرى الفرق في طريقة التفكير فقط.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'C++ تجمع النماذج: كائن + خوارزمية + قالب', code: String.raw`#include <iostream>
#include <numeric>
#include <string>
#include <vector>
using namespace std;

struct Item {                          // بيانات بسيطة
    string name;
    double price;
    int qty;
};

template <typename T>                  // عام (generic): يعمل لأي نوع قابل للجمع
T sumAll(const vector<T>& v) {
    return accumulate(v.begin(), v.end(), T{});
}

class Order {                          // كائني: يملك العناصر ويحمي حالتها
    vector<Item> items;
public:
    void add(const Item& it) { items.push_back(it); }

    double total() const {             // وظيفي داخل الدالة: طيّ القائمة
        return accumulate(items.begin(), items.end(), 0.0,
            [](double acc, const Item& i) { return acc + i.price * i.qty; });
    }
};

int main() {
    Order o;
    o.add({"Pen", 5, 10});
    o.add({"Book", 80, 2});
    o.add({"Bag", 300, 1});
    cout << "Total = " << o.total() << endl;
    cout << "Sum = " << sumAll(vector<int>{1, 2, 3, 4}) << endl;
}`,
        output: 'Total = 510\nSum = 10',
        steps: ['<code>Order</code> (كائني) يحمي قائمة العناصر ويقدم واجهة <code>add</code> و<code>total</code>.', 'داخل <code>total()</code> استخدمنا <code>accumulate</code> مع lambda (أسلوب وظيفي).', '<code>sumAll</code> قالب (generic) يعمل على <code>int</code> و<code>double</code> وغيرهما دون تكرار الكود.', 'الإجمالي: 50 + 160 + 300 = 510، ومجموع 1..4 يساوي 10.'],
        why: 'هذا ما يحدث في مشاريع C++ الحقيقية: تختار لكل جزء الأداة الأنسب بدل فرض أسلوب واحد على كل شيء.',
        notes: ['<code>T{}</code> تعطي قيمة صفرية للنوع (0 لـ <code>int</code> و0.0 لـ <code>double</code>).', 'استخدام <code>{"Pen", 5, 10}</code> يعتمد على أن <code>Item</code> aggregate بسيط.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'مقارنة النماذج الثلاثة على نفس المسألة', head: ['الجانب', 'Procedural', 'Functional', 'OOP'], rows: [
        ['ماذا نكتب؟', 'خطوات وحلقات', 'تحويلات (filter/map/reduce)', 'كائن بحالة وسلوك'],
        ['الحالة', 'متغير يتغير', 'تُتجنب قدر الإمكان', 'داخل الكائن ومحمية'],
        ['إعادة الاستخدام', 'دوال', 'تركيب الدوال', 'classes ووراثة وتركيب'],
        ['يناسب', 'سكربتات ومهام تسلسلية', 'معالجة البيانات', 'أنظمة بكيانات وعلاقات']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'code', t: 'أداة سطر أوامر', h: 'قراءة ملف وتحويله: أسلوب إجرائي بدوال قليلة كافٍ وأوضح.' },
        { ic: 'chart', t: 'تحليل بيانات', h: 'سلاسل فلترة وتحويل وتجميع: الأسلوب الوظيفي والخوارزميات يعطيان كودًا مختصرًا.' },
        { ic: 'building', t: 'نظام إدارة متجر', h: 'منتجات وطلبات وعملاء بقواعد وعلاقات: OOP تنظم هذا التعقيد بوضوح.' },
        { ic: 'cpu', t: 'مكتبة حاويات', h: 'نفس الخوارزمية لأنواع متعددة: القوالب (generic) هي الحل.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class MathUtils {
public:
    int square(int x) { return x * x; }
};

int main() {
    cout << MathUtils.square(3);   // ✗ ERROR
}`, why: 'فرض <code>class</code> على دالة لا تملك حالة. الدالة العادية <code>square</code> لا تحتاج كائنًا، والاستدعاء <code>MathUtils.square</code> خطأ لأن الـ class ليس كائنًا.', right: String.raw`int square(int x) { return x * x; }   // ✓ دالة حرة بسيطة

int main() {
    cout << square(3);
}`, avoid: 'اسأل: هل لهذا الشيء <strong>حالة</strong> يحميها؟ إن لم يكن، فدالة حرة (أو static) أبسط من class.' },
      { t: 'fix', wrong: String.raw`int calls = 0;                      // حالة عامة مشتركة

int next(int x) {
    calls++;                         // أثر جانبي خفي
    return x + calls;
}
// next(1) ثم next(1) تعطي نتيجتين مختلفتين!`, why: 'الدالة تعتمد على متغير عام وتغيّره، فنتيجتها لا تتحدد بمدخلاتها فقط، ويصعب اختبارها وتتبعها.', right: String.raw`class Counter {
    int calls = 0;
public:
    int next(int x) { return x + (++calls); }   // الحالة داخل الكائن
};`, avoid: 'اجعل الدالة تعتمد على مدخلاتها فقط، أو ضع الحالة المشتركة داخل كائن واضح الملكية.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'ابدأ بالأبسط: إن كفت دالة فلا تنشئ class.',
        'استخدم <span class="en">OOP</span> عندما توجد كيانات بحالة وسلوك وقواعد تحتاج حماية.',
        'فضّل الدوال التي تعتمد على مدخلاتها فقط، فهي أسهل في الاختبار.',
        'استفد من خوارزميات المكتبة القياسية بدل كتابة حلقات متكررة.',
        'لا تتعصب لنموذج: اختر الأداة التي تجعل الكود أوضح.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'النموذج البرمجي أسلوب تفكير وتنظيم، وليس لغة.',
        '<span class="en">Imperative</span> يصف الكيفية، و<span class="en">Declarative</span> يصف المطلوب.',
        'الفرق الجوهري بين النماذج: أين توجد الحالة ومن يغيّرها.',
        '<span class="en">C++</span> متعددة النماذج، فاجمع بينها بحكمة.',
        '<span class="en">OOP</span> قوية عند وجود كيانات بحالة وسلوك، وليست ضرورية لكل مشكلة.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب برنامجًا يجمع الأعداد <strong>الفردية</strong> في <code>vector{1,2,3,4,5}</code> مرة بحلقة (أسلوب إجرائي) ومرة بـ <code>accumulate</code> مع lambda.',
      hint: 'الفردي: <code>x % 2 != 0</code>. في accumulate أضف x فقط إن كان فرديًا.',
      solution: { h: 'النتيجة في الحالتين 1 + 3 + 5 = 9. الأولى تغيّر متغيرًا، والثانية تطوي القائمة بدالة.', code: String.raw`#include <iostream>
#include <numeric>
#include <vector>
using namespace std;

int main() {
    vector<int> v{1, 2, 3, 4, 5};

    int a = 0;
    for (int x : v) if (x % 2 != 0) a += x;

    int b = accumulate(v.begin(), v.end(), 0,
        [](int acc, int x) { return x % 2 != 0 ? acc + x : acc; });

    cout << a << " " << b << endl;   // 9 9
}` } },
    { type: 'thinking', level: 'مبتدئ', q: 'لكل مما يلي، اذكر النموذج الأنسب مع التعليل: (1) سكربت يعيد تسمية ملفات مجلد، (2) نظام حجز مقاعد قطار، (3) حساب إحصاءات على مليون قراءة حساس.',
      hint: 'اسأل: هل توجد كيانات بحالة وقواعد؟ أم تحويلات متتالية؟ أم خطوات قصيرة؟',
      solution: { h: '(1) إجرائي: خطوات قصيرة بلا كيانات. (2) كائني: Train وSeat وBooking بحالة وقواعد (لا حجز لمقعد محجوز). (3) وظيفي/خوارزميات: سلسلة تحويلات وتجميع على بيانات كثيرة. أي إجابة معللة منطقيًا مقبولة.' } },
    { type: 'practical', level: 'متقدم', q: 'حوّل المسألة إلى <code>class</code>: اكتب <code>class MaxTracker</code> بدالة <code>add(int)</code> ودالة <code>max() const</code> ترجع أكبر قيمة أضيفت حتى الآن (وتبدأ بـ <code>INT_MIN</code> من <code>&lt;climits&gt;</code>).',
      hint: 'احتفظ بعضو private يمثل أكبر قيمة، وحدّثه في add.',
      solution: { h: 'الحالة (أكبر قيمة) محمية وتتحدث فقط عبر <code>add</code>.', code: String.raw`#include <climits>
#include <iostream>
using namespace std;

class MaxTracker {
    int best = INT_MIN;
public:
    void add(int x) { if (x > best) best = x; }
    int max() const { return best; }
};

int main() {
    MaxTracker t;
    for (int x : {4, 9, 2, 7}) t.add(x);
    cout << t.max() << endl;   // 9
}` } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الذي تعنيه عبارة <span class="en">Programming Paradigm</span>؟', options: ['اسم لغة برمجة', 'أسلوب في تفكير البرنامج وتنظيمه', 'نوع من المترجمات', 'مكتبة جاهزة'], answer: 1,
      explain: 'النموذج البرمجي أسلوب في التفكير والتنظيم (دوال، كائنات، تحويلات…) ويمكن أن تدعمه عدة لغات.',
      wrong: { 0: 'اللغة مثل C++ قد تدعم عدة نماذج.', 2: 'المترجم أداة تحويل الكود، لا علاقة له بالتعريف.', 3: 'المكتبة مجموعة كود جاهز.' } },
    { type: 'mcq', q: 'أي وصف ينطبق على الأسلوب <span class="en">Declarative</span>؟', options: ['نكتب الخطوات بالتفصيل ونغيّر متغيرات كثيرة', 'نصف ما نريده ونترك التنفيذ للنظام', 'نعتمد دائمًا على المؤشرات', 'لا نستخدم الدوال'], answer: 1,
      explain: 'Declarative يصف «ماذا»، بينما Imperative يصف «كيف».',
      wrong: { 0: 'هذا وصف Imperative.', 2: 'المؤشرات لا علاقة لها بالتصنيف.', 3: 'الدوال تُستخدم بكثرة في Declarative الوظيفي.' } },
    { type: 'tf', q: 'لغة C++ تدعم نموذجًا برمجيًا واحدًا فقط هو OOP.', answer: false, explain: 'C++ متعددة النماذج: إجرائي وكائني وعام (templates) وأدوات وظيفية (lambdas).' },
    { type: 'tf', q: 'من الأفضل دائمًا استخدام class حتى للدوال التي لا تملك حالة.', answer: false, explain: 'الدالة الحرة الأبسط أفضل عندما لا توجد حالة تحتاج حماية؛ فرض OOP يزيد التعقيد.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v{1, 2, 3, 4};
    int total = 0;
    for (int x : v) if (x % 2 == 0) total += x * x;
    cout << total;
}`, options: ['10', '20', '30', '4'], answer: 1,
      explain: 'العددان الزوجيان 2 و4: 4 + 16 = 20.',
      wrong: { 0: 'هذا مجموع الأعداد دون تربيع (1+2+3+4).', 2: 'هذا مجموع مربعات كل الأعداد (1+4+9+16) لو لم نفلتر.', 3: 'هذا مربع العدد 2 فقط.' } },
    { type: 'error', q: 'ما الخطأ في هذا الكود؟', code: String.raw`class MathUtils {
public:
    int square(int x) { return x * x; }
};

int main() {
    cout << MathUtils.square(3);
}`, options: ['الدالة square يجب أن تكون void', 'الـ class ليس كائنًا، لا يمكن استدعاء دالة عضو عليه مباشرة', 'نسيان <code>return</code>', 'لا يوجد خطأ'], answer: 1,
      explain: 'يجب إنشاء كائن (<code>MathUtils m; m.square(3);</code>) أو الأفضل تحويلها إلى دالة حرة، لأنها لا تحتاج حالة.',
      wrong: { 0: 'النوع int مناسب لأنها ترجع قيمة.', 2: 'return موجودة.', 3: 'يوجد خطأ ترجمة.' } },
    { type: 'complete', q: 'أكمل: لتعريف متجه أعداد في C++ نكتب:', code: String.raw`____<int> v{1, 2, 3};`, accepted: ['vector', 'std::vector'], explain: 'النوع <code>vector&lt;int&gt;</code> حاوية ديناميكية من المكتبة القياسية.' },
    { type: 'analysis', q: 'ما الذي يميّز هذا الكود كأسلوب وظيفي؟', code: String.raw`int total = accumulate(v.begin(), v.end(), 0,
    [](int acc, int x) { return acc + x * x; });`, options: ['يستخدم حلقة for صريحة', 'يصف عملية «طيّ» القائمة بدالة دون تعديل متغير خارجي', 'يعتمد على متغير عام', 'يستخدم وراثة'], answer: 1,
      explain: 'accumulate تطبق الدالة على العناصر وتنتج قيمة جديدة دون أن يعدّل الكود متغيرًا خارجيًا يدويًا.',
      wrong: { 0: 'لا توجد حلقة صريحة هنا.', 2: 'لا يوجد متغير عام.', 3: 'لا علاقة بالوراثة.' } },
    { type: 'thinking', q: 'تبني نظام حجز مقاعد قطار بقواعد (لا يُحجز مقعد مرتين) وكيانات متعددة. ما الأنسب كتنظيم أساسي؟', options: ['دالة واحدة ضخمة', 'كائنات Train وSeat وBooking تحمي قواعدها', 'كل شيء في متغيرات عامة', 'قوالب فقط بلا classes'], answer: 1,
      explain: 'الكيانات ذات الحالة والقواعد هي المجال الطبيعي لـ OOP.',
      wrong: { 0: 'يصعب فهمها وصيانتها.', 2: 'تكشف الحالة لكل الكود.', 3: 'القوالب لا تنمذج الكيانات والقواعد بذاتها.' } }
  ]
};
