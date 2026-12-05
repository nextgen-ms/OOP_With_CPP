/* Module 07 — Lesson 01: Introduction to Polymorphism */
window.LESSONS['m7-l1'] = {
  ar: 'مقدمة في تعدد الأشكال (Introduction to Polymorphism)',
  meta: { min: 30, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'كلمة <span class="en">Polymorphism</span> تعني «أشكال كثيرة». في البرمجة: <strong>واجهة واحدة وسلوكيات متعددة</strong>. نكتب كودًا يتعامل مع «شكل» عام، فيرسم الدائرة دائرة والمربع مربعًا دون أن نسأل عن النوع. بدونه نملأ الكود بسلاسل <code>if/else</code> لكل نوع جديد.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['تعريف تعدد الأشكال وفائدته.', 'رؤية مشكلة الشروط المتكررة (if/switch).', 'كتابة أول مثال بدالة افتراضية.', 'معرفة الشرطين: وراثة + virtual + مؤشر أو مرجع.', 'فهم أن إضافة نوع جديد لا تغيّر الكود القديم.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'def', term: 'تعدد الأشكال (Polymorphism)', h: 'قدرة الكود على التعامل مع كائنات من أنواع مختلفة عبر واجهة مشتركة، فينفَّذ السلوك المناسب لنوع كل كائن.' },
      { t: 'table', cap: 'مكونات التعدد الشكلي', head: ['المكوّن', 'الدور'], rows: [
        ['صنف أساسي', 'يعرّف الواجهة'],
        ['دالة <code>virtual</code>', 'نقطة التخصيص'],
        ['أصناف مشتقة', 'تعيد التعريف (override)'],
        ['مؤشر/مرجع للأساس', 'طريقة الاستعمال']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'تعدد الأشكال = وراثة + دوال <code>virtual</code> + التعامل عبر <strong>مؤشر أو مرجع</strong> للأساس.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'بدون تعدد الأشكال' },
      { t: 'code', level: 'BASIC', title: 'سلسلة if', code: String.raw`#include <iostream>
#include <string>
using namespace std;

double area(const string& kind, double a, double b) {
    if (kind == "circle") return 3 * a * a;
    if (kind == "rect") return a * b;
    return 0;                         // every new shape means editing this function
}

int main() { cout << area("circle", 2, 0) << " " << area("rect", 3, 4) << endl; }`,
        output: '12 12',
        steps: ['كل شكل جديد يعني تعديل الدالة نفسها.', 'الخطأ الإملائي في الاسم يعطي صفرًا بصمت.', 'الناتج: <code>12 12</code>.'],
        why: 'هذا ما نريد التخلص منه.' },
      { t: 'h3', h: 'مع تعدد الأشكال' },
      { t: 'code', level: 'INTERMEDIATE', title: 'الأشكال بواجهة واحدة', code: String.raw`#include <iostream>
using namespace std;

struct Shape { virtual ~Shape() = default; virtual double area() const = 0; };
struct Circle : Shape { double r; explicit Circle(double r) : r(r) {} double area() const override { return 3 * r * r; } };
struct Rect : Shape { double w, h; Rect(double w, double h) : w(w), h(h) {} double area() const override { return w * h; } };

void show(const Shape& s) { cout << s.area() << " "; }

int main() {
    show(Circle(2));
    show(Rect(3, 4));
    cout << endl;
}`,
        output: '12 12 ',
        steps: ['<code>show</code> لا تعرف النوع، تعرف فقط <code>Shape</code>.', 'كل كائن ينفّذ <code>area</code> الخاصة به.', 'الناتج: <code>12 12</code>.'],
        why: 'لا حاجة لشرط ولا لتعديل <code>show</code>.' },
      { t: 'h3', h: 'إضافة نوع جديد' },
      { t: 'code', level: 'ADVANCED', title: 'التوسع دون تعديل', code: String.raw`#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct Shape { virtual ~Shape() = default; virtual double area() const = 0; };
struct Square : Shape { double s; explicit Square(double s) : s(s) {} double area() const override { return s * s; } };
struct Triangle : Shape { double b, h; Triangle(double b, double h) : b(b), h(h) {} double area() const override { return 0.5 * b * h; } };

double total(const vector<unique_ptr<Shape>>& v) {
    double t = 0;
    for (auto& s : v) t += s->area();
    return t;
}

int main() {
    vector<unique_ptr<Shape>> v;
    v.push_back(make_unique<Square>(2));
    v.push_back(make_unique<Triangle>(4, 3));
    cout << total(v) << endl;
}`,
        output: '10',
        steps: ['<code>total</code> كُتبت بلا معرفة بنوعي <code>Square</code> و<code>Triangle</code>.', 'أضفنا نوعًا جديدًا بلا تعديلها.', 'الناتج: <code>10</code> (4 + 6).'],
        why: 'مبدأ «مفتوح للتوسع، مغلق للتعديل».' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm7a-dispatch', title: 'Introduction to Polymorphism', cap: 'كود واحد يتعامل مع النوع العام ويتصرف بحسب النوع الحقيقي.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'إشعارات', code: String.raw`#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

struct Notifier { virtual ~Notifier() = default; virtual void send(const string& m) const = 0; };
struct Email : Notifier { void send(const string& m) const override { cout << "email: " << m << endl; } };
struct Sms : Notifier { void send(const string& m) const override { cout << "sms: " << m << endl; } };

int main() {
    vector<unique_ptr<Notifier>> v;
    v.push_back(make_unique<Email>());
    v.push_back(make_unique<Sms>());
    for (auto& n : v) n->send("hi");
}`,
        output: 'email: hi\nsms: hi',
        steps: ['نفس الحلقة ترسل بقنوات مختلفة.'],
        why: 'نظام إشعارات قابل للتوسع.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'قبل وبعد', head: ['', 'if/switch', 'تعدد أشكال'], rows: [
        ['إضافة نوع', 'تعديل الكود القديم', 'صنف جديد فقط'],
        ['الخطأ', 'سهل', 'يكتشفه المترجم'],
        ['القراءة', 'طويلة', 'قصيرة']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'shape', t: 'أشكال', h: 'area لكل شكل.' },
        { ic: 'pay', t: 'دفع', h: 'بطاقة أو محفظة.' },
        { ic: 'media', t: 'وسائط', h: 'تشغيل لكل صيغة.' },
        { ic: 'game', t: 'لعبة', h: 'update لكل كيان.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`vector<Shape> v;   // ✗ تقطيع`, why: 'تُنسخ حصة الأساس فقط.', right: String.raw`vector<unique_ptr<Shape>> v;   // ✓`, avoid: 'استعمل مؤشرات.' },
      { t: 'fix', wrong: String.raw`struct Shape { double area() const; };   // ✗ بلا virtual`, why: 'لا تعدد أشكال.', right: String.raw`virtual double area() const = 0;   // ✓`, avoid: 'اجعلها virtual.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['صمم واجهة صغيرة.', 'هادم virtual.', 'استعمل مؤشرًا أو مرجعًا.', 'override دائمًا.', 'تجنب السؤال عن النوع.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['واجهة واحدة وسلوكيات متعددة.', 'وراثة + virtual + مؤشر/مرجع.', 'يلغي سلاسل if.', 'التوسع بلا تعديل.', 'الأساس يحتاج هادمًا افتراضيًا.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Types of Polymorphism</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>Animal</code> بـ <code>speak</code> افتراضية ومشتقين، واستدعها عبر مرجع.',
      hint: 'virtual.',
      solution: { h: 'الناتج <code>woof meow</code>.', code: String.raw`#include <iostream>
using namespace std;

struct A { virtual ~A() = default; virtual void speak() const = 0; };
struct Dog : A { void speak() const override { cout << "woof "; } };
struct Cat : A { void speak() const override { cout << "meow"; } };

void s(const A& a) { a.speak(); }

int main() { s(Dog()); s(Cat()); cout << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'أضف نوعًا ثالثًا دون تعديل دالة الاستعمال.',
      hint: 'التوسع.',
      solution: { h: 'الناتج <code>woof meow moo</code>.', code: String.raw`#include <iostream>
using namespace std;

struct A { virtual ~A() = default; virtual void speak() const = 0; };
struct Dog : A { void speak() const override { cout << "woof "; } };
struct Cat : A { void speak() const override { cout << "meow "; } };
struct Cow : A { void speak() const override { cout << "moo"; } };

void s(const A& a) { a.speak(); }

int main() { s(Dog()); s(Cat()); s(Cow()); cout << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا تعد سلاسل <code>if</code> على النوع مؤشرًا على تصميم ضعيف؟',
      hint: 'التوسع.',
      solution: { h: 'لأن كل نوع جديد يجبرك على تعديل كل مكان فيه شرط، فيزداد خطر النسيان والأخطاء. التعدد الشكلي يضع السلوك مع النوع نفسه.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما تعدد الأشكال؟',
      options: ['واجهة واحدة وسلوكيات متعددة', 'وراثة فقط', 'صنف واحد', 'دالة ساكنة'], answer: 0,
      explain: 'الجوهر.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. الجوهر.', 2: 'هذا الخيار لا يطابق القاعدة. الجوهر.', 3: 'هذا الخيار لا يطابق القاعدة. الجوهر.' } },
    { type: 'mcq', q: 'ما الشرط الأساسي لعمله؟',
      options: ['virtual عبر مؤشر أو مرجع', 'static', 'friend', 'const'], answer: 0,
      explain: 'شرط.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. شرط.', 2: 'هذا الخيار لا يطابق القاعدة. شرط.', 3: 'هذا الخيار لا يطابق القاعدة. شرط.' } },
    { type: 'tf', q: 'إضافة نوع جديد تتطلب تعديل الكود القديم مع virtual.', answer: false,
      explain: 'لا تتطلب.' },
    { type: 'tf', q: 'التخزين بالقيمة يحفظ تعدد الأشكال.', answer: false,
      explain: 'يسبب تقطيعًا.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct A { virtual ~A() = default; virtual int f() const { return 1; } };
struct B : A { int f() const override { return 2; } };
void g(const A& a) { cout << a.f(); }
int main() { g(B()); g(A()); cout << endl; }`,
      options: ['21', '12', '11', '22'], answer: 0,
      explain: 'B ثم A.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. B ثم A.', 2: 'هذا الخيار لا يطابق القاعدة. B ثم A.', 3: 'هذا الخيار لا يطابق القاعدة. B ثم A.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`vector<Shape> v;
v.push_back(Circle(1));`,
      options: ['تقطيع', 'لا يُترجم', 'تسريع', 'لا مشكلة'], answer: 0,
      explain: 'تضيع الدائرة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تضيع الدائرة.', 2: 'هذا الخيار لا يطابق القاعدة. تضيع الدائرة.', 3: 'هذا الخيار لا يطابق القاعدة. تضيع الدائرة.' } },
    { type: 'complete', q: 'أكمل.', code: 'virtual double area() const = ______;', accepted: ['0'],
      explain: 'دالة مجردة.' },
    { type: 'analysis', q: 'ما أكبر فائدة؟',
      options: ['توسع بلا تعديل الكود القديم', 'سرعة', 'قلة الأصناف', 'إخفاء البيانات'], answer: 0,
      explain: 'مفتوح للتوسع.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. مفتوح للتوسع.', 2: 'هذا الخيار لا يطابق القاعدة. مفتوح للتوسع.', 3: 'هذا الخيار لا يطابق القاعدة. مفتوح للتوسع.' } },
    { type: 'thinking', q: 'لماذا مؤشر أو مرجع؟',
      options: ['لتجنب التقطيع والوصول للنوع الحقيقي', 'للسرعة', 'لإخفاء', 'لـ const'], answer: 0,
      explain: 'يحفظ الكائن الحقيقي.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. يحفظ الكائن الحقيقي.', 2: 'هذا الخيار لا يطابق القاعدة. يحفظ الكائن الحقيقي.', 3: 'هذا الخيار لا يطابق القاعدة. يحفظ الكائن الحقيقي.' } }
  ]
};
