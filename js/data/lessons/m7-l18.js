/* Module 07 — Lesson 18: dynamic_cast */
window.LESSONS['m7-l18'] = {
  ar: 'التحويل الديناميكي (dynamic_cast)',
  meta: { min: 35, level: 'متقدم' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: '<code>dynamic_cast</code> يحول من أساس إلى مشتق <strong>مع التحقق</strong> وقت التشغيل: مع المؤشر يعيد <code>nullptr</code> عند الفشل، ومع المرجع يرمي <code>std::bad_cast</code>. يتطلب أن يكون الأساس <strong>متعدد الأشكال</strong> (فيه دالة افتراضية). يستعمل عندما نحتاج فعلًا معرفة النوع الحقيقي.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['استعمال <code>dynamic_cast</code> للمؤشر والمرجع.', 'فحص النتيجة <code>nullptr</code>.', 'معالجة <code>bad_cast</code>.', 'معرفة شرط الأساس متعدد الأشكال.', 'تقدير الكلفة والبدائل.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'نتيجة الفشل', head: ['النوع', 'الفشل'], rows: [
        ['مؤشر', '<code>nullptr</code>'],
        ['مرجع', '<code>std::bad_cast</code>']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'اكتب دائمًا: <code>if (auto* d = dynamic_cast&lt;Derived*&gt;(b)) { ... }</code> لتفحص وتستعمل في خطوة واحدة.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'مؤشر', code: String.raw`#include <iostream>
using namespace std;

struct Shape { virtual ~Shape() = default; };
struct Circle : Shape { double r = 2; };
struct Square : Shape { double s = 5; };

int main() {
    Circle c; Square sq;
    Shape* a = &c;
    Shape* b = &sq;
    if (auto* x = dynamic_cast<Circle*>(a)) cout << "circle " << x->r << " ";
    if (auto* y = dynamic_cast<Circle*>(b)) cout << "circle " << y->r;
    else cout << "not a circle";
    cout << endl;
}`,
        output: 'circle 2 not a circle',
        steps: ['التحويل ينجح للأول لأن النوع الحقيقي <code>Circle</code>.', 'ويفشل للثاني فيعيد <code>nullptr</code>.', 'الناتج: <code>circle 2 not a circle</code>.'],
        why: 'التحقق والاستعمال معًا.' },
      { t: 'h3', h: 'المرجع' },
      { t: 'code', level: 'INTERMEDIATE', title: 'bad_cast', code: String.raw`#include <iostream>
#include <typeinfo>
using namespace std;

struct Base { virtual ~Base() = default; };
struct A : Base {};
struct B : Base {};

int main() {
    A a;
    Base& r = a;
    try {
        B& b = dynamic_cast<B&>(r);
        (void)b;
        cout << "ok" << endl;
    } catch (const bad_cast&) {
        cout << "bad cast" << endl;
    }
}`,
        output: 'bad cast',
        steps: ['المرجع لا يمكن أن يكون فارغًا فيُرمى استثناء.', 'الناتج: <code>bad cast</code>.'],
        why: 'استعمل المرجع حين الفشل خطأ برمجي.' },
      { t: 'h3', h: 'استخدام عملي' },
      { t: 'code', level: 'ADVANCED', title: 'سلوك إضافي لنوع محدد', code: String.raw`#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct Item { virtual ~Item() = default; };
struct Book : Item { int pages = 300; };
struct Pen : Item {};

int main() {
    vector<unique_ptr<Item>> v;
    v.push_back(make_unique<Book>());
    v.push_back(make_unique<Pen>());
    int pages = 0;
    for (auto& it : v)
        if (auto* b = dynamic_cast<Book*>(it.get())) pages += b->pages;
    cout << pages << endl;
}`,
        output: '300',
        steps: ['نجمع الصفحات من الكتب فقط.', '<code>it.get()</code> يعطي مؤشرًا خامًا للفحص.', 'الناتج: <code>300</code>.'],
        why: 'نادرًا ما يلزم؛ جرّب virtual أولًا.' },
      { t: 'h3', h: 'الشرط: صنف متعدد الأشكال' },
      { t: 'code', level: 'ADVANCED', title: 'يلزم virtual في الأساس', code: String.raw`#include <iostream>
using namespace std;

struct Poly { virtual ~Poly() = default; };     // has a virtual function: OK
struct D : Poly {};
// struct Plain {};   struct E : Plain {};      // dynamic_cast<E*>(Plain*) would not compile

int main() {
    D d;
    Poly* p = &d;
    cout << (dynamic_cast<D*>(p) != nullptr) << endl;
}`,
        output: '1',
        steps: ['<code>dynamic_cast</code> يستعمل الجدول الافتراضي للتحقق.', 'لذلك الأساس يجب أن يكون متعدد الأشكال.', 'الناتج: <code>1</code>.'],
        why: 'لا vtable = لا dynamic_cast من الأساس.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm7a-dispatch', title: 'dynamic_cast', cap: 'تحويل آمن مع تحقق وقت التشغيل.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'معالج أحداث', code: String.raw`#include <iostream>
#include <memory>
using namespace std;

struct Event { virtual ~Event() = default; };
struct Click : Event { int x = 10, y = 20; };
struct Key : Event { char c = 'q'; };

void handle(const Event& e) {
    if (auto* c = dynamic_cast<const Click*>(&e)) cout << "click " << c->x << "," << c->y << endl;
    else if (auto* k = dynamic_cast<const Key*>(&e)) cout << "key " << k->c << endl;
    else cout << "unknown" << endl;
}

int main() { Click c; Key k; handle(c); handle(k); }`,
        output: 'click 10,20\nkey q',
        steps: ['فحص النوع الحقيقي في معالج عام.'],
        why: 'مقبول عند الحدود مع كود لا نتحكم به.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'الكلفة والبدائل', head: ['', 'dynamic_cast', 'virtual'], rows: [
        ['الكلفة', 'أعلى', 'أقل'],
        ['المرونة', 'يتحقق من النوع', 'سلوك موحد'],
        ['الاستعمال', 'نادر', 'الأصل']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'event', t: 'أحداث', h: 'معالجة حسب النوع.' },
        { ic: 'io', t: 'مصادر', h: 'سلوك خاص.' },
        { ic: 'plug', t: 'إضافات', h: 'واجهات اختيارية.' },
        { ic: 'test', t: 'اختبار', h: 'تحقق من النوع.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`Circle* c = dynamic_cast<Circle*>(s);
c->r;   // ✗ بلا فحص`, why: 'قد يكون nullptr.', right: String.raw`if (auto* c = dynamic_cast<Circle*>(s)) c->r;   // ✓`, avoid: 'افحص دائمًا.' },
      { t: 'fix', wrong: String.raw`dynamic_cast<D*>(plainPtr);   // ✗ الأساس غير متعدد الأشكال`, why: 'لا يُترجم.', right: String.raw`struct Plain { virtual ~Plain() = default; };   // ✓`, avoid: 'أضف virtual.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['افحص النتيجة دائمًا.', 'فضّل virtual.', 'استعمل المرجع حيث الفشل خطأ.', 'قلّل الاستعمال.', 'وثّق سبب الحاجة.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['dynamic_cast يتحقق وقت التشغيل.', 'مؤشر: nullptr، مرجع: bad_cast.', 'يتطلب أساسًا متعدد الأشكال.', 'أعلى كلفة.', 'نادر الحاجة.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Polymorphism Through Base Pointers</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'استعمل <code>dynamic_cast</code> للتحقق إن كان الشكل دائرة.',
      hint: 'مؤشر.',
      solution: { h: 'الناتج <code>yes no</code>.', code: String.raw`#include <iostream>
using namespace std;

struct S { virtual ~S() = default; };
struct C : S {};
struct Q : S {};

int main() { C c; Q q; S* a = &c; S* b = &q; cout << (dynamic_cast<C*>(a) ? "yes" : "no") << " " << (dynamic_cast<C*>(b) ? "yes" : "no") << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'التقط <code>bad_cast</code> عند تحويل مرجع خاطئ.',
      hint: 'try/catch.',
      solution: { h: 'الناتج <code>fail</code>.', code: String.raw`#include <iostream>
#include <typeinfo>
using namespace std;

struct B { virtual ~B() = default; };
struct X : B {};
struct Y : B {};

int main() { X x; B& r = x; try { (void)dynamic_cast<Y&>(r); } catch (const bad_cast&) { cout << "fail" << endl; } }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا لا تعمل <code>dynamic_cast</code> مع أساس بلا دوال افتراضية؟',
      hint: 'لا vtable.',
      solution: { h: 'لأنها تعتمد على معلومات النوع في الجدول الافتراضي، وهو غير موجود إن لم تكن في الصنف دالة افتراضية.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ماذا يعيد dynamic_cast للمؤشر عند الفشل؟',
      options: ['nullptr', 'استثناء', '0 للمرجع', 'صفر'], answer: 0,
      explain: 'nullptr.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. nullptr.', 2: 'هذا الخيار لا يطابق القاعدة. nullptr.', 3: 'هذا الخيار لا يطابق القاعدة. nullptr.' } },
    { type: 'mcq', q: 'وللمرجع؟',
      options: ['bad_cast', 'nullptr', 'خطأ ترجمة', 'لا شيء'], answer: 0,
      explain: 'استثناء.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. استثناء.', 2: 'هذا الخيار لا يطابق القاعدة. استثناء.', 3: 'هذا الخيار لا يطابق القاعدة. استثناء.' } },
    { type: 'tf', q: 'dynamic_cast يتطلب أساسًا متعدد الأشكال.', answer: true,
      explain: 'نعم.' },
    { type: 'tf', q: 'dynamic_cast بلا كلفة.', answer: false,
      explain: 'أعلى.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct S { virtual ~S() = default; };
struct C : S {};
struct Q : S {};
int main() { Q q; S* p = &q; cout << (dynamic_cast<C*>(p) == nullptr) << endl; }`,
      options: ['1', '0', 'خطأ', '2'], answer: 0,
      explain: 'ليس C.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. ليس C.', 2: 'هذا الخيار لا يطابق القاعدة. ليس C.', 3: 'هذا الخيار لا يطابق القاعدة. ليس C.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`auto* c = dynamic_cast<Circle*>(s);
cout << c->r;`,
      options: ['بلا فحص nullptr', 'لا مشكلة', 'بطء', 'لا يُترجم'], answer: 0,
      explain: 'قد يفشل.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. قد يفشل.', 2: 'هذا الخيار لا يطابق القاعدة. قد يفشل.', 3: 'هذا الخيار لا يطابق القاعدة. قد يفشل.' } },
    { type: 'complete', q: 'أكمل.', code: 'if (auto* c = ______<Circle*>(s)) {}', accepted: ['dynamic_cast'],
      explain: 'dynamic_cast.' },
    { type: 'analysis', q: 'متى نستعمل المرجع؟',
      options: ['حين يكون الفشل خطأ برمجيًا', 'دائمًا', 'أبدًا', 'حين نريد nullptr'], answer: 0,
      explain: 'استثناء.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. استثناء.', 2: 'هذا الخيار لا يطابق القاعدة. استثناء.', 3: 'هذا الخيار لا يطابق القاعدة. استثناء.' } },
    { type: 'thinking', q: 'ما البديل الأفضل غالبًا؟',
      options: ['دالة افتراضية', 'void*', 'static_cast', 'union'], answer: 0,
      explain: 'تصميم.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تصميم.', 2: 'هذا الخيار لا يطابق القاعدة. تصميم.', 3: 'هذا الخيار لا يطابق القاعدة. تصميم.' } }
  ]
};
