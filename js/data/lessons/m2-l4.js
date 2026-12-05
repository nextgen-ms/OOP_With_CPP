/* Module 02 — Lesson 04: Attributes and Data Members */
window.LESSONS['m2-l4'] = {
  ar: 'الخصائص وأعضاء البيانات (Data Members)',
  meta: { min: 30, level: 'مبتدئ - متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'كل <span class="en">class</span> يجيب عن سؤالين: <strong>ماذا يعرف الكائن؟</strong> (بياناته) و<strong>ماذا يفعل؟</strong> (دوالّه). في هذا الدرس نركّز على السؤال الأول: <span class="en">data members</span>، أي المتغيرات المعرّفة داخل الـ class والتي تحمل <em>حالة</em> (<span class="en">state</span>) كل كائن.' },
      { t: 'p', h: 'اختيار الأعضاء قرار تصميمي قبل أن يكون قرار كتابة: ما الذي يُخزَّن؟ بأي نوع؟ بأي قيمة ابتدائية؟ وما الذي <strong>لا</strong> يجب تخزينه أصلًا لأنه يمكن حسابه؟ قرار خاطئ هنا يتضخم لاحقًا في كل دالة تلمس هذه البيانات.' },
      { t: 'callout', k: 'key', title: 'الفكرة المحورية', h: 'العضو يُخزَّن فقط إذا كان جزءًا من <strong>حالة</strong> الكائن ولا يمكن اشتقاقه من أعضاء أخرى. كل عضو زائد هو مكان إضافي قد تتناقض فيه القيم.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'تصنيف الأعضاء: أنواع أساسية، <span class="en">std::string</span>، حاويات، وكائنات من classes أخرى (composition).',
        'إعطاء قيم ابتدائية بـ <span class="en">default member initializers</span> وفهم علاقتها بالـ constructor (مقدمة سريعة).',
        'معرفة الأعضاء الخاصة: <code>const</code> و<span class="en">reference</span> و<code>static</code> وما يترتب على كل منها.',
        'قراءة <code>sizeof</code> لكائن وفهم أثر <span class="en">padding</span> وترتيب الأعضاء.',
        'التمييز بين البيانات المخزَّنة والبيانات المشتقة (derived) واتخاذ قرار «ما الذي يستحق أن يكون عضوًا».'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'أنواع الأعضاء الشائعة' },
      { t: 'table', head: ['النوع', 'مثال', 'ملاحظة'], rows: [
        ['أساسي (fundamental)', '<code>int qty; double price; bool active;</code>', 'بلا قيمة ابتدائية يبقى عشوائيًا في الكائن المحلي'],
        ['نصي', '<code>std::string name;</code>', 'يبدأ فارغًا تلقائيًا ويدير ذاكرته بنفسه'],
        ['حاوية', '<code>std::vector&lt;int&gt; scores;</code>', 'يبدأ فارغًا، وحجمه لا يزيد من <code>sizeof</code> للكائن بحجم المحتوى'],
        ['كائن من class آخر', '<code>Date birthDate;</code>', 'علاقة «يملك» (has-a) تسمى <span class="en">composition</span>'],
        ['مؤشر أو مرجع', '<code>Engine* engine;</code>', 'علاقة «يستخدم»؛ من يملك الكائن المشار إليه؟ سؤال لا بد من جوابه'],
        ['<code>static</code>', '<code>static int count;</code>', 'مشترك بين كل الكائنات، ولا يدخل في <code>sizeof</code> الكائن']
      ]},
      { t: 'h3', h: 'ثلاث طرق لإعطاء القيمة الأولى' },
      { t: 'ul', items: [
        '<strong>Default member initializer:</strong> <code>int qty = 0;</code> أو <code>int qty{0};</code> مباشرة في تعريف العضو (منذ C++11).',
        '<strong>Constructor initializer list:</strong> <code>Item(int q) : qty(q) {}</code>. سنتعمق فيها في الوحدة الثالثة.',
        '<strong>الإسناد داخل جسم الدالة:</strong> <code>qty = q;</code> وهو في الحقيقة ليس تهيئة بل إسناد بعد أن وُلد العضو بالفعل.'
      ]},
      { t: 'callout', k: 'info', title: 'قاعدة الأولوية', h: 'إن وُجد <span class="en">default member initializer</span> وكان للـ constructor قائمة تهيئة تذكر نفس العضو، فتكسب <strong>قائمة التهيئة</strong>، ولا يُنفَّذ الـ initializer الافتراضي لذلك العضو.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'القيم الافتراضية داخل الـ class: لماذا هي الأفضل للبداية؟' },
      { t: 'p', h: 'تضمن أن <strong>كل</strong> constructor تكتبه لاحقًا يترك الأعضاء في حالة معروفة، حتى لو نسيت ذكر بعضها. بدونها، يكفي نسيان عضو واحد في constructor واحد لتظهر قيمة عشوائية يصعب تتبعها. وبالتالي تصبح القيم الافتراضية «شبكة أمان» تحت كل طرق الإنشاء.' },
      { t: 'h3', h: 'أعضاء const وreference: يجب تهيئتها عند الولادة' },
      { t: 'p', h: 'العضو <code>const int id;</code> والعضو المرجعي <code>Logger&amp; log;</code> لا يمكن إسنادهما بعد الإنشاء، فلا بد من تهيئتهما إما بـ default member initializer أو بقائمة تهيئة الـ constructor. نتيجتان مهمتان: لا يوجد default constructor تلقائي إن لم تعطِ لهما قيمة، وكائنات الـ class لن تقبل <span class="en">copy assignment</span> التلقائي. نكتفي هنا بالتنبيه وسنفصّل ذلك في الوحدة الثالثة.' },
      { t: 'h3', h: 'العضو static: بيانات الـ class لا الكائن' },
      { t: 'p', h: 'العضو <code>static</code> يوجد <strong>مرة واحدة</strong> للـ class كله. مثالي لعدّاد الكائنات أو ثابت مشترك. منذ C++17 يمكنك تعريفه داخل الـ class بالكامل بالكلمة <code>inline</code>: <code>inline static int count = 0;</code>. قبل C++17 كان يلزم تعريف منفصل خارج الـ class في ملف <code>.cpp</code> وإلا ظهر خطأ <span class="en">undefined reference</span> عند الربط.' },
      { t: 'h3', h: 'sizeof وترتيب الأعضاء' },
      { t: 'p', h: 'حجم الكائن ليس بالضرورة مجموع أحجام أعضائه. المترجم يضيف <span class="en">padding</span> ليبدأ كل عضو عند عنوان مضاعف لمحاذاته (<span class="en">alignment</span>) ويجعل الحجم الكلي مضاعفًا لأكبر محاذاة. الأعضاء مرتبة في الذاكرة بترتيب تعريفها، فتغيير الترتيب وحده قد يغيّر الحجم (انظر الرسم). الأرقام في هذا الدرس لمنصة شائعة (64-bit) حيث <code>int</code> = 4 و<code>double</code> = 8 بايت، وقد تختلف قليلًا على منصات أخرى.' },
      { t: 'callout', k: 'tip', title: 'قاعدة عملية', h: 'رتّب الأعضاء من الأكبر محاذاة إلى الأصغر (<code>double</code> ثم <code>int</code> ثم <code>char</code>/<code>bool</code>) كلما كان حجم الكائن مهمًا (ملايين الكائنات)، وإلا فاجعل الوضوح والمنطق أولًا: لا تُفسد قراءة الـ class من أجل بايتات قليلة.' },
      { t: 'h3', h: 'ما الذي يستحق أن يكون عضوًا؟' },
      { t: 'ul', items: [
        '<strong>نعم:</strong> بيانات تعرّف الكائن وتتغير مع الزمن (رصيد، عدد، اسم).',
        '<strong>لا:</strong> قيمة مشتقة بسهولة (مساحة المستطيل = العرض × الطول). خزّنها فقط إن كان حسابها مكلفًا وأثبت القياس ذلك، وعندئذ يجب أن تبقى متزامنة.',
        '<strong>لا:</strong> متغير مؤقت يخص دالة واحدة؛ مكانه متغير محلي لا عضو.',
        '<strong>لا:</strong> بيانات لا علاقة لها بمسؤولية الـ class (مثل <code>printerName</code> داخل <code>Student</code>).'
      ]},
      { t: 'callout', k: 'warn', title: 'العضو الزائد يخلق تناقضًا', h: 'لو خزّنت <code>width</code> و<code>height</code> و<code>area</code> معًا، فأي تعديل لأحدهما دون تحديث <code>area</code> يترك الكائن في حالة متناقضة. اشتقاق القيمة وقت الطلب يجعل التناقض مستحيلًا.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm2a-member-layout', title: 'ترتيب الأعضاء في الذاكرة', cap: 'الـ class نفسه بنفس الحقول يتغير حجمه من 12 إلى 8 بايت بمجرد تغيير الترتيب؛ المربعات المتقطعة هي padding يضيفه المترجم للمحاذاة.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'أعضاء من أنواع مختلفة بقيم ابتدائية', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Product {
public:
    string name;                 // يبدأ فارغًا
    double price = 0.0;
    int quantity = 0;
    bool active = true;
    vector<string> tags;         // يبدأ فارغًا
};

int main() {
    Product p;
    cout << "[" << p.name << "] " << p.price << " " << p.quantity
         << " " << p.active << " " << p.tags.size() << endl;

    p.name = "Keyboard";
    p.price = 25.5;
    p.quantity = 10;
    p.tags.push_back("usb");
    p.tags.push_back("office");
    cout << p.name << " x" << p.quantity << " @ " << p.price
         << " tags=" << p.tags.size() << endl;
}`,
        output: '[] 0 0 1 0\nKeyboard x10 @ 25.5 tags=2',
        steps: ['<code>string</code> و<code>vector</code> لهما constructor افتراضي يجعلهما فارغين، فلا نحتاج قيمة ابتدائية لهما.', 'الأنواع الأساسية <code>double</code> و<code>int</code> و<code>bool</code> أخذت قيمها من الـ default member initializers، فالطباعة الأولى مضمونة.', 'الطباعة الأولى تُظهر الكائن «الفارغ» الصالح: لا قيم عشوائية في أي مكان.', 'بعد ذلك نملأ الحالة عضوًا عضوًا (سنتعلم كيف نحمي هذا الإسناد في دروس الـ access modifiers).'],
        why: 'كائن يولد دائمًا في حالة معروفة أسهل بكثير في الاختبار والتفكير من كائن قيمه تتوقف على الحظ.',
        notes: ['<code>cout &lt;&lt; p.active</code> يطبع <code>1</code> لأن <code>bool</code> يُطبع رقمًا ما لم نستخدم <code>boolalpha</code>.', 'حجم <code>tags</code> داخل الكائن ثابت (بضع مؤشرات)؛ العناصر نفسها تعيش على الـ heap.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'Default initializer مقابل قائمة تهيئة الـ constructor', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Player {
public:
    string name = "Guest";
    int level = 1;
    int hp = 100;

    Player() {}                                   // يستعمل كل القيم الافتراضية
    Player(const string& n) : name(n) {}          // name من القائمة، الباقي افتراضي
    Player(const string& n, int hp0) : name(n), hp(hp0) {}

    void print() const {
        cout << name << " L" << level << " HP" << hp << endl;
    }
};

int main() {
    Player a;
    Player b("Sara");
    Player c("Omar", 250);
    a.print();
    b.print();
    c.print();
}`,
        output: 'Guest L1 HP100\nSara L1 HP100\nOmar L1 HP250',
        steps: ['الـ constructor الأول بلا قائمة تهيئة، فتُنفَّذ الـ initializers الثلاثة كلها.', 'في الثاني نصّت القائمة على <code>name</code> فقط: تكسب القائمة على <code>name</code>، وتبقى <code>level</code> و<code>hp</code> بقيمهما الافتراضية.', 'في الثالث تكسب القائمة على <code>name</code> و<code>hp</code>، و<code>level</code> يبقى 1.', 'لم نكرر <code>level(1)</code> في أي constructor: القيمة المشتركة كتبناها مرة واحدة عند العضو.'],
        why: 'القيمة الافتراضية المشتركة تُكتب مرة واحدة عند العضو، وكل constructor لا يذكر إلا ما يختلف فيه، فيقل التكرار وتقل أخطاء النسيان.',
        notes: ['الـ constructors هنا مقدمة فقط؛ الوحدة الثالثة تشرحها بالتفصيل.', 'الترتيب الفعلي للتهيئة يتبع ترتيب <strong>تعريف الأعضاء</strong> في الـ class لا ترتيب كتابتها في القائمة.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'sizeof وأثر ترتيب الأعضاء', code: String.raw`#include <iostream>
using namespace std;

class Empty {};

class Loose {            // ترتيب سيئ
    bool flag;
    double value;
    int id;
};

class Tight {            // الأكبر محاذاة أولًا
    double value;
    int id;
    bool flag;
};

int main() {
    cout << "char=" << sizeof(char) << " int=" << sizeof(int)
         << " double=" << sizeof(double) << endl;
    cout << "Empty=" << sizeof(Empty) << endl;
    cout << "Loose=" << sizeof(Loose) << endl;
    cout << "Tight=" << sizeof(Tight) << endl;
}`,
        output: 'char=1 int=4 double=8\nEmpty=1\nLoose=24\nTight=16',
        steps: ['مجموع أحجام أعضاء الـ class الأخيرين 1 + 8 + 4 = 13 بايت، لكن الحجم الفعلي أكبر.', 'في <code>Loose</code>: <code>bool</code> عند 0، ثم 7 بايت padding ليبدأ <code>double</code> عند 8، ثم <code>int</code> عند 16 وpadding 4 في الآخر ليصير الحجم 24 (مضاعف 8).', 'في <code>Tight</code>: <code>double</code> عند 0، <code>int</code> عند 8، <code>bool</code> عند 12، ثم 3 بايت padding في الآخر فيصير 16.', 'الـ class الفارغ حجمه 1 على الأقل لأن لكل كائن عنوانًا فريدًا.'],
        why: 'لا يهم الحجم لكائن واحد، لكن في مصفوفة من عشرة ملايين كائن يصبح الفرق بين 24 و16 بايت ثمانين ميغابايت.',
        notes: ['الأرقام لمنصة 64-bit الشائعة؛ المعيار لا يفرض حجمًا محددًا للـ padding.', 'الأعضاء <code>static</code> لا تدخل في <code>sizeof</code> لأنها لا تخص الكائن.'] },
      { t: 'code', level: 'ADVANCED', title: 'أعضاء const و static و reference', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Ticket {
public:
    inline static int issued = 0;      // مشترك بين كل التذاكر (C++17)
    const int id;                      // لا يتغير بعد الإنشاء
    string& log;                       // مرجع إلى سجل خارجي

    Ticket(string& sink) : id(++issued), log(sink) {
        log += "T" + to_string(id) + " ";
    }
};

int main() {
    string history;
    Ticket a(history);
    Ticket b(history);
    Ticket c(history);

    cout << "issued=" << Ticket::issued << endl;
    cout << "ids: " << a.id << " " << b.id << " " << c.id << endl;
    cout << "log: " << history << endl;
    cout << "sizeof(Ticket)=" << sizeof(Ticket) << endl;
}`,
        output: 'issued=3\nids: 1 2 3\nlog: T1 T2 T3 \nsizeof(Ticket)=16',
        steps: ['<code>issued</code> عضو static: نسخة واحدة تُزاد عند كل إنشاء، ونصل إليها بـ <code>Ticket::issued</code> دون كائن.', '<code>id</code> عضو const تُحدَّد قيمته في قائمة التهيئة فقط، وبعدها لا يمكن تعديله.', '<code>log</code> مرجع إلى <code>history</code>: كل التذاكر تكتب في السجل نفسه.', 'الحجم 16 = <code>int</code> (4) + padding (4) + مرجع (8 بايت كالمؤشر)، أما <code>issued</code> فلا يُحسب.'],
        why: 'نرى هنا الأنواع الثلاثة الخاصة معًا: const لهوية ثابتة، static لحالة مشتركة، reference لعلاقة استخدام لا ملكية.',
        notes: ['لو حذفنا <code>inline</code> في C++14 لاحتجنا <code>int Ticket::issued = 0;</code> خارج الـ class.', 'العضو المرجعي يتطلب أن يعيش الكائن الخارجي (<code>history</code>) أطول من التذاكر، وإلا حصلنا على dangling reference.', 'وجود عضو const أو reference يمنع <span class="en">copy assignment</span> التلقائي، ولذلك تُستخدم هذه الأعضاء بحذر.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'بيانات مخزَّنة مقابل بيانات مشتقة', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Rectangle {
public:
    double width = 1.0;
    double height = 1.0;

    double area() const { return width * height; }
    double perimeter() const { return 2 * (width + height); }
};

class Employee {
public:
    string name;
    int birthYear = 2000;
    double monthlySalary = 0.0;

    int ageIn(int year) const { return year - birthYear; }
    double yearlySalary() const { return monthlySalary * 12; }
};

int main() {
    Rectangle r;
    r.width = 4;
    r.height = 2.5;
    cout << r.area() << " " << r.perimeter() << endl;

    r.width = 10;                       // المساحة تتبع التعديل تلقائيًا
    cout << r.area() << endl;

    Employee e;
    e.name = "Lina";
    e.birthYear = 1990;
    e.monthlySalary = 3000;
    cout << e.name << " age=" << e.ageIn(2025)
         << " yearly=" << e.yearlySalary() << endl;
}`,
        output: '10 13\n25\nLina age=35 yearly=36000',
        steps: ['خزّنّا <code>width</code> و<code>height</code> فقط، و<code>area()</code> تحسب عند الطلب.', 'بعد تغيير <code>width</code> إلى 10 أعطت <code>area()</code> نتيجة محدّثة (25) بلا أي كود مزامنة.', 'خزّنّا <code>birthYear</code> بدل <code>age</code> لأن العمر يتغير كل سنة بينما سنة الميلاد ثابتة؛ والعمر نشتقه من سنة نمرّرها.', 'نفس الفكرة مع <code>yearlySalary()</code>: لا حاجة لعضو ثانٍ يخزن الراتب السنوي.'],
        why: 'كل عضو مخزَّن هو التزام بالحفاظ على صحته. الأعضاء القليلة والمستقلة تجعل الكائن أبسط وأصعب كسرًا.',
        notes: ['الدوال هنا علامتها <code>const</code> لأنها لا تعدّل الكائن؛ سنشرح ذلك لاحقًا في الوحدة.', 'لو أثبت القياس أن حساب قيمة مكلف جدًا، يجوز تخزينها (caching) بشرط الحفاظ على تزامنها.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'طرق تهيئة العضو', head: ['', 'Default member initializer', 'قائمة تهيئة الـ constructor', 'الإسناد في جسم الدالة'], rows: [
        ['مكان الكتابة', 'عند تعريف العضو', 'بعد <code>:</code> في الـ constructor', 'داخل <code>{ }</code>'],
        ['تهيئة حقيقية؟', 'نعم', 'نعم', 'لا، إسناد بعد الولادة'],
        ['يعمل مع const/reference؟', 'نعم (للقيم الثابتة)', 'نعم', 'لا'],
        ['الأنسب لـ', 'قيمة افتراضية مشتركة بين كل الـ constructors', 'قيمة تعتمد على معاملات الـ constructor', 'منطق إضافي بعد اكتمال التهيئة']
      ]},
      { t: 'table', cap: 'أعضاء عادية مقابل static', head: ['', 'عضو عادي', 'عضو static'], rows: [
        ['عدد النسخ', 'نسخة لكل كائن', 'نسخة واحدة للـ class'],
        ['يدخل في <code>sizeof</code>', 'نعم', 'لا'],
        ['الوصول', '<code>obj.member</code>', '<code>Class::member</code>'],
        ['العمر', 'بعمر الكائن', 'بعمر البرنامج'],
        ['الاستخدام النموذجي', 'حالة الكائن', 'عدّاد، ثابت مشترك، إعدادات عامة']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'cart', t: 'متجر إلكتروني', h: 'خزّن سعر الوحدة والكمية فقط؛ المجموع (سعر × كمية) يُحسب، فلا يمكن أن يختلف عن مكوّناته.' },
        { ic: 'user', t: 'نظام موظفين', h: 'خزّن تاريخ الميلاد لا العمر، لأن العمر يتقادم كل يوم بينما التاريخ حقيقة ثابتة.' },
        { ic: 'cpu', t: 'محرك ألعاب', h: 'ملايين الجسيمات (particles): ترتيب الأعضاء وحجم الكائن يؤثران في سرعة الـ cache، فيُراعى الـ padding.' },
        { ic: 'bank', t: 'حسابات بنكية', h: 'رقم الحساب <code>const</code> لأنه لا يتغير أبدًا، وعدّاد <code>static</code> يولّد أرقامًا فريدة متسلسلة.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Rectangle {
public:
    double width;
    double height;
    double area;          // ✗ مخزَّنة ومشتقة معًا
};

int main() {
    Rectangle r;
    r.width = 4;
    r.height = 5;
    r.width = 10;         // نسينا تحديث area
    // r.area ما زالت قيمة قديمة أو عشوائية
}`, why: 'عضو <code>area</code> نسخة ثانية من معلومة موجودة أصلًا في <code>width</code> و<code>height</code>. أي تعديل لا يحدّثها يترك الكائن متناقضًا، وهي أيضًا غير مهيّأة هنا.', right: String.raw`class Rectangle {
public:
    double width = 0;
    double height = 0;
    double area() const { return width * height; }   // ✓ تُشتق عند الطلب
};`, avoid: 'اسأل نفسك عن كل عضو: هل يمكن حسابه من أعضاء أخرى؟ إن كان نعم فاجعله دالة.' },
      { t: 'fix', wrong: String.raw`class Ticket {
public:
    const int id;
    Ticket() {
        id = 5;            // ✗ ERROR: إسناد إلى عضو const
    }
};`, why: 'العضو <code>const</code> يجب أن يُهيَّأ لحظة ولادته؛ جسم الـ constructor يأتي <em>بعد</em> تلك اللحظة، فما فيه هو إسناد وهو ممنوع على const.', right: String.raw`class Ticket {
public:
    const int id;
    Ticket() : id(5) {}      // ✓ قائمة التهيئة
    // أو: const int id = 5;
};`, avoid: 'أعضاء const وreference تُهيَّأ دائمًا بقائمة التهيئة أو بـ default member initializer.' },
      { t: 'fix', wrong: String.raw`class Counter {
public:
    static int count;      // ✗ مجرد تصريح في C++14
    Counter() { ++count; }
};

int main() {
    Counter a;             // undefined reference to Counter::count
}`, why: 'العضو <code>static</code> العادي مجرد <em>تصريح</em>؛ يلزم له تعريف واحد في مكان واحد وإلا فشل الربط (linker error).', right: String.raw`class Counter {
public:
    inline static int count = 0;     // ✓ C++17: تعريف داخل الـ class
    Counter() { ++count; }
};
// أو قبل C++17: int Counter::count = 0;   (في ملف .cpp)`, avoid: 'في C++17 استخدم <code>inline static</code> للأعضاء الثابتة، وتجنب نسيان التعريف الخارجي في الإصدارات الأقدم.' },
      { t: 'fix', wrong: String.raw`class Packet {
    char kind;
    double payload;
    char flag;
    double extra;
};
// sizeof(Packet) == 32 على منصة 64-bit`, why: 'تبادل أعضاء صغيرة وكبيرة يجبر المترجم على إضافة padding بعد كل عضو صغير، فنضيّع بايتات في كل كائن.', right: String.raw`class Packet {
    double payload;
    double extra;
    char kind;
    char flag;
};
// sizeof(Packet) == 24`, avoid: 'جمّع الأعضاء بحسب الحجم من الأكبر للأصغر حين يكون الحجم مهمًا، ولا تضحِّ بالوضوح لأجل بضعة بايتات في كائنات قليلة.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'أعطِ كل عضو من نوع أساسي قيمة ابتدائية داخل الـ class: <code>int n = 0;</code>.',
        'خزّن الحد الأدنى من البيانات، واشتق الباقي بدوال.',
        'اختر الأنواع المناسبة: <code>int</code> للأعداد الصحيحة، <code>double</code> للكسور، <code>std::string</code> للنصوص، و<code>std::vector</code> للقوائم.',
        'استخدم <code>const</code> للأعضاء التي لا يجب أن تتغير (هوية، ثابت).',
        'استخدم <code>inline static</code> في C++17 لأعضاء الـ class المشتركة.',
        'اكتب لكل عضو سبب وجوده في ذهنك: «ما الذي يعتمد عليه؟ ومن يغيّره؟».',
        'لا تُشغل نفسك بالـ padding إلا حين يكون عدد الكائنات هائلًا؛ قس قبل أن تحسّن.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'الـ <span class="en">data members</span> هي حالة الكائن؛ لكل كائن نسخته منها (ما عدا <code>static</code>).',
        'القيم الابتدائية داخل الـ class شبكة أمان تحت كل الـ constructors، وقائمة التهيئة تتفوق عليها عند التعارض.',
        'أعضاء <code>const</code> وreference تُهيَّأ عند الولادة فقط ولا تُسند لاحقًا.',
        '<code>sizeof</code> يشمل padding، وترتيب الأعضاء من الأكبر محاذاة يقلل الحجم؛ و<code>static</code> لا يدخل فيه.',
        'خزّن الحالة الأساسية فقط، وما يمكن اشتقاقه فاجعله دالة.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>class Book</code> بأعضاء: <code>title</code> (string)، <code>pages</code> (int = 0)، <code>pricePerPage</code> (double = 0.01). اكتب دالة <code>price() const</code> تحسب السعر الكلي بدل تخزينه كعضو، ثم اطبعه لكتاب من 200 صفحة.',
      hint: 'السعر = <code>pages * pricePerPage</code>. لا تضف عضوًا اسمه <code>price</code>.',
      solution: { h: 'خزّنا ما هو أساسي فقط (الصفحات وسعر الصفحة)، واشتققنا السعر بدالة فلا يمكن أن يتناقض معهما.', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Book {
public:
    string title;
    int pages = 0;
    double pricePerPage = 0.01;
    double price() const { return pages * pricePerPage; }
};

int main() {
    Book b;
    b.title = "C++ Basics";
    b.pages = 200;
    cout << b.title << ": " << b.price() << endl;
}` } },
    { type: 'thinking', level: 'متوسط', q: 'تصمم class باسم <code>Student</code>. لكل بند قرر: عضو مخزَّن، أم دالة تُحسب، أم لا يخص الـ class: (1) تاريخ الميلاد. (2) العمر. (3) المعدل التراكمي GPA. (4) اسم الطابعة التي تطبع الشهادة. (5) عدّاد عدد الطلاب المسجلين في المدرسة.',
      hint: 'اسأل: هل هو حالة أساسية؟ هل يُشتق؟ هل هو مسؤولية الـ class؟ وهل هو للكائن أم للـ class كله؟',
      solution: { h: '(1) عضو مخزَّن: حقيقة ثابتة. (2) دالة <code>age()</code> تُحسب من تاريخ الميلاد. (3) عادة دالة تُحسب من قائمة الدرجات (أو عضو إذا كان حسابه مكلفًا ومزامَنًا). (4) لا يخص الـ class: هو مسؤولية نظام الطباعة. (5) عضو <code>static</code> لأنه خاصية الـ class لا الكائن الواحد.' } },
    { type: 'analysis', level: 'متقدم', q: 'احسب <code>sizeof</code> للـ class التالي على منصة 64-bit (int=4، double=8)، ثم أعد ترتيب الأعضاء لتحصل على أصغر حجم ممكن وأعطِ الحجم الجديد.',
      code: String.raw`class Sample {
    char a;
    int b;
    char c;
    double d;
    short e;
};`,
      hint: 'ضع كل عضو عند أقرب عنوان مضاعف لمحاذاته (char=1، short=2، int=4، double=8)، ثم قرّب الحجم الكلي إلى مضاعف 8.',
      solution: { h: 'الترتيب الأصلي: a عند 0، padding 3، b عند 4، c عند 8، padding 7، d عند 16، e عند 24، padding 6 في الآخر، فالحجم 32. بعد الترتيب (d ثم b ثم e ثم a ثم c): d عند 0، b عند 8، e عند 12، a عند 14، c عند 15، والمجموع 16 بايت دون أي padding.', code: String.raw`class Sample {
    double d;   // 0..7
    int b;      // 8..11
    short e;    // 12..13
    char a;     // 14
    char c;     // 15
};              // sizeof == 16` } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الدور الأساسي للـ <code>default member initializer</code> مثل <code>int qty = 0;</code>؟', options: ['تسريع الـ constructor', 'ضمان قيمة معروفة للعضو في كل constructor لا يذكره صراحة', 'جعل العضو ثابتًا لا يتغير', 'مشاركة العضو بين كل الكائنات'], answer: 1,
      explain: 'القيمة الافتراضية داخل الـ class تُطبَّق على أي constructor لا يهيّئ هذا العضو في قائمة التهيئة، فتمنع القيم العشوائية.',
      wrong: { 0: 'ليس الغرض السرعة بل السلامة.', 2: 'الثبات يتطلب <code>const</code>.', 3: 'المشاركة تتطلب <code>static</code>.' } },
    { type: 'mcq', q: 'أي العضوين يُحسب ضمن <code>sizeof</code> الكائن؟', options: ['<code>static int count;</code>', '<code>int count;</code>', 'كلاهما', 'لا أحد منهما'], answer: 1,
      explain: 'العضو العادي جزء من كل كائن فيُحسب في الحجم، أما <code>static</code> فنسخته الوحيدة خارج الكائن.',
      wrong: { 0: 'العضو static لا يخزَّن داخل الكائن.', 2: 'الـ static مستثنى.', 3: 'العضو العادي يُحسب بالتأكيد.' } },
    { type: 'tf', q: 'مجموع أحجام أعضاء الـ class يساوي دائمًا <code>sizeof</code> لذلك الـ class.', answer: false,
      explain: 'المترجم قد يضيف padding بين الأعضاء وفي آخر الكائن لتحقيق المحاذاة، فيكون الحجم الفعلي أكبر من المجموع.' },
    { type: 'tf', q: 'يجوز إسناد قيمة إلى عضو <code>const</code> داخل جسم الـ constructor.', answer: false,
      explain: 'العضو const يجب أن يُهيَّأ في قائمة التهيئة أو بـ default member initializer؛ الإسناد في الجسم خطأ ترجمة.' },
    { type: 'predict', q: 'ما ناتج البرنامج التالي؟', code: String.raw`class T {
    int a = 1;
    int b = 2;
public:
    T() : b(5) {}
    void p() const { cout << a << b; }
};
int main() {
    T t;
    t.p();
}`, options: ['15', '12', '55', '25'], answer: 0,
      explain: '<code>a</code> لم يُذكر في قائمة التهيئة فيأخذ القيمة الافتراضية 1، أما <code>b</code> فتكسب فيه القائمة (5) على القيمة الافتراضية 2.',
      wrong: { 1: 'القيمة الافتراضية 2 لـ b لا تُستخدم لأن قائمة التهيئة تذكره.', 2: 'a ليس 5؛ القائمة لم تذكره.', 3: 'a لم يتغير إلى 2.' } },
    { type: 'error', q: 'لماذا لا يُترجم هذا الكود؟', code: String.raw`class Box {
public:
    const int side;
    Box() {}
};
int main() { Box b; }`, options: ['لأن الـ class يجب أن يحتوي على دالة واحدة على الأقل', 'لأن العضو const لم يُهيَّأ ولا يمكن إسناده لاحقًا', 'لأن <code>Box b;</code> تحتاج <code>new</code>', 'لأن الاسم <code>side</code> محجوز'], answer: 1,
      explain: 'العضو <code>const int side;</code> بلا قيمة ابتدائية وبلا ذكر في قائمة تهيئة الـ constructor، والمترجم يرفض ترك عضو const غير مهيّأ.',
      wrong: { 0: 'الـ class بلا دوال مقبول تمامًا.', 2: 'الإنشاء على الـ stack صحيح دون new.', 3: 'ليس <code>side</code> كلمة محجوزة.' } },
    { type: 'complete', q: 'أعطِ العضو <code>qty</code> القيمة الافتراضية 0 بصيغة default member initializer:', code: String.raw`class Item {
public:
    int qty ____ 0;
};`, accepted: ['='], explain: 'نكتب <code>int qty = 0;</code> (أو <code>int qty{0};</code>) داخل تعريف الـ class لتحصل كل الكائنات على صفر عند الإنشاء.' },
    { type: 'analysis', q: 'أي التصميمين أقل عرضة للتناقض؟', code: String.raw`// A
class Circle { public: double r; double area; };

// B
class Circle { public: double r = 0; double area() const { return 3.14159 * r * r; } };`, options: ['A، لأن المساحة جاهزة دائمًا', 'B، لأن المساحة تُشتق من r عند الطلب فلا تتناقض معه', 'متساويان تمامًا', 'A، لأن الأعضاء أكثر'], answer: 1,
      explain: 'في A يمكن تغيير <code>r</code> وترك <code>area</code> قديمة. في B لا توجد نسخة ثانية للمعلومة فلا مجال للتناقض.',
      wrong: { 0: 'جاهزة لكنها قد تكون قديمة أو غير مهيّأة.', 2: 'الفرق جوهري في الاتساق.', 3: 'كثرة الأعضاء ليست ميزة.' } },
    { type: 'thinking', q: 'تريد عدّادًا يعرف كم كائنًا من <code>Session</code> أُنشئ حتى الآن في البرنامج. أين تضعه؟', options: ['عضو عادي <code>int count</code> داخل كل كائن', 'عضو <code>inline static int count = 0;</code>', 'متغير محلي داخل constructor', 'عضو <code>const int count</code>'], answer: 1,
      explain: 'العدّاد خاصية الـ class كله لا كائن بعينه، والـ static هو الذي يوجد بنسخة واحدة مشتركة ويزداد عند كل إنشاء.',
      wrong: { 0: 'كل كائن سيحمل عدّاده الخاص ولن يعرف عدد الآخرين.', 2: 'المتغير المحلي يختفي بنهاية الـ constructor.', 3: 'العدّاد يتغير، فلا يصلح أن يكون const.' } }
  ]
};
