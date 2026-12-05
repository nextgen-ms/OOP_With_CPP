/* Module 06 — Lesson 03: Code Reusability */
window.LESSONS['m6-l3'] = {
  ar: 'إعادة استخدام الكود (Code Reusability)',
  meta: { min: 35, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'أكبر وعود الوراثة: <strong>اكتب مرة، استعمل في كل مكان</strong>. لكن إعادة الاستعمال ليست مجانية: لو بُنيت الوراثة لمجرد توفير الأسطر ولا تصح is-a تتشابك الأصناف. هذا الدرس يبين كيف تستفيد من الأساس بشكل صحيح: أن تضع المنطق المشترك في مكان واحد، وكيف تضيف السلوك الخاص دون تكرار.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['وضع المنطق المشترك في الأساس.', 'استدعاء دالة الأساس من المشتق (<code>Base::f()</code>).', 'توسيع سلوك الأساس بدل نسخه.', 'قياس فائدة إعادة الاستعمال: أين التعديل؟', 'معرفة حدود إعادة الاستعمال بالوراثة.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'إعادة الاستعمال الجيدة تعني أن <strong>التعديل يتم في مكان واحد</strong> وينعكس على كل المشتقات.' },
      { t: 'table', cap: 'طرق إعادة الاستعمال', head: ['الطريقة', 'متى؟'], rows: [
        ['الوراثة', 'حين تصح is-a'],
        ['التركيب', 'حين تصح has-a'],
        ['دالة حرة', 'منطق لا يخص صنفًا']
      ] }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'قبل وبعد' },
      { t: 'code', level: 'BASIC', title: 'بدون وراثة: تكرار', code: String.raw`#include <iostream>
using namespace std;

struct Dog { int age = 0; void birthday() { ++age; } };
struct Cat { int age = 0; void birthday() { ++age; } };   // duplicated

int main() {
    Dog d; Cat c;
    d.birthday(); c.birthday(); c.birthday();
    cout << d.age << " " << c.age << endl;
}`,
        output: '1 2',
        steps: ['<code>age</code> و<code>birthday</code> مكرران في الصنفين.', 'أي تعديل لازم يُكرر.', 'الناتج: <code>1 2</code>.'],
        why: 'هذا هو التكرار الذي نريد إزالته.' },
      { t: 'code', level: 'INTERMEDIATE', title: 'بالوراثة: مرة واحدة', code: String.raw`#include <iostream>
using namespace std;

struct Pet { int age = 0; void birthday() { ++age; } };
struct Dog : Pet {};
struct Cat : Pet {};

int main() {
    Dog d; Cat c;
    d.birthday(); c.birthday(); c.birthday();
    cout << d.age << " " << c.age << endl;
}`,
        output: '1 2',
        steps: ['المنطق في <code>Pet</code> فقط.', 'الصنفان يرثانه.', 'الناتج نفسه: <code>1 2</code>.'],
        why: 'النتيجة واحدة والكود أقل.' },
      { t: 'h3', h: 'توسيع سلوك الأساس' },
      { t: 'code', level: 'ADVANCED', title: 'استدعاء Base::f من المشتق', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Logger {
public:
    void log(const string& m) const { cout << "[log] " << m << endl; }
};

class TimedLogger : public Logger {
    int tick_ = 0;
public:
    void log(const string& m) {
        Logger::log("t" + to_string(++tick_) + " " + m);   // reuse, then extend
    }
};

int main() {
    TimedLogger t;
    t.log("start");
    t.log("end");
}`,
        output: '[log] t1 start\n[log] t2 end',
        steps: ['<code>TimedLogger::log</code> تعيد استعمال <code>Logger::log</code> وتضيف رقم الوقت.', 'لم ننسخ كود الطباعة.', 'الناتج: <code>[log] t1 start</code> ثم <code>[log] t2 end</code>.'],
        why: '<code>Base::f()</code> تمكّن من التوسيع دون تكرار.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm6a-hierarchy', title: 'Code Reusability', cap: 'الأساس يكتب الكود مرة، والمشتقات تعيد استعماله.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'حسابات بنكية', code: String.raw`#include <iostream>
using namespace std;

class Account {
protected:
    double balance_ = 0;
public:
    void deposit(double a) { if (a > 0) balance_ += a; }
    double balance() const { return balance_; }
};

class Savings : public Account {
    double rate_;
public:
    explicit Savings(double r) : rate_(r) {}
    void addInterest() { deposit(balance_ * rate_); }
};

int main() {
    Savings s(0.1);
    s.deposit(200);
    s.addInterest();
    cout << s.balance() << endl;
}`,
        output: '220',
        steps: ['<code>deposit</code> بقواعدها موروثة.', 'الفائدة تعيد استعمالها بدل تعديل الرصيد مباشرة.'],
        why: 'التحقق من <code>a &gt; 0</code> مكتوب مرة واحدة.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'وراثة أم تركيب لإعادة الاستعمال؟', head: ['', 'وراثة', 'تركيب'], rows: [
        ['العلاقة', 'is-a', 'has-a'],
        ['الاقتران', 'قوي', 'ضعيف'],
        ['المرونة', 'أقل', 'أعلى']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'log', t: 'تسجيل', h: 'Logger أساس ومسجلات متخصصة.' },
        { ic: 'acct', t: 'حسابات', h: 'قواعد الإيداع في الأساس.' },
        { ic: 'ui', t: 'واجهة', h: 'سلوك مشترك للعناصر.' },
        { ic: 'game', t: 'لعبة', h: 'حركة مشتركة للكيانات.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Stack : public vector<int> {};   // ✗ للتوفير فقط`, why: 'Stack ليس vector؛ يكشف دوالًا لا يريدها.', right: String.raw`class Stack { vector<int> v_; };   // ✓`, avoid: 'استعمل التركيب.' },
      { t: 'fix', wrong: String.raw`void log(const string& m) { cout << "[log] " << m; }   // ✗ نسخ من الأساس`, why: 'تكرار الكود يلغي الفائدة.', right: String.raw`void log(const string& m) { Logger::log(m); }   // ✓`, avoid: 'أعد الاستعمال.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['ضع المنطق المشترك في الأساس.', 'وسّع بـ Base::f بدل النسخ.', 'لا ترث للتوفير فقط.', 'فضّل التركيب عند الشك.', 'راجع: أين سأعدّل لو تغيّر المطلب؟'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الوراثة تعيد استعمال الكود.', 'التعديل في مكان واحد.', 'Base::f تتيح التوسيع.', 'لا تستعملها بلا is-a.', 'التركيب بديل مرن.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Public Inheritance</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>Counter</code> بـ <code>inc()</code> و<code>Clicker</code> يرث ويستعمل <code>inc</code> مرتين.',
      hint: 'وراثة.',
      solution: { h: 'الناتج <code>2</code>.', code: String.raw`#include <iostream>
using namespace std;

struct Counter { int n = 0; void inc() { ++n; } };
struct Clicker : Counter {};

int main() { Clicker c; c.inc(); c.inc(); cout << c.n << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'وسّع <code>greet()</code> في <code>Polite</code> ليطبع <code>Please:</code> ثم يستدعي دالة الأساس.',
      hint: 'Base::greet.',
      solution: { h: 'الناتج <code>Please: hi</code>.', code: String.raw`#include <iostream>
using namespace std;

struct Base { void greet() const { cout << "hi" << endl; } };
struct Polite : Base {
    void greet() const { cout << "Please: "; Base::greet(); }
};

int main() { Polite().greet(); }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا يُفضَّل أن يحتوي <code>Stack</code> على vector بدل أن يرث منه؟',
      hint: 'لأن Stack ليس vector.',
      solution: { h: 'لأن الوراثة تكشف كل دوال vector (مثل insert) فتكسر قواعد المكدس. التركيب يخفيها ويكشف ما نريد فقط.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما أكبر فوائد الوراثة؟',
      options: ['إعادة استعمال الكود', 'تسريع التنفيذ', 'تقليل الذاكرة', 'منع الأخطاء'], answer: 0,
      explain: 'مكان واحد للمنطق.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. مكان واحد للمنطق.', 2: 'هذا الخيار لا يطابق القاعدة. مكان واحد للمنطق.', 3: 'هذا الخيار لا يطابق القاعدة. مكان واحد للمنطق.' } },
    { type: 'mcq', q: 'كيف نستدعي دالة الأساس من المشتق؟',
      options: ['Base::f()', 'base.f()', 'super.f()', 'this::f()'], answer: 0,
      explain: 'عامل النطاق.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. عامل النطاق.', 2: 'هذا الخيار لا يطابق القاعدة. عامل النطاق.', 3: 'هذا الخيار لا يطابق القاعدة. عامل النطاق.' } },
    { type: 'tf', q: 'نسخ كود الأساس إلى المشتق يعد إعادة استعمال.', answer: false,
      explain: 'هذا تكرار.' },
    { type: 'tf', q: 'التركيب بديل لإعادة الاستعمال.', answer: true,
      explain: 'عند has-a.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct P { int v = 1; void up() { v *= 2; } };
struct C : P {};
int main() { C c; c.up(); c.up(); c.up(); cout << c.v << endl; }`,
      options: ['8', '6', '4', '2'], answer: 0,
      explain: '1 ثم 2 ثم 4 ثم 8.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. 1 ثم 2 ثم 4 ثم 8.', 2: 'هذا الخيار لا يطابق القاعدة. 1 ثم 2 ثم 4 ثم 8.', 3: 'هذا الخيار لا يطابق القاعدة. 1 ثم 2 ثم 4 ثم 8.' } },
    { type: 'error', q: 'ما العيب في هذا التصميم؟', code: String.raw`class Stack : public std::vector<int> {};`,
      options: ['Stack ليس vector ويكشف دوالًا غير مقصودة', 'لا يُترجم', 'بطيء', 'لأن int'], answer: 0,
      explain: 'الأفضل التركيب.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. الأفضل التركيب.', 2: 'هذا الخيار لا يطابق القاعدة. الأفضل التركيب.', 3: 'هذا الخيار لا يطابق القاعدة. الأفضل التركيب.' } },
    { type: 'complete', q: 'أكمل لاستدعاء دالة الأساس.', code: '______::log(m);', accepted: ['Logger'],
      explain: 'اسم الأساس.' },
    { type: 'analysis', q: 'ما معيار إعادة الاستعمال الجيدة؟',
      options: ['التعديل في مكان واحد', 'قلة الأسطر فقط', 'كثرة الأصناف', 'استعمال protected'], answer: 0,
      explain: 'يعكس التغيير على الجميع.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. يعكس التغيير على الجميع.', 2: 'هذا الخيار لا يطابق القاعدة. يعكس التغيير على الجميع.', 3: 'هذا الخيار لا يطابق القاعدة. يعكس التغيير على الجميع.' } },
    { type: 'thinking', q: 'لماذا نفضل التركيب أحيانًا؟',
      options: ['اقتران أضعف ومرونة أعلى', 'أسرع دائمًا', 'يلغي الحاجة للأصناف', 'أقصر دائمًا'], answer: 0,
      explain: 'يتجنب كشف واجهة غير مقصودة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. يتجنب كشف واجهة غير مقصودة.', 2: 'هذا الخيار لا يطابق القاعدة. يتجنب كشف واجهة غير مقصودة.', 3: 'هذا الخيار لا يطابق القاعدة. يتجنب كشف واجهة غير مقصودة.' } }
  ]
};
