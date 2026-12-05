/* Module 03 — Lesson 7: Copy Constructor */
window.LESSONS['m3-l7'] = {
  ar: 'الـ Copy Constructor',
  meta: { min: 40, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'كل constructors الدروس السابقة بنت كائنًا من <em>قيم</em>: أرقام ونصوص نمررها. لكن في برامج حقيقية نحتاج كثيرًا كائنًا جديدًا يكون <strong>صورة من كائن موجود</strong>: نسخة احتياطية من الإعدادات قبل تجربة تغيير، أو فاتورة جديدة تبدأ من فاتورة قديمة، أو ببساطة دالة تستقبل كائنًا لتعمل عليه. هذا ما يخدمه نوع خاص من الـ constructors اسمه <span class="en">Copy Constructor</span>.' },
      { t: 'p', h: 'الجميل أنك استعملته مرات كثيرة دون أن تكتبه: كلما كتبت <code>string b = a;</code> أو مررت <code>vector</code> إلى دالة بالقيمة، نُفِّذ copy constructor. ولأن المترجم يولّده تلقائيًا لكل class، فلا يلاحظه معظم المبتدئين حتى يقع الخطأ. في هذا الدرس نتعلم متى يُستدعى بالضبط، وكيف يبدو توقيعه، ولماذا معامله <code>const T&amp;</code> وليس <code>T</code>، وماذا يفعل الإصدار الذي يولده المترجم، ومتى نكتبه بأنفسنا ومتى نحظره.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'كتابة copy constructor بالتوقيع الصحيح <code>T(const T&amp; other)</code> وقراءة توقيعه كجملة: «ابنِ كائنًا جديدًا من كائن ثابت لا أغيّره».',
        'تحديد المواضع الثلاثة التي يُستدعى فيها: التهيئة من كائن، والتمرير بالقيمة، والإرجاع بالقيمة.',
        'تفسير سبب منع المعامل بالقيمة <code>T(T other)</code>، وسبب اعتماد <code>const T&amp;</code>.',
        'معرفة ما يفعله الـ copy constructor الذي يولّده المترجم: نسخ كل عضو بترتيب إعلانه.',
        'التمييز بين النسخ والإسناد: <code>T b = a;</code> مختلف عن <code>b = a;</code> بعد إنشاء <code>b</code>.',
        'فهم حذف النسخ (<span class="en">copy elision</span>) في C++17: متى يكون مضمونًا (prvalue) ومتى هو اختياري (NRVO).',
        'تقدير متى يستحق الأمر كتابة النسخة بنفسك، وكيف تحظرها بـ <code>= delete</code>.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'ما هو الـ Copy Constructor؟' },
      { t: 'def', term: 'Copy Constructor', h: 'constructor يمكن استدعاؤه بوسيط واحد من نوع الـ class نفسه (مرجع إليه)، وهدفه بناء كائن جديد مطابق لكائن موجود. توقيعه المعتاد: <code>ClassName(const ClassName&amp; other)</code>.' },
      { t: 'p', h: 'لاحظ أنه ليس دالة جديدة في اللغة: هو constructor عادي تحدد قواعد اللغة متى يُختار. والفرق عن الـ parameterized constructor الذي تعلمناه أن وسيطه هو <em>كائن</em> من النوع نفسه، لا قيمة بدائية.' },
      { t: 'h3', h: 'ثلاثة مواضع يُستدعى فيها' },
      { t: 'ul', items: [
        '<strong>التهيئة من كائن موجود:</strong> <code>Book b = a;</code> و<code>Book b(a);</code> و<code>Book b{a};</code>. الصيغ الثلاث تُنشئ <code>b</code> جديدًا.',
        '<strong>التمرير بالقيمة:</strong> <code>void show(Book x)</code>. عند <code>show(a)</code> يُبنى المعامل <code>x</code> كنسخة من <code>a</code>، وتُهدم النسخة عند نهاية الاستدعاء.',
        '<strong>الإرجاع بالقيمة:</strong> <code>Book f(const Book&amp; b) { return b; }</code>. القيمة المُرجَعة كائن جديد منسوخ، إلا إذا حذف المترجم النسخة (انظر أدناه).'
      ]},
      { t: 'callout', k: 'key', title: 'سؤال التشخيص السريع', h: 'عند كل سطر تشك فيه اسأل: <strong>هل يُنشأ كائن جديد من كائن موجود من النوع نفسه؟</strong> إن كان الجواب نعم فالـ copy constructor هو المرشح. وإن كان الكائن موجودًا أصلًا ونسند إليه قيمة جديدة (<code>b = a;</code>) فهذا <em>إسناد</em> (<span class="en">assignment</span>)، وله دالة مختلفة سنراها لاحقًا.' },
      { t: 'h3', h: 'لماذا <code>const T&amp;</code>؟' },
      { t: 'p', h: 'لهذا التوقيع سببان مستقلان، وكل جزء منه بقصد:' },
      { t: 'ul', items: [
        '<strong>المرجع <code>&amp;</code> لا القيمة:</strong> لو كان المعامل بالقيمة <code>Book(Book other)</code> لاحتاج تمرير الوسيط إلى <em>نسخه</em>، أي استدعاء الـ copy constructor نفسه، الذي يحتاج نسخًا، وهكذا بلا نهاية. لذلك يرفض المترجم هذا الإعلان بالنص: «invalid constructor».',
        '<strong>الثابت <code>const</code>:</strong> النسخ لا ينبغي أن يغيّر الأصل. وبدون <code>const</code> لا يقبل المعامل كائنًا ثابتًا (<code>const Book c(...)</code>) ولا كائنًا مؤقتًا بلا اسم، وهذا يكسر مواضع كثيرة صحيحة.'
      ]},
      { t: 'h3', h: 'ما الذي يولّده المترجم؟' },
      { t: 'p', h: 'إن لم تكتب copy constructor فالمترجم يولد لك واحدًا (<span class="en">implicitly-declared copy constructor</span>) يفعل أمرًا واحدًا: ينسخ كل عضو <strong>بترتيب إعلانه</strong> في الـ class. الأعضاء من الأنواع الأساسية تُنسخ قيمتها بالبايت، والأعضاء من أنواع class تُنسخ باستدعاء copy constructor الخاص بها. لهذا ينسخ <code>Student</code> الذي يحتوي <code>string</code> و<code>vector</code> نسخة مستقلة صحيحة بلا أي كود منك.' },
      { t: 'h3', h: 'الجدول: النسخ والإسناد' },
      { t: 'table', head: ['', 'Copy Constructor', 'Copy Assignment'], rows: [
        ['متى؟', 'عند <strong>إنشاء</strong> كائن جديد من كائن', 'عند إسناد قيمة لكائن <strong>موجود</strong>'],
        ['مثال', '<code>T b = a;</code> أو <code>T b(a);</code>', '<code>b = a;</code> (بعد تعريف <code>b</code>)'],
        ['التوقيع', '<code>T(const T&amp;)</code>', '<code>T&amp; operator=(const T&amp;)</code>'],
        ['هل لـ <code>b</code> حالة سابقة؟', 'لا: يُبنى من العدم', 'نعم: يجب التخلص منها أولًا'],
        ['يولّده المترجم؟', 'نعم', 'نعم']
      ]}
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'علامة <code>=</code> في التهيئة لا تعني إسنادًا' },
      { t: 'p', h: 'يخطئ كثير من المبتدئين فيظنون أن <code>Book b = a;</code> إسناد لأن فيه علامة <code>=</code>. لكن <code>b</code> هنا يُنشأ للتو، والعلامة جزء من صيغة <em>التهيئة</em> (<span class="en">copy-initialization</span>). النتيجة: يُستدعى copy constructor ولا يُستدعى <code>operator=</code> أبدًا. أما إن أُعلن <code>b</code> في سطر ثم كتبت <code>b = a;</code> في سطر لاحق فهذا إسناد. التمييز بينهما مهم جدًا حين نكتب النسختين بأنفسنا لاحقًا.' },
      { t: 'h3', h: 'التمرير بالقيمة: نسخة في كل استدعاء' },
      { t: 'p', h: 'حين تستقبل دالة معاملها بالقيمة فهي تتلقى <em>نسخة</em>. وهذا مقصود أحيانًا (حين تريد التعديل على صورة خاصة بك)، لكنه يكلّف في الكائنات الكبيرة، لأن كل استدعاء ينفذ constructor ثم destructor. القاعدة العملية: للقراءة فقط مرر <code>const T&amp;</code>، وللتعديل على نسخة خاصة مرر <code>T</code> بالقيمة عن قصد، وللتعديل على الأصل مرر <code>T&amp;</code>. أما الأنواع الصغيرة مثل <code>int</code> و<code>double</code> فالقيمة أسرع وأبسط.' },
      { t: 'h3', h: 'الإرجاع بالقيمة وحذف النسخ' },
      { t: 'p', h: 'قد يبدو أن كل <code>return</code> لكائن يعني نسخة، لكن المترجم يحذف كثيرًا منها. وقواعد C++17 تفصل بين حالتين:' },
      { t: 'ul', items: [
        '<strong>حذف مضمون (<span class="en">guaranteed copy elision</span>)</strong> منذ C++17: حين تهيّئ كائنًا من <span class="en">prvalue</span>، أي تعبير ينتج كائنًا مؤقتًا بلا اسم مثل <code>return Book("x");</code> أو <code>Book b = make();</code>. هنا لا يحدث نسخ ولا نقل أصلًا، حتى لو كان الـ copy constructor محذوفًا. الكائن يُبنى مباشرة في موضعه النهائي عند المستدعي.',
        '<strong>حذف اختياري (<span class="en">NRVO</span>)</strong> حين تعيد <em>متغيرًا محليًا له اسم</em>: <code>Book b("x"); return b;</code>. يجوز للمترجم أن يبني <code>b</code> مباشرة في مكان القيمة المُرجَعة، وأغلب المترجمين يفعل ذلك، لكنه ليس مضمونًا بالمعيار، ولذلك يجب أن يبقى الـ copy (أو move) constructor صالحًا للاستدعاء. وإن كان الناتج يعتمد على أن النسخة حُذفت (مثل طباعة داخل الـ constructor) فبرنامجك يتصرف بحسب المترجم وإعداداته.',
        '<strong>لا حذف إطلاقًا</strong> حين تعيد شيئًا ليس محليًا في الدالة، كمعامل أو عضو أو مرجع: <code>return t;</code> حيث <code>t</code> هو <code>const T&amp;</code> يجب أن ينسخ.'
      ]},
      { t: 'callout', k: 'warn', title: 'لا تكتب <code>return std::move(local);</code>', h: 'يظن البعض أن هذا أسرع، لكنه يمنع NRVO لأن التعبير لم يعد اسم المتغير المحلي مباشرة. اكتب <code>return local;</code> ودع المترجم يقرر.' },
      { t: 'h3', h: 'الأعضاء الكائنية تُنسخ بـ copy constructor الخاص بها' },
      { t: 'p', h: 'حين يحتوي class على أعضاء من أنواع class أخرى (<code>string</code>، <code>vector</code>، أو class كتبته أنت)، فإن الـ copy constructor المولَّد ينسخ كل عضو منها باستدعاء الـ copy constructor الخاص به. لذا أي class كل أعضائه إما أنواع أساسية وإما كائنات تعرف كيف تنسخ نفسها (مثل <code>std::string</code> و<code>std::vector</code>) يعمل النسخ المولَّد معه بشكل صحيح تمامًا. والمشكلة لا تظهر إلا مع <strong>الأعضاء المؤشرة</strong> كما سنرى في الدرسين التاليين.' },
      { t: 'h3', h: 'متى تكتب النسخة بنفسك؟' },
      { t: 'ul', items: [
        'حين يجب أن تختلف النسخة عن الأصل بشيء مقصود: معرّف جديد، أو طابع زمني، أو اسم يحمل علامة «copy».',
        'حين يملك الـ class <strong>موردًا</strong> (ذاكرة <code>new</code>، ملفًا، اتصالًا) ولا يكفي نسخ المؤشر نفسه: الدروس 8 و9.',
        'حين تريد تسجيل عدد النسخ أو مراقبتها أثناء التطوير (كما في أمثلتنا).',
        'حين تريد <strong>حظر</strong> النسخ كليًا: <code>T(const T&amp;) = delete;</code> لأن الكائن يمثل شيئًا فريدًا (مقبس شبكة، قفل).'
      ]},
      { t: 'p', h: 'وفي المقابل، إن كان المولَّد يكفي فلا تكتب شيئًا. الكود الذي لا تكتبه لا يحتوي أخطاءً. ومن الشائع أن يُقال: إذا لم تحتج لكتابة النسخة فلا تكتبها، وإن احتجتها فغالبًا تحتاج destructor ومعاملي إسناد أيضًا (سنسميها لاحقًا «قاعدة الثلاثة»).' },
      { t: 'h3', h: 'الحظر بـ <code>= delete</code> و<code>= default</code>' },
      { t: 'p', h: 'الكلمتان تعبّران عن النية صراحة. <code>= default</code> يقول «أريد النسخة التي يولدها المترجم» (وتفيد حين أعلنت constructors أخرى وتريد التوضيح)، و<code>= delete</code> يقول «لا نسخ لهذا الـ class»، فأي محاولة نسخ تتوقف عند الترجمة بخطأ «use of deleted function». هذا أفضل من تركها صالحة ثم ظهور سلوك غريب وقت التشغيل.' },
      { t: 'h3', h: 'ملاحظة عن الـ move' },
      { t: 'p', h: 'منذ C++11 يوجد أيضًا <span class="en">move constructor</span> يسرق موارد كائن مؤقت بدل نسخها. ولا نحتاجه في هذا الدرس، لكن تذكّر أن كتابتك لـ copy constructor تمنع المترجم من توليد move تلقائيًا، فتبقى كل عمليات «النقل» نسخًا. سنرجع لذلك في وحدات لاحقة.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm3c-copy-ctor', title: 'متى يُستدعى الـ copy constructor؟', cap: 'ثلاثة مواضع تؤدي كلها إلى المسار نفسه، ويمنع المترجم المعامل بالقيمة كي لا تدخل النسخة في دوامة.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'ثلاث صيغ تهيئة تستدعي الـ copy constructor', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Book {
    string title_;
    int pages_;
public:
    Book(const string& title, int pages) : title_(title), pages_(pages) {
        cout << "ctor " << title_ << endl;
    }
    Book(const Book& other) : title_(other.title_), pages_(other.pages_) {
        cout << "copy of " << other.title_ << endl;
    }
};

int main() {
    Book a("C++", 400);
    Book b = a;         // copy initialization
    Book c(a);          // direct initialization
    Book d{a};          // brace initialization
}`,
        output: 'ctor C++\ncopy of C++\ncopy of C++\ncopy of C++',
        steps: ['السطر الأول يستدعي الـ constructor العادي ويطبع <code>ctor C++</code>.', 'الأسطر الثلاثة التالية تنشئ <code>b</code> و<code>c</code> و<code>d</code> من <code>a</code> بصيغ مختلفة، وكلها تختار الـ constructor الذي معامله <code>const Book&amp;</code>.', 'داخل الـ copy constructor نقرأ الأعضاء من <code>other</code> (الأصل) ونبني بها أعضاء الكائن الجديد في القائمة.'],
        why: 'الصيغ الثلاث متكافئة هنا لأن الـ constructor ليس <code>explicit</code>. الأصل <code>a</code> لا يتغير أبدًا، لذلك أخذناه <code>const</code>.',
        notes: ['الطباعة داخل الـ copy constructor تقنية تعليمية مفيدة: تكشف لك عدد النسخ الفعلية في برنامجك.', 'في C++17 ما زال النسخ هنا واجبًا لأن مصدره كائن موجود له اسم (<code>a</code>) وليس prvalue.'] },
      { t: 'code', level: 'BASIC', title: 'النسخة المولَّدة تعطي كائنًا مستقلًا', code: String.raw`#include <iostream>
using namespace std;

class Point {
    int x_, y_;
public:
    Point(int x, int y) : x_(x), y_(y) {}
    void move(int dx, int dy) { x_ += dx; y_ += dy; }
    void print(const char* name) const {
        cout << name << " = (" << x_ << ", " << y_ << ")" << endl;
    }
};

int main() {
    Point a(1, 2);
    Point b = a;        // الـ copy constructor من المترجم
    a.move(10, 10);
    a.print("a");
    b.print("b");
}`,
        output: 'a = (11, 12)\nb = (1, 2)',
        steps: ['لم نكتب أي copy constructor في <code>Point</code>، ومع ذلك <code>Point b = a;</code> يعمل.', 'المترجم ولّد نسخة تنسخ <code>x_</code> ثم <code>y_</code>، فصار لـ <code>b</code> قيمتاه الخاصتان.', 'حين نحرك <code>a</code> لا يتأثر <code>b</code>، لأن كل كائن يملك أعضاءه في ذاكرته.'],
        why: 'هذا هو الوضع الطبيعي لأغلب الـ classes: أعضاؤها قيم عادية، فتكفي النسخة المولَّدة ولا حاجة إلى كتابة شيء.',
        notes: ['الاستقلال هنا صحيح لأن الأعضاء قيم. لو كان العضو مؤشرًا لاختلف الأمر، وهو موضوع الدرس القادم.', 'يمكنك أن تتحقق من وجود النسخة المولَّدة بتغيير <code>b</code> وطباعة الاثنين كما فعلنا.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'تمرير بالقيمة مقابل <code>const&amp;</code>', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Tracer {
    string name_;
public:
    explicit Tracer(const string& n) : name_(n) { cout << "  ctor " << name_ << endl; }
    Tracer(const Tracer& o) : name_(o.name_ + "'") { cout << "  copy " << name_ << endl; }
    ~Tracer() { cout << "  dtor " << name_ << endl; }
};

void byValue(Tracer t)           { cout << "  in byValue" << endl; }
void byConstRef(const Tracer& t) { cout << "  in byConstRef" << endl; }

int main() {
    Tracer a("a");
    cout << "byValue:" << endl;
    byValue(a);
    cout << "byConstRef:" << endl;
    byConstRef(a);
    cout << "end of main" << endl;
}`,
        output: '  ctor a\nbyValue:\n  copy a\'\n  in byValue\n  dtor a\'\nbyConstRef:\n  in byConstRef\nend of main\n  dtor a',
        steps: ['<code>byValue(a)</code> ينشئ المعامل <code>t</code> بنسخة من <code>a</code>. أضفنا علامة <code>\'</code> لاسم النسخة لنميزها: <code>a\'</code>.', 'تُهدم النسخة <code>a\'</code> بعد انتهاء الدالة، فنرى <code>dtor a\'</code> قبل السطر التالي.', '<code>byConstRef(a)</code> لا يطبع شيئًا من الـ constructors: المعامل مجرد اسم آخر لـ <code>a</code>. ويبقى <code>a</code> إلى نهاية <code>main</code>.'],
        why: 'الفرق بين السطرين هو فرق عملي بين «نسخ وهدم لكل استدعاء» و«لا شيء». ومع كائن يحمل <code>vector</code> ضخمًا يتحول الفرق إلى بطء ملحوظ.',
        notes: ['<code>explicit</code> على الـ constructor العادي يمنع <code>Tracer t = "x";</code>. سنفصّله في الدرس 15.', 'ترتيب الهدم بين نسخة المعامل ونهاية العبارة قد يختلف بين المترجمات في حالات معقدة، لكن هنا لا يوجد غير نسخة واحدة.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'الإرجاع بالقيمة: حذف مضمون وحالة تنسخ', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Tracer {
    string name_;
public:
    explicit Tracer(const string& n) : name_(n) { cout << "  ctor " << name_ << endl; }
    Tracer(const Tracer& o) : name_(o.name_ + "'") { cout << "  copy " << name_ << endl; }
    ~Tracer() { cout << "  dtor " << name_ << endl; }
};

Tracer make()                { return Tracer("temp"); }   // prvalue
Tracer pick(const Tracer& t) { return t; }                // ليس محليًا: لا حذف

int main() {
    cout << "make:" << endl;
    Tracer a = make();
    cout << "pick:" << endl;
    Tracer b = pick(a);
    cout << "end of main" << endl;
}`,
        output: 'make:\n  ctor temp\npick:\n  copy temp\'\nend of main\n  dtor temp\'\n  dtor temp',
        steps: ['<code>make()</code> يعيد prvalue (<code>Tracer("temp")</code> بلا اسم)، فمنذ C++17 يُبنى مباشرة داخل <code>a</code>: نرى <code>ctor temp</code> فقط وبلا نسخة.', '<code>pick(a)</code> يعيد معاملًا هو مرجع، ولا يمكن بناء <code>b</code> في مكانه، فيجب أن يُستدعى copy constructor: <code>copy temp\'</code>.', 'عند نهاية <code>main</code> تُهدم الكائنات بعكس ترتيب إنشائها: <code>b</code> (وهو <code>temp\'</code>) ثم <code>a</code>.'],
        why: 'الحالة الأولى مضمونة بالمعيار، فيمكنك الاعتماد عليها. وفي الحالة الثانية النسخة <em>مطلوبة</em> ولا بديل عنها، فالإرجاع لا يعني نسخًا دائمًا ولا يعني حذفًا دائمًا.',
        notes: ['لو كتبنا بدل <code>make</code> دالة تعيد متغيرًا محليًا مسمًّى لكان الحذف (NRVO) متروكًا للمترجم. أغلبها يحذف، لكننا لم نضع مثل هذا البرنامج لأن ناتجه غير مضمون.', 'لو حذفنا الـ copy constructor من <code>Tracer</code> (<code>= delete</code>) لظل <code>make()</code> صالحًا في C++17، أما <code>pick</code> فيفشل.'] },
      { t: 'code', level: 'ADVANCED', title: 'نسخة تختلف عن الأصل عن قصد', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Document {
    static inline int next_ = 1;        // C++17: تعريف داخل الـ class
    int id_;
    string title_;
public:
    Document(const string& t) : id_(next_++), title_(t) {}
    Document(const Document& o) : id_(next_++), title_(o.title_ + " (copy)") {}
    void print() const { cout << "#" << id_ << " " << title_ << endl; }
};

int main() {
    Document a("Report");
    Document b = a;
    Document c = b;
    a.print(); b.print(); c.print();
}`,
        output: '#1 Report\n#2 Report (copy)\n#3 Report (copy) (copy)',
        steps: ['كل مستند له معرّف فريد يأتي من عدّاد ساكن مشترك (<code>next_</code>). النسخة المولَّدة كانت ستنسخ المعرّف نفسه فيتكرر.', 'لذلك كتبنا copy constructor يأخذ <em>معرّفًا جديدًا</em> ويضيف علامة إلى العنوان، ولا ينسخ <code>id_</code> حرفيًا.', 'نسخ <code>b</code> الذي هو نفسه نسخة يعطي <code>(copy) (copy)</code> ومعرّفًا ثالثًا، فبقي كل معرّف فريدًا.'],
        why: 'هذا نموذج لحالة تستحق فيها النسخة تعريفًا خاصًا: الأعضاء كلها قيم عادية، لكن <em>معنى</em> «النسخة» في المجال يختلف عن نسخ البايتات.',
        notes: ['<code>static inline</code> لأعضاء البيانات ميزة C++17 تعفيك من تعريف العضو خارج الـ class في ملف cpp.', 'تأكد أن كل عضو في الـ class مذكور في قائمة تهيئة النسخة. العضو الذي تنساه يُهيَّأ افتراضيًا لا بنسخة، وهذا خطأ صامت.'] },
      { t: 'code', level: 'ADVANCED', title: 'الأعضاء الكائنية: المولَّد يكفي', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Student {
    string name_;
    vector<int> grades_;
public:
    Student(const string& n, vector<int> g) : name_(n), grades_(g) {}
    void add(int g) { grades_.push_back(g); }
    void print() const {
        cout << name_ << ":";
        for (int g : grades_) cout << " " << g;
        cout << endl;
    }
};

int main() {
    Student a("Sara", {80, 90});
    Student b = a;          // المترجم ينسخ string وvector عضوًا بعضو
    a.add(70);
    b.add(100);
    a.print();
    b.print();
}`,
        output: 'Sara: 80 90 70\nSara: 80 90 100',
        steps: ['لم نكتب copy constructor. النسخة المولَّدة تنسخ <code>name_</code> بـ copy constructor الخاص بـ <code>string</code>، وتنسخ <code>grades_</code> بنسخة <code>vector</code>.', '<code>vector</code> يملك مصفوفته الخاصة وينسخها نسخة كاملة، فكل طالب له درجاته المستقلة.', 'إضافة 70 لـ <code>a</code> وإضافة 100 لـ <code>b</code> لا يتداخلان.'],
        why: 'هذا من أسباب نصيحة «استعمل <code>string</code> و<code>vector</code> بدل المؤشرات الخام»: تحصل على نسخ صحيح مجانًا. المشاكل لا تبدأ إلا إذا أدرت الذاكرة بنفسك.',
        notes: ['إن غيّرت <code>vector&lt;int&gt;</code> إلى <code>int*</code> لانهار هذا التصرف، وهذا موضوع الدرس 8.', 'القاعدة: النسخة المولَّدة صحيحة بقدر صحة نسخ أعضائها.'] },
      { t: 'code', level: 'ADVANCED', title: 'حظر النسخ بـ <code>= delete</code>', code: String.raw`#include <iostream>
using namespace std;

class Socket {
    int fd_;
public:
    explicit Socket(int fd) : fd_(fd) {}
    Socket(const Socket&) = delete;             // ممنوع النسخ
    Socket& operator=(const Socket&) = delete;
    int fd() const { return fd_; }
};

void use(const Socket& s) { cout << "using " << s.fd() << endl; }
// void bad(Socket s) {}      // خطأ: لا يمكن بناء s بنسخة

int main() {
    Socket s(7);
    use(s);                   // بالمرجع: مقبول
    // Socket t = s;          // خطأ: use of deleted function
}`,
        output: 'using 7',
        steps: ['نحذف الـ copy constructor وعامل الإسناد معًا، لأن أحدهما وحده يترك ثغرة.', 'تمرير <code>s</code> بالمرجع إلى <code>use</code> مقبول لأنه لا ينسخ. أما السطران المعلَّقان فكلاهما يطلبان نسخة فيرفضهما المترجم.', 'الخطأ يظهر وقت الترجمة بدل أن يظهر عطلًا وقت التشغيل.'],
        why: 'كائن يمثل شيئًا واحدًا في العالم، كمقبس أو ملف مفتوح، لا معنى لنسخه. الحظر الصريح أفضل من نسخة تظهر آثارها لاحقًا.',
        notes: ['كثير من أنواع المكتبة القياسية غير قابلة للنسخ بهذه الطريقة، مثل <code>std::unique_ptr</code> و<code>std::thread</code>.', 'الاسم <code>fd</code> اختصار «file descriptor». المثال لا يفتح مقبسًا حقيقيًا، فالرقم 7 اعتباطي.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'لقطة إعدادات قبل التجربة', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Settings {
    string theme_;
    int fontSize_;
    vector<string> recent_;
public:
    Settings(const string& t, int f) : theme_(t), fontSize_(f) {}
    void setTheme(const string& t) { theme_ = t; }
    void setFont(int f) { fontSize_ = f; }
    void open(const string& file) { recent_.push_back(file); }
    void print(const char* label) const {
        cout << label << ": " << theme_ << ", " << fontSize_ << ", recent=" << recent_.size() << endl;
    }
};

int main() {
    Settings current("light", 12);
    current.open("a.txt");
    Settings backup = current;          // لقطة قبل التجربة
    current.setTheme("dark");
    current.setFont(18);
    current.open("b.txt");
    current.print("current");
    backup.print("backup");
    current = backup;                   // التراجع (إسناد لا copy constructor)
    current.print("restored");
}`,
        output: 'current: dark, 18, recent=2\nbackup: light, 12, recent=1\nrestored: light, 12, recent=1',
        steps: ['<code>Settings backup = current;</code> يلتقط حالة الإعدادات في لحظة معينة، بالنسخة المولَّدة.', 'نغيّر <code>current</code> كما نشاء: اللقطة تحتفظ بالقيم القديمة كلها حتى قائمة الملفات الأخيرة.', 'للتراجع نستعمل <code>current = backup;</code>: هذا <em>إسناد</em> لأن <code>current</code> موجود، وليس copy constructor.'],
        why: 'هذا أحد الاستخدامات الشائعة للنسخ: التجربة على صورة ثم القبول أو التراجع. نسخة واحدة بسطر واحد تغني عن تذكر كل حقل يدويًا.',
        notes: ['إضافة عضو جديد للـ class لا تتطلب تعديل أي نسخ: المولَّد يشمله تلقائيًا.', 'في التطبيقات الكبيرة تُخزَّن عدة لقطات في <code>vector&lt;Settings&gt;</code> لتحقيق «تراجع متعدد».'] },
      { t: 'code', level: 'REAL-WORLD', title: 'قياس عدد النسخ في ثلاثة توقيعات', code: String.raw`#include <iostream>
using namespace std;

class Probe {
public:
    static inline int copies = 0;
    static inline int ctors = 0;
    Probe() { ++ctors; }
    Probe(const Probe&) { ++copies; }
};

void viaValue(Probe p)            {}
void viaConstRef(const Probe& p)  {}
void viaRef(Probe& p)             {}

int main() {
    Probe p;
    for (int i = 0; i < 3; ++i) viaValue(p);
    cout << "after viaValue x3:    copies=" << Probe::copies << endl;
    for (int i = 0; i < 3; ++i) viaConstRef(p);
    cout << "after viaConstRef x3: copies=" << Probe::copies << endl;
    for (int i = 0; i < 3; ++i) viaRef(p);
    cout << "after viaRef x3:      copies=" << Probe::copies << endl;
    cout << "ctors=" << Probe::ctors << endl;
}`,
        output: 'after viaValue x3:    copies=3\nafter viaConstRef x3: copies=3\nafter viaRef x3:      copies=3\nctors=1',
        steps: ['كائن <code>Probe</code> يعدّ نسخه في عضو ساكن، وينشئ كائنًا واحدًا فقط في <code>main</code>.', 'ثلاث استدعاءات بالقيمة ترفع العدّاد إلى 3. والاستدعاءات التالية بالمرجع (ثابت أو غير ثابت) لا ترفعه أبدًا.', 'الـ constructor العادي استُدعي مرة واحدة فقط، لأن كل ما عداه نسخ.'],
        why: 'أسلوب القياس هذا يفيدك في مشروع حقيقي: اجعل نسخة مؤقتة تعدّ نفسها ثم تتبع المسارات التي تنسخ دون أن تدري، قبل أن تحكم أن البطء من مكان بعينه.',
        notes: ['الأعضاء الساكنة تُشرح بتفصيل أكثر في وحدة لاحقة. يكفي الآن أنها مشتركة بين كل الكائنات.', 'هذا الـ copy constructor لا ينسخ شيئًا لأن <code>Probe</code> بلا أعضاء بيانات، فهو يعدّ فقط.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'ثلاثة توقيعات لدالة تستقبل كائنًا: ماذا يحدث؟', head: ['التوقيع', 'نسخة؟', 'يعدّل الأصل؟', 'يقبل كائنًا ثابتًا أو مؤقتًا؟', 'متى؟'], rows: [
        ['<code>void f(T x)</code>', 'نعم، عند كل استدعاء', 'لا', 'نعم', 'حين تريد صورة خاصة لتعدّلها، أو النوع صغير'],
        ['<code>void f(const T&amp; x)</code>', 'لا', 'لا', 'نعم', 'الأفضل للقراءة فقط'],
        ['<code>void f(T&amp; x)</code>', 'لا', 'نعم', '✗ لا يقبلهما', 'حين تعدّل الأصل عمدًا']
      ]},
      { t: 'table', cap: 'أي توقيع لـ copy constructor صحيح؟', head: ['التوقيع', 'الحالة', 'ملاحظة'], rows: [
        ['<code>T(const T&amp;)</code>', '✓ المعتاد', 'يقبل كل شيء'],
        ['<code>T(T&amp;)</code>', 'مقبول لكنه ضيق', 'لا يقبل ثابتًا ولا مؤقتًا'],
        ['<code>T(T)</code>', '✗ ممنوع', 'استدعاء يعيد نفسه بلا نهاية'],
        ['<code>T(const T&amp;) = delete</code>', '✓ حظر', 'النسخ يتوقف وقت الترجمة'],
        ['<code>T(const T&amp;) = default</code>', '✓ صريح', 'النسخة المولَّدة بنية مكتوبة']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'file', t: 'نسخة احتياطية', h: 'التقاط حالة كائن إعدادات أو مستند قبل تعديل مجازف، ثم الرجوع إليها إذا فشلت التجربة.' },
        { ic: 'bank', t: 'فاتورة من فاتورة', h: 'فاتورة جديدة تبدأ من بنود فاتورة قديمة، لكنها تأخذ رقمًا وتاريخًا جديدين، فنحتاج نسخة بمنطق خاص.' },
        { ic: 'cpu', t: 'تمرير لدالة', h: 'دالة تقرأ كائنًا كبيرًا للعرض: <code>const T&amp;</code> يغنيها عن نسخه عند كل استدعاء.' },
        { ic: 'shield', t: 'مورد فريد', h: 'مقبس أو ملف أو قفل لا معنى لتكراره: نحظر النسخة صراحة بـ <code>= delete</code>.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Book {
    string title_;
public:
    Book(const string& t) : title_(t) {}
    Book(Book other)               // ✗ ERROR: invalid constructor; you probably meant 'Book (const Book&)'
        : title_(other.title_) {}
};`, why: 'المعامل بالقيمة يتطلب نسخ الوسيط، وهذا يستدعي الـ copy constructor نفسه، وهكذا بلا نهاية. لذلك يرفضه المترجم.', right: String.raw`class Book {
    string title_;
public:
    Book(const string& t) : title_(t) {}
    Book(const Book& other)        // ✓ مرجع ثابت
        : title_(other.title_) {}
};`, avoid: 'معامل الـ copy constructor مرجع دائمًا، وثابت في الغالب: <code>const T&amp;</code>.' },
      { t: 'fix', wrong: String.raw`class Account {
    string owner_;
    double balance_;
public:
    Account(const string& o, double b) : owner_(o), balance_(b) {}
    Account(const Account& other) : owner_(other.owner_) {}   // ✗ نسيان balance_
};
// Account b = a;  ← b.balance_ قيمة عشوائية`, why: 'عند كتابة النسخة بنفسك يتحمل الكود مسؤولية كل عضو. أي عضو غير مذكور في القائمة يُهيَّأ افتراضيًا (وللأنواع الأساسية يبقى بلا قيمة محددة)، ولن يحذرك المترجم بالضرورة.', right: String.raw`class Account {
    string owner_;
    double balance_;
public:
    Account(const string& o, double b) : owner_(o), balance_(b) {}
    Account(const Account& other)
        : owner_(other.owner_), balance_(other.balance_) {}   // ✓ كل الأعضاء
};`, avoid: 'إن كانت النسخة المولَّدة تكفي فلا تكتب شيئًا. وإن كتبتها فراجع كل عضو في الـ class، وفعّل <code>-Wextra</code>.' },
      { t: 'fix', wrong: String.raw`void show(Report r) { /* قراءة فقط */ }     // ✗ نسخة كاملة عند كل استدعاء

for (int i = 0; i < 1000; ++i)
    show(bigReport);                          // ألف نسخة لا فائدة منها`, why: 'الدالة تقرأ ولا تعدّل، فأي نسخة هنا هدر: constructor وdestructor وربما ذاكرة كبيرة عند كل استدعاء.', right: String.raw`void show(const Report& r) { /* قراءة فقط */ }   // ✓ لا نسخ

for (int i = 0; i < 1000; ++i)
    show(bigReport);`, avoid: 'للقراءة فقط مرر <code>const T&amp;</code>، إلا إذا كان النوع صغيرًا كـ <code>int</code> أو <code>double</code>.' },
      { t: 'fix', wrong: String.raw`class Box {
    int w_;
public:
    Box(int w) : w_(w) {}
    Box(Box& other) : w_(other.w_) {}     // ✗ بلا const
};

const Box c(5);
Box d = c;      // ✗ ERROR: binding reference of type 'Box&' to 'const Box' discards qualifiers`, why: 'معامل غير ثابت <code>Box&amp;</code> لا يقبل كائنًا ثابتًا، فلا يوجد constructor صالح للنسخ، ومع <code>const</code> يتوقف المترجم.', right: String.raw`class Box {
    int w_;
public:
    Box(int w) : w_(w) {}
    Box(const Box& other) : w_(other.w_) {}   // ✓
};

const Box c(5);
Box d = c;      // ✓`, avoid: 'أضف <code>const</code> دائمًا إلى مرجع المصدر في الـ copy constructor.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'اترك المترجم يولّد النسخة ما دام أعضاء الـ class قيمًا أو كائنات تعرف كيف تنسخ نفسها (<code>string</code> و<code>vector</code>).',
        'إن كتبت النسخة فاجعل توقيعها <code>T(const T&amp;)</code>، وأهِّل كل أعضاء الـ class في قائمة التهيئة.',
        'مرر الكائنات الكبيرة للقراءة بـ <code>const T&amp;</code>، ولا تمرّرها بالقيمة إلا حين تحتاج صورة خاصة بك.',
        'ميّز في ذهنك بين التهيئة (<code>T b = a;</code>) والإسناد (<code>b = a;</code>)، فلكل منهما دالة.',
        'لا تكتب <code>return std::move(local);</code>: يمنع حذف النسخ الاختياري.',
        'لا تعتمد في صحة برنامجك على أن المترجم حذف نسخة محلية (NRVO)؛ الحذف المضمون يخص prvalue فقط.',
        'حين يمثل الكائن مواردًا فريدة فاحظر النسخة بـ <code>= delete</code> بدل تركها تعمل بشكل خاطئ.',
        'استعمل طباعة أو عدّادًا ساكنًا في الـ copy constructor أثناء التطوير لاكتشاف النسخ غير المقصودة.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'الـ copy constructor يبني كائنًا جديدًا من كائن موجود من النوع نفسه، بتوقيع <code>T(const T&amp;)</code>.',
        'يُستدعى عند التهيئة من كائن (<code>T b = a;</code>)، وعند التمرير بالقيمة، وعند الإرجاع بالقيمة حين لا يُحذف النسخ.',
        'المعامل مرجع كي لا تدخل النسخة في دوامة، وثابت كي لا يتغير الأصل ويقبل المؤقتات والكائنات الثابتة.',
        'النسخة التي يولدها المترجم تنسخ كل عضو بترتيب إعلانه، وتكفي حين تكون الأعضاء قيمًا أو كائنات قابلة للنسخ.',
        'منذ C++17 حذف النسخ مضمون لـ prvalue، أما إعادة متغير محلي مسمّى فحذفها (NRVO) اختياري.',
        'التهيئة <code>T b = a;</code> تستدعي copy constructor، أما <code>b = a;</code> لكائن موجود فهو إسناد.',
        'اكتب النسخة بنفسك حين تحتاج سلوكًا خاصًا أو عند وجود موارد، واحظرها بـ <code>= delete</code> للكائنات الفريدة.'
      ]}
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'كل الأمثلة في هذا الدرس كانت أعضاؤها قيمًا أو <code>string</code> و<code>vector</code>، لذلك كانت النسخة المولَّدة سليمة تمامًا. فماذا لو أدار الـ class ذاكرته بنفسه عبر مؤشر خام وحجز <code>new int[n]</code> في الـ constructor؟ النسخة المولَّدة تنسخ <em>المؤشر</em> نفسه لا البيانات، فيصير لكائنين العنوان ذاته، وعند هدم أحدهما يتضرر الآخر. هذه هي المشكلة الأخطر في هذه الوحدة، وتحمل اسمًا: <span class="en">Shallow Copy</span>، وهو موضوع الدرس القادم.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>class Ticket</code> بعضوين: <code>seat</code> (نص) و<code>price</code> (<code>double</code>). أضف copy constructor يطبع <code>copied</code>، ثم أنشئ تذكرة وانسخها بصيغتين مختلفتين (<code>=</code> والأقواس). كم مرة يُطبع <code>copied</code>؟',
      hint: 'التوقيع <code>Ticket(const Ticket&amp; other)</code>، وانسخ العضوين في قائمة التهيئة.',
      solution: { h: 'تُطبع الكلمة مرتين، لأن كل سطر نسخ ينشئ كائنًا جديدًا من <code>a</code>.', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Ticket {
    string seat_;
    double price_;
public:
    Ticket(const string& s, double p) : seat_(s), price_(p) {}
    Ticket(const Ticket& other) : seat_(other.seat_), price_(other.price_) {
        cout << "copied" << endl;
    }
};

int main() {
    Ticket a("A12", 30.0);
    Ticket b = a;      // copied
    Ticket c(a);       // copied
}` } },
    { type: 'practical', level: 'متوسط', q: 'اكتب <code>class Message</code> بعضو <code>text_</code>. اجعل copy constructor يضيف <code>" [fwd]"</code> إلى نص النسخة. ثم اكتب دالة <code>Message forward(const Message&amp; m)</code> تعيد نسخة من الرسالة، واطبع نص الأصل ونص النتيجة.',
      hint: 'داخل <code>forward</code> يكفي <code>return m;</code>، ولا يمكن حذف النسخة لأن <code>m</code> معامل.',
      solution: { h: 'الإرجاع <code>return m;</code> ينسخ لأن <code>m</code> ليس متغيرًا محليًا، فينفذ الـ copy constructor المخصص ويضيف العلامة.', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Message {
    string text_;
public:
    explicit Message(const string& t) : text_(t) {}
    Message(const Message& o) : text_(o.text_ + " [fwd]") {}
    void print() const { cout << text_ << endl; }
};

Message forward(const Message& m) { return m; }

int main() {
    Message a("hello");
    Message b = forward(a);
    a.print();    // hello
    b.print();    // hello [fwd]
}` } },
    { type: 'analysis', level: 'متقدم', q: 'لماذا يفشل السطر المعلَّم؟ وكيف تعدل الـ class دون تغيير <code>main</code>؟',
      code: String.raw`class Card {
    int n_;
public:
    Card(int n) : n_(n) {}
    Card(Card& other) : n_(other.n_) {}
};

Card pick(const Card& c) { return c; }

int main() {
    const Card a(5);
    Card b = a;          // ?
    Card c = pick(a);    // ?
}`,
      hint: 'ما نوع المعامل الذي يستطيع أن يرتبط بـ <code>const Card</code>؟',
      solution: { h: 'المعامل <code>Card&amp;</code> غير ثابت، فلا يقبل <code>a</code> الثابت ولا <code>c</code> المرجع الثابت داخل <code>pick</code>. كلا السطرين يفشل. الحل: تغيير توقيع الـ copy constructor إلى <code>Card(const Card&amp; other)</code> فيقبل المصادر الثابتة وغير الثابتة والمؤقتة معًا.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما التوقيع المعتاد للـ copy constructor في class اسمه <code>Book</code>؟', options: ['<code>Book(Book other)</code>', '<code>Book(const Book&amp; other)</code>', '<code>Book(const Book* other)</code>', '<code>Book&amp; operator=(const Book&amp; other)</code>'], answer: 1,
      explain: 'المعامل مرجع ثابت إلى النوع نفسه. أما الأخير فهو عامل الإسناد وليس constructor.',
      wrong: { 0: 'المعامل بالقيمة يؤدي إلى استدعاء ذاتي لا ينتهي ويرفضه المترجم.', 2: 'المؤشر لا يجعل الـ constructor نسخة، بل constructor عاديًا بمعامل مؤشر.', 3: 'هذا copy assignment، يعمل على كائن موجود.' } },
    { type: 'mcq', q: 'أي سطر مما يلي <strong>لا</strong> يستدعي copy constructor (افترض أن <code>a</code> و<code>b</code> من النوع نفسه وتم إنشاؤهما سابقًا)؟', options: ['<code>T c = a;</code>', '<code>T c(a);</code>', '<code>b = a;</code>', '<code>f(a);</code> حيث <code>void f(T x)</code>'], answer: 2,
      explain: 'السطر <code>b = a;</code> يسند إلى كائن موجود فيستدعي <code>operator=</code> لا الـ copy constructor.',
      wrong: { 0: 'ينشئ <code>c</code> جديدًا من <code>a</code>: نسخة.', 1: 'تهيئة مباشرة لكائن جديد: نسخة.', 3: 'المعامل بالقيمة <code>x</code> يُبنى نسخةً من <code>a</code>.' } },
    { type: 'tf', q: 'إذا لم تكتب أي copy constructor في الـ class فلا يمكنك نسخ كائناته.', answer: false, explain: 'المترجم يولد copy constructor تلقائيًا ينسخ كل عضو، ما لم تكتب أو تحذف واحدًا.' },
    { type: 'tf', q: 'منذ C++17، <code>Tracer a = Tracer("x");</code> لا يستدعي copy constructor ولا move constructor.', answer: true, explain: 'التهيئة من prvalue تبني الكائن مباشرة في موضعه، وهذا الحذف مضمون بالمعيار.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`#include <iostream>
using namespace std;

struct T {
    int id;
    T(int i) : id(i) { cout << "c" << id << " "; }
    T(const T& o) : id(o.id + 10) { cout << "k" << id << " "; }
};
void f(T t) {}

int main() {
    T a(1);
    T b = a;
    f(b);
}`, options: ['c1 k11 k21', 'c1 k11 k11', 'c1 k11', 'c1 c11 c21'], answer: 0,
      explain: 'الأول ينشئ <code>a</code> (id=1). <code>b = a</code> ينسخ فيأخذ id=11. استدعاء <code>f(b)</code> ينسخ <code>b</code> فيصير id=21 للمعامل.',
      wrong: { 1: 'النسخة الثانية تأخذ id من <code>b</code> (11) وتضيف 10، فتكون 21 لا 11.', 2: 'تمرير <code>b</code> بالقيمة إلى <code>f</code> ينسخ أيضًا فيظهر <code>k21</code>.', 3: 'النسخ يستدعي الـ copy constructor الذي يطبع <code>k</code>، لا الـ constructor العادي.' } },
    { type: 'error', q: 'ما سبب رفض المترجم لهذا الكود؟', code: String.raw`class Book {
    int pages_;
public:
    Book(int p) : pages_(p) {}
    Book(Book other) : pages_(other.pages_) {}
};`, options: ['لأن <code>pages_</code> يجب أن يكون <code>const</code>', 'لأن المعامل بالقيمة يستلزم نسخ الوسيط، أي استدعاء الـ constructor نفسه بلا نهاية', 'لأن الـ class لا يمكن أن يحتوي constructorين', 'لأن القائمة لا يجوز أن تقرأ من كائن آخر'], answer: 1,
      explain: 'المعامل بالقيمة يحتاج نسخًا، والنسخ يحتاج الـ constructor نفسه، فتتكرر الحلقة. لذلك يجب أن يكون المعامل <code>const Book&amp;</code>.',
      wrong: { 0: 'لا علاقة للـ const على العضو.', 2: 'التحميل الزائد للـ constructors مسموح.', 3: 'قراءة أعضاء <code>other</code> داخل القائمة هي الغرض من الـ copy constructor.' } },
    { type: 'complete', q: 'أكمل ليصبح هذا copy constructor صحيحًا:', code: String.raw`Book(____ Book& other) : title_(other.title_) {}`, accepted: ['const'], explain: 'نكتب <code>const</code> قبل المرجع كي يقبل المصادر الثابتة والمؤقتة ولا يغيّر الأصل.' },
    { type: 'analysis', q: 'ما عدد مرات استدعاء الـ copy constructor عند تنفيذ <code>main</code>؟', code: String.raw`struct T {
    T() {}
    T(const T&) { }
};
T make() { return T(); }
void byVal(T t) {}
void byRef(const T& t) {}

int main() {
    T a = make();
    byVal(a);
    byRef(a);
}`,
      options: ['صفر', 'مرة واحدة', 'مرتان', 'ثلاث مرات'], answer: 1,
      explain: '<code>make()</code> تعيد prvalue فلا نسخ (C++17). <code>byVal(a)</code> ينسخ مرة. <code>byRef(a)</code> لا ينسخ. المجموع واحد.',
      wrong: { 0: 'التمرير بالقيمة ينسخ دائمًا من كائن له اسم.', 2: 'الإرجاع من <code>make()</code> لا ينسخ منذ C++17، فلا مرة ثانية.', 3: 'التمرير بالمرجع لا ينسخ، والإرجاع من prvalue لا ينسخ.' } },
    { type: 'thinking', q: 'لماذا نفضّل <code>const T&amp;</code> في دالة تقرأ كائنًا كبيرًا فقط؟', options: ['لأن المرجع يسمح للدالة بتعديل الأصل', 'لأنه يتجنب نسخ الكائن (constructor وdestructor) عند كل استدعاء، ويضمن أن الدالة لا تغيّره', 'لأن التمرير بالقيمة ممنوع في C++', 'لأن <code>const</code> يجعل الكائن أسرع في الذاكرة'], answer: 1,
      explain: 'المرجع الثابت يتجنب تكلفة النسخ ويعبّر عن أن الدالة لا تغيّر الوسيط، ويقبل أيضًا المؤقتات والكائنات الثابتة.',
      wrong: { 0: 'هذا يخص المرجع غير الثابت، لا <code>const T&amp;</code>.', 2: 'التمرير بالقيمة مسموح، وأحيانًا هو المطلوب.', 3: 'لا علاقة للـ const بسرعة الذاكرة؛ الفائدة في تجنب النسخ.' } }
  ]
};
