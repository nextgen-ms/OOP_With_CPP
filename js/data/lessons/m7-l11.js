/* Module 07 — Lesson 11: Virtual Function Tables */
window.LESSONS['m7-l11'] = {
  ar: 'جداول الدوال الافتراضية (Virtual Function Tables — Conceptual Explanation)',
  meta: { min: 35, level: 'متقدم' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'هذا شرح <strong>مفاهيمي</strong> لا تفرضه اللغة، لكن أغلب المترجمات تنفذ الدوال الافتراضية بنفس الطريقة: لكل صنف له دوال افتراضية <strong>جدول</strong> (<span class="en">vtable</span>) يحوي عناوين تنفيذاته، ولكل كائن <strong>مؤشر خفي</strong> (<span class="en">vptr</span>) إلى جدول صنفه الحقيقي. عند النداء: نقرأ <code>vptr</code> ثم نقفز إلى العنوان. ما يُذكر هنا يوضح السلوك دون أن يكون جزءًا من المعيار.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['فهم دور vptr وvtable.', 'تفسير زيادة حجم الكائن.', 'تفسير لماذا لا تعمل virtual في المُنشئ كما تتوقع.', 'تتبع نداء بخطوات.', 'محاكاة الفكرة بمؤشرات دوال (للتعلم فقط).'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'العناصر', head: ['العنصر', 'موقعه', 'محتواه'], rows: [
        ['vtable', 'واحد لكل صنف', 'عناوين الدوال الافتراضية'],
        ['vptr', 'داخل كل كائن', 'عنوان vtable صنفه الحقيقي']
      ] },
      { t: 'callout', k: 'warn', title: 'تنبيه', h: 'التنفيذ تفصيل مترجم؛ لا تكتب كودًا يعتمد على شكل vtable. هذا شرح لفهم الكلفة والسلوك فقط.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'أثر vptr على الحجم', code: String.raw`#include <iostream>
using namespace std;

struct Plain { char c; };
struct Poly { char c; virtual void f() {} virtual ~Poly() = default; };

int main() {
    cout << sizeof(Plain) << " " << (sizeof(Poly) >= sizeof(void*)) << endl;
}`,
        output: '1 1',
        steps: ['<code>Plain</code> حجمه 1.', '<code>Poly</code> فيه مؤشر خفي فيزيد حجمه ما لا يقل عن حجم مؤشر.', 'الناتج: <code>1 1</code>.'],
        why: 'لكل كائن مؤشر واحد مهما كثرت الدوال الافتراضية.' },
      { t: 'h3', h: 'الخطوات' },
      { t: 'p', h: 'عند <code>p-&gt;area()</code> مع <code>Shape* p</code> يشير إلى <code>Circle</code>: (1) اقرأ <code>vptr</code> من الكائن، (2) اذهب إلى <code>vtable</code> لـ <code>Circle</code>، (3) خذ عنوان <code>area</code> من الخانة المخصصة، (4) استدعه.' },
      { t: 'code', level: 'INTERMEDIATE', title: 'نفس النتيجة بأي نوع', code: String.raw`#include <iostream>
using namespace std;

struct Shape { virtual ~Shape() = default; virtual double area() const = 0; };
struct Circle : Shape { double area() const override { return 3; } };
struct Square : Shape { double area() const override { return 4; } };

int main() {
    Circle c; Square s;
    Shape* a[2] = {&c, &s};
    for (Shape* p : a) cout << p->area() << " ";
    cout << endl;
}`,
        output: '3 4 ',
        steps: ['السطر <code>p-&gt;area()</code> واحد لكنه يصل لتنفيذين مختلفين.', 'لأن كل كائن يشير لجدول مختلف.', 'الناتج: <code>3 4</code>.'],
        why: 'الجدول يحل السؤال وقت التشغيل.' },
      { t: 'h3', h: 'محاكاة بمؤشرات دوال (للتعلم)' },
      { t: 'code', level: 'ADVANCED', title: 'نموذج مبسط', code: String.raw`#include <iostream>
using namespace std;

// A hand-made imitation of the idea (NOT how real code should be written)
struct Obj;
struct VTable { double (*area)(const Obj*); };
struct Obj { const VTable* vptr; double v; };

double circleArea(const Obj* o) { return 3 * o->v * o->v; }
double squareArea(const Obj* o) { return o->v * o->v; }

const VTable circleTable{circleArea};
const VTable squareTable{squareArea};

double callArea(const Obj* o) { return o->vptr->area(o); }       // look up, then call

int main() {
    Obj c{&circleTable, 2};
    Obj s{&squareTable, 3};
    cout << callArea(&c) << " " << callArea(&s) << endl;
}`,
        output: '12 9',
        steps: ['كل كائن يحمل مؤشرًا إلى جدول.', '<code>callArea</code> تقرأ المؤشر ثم تستدعي الدالة من الجدول.', 'الناتج: <code>12 9</code>.'],
        why: 'هذا تقريب مفاهيمي لما يفعله المترجم.' },
      { t: 'h3', h: 'لماذا لا تعمل virtual في المُنشئ؟' },
      { t: 'p', h: 'أثناء بناء <code>Base</code> يشير <code>vptr</code> إلى جدول <code>Base</code>، ثم يُحدَّث ليشير إلى جدول <code>Derived</code> عند بدء بنائه. لذلك أي نداء افتراضي داخل مُنشئ الأساس يصل إلى نسخة الأساس.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm7a-dispatch', title: 'Virtual Function Tables — Conceptual Explanation', cap: 'كيف يجد البرنامج الدالة الصحيحة؟ (شرح مفاهيمي).' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'تتبع سلوك البناء', code: String.raw`#include <iostream>
using namespace std;

struct Base {
    Base() { show(); }
    virtual void show() const { cout << "Base "; }
    virtual ~Base() = default;
};
struct Derived : Base {
    Derived() { show(); }
    void show() const override { cout << "Derived "; }
};

int main() { Derived d; cout << endl; }`,
        output: 'Base Derived ',
        steps: ['أول نداء في <code>Base()</code> يرى جدول <code>Base</code>.', 'الثاني في <code>Derived()</code> يرى جدول <code>Derived</code>.'],
        why: 'يفسر تغير السلوك أثناء البناء.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'الكلفة', head: ['العنصر', 'الأثر'], rows: [
        ['ذاكرة', 'مؤشر لكل كائن + جدول لكل صنف'],
        ['وقت', 'قراءة مؤشرين وقفزة'],
        ['تحسين', 'يصعب التضمين']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'mem', t: 'ذاكرة', h: 'vptr لكل كائن.' },
        { ic: 'perf', t: 'أداء', h: 'نداء غير مباشر.' },
        { ic: 'ctor', t: 'بناء', h: 'تحديث vptr.' },
        { ic: 'debug', t: 'تتبع', h: 'فهم السلوك.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`memcpy(&obj, &other, sizeof(obj));   // ✗ ينسخ vptr بالقوة`, why: 'قد يفسد الكائن.', right: String.raw`obj = other;   // ✓ نسخ آمن`, avoid: 'لا تتعامل مع الكائن الخام.' },
      { t: 'fix', wrong: String.raw`// الاعتماد على ترتيب vtable ✗`, why: 'تفصيل مترجم.', right: String.raw`// اعتمد على السلوك المعياري فقط`, avoid: 'لا تفترض بنية الجدول.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['افهم الكلفة لا تعتمد على التنفيذ.', 'لا تتلاعب بالذاكرة الخام للكائنات.', 'قلل الدوال الافتراضية غير اللازمة.', 'لا تستدع virtual في المُنشئ.', 'قس عند الشك.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['vptr في الكائن، وvtable في الصنف.', 'النداء قراءة ثم قفز.', 'vptr يتغير أثناء البناء.', 'التنفيذ تفصيل مترجم.', 'كلفة بسيطة.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Pure Virtual Functions</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'أثبت أن <code>sizeof</code> يزيد مع virtual.',
      hint: 'vptr.',
      solution: { h: 'الناتج <code>1</code>.', code: String.raw`#include <iostream>
using namespace std;

struct A { int x; };
struct B { int x; virtual void f() {} virtual ~B() = default; };

int main() { cout << (sizeof(B) > sizeof(A)) << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'أضف دالة افتراضية ثانية وتحقق أن الحجم لا يزيد.',
      hint: 'مؤشر واحد.',
      solution: { h: 'الناتج <code>1</code>.', code: String.raw`#include <iostream>
using namespace std;

struct A { virtual void f() {} virtual ~A() = default; };
struct B { virtual void f() {} virtual void g() {} virtual void h() {} virtual ~B() = default; };

int main() { cout << (sizeof(A) == sizeof(B)) << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا يصل النداء الافتراضي داخل مُنشئ Base إلى نسخة Base؟',
      hint: 'vptr أثناء البناء.',
      solution: { h: 'لأن vptr يشير أثناء بناء Base إلى جدول Base، ولا يتحول إلى جدول Derived إلا عند بدء بناء Derived.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الذي يحمله كل كائن ذي دوال افتراضية؟',
      options: ['vptr', 'vtable كاملًا', 'نسخة من الدوال', 'لا شيء'], answer: 0,
      explain: 'مؤشر.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. مؤشر.', 2: 'هذا الخيار لا يطابق القاعدة. مؤشر.', 3: 'هذا الخيار لا يطابق القاعدة. مؤشر.' } },
    { type: 'mcq', q: 'أين يوجد الـ vtable؟',
      options: ['واحد لكل صنف', 'في كل كائن', 'في main', 'في الهادم'], answer: 0,
      explain: 'لكل صنف.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. لكل صنف.', 2: 'هذا الخيار لا يطابق القاعدة. لكل صنف.', 3: 'هذا الخيار لا يطابق القاعدة. لكل صنف.' } },
    { type: 'tf', q: 'شكل vtable جزء من المعيار.', answer: false,
      explain: 'تفصيل مترجم.' },
    { type: 'tf', q: 'عدد الدوال الافتراضية يزيد حجم الكائن.', answer: false,
      explain: 'مؤشر واحد.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct A { virtual void f() {} virtual void g() {} virtual ~A() = default; };
struct B { virtual void f() {} virtual ~B() = default; };
int main() { cout << (sizeof(A) == sizeof(B)) << endl; }`,
      options: ['1', '0', '2', 'خطأ'], answer: 0,
      explain: 'مؤشر واحد لكليهما.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. مؤشر واحد لكليهما.', 2: 'هذا الخيار لا يطابق القاعدة. مؤشر واحد لكليهما.', 3: 'هذا الخيار لا يطابق القاعدة. مؤشر واحد لكليهما.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`memcpy(&derivedObj, &baseObj, sizeof(baseObj));`,
      options: ['قد يفسد vptr', 'لا مشكلة', 'بطء', 'تسريب'], answer: 0,
      explain: 'لا تنسخ الكائنات خامًا.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. لا تنسخ الكائنات خامًا.', 2: 'هذا الخيار لا يطابق القاعدة. لا تنسخ الكائنات خامًا.', 3: 'هذا الخيار لا يطابق القاعدة. لا تنسخ الكائنات خامًا.' } },
    { type: 'complete', q: 'أكمل.', code: 'vptr يشير إلى ______ الصنف.', accepted: ['vtable'],
      explain: 'جدول.' },
    { type: 'analysis', q: 'لماذا لا نعتمد على شكل vtable؟',
      options: ['تفصيل تنفيذ', 'بطيء', 'محظور', 'قديم'], answer: 0,
      explain: 'غير معياري.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. غير معياري.', 2: 'هذا الخيار لا يطابق القاعدة. غير معياري.', 3: 'هذا الخيار لا يطابق القاعدة. غير معياري.' } },
    { type: 'thinking', q: 'ما كلفة النداء الافتراضي؟',
      options: ['قراءة مؤشرين وقفزة', 'نسخ الكائن', 'حذف', 'لا كلفة'], answer: 0,
      explain: 'غير مباشر.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. غير مباشر.', 2: 'هذا الخيار لا يطابق القاعدة. غير مباشر.', 3: 'هذا الخيار لا يطابق القاعدة. غير مباشر.' } }
  ]
};
