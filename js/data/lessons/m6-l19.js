/* Module 06 — Lesson 19: Diamond Problem */
window.LESSONS['m6-l19'] = {
  ar: 'مشكلة الماسة (Diamond Problem)',
  meta: { min: 35, level: 'متقدم' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'تحدث <strong>مشكلة الماسة</strong> حين يرث صنف <code>D</code> من <code>B</code> و<code>C</code> وكلاهما يرث من <code>A</code>. فيحتوي <code>D</code> على <strong>نسختين</strong> من <code>A</code>، ويصبح أي وصول إلى عضو في <code>A</code> غامضًا، وقد تتناقض النسختان.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['رسم الماسة وفهم سبب نسختين من الأساس.', 'رؤية الغموض عند الوصول للأعضاء.', 'قياس الحجم لإثبات التكرار.', 'تتبع ترتيب البناء مع الماسة.', 'معرفة طرق التجنب (قبل الحل بـ virtual).'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'callout', k: 'warn', title: 'تنبيه', h: 'عند الماسة بلا <code>virtual</code>: مُنشئ <code>A</code> يُستدعى مرتين، وعضو <code>A::x</code> موجود مرتين، والنداء <code>d.x</code> غامض.' },
      { t: 'table', cap: 'أعراض الماسة', head: ['العرض', 'السبب'], rows: [
        ['غموض الوصول', 'نسختان من A'],
        ['زيادة الحجم', 'تكرار البيانات'],
        ['تناقض الحالة', 'تعديل نسخة دون الأخرى']
      ] }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'نسختان من الأساس', code: String.raw`#include <iostream>
using namespace std;

struct Animal { int age = 0; };
struct Mammal : Animal {};
struct Winged : Animal {};
struct Bat : Mammal, Winged {};

int main() {
    Bat b;
    b.Mammal::age = 3;
    b.Winged::age = 5;
    cout << b.Mammal::age << " " << b.Winged::age << " " << sizeof(Bat) << endl;
    // b.age -> ambiguous
}`,
        output: '3 5 8',
        steps: ['<code>Bat</code> يحمل <code>Animal</code> مرتين.', 'كل نسخة لها قيمتها.', 'الناتج: <code>3 5 8</code>.'],
        why: 'الخفاش له عمران! وهذا خطأ منطقي.' },
      { t: 'h3', h: 'البناء مرتين' },
      { t: 'code', level: 'INTERMEDIATE', title: 'مُنشئ الأساس يُستدعى مرتين', code: String.raw`#include <iostream>
using namespace std;

struct A { A() { cout << "A "; } };
struct B : A { B() { cout << "B "; } };
struct C : A { C() { cout << "C "; } };
struct D : B, C { D() { cout << "D"; } };

int main() { D d; cout << endl; }`,
        output: 'A B A C D',
        steps: ['<code>B</code> يبني <code>A</code> ثم نفسه.', '<code>C</code> يبني <code>A</code> آخر ثم نفسه.', 'الناتج: <code>A B A C D</code>.'],
        why: 'دليل على وجود نسختين.' },
      { t: 'h3', h: 'التحويل إلى الأساس غامض' },
      { t: 'code', level: 'ADVANCED', title: 'upcast مباشر ممنوع', code: String.raw`#include <iostream>
using namespace std;

struct A { int v = 1; };
struct B : A {};
struct C : A {};
struct D : B, C {};

int main() {
    D d;
    A* viaB = static_cast<B*>(&d);     // choose a path
    A* viaC = static_cast<C*>(&d);
    cout << (viaB != viaC) << endl;    // two different A subobjects
    // A* p = &d;   // error: ambiguous base
}`,
        output: '1',
        steps: ['لا يوجد تحويل واحد من <code>D*</code> إلى <code>A*</code>.', 'اخترنا مسارين فحصلنا على عنوانين مختلفين.', 'الناتج: <code>1</code>.'],
        why: 'مؤشران مختلفان لـ <code>A</code> داخل كائن واحد.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm6a-diamond', title: 'Diamond Problem', cap: 'صنف يرث من أساسين يرثان نفس الأساس العلوي.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'طلاب وعمال', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Person { string name; };
struct Student : Person {};
struct Worker : Person {};
struct WorkingStudent : Student, Worker {};

int main() {
    WorkingStudent w;
    w.Student::name = "Ali";
    w.Worker::name = "";
    cout << "[" << w.Student::name << "][" << w.Worker::name << "]" << endl;
}`,
        output: '[Ali][]',
        steps: ['نفس الشخص باسمين مختلفين: تناقض.'],
        why: 'مثال كلاسيكي للماسة.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'طرق التعامل', head: ['الطريقة', 'ملاحظة'], rows: [
        ['virtual inheritance', 'نسخة واحدة (الدرس التالي)'],
        ['واجهات بلا بيانات', 'لا مشكلة'],
        ['تركيب', 'يتجنبها'],
        ['تحديد المسار', 'حل مؤقت']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'anim', t: 'أحياء', h: 'Bat من Mammal وWinged.' },
        { ic: 'person', t: 'أشخاص', h: 'WorkingStudent.' },
        { ic: 'io', t: 'تدفقات', h: 'iostream.' },
        { ic: 'ui', t: 'واجهة', h: 'عناصر متعددة الأدوار.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`d.v = 1;   // ✗ غامض`, why: 'نسختان من v.', right: String.raw`d.B::v = 1;   // ✓ أو virtual`, avoid: 'حدد أو استعمل virtual.' },
      { t: 'fix', wrong: String.raw`struct D : B, C {};   // A فيه بيانات ✗`, why: 'تكرار البيانات.', right: String.raw`struct B : virtual A {}; struct C : virtual A {};   // ✓`, avoid: 'وراثة افتراضية.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['تجنب الأساس المشترك الذي يحمل بيانات.', 'فضّل الواجهات.', 'استعمل virtual عند الضرورة فقط.', 'فكّر بالتركيب.', 'ارسم الهرم قبل الكتابة.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الماسة: أساس مشترك عبر طريقين.', 'نسختان من الأساس.', 'الوصول غامض.', 'الأساس يُبنى مرتين.', 'virtual أو إعادة تصميم.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Virtual Inheritance</span> وحلها.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اطبع حجم صنف الماسة وقارنه بصنف أحادي.',
      hint: 'جمّع.',
      solution: { h: 'الناتج <code>8 4</code>.', code: String.raw`#include <iostream>
using namespace std;

struct A { int v; };
struct B : A {}; struct C : A {};
struct D : B, C {};

int main() { cout << sizeof(D) << " " << sizeof(B) << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'اطبع ترتيب البناء في الماسة بلا virtual.',
      hint: 'A مرتين.',
      solution: { h: 'الناتج <code>A B A C D</code>.', code: String.raw`#include <iostream>
using namespace std;

struct A { A() { cout << "A "; } };
struct B : A { B() { cout << "B "; } };
struct C : A { C() { cout << "C "; } };
struct D : B, C { D() { cout << "D"; } };

int main() { D d; cout << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا لا يمكن تحويل <code>D*</code> إلى <code>A*</code> مباشرة في الماسة؟',
      hint: 'أي نسخة؟',
      solution: { h: 'لأن D يحتوي نسختين من A ولا يعرف المترجم أيهما تقصد، فالتحويل غامض.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'كم نسخة من الأساس في الماسة بلا virtual؟',
      options: ['اثنتان', 'واحدة', 'ثلاث', 'صفر'], answer: 0,
      explain: 'اثنتان.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. اثنتان.', 2: 'هذا الخيار لا يطابق القاعدة. اثنتان.', 3: 'هذا الخيار لا يطابق القاعدة. اثنتان.' } },
    { type: 'mcq', q: 'أي مظهر للمشكلة؟',
      options: ['غموض الوصول', 'بطء', 'خطأ ربط', 'تسريب'], answer: 0,
      explain: 'غموض.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. غموض.', 2: 'هذا الخيار لا يطابق القاعدة. غموض.', 3: 'هذا الخيار لا يطابق القاعدة. غموض.' } },
    { type: 'tf', q: 'الماسة تحدث مع الأساسات التي لا بيانات فيها دائمًا.', answer: false,
      explain: 'تظهر مع البيانات.' },
    { type: 'tf', q: 'مُنشئ الأساس يُستدعى مرتين في الماسة بلا virtual.', answer: true,
      explain: 'نعم.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct A { int v = 0; };
struct B : A {}; struct C : A {};
struct D : B, C {};
int main() { D d; d.B::v = 4; cout << d.B::v + d.C::v << endl; }`,
      options: ['4', '8', '0', 'خطأ'], answer: 0,
      explain: '4 + 0.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. 4 + 0.', 2: 'هذا الخيار لا يطابق القاعدة. 4 + 0.', 3: 'هذا الخيار لا يطابق القاعدة. 4 + 0.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`struct A { int v; };
struct B : A {}; struct C : A {};
struct D : B, C {};
D d; d.v = 1;`,
      options: ['v غامضة', 'لا يُترجم لأن struct', 'تسريب', 'لا مشكلة'], answer: 0,
      explain: 'نسختان.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. نسختان.', 2: 'هذا الخيار لا يطابق القاعدة. نسختان.', 3: 'هذا الخيار لا يطابق القاعدة. نسختان.' } },
    { type: 'complete', q: 'أكمل.', code: 'd.______::v = 1;', accepted: ['B'],
      explain: 'تحديد المسار.' },
    { type: 'analysis', q: 'ما سبب نسختين؟',
      options: ['كل مسار يحمل أساسه', 'خطأ المترجم', 'الذاكرة', 'الهادم'], answer: 0,
      explain: 'لكل أساس وسيط نسخته.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. لكل أساس وسيط نسخته.', 2: 'هذا الخيار لا يطابق القاعدة. لكل أساس وسيط نسخته.', 3: 'هذا الخيار لا يطابق القاعدة. لكل أساس وسيط نسخته.' } },
    { type: 'thinking', q: 'كيف نتجنب الماسة؟',
      options: ['واجهات بلا بيانات أو virtual', 'نسخ الكود', 'حذف الأساس', 'استعمال friend'], answer: 0,
      explain: 'تصميم.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تصميم.', 2: 'هذا الخيار لا يطابق القاعدة. تصميم.', 3: 'هذا الخيار لا يطابق القاعدة. تصميم.' } }
  ]
};
