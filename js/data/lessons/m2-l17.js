/* Module 02 — Lesson 17: const Objects */
window.LESSONS['m2-l17'] = {
  ar: 'الكائنات الثابتة const: الأمان بالتصميم',
  meta: { min: 34, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'عرفنا في الدروس السابقة أن الدالة <code>const</code> تَعِد بأنها لن تغيّر الكائن. لكن هذا الوعد يفقد قيمته إن كان بإمكان أي كود أن يمسك الكائن بطريقة تسمح بتغييره. هنا يأتي دور <strong>الكائنات الثابتة</strong>: حين تعلن أن كائنًا <code>const</code> فالمترجم يفرض الوعد عليك أنت قبل غيرك، ويرفض أي سطر يحاول تعديله.' },
      { t: 'p', h: 'الدرس يجمع ثلاثة أشياء تظهر معًا دائمًا: (1) ما الذي يُسمح باستدعائه على كائن const، (2) كيف تتغير معاني <code>const</code> حين تقترن بالمؤشرات والمراجع، (3) كيف تجعل بعض الأعضاء نفسها ثابتة عبر الـ <span class="en">initializer list</span>.' },
      { t: 'callout', k: 'key', title: 'الفكرة المركزية', h: '<code>const</code> ليست تحسينًا للأداء، بل <strong>عقد (contract)</strong> بين كاتب الدالة ومستدعيها يتحقق منه المترجم وقت الترجمة، فلا يكلّفك شيئًا وقت التشغيل.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'تعريف كائن <code>const</code> وفهم أن الدوال الأعضاء غير الثابتة <strong>لا تُستدعى</strong> عليه.',
        'قراءة تصريحات المؤشرات المعقدة (<code>const T*</code> و<code>T* const</code> و<code>const T* const</code>) بقاعدة اليمين لليسار.',
        'تمرير الكائنات بـ <code>const T&amp;</code> وفهم لماذا يقلل النسخ ويمنع التعديل معًا.',
        'كتابة نسختين <span class="en">const</span> وغير <span class="en">const</span> من نفس الدالة واختيار المترجم بينهما.',
        'استخدام أعضاء بيانات <code>const</code> وتهيئتها فقط في الـ initializer list، وفهم أثرها على النسخ والإسناد.',
        'قراءة رسائل خطأ الترجمة الشائعة المتعلقة بـ <code>const</code> وإصلاحها دون <code>const_cast</code>.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'كائن const: ما المسموح؟' },
      { t: 'p', h: 'حين تكتب <code>const Account a(100);</code> يصبح كل عضو بيانات في <code>a</code> للقراءة فقط. ويترتب على ذلك قاعدة وحيدة تفسّر كل ما سيأتي:' },
      { t: 'callout', k: 'key', title: 'القاعدة', h: 'على كائن <code>const</code> لا تُستدعى إلا الدوال الأعضاء المعلَّمة بـ <code>const</code>. السبب: <code>this</code> داخل الدالة العادية من النوع <code>Account*</code>، وداخل الدالة const من النوع <code>const Account*</code>؛ ولا يمكن تحويل <code>const Account*</code> ضمنيًا إلى <code>Account*</code>.' },
      { t: 'table', head: ['السطر', 'كائن عادي', 'كائن const'], rows: [
        ['استدعاء دالة <code>const</code>', 'مسموح', 'مسموح'],
        ['استدعاء دالة غير <code>const</code>', 'مسموح', '<span class="en">✗ ERROR</span> (حتى لو لم تعدّل شيئًا فعليًا!)'],
        ['قراءة عضو <code>public</code>', 'مسموح', 'مسموح'],
        ['كتابة عضو <code>public</code>', 'مسموح', '<span class="en">✗ ERROR</span>'],
        ['النسخ إلى كائن جديد', 'مسموح', 'مسموح (النسخة نفسها غير ثابتة إن لم تُعلن ثابتة)']
      ]},
      { t: 'def', term: 'Const-correctness', h: 'أسلوب كتابة يضع <code>const</code> في كل مكان يصحّ فيه: الدوال التي لا تعدّل، والمعاملات التي لا تُعدَّل، والكائنات التي لا تتغير. من تبنّاه مبكرًا وفّر على نفسه فئة كاملة من الأخطاء.' },
      { t: 'h3', h: 'ثلاثة أماكن تظهر فيها const مع الكائنات' },
      { t: 'ul', items: [
        '<strong>الكائن نفسه:</strong> <code>const Student s;</code>',
        '<strong>المرجع أو المؤشر إليه:</strong> <code>const Student&amp; r</code> أو <code>const Student* p</code> — «أنا أرى كائنًا لن أعدّله عبر هذا الاسم».',
        '<strong>العضو داخل الـ class:</strong> <code>const int id;</code> — لا يتغير بعد بناء الكائن.'
      ]}
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'قاعدة اليمين لليسار لقراءة المؤشرات' },
      { t: 'p', h: 'الصعوبة الحقيقية في <code>const</code> هي مع المؤشرات لأن لها <strong>مستويين</strong>: المؤشر نفسه، والشيء الذي يشير إليه. اقرأ التصريح من اليمين إلى اليسار وسمِّ كل كلمة:' },
      { t: 'table', head: ['التصريح', 'القراءة (يمين ← يسار)', 'تغيير المؤشر؟', 'تعديل الكائن عبره؟'], rows: [
        ['<code>T* p</code>', 'p مؤشر إلى T', 'نعم', 'نعم'],
        ['<code>const T* p</code><br><code>T const* p</code>', 'p مؤشر إلى T ثابت', 'نعم', 'لا'],
        ['<code>T* const p</code>', 'p مؤشر ثابت إلى T', 'لا', 'نعم'],
        ['<code>const T* const p</code>', 'p مؤشر ثابت إلى T ثابت', 'لا', 'لا']
      ]},
      { t: 'callout', k: 'tip', title: 'حيلة النجمة', h: 'إن وقعت <code>const</code> <strong>قبل</strong> النجمة فهي تخص الكائن المشار إليه، وإن وقعت <strong>بعدها</strong> فهي تخص المؤشر نفسه. (و<code>const T</code> و<code>T const</code> تعنيان الشيء نفسه.)' },
      { t: 'h3', h: 'المرجع: مؤشر ثابت بصيغة أنيقة' },
      { t: 'p', h: 'المرجع <code>T&amp;</code> يشبه <code>T* const</code> من حيث إنه لا يُعاد ربطه أبدًا، ولا يوجد شيء اسمه «مرجع const» بمعنى <code>T&amp; const</code> (خطأ). الموجود هو <code>const T&amp;</code>: مرجع إلى كائن لا يمكن تعديله عبره. وهو أهم صيغة في الدرس.' },
      { t: 'h3', h: 'لماذا const T&amp; هو الافتراضي لتمرير الكائنات؟' },
      { t: 'ul', items: [
        '<strong>لا نسخ:</strong> لا تُستدعى copy constructor، فيرخص تمرير كائن يحمل <code>string</code> أو <code>vector</code> داخله.',
        '<strong>لا تعديل:</strong> المترجم يمنع الدالة من تغيير المعامل، فالقارئ يعرف من التوقيع وحده أنها آمنة.',
        '<strong>يقبل المؤقتات:</strong> <code>f(Student("Ali"))</code> تعمل مع <code>const Student&amp;</code> لكنها لا تعمل مع <code>Student&amp;</code> لأن المؤقت لا يُربط بمرجع غير ثابت.',
        '<strong>يقبل الاثنين:</strong> كائن عادي أو const، بينما <code>Student&amp;</code> لا يقبل إلا العادي.'
      ]},
      { t: 'p', h: 'الاستثناء: الأنواع الصغيرة (<code>int</code> و<code>double</code> و<code>char</code> و<code>bool</code> والمؤشرات) تُمرَّر بالقيمة، لأن نسخها أرخص من مرجع يمر عبر عنوان.' },
      { t: 'h3', h: 'نسختان من نفس الدالة: const وغير const' },
      { t: 'p', h: 'الـ <code>const</code> في نهاية توقيع الدالة جزء من <strong>التوقيع</strong>، لذا يمكن تحميل دالة واحدة بنسختين. المترجم يختار الثانية للكائنات الثابتة والأولى لغيرها. هذا هو نمط <code>operator[]</code> و<code>at()</code> في الحاويات القياسية:' },
      { t: 'ul', items: [
        '<code>int&amp; at(int i)</code> — تعيد مرجعًا يسمح بالكتابة <code>g.at(2) = 5;</code>.',
        '<code>const int&amp; at(int i) const</code> — تعيد مرجعًا للقراءة فقط عندما يكون الكائن ثابتًا.'
      ]},
      { t: 'callout', k: 'warn', title: 'لا تُرجع مرجعًا غير ثابت من دالة const', h: 'دالة <code>const</code> تعيد <code>int&amp;</code> إلى عضو داخلي لن تُترجم أصلًا (تحويل <code>const int</code> إلى <code>int&amp;</code> يسقط الثبات). والالتفاف عليه بـ <code>const_cast</code> يكسر العقد ويجعل التعديل على كائن ثابت أصلًا سلوكًا غير معرّف.' },
      { t: 'h3', h: 'أعضاء البيانات const (معاينة)' },
      { t: 'p', h: 'عضو مثل <code>const int id;</code> لا يمكن إسناد قيمة له بعد الإنشاء، ولا يُمنح قيمة داخل جسم الـ constructor لأن الجسم يعمل <em>بعد</em> أن يكون العضو قد وُلد. الحل الوحيد (وسنتوسع فيه في الوحدة الثالثة) هو <strong>قائمة التهيئة</strong>:' },
      { t: 'ul', items: [
        '<code>Employee(int i, string n) : id(i), name(n) {}</code> — القيمة تُعطى لحظة الولادة.',
        'يمكن أيضًا إعطاء قيمة افتراضية داخل الـ class: <code>const int maxItems = 10;</code> (لكن هذا يكرر القيمة في كل كائن؛ فضّل <code>static constexpr</code> للثوابت المشتركة).',
        'الأثر الجانبي: الـ class الذي فيه عضو <code>const</code> يصبح <strong>غير قابل للإسناد</strong> (copy assignment محذوف ضمنيًا)، لكن يمكن نسخه إنشاءً.'
      ]},
      { t: 'callout', k: 'info', title: 'متى أستخدم عضو const؟', h: 'للمعرّفات التي يجب ألّا تتغير طوال حياة الكائن (رقم الحساب، رقم الموظف، تاريخ الإنشاء). أما إن أردت الاحتفاظ بإمكانية الإسناد والنقل فاجعل العضو <code>private</code> ولا تعرض له دالة <em>setter</em>؛ تحصل على نفس الحماية دون قيد الإسناد.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm2e-const-pointers', title: 'مستويان للثبات: المؤشر والمشار إليه', cap: 'مكان كلمة const بالنسبة للنجمة يحدد أي المستويين مقفل؛ والمستويان معًا يعطيان الصيغة الرابعة.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'كائن const لا يقبل إلا الدوال const', code: String.raw`#include <iostream>
using namespace std;

class Account {
    int balance;
public:
    Account(int b) : balance(b) {}
    int get() const { return balance; }        // قراءة فقط
    void deposit(int v) { balance += v; }      // تعديل
};

int main() {
    const Account fixedAcc(100);
    cout << fixedAcc.get() << endl;            // ✓ دالة const
    // fixedAcc.deposit(5);                    // ✗ ERROR: passing 'const Account' as 'this' discards qualifiers

    Account normal(50);
    normal.deposit(25);                        // ✓ كائن عادي
    cout << normal.get() << endl;
    const Account copy = normal;               // ✓ نسخة جديدة تُعلَن ثابتة
    normal.deposit(5);                         // الأصل ما زال قابلًا للتعديل
    cout << copy.get() << " " << normal.get() << endl;
}`,
        output: '100\n75\n75 80',
        steps: ['<code>fixedAcc</code> كائن ثابت: <code>get()</code> مسموحة لأنها const، و<code>deposit</code> مرفوضة وقت الترجمة (السطر المعلَّق).', 'رسالة الخطأ الشهيرة <code>discards qualifiers</code> معناها: حاولت تمرير <code>const Account*</code> إلى <code>this</code> من نوع <code>Account*</code>.', '<code>const Account copy = normal;</code> ينسخ القيمة 75 إلى كائن جديد ثابت؛ الثبات يخص <code>copy</code> فقط.', 'تعديل <code>normal</code> بعد ذلك لا يؤثر في <code>copy</code> لأنهما كائنان منفصلان.'],
        why: 'الثبات خاصية <strong>الاسم</strong> الذي تصل به إلى الكائن لا خاصية الكائن في الذاكرة دائمًا؛ وأي كائن عادي يمكن النظر إليه بعين ثابتة.',
        notes: ['من حيث الأداء، لا فرق بين كائن const وغيره في الذاكرة غالبًا.', 'الكائن الثابت يجب أن يُهيَّأ عند تعريفه: <code>const Account a;</code> بلا تهيئة تعطي خطأ إن لم يكن للـ class default constructor يوفّر قيمة.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'المؤشرات الأربعة مع كائن', code: String.raw`#include <iostream>
using namespace std;

class Counter {
    int n = 0;
public:
    void inc() { ++n; }
    int get() const { return n; }
};

int main() {
    Counter a, b;

    Counter* p1 = &a;               // مؤشر عادي
    p1->inc();                      // ✓ تعديل
    p1 = &b;                        // ✓ إعادة توجيه

    const Counter* p2 = &a;         // مؤشر إلى ثابت
    cout << p2->get() << " ";       // ✓ قراءة
    // p2->inc();                   // ✗ ERROR: 'this' discards qualifiers
    p2 = &b;                        // ✓ يمكن إعادة توجيهه
    cout << p2->get() << " ";

    Counter* const p3 = &a;         // مؤشر ثابت إلى متغير
    p3->inc();                      // ✓ تعديل الكائن
    // p3 = &b;                     // ✗ ERROR: assignment of read-only variable 'p3'

    const Counter* const p4 = &a;   // ثابت ومشار إليه ثابت
    cout << p4->get() << " " << b.get() << endl;
    // p4 = &b; p4->inc();          // ✗ ERROR (كلاهما)
}`,
        output: '1 0 2 0',
        steps: ['<code>p1</code> يزيد <code>a</code> إلى 1 ثم يُحوَّل إلى <code>b</code> الذي يبقى 0 (لم يُستدعَ عليه <code>inc</code>).', '<code>p2</code> يقرأ <code>a.n</code> وهو 1 ثم بعد إعادة توجيهه يقرأ <code>b.n</code> وهو 0.', '<code>p3</code> مقفول على <code>a</code> لكنه يعدّله فيصبح 2.', '<code>p4</code> يقرأ فقط: 2، ثم نطبع <code>b.get()</code> وهو 0 لأن <code>inc</code> لم تُستدعَ على <code>b</code> أبدًا (تحويل <code>p1</code> إلى <code>b</code> جاء بعد استدعاء <code>inc</code>).'],
        why: 'الأربعة صيغ حقيقية تقابل أربع حاجات: تعديل حر، قراءة مع تنقّل (مثل المؤشرات التي تمر على عناصر)، تعديل مع ربط ثابت، وقراءة مع ربط ثابت.',
        notes: ['الصيغة الأكثر استخدامًا في دوال الواجهات: <code>const T*</code> أو <code>const T&amp;</code>.', 'قاعدة التحويل: يمكن تحويل <code>T*</code> إلى <code>const T*</code> ضمنيًا (تضييق الصلاحيات)، والعكس يحتاج <code>const_cast</code> وغالبًا هو علامة تصميم سيئ.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'const T&amp; يمنع النسخ فعليًا', code: String.raw`#include <iostream>
#include <string>
#include <utility>
using namespace std;

class Doc {
    string text;
public:
    Doc(string t) : text(move(t)) {}
    Doc(const Doc& other) : text(other.text) { cout << "[copy] "; }
    size_t size() const { return text.size(); }
};

size_t byValue(Doc d)        { return d.size(); }   // ينسخ
size_t byConstRef(const Doc& d) { return d.size(); } // لا ينسخ

int main() {
    Doc d("hello world");
    cout << byValue(d) << endl;
    cout << byConstRef(d) << endl;
    cout << byConstRef(Doc("temp")) << endl;     // ✓ يقبل مؤقتًا
}`,
        output: '[copy] 11\n11\n4',
        steps: ['<code>byValue</code> تبني معاملها <code>d</code> بنسخ الأصل، فتُطبع <code>[copy]</code> قبل أن يصل الناتج إلى الشاشة.', '<code>byConstRef</code> تعمل على الكائن الأصلي مباشرة فلا يوجد نسخ.', '<code>Doc("temp")</code> كائن مؤقت يُربط بـ <code>const Doc&amp;</code> ويعيش حتى نهاية العبارة.'],
        why: 'نسخ الكائن الذي يحمل نصًا طويلًا أو قائمة ضخمة قد يكلف أكثر بكثير من الدالة نفسها؛ <code>const&amp;</code> يعطيك القراءة دون هذا الثمن.',
        notes: ['لو كتبنا <code>size_t byRef(Doc&amp; d)</code> لرفض المترجم <code>byRef(Doc("temp"))</code>.', 'الـ copy constructor ظهر هنا لتراه فقط؛ نشرحه في الوحدة الثالثة.'] },
      { t: 'code', level: 'ADVANCED', title: 'نسختا at(): const وغير const', code: String.raw`#include <iostream>
using namespace std;

class Grid {
    int cells[4] = {10, 20, 30, 40};
public:
    int& at(int i) {                       // كتابة وقراءة
        cout << "[non-const] ";
        return cells[i];
    }
    const int& at(int i) const {           // قراءة فقط
        cout << "[const] ";
        return cells[i];
    }
};

void show(const Grid& g) {
    cout << g.at(1) << endl;               // يختار نسخة const
    // g.at(1) = 99;                       // ✗ ERROR: assignment of read-only location
}

int main() {
    Grid g;
    g.at(2) = 99;                          // نسخة non-const (لأن g عادي)
    cout << g.at(2) << endl;
    show(g);
    const Grid cg;
    cout << cg.at(3) << endl;
}`,
        output: '[non-const] [non-const] 99\n[const] 20\n[const] 40',
        steps: ['<code>g.at(2) = 99</code> تتطلب مرجعًا يمكن الكتابة عبره، فيختار المترجم النسخة غير الثابتة وتُطبع <code>[non-const]</code> مرة.', 'السطر التالي <code>cout &lt;&lt; g.at(2)</code> يستدعي النسخة غير الثابتة أيضًا (لأن <code>g</code> كائن عادي) فتظهر الرسالة مرة ثانية قبل 99.', 'داخل <code>show</code> الكائن <code>g</code> من النوع <code>const Grid&amp;</code>، فتُختار النسخة الثابتة وتعيد <code>const int&amp;</code>.', '<code>cg</code> كائن ثابت: لا يملك إلا النسخة الثابتة.'],
        why: 'هذا ما يسمح بأن يكون <code>vector</code> قابلًا للتعديل بمجرد <code>v[i] = x</code> ويظل <code>const vector&amp;</code> للقراءة فقط بنفس الصيغة.',
        notes: ['اختيار النسخة يتم وقت الترجمة اعتمادًا على ثبات الكائن، لا على ما تفعله بالنتيجة.', 'عند تكرار منطق معقد في النسختين، اجعل غير الثابتة تستدعي الثابتة وتزيل الثبات عن النتيجة؛ وهذا الاستخدام المعروف الوحيد المقبول لـ <code>const_cast</code>.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'Employee بمعرّف const وتقارير للقراءة فقط', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Employee {
    const int id;                 // لا يتغير طوال حياة الكائن
    string name;
    double salary;
public:
    Employee(int i, const string& n, double s) : id(i), name(n), salary(s) {}
    int getId() const { return id; }
    const string& getName() const { return name; }   // مرجع ثابت: لا نسخ ولا تعديل
    double getSalary() const { return salary; }
    void raise(double pct) { salary += salary * pct / 100; }
};

double totalPayroll(const vector<Employee>& staff) {   // قراءة فقط
    double sum = 0;
    for (const Employee& e : staff) sum += e.getSalary();
    return sum;
}

void printReport(const vector<Employee>& staff) {
    for (const auto& e : staff)
        cout << "#" << e.getId() << " " << e.getName() << " " << e.getSalary() << endl;
    // staff[0].raise(10);        // ✗ ERROR: passing 'const Employee' discards qualifiers
}

int main() {
    vector<Employee> staff;
    staff.emplace_back(1, "Sara", 3000);
    staff.emplace_back(2, "Omar", 2500);
    staff[1].raise(10);                      // التعديل مسموح على vector غير ثابت
    printReport(staff);
    cout << "Total: " << totalPayroll(staff) << endl;
    // staff[0] = staff[1];                  // ✗ ERROR: use of deleted function operator= (بسبب العضو const)
}`,
        output: '#1 Sara 3000\n#2 Omar 2750\nTotal: 5750',
        steps: ['<code>id</code> عضو <code>const</code> فتُهيّئه قائمة التهيئة وحدها، ولا توجد دالة تغيّره.', '<code>getName()</code> تعيد <code>const string&amp;</code> فلا ينسخ المستدعي الاسم ولا يستطيع تعديله.', 'دالتا <code>totalPayroll</code> و<code>printReport</code> تستقبلان <code>const vector&lt;Employee&gt;&amp;</code>، فلا يمكنهما تعديل أي موظف أو إضافته.', 'الإسناد <code>staff[0] = staff[1]</code> مرفوض لأن العضو <code>const</code> يحذف الـ copy assignment ضمنيًا.'],
        why: 'توقيع الدالة وحده يخبر القارئ أنها تقرير: لا حاجة لقراءة جسمها للتأكد أنها لا تغيّر الرواتب.',
        notes: ['<code>emplace_back</code> يحتاج فقط لقابلية البناء، فلا يتأثر بحذف الإسناد.', 'لو أردت فرز الـ vector بـ <code>std::sort</code> فإنه يحتاج الإسناد/النقل فسيفشل مع عضو <code>const</code>؛ وهذه تكلفة حقيقية لقرار التصميم.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'أشكال const مع الكائن في التصريحات', head: ['الصيغة', 'ما الثابت؟', 'مثال استخدام'], rows: [
        ['<code>const T obj;</code>', 'كل بيانات الكائن', 'إعدادات ثابتة، قيمة نهائية'],
        ['<code>const T&amp; r</code>', 'الكائن عبر هذا الاسم', 'معامل قراءة فقط'],
        ['<code>const T* p</code>', 'الكائن عبر المؤشر', 'مرور على عناصر للقراءة'],
        ['<code>T* const p</code>', 'ربط المؤشر', 'مؤشر داخلي لا يعاد توجيهه'],
        ['<code>const T* const p</code>', 'الاثنان', 'ثابت بالكامل'],
        ['<code>void f() const</code>', 'الكائن داخل الدالة', 'getters والتقارير'],
        ['<code>const int x;</code> (عضو)', 'العضو وحده', 'معرّفات لا تتغير']
      ]},
      { t: 'table', cap: 'مقارنة طرق تمرير معاملات القراءة', head: ['التوقيع', 'ينسخ؟', 'يقبل مؤقتًا؟', 'يقبل كائنًا const؟', 'يعدّل الأصل؟'], rows: [
        ['<code>f(T t)</code>', 'نعم', 'نعم', 'نعم', 'لا'],
        ['<code>f(const T&amp; t)</code>', 'لا', 'نعم', 'نعم', 'لا'],
        ['<code>f(T&amp; t)</code>', 'لا', 'لا', 'لا', 'نعم'],
        ['<code>f(const T* t)</code>', 'لا', 'يقبل nullptr', 'نعم', 'لا']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'bank', t: 'تقرير كشف حساب', h: 'دالة تطبع كشف حساب تستقبل <code>const Account&amp;</code> فتضمن ألا تغيّر الرصيد أثناء الطباعة.' },
        { ic: 'cart', t: 'قائمة منتجات للقراءة', h: 'دالة بحث ترجع <code>const Product*</code> للمنتج المطابق: المستدعي يقرأ ولا يعدّل كتالوج المتجر.' },
        { ic: 'cpu', t: 'إعدادات البرنامج', h: 'كائن <code>const Config</code> يُحمَّل مرة ويُمرَّر لباقي الأجزاء، فلا أحد يغيّر إعدادًا بالخطأ.' },
        { ic: 'building', t: 'سجل الموظفين', h: 'رقم الموظف عضو <code>const</code> لأن إعادة استخدام الرقم لشخص آخر عيب خطير في النظام.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Student {
    string name;
public:
    Student(string n) : name(n) {}
    string getName() { return name; }   // ✗ نسينا const
};

void print(const Student& s) {
    cout << s.getName();                // ✗ ERROR: passing 'const Student' as 'this' discards qualifiers
}`, why: 'الدالة <code>getName</code> لا تعدّل شيئًا لكنها غير معلَّمة بـ <code>const</code>، فلا يسمح المترجم باستدعائها على <code>const Student&amp;</code>. الخطأ يظهر عند المستدعي لكن سببه في التعريف.', right: String.raw`class Student {
    string name;
public:
    Student(string n) : name(n) {}
    string getName() const { return name; }   // ✓
};`, avoid: 'ابدأ بكل دالة <code>const</code> افتراضيًا، وأزلها فقط حين تحتاج التعديل. لا تحاول إصلاح الخطأ بإزالة <code>const</code> من المعامل.' },
      { t: 'fix', wrong: String.raw`class Employee {
    const int id;
    string name;
public:
    Employee(int i, string n) {
        id = i;                   // ✗ ERROR: assignment of read-only member
        name = n;
    }
};`, why: 'جسم الـ constructor يعمل بعد أن وُلد العضو <code>id</code>، فما تكتبه فيه <em>إسناد</em> لعضو ثابت وليس تهيئة.', right: String.raw`class Employee {
    const int id;
    string name;
public:
    Employee(int i, string n) : id(i), name(n) {}   // ✓ قائمة التهيئة
};`, avoid: 'الأعضاء <code>const</code> والمراجع لا تُهيَّأ إلا في قائمة التهيئة.' },
      { t: 'fix', wrong: String.raw`class Bag {
    int items[3] = {1, 2, 3};
public:
    int& first() const {
        return items[0];          // ✗ ERROR: binding reference of type 'int&' to 'const int' discards qualifiers
    }
};`, why: 'داخل الدالة <code>const</code> يعامَل <code>items</code> كمصفوفة ثابتة، فلا يمكن إرجاع مرجع قابل للتعديل لعنصرها.', right: String.raw`class Bag {
    int items[3] = {1, 2, 3};
public:
    const int& first() const { return items[0]; }   // ✓ قراءة
    int& first() { return items[0]; }               // ✓ نسخة للتعديل
};`, avoid: 'لا تلتفّ على الخطأ بـ <code>const_cast</code>؛ قدّم نسختين، ثابتة وغير ثابتة، كما تفعل الحاويات القياسية.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'علّم بـ <code>const</code> كل دالة عضو لا تعدّل الحالة المنطقية للكائن: كل الـ getters وكل دوال الطباعة والحساب.',
        'اجعل <code>const T&amp;</code> هو الافتراضي لمعاملات الكائنات، وبالقيمة للأنواع الصغيرة فقط.',
        'ابدأ كل متغير بـ <code>const</code> ثم أزلها إذا احتجت لتغييره، وليس العكس.',
        'اقرأ تصريحات المؤشرات من اليمين إلى اليسار، ولا تخلط بين <code>const T*</code> و<code>T* const</code>.',
        'لا تُرجع مرجعًا أو مؤشرًا غير ثابت إلى بيانات داخلية من دالة <code>const</code>.',
        'تجنب <code>const_cast</code> إلا في الحالات الموثّقة (دمج نسختي const/non-const، أو التعامل مع API قديم لا يحترم const).',
        'استخدم أعضاء <code>const</code> بحذر: هي تسلب الـ class قابلية الإسناد؛ ولا تستخدمها حين تحتاج النقل أو الفرز.',
        'لا تضع <code>const</code> على القيمة المُعادة بالقيمة (<code>const int f()</code>) فهي بلا فائدة وتمنع النقل أحيانًا.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'على كائن <code>const</code> تُستدعى الدوال الأعضاء <code>const</code> فقط، لأن <code>this</code> يصبح <code>const T*</code>.',
        '<code>const T*</code> تقفل الكائن، <code>T* const</code> تقفل المؤشر، <code>const T* const</code> تقفل الاثنين.',
        'المرجع لا يعاد ربطه أصلًا؛ والمفيد دائمًا هو <code>const T&amp;</code>.',
        '<code>const T&amp;</code> هو الشكل الافتراضي لتمرير الكائنات: لا نسخ، لا تعديل، يقبل المؤقتات.',
        'الدالة تُحمَّل بنسختين const/non-const، ويختار المترجم حسب ثبات الكائن.',
        'الأعضاء <code>const</code> تُهيَّأ في الـ initializer list فقط، وتحذف الإسناد.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>class Product</code> بالأعضاء الخاصة <code>name</code> و<code>price</code> وconstructor، وdalaتين <code>getName</code> و<code>getPrice</code> (const)، ودالة <code>applyDiscount(double pct)</code> تعدّل السعر. ثم عرّف في <code>main</code> كائنًا <code>const</code> واستدعِ عليه ما يُسمح به فقط، وعلّق السطر الذي يرفضه المترجم.',
      hint: 'الدوال التي تقرأ فقط تحتاج <code>const</code> بعد قوسيها. <code>applyDiscount</code> لا تحتاجها.',
      solution: { h: 'الكائن الثابت يقبل <code>getName</code> و<code>getPrice</code> فقط. استدعاء <code>applyDiscount</code> عليه خطأ ترجمة.', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Product {
    string name;
    double price;
public:
    Product(string n, double p) : name(n), price(p) {}
    string getName() const { return name; }
    double getPrice() const { return price; }
    void applyDiscount(double pct) { price -= price * pct / 100; }
};

int main() {
    const Product laptop("Laptop", 1000);
    cout << laptop.getName() << " " << laptop.getPrice() << endl;
    // laptop.applyDiscount(10);   // ✗ ERROR: discards qualifiers

    Product phone("Phone", 500);
    phone.applyDiscount(10);
    cout << phone.getName() << " " << phone.getPrice() << endl;
}` } },
    { type: 'thinking', level: 'متوسط', q: 'اكتب قراءة بالكلمات (يمين ← يسار) لكل تصريح، وقل أي سطر من الأسطر المرقمة غير مسموح: <code>Counter a, b; const Counter* p = &amp;a; Counter* const q = &amp;a; const Counter* const r = &amp;a;</code> (1) <code>p = &amp;b;</code> (2) <code>q = &amp;b;</code> (3) <code>q-&gt;inc();</code> (4) <code>p-&gt;inc();</code> (5) <code>r = &amp;b;</code>',
      hint: 'اسأل لكل سطر: هل أغيّر المؤشر؟ أم أعدّل الكائن؟ ثم انظر أي مستوى مقفل.',
      solution: { h: '<code>p</code> مؤشر إلى Counter ثابت؛ <code>q</code> مؤشر ثابت إلى Counter؛ <code>r</code> مؤشر ثابت إلى Counter ثابت. (1) مسموح لأن p نفسه غير ثابت. (2) ممنوع لأن q ثابت. (3) مسموح لأن الكائن غير ثابت عبر q. (4) ممنوع لأن الكائن ثابت عبر p و<code>inc</code> ليست const. (5) ممنوع لأن r ثابت.' } },
    { type: 'analysis', level: 'متقدم', q: 'يحتوي الكود التالي على ثلاثة أخطاء ترجمة تتعلق بـ <code>const</code>. حدّدها وأصلحها دون استخدام <code>const_cast</code>.',
      code: String.raw`class Team {
    vector<string> members;
public:
    void add(const string& m) { members.push_back(m); }
    string& first() const { return members[0]; }
    int size() { return members.size(); }
};

void report(const Team& t) {
    cout << t.size() << " " << t.first() << endl;
}`,
      hint: 'ابدأ من <code>report</code>: ماذا يستدعي على كائن ثابت؟',
      solution: { h: 'الأول: <code>size()</code> غير const فلا تُستدعى من <code>report</code>. الثاني: <code>first()</code> const لكنها تعيد <code>string&amp;</code> غير ثابت (تسقط الثبات). الثالث: الاستدعاء <code>t.first()</code> في <code>report</code> سينجح بعد الإصلاح لكن المرجع المرجَع يجب أن يكون ثابتًا. الحل:', code: String.raw`class Team {
    vector<string> members;
public:
    void add(const string& m) { members.push_back(m); }
    const string& first() const { return members[0]; }   // نسخة للقراءة
    string& first() { return members[0]; }               // نسخة للتعديل
    size_t size() const { return members.size(); }
};` } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الذي يحدث عند استدعاء دالة عضو غير <code>const</code> على كائن معرَّف بـ <code>const</code>؟', options: ['تعمل عادة', 'خطأ ترجمة لأن <code>this</code> سيفقد صفة const', 'تعمل لكن بتحذير فقط', 'خطأ وقت التشغيل'], answer: 1,
      explain: 'على الكائن الثابت يصبح <code>this</code> من النوع <code>const T*</code> ولا يُحوَّل ضمنيًا إلى <code>T*</code>؛ فيرفض المترجم الاستدعاء.',
      wrong: { 0: 'هذا يحدث للكائنات العادية فقط.', 2: 'الأمر خطأ وليس تحذيرًا.', 3: 'الفحص يتم وقت الترجمة.' } },
    { type: 'mcq', q: 'ماذا يعني التصريح <code>Counter* const p = &amp;a;</code>؟', options: ['لا يمكن تعديل الكائن عبر p', 'لا يمكن إعادة توجيه p لكن يمكن تعديل الكائن', 'لا يمكن تغيير أي منهما', 'يمكن تغيير أي منهما'], answer: 1,
      explain: 'الـ <code>const</code> بعد النجمة تخص المؤشر نفسه: مقفول على <code>a</code> لكنه يسمح بتعديل <code>a</code>.',
      wrong: { 0: 'هذا معنى <code>const Counter*</code>.', 2: 'هذا معنى <code>const Counter* const</code>.', 3: 'هذا معنى <code>Counter*</code> العادي.' } },
    { type: 'tf', q: 'تمرير كائن إلى دالة بـ <code>const T&amp;</code> يمنع نسخه ويمنع تعديله داخل الدالة.', answer: true,
      explain: 'المرجع يتجنب النسخ، والـ const تمنع التعديل عبره، فيحقق الشرطين معًا.' },
    { type: 'tf', q: 'يمكن لدالة عضو <code>const</code> أن تعيد <code>int&amp;</code> إلى عضو بيانات داخلي دون أي مشكلة.', answer: false,
      explain: 'داخل الدالة const يُعامَل العضو كثابت، وربطه بمرجع غير ثابت يسقط الثبات فيرفضه المترجم (والالتفاف عليه بـ const_cast يكسر العقد).' },
    { type: 'predict', q: 'ما ناتج البرنامج التالي؟', code: String.raw`class G {
    int v = 5;
public:
    int& at() { cout << "A "; return v; }
    const int& at() const { cout << "B "; return v; }
};
void f(const G& g) { cout << g.at() << " "; }
int main() {
    G g;
    g.at() = 7;
    f(g);
    cout << g.at();
}`, options: ['A B 7 A 7', 'A B 5 A 5', 'A A 7 A 7', 'B B 7 B 7'], answer: 0,
      explain: 'الاستدعاء الأول <code>g.at() = 7</code> يطبع A (نسخة غير ثابتة). داخل <code>f</code> يُستدعى <code>at</code> الثابتة فتطبع B ثم تُطبع القيمة 7. وأخيرًا <code>g.at()</code> الثابتة غير مختارة لأن <code>g</code> عادي: تطبع A ثم 7.',
      wrong: { 1: 'القيمة تغيّرت إلى 7 في السطر الأول.', 2: 'داخل f الكائن const فتُختار النسخة B.', 3: 'g في main كائن عادي فتُختار النسخة A.' } },
    { type: 'error', q: 'ما سبب خطأ الترجمة في هذا الكود؟', code: String.raw`class Student {
    string name;
public:
    Student(string n) : name(n) {}
    string getName() { return name; }
};
void show(const Student& s) {
    cout << s.getName();
}`, options: ['<code>show</code> يجب أن تأخذ المعامل بالقيمة', '<code>getName</code> غير معلَّمة بـ <code>const</code> فلا تُستدعى على <code>const Student&amp;</code>', 'لا يمكن للـ constructor أن يستعمل قائمة تهيئة', 'يجب أن تعيد <code>getName</code> مرجعًا'], answer: 1,
      explain: 'الإصلاح الصحيح هو <code>string getName() const</code>، لا إزالة const من المعامل.',
      wrong: { 0: 'النسخ ليس حلًا؛ الخطأ في تعريف الدالة.', 2: 'قوائم التهيئة صحيحة ومرغوبة.', 3: 'نوع الإرجاع ليس سبب الخطأ.' } },
    { type: 'complete', q: 'أكمل الـ constructor ليهيّئ العضو الثابت <code>id</code>:', code: String.raw`class Emp {
    const int id;
public:
    Emp(int i) ____ id(i) {}
};`, accepted: [':'], explain: 'العضو <code>const</code> يُهيَّأ في قائمة التهيئة التي تبدأ بعلامة <code>:</code> بعد قوسي الـ constructor.' },
    { type: 'analysis', q: 'لماذا يفضَّل <code>double total(const vector&lt;Item&gt;&amp; v)</code> على <code>double total(vector&lt;Item&gt; v)</code>؟', options: ['لأن الأولى أسرع دائمًا مهما كان حجم الـ vector', 'لأنها تتجنب نسخ كل العناصر وتمنع تعديل الـ vector داخل الدالة', 'لأن الثانية لا تُترجم', 'لأن الأولى تسمح بتعديل العناصر'], answer: 1,
      explain: 'التمرير بالقيمة ينسخ الـ vector وعناصره كلها. <code>const&amp;</code> يمرر مرجعًا فقط ويعطي ضمانة بعدم التعديل.',
      wrong: { 0: 'الفرق كبير للحاويات الكبيرة، لكن «دائمًا» مبالغة (الأنواع الصغيرة تُمرَّر بالقيمة).', 2: 'الثانية تُترجم لكنها مكلفة.', 3: 'const تمنع التعديل.' } },
    { type: 'thinking', q: 'عندك class <code>Account</code> فيه <code>const int number;</code> وتريد وضع كائنات منه في <code>vector</code> وفرزها بـ <code>std::sort</code>. ما المشكلة وما البديل الأنسب؟', options: ['لا مشكلة، sort يعمل مع أي عضو', 'الـ sort يحتاج الإسناد/النقل والعضو const يحذفه؛ البديل: عضو private غير const بلا setter', 'يجب جعل كل أعضاء الـ class public', 'يجب استعمال مصفوفة C بدل vector'], answer: 1,
      explain: 'عضو const يجعل الإسناد محذوفًا، والفرز يبدّل العناصر بالإسناد أو النقل. العضو الخاص غير الثابت دون setter يعطي نفس الحماية ويحافظ على قابلية الإسناد.',
      wrong: { 0: 'sort لن يُترجم لأنه يحتاج إسنادًا.', 2: 'هذا يضعف التغليف ولا يحل المشكلة.', 3: 'المصفوفات لن تحل مشكلة الإسناد.' } }
  ]
};
