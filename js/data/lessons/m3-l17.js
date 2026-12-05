/* Module 03 — Lesson 17: Practical Applications (Module Capstone) */
window.LESSONS['m3-l17'] = {
  ar: 'تطبيقات عملية (Practical Applications)',
  meta: { min: 60, level: 'متقدم' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'وصلنا إلى آخر درس في وحدة <span class="en">Constructors and Destructors</span>. تعلمنا حتى الآن أدوات متفرقة: constructors بأشكالها، وقوائم التهيئة، والتفويض بين الـ constructors، وconstructor النسخ، والـ destructor، وكلمة <code>explicit</code>، وطرق منع التحويلات غير المقصودة. في هذا الدرس لا نضيف أداة جديدة، بل نبني بها ثلاثة أصناف عملية متكاملة ونراقب كيف تعمل معًا: صنف <strong>يتتبع</strong> حياة الكائن بالطباعة، وصنف <strong>حساب</strong> يرفض البيانات الفاسدة من لحظة ولادته، ومصفوفة ديناميكية <code>IntArray</code> تملك ذاكرة وتنسخها وتحررها بشكل صحيح.' },
      { t: 'p', h: 'الفكرة التي تجمع الدرس كله بسيطة: <strong>الصنف الجيد لا يُنتج أبدًا كائنًا فاسدًا، ولا يترك موردًا بلا مالك، ولا يسمح بنسخة تشارك مالكها في الهدم</strong>. كل ما سبق في الوحدة وسيلة لتحقيق هذه الجملة. الكود المعروض هنا للقراءة والتتبع، ولا يُشغَّل في الموقع، والمخرجات المكتوبة تحت كل برنامج هي ما يطبعه البرنامج عند ترجمته بـ <code>g++ -std=c++17</code>.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'تتبع ترتيب البناء والنسخ والهدم في برنامج كامل بالنظر إلى الكود فقط.',
        'تصميم صنف بـ constructors متعددة (افتراضي، معامَل، قائمة تهيئة) وتوحيد منطق التحقق بالتفويض بينها.',
        'استعمال <code>explicit</code> بقرار واعٍ على constructors الوسيط الواحد.',
        'كتابة مصفوفة ديناميكية تملك ذاكرة ويكون نسخها عميقًا (<span class="en">deep copy</span>) وإسنادها آمنًا.',
        'تطبيق قاعدة الثلاثة (<span class="en">Rule of Three</span>) وتفسير لماذا تأتي الثلاثة معًا.',
        'فهم ترتيب بناء الأعضاء وهدمها، وما يحدث حين يفشل constructor في المنتصف.',
        'مراجعة أي صنف بقائمة تحقق موحدة تغطي دروس الوحدة كلها.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'أولًا: صنف يتتبع حياته (Resource Logger)' },
      { t: 'p', h: 'قبل بناء الأصناف الحقيقية نحتاج أداة نرى بها ما يفعله المترجم. الصنف <code>Tracer</code> لا يملك شيئًا سوى اسم، لكن كل constructor وcopy constructor وdestructor فيه يطبع سطرًا. إذا وضعته عضوًا في أي صنف أو مرّرته لأي دالة، فمخرجات البرنامج تروي القصة كاملة.' },
      { t: 'code', level: 'BASIC', title: 'Tracer: من يُبنى ومن يُنسخ ومن يُهدم؟', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Tracer {
    string name_;
public:
    Tracer(const string& n) : name_(n) { cout << "ctor " << name_ << "\n"; }
    Tracer(const Tracer& o) : name_(o.name_ + "-copy") {
        cout << "copy " << o.name_ << " -> " << name_ << "\n";
    }
    ~Tracer() { cout << "dtor " << name_ << "\n"; }
};

void byValue(Tracer t) { cout << "inside byValue\n"; }

int main() {
    Tracer a("A");
    {
        Tracer b("B");
        byValue(a);
        cout << "leaving block\n";
    }
    Tracer c = a;
    cout << "end of main\n";
}`,
        output: "ctor A\nctor B\ncopy A -> A-copy\ninside byValue\ndtor A-copy\nleaving block\ndtor B\ncopy A -> A-copy\nend of main\ndtor A-copy\ndtor A",
        steps: ['<code>Tracer a("A")</code> و<code>Tracer b("B")</code> يستدعيان الـ constructor العادي، بالترتيب الذي كُتبا به.', 'تمرير <code>a</code> بالقيمة إلى <code>byValue</code> ينشئ المعامل <code>t</code> بنسخة من <code>a</code>، فيُستدعى copy constructor ويُطبع <code>copy A -&gt; A-copy</code>.', 'عند انتهاء الدالة تُهدم النسخة المؤقتة <code>A-copy</code>. ثم تنتهي الكتلة الداخلية فيُهدم <code>B</code>.', '<code>Tracer c = a;</code> تهيئة بالنسخ من كائن موجود، فهي أيضًا copy constructor وليست إسنادًا.', 'عند نهاية <code>main</code> تُهدم الكائنات المحلية بعكس ترتيب إنشائها: <code>c</code> (وهو <code>A-copy</code>) ثم <code>a</code>.'],
        why: 'كل <code>ctor</code> يقابله <code>dtor</code> واحد بالضبط، وكل <code>copy</code> يقابله <code>dtor</code> أيضًا. عدّ الأسطر في أي برنامج هو أسرع طريقة لاكتشاف كائن لم يُهدم أو هُدم مرتين.',
        notes: ['اللغة تترك للمترجم حرية تحديد لحظة هدم المعامل المؤقت: إما عند نهاية الدالة أو عند نهاية العبارة التي استدعتها. مخرجات <code>g++</code> هي ما كُتب أعلاه، وفي الحالتين يأتي الهدم قبل السطر التالي.', 'الاسم <code>A-copy</code> من صنعنا لنميّز النسخة عن الأصل، وليس شيئًا يفعله المترجم.', 'لا يحتاج <code>Tracer</code> إلى قاعدة الثلاثة كاملة لأنه لا يملك موردًا، فالإسناد الافتراضي كافٍ له. أضفنا النسخ والهدم لأننا نريد رؤيتهما.'] },
      { t: 'callout', k: 'key', title: 'الفكرة الأساسية', h: 'الـ constructor وconstructor النسخ والـ destructor أحداث في حياة الكائن، وليست دوالًا تستدعيها بنفسك. المترجم يستدعيها في أماكن محددة بدقة: عند التعريف، وعند التمرير والإرجاع بالقيمة، وعند الخروج من النطاق. ومن يعرف الأماكن يعرف أين تقع أخطاء الموارد.' },
      { t: 'h3', h: 'ثانيًا: لماذا نحتاج إلى النسخ العميق؟' },
      { t: 'p', h: 'حين يكون في الصنف مؤشر خام لمورد (ذاكرة محجوزة بـ <code>new[]</code> مثلًا)، فالـ copy constructor الذي يولّده المترجم ينسخ <strong>العنوان</strong> فقط. فتشير النسختان إلى الذاكرة نفسها، وعند هدم الأولى يُحرَّر الحجز، وعند هدم الثانية يُحرَّر مرة أخرى: خطأ حذف مزدوج (<span class="en">double free</span>) وسلوك غير معرَّف.' },
      { t: 'code', level: 'INTERMEDIATE', title: 'لا تشغّل هذا: destructor بلا copy constructor', code: String.raw`class Bad {
    int* p_;
public:
    Bad(int n) : p_(new int[n]) {}
    ~Bad() { delete[] p_; }
    // no copy constructor, no operator=: the compiler generates shallow ones
};

int main() {
    Bad a(3);
    Bad b = a;       // b.p_ == a.p_ : both point to the same block
}                    // ~b frees the block, then ~a frees it again: undefined behavior`,
        steps: ['الـ constructor يحجز مصفوفة من 3 أعداد ويحفظ عنوانها في <code>p_</code>.', 'النسخة <code>b</code> تأخذ نفس قيمة <code>p_</code> لأن النسخ الافتراضي ينسخ كل عضو كما هو.', 'عند نهاية <code>main</code> يُنفَّذ <code>~Bad()</code> مرتين على الذاكرة نفسها.'],
        why: 'المشكلة ليست في الـ destructor، بل في أن النسخة الافتراضية لا تعرف أن <code>p_</code> يملك مواردًا. المصفوفة تحتاج إلى copy constructor مكتوبة تحجز ذاكرة جديدة وتنسخ القيم إليها.',
        notes: ['أدوات الفحص مثل <code>-fsanitize=address</code> تكشف هذا الخطأ بوضوح أثناء التجربة المحلية، لكن لا يجوز الاعتماد عليها بدل التصميم الصحيح.', 'إن لم تكن بحاجة إلى مؤشر خام أصلًا فاستعمل <code>std::vector</code>. نبني <code>IntArray</code> بأيدينا هنا لأن غرض الدرس فهم الآلية، لا استبدال المكتبة القياسية.'] }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'ثالثًا: حساب بنكي بـ constructors متعددة ومتحقق منها' },
      { t: 'p', h: 'الصنف <code>Account</code> يريد ثلاث طرق للإنشاء: الاسم مع الرصيد، والاسم وحده (رصيد صفر)، وبلا معاملات (ضيف). إن كتبنا التحقق في الأول فقط وفوّضنا إليه الباقي، صار للتحقق مكان واحد لا يمكن نسيانه. ولأن كل حساب يأخذ رقمًا تسلسليًا، نستعمل عضوًا ساكنًا (<span class="en">static</span>) داخل الصنف بصيغة <code>static inline</code> من C++17.' },
      { t: 'code', level: 'INTERMEDIATE', title: 'Account: التحقق، explicit، والتفويض', code: String.raw`#include <iomanip>
#include <iostream>
#include <stdexcept>
#include <string>
#include <utility>
using namespace std;

class Account {
    string owner_;
    double balance_;
    int id_;
    static inline int next_ = 100;
public:
    Account(string owner, double balance)
        : owner_(move(owner)), balance_(balance), id_(++next_) {
        if (owner_.empty())  throw invalid_argument("owner is empty");
        if (balance_ < 0)    throw invalid_argument("negative balance");
    }
    explicit Account(string owner) : Account(move(owner), 0.0) {}
    Account() : Account("guest") {}

    void print() const {
        cout << "#" << id_ << " " << owner_ << " " << fixed << setprecision(2) << balance_ << "\n";
    }
};

void show(const Account& a) { a.print(); }

int main() {
    Account a("Sara", 250.5);
    Account b("Omar");
    Account c;
    a.print(); b.print(); c.print();
    // Account d = string("Lina");   // error: explicit constructor is not a converting one
    // show(string("Lina"));         // error: same reason
    show(Account("Lina"));
    try {
        Account bad("Huda", -5);
    } catch (const invalid_argument& e) {
        cout << "rejected: " << e.what() << "\n";
    }
    Account e("Noor", 10);
    e.print();
}`,
        output: "#101 Sara 250.50\n#102 Omar 0.00\n#103 guest 0.00\n#104 Lina 0.00\nrejected: negative balance\n#106 Noor 10.00",
        steps: ['<code>Account()</code> يفوّض إلى <code>Account("guest")</code> الذي يفوّض إلى الـ constructor ذي المعاملين. التحقق وإعطاء الرقم يحدثان في مكان واحد فقط.', 'الـ constructor ذو الاسم الواحد <code>explicit</code>، فلا يتحول <code>string</code> إلى <code>Account</code> بصمت في التهيئة بعلامة <code>=</code> ولا في تمرير الوسيط.', 'عند <code>Account bad("Huda", -5)</code> أخذ الكائن رقمه <code>105</code> في قائمة التهيئة، ثم رُمي الاستثناء في الجسم، فلم يُنشأ الكائن. لذلك يظهر حساب <code>Noor</code> برقم <code>106</code> لا <code>105</code>.', 'الاستثناء من constructor يعني أن الكائن لم يوجد أبدًا، فلا يُستدعى destructor له، ويبقى البرنامج في حالة سليمة.'],
        why: 'الـ constructor هو الحارس الوحيد الذي يستطيع منع ولادة كائن فاسد. حين يرمي استثناءً لا يمكن لأحد أن يحصل على <code>Account</code> برصيد سالب، فلا يحتاج باقي الكود إلى فحصه في كل مرة.',
        notes: ['الدالة <code>print</code> تأخذ <code>fixed</code> و<code>setprecision(2)</code> لتجعل المخرجات ثابتة. هذه التنسيقات تبقى فعالة على <code>cout</code> بعدها.', 'الأعضاء تُهيَّأ قبل دخول جسم الـ constructor، ولذلك فحص <code>owner_</code> و<code>balance_</code> في الجسم يقرأ القيم المخزنة فعلًا، لا المعاملات التي نُقلت.', 'لو كان التفويض والتهيئة معًا في القائمة نفسها (<code>: Account("x"), id_(0)</code>) لرُفض الكود. الـ constructor المفوِّض يكتب استدعاء واحدًا فقط في قائمة التهيئة.'] },
      { t: 'h3', h: 'رابعًا: IntArray، مصفوفة تملك ذاكرتها' },
      { t: 'p', h: 'الآن نجمع كل شيء في صنف يملك مواردًا. نريد: constructor افتراضيًا (مصفوفة فارغة)، وconstructor بالحجم وقيمة ملء افتراضية، وconstructor بقائمة تهيئة <code>{4, 5, 6}</code>، وcopy constructor تنسخ نسخًا عميقًا، وcopy assignment، وdestructor. الإسناد نكتبه بأسلوب <span class="en">copy-and-swap</span>: يستلم المعامل <strong>بالقيمة</strong> (فيُنسخ بالـ copy constructor)، ثم نبدّل محتوياته مع محتويات <code>*this</code>، وعند نهاية الدالة يُهدم المعامل ومعه الذاكرة القديمة تلقائيًا.' },
      { t: 'code', level: 'ADVANCED', title: 'IntArray: Rule of Three كاملة', code: String.raw`#include <algorithm>
#include <cstddef>
#include <initializer_list>
#include <iostream>
#include <stdexcept>
#include <string>
#include <utility>
using namespace std;

class IntArray {
    size_t size_;
    int* data_;
public:
    IntArray() : size_(0), data_(nullptr) {}
    explicit IntArray(size_t n, int fill = 0) : size_(n), data_(n ? new int[n] : nullptr) {
        for (size_t i = 0; i < size_; ++i) data_[i] = fill;
    }
    IntArray(initializer_list<int> init) : size_(init.size()), data_(init.size() ? new int[init.size()] : nullptr) {
        copy(init.begin(), init.end(), data_);
    }
    IntArray(const IntArray& o) : size_(o.size_), data_(o.size_ ? new int[o.size_] : nullptr) {
        copy(o.data_, o.data_ + size_, data_);
        cout << "  [deep copy of " << size_ << " ints]\n";
    }
    IntArray& operator=(IntArray other) {
        swap(size_, other.size_);
        swap(data_, other.data_);
        return *this;
    }
    ~IntArray() { delete[] data_; }

    size_t size() const { return size_; }
    int& at(size_t i) {
        if (i >= size_) throw out_of_range("index " + to_string(i));
        return data_[i];
    }
    int at(size_t i) const {
        if (i >= size_) throw out_of_range("index " + to_string(i));
        return data_[i];
    }
    void print(const char* label) const {
        cout << label << " = [";
        for (size_t i = 0; i < size_; ++i) cout << (i ? ", " : "") << data_[i];
        cout << "]\n";
    }
};

int main() {
    IntArray empty;
    IntArray zeros(3);
    IntArray sevens(2, 7);
    IntArray list{4, 5, 6};
    empty.print("empty"); zeros.print("zeros"); sevens.print("sevens"); list.print("list");

    IntArray copy1 = list;
    copy1.at(0) = 99;
    list.print("list");
    copy1.print("copy1");

    zeros = list;
    zeros.at(2) = -1;
    zeros.print("zeros");
    list.print("list");

    list = list;
    list.print("self");
    try {
        list.at(3) = 1;
    } catch (const out_of_range& e) {
        cout << "out_of_range: " << e.what() << "\n";
    }
}`,
        output: "empty = []\nzeros = [0, 0, 0]\nsevens = [7, 7]\nlist = [4, 5, 6]\n  [deep copy of 3 ints]\nlist = [4, 5, 6]\ncopy1 = [99, 5, 6]\n  [deep copy of 3 ints]\nzeros = [4, 5, -1]\nlist = [4, 5, 6]\n  [deep copy of 3 ints]\nself = [4, 5, 6]\nout_of_range: index 3",
        steps: ['<code>IntArray list{4, 5, 6}</code> يختار constructor قائمة التهيئة، أما <code>IntArray sevens(2, 7)</code> بالأقواس العادية فيختار constructor الحجم والقيمة: مصفوفة من عددين قيمتهما 7.', '<code>IntArray copy1 = list;</code> تُنشئ كائنًا جديدًا، فتعمل الـ copy constructor وتحجز ذاكرة منفصلة. لذلك تغيير <code>copy1</code> لا يمس <code>list</code>.', '<code>zeros = list;</code> إسناد لكائن موجود: يُنشأ المعامل بنسخة عميقة (ويظهر سطر النسخ)، ثم يُبدَّل محتواه مع <code>zeros</code>، وعند نهاية الدالة تُحرَّر ذاكرة <code>zeros</code> القديمة مع المعامل.', '<code>list = list;</code> إسناد ذاتي: تُنسخ نسخة من <code>list</code> ثم تُبدَّل مع <code>list</code> نفسه، فلا شيء يُحرَّر قبل أن ننسخه، والنتيجة سليمة بلا فحص <code>this != &amp;other</code>.', '<code>at(3)</code> على مصفوفة حجمها 3 تتجاوز النهاية، فتُرمى <code>out_of_range</code> بدل أن تكتب على ذاكرة غير مملوكة.'],
        why: 'الدوال الثلاث تعمل معًا: الـ destructor يحرّر، والـ copy constructor تضمن ألا يشترك كائنان في ذاكرة، والإسناد يستعمل الـ copy constructor نفسها فيرث صحتها. لو كُتبت اثنتان من الثلاثة فقط لبقي باب للحذف المزدوج أو التسريب.',
        notes: ['<code>IntArray list{4, 5, 6}</code> بالأقواس المعقوفة يفضّل constructor الـ <code>initializer_list</code> دائمًا إن كان صالحًا، بينما <code>IntArray(3)</code> بالأقواس العادية هو الحجم. وهذا الفرق قد يفاجئ القارئ، لذلك جعلنا constructor الحجم <code>explicit</code> أيضًا.', 'الـ constructor بالحجم <code>explicit</code> يمنع <code>IntArray a = 5;</code> التي لا يفهم أحد أنها تعني «5 أعداد».', 'الدالتان <code>at</code> (عادية و<code>const</code>) ضروريتان: الأولى تسمح بالتعديل، والثانية تسمح بالقراءة من كائن ثابت.', 'نظام C++11 وما بعده يضيف دلالة النقل (<span class="en">move</span>) لتصبح القاعدة «قاعدة الخمسة». لا ندخل فيها هنا: الثلاثة كافية لتصميم صحيح، والنقل تحسين للأداء فقط.'] },
      { t: 'callout', k: 'warn', title: 'انتبه', h: 'لا تكتب <code>operator=</code> بالطريقة الساذجة «احذف ما عندي ثم انسخ من الآخر» دون حماية. في الإسناد الذاتي ستحذف الذاكرة التي كنت ستنسخ منها. أسلوب copy-and-swap يتجنب هذه المشكلة، ويحافظ على الكائن سليمًا إن فشل الحجز (<code>bad_alloc</code>) لأن الفشل يقع قبل أي تغيير.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm3h-lifecycle', title: 'دورة حياة كائن يملك مورد', cap: 'أربع محطات: ولادة بأحد الـ constructors، نسخ بالـ copy constructor، إسناد بـ <code>operator=</code>، وهدم بالـ destructor. الثلاثة الأخيرة هي قاعدة الثلاثة.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'INTERMEDIATE', title: 'ترتيب البناء والهدم حسب ترتيب الإعلان', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Part {
    string n;
    Part(string s) : n(s) { cout << n << " "; }
    ~Part() { cout << "~" << n << " "; }
};

class Car {
    Part wheel_{"wheel"};
    Part engine_{"engine"};
public:
    Car() { cout << "body "; }
    ~Car() { cout << "~Car "; }
};

int main() {
    {
        Car c;
    }
    cout << endl;
}`,
        output: "wheel engine body ~Car ~engine ~wheel",
        steps: ['الأعضاء تُبنى بترتيب إعلانها في الصنف: <code>wheel_</code> ثم <code>engine_</code>، ثم يُنفَّذ جسم الـ constructor وتظهر <code>body</code>.', 'الهدم عكس ذلك تمامًا: يُنفَّذ جسم <code>~Car()</code> أولًا، ثم تُهدم الأعضاء من الأخير إلى الأول: <code>engine_</code> ثم <code>wheel_</code>.', 'لو كتبنا قائمة تهيئة في الـ constructor بترتيب مختلف لما تغير الترتيب الفعلي، فالمترجم يلتزم بترتيب الإعلان ويحذّرك بـ <code>-Wreorder</code>.'],
        why: 'هذه القاعدة تحمي الأعضاء التي تعتمد على بعضها: العضو الذي يُعلن أولًا يكون جاهزًا حين يُبنى العضو الذي بعده، ويبقى حيًا حتى يُهدم الأخير. لذلك ضع العضو المعتمَد عليه قبل المعتمِد.',
        notes: ['هذه القاعدة هي نفسها التي تجعل <code>Session</code> في المثال الآتي ينظّف مواردها بلا كود إضافي.', 'مبدأ «ما بُني أخيرًا يُهدم أولًا» ينطبق على الأعضاء، وعلى المتغيرات المحلية في النطاق، وعلى الأصناف الأساسية مع المشتقة.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'Buffer وSession: موردان وفشل في المنتصف', code: String.raw`#include <algorithm>
#include <cstddef>
#include <iostream>
#include <stdexcept>
#include <string>
#include <utility>
using namespace std;

class Buffer {
    string name_;
    size_t cap_;
    char* mem_;
public:
    Buffer(string name, size_t cap) : name_(move(name)), cap_(cap), mem_(nullptr) {
        if (cap_ == 0) throw invalid_argument("capacity must be positive");
        mem_ = new char[cap_]();
        cout << "  open " << name_ << " (" << cap_ << " bytes)\n";
    }
    Buffer(const Buffer& o) : name_(o.name_ + "*"), cap_(o.cap_), mem_(new char[o.cap_]) {
        copy(o.mem_, o.mem_ + cap_, mem_);
        cout << "  clone " << o.name_ << " -> " << name_ << "\n";
    }
    Buffer& operator=(Buffer other) {
        swap(name_, other.name_);
        swap(cap_, other.cap_);
        swap(mem_, other.mem_);
        return *this;
    }
    ~Buffer() {
        cout << "  close " << name_ << "\n";
        delete[] mem_;
    }
    void put(size_t i, char c) {
        if (i >= cap_) throw out_of_range("write past the end");
        mem_[i] = c;
    }
    char get(size_t i) const { return mem_[i]; }
    const string& name() const { return name_; }
};

class Session {
    string user_;
    Buffer in_;
    Buffer out_;
public:
    Session(string user, size_t inCap, size_t outCap)
        : user_(move(user)), in_(user_ + ".in", inCap), out_(user_ + ".out", outCap) {
        cout << "  session ready for " << user_ << "\n";
    }
    explicit Session(string user) : Session(move(user), 8, 8) {}
    ~Session() { cout << "  session over for " << user_ << "\n"; }
    Buffer& in() { return in_; }
};

int main() {
    cout << "1) scope\n";
    {
        Session s("ali");
        s.in().put(0, 'x');
    }
    cout << "2) copy and assign\n";
    {
        Buffer a("a", 4);
        Buffer b = a;
        a.put(0, 'A');
        b.put(0, 'B');
        cout << "  " << a.get(0) << b.get(0) << "\n";
        Buffer c("c", 2);
        c = a;
        cout << "  c is now " << c.name() << "\n";
    }
    cout << "3) failure in the middle\n";
    try {
        Session bad("omar", 4, 0);
    } catch (const exception& e) {
        cout << "  error: " << e.what() << "\n";
    }
}`,
        output: "1) scope\n  open ali.in (8 bytes)\n  open ali.out (8 bytes)\n  session ready for ali\n  session over for ali\n  close ali.out\n  close ali.in\n2) copy and assign\n  open a (4 bytes)\n  clone a -> a*\n  AB\n  open c (2 bytes)\n  clone a -> a*\n  close c\n  c is now a*\n  close a*\n  close a*\n  close a\n3) failure in the middle\n  open omar.in (4 bytes)\n  close omar.in\n  error: capacity must be positive",
        steps: ['<strong>المشهد 1:</strong> الـ <code>Session</code> يبني <code>user_</code> ثم <code>in_</code> ثم <code>out_</code>، ويطبع جاهزيته. عند الخروج من الكتلة يطبع جسم destructor الجلسة أولًا، ثم تُهدم <code>out_</code> قبل <code>in_</code> بنفس ترتيب العكس.', '<strong>المشهد 2:</strong> <code>Buffer b = a</code> نسخة عميقة بذاكرة مستقلة، فكتابة <code>A</code> و<code>B</code> في الموضع الأول لا تتداخل (يطبع <code>AB</code>). الإسناد <code>c = a</code> ينشئ نسخة مؤقتة <code>a*</code> ويبدلها مع <code>c</code>، فيُغلق <code>c</code> القديم عند نهاية الإسناد.', 'عند نهاية الكتلة تُهدم الكائنات بعكس الإنشاء: <code>c</code> (صار اسمه <code>a*</code>)، ثم <code>b</code> (وهو <code>a*</code> أيضًا)، ثم <code>a</code>. ثلاثة <code>close</code> لثلاث ذاكرات منفصلة.', '<strong>المشهد 3:</strong> فتح <code>in_</code> نجح، ثم فشل <code>out_</code> بسبب السعة صفر. الكائنات الفرعية التي اكتمل بناؤها (<code>in_</code>) تُهدم تلقائيًا، فيظهر <code>close omar.in</code>. أما <code>~Session()</code> فلا يُنفَّذ لأن الجلسة نفسها لم تكتمل ولادتها.'],
        why: 'هذا هو الدرس الأهم في الوحدة: لا تدير الموارد بكتابة تنظيف يدوي في كل مكان. اجعل كل مورد في عضو يملكه ويحرّره في destructor، وسيتكفل ترتيب الهدم بالباقي، حتى حين يفشل البناء في منتصف الطريق.',
        notes: ['النسخة المؤقتة في <code>operator=</code> هي التي تحمل الذاكرة القديمة بعد التبديل، فيحررها destructor المعامل. لهذا ظهر <code>close c</code> داخل سطر الإسناد.', 'الاسم <code>a*</code> علامة وضعناها في copy constructor لنفرّق النسخ في المخرجات.', 'الـ constructor المفوِّض <code>Session(string)</code> يمرر <code>8, 8</code> إلى الأساسي، فالتهيئة تمرّ كلها من مكان واحد.', 'لا نحمي <code>Buffer</code> من كل خطأ: <code>get</code> لا يتحقق من المدى لأن الغرض هنا أن تظهر قاعدة الهدم. في صنف حقيقي افعل كما في <code>put</code>.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'قرارات التصميم في أصناف الدرس: البديل الساذج مقابل الاختيار المعتمد', head: ['القرار', 'البديل الساذج', 'ما يحدث', 'الاختيار المعتمد'], rows: [
        ['نسخ صنف فيه مؤشر', 'ترك الـ copy constructor الافتراضية', 'نسختان تشيران إلى الذاكرة نفسها، وحذف مزدوج عند الهدم', 'copy constructor تحجز ذاكرة جديدة وتنسخ القيم'],
        ['الإسناد', '<code>delete</code> ثم نسخ في الجسم', 'خطأ في الإسناد الذاتي، وكائن تالف إن فشل الحجز', '<code>operator=(IntArray other)</code> بأسلوب copy-and-swap'],
        ['التحقق من البيانات', 'مكرر في كل constructor', 'نسيان في واحد منها يسمح بكائن فاسد', 'constructor أساسي واحد يتحقق، والباقي يفوّض إليه'],
        ['constructor بوسيط واحد', 'بدون <code>explicit</code>', 'تحول صامت من <code>string</code> أو <code>size_t</code> إلى الصنف', '<code>explicit</code> إلا إن كان التحويل مقصودًا'],
        ['تحرير الموارد', 'دالة <code>close()</code> يجب أن يتذكر المستعمل استدعاءها', 'تسريب عند أي مسار يخرج مبكرًا، أو عند استثناء', 'destructor يحرّر دائمًا، ومورد في كل عضو'],
        ['فشل الـ constructor في المنتصف', 'تنظيف يدوي لما بُني', 'يسهل نسيان مورد، ويتعقد الكود', 'أعضاء تملك مواردها: تُهدم الأعضاء المكتملة تلقائيًا']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'bank', t: 'نظام حسابات', h: 'صنف <code>Account</code> يرفض الاسم الفارغ والرصيد السالب في الـ constructor، فلا يوجد في البرنامج حساب فاسد يحتاج فحصًا لاحقًا. والأرقام التسلسلية تُعطى في مكان واحد.' },
        { ic: 'cpu', t: 'مخازن بيانات مؤقتة', h: 'أي صنف يحجز ذاكرة أو مقبض ملف (<span class="en">file handle</span>) يتبع هذا القالب: يحجز في الـ constructor ويحرر في الـ destructor، وينسخ أو يمنع النسخ صراحة.' },
        { ic: 'network', t: 'جلسات واتصالات', h: 'الجلسة تحوي مواردها أعضاءً. فشل فتح المورد الثاني يغلق الأول تلقائيًا، فلا يبقى مقبض مفتوح لجلسة لم تبدأ.' },
        { ic: 'shapes', t: 'مصفوفات وحاويات خاصة', h: 'أي حاوية تكتبها بنفسها (<span class="en">dynamic array</span>، قائمة مرتبطة) تحتاج الثلاثة معًا. وفي كل مشروع حقيقي يُستعمل <code>std::vector</code> ما لم يوجد سبب قوي لغير ذلك.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Name {
    char* s_;
public:
    Name(const char* s);
    ~Name() { delete[] s_; }
};

Name a("Ali");
Name b = a;      // ✗ نسخة سطحية: حذف مزدوج`, why: 'الصنف يملك مواردًا (يحرّرها في destructor) لكنه نسي الـ copy constructor. النسخة الافتراضية تنسخ المؤشر، فيتشارك الكائنان الذاكرة ويحرّرانها معًا.', right: String.raw`class Name {
    char* s_;
public:
    Name(const char* s);
    Name(const Name& o);          // ✓ تنسخ المحتوى
    Name& operator=(Name other);  // ✓ copy-and-swap
    ~Name() { delete[] s_; }
};`, avoid: 'متى كتبت destructor يحرّر مواردًا فاسأل فورًا عن copy constructor وoperator=. الثلاثة تأتي معًا أو لا تأتي.' },
      { t: 'fix', wrong: String.raw`IntArray& operator=(const IntArray& o) {
    delete[] data_;                  // ✗ في الإسناد الذاتي تضيع البيانات
    size_ = o.size_;
    data_ = new int[size_];          // ✗ إن فشل الحجز بقي الكائن تالفًا
    copy(o.data_, o.data_ + size_, data_);
    return *this;
}`, why: 'الحذف قبل النسخ يجعل <code>a = a</code> ينسخ من ذاكرة محذوفة، ويترك <code>data_</code> مؤشرًا معلقًا إن رمى <code>new</code> استثناءً.', right: String.raw`IntArray& operator=(IntArray other) {
    swap(size_, other.size_);        // ✓ النسخة تمت قبل أي تغيير
    swap(data_, other.data_);
    return *this;                    // ✓ ذاكرتنا القديمة تذهب مع other
}`, avoid: 'استلم المعامل بالقيمة وبدّل. النسخ يتم قبل أول تعديل، فلا يضيع شيء مهما حدث.' },
      { t: 'fix', wrong: String.raw`class Account {
    string owner_;
    double balance_;
public:
    Account(string o, double b) : owner_(o), balance_(b) {}   // ✗ بلا تحقق
    Account(string o) : Account(o, 0), balance_(0) {}         // ✗ تفويض مع تهيئة عضو
};`, why: 'الـ constructor الأول يسمح برصيد سالب واسم فارغ. والثاني يجمع التفويض مع تهيئة عضو في قائمة واحدة، وهذا غير مسموح، والمعاملات المنسوخة بلا <code>move</code> تكلّف نسخة إضافية.', right: String.raw`class Account {
    string owner_;
    double balance_;
public:
    Account(string o, double b) : owner_(move(o)), balance_(b) {
        if (owner_.empty()) throw invalid_argument("owner is empty");
        if (balance_ < 0)   throw invalid_argument("negative balance");
    }
    explicit Account(string o) : Account(move(o), 0.0) {}     // ✓
};`, avoid: 'اجعل constructor واحدًا هو المرجع، وفوّض إليه كل الباقي بلا أي تهيئة إضافية في القائمة.' },
      { t: 'fix', wrong: String.raw`class Session {
    Buffer out_;
    Buffer in_;
public:
    Session() : in_("in", 4), out_("out", 8) {}   // ✗ الترتيب مضلل
};`, why: 'الكاتب يظن أن <code>in_</code> يُبنى أولًا لأنه الأول في القائمة، لكن الترتيب الفعلي هو ترتيب الإعلان: <code>out_</code> ثم <code>in_</code>. وإن اعتمد أحدهما على الآخر ظهر خطأ غير واضح.', right: String.raw`class Session {
    Buffer in_;
    Buffer out_;
public:
    Session() : in_("in", 4), out_("out", 8) {}   // ✓ الإعلان والقائمة بنفس الترتيب
};`, avoid: 'اكتب قائمة التهيئة بنفس ترتيب إعلان الأعضاء، وفعّل <code>-Wall</code> ليحذّرك من الاختلاف.' },
      { t: 'fix', wrong: String.raw`class Buffer {
    char* mem_;
public:
    Buffer(size_t n) {
        mem_ = new char[n];
        if (n == 0) throw invalid_argument("empty");   // ✗ تسريب
    }
    ~Buffer() { delete[] mem_; }
};`, why: 'الحجز تم ثم رُمي الاستثناء. الكائن لم تكتمل ولادته، فلا يُستدعى destructor له، والذاكرة التي حُجزت ضاعت.', right: String.raw`class Buffer {
    char* mem_;
public:
    explicit Buffer(size_t n) : mem_(nullptr) {
        if (n == 0) throw invalid_argument("empty");   // ✓ التحقق قبل الحجز
        mem_ = new char[n];
    }
    ~Buffer() { delete[] mem_; }
};`, avoid: 'تحقق من كل شيء قبل أول حجز في الـ constructor. وإن تعدد الحجز فاجعل كل مورد في عضو يملكه.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'p', h: 'هذه هي قائمة التحقق (<span class="en">checklist</span>) التي نراجع بها أي صنف قبل أن نعتبره منتهيًا، وهي تلخص دروس الوحدة كلها:' },
      { t: 'ul', items: [
        'ابدأ بالسؤال: ما شروط الصنف (<span class="en">invariants</span>)؟ وهل يستطيع الـ constructor ضمانها كلها قبل أن يعيد الكائن؟',
        'اجعل constructor واحدًا هو المرجع الذي يتحقق، وفوّض إليه الباقي بدل تكرار الكود.',
        'هيّئ الأعضاء في قائمة التهيئة لا في الجسم، وهي ضرورية للأعضاء <code>const</code> والمراجع وأعضاء الأصناف بلا constructor افتراضي.',
        'اكتب قائمة التهيئة بنفس ترتيب إعلان الأعضاء، وضع العضو الذي يعتمد عليه غيره قبله.',
        'ضع <code>explicit</code> على كل constructor بوسيط واحد، وأزله فقط إن كان التحويل الضمني مفهومًا لكل قارئ.',
        'اسأل: هل الصنف يملك موردًا؟ إن نعم فاكتب الـ destructor وcopy constructor وoperator= معًا، أو امنع النسخ صراحة بـ <code>= delete</code>.',
        'اكتب <code>operator=</code> بأسلوب copy-and-swap ما لم يكن لديك سبب محدد، فهو آمن من الإسناد الذاتي ومن الاستثناء.',
        'لا تدع destructor يرمي استثناءً، ولا تضع فيه عملًا قد يفشل.',
        'فضّل أعضاء تملك مواردها (<code>string</code> و<code>vector</code>) على مؤشرات خام. فتصبح الثلاثة غير ضرورية لأن الافتراضيات صحيحة.',
        'تأكد بالطباعة أو بأداة فحص أن عدد الـ constructors مع الـ copy يساوي عدد الـ destructors.'
      ]},
      { t: 'p', h: 'ويمكن مراجعة كل صنف بالجدول التالي. اقرأ الصف، وأجب بـ «نعم» أو «لا»: أي «لا» تعني عيبًا في التصميم يجب إصلاحه.' },
      { t: 'table', cap: 'جدول المراجعة الذاتية النهائي لوحدة Constructors and Destructors', head: ['المحور', 'السؤال الذي أطرحه على صنفي', 'العلامة الدالة على سلامته'], rows: [
        ['الولادة', 'هل يستحيل إنشاء كائن يخالف شروطه؟', 'الـ constructor يتحقق ويرمي استثناءً عند الخطأ'],
        ['تعدد الـ constructors', 'هل منطق التحقق في مكان واحد؟', 'الـ constructors الأخرى تفوّض إلى مرجع واحد'],
        ['قيم افتراضية', 'هل القيمة الافتراضية معنى مقبول للصنف؟', 'default constructor له معنى (مصفوفة فارغة، ضيف) أو محذوف'],
        ['قائمة التهيئة', 'هل الأعضاء تُهيَّأ لا تُسنَد؟', 'القائمة تغطي كل عضو، وبترتيب الإعلان'],
        ['التحويلات', 'هل يمكن أن يُبنى الصنف بدون أن أكتبه؟', 'كل constructor وحيد الوسيط <code>explicit</code>، ومنع الأنواع غير المقصودة بـ <code>= delete</code> عند الحاجة'],
        ['الملكية', 'هل يملك الصنف موردًا بمؤشر خام؟', 'إن نعم فالثلاثة موجودة، وإن لا فلا أكتب أيًا منها'],
        ['النسخ', 'هل نسخ الكائن لا يشارك الأصل في مورده؟', 'copy constructor تنسخ المحتوى، أو النسخ ممنوع'],
        ['الإسناد', 'هل <code>a = a</code> آمن؟ وهل يبقى الكائن سليمًا إن فشل النسخ؟', 'copy-and-swap أو ما يعادله'],
        ['الهدم', 'هل يُحرَّر كل ما حُجز مرة واحدة بالضبط؟', 'destructor يحرر، ولا يرمي، وعدد النسخ والبناء = عدد الهدم'],
        ['الفشل في المنتصف', 'ماذا لو فشل البناء بعد أن حُجز مورد؟', 'كل مورد في عضو يملكه فيُهدم تلقائيًا']
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'الـ constructor وconstructor النسخ والـ destructor أحداث يستدعيها المترجم في أماكن محددة: عند التعريف، والتمرير بالقيمة، والخروج من النطاق.',
        'صنف تتبّع بسيط (<code>Tracer</code>) يكشف الترتيب الفعلي، وكل بناء أو نسخ يقابله هدم واحد.',
        'الـ constructor هو حارس الشروط: يتحقق ويرمي استثناءً فلا يخرج كائن فاسد. والتفويض يجمع التحقق في مكان واحد.',
        '<code>explicit</code> يغلق التحويل الضمني من وسيط واحد، ويجب أن يكون الافتراض لكل constructor وحيد الوسيط.',
        'صنف يملك مؤشرًا خامًا يحتاج الثلاثة معًا: destructor وcopy constructor وcopy assignment. الاكتفاء بالنسخ الافتراضي ينتج حذفًا مزدوجًا.',
        'أسلوب copy-and-swap يكتب الإسناد في سطرين، ويحمي من الإسناد الذاتي ومن فشل الحجز.',
        'الأعضاء تُبنى بترتيب إعلانها وتُهدم بعكسه، وإن فشل البناء في المنتصف هُدمت الأعضاء المكتملة تلقائيًا ولم يُستدعَ destructor الصنف.',
        'أفضل تصميم هو الذي يجعل الأعضاء نفسها تملك مواردها، فلا تحتاج إلى كتابة أي من الثلاثة.'
      ]},
      { t: 'table', cap: 'خريطة الوحدة: كل أداة وما تحل', head: ['الأداة', 'المشكلة التي تحلها', 'أين طبقناها في هذا الدرس'], rows: [
        ['default / parameterized constructors', 'كائن لا يُبنى بحالة صالحة', '<code>IntArray()</code> و<code>IntArray(n, fill)</code> و<code>Account(name, balance)</code>'],
        ['قيم افتراضية للمعاملات', 'تعدد overloads بلا داع', '<code>IntArray(size_t n, int fill = 0)</code>'],
        ['قائمة التهيئة', 'هدر الإسناد ومتطلبات <code>const</code>', 'كل الأصناف، مع ترتيب الإعلان'],
        ['initializer_list', 'بناء الحاوية من قيم مكتوبة', '<code>IntArray list{4, 5, 6}</code>'],
        ['constructor مفوِّض', 'تكرار التحقق', '<code>Account()</code> و<code>Session(string)</code>'],
        ['<code>explicit</code>', 'تحويلات ضمنية غير مقصودة', '<code>Account(string)</code> و<code>IntArray(size_t, int)</code>'],
        ['copy constructor', 'نسخة تشارك المورد', '<code>IntArray</code> و<code>Buffer</code>'],
        ['copy assignment', 'تسريب وإسناد ذاتي', 'copy-and-swap في <code>IntArray</code> و<code>Buffer</code>'],
        ['destructor', 'مورد بلا تحرير', '<code>~IntArray()</code> و<code>~Buffer()</code> و<code>~Session()</code>'],
        ['ترتيب البناء والهدم', 'تنظيف ناقص عند الفشل', '<code>Car</code> و<code>Session</code>']
      ]}
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'بهذا نختم الوحدة الثالثة. صرنا قادرين على بناء كائنات تولد سليمة وتنسخ سليمة وتُهدم سليمة. الوحدة التالية هي <strong>Encapsulation and Abstraction</strong>، وأول درس فيها: <strong>Introduction to Encapsulation</strong> (مقدمة في التغليف). سننتقل من السؤال «كيف يولد الكائن ويموت؟» إلى سؤال «من يحق له أن يرى بياناته ويغيّرها؟»، فنرى كيف تحمي الأعضاء الخاصة والواجهة العامة ما بنيناه في هذه الوحدة، وكيف يصير الـ constructor الذي يتحقق جزءًا من حماية شروط الصنف (<span class="en">invariants</span>).' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب صنفًا <code>Tag</code> فيه الاسم <code>name_</code>، وconstructor بالاسم يطبع <code>make الاسم</code>، وdefault constructor يفوّض إليه بالاسم <code>none</code>، وdestructor يطبع <code>drop الاسم</code>. في <code>main</code> أنشئ <code>a</code> باسم <code>"a"</code> ثم <code>b</code> بلا معاملات، ثم داخل كتلة <code>c</code> باسم <code>"c"</code>، ثم اطبع <code>end</code>. اكتب الناتج بالترتيب.',
      hint: 'الكتلة الداخلية تنتهي أولًا فيُهدم <code>c</code> قبل أن يُطبع <code>end</code>. أما <code>a</code> و<code>b</code> فيُهدمان بالعكس عند نهاية <code>main</code>.',
      solution: { h: 'الناتج: <code>make a</code>، <code>make none</code>، <code>make c</code>، <code>drop c</code>، <code>end</code>، <code>drop none</code>، <code>drop a</code>. الـ default constructor فوّض إلى constructor الاسم بالقيمة <code>none</code>، فطبع <code>make none</code>. والهدم يتم بعكس ترتيب الإنشاء.', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Tag {
    string name_;
public:
    Tag() : Tag("none") {}
    Tag(const string& n) : name_(n) { cout << "make " << name_ << "\n"; }
    ~Tag() { cout << "drop " << name_ << "\n"; }
};

int main() {
    Tag a("a");
    Tag b;
    {
        Tag c("c");
    }
    cout << "end\n";
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'اكتب الصنف <code>Row</code> الذي يحجز <code>n</code> أعداد صحيحة بـ <code>new[]</code> ويملأها بقيمة. أضف copy constructor عميقة وdestructor ودالة <code>set(i, x)</code> ودالة <code>print()</code> تطبع القيم مفصولة بمسافة. أنشئ <code>Row a(3, 1);</code> ثم <code>Row b = a;</code> وغيّر العنصر <code>1</code> في <code>b</code> إلى <code>9</code>، واطبع <code>a</code> ثم <code>b</code>. ما الناتج؟ وماذا كان سيحدث لو تركنا النسخ الافتراضي؟',
      hint: 'النسخة العميقة تحجز مصفوفة جديدة وتنسخ القيم. وبدونها تشير النسختان إلى الذاكرة نفسها.',
      solution: { h: 'الناتج: <code>1 1 1</code> ثم <code>1 9 1</code>. مع النسخ الافتراضي كانت <code>a</code> ستُطبع <code>1 9 1</code> أيضًا لأن النسختين تشتركان في الذاكرة، ثم يحدث حذف مزدوج عند نهاية <code>main</code> وهو سلوك غير معرَّف.', code: String.raw`#include <cstddef>
#include <iostream>
using namespace std;

class Row {
    size_t n_;
    int* v_;
public:
    Row(size_t n, int fill) : n_(n), v_(new int[n]) {
        for (size_t i = 0; i < n_; ++i) v_[i] = fill;
    }
    Row(const Row& o) : n_(o.n_), v_(new int[o.n_]) {
        for (size_t i = 0; i < n_; ++i) v_[i] = o.v_[i];
    }
    ~Row() { delete[] v_; }
    void set(size_t i, int x) { v_[i] = x; }
    void print() const {
        for (size_t i = 0; i < n_; ++i) cout << v_[i] << (i + 1 < n_ ? " " : "\n");
    }
};

int main() {
    Row a(3, 1);
    Row b = a;
    b.set(1, 9);
    a.print();
    b.print();
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'اكتب الصنف <code>Text</code> الذي يخزّن نصًا في <code>char*</code> محجوز بـ <code>new[]</code>: constructor من <code>const char*</code> (باستعمال <code>strlen</code> و<code>strcpy</code>)، وcopy constructor تفوّض إلى الـ constructor الأول، وoperator= بأسلوب copy-and-swap، وdestructor، ودالة <code>c_str()</code>. في <code>main</code>: <code>Text a("hello"); Text b("x"); b = a; a = a;</code> واطبع <code>a</code> و<code>b</code>. ثم <code>Text c = b; c = Text("world");</code> واطبع <code>b</code> و<code>c</code>. اكتب الناتج واشرح لماذا الإسناد الذاتي آمن.',
      hint: 'المعامل بالقيمة يُنسخ قبل التبديل. في <code>a = a</code> النسخة مستقلة عن الأصل.',
      solution: { h: 'الناتج: <code>hello hello</code> ثم <code>hello world</code>. في <code>a = a</code> تُنسخ نسخة مستقلة من <code>a</code> أولًا (معامل بالقيمة)، ثم تُبدَّل مع <code>a</code>، وتحرّر ذاكرة <code>a</code> القديمة مع المعامل، فلا نقرأ من ذاكرة محذوفة. والإسناد من كائن مؤقت <code>Text("world")</code> يعمل أيضًا لأنه ينسخ ويبدّل ثم يهدم النسخة.', code: String.raw`#include <cstring>
#include <iostream>
#include <utility>
using namespace std;

class Text {
    char* s_;
public:
    Text(const char* s) : s_(new char[strlen(s) + 1]) { strcpy(s_, s); }
    Text(const Text& o) : Text(o.s_) {}
    Text& operator=(Text other) {
        swap(s_, other.s_);
        return *this;
    }
    ~Text() { delete[] s_; }
    const char* c_str() const { return s_; }
};

int main() {
    Text a("hello");
    Text b("x");
    b = a;
    a = a;
    cout << a.c_str() << " " << b.c_str() << "\n";
    Text c = b;
    c = Text("world");
    cout << b.c_str() << " " << c.c_str() << "\n";
}` } }
  ],
  quiz: [
    { type: 'mcq', q: 'أي دالة خاصة تُستدعى في السطر <code>IntArray b = a;</code> حيث <code>a</code> كائن موجود من <code>IntArray</code>؟',
      options: ['copy assignment <code>operator=</code>', 'copy constructor', 'default constructor ثم <code>operator=</code>', 'الـ destructor'], answer: 1,
      explain: 'علامة <code>=</code> هنا جزء من <em>تهيئة</em> كائن جديد، لا إسناد لكائن موجود. لذلك يُستدعى copy constructor. الإسناد لا يكون إلا حين يكون الطرف الأيسر موجودًا قبل السطر.',
      wrong: { 0: 'الإسناد يخص كائنًا موجودًا فعلًا. هنا <code>b</code> يُنشأ في هذا السطر.', 2: 'لا يُبنى <code>b</code> مرتين. تهيئة واحدة بالنسخ.', 3: 'الـ destructor لا يُستدعى عند الإنشاء.' } },
    { type: 'mcq', q: 'صنف فيه <code>int* data_</code> محجوز بـ <code>new[]</code> ويحرّره الـ destructor. ما الذي يجب كتابته معه؟',
      options: ['لا شيء، فالافتراضي كافٍ', 'copy constructor وcopy assignment', 'constructor بقيم افتراضية فقط', 'تحويله إلى <code>explicit</code>'], answer: 1,
      explain: 'قاعدة الثلاثة: حين تكتب destructor يحرر مواردًا فالنسخ الافتراضي يصير خطرًا، فتُكتب copy constructor وcopy assignment لتنسخا الذاكرة نفسها نسخًا عميقًا.',
      wrong: { 0: 'النسخ الافتراضي ينسخ المؤشر فقط ويسبب حذفًا مزدوجًا.', 2: 'القيم الافتراضية لا علاقة لها بالنسخ.', 3: '<code>explicit</code> يخص التحويل الضمني، لا النسخ.' } },
    { type: 'tf', q: 'النسخة الافتراضية من صنف فيه مؤشر <code>int*</code> تنسخ الذاكرة التي يشير إليها المؤشر ولا تكتفي بنسخ عنوانها.', answer: false,
      explain: 'النسخة الافتراضية تنسخ كل عضو كما هو، والمؤشر قيمة عنوان، فتصير النسختان تشيران إلى الذاكرة نفسها. ولهذا نكتب copy constructor عميقة.' },
    { type: 'tf', q: 'إن رمى constructor استثناءً بعد أن اكتمل بناء بعض أعضاء الصنف، فإن هذه الأعضاء المكتملة تُهدم تلقائيًا ولا يُستدعى destructor الصنف نفسه.', answer: true,
      explain: 'الكائن لم تكتمل ولادته، فلا destructor له. لكن الأعضاء التي اكتمل بناؤها هي كائنات كاملة، فتُهدم بعكس ترتيب بنائها. وهذا ما يجعل الأعضاء التي تملك مواردها أسلم من المؤشرات الخام.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟ (كل سطر مفصول بفاصلة في الخيارات)', code: String.raw`#include <iostream>
using namespace std;

struct T {
    int id;
    T(int i) : id(i) { cout << "c" << id << "\n"; }
    T(const T& o) : id(o.id + 10) { cout << "k" << id << "\n"; }
    ~T() { cout << "d" << id << "\n"; }
};

void f(T t) { cout << "f\n"; }

int main() {
    T a(1);
    f(a);
    T b = a;
}`,
      options: ['c1, k11, f, d11, k11, d11, d1', 'c1, k11, f, d11, k11, d1, d11', 'c1, f, k11, d11, d11, d1', 'c1, k11, f, k11, d11, d11, d1'], answer: 0,
      explain: '<code>T a(1)</code> يطبع <code>c1</code>. تمرير <code>a</code> بالقيمة ينسخها: <code>k11</code>. تُطبع <code>f</code> ثم تُهدم النسخة <code>d11</code>. بعدها <code>T b = a</code> نسخة أخرى: <code>k11</code>. عند نهاية <code>main</code> يُهدم <code>b</code> (الأحدث) <code>d11</code> ثم <code>a</code> <code>d1</code>.',
      wrong: { 1: 'الهدم بعكس الإنشاء: <code>b</code> الأحدث (<code>d11</code>) يُهدم قبل <code>a</code> (<code>d1</code>).', 2: 'النسخة تُنشأ قبل أن تبدأ الدالة، لا بعد طباعة <code>f</code>.', 3: 'تُهدم النسخة المؤقتة عند نهاية الدالة، قبل تهيئة <code>b</code>.' } },
    { type: 'error', q: 'يُترجم هذا الكود لكن تشغيله يسبب خطأ خطيرًا. ما هو؟', code: String.raw`class Buf {
    int* p_;
public:
    Buf(int n) : p_(new int[n]) {}
    ~Buf() { delete[] p_; }
};

int main() {
    Buf a(3);
    Buf b = a;
}`,
      options: ['<code>new int[n]</code> لا يُحرَّر بـ <code>delete[]</code>', 'النسخة الافتراضية تنسخ المؤشر فيحذف الـ destructor الذاكرة مرتين', 'الـ constructor يجب أن يكون <code>explicit</code> وإلا فلا يُترجم', 'الصنف لا يحتوي default constructor فلا يُنسخ'], answer: 1,
      explain: 'الصنف يملك مواردًا لكنه بلا copy constructor ولا operator=. النسخة تشارك المؤشر مع الأصل، فيحرر الـ destructor الكتلة نفسها مرتين عند الخروج: سلوك غير معرَّف.',
      wrong: { 0: '<code>delete[]</code> هو الصحيح لما حُجز بـ <code>new[]</code>.', 2: '<code>explicit</code> لا يؤثر في قابلية الترجمة هنا، والكود يُترجم أصلًا.', 3: 'النسخ لا يحتاج إلى default constructor.' } },
    { type: 'complete', q: 'أكمل الـ destructor ليحرّر المصفوفة المحجوزة بـ <code>new int[n]</code>.', code: 'class IntArray {\n    int* data_;\npublic:\n    ~IntArray() { ________ data_; }\n};', accepted: ['delete[]', 'delete []'],
      explain: 'ما حُجز بـ <code>new[]</code> يُحرَّر بـ <code>delete[]</code>. استعمال <code>delete</code> العادي يسبب سلوكًا غير معرَّف.' },
    { type: 'analysis', q: 'ما الناتج الكامل لهذا البرنامج؟', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Part {
    string n;
    Part(string s) : n(s) { cout << n << " "; }
    ~Part() { cout << "~" << n << " "; }
};

class Car {
    Part wheel_{"wheel"};
    Part engine_{"engine"};
public:
    Car() { cout << "body "; }
    ~Car() { cout << "~Car "; }
};

int main() {
    {
        Car c;
    }
    cout << endl;
}`,
      options: ['wheel engine body ~Car ~engine ~wheel', 'wheel engine body ~Car ~wheel ~engine', 'body wheel engine ~Car ~engine ~wheel', 'engine wheel body ~wheel ~engine ~Car'], answer: 0,
      explain: 'الأعضاء تُبنى بترتيب الإعلان (<code>wheel</code> ثم <code>engine</code>) قبل جسم الـ constructor. وفي الهدم يُنفَّذ جسم <code>~Car</code> أولًا، ثم تُهدم الأعضاء بعكس ترتيب بنائها: <code>engine</code> ثم <code>wheel</code>.',
      wrong: { 1: 'الهدم عكس البناء: <code>engine</code> قبل <code>wheel</code>.', 2: 'الأعضاء تُبنى قبل جسم الـ constructor لا بعده.', 3: 'البناء بترتيب الإعلان وليس عكسه، وجسم destructor الصنف يسبق هدم الأعضاء.' } },
    { type: 'thinking', q: 'لماذا يكون <code>IntArray&amp; operator=(IntArray other)</code> بأسلوب copy-and-swap آمنًا حتى في <code>a = a</code> وحتى لو فشل حجز الذاكرة؟',
      options: ['لأن المترجم يتجاهل الإسناد الذاتي تلقائيًا', 'لأن النسخة الكاملة من المصدر تُبنى قبل أي تغيير في <code>*this</code>، فإن فشلت بقي الكائن كما هو، وإن نجحت كانت مستقلة عن الأصل', 'لأن <code>swap</code> يحذف الذاكرة القديمة قبل النسخ', 'لأن المعامل بالقيمة يمنع تعديل الكائن الأصلي بصرف النظر عن التبديل'], answer: 1,
      explain: 'المعامل بالقيمة يُنشأ بـ copy constructor قبل دخول الدالة. إن رمت <code>new</code> استثناءً فلم يُمَس <code>*this</code>. وفي الإسناد الذاتي تكون النسخة مستقلة، فيتم التبديل وتحرّر الذاكرة القديمة مع المعامل بلا قراءة من ذاكرة محذوفة.',
      wrong: { 0: 'المترجم لا يتجاهل شيئًا هنا، والأمان من تصميم الدالة.', 2: '<code>swap</code> يبدّل المؤشرات فقط ولا يحذف شيئًا.', 3: 'حماية الأصل جزء من القصة، لكن سبب الأمان هو ترتيب النسخ قبل التبديل.' } }
  ]
};
