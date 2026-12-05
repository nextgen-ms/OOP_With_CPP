/* Module 06 — Lesson 08: Multilevel Inheritance */
window.LESSONS['m6-l8'] = {
  ar: 'الوراثة متعددة المستويات (Multilevel Inheritance)',
  meta: { min: 30, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'في الوراثة متعددة المستويات يرث صنف من صنف يرث بدوره من آخر: <code>C : B : A</code>. يحصل <code>C</code> على أعضاء <code>B</code> و<code>A</code> معًا. تفيد في تدرج التخصيص (حيوان ← ثديي ← كلب) لكن العمق الزائد يعقّد الصيانة.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['كتابة سلسلة من ثلاثة مستويات.', 'فهم ترتيب البناء والهدم عبر المستويات.', 'معرفة أن كل مستوى يستدعي مُنشئ الذي قبله فقط.', 'التعرف على مخاطر العمق.', 'اقتراح عمق معقول.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'كل صنف يبني <strong>أساسه المباشر فقط</strong>، والأساس يبني ما قبله. السلسلة تُبنى من الأعلى للأسفل وتُهدم بالعكس.' },
      { t: 'table', cap: 'ترتيب العمليات', head: ['العملية', 'الترتيب'], rows: [
        ['البناء', 'A ثم B ثم C'],
        ['الهدم', 'C ثم B ثم A']
      ] }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'ثلاثة مستويات', code: String.raw`#include <iostream>
using namespace std;

struct Animal { Animal() { cout << "Animal "; } };
struct Mammal : Animal { Mammal() { cout << "Mammal "; } };
struct Dog : Mammal { Dog() { cout << "Dog"; } };

int main() { Dog d; cout << endl; }`,
        output: 'Animal Mammal Dog',
        steps: ['<code>Dog</code> يستدعي <code>Mammal</code> الذي يستدعي <code>Animal</code>.', 'البناء من الأعلى للأسفل.', 'الناتج: <code>Animal Mammal Dog</code>.'],
        why: 'التسلسل ثابت لا يتغير.' },
      { t: 'h3', h: 'الأعضاء عبر المستويات' },
      { t: 'code', level: 'INTERMEDIATE', title: 'أعضاء من كل مستوى', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Animal { string name = "x"; void eat() const { cout << name << " eats" << endl; } };
struct Mammal : Animal { int legs = 4; };
struct Dog : Mammal { void bark() const { cout << name << " barks on " << legs << " legs" << endl; } };

int main() {
    Dog d;
    d.name = "Rex";
    d.eat();
    d.bark();
}`,
        output: 'Rex eats\nRex barks on 4 legs',
        steps: ['<code>Dog</code> يصل إلى <code>name</code> من <code>Animal</code> و<code>legs</code> من <code>Mammal</code>.', 'الناتج: <code>Rex eats</code> ثم <code>Rex barks on 4 legs</code>.'],
        why: 'الوصول لا يتأثر بعمق المستوى.' },
      { t: 'h3', h: 'تمرير المعاملات عبر السلسلة' },
      { t: 'code', level: 'ADVANCED', title: 'كل مستوى يمرر لما فوقه', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Person {
    string name_;
public:
    explicit Person(string n) : name_(std::move(n)) {}
    const string& name() const { return name_; }
};
class Employee : public Person {
    double salary_;
public:
    Employee(string n, double s) : Person(std::move(n)), salary_(s) {}
    double salary() const { return salary_; }
};
class Manager : public Employee {
    int team_;
public:
    Manager(string n, double s, int t) : Employee(std::move(n), s), team_(t) {}
    int team() const { return team_; }
};

int main() {
    Manager m("Dina", 9000, 6);
    cout << m.name() << " " << m.salary() << " " << m.team() << endl;
}`,
        output: 'Dina 9000 6',
        steps: ['<code>Manager</code> يمرر الاسم والراتب إلى <code>Employee</code> الذي يمرر الاسم إلى <code>Person</code>.', 'لا يستدعي <code>Manager</code> مُنشئ <code>Person</code> مباشرة.', 'الناتج: <code>Dina 9000 6</code>.'],
        why: 'كل مستوى يعرف أساسه المباشر فقط.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm6a-hierarchy', title: 'Multilevel Inheritance', cap: 'سلسلة: A ← B ← C، كل مشتق يرث ما قبله.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'مركبات', code: String.raw`#include <iostream>
using namespace std;

struct Vehicle { int wheels = 4; };
struct Car : Vehicle { int doors = 4; };
struct SportsCar : Car { int hp = 400; };

int main() {
    SportsCar s;
    cout << s.wheels << " " << s.doors << " " << s.hp << endl;
}`,
        output: '4 4 400',
        steps: ['السيارة الرياضية تحمل خصائص كل المستويات.'],
        why: 'مناسب لتدرج حقيقي.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'الفائدة والتكلفة', head: ['الفائدة', 'التكلفة'], rows: [
        ['تدرج منطقي', 'عمق يعقّد الفهم'],
        ['إعادة استعمال تراكمية', 'تغيير في الأعلى يؤثر على الجميع'],
        ['تخصيص تدريجي', 'صعوبة تتبع من أين جاء العضو']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'ani', t: 'أحياء', h: 'Animal ← Mammal ← Dog.' },
        { ic: 'veh', t: 'مركبات', h: 'Vehicle ← Car ← SportsCar.' },
        { ic: 'emp', t: 'موظفون', h: 'Person ← Employee ← Manager.' },
        { ic: 'ui', t: 'واجهة', h: 'Widget ← Button ← IconButton.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class A {}; class B : A {}; class C : B {}; class D : C {}; class E : D {};   // ✗ عمق مبالغ`, why: 'يصعب فهمه وتغييره.', right: String.raw`// قلّل المستويات وفضّل التركيب`, avoid: 'اجعل العمق 3 كحد أقصى غالبًا.' },
      { t: 'fix', wrong: String.raw`Manager(string n) : Person(n) {}   // ✗ تخطّى Employee`, why: 'الأساس المباشر هو Employee.', right: String.raw`Manager(string n, double s) : Employee(n, s) {}   // ✓`, avoid: 'استدعِ أساسك المباشر.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['اجعل العمق صغيرًا.', 'كل مستوى يمثل is-a حقيقية.', 'استدعِ الأساس المباشر فقط.', 'وثّق السلسلة.', 'فكّر في التركيب عند الشك.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['السلسلة C ← B ← A.', 'البناء من الأعلى والهدم بالعكس.', 'كل مستوى يرى أعضاء ما فوقه.', 'العمق الزائد مضر.', 'الأساس المباشر هو المسؤول.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Multiple Inheritance</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'أنشئ سلسلة A ← B ← C تطبع كل مُنشئ حرفه.',
      hint: 'ترتيب.',
      solution: { h: 'الناتج <code>ABC</code>.', code: String.raw`#include <iostream>
using namespace std;

struct A { A() { cout << "A"; } };
struct B : A { B() { cout << "B"; } };
struct C : B { C() { cout << "C"; } };

int main() { C c; cout << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'في <code>Person ← Employee ← Manager</code> اطبع الاسم والراتب.',
      hint: 'تمرير المعاملات.',
      solution: { h: 'الناتج <code>Dina 9000</code>.', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Person { string name; Person(string n) : name(n) {} };
struct Employee : Person { double sal; Employee(string n, double s) : Person(n), sal(s) {} };
struct Manager : Employee { Manager(string n, double s) : Employee(n, s) {} };

int main() { Manager m("Dina", 9000); cout << m.name << " " << m.sal << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'ما خطورة سلسلة وراثة بعمق 6؟',
      hint: 'الصيانة.',
      solution: { h: 'تغيير في صنف أعلى قد يكسر كل ما تحته، ويصعب معرفة مصدر كل عضو، وتصبح الأصناف السفلى مرتبطة بتفاصيل كثيرة.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما ترتيب البناء في A ← B ← C؟',
      options: ['A ثم B ثم C', 'C ثم B ثم A', 'B ثم A ثم C', 'عشوائي'], answer: 0,
      explain: 'من الأعلى.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. من الأعلى.', 2: 'هذا الخيار لا يطابق القاعدة. من الأعلى.', 3: 'هذا الخيار لا يطابق القاعدة. من الأعلى.' } },
    { type: 'mcq', q: 'من يستدعي مُنشئ A؟',
      options: ['B', 'C', 'main', 'لا أحد'], answer: 0,
      explain: 'الأساس المباشر لـ A هو B (B هو المشتق منه).',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. الأساس المباشر لـ A هو B (B هو المشتق منه).', 2: 'هذا الخيار لا يطابق القاعدة. الأساس المباشر لـ A هو B (B هو المشتق منه).', 3: 'هذا الخيار لا يطابق القاعدة. الأساس المباشر لـ A هو B (B هو المشتق منه).' } },
    { type: 'tf', q: 'كل مستوى يستدعي مُنشئ الأساس المباشر.', answer: true,
      explain: 'نعم.' },
    { type: 'tf', q: 'العمق الكبير دائمًا أفضل.', answer: false,
      explain: 'يصعّب الصيانة.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct A { A() { cout << "1"; } };
struct B : A { B() { cout << "2"; } };
struct C : B { C() { cout << "3"; } ~C() { cout << "c"; } };
int main() { { C c; } cout << endl; }`,
      options: ['123c', '321c', '12c3', 'c123'], answer: 0,
      explain: 'بناء ثم هدم المشتق.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. بناء ثم هدم المشتق.', 2: 'هذا الخيار لا يطابق القاعدة. بناء ثم هدم المشتق.', 3: 'هذا الخيار لا يطابق القاعدة. بناء ثم هدم المشتق.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`struct A { A(int) {} };
struct B : A {};
B b;`,
      options: ['لا مُنشئ افتراضي في A', 'لأن struct', 'لأن B', 'لا خطأ'], answer: 0,
      explain: 'يجب تمرير معامل.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. يجب تمرير معامل.', 2: 'هذا الخيار لا يطابق القاعدة. يجب تمرير معامل.', 3: 'هذا الخيار لا يطابق القاعدة. يجب تمرير معامل.' } },
    { type: 'complete', q: 'أكمل تمرير المعامل.', code: 'Manager(string n) : ______(n) {}', accepted: ['Employee'],
      explain: 'الأساس المباشر.' },
    { type: 'analysis', q: 'لماذا نتجنب العمق الزائد؟',
      options: ['صعوبة الفهم والصيانة', 'بطء مباشر', 'عدم الترجمة', 'قلة الأعضاء'], answer: 0,
      explain: 'اقتران كبير.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. اقتران كبير.', 2: 'هذا الخيار لا يطابق القاعدة. اقتران كبير.', 3: 'هذا الخيار لا يطابق القاعدة. اقتران كبير.' } },
    { type: 'thinking', q: 'أي تصميم مناسب لسلسلة؟',
      options: ['تدرج is-a واضح', 'أي صنفين', 'مشاركة كود فقط', 'عشوائي'], answer: 0,
      explain: 'is-a في كل مستوى.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. is-a في كل مستوى.', 2: 'هذا الخيار لا يطابق القاعدة. is-a في كل مستوى.', 3: 'هذا الخيار لا يطابق القاعدة. is-a في كل مستوى.' } }
  ]
};
