/* Module 07 — Lesson 05: Function Overloading */
window.LESSONS['m7-l5'] = {
  ar: 'التحميل الزائد للدوال (Function Overloading)',
  meta: { min: 30, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'التحميل الزائد (<span class="en">overloading</span>) يعني تعريف عدة دوال <strong>بنفس الاسم</strong> وبقوائم معاملات مختلفة. يختار المترجم النسخة المناسبة من أنواع وعدد الوسائط. يجعل الواجهة طبيعية: <code>print(5)</code> و<code>print("hi")</code>.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['كتابة دوال متحملة بتحميل زائد.', 'فهم أن الإرجاع وحده لا يميز.', 'فهم قواعد اختيار الأنسب.', 'تجنب الغموض.', 'استعمال overload في الأصناف.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'ما يميز النسخ', head: ['يميز', 'لا يميز'], rows: [
        ['عدد المعاملات', 'نوع الإرجاع فقط'],
        ['أنواع المعاملات', 'أسماء المعاملات'],
        ['const للمعامل المرجعي', 'القيم الافتراضية']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'يختار المترجم: تطابقًا تامًا، ثم تحويلًا بسيطًا، ثم تحويلًا قياسيًا، ثم تحويلًا معرّفًا. إذا تساوى خياران فالغموض خطأ.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'أمثلة', code: String.raw`#include <iostream>
#include <string>
using namespace std;

int area(int s) { return s * s; }
int area(int w, int h) { return w * h; }
double area(double r) { return 3.14 * r * r; }

int main() { cout << area(3) << " " << area(2, 5) << " " << area(2.0) << endl; }`,
        output: '9 10 12.56',
        steps: ['عدد المعاملات ونوعها يحددان النسخة.', 'الناتج: <code>9 10 12.56</code>.'],
        why: 'نفس الاسم لمعنى واحد.' },
      { t: 'h3', h: 'ترتيب الاختيار' },
      { t: 'code', level: 'INTERMEDIATE', title: 'تطابق ثم تحويل', code: String.raw`#include <iostream>
using namespace std;

void f(int) { cout << "int" << endl; }
void f(long) { cout << "long" << endl; }
void f(double) { cout << "double" << endl; }

int main() {
    f(1);
    f(1L);
    f(1.0f);        // float -> double (promotion)
    f('a');         // char -> int (promotion)
}`,
        output: 'int\nlong\ndouble\nint',
        steps: ['<code>float</code> يترقى إلى <code>double</code>.', '<code>char</code> يترقى إلى <code>int</code>.', 'الناتج: <code>int long double int</code> بأسطر منفصلة.'],
        why: 'الترقية أفضل من التحويل.' },
      { t: 'h3', h: 'الغموض' },
      { t: 'code', level: 'ADVANCED', title: 'تحويلان متساويان', code: String.raw`#include <iostream>
using namespace std;

void f(long) { cout << "long" << endl; }
void f(double) { cout << "double" << endl; }

int main() {
    // f(1);          // ambiguous: int -> long and int -> double are equal conversions
    f(static_cast<long>(1));
    f(1.0);
}`,
        output: 'long\ndouble',
        steps: ['<code>f(1)</code> غامضة لتساوي التحويلين.', 'نحدد النوع صراحة.', 'الناتج: <code>long</code> ثم <code>double</code>.'],
        why: 'اجعل النداء صريحًا عند الشك.' },
      { t: 'h3', h: 'في الأصناف' },
      { t: 'code', level: 'ADVANCED', title: 'overload لمُنشئات ودوال', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Logger {
    string prefix_;
public:
    Logger() : prefix_("[log] ") {}
    explicit Logger(string p) : prefix_(std::move(p)) {}
    void write(const string& s) const { cout << prefix_ << s << endl; }
    void write(int n) const { cout << prefix_ << "#" << n << endl; }
};

int main() {
    Logger a;
    Logger b("[dbg] ");
    a.write("hi");
    b.write(7);
}`,
        output: '[log] hi\n[dbg] #7',
        steps: ['المُنشئات والدوال العضو تقبل overload.', 'الناتج: <code>[log] hi</code> ثم <code>[dbg] #7</code>.'],
        why: 'نفس القواعد.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm7a-binding', title: 'Function Overloading', cap: 'نفس الاسم وتوقيعات مختلفة.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'طباعة', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

void print(int v) { cout << "int " << v << endl; }
void print(const string& s) { cout << "str " << s << endl; }
void print(const vector<int>& v) { cout << "vec " << v.size() << endl; }

int main() { print(5); print(string("a")); print(vector<int>{1, 2, 3}); }`,
        output: 'int 5\nstr a\nvec 3',
        steps: ['واجهة موحدة لأنواع مختلفة.'],
        why: 'نمط شائع.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'overload مقابل قيم افتراضية', head: ['', 'overload', 'قيم افتراضية'], rows: [
        ['المرونة', 'أعلى', 'أبسط'],
        ['الاستعمال', 'أنواع مختلفة', 'معاملات اختيارية']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'io', t: 'طباعة', h: 'print لعدة أنواع.' },
        { ic: 'math', t: 'رياضيات', h: 'area لأشكال.' },
        { ic: 'ctor', t: 'مُنشئات', h: 'مُنشئ لكل حالة.' },
        { ic: 'api', t: 'واجهة', h: 'عمليات متقاربة.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`int f(int); double f(int);   // ✗ الإرجاع لا يميز`, why: 'المترجم لا يستطيع التمييز.', right: String.raw`int f(int); double g(int);   // ✓`, avoid: 'غيّر الاسم أو المعاملات.' },
      { t: 'fix', wrong: String.raw`void f(int a, int b = 1); void f(int a);   // ✗ غموض مع f(5)`, why: 'نداء f(5) غامض.', right: String.raw`// اختر أحدهما`, avoid: 'لا تجمعهما.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['اجعل المعنى واحدًا.', 'تجنب الغموض.', 'لا تُكثر النسخ المتقاربة.', 'استعمل أسماء مختلفة إن اختلف المعنى.', 'اختبر كل نسخة.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['نفس الاسم وتوقيعات مختلفة.', 'الإرجاع لا يميز.', 'يختار المترجم الأفضل.', 'الغموض خطأ ترجمة.', 'يعمل في الأصناف.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Operator Overloading</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>add(int,int)</code> و<code>add(double,double)</code>.',
      hint: 'overload.',
      solution: { h: 'الناتج <code>5 4</code>.', code: String.raw`#include <iostream>
using namespace std;

int add(int a, int b) { return a + b; }
double add(double a, double b) { return a + b; }

int main() { cout << add(2, 3) << " " << add(1.5, 2.5) << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'اكتب <code>describe</code> لـ int وstring.',
      hint: 'overload.',
      solution: { h: 'الناتج <code>num text</code>.', code: String.raw`#include <iostream>
#include <string>
using namespace std;

void describe(int) { cout << "num "; }
void describe(const string&) { cout << "text"; }

int main() { describe(1); describe(string("a")); cout << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا لا يكفي اختلاف نوع الإرجاع للتحميل الزائد؟',
      hint: 'النداء لا يحدد الإرجاع.',
      solution: { h: 'لأن المترجم يختار النسخة من وسائط النداء ولا يعرف ما ستفعل بالإرجاع.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الذي يميز النسخ المحملة؟',
      options: ['أنواع وعدد المعاملات', 'نوع الإرجاع فقط', 'أسماء المعاملات', 'الأسطر'], answer: 0,
      explain: 'توقيع.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. توقيع.', 2: 'هذا الخيار لا يطابق القاعدة. توقيع.', 3: 'هذا الخيار لا يطابق القاعدة. توقيع.' } },
    { type: 'mcq', q: 'متى يكون النداء غامضًا؟',
      options: ['تحويلان متساويان', 'تطابق تام', 'ترقية', 'لا'], answer: 0,
      explain: 'متساويان.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. متساويان.', 2: 'هذا الخيار لا يطابق القاعدة. متساويان.', 3: 'هذا الخيار لا يطابق القاعدة. متساويان.' } },
    { type: 'tf', q: 'نوع الإرجاع وحده يميز النسخ.', answer: false,
      explain: 'لا.' },
    { type: 'tf', q: 'المُنشئات تقبل التحميل الزائد.', answer: true,
      explain: 'نعم.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
void f(int) { cout << "i"; }
void f(double) { cout << "d"; }
int main() { f(2); f(2.5); f(2.5f); cout << endl; }`,
      options: ['idd', 'iid', 'ddd', 'iii'], answer: 0,
      explain: 'float يترقى إلى double.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. float يترقى إلى double.', 2: 'هذا الخيار لا يطابق القاعدة. float يترقى إلى double.', 3: 'هذا الخيار لا يطابق القاعدة. float يترقى إلى double.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`int f(int);
double f(int);`,
      options: ['لا يمكن التمييز بالإرجاع', 'لا مشكلة', 'بطء', 'تسريب'], answer: 0,
      explain: 'خطأ.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. خطأ.', 2: 'هذا الخيار لا يطابق القاعدة. خطأ.', 3: 'هذا الخيار لا يطابق القاعدة. خطأ.' } },
    { type: 'complete', q: 'أكمل.', code: 'void f(______ x) {}', accepted: ['int'],
      explain: 'أي نوع.' },
    { type: 'analysis', q: 'ما فائدة overload؟',
      options: ['واجهة طبيعية بنفس الاسم', 'سرعة', 'تقليل الذاكرة', 'إخفاء'], answer: 0,
      explain: 'قراءة.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. قراءة.', 2: 'هذا الخيار لا يطابق القاعدة. قراءة.', 3: 'هذا الخيار لا يطابق القاعدة. قراءة.' } },
    { type: 'thinking', q: 'لماذا تجنب الغموض؟',
      options: ['خطأ ترجمة وارتباك', 'بطء', 'تسريب', 'عدم الربط'], answer: 0,
      explain: 'اكتب نداءً صريحًا.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. اكتب نداءً صريحًا.', 2: 'هذا الخيار لا يطابق القاعدة. اكتب نداءً صريحًا.', 3: 'هذا الخيار لا يطابق القاعدة. اكتب نداءً صريحًا.' } }
  ]
};
