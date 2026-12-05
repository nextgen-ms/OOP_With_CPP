/* Module 06 — Lesson 17: Using Base Class Members */
window.LESSONS['m6-l17'] = {
  ar: 'استعمال أعضاء الصنف الأساسي (Using Base Class Members)',
  meta: { min: 30, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'من داخل المشتق نصل لأعضاء الأساس بثلاث طرق: <strong>الاسم المباشر</strong> إذا لم يكن مخفيًا، و<strong>التحديد بالنطاق</strong> <code>Base::x</code> إذا كان مخفيًا، و<strong>التصريح <code>using</code></strong> لإعادة إظهار الأعضاء. نتعلم متى نختار كلًا منها.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['الوصول المباشر لأعضاء الأساس.', 'تحديد الأساس عند التعارض.', 'استعمال <code>using Base::member</code>.', 'وراثة المُنشئات بـ <code>using</code>.', 'معرفة قيود الوصول (private).'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'طرق الوصول', head: ['الطريقة', 'متى؟'], rows: [
        ['<code>x</code>', 'لا تعارض'],
        ['<code>Base::x</code>', 'مخفي بعضو المشتق'],
        ['<code>using Base::x;</code>', 'إعادة إظهار/رفع الوصول'],
        ['<code>this-&gt;x</code>', 'في القوالب']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'عند وجود عضو بنفس الاسم في المشتق يحجب عضو الأساس. للوصول للأساس: <code>Base::x</code>.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'التحديد بالنطاق', code: String.raw`#include <iostream>
using namespace std;

struct Base { int x = 1; };
struct D : Base {
    int x = 2;
    void show() const { cout << x << " " << Base::x << " " << this->x << endl; }
};

int main() { D().show(); }`,
        output: '2 1 2',
        steps: ['<code>x</code> داخل <code>D</code> تشير إلى عضو المشتق.', '<code>Base::x</code> تصل لعضو الأساس المخفي.', 'الناتج: <code>2 1 2</code>.'],
        why: 'التحديد بالنطاق يكسر الإخفاء.' },
      { t: 'h3', h: 'using للأعضاء' },
      { t: 'code', level: 'INTERMEDIATE', title: 'رفع الوصول لعضو محمي', code: String.raw`#include <iostream>
using namespace std;

class Base {
protected:
    int secret_ = 9;
};
class Open : public Base {
public:
    using Base::secret_;              // make it public in Open
};

int main() {
    Open o;
    o.secret_ = 5;
    cout << o.secret_ << endl;
}`,
        output: '5',
        steps: ['<code>using</code> تحدد الوصول الجديد حسب موضع التصريح (public هنا).', 'الخارج يستطيع الآن قراءة <code>secret_</code> وتعديله.', 'الناتج: <code>5</code>.'],
        why: 'استعمله بحذر فهو يكسر نية الأساس.' },
      { t: 'h3', h: 'وراثة المُنشئات' },
      { t: 'code', level: 'ADVANCED', title: 'using Base::Base', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Widget {
    string name_;
    int w_, h_;
public:
    Widget(string n, int w, int h) : name_(std::move(n)), w_(w), h_(h) {}
    int area() const { return w_ * h_; }
    const string& name() const { return name_; }
};
class Button : public Widget {
public:
    using Widget::Widget;            // inherit Widget(string,int,int)
    void click() const { cout << name() << " clicked (" << area() << ")" << endl; }
};

int main() {
    Button b("OK", 10, 4);
    b.click();
}`,
        output: 'OK clicked (40)',
        steps: ['<code>Button</code> يحصل على مُنشئ <code>Widget</code> دون إعادة كتابته.', 'يضيف <code>click</code>.', 'الناتج: <code>OK clicked (40)</code>.'],
        why: 'لا تستعملها إن كان المشتق يضيف أعضاء تحتاج قيمًا.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm6a-hierarchy', title: 'Using Base Class Members', cap: 'نصل لأعضاء الأساس مباشرة أو بتحديد النطاق أو بـ using.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'مدير ومقدار', code: String.raw`#include <iostream>
using namespace std;

struct Account {
    double bal = 100;
    void show() const { cout << "Account " << bal << endl; }
};
struct Savings : Account {
    double bal = 5;                 // hides Account::bal (poor design)
    void both() const { cout << bal << " " << Account::bal << endl; }
};

int main() { Savings s; s.both(); }`,
        output: '5 100',
        steps: ['الإخفاء يبرر التحديد بالنطاق.', 'لكن الأفضل تجنب أسماء متشابهة.'],
        why: 'سمّ الأعضاء بأسماء مختلفة.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'الأدوات', head: ['الأداة', 'الغرض'], rows: [
        ['<code>Base::x</code>', 'وصول محدد'],
        ['<code>using Base::x</code>', 'إعادة إظهار'],
        ['<code>using Base::Base</code>', 'وراثة المُنشئات']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'ui', t: 'واجهة', h: 'Button يرث مُنشئ Widget.' },
        { ic: 'lib', t: 'مكتبة', h: 'رفع وصول عضو محمي.' },
        { ic: 'fix', t: 'إصلاح', h: 'Base::f لتجاوز الإخفاء.' },
        { ic: 'tpl', t: 'قوالب', h: 'this-&gt;x في أساس معتمد.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`struct D : Base { int x; void f() { cout << x; } };   // يقصد Base::x ✗`, why: 'يحجب عضو الأساس.', right: String.raw`cout << Base::x;   // ✓`, avoid: 'حدد النطاق.' },
      { t: 'fix', wrong: String.raw`using Base::secret_;   // في قسم private ✗ لا يفيد`, why: 'موضع using يحدد الوصول.', right: String.raw`public: using Base::secret_;   // ✓`, avoid: 'ضعها في القسم المناسب.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['تجنب أسماء متطابقة بين الأساس والمشتق.', 'استعمل Base:: لتوضيح المصدر.', 'using للمُنشئات حين تناسب.', 'لا ترفع الوصول بلا ضرورة.', 'وثّق السبب.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الاسم المباشر ثم Base:: ثم using.', 'using ترفع أو تعيد الأعضاء.', 'using Base::Base لوراثة المُنشئات.', 'موضع using يحدد الوصول.', 'تجنب التعارض في الأسماء.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">The Scope Resolution Operator</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اطبع عضو الأساس المخفي بـ <code>Base::x</code>.',
      hint: 'النطاق.',
      solution: { h: 'الناتج <code>1</code>.', code: String.raw`#include <iostream>
using namespace std;

struct B { int x = 1; };
struct D : B { int x = 2; void f() const { cout << B::x << endl; } };

int main() { D().f(); }` } },
    { type: 'practical', level: 'متوسط',
      q: 'ورّث المُنشئ واستدعِ <code>area</code>.',
      hint: 'using Base::Base.',
      solution: { h: 'الناتج <code>12</code>.', code: String.raw`#include <iostream>
using namespace std;

struct R { int w, h; R(int w, int h) : w(w), h(h) {} int area() const { return w * h; } };
struct Sq : R { using R::R; };

int main() { Sq s(3, 4); cout << s.area() << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا لا يُنصح بكثرة using لرفع وصول أعضاء الأساس؟',
      hint: 'نية الأساس.',
      solution: { h: 'لأنها تكسر نية الأساس في الحماية وتربط المشتق بتفاصيله الداخلية.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'كيف نصل لعضو الأساس المخفي؟',
      options: ['Base::x', 'this.x', 'super.x', 'x::Base'], answer: 0,
      explain: 'النطاق.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. النطاق.', 2: 'هذا الخيار لا يطابق القاعدة. النطاق.', 3: 'هذا الخيار لا يطابق القاعدة. النطاق.' } },
    { type: 'mcq', q: 'ماذا تفعل using Base::Base؟',
      options: ['ترث المُنشئات', 'تخفي', 'تحذف', 'تنسخ'], answer: 0,
      explain: 'وراثة المُنشئات.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. وراثة المُنشئات.', 2: 'هذا الخيار لا يطابق القاعدة. وراثة المُنشئات.', 3: 'هذا الخيار لا يطابق القاعدة. وراثة المُنشئات.' } },
    { type: 'tf', q: 'using تعيد إظهار عضو الأساس المخفي.', answer: true,
      explain: 'نعم.' },
    { type: 'tf', q: 'عضو المشتق بنفس الاسم لا يخفي عضو الأساس.', answer: false,
      explain: 'يخفيه.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct B { int x = 1; };
struct D : B { int x = 5; int s() const { return x + B::x; } };
int main() { cout << D().s() << endl; }`,
      options: ['6', '5', '1', '10'], answer: 0,
      explain: '5 + 1.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. 5 + 1.', 2: 'هذا الخيار لا يطابق القاعدة. 5 + 1.', 3: 'هذا الخيار لا يطابق القاعدة. 5 + 1.' } },
    { type: 'error', q: 'لماذا الخطأ؟', code: String.raw`struct B { int x; };
struct D : B { int x; };
int main() { D d; return d.B::x + d.x + d.y; }`,
      options: ['y غير موجود', 'B::x', 'لأن struct', 'لا خطأ'], answer: 0,
      explain: 'y غير معرّف.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. y غير معرّف.', 2: 'هذا الخيار لا يطابق القاعدة. y غير معرّف.', 3: 'هذا الخيار لا يطابق القاعدة. y غير معرّف.' } },
    { type: 'complete', q: 'أكمل.', code: 'using ______::x;', accepted: ['Base'],
      explain: 'اسم الأساس.' },
    { type: 'analysis', q: 'متى نستعمل Base::x؟',
      options: ['عند إخفائه', 'دائمًا', 'أبدًا', 'للدوال الساكنة'], answer: 0,
      explain: 'للتحديد.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. للتحديد.', 2: 'هذا الخيار لا يطابق القاعدة. للتحديد.', 3: 'هذا الخيار لا يطابق القاعدة. للتحديد.' } },
    { type: 'thinking', q: 'لماذا نتجنب تشابه الأسماء؟',
      options: ['لتفادي الإخفاء والارتباك', 'للسرعة', 'لتقليل الكود', 'لأنه ممنوع'], answer: 0,
      explain: 'وضوح.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. وضوح.', 2: 'هذا الخيار لا يطابق القاعدة. وضوح.', 3: 'هذا الخيار لا يطابق القاعدة. وضوح.' } }
  ]
};
