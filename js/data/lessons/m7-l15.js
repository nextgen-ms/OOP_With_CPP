/* Module 07 — Lesson 15: Virtual Destructors */
window.LESSONS['m7-l15'] = {
  ar: 'الهادم الافتراضي (Virtual Destructors)',
  meta: { min: 30, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'حين نحذف كائنًا مشتقًا عبر مؤشر للأساس <strong>بلا هادم افتراضي</strong> فالسلوك غير معرّف: عادةً يُستدعى هادم الأساس فقط ويتسرب ما يملكه المشتق. القاعدة: أي صنف يُراد استعماله كأساس متعدد الأشكال يُعلن <code>virtual ~Base()</code>. ونتعلم هنا الصيغ الصحيحة وما يحدث عند الإهمال.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['إثبات الخطر عمليًا.', 'كتابة هادم افتراضي صحيح.', 'هادم افتراضي صرف مع جسم.', 'التمييز بين <code>= default</code> والمنفذ.', 'الاستعانة بـ <code>unique_ptr</code>.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'callout', k: 'warn', title: 'تنبيه', h: 'حذف مشتق عبر <code>Base*</code> بلا <code>virtual ~Base()</code> سلوك غير معرّف.' },
      { t: 'table', cap: 'القاعدة', head: ['الصنف', 'الهادم'], rows: [
        ['أساس متعدد الأشكال', 'public virtual'],
        ['أساس غير متعدد الأشكال (غير محذوف عبر الأساس)', 'protected غير virtual'],
        ['صنف نهائي', 'عادي']
      ] }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'التسريب', code: String.raw`#include <iostream>
using namespace std;

struct Base { virtual ~Base() { cout << "~Base" << endl; } };
struct Derived : Base {
    int* buf = new int[4];
    ~Derived() override { delete[] buf; cout << "~Derived (freed)" << endl; }
};

int main() {
    Base* p = new Derived;
    delete p;                 // virtual dtor: ~Derived runs first
}`,
        output: '~Derived (freed)\n~Base',
        steps: ['بفضل virtual يُستدعى <code>~Derived</code> أولًا فيحرر المصفوفة.', 'ثم <code>~Base</code>.', 'الناتج: <code>~Derived (freed)</code> ثم <code>~Base</code>.'],
        why: 'لو حذفنا <code>virtual</code> لتسرب <code>buf</code>.' },
      { t: 'h3', h: 'الهادم الصرف' },
      { t: 'code', level: 'INTERMEDIATE', title: '= 0 مع جسم', code: String.raw`#include <iostream>
using namespace std;

struct Interface {
    virtual ~Interface() = 0;               // pure destructor makes the class abstract
};
Interface::~Interface() { cout << "~Interface" << endl; }     // must still have a body

struct Impl : Interface { ~Impl() override { cout << "~Impl" << endl; } };

int main() { Impl i; }`,
        output: '~Impl\n~Interface',
        steps: ['الهادم الصرف يجعل الصنف مجردًا حتى بلا دوال أخرى.', 'لازم له جسم لأن هادم الأساس يُستدعى دائمًا.', 'الناتج: <code>~Impl</code> ثم <code>~Interface</code>.'],
        why: 'نادر لكنه مفيد لصنف بلا دوال صرفة أخرى.' },
      { t: 'h3', h: 'مع unique_ptr' },
      { t: 'code', level: 'ADVANCED', title: 'حذف آمن تلقائي', code: String.raw`#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct Res { virtual ~Res() { cout << "~Res "; } };
struct File : Res { ~File() override { cout << "~File "; } };
struct Socket : Res { ~Socket() override { cout << "~Socket "; } };

int main() {
    {
        vector<unique_ptr<Res>> v;
        v.push_back(make_unique<File>());
        v.push_back(make_unique<Socket>());
    }
    cout << endl;
}`,
        output: '~File ~Res ~Socket ~Res ',
        steps: ['<code>unique_ptr&lt;Res&gt;</code> يحذف عبر الأساس.', 'الهادم الافتراضي يضمن الهدم الصحيح لكل مشتق.', 'الناتج: <code>~File ~Res ~Socket ~Res</code>.'],
        why: 'لا حاجة لـ <code>delete</code> يدوي.' },
      { t: 'h3', h: 'الأساس غير المخصص للحذف الديناميكي' },
      { t: 'code', level: 'ADVANCED', title: 'هادم محمي', code: String.raw`#include <iostream>
using namespace std;

class Mixin {
protected:
    ~Mixin() = default;                      // cannot delete through Mixin*, no virtual needed
};
class Widget : private Mixin {
public:
    ~Widget() { cout << "~Widget" << endl; }
};

int main() { Widget w; }`,
        output: '~Widget',
        steps: ['الهادم المحمي يمنع الحذف عبر مؤشر الأساس.', 'لا حاجة لـ virtual حينها.', 'الناتج: <code>~Widget</code>.'],
        why: 'بديل لمن لا يريد تعدد أشكال.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm7a-dispatch', title: 'Virtual Destructors', cap: 'أي أساس متعدد الأشكال يحتاج هادمًا افتراضيًا.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'محرك رسوم', code: String.raw`#include <iostream>
#include <memory>
using namespace std;

struct Renderer { virtual ~Renderer() { cout << "release base" << endl; } virtual void draw() const = 0; };
struct GpuRenderer : Renderer {
    ~GpuRenderer() override { cout << "free GPU memory" << endl; }
    void draw() const override { cout << "draw" << endl; }
};

int main() {
    unique_ptr<Renderer> r = make_unique<GpuRenderer>();
    r->draw();
}`,
        output: 'draw\nfree GPU memory\nrelease base',
        steps: ['تحرير ذاكرة GPU يتم بفضل الهادم الافتراضي.'],
        why: 'مثال على موارد حقيقية.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'الخيارات', head: ['الخيار', 'متى'], rows: [
        ['public virtual', 'أساس متعدد الأشكال'],
        ['protected غير virtual', 'أساس بلا حذف عبره'],
        ['= 0 + جسم', 'أساس مجرد بلا دوال صرفة'],
        ['final', 'صنف لا يُشتق منه']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'gpu', t: 'رسوم', h: 'تحرير موارد.' },
        { ic: 'net', t: 'شبكة', h: 'إغلاق اتصالات.' },
        { ic: 'file', t: 'ملفات', h: 'إغلاق ملفات.' },
        { ic: 'plug', t: 'إضافات', h: 'حذف عبر واجهة.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`struct Base { ~Base() {} };
Base* p = new Derived; delete p;   // ✗`, why: 'سلوك غير معرّف.', right: String.raw`struct Base { virtual ~Base() = default; };   // ✓`, avoid: 'اجعله virtual.' },
      { t: 'fix', wrong: String.raw`virtual ~Interface() = 0;   // بلا جسم ✗`, why: 'خطأ ربط.', right: String.raw`Interface::~Interface() {}   // ✓`, avoid: 'أضف جسمًا.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['virtual ~Base() = default للأساس متعدد الأشكال.', 'استعمل unique_ptr.', 'هادم محمي لمن لا يريد التعدد.', 'لا تُلقِ استثناءات من الهادم.', 'اضف override للهادم المشتق.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['هادم virtual يحمي الحذف عبر الأساس.', 'بدونه سلوك غير معرّف.', 'الهادم الصرف يحتاج جسمًا.', 'unique_ptr يحذف صحيحًا.', 'المحمي بديل.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Object Slicing</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اجعل الهادم افتراضيًا واحذف عبر <code>unique_ptr</code>.',
      hint: 'virtual.',
      solution: { h: 'الناتج <code>~D ~B</code>.', code: String.raw`#include <iostream>
#include <memory>
using namespace std;

struct B { virtual ~B() { cout << " ~B"; } };
struct D : B { ~D() override { cout << "~D"; } };

int main() { unique_ptr<B> p = make_unique<D>(); p.reset(); cout << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'اكتب هادمًا صرفًا بجسم لصنف بلا دوال أخرى.',
      hint: '= 0.',
      solution: { h: 'الناتج <code>~I</code>.', code: String.raw`#include <iostream>
using namespace std;

struct I { virtual ~I() = 0; };
I::~I() { cout << "~I" << endl; }
struct C : I {};

int main() { C c; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'متى يكفي هادم محمي بدل virtual؟',
      hint: 'لا حذف عبر الأساس.',
      solution: { h: 'إذا لم يُقصد حذف الكائنات عبر مؤشر الأساس، فالهادم المحمي غير الافتراضي يمنع ذلك دون كلفة virtual.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما القاعدة للأساس متعدد الأشكال؟',
      options: ['هادم public virtual', 'هادم private', 'لا هادم', 'static'], answer: 0,
      explain: 'حذف آمن.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. حذف آمن.', 2: 'هذا الخيار لا يطابق القاعدة. حذف آمن.', 3: 'هذا الخيار لا يطابق القاعدة. حذف آمن.' } },
    { type: 'mcq', q: 'ماذا يحدث بلا virtual؟',
      options: ['سلوك غير معرّف', 'يعمل دائمًا', 'خطأ ترجمة', 'لا شيء'], answer: 0,
      explain: 'خطر.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. خطر.', 2: 'هذا الخيار لا يطابق القاعدة. خطر.', 3: 'هذا الخيار لا يطابق القاعدة. خطر.' } },
    { type: 'tf', q: 'الهادم الصرف يحتاج جسمًا.', answer: true,
      explain: 'نعم.' },
    { type: 'tf', q: 'unique_ptr&lt;Base&gt; يحذف صحيحًا بلا virtual.', answer: false,
      explain: 'يحتاجه.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct A { virtual ~A() { cout << "a"; } };
struct B : A { ~B() override { cout << "b"; } };
int main() { A* p = new B; delete p; cout << endl; }`,
      options: ['ba', 'ab', 'b', 'a'], answer: 0,
      explain: 'المشتق ثم الأساس.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. المشتق ثم الأساس.', 2: 'هذا الخيار لا يطابق القاعدة. المشتق ثم الأساس.', 3: 'هذا الخيار لا يطابق القاعدة. المشتق ثم الأساس.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`struct A { ~A() {} };
struct B : A { int* d = new int[2]; ~B() { delete[] d; } };
A* p = new B; delete p;`,
      options: ['هادم غير افتراضي', 'لا مشكلة', 'بطء', 'لا يُترجم'], answer: 0,
      explain: 'تسريب وسلوك غير معرّف.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تسريب وسلوك غير معرّف.', 2: 'هذا الخيار لا يطابق القاعدة. تسريب وسلوك غير معرّف.', 3: 'هذا الخيار لا يطابق القاعدة. تسريب وسلوك غير معرّف.' } },
    { type: 'complete', q: 'أكمل.', code: 'virtual ~Base() = ______;', accepted: ['default'],
      explain: 'default.' },
    { type: 'analysis', q: 'لماذا الهادم الصرف يحتاج جسمًا؟',
      options: ['يُستدعى دائمًا عند هدم المشتق', 'للسرعة', 'لأنه خاص', 'لأنه ساكن'], answer: 0,
      explain: 'سلسلة الهدم.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. سلسلة الهدم.', 2: 'هذا الخيار لا يطابق القاعدة. سلسلة الهدم.', 3: 'هذا الخيار لا يطابق القاعدة. سلسلة الهدم.' } },
    { type: 'thinking', q: 'متى نستعمل الهادم المحمي؟',
      options: ['حين لا نريد الحذف عبر الأساس', 'دائمًا', 'أبدًا', 'للثوابت'], answer: 0,
      explain: 'منع.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. منع.', 2: 'هذا الخيار لا يطابق القاعدة. منع.', 3: 'هذا الخيار لا يطابق القاعدة. منع.' } }
  ]
};
