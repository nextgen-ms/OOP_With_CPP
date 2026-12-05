/* Module 06 — Lesson 14: Access Control in Inheritance */
window.LESSONS['m6-l14'] = {
  ar: 'التحكم في الوصول أثناء الوراثة (Access Control in Inheritance)',
  meta: { min: 35, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'الوصول الفعلي لعضو موروث هو <strong>الأضيق</strong> بين مستواه في الأساس ونوع الوراثة. نجمع هنا كل القواعد في جدول واحد، ونرى كيف نكشف عضوًا بـ <code>using</code>، وكيف نحجب دالة موروثة بـ <code>= delete</code>.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['حفظ جدول الوصول لكل أنواع الوراثة.', 'حساب الوصول الفعلي لعضو.', 'رفع الوصول بـ <code>using</code>.', 'حجب دالة موروثة بـ <code>= delete</code>.', 'فهم أن private في الأساس لا يتغير أبدًا.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'الوصول الفعلي', head: ['في الأساس', 'وراثة public', 'وراثة protected', 'وراثة private'], rows: [
        ['public', 'public', 'protected', 'private'],
        ['protected', 'protected', 'protected', 'private'],
        ['private', '—', '—', '—']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'الأساس private لا يراه المشتق مطلقًا مهما كان نوع الوراثة. الباقي يصبح <strong>الأضيق</strong> بين الاثنين.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'أثر النوع', code: String.raw`#include <iostream>
using namespace std;

struct Base { int a = 1; protected: int b = 2; };
struct P : public Base    { int sum() const { return a + b; } };
struct Q : protected Base { int sum() const { return a + b; } };
struct R : private Base   { int sum() const { return a + b; } };

int main() {
    P p; Q q; R r;
    cout << p.a << " " << p.sum() << " " << q.sum() << " " << r.sum() << endl;
    // q.a and r.a would not compile outside
}`,
        output: '1 3 3 3',
        steps: ['الجميع يرى <code>a</code> و<code>b</code> من الداخل.', 'من الخارج <code>p.a</code> فقط يعمل.', 'الناتج: <code>1 3 3 3</code>.'],
        why: 'الفارق ظاهر في الخارج فقط.' },
      { t: 'h3', h: 'رفع الوصول بـ using' },
      { t: 'code', level: 'INTERMEDIATE', title: 'كشف عضو', code: String.raw`#include <iostream>
using namespace std;

class Base {
public:
    void f() const { cout << "f" << endl; }
    void g() const { cout << "g" << endl; }
};
class D : private Base {
public:
    using Base::f;          // f public again
};

int main() {
    D d;
    d.f();
    // d.g();  // error
}`,
        output: 'f',
        steps: ['كل أعضاء الأساس خاصة إلا <code>f</code>.', '<code>using</code> يعيد <code>f</code> عامة.', 'الناتج: <code>f</code>.'],
        why: 'النتيجة: واجهة أصغر من الأساس.' },
      { t: 'h3', h: 'حجب دالة موروثة' },
      { t: 'code', level: 'ADVANCED', title: '= delete', code: String.raw`#include <iostream>
using namespace std;

class Base {
public:
    void save() const { cout << "save" << endl; }
    void wipe() const { cout << "wipe" << endl; }
};
class ReadOnly : public Base {
public:
    void wipe() const = delete;       // hide and forbid
};

int main() {
    ReadOnly r;
    r.save();
    // r.wipe();   // error: deleted
}`,
        output: 'save',
        steps: ['<code>= delete</code> يمنع استدعاء الدالة على المشتق.', 'لكن عبر مرجع <code>Base&amp;</code> تبقى متاحة، لذلك الحجب ضعيف للتصميم.', 'الناتج: <code>save</code>.'],
        why: 'لو احتجت حجب كثيرًا فالوراثة غير مناسبة.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm6a-hierarchy', title: 'Access Control in Inheritance', cap: 'نوع الوراثة يحدد الأعلى المسموح للأعضاء الموروثة.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'مشغل وسائط', code: String.raw`#include <iostream>
using namespace std;

class Engine { public: void start() const { cout << "start" << endl; } void tune() const {} };
class Player : private Engine {
public:
    void play() const { start(); }
};

int main() { Player().play(); }`,
        output: 'start',
        steps: ['الخارج يرى <code>play</code> فقط.'],
        why: 'تفصيل التنفيذ محجوب.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'ملخص', head: ['النوع', 'الأساس public يصير', 'المناسب'], rows: [
        ['public', 'public', 'is-a'],
        ['protected', 'protected', 'نادر'],
        ['private', 'private', 'تنفيذ داخلي']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'ui', t: 'واجهة', h: 'كشف ما نريد فقط.' },
        { ic: 'impl', t: 'تنفيذ', h: 'إخفاء الصنف المستعمل.' },
        { ic: 'sec', t: 'أمان', h: 'تقليل ما يظهر.' },
        { ic: 'api', t: 'واجهة', h: 'using لاختيار الأعضاء.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class D : Base {};   // ✗ private افتراضي في class`, why: 'قد تخفي الواجهة بدون قصد.', right: String.raw`class D : public Base {};   // ✓`, avoid: 'اكتب النوع.' },
      { t: 'fix', wrong: String.raw`struct D : Base { void wipe() = delete; };   // ظن أنه آمن ✗`, why: 'يمكن الوصول عبر Base&.', right: String.raw`// صمّم الأساس بلا تلك الدالة`, avoid: 'لا تعتمد على الحجب.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['اكتب نوع الوراثة صراحة.', 'استعمل using بدقة.', 'لا تحجب بالحذف إلا نادرًا.', 'قلّل الواجهة العامة.', 'تحقق من النتيجة بمحاولة الاستدعاء من الخارج.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الوصول الفعلي هو الأضيق.', 'private في الأساس مخفي دائمًا.', 'using يرفع الوصول.', '= delete يحجب على المشتق فقط.', 'اكتب النوع صراحة.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Function Hiding</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب أساسًا بعضو عام ومحمي واطبع مجموعهما من مشتق عام.',
      hint: 'public.',
      solution: { h: 'الناتج <code>3</code>.', code: String.raw`#include <iostream>
using namespace std;

struct B { int a = 1; protected: int b = 2; };
struct D : B { int s() const { return a + b; } };

int main() { cout << D().s() << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'اجعل المشتق خاصًا واكشف <code>f</code> فقط.',
      hint: 'using.',
      solution: { h: 'الناتج <code>f</code>.', code: String.raw`#include <iostream>
using namespace std;

struct B { void f() const { cout << "f" << endl; } void g() const {} };
class D : private B { public: using B::f; };

int main() { D().f(); }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا لا يكفي <code>= delete</code> لحجب دالة موروثة؟',
      hint: 'المرجع للأساس.',
      solution: { h: 'لأن الاستدعاء عبر مرجع أو مؤشر للأساس يتجاوز الحذف، فلا يمنع السلوك بالفعل.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الوصول الفعلي لـ public الأساس في وراثة private؟',
      options: ['private', 'public', 'protected', 'لا شيء'], answer: 0,
      explain: 'الأضيق.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. الأضيق.', 2: 'هذا الخيار لا يطابق القاعدة. الأضيق.', 3: 'هذا الخيار لا يطابق القاعدة. الأضيق.' } },
    { type: 'mcq', q: 'كيف نرفع الوصول لعضو؟',
      options: ['using', 'friend', 'static', 'virtual'], answer: 0,
      explain: 'using.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. using.', 2: 'هذا الخيار لا يطابق القاعدة. using.', 3: 'هذا الخيار لا يطابق القاعدة. using.' } },
    { type: 'tf', q: 'private في الأساس يصبح public بوراثة public.', answer: false,
      explain: 'يبقى مخفيًا.' },
    { type: 'tf', q: 'الافتراضي في class هو private.', answer: true,
      explain: 'نعم.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct B { int a = 4; };
struct D : private B { int g() const { return a; } };
int main() { cout << D().g() << endl; }`,
      options: ['4', '0', 'خطأ', '1'], answer: 0,
      explain: 'الداخل يرى a.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. الداخل يرى a.', 2: 'هذا الخيار لا يطابق القاعدة. الداخل يرى a.', 3: 'هذا الخيار لا يطابق القاعدة. الداخل يرى a.' } },
    { type: 'error', q: 'لماذا الخطأ؟', code: String.raw`struct B { int a = 1; };
class D : private B {};
int main() { D d; return d.a; }`,
      options: ['a خاصة في D', 'لأن int', 'لأن struct', 'لا خطأ'], answer: 0,
      explain: 'خاصة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. خاصة.', 2: 'هذا الخيار لا يطابق القاعدة. خاصة.', 3: 'هذا الخيار لا يطابق القاعدة. خاصة.' } },
    { type: 'complete', q: 'أكمل.', code: '______ B::f;', accepted: ['using'],
      explain: 'using.' },
    { type: 'analysis', q: 'ما قاعدة الوصول الفعلي؟',
      options: ['الأضيق بين مستوى العضو ونوع الوراثة', 'الأوسع', 'دائمًا public', 'دائمًا private'], answer: 0,
      explain: 'الأضيق.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. الأضيق.', 2: 'هذا الخيار لا يطابق القاعدة. الأضيق.', 3: 'هذا الخيار لا يطابق القاعدة. الأضيق.' } },
    { type: 'thinking', q: 'لماذا الحجب بالحذف ضعيف؟',
      options: ['المرجع للأساس يتجاوزه', 'بطيء', 'لا يُترجم', 'لأنه static'], answer: 0,
      explain: 'لا يحمي من الأساس.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. لا يحمي من الأساس.', 2: 'هذا الخيار لا يطابق القاعدة. لا يحمي من الأساس.', 3: 'هذا الخيار لا يطابق القاعدة. لا يحمي من الأساس.' } }
  ]
};
