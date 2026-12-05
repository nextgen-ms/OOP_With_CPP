/* Module 06 — Lesson 21: When to Use Inheritance */
window.LESSONS['m6-l21'] = {
  ar: 'متى نستعمل الوراثة (When to Use Inheritance)',
  meta: { min: 30, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'الوراثة أداة قوية لكنها <strong>أقوى ارتباط</strong> بين صنفين، فالمشتق مرتبط بكل تفاصيل الأساس. نستعملها حين تتحقق أمور: is-a حقيقية، واستبدال سلوكي سليم، وحاجة فعلية لتعدد الأشكال أو لمشاركة واجهة. ونتركها حين يكفي التركيب.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['تطبيق اختبار is-a.', 'اختبار الاستبدال (Liskov).', 'معرفة علامات الوراثة الخاطئة.', 'التمييز بين وراثة الواجهة والتنفيذ.', 'اختيار القرار بقائمة أسئلة.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'اسأل نفسك', head: ['السؤال', 'الجواب المطلوب'], rows: [
        ['هل المشتق هو نوع من الأساس؟', 'نعم'],
        ['هل يصح استعماله حيث يُطلب الأساس؟', 'نعم'],
        ['هل أحتاج تعدد الأشكال؟', 'عادة نعم'],
        ['هل أرث فقط لإعادة الكود؟', 'لا (تركيب)']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'لو لم تصح كل الإجابات فالأفضل التركيب.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'وراثة مناسبة', code: String.raw`#include <iostream>
using namespace std;

struct Shape { virtual ~Shape() = default; virtual double area() const = 0; };
struct Circle : Shape { double r; explicit Circle(double r) : r(r) {} double area() const override { return 3 * r * r; } };

void print(const Shape& s) { cout << s.area() << endl; }

int main() { print(Circle(2)); }`,
        output: '12',
        steps: ['الدائرة شكل فعلًا.', 'وتعمل في كل مكان يُطلب فيه شكل.', 'الناتج: <code>12</code>.'],
        why: 'is-a واستبدال وتعدد أشكال.' },
      { t: 'h3', h: 'وراثة خاطئة' },
      { t: 'code', level: 'INTERMEDIATE', title: 'Stack من vector', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

class BadStack : public vector<int> {
public:
    void push(int x) { push_back(x); }
};

int main() {
    BadStack s;
    s.push(1); s.push(2);
    s.insert(s.begin(), 99);       // violates stack semantics
    cout << s.front() << endl;
}`,
        output: '99',
        steps: ['المستخدم يستطيع إدراج في البداية فيكسر معنى المكدس.', 'الواجهة كلها مكشوفة.', 'الناتج: <code>99</code>.'],
        why: 'المكدس ليس vector.' },
      { t: 'h3', h: 'البديل' },
      { t: 'code', level: 'ADVANCED', title: 'تركيب يحمي المعنى', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

class Stack {
    vector<int> v_;
public:
    void push(int x) { v_.push_back(x); }
    int top() const { return v_.back(); }
    void pop() { v_.pop_back(); }
    bool empty() const { return v_.empty(); }
};

int main() {
    Stack s;
    s.push(1); s.push(2);
    cout << s.top() << endl;
}`,
        output: '2',
        steps: ['الواجهة مقتصرة على عمليات المكدس.', 'التركيب يخفي التنفيذ.', 'الناتج: <code>2</code>.'],
        why: 'اختيار أنسب هنا.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm6a-hierarchy', title: 'When to Use Inheritance', cap: 'اختبر is-a وسلوك الاستبدال قبل أن ترث.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'حسابات', code: String.raw`#include <iostream>
using namespace std;

struct Account { virtual ~Account() = default; virtual double fee() const = 0; };
struct Basic : Account { double fee() const override { return 5; } };
struct Premium : Account { double fee() const override { return 0; } };

double total(const Account& a, double bal) { return bal - a.fee(); }

int main() { cout << total(Basic(), 100) << " " << total(Premium(), 100) << endl; }`,
        output: '95 100',
        steps: ['كلاهما حساب فعلًا ويُستبدل بسلاسة.'],
        why: 'وراثة مناسبة.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'وراثة أم تركيب', head: ['الحالة', 'القرار'], rows: [
        ['is-a + استبدال', 'وراثة'],
        ['has-a', 'تركيب'],
        ['إعادة استعمال فقط', 'تركيب'],
        ['تعدد أشكال', 'وراثة (واجهة)']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'shape', t: 'أشكال', h: 'Circle من Shape.' },
        { ic: 'acct', t: 'حسابات', h: 'Basic من Account.' },
        { ic: 'stack', t: 'مكدس', h: 'تركيب لا وراثة.' },
        { ic: 'engine', t: 'سيارة', h: 'Car تملك Engine.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Car : public Engine {};   // ✗`, why: 'has-a لا is-a.', right: String.raw`class Car { Engine e_; };   // ✓`, avoid: 'تركيب.' },
      { t: 'fix', wrong: String.raw`class Square : public Rectangle {};   // ✗ يكسر الاستبدال`, why: 'سلوك مختلف.', right: String.raw`// واجهة Shape مشتركة`, avoid: 'صمم واجهة أعم.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['اختبر is-a والاستبدال.', 'فضّل التركيب عند الشك.', 'وراثة للواجهة مع virtual.', 'لا ترث للتوفير.', 'راجع التصميم بحثًا عن أخطاء الاستبدال.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الوراثة أقوى ارتباط.', 'تُستعمل لـ is-a والاستبدال.', 'التركيب لـ has-a.', 'لا ترث لإعادة الكود فقط.', 'فضّل الأبسط.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Inheritance vs Composition</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'صنّف: (1) Car/Engine، (2) Circle/Shape، (3) Stack/vector.',
      hint: 'is-a أم has-a.',
      solution: { h: '(1) تركيب، (2) وراثة، (3) تركيب.' } },
    { type: 'practical', level: 'متوسط',
      q: 'اكتب Stack بالتركيب فوق vector وجرب top.',
      hint: 'تركيب.',
      solution: { h: 'الناتج <code>5</code>.', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

class Stack { vector<int> v_; public: void push(int x) { v_.push_back(x); } int top() const { return v_.back(); } };

int main() { Stack s; s.push(3); s.push(5); cout << s.top() << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا يُعد Square : Rectangle مشكلة؟',
      hint: 'الاستبدال.',
      solution: { h: 'لأن المستطيل يسمح بتغيير العرض والارتفاع باستقلال، والمربع لا يستطيع، فيُكسر توقع الكود المستعمل للمستطيل.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'متى نستعمل الوراثة؟',
      options: ['is-a مع استبدال', 'has-a', 'لإعادة الكود فقط', 'دائمًا'], answer: 0,
      explain: 'شرط.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. شرط.', 2: 'هذا الخيار لا يطابق القاعدة. شرط.', 3: 'هذا الخيار لا يطابق القاعدة. شرط.' } },
    { type: 'mcq', q: 'أي علاقة تناسب التركيب؟',
      options: ['has-a', 'is-a', 'friend', 'static'], answer: 0,
      explain: 'has-a.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. has-a.', 2: 'هذا الخيار لا يطابق القاعدة. has-a.', 3: 'هذا الخيار لا يطابق القاعدة. has-a.' } },
    { type: 'tf', q: 'الوراثة لإعادة الاستعمال فقط جيدة.', answer: false,
      explain: 'الأفضل التركيب.' },
    { type: 'tf', q: 'اختبار الاستبدال جزء من القرار.', answer: true,
      explain: 'نعم.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct S { virtual ~S() = default; virtual int v() const { return 1; } };
struct T : S { int v() const override { return 2; } };
void f(const S& s) { cout << s.v() << endl; }
int main() { f(T()); }`,
      options: ['2', '1', '3', 'خطأ'], answer: 0,
      explain: 'استبدال.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. استبدال.', 2: 'هذا الخيار لا يطابق القاعدة. استبدال.', 3: 'هذا الخيار لا يطابق القاعدة. استبدال.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`class Stack : public vector<int> {};`,
      options: ['تكشف واجهة vector', 'لا يُترجم', 'بطيء', 'لا مشكلة'], answer: 0,
      explain: 'كسر المعنى.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. كسر المعنى.', 2: 'هذا الخيار لا يطابق القاعدة. كسر المعنى.', 3: 'هذا الخيار لا يطابق القاعدة. كسر المعنى.' } },
    { type: 'complete', q: 'أكمل بالتركيب.', code: 'class Stack { vector<int> ______; };', accepted: ['v_'],
      explain: 'عضو.' },
    { type: 'analysis', q: 'ما أول سؤال؟',
      options: ['هل هو is-a؟', 'هل هو أقصر؟', 'هل أسرع؟', 'هل أقدم؟'], answer: 0,
      explain: 'is-a.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. is-a.', 2: 'هذا الخيار لا يطابق القاعدة. is-a.', 3: 'هذا الخيار لا يطابق القاعدة. is-a.' } },
    { type: 'thinking', q: 'لماذا نتجنب الوراثة للتوفير؟',
      options: ['اقتران قوي وواجهة مكشوفة', 'بطء', 'لا تُترجم', 'لأنها قديمة'], answer: 0,
      explain: 'تضر الصيانة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تضر الصيانة.', 2: 'هذا الخيار لا يطابق القاعدة. تضر الصيانة.', 3: 'هذا الخيار لا يطابق القاعدة. تضر الصيانة.' } }
  ]
};
