/* Module 03 — Lesson 2: Default Constructor */
window.LESSONS['m3-l2'] = {
  ar: 'الـ Default Constructor',
  meta: { min: 30, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'في الدرس السابق عرفنا أن كل كائن يمر عبر <span class="en">constructor</span>. لكن انظر إلى أمثلة الوحدة الثانية: كتبنا <code>Student s;</code> دون أن نكتب أي constructor في كثير منها، وعمل الكود! من أين جاء الـ constructor الذي بنى الكائن؟ الجواب: المترجم كتبه لنا بصمت.' },
      { t: 'p', h: 'هذا الدرس عن أبسط أنواع الـ constructors وأكثرها سوء فهم: الـ <span class="en">default constructor</span>، أي الذي يُستدعى <strong>بلا أي وسائط</strong>. سنعرف متى يولّده المترجم، ومتى يختفي فجأة فتنكسر أكواد كانت تعمل، وكيف نستعيده بـ <code>= default</code>، ولماذا تعتمد عليه المصفوفات والحاويات مثل <code>std::vector</code> و<code>std::map</code>. وسنفهم أيضًا فخين مشهورين: القيم العشوائية في الأنواع الأساسية، والـ <span class="en">most vexing parse</span> الذي يحوّل تعريف كائن إلى تصريح دالة.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'تعريف الـ <span class="en">default constructor</span> بدقة: أي constructor يمكن استدعاؤه بلا وسائط، لا فقط الذي بلا معاملات.',
        'معرفة متى يولّد المترجم الـ constructor الضمني ولماذا يختفي بمجرد كتابة أي constructor آخر.',
        'استخدام <code>= default</code> لاستعادة الـ default constructor، و<code>= delete</code> لمنعه عمدًا.',
        'التمييز بين <span class="en">default-initialization</span> و<span class="en">value-initialization</span> وأثرهما على الأنواع الأساسية.',
        'الاستفادة من تهيئة الأعضاء داخل التعريف (<span class="en">NSDMI</span>) لإعطاء قيم افتراضية آمنة.',
        'فهم متى تحتاج المصفوفات و<code>vector</code> و<code>map</code> إلى default constructor.',
        'تجنب فخ <span class="en">most vexing parse</span> عند تعريف كائن بلا وسائط.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'ما هو الـ Default Constructor؟' },
      { t: 'def', term: 'Default Constructor', h: 'هو أي <span class="en">constructor</span> يمكن استدعاؤه <strong>دون تمرير أي وسيط</strong>. إما أن يكون بلا معاملات أصلًا: <code>Student()</code>، أو أن تكون كل معاملاته لها قيم افتراضية: <code>Student(int g = 0)</code>.' },
      { t: 'p', h: 'التعريف مبني على طريقة الاستدعاء لا على شكل التوقيع. المترجم يسأل سؤالًا واحدًا عند رؤية <code>T t;</code>: هل يوجد constructor أستطيع استدعاءه بصفر وسائط؟ فإن وُجد استخدمه، وإلا فالسطر خطأ ترجمة.' },
      { t: 'h3', h: 'الـ Constructor الضمني (Implicit)' },
      { t: 'p', h: 'إذا لم تكتب في الـ class <strong>أي</strong> constructor على الإطلاق، يولّد المترجم تلقائيًا default constructor عامًا (<code>public</code>) وبجسم فارغ. عمله محدد: يستدعي الـ default constructor لكل عضو من نوع class، ويجري أي تهيئة داخل التعريف، ولا يفعل شيئًا للأنواع الأساسية (<code>int</code>, <code>double</code>, المؤشرات) فتبقى بقيم عشوائية إن لم تُهيّأ.' },
      { t: 'callout', k: 'warn', title: 'أخطر نقطة في الدرس', h: 'الـ constructor الضمني لا يصفّر الأنواع الأساسية. العضو <code>int count;</code> في كائن محلي يحمل ما كان في تلك الذاكرة من قبل. قراءته سلوك غير معرّف، وتختلف نتيجته من تشغيل لآخر.' },
      { t: 'h3', h: 'متى يختفي الـ Constructor الضمني؟' },
      { t: 'p', h: 'بمجرد أن تكتب أي constructor، مهما كان نوعه ووسائطه، يتوقف المترجم عن توليد الضمني. المنطق: كتابتك لـ constructor تعني أنك تريد التحكم في كيفية ولادة الكائن، فلا يفترض المترجم أن «بلا وسائط» طريقة مقبولة. لذلك إضافة constructor واحد بوسائط قد تكسر كل سطر قديم يعرّف كائنًا بلا قيم.' },
      { t: 'h3', h: 'استعادة الصيغة الافتراضية: = default' },
      { t: 'p', h: 'إن أردت الإبقاء على السلوك الافتراضي مع وجود constructors أخرى فاكتب <code>T() = default;</code>. تعني: «ولّد لي الـ default constructor كما كنت ستفعل لو لم أكتب شيئًا». هي أقصر وأوضح من كتابة جسم فارغ <code>T() {}</code>، وتحافظ على بعض الخصائص التي يستفيد منها المترجم (مثل كون النوع <span class="en">trivial</span> عند الإمكان).' },
      { t: 'h3', h: 'منع الـ Default Constructor: = delete' },
      { t: 'p', h: 'أحيانًا لا معنى لكائن بلا بيانات: حساب بنكي بلا مالك، أو اتصال بلا عنوان. هنا تكتب <code>T() = delete;</code> فيصبح <code>T t;</code> خطأ ترجمة برسالة واضحة تقول إن الدالة محذوفة. وغالبًا يكفي وجود constructor بوسائط دون أي شيء إضافي، لكن <code>= delete</code> تجعل القصد مكتوبًا وصريحًا.' },
      { t: 'def', term: 'NSDMI', h: '<span class="en">Non-Static Data Member Initializer</span>: قيمة ابتدائية تكتبها مباشرة عند تعريف العضو، مثل <code>int count = 0;</code>. يستخدمها أي constructor لا يهيّئ العضو بنفسه، بما فيها الـ constructor الضمني.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'Default-initialization مقابل Value-initialization' },
      { t: 'p', h: 'هذه من أدق نقاط اللغة وتفسر لماذا تتصرف الأسطر المتشابهة بشكل مختلف. عندما تكتب <code>T t;</code> فهذا <span class="en">default-initialization</span>: إن كان لـ T constructor مكتوب من المستخدم استُدعي، وإلا تُترك الأنواع الأساسية بلا تهيئة. وعندما تكتب <code>T t{};</code> أو <code>T()</code> فهذا <span class="en">value-initialization</span>: إن لم يكن للنوع default constructor مكتوب من المستخدم، تُصفَّر كل أعضائه أولًا ثم يُستدعى الضمني.' },
      { t: 'table', cap: 'أشكال تعريف كائن بلا وسائط', head: ['الصيغة', 'الاسم', 'ماذا تفعل؟'], rows: [
        ['<code>T t;</code>', 'default-initialization', 'تستدعي الـ default constructor، والأنواع الأساسية غير المهيّأة تبقى عشوائية'],
        ['<code>T t{};</code>', 'value-initialization', 'تصفّر الأعضاء إن لم يكن الـ constructor مكتوبًا من المستخدم، ثم تستدعيه'],
        ['<code>T t();</code>', 'تصريح دالة!', 'ليست تعريف كائن إطلاقًا (انظر الفخ أدناه)'],
        ['<code>new T;</code>', 'default-initialization', 'نفس <code>T t;</code> لكن على الـ heap'],
        ['<code>new T();</code>', 'value-initialization', 'نفس <code>T t{};</code> لكن على الـ heap']
      ]},
      { t: 'callout', k: 'key', title: 'أي نوع «مكتوب من المستخدم»؟', h: 'الـ constructor الذي كتبت أنت جسمه <code>T() { }</code> أو <code>T() : x(0) {}</code> يُعد <span class="en">user-provided</span>. أما <code>T() = default;</code> فليس كذلك، ولهذا يبقى <code>T t{};</code> يصفّر الأعضاء معه. هذا يعني أن <code>Raw() = default</code> لا يمنح أمانًا عند كتابة <code>T t;</code>، بل يلزمك NSDMI.' },
      { t: 'h3', h: 'أفضل علاج: القيم الافتراضية داخل التعريف' },
      { t: 'p', h: 'بدل الاعتماد على تذكّر تصفير الأعضاء، اكتب لكل عضو قيمة ابتدائية في موضع تعريفه. تصبح الحالة الابتدائية موثّقة في مكان واحد، وكل constructor تضيفه لاحقًا يرثها تلقائيًا ما لم يتجاوزها. هذا هو النمط الحديث المفضل لتفادي القيم العشوائية.' },
      { t: 'h3', h: 'ترتيب بناء الأعضاء' },
      { t: 'p', h: 'الـ default constructor لـ class يحتوي أعضاء من أنواع class أخرى يستدعي الـ default constructor لكل عضو <strong>بترتيب تعريفهم في الـ class</strong>، ثم ينفذ جسمه هو. وإن كان أحد الأعضاء بلا default constructor صار الـ constructor الضمني للـ class الحاوي «محذوفًا» تلقائيًا، فلا يترجم <code>Outer o;</code>.' },
      { t: 'h3', h: 'من يحتاج إلى default constructor؟' },
      { t: 'ul', items: [
        'المصفوفات: <code>Item arr[5];</code> تبني خمسة كائنات بلا قيم، فتحتاج constructor بلا وسائط (ما لم تهيّئ كل عنصر بقائمة).',
        '<code>std::vector&lt;T&gt; v(n);</code> وكذلك <code>v.resize(n)</code> تنشئان عناصر افتراضية.',
        '<code>std::map&lt;K, T&gt;</code> عند استخدام <code>m[key]</code> لمفتاح غير موجود: تُنشأ قيمة افتراضية في مكانه.',
        'الأعضاء التي تُعرَّف دون قيم في الـ class الحاوي، إن لم نحدد لها constructor صريحًا.',
        'بعض الأطر والمكتبات (التسلسل، قواعد البيانات، الـ plugins) تنشئ الكائن فارغًا أولًا ثم تملؤه.'
      ]},
      { t: 'h3', h: 'هل كل class يحتاج default constructor؟' },
      { t: 'p', h: 'لا. القاعدة المفيدة: أعطِ الـ class default constructor فقط إذا كان للحالة «الفارغة» معنى حقيقي: عدّاد يبدأ من الصفر، قائمة فارغة، إعدادات افتراضية. أما إن كان الكائن بلا بيانات لا معنى له (مثل حساب بلا رقم)، فحجب الـ default constructor يحوّل خطأ منطقيًا إلى خطأ ترجمة، وهذا مكسب.' },
      { t: 'h3', h: 'فخ Most Vexing Parse' },
      { t: 'p', h: 'القاعدة في C++: كل ما يمكن قراءته كتصريح دالة يُقرأ كتصريح دالة. لذلك السطر <code>Widget w();</code> لا ينشئ كائنًا، بل يصرّح عن دالة اسمها <code>w</code> بلا معاملات ترجع <code>Widget</code>. النتيجة: لا يُستدعى أي constructor، وأي استخدام لاحق لـ <code>w</code> ككائن يعطي أخطاء غريبة. الحل: اكتب <code>Widget w;</code> أو <code>Widget w{};</code>.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm3a-default-ctor', title: 'متى يوجد default constructor؟', cap: 'كتابة أي constructor تُطفئ الضمني. استعده بـ = default أو اكتب واحدًا يُستدعى بلا وسائط.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'default constructor مكتوب يدويًا', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Student {
    string name_;
    int grade_;
public:
    Student() {                     // لا معاملات: default constructor
        name_ = "unknown";
        grade_ = 0;
        cout << "Student() called" << endl;
    }
    void print() const { cout << name_ << " " << grade_ << endl; }
};

int main() {
    Student s;                      // يستدعي Student() تلقائيًا
    s.print();
}`,
        output: 'Student() called\nunknown 0',
        steps: ['السطر <code>Student s;</code> لا يحمل وسائط، فيبحث المترجم عن constructor بلا وسائط ويجده.', 'يُنفَّذ جسمه قبل أن تصل <code>main</code> إلى السطر التالي، فتُطبع الرسالة أولًا.', 'الدالة <code>print()</code> ترى حالة سليمة: الاسم <code>unknown</code> والدرجة 0، بدل قيم عشوائية.'],
        why: 'نريد أن يبدأ كل كائن <code>Student</code> بحالة معروفة حتى لو لم يمرر المستخدم أي بيانات. هذا هو الاستخدام الأساسي للـ default constructor.',
        notes: ['الإسناد داخل الجسم يعمل لكنه ليس أفضل طريقة للتهيئة، وسنتعلم قائمة التهيئة في الدرس الخامس.', 'لو أزلنا الـ constructor كله لعمل الكود أيضًا لكن بقيمة <code>grade_</code> عشوائية.'] },
      { t: 'code', level: 'BASIC', title: 'الـ constructor الضمني مع قيم داخل التعريف', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Counter {
    int value = 0;                  // NSDMI
    string label = "none";
};

class Box {
    int w = 1, h = 2;
public:
    int area() const { return w * h; }
};

int main() {
    Counter c;                      // constructor ضمني
    Box b;                          // constructor ضمني
    cout << c.value << " " << c.label << " " << b.area() << endl;
}`,
        output: '0 none 2',
        steps: ['لم نكتب أي constructor في النوعين، فولّد المترجم لكل منهما واحدًا.', 'الـ constructor الضمني يطبق القيم المكتوبة عند تعريف الأعضاء: 0 و<code>none</code> في <code>Counter</code>، و1 و2 في <code>Box</code>.', 'مساحة الصندوق 1 × 2 = 2.'],
        why: 'هذا أقصر وأوضح نمط لكائن بحالة افتراضية آمنة: لا constructor ولا أخطاء، والقيم موثّقة بجانب الأعضاء.',
        notes: ['<code>string</code> عضو من نوع class، فيستدعي الضمني الـ default constructor الخاص به ويعطي نصًا فارغًا ما لم تحدد قيمة.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'استعادة الـ default constructor بـ = default', code: String.raw`#include <iostream>
using namespace std;

class Point {
    int x_ = 0;
    int y_ = 0;
public:
    Point() = default;                          // استعادة الافتراضي
    Point(int x, int y) { x_ = x; y_ = y; }     // constructor بوسائط
    void print() const { cout << "(" << x_ << "," << y_ << ")" << endl; }
};

int main() {
    Point a;                                    // OK بفضل = default
    Point b(3, 4);
    a.print();
    b.print();
}`,
        output: '(0,0)\n(3,4)',
        steps: ['كتابة <code>Point(int, int)</code> أطفأت الـ constructor الضمني.', 'السطر <code>Point() = default;</code> يطلب من المترجم توليده من جديد، فتعود <code>Point a;</code> صالحة.', '<code>a</code> يستخدم القيم الافتراضية 0 و0، أما <code>b</code> فيأخذ القيم الممررة.'],
        why: 'نريد الجمع بين طريقتين للبناء: كائن افتراضي وكائن بقيم محددة، دون كتابة جسم يكرر القيم الافتراضية.',
        notes: ['لو حذفنا السطر <code>Point() = default;</code> لتوقف <code>Point a;</code> عن الترجمة برسالة: no matching function for call to Point::Point().', 'القيم الافتراضية في تعريف الأعضاء تُستخدم هنا لأن الـ constructor الثاني لا يغيّرها قبل جسمه، ثم يستبدلها بالإسناد.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'Default و Value-initialization', code: String.raw`#include <iostream>
using namespace std;

struct Raw  { int a; double b; };           // بلا constructor ولا قيم افتراضية
struct Safe { int a = 7; };                 // قيمة داخل التعريف

int main() {
    Raw  r{};                               // value-init: تُصفَّر الأعضاء
    Safe s;                                 // NSDMI
    Raw* p = new Raw();                     // value-init على الـ heap
    cout << r.a << " " << r.b << " " << s.a << " " << p->a << endl;
    delete p;
    // Raw bad;                             // default-init: a و b عشوائيان، قراءتهما UB
}`,
        output: '0 0 7 0',
        steps: ['الأقواس الفارغة <code>{}</code> في <code>Raw r{}</code> تطلب value-initialization، فتُصفَّر <code>a</code> و<code>b</code> قبل أي شيء.', '<code>new Raw()</code> بالأقواس تفعل الشيء نفسه، بينما <code>new Raw</code> بلا أقواس كانت ستترك القيم عشوائية.', '<code>Safe</code> لا يحتاج لأي حيلة لأن قيمته مكتوبة في التعريف.'],
        why: 'الفرق بين <code>Raw r;</code> و<code>Raw r{};</code> يصنع الفارق بين برنامج حتمي وبرنامج يعطي نتائج مختلفة كل مرة. الأفضل دائمًا كتابة قيم داخل التعريف وعدم الاعتماد على هذا التفصيل.',
        notes: ['السطر المعلّق ليس خطأ ترجمة، لكنه خطر: قراءة <code>bad.a</code> سلوك غير معرّف.', 'الأنواع الساكنة (static) والعامة تُصفَّر دائمًا قبل البدء، لكن المحلية لا.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'فخ Most Vexing Parse', code: String.raw`#include <iostream>
#include <type_traits>
using namespace std;

class Widget {
public:
    Widget() { cout << "Widget()" << endl; }
};

int main() {
    Widget w1();            // تصريح دالة اسمها w1 وليس كائنًا!
    Widget w2;              // كائن
    Widget w3{};            // كائن
    cout << boolalpha
         << is_function_v<decltype(w1)> << " "
         << is_function_v<decltype(w2)> << endl;
}`,
        output: 'Widget()\nWidget()\ntrue false',
        steps: ['<code>w1</code> تصريح دالة، فلا يُستدعى أي constructor له. نوعه دالة <code>Widget()</code> وليس <code>Widget</code>.', '<code>w2</code> و<code>w3</code> كائنان حقيقيان، فتُطبع رسالة <code>Widget()</code> مرتين فقط.', 'الفحص <code>is_function_v</code> يؤكد أن <code>w1</code> دالة (true) وأن <code>w2</code> ليس كذلك (false).'],
        why: 'كثيرون يكتبون الأقواس الفارغة اعتقادًا أنها «استدعاء constructor». المترجم يفسرها تصريح دالة. قاعدة الأمان: بلا وسائط لا تكتب أقواسًا.',
        notes: ['الحل الأكثر وضوحًا في الكود الحديث: <code>Widget w{};</code>.', 'بعض المترجمات تحذر من هذا النمط، لكنه ليس خطأ بحد ذاته.'] },
      { t: 'code', level: 'ADVANCED', title: 'المصفوفات و vector تستدعيان الـ default constructor', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

int created = 0;                         // عدّاد عام لعدد الكائنات المبنية

class Item {
public:
    int id;
    Item() { id = ++created; }           // default constructor يعطي رقمًا تسلسليًا
};

int main() {
    Item arr[3];                         // ثلاثة استدعاءات
    cout << "array: " << arr[0].id << " " << arr[1].id << " " << arr[2].id << endl;

    vector<Item> v(2);                   // عنصران افتراضيان
    cout << "vector: " << v[0].id << " " << v[1].id << endl;

    cout << "total: " << created << endl;
}`,
        output: 'array: 1 2 3\nvector: 4 5\ntotal: 5',
        steps: ['تعريف <code>Item arr[3]</code> يبني ثلاثة كائنات، فيُستدعى الـ default constructor ثلاث مرات بالترتيب ويأخذ كل عنصر رقمه.', '<code>vector&lt;Item&gt; v(2)</code> تنشئ عنصرين بنفس الطريقة، فيكملان العدّ: 4 و5.', 'المجموع 5 استدعاءات، وهو ما يعرضه العدّاد العام.'],
        why: 'نرى أن الحاويات والمصفوفات لا «تنسخ كائنًا نموذجيًا»، بل تستدعي الـ default constructor لكل عنصر. فإن غاب لم تترجم هذه الأسطر.',
        notes: ['لو أضفنا constructor واحدًا بوسائط وحذفنا الافتراضي لتوقف السطران الأولان عن الترجمة.', 'للمصفوفة طريقة بديلة: <code>Item arr[2] = {Item(5), Item(6)};</code> إن توفر constructor بوسائط.'] },
      { t: 'code', level: 'ADVANCED', title: 'ترتيب بناء الأعضاء داخل default constructor', code: String.raw`#include <iostream>
using namespace std;

class Engine { public: Engine() { cout << "Engine()" << endl; } };
class Radio  { public: Radio()  { cout << "Radio()"  << endl; } };

class Car {
    Radio  radio_;                       // يُعرَّف أولًا
    Engine engine_;                      // ثم هذا
public:
    Car() { cout << "Car()" << endl; }
};

int main() {
    Car c;
}`,
        output: 'Radio()\nEngine()\nCar()',
        steps: ['قبل تنفيذ جسم <code>Car()</code> يبني المترجم الأعضاء كلها، كلًا بـ default constructor الخاص به.', 'الترتيب هو ترتيب <strong>التعريف في الـ class</strong> لا ترتيب أي شيء آخر، فتُبنى <code>Radio</code> قبل <code>Engine</code>.', 'بعد انتهاء الأعضاء يُنفَّذ جسم <code>Car()</code> فتظهر رسالته أخيرًا.'],
        why: 'هذه هي القاعدة التي تحكم الكائنات المركبة: الأجزاء تُبنى قبل الكل. سنعيد استخدامها عند الحديث عن الـ destructor الذي يعكس هذا الترتيب.',
        notes: ['لو لم نكتب <code>Car()</code> بيدنا لولّد المترجم نفس السلوك تمامًا.', 'لو كان لـ <code>Radio</code> constructor بوسائط فقط لصار <code>Car c;</code> خطأ ترجمة.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'map تنشئ القيمة الافتراضية عند أول استخدام', code: String.raw`#include <iostream>
#include <map>
#include <string>
using namespace std;

struct Stats {                           // default constructor ضمني + قيم صفرية
    int count = 0;
    double total = 0;
};

int main() {
    map<string, Stats> sales;
    sales["pens"].count++;               // المفتاح جديد: تُبنى Stats() أولًا
    sales["pens"].total += 2.5;
    sales["books"].count++;
    sales["books"].total += 10;
    sales["pens"].count++;
    sales["pens"].total += 3;

    for (const auto& [name, s] : sales)
        cout << name << ": " << s.count << " x, total " << s.total << endl;
}`,
        output: 'books: 1 x, total 10\npens: 2 x, total 5.5',
        steps: ['العبارة <code>sales["pens"]</code> تبحث عن المفتاح، فإن لم تجده تُنشئ <code>Stats</code> جديدًا بالـ default constructor وتضعه في الخريطة.', 'لأن القيم الافتراضية صفر فيمكن الزيادة مباشرة <code>count++</code> دون تهيئة يدوية.', 'تُطبع العناصر بترتيب المفاتيح أبجديًا: books ثم pens.'],
        why: 'نمط التجميع (إحصاءات، عدّادات، مجاميع) في الكود الحقيقي يعتمد كليًا على أن النوع له default constructor يعطي حالة «فارغة» صحيحة.',
        notes: ['لو كان في <code>Stats</code> constructor بوسائط فقط لما ترجم <code>operator[]</code>.', 'لاحظ أن الأعداد تُطبع كما هي: 10 و5.5.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'إعدادات افتراضية قابلة للتخصيص', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Settings {
    int width = 800;
    int height = 600;
    bool fullscreen = false;
    string title = "Untitled";
};

class Window {
    Settings s_;
public:
    Window() = default;                              // إعدادات افتراضية
    explicit Window(const Settings& s) { s_ = s; }   // إعدادات مخصصة
    void describe() const {
        cout << s_.title << " " << s_.width << "x" << s_.height
             << (s_.fullscreen ? " fullscreen" : " windowed") << endl;
    }
};

int main() {
    Window a;
    Settings custom;
    custom.title = "Editor";
    custom.fullscreen = true;
    Window b(custom);
    a.describe();
    b.describe();
}`,
        output: 'Untitled 800x600 windowed\nEditor 800x600 fullscreen',
        steps: ['<code>Settings</code> يحمل قيمه الافتراضية داخل التعريف، فأي كائن منه يبدأ سليمًا.', '<code>Window()</code> الافتراضي يبني <code>s_</code> بالقيم الافتراضية دون كتابة أي جسم.', 'في الحالة الثانية نعدّل ما نريد فقط (العنوان والشاشة الكاملة) ونترك العرض والارتفاع كما هما.'],
        why: 'هذا نمط شائع في الواجهات والمكتبات: كائن يعمل مباشرة بإعدادات معقولة، ويمكن تخصيصه عند الحاجة.',
        notes: ['الكلمة <code>explicit</code> ستُشرح في الدرس الخامس عشر.', 'الإسناد <code>s_ = s</code> نسخ كامل لجميع الحقول.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'مصادر الـ default constructor', head: ['الجانب', 'ضمني (من المترجم)', 'مكتوب يدويًا', '<code>= default</code>'], rows: [
        ['من كتبه؟', 'المترجم، تلقائيًا', 'أنت', 'أنت تطلبه والمترجم يولده'],
        ['يظهر عند وجود constructor آخر؟', 'لا يُولَّد', 'نعم', 'نعم'],
        ['يمكنه كتابة منطق خاص؟', 'لا', 'نعم', 'لا'],
        ['الأنواع الأساسية', 'عشوائية إن لم تُهيّأ', 'حسب ما تكتب', 'عشوائية إن لم تُهيّأ'],
        ['<code>T t{};</code> يصفّر الأعضاء؟', 'نعم', 'لا (أنت المسؤول)', 'نعم'],
        ['الاستخدام الأنسب', 'أنواع بسيطة بلا قواعد', 'تهيئة تحتاج منطقًا', 'استعادة الافتراضي مع قيم NSDMI']
      ]},
      { t: 'table', cap: 'الإبقاء أم الحجب؟', head: ['الحالة', 'القرار', 'السبب'], rows: [
        ['عدّاد أو قائمة أو إعدادات', 'أبقِ الـ default constructor', 'للحالة الفارغة معنى سليم'],
        ['حساب بنكي، اتصال، ملف', 'احجبه أو لا تكتبه', 'كائن بلا بيانات خطأ منطقي'],
        ['عنصر في مصفوفة أو vector', 'أبقِه', 'تحتاجه الحاويات'],
        ['عضو ثابت أو مرجع بلا قيمة افتراضية', 'قد يُحذف تلقائيًا', 'لا يمكن ترك مرجع بلا ربط']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'cpu', t: 'الإحصاءات والعدّادات', h: 'خرائط تجميع مثل <code>map&lt;string, Stats&gt;</code> تنشئ سجلًا صفريًا عند أول ظهور لمفتاح جديد.' },
        { ic: 'code', t: 'الإعدادات', h: 'كائن إعدادات بقيم افتراضية معقولة يتيح للبرنامج أن يعمل دون ملف تكوين، ثم يخصَّص عند الحاجة.' },
        { ic: 'cart', t: 'سلة التسوق', h: 'سلة تبدأ فارغة بلا مدخلات: <code>Cart c;</code> ثم تضيف العناصر لاحقًا.' },
        { ic: 'building', t: 'مصفوفات الكائنات', h: 'حجز مجموعة من الكائنات (مقاعد، خلايا، لاعبين) ثم ملؤها لاحقًا يحتاج إلى constructor بلا وسائط.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Account {
    string owner_;
    double balance_;
public:
    Account(const string& o, double b) { owner_ = o; balance_ = b; }
};

int main() {
    Account a;                  // ✗ ERROR: no default constructor
    Account arr[3];             // ✗ ERROR
}`, why: 'كتابة constructor بوسائط أطفأت الـ constructor الضمني، فلا يوجد من يُستدعى بلا وسائط. هذا من أكثر الأخطاء شيوعًا عند إضافة constructor لـ class قديم.', right: String.raw`class Account {
    string owner_;
    double balance_ = 0;
public:
    Account() = default;                         // إن كان الكائن الفارغ مقبولًا
    Account(const string& o, double b) { owner_ = o; balance_ = b; }
};

int main() {
    Account a;                  // ✓ OK
    Account b("Sara", 100);     // ✓ OK
}`, avoid: 'اسأل: هل للكائن الفارغ معنى؟ إن كان الجواب نعم فاكتب <code>= default</code>، وإلا فاترك الخطأ ظاهرًا وأعطِ كل كائن بيانات عند ولادته.' },
      { t: 'fix', wrong: String.raw`class Widget {
public:
    Widget() { cout << "created"; }
};

int main() {
    Widget w();                 // ✗ تصريح دالة، لا يُنشأ كائن
    w.show();                   // ✗ ERROR: w is a function
}`, why: 'الأقواس الفارغة بعد الاسم تجعل السطر تصريح دالة (most vexing parse). لم يُنشأ كائن ولم يُستدعَ أي constructor.', right: String.raw`int main() {
    Widget w;                   // ✓ كائن
    Widget w2{};                // ✓ كائن (value-init)
}`, avoid: 'عند عدم وجود وسائط لا تكتب أقواسًا. استخدم <code>T t;</code> أو <code>T t{};</code>.' },
      { t: 'fix', wrong: String.raw`struct Stats {
    int count;                  // ✗ بلا قيمة ابتدائية
    double total;
};

int main() {
    Stats s;
    s.count++;                  // ✗ UB: القيمة الأولى عشوائية
    cout << s.count;
}`, why: 'الـ constructor الضمني لا يصفّر الأنواع الأساسية عند <code>Stats s;</code>، فالعدّاد يبدأ بما في الذاكرة.', right: String.raw`struct Stats {
    int count = 0;              // ✓ قيمة ابتدائية داخل التعريف
    double total = 0;
};

int main() {
    Stats s;
    s.count++;
    cout << s.count;            // 1
}`, avoid: 'اكتب قيمة ابتدائية لكل عضو من نوع أساسي. هذا يجعل أي طريقة بناء آمنة.' },
      { t: 'fix', wrong: String.raw`struct Raw {
    int a;
    Raw() = default;            // يوحي بالأمان، لكنه لا يصفّر شيئًا
};

int main() {
    Raw r;
    cout << r.a;                // ✗ قيمة عشوائية
}`, why: 'كتابة <code>= default</code> لا تضيف تهيئة. هي تعني فقط «الصيغة الافتراضية المولدة»، فتبقى الأنواع الأساسية عشوائية عند <code>Raw r;</code>.', right: String.raw`struct Raw {
    int a = 0;                  // ✓ NSDMI
    Raw() = default;
};

int main() {
    Raw r;
    cout << r.a;                // 0
}`, avoid: 'لا تفترض أن <code>= default</code> يعني «صفّر». القيمة الابتدائية تُكتب عند العضو.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'اكتب قيمة ابتدائية (NSDMI) لكل عضو من نوع أساسي أو مؤشر. هذه أقوى وسيلة ضد القيم العشوائية.',
        'إن لم تكن بحاجة إلى constructor مخصص فلا تكتبه؛ دع المترجم يولّد الضمني واستخدم <code>= default</code> لتوثيق القصد.',
        'عند إضافة constructor بوسائط لـ class قديم، راجع الأماكن التي تعرّف كائنات بلا وسائط أو تستخدم مصفوفات وحاويات.',
        'احجب الـ default constructor (<code>= delete</code> أو بعدم كتابته) عندما يكون الكائن الفارغ بلا معنى.',
        'عرّف الكائنات بلا وسائط دون أقواس: <code>T t;</code> أو <code>T t{};</code> وتجنب <code>T t();</code>.',
        'فضّل <code>T t{};</code> عندما تريد تصفيرًا صريحًا لنوع aggregate.',
        'اجعل الحالة الافتراضية صالحة (valid state)، فلا يحتاج مستخدم الكائن إلى استدعاء دالة ضبط قبل استخدامه.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'الـ <span class="en">default constructor</span> هو أي constructor يُستدعى بلا وسائط، سواء بلا معاملات أو بمعاملات كلها لها قيم افتراضية.',
        'المترجم يولّده تلقائيًا فقط إذا لم تكتب أي constructor في الـ class، ويتوقف عن ذلك بمجرد كتابة واحد.',
        'يعيده <code>= default</code> ويمنعه <code>= delete</code>.',
        'الـ constructor الضمني لا يصفّر الأنواع الأساسية عند <code>T t;</code>؛ العلاج هو القيم الابتدائية داخل التعريف.',
        'المصفوفات و<code>vector(n)</code> و<code>map::operator[]</code> تحتاج إلى default constructor.',
        'أعضاء الـ class تُبنى بترتيب تعريفها قبل تنفيذ جسم الـ constructor.',
        '<code>T t();</code> تصريح دالة وليست تعريف كائن (most vexing parse).'
      ]}
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الـ default constructor يبني كائنًا بحالة موحدة لا تعتمد على ظروف الاستخدام. لكن كثيرًا من الكائنات تحتاج بيانات عند ولادتها: اسم المالك، مبلغ الافتتاح، أبعاد المستطيل. في الدرس التالي نتعلم الـ <span class="en">Parameterized Constructor</span>: كيف نمرر الوسائط عند التعريف، وكيف نتحقق منها، وكيف نتجنب أخطاء الأسماء المتشابهة والتحويلات الضيقة.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب class اسمه <code>Counter</code> بعضو خاص <code>value_</code>. اجعله يبدأ من الصفر دون كتابة constructor (باستخدام قيمة داخل التعريف)، وأضف الدالتين <code>increment()</code> و<code>get() const</code>. أنشئ كائنًا واستدعِ <code>increment()</code> ثلاث مرات ثم اطبع القيمة.',
      hint: 'اكتب <code>int value_ = 0;</code> في التعريف، ولن تحتاج إلى constructor.',
      solution: { h: 'القيمة الابتدائية داخل التعريف تكفي، والمترجم يولد الـ constructor الضمني الذي يطبقها.', code: String.raw`#include <iostream>
using namespace std;

class Counter {
    int value_ = 0;
public:
    void increment() { ++value_; }
    int get() const { return value_; }
};

int main() {
    Counter c;
    c.increment();
    c.increment();
    c.increment();
    cout << c.get() << endl;    // 3
}` } },
    { type: 'practical', level: 'متوسط', q: 'لديك <code>class Book</code> له constructor واحد <code>Book(const string& title, int pages)</code>. أضف default constructor يجعل العنوان <code>"untitled"</code> وعدد الصفحات 0، ثم أنشئ <code>vector&lt;Book&gt; shelf(3);</code> واطبع عنوان العنصر الأول.',
      hint: 'استخدم قيمًا داخل التعريف ثم <code>Book() = default;</code>.',
      solution: { h: 'نعيد الـ constructor الافتراضي بـ <code>= default</code> مع قيم NSDMI، فيصلح لـ <code>vector(n)</code>.', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Book {
    string title_ = "untitled";
    int pages_ = 0;
public:
    Book() = default;
    Book(const string& t, int p) { title_ = t; pages_ = p; }
    const string& title() const { return title_; }
};

int main() {
    vector<Book> shelf(3);
    cout << shelf[0].title() << endl;    // untitled
}` } },
    { type: 'analysis', level: 'متقدم', q: 'ما نتيجة ترجمة وتشغيل الكود التالي؟ وهل يطبع <code>Gadget()</code> مرة أم مرتين أم لا يطبعها؟ فسّر.',
      code: String.raw`#include <iostream>
using namespace std;

class Gadget {
public:
    Gadget() { cout << "Gadget()" << endl; }
};

int main() {
    Gadget a();
    Gadget b;
    Gadget c{};
    Gadget d[2];
}`,
      hint: 'السطر الأول قد لا يكون تعريف كائن. ثم عدّ العناصر في المصفوفة.',
      solution: { h: 'يترجم الكود ويطبع <code>Gadget()</code> أربع مرات: واحدة لـ <code>b</code>، وواحدة لـ <code>c</code>، واثنتان لعنصري المصفوفة <code>d</code>. أما <code>a</code> فهو تصريح دالة (most vexing parse) ولا يُنشأ كائنًا ولا يُستدعى له constructor.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'أيّ مما يلي يُعد <span class="en">default constructor</span>؟', options: ['<code>Student(string name)</code>', '<code>Student(string name = "x")</code>', '<code>Student(const Student&amp;)</code>', '<code>~Student()</code>'], answer: 1,
      explain: 'الـ default constructor هو ما يمكن استدعاؤه بلا وسائط. الخيار الثاني له قيمة افتراضية لمعامله الوحيد فيُستدعى <code>Student s;</code>.',
      wrong: { 0: 'يتطلب وسيطًا إلزاميًا.', 2: 'هذا copy constructor ويحتاج كائنًا آخر.', 3: 'هذا destructor وليس constructor.' } },
    { type: 'mcq', q: 'ماذا يحدث لـ <code>T t;</code> إذا أضفت إلى class لا يحتوي أي constructor واحدًا بوسائط؟', options: ['يستمر العمل كما هو', 'يتوقف المترجم عن توليد الـ constructor الضمني فيصبح السطر خطأ ترجمة', 'يُستدعى الـ constructor الجديد بقيم صفرية', 'يتحول <code>t</code> إلى مؤشر'], answer: 1,
      explain: 'كتابة أي constructor تُطفئ الـ constructor الضمني. لاستعادته اكتب <code>T() = default;</code>.',
      wrong: { 0: 'كان سيعمل فقط لو بقي الضمني.', 2: 'لا توجد قيم صفرية تلقائية.', 3: 'لا علاقة بالمؤشرات.' } },
    { type: 'tf', q: 'الـ constructor الضمني يصفّر الأعضاء من الأنواع الأساسية مثل <code>int</code> عند كتابة <code>T t;</code> لكائن محلي.', answer: false, explain: 'الأنواع الأساسية تبقى بلا تهيئة وقيمها عشوائية، لذلك نكتب قيمًا ابتدائية داخل التعريف.' },
    { type: 'tf', q: 'السطر <code>Widget w();</code> داخل دالة يصرّح عن دالة اسمها <code>w</code> ولا ينشئ كائنًا.', answer: true, explain: 'هذا هو most vexing parse: كل ما يمكن قراءته كتصريح دالة يُقرأ كتصريح دالة.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`#include <iostream>
using namespace std;

struct Raw { int a; double b; };

int main() {
    Raw r{};
    cout << r.a << " " << r.b;
}`, options: ['<code>0 0</code>', 'قيم عشوائية', 'لا يترجم', '<code>1 1</code>'], answer: 0,
      explain: 'الأقواس <code>{}</code> تطلب value-initialization، فيُصفَّر النوع الذي لا يملك constructor مكتوبًا من المستخدم قبل أي شيء آخر.',
      wrong: { 1: 'ستكون كذلك لو كتبنا <code>Raw r;</code> دون أقواس.', 2: 'الكود صحيح.', 3: 'لا يوجد ما يعطي الواحد هنا.' } },
    { type: 'error', q: 'لماذا لا يترجم هذا الكود؟', code: String.raw`class Point {
    int x_, y_;
public:
    Point(int x, int y) { x_ = x; y_ = y; }
};

int main() {
    Point p;
}`, options: ['لأن الأعضاء private', 'لأنه لا يوجد default constructor بعد كتابة constructor بوسائط', 'لأن اسم الـ class كلمة محجوزة', 'لا يوجد خطأ'], answer: 1,
      explain: 'بعد كتابة constructor واحد لا يولّد المترجم الضمني. الحل: <code>Point() = default;</code> أو تمرير وسائط عند التعريف.',
      wrong: { 0: 'الـ constructor عام ولا علاقة لأعضاء private هنا.', 2: 'Point ليس كلمة محجوزة.', 3: 'الخطأ في السطر <code>Point p;</code>.' } },
    { type: 'complete', q: 'أكمل السطر لاستعادة الـ default constructor المولَّد تلقائيًا:', code: String.raw`class Point {
public:
    Point(int x, int y);
    Point() ____ ____;
};`, accepted: ['= default', '=default'], explain: 'الصيغة <code>Point() = default;</code> تطلب من المترجم توليد الـ constructor الافتراضي رغم وجود constructor آخر.' },
    { type: 'analysis', q: 'في الكود التالي، ما الذي يمنع ترجمة <code>Outer o;</code>؟', code: String.raw`class Inner {
public:
    Inner(int v);
};

class Outer {
    Inner in_;
};

int main() {
    Outer o;
}`,
      options: ['لأن <code>Outer</code> لا يحتوي دوال', 'لأن Inner بلا default constructor فيصبح الـ constructor الضمني لـ Outer محذوفًا', 'لأن العضو private', 'لأن main يجب أن ترجع قيمة'], answer: 1,
      explain: 'الـ constructor الضمني لـ <code>Outer</code> يحاول بناء <code>in_</code> بلا وسائط، ولا يوجد constructor كهذا في <code>Inner</code>، فيُعد محذوفًا.',
      wrong: { 0: 'وجود الدوال لا يؤثر.', 2: 'الخصوصية لا تمنع البناء داخل الـ class.', 3: 'main تُرجع 0 تلقائيًا.' } },
    { type: 'thinking', q: 'تبني <code>class BankAccount</code> لا معنى له دون رقم حساب ومالك. ما الخيار الأنسب بخصوص الـ default constructor؟', options: ['كتابة <code>BankAccount() = default;</code> لتسهيل المصفوفات', 'عدم توفير default constructor، وجعل كل constructor يطلب رقم الحساب والمالك', 'كتابة default constructor يضع رقم الحساب عشوائيًا', 'جعل كل الأعضاء public'], answer: 1,
      explain: 'عندما يكون الكائن الفارغ بلا معنى فاحجبه. يتحول خطأ «حساب بلا مالك» إلى خطأ ترجمة، وهذا أرخص مكان لاكتشافه.',
      wrong: { 0: 'يسمح بحسابات بلا بيانات.', 2: 'رقم عشوائي قد يتصادم مع حساب آخر ولا يمثل شيئًا حقيقيًا.', 3: 'يكشف الحالة ولا يحل المشكلة.' } }
  ]
};
