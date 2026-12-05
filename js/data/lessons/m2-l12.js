/* Module 02 — Lesson 12: Class vs Object */
window.LESSONS['m2-l12'] = {
  ar: 'الفرق الدقيق بين الـ Class والـ Object',
  meta: { min: 28, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'قلنا في الدروس السابقة إن الـ <span class="en">class</span> مخطط والـ <span class="en">object</span> نسخة منه. هذا التشبيه صحيح لكنه لا يكفي عندما تبدأ بأسئلة مثل: ماذا يعرف المترجم عن الـ class وقت الترجمة؟ وماذا يوجد فعليًا وقت التشغيل؟ وأين نخزن معلومة تخص «كل الطلاب» وليست لطالب بعينه؟' },
      { t: 'p', h: 'في هذا الدرس نفصل بدقة بين <strong>مستوى النوع (type level)</strong> و<strong>مستوى القيمة (value level)</strong>، ونرى كيف تنعكس هذه الفكرة على <code>sizeof</code> و<code>typeid</code> وعلى الأعضاء الساكنة <code>static</code> (نظرة أولية قبل شرحها الكامل في الوحدة الخامسة).' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'تحديد أي المعلومات تخص النوع (حجمه، أسماء أعضائه) وأيها تخص الكائن (قيم أعضائه، عنوانه).',
        'فهم ما يحدث وقت الترجمة (<span class="en">compile time</span>) وما يحدث وقت التشغيل (<span class="en">run time</span>).',
        'استخدام <code>sizeof</code> و<code>typeid</code> و<code>decltype</code> وفهم ما يقيسه كل منها.',
        'تمييز النوع الساكن (<span class="en">static type</span>) عن النوع الفعلي (<span class="en">dynamic type</span>) للكائن.',
        'معرفة متى تضع معلومة في عضو <code>static</code> بدل عضو عادي.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'النوع (Type) لا يوجد له قيمة' },
      { t: 'p', h: 'عندما تكتب <code>class Point { … };</code> فأنت تعلّم المترجم نوعًا جديدًا: ما أسماء أعضائه، وما أنواعها، وكم بايتًا يحتاجها الكائن، وما الدوال التي يمكن استدعاؤها عليه. لا يوجد هنا أي <code>x</code> أو <code>y</code> بقيمة؛ إنها مجرد مواصفات.' },
      { t: 'h3', h: 'الكائن (Object) له قيمة وعنوان' },
      { t: 'p', h: 'عندما تكتب <code>Point a;</code> فأنت تطلب مساحة فعلية من الذاكرة بحجم النوع، وتصبح لها قيمة في كل لحظة، وعنوان يميزها. وهذا يحدث وقت التشغيل (أو وقت التحميل للكائنات العامة).' },
      { t: 'table', cap: 'خلاصة سريعة', head: ['السؤال', 'يخص النوع (class)', 'يخص الكائن (object)'], rows: [
        ['ما حجمه؟', '<code>sizeof(Point)</code>', '<code>sizeof(a)</code> (نفس القيمة)'],
        ['ما قيمة x؟', 'لا معنى للسؤال', '<code>a.x</code>'],
        ['هل له عنوان؟', 'لا', '<code>&amp;a</code>'],
        ['متى يُحسم؟', 'وقت الترجمة', 'وقت التشغيل'],
        ['كم نسخة منه؟', 'تعريف واحد', 'أي عدد']
      ]}
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'ما الذي يفعله المترجم وما الذي يفعله البرنامج؟' },
      { t: 'p', h: 'المترجم يفحص الأنواع: هل <code>Point</code> يملك عضوًا اسمه <code>z</code>؟ هل استدعاء <code>a.move()</code> مسموح؟ هل هذه الدالة <code>private</code>؟ كل هذا يُحسم <strong>قبل</strong> تشغيل البرنامج، ولذلك تكون أخطاء النوع أخطاء ترجمة. أما القيم (هل <code>a.x</code> يساوي 5؟) فلا يعرفها إلا البرنامج وقت التشغيل.' },
      { t: 'h3', h: 'sizeof: معلومة نوع' },
      { t: 'p', h: '<code>sizeof(Point)</code> و<code>sizeof(a)</code> يعطيان نفس الرقم لأن <code>sizeof</code> يسأل عن النوع، ولا يُقيِّم التعبير أصلًا (<span class="en">unevaluated operand</span>)، فلا يُنفَّذ ما بداخله.' },
      { t: 'h3', h: 'typeid و النوع الفعلي' },
      { t: 'p', h: 'العامل <code>typeid</code> (من <code>&lt;typeinfo&gt;</code>) يعيد معلومات عن النوع. إن كان الكائن من نوع يحوي دوالًا <code>virtual</code> (نوع متعدد الأشكال)، فالتعبير <code>typeid(r)</code> على مرجع <code>r</code> يعطي <strong>النوع الفعلي</strong> للكائن وقت التشغيل، لا نوع المرجع المكتوب في الكود. هذه بداية فهم الـ <span class="en">Polymorphism</span> الذي ندرسه في الوحدة السابعة.' },
      { t: 'callout', k: 'warn', title: 'لا تعتمد على اسم النوع المطبوع', h: 'الدالة <code>typeid(x).name()</code> تعيد نصًا يختلف بين المترجمات (في GCC يظهر <code>5Point</code> مثلًا). قارن بين <code>typeid</code>ين بالعامل <code>==</code>، ولا تطبع الأسماء في منطق البرنامج.' },
      { t: 'h3', h: 'معلومات الـ Class (static) مقابل معلومات الكائن' },
      { t: 'p', h: 'بعض المعلومات تخص «كل الطلاب» وليست لطالب بعينه: عدد الطلاب المنشأ، نسبة الضريبة، أكبر رقم تعريف مستخدم حتى الآن. وضع هذه المعلومات في عضو عادي يكررها في كل كائن ويعرضها لعدم الاتساق (تعديل نسخة دون الأخرى). الحل هو العضو <code>static</code>: نسخة <strong>واحدة</strong> تنتمي للنوع نفسه، وتوجد حتى لو لم يوجد أي كائن.' },
      { t: 'ul', items: [
        'نصرّح عنه داخل الـ class بـ <code>static</code>.',
        'في الغالب يُعرَّف خارج الـ class مرة واحدة: <code>int Student::count_ = 0;</code> (أو <code>inline static</code> / <code>static constexpr</code> منذ C++17).',
        'يُنادى عبر اسم الـ class: <code>Student::count()</code>.'
      ]},
      { t: 'callout', k: 'info', title: 'نظرة أولية فقط', h: 'سنشرح الأعضاء الساكنة بالتفصيل (التهيئة، الدوال الساكنة، المخاطر) في الوحدة الخامسة. هنا نستخدمها فقط لنوضح الفرق بين مستوى النوع ومستوى الكائن.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm2d-type-vs-value', title: 'النوع وقت الترجمة والكائنات وقت التشغيل', cap: 'تعريف واحد في الكود، وثلاثة كائنات بقيم وعناوين مستقلة في الذاكرة.' },
      { t: 'diagram', id: 'class-to-objects', title: 'مخطط واحد وعدة كائنات', cap: 'مراجعة سريعة: لكل كائن نسخته من البيانات.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'ما الذي يخص النوع وما الذي يخص الكائن؟', code: String.raw`#include <iostream>
#include <typeinfo>
using namespace std;

class Point {
public:
    int x = 0;
    int y = 0;
};

int main() {
    Point a, b;
    a.x = 5;

    cout << boolalpha;
    cout << (typeid(a) == typeid(b)) << endl;   // نفس النوع؟
    cout << (&a == &b) << endl;                 // نفس الكائن؟
    cout << sizeof(Point) << " " << sizeof(a) << endl;
}`,
        output: 'true\nfalse\n8 8',
        steps: ['<code>typeid(a) == typeid(b)</code> صحيح لأن النوع واحد: <code>Point</code>.', '<code>&amp;a == &amp;b</code> خطأ لأن لكل كائن عنوانه: الهوية تخص الكائن.', '<code>sizeof(Point)</code> و<code>sizeof(a)</code> يعطيان 8 (عضوان من <code>int</code> بحجم 4 على المنصات الشائعة) لأن الحجم صفة للنوع.'],
        why: 'تدريب على السؤال الصحيح: عند أي سؤال عن البرنامج اسأل نفسك هل هو عن النوع أم عن كائن بعينه.',
        notes: ['الرقم 8 يفترض أن <code>int</code> يساوي 4 بايت، وهو الحال في GCC وClang وMSVC على المنصات الشائعة.', 'استعملنا <code>boolalpha</code> لتظهر <code>true</code> و<code>false</code> بدل 1 و0.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'معلومة تخص النوع: عدّاد الكائنات', code: String.raw`#include <iostream>
#include <string>
#include <utility>
using namespace std;

class Student {
    static int count_;          // نسخة واحدة للنوع كله
    string name_;
public:
    explicit Student(string name) : name_(move(name)) { ++count_; }
    static int count() { return count_; }
    const string& name() const { return name_; }
};

int Student::count_ = 0;        // التعريف الوحيد

int main() {
    cout << Student::count() << endl;           // قبل أي كائن
    Student a("Ali"), b("Sara");
    cout << Student::count() << " " << a.name() << b.name() << endl;
}`,
        output: '0\n2 AliSara',
        steps: ['<code>count_</code> ساكن: لا يتبع <code>a</code> ولا <code>b</code>؛ بل يتبع النوع <code>Student</code>.', 'نقرأه قبل إنشاء أي كائن ونحصل على 0، وهذا مستحيل مع عضو عادي لأنه لا يوجد وقتها كائن.', 'كل constructor يزيد العداد، فيصبح 2 بعد كائنين.', '<code>name_</code> عضو عادي: لكل كائن اسمه.'],
        why: 'العدّاد معلومة عن «مجموعة الطلاب» لا عن طالب واحد، فمكانها الطبيعي على مستوى النوع.',
        notes: ['نسيان السطر <code>int Student::count_ = 0;</code> يسبب خطأ ربط (<code>undefined reference</code>) في C++ قبل 17 عند استخدام العضو.', 'هذا العدّاد لا ينقص عند الهدم في هذا المثال؛ تحسينه موضوع الوحدة الخامسة.'] },
      { t: 'code', level: 'ADVANCED', title: 'النوع الساكن مقابل النوع الفعلي', code: String.raw`#include <iostream>
#include <typeinfo>
using namespace std;

class Animal {
public:
    virtual ~Animal() = default;   // يجعل النوع polymorphic
};
class Dog : public Animal {};

int main() {
    Dog d;
    Animal& r = d;     // النوع الساكن لـ r هو Animal
    Animal  a;

    cout << boolalpha;
    cout << (typeid(r) == typeid(Dog)) << " "
         << (typeid(r) == typeid(Animal)) << " "
         << (typeid(a) == typeid(Animal)) << endl;
}`,
        output: 'true false true',
        steps: ['المرجع <code>r</code> مكتوب بنوع <code>Animal&amp;</code>، فهذا هو نوعه الساكن (الذي يراه المترجم).', 'الكائن الذي يشير إليه <code>r</code> هو في الحقيقة <code>Dog</code>، وهذا نوعه الفعلي.', 'لأن <code>Animal</code> يحوي دالة <code>virtual</code>، فـ <code>typeid(r)</code> يُقيَّم وقت التشغيل ويعطي <code>Dog</code>.', 'لو كان <code>Animal</code> بلا دوال virtual لأعطى <code>typeid(r)</code> نوع <code>Animal</code> دائمًا.'],
        why: 'ما تكتبه في الكود (نوع المتغير) قد يختلف عن ما يوجد فعليًا في الذاكرة. هذا الفرق هو أساس الـ polymorphism.',
        notes: ['استخدام <code>typeid</code> للتفرقة بين الأنواع في برامج حقيقية علامة تصميم ضعيف غالبًا؛ الأفضل استدعاء دوال virtual. استعملناه هنا للتوضيح فقط.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'كتالوج: قيمة للنوع وقيمة لكل كائن', code: String.raw`#include <iostream>
#include <string>
#include <utility>
using namespace std;

class Product {
    string name_;
    double price_;
public:
    static constexpr double kTax = 0.14;     // تخص المتجر كله

    Product(string name, double price) : name_(move(name)), price_(price) {}

    double priceWithTax() const { return price_ * (1 + kTax); }
    const string& name() const { return name_; }
};

int main() {
    Product a("Pen", 100), b("Bag", 200);
    cout << a.name() << ": " << a.priceWithTax() << "\n";
    cout << b.name() << ": " << b.priceWithTax() << "\n";
    cout << "tax = " << Product::kTax << endl;
}`,
        output: 'Pen: 114\nBag: 228\ntax = 0.14',
        steps: ['<code>price_</code> و<code>name_</code> لكل منتج، بينما <code>kTax</code> واحدة لكل المنتجات.', '<code>static constexpr</code> ثابت وقت الترجمة؛ لا يشغل مساحة داخل كل كائن.', 'لو تغيرت الضريبة نعدل رقمًا واحدًا فتتأثر كل الحسابات.'],
        why: 'وضع الضريبة داخل كل كائن كان سيكرر الرقم ويسمح باختلاف المنتجات عن بعضها بالخطأ.',
        notes: ['<code>static constexpr</code> للأنواع الأساسية يعمل داخل الـ class مباشرة في C++17 بلا تعريف خارجي.', 'ناتج 100 × 1.14 يظهر 114 لأن <code>cout</code> يقرّب إلى 6 أرقام معنوية افتراضيًا.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'مقارنة دقيقة: Class مقابل Object', head: ['الجانب', 'Class (النوع)', 'Object (الكائن)'], rows: [
        ['طبيعته', 'وصف يفهمه المترجم', 'كيان في الذاكرة'],
        ['وقت الوجود', 'وقت الترجمة', 'وقت التشغيل'],
        ['الذاكرة', 'لا يحجز مساحة للبيانات بذاته', 'يحجز <code>sizeof</code> بايتًا'],
        ['القيم', 'لا يملك قيمًا (إلا الأعضاء <code>static</code>)', 'له قيم أعضائه'],
        ['الهوية', 'لا عنوان له', 'عنوان فريد'],
        ['كيف نفحصه؟', '<code>sizeof(T)</code>، <code>typeid(T)</code>، <code>decltype</code>', '<code>&amp;obj</code>، <code>obj.member</code>'],
        ['أخطاؤه', 'أخطاء ترجمة', 'أخطاء تشغيل (قيم خاطئة، تلف ذاكرة)'],
        ['معلومات تخصه', '<code>static</code> members', 'الأعضاء العادية']
      ]},
      { t: 'table', cap: 'العضو العادي مقابل العضو الساكن', head: ['', 'عضو عادي', '<code>static</code>'], rows: [
        ['كم نسخة؟', 'نسخة لكل كائن', 'نسخة واحدة للنوع'],
        ['يوجد بدون كائن؟', 'لا', 'نعم'],
        ['يُستدعى عبر', '<code>obj.member</code>', '<code>Type::member</code>'],
        ['يشغل مساحة داخل الكائن؟', 'نعم', 'لا'],
        ['مثال مناسب', 'اسم الطالب', 'عدد الطلاب']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'user', t: 'معرّفات المستخدمين', h: 'عضو static يحتفظ بآخر رقم معرّف ممنوح، وعضو عادي <code>id_</code> يحمل رقم كل مستخدم.' },
        { ic: 'cart', t: 'إعدادات المتجر', h: 'نسبة الضريبة والعملة على مستوى النوع، وسعر كل منتج على مستوى الكائن.' },
        { ic: 'shapes', t: 'الأشكال الهندسية', h: 'مرجع من نوع Shape يشير فعليًا إلى Circle: النوع الساكن مختلف عن الفعلي.' },
        { ic: 'cpu', t: 'التشخيص والـ logging', h: 'تسجيل اسم النوع الفعلي للكائن (باستخدام أدوات المترجم) عند تتبّع الأخطاء.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Point { public: int x = 0; };

int main() {
    Point.x = 5;          // خطأ: Point نوع وليس كائنًا
    cout << Point.x;
}`, why: 'الاسم <code>Point</code> هو النوع، ولا قيمة له. القيم لا توجد إلا في الكائنات.', right: String.raw`class Point { public: int x = 0; };

int main() {
    Point p;
    p.x = 5;              // ✓ عبر كائن
    cout << p.x;
}`, avoid: 'قبل كتابة <code>.</code> اسأل: هل الاسم الذي على يسارها كائن؟' },
      { t: 'fix', wrong: String.raw`class Counter {
public:
    int total = 0;                 // عادي: لكل كائن نسخته
    Counter() { ++total; }
};

int main() {
    Counter a, b, c;
    cout << c.total;               // يطبع 1 وليس 3
}`, why: 'المعلومة «كم كائنًا أنشأنا» تخص كل الكائنات معًا، لكنها وُضعت في عضو عادي فصار لكل كائن عدّاده الخاص.', right: String.raw`class Counter {
    static int total_;
public:
    Counter() { ++total_; }
    static int total() { return total_; }
};
int Counter::total_ = 0;

int main() {
    Counter a, b, c;
    cout << Counter::total();      // 3
}`, avoid: 'إن كانت المعلومة تخص «المجموعة كلها» فهي static، وإن كانت تخص كائنًا بعينه فهي عضو عادي.' },
      { t: 'fix', wrong: String.raw`class A { public: int v; };

int main() {
    A a;
    cout << sizeof(a.v) << " " << sizeof(A::v);   // سطر أول سليم وثانٍ يحتاج انتباه
    int n = sizeof(a.foo());                       // لا تعتمد على أن الدالة تُنفَّذ
}`, why: 'التعبير داخل <code>sizeof</code> لا يُنفَّذ أصلًا. وضع استدعاء له أثر جانبي داخله خطأ شائع لأنه لن يحدث.', right: String.raw`class A { public: int v; };

int main() {
    A a;
    int n = sizeof(a.v);     // حجم النوع فقط
    a.v = 3;                 // التعديل يتم خارج sizeof
}`, avoid: 'لا تضع داخل <code>sizeof</code> تعبيرًا تحتاج تنفيذه.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'اسأل دائمًا: هل هذه المعلومة تخص النوع (<code>static</code>) أم الكائن (عضو عادي)؟',
        'استعمل <code>static constexpr</code> للثوابت التي لا تتغير بدل تكرارها في كل كائن.',
        'قارن <code>typeid</code> بالعامل <code>==</code> ولا تعتمد على <code>.name()</code>.',
        'تجنب <code>typeid</code> لاتخاذ قرارات التصميم؛ فضّل دوال <code>virtual</code>.',
        'لا تضع تعبيرات ذات آثار جانبية داخل <code>sizeof</code> أو <code>decltype</code>.',
        'عند تمرير الكائنات عبر مراجع لنوع أساسي تذكر أن النوع الساكن قد يختلف عن الفعلي.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'الـ <span class="en">class</span> يعيش وقت الترجمة ويصف الأعضاء والحجم، بلا قيم ولا عنوان.',
        'الـ <span class="en">object</span> يعيش وقت التشغيل بقيمه وعنوانه.',
        '<code>sizeof</code> معلومة نوع ولا تُنفِّذ ما بداخلها.',
        'النوع الساكن (المكتوب) قد يختلف عن النوع الفعلي عند وجود دوال virtual، و<code>typeid</code> يكشف الفعلي.',
        'العضو <code>static</code> نسخة واحدة تتبع النوع وتوجد دون كائن.',
        'المعلومة التي تخص المجموعة كلها تُوضَع في static، والتي تخص كائنًا فتوضع في عضو عادي.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>class Ticket</code> بعضو عادي <code>seat</code> وعضو static <code>sold</code> يزداد عند إنشاء كل تذكرة. اطبع <code>Ticket::sold</code> بعد إنشاء ثلاث تذاكر.',
      hint: 'عرّف <code>int Ticket::sold = 0;</code> خارج الـ class، وزد العدّاد في الـ constructor.',
      solution: { h: 'العدّاد واحد للنوع، فيعطي 3 بعد ثلاث تذاكر.', code: String.raw`#include <iostream>
using namespace std;

class Ticket {
public:
    static int sold;
    int seat;
    explicit Ticket(int s) : seat(s) { ++sold; }
};
int Ticket::sold = 0;

int main() {
    Ticket a(1), b(2), c(3);
    cout << Ticket::sold << endl;   // 3
}` } },
    { type: 'thinking', level: 'متوسط', q: 'حدد لكل معلومة هل تُوضع كعضو عادي أم <code>static</code> في نظام جامعة: (أ) اسم الطالب (ب) عدد الطلاب المسجلين (ج) الحد الأقصى للمعدل 4.0 (د) معدل الطالب.',
      hint: 'اسأل: هل تتغير من طالب لآخر؟ هل توجد لو لم يوجد أي طالب؟',
      solution: { h: '(أ) عادي (ب) <code>static</code> (ج) <code>static constexpr</code> (د) عادي. المعلومات التي تتغير من كائن لآخر عادية، والمشتركة بين الجميع أو الثابتة ساكنة.' } },
    { type: 'analysis', level: 'متقدم', q: 'ما الذي سيُطبع ولماذا؟',
      code: String.raw`struct Base { virtual ~Base() = default; };
struct Derived : Base {};

int main() {
    Derived d;
    Base* p = &d;
    cout << boolalpha << (typeid(*p) == typeid(Derived)) << " "
         << (typeid(p) == typeid(Base*));
}`,
      hint: 'الأول يطبّق typeid على الكائن المشار إليه، والثاني على المؤشر نفسه.',
      solution: { h: 'يطبع <code>true true</code>. التعبير <code>*p</code> كائن من نوع متعدد الأشكال فيُعطي النوع الفعلي <code>Derived</code>. أما <code>p</code> فهو مؤشر، ونوعه الساكن <code>Base*</code> دائمًا، فالمقارنة الثانية صحيحة أيضًا.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'أي مما يلي معلومة تخص <strong>النوع</strong> وليس كائنًا بعينه؟', options: ['قيمة <code>p.x</code>', 'عنوان الكائن <code>p</code>', '<code>sizeof(Point)</code>', 'الحالة الحالية لـ <code>p</code>'], answer: 2,
      explain: 'الحجم يُحسب من تعريف النوع وقت الترجمة، ويتساوى عند كل كائنات النوع.',
      wrong: { 0: 'القيم تخص الكائن.', 1: 'العنوان هوية الكائن.', 3: 'الحالة قيم الكائن وقت التشغيل.' } },
    { type: 'mcq', q: 'متى يوجد عضو <code>static</code> في الذاكرة؟', options: ['فقط بعد إنشاء أول كائن', 'نسخة لكل كائن', 'نسخة واحدة للنوع حتى بلا كائنات', 'وقت تنفيذ الدالة التي تستخدمه فقط'], answer: 2,
      explain: 'العضو الساكن يتبع النوع لا الكائن، فيوجد حتى قبل إنشاء أي كائن.',
      wrong: { 0: 'لا يتوقف وجوده على الكائنات.', 1: 'هذا وصف للأعضاء العادية.', 3: 'مدته مدة البرنامج.' } },
    { type: 'tf', q: '<code>sizeof(a)</code> و<code>sizeof(A)</code> يعطيان نفس القيمة لكائن <code>a</code> من النوع <code>A</code>.', answer: true,
      explain: 'كلاهما يسأل عن حجم النوع وتتحدد القيمة وقت الترجمة.' },
    { type: 'tf', q: 'التعبير الموضوع داخل <code>sizeof(...)</code> يُنفَّذ وقت التشغيل ويمكن أن تظهر آثاره الجانبية.', answer: false,
      explain: 'المعامل داخل <code>sizeof</code> لا يُقيَّم؛ يستخرج المترجم نوعه فقط.' },
    { type: 'predict', q: 'ما ناتج البرنامج التالي؟', code: String.raw`class C {
public:
    static int n;
    int v;
    C() { ++n; v = n; }
};
int C::n = 0;

int main() {
    C a, b, c;
    cout << a.v << b.v << c.v << " " << C::n;
}`, options: ['123 3', '111 3', '123 1', '333 3'], answer: 0,
      explain: 'العضو n واحد: يصبح 1 ثم 2 ثم 3. كل كائن ينسخ قيمة n لحظة إنشائه في v الخاص به.',
      wrong: { 1: 'هذا لو كان n عضوًا عاديًا لكل كائن.', 2: 'قيمة n النهائية 3 وليست 1.', 3: 'قيمة v تُنسَخ لحظة الإنشاء ولا تتغير بعدها.' } },
    { type: 'error', q: 'لماذا لا يُترجم هذا الكود؟', code: String.raw`class User {
public:
    string name;
};

int main() {
    User.name = "Omar";
}`, options: ['لأن name يجب أن تكون static', 'لأن User نوع وليس كائنًا، فلا يمكن تعيين قيمة له', 'لأن string غير مُضمَّنة', 'لا يوجد خطأ'], answer: 1,
      explain: 'القيم تُعيَّن على كائنات. الصحيح: <code>User u; u.name = "Omar";</code>.',
      wrong: { 0: 'لا حاجة لـ static هنا؛ هذا سيغير المعنى.', 2: 'المشكلة ليست في التضمين.', 3: 'يوجد خطأ ترجمة.' } },
    { type: 'complete', q: 'أكمل لقراءة عضو ساكن اسمه <code>count()</code> من الـ class <code>Student</code> دون كائن:', code: String.raw`int n = Student____count();`, accepted: ['::'], explain: 'نستخدم عامل النطاق <code>::</code> مع اسم الـ class: <code>Student::count()</code>.' },
    { type: 'analysis', q: 'ما سبب ظهور <code>true</code> فقط للمقارنة الأولى في هذا الكود؟', code: String.raw`struct Animal { virtual ~Animal() = default; };
struct Dog : Animal {};

Dog d;
Animal& r = d;
cout << boolalpha << (typeid(r) == typeid(Dog)) << " "
     << (typeid(r) == typeid(Animal));`,
      options: ['لأن r تشير فعليًا إلى Dog وتُقيَّم typeid وقت التشغيل لأن Animal متعدد الأشكال', 'لأن الترتيب هو ما يحدد النتيجة', 'لأن typeid يرجع دائمًا النوع المكتوب في الكود', 'لأن Dog وAnimal نفس النوع'], answer: 0,
      explain: 'عند وجود دالة virtual يعطي typeid النوع الفعلي للكائن (Dog) لا نوع المرجع الساكن (Animal).',
      wrong: { 1: 'الترتيب لا أثر له.', 2: 'هذا يحدث فقط للأنواع غير المتعددة الأشكال.', 3: 'نوعان مختلفان.' } },
    { type: 'thinking', q: 'تريد تخزين «نسبة الخصم الحالية لكل المنتجات» في نظام متجر. ما الأنسب؟', options: ['عضو عادي <code>discount_</code> في Product', 'عضو <code>static</code> في Product', 'متغير محلي في كل دالة', 'عضو عادي لكن تعدّله في كل كائن يدويًا'], answer: 1,
      explain: 'القيمة واحدة لكل المنتجات، فالعضو الساكن يمنع التكرار وعدم الاتساق.',
      wrong: { 0: 'سيُكرَّر في كل كائن وقد تختلف النسخ.', 2: 'لن تُحفظ بين الاستدعاءات.', 3: 'ينسى المبرمج كائنًا فيحدث تضارب.' } }
  ]
};
