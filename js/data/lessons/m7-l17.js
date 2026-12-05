/* Module 07 — Lesson 17: Upcasting and Downcasting */
window.LESSONS['m7-l17'] = {
  ar: 'التحويل لأعلى ولأسفل (Upcasting and Downcasting)',
  meta: { min: 35, level: 'متقدم' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: '<strong>التحويل لأعلى</strong> (<span class="en">upcast</span>) من مشتق إلى أساس ضمني وآمن: كل مشتق هو أساس. <strong>التحويل لأسفل</strong> (<span class="en">downcast</span>) من أساس إلى مشتق غير آمن عمومًا لأن المؤشر قد لا يشير فعلًا إلى ذلك المشتق. نتعلم كيف نكتب كلًا وأين الخطر.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['upcast ضمني للمؤشرات والمراجع.', 'downcast بـ <code>static_cast</code> ومخاطره.', 'أن downcast الخاطئ سلوك غير معرّف.', 'أن هناك بدائل أفضل (virtual).', 'التمهيد لـ <code>dynamic_cast</code>.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'الاتجاهان', head: ['الاتجاه', 'آمن؟', 'الصيغة'], rows: [
        ['upcast', 'نعم', 'ضمني'],
        ['downcast ثابت', 'لا إن أخطأت', '<code>static_cast</code>'],
        ['downcast ديناميكي', 'نعم (يتحقق)', '<code>dynamic_cast</code>']
      ] },
      { t: 'callout', k: 'warn', title: 'تنبيه', h: '<code>static_cast</code> للأسفل بلا تأكد من النوع الحقيقي = سلوك غير معرّف.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'upcast', code: String.raw`#include <iostream>
using namespace std;

struct Animal { virtual ~Animal() = default; virtual const char* n() const { return "animal"; } };
struct Dog : Animal { const char* n() const override { return "dog"; } };

int main() {
    Dog d;
    Animal* a = &d;          // implicit upcast
    Animal& r = d;
    cout << a->n() << " " << r.n() << endl;
}`,
        output: 'dog dog',
        steps: ['التحويل لأعلى لا يحتاج صياغة.', 'والنداء الافتراضي يحفظ النوع الحقيقي.', 'الناتج: <code>dog dog</code>.'],
        why: 'آمن دائمًا (في الوراثة العامة).' },
      { t: 'h3', h: 'downcast ثابت' },
      { t: 'code', level: 'INTERMEDIATE', title: 'static_cast عند اليقين', code: String.raw`#include <iostream>
using namespace std;

struct Shape { virtual ~Shape() = default; };
struct Circle : Shape { double r = 2; };

int main() {
    Circle c;
    Shape* s = &c;
    Circle* back = static_cast<Circle*>(s);     // we know s really points to a Circle
    cout << back->r << endl;
}`,
        output: '2',
        steps: ['المبرمج يضمن أن <code>s</code> يشير لـ <code>Circle</code>.', 'المترجم لا يتحقق.', 'الناتج: <code>2</code>.'],
        why: 'نستعمله فقط حين يكون اليقين مطلقًا.' },
      { t: 'h3', h: 'الخطر' },
      { t: 'code', level: 'ADVANCED', title: 'downcast خاطئ', code: String.raw`#include <iostream>
using namespace std;

struct Shape { virtual ~Shape() = default; };
struct Circle : Shape { double r = 2; };
struct Square : Shape { double s = 5; };

int main() {
    Square sq;
    Shape* s = &sq;
    // Circle* c = static_cast<Circle*>(s);     // compiles, but using c->r is undefined behavior
    cout << "unsafe cast avoided" << endl;
}`,
        output: 'unsafe cast avoided',
        steps: ['المترجم يقبل التحويل لأنه محتمل.', 'استعمال <code>c-&gt;r</code> سلوك غير معرّف.', 'الناتج: <code>unsafe cast avoided</code>.'],
        why: 'الحل: dynamic_cast أو تصميم بدون downcast.' },
      { t: 'h3', h: 'الأفضل: لا downcast' },
      { t: 'code', level: 'ADVANCED', title: 'أضف دالة افتراضية بدل التحويل', code: String.raw`#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct Shape { virtual ~Shape() = default; virtual const char* label() const = 0; };
struct Circle : Shape { const char* label() const override { return "circle"; } };
struct Square : Shape { const char* label() const override { return "square"; } };

int main() {
    vector<unique_ptr<Shape>> v;
    v.push_back(make_unique<Circle>());
    v.push_back(make_unique<Square>());
    for (auto& s : v) cout << s->label() << " ";       // no casting needed
    cout << endl;
}`,
        output: 'circle square ',
        steps: ['بدل أن نسأل عن النوع ثم نتحول، نضع السلوك في دالة افتراضية.', 'الناتج: <code>circle square</code>.'],
        why: 'غالبًا الحاجة للـ downcast تدل على نقص في الواجهة.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm7a-dispatch', title: 'Upcasting and Downcasting', cap: 'upcast آمن ضمني، وdowncast يحتاج حذرًا.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'عنصر خاص', code: String.raw`#include <iostream>
using namespace std;

struct Widget { virtual ~Widget() = default; };
struct Button : Widget { int clicks = 0; void click() { ++clicks; } };

int main() {
    Button b;
    Widget* w = &b;
    Button* btn = static_cast<Button*>(w);        // caller guarantees it is a Button
    btn->click();
    cout << b.clicks << endl;
}`,
        output: '1',
        steps: ['ضمان خارجي بالنوع (وليس عامًا).'],
        why: 'استعماله محدود.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'متى downcast؟', head: ['الحالة', 'القرار'], rows: [
        ['نوع معلوم بيقين', 'static_cast مقبول'],
        ['نوع غير معلوم', 'dynamic_cast'],
        ['يتكرر كثيرًا', 'أعد التصميم']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'ui', t: 'واجهة', h: 'عنصر خاص.' },
        { ic: 'game', t: 'لعبة', h: 'كيان محدد.' },
        { ic: 'io', t: 'ملفات', h: 'مصدر خاص.' },
        { ic: 'plug', t: 'إضافات', h: 'واجهة موسعة.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`Circle* c = static_cast<Circle*>(shapePtr);   // دون يقين ✗`, why: 'سلوك غير معرّف.', right: String.raw`Circle* c = dynamic_cast<Circle*>(shapePtr);   // ✓`, avoid: 'تحقق وقت التشغيل.' },
      { t: 'fix', wrong: String.raw`if (kind == CIRCLE) static_cast<Circle*>(s)->...`, why: 'يوزّع المعرفة بالنوع.', right: String.raw`s->draw();   // ✓ virtual`, avoid: 'دالة افتراضية.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['فضّل virtual على downcast.', 'استعمل dynamic_cast عند الشك.', 'static_cast عند اليقين فقط.', 'لا تُحوّل عبر void*.', 'وثّق الضمان.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['upcast ضمني وآمن.', 'downcast غير آمن بالضرورة.', 'static_cast بلا تحقق.', 'dynamic_cast يتحقق.', 'التصميم الجيد يقلل الحاجة.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">dynamic_cast</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'حوّل <code>Dog*</code> إلى <code>Animal*</code> واستدعِ دالة افتراضية.',
      hint: 'upcast.',
      solution: { h: 'الناتج <code>dog</code>.', code: String.raw`#include <iostream>
using namespace std;

struct A { virtual ~A() = default; virtual const char* n() const { return "a"; } };
struct Dog : A { const char* n() const override { return "dog"; } };

int main() { Dog d; A* a = &d; cout << a->n() << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'حوّل <code>Shape*</code> إلى <code>Circle*</code> بـ static_cast واقرأ <code>r</code>.',
      hint: 'نعلم النوع.',
      solution: { h: 'الناتج <code>3</code>.', code: String.raw`#include <iostream>
using namespace std;

struct S { virtual ~S() = default; };
struct C : S { double r = 3; };

int main() { C c; S* s = &c; cout << static_cast<C*>(s)->r << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا يدل كثرة downcast على مشكلة تصميم؟',
      hint: 'نقص واجهة.',
      solution: { h: 'لأنه يعني أن الواجهة العامة لا تكفي المستعملين فيسألون عن النوع، والأفضل نقل السلوك إلى دالة افتراضية.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'أي تحويل ضمني وآمن؟',
      options: ['upcast', 'downcast', 'void*', 'reinterpret'], answer: 0,
      explain: 'لأعلى.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. لأعلى.', 2: 'هذا الخيار لا يطابق القاعدة. لأعلى.', 3: 'هذا الخيار لا يطابق القاعدة. لأعلى.' } },
    { type: 'mcq', q: 'ما خطر static_cast لأسفل؟',
      options: ['سلوك غير معرّف عند الخطأ', 'بطء', 'لا يُترجم', 'تسريب'], answer: 0,
      explain: 'لا تحقق.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. لا تحقق.', 2: 'هذا الخيار لا يطابق القاعدة. لا تحقق.', 3: 'هذا الخيار لا يطابق القاعدة. لا تحقق.' } },
    { type: 'tf', q: 'upcast يحتاج cast صريحًا.', answer: false,
      explain: 'ضمني.' },
    { type: 'tf', q: 'الحاجة الكثيرة لـ downcast مؤشر تصميم ضعيف.', answer: true,
      explain: 'غالبًا.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct B { virtual ~B() = default; };
struct D : B { int v = 8; };
int main() { D d; B* b = &d; cout << static_cast<D*>(b)->v << endl; }`,
      options: ['8', '0', 'خطأ', '1'], answer: 0,
      explain: 'النوع حقيقي D.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. النوع حقيقي D.', 2: 'هذا الخيار لا يطابق القاعدة. النوع حقيقي D.', 3: 'هذا الخيار لا يطابق القاعدة. النوع حقيقي D.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`Shape* s = new Square;
Circle* c = static_cast<Circle*>(s);
c->r;`,
      options: ['downcast لنوع خاطئ', 'لا مشكلة', 'بطء', 'لا يُترجم'], answer: 0,
      explain: 'سلوك غير معرّف.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. سلوك غير معرّف.', 2: 'هذا الخيار لا يطابق القاعدة. سلوك غير معرّف.', 3: 'هذا الخيار لا يطابق القاعدة. سلوك غير معرّف.' } },
    { type: 'complete', q: 'أكمل.', code: 'Base* b = &______;', accepted: ['d'],
      explain: 'عنوان المشتق.' },
    { type: 'analysis', q: 'ما الأفضل من downcast؟',
      options: ['دالة افتراضية', 'void*', 'union', 'friend'], answer: 0,
      explain: 'تصميم.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تصميم.', 2: 'هذا الخيار لا يطابق القاعدة. تصميم.', 3: 'هذا الخيار لا يطابق القاعدة. تصميم.' } },
    { type: 'thinking', q: 'متى static_cast مقبول؟',
      options: ['حين النوع معلوم بيقين', 'دائمًا', 'أبدًا', 'للأعداد فقط'], answer: 0,
      explain: 'يقين.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. يقين.', 2: 'هذا الخيار لا يطابق القاعدة. يقين.', 3: 'هذا الخيار لا يطابق القاعدة. يقين.' } }
  ]
};
