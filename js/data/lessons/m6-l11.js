/* Module 06 — Lesson 11: Hybrid Inheritance */
window.LESSONS['m6-l11'] = {
  ar: 'الوراثة الهجينة (Hybrid Inheritance)',
  meta: { min: 30, level: 'متقدم' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'الوراثة الهجينة هي <strong>مزج</strong> لأكثر من نوع: هرمية + متعددة، أو متعددة المستويات + متعددة. غالبًا يؤدي المزج إلى <em>الماسة</em>. لذلك تُستعمل بحذر، ويُفضَّل أن تكون الأساسات المتعددة واجهات.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['التعرف على الأنماط التي تكوّن هجينًا.', 'فهم كيف تنشأ الماسة من هرمية + متعددة.', 'تصميم هجين آمن بواجهات.', 'رؤية ترتيب البناء في هجين.', 'معرفة بدائل الهجين.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'callout', k: 'warn', title: 'تنبيه', h: 'الهجين الذي يشارك فيه أساس واحد عبر طريقين ينتج نسختين منه (الماسة). الحل بالوراثة الافتراضية أو بتصميم بلا بيانات مشتركة.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'هجين آمن بواجهات', code: String.raw`#include <iostream>
using namespace std;

struct Readable { virtual ~Readable() = default; virtual void read() const = 0; };
struct Writable { virtual ~Writable() = default; virtual void write() const = 0; };

struct File : Readable, Writable {
    void read() const override { cout << "read" << endl; }
    void write() const override { cout << "write" << endl; }
};
struct LogFile : File {
    void write() const override { cout << "log+"; File::write(); }
};

int main() {
    LogFile f;
    f.read();
    f.write();
}`,
        output: 'read\nlog+write',
        steps: ['مزيج: متعددة (Readable وWritable) + مستويات (File ← LogFile).', 'لا بيانات مشتركة فلا ماسة.', 'الناتج: <code>read</code> ثم <code>log+write</code>.'],
        why: 'الواجهات تجعل الهجين آمنًا.' },
      { t: 'h3', h: 'الماسة في الهجين' },
      { t: 'code', level: 'INTERMEDIATE', title: 'نسختان من الأساس', code: String.raw`#include <iostream>
using namespace std;

struct Base { int id = 1; };
struct Left : Base {};
struct Right : Base {};
struct Both : Left, Right {};

int main() {
    Both b;
    b.Left::id = 10;
    b.Right::id = 20;
    cout << b.Left::id << " " << b.Right::id << " " << sizeof(Both) << endl;
}`,
        output: '10 20 8',
        steps: ['<code>Both</code> يحتوي <code>Base</code> مرتين.', '<code>b.id</code> غامض: لذلك حددنا الجهة.', 'الناتج: <code>10 20 8</code>.'],
        why: 'نسختان = مشكلة الماسة.' },
      { t: 'h3', h: 'حلها' },
      { t: 'code', level: 'ADVANCED', title: 'وراثة افتراضية', code: String.raw`#include <iostream>
using namespace std;

struct Base { int id = 1; };
struct Left : virtual Base {};
struct Right : virtual Base {};
struct Both : Left, Right {};

int main() {
    Both b;
    b.id = 99;
    cout << b.Left::id << " " << b.Right::id << endl;
}`,
        output: '99 99',
        steps: ['<code>virtual</code> يجعل <code>Base</code> نسخة واحدة مشتركة.', 'الآن <code>b.id</code> غير غامض.', 'الناتج: <code>99 99</code>.'],
        why: 'سنفصلها في درس خاص.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm6a-diamond', title: 'Hybrid Inheritance', cap: 'مزج أنواع الوراثة في تصميم واحد.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'جهاز متعدد', code: String.raw`#include <iostream>
using namespace std;

struct Device { virtual ~Device() = default; virtual void power() const { cout << "on" << endl; } };
struct Printer : Device {};
struct Scanner : Device {};

int main() {
    Printer p; Scanner s;
    p.power(); s.power();
}`,
        output: 'on\non',
        steps: ['هرمية بسيطة؛ الدمج الكامل يتطلب الحذر.'],
        why: 'ابدأ بهرمية قبل الدمج.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'أنواع المزج', head: ['المزج', 'المخاطر'], rows: [
        ['هرمية + متعددة', 'ماسة'],
        ['مستويات + متعددة', 'غموض'],
        ['واجهات فقط', 'منخفضة']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'io', t: 'ملفات', h: 'Readable + Writable.' },
        { ic: 'ui', t: 'واجهة', h: 'Clickable + Draggable.' },
        { ic: 'dev', t: 'أجهزة', h: 'Printer + Scanner.' },
        { ic: 'plugin', t: 'إضافات', h: 'Plugin متعدد الأدوار.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`struct Both : Left, Right {};   // Base بيانات مشتركة ✗`, why: 'نسختان من البيانات.', right: String.raw`struct Left : virtual Base {};   // ✓`, avoid: 'virtual أو تصميم بلا بيانات.' },
      { t: 'fix', wrong: String.raw`b.id = 5;   // ✗ غامض`, why: 'غموض.', right: String.raw`b.Left::id = 5;   // ✓ أو virtual`, avoid: 'حدد الجهة.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['فضّل الواجهات في الأساسات المتعددة.', 'تجنب الأساس المشترك بالبيانات.', 'استعمل virtual عند الضرورة.', 'فكّر بالتركيب.', 'وثّق التصميم برسم.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الهجين مزج أنواع الوراثة.', 'قد ينتج الماسة.', 'الواجهات آمنة.', 'virtual يحل الماسة.', 'التركيب بديل.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Constructor Execution in Inheritance</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب واجهتين وصنفًا ينفذهما معًا.',
      hint: 'هجين.',
      solution: { h: 'الناتج <code>a b</code>.', code: String.raw`#include <iostream>
using namespace std;

struct A { virtual ~A() = default; virtual void a() const = 0; };
struct B { virtual ~B() = default; virtual void b() const = 0; };
struct C : A, B { void a() const override { cout << "a "; } void b() const override { cout << "b"; } };

int main() { C c; c.a(); c.b(); cout << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'أثبت أن <code>Both</code> فيه نسختان من Base بطباعة <code>sizeof</code> مع إضافة <code>int id</code>.',
      hint: 'حجم 8.',
      solution: { h: 'الناتج <code>8</code>.', code: String.raw`#include <iostream>
using namespace std;

struct Base { int id = 0; };
struct L : Base {};
struct R : Base {};
struct Both : L, R {};

int main() { cout << sizeof(Both) << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'ما بديلان للوراثة الهجينة؟',
      hint: 'تركيب وواجهات.',
      solution: { h: 'التركيب (عضو بدل وراثة) أو واجهات خالصة بلا بيانات مشتركة.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الوراثة الهجينة؟',
      options: ['مزج أنواع الوراثة', 'وراثة خاصة', 'بلا وراثة', 'مفردة'], answer: 0,
      explain: 'مزج.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. مزج.', 2: 'هذا الخيار لا يطابق القاعدة. مزج.', 3: 'هذا الخيار لا يطابق القاعدة. مزج.' } },
    { type: 'mcq', q: 'ما خطرها الشائع؟',
      options: ['الماسة', 'البطء', 'عدم الترجمة', 'قلة الأعضاء'], answer: 0,
      explain: 'نسختان من الأساس.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. نسختان من الأساس.', 2: 'هذا الخيار لا يطابق القاعدة. نسختان من الأساس.', 3: 'هذا الخيار لا يطابق القاعدة. نسختان من الأساس.' } },
    { type: 'tf', q: 'الواجهات الخالصة آمنة في الهجين.', answer: true,
      explain: 'لا بيانات.' },
    { type: 'tf', q: 'virtual يجعل نسخة Base مكررة.', answer: false,
      explain: 'يجعلها واحدة.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct B { int v = 0; };
struct L : virtual B {};
struct R : virtual B {};
struct D : L, R {};
int main() { D d; d.v = 7; cout << d.v << endl; }`,
      options: ['7', '0', 'خطأ', '14'], answer: 0,
      explain: 'نسخة واحدة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. نسخة واحدة.', 2: 'هذا الخيار لا يطابق القاعدة. نسخة واحدة.', 3: 'هذا الخيار لا يطابق القاعدة. نسخة واحدة.' } },
    { type: 'error', q: 'لماذا غموض هنا؟', code: String.raw`struct B { int v; };
struct L : B {}; struct R : B {};
struct D : L, R {};
D d; d.v = 1;`,
      options: ['نسختان من B', 'لأن struct', 'لأن int', 'لا غموض'], answer: 0,
      explain: 'يلزم تحديد الجهة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. يلزم تحديد الجهة.', 2: 'هذا الخيار لا يطابق القاعدة. يلزم تحديد الجهة.', 3: 'هذا الخيار لا يطابق القاعدة. يلزم تحديد الجهة.' } },
    { type: 'complete', q: 'أكمل.', code: 'struct L : ______ B {};', accepted: ['virtual'],
      explain: 'virtual.' },
    { type: 'analysis', q: 'كيف نتجنب الماسة تصميميًا؟',
      options: ['أساسات متعددة واجهات بلا بيانات', 'نسخ الأساس', 'حذف الوراثة', 'استعمال private'], answer: 0,
      explain: 'لا بيانات مشتركة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. لا بيانات مشتركة.', 2: 'هذا الخيار لا يطابق القاعدة. لا بيانات مشتركة.', 3: 'هذا الخيار لا يطابق القاعدة. لا بيانات مشتركة.' } },
    { type: 'thinking', q: 'لماذا نفضل التبسيط؟',
      options: ['الهجين يعقّد الفهم', 'أسرع دائمًا', 'أقصر دائمًا', 'يلغي virtual'], answer: 0,
      explain: 'تعقيد.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تعقيد.', 2: 'هذا الخيار لا يطابق القاعدة. تعقيد.', 3: 'هذا الخيار لا يطابق القاعدة. تعقيد.' } }
  ]
};
