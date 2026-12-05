/* Module 07 — Lesson 19: Polymorphism Through Base Pointers */
window.LESSONS['m7-l19'] = {
  ar: 'تعدد الأشكال عبر مؤشرات الأساس (Polymorphism Through Base Pointers)',
  meta: { min: 35, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'مؤشر الأساس <code>Base*</code> يمكنه أن يشير إلى أي مشتق، ومن خلاله نستدعي الدوال الافتراضية فيصل النداء للنوع الحقيقي. المؤشرات تتيح أيضًا <strong>القيم الفارغة</strong> (<code>nullptr</code>) وإعادة الإسناد لنقاط أخرى. ونحتاج أن نحدد من <strong>يملك</strong> الكائن: مؤشر خام للاستعارة، ومؤشر ذكي للملكية.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['تخزين مشتقات مختلفة بمؤشرات الأساس.', 'فهم الملكية: خام للاستعارة وذكي للملكية.', 'التعامل مع <code>nullptr</code>.', 'إعادة إسناد المؤشر لكائنات مختلفة.', 'المؤشرات في الحاويات والدوال.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'أي مؤشر؟', head: ['الحاجة', 'المؤشر'], rows: [
        ['أملك الكائن', '<code>unique_ptr&lt;Base&gt;</code>'],
        ['ملكية مشتركة', '<code>shared_ptr&lt;Base&gt;</code>'],
        ['أستعمل فقط', '<code>Base*</code> أو <code>Base&amp;</code>'],
        ['قد يكون فارغًا', '<code>Base*</code>']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'المؤشر الخام لا يملك. من أنشأ بـ <code>new</code> يملك بـ <code>unique_ptr</code>.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'مؤشر واحد لأنواع كثيرة', code: String.raw`#include <iostream>
using namespace std;

struct Animal { virtual ~Animal() = default; virtual const char* sound() const = 0; };
struct Dog : Animal { const char* sound() const override { return "woof"; } };
struct Cat : Animal { const char* sound() const override { return "meow"; } };

int main() {
    Dog d; Cat c;
    const Animal* p = &d;
    cout << p->sound() << " ";
    p = &c;                              // same pointer, different object
    cout << p->sound() << endl;
}`,
        output: 'woof meow',
        steps: ['المؤشر يعيد الإسناد بين كائنين.', 'كل نداء يصل للنوع الحقيقي.', 'الناتج: <code>woof meow</code>.'],
        why: 'المؤشر يمكن أن يتغير هدفه.' },
      { t: 'h3', h: 'الملكية' },
      { t: 'code', level: 'INTERMEDIATE', title: 'الملكية بمؤشر ذكي', code: String.raw`#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct Unit { virtual ~Unit() { cout << "~Unit "; } virtual int hp() const = 0; };
struct Tank : Unit { ~Tank() override { cout << "~Tank "; } int hp() const override { return 100; } };
struct Scout : Unit { ~Scout() override { cout << "~Scout "; } int hp() const override { return 30; } };

int main() {
    vector<unique_ptr<Unit>> army;
    army.push_back(make_unique<Tank>());
    army.push_back(make_unique<Scout>());
    int total = 0;
    for (auto& u : army) total += u->hp();
    cout << total << endl;
}`,
        output: '130\n~Tank ~Unit ~Scout ~Unit ',
        steps: ['الحاوية تملك الوحدات.', 'عند نهاية <code>main</code> تُحذف بترتيب العناصر.', 'الناتج: <code>130</code> ثم <code>~Tank ~Unit ~Scout ~Unit</code> (على السطر نفسه).'],
        why: 'لا <code>delete</code> يدوي.' },
      { t: 'h3', h: 'الاستعارة والفحص' },
      { t: 'code', level: 'ADVANCED', title: 'مؤشر خام لا يملك', code: String.raw`#include <iostream>
#include <memory>
using namespace std;

struct Shape { virtual ~Shape() = default; virtual double area() const = 0; };
struct Sq : Shape { double s; explicit Sq(double s) : s(s) {} double area() const override { return s * s; } };

double areaOrZero(const Shape* s) { return s ? s->area() : 0; }     // pointer may be null

int main() {
    auto owner = make_unique<Sq>(4);
    cout << areaOrZero(owner.get()) << " " << areaOrZero(nullptr) << endl;
}`,
        output: '16 0',
        steps: ['<code>owner</code> يملك والدالة تستعير.', 'الفحص <code>s ?</code> يتعامل مع <code>nullptr</code>.', 'الناتج: <code>16 0</code>.'],
        why: 'استعمل المؤشر الخام حين يكون الغياب ممكنًا.' },
      { t: 'h3', h: 'مصنع يعيد مؤشرًا ذكيًا' },
      { t: 'code', level: 'ADVANCED', title: 'Factory', code: String.raw`#include <iostream>
#include <memory>
#include <string>
using namespace std;

struct Parser { virtual ~Parser() = default; virtual int parse(const string& s) const = 0; };
struct Decimal : Parser { int parse(const string& s) const override { return stoi(s); } };
struct Hex : Parser { int parse(const string& s) const override { return stoi(s, nullptr, 16); } };

unique_ptr<Parser> make(bool hex) {
    if (hex) return make_unique<Hex>();
    return make_unique<Decimal>();
}

int main() {
    cout << make(false)->parse("255") << " " << make(true)->parse("ff") << endl;
}`,
        output: '255 255',
        steps: ['الدالة تُنشئ النوع المناسب وتعيده بمؤشر ذكي للأساس.', 'المستعمل لا يرى الأنواع الحقيقية.', 'الناتج: <code>255 255</code>.'],
        why: 'نمط Factory الأساسي.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm7a-dispatch', title: 'Polymorphism Through Base Pointers', cap: 'مؤشر واحد يمكنه الإشارة لأنواع كثيرة.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'رسام', code: String.raw`#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct Drawable { virtual ~Drawable() = default; virtual void draw() const = 0; };
struct Line : Drawable { void draw() const override { cout << "line "; } };
struct Dot : Drawable { void draw() const override { cout << "dot "; } };

void render(const vector<unique_ptr<Drawable>>& scene) { for (auto& d : scene) d->draw(); cout << endl; }

int main() {
    vector<unique_ptr<Drawable>> s;
    s.push_back(make_unique<Line>());
    s.push_back(make_unique<Dot>());
    s.push_back(make_unique<Line>());
    render(s);
}`,
        output: 'line dot line ',
        steps: ['مشهد من عناصر مختلفة بواجهة موحدة.'],
        why: 'قلب أي محرك رسوم.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'المؤشرات', head: ['النوع', 'ملكية', 'فارغ؟'], rows: [
        ['unique_ptr', 'حصرية', 'نعم'],
        ['shared_ptr', 'مشتركة', 'نعم'],
        ['Base*', 'لا', 'نعم'],
        ['Base&', 'لا', 'لا']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'scene', t: 'مشهد', h: 'عناصر رسم.' },
        { ic: 'game', t: 'لعبة', h: 'وحدات.' },
        { ic: 'plug', t: 'إضافات', h: 'تحميل ديناميكي.' },
        { ic: 'fact', t: 'مصنع', h: 'إنشاء بحسب نوع.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`Shape* s = new Sq(2);   // بلا delete ✗`, why: 'تسريب.', right: String.raw`auto s = make_unique<Sq>(2);   // ✓`, avoid: 'مؤشر ذكي.' },
      { t: 'fix', wrong: String.raw`Shape* s = &make();   // مؤقت ✗`, why: 'مؤشر معلق.', right: String.raw`auto s = make_unique<Sq>(2);   // ✓`, avoid: 'لا عنوان لمؤقت.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['مؤشر ذكي للملكية.', 'خام للاستعارة.', 'افحص nullptr.', 'هادم virtual.', 'لا تخزن عنوان مؤقت.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['مؤشر الأساس يشير لأي مشتق.', 'الملكية بمؤشر ذكي.', 'الخام للاستعارة.', 'قد يكون nullptr.', 'المصنع يخفي الأنواع.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Polymorphism Through References</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اجعل مؤشرًا يشير لكائنين بالتتابع واطبع.',
      hint: 'إعادة الإسناد.',
      solution: { h: 'الناتج <code>a b</code>.', code: String.raw`#include <iostream>
using namespace std;

struct S { virtual ~S() = default; virtual const char* n() const = 0; };
struct A : S { const char* n() const override { return "a "; } };
struct B : S { const char* n() const override { return "b"; } };

int main() { A a; B b; const S* p = &a; cout << p->n(); p = &b; cout << p->n() << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'اكتب دالة تأخذ مؤشرًا قد يكون فارغًا وتعيد 0.',
      hint: 'nullptr.',
      solution: { h: 'الناتج <code>0 7</code>.', code: String.raw`#include <iostream>
using namespace std;

struct S { virtual ~S() = default; virtual int v() const = 0; };
struct A : S { int v() const override { return 7; } };

int get(const S* s) { return s ? s->v() : 0; }

int main() { A a; cout << get(nullptr) << " " << get(&a) << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا لا نُعيد مؤشرًا خامًا من مصنع؟',
      hint: 'الملكية.',
      solution: { h: 'لأن المستعمل لن يعرف من يملك الكائن فقد يتسرب أو يحذف مرتين، بينما unique_ptr يوضح الملكية.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ماذا يشير <code>Base*</code>؟',
      options: ['إلى أي مشتق', 'إلى الأساس فقط', 'إلى static', 'إلى const'], answer: 0,
      explain: 'تعدد.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تعدد.', 2: 'هذا الخيار لا يطابق القاعدة. تعدد.', 3: 'هذا الخيار لا يطابق القاعدة. تعدد.' } },
    { type: 'mcq', q: 'أي مؤشر للملكية الحصرية؟',
      options: ['unique_ptr', 'Base*', 'weak_ptr', 'Base&'], answer: 0,
      explain: 'حصرية.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. حصرية.', 2: 'هذا الخيار لا يطابق القاعدة. حصرية.', 3: 'هذا الخيار لا يطابق القاعدة. حصرية.' } },
    { type: 'tf', q: 'المؤشر الخام يملك الكائن.', answer: false,
      explain: 'لا.' },
    { type: 'tf', q: 'مؤشر الأساس قد يكون nullptr.', answer: true,
      explain: 'نعم.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct S { virtual ~S() = default; virtual int v() const = 0; };
struct A : S { int v() const override { return 1; } };
struct B : S { int v() const override { return 2; } };
int main() { A a; B b; const S* p = &a; int t = p->v(); p = &b; t += p->v(); cout << t << endl; }`,
      options: ['3', '1', '2', '4'], answer: 0,
      explain: '1 + 2.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. 1 + 2.', 2: 'هذا الخيار لا يطابق القاعدة. 1 + 2.', 3: 'هذا الخيار لا يطابق القاعدة. 1 + 2.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`Shape* s = new Sq(2);`,
      options: ['تسريب بلا delete', 'لا مشكلة', 'بطء', 'لا يُترجم'], answer: 0,
      explain: 'استعمل unique_ptr.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. استعمل unique_ptr.', 2: 'هذا الخيار لا يطابق القاعدة. استعمل unique_ptr.', 3: 'هذا الخيار لا يطابق القاعدة. استعمل unique_ptr.' } },
    { type: 'complete', q: 'أكمل.', code: 'auto s = ______<Sq>(2);', accepted: ['make_unique'],
      explain: 'make_unique.' },
    { type: 'analysis', q: 'متى نستعمل Base* بدل Base&؟',
      options: ['حين يكون الغياب ممكنًا', 'دائمًا', 'أبدًا', 'للسرعة'], answer: 0,
      explain: 'nullptr.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. nullptr.', 2: 'هذا الخيار لا يطابق القاعدة. nullptr.', 3: 'هذا الخيار لا يطابق القاعدة. nullptr.' } },
    { type: 'thinking', q: 'ما فائدة المصنع؟',
      options: ['إخفاء الأنواع الحقيقية', 'السرعة', 'تقليل الأصناف', 'حذف الأساس'], answer: 0,
      explain: 'فصل.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. فصل.', 2: 'هذا الخيار لا يطابق القاعدة. فصل.', 3: 'هذا الخيار لا يطابق القاعدة. فصل.' } }
  ]
};
