/* Module 06 — Lesson 22: Inheritance vs Composition */
window.LESSONS['m6-l22'] = {
  ar: 'الوراثة مقابل التركيب (Inheritance vs Composition)',
  meta: { min: 35, level: 'متقدم' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'القاعدة الذهبية في التصميم: <strong>فضّل التركيب على الوراثة</strong>. الوراثة تربط المشتق بتفاصيل الأساس، والتركيب يربط بالواجهة العامة فقط ويسمح بتغيير السلوك وقت التشغيل. نقارن بينهما بمثال واحد مرة بكل أسلوب، ثم نرى متى تنتصر الوراثة.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['المقارنة بين الوراثة والتركيب على مثال واحد.', 'فهم مرونة التركيب وقت التشغيل.', 'التفويض (delegation) بدل الوراثة.', 'اختيار الأسلوب بمعايير واضحة.', 'تحويل وراثة خاطئة إلى تركيب.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'المقارنة', head: ['المعيار', 'وراثة', 'تركيب'], rows: [
        ['العلاقة', 'is-a', 'has-a'],
        ['الاقتران', 'قوي', 'ضعيف'],
        ['تغيير السلوك وقت التشغيل', 'صعب', 'سهل'],
        ['كشف الواجهة', 'كل شيء', 'ما تختاره'],
        ['تعدد الأشكال', 'نعم', 'عبر واجهة']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'ابدأ بالتركيب. انتقل إلى الوراثة فقط إن احتجت تعدد الأشكال أو كانت is-a واضحة.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'بالوراثة', code: String.raw`#include <iostream>
using namespace std;

class Engine {
public:
    void start() const { cout << "engine start" << endl; }
};
class Car : public Engine {};          // Car is-an Engine?

int main() { Car().start(); }`,
        output: 'engine start',
        steps: ['<code>Car</code> يحصل على <code>start</code>.', 'لكنه صار «محركًا» ويكشف كل واجهته.', 'الناتج: <code>engine start</code>.'],
        why: 'الجملة «السيارة محرك» خاطئة.' },
      { t: 'h3', h: 'بالتركيب' },
      { t: 'code', level: 'INTERMEDIATE', title: 'Car تملك Engine', code: String.raw`#include <iostream>
using namespace std;

class Engine {
public:
    void start() const { cout << "engine start" << endl; }
};
class Car {
    Engine engine_;
public:
    void start() const { engine_.start(); }     // delegation
};

int main() { Car().start(); }`,
        output: 'engine start',
        steps: ['<code>Car</code> يفوّض <code>start</code> للمحرك.', 'الخارج يرى ما نقرره فقط.', 'الناتج: <code>engine start</code>.'],
        why: 'التفويض يعطي النتيجة نفسها بلا اقتران.' },
      { t: 'h3', h: 'مرونة وقت التشغيل' },
      { t: 'code', level: 'ADVANCED', title: 'استراتيجية قابلة للتبديل', code: String.raw`#include <iostream>
#include <memory>
using namespace std;

struct Flight { virtual ~Flight() = default; virtual void fly() const = 0; };
struct Wings : Flight { void fly() const override { cout << "flap" << endl; } };
struct NoFlight : Flight { void fly() const override { cout << "walk" << endl; } };

class Bird {
    unique_ptr<Flight> mode_;
public:
    explicit Bird(unique_ptr<Flight> m) : mode_(std::move(m)) {}
    void setMode(unique_ptr<Flight> m) { mode_ = std::move(m); }
    void move() const { mode_->fly(); }
};

int main() {
    Bird b(make_unique<Wings>());
    b.move();
    b.setMode(make_unique<NoFlight>());        // change behavior at run time
    b.move();
}`,
        output: 'flap\nwalk',
        steps: ['السلوك عضو قابل للتبديل.', 'بالوراثة لا يمكن تغيير نوع الكائن بعد إنشائه.', 'الناتج: <code>flap</code> ثم <code>walk</code>.'],
        why: 'هذا أبرز ما يميز التركيب.' },
      { t: 'h3', h: 'متى تنتصر الوراثة؟' },
      { t: 'code', level: 'ADVANCED', title: 'واجهة موحدة لأنواع', code: String.raw`#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct Widget { virtual ~Widget() = default; virtual void draw() const = 0; };
struct Button : Widget { void draw() const override { cout << "[button]"; } };
struct Label  : Widget { void draw() const override { cout << "[label]"; } };

int main() {
    vector<unique_ptr<Widget>> ui;
    ui.push_back(make_unique<Button>());
    ui.push_back(make_unique<Label>());
    for (auto& w : ui) w->draw();
    cout << endl;
}`,
        output: '[button][label]',
        steps: ['نحتاج معاملة الأنواع بشكل موحد عبر الأساس.', 'هنا الوراثة المناسبة.', 'الناتج: <code>[button][label]</code>.'],
        why: 'الوراثة للواجهة، والتركيب للتنفيذ.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm6a-hierarchy', title: 'Inheritance vs Composition', cap: 'is-a تعني وراثة، وhas-a تعني تركيب.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'سجل بتنسيقات', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Format { virtual ~Format() = default; virtual string apply(const string& s) const = 0; };
struct Upper : Format { string apply(const string& s) const override { string r = s; for (char& c : r) c = static_cast<char>(toupper(c)); return r; } };
struct Plain : Format { string apply(const string& s) const override { return s; } };

class Logger {
    const Format& fmt_;
public:
    explicit Logger(const Format& f) : fmt_(f) {}
    void log(const string& m) const { cout << fmt_.apply(m) << endl; }
};

int main() {
    Upper u; Plain p;
    Logger(u).log("start");
    Logger(p).log("start");
}`,
        output: 'START\nstart',
        steps: ['التنسيق مكوّن مُحقن، لا وراثة.'],
        why: 'مرونة بلا تفرع أصناف.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'قاعدة', head: ['السؤال', 'القرار'], rows: [
        ['is-a + تعدد أشكال', 'وراثة'],
        ['إعادة استعمال', 'تركيب'],
        ['تغيير السلوك لاحقًا', 'تركيب'],
        ['واجهة موحدة', 'وراثة للواجهة']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'car', t: 'سيارة', h: 'Engine عضو.' },
        { ic: 'bird', t: 'طائر', h: 'سلوك الطيران قابل للتبديل.' },
        { ic: 'ui', t: 'واجهة', h: 'Widget أساس.' },
        { ic: 'log', t: 'سجل', h: 'Format مُحقن.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Logger : public ConsoleOutput {};   // ✗`, why: 'Logger ليس مخرجًا.', right: String.raw`class Logger { ConsoleOutput out_; };   // ✓`, avoid: 'تركيب.' },
      { t: 'fix', wrong: String.raw`class Bird : public Flying, public Swimming {};   // ✗ أصناف بحسب كل توليفة`, why: 'انفجار في الأصناف.', right: String.raw`class Bird { unique_ptr<Flight> f_; unique_ptr<Swim> s_; };   // ✓`, avoid: 'سلوكيات قابلة للتركيب.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['ابدأ بالتركيب.', 'وراثة للواجهة فقط.', 'فوّض بدل أن ترث.', 'اجعل الاعتماد على واجهة.', 'راجع كل وراثة: هل هي is-a؟'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['فضّل التركيب.', 'الوراثة اقتران قوي.', 'التركيب يسمح بتبديل السلوك.', 'وراثة للواجهة وتركيب للتنفيذ.', 'التفويض أداة التركيب.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس الأخير في الوحدة: <span class="en">Inheritance Design Best Practices</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'حوّل <code>Car : Engine</code> إلى تركيب.',
      hint: 'عضو.',
      solution: { h: 'الناتج <code>go</code>.', code: String.raw`#include <iostream>
using namespace std;

struct Engine { void start() const { cout << "go" << endl; } };
class Car { Engine e_; public: void start() const { e_.start(); } };

int main() { Car().start(); }` } },
    { type: 'practical', level: 'متوسط',
      q: 'اجعل سلوك <code>Robot</code> يتغير وقت التشغيل بين <code>Walk</code> و<code>Run</code>.',
      hint: 'strategy.',
      solution: { h: 'الناتج <code>walk run</code>.', code: String.raw`#include <iostream>
#include <memory>
using namespace std;

struct Move { virtual ~Move() = default; virtual const char* name() const = 0; };
struct Walk : Move { const char* name() const override { return "walk"; } };
struct Run  : Move { const char* name() const override { return "run"; } };

class Robot {
    unique_ptr<Move> m_;
public:
    explicit Robot(unique_ptr<Move> m) : m_(std::move(m)) {}
    void set(unique_ptr<Move> m) { m_ = std::move(m); }
    const char* move() const { return m_->name(); }
};

int main() {
    Robot r(make_unique<Walk>());
    cout << r.move() << " ";
    r.set(make_unique<Run>());
    cout << r.move() << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا يسبب <code>class Bird : Flying, Swimming, Walking</code> انفجار أصناف؟',
      hint: 'توليفات.',
      solution: { h: 'لأن كل توليفة سلوك تحتاج صنفًا جديدًا (طائر يطير فقط، طائر يطير ويسبح...). التركيب يجمع السلوكيات كأعضاء.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما المبدأ العام؟',
      options: ['فضّل التركيب على الوراثة', 'فضّل الوراثة دائمًا', 'لا فرق', 'تجنبهما'], answer: 0,
      explain: 'قاعدة معروفة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. قاعدة معروفة.', 2: 'هذا الخيار لا يطابق القاعدة. قاعدة معروفة.', 3: 'هذا الخيار لا يطابق القاعدة. قاعدة معروفة.' } },
    { type: 'mcq', q: 'ما أبرز ميزة للتركيب؟',
      options: ['تبديل السلوك وقت التشغيل', 'أسرع', 'أقصر', 'يرث'], answer: 0,
      explain: 'مرونة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. مرونة.', 2: 'هذا الخيار لا يطابق القاعدة. مرونة.', 3: 'هذا الخيار لا يطابق القاعدة. مرونة.' } },
    { type: 'tf', q: 'التفويض يعني تمرير الطلب لكائن مركّب.', answer: true,
      explain: 'نعم.' },
    { type: 'tf', q: 'الوراثة تقلل الاقتران.', answer: false,
      explain: 'تزيده.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct E { int hp() const { return 100; } };
class C { E e_; public: int hp() const { return e_.hp() + 20; } };
int main() { cout << C().hp() << endl; }`,
      options: ['120', '100', '20', 'خطأ'], answer: 0,
      explain: 'تفويض وزيادة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تفويض وزيادة.', 2: 'هذا الخيار لا يطابق القاعدة. تفويض وزيادة.', 3: 'هذا الخيار لا يطابق القاعدة. تفويض وزيادة.' } },
    { type: 'error', q: 'ما العيب؟', code: String.raw`class Logger : public Console {};`,
      options: ['Logger ليس Console', 'لا يُترجم', 'بطيء', 'لا عيب'], answer: 0,
      explain: 'is-a خاطئة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. is-a خاطئة.', 2: 'هذا الخيار لا يطابق القاعدة. is-a خاطئة.', 3: 'هذا الخيار لا يطابق القاعدة. is-a خاطئة.' } },
    { type: 'complete', q: 'أكمل.', code: 'unique_ptr<Move> ______;', accepted: ['m_'],
      explain: 'عضو.' },
    { type: 'analysis', q: 'متى تنتصر الوراثة؟',
      options: ['واجهة موحدة وتعدد أشكال', 'إعادة الكود', 'تغيير السلوك', 'للحجم'], answer: 0,
      explain: 'تعدد أشكال.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تعدد أشكال.', 2: 'هذا الخيار لا يطابق القاعدة. تعدد أشكال.', 3: 'هذا الخيار لا يطابق القاعدة. تعدد أشكال.' } },
    { type: 'thinking', q: 'لماذا يفضل التركيب؟',
      options: ['اقتران أضعف ومرونة', 'يلغي الأصناف', 'أسرع دائمًا', 'أقصر دائمًا'], answer: 0,
      explain: 'تصميم أمتن.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تصميم أمتن.', 2: 'هذا الخيار لا يطابق القاعدة. تصميم أمتن.', 3: 'هذا الخيار لا يطابق القاعدة. تصميم أمتن.' } }
  ]
};
