/* Module 02 — Lesson 01: Introduction to Classes */
window.LESSONS['m2-l1'] = {
  ar: 'مقدمة في الـ Classes',
  meta: { min: 30, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'بدأنا الوحدة الثانية، ومن هنا نكتب <span class="en">classes</span> حقيقية. في C++ الـ <span class="en">class</span> هو <strong>نوع بيانات جديد</strong> تعرّفه أنت (<span class="en">user-defined type</span>)، ويصبح مواطنًا من الدرجة الأولى مثل <code>int</code> و<code>string</code>: تنشئ منه متغيرات وتمرره للدوال وتخزنه في مصفوفات.' },
      { t: 'p', h: 'سنتعلم في هذا الدرس بنية الـ class، وكيف ننشئ منه كائنات، وكيف يظهر في الذاكرة، وكيف نقرأ رسمه بلغة <span class="en">UML</span>.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'كتابة <span class="en">class</span> يحتوي بيانات ودوال وإنشاء كائنات منه.',
        'التمييز بين تعريف الـ class (النوع) والكائن (المتغير).',
        'فهم أن لكل كائن نسخته من البيانات بينما الدوال مشتركة.',
        'قراءة مخطط <span class="en">UML Class Diagram</span> بسيط وكتابته.',
        'حساب حجم الكائن تقريبيًا وفهم فكرة الـ padding.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'بنية الـ class' },
      { t: 'code', title: 'الهيكل العام', code: String.raw`class ClassName {
public:                    // محدد وصول
    int  dataMember;       // بيانات
    void memberFunction(); // دوال
};                         // الفاصلة المنقوطة إلزامية`,
        steps: ['الكلمة <code>class</code> ثم اسم النوع.', 'الأعضاء داخل الأقواس: بيانات (<span class="en">data members</span>) ودوال (<span class="en">member functions</span>).', 'محددات الوصول تتحكم في من يرى الأعضاء (سنفصلها لاحقًا).', 'ينتهي التعريف بـ <code>;</code>.'] },
      { t: 'h3', h: 'التعريف والإنشاء' },
      { t: 'ul', items: [
        '<strong>التعريف (Declaration/Definition):</strong> يصف النوع ولا يحجز ذاكرة للبيانات.',
        '<strong>الإنشاء (Instantiation):</strong> <code>ClassName obj;</code> يحجز مساحة ويصنع كائنًا.'
      ]},
      { t: 'callout', k: 'key', title: 'تذكّر', h: 'الـ class مثل <code>int</code> (نوع)، والـ object مثل <code>x</code> في <code>int x;</code> (متغير من هذا النوع).' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'نسخ البيانات مقابل مشاركة الدوال' },
      { t: 'p', h: 'كل كائن يملك <strong>نسخته الخاصة</strong> من البيانات. أما الدوال فتوجد <strong>نسخة واحدة</strong> من كودها في الذاكرة، ويعرف المترجم على أي كائن تعمل الدالة عبر مؤشر مخفي اسمه <code>this</code> يُمرَّر تلقائيًا (سنشرحه في درس لاحق).' },
      { t: 'h3', h: 'حجم الكائن' },
      { t: 'p', h: 'حجم الكائن يساوي تقريبًا مجموع أحجام بياناته، وقد يزيد بسبب <strong>الـ padding</strong> (فراغات يضيفها المترجم لمحاذاة الحقول على حدود الذاكرة). ترتيب الحقول قد يغير الحجم، وتفاصيل ذلك تعتمد على المترجم والمنصة.' },
      { t: 'p', h: 'الدوال لا تزيد حجم الكائن في الحالة العادية. لكن إذا كان في الـ class دوال <code>virtual</code> فيضاف مؤشر خفي (سنفهمه في وحدة الـ Polymorphism).' },
      { t: 'h3', h: 'UML Class Diagram' },
      { t: 'p', h: 'هي طريقة قياسية لرسم الـ class في ثلاثة أقسام: الاسم، ثم الخصائص، ثم الدوال، مع رموز الوصول <code>+</code> و<code>-</code> و<code>#</code>. تستخدم في التصميم قبل كتابة الكود، وسنستعملها طوال الكورس.' },
      { t: 'callout', k: 'warn', title: 'تنبيه', h: 'قيمة <code>sizeof</code> لا تضمن رقمًا محددًا بين المنصات. لا تبني منطقًا يعتمد على حجم كائن معين دون سبب قوي.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'class-to-objects', title: 'Class واحد وعدة Objects', cap: 'المخطط (Class) يحدد البنية، وكل Object له قيم مستقلة.' },
      { t: 'diagram', id: 'object-memory', title: 'أين تعيش البيانات والدوال؟', cap: 'بيانات كل كائن في مساحته الخاصة، ودوال الـ class محفوظة مرة واحدة ومشتركة.' },
      { t: 'diagram', id: 'uml-notation', title: 'قراءة صندوق UML', cap: 'ثلاثة أقسام + رموز الوصول.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'أول Class: Student', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Student {
public:
    string name;
    int    id;
    double gpa;

    void print() {
        cout << id << " - " << name << " (GPA " << gpa << ")" << endl;
    }
};

int main() {
    Student s1;
    s1.name = "Sara";
    s1.id   = 101;
    s1.gpa  = 3.8;
    s1.print();
}`,
        output: '101 - Sara (GPA 3.8)',
        steps: ['عرّفنا نوع <code>Student</code> ببيانات ثلاث ودالة طباعة.', '<code>Student s1;</code> ينشئ كائنًا بقيم غير مهيّأة للأنواع الأساسية.', 'نعيّن القيم عبر العامل <code>.</code> ثم نستدعي <code>print()</code>.'],
        why: 'وضعنا الدالة بجوار البيانات التي تطبعها، فلا نحتاج تمرير <code>s1</code> كمعامل.',
        notes: ['أعضاء من نوع <code>int</code> و<code>double</code> داخل كائن محلي تبدأ بقيمة عشوائية ما لم تُهيَّأ، فاحرص على تعيينها (سنحل ذلك بالـ constructors).'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'مصفوفة كائنات', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Product {
public:
    string name;
    double price = 0;
    int    stock = 0;

    double stockValue() { return price * stock; }
};

int main() {
    vector<Product> items(3);
    items[0].name = "Pen";   items[0].price = 5;   items[0].stock = 100;
    items[1].name = "Book";  items[1].price = 80;  items[1].stock = 20;
    items[2].name = "Bag";   items[2].price = 300; items[2].stock = 4;

    double total = 0;
    for (auto& p : items) {
        cout << p.name << ": " << p.stockValue() << endl;
        total += p.stockValue();
    }
    cout << "Total = " << total << endl;
}`,
        output: 'Pen: 500\nBook: 1600\nBag: 1200\nTotal = 3300',
        steps: ['<code>vector&lt;Product&gt;</code> يخزن كائنات من نوعنا المخصص تمامًا كالأنواع الأساسية.', 'القيم الافتراضية داخل الـ class (<code>= 0</code>) تضمن تهيئة الأعضاء لكل العناصر.', 'حلقة <code>for (auto&amp; p : items)</code> تمر على الكائنات بالمرجع دون نسخ.'],
        why: 'استخدمنا مراجع <code>auto&amp;</code> لأن نسخ كائن في كل دورة تكلفة غير لازمة.' },
      { t: 'code', level: 'ADVANCED', title: 'حجم الكائن والـ padding', code: String.raw`#include <iostream>
using namespace std;

class A { public: char c; int i; char d; };   // ترتيب غير موفّر للمساحة
class B { public: int i; char c; char d; };   // نفس الحقول بترتيب مختلف
class Empty {};

int main() {
    cout << "sizeof(A)     = " << sizeof(A) << endl;
    cout << "sizeof(B)     = " << sizeof(B) << endl;
    cout << "sizeof(Empty) = " << sizeof(Empty) << endl;
}`,
        output: 'sizeof(A)     = 12\nsizeof(B)     = 8\nsizeof(Empty) = 1',
        steps: ['في أغلب المنصات الشائعة (int = 4 بايت) يضيف المترجم padding بعد <code>char</code> ليحاذي <code>int</code>.', 'الترتيب (char, int, char) يعطي 12 بايت، بينما (int, char, char) يعطي 8.', 'الـ class الفارغ حجمه 1 بايت على الأقل حتى يكون لكل كائن عنوان فريد.'],
        why: 'لتفهم أن الحجم قد يتجاوز مجموع الحقول، وأن ترتيب الأعضاء له أثر عند وجود آلاف الكائنات.',
        notes: ['الأرقام المذكورة نموذجية على منصات 32/64 بت الشائعة، وليست مضمونة من اللغة.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'Class لحساب بنكي مع دوال متعددة', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class BankAccount {
public:
    string owner;
    double balance = 0;

    void deposit(double amount) {
        if (amount > 0) balance += amount;
    }
    bool withdraw(double amount) {
        if (amount <= 0 || amount > balance) return false;
        balance -= amount;
        return true;
    }
    void show() const {
        cout << owner << ": " << balance << endl;
    }
};

int main() {
    BankAccount a;
    a.owner = "Omar";
    a.deposit(1000);
    a.withdraw(250);
    a.show();
}`,
        output: 'Omar: 750',
        steps: ['الدوال تتحقق من صحة المبالغ قبل تعديل الرصيد.', '<code>show()</code> معلّمة <code>const</code> لأنها لا تغيّر الكائن.', 'ما زال <code>balance</code> public هنا؛ سنصلح ذلك بمحددات الوصول في الدروس التالية.'],
        why: 'مثال مقارب لما سنبنيه في المشروع: الدوال تحمل القواعد، لكن الحماية الكاملة تحتاج private.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'Class مقابل متغير عادي', head: ['', 'int', 'Student'], rows: [
        ['النوع', 'أساسي (built-in)', 'مخصص (user-defined)'],
        ['الإنشاء', '<code>int x;</code>', '<code>Student s;</code>'],
        ['القيم', 'قيمة واحدة', 'عدة قيم + دوال'],
        ['المرور للدوال', 'by value أو reference', 'بنفس الطريقة (والأفضل <code>const&amp;</code> للكائنات الكبيرة)']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'school', t: 'نظام طلاب', h: 'Student بحقول الاسم والرقم والمعدل، ودوال للطباعة وتحديث المعدل.' },
        { ic: 'cart', t: 'مخزن', h: 'Product بسعر ومخزون ودالة لقيمة المخزون، ثم vector منها.' },
        { ic: 'bank', t: 'بنك', h: 'BankAccount بدوال الإيداع والسحب والقواعد في مكان واحد.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Point {
public:
    int x, y;
}                       // نسيان ;

int main() { Point p; p.x = 1; }`, why: 'ينتهي تعريف الـ class بفاصلة منقوطة، وإلا يعتبر المترجم أن ما بعده جزء من التعريف ويصدر خطأ مربكًا.', right: String.raw`class Point {
public:
    int x, y;
};

int main() { Point p; p.x = 1; }`, avoid: 'اعتد كتابة <code>};</code> فور فتح الـ class.' },
      { t: 'fix', wrong: String.raw`class Counter {
public:
    int n;
};
int main() {
    Counter c;
    cout << c.n;       // يطبع قيمة عشوائية`, why: 'العضو <code>n</code> لم يُهيَّأ. قراءة متغير غير مهيّأ سلوك غير معرّف (undefined behavior).', right: String.raw`class Counter {
public:
    int n = 0;         // تهيئة افتراضية
};
int main() {
    Counter c;
    cout << c.n;       // 0
}`, avoid: 'هيّئ كل أعضاء البيانات: بقيمة افتراضية داخل الـ class أو بواسطة constructor.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'أسماء الـ classes بصيغة <code>PascalCase</code> مثل <code>BankAccount</code>.',
        'هيّئ كل الأعضاء ولا تترك قيمًا عشوائية.',
        'ضع الدوال التي لا تغير الكائن <code>const</code>.',
        'مرّر الكائنات الكبيرة إلى الدوال بـ <code>const&amp;</code> بدل النسخ.',
        'اجعل الـ class مسؤولًا عن فكرة واحدة واضحة.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'الـ class نوع جديد، والـ object متغير منه.',
        'لكل كائن نسخته من البيانات، والدوال مشتركة.',
        'الحجم قد يتجاوز مجموع الحقول بسبب الـ padding.',
        'تعريف الـ class ينتهي بـ <code>;</code> وتهيئة الأعضاء ضرورية.',
        'UML يلخص الـ class في ثلاثة أقسام.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>class Rectangle</code> بعرض وارتفاع (<code>double</code>) ودالتين <code>area()</code> و<code>perimeter()</code>. أنشئ مستطيلًا 4×6 وأطبع المساحة والمحيط.',
      hint: 'المساحة = w*h، المحيط = 2*(w+h).',
      solution: { h: 'سنحمي الأبعاد لاحقًا بالـ private والـ constructors.', code: String.raw`#include <iostream>
using namespace std;

class Rectangle {
public:
    double w = 0, h = 0;
    double area()      { return w * h; }
    double perimeter() { return 2 * (w + h); }
};

int main() {
    Rectangle r;
    r.w = 4; r.h = 6;
    cout << r.area() << " " << r.perimeter() << endl;   // 24 20
}` } },
    { type: 'practical', level: 'متوسط', q: 'اكتب <code>class Employee</code> (name, salary) ثم أنشئ <code>vector</code> من 3 موظفين واحسب مجموع الرواتب.',
      hint: 'استخدم range-for بالمرجع.',
      solution: { h: 'نفس فكرة مصفوفة المنتجات.', code: String.raw`class Employee { public: string name; double salary = 0; };
vector<Employee> v(3);
v[0].salary = 3000; v[1].salary = 4500; v[2].salary = 5200;
double total = 0;
for (const auto& e : v) total += e.salary;   // 12700` } },
    { type: 'analysis', level: 'متقدم', q: 'لماذا يختلف <code>sizeof</code> للكلاسين A وB في الأمثلة رغم تطابق الحقول؟',
      hint: 'فكّر في محاذاة الحقول على حدود الذاكرة.',
      solution: { h: 'لأن المترجم يضيف padding حتى يبدأ كل حقل عند عنوان مضاعف لمحاذاته. وضع <code>char</code> قبل <code>int</code> ثم <code>char</code> بعده يستهلك فراغات أكثر من وضع <code>int</code> أولًا ثم حرفين متجاورين.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ماذا يحدث عند كتابة <code>Student s1;</code>؟', options: ['يُعرَّف class جديد', 'يُنشأ كائن من النوع Student', 'تُنفَّذ كل دوال الـ class', 'يُحذف الـ class'], answer: 1,
      explain: 'هذا إنشاء (instantiation): كائن اسمه s1 من النوع Student.', wrong: { 0: 'التعريف يكون بكلمة class وأقواسها.', 2: 'لا تُنفَّذ الدوال إلا باستدعائها.', 3: 'لا حذف.' } },
    { type: 'mcq', q: 'أين توجد دوال الـ class في الذاكرة؟', options: ['نسخة داخل كل كائن', 'نسخة واحدة مشتركة بين كل الكائنات', 'في ملف خارجي', 'لا توجد'], answer: 1,
      explain: 'كود الدالة مخزن مرة واحدة، ويُمرَّر لها مؤشر this لتعرف على أي كائن تعمل.', wrong: { 0: 'هذا مكلف ولا يحدث.', 2: 'هي جزء من البرنامج التنفيذي.', 3: 'موجودة بالطبع.' } },
    { type: 'tf', q: 'تعريف الـ class في C++ يجب أن ينتهي بفاصلة منقوطة.', answer: true, explain: 'بعد القوس المغلق يلزم <code>;</code>.' },
    { type: 'tf', q: 'حجم الكائن دائمًا يساوي مجموع أحجام أعضاء بياناته بالضبط.', answer: false, explain: 'قد يضيف المترجم padding لمحاذاة الحقول.' },
    { type: 'predict', q: 'ما ناتج هذا الكود؟', code: String.raw`class Box {
public:
    int n = 1;
    void inc() { n *= 2; }
};
int main() {
    Box a, b;
    a.inc(); a.inc(); a.inc();
    b.inc();
    cout << a.n << " " << b.n;
}`, options: ['8 2', '6 2', '8 8', '2 8'], answer: 0,
      explain: 'a: 1→2→4→8، وb: 1→2.', wrong: { 1: 'الضرب مضاعفة وليس جمعًا.', 2: 'لا يتأثر b بتعديلات a.', 3: 'عكس.' } },
    { type: 'error', q: 'ما الخطأ هنا؟', code: String.raw`class Item {
public:
    int qty;
}
int main() { Item i; }`, options: ['نسيان الفاصلة المنقوطة بعد }', 'qty يجب أن تكون double', 'Item كلمة محجوزة', 'لا يوجد خطأ'], answer: 0,
      explain: 'ينتهي التعريف بـ <code>};</code>.', wrong: { 1: 'النوع مناسب.', 2: 'ليست كلمة محجوزة.', 3: 'يوجد خطأ.' } },
    { type: 'complete', q: 'أكمل لإنشاء كائن <code>p</code> من الـ class <code>Product</code>:', code: String.raw`____ p;`, accepted: ['Product'], explain: 'نكتب اسم الـ class ثم اسم المتغير: <code>Product p;</code>.' },
    { type: 'analysis', q: 'ما الذي يضمنه <code>int n = 0;</code> داخل الـ class في الكود التالي؟', code: String.raw`class Counter {
public:
    int n = 0;
};`, options: ['أن كل كائن يبدأ بقيمة n = 0', 'أن n ثابتة لا تتغير', 'أن n مشتركة بين الكائنات', 'لا شيء'], answer: 0,
      explain: 'هذه تهيئة افتراضية للعضو (default member initializer) تنطبق على كل كائن جديد.', wrong: { 1: 'ليست const.', 2: 'المشاركة تحتاج static.', 3: 'تحدث تهيئة فعلية.' } },
    { type: 'thinking', q: 'تمرّر كائنًا كبيرًا لدالة لا تعدّله. أي توقيع أنسب؟', options: ['void f(Big b)', 'void f(const Big& b)', 'void f(Big& b)', 'void f(Big* b) بلا const'], answer: 1,
      explain: 'المرجع الثابت يتجنب النسخ ويمنع التعديل.', wrong: { 0: 'ينسخ الكائن كاملًا.', 2: 'يسمح بالتعديل دون حاجة.', 3: 'يسمح بالتعديل ويحتمل null.' } }
  ]
};
