/* Module 06 — Lesson 07: Single Inheritance */
window.LESSONS['m6-l7'] = {
  ar: 'الوراثة المفردة (Single Inheritance)',
  meta: { min: 30, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'الوراثة المفردة هي أبسط الأشكال وأكثرها أمانًا: صنف مشتق له أساس واحد فقط. معظم التصاميم الجيدة تكتفي بها لأن العلاقة واضحة، ولا غموض في الأعضاء ولا مشاكل الماسة. نتعلم هنا كيف تُبنى وتُختبر وتُقرأ كاملة بكل ما ورد من ترتيب بناء وإعادة تعريف.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['كتابة سلسلة وراثة مفردة كاملة.', 'معرفة ترتيب البناء والهدم فيها.', 'إضافة أعضاء جديدة وإعادة تعريف دوال.', 'استعمال <code>override</code> بوضوح.', 'معرفة أنها الأصل الذي تُفضَّل عليه بقية الأنواع.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'وراثة مفردة + public + is-a: هذه هي التركيبة الافتراضية الصحيحة في C++.' },
      { t: 'table', cap: 'خصائص', head: ['الخاصية', 'الوراثة المفردة'], rows: [
        ['عدد الأساسات', 'واحد'],
        ['الغموض', 'لا'],
        ['البساطة', 'الأعلى'],
        ['الاستعمال', 'الغالب']
      ] }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'مثال كامل', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Vehicle {
protected:
    string plate_;
    int speed_ = 0;
public:
    explicit Vehicle(string p) : plate_(std::move(p)) { cout << "Vehicle " << plate_ << endl; }
    void accelerate(int d) { speed_ += d; }
    int speed() const { return speed_; }
};

class Truck : public Vehicle {
    int load_;
public:
    Truck(string p, int load) : Vehicle(std::move(p)), load_(load) { cout << "Truck load " << load_ << endl; }
    int load() const { return load_; }
};

int main() {
    Truck t("T-9", 12);
    t.accelerate(40);
    cout << t.speed() << " " << t.load() << endl;
}`,
        output: 'Vehicle T-9\nTruck load 12\n40 12',
        steps: ['<code>Vehicle</code> يُبنى أولًا ثم <code>Truck</code>.', '<code>accelerate</code> و<code>speed</code> موروثتان.', 'الناتج: <code>Vehicle T-9</code> ثم <code>Truck load 12</code> ثم <code>40 12</code>.'],
        why: 'تسلسل واحد واضح.' },
      { t: 'h3', h: 'إعادة التعريف' },
      { t: 'code', level: 'INTERMEDIATE', title: 'override', code: String.raw`#include <iostream>
using namespace std;

class Shape {
public:
    virtual ~Shape() = default;
    virtual double area() const { return 0; }
};
class Square : public Shape {
    double s_;
public:
    explicit Square(double s) : s_(s) {}
    double area() const override { return s_ * s_; }
};

int main() {
    Square sq(3);
    const Shape& r = sq;
    cout << r.area() << endl;
}`,
        output: '9',
        steps: ['<code>override</code> يجعل المترجم يتحقق من أنك تعيد تعريف دالة افتراضية فعلًا.', 'النداء عبر مرجع الأساس يصل لنسخة المشتق.', 'الناتج: <code>9</code>.'],
        why: 'اكتب <code>override</code> دائمًا.' },
      { t: 'h3', h: 'الهدم' },
      { t: 'code', level: 'ADVANCED', title: 'ترتيب الهدم', code: String.raw`#include <iostream>
using namespace std;

struct A { ~A() { cout << "~A "; } };
struct B : A { ~B() { cout << "~B "; } };

int main() {
    { B b; }
    cout << endl;
}`,
        output: '~B ~A ',
        steps: ['يُهدم المشتق ثم الأساس.', 'الناتج: <code>~B ~A</code>.'],
        why: 'عكس البناء.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm6a-hierarchy', title: 'Single Inheritance', cap: 'صنف مشتق واحد يرث من أساس واحد.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'حساب توفير', code: String.raw`#include <iostream>
using namespace std;

class Account {
protected:
    double bal_ = 0;
public:
    void deposit(double a) { bal_ += a; }
    double balance() const { return bal_; }
};
class Savings : public Account {
public:
    void addInterest(double r) { bal_ += bal_ * r; }
};

int main() {
    Savings s;
    s.deposit(500);
    s.addInterest(0.1);
    cout << s.balance() << endl;
}`,
        output: '550',
        steps: ['وراثة مفردة بسيطة وواضحة.'],
        why: 'هذا هو الشكل الأكثر شيوعًا.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'مقارنة', head: ['النوع', 'عدد الأساسات', 'المخاطر'], rows: [
        ['مفردة', '1', 'منخفضة'],
        ['متعددة', 'أكثر من 1', 'غموض وماسة'],
        ['متعددة المستويات', '1 بسلسلة', 'عمق زائد']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'car', t: 'مركبات', h: 'Truck من Vehicle.' },
        { ic: 'bank', t: 'بنك', h: 'Savings من Account.' },
        { ic: 'ui', t: 'واجهة', h: 'Button من Widget.' },
        { ic: 'emp', t: 'موظفون', h: 'Manager من Employee.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class B : public A { void f() {} };   // ✗ تظن أنها override`, why: 'بلا override قد تكون دالة جديدة لا تعيد التعريف.', right: String.raw`void f() override;   // ✓`, avoid: 'اكتب override.' },
      { t: 'fix', wrong: String.raw`class A { ~A() {} };   // ✗ بلا virtual مع حذف عبر مؤشر`, why: 'حذف مشتق عبر مؤشر أساس لا يهدم المشتق.', right: String.raw`virtual ~A() = default;   // ✓`, avoid: 'اجعل الهادم افتراضيًا.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['فضّل الوراثة المفردة.', 'استعمل override.', 'هادم افتراضي للأساس متعدد الأشكال.', 'أبقِ الهرم ضحلًا.', 'تحقق من is-a.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['وراثة مفردة: أساس واحد.', 'أبسط وأكثر أمانًا.', 'بناء الأساس أولًا والهدم عكسه.', 'override يحمي من الأخطاء.', 'الأصل في أغلب التصاميم.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Multilevel Inheritance</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>A</code> بدالة <code>hi()</code> و<code>B</code> يرثها وجرّب.',
      hint: 'وراثة مفردة.',
      solution: { h: 'الناتج <code>hi</code>.', code: String.raw`#include <iostream>
using namespace std;

struct A { void hi() const { cout << "hi" << endl; } };
struct B : A {};

int main() { B().hi(); }` } },
    { type: 'practical', level: 'متوسط',
      q: 'اجعل <code>Dog::sound()</code> تعيد تعريف دالة <code>Animal::sound()</code> الافتراضية.',
      hint: 'override.',
      solution: { h: 'الناتج <code>woof</code>.', code: String.raw`#include <iostream>
using namespace std;

struct Animal { virtual ~Animal() = default; virtual void sound() const { cout << "..." << endl; } };
struct Dog : Animal { void sound() const override { cout << "woof" << endl; } };

int main() { Dog d; const Animal& a = d; a.sound(); }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا يلزم <code>virtual ~Base()</code>؟',
      hint: 'الحذف عبر مؤشر الأساس.',
      solution: { h: 'لأن حذف كائن مشتق عبر مؤشر للأساس بلا هادم افتراضي يهدم جزء الأساس فقط وهو سلوك غير معرّف.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'كم أساسًا في الوراثة المفردة؟',
      options: ['واحد', 'اثنان', 'لا شيء', 'عدة'], answer: 0,
      explain: 'واحد.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. واحد.', 2: 'هذا الخيار لا يطابق القاعدة. واحد.', 3: 'هذا الخيار لا يطابق القاعدة. واحد.' } },
    { type: 'mcq', q: 'ما فائدة override؟',
      options: ['تحقق المترجم من إعادة التعريف', 'تسريع', 'إخفاء', 'حذف'], answer: 0,
      explain: 'يكشف الأخطاء.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. يكشف الأخطاء.', 2: 'هذا الخيار لا يطابق القاعدة. يكشف الأخطاء.', 3: 'هذا الخيار لا يطابق القاعدة. يكشف الأخطاء.' } },
    { type: 'tf', q: 'الوراثة المفردة تعاني من مشكلة الماسة.', answer: false,
      explain: 'لا.' },
    { type: 'tf', q: 'يُهدم الأساس قبل المشتق.', answer: false,
      explain: 'المشتق أولًا.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct A { A() { cout << "a"; } ~A() { cout << "A"; } };
struct B : A { B() { cout << "b"; } ~B() { cout << "B"; } };
int main() { { B x; } cout << endl; }`,
      options: ['abBA', 'abAB', 'baBA', 'aBbA'], answer: 0,
      explain: 'بناء a ثم b ثم هدم B ثم A.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. بناء a ثم b ثم هدم B ثم A.', 2: 'هذا الخيار لا يطابق القاعدة. بناء a ثم b ثم هدم B ثم A.', 3: 'هذا الخيار لا يطابق القاعدة. بناء a ثم b ثم هدم B ثم A.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`struct A { void f() {} ~A() {} };
struct B : A {};
A* p = new B; delete p;`,
      options: ['هادم غير افتراضي', 'لا يُترجم', 'تسريب مؤكد دائمًا', 'لا مشكلة'], answer: 0,
      explain: 'سلوك غير معرّف.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. سلوك غير معرّف.', 2: 'هذا الخيار لا يطابق القاعدة. سلوك غير معرّف.', 3: 'هذا الخيار لا يطابق القاعدة. سلوك غير معرّف.' } },
    { type: 'complete', q: 'أكمل.', code: 'double area() const ______;', accepted: ['override'],
      explain: 'override.' },
    { type: 'analysis', q: 'لماذا تُفضَّل المفردة؟',
      options: ['بساطة وأمان', 'سرعة فقط', 'قصر الكود', 'تجاهل is-a'], answer: 0,
      explain: 'لا غموض.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. لا غموض.', 2: 'هذا الخيار لا يطابق القاعدة. لا غموض.', 3: 'هذا الخيار لا يطابق القاعدة. لا غموض.' } },
    { type: 'thinking', q: 'متى يلزم هادم افتراضي؟',
      options: ['حين نحذف مشتقًا عبر مؤشر الأساس', 'دائمًا', 'أبدًا', 'في الأصناف الساكنة'], answer: 0,
      explain: 'لضمان هدم كامل.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. لضمان هدم كامل.', 2: 'هذا الخيار لا يطابق القاعدة. لضمان هدم كامل.', 3: 'هذا الخيار لا يطابق القاعدة. لضمان هدم كامل.' } }
  ]
};
