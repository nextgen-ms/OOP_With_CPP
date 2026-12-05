/* Module 07 — Lesson 09: Dynamic Binding */
window.LESSONS['m7-l9'] = {
  ar: 'الربط الديناميكي (Dynamic Binding)',
  meta: { min: 35, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: '<strong>الربط</strong> هو ربط نداء الدالة بجسمها. في <strong>الربط الديناميكي</strong> (<span class="en">late binding</span>) يتم هذا أثناء التشغيل بحسب النوع الحقيقي. في C++ يحدث عندما: تكون الدالة <code>virtual</code>، ويكون النداء عبر مؤشر أو مرجع. نفصّل شروطه وكيف نراقبه عمليًا.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['تحديد شرطي الربط الديناميكي.', 'رؤية الفرق عند حذف virtual.', 'تتبع نداء عبر مؤشر ومرجع.', 'التمييز بين النداء المؤهل (Base::f) والعادي.', 'قراءة مثال متعدد الأنواع.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'متى ديناميكي؟', head: ['الحالة', 'الربط'], rows: [
        ['virtual + مؤشر/مرجع', 'ديناميكي'],
        ['virtual + كائن مباشر', 'ساكن'],
        ['غير virtual', 'ساكن'],
        ['<code>Base::f()</code> مؤهل', 'ساكن']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'الربط الديناميكي يحتاج الشرطين معًا: <code>virtual</code> + نداء عبر مؤشر أو مرجع.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'المقارنة المباشرة', code: String.raw`#include <iostream>
using namespace std;

struct A {
    void plain() const { cout << "A::plain "; }
    virtual void virt() const { cout << "A::virt "; }
    virtual ~A() = default;
};
struct B : A {
    void plain() const { cout << "B::plain "; }
    void virt() const override { cout << "B::virt "; }
};

int main() {
    B b;
    A* p = &b;
    p->plain();     // static binding
    p->virt();      // dynamic binding
    cout << endl;
}`,
        output: 'A::plain B::virt ',
        steps: ['<code>plain</code> غير افتراضية فتُحسم بنوع المؤشر <code>A</code>.', '<code>virt</code> تُحسم بالنوع الحقيقي <code>B</code>.', 'الناتج: <code>A::plain B::virt</code>.'],
        why: 'الفارق كله في كلمة واحدة.' },
      { t: 'h3', h: 'الكائن المباشر' },
      { t: 'code', level: 'INTERMEDIATE', title: 'نداء على كائن لا مؤشر', code: String.raw`#include <iostream>
using namespace std;

struct A { virtual void f() const { cout << "A "; } virtual ~A() = default; };
struct B : A { void f() const override { cout << "B "; } };

int main() {
    B b;
    b.f();                   // type of b is known: no lookup needed
    A* p = &b;
    p->f();                  // dynamic
    p->A::f();               // qualified: static, bypasses virtual dispatch
    cout << endl;
}`,
        output: 'B B A ',
        steps: ['على كائن معروف النوع يعرف المترجم الدالة مباشرة.', 'عبر المؤشر ديناميكي.', 'المؤهل <code>p-&gt;A::f()</code> يتجاوز الديناميكية.', 'الناتج: <code>B B A</code>.'],
        why: 'التأهيل يعطل virtual.' },
      { t: 'h3', h: 'حلقة غير متجانسة' },
      { t: 'code', level: 'ADVANCED', title: 'أنواع مختلفة في حلقة', code: String.raw`#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct Unit { virtual ~Unit() = default; virtual int power() const = 0; };
struct Archer : Unit { int power() const override { return 5; } };
struct Knight : Unit { int power() const override { return 9; } };
struct Mage : Unit { int power() const override { return 7; } };

int main() {
    vector<unique_ptr<Unit>> army;
    army.push_back(make_unique<Archer>());
    army.push_back(make_unique<Knight>());
    army.push_back(make_unique<Mage>());
    int total = 0;
    for (auto& u : army) total += u->power();
    cout << total << endl;
}`,
        output: '21',
        steps: ['كل نداء <code>power()</code> يُحسم وقت التشغيل.', 'الناتج: <code>21</code>.'],
        why: 'حلقة واحدة لأنواع شتى.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm7a-binding', title: 'Dynamic Binding', cap: 'تحديد الدالة وقت التشغيل.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'تنفيذ أوامر', code: String.raw`#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

struct Command { virtual ~Command() = default; virtual string run() const = 0; };
struct Save : Command { string run() const override { return "saved"; } };
struct Print : Command { string run() const override { return "printed"; } };

int main() {
    vector<unique_ptr<Command>> q;
    q.push_back(make_unique<Save>());
    q.push_back(make_unique<Print>());
    for (auto& c : q) cout << c->run() << " ";
    cout << endl;
}`,
        output: 'saved printed ',
        steps: ['قائمة أوامر تُنفذ بالربط الديناميكي.'],
        why: 'نمط Command.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'ملخص', head: ['', 'ساكن', 'ديناميكي'], rows: [
        ['الوقت', 'الترجمة', 'التشغيل'],
        ['الأساس', 'نوع المؤشر', 'النوع الحقيقي'],
        ['الشرط', '—', 'virtual + مؤشر/مرجع']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'cmd', t: 'أوامر', h: 'Command.' },
        { ic: 'ui', t: 'واجهة', h: 'عناصر.' },
        { ic: 'game', t: 'لعبة', h: 'وحدات.' },
        { ic: 'io', t: 'ملفات', h: 'مصادر.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`A a = b; a.f();   // ✗ لا ديناميكية`, why: 'كائن مباشر.', right: String.raw`A& a = b; a.f();   // ✓`, avoid: 'مرجع.' },
      { t: 'fix', wrong: String.raw`p->A::f();   // يظن أنه ديناميكي ✗`, why: 'مؤهل = ساكن.', right: String.raw`p->f();   // ✓`, avoid: 'لا تؤهل.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['استعمل مؤشرًا أو مرجعًا.', 'لا تؤهل النداء بلا سبب.', 'override دائمًا.', 'هادم virtual.', 'اختبر بنوعين على الأقل.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الربط الديناميكي بـ virtual + مؤشر/مرجع.', 'الكائن المباشر ساكن.', 'التأهيل يعطله.', 'يُحسم وقت التشغيل.', 'يمكّن الحلقات غير المتجانسة.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Static Binding vs Dynamic Binding</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اطبع نتيجة نداء ساكن وآخر ديناميكي.',
      hint: 'plain وvirt.',
      solution: { h: 'الناتج <code>A B</code>.', code: String.raw`#include <iostream>
using namespace std;

struct A { void p() const { cout << "A "; } virtual void v() const { cout << "A"; } virtual ~A() = default; };
struct B : A { void p() const { cout << "B "; } void v() const override { cout << "B"; } };

int main() { B b; A* x = &b; x->p(); x->v(); cout << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'اجمع قوى وحدات مختلفة في حلقة.',
      hint: 'virtual.',
      solution: { h: 'الناتج <code>14</code>.', code: String.raw`#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct U { virtual ~U() = default; virtual int p() const = 0; };
struct A : U { int p() const override { return 5; } };
struct B : U { int p() const override { return 9; } };

int main() { vector<unique_ptr<U>> v; v.push_back(make_unique<A>()); v.push_back(make_unique<B>()); int t = 0; for (auto& u : v) t += u->p(); cout << t << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا يتجاوز <code>p-&gt;A::f()</code> الربط الديناميكي؟',
      hint: 'التأهيل.',
      solution: { h: 'لأن التأهيل بالنطاق يحدد الدالة صراحة وقت الترجمة فلا يُبحث في الجدول.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما شرطا الربط الديناميكي؟',
      options: ['virtual ومؤشر/مرجع', 'static وconst', 'friend وprivate', 'لا شرط'], answer: 0,
      explain: 'معًا.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. معًا.', 2: 'هذا الخيار لا يطابق القاعدة. معًا.', 3: 'هذا الخيار لا يطابق القاعدة. معًا.' } },
    { type: 'mcq', q: 'ما نتيجة <code>p-&gt;A::f()</code>؟',
      options: ['نسخة الأساس مباشرة', 'نسخة المشتق', 'خطأ', 'لا شيء'], answer: 0,
      explain: 'ساكن.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. ساكن.', 2: 'هذا الخيار لا يطابق القاعدة. ساكن.', 3: 'هذا الخيار لا يطابق القاعدة. ساكن.' } },
    { type: 'tf', q: 'النداء على كائن مباشر ديناميكي.', answer: false,
      explain: 'ساكن.' },
    { type: 'tf', q: 'غير virtual تُحسم بنوع المؤشر.', answer: true,
      explain: 'نعم.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct A { virtual void f() const { cout << "A"; } virtual ~A() = default; };
struct B : A { void f() const override { cout << "B"; } };
int main() { B b; A* p = &b; p->f(); p->A::f(); b.f(); cout << endl; }`,
      options: ['BAB', 'BBB', 'AAB', 'ABA'], answer: 0,
      explain: 'ديناميكي ثم مؤهل ثم مباشر.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. ديناميكي ثم مؤهل ثم مباشر.', 2: 'هذا الخيار لا يطابق القاعدة. ديناميكي ثم مؤهل ثم مباشر.', 3: 'هذا الخيار لا يطابق القاعدة. ديناميكي ثم مؤهل ثم مباشر.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`A a = b;
a.f();   // يتوقع نسخة B`,
      options: ['تقطيع', 'لا مشكلة', 'بطء', 'تسريب'], answer: 0,
      explain: 'كائن A فقط.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. كائن A فقط.', 2: 'هذا الخيار لا يطابق القاعدة. كائن A فقط.', 3: 'هذا الخيار لا يطابق القاعدة. كائن A فقط.' } },
    { type: 'complete', q: 'أكمل.', code: 'p->______::f();', accepted: ['A'],
      explain: 'تأهيل.' },
    { type: 'analysis', q: 'متى لا يتحقق الربط الديناميكي؟',
      options: ['غير virtual أو كائن مباشر', 'virtual ومؤشر', 'virtual ومرجع', 'دائمًا'], answer: 0,
      explain: 'الشرطان.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. الشرطان.', 2: 'هذا الخيار لا يطابق القاعدة. الشرطان.', 3: 'هذا الخيار لا يطابق القاعدة. الشرطان.' } },
    { type: 'thinking', q: 'ما فائدة الحلقة غير المتجانسة؟',
      options: ['معاملة الأنواع بواجهة واحدة', 'سرعة', 'قلة الأصناف', 'إخفاء'], answer: 0,
      explain: 'توسع.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. توسع.', 2: 'هذا الخيار لا يطابق القاعدة. توسع.', 3: 'هذا الخيار لا يطابق القاعدة. توسع.' } }
  ]
};
