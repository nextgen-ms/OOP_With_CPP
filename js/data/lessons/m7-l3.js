/* Module 07 — Lesson 03: Compile-Time Polymorphism */
window.LESSONS['m7-l3'] = {
  ar: 'تعدد الأشكال وقت الترجمة (Compile-Time Polymorphism)',
  meta: { min: 35, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'في تعدد الأشكال وقت الترجمة يقرر المترجم أي دالة تُستدعى <strong>قبل</strong> تشغيل البرنامج بالنظر إلى أنواع المعاملات: التحميل الزائد (<span class="en">overloading</span>) والقوالب (<span class="en">templates</span>). لا كلفة وقت تشغيل، لكن لا يمكن تغيير الاختيار بعد التجميع.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['فهم أن الاختيار يتم بنوع المعاملات.', 'استعمال القوالب لدوال عامة.', 'التخصص (specialization) لنوع معين.', 'استعمال <code>if constexpr</code> (C++17).', 'معرفة قيود هذا النوع.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'الاختيار يعتمد على الأنواع <strong>الساكنة</strong> المعروفة وقت الترجمة، لا على النوع الحقيقي للكائن.' },
      { t: 'table', cap: 'أدواته', head: ['الأداة', 'مثال'], rows: [
        ['overload', '<code>f(int)</code> و<code>f(double)</code>'],
        ['template', '<code>template&lt;class T&gt;</code>'],
        ['<code>if constexpr</code>', 'فرع حسب النوع'],
        ['<code>constexpr</code>', 'حساب وقت الترجمة']
      ] }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'التحميل الزائد بحسب النوع', code: String.raw`#include <iostream>
#include <string>
using namespace std;

string describe(int) { return "integer"; }
string describe(double) { return "decimal"; }
string describe(const string&) { return "text"; }

int main() { cout << describe(1) << " " << describe(1.5) << " " << describe(string("x")) << endl; }`,
        output: 'integer decimal text',
        steps: ['اختيار النسخة محسوم لكل نداء بحسب نوع الوسيط.', 'الناتج: <code>integer decimal text</code>.'],
        why: 'لا شيء يتغير وقت التشغيل.' },
      { t: 'h3', h: 'القالب' },
      { t: 'code', level: 'INTERMEDIATE', title: 'دالة عامة', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

template <typename T>
T sum(const vector<T>& v) {
    T t{};
    for (const T& x : v) t += x;
    return t;
}

int main() {
    cout << sum(vector<int>{1, 2, 3}) << " " << sum(vector<double>{0.5, 1.5}) << endl;
}`,
        output: '6 2',
        steps: ['المترجم يولّد نسخة لـ <code>int</code> وأخرى لـ <code>double</code>.', 'الناتج: <code>6 2</code>.'],
        why: 'كود واحد لعدة أنواع.' },
      { t: 'h3', h: 'if constexpr' },
      { t: 'code', level: 'ADVANCED', title: 'فرع بحسب النوع', code: String.raw`#include <iostream>
#include <string>
#include <type_traits>
using namespace std;

template <typename T>
string kind(const T&) {
    if constexpr (is_integral_v<T>) return "integral";
    else if constexpr (is_floating_point_v<T>) return "floating";
    else return "other";
}

int main() { cout << kind(1) << " " << kind(2.5) << " " << kind(string("x")) << endl; }`,
        output: 'integral floating other',
        steps: ['<code>if constexpr</code> يحذف الفروع غير المناسبة وقت الترجمة.', 'لا كلفة في التشغيل.', 'الناتج: <code>integral floating other</code>.'],
        why: 'يحل محل التخصص في كثير من الحالات.' },
      { t: 'h3', h: 'تخصص قالب' },
      { t: 'code', level: 'ADVANCED', title: 'سلوك خاص لنوع', code: String.raw`#include <iostream>
#include <string>
using namespace std;

template <typename T> string show(const T& v) { return to_string(v); }
template <> string show<bool>(const bool& v) { return v ? "yes" : "no"; }

int main() { cout << show(5) << " " << show(true) << endl; }`,
        output: '5 yes',
        steps: ['التخصص الكامل يعيد تعريف السلوك لـ <code>bool</code>.', 'الناتج: <code>5 yes</code>.'],
        why: 'نادر الاستعمال؛ فضّل overload أو if constexpr.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm7a-binding', title: 'Compile-Time Polymorphism', cap: 'المترجم يختار النسخة المناسبة.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'دالة طباعة عامة', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

template <typename T>
void printAll(const vector<T>& v) {
    for (size_t i = 0; i < v.size(); ++i) cout << (i ? ", " : "") << v[i];
    cout << endl;
}

int main() { printAll(vector<int>{1, 2, 3}); printAll(vector<char>{'a', 'b'}); }`,
        output: '1, 2, 3\na, b',
        steps: ['نفس الدالة تعمل مع أنواع كثيرة.'],
        why: 'هذا ما تفعله مكتبة STL.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'مزايا وعيوب', head: ['المزايا', 'العيوب'], rows: [
        ['لا كلفة تشغيل', 'لا يغيّر الاختيار وقت التشغيل'],
        ['أمان أنواع', 'رسائل أخطاء طويلة'],
        ['مرن مع أنواع كثيرة', 'زيادة حجم الملف التنفيذي']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'stl', t: 'STL', h: 'vector وsort.' },
        { ic: 'math', t: 'رياضيات', h: 'دوال عامة.' },
        { ic: 'perf', t: 'أداء', h: 'بلا كلفة.' },
        { ic: 'meta', t: 'بُرمجة قوالب', h: 'if constexpr.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`void f(int); void f(long);
f(3.5);   // ✗ غامض/تحويل غير مقصود`, why: 'لا تطابق واضح.', right: String.raw`f(static_cast<int>(3.5));   // ✓`, avoid: 'حوّل صراحة.' },
      { t: 'fix', wrong: String.raw`template<class T> T f(T a, T b);
f(1, 2.5);   // ✗`, why: 'تعارض T.', right: String.raw`f<double>(1, 2.5);   // ✓`, avoid: 'حدد النوع.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['استعمل القوالب للدوال العامة.', 'فضّل if constexpr على التخصص.', 'لا تُكثر التحميل الزائد المتقارب.', 'سمّ المعاملات بوضوح.', 'اختبر بأنواع متعددة.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الاختيار وقت الترجمة.', 'overload وtemplate وif constexpr.', 'لا كلفة تشغيل.', 'لا يتغير وقت التشغيل.', 'رسائل الأخطاء أطول.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Runtime Polymorphism</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب template <code>maxOf</code> للأعداد.',
      hint: 'template.',
      solution: { h: 'الناتج <code>9</code>.', code: String.raw`#include <iostream>
using namespace std;

template <typename T> T maxOf(T a, T b) { return a > b ? a : b; }

int main() { cout << maxOf(4, 9) << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'استعمل <code>if constexpr</code> لطباعة نوع العدد.',
      hint: 'if constexpr.',
      solution: { h: 'الناتج <code>int float</code>.', code: String.raw`#include <iostream>
#include <type_traits>
using namespace std;

template <typename T> const char* t(T) {
    if constexpr (is_integral_v<T>) return "int";
    else return "float";
}

int main() { cout << t(1) << " " << t(1.5) << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا لا تستطيع القوالب اختيار نوع بحسب إدخال المستخدم؟',
      hint: 'وقت الترجمة.',
      solution: { h: 'لأن النوع يجب أن يُعرف وقت الترجمة، أما إدخال المستخدم فيُعرف وقت التشغيل، وهناك نحتاج virtual.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'متى يُحسم التحميل الزائد؟',
      options: ['وقت الترجمة', 'وقت التشغيل', 'أول استدعاء', 'عشوائيًا'], answer: 0,
      explain: 'المترجم.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. المترجم.', 2: 'هذا الخيار لا يطابق القاعدة. المترجم.', 3: 'هذا الخيار لا يطابق القاعدة. المترجم.' } },
    { type: 'mcq', q: 'ما فائدة if constexpr؟',
      options: ['فروع بحسب النوع وقت الترجمة', 'حلقات', 'سرعة الإدخال', 'تسريب'], answer: 0,
      explain: 'حذف فروع.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. حذف فروع.', 2: 'هذا الخيار لا يطابق القاعدة. حذف فروع.', 3: 'هذا الخيار لا يطابق القاعدة. حذف فروع.' } },
    { type: 'tf', q: 'القوالب تتطلب وراثة.', answer: false,
      explain: 'لا.' },
    { type: 'tf', q: 'القوالب بلا كلفة وقت تشغيل غالبًا.', answer: true,
      explain: 'نعم.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
void f(int) { cout << "i"; }
void f(double) { cout << "d"; }
int main() { f(1); f(1.0); f('a'); cout << endl; }`,
      options: ['idi', 'idd', 'iii', 'ddd'], answer: 0,
      explain: 'char تتحول إلى int.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. char تتحول إلى int.', 2: 'هذا الخيار لا يطابق القاعدة. char تتحول إلى int.', 3: 'هذا الخيار لا يطابق القاعدة. char تتحول إلى int.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`template<class T> T add(T a, T b) { return a + b; }
auto r = add(1, 2.0);`,
      options: ['تعارض استنتاج T', 'لا يُترجم لأن auto', 'لا مشكلة', 'تسريب'], answer: 0,
      explain: 'نوعان.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. نوعان.', 2: 'هذا الخيار لا يطابق القاعدة. نوعان.', 3: 'هذا الخيار لا يطابق القاعدة. نوعان.' } },
    { type: 'complete', q: 'أكمل.', code: 'if ______ (is_integral_v<T>) {}', accepted: ['constexpr'],
      explain: 'if constexpr.' },
    { type: 'analysis', q: 'ما عيب هذا النوع؟',
      options: ['لا يتغير وقت التشغيل', 'بطيء', 'يتطلب وراثة', 'لا يدعم الأنواع'], answer: 0,
      explain: 'ثابت.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. ثابت.', 2: 'هذا الخيار لا يطابق القاعدة. ثابت.', 3: 'هذا الخيار لا يطابق القاعدة. ثابت.' } },
    { type: 'thinking', q: 'لماذا نفضّل if constexpr على التخصص أحيانًا؟',
      options: ['أقصر وأوضح', 'أسرع دائمًا', 'لا يحتاج قوالب', 'أقدم'], answer: 0,
      explain: 'قراءة أبسط.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. قراءة أبسط.', 2: 'هذا الخيار لا يطابق القاعدة. قراءة أبسط.', 3: 'هذا الخيار لا يطابق القاعدة. قراءة أبسط.' } }
  ]
};
