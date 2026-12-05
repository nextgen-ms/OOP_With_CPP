/* Module 01 — Lesson 08: Core Principles of OOP */
window.LESSONS['m1-l8'] = {
  ar: 'المبادئ الأساسية لـ OOP',
  meta: { min: 30, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'ذكرنا الركائز الأربع لـ <span class="en">OOP</span> مرورًا عابرًا في أول درس. الآن نقف عند كل ركيزة ونراها في كود <span class="en">C++</span> حقيقي صغير، لنفهم <strong>المشكلة التي تحلها</strong> قبل أن نتعمق فيها بوحدات كاملة لاحقًا.' },
      { t: 'p', h: 'فكّر في الركائز كأربع إجابات عن أربعة أسئلة: كيف أحمي حالة الكائن؟ كيف أخفي التعقيد؟ كيف أعيد استخدام ما كتبته؟ وكيف أكتب كودًا لا يتغير عندما تظهر أنواع جديدة؟' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'تعريف كل ركيزة من الركائز الأربع وربطها بالمشكلة التي تعالجها.',
        'التمييز بين <span class="en">Encapsulation</span> و<span class="en">Abstraction</span> رغم تقاربهما.',
        'قراءة كود صغير لكل ركيزة وتحديد أين تظهر الفكرة فيه.',
        'معرفة أن الدالة <code>virtual</code> هي أساس تعدد الأشكال وقت التشغيل، وأن الـ <span class="en">base class</span> يحتاج <span class="en">virtual destructor</span>.',
        'فهم كيف تعمل الركائز معًا لا منفصلة.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: '1) Encapsulation — حماية الحالة' },
      { t: 'def', term: 'Encapsulation', h: 'جمع البيانات والدوال التي تعمل عليها داخل وحدة واحدة، ومنع الوصول المباشر للبيانات من الخارج، بحيث لا تتغير الحالة إلا بطرق يتحكم فيها الـ <span class="en">class</span>.' },
      { t: 'h3', h: '2) Abstraction — إخفاء التعقيد' },
      { t: 'def', term: 'Abstraction', h: 'تقديم واجهة بسيطة تقول «ماذا» يفعل الكائن وتخفي «كيف» يفعله. من يستخدم الواجهة لا يحتاج معرفة التفاصيل.' },
      { t: 'h3', h: '3) Inheritance — إعادة الاستخدام' },
      { t: 'def', term: 'Inheritance', h: 'إنشاء <span class="en">derived class</span> يرث أعضاء <span class="en">base class</span> ويضيف عليها أو يخصصها. تعبر عن علاقة <strong>is-a</strong>: الكلب «هو» حيوان.' },
      { t: 'h3', h: '4) Polymorphism — نفس الرسالة بسلوكيات مختلفة' },
      { t: 'def', term: 'Polymorphism', h: 'القدرة على استدعاء نفس الدالة على كائنات من أنواع مختلفة، وينفَّذ سلوك النوع الحقيقي لكل كائن. في C++ يتحقق وقت التشغيل عبر الدوال <code>virtual</code> ومؤشر أو مرجع للـ base.' },
      { t: 'callout', k: 'key', title: 'كيف نميز Encapsulation عن Abstraction؟', h: '<strong>Encapsulation</strong> عن «حماية البيانات» (آلية: <code>private</code> + دوال). و<strong>Abstraction</strong> عن «تبسيط الواجهة» (هدف: أن يرى المستخدم الأساسي فقط). الأولى تدعم الثانية.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'لماذا أربع ركائز وليس واحدة؟' },
      { t: 'p', h: 'كل ركيزة تعالج جانبًا مختلفًا من تعقيد الأنظمة الكبيرة:' },
      { t: 'ul', items: [
        '<strong>Encapsulation:</strong> تمنع التخريب العشوائي للحالة (مشكلة البيانات المكشوفة).',
        '<strong>Abstraction:</strong> تقلل ما يجب أن يعرفه المبرمج للتعامل مع جزء من النظام.',
        '<strong>Inheritance:</strong> تمنع تكرار الكود المشترك بين أنواع متشابهة.',
        '<strong>Polymorphism:</strong> تتيح إضافة أنواع جديدة دون تعديل الكود الذي يستخدمها.'
      ]},
      { t: 'h3', h: 'تكامل الركائز' },
      { t: 'p', h: 'في نظام دفع مثلًا: الواجهة <code>PaymentMethod</code> هي <strong>abstraction</strong>، وكل طريقة دفع تخفي حالتها الداخلية بـ <strong>encapsulation</strong>، وقد ترث طرق متشابهة من base مشترك (<strong>inheritance</strong>)، والكود الذي يدفع يتعامل مع الواجهة فقط فتعمل أي طريقة جديدة (<strong>polymorphism</strong>).' },
      { t: 'h3', h: 'محاذير مبكرة' },
      { t: 'ul', items: [
        'الوراثة أداة قوية لكنها تُفرط في استخدامها؛ علاقة «has-a» تحتاج composition لا inheritance.',
        'تعدد الأشكال وقت التشغيل له تكلفة صغيرة (استدعاء غير مباشر)، وهي مقبولة غالبًا مقابل مرونة التصميم.',
        'سنفرد لكل ركيزة وحدة كاملة بأمثلة وتفاصيل أكثر.'
      ]},
      { t: 'callout', k: 'warn', title: 'قاعدة ذهبية مبكرة', h: 'أي <span class="en">class</span> سيُستخدم عبر مؤشر أو مرجع إلى الـ base يجب أن يحتوي على <code>virtual destructor</code>، وإلا فحذف كائن derived عبر مؤشر base سلوكه غير معرّف (<span class="en">undefined behavior</span>).' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'oop-pillars', title: 'الركائز الأربع حول الكائن', cap: 'كل ركيزة تعالج جانبًا مختلفًا، وتعمل معًا في التصميم الجيد.' },
      { t: 'diagram', id: 'm1c-shape-poly', title: 'تعدد الأشكال: Shape وأنواعه', cap: 'استدعاء واحد على مؤشر Shape ينفذ سلوك النوع الحقيقي.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'Encapsulation: عدّاد محمي', code: String.raw`#include <iostream>
using namespace std;

class Counter {
    int value = 0;                 // لا يصل إليه أحد مباشرة
public:
    void increment() { ++value; }
    bool decrement() {
        if (value == 0) return false;   // القاعدة: لا قيم سالبة
        --value;
        return true;
    }
    int get() const { return value; }
};

int main() {
    Counter c;
    c.increment();
    c.increment();
    c.decrement();
    bool ok  = c.decrement();
    bool bad = c.decrement();
    cout << c.get() << " " << boolalpha << ok << " " << bad << endl;
}`,
        output: '0 true false',
        steps: ['<code>value</code> خاص، فلا يمكن للكود الخارجي كتابة <code>c.value = -5</code>.', 'العدّاد يصل إلى 2 ثم ينزل مرتين إلى 0 (الثانية ناجحة).', 'المحاولة الثالثة تُرفض لأن القيمة صفر، فيبقى الـ invariant «القيمة غير سالبة» صحيحًا دائمًا.'],
        why: 'الدوال هي البوابات الوحيدة لتغيير الحالة، فتُفرض القاعدة في مكان واحد.',
        notes: ['سنسمي هذا النوع من القواعد <span class="en">invariant</span> في الوحدة الرابعة.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'Abstraction: واجهة Notifier', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Notifier {                          // الواجهة: ماذا نفعل؟
public:
    virtual ~Notifier() = default;
    virtual void send(const string& msg) const = 0;
};

class EmailNotifier : public Notifier {   // كيف نفعل؟ تفصيلة مخفية
public:
    void send(const string& msg) const override { cout << "[Email] " << msg << endl; }
};

class SmsNotifier : public Notifier {
public:
    void send(const string& msg) const override { cout << "[SMS] " << msg << endl; }
};

void alertUser(const Notifier& n) {       // لا يعرف أي نوع هو
    n.send("Payment received");
}

int main() {
    EmailNotifier e;
    SmsNotifier s;
    alertUser(e);
    alertUser(s);
}`,
        output: '[Email] Payment received\n[SMS] Payment received',
        steps: ['<code>Notifier</code> يحدد فقط أن هناك دالة <code>send</code> (دالة <code>virtual</code> صرفة <code>= 0</code>).', 'كل class مشتق يقدم تنفيذه الخاص.', '<code>alertUser</code> يعتمد على الواجهة فقط، ولا يهمه كيف يُرسل الإشعار.'],
        why: 'لو أضفنا لاحقًا <code>PushNotifier</code> فلن نغيّر <code>alertUser</code> إطلاقًا.',
        notes: ['الـ class الذي فيه دالة <code>= 0</code> يسمى <span class="en">abstract class</span> ولا يمكن إنشاء كائن منه مباشرة.'] },
      { t: 'code', level: 'ADVANCED', title: 'Inheritance: Dog يرث من Animal', code: String.raw`#include <iostream>
#include <string>
#include <utility>
using namespace std;

class Animal {
protected:
    string name;
public:
    explicit Animal(string n) : name(std::move(n)) {}
    void eat() const { cout << name << " is eating" << endl; }
};

class Dog : public Animal {
public:
    explicit Dog(string n) : Animal(std::move(n)) {}
    void bark() const { cout << name << " says Woof" << endl; }
};

int main() {
    Dog d("Rex");
    d.eat();      // موروثة من Animal
    d.bark();     // خاصة بـ Dog
}`,
        output: 'Rex is eating\nRex says Woof',
        steps: ['<code>Dog : public Animal</code> تعني أن Dog «هو» Animal ويرث أعضاءه.', '<code>name</code> معلنة <code>protected</code> فيراها الـ class المشتق لكن لا يراها الكود الخارجي.', 'constructor الـ derived يستدعي constructor الـ base في قائمة التهيئة.', '<code>eat()</code> لم نكتبها في Dog لكنها متاحة بالوراثة.'],
        why: 'لو كان عندنا Cat وBird أيضًا فلن نكرر <code>eat()</code> في كل منها.',
        notes: ['علاقة is-a هي الشرط: إن لم تصح العبارة «Dog is an Animal» فلا تستخدم الوراثة.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'Polymorphism: قائمة أشكال', code: String.raw`#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

class Shape {
public:
    virtual ~Shape() = default;                 // destructor افتراضي
    virtual double area() const = 0;
    virtual string name() const = 0;
};

class Rect : public Shape {
    double w, h;
public:
    Rect(double w, double h) : w(w), h(h) {}
    double area() const override { return w * h; }
    string name() const override { return "Rect"; }
};

class Circle : public Shape {
    double r;
public:
    explicit Circle(double r) : r(r) {}
    double area() const override { return 3.14 * r * r; }
    string name() const override { return "Circle"; }
};

int main() {
    vector<unique_ptr<Shape>> shapes;
    shapes.push_back(make_unique<Rect>(3, 4));
    shapes.push_back(make_unique<Circle>(2));

    double total = 0;
    for (const auto& s : shapes) {
        cout << s->name() << ": " << s->area() << endl;
        total += s->area();
    }
    cout << "Total: " << total << endl;
}`,
        output: 'Rect: 12\nCircle: 12.56\nTotal: 24.56',
        steps: ['القائمة تخزن مؤشرات إلى <code>Shape</code> لكنها تشير إلى كائنات من أنواع مختلفة.', 'استدعاء <code>s->area()</code> ينفذ الدالة الخاصة بالنوع الحقيقي (Rect أو Circle) وقت التشغيل.', '<code>unique_ptr</code> يحذف الكائنات تلقائيًا، والـ virtual destructor يضمن الحذف الصحيح.', 'إضافة <code>Triangle</code> لاحقًا لا تغير حلقة الحساب.'],
        why: 'هذا هو هدف polymorphism: الكود العام لا يتغير عند ظهور أنواع جديدة.',
        notes: ['استخدمنا 3.14 تبسيطًا؛ في كود حقيقي استخدم ثابتًا أدق.', 'سنرى فكرة الإدارة الآلية للموارد (<span class="en">RAII</span>) في الوحدة الثالثة.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'الركائز الأربع في جدول واحد', head: ['الركيزة', 'تجيب عن سؤال', 'الأداة في C++', 'الفائدة'], rows: [
        ['<span class="en">Encapsulation</span>', 'كيف أحمي الحالة؟', '<code>private</code> + دوال عامة', 'منع التخريب وفرض القواعد'],
        ['<span class="en">Abstraction</span>', 'ماذا يحتاج المستخدم أن يعرف؟', 'واجهات / abstract classes', 'تبسيط الاستخدام وتقليل الاعتماد'],
        ['<span class="en">Inheritance</span>', 'كيف أعيد الاستخدام؟', '<code>class B : public A</code>', 'تقليل التكرار'],
        ['<span class="en">Polymorphism</span>', 'كيف أتعامل مع أنواع كثيرة بكود واحد؟', '<code>virtual</code> + مؤشر/مرجع base', 'قابلية التوسع دون تعديل']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'bank', t: 'نظام بنكي', h: 'الرصيد private (Encapsulation)، وأنواع الحسابات ترث من Account (Inheritance)، وحساب الفائدة يختلف بحسب النوع (Polymorphism).' },
        { ic: 'cart', t: 'متجر', h: 'واجهة PaymentMethod (Abstraction) تتيح إضافة طريقة دفع جديدة دون المساس بالسلة.' },
        { ic: 'shapes', t: 'رسوميات', h: 'قائمة Shape* ترسم كل شكل بطريقته عبر draw() الافتراضية.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Base {
public:
    ~Base() {}                    // ليس virtual
    virtual void f() {}
};
class Derived : public Base {
    int* data = new int[100];
public:
    ~Derived() { delete[] data; }
};

Base* p = new Derived;
delete p;                          // سلوك غير معرّف`, why: 'حذف كائن derived عبر مؤشر base بدون virtual destructor لا ينفذ destructor الـ derived، فيتسرب المورد وسلوك البرنامج غير معرّف.', right: String.raw`class Base {
public:
    virtual ~Base() = default;     // ✓
    virtual void f() {}
};`, avoid: 'اجعل destructor أي base مخصص للاستخدام polymorphic دالة virtual دائمًا.' },
      { t: 'fix', wrong: String.raw`class Car { /* ... */ };
class Engine : public Car { };     // Engine "is a" Car ؟!`, why: 'المحرك ليس سيارة؛ المحرك «جزء من» السيارة (has-a). الوراثة هنا تعبّر عن علاقة خاطئة.', right: String.raw`class Engine { /* ... */ };
class Car {
    Engine engine;                  // ✓ composition: Car has an Engine
};`, avoid: 'قبل الوراثة اختبر الجملة: «A is a B؟». إن كانت «A has a B» فاستخدم composition.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'اجعل الأعضاء <code>private</code> افتراضيًا وافتح فقط ما يلزم.',
        'صمّم الواجهة العامة صغيرة وواضحة وسمِّ دوالها بأفعال معبّرة.',
        'استخدم الوراثة لعلاقة is-a فقط، وفضّل composition عند الشك.',
        'اجعل destructor الـ base <code>virtual</code> عند الاستخدام polymorphic.',
        'اكتب الكود العام ليعتمد على الواجهات لا على الأنواع الحقيقية.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        '<span class="en">Encapsulation</span>: بيانات خاصة + دوال عامة تفرض القواعد.',
        '<span class="en">Abstraction</span>: واجهة بسيطة تخفي التنفيذ.',
        '<span class="en">Inheritance</span>: <span class="en">derived</span> يرث من <span class="en">base</span> بعلاقة is-a.',
        '<span class="en">Polymorphism</span>: استدعاء واحد وسلوك بحسب النوع الحقيقي عبر <code>virtual</code>.',
        'الـ base المستخدم polymorphic يحتاج <code>virtual destructor</code>.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>class Thermostat</code> بدرجة حرارة <code>private</code> تبقى بين 10 و30 فقط، مع <code>set(int)</code> ترفض القيم الخارجة عن النطاق وتعيد <code>bool</code>، و<code>get()</code>.',
      hint: 'تحقق من النطاق داخل <code>set</code> قبل التعيين، وابدأ بقيمة افتراضية مثل 20.',
      solution: { h: 'الـ invariant «الحرارة بين 10 و30» مفروض داخل الـ class فلا يمكن كسره من الخارج.', code: String.raw`class Thermostat {
    int temp = 20;
public:
    bool set(int t) {
        if (t < 10 || t > 30) return false;
        temp = t;
        return true;
    }
    int get() const { return temp; }
};` } },
    { type: 'practical', level: 'متوسط', q: 'اكتب class abstract اسمه <code>Logger</code> فيه <code>virtual void log(const std::string&) const = 0</code> وvirtual destructor، ثم <code>ConsoleLogger</code> يطبع الرسالة مسبوقة بـ <code>[LOG]</code>.',
      hint: 'لا تنس <code>override</code> و<code>virtual ~Logger() = default;</code>.',
      solution: { h: 'أي كود يعتمد على <code>Logger&amp;</code> سيعمل مع أي logger جديد.', code: String.raw`class Logger {
public:
    virtual ~Logger() = default;
    virtual void log(const std::string& m) const = 0;
};
class ConsoleLogger : public Logger {
public:
    void log(const std::string& m) const override { std::cout << "[LOG] " << m << std::endl; }
};` } },
    { type: 'thinking', level: 'متقدم', q: 'نظام فيه Car وEngine وElectricCar. حدد أي العلاقات is-a وأيها has-a، واذكر أين قد يفيد polymorphism.',
      hint: 'اختبر كل جملة: «X is a Y» أو «X has a Y».',
      solution: { h: 'ElectricCar is a Car (وراثة)، وCar has an Engine (composition). تظهر الحاجة لـ polymorphism إذا كان لكل نوع سيارة سلوك مختلف في <code>startEngine()</code> أو <code>fuelCost()</code> ونريد التعامل مع قائمة <code>Car*</code> بكود واحد.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'أي ركيزة تعالج مشكلة «البيانات المكشوفة التي يعدلها أي كود»؟', options: ['Inheritance', 'Encapsulation', 'Polymorphism', 'Overloading'], answer: 1,
      explain: 'Encapsulation تخفي البيانات وتسمح بتعديلها فقط عبر دوال تتحكم فيها.',
      wrong: { 0: 'الوراثة لإعادة الاستخدام وليست لحماية البيانات.', 2: 'تعدد الأشكال يتعلق بتنوع السلوك لا حماية الحالة.', 3: 'ليس من الركائز الأربع.' } },
    { type: 'mcq', q: 'ما الذي يجعل استدعاء <code>p->f()</code> ينفذ دالة النوع الحقيقي وليس نوع المؤشر؟', options: ['أن الدالة static', 'أن الدالة virtual وp مؤشر إلى base', 'أن الـ class فيه constructor', 'أن الدالة private'], answer: 1,
      explain: 'الدوال virtual تُربط وقت التشغيل بحسب النوع الحقيقي للكائن عند الاستدعاء عبر مؤشر أو مرجع base.',
      wrong: { 0: 'الدوال static لا ترتبط بكائن.', 2: 'الـ constructor لا علاقة له بالربط الديناميكي.', 3: 'مستوى الوصول لا يحدد نوع الربط.' } },
    { type: 'tf', q: 'العلاقة «Engine is a Car» مناسبة لاستخدام الوراثة.', answer: false,
      explain: 'المحرك جزء من السيارة (has-a)، فالمناسب composition وليس inheritance.' },
    { type: 'tf', q: 'يجب أن يكون destructor الـ base class virtual إذا كان سيُحذف كائن derived عبر مؤشر base.', answer: true,
      explain: 'وإلا فسلوك الحذف غير معرّف ولن يُنفَّذ destructor الـ derived.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`class A {
public:
    virtual void f() { cout << "A"; }
    void g() { cout << "A"; }
};
class B : public A {
public:
    void f() override { cout << "B"; }
    void g() { cout << "B"; }
};
int main() {
    B b;
    A* p = &b;
    p->f();
    p->g();
}`, options: ['AA', 'BB', 'BA', 'AB'], answer: 2,
      explain: '<code>f</code> افتراضية فتُنفَّذ نسخة B، أما <code>g</code> غير افتراضية فتُربط بحسب نوع المؤشر (A) فتطبع A.',
      wrong: { 0: 'f افتراضية فلا تطبع A.', 1: 'g ليست virtual فلا تُنفَّذ نسخة B.', 3: 'عكس الترتيب.' } },
    { type: 'error', q: 'ما المشكلة في هذا التصميم؟', code: String.raw`class Shape {
public:
    virtual double area() const = 0;
    ~Shape() {}
};
Shape* s = new Circle(2);
delete s;`, options: ['area لا يمكن أن تكون pure', 'destructor الـ base غير virtual', 'لا يمكن إنشاء Circle', 'لا توجد مشكلة'], answer: 1,
      explain: 'الحذف عبر مؤشر base مع destructor غير virtual سلوك غير معرّف؛ الصحيح <code>virtual ~Shape() = default;</code>.',
      wrong: { 0: 'الدوال الصرفة مسموحة.', 2: 'إنشاء الـ derived سليم.', 3: 'توجد مشكلة تسرب/سلوك غير معرّف.' } },
    { type: 'complete', q: 'أكمل لتعريف دالة صرفة تجعل الـ class abstract:', code: String.raw`virtual double area() const ____;`, accepted: ['= 0', '=0'], explain: 'الدالة الافتراضية الصرفة تُكتب بـ <code>= 0</code>.' },
    { type: 'analysis', q: 'في الكود التالي، ما الفائدة الرئيسية من تمرير <code>const Notifier&amp;</code> إلى <code>alertUser</code>؟', code: String.raw`void alertUser(const Notifier& n) { n.send("Hi"); }`,
      options: ['تسريع الدالة فقط', 'أن تعمل مع أي نوع إشعار حالي أو مستقبلي دون تعديل', 'منع إنشاء Notifier', 'السماح بتعديل الإشعار'], answer: 1,
      explain: 'الاعتماد على الواجهة (abstraction) مع polymorphism يجعل الدالة مستقلة عن الأنواع الفعلية.',
      wrong: { 0: 'الفائدة تصميمية لا للسرعة.', 2: 'سبب عدم الإنشاء هو الدالة الصرفة وليس المرجع.', 3: 'const تمنع التعديل.' } },
    { type: 'thinking', q: 'أنت تصمم نظام دفع ويُتوقع أن تُضاف طرق دفع جديدة كل شهر. أي تصميم أنسب؟', options: ['if/else كبيرة تفحص نوع الدفع في كل مكان', 'واجهة PaymentMethod وكل طريقة class يرثها وتُستدعى polymorphically', 'class واحد يحتوي كل طرق الدفع', 'متغير عام لاسم الطريقة'], answer: 1,
      explain: 'الواجهة مع polymorphism تتيح إضافة طريقة جديدة بملف جديد دون تعديل الكود الحالي (مبدأ مفتوح للتوسع).',
      wrong: { 0: 'يجبرك على تعديل كل if عند كل طريقة جديدة.', 2: 'class ضخم يصعب صيانته.', 3: 'لا يقدم تصميمًا حقيقيًا.' } }
  ]
};
