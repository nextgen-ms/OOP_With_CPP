/* Module 06 — Lesson 02: Base Class and Derived Class */
window.LESSONS['m6-l2'] = {
  ar: 'الصنف الأساسي والمشتق (Base Class and Derived Class)',
  meta: { min: 35, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'في كل وراثة طرفان: <strong>الصنف الأساسي</strong> (<span class="en">Base</span>) الذي يعرّف المشترك، و<strong>المشتق</strong> (<span class="en">Derived</span>) الذي يرث ويخصص. في هذا الدرس نتعمق: ماذا يحتوي كائن المشتق في الذاكرة؟ كيف نبني جزء الأساس؟ وماذا يرى المشتق من أعضاء الأساس؟' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['فهم أن كائن المشتق يحتوي جزءًا من الأساس.', 'تمرير معاملات إلى مُنشئ الأساس.', 'معرفة ما يراه المشتق (public وprotected) وما لا يراه (private).', 'استعمال <code>protected</code> للأعضاء المخصصة للمشتقات.', 'قراءة <code>sizeof</code> للمشتق مقابل الأساس.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'ما يراه المشتق', head: ['عضو في الأساس', 'المشتق يراه؟', 'الخارج يراه؟'], rows: [
        ['public', 'نعم', 'نعم'],
        ['protected', 'نعم', 'لا'],
        ['private', 'لا', 'لا']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'كائن المشتق <strong>يحتوي فعلًا</strong> على كائن فرعي من الأساس، لكن أعضاء الأساس الخاصة تبقى مخفية حتى عن المشتق.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'الجزء الأساسي داخل المشتق' },
      { t: 'code', level: 'BASIC', title: 'sizeof', code: String.raw`#include <iostream>
using namespace std;

struct Base { int a; int b; };
struct Derived : Base { int c; };

int main() {
    cout << sizeof(Base) << " " << sizeof(Derived) << endl;
}`,
        output: '8 12',
        steps: ['<code>Base</code> يحتوي <code>int</code> اثنين.', '<code>Derived</code> يحتوي جزء Base ثم <code>c</code> فيزيد 4 بايت.', 'الناتج على الأنظمة الشائعة: <code>8 12</code>.'],
        why: 'المشتق = الأساس + إضافاته.' },
      { t: 'h3', h: 'بناء جزء الأساس' },
      { t: 'code', level: 'INTERMEDIATE', title: 'تمرير معاملات للأساس', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Person {
    string name_;
public:
    explicit Person(string n) : name_(std::move(n)) {}
    const string& name() const { return name_; }
};

class Student : public Person {
    int year_;
public:
    Student(string n, int y) : Person(std::move(n)), year_(y) {}   // build the Base part first
    void print() const { cout << name() << " year " << year_ << endl; }
};

int main() { Student("Nada", 2).print(); }`,
        output: 'Nada year 2',
        steps: ['<code>Person(std::move(n))</code> في قائمة التهيئة تبني جزء الأساس.', '<code>name_</code> خاص في الأساس فيصل إليه المشتق عبر <code>name()</code>.', 'الناتج: <code>Nada year 2</code>.'],
        why: 'لو لم يكن للأساس مُنشئ افتراضي فلازم تستدعي مُنشئه صراحة.' },
      { t: 'h3', h: 'protected للمشتقات' },
      { t: 'code', level: 'ADVANCED', title: 'protected مقابل private', code: String.raw`#include <iostream>
using namespace std;

class Account {
protected:
    double balance_ = 100;      // derived classes may touch
private:
    int pin_ = 1234;            // nobody but Account
public:
    int pinHint() const { return pin_ % 100; }
};

class Savings : public Account {
public:
    void addInterest() { balance_ *= 1.1; }
    double balance() const { return balance_; }
};

int main() {
    Savings s;
    s.addInterest();
    cout << s.balance() << " " << s.pinHint() << endl;
}`,
        output: '110 34',
        steps: ['<code>Savings</code> عدّل <code>balance_</code> لأنه protected.', '<code>pin_</code> private فلا يراه <code>Savings</code> إلا عبر دالة الأساس العامة.', 'الناتج: <code>110 34</code>.'],
        why: 'protected يوسّع واجهة الأساس نحو المشتقات؛ استعمله بحذر.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm6a-hierarchy', title: 'Base Class and Derived Class', cap: 'الأساس في الأعلى والمشتقات تحته.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'شكل ومستطيل', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Shape {
    string name_;
public:
    explicit Shape(string n) : name_(std::move(n)) {}
    const string& name() const { return name_; }
};

class Rect : public Shape {
    double w_, h_;
public:
    Rect(double w, double h) : Shape("rect"), w_(w), h_(h) {}
    double area() const { return w_ * h_; }
};

int main() {
    Rect r(3, 4);
    cout << r.name() << " " << r.area() << endl;
}`,
        output: 'rect 12',
        steps: ['<code>Rect</code> يمرر الاسم الثابت للأساس.'],
        why: 'المشتق يحدد ما يعطيه للأساس.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'Base مقابل Derived', head: ['', 'Base', 'Derived'], rows: [
        ['يُبنى', 'أولًا', 'ثانيًا'],
        ['يعرف المشتق؟', 'لا', 'يعرف الأساس'],
        ['يحتوي', 'المشترك', 'الأساس + الخاص']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'person', t: 'أشخاص', h: 'Student و Teacher من Person.' },
        { ic: 'bank', t: 'حسابات', h: 'Savings و Checking من Account.' },
        { ic: 'ui', t: 'واجهة', h: 'Button من Widget.' },
        { ic: 'game', t: 'لعبة', h: 'Enemy من Entity.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`Student(string n) { }   // ✗ لا Person() افتراضي`, why: 'لا مُنشئ افتراضي في Person.', right: String.raw`Student(string n) : Person(n) {}   // ✓`, avoid: 'استدعِ مُنشئ الأساس.' },
      { t: 'fix', wrong: String.raw`class B : public A { void f() { x_ = 1; } };   // x_ private ✗`, why: 'private لا يراه المشتق.', right: String.raw`protected: int x_;   // ✓ أو دالة عامة`, avoid: 'استعمل protected أو واجهة.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['مرّر معاملات الأساس في قائمة التهيئة.', 'فضّل أعضاء الأساس private مع دوال protected عند الحاجة.', 'لا تعرّض أكثر من اللازم.', 'حافظ على استقلالية الأساس.', 'وثّق ما يُتوقع من المشتق.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['كائن المشتق يحتوي جزء الأساس.', 'يُبنى الأساس أولًا.', 'المشتق يرى public وprotected.', 'private محجوب عن المشتق.', 'تمرير المعاملات عبر قائمة التهيئة.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Code Reusability</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب Base بمُنشئ يطبع <code>base</code> وDerived يطبع <code>derived</code>، وأنشئ Derived.',
      hint: 'الأساس أولًا.',
      solution: { h: 'الناتج <code>base derived</code>.', code: String.raw`#include <iostream>
using namespace std;

struct Base { Base() { cout << "base "; } };
struct Derived : Base { Derived() { cout << "derived"; } };

int main() { Derived d; cout << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'اجعل <code>Animal</code> بمُنشئ يأخذ الاسم و<code>Cat</code> يمرر <code>"cat"</code> واطبعه.',
      hint: 'قائمة التهيئة.',
      solution: { h: 'الناتج <code>cat</code>.', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Animal {
    string n_;
public:
    explicit Animal(string n) : n_(std::move(n)) {}
    const string& name() const { return n_; }
};
class Cat : public Animal { public: Cat() : Animal("cat") {} };

int main() { cout << Cat().name() << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'متى تستعمل <code>protected</code> بدل <code>private</code>؟ وما عيبه؟',
      hint: 'الواجهة نحو المشتقات.',
      solution: { h: 'حين يحتاج المشتق إلى الوصول لعضو دون كشفه للخارج. عيبه أنه يربط المشتقات بتفاصيل الأساس فيصعب تغييرها.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ماذا يحتوي كائن المشتق؟',
      options: ['جزء الأساس + أعضاؤه', 'الأساس فقط', 'المشتق فقط', 'لا شيء'], answer: 0,
      explain: 'الجزء الأساسي جزء منه.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. الجزء الأساسي جزء منه.', 2: 'هذا الخيار لا يطابق القاعدة. الجزء الأساسي جزء منه.', 3: 'هذا الخيار لا يطابق القاعدة. الجزء الأساسي جزء منه.' } },
    { type: 'mcq', q: 'ما الذي يراه المشتق من الأساس؟',
      options: ['public وprotected', 'private فقط', 'لا شيء', 'كل شيء'], answer: 0,
      explain: 'private محجوب.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. private محجوب.', 2: 'هذا الخيار لا يطابق القاعدة. private محجوب.', 3: 'هذا الخيار لا يطابق القاعدة. private محجوب.' } },
    { type: 'tf', q: 'يُبنى المشتق قبل الأساس.', answer: false,
      explain: 'الأساس أولًا.' },
    { type: 'tf', q: 'يمكن للمشتق قراءة عضو private من الأساس مباشرة.', answer: false,
      explain: 'محجوب.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct A { A() { cout << "A"; } };
struct B : A { B() { cout << "B"; } };
int main() { B b; cout << endl; }`,
      options: ['AB', 'BA', 'A', 'B'], answer: 0,
      explain: 'الأساس أولًا ثم المشتق.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. الأساس أولًا ثم المشتق.', 2: 'هذا الخيار لا يطابق القاعدة. الأساس أولًا ثم المشتق.', 3: 'هذا الخيار لا يطابق القاعدة. الأساس أولًا ثم المشتق.' } },
    { type: 'error', q: 'ما الخطأ؟', code: String.raw`class A { int x_ = 1; };
class B : public A { int f() { return x_; } };`,
      options: ['x_ private في A', 'لأن int', 'لأن public', 'لا خطأ'], answer: 0,
      explain: 'private لا يراه المشتق.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. private لا يراه المشتق.', 2: 'هذا الخيار لا يطابق القاعدة. private لا يراه المشتق.', 3: 'هذا الخيار لا يطابق القاعدة. private لا يراه المشتق.' } },
    { type: 'complete', q: 'أكمل لتمرير الاسم للأساس.', code: 'Student(string n) : ______(n) {}', accepted: ['Person'],
      explain: 'اسم الأساس.' },
    { type: 'analysis', q: 'لماذا نمرر المعاملات للأساس في قائمة التهيئة؟',
      options: ['ليُبنى جزء الأساس قبل جسم المشتق', 'للسرعة', 'لأنها إلزامية للدوال', 'لإخفاء الأعضاء'], answer: 0,
      explain: 'الأساس يُبنى أولًا.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. الأساس يُبنى أولًا.', 2: 'هذا الخيار لا يطابق القاعدة. الأساس يُبنى أولًا.', 3: 'هذا الخيار لا يطابق القاعدة. الأساس يُبنى أولًا.' } },
    { type: 'thinking', q: 'ما خطر كثرة protected؟',
      options: ['ربط المشتقات بتفاصيل الأساس', 'بطء', 'عدم الترجمة', 'زيادة الحجم'], answer: 0,
      explain: 'تضعف التغليف.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تضعف التغليف.', 2: 'هذا الخيار لا يطابق القاعدة. تضعف التغليف.', 3: 'هذا الخيار لا يطابق القاعدة. تضعف التغليف.' } }
  ]
};
