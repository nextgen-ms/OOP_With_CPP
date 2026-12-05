/* Module 06 — Lesson 05: Protected Inheritance */
window.LESSONS['m6-l5'] = {
  ar: 'الوراثة المحمية (Protected Inheritance)',
  meta: { min: 30, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'في <code>class D : protected B</code> تصير أعضاء الأساس العامة <strong>محمية</strong> داخل <code>D</code>. فيراها <code>D</code> ومشتقاته، لكن الخارج لا يرى أن <code>D</code> مشتق من <code>B</code>. وهي نادرة الاستعمال، لكن فهمها يكمّل صورة التحكم في الوصول.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['معرفة أثر <code>protected</code> على أعضاء الأساس العامة.', 'تفسير لماذا لا يعمل upcast من الخارج.', 'التمييز بين مستوى المشتق ومستوى المشتق الثاني.', 'معرفة متى تُستعمل (نادرًا).', 'مقارنتها بـ public وprivate.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'الوصول في الوراثة المحمية', head: ['في الأساس', 'في المشتق'], rows: [
        ['public', 'protected'],
        ['protected', 'protected'],
        ['private', 'غير متاح']
      ] },
      { t: 'callout', k: 'warn', title: 'تنبيه', h: 'لأن الخارج لا يرى الوراثة، فـ <code>Base* p = &derived;</code> ممنوع خارج الصنف. لذلك لا تعبّر المحمية عن is-a للجميع.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'الخارج لا يرى أعضاء الأساس', code: String.raw`#include <iostream>
using namespace std;

class Engine {
public:
    int rpm = 800;
    void rev() { rpm += 100; }
};

class Car : protected Engine {
public:
    void start() { rev(); cout << "rpm " << rpm << endl; }   // inside: allowed
};

int main() {
    Car c;
    c.start();
    // c.rev();   // error: rev is protected inside Car
}`,
        output: 'rpm 900',
        steps: ['<code>Car</code> يستعمل <code>rev</code> و<code>rpm</code> من الداخل.', 'الخارج لا يستطيع استدعاء <code>c.rev()</code>.', 'الناتج: <code>rpm 900</code>.'],
        why: 'الواجهة العامة لـ <code>Car</code> تقتصر على <code>start</code>.' },
      { t: 'h3', h: 'المشتقات تواصل الرؤية' },
      { t: 'code', level: 'INTERMEDIATE', title: 'مشتق من المشتق', code: String.raw`#include <iostream>
using namespace std;

class A { public: int v = 7; };
class B : protected A {};
class C : public B {
public:
    int read() const { return v; }     // v is protected in B, visible to C
};

int main() {
    C c;
    cout << c.read() << endl;
}`,
        output: '7',
        steps: ['<code>v</code> صار protected في <code>B</code>.', '<code>C</code> يرثه محميًا فيصل إليه.', 'الناتج: <code>7</code>.'],
        why: 'لو كانت private لما رآها <code>C</code>.' },
      { t: 'h3', h: 'لا upcast من الخارج' },
      { t: 'code', level: 'ADVANCED', title: 'التحويل داخل الصنف مسموح', code: String.raw`#include <iostream>
using namespace std;

struct Base { virtual ~Base() = default; int id = 42; };

class Hidden : protected Base {
public:
    Base* asBase() { return this; }     // allowed inside Hidden
};

int main() {
    Hidden h;
    Base* b = h.asBase();               // explicit gateway
    cout << b->id << endl;
}`,
        output: '42',
        steps: ['التحويل الضمني متاح داخل <code>Hidden</code> فقط.', 'نفتح بوابة صريحة <code>asBase</code> عند الحاجة.', 'الناتج: <code>42</code>.'],
        why: 'هذا يُظهر أن العلاقة سر داخلي.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm6a-hierarchy', title: 'Protected Inheritance', cap: 'الوراثة المحمية تخفي علاقة الأساس عن الخارج وتبقيها للمشتقات.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'ماكينة بمحرك', code: String.raw`#include <iostream>
using namespace std;

class Motor {
public:
    void spin() const { cout << "spin" << endl; }
};
class Fan : protected Motor {
public:
    void on() const { spin(); }
};

int main() { Fan f; f.on(); }`,
        output: 'spin',
        steps: ['<code>Fan</code> يستعمل المحرك داخليًا.', 'لا يريد أن يظهر كمحرك للخارج.'],
        why: 'التركيب هنا غالبًا أوضح من المحمية.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'الأنواع الثلاثة', head: ['', 'public', 'protected', 'private'], rows: [
        ['public الأساس يصير', 'public', 'protected', 'private'],
        ['is-a للخارج', 'نعم', 'لا', 'لا'],
        ['الاستعمال', 'الغالب', 'نادر', 'نادر (تنفيذ)']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'lab', t: 'داخلي', h: 'تفاصيل تنفيذ للمشتقات فقط.' },
        { ic: 'legacy', t: 'موروث', h: 'صنف قديم لا نريد كشفه.' },
        { ic: 'hier', t: 'سلسلة', h: 'مشتقات تحتاج أعضاء الأساس.' },
        { ic: 'warn', t: 'نادر', h: 'التركيب غالبًا أفضل.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Car : protected Engine {};
Engine* e = &car;   // ✗ من الخارج`, why: 'الخارج لا يرى الوراثة.', right: String.raw`class Car { Engine e_; };   // ✓ أو public إن كانت is-a`, avoid: 'اختر التركيب أو public.' },
      { t: 'fix', wrong: String.raw`class A : protected B {};  // نية is-a`, why: 'المحمية لا تعبّر عن is-a للجميع.', right: String.raw`class A : public B {};   // ✓`, avoid: 'استعمل public لـ is-a.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['فضّل التركيب على المحمية.', 'استعملها حين تريد إخفاء العلاقة عن الخارج مع إبقائها للمشتقات.', 'وثّق سبب الاختيار.', 'لا تعتمد على upcast مع المحمية.', 'راجع التصميم إن احتجتها كثيرًا.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['public في الأساس يصير protected.', 'الخارج لا يرى العلاقة.', 'المشتقات تراها.', 'لا is-a للجميع.', 'التركيب غالبًا أوضح.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Private Inheritance</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اجعل <code>Car</code> يرث <code>Engine</code> وراثة محمية، وأضف <code>go()</code> تستدعي <code>rev()</code>.',
      hint: 'protected.',
      solution: { h: 'الناتج <code>vroom</code>.', code: String.raw`#include <iostream>
using namespace std;

struct Engine { void rev() const { cout << "vroom" << endl; } };
struct Car : protected Engine { void go() const { rev(); } };

int main() { Car().go(); }` } },
    { type: 'practical', level: 'متوسط',
      q: 'أضف صنفًا ثالثًا يرث <code>Car</code> علنًا واستدعِ <code>rev</code> من داخله.',
      hint: 'المشتقات ترى protected.',
      solution: { h: 'الناتج <code>vroom</code>.', code: String.raw`#include <iostream>
using namespace std;

struct Engine { void rev() const { cout << "vroom" << endl; } };
struct Car : protected Engine {};
struct Taxi : Car { void run() const { rev(); } };

int main() { Taxi().run(); }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا يمنع المترجم <code>Engine* e = &car;</code> من الخارج مع الوراثة المحمية؟',
      hint: 'العلاقة غير مرئية.',
      solution: { h: 'لأن الوراثة المحمية تُخفي حقيقة أن Car مشتق من Engine عن الخارج، فلا يسمح بالتحويل الضمني لأن الخارج لا يعرف هذه العلاقة.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ماذا يصير public الأساس في الوراثة المحمية؟',
      options: ['protected', 'public', 'private', 'مختفٍ'], answer: 0,
      explain: 'يصير محميًا.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. يصير محميًا.', 2: 'هذا الخيار لا يطابق القاعدة. يصير محميًا.', 3: 'هذا الخيار لا يطابق القاعدة. يصير محميًا.' } },
    { type: 'mcq', q: 'من يرى الأعضاء الموروثة محميًا؟',
      options: ['المشتق ومشتقاته', 'الجميع', 'لا أحد', 'الأساس فقط'], answer: 0,
      explain: 'محمية.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. محمية.', 2: 'هذا الخيار لا يطابق القاعدة. محمية.', 3: 'هذا الخيار لا يطابق القاعدة. محمية.' } },
    { type: 'tf', q: 'الوراثة المحمية تعبّر عن is-a للجميع.', answer: false,
      explain: 'لا.' },
    { type: 'tf', q: 'يمكن للمشتق من المشتق قراءة الأعضاء الموروثة محميًا.', answer: true,
      explain: 'protected.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct A { int v = 3; };
struct B : protected A {};
struct C : B { int f() const { return v * 2; } };
int main() { cout << C().f() << endl; }`,
      options: ['6', '3', 'خطأ', '0'], answer: 0,
      explain: 'C يرى v المحمية.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. C يرى v المحمية.', 2: 'هذا الخيار لا يطابق القاعدة. C يرى v المحمية.', 3: 'هذا الخيار لا يطابق القاعدة. C يرى v المحمية.' } },
    { type: 'error', q: 'لماذا خطأ الترجمة؟', code: String.raw`struct E { void f() {} };
struct C : protected E {};
int main() { C c; c.f(); }`,
      options: ['f صارت protected', 'لأن struct', 'لأن main', 'لا خطأ'], answer: 0,
      explain: 'الخارج لا يرى.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. الخارج لا يرى.', 2: 'هذا الخيار لا يطابق القاعدة. الخارج لا يرى.', 3: 'هذا الخيار لا يطابق القاعدة. الخارج لا يرى.' } },
    { type: 'complete', q: 'أكمل.', code: 'class Car : ______ Engine {};', accepted: ['protected'],
      explain: 'protected.' },
    { type: 'analysis', q: 'ما البديل الأوضح غالبًا للمحمية؟',
      options: ['التركيب', 'public', 'friend', 'static'], answer: 0,
      explain: 'عضو بدل وراثة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. عضو بدل وراثة.', 2: 'هذا الخيار لا يطابق القاعدة. عضو بدل وراثة.', 3: 'هذا الخيار لا يطابق القاعدة. عضو بدل وراثة.' } },
    { type: 'thinking', q: 'لماذا لا upcast من الخارج؟',
      options: ['الخارج لا يعرف العلاقة', 'لأنه بطيء', 'لأن الأساس خاص', 'لأن المشتق ثابت'], answer: 0,
      explain: 'العلاقة مخفية.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. العلاقة مخفية.', 2: 'هذا الخيار لا يطابق القاعدة. العلاقة مخفية.', 3: 'هذا الخيار لا يطابق القاعدة. العلاقة مخفية.' } }
  ]
};
