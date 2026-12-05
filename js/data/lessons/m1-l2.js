/* Module 01 — Lesson 02: What is Object-Oriented Programming? */
window.LESSONS['m1-l2'] = {
  ar: 'ما هي البرمجة كائنية التوجه؟ (تشريح الكائن)',
  meta: { min: 22, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'في الدرس السابق عرفنا أن <span class="en">OOP</span> تنظم البرنامج حول كائنات. في هذا الدرس نفتح الكائن ونرى مما يتكون، ونتعلم كيف «نفكر بالكائنات» عند قراءة أي مشكلة.' },
      { t: 'p', h: 'السؤال الذي يجب أن تتعود عليه: <strong>ما الأشياء (Objects) في هذه المشكلة؟ وماذا تعرف؟ وماذا تفعل؟</strong>' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'تحديد المكونات الثلاثة لأي كائن: <span class="en">Identity</span> و<span class="en">State</span> و<span class="en">Behavior</span>.',
        'فهم أن الكود الخارجي «يرسل رسائل» للكائن عبر استدعاء دواله.',
        'استخراج الكائنات من وصف نصي لمشكلة (الأسماء ← classes، الصفات ← data، الأفعال ← functions).',
        'التفريق بين تعديل الحالة مباشرة وتعديلها عبر السلوك.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'الهوية والحالة والسلوك' },
      { t: 'def', term: 'Identity', h: 'ما يجعل الكائن كيانًا فريدًا حتى لو تطابقت بياناته مع كائن آخر. في C++ هويته هي مكانه في الذاكرة (عنوانه).' },
      { t: 'def', term: 'State', h: 'قيم بياناته (<span class="en">data members</span>) في لحظة ما. تتغير بمرور الوقت.' },
      { t: 'def', term: 'Behavior', h: 'ما يستطيع فعله، أي دواله (<span class="en">member functions</span>) التي تقرأ الحالة أو تغيرها.' },
      { t: 'callout', k: 'tip', title: 'قاعدة ذهبية', h: 'الحالة تُعدَّل عن طريق السلوك. لو وجدت الكود الخارجي يعدّل بيانات الكائن مباشرة في كل مكان، فهذا مؤشر أن الكائن لا يحمي نفسه.' },
      { t: 'h3', h: 'إرسال الرسائل' },
      { t: 'p', h: 'عندما نكتب <code>car1.brake()</code> نقول إننا «أرسلنا رسالة» <code>brake</code> إلى الكائن <code>car1</code>. الكائن هو من يقرر كيف ينفذ الطلب بناءً على حالته. هذا التفكير يجعل الكائنات تتعاون دون أن تعرف تفاصيل بعضها.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'من الوصف النصي إلى الكائنات' },
      { t: 'p', h: 'خذ هذا الوصف: «<em>يسجل الطالب في مقررات، ولكل مقرر مدرس، ويحصل الطالب على درجة في كل مقرر</em>». هناك طريقة عملية لاستخراج التصميم:' },
      { t: 'table', head: ['نوع الكلمة', 'تصبح…', 'أمثلة من الوصف'], rows: [
        ['اسم (كيان)', '<span class="en">Class</span> مرشح', 'طالب، مقرر، مدرس، درجة'],
        ['صفة / معلومة', '<span class="en">Data member</span>', 'اسم الطالب، رقم المقرر، قيمة الدرجة'],
        ['فعل', '<span class="en">Member function</span>', 'يسجل، يحصل على'],
        ['علاقة بين كيانين', 'علاقة بين classes', 'الطالب يسجل في مقرر، المقرر له مدرس']
      ]},
      { t: 'callout', k: 'warn', title: 'احذر', h: 'ليس كل اسم يستحق class. «اسم الطالب» مجرد <code>string</code> داخل <code>Student</code>. اسأل: هل لهذا الشيء حالة وسلوك مستقلان؟ إن لم يكن فهو غالبًا data member.' },
      { t: 'h3', h: 'لماذا يهم هذا؟' },
      { t: 'p', h: 'جودة البرنامج تتحدد غالبًا قبل كتابة سطر الكود الأول، عند اختيار الكائنات الصحيحة. التصميم السيئ يصعب إصلاحه لاحقًا، والتصميم الجيد يجعل الكود يبدو كأنه يكتب نفسه.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'object-anatomy', title: 'تشريح الكائن Car', cap: 'الكائن يجمع الحالة والسلوك، ويستقبل الرسائل من الكود الخارجي.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'كائن بحالة وسلوك', code: String.raw`#include <iostream>
using namespace std;

class Car {
public:
    int speed = 0;

    void accelerate() { speed += 10; }
    void brake()      { speed = (speed >= 10) ? speed - 10 : 0; }
};

int main() {
    Car car1;
    car1.accelerate();
    car1.accelerate();
    car1.brake();
    cout << car1.speed << endl;
}`,
        output: '10',
        steps: ['الحالة: <code>speed</code> تبدأ من 0.', 'السلوك: <code>accelerate</code> و<code>brake</code> يعدّلان الحالة.', 'بعد تسريعتين (20) وفرملة واحدة (−10) تصبح السرعة 10.'],
        why: 'قاعدة «السرعة لا تقل عن صفر» وُضعت داخل <code>brake()</code> فلا تتكرر في كل مكان.',
        notes: ['<code>speed</code> هنا public للتبسيط فقط، وسنحميه قريبًا.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'هوية الكائنات: الأسماء والعناوين', code: String.raw`#include <iostream>
using namespace std;

class Point { public: int x = 0, y = 0; };

int main() {
    Point p1, p2;                    // قيمتهما متطابقة (0,0)
    cout << boolalpha;
    cout << (&p1 == &p2) << endl;    // هل هما نفس الكائن؟
    cout << (p1.x == p2.x && p1.y == p2.y) << endl;   // هل قيمهما متساوية؟
}`,
        output: 'false\ntrue',
        steps: ['<code>&p1</code> هو عنوان الكائن في الذاكرة، وهو ما يمثل هويته.', 'العنوانان مختلفان فالكائنان مختلفان، رغم تطابق القيم.', 'تساوي القيم لا يعني تساوي الهوية.'],
        why: 'التمييز بين «نفس الكائن» و«كائنين متساويين» مهم جدًا لاحقًا عند النسخ والمؤشرات.' },
      { t: 'code', level: 'ADVANCED', title: 'كائنات تتعاون عبر الرسائل', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Engine {
    bool running = false;
public:
    void start() { running = true; }
    void stop()  { running = false; }
    bool isRunning() const { return running; }
};

class Car {
    string model;
    Engine engine;                    // Car "يملك" Engine
public:
    explicit Car(string m) : model(std::move(m)) {}
    void drive() {
        if (!engine.isRunning()) engine.start();     // رسالة إلى كائن آخر
        cout << model << " is driving" << endl;
    }
    void park() { engine.stop(); }
    bool engineOn() const { return engine.isRunning(); }
};

int main() {
    Car c("Corolla");
    c.drive();
    cout << boolalpha << c.engineOn() << endl;
    c.park();
    cout << c.engineOn() << endl;
}`,
        output: 'Corolla is driving\ntrue\nfalse',
        steps: ['<code>Car</code> لا يعرف كيف يعمل المحرك؛ يرسل له فقط <code>start()</code> و<code>stop()</code>.', 'حالة المحرك (<code>running</code>) private داخل <code>Engine</code>، فلا يعدّلها أحد خارجه.', 'هذه علاقة <span class="en">Composition</span> (Car يحتوي Engine)، سنفصّلها في الوحدة الخامسة.'],
        why: 'كل كائن مسؤول عن نفسه. لو غيّرنا طريقة عمل المحرك داخليًا فلن يتغير <code>Car</code>.',
        notes: ['<code>std::move</code> تحتاج <code>&lt;utility&gt;</code> رسميًا، وهي تأتي عمليًا مع <code>&lt;string&gt;</code> لكن الأفضل تضمينها صراحة في المشاريع الحقيقية.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'Identity مقابل Equality', head: ['', 'Identity (الهوية)', 'Equality (التساوي)'], rows: [
        ['السؤال', 'هل هما نفس الكائن بالضبط؟', 'هل قيم بياناتهما متطابقة؟'],
        ['كيف نفحصه؟', 'مقارنة العناوين <code>&a == &b</code>', 'مقارنة الحقول أو <code>operator==</code>'],
        ['مثال', 'نسختان من نفس الملف', 'ورقتان متطابقتان في المحتوى']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'school', t: 'نظام جامعة', h: 'Student وCourse وTeacher: الطالب «يسجل» والمقرر «يضيف» طالبًا، والرسائل بين الكائنات تعكس الواقع.' },
        { ic: 'hotel', t: 'نظام فندق', h: 'Room وBooking وGuest: الغرفة تعرف إن كانت محجوزة، والحجز يعرف مدته.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Car {
public:
    int speed;
};
// في مكان آخر:
car1.speed = -50;   // سرعة سالبة!`, why: 'البيانات مكشوفة، فأي كود يستطيع وضع قيمة غير منطقية دون أن يعلم الـ class.', right: String.raw`class Car {
    int speed = 0;
public:
    void setSpeed(int s) { speed = (s < 0) ? 0 : s; }
    int getSpeed() const { return speed; }
};`, avoid: 'اجعل البيانات private وتحكم في تغييرها بدوال تتحقق من الصحة.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'عند تحليل أي مشكلة اسأل: ماذا يعرف الكائن؟ وماذا يفعل؟ ومع من يتعاون؟',
        'اجعل الكائن مسؤولًا عن صحة حالته.',
        'اجعل التواصل بين الكائنات عبر دوال، لا عبر الوصول إلى بيانات بعضها.',
        'ابدأ بالكيانات الحقيقية في المشكلة، ولا تخترع classes لا معنى لها.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'كل كائن = <span class="en">Identity</span> + <span class="en">State</span> + <span class="en">Behavior</span>.',
        'الكود الخارجي يرسل رسائل (استدعاء دوال) ولا يعبث بالحالة مباشرة.',
        'الأسماء ← classes، الصفات ← data، الأفعال ← functions.',
        'تساوي القيم لا يعني أنهما نفس الكائن.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'thinking', level: 'مبتدئ', q: 'من الوصف: «<em>يحجز العميل غرفة في فندق لمدة عدة ليالٍ ويدفع الإجمالي</em>»، استخرج الـ classes المرشحة وخصائص كل منها ودالة لكل منها.',
      hint: 'الأسماء: عميل، غرفة، فندق، حجز، دفع. أيها له حالة وسلوك مستقلان؟',
      solution: { h: 'مثال: <code>Guest</code> (name, phone) ، <code>Room</code> (number, pricePerNight, isBooked — book()) ، <code>Booking</code> (guest, room, nights — total()). «الدفع» قد يكون دالة في <code>Booking</code> أو class مستقل إن تعددت طرق الدفع.' } },
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>class Lamp</code> بحالة <code>on</code> (bool) ودوال <code>turnOn()</code> و<code>turnOff()</code> و<code>isOn()</code>، واجعل <code>on</code> private.',
      hint: 'عضو private بقيمة ابتدائية false، ودالة getter من نوع <code>const</code>.',
      solution: { h: 'الحالة مخفية ولا تُغيَّر إلا عبر الدوال.', code: String.raw`class Lamp {
    bool on = false;
public:
    void turnOn()  { on = true; }
    void turnOff() { on = false; }
    bool isOn() const { return on; }
};` } },
    { type: 'analysis', level: 'متقدم', q: 'حلّل الكود: لماذا لا يستطيع <code>Car</code> تغيير <code>running</code> مباشرة، وما الفائدة؟',
      code: String.raw`class Engine { bool running = false; public: void start(){running=true;} bool isRunning() const {return running;} };
class Car { Engine e; public: void go(){ e.start(); } };`,
      hint: 'انظر إلى مستوى الوصول للعضو.',
      solution: { h: 'لأن <code>running</code> private داخل <code>Engine</code>. فائدة ذلك أن <code>Engine</code> وحده يتحكم في شروط تشغيله؛ فإن أضفنا لاحقًا شرط «الوقود موجود» عدّلنا <code>start()</code> فقط ولم نمس <code>Car</code>.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الذي يحدد «هوية» الكائن في C++؟', options: ['قيم بياناته', 'اسم الـ class', 'مكانه (عنوانه) في الذاكرة', 'عدد دواله'], answer: 2,
      explain: 'كل كائن له عنوان فريد في الذاكرة، وهو ما يميزه حتى لو تطابقت قيمه مع كائن آخر.',
      wrong: { 0: 'القيم قد تتطابق بين كائنين مختلفين.', 1: 'كائنات كثيرة تشترك في نفس الـ class.', 3: 'لا علاقة له بالهوية.' } },
    { type: 'mcq', q: 'عند تحويل وصف نصي إلى تصميم، الأفعال في الوصف تتحول غالبًا إلى:', options: ['classes', 'data members', 'member functions', 'namespaces'], answer: 2,
      explain: 'الأفعال (يسجل، يحجز، يدفع) تعبر عن السلوك، أي الدوال العضو.',
      wrong: { 0: 'الأسماء هي المرشحة لتكون classes.', 1: 'الصفات هي data members.', 3: 'لا علاقة لها بالأفعال.' } },
    { type: 'tf', q: 'إذا كانت قيم كائنين متطابقة فهما بالضرورة نفس الكائن.', answer: false, explain: 'تساوي القيم (Equality) يختلف عن تطابق الهوية (Identity)؛ لكل كائن عنوان مختلف.' },
    { type: 'tf', q: 'الأفضل أن يعدّل الكود الخارجي حالة الكائن عبر دوال الكائن لا مباشرةً.', answer: true, explain: 'هذا يتيح للكائن فرض قواعده وحماية صحة حالته.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`class Car {
public:
    int speed = 0;
    void accelerate() { speed += 10; }
    void brake() { speed = (speed >= 10) ? speed - 10 : 0; }
};
int main() {
    Car c;
    c.brake();
    c.accelerate(); c.accelerate(); c.accelerate();
    c.brake();
    cout << c.speed;
}`, options: ['10', '20', '30', '0'], answer: 1,
      explain: 'brake الأولى تبقيها 0، ثم ثلاث تسريعات = 30، ثم فرملة = 20.',
      wrong: { 0: 'هذا لو كانت التسريعات اثنتين.', 2: 'نسيت الفرملة الأخيرة.', 3: 'لن تعود إلى الصفر.' } },
    { type: 'error', q: 'ما المشكلة التصميمية في هذا الـ class؟', code: String.raw`class Account {
public:
    double balance;
};`, options: ['لا يوجد constructor', 'البيانات public فيمكن لأي كود وضع رصيد غير منطقي', 'الاسم Account غير مناسب', 'لا توجد مشكلة'], answer: 1,
      explain: 'كشف البيانات يلغي الحماية، فيستطيع أي كود كتابة <code>balance = -999</code>.',
      wrong: { 0: 'غياب constructor ليس المشكلة المقصودة.', 2: 'الاسم مناسب.', 3: 'توجد مشكلة تصميمية.' } },
    { type: 'complete', q: 'أكمل لجعل الحالة محمية داخل الـ class:', code: String.raw`class Lamp {
____:
    bool on = false;
public:
    void turnOn() { on = true; }
};`, accepted: ['private', 'private:'], explain: 'القسم <code>private</code> يخفي الأعضاء عن الكود الخارجي.' },
    { type: 'analysis', q: 'في هذا الكود، لماذا لا يحتاج <code>Car</code> إلى معرفة كيفية عمل المحرك؟', code: String.raw`class Car { Engine engine; public: void drive(){ engine.start(); } };`,
      options: ['لأن Engine تعمل تلقائيًا', 'لأن Car يرسل رسالة start() ويترك التفاصيل لـ Engine', 'لأن Car يرث من Engine', 'لأن المحرك غير ضروري'], answer: 1,
      explain: 'هذا هو الـ Abstraction والتعاون عبر الرسائل: كل كائن يخفي تفاصيله.',
      wrong: { 0: 'لا شيء يعمل تلقائيًا؛ Car هو من استدعى start().', 2: 'العلاقة هنا Composition وليست وراثة.', 3: 'المحرك ضروري وهو ما يجري استدعاؤه.' } },
    { type: 'thinking', q: 'في وصف «يضيف العميل منتجًا إلى سلته»، أي من التالي أنسب ليكون class مستقلًا؟', options: ['«يضيف»', 'اسم المنتج', 'السلة (Cart)', 'اللون'], answer: 2,
      explain: 'السلة كيان له حالة (المنتجات) وسلوك (إضافة، حذف، حساب الإجمالي).',
      wrong: { 0: 'فعل: يصبح دالة.', 1: 'معلومة: تصبح data member.', 3: 'صفة: data member.' } }
  ]
};
