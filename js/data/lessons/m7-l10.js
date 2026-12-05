/* Module 07 — Lesson 10: Static Binding vs Dynamic Binding */
window.LESSONS['m7-l10'] = {
  ar: 'الربط الساكن مقابل الديناميكي (Static Binding vs Dynamic Binding)',
  meta: { min: 30, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'فهمنا كل نوع. السؤال الآن: <strong>أيهما أختار؟</strong> الساكن أسرع ويسمح بالتضمين (inline) لكنه لا يعرف النوع الحقيقي. الديناميكي أكثر مرونة وفيه كلفة بسيطة. القاعدة: اجعل الدالة <code>virtual</code> فقط إذا كان المتوقع أن تُخصَّص في المشتقات.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['المقارنة العملية بين الاثنين.', 'قراءة نتيجة مثال مشترك.', 'اختيار virtual أو لا.', 'معرفة أثرهما على التضمين والأداء.', 'القاعدة: لا virtual بلا حاجة.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'المقارنة', head: ['المعيار', 'ساكن', 'ديناميكي'], rows: [
        ['الحسم', 'الترجمة', 'التشغيل'],
        ['السرعة', 'أعلى', 'أبطأ قليلًا'],
        ['inline', 'ممكن', 'صعب'],
        ['المرونة', 'محدودة', 'عالية'],
        ['الشرط', '—', 'virtual + مؤشر/مرجع']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'دالة ثابتة السلوك في كل المشتقات: غير virtual. دالة قد يختلف سلوكها: virtual.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'نفس الكود بالاثنين', code: String.raw`#include <iostream>
using namespace std;

struct Base {
    string who() const { return "Base"; }                  // static
    virtual string vwho() const { return "Base"; }         // dynamic
    virtual ~Base() = default;
};
struct Derived : Base {
    string who() const { return "Derived"; }
    string vwho() const override { return "Derived"; }
};

int main() {
    Derived d;
    const Base& r = d;
    cout << r.who() << " " << r.vwho() << " " << d.who() << endl;
}`,
        output: 'Base Derived Derived',
        steps: ['<code>who</code> ساكنة: النتيجة بنوع المرجع <code>Base</code>.', '<code>vwho</code> ديناميكية: بالنوع الحقيقي.', 'الناتج: <code>Base Derived Derived</code>.'],
        why: 'الاثنان في نفس الصنف.' },
      { t: 'h3', h: 'الكلفة' },
      { t: 'code', level: 'INTERMEDIATE', title: 'قياس بسيط للفرق', code: String.raw`#include <iostream>
using namespace std;

struct P { int a; int f() const { return a; } };
struct V { int a; virtual int f() const { return a; } virtual ~V() = default; };

int main() {
    cout << sizeof(P) << " " << (sizeof(V) > sizeof(P)) << endl;
}`,
        output: '4 1',
        steps: ['الدالة الافتراضية تضيف مؤشرًا لكل كائن.', 'الناتج: <code>4 1</code> (حجم <code>P</code> عادة 4).'],
        why: 'الكلفة في الحجم والنداء غير المباشر.' },
      { t: 'h3', h: 'اختيار التصميم' },
      { t: 'code', level: 'ADVANCED', title: 'أي دوال تصبح virtual؟', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Document {
    string title_;
public:
    explicit Document(string t) : title_(std::move(t)) {}
    virtual ~Document() = default;
    const string& title() const { return title_; }           // same for everyone: not virtual
    virtual string render() const { return "<" + title_ + ">"; }   // customizable: virtual
};
class Pdf : public Document {
public:
    using Document::Document;
    string render() const override { return "PDF:" + title(); }
};

int main() {
    Pdf p("cv");
    const Document& d = p;
    cout << d.title() << " " << d.render() << endl;
}`,
        output: 'cv PDF:cv',
        steps: ['<code>title</code> ثابتة المعنى فتبقى ساكنة.', '<code>render</code> تختلف فتكون افتراضية.', 'الناتج: <code>cv PDF:cv</code>.'],
        why: 'اجعل virtual فقط ما يلزم.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm7a-binding', title: 'Static Binding vs Dynamic Binding', cap: 'متى نختار كلًا منهما؟' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'أسعار', code: String.raw`#include <iostream>
using namespace std;

struct Product {
    double price;
    explicit Product(double p) : price(p) {}
    virtual ~Product() = default;
    double base() const { return price; }                        // static
    virtual double tax() const { return price * 0.14; }          // dynamic
};
struct Book : Product {
    using Product::Product;
    double tax() const override { return 0; }
};

int main() { Book b(100); const Product& p = b; cout << p.base() << " " << p.tax() << endl; }`,
        output: '100 0',
        steps: ['السعر الأساسي ثابت، والضريبة تتخصص.'],
        why: 'تقسيم منطقي.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'متى؟', head: ['الحالة', 'الاختيار'], rows: [
        ['سلوك ثابت', 'ساكن'],
        ['سلوك يتخصص', 'ديناميكي'],
        ['حلقة ساخنة جدًا', 'ساكن/قوالب'],
        ['قائمة غير متجانسة', 'ديناميكي']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'perf', t: 'أداء', h: 'دوال صغيرة ساكنة.' },
        { ic: 'ui', t: 'واجهة', h: 'draw ديناميكية.' },
        { ic: 'math', t: 'رياضيات', h: 'قوالب.' },
        { ic: 'plug', t: 'إضافات', h: 'ديناميكية.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`virtual int getId() const;   // ✗ ثابتة السلوك`, why: 'كلفة بلا فائدة.', right: String.raw`int getId() const;   // ✓`, avoid: 'لا virtual بلا حاجة.' },
      { t: 'fix', wrong: String.raw`double tax() const;   // يتوقع تخصيصًا ✗`, why: 'لا تخصيص.', right: String.raw`virtual double tax() const;   // ✓`, avoid: 'virtual للمتخصص.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['virtual للمتخصص فقط.', 'اترك الباقي ساكنًا.', 'قس قبل التحسين.', 'وثّق نقاط التخصيص.', 'اختر القوالب للأداء الحرج.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الساكن أسرع.', 'الديناميكي أكثر مرونة.', 'virtual للمتخصص فقط.', 'يؤثر على inline والحجم.', 'اختر بحسب الحاجة.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Virtual Function Tables</span> (شرح مفاهيمي).' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'أنشئ دالتين: ساكنة وافتراضية، واطبع الفرق عبر مؤشر الأساس.',
      hint: 'قارن.',
      solution: { h: 'الناتج <code>B D</code>.', code: String.raw`#include <iostream>
using namespace std;

struct B { string s() const { return "B"; } virtual string v() const { return "B"; } virtual ~B() = default; };
struct D : B { string s() const { return "D"; } string v() const override { return "D"; } };

int main() { D d; B* p = &d; cout << p->s() << " " << p->v() << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'قس هل <code>sizeof</code> يزيد بوجود virtual.',
      hint: 'vptr.',
      solution: { h: 'الناتج <code>1</code>.', code: String.raw`#include <iostream>
using namespace std;

struct P { int a; };
struct V { int a; virtual void f() {} virtual ~V() = default; };

int main() { cout << (sizeof(V) > sizeof(P)) << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'متى تفضل القوالب على virtual؟',
      hint: 'أداء.',
      solution: { h: 'حين يُعرف النوع وقت الترجمة وتحتاج أداءً عاليًا لأن القوالب تسمح بالتضمين بلا كلفة نداء غير مباشر.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'أيهما أسرع؟',
      options: ['الساكن', 'الديناميكي', 'متساويان', 'لا يمكن القياس'], answer: 0,
      explain: 'مباشر.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. مباشر.', 2: 'هذا الخيار لا يطابق القاعدة. مباشر.', 3: 'هذا الخيار لا يطابق القاعدة. مباشر.' } },
    { type: 'mcq', q: 'متى نستعمل virtual؟',
      options: ['حين يتخصص السلوك', 'دائمًا', 'أبدًا', 'للأعضاء الساكنة'], answer: 0,
      explain: 'قاعدة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. قاعدة.', 2: 'هذا الخيار لا يطابق القاعدة. قاعدة.', 3: 'هذا الخيار لا يطابق القاعدة. قاعدة.' } },
    { type: 'tf', q: 'virtual تزيد حجم الكائن.', answer: true,
      explain: 'vptr.' },
    { type: 'tf', q: 'كل الدوال يجب أن تكون virtual.', answer: false,
      explain: 'فقط ما يتخصص.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct A { string s() const { return "A"; } virtual string v() const { return "A"; } virtual ~A() = default; };
struct B : A { string s() const { return "B"; } string v() const override { return "B"; } };
int main() { B b; A& a = b; cout << a.s() << a.v() << endl; }`,
      options: ['AB', 'BB', 'AA', 'BA'], answer: 0,
      explain: 'ساكنة ثم ديناميكية.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. ساكنة ثم ديناميكية.', 2: 'هذا الخيار لا يطابق القاعدة. ساكنة ثم ديناميكية.', 3: 'هذا الخيار لا يطابق القاعدة. ساكنة ثم ديناميكية.' } },
    { type: 'error', q: 'ما العيب؟', code: String.raw`struct A { virtual int id() const { return 1; } };   // ثابتة السلوك`,
      options: ['كلفة بلا حاجة', 'لا يُترجم', 'تسريب', 'لا عيب'], answer: 0,
      explain: 'لا تتخصص.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. لا تتخصص.', 2: 'هذا الخيار لا يطابق القاعدة. لا تتخصص.', 3: 'هذا الخيار لا يطابق القاعدة. لا تتخصص.' } },
    { type: 'complete', q: 'أكمل.', code: '______ double tax() const;', accepted: ['virtual'],
      explain: 'virtual.' },
    { type: 'analysis', q: 'ما أثر virtual على inline؟',
      options: ['يصعبه', 'يسهله', 'لا أثر', 'يمنع الترجمة'], answer: 0,
      explain: 'نداء غير مباشر.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. نداء غير مباشر.', 2: 'هذا الخيار لا يطابق القاعدة. نداء غير مباشر.', 3: 'هذا الخيار لا يطابق القاعدة. نداء غير مباشر.' } },
    { type: 'thinking', q: 'ما القاعدة العملية؟',
      options: ['virtual للمتخصص فقط', 'virtual للكل', 'لا virtual', 'القوالب دائمًا'], answer: 0,
      explain: 'اقتصاد.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. اقتصاد.', 2: 'هذا الخيار لا يطابق القاعدة. اقتصاد.', 3: 'هذا الخيار لا يطابق القاعدة. اقتصاد.' } }
  ]
};
