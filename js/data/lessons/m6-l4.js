/* Module 06 — Lesson 04: Public Inheritance */
window.LESSONS['m6-l4'] = {
  ar: 'الوراثة العامة (Public Inheritance)',
  meta: { min: 35, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'الوراثة العامة <code>class D : public B</code> هي الأكثر استعمالًا والوحيدة التي تعبّر عن <em>is-a</em> حقيقية. فيها تبقى أعضاء الأساس العامة عامة للخارج، والمحمية محمية، والخاصة مخفية. الأهم: يمكن استعمال المشتق حيثما يُطلب الأساس.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['معرفة ماذا يحدث لمستويات الوصول في الوراثة العامة.', 'تحويل مشتق إلى أساس (upcasting) بأمان.', 'تمرير المشتق لدالة تأخذ الأساس.', 'فهم مبدأ الاستبدال (Liskov) كفكرة عملية.', 'التمييز بين وراثة الواجهة وإعادة الاستعمال.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'الوصول في الوراثة العامة', head: ['في الأساس', 'في المشتق (للخارج)'], rows: [
        ['public', 'public'],
        ['protected', 'protected'],
        ['private', 'غير متاح']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'الوراثة العامة = «يمكن استعمال المشتق مكان الأساس». فإن كانت لا تصح فالوراثة غير مناسبة.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'الخارج يرى الأعضاء العامة', code: String.raw`#include <iostream>
using namespace std;

class Base {
public:    int pub = 1;
protected: int pro = 2;
private:   int pri = 3;
public:    int priValue() const { return pri; }
};

class Derived : public Base {
public:
    int sumInside() const { return pub + pro; }   // pro visible inside
};

int main() {
    Derived d;
    cout << d.pub << " " << d.sumInside() << " " << d.priValue() << endl;
    // d.pro  -> error outside; d.pri -> error
}`,
        output: '1 3 3',
        steps: ['<code>pub</code> يبقى عامًا للخارج.', '<code>pro</code> يراه المشتق من الداخل فقط.', '<code>pri</code> لا يُرى إلا عبر دالة الأساس.', 'الناتج: <code>1 3 3</code>.'],
        why: 'الوصول يُحفظ كما هو.' },
      { t: 'h3', h: 'الاستبدال' },
      { t: 'code', level: 'INTERMEDIATE', title: 'مشتق حيث يُطلب الأساس', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Animal {
public:
    string name = "animal";
    string describe() const { return "I am " + name; }
};
class Dog : public Animal {
public:
    Dog() { name = "dog"; }
};

void show(const Animal& a) { cout << a.describe() << endl; }

int main() {
    Dog d;
    show(d);                     // Dog -> const Animal&
    Animal* p = &d;              // Dog* -> Animal*
    cout << p->name << endl;
}`,
        output: 'I am dog\ndog',
        steps: ['<code>show</code> تأخذ مرجعًا للأساس وتقبل المشتق.', 'المؤشر إلى الأساس يمكن أن يشير لمشتق (upcasting).', 'الناتج: <code>I am dog</code> ثم <code>dog</code>.'],
        why: 'هذا التحويل ضمني وآمن في الوراثة العامة.' },
      { t: 'h3', h: 'الاتجاه المعاكس لا يُسمح ضمنيًا' },
      { t: 'code', level: 'ADVANCED', title: 'من الأساس إلى المشتق', code: String.raw`#include <iostream>
using namespace std;

struct Shape { virtual ~Shape() = default; };
struct Circle : Shape { double r = 2; };

int main() {
    Circle c;
    Shape* s = &c;                                  // implicit up
    Circle* back = static_cast<Circle*>(s);         // explicit down (we know the real type)
    cout << back->r << endl;
}`,
        output: '2',
        steps: ['التحويل لأعلى ضمني، ولأسفل يحتاج <code>static_cast</code> صريحًا.', 'نستعمله فقط حين نتأكد من النوع الحقيقي.', 'الناتج: <code>2</code>.'],
        why: '<code>dynamic_cast</code> أكثر أمانًا وسنراه في وحدة التعدد الشكلي.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm6a-hierarchy', title: 'Public Inheritance', cap: 'في الوراثة العامة يحتفظ المشتق بمستويات الوصول كما هي.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'نظام موظفين', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Employee {
public:
    string name;
    explicit Employee(string n) : name(std::move(n)) {}
    double pay() const { return 1000; }
};
class Manager : public Employee {
public:
    using Employee::Employee;
    double bonus() const { return 500; }
};

double total(const vector<const Employee*>& v) {
    double t = 0;
    for (auto* e : v) t += e->pay();
    return t;
}

int main() {
    Employee a("Ali");
    Manager m("Dina");
    cout << total({&a, &m}) << endl;
}`,
        output: '2000',
        steps: ['المدير يُعامل كموظف داخل القائمة.', '<code>using Employee::Employee</code> ترث المُنشئات.'],
        why: 'هذا هو الاستبدال في العمل.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'public مقابل الأنواع الأخرى', head: ['', 'public', 'protected/private'], rows: [
        ['is-a', 'نعم', 'لا'],
        ['upcast ضمني للخارج', 'نعم', 'لا'],
        ['الاستعمال', 'الغالب', 'نادر']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'emp', t: 'موظفون', h: 'Manager كموظف.' },
        { ic: 'shape', t: 'أشكال', h: 'Circle كـ Shape.' },
        { ic: 'ui', t: 'واجهة', h: 'Button كـ Widget.' },
        { ic: 'acct', t: 'حسابات', h: 'Savings كـ Account.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Square : public Rect {};   // ✗ قد يكسر توقعات Rect (setW/setH)`, why: 'المربع لا يحقق سلوك المستطيل كاملًا.', right: String.raw`// صمّم Shape مشتركة ثم Rect وSquare منفصلان`, avoid: 'تحقق من الاستبدال، لا من الاسم فقط.' },
      { t: 'fix', wrong: String.raw`Dog d; Animal a = d;   // ✗ تقطيع (slicing)`, why: 'ينسخ جزء Animal فقط.', right: String.raw`Animal& a = d;   // ✓`, avoid: 'استعمل مرجعًا أو مؤشرًا.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['اجعل الوراثة العامة لعلاقة is-a حقيقية.', 'تحقق من الاستبدال سلوكيًا.', 'مرّر الأساس بمرجع/مؤشر.', 'تجنب التقطيع.', 'لا تغيّر دلالة دالة الأساس في المشتق.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['public يحفظ مستويات الوصول.', 'المشتق يحل محل الأساس.', 'upcast ضمني، downcast صريح.', 'احذر التقطيع.', 'الاستبدال سلوكي لا شكلي.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Protected Inheritance</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>Base</code> بـ <code>hello()</code> و<code>Derived</code> بالوراثة العامة واستدعِها على كائن المشتق.',
      hint: 'public.',
      solution: { h: 'الناتج <code>hello</code>.', code: String.raw`#include <iostream>
using namespace std;

struct Base { void hello() const { cout << "hello" << endl; } };
struct Derived : public Base {};

int main() { Derived().hello(); }` } },
    { type: 'practical', level: 'متوسط',
      q: 'مرّر <code>Dog</code> إلى دالة تأخذ <code>const Animal&amp;</code> واطبع اسمه.',
      hint: 'upcast.',
      solution: { h: 'الناتج <code>rex</code>.', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Animal { string name = "animal"; };
struct Dog : Animal { Dog() { name = "rex"; } };

void show(const Animal& a) { cout << a.name << endl; }

int main() { Dog d; show(d); }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا يُعد <code>Square : public Rectangle</code> مشكلة؟',
      hint: 'الاستبدال.',
      solution: { h: 'لأن المستطيل يسمح بتغيير العرض والارتفاع مستقلين، والمربع لا يستطيع ذلك فيُكسر توقع المستخدم (مخالفة الاستبدال).' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ماذا يحدث لـ public في الوراثة العامة؟',
      options: ['يبقى public', 'يصير private', 'يصير protected', 'يختفي'], answer: 0,
      explain: 'تُحفظ المستويات.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تُحفظ المستويات.', 2: 'هذا الخيار لا يطابق القاعدة. تُحفظ المستويات.', 3: 'هذا الخيار لا يطابق القاعدة. تُحفظ المستويات.' } },
    { type: 'mcq', q: 'ماذا يعني مبدأ الاستبدال؟',
      options: ['المشتق يمكن أن يحل محل الأساس', 'الأساس يحل محل المشتق', 'لا فرق', 'للدوال فقط'], answer: 0,
      explain: 'من دون كسر السلوك.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. من دون كسر السلوك.', 2: 'هذا الخيار لا يطابق القاعدة. من دون كسر السلوك.', 3: 'هذا الخيار لا يطابق القاعدة. من دون كسر السلوك.' } },
    { type: 'tf', q: 'upcast من مشتق إلى أساس ضمني في الوراثة العامة.', answer: true,
      explain: 'آمن.' },
    { type: 'tf', q: 'downcast ضمني دائمًا.', answer: false,
      explain: 'يحتاج cast صريحًا.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct B { int x = 5; };
struct D : public B { int y = 6; };
int main() { D d; B* p = &d; cout << p->x << endl; }`,
      options: ['5', '6', '11', 'خطأ'], answer: 0,
      explain: 'يقرأ x عبر مؤشر الأساس.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. يقرأ x عبر مؤشر الأساس.', 2: 'هذا الخيار لا يطابق القاعدة. يقرأ x عبر مؤشر الأساس.', 3: 'هذا الخيار لا يطابق القاعدة. يقرأ x عبر مؤشر الأساس.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`Dog d;
Animal a = d;   // يفقد جزء Dog`,
      options: ['تقطيع (slicing)', 'لا يُترجم', 'تسريب', 'لا مشكلة'], answer: 0,
      explain: 'ينسخ جزء الأساس فقط.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. ينسخ جزء الأساس فقط.', 2: 'هذا الخيار لا يطابق القاعدة. ينسخ جزء الأساس فقط.', 3: 'هذا الخيار لا يطابق القاعدة. ينسخ جزء الأساس فقط.' } },
    { type: 'complete', q: 'أكمل الوراثة العامة.', code: 'class Dog : ______ Animal {};', accepted: ['public'],
      explain: 'public.' },
    { type: 'analysis', q: 'لماذا يُعد استبدال المربع بالمستطيل مشكلة؟',
      options: ['يكسر سلوك المستطيل المتوقع', 'لأنه أصغر', 'لأنه أبطأ', 'لأنه private'], answer: 0,
      explain: 'مخالفة الاستبدال.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. مخالفة الاستبدال.', 2: 'هذا الخيار لا يطابق القاعدة. مخالفة الاستبدال.', 3: 'هذا الخيار لا يطابق القاعدة. مخالفة الاستبدال.' } },
    { type: 'thinking', q: 'متى تُفضل وراثة الواجهة؟',
      options: ['حين نريد التعامل مع المشتقات عبر الأساس', 'للتوفير فقط', 'لتغيير الأسماء', 'لإخفاء الأعضاء'], answer: 0,
      explain: 'هذا جوهر public.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. هذا جوهر public.', 2: 'هذا الخيار لا يطابق القاعدة. هذا جوهر public.', 3: 'هذا الخيار لا يطابق القاعدة. هذا جوهر public.' } }
  ]
};
