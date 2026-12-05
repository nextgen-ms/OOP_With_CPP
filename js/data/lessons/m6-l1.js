/* Module 06 — Lesson 01: Introduction to Inheritance */
window.LESSONS['m6-l1'] = {
  ar: 'مقدمة في الوراثة (Introduction to Inheritance)',
  meta: { min: 35, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'لو كتبنا <code>Dog</code> و<code>Cat</code> و<code>Bird</code> كل منها بالاسم والعمر ودالة <code>eat()</code>، فقد كررنا الكود ثلاث مرات، وأي تعديل لازم يتكرر ثلاث مرات. الوراثة (<span class="en">Inheritance</span>) تحل هذا: نكتب الجزء المشترك مرة واحدة في صنف <strong>أساسي</strong>، وتأخذه الأصناف <strong>المشتقة</strong> تلقائيًا وتضيف ما يخصها.' },
      { t: 'p', h: 'الوراثة تعبّر عن علاقة «هو نوع من» (<span class="en">is-a</span>): الكلب <em>هو</em> حيوان.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['تعريف الوراثة وفائدتها.', 'كتابة صنف مشتق بصيغة <code>class D : public B</code>.', 'فهم أن المشتق يحصل على أعضاء الأساس.', 'اختبار علاقة «is-a» قبل استعمال الوراثة.', 'معرفة أن المشتق يضيف أعضاءً جديدة.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'def', term: 'الوراثة (Inheritance)', h: 'آلية يأخذ بها صنف جديد (مشتق) أعضاء صنف موجود (أساسي) ويضيف عليها أو يعدّلها.' },
      { t: 'table', cap: 'مصطلحات', head: ['المصطلح', 'المرادف', 'مثال'], rows: [
        ['Base class', 'Parent / Super', 'Animal'],
        ['Derived class', 'Child / Sub', 'Dog'],
        ['is-a', 'علاقة الوراثة', 'Dog is an Animal']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'الصيغة: <code>class Dog : public Animal { ... };</code>. استعمل الوراثة فقط إذا صحت جملة «المشتق هو نوع من الأساسي».' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'أول مثال' },
      { t: 'code', level: 'BASIC', title: 'Dog يرث من Animal', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Animal {
public:
    string name;
    void eat() const { cout << name << " eats" << endl; }
};

class Dog : public Animal {
public:
    void bark() const { cout << name << " barks" << endl; }
};

int main() {
    Dog d;
    d.name = "Rex";
    d.eat();     // inherited
    d.bark();    // own
}`,
        output: 'Rex eats\nRex barks',
        steps: ['<code>Dog</code> لم يعرّف <code>name</code> ولا <code>eat</code>، لكنه حصل عليهما من <code>Animal</code>.', '<code>bark</code> خاصة بـ <code>Dog</code> فقط.', 'الناتج: <code>Rex eats</code> ثم <code>Rex barks</code>.'],
        why: 'نكتب المشترك مرة واحدة فقط.' },
      { t: 'h3', h: 'عدة أصناف من أساس واحد' },
      { t: 'code', level: 'INTERMEDIATE', title: 'أصناف تشترك في الأساس', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Vehicle {
public:
    string plate;
    int speed = 0;
    void accelerate(int d) { speed += d; }
};

class Car : public Vehicle {
public:
    int doors = 4;
};

class Bike : public Vehicle {
public:
    bool bell = true;
};

int main() {
    Car c; c.plate = "C-1"; c.accelerate(60);
    Bike b; b.plate = "B-2"; b.accelerate(15);
    cout << c.plate << ":" << c.speed << ":" << c.doors << " "
         << b.plate << ":" << b.speed << ":" << b.bell << endl;
}`,
        output: 'C-1:60:4 B-2:15:1',
        steps: ['كلا الصنفين يرث <code>plate</code> و<code>speed</code> و<code>accelerate</code>.', 'كل منهما يضيف عضوًا خاصًا.', 'الناتج: <code>C-1:60:4 B-2:15:1</code>.'],
        why: 'أي إصلاح في <code>accelerate</code> يستفيد منه الصنفان معًا.' },
      { t: 'h3', h: 'اختبار is-a' },
      { t: 'code', level: 'ADVANCED', title: 'المشتق يُعامَل كأساس', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Person {
public:
    string name;
};
class Student : public Person {
public:
    int year = 1;
};

void greet(const Person& p) { cout << "Hello " << p.name << endl; }

int main() {
    Student s;
    s.name = "Hala";
    greet(s);            // a Student is-a Person
}`,
        output: 'Hello Hala',
        steps: ['<code>greet</code> تقبل <code>Person</code>، ونمرر <code>Student</code> لأنه شخص.', 'هذه القدرة أساس التعدد الشكلي لاحقًا.', 'الناتج: <code>Hello Hala</code>.'],
        why: 'لو لم تصح العبارة «الطالب شخص» فالوراثة خطأ.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm6a-hierarchy', title: 'Introduction to Inheritance', cap: 'الأصناف المشتقة ترث من الأساسي وتضيف عليه.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'موظفون', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Employee {
public:
    string name;
    double salary = 0;
    void raise(double pct) { salary *= 1 + pct / 100; }
};

class Manager : public Employee {
public:
    int team = 0;
};

int main() {
    Manager m;
    m.name = "Salma"; m.salary = 1000; m.team = 5;
    m.raise(10);
    cout << m.name << " " << m.salary << " " << m.team << endl;
}`,
        output: 'Salma 1100 5',
        steps: ['<code>Manager</code> يستعمل <code>raise</code> الموروثة.', 'يضيف <code>team</code>.'],
        why: 'المدير هو موظف: وراثة صحيحة.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'وراثة أم لا؟', head: ['العبارة', 'is-a؟', 'القرار'], rows: [
        ['Dog is an Animal', 'نعم', 'وراثة'],
        ['Car is an Engine', 'لا', 'لا (Car has an Engine)'],
        ['Square is a Shape', 'نعم', 'وراثة'],
        ['Stack is a Vector', 'مشكوك', 'الأفضل تركيب']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'paw', t: 'حيوانات', h: 'Dog و Cat من Animal.' },
        { ic: 'car', t: 'مركبات', h: 'Car و Bike من Vehicle.' },
        { ic: 'user', t: 'مستخدمون', h: 'Admin و Guest من User.' },
        { ic: 'shape', t: 'أشكال', h: 'Circle و Rect من Shape.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Car : public Engine {};   // ✗`, why: 'السيارة ليست محركًا.', right: String.raw`class Car { Engine engine_; };   // ✓`, avoid: 'استعمل التركيب عند has-a.' },
      { t: 'fix', wrong: String.raw`class Dog : Animal {};   // class: الافتراضي private`, why: 'في class الوراثة الافتراضية private فلا ترى الخارج أعضاء Animal.', right: String.raw`class Dog : public Animal {};   // ✓`, avoid: 'اكتب public صراحة.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['اختبر جملة «is-a» قبل الوراثة.', 'اكتب نوع الوراثة صراحة.', 'ضع المشترك في الأساس.', 'لا ترث لمجرد إعادة استعمال الكود.', 'ابدأ ببنية هرمية صغيرة.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الوراثة تأخذ أعضاء الأساس وتضيف عليها.', 'الصيغة <code>class D : public B</code>.', 'تعبّر عن is-a.', 'تقلل التكرار.', 'لا تستعملها لعلاقة has-a.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Base Class and Derived Class</span> بتفاصيل أكثر.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>Person</code> بـ <code>name</code> و<code>Teacher</code> يرث ويضيف <code>subject</code>، واطبع <code>Omar Math</code>.',
      hint: 'public.',
      solution: { h: 'الناتج <code>Omar Math</code>.', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Person { public: string name; };
class Teacher : public Person { public: string subject; };

int main() {
    Teacher t; t.name = "Omar"; t.subject = "Math";
    cout << t.name << " " << t.subject << endl;
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'اكتب <code>Shape</code> بالدالة <code>describe()</code> و<code>Circle</code> يرثها واستدعها.',
      hint: 'الصنف المشتق يستعمل دالة الأساس.',
      solution: { h: 'الناتج <code>I am a shape</code>.', code: String.raw`#include <iostream>
using namespace std;

class Shape { public: void describe() const { cout << "I am a shape" << endl; } };
class Circle : public Shape {};

int main() { Circle().describe(); }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا لا يصح أن يرث <code>Car</code> من <code>Engine</code>؟',
      hint: 'is-a.',
      solution: { h: 'لأن السيارة ليست محركًا بل تحتوي عليه (has-a)، والأنسب أن يكون المحرك عضوًا.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ماذا تعبّر الوراثة؟',
      options: ['has-a', 'is-a', 'uses', 'friend'], answer: 1,
      explain: 'تعبّر عن «هو نوع من».',
      wrong: { 0: 'هذا الخيار لا يطابق القاعدة. تعبّر عن «هو نوع من».', 2: 'هذا الخيار لا يطابق القاعدة. تعبّر عن «هو نوع من».', 3: 'هذا الخيار لا يطابق القاعدة. تعبّر عن «هو نوع من».' } },
    { type: 'mcq', q: 'أي صيغة صحيحة للوراثة العامة؟',
      options: ['class D : public B', 'class D inherits B', 'class D -> B', 'class D(B)'], answer: 0,
      explain: 'الصيغة المعتمدة في C++.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. الصيغة المعتمدة في C++.', 2: 'هذا الخيار لا يطابق القاعدة. الصيغة المعتمدة في C++.', 3: 'هذا الخيار لا يطابق القاعدة. الصيغة المعتمدة في C++.' } },
    { type: 'tf', q: 'المشتق يحصل على أعضاء الأساس العامة.', answer: true,
      explain: 'عبر الوراثة.' },
    { type: 'tf', q: 'لو كان Car يحتوي Engine فالأنسب الوراثة.', answer: false,
      explain: 'الأنسب التركيب.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct A { int x = 3; };
struct B : A { int y = 4; };
int main() { B b; cout << b.x + b.y << endl; }`,
      options: ['7', '3', '4', 'خطأ'], answer: 0,
      explain: 'يرث <code>x</code> ويملك <code>y</code>.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. يرث <code>x</code> ويملك <code>y</code>.', 2: 'هذا الخيار لا يطابق القاعدة. يرث <code>x</code> ويملك <code>y</code>.', 3: 'هذا الخيار لا يطابق القاعدة. يرث <code>x</code> ويملك <code>y</code>.' } },
    { type: 'error', q: 'لماذا لا يُترجم؟', code: String.raw`class A { public: int x; };
class B : A {};
int main() { B b; b.x = 1; }`,
      options: ['الوراثة الافتراضية في class خاصة', 'لأن int', 'لأن main', 'لا خطأ'], answer: 0,
      explain: 'يجب كتابة public.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. يجب كتابة public.', 2: 'هذا الخيار لا يطابق القاعدة. يجب كتابة public.', 3: 'هذا الخيار لا يطابق القاعدة. يجب كتابة public.' } },
    { type: 'complete', q: 'أكمل.', code: 'class Dog ______ Animal {};', accepted: [': public'],
      explain: '<code>: public</code>.' },
    { type: 'analysis', q: 'متى تكون الوراثة مناسبة؟',
      options: ['حين يصح is-a', 'حين نريد إعادة الاستعمال فقط', 'دائمًا', 'أبدًا'], answer: 0,
      explain: 'العلاقة المنطقية أولًا.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. العلاقة المنطقية أولًا.', 2: 'هذا الخيار لا يطابق القاعدة. العلاقة المنطقية أولًا.', 3: 'هذا الخيار لا يطابق القاعدة. العلاقة المنطقية أولًا.' } },
    { type: 'thinking', q: 'لماذا تقلل الوراثة التكرار؟',
      options: ['المشترك يُكتب مرة في الأساس', 'تحذف الأعضاء', 'تسرّع البرنامج', 'تغير الأسماء'], answer: 0,
      explain: 'مكان واحد للتعديل.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. مكان واحد للتعديل.', 2: 'هذا الخيار لا يطابق القاعدة. مكان واحد للتعديل.', 3: 'هذا الخيار لا يطابق القاعدة. مكان واحد للتعديل.' } }
  ]
};
