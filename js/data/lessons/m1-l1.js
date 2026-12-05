/* Module 01 — Lesson 01: Introduction to OOP */
window.LESSONS['m1-l1'] = {
  ar: 'مقدمة في البرمجة كائنية التوجه',
  meta: { min: 25, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'تخيّل أنك تبني برنامجًا لإدارة بنك صغير. في البداية يكفيك متغيران: اسم العميل ورصيده، ودالتان: <code>deposit</code> و<code>withdraw</code>. بعد شهر تريد 500 عميل، ثم أنواعًا مختلفة من الحسابات، ثم فريقًا من خمسة مبرمجين يعدّلون الكود نفسه. هنا يبدأ الألم: بيانات متناثرة، ودوال تعدّلها من كل اتجاه، وتغيير صغير في مكان يكسر شيئًا في مكان آخر.' },
      { t: 'p', h: '<span class="en">Object-Oriented Programming (OOP)</span> وُجدت لحل هذه المشكلة تحديدًا. فكرتها بسيطة: بدل أن ننظر إلى البرنامج كقائمة خطوات، ننظر إليه كمجموعة <strong>كائنات (Objects)</strong> تتعاون مع بعضها، وكل كائن يملك بياناته ويعرف كيف يتصرف فيها.' },
      { t: 'callout', k: 'key', title: 'الفكرة المحورية', h: 'في OOP نربط <strong>البيانات</strong> بالدوال التي تعمل عليها داخل وحدة واحدة اسمها <span class="en">Object</span>، ونتحكم في من يستطيع الوصول إلى هذه البيانات.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'p', h: 'بعد هذا الدرس ستكون قادرًا على:' },
      { t: 'ul', items: [
        'شرح ما هي <span class="en">OOP</span> ولماذا ظهرت بكلماتك الخاصة.',
        'التمييز بين <span class="en">Class</span> و<span class="en">Object</span> بمثال واقعي.',
        'تسمية الركائز الأربع لـ <span class="en">OOP</span> وإعطاء فكرة مختصرة عن كل واحدة.',
        'معرفة موقع <span class="en">OOP</span> بين النماذج البرمجية (<span class="en">Paradigms</span>) الأخرى.',
        'كتابة أول <span class="en">class</span> بسيط في <span class="en">C++</span> وقراءته.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'ما هو Object؟' },
      { t: 'def', term: 'Object', h: 'كيان في البرنامج له <strong>حالة (state)</strong> تُخزَّن في بيانات، و<strong>سلوك (behavior)</strong> يُنفَّذ بدوال. مثال: حساب بنكي رصيده 1000 ويستطيع الإيداع والسحب.' },
      { t: 'h3', h: 'ما هو Class؟' },
      { t: 'def', term: 'Class', h: 'وصف (مخطط) يحدد ما هي البيانات وما هي الدوال التي سيمتلكها أي <span class="en">Object</span> من هذا النوع. الـ <span class="en">Class</span> لا يمثل حسابًا بعينه؛ بل يمثل «فكرة الحساب البنكي».' },
      { t: 'p', h: 'العلاقة بينهما كعلاقة <strong>مخطط البناء</strong> بـ <strong>المنازل المبنية منه</strong>: مخطط واحد، وكثير من المنازل، ولكل منزل لون ومحتويات خاصة به.' },
      { t: 'h3', h: 'الركائز الأربع لـ OOP' },
      { t: 'table', cap: 'نظرة سريعة (سنفرد لكل ركيزة وحدة كاملة)', head: ['الركيزة', 'الفكرة', 'مثال'], rows: [
        ['<span class="en">Encapsulation</span>', 'جمع البيانات والدوال معًا وإخفاء التفاصيل الداخلية', 'الرصيد <code>private</code> ولا يُعدَّل إلا عبر <code>deposit()</code>'],
        ['<span class="en">Abstraction</span>', 'إظهار «ماذا» يفعل الكائن وإخفاء «كيف»', 'تستدعي <code>pay()</code> دون أن تعرف كيف تتصل ببوابة الدفع'],
        ['<span class="en">Inheritance</span>', 'class جديد يرث من class موجود', '<code>SavingsAccount</code> يرث من <code>Account</code>'],
        ['<span class="en">Polymorphism</span>', 'نفس الاستدعاء بسلوك مختلف بحسب النوع', '<code>shape->area()</code> تعطي مساحة دائرة أو مستطيل']
      ]}
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'لماذا نستخدم OOP؟' },
      { t: 'ul', items: [
        '<strong>التنظيم:</strong> النظام الكبير يتحول إلى أجزاء صغيرة لكل جزء مسؤولية واضحة.',
        '<strong>الحماية:</strong> البيانات الحساسة لا يصل إليها إلا الكود المصرّح له، فتقل الأخطاء العشوائية.',
        '<strong>إعادة الاستخدام:</strong> نبني على <span class="en">classes</span> موجودة بدل إعادة كتابتها.',
        '<strong>الصيانة:</strong> تغيير طريقة عمل الـ <span class="en">class</span> من الداخل لا يكسر من يستخدمه ما دامت واجهته ثابتة.',
        '<strong>مطابقة الواقع:</strong> نفكر في «عميل» و«حساب» و«فاتورة» كما نفكر في الحياة، فيسهل التواصل بين أعضاء الفريق.'
      ]},
      { t: 'h3', h: 'متى نستخدمها وما بدائلها؟' },
      { t: 'p', h: 'تفيد <span class="en">OOP</span> بشدة عندما يكون في برنامجك <strong>كيانات</strong> لها حالة تتغير وسلوك مرتبط بها (حسابات، منتجات، لاعبون، عناصر واجهة). أما لو كنت تكتب سكربتًا صغيرًا يحول ملفًا إلى ملف آخر، فبضع دوال عادية أبسط وأوضح. و<span class="en">C++</span> نفسها لغة متعددة النماذج: تسمح لك بالجمع بين الأسلوب الإجرائي والكائني والعام (<span class="en">generic</span>) في برنامج واحد.' },
      { t: 'h3', h: 'مميزات وعيوب' },
      { t: 'table', head: ['', 'المميزات', 'العيوب / التكلفة'], rows: [
        ['التصميم', 'تنظيم واضح وحدود بين الأجزاء', 'يحتاج تفكيرًا مسبقًا في التصميم'],
        ['الكود', 'إعادة استخدام وصيانة أسهل', 'قد يزيد عدد الملفات والـ classes للمشاريع الصغيرة'],
        ['الأداء', 'غالبًا لا تأثير يُذكر', 'الدوال الافتراضية (virtual) لها تكلفة طفيفة وقت التشغيل'],
        ['الاستخدام الخاطئ', '—', 'إفراط في الوراثة ينتج تصميمًا معقدًا يصعب تغييره']
      ]},
      { t: 'callout', k: 'info', title: 'علاقة هذا الدرس بما بعده', h: 'سنرى في الدرس التالي كيف يبدو الـ <span class="en">Object</span> من الداخل (هوية وحالة وسلوك)، ثم نقارن في درس لاحق بين الأسلوب الإجرائي والكائني بالتفصيل.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'oop-pillars', title: 'الركائز الأربع حول الكائن', cap: 'الـ Object في المركز، وتحيط به المبادئ الأربعة التي تصف كيف نصمم ونستخدم الكائنات.' },
      { t: 'diagram', id: 'paradigm-tree', title: 'أين تقع OOP بين النماذج البرمجية؟', cap: 'OOP فرع من البرمجة الأمرية (Imperative)، ولغة C++ تدعم عدة نماذج معًا.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'أول Class: Dog', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Dog {
public:
    string name;
    int age;

    void bark() {
        cout << name << " says: Woof!" << endl;
    }
};

int main() {
    Dog d1;
    d1.name = "Rex";
    d1.age = 3;
    d1.bark();
    return 0;
}`,
        output: 'Rex says: Woof!',
        steps: ['<code>class Dog { … };</code> يعرّف نوعًا جديدًا اسمه <code>Dog</code> (لاحظ الفاصلة المنقوطة بعد القوس).', '<code>name</code> و<code>age</code> بيانات (<span class="en">data members</span>) تمثل حالة أي كلب.', '<code>bark()</code> دالة عضو (<span class="en">member function</span>) تمثل سلوكه، وتستطيع قراءة <code>name</code> مباشرة لأنها داخل نفس الـ class.', '<code>Dog d1;</code> ينشئ <span class="en">Object</span> اسمه <code>d1</code> من النوع <code>Dog</code>.', 'نصل لأعضائه بالنقطة: <code>d1.name</code> و<code>d1.bark()</code>.'],
        why: 'جمعنا بيانات الكلب ودالته في مكان واحد. لو كان عندنا مئة كلب فكل واحد يحمل بياناته الخاصة، ونستدعي نفس الدالة عليه.',
        notes: ['<code>public:</code> تجعل الأعضاء متاحة من الخارج؛ سنتعمق في التحكم بالوصول في الوحدة الثانية.', 'لم نعطِ القيم الابتدائية في البداية، فقيمة <code>age</code> قبل التعيين غير معرّفة. سنحل هذا بالـ constructors في الوحدة الثالثة.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'عدة Objects من Class واحد', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Dog {
public:
    string name;
    int age;

    void describe() {
        cout << name << " is " << age << " years old." << endl;
    }
};

int main() {
    Dog a;
    a.name = "Rex";  a.age = 3;

    Dog b;
    b.name = "Luna"; b.age = 5;

    a.describe();
    b.describe();

    b.age = 6;       // يغيّر b فقط
    a.describe();
    b.describe();
    return 0;
}`,
        output: 'Rex is 3 years old.\nLuna is 5 years old.\nRex is 3 years old.\nLuna is 6 years old.',
        steps: ['أنشأنا كائنين من نفس الـ class، لكل منهما نسخته الخاصة من <code>name</code> و<code>age</code>.', 'استدعاء <code>describe()</code> على <code>a</code> يقرأ بيانات <code>a</code>، وعلى <code>b</code> يقرأ بيانات <code>b</code>.', 'تعديل <code>b.age</code> لا يمس <code>a</code>، لأن لكل كائن حالة مستقلة.'],
        why: 'هذا جوهر الفرق بين Class وObject: وصف واحد، وكائنات كثيرة بحالات مستقلة.' },
      { t: 'code', level: 'ADVANCED', title: 'حماية الحالة بدل كشفها', code: String.raw`#include <iostream>
using namespace std;

class Account {
private:
    double balance = 0;          // لا يصل إليه أحد من الخارج

public:
    bool deposit(double amount) {
        if (amount <= 0) return false;
        balance += amount;
        return true;
    }
    bool withdraw(double amount) {
        if (amount <= 0 || amount > balance) return false;
        balance -= amount;
        return true;
    }
    double getBalance() const { return balance; }
};

int main() {
    Account acc;
    acc.deposit(500);
    bool ok = acc.withdraw(800);          // مرفوض: الرصيد لا يكفي
    cout << boolalpha << ok << " | " << acc.getBalance() << endl;
    // acc.balance = -1000;               // ✗ ERROR: balance is private
    return 0;
}`,
        output: 'false | 500',
        steps: ['<code>balance</code> في القسم <code>private</code> فلا يمكن تغييره من خارج الـ class.', 'الدوال العامة هي «بوابات» تتحقق من صحة العملية قبل تعديل الحالة.', '<code>getBalance()</code> معلّمة <code>const</code> لأنها لا تغير الـ object.', 'محاولة السحب بأكثر من الرصيد ترجع <code>false</code> ويبقى الرصيد 500.', 'السطر المعلّق يوضح أن الكود الخارجي لا يمكنه تخريب الرصيد مباشرة.'],
        why: 'لو كان <code>balance</code> public لأمكن لأي سطر في البرنامج أن يجعله سالبًا. بجعله private تصبح قواعد العمل في مكان واحد فقط.',
        notes: ['تهيئة العضو داخل الـ class (<code>= 0</code>) متاحة منذ C++11.', 'سنشرح <code>const</code> بعد الدالة في درس خاص بها.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'نمذجة عنصر في سلة تسوق', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class CartItem {
private:
    string name;
    double unitPrice;
    int quantity;

public:
    CartItem(const string& n, double price, int qty)
        : name(n), unitPrice(price), quantity(qty) {}

    void addOne() { ++quantity; }
    double total() const { return unitPrice * quantity; }
    void print() const {
        cout << name << " x" << quantity << " = " << total() << endl;
    }
};

int main() {
    CartItem book("C++ Book", 250.0, 1);
    book.addOne();
    book.print();
    return 0;
}`,
        output: 'C++ Book x2 = 500',
        steps: ['نمذجنا مفهومًا حقيقيًا: عنصر له اسم وسعر وكمية.', 'الـ constructor يضمن أن أي عنصر يُنشأ ببيانات كاملة.', '<code>total()</code> تحسب الإجمالي من الحالة الداخلية، فلا يكرر أحد هذا الحساب في مكان آخر.'],
        why: 'منطق «إجمالي العنصر» موجود في مكان واحد. لو تغيرت القاعدة (خصم مثلًا) نعدّل دالة واحدة.',
        notes: ['لم نشرح الـ constructors بعد؛ يكفي الآن أن تعرف أنها دالة خاصة تُنفَّذ عند إنشاء الكائن.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'Class مقابل Object', head: ['', 'Class', 'Object'], rows: [
        ['ما هو؟', 'وصف / مخطط / نوع', 'نسخة فعلية من النوع'],
        ['مثال', '<code>Dog</code>', '<code>d1</code> (اسمه Rex)'],
        ['الذاكرة', 'لا يحجز مساحة للبيانات بذاته', 'يحجز مساحة لبياناته'],
        ['عدده', 'تعريف واحد', 'أي عدد من الكائنات'],
        ['متى يُنشأ؟', 'وقت الترجمة (compile time)', 'وقت التشغيل (runtime)']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'bank', t: 'الأنظمة البنكية', h: 'عميل وحساب ومعاملة: كل منها class، والعلاقات بينها تعكس الواقع.' },
        { ic: 'cart', t: 'المتاجر الإلكترونية', h: 'منتج وسلة وطلب وعملية دفع، ويسهل إضافة طريقة دفع جديدة دون تغيير الباقي.' },
        { ic: 'shapes', t: 'ألعاب الفيديو', h: 'لاعب وعدو وسلاح: كل كائن له حالته (صحة، موقع) وسلوكه (يتحرك، يهاجم).' },
        { ic: 'cpu', t: 'واجهات المستخدم', h: 'زر ونافذة وقائمة: عناصر بحالة وأحداث، وتشترك في سلوك أساسي عبر الوراثة.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Dog {
public:
    string name;
    void bark() { cout << name << endl; }
}   // نسيان الفاصلة المنقوطة

int main() { Dog d; d.bark(); }`, why: 'تعريف الـ class ينتهي بفاصلة منقوطة <code>;</code> بعد القوس. بدونها يظهر خطأ ترجمة مربك غالبًا عند السطر التالي.', right: String.raw`class Dog {
public:
    string name;
    void bark() { cout << name << endl; }
};   // ✓

int main() { Dog d; d.bark(); }`, avoid: 'اكتب <code>};</code> مباشرة بمجرد كتابة <code>class X {</code>، ثم املأ الجسم.' },
      { t: 'fix', wrong: String.raw`Dog.name = "Rex";   // استخدام اسم الـ class
Dog.bark();`, why: 'الـ class وصف وليس كائنًا. لا يمكن تعيين بيانات أو استدعاء دوال عليه (ما لم تكن static، وهي موضوع لاحق).', right: String.raw`Dog d;           // ننشئ Object أولًا
d.name = "Rex";
d.bark();`, avoid: 'اسأل نفسك: هل أتعامل مع «فكرة الكلب» أم مع «كلب محدد»؟ الدوال العادية تُستدعى على الكائنات.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'سمِّ الـ <span class="en">class</span> باسم (مفرد) يعبر عن الكيان: <code>Account</code> وليس <code>Accounts</code> أو <code>DoStuff</code>.',
        'اجعل البيانات <code>private</code> افتراضيًا، وافتح فقط ما يحتاجه الآخرون عبر دوال.',
        'ابدأ التصميم بالسؤال: ما الكيانات؟ ما حالة كل منها؟ ما الذي يفعله؟',
        'لا تجعل الـ class «يعرف كل شيء»؛ فالمسؤولية الواحدة الواضحة أفضل.',
        'لا تستخدم OOP بالإكراه: إن كانت دالة واحدة تكفي فاستخدمها.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        '<span class="en">OOP</span> تنظم البرنامج حول <span class="en">Objects</span> تجمع الحالة والسلوك.',
        '<span class="en">Class</span> مخطط، و<span class="en">Object</span> نسخة منه بحالتها المستقلة.',
        'المبادئ الأربعة: <span class="en">Encapsulation</span> و<span class="en">Abstraction</span> و<span class="en">Inheritance</span> و<span class="en">Polymorphism</span>.',
        'جعل البيانات <code>private</code> وفتح دوال عامة يحمي الحالة ويجمع قواعد العمل في مكان واحد.',
        'C++ تدعم OOP إلى جانب الأساليب الأخرى، فاختر ما يناسب المشكلة.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>class Book</code> يحتوي على <code>title</code> و<code>pages</code>، ودالة <code>print()</code> تطبع بياناتهما. ثم أنشئ كتابين في <code>main</code> واطبعهما.',
      hint: 'استخدم <code>public:</code> الآن، وأنشئ كائنين منفصلين ثم استدع الدالة على كل منهما.',
      solution: { h: 'كل كتاب له حالته المستقلة، والدالة نفسها تعمل على الكائن الذي استُدعيت عليه.', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Book {
public:
    string title;
    int pages;
    void print() { cout << title << " (" << pages << " pages)" << endl; }
};

int main() {
    Book a; a.title = "OOP Basics"; a.pages = 200;
    Book b; b.title = "Advanced C++"; b.pages = 450;
    a.print();
    b.print();
}` } },
    { type: 'thinking', level: 'مبتدئ', q: 'اذكر ثلاثة كيانات (Classes) في نظام «حجز تذاكر سينما»، وحدد لكل منها خاصيتين ودالة واحدة.',
      hint: 'ابحث عن الأسماء في وصف النظام: فيلم، قاعة، تذكرة، عميل…',
      solution: { h: 'مثال: <code>Movie</code> (title, duration — play()) ، <code>Hall</code> (number, seatsCount — isAvailable()) ، <code>Ticket</code> (seatNo, price — cancel()). أي تصميم منطقي بحالة وسلوك واضحين مقبول.' } },
    { type: 'practical', level: 'متقدم', q: 'عدّل <code>Account</code> من المثال المتقدم ليسجل عدد العمليات الناجحة في عضو <code>private</code> اسمه <code>operations</code>، وأضف <code>getOperations()</code>.',
      hint: 'زد العداد داخل <code>deposit</code> و<code>withdraw</code> فقط عند النجاح.',
      solution: { h: 'العداد محمي ولا يعدّله إلا الـ class نفسه، فلا يمكن لأحد تزييفه من الخارج.', code: String.raw`class Account {
private:
    double balance = 0;
    int operations = 0;
public:
    bool deposit(double amount) {
        if (amount <= 0) return false;
        balance += amount; ++operations; return true;
    }
    bool withdraw(double amount) {
        if (amount <= 0 || amount > balance) return false;
        balance -= amount; ++operations; return true;
    }
    double getBalance() const { return balance; }
    int getOperations() const { return operations; }
};` } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الوصف الأدق للـ <span class="en">Class</span>؟', options: ['كائن موجود في الذاكرة', 'مخطط يصف بيانات وسلوك الكائنات من نوع معين', 'دالة خاصة تُنفَّذ عند بدء البرنامج', 'مكتبة جاهزة في C++'], answer: 1,
      explain: 'الـ Class وصف (نوع) يحدد ما ستمتلكه الكائنات من بيانات ودوال، ولا يمثل شيئًا بعينه.',
      wrong: { 0: 'الكائن هو النسخة الفعلية من الـ class، وليس الـ class نفسه.', 2: 'هذا لا علاقة له بتعريف class، والدالة التي يبدأ منها البرنامج هي main.', 3: 'الـ class ليس مكتبة؛ المكتبات مجموعات من classes ودوال.' } },
    { type: 'mcq', q: 'أي مما يلي ليس من الركائز الأربع لـ OOP؟', options: ['Encapsulation', 'Recursion', 'Polymorphism', 'Inheritance'], answer: 1,
      explain: 'Recursion (الاستدعاء الذاتي) أسلوب في كتابة الدوال، وليس من مبادئ OOP.',
      wrong: { 0: 'Encapsulation من الأربعة.', 2: 'Polymorphism من الأربعة.', 3: 'Inheritance من الأربعة.' } },
    { type: 'tf', q: 'إذا أنشأنا كائنين من نفس الـ class، فتعديل بيانات أحدهما يغيّر بيانات الآخر تلقائيًا.', answer: false,
      explain: 'لكل كائن نسخته المستقلة من البيانات (data members)، فتعديل أحدهما لا يؤثر في الآخر.' },
    { type: 'tf', q: 'الغرض الأساسي من جعل البيانات <code>private</code> هو حماية الحالة من التعديل غير المنضبط.', answer: true,
      explain: 'هذا هو مبدأ Encapsulation: نمنع الوصول المباشر ونسمح بالتعديل عبر دوال تتحقق من صحته.' },
    { type: 'predict', q: 'ما ناتج البرنامج التالي؟', code: String.raw`class Counter {
public:
    int n = 0;
    void inc() { n++; }
};

int main() {
    Counter a, b;
    a.inc(); a.inc();
    b.inc();
    cout << a.n << " " << b.n;
}`,
      options: ['3 3', '2 1', '2 3', '1 2'], answer: 1,
      explain: 'a استُدعيت عليه inc مرتين فصار 2، وb مرة واحدة فصار 1. لكل كائن عدّاده الخاص.',
      wrong: { 0: 'هذا يحدث لو كان العداد مشتركًا بين الكائنات (static)، وهو ليس كذلك هنا.', 2: 'b لا يتأثر بعمليات a.', 3: 'عكس الترتيب.' } },
    { type: 'error', q: 'ما الخطأ في هذا الكود؟', code: String.raw`class Student {
public:
    string name;
};

int main() {
    Student.name = "Ali";
}`,
      options: ['نسيان #include', 'الـ class لا يُستخدم مباشرة، يجب إنشاء Object أولًا', 'name يجب أن يكون int', 'لا يوجد خطأ'], answer: 1,
      explain: 'Student هو النوع وليس كائنًا. الصحيح: <code>Student s; s.name = "Ali";</code>.',
      wrong: { 0: 'النص الظاهر لا يشير إلى نقص include هو سبب الخطأ المقصود هنا.', 2: 'نوع string مناسب للاسم.', 3: 'يوجد خطأ ترجمة.' } },
    { type: 'complete', q: 'أكمل: لإنشاء كائن من الـ class <code>Dog</code> باسم <code>d</code> نكتب:', code: String.raw`____ ____;`,
      accepted: ['Dog d', 'Dog d;'], explain: 'الصيغة: اسم الـ class ثم اسم الكائن، أي <code>Dog d;</code>.' },
    { type: 'analysis', q: 'ما الفائدة الرئيسية من جعل <code>balance</code> private وتوفير <code>withdraw()</code> في الكود التالي؟', code: String.raw`class Account {
    double balance = 0;
public:
    bool withdraw(double x) {
        if (x <= 0 || x > balance) return false;
        balance -= x; return true;
    }
};`,
      options: ['تسريع البرنامج', 'فرض قاعدة «لا سحب أكثر من الرصيد» في مكان واحد لا يمكن تجاوزه', 'تقليل حجم الكود', 'السماح لأكثر من كائن بمشاركة نفس الرصيد'], answer: 1,
      explain: 'الدالة هي البوابة الوحيدة لتعديل الرصيد، فتُفرض قواعد العمل دائمًا.',
      wrong: { 0: 'الهدف ليس السرعة.', 2: 'الكود أطول فعليًا.', 3: 'لكل كائن رصيده الخاص.' } },
    { type: 'thinking', q: 'تبني برنامجًا لإدارة مكتبة. أي تقسيم أنسب كبداية؟', options: ['class واحد اسمه Library يحتوي كل البيانات والدوال', 'classes منفصلة: Book وMember وLoan لكل منها مسؤوليته', 'متغيرات عامة ودوال متفرقة فقط', 'class لكل سطر من الكود'], answer: 1,
      explain: 'تقسيم الكيانات الحقيقية إلى classes صغيرة ذات مسؤوليات واضحة هو أساس التصميم الجيد.',
      wrong: { 0: 'class واحد ضخم يصعب فهمه وصيانته.', 2: 'هذا هو الأسلوب الذي تعالجه OOP.', 3: 'تقسيم مفرط بلا معنى.' } }
  ]
};
