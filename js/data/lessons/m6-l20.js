/* Module 06 — Lesson 20: Virtual Inheritance */
window.LESSONS['m6-l20'] = {
  ar: 'الوراثة الافتراضية (Virtual Inheritance)',
  meta: { min: 35, level: 'متقدم' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'الوراثة الافتراضية <code>class B : virtual A</code> تجعل كل المشتقات من <code>A</code> عبر <code>virtual</code> تتشارك <strong>نسخة واحدة</strong> منه. عندها يُحل غموض الماسة. ثمنها: تعقيد في البناء (المشتق الأخير هو من يبني الأساس الافتراضي) وتكلفة صغيرة في الوصول.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['كتابة <code>virtual</code> في الأساسين الوسيطين.', 'فهم أن الصنف الأخير يبني الأساس الافتراضي.', 'رؤية نتيجة نسخة واحدة.', 'تمرير معاملات للأساس الافتراضي.', 'معرفة تكلفتها.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'callout', k: 'key', title: 'قاعدة', h: '<code>virtual</code> تُكتب عند الوسيطين <code>B</code> و<code>C</code> (لا عند <code>D</code>)، والصنف الأخير الأكثر اشتقاقًا <code>D</code> هو المسؤول عن بناء <code>A</code>.' },
      { t: 'table', cap: 'قبل وبعد', head: ['', 'بلا virtual', 'virtual'], rows: [
        ['نسخ A', '2', '1'],
        ['b.v', 'غامض', 'واضح'],
        ['من يبني A', 'كل وسيط', 'الأكثر اشتقاقًا']
      ] }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'نسخة واحدة', code: String.raw`#include <iostream>
using namespace std;

struct Animal { int age = 0; };
struct Mammal : virtual Animal {};
struct Winged : virtual Animal {};
struct Bat : Mammal, Winged {};

int main() {
    Bat b;
    b.age = 4;
    cout << b.Mammal::age << " " << b.Winged::age << " " << b.age << endl;
}`,
        output: '4 4 4',
        steps: ['<code>age</code> واحدة مشتركة.', 'لا غموض في <code>b.age</code>.', 'الناتج: <code>4 4 4</code>.'],
        why: 'نسخة واحدة تُرى من كل المسارات.' },
      { t: 'h3', h: 'ترتيب البناء' },
      { t: 'code', level: 'INTERMEDIATE', title: 'الأساس الافتراضي أولًا', code: String.raw`#include <iostream>
using namespace std;

struct A { A() { cout << "A "; } };
struct B : virtual A { B() { cout << "B "; } };
struct C : virtual A { C() { cout << "C "; } };
struct D : B, C { D() { cout << "D"; } };

int main() { D d; cout << endl; }`,
        output: 'A B C D',
        steps: ['الأساس الافتراضي يُبنى مرة واحدة وأولًا.', 'ثم <code>B</code> ثم <code>C</code> ثم <code>D</code>.', 'الناتج: <code>A B C D</code>.'],
        why: 'مختلف عن الماسة بلا virtual.' },
      { t: 'h3', h: 'تمرير المعاملات' },
      { t: 'code', level: 'ADVANCED', title: 'D يبني A', code: String.raw`#include <iostream>
using namespace std;

struct A {
    int id;
    explicit A(int i) : id(i) { cout << "A(" << id << ") "; }
};
struct B : virtual A { B() : A(1) { cout << "B "; } };      // ignored when B is not most-derived
struct C : virtual A { C() : A(2) { cout << "C "; } };      // ignored too
struct D : B, C { D() : A(99) { cout << "D"; } };           // D initializes A

int main() { D d; cout << " id=" << d.id << endl; }`,
        output: 'A(99) B C D id=99',
        steps: ['الأكثر اشتقاقًا <code>D</code> يهيّئ <code>A</code> مباشرة.', 'تُتجاهل تهيئة <code>A</code> في <code>B</code> و<code>C</code> عند بناء <code>D</code>.', 'الناتج: <code>A(99) B C D id=99</code>.'],
        why: 'لو لم يكن لـ A مُنشئ افتراضي لزم أن يهيئه D صراحة.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm6a-diamond', title: 'Virtual Inheritance', cap: 'virtual تجعل الأساس المشترك نسخة واحدة.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'طالب عامل', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Person { string name; Person(string n) : name(std::move(n)) {} };
struct Student : virtual Person { Student() : Person("?") {} };
struct Worker : virtual Person { Worker() : Person("?") {} };
struct WorkingStudent : Student, Worker { WorkingStudent() : Person("Hala") {} };

int main() { WorkingStudent w; cout << w.name << endl; }`,
        output: 'Hala',
        steps: ['شخص واحد باسم واحد.'],
        why: 'حل الماسة الكلاسيكي.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'التكلفة', head: ['الجانب', 'الأثر'], rows: [
        ['الحجم', 'مؤشر إضافي'],
        ['الوصول', 'عبر مؤشر'],
        ['البناء', 'قواعد أعقد']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'io', t: 'مكتبة', h: 'iostream تستعمله.' },
        { ic: 'person', t: 'أشخاص', h: 'طالب عامل.' },
        { ic: 'ui', t: 'واجهة', h: 'أدوار متعددة.' },
        { ic: 'rare', t: 'نادر', h: 'استعمله بحذر.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`struct D : virtual B, virtual C {};   // ✗ مكان virtual خطأ`, why: 'virtual تكون عند الوسيطين.', right: String.raw`struct B : virtual A {}; struct C : virtual A {};   // ✓`, avoid: 'ضعها عند الوراثة من A.' },
      { t: 'fix', wrong: String.raw`struct D : B, C { D() : B(1), C(2) {} };   // ✗ ولا A(…)`, why: 'الأكثر اشتقاقًا يهيئ A.', right: String.raw`D() : A(5), B(), C() {}   // ✓`, avoid: 'استدعِ مُنشئ A.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['استعملها فقط عند الحاجة.', 'فضّل الواجهات.', 'اجعل الأساس الافتراضي بمُنشئ افتراضي.', 'وثّق الهرم.', 'اختبر البناء بالطباعة.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['virtual تجعل الأساس نسخة واحدة.', 'تُكتب عند الوسيطين.', 'الأكثر اشتقاقًا يبني الأساس.', 'تكلفة بسيطة.', 'الواجهات أبسط.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">When to Use Inheritance</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'أصلح الماسة بـ virtual واطبع حجم الكائن.',
      hint: 'virtual.',
      solution: { h: 'الناتج <code>age=2</code>.', code: String.raw`#include <iostream>
using namespace std;

struct A { int age = 2; };
struct B : virtual A {}; struct C : virtual A {};
struct D : B, C {};

int main() { D d; cout << "age=" << d.age << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'اطبع ترتيب البناء مع virtual.',
      hint: 'A أولًا.',
      solution: { h: 'الناتج <code>A B C D</code>.', code: String.raw`#include <iostream>
using namespace std;

struct A { A() { cout << "A "; } };
struct B : virtual A { B() { cout << "B "; } };
struct C : virtual A { C() { cout << "C "; } };
struct D : B, C { D() { cout << "D"; } };

int main() { D d; cout << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'من يهيّئ الأساس الافتراضي ذا المُنشئ ذي المعاملات؟',
      hint: 'الأكثر اشتقاقًا.',
      solution: { h: 'الصنف الأكثر اشتقاقًا (D) هو من يستدعي مُنشئ A مباشرة، وتُتجاهل تهيئة الوسيطين.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ماذا تفعل virtual في الوراثة؟',
      options: ['نسخة واحدة من الأساس', 'نسختين', 'تحذف', 'تخفي'], answer: 0,
      explain: 'مشتركة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. مشتركة.', 2: 'هذا الخيار لا يطابق القاعدة. مشتركة.', 3: 'هذا الخيار لا يطابق القاعدة. مشتركة.' } },
    { type: 'mcq', q: 'من يبني الأساس الافتراضي؟',
      options: ['الأكثر اشتقاقًا', 'الوسيط الأول', 'الوسيط الثاني', 'main'], answer: 0,
      explain: 'D.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. D.', 2: 'هذا الخيار لا يطابق القاعدة. D.', 3: 'هذا الخيار لا يطابق القاعدة. D.' } },
    { type: 'tf', q: 'virtual تُكتب عند الوسيطين.', answer: true,
      explain: 'نعم.' },
    { type: 'tf', q: 'الوراثة الافتراضية بلا تكلفة.', answer: false,
      explain: 'تكلفة بسيطة.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct A { A() { cout << "A"; } };
struct B : virtual A { B() { cout << "B"; } };
struct C : virtual A { C() { cout << "C"; } };
struct D : B, C { D() { cout << "D"; } };
int main() { D d; cout << endl; }`,
      options: ['ABCD', 'ABACD', 'DCBA', 'ABDC'], answer: 0,
      explain: 'A مرة واحدة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. A مرة واحدة.', 2: 'هذا الخيار لا يطابق القاعدة. A مرة واحدة.', 3: 'هذا الخيار لا يطابق القاعدة. A مرة واحدة.' } },
    { type: 'error', q: 'لماذا لا يُترجم؟', code: String.raw`struct A { A(int) {} };
struct B : virtual A { B() : A(1) {} };
struct C : virtual A { C() : A(2) {} };
struct D : B, C {};
D d;`,
      options: ['D لم يهيّئ A', 'لأن struct', 'لأن int', 'لا خطأ'], answer: 0,
      explain: 'D مسؤول.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. D مسؤول.', 2: 'هذا الخيار لا يطابق القاعدة. D مسؤول.', 3: 'هذا الخيار لا يطابق القاعدة. D مسؤول.' } },
    { type: 'complete', q: 'أكمل.', code: 'struct B : ______ A {};', accepted: ['virtual'],
      explain: 'virtual.' },
    { type: 'analysis', q: 'لماذا تعقّد virtual البناء؟',
      options: ['الأكثر اشتقاقًا يبني الأساس', 'هي بطيئة', 'تحذف المُنشئات', 'تخفي الأعضاء'], answer: 0,
      explain: 'استثناء من القاعدة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. استثناء من القاعدة.', 2: 'هذا الخيار لا يطابق القاعدة. استثناء من القاعدة.', 3: 'هذا الخيار لا يطابق القاعدة. استثناء من القاعدة.' } },
    { type: 'thinking', q: 'متى تستحق virtual؟',
      options: ['حين تضطر لأساس مشترك ببيانات', 'دائمًا', 'أبدًا', 'للثوابت'], answer: 0,
      explain: 'نادرًا.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. نادرًا.', 2: 'هذا الخيار لا يطابق القاعدة. نادرًا.', 3: 'هذا الخيار لا يطابق القاعدة. نادرًا.' } }
  ]
};
