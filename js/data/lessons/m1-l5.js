/* Module 01 — Lesson 05: Limitations of Procedural Programming */
window.LESSONS['m1-l5'] = {
  ar: 'حدود وقيود البرمجة الإجرائية',
  meta: { min: 26, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'في الدرس السابق قارنّا بين الأسلوبين بصورة عامة. في هذا الدرس نضع الأسلوب الإجرائي تحت المجهر: نكتب برامج صغيرة تبدو سليمة، ثم نرى <strong>كيف تتعطل</strong> عندما يكبر البرنامج أو يتغير. الهدف ليس ذم الأسلوب الإجرائي؛ بل أن تفهم المشكلات بدقة حتى تعرف <strong>لماذا</strong> صُمِّمت أدوات <span class="en">OOP</span> بهذا الشكل.' },
      { t: 'callout', k: 'key', title: 'سؤال الدرس', h: 'ما الذي يجعل برنامجًا إجرائيًا يعمل اليوم ثم يتحول بعد شهرين إلى كود يخاف الجميع من لمسه؟' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'تسمية أهم خمس قيود للأسلوب الإجرائي في الأنظمة الكبيرة وإعطاء مثال لكل منها.',
        'تفسير مفهوم <span class="en">Global State</span> ولماذا يجعل تتبّع الأخطاء صعبًا.',
        'اكتشاف مشكلة <span class="en">Parallel Arrays</span> وفهم سبب عدم اتساق البيانات.',
        'تقدير <span class="en">Ripple Effect</span>: كيف يمتد تغيير صغير إلى دوال كثيرة.',
        'التمييز بين ما يحله <span class="en">OOP</span> فعلًا وما لا يحله.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'القيود الخمسة الأساسية' },
      { t: 'def', term: 'Global State', h: 'بيانات متاحة لأي دالة في البرنامج (متغيرات عامة). أي دالة تستطيع قراءتها أو تعديلها دون إذن، ودون أن يعلم أحد.' },
      { t: 'def', term: 'Data–Function Separation', h: 'البيانات في مكان والدوال التي تعمل عليها في مكان آخر. لا رابط يفرض أن تُستخدم البيانات بالطريقة الصحيحة فقط.' },
      { t: 'def', term: 'Ripple Effect', h: 'تغيير في شكل البيانات (إضافة حقل أو تغيير نوع) يستلزم مراجعة كل دالة تلمسها، وقد يكسر أيًّا منها دون أن يلاحظ المترجم.' },
      { t: 'def', term: 'Weak Modeling', h: 'الواقع مكوَّن من كيانات (عميل، حساب، منتج) بينما الكود قائمة خطوات، فيصعب أن يطابق الكود تفكير فريق العمل.' },
      { t: 'def', term: 'Poor Reuse', h: 'الدوال مرتبطة بشكل بيانات محدد، فنضطر إلى نسخ الدوال وتعديلها لكل حالة جديدة.' },
      { t: 'p', h: 'هذه القيود لا تظهر في برنامج من مئة سطر. تظهر عندما يتعاون عدة مبرمجين، وتتزايد المتطلبات، ويعيش الكود لسنوات.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'لماذا تُعدّ الحالة العامة مشكلة؟' },
      { t: 'ul', items: [
        '<strong>غياب المسؤولية:</strong> عندما يخطئ رقم في متغير عام، لا يوجد مكان واحد يُلام. كل الدوال مشتبه بها.',
        '<strong>تبعيات خفية:</strong> دالة تبدو مستقلة (<code>int sum(int a, int b)</code>) لكنها تعتمد داخليًا على متغير عام ما، فلا يظهر ذلك في توقيعها.',
        '<strong>اختلال ترتيب الاستدعاء:</strong> نتيجة الدالة قد تتغير بحسب ما استُدعي قبلها.',
        '<strong>صعوبة الاختبار:</strong> لاختبار دالة واحدة عليك ضبط حالة البرنامج بأكملها أولًا.'
      ]},
      { t: 'h3', h: 'مشكلة المصفوفات المتوازية' },
      { t: 'p', h: 'عندما نمثّل «طالبًا» بمصفوفتين (<code>names[]</code> و<code>grades[]</code>) يربط بينهما <strong>الفهرس فقط</strong>، فنحن نعتمد على التزام كل مبرمج بتحديث المصفوفتين معًا في كل عملية. نسيان واحد يُنتج بيانات تبدو سليمة لكنها خاطئة، ولا يعترض عليها المترجم.' },
      { t: 'h3', h: 'الأثر المتتابع (Ripple Effect)' },
      { t: 'p', h: 'لنفترض أن لديك عشر دوال تتعامل مع حساب بنكي، ثم قررت إضافة قاعدة «حساب مجمّد». يجب أن تتذكر تعديل كل دالة تغيّر الرصيد، وأي دالة تُنسى هي ثغرة. أما الأنظمة الكبيرة فقد تحتوي مئات الدوال.' },
      { t: 'callout', k: 'warn', title: 'تنبيه مهم', h: 'ليست هذه القيود «أخطاء في C++». هي طبيعة أي أسلوب يترك البيانات مكشوفة. ويمكن أن تكتب كودًا <span class="en">OOP</span> سيئًا بنفس المشكلات إن جعلت كل الأعضاء <code>public</code>.' },
      { t: 'h3', h: 'ما الذي لا يحله OOP تلقائيًا؟' },
      { t: 'ul', items: [
        'التصميم السيئ: اختيار classes خاطئة يعطي نظامًا معقدًا بنفس القدر.',
        'الأداء: OOP لا تجعل البرنامج أسرع.',
        'الأخطاء المنطقية: الحماية تمنع بعض الأخطاء لا كلها.'
      ]}
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm1a-ripple', title: 'الأثر المتتابع لتغيير بسيط', cap: 'تغيير واحد في بنية البيانات ينتشر إلى كل الدوال المرتبطة بها.' },
      { t: 'diagram', id: 'proc-vs-oop', title: 'بيانات مكشوفة مقابل كائنات تملك بياناتها', cap: 'الخطوط الحمراء المتشابكة في اليسار هي مصدر معظم القيود السابقة.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'Global State: قاعدة تُتجاهل بصمت', code: String.raw`#include <iostream>
using namespace std;

double balance = 1000;     // متغيرات عامة: يراها كل الكود
bool   frozen  = false;

void withdraw(double amount) {
    balance -= amount;     // المبرمج نسي فحص frozen
}

void freezeAccount() { frozen = true; }

int main() {
    freezeAccount();
    withdraw(300);         // يجب أن يُرفض لأن الحساب مجمّد
    cout << boolalpha << balance << " frozen=" << frozen << endl;
}`,
        output: '700 frozen=true',
        steps: ['<code>balance</code> و<code>frozen</code> متغيران عامان، فأي دالة تراهما.', '<code>freezeAccount()</code> تضبط <code>frozen</code> على <code>true</code>.', '<code>withdraw()</code> لا تفحص <code>frozen</code>، فتخصم 300 وينزل الرصيد إلى 700.', 'لا أحد يمنع ذلك: لا خطأ ترجمة ولا تحذير، والبرنامج يعمل بصمت بشكل خاطئ.'],
        why: 'القاعدة (لا سحب من حساب مجمّد) لا تنتمي إلى مكان واحد؛ بل هي التزام على كل دالة أن تتذكره. والنسيان بشري وحتمي في الأنظمة الكبيرة.',
        notes: ['لو وُجد في المشروع عشرون دالة تغيّر الرصيد فعلينا مراجعتها جميعًا.', 'سنرى كيف يحل الـ class هذه المشكلة بحصر الوصول عبر دوال تفرض القاعدة.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'Parallel Arrays: بيانات متوازية تفقد اتساقها', code: String.raw`#include <iostream>
#include <string>
using namespace std;

const int MAX = 3;
string names[MAX]  = {"Ali", "Sara", "Omar"};
double grades[MAX] = {70, 90, 80};
int studentCount   = 3;

void removeStudent(int index) {
    for (int k = index; k < studentCount - 1; ++k)
        names[k] = names[k + 1];     // أزحنا الأسماء
    studentCount--;                  // نسينا إزاحة grades!
}

int main() {
    removeStudent(0);                // حذف Ali
    for (int i = 0; i < studentCount; ++i)
        cout << names[i] << ": " << grades[i] << endl;
}`,
        output: 'Sara: 70\nOmar: 90',
        steps: ['الاسم والدرجة مرتبطان ببعضهما <strong>بالفهرس فقط</strong>.', 'حذفنا Ali فأزحنا الأسماء لكن لم نُزح الدرجات.', 'النتيجة: Sara تظهر بدرجة Ali (70) وOmar بدرجة Sara (90).', 'لا خطأ ظاهر. القيم صحيحة نوعًا لكنها منسوبة لأشخاص خطأ.'],
        why: 'هذا النوع من الأخطاء خطير لأنه صامت: لا يتوقف البرنامج ولا يظهر تحذير، وقد لا تُكتشف النتيجة الخاطئة إلا بعد فترة طويلة.',
        notes: ['الحل الإجرائي الأقل سوءًا هو <code>struct Student</code>، وهو خطوة نحو OOP.', 'كلما زادت المصفوفات المتوازية زادت فرص نسيان واحدة منها.'] },
      { t: 'code', level: 'ADVANCED', title: 'الحل: class يملك بياناته ويحافظ على اتساقها', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Roster {
    struct Entry { string name; double grade; };   // الاسم والدرجة معًا
    vector<Entry> entries;

public:
    void add(const string& name, double grade) {
        entries.push_back({name, grade});
    }
    bool remove(size_t index) {
        if (index >= entries.size()) return false;
        entries.erase(entries.begin() + index);    // تُحذف الاثنان معًا
        return true;
    }
    void print() const {
        for (const auto& e : entries)
            cout << e.name << ": " << e.grade << endl;
    }
};

int main() {
    Roster r;
    r.add("Ali", 70);
    r.add("Sara", 90);
    r.add("Omar", 80);
    r.remove(0);
    r.print();
}`,
        output: 'Sara: 90\nOmar: 80',
        steps: ['<code>Entry</code> يجمع الاسم والدرجة في وحدة واحدة، فلا يمكن فصلهما بالخطأ.', '<code>entries</code> private، فلا يصل إليه كود خارجي ليخلّ بالاتساق.', '<code>remove</code> هي المكان الوحيد الذي يحذف، فتُحذف البيانات كاملة دائمًا.', '<code>vector</code> يكبر تلقائيًا فلا حاجة لتتبع <code>studentCount</code> يدويًا.'],
        why: 'نقلنا مسؤولية «إبقاء البيانات متسقة» من كل مستخدمي الكود إلى class واحد. هذا هو جوهر ما تقدمه OOP.',
        notes: ['<code>Entry</code> مثال على class متداخل (nested)، يُستخدم هنا لأنه تفصيلة داخلية لا يحتاجها الخارج.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'دالة بمعاملات كثيرة: Ripple Effect عند الاستدعاء', code: String.raw`#include <iostream>
#include <string>
using namespace std;

void createUser(const string& name, const string& email,
                bool isAdmin, bool isActive, bool sendMail) {
    cout << name << " admin=" << isAdmin
         << " active=" << isActive << " mail=" << sendMail << endl;
}

int main() {
    cout << boolalpha;
    createUser("Sara", "s@x.com", true, false, true);    // المقصود
    createUser("Sara", "s@x.com", false, true, true);    // خطأ: بدّلنا أول قيمتين سهوًا
}`,
        output: 'Sara admin=true active=false mail=true\nSara admin=false active=true mail=true',
        steps: ['الدالة تأخذ ثلاث قيم <code>bool</code> متتالية لا يفرّق بينها المترجم.', 'تبديل ترتيبين <code>true</code> و<code>false</code> يُترجَم ويعمل دون أي اعتراض.', 'النتيجة الثانية تمنح مستخدمًا فعّالًا بلا صلاحيات بدل مدير غير مفعّل.', 'كل إضافة معامل جديدة (مثل <code>isVerified</code>) تغيّر توقيع الدالة، فتتكسر كل أماكن استدعائها.'],
        why: 'عندما تكون البيانات متفرقة بين معاملات، يتحمل كل مستدعٍ مسؤولية ترتيبها الصحيح. في OOP نجمع هذه المعلومات في كائن بحقول مسماة (مثل <code>User</code>).',
        notes: ['من الحلول الإجرائية الأقل سوءًا تجميع المعاملات في <code>struct</code> ثم تمريره.', 'سنتعلم لاحقًا كيف يضمن الـ constructor والـ validation صحة الكائن عند إنشائه.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'القيد الإجرائي وكيف تعالجه OOP', head: ['القيد', 'مثال إجرائي', 'ما تقدمه OOP', 'ملاحظة'], rows: [
        ['<span class="en">Global State</span>', '<code>double balance;</code> عام', 'بيانات <code>private</code> داخل الـ class', 'تحتاج أن تلتزم فعلًا بجعلها private'],
        ['فصل البيانات عن الدوال', '<code>names[]</code> + <code>removeStudent()</code>', 'كائن يجمع البيانات ودوالها', 'التصميم الجيد للـ class مسؤوليتك'],
        ['<span class="en">Ripple Effect</span>', 'تغيير في struct يمس كل الدوال', 'التعديل داخل الـ class فقط', 'ما دامت الواجهة العامة ثابتة'],
        ['ضعف النمذجة', 'قوائم خطوات ومتغيرات', 'classes تطابق كيانات المشكلة', 'اختيار الكيانات الصحيحة مهارة'],
        ['إعادة الاستخدام', 'نسخ دوال وتعديلها', 'وراثة و composition', 'الإفراط في الوراثة مشكلة جديدة']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'bank', t: 'نظام بنكي قديم', h: 'مئات الدوال تغيّر الرصيد مباشرة؛ إضافة قاعدة جديدة (تجميد، حد يومي) تستلزم مراجعتها جميعًا وأي نسيان ثغرة.' },
        { ic: 'school', t: 'سجلات الطلاب', h: 'مصفوفات متوازية للأسماء والدرجات والغياب، وحذف طالب يستلزم تحديث كلها بدقة.' },
        { ic: 'cart', t: 'متجر إلكتروني', h: 'دوال دفع بمعاملات كثيرة؛ إضافة طريقة دفع جديدة تغيّر توقيعات تتكرر في عشرات الأماكن.' },
        { ic: 'building', t: 'فريق كبير', h: 'متغيرات عامة يعدلها عدة مبرمجين دون تنسيق، فتظهر أخطاء لا يعرف أحد مصدرها.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`int total = 0;            // متغير عام

void add(int x)  { total += x; }
void reset()     { total = 0; }

int sum(int a, int b) {
    reset();               // يمسح كل ما جمعه الآخرون
    add(a);
    add(b);
    return total;
}`, why: 'الدالة <code>sum</code> تعتمد على متغير عام مشترك، فتؤثر في أي كود آخر يستخدم <code>total</code>. تبدو كدالة مستقلة لكنها ليست كذلك.', right: String.raw`int sum(int a, int b) {
    return a + b;          // لا حالة مشتركة، نتيجة تعتمد على المدخلات فقط
}

class Accumulator {
    int total = 0;         // حالة محصورة داخل كائن
public:
    void add(int x) { total += x; }
    int  get() const { return total; }
};`, avoid: 'اجعل الدالة تعتمد على معاملاتها فقط. وإن احتجت حالة ممتدة فاحصرها داخل كائن.' },
      { t: 'fix', wrong: String.raw`string names[100];
double grades[100];
int    ids[100];
int    n = 0;

void addStudent(string name, double g, int id) {
    names[n] = name;
    grades[n] = g;
    n++;                   // نسينا ids[n] = id
}`, why: 'ثلاث مصفوفات متوازية تتطلب تحديث الثلاثة في كل عملية. نسيان <code>ids</code> يترك قيمة افتراضية خاطئة بلا أي تحذير.', right: String.raw`struct Student {
    string name;
    double grade;
    int    id;
};

vector<Student> students;

void addStudent(string name, double g, int id) {
    students.push_back({name, g, id});    // كل شيء في خطوة واحدة
}`, avoid: 'اجمع البيانات المرتبطة في وحدة واحدة (struct أو class) بدل ربطها بالفهرس.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'تجنب المتغيرات العامة القابلة للتعديل؛ مرّر البيانات كمعاملات أو احصرها داخل كائن.',
        'لا تمثّل كيانًا واحدًا بعدة مصفوفات متوازية؛ استخدم <code>struct</code> أو <code>class</code>.',
        'اجعل الدالة تعتمد على مدخلاتها وتُرجع نتيجتها قدر الإمكان.',
        'لا تُكثر المعاملات المنطقية المتتالية <code>bool</code>؛ جمّعها في كائن أو استخدم <code>enum</code>.',
        'إن لاحظت أن تغييرًا واحدًا يستلزم تعديل أماكن كثيرة، فهذه إشارة إلى أن البيانات والدوال تحتاج تجميعًا.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'أهم قيود الأسلوب الإجرائي: الحالة العامة، فصل البيانات عن الدوال، الأثر المتتابع، ضعف النمذجة، وصعوبة إعادة الاستخدام.',
        'الحالة العامة تُنتج تبعيات خفية وأخطاء يصعب تتبعها.',
        'المصفوفات المتوازية تعتمد على التزام المبرمج بالاتساق، فتفشل بصمت عند أي نسيان.',
        'الـ class يحصر البيانات ويفرض القواعد في مكان واحد فيقلل الأثر المتتابع.',
        'OOP لا تحل كل شيء؛ التصميم الجيد يبقى مسؤوليتك.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'analysis', level: 'مبتدئ', q: 'حدّد كل مشكلة في هذا الكود (من منظور الأسلوب الإجرائي):',
      code: String.raw`int stock = 50;

void sell(int q)   { stock -= q; }
void refill(int q) { stock += q; }
int  getStock()    { return stock; }`,
      hint: 'هل هناك قواعد تمنع أن يصبح المخزون سالبًا؟ ومن يستطيع تعديل <code>stock</code>؟',
      solution: { h: 'المشكلات: (1) <code>stock</code> عام فأي دالة أخرى تستطيع تعديله مباشرة. (2) لا قاعدة تمنع المخزون السالب عند <code>sell(100)</code>. (3) الحماية موزعة، فكل دالة جديدة يجب أن تتذكر القواعد. الحل: class يحصر <code>stock</code> ويتحقق داخل <code>sell</code>.' } },
    { type: 'practical', level: 'متوسط', q: 'حوّل المصفوفتين المتوازيتين <code>string titles[]</code> و<code>int pages[]</code> إلى <code>struct Book</code> مع <code>vector</code>، واكتب دالة <code>addBook</code> ودالة تطبع كل الكتب.',
      hint: 'استخدم <code>vector&lt;Book&gt;</code> و<code>push_back</code>.',
      solution: { h: 'بعد التحويل لا يمكن أن يختل الربط بين العنوان وعدد الصفحات.', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Book { string title; int pages; };

vector<Book> library;

void addBook(const string& t, int p) { library.push_back({t, p}); }

void printAll() {
    for (const auto& b : library)
        cout << b.title << " (" << b.pages << ")" << endl;
}

int main() {
    addBook("OOP Basics", 200);
    addBook("Advanced C++", 450);
    printAll();
}` } },
    { type: 'thinking', level: 'متقدم', q: 'أنت مسؤول عن نظام فيه رصيد عام (<code>double balance</code>) و40 دالة تعدّله. طُلب منك إضافة «حد سحب يومي». اشرح خطتك لإضافته بأقل مخاطرة، ثم قارنها بالحل لو كان الرصيد داخل class.',
      hint: 'فكّر: كم مكانًا ستعدّله؟ وكيف تضمن ألا تنسى مكانًا؟',
      solution: { h: 'في الأسلوب الإجرائي يجب مراجعة الدوال الأربعين وإضافة الفحص في كل دالة تنقص الرصيد، وكل نسيان ثغرة، فيحتاج الأمر مراجعة شاملة واختبارات كثيرة. الحل الأمثل مرحليًا: إنشاء دالة واحدة <code>withdraw</code> وتحويل كل الأماكن لتستخدمها (بداية encapsulation). لو كان الرصيد داخل class private فلا توجد إلا دوال الـ class للوصول إليه، فنضيف القاعدة في دالة السحب مرة واحدة فقط.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'أي مما يلي مثال على <span class="en">Global State</span>؟', options: ['متغير محلي داخل <code>main</code>', 'متغير معرّف خارج كل الدوال ويمكن لأي دالة تعديله', 'ثابت <code>const</code> لا يتغير', 'معامل يُمرَّر بالقيمة'], answer: 1,
      explain: 'الحالة العامة هي البيانات المتاحة للتعديل من أي مكان في البرنامج، وهذا ما يجعل تتبع التغييرات صعبًا.',
      wrong: { 0: 'المتغير المحلي مقصور على نطاق الدالة.', 2: 'الثابت لا يتغير فلا يسبب مشكلة الحالة المتغيرة.', 3: 'المعامل بالقيمة نسخة محلية.' } },
    { type: 'mcq', q: 'ما أبرز خطر <span class="en">Parallel Arrays</span> (مصفوفات متوازية) لتمثيل كيان واحد؟', options: ['بطء شديد دائمًا', 'الاتساق يعتمد على التزام المبرمج بتحديثها معًا، ونسيان واحد يفسد الارتباط بصمت', 'لا يمكن طباعتها', 'تستهلك ذاكرة أقل مما يجب'], answer: 1,
      explain: 'الربط يتم بالفهرس فقط، فلا شيء يفرض أن تتحدث كل المصفوفات معًا.',
      wrong: { 0: 'ليست مشكلة أداء بالضرورة.', 2: 'يمكن طباعتها بسهولة.', 3: 'ليست مشكلة ذاكرة.' } },
    { type: 'tf', q: 'مجرد استخدام <code>class</code> في C++ يمنع تلقائيًا كل المشكلات المذكورة في هذا الدرس.', answer: false,
      explain: 'لو جعلت كل الأعضاء <code>public</code> أو صممت classes خاطئة فستعود نفس المشكلات. المهم هو الحماية والتصميم.' },
    { type: 'tf', q: 'نسيان تحديث مصفوفة متوازية لا يسبب خطأ ترجمة، وقد يظهر كنتائج خاطئة بصمت.', answer: true,
      explain: 'المترجم لا يعرف أن المصفوفات مرتبطة منطقيًا، لذا لا يعترض.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`#include <iostream>
using namespace std;

int total = 0;
void add(int x) { total += x; }
void reset()    { total = 0; }
int sum(int a, int b) { reset(); add(a); add(b); return total; }

int main() {
    add(10);
    cout << sum(1, 2) << " " << total;
}`, options: ['3 3', '13 13', '3 13', '13 3'], answer: 0,
      explain: 'استدعاء <code>sum</code> يستدعي <code>reset()</code> فيمسح الـ 10، ثم يجمع 1 و2 فتصبح <code>total</code> = 3، وتُطبع 3 مرتين. الدالة أتلفت حالة لم تكن تعنيها.',
      wrong: { 1: 'هذا يحدث لو لم تمسح reset() القيمة السابقة.', 2: 'total أصبحت 3 وليست 13 بعد الاستدعاء.', 3: 'sum تُرجع 3 لا 13.' } },
    { type: 'error', q: 'ما سبب النتيجة الخاطئة في هذا الكود (يحذف Ali فيظهر Sara بدرجة 70)؟', code: String.raw`string names[3]  = {"Ali", "Sara", "Omar"};
double grades[3] = {70, 90, 80};
int n = 3;

void removeStudent(int i) {
    for (int k = i; k < n - 1; ++k)
        names[k] = names[k + 1];
    n--;
}`, options: ['حلقة for خاطئة نحويًا', 'لم تُزَح مصفوفة grades مع names فاختل الارتباط بين الاسم والدرجة', 'يجب أن يكون n من نوع double', 'المصفوفات لا تُعدَّل داخل الدوال'], answer: 1,
      explain: 'أُزيحت الأسماء فقط، فصار الفهرس 0 يشير إلى Sara مع درجة Ali.',
      wrong: { 0: 'الحلقة سليمة نحويًا.', 2: 'n عدد صحيح مناسب.', 3: 'يمكن تعديل المصفوفات العامة داخل الدوال.' } },
    { type: 'complete', q: 'أكمل لحصر الرصيد داخل نوع يحميه من التعديل الخارجي:', code: String.raw`____ Account {
    double balance = 0;     // private افتراضيًا
public:
    double get() const { return balance; }
};`, accepted: ['class'], explain: 'الكلمة <code>class</code> تجعل الأعضاء <code>private</code> افتراضيًا، بعكس <code>struct</code> التي تجعلها public.' },
    { type: 'analysis', q: 'أُضيف حقل <code>isFrozen</code> لنظام فيه 30 دالة تعدّل الرصيد مباشرة. ما أنسب وصف للوضع؟', options: ['لا تأثير لأن المترجم سيعدّل الدوال', 'يجب مراجعة كل دالة تعدّل الرصيد، وأي نسيان ثغرة (Ripple Effect)', 'يكفي تعديل دالة واحدة تلقائيًا', 'الأمر يعتمد على اسم الحقل'], answer: 1,
      explain: 'القاعدة الجديدة لا تُفرض إلا إن تذكّر كل مبرمج تطبيقها في كل دالة، وهذا هو الأثر المتتابع.',
      wrong: { 0: 'المترجم لا يعرف قواعد العمل.', 2: 'لا شيء يحدث تلقائيًا.', 3: 'الاسم لا علاقة له.' } },
    { type: 'thinking', q: 'أي تغيير في التصميم يعالج مشكلة <code>createUser(name, email, isAdmin, isActive, sendMail)</code> التي يسهل فيها تبديل قيم bool بالخطأ؟', options: ['إضافة معامل bool سادس', 'تجميع البيانات في كائن <code>User</code> بحقول مسماة وإنشائه عبر constructor واضح', 'جعل كل المعاملات <code>int</code>', 'جعل الدالة global'], answer: 1,
      explain: 'الكائن بحقوله المسماة يزيل الاعتماد على ترتيب المعاملات ويحمل قواعد التحقق في مكان واحد.',
      wrong: { 0: 'يزيد المشكلة.', 2: 'لا يحل مشكلة الترتيب.', 3: 'لا علاقة له.' } }
  ]
};
