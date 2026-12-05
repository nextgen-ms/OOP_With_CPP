/* Module 05 — Lesson 03: Class-Level vs Object-Level Members */
window.LESSONS['m5-l3'] = {
  ar: 'مستوى الصنف مقابل مستوى الكائن (Class-Level vs Object-Level Members)',
  meta: { min: 40, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'أصبح عندنا الآن نوعان من الأعضاء: <strong>عادية</strong> (لكل كائن) و<strong>ساكنة</strong> (للصنف). التحدي العملي ليس في النحو، بل في القرار: عند إضافة عضو جديد، لأي نوع ينتمي؟ كثير من الأخطاء في التصميم تبدأ من وضع قيمة في المكان الخطأ.' },
      { t: 'p', h: 'هذا الدرس يضع المفهومين جنبًا إلى جنب بأمثلة تفصل بين مستوى الكائن ومستوى الصنف، ويعطيك أسئلة بسيطة تحسم القرار.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['التفريق بين أعضاء مستوى الكائن (<span class="en">object-level</span>) ومستوى الصنف (<span class="en">class-level</span>).', 'طرح الأسئلة الصحيحة لتحديد مستوى العضو.', 'معرفة أن الأعضاء الساكنة لا تدخل في <code>sizeof</code> الكائن.', 'كتابة دوال ساكنة تعمل على مجموعة كائنات تُمرَّر إليها.', 'استعمال جداول ثابتة على مستوى الصنف.', 'تجنب الخلط بين الحالة المشتركة وحالة الكائن.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'أسئلة القرار' },
      { t: 'ol', items: ['<strong>هل تختلف القيمة من كائن لآخر؟</strong> نعم: مستوى الكائن.', '<strong>هل يمكن أن تُسأل دون وجود كائن؟</strong> نعم: مستوى الصنف.', '<strong>هل لو غيّرت القيمة أريد أن يتغير سلوك الجميع؟</strong> نعم: مستوى الصنف.', '<strong>هل هي ثابت لا يتغير أبدًا؟</strong> ساكن ثابت (<code>static constexpr</code>).'] },
      { t: 'table', cap: 'أمثلة على قرارات', head: ['القيمة', 'المستوى', 'لماذا'], rows: [
        ['راتب موظف', 'كائن', 'تختلف بين الموظفين'],
        ['اسم الشركة', 'صنف', 'واحد للجميع'],
        ['عدد الموظفين', 'صنف', 'لا تخص موظفًا بعينه'],
        ['رقم الموظف', 'كائن (من مولّد ساكن)', 'فريد لكل كائن'],
        ['الحد الأدنى للراتب', 'صنف (<code>constexpr</code>)', 'قاعدة ثابتة للجميع']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'العضو الذي تتغير قيمته من كائن لآخر عادي. العضو الذي هو نفسه للجميع ساكن.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'الساكن لا يدخل في حجم الكائن' },
      { t: 'code', level: 'BASIC', title: 'sizeof لا يتأثر بالساكن', code: String.raw`#include <iostream>
using namespace std;

class Plain  { int a_; int b_; };
class WithStatic {
    int a_; int b_;
    inline static int count_ = 0;
    inline static double rate_ = 1.5;
};

int main() {
    cout << sizeof(Plain) << " " << sizeof(WithStatic) << " " << boolalpha
         << (sizeof(Plain) == sizeof(WithStatic)) << endl;
}`,
        output: '8 8 true',
        steps: ['<code>Plain</code> فيه عضوان من نوع <code>int</code> (8 بايت على الأنظمة الشائعة).', '<code>WithStatic</code> فيه العضوان نفسهما إضافة إلى ساكنين.', 'الحجمان متساويان لأن الساكن مخزّن مرة واحدة خارج الكائنات.'],
        why: 'لو كان لكل كائن نسخة من <code>rate_</code> لارتفع الحجم، وهنا لا يرتفع.',
        notes: ['القيمة الدقيقة لـ <code>sizeof</code> تعتمد على النظام؛ المقارنة بين الصنفين هي المقصودة.'] },
      { t: 'h3', h: 'الحالتان معًا في صنف واحد' },
      { t: 'code', level: 'INTERMEDIATE', title: 'موظف: كائن وصنف', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Employee {
    inline static int count_ = 0;                       // class-level: how many exist
    static constexpr double kMinSalary = 3000;           // class-level: shared rule
    int id_;                                             // object-level
    string name_;
    double salary_;
public:
    Employee(string name, double salary)
        : id_(++count_), name_(std::move(name)), salary_(salary < kMinSalary ? kMinSalary : salary) {}

    int id() const { return id_; }
    void print() const { cout << "#" << id_ << " " << name_ << " " << salary_ << endl; }
    static int count() { return count_; }
};

int main() {
    Employee a("Ali", 5000), b("Mona", 2000), c("Sami", 8000);
    a.print(); b.print(); c.print();
    cout << "total: " << Employee::count() << endl;
}`,
        output: '#1 Ali 5000\n#2 Mona 3000\n#3 Sami 8000\ntotal: 3',
        steps: ['<code>id_</code> و<code>name_</code> و<code>salary_</code> لكل موظف قيمته.', '<code>count_</code> و<code>kMinSalary</code> مشتركان: عدد الموظفين وقاعدة الحد الأدنى.', 'راتب Mona (2000) صُحح إلى 3000 بقاعدة الحد الأدنى المشتركة.', 'العدد النهائي 3.'],
        why: 'الأعضاء الثلاثة الأولى تصف الكائن، والآخران يصفان الصنف.' },
      { t: 'h3', h: 'دالة ساكنة تعمل على مجموعة كائنات' },
      { t: 'p', h: 'ما يخص «مجموعة الكائنات» وليس كائنًا واحدًا مكانه الصنف: دالة ساكنة تأخذ المجموعة معاملًا:' },
      { t: 'code', level: 'ADVANCED', title: 'الإحصاءات على مستوى الصنف', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Player {
    string name_;
    int points_;
public:
    Player(string n, int p) : name_(std::move(n)), points_(p < 0 ? 0 : p) {}
    int points() const { return points_; }
    const string& name() const { return name_; }

    static int total(const vector<Player>& ps) {
        int t = 0;
        for (const Player& p : ps) t += p.points_;
        return t;
    }
    static const Player* best(const vector<Player>& ps) {
        const Player* b = nullptr;
        for (const Player& p : ps) if (!b || p.points_ > b->points_) b = &p;
        return b;
    }
};

int main() {
    vector<Player> team{{"Sara", 12}, {"Omar", 30}, {"Lina", 21}};
    cout << Player::total(team) << " " << Player::best(team)->name() << endl;
}`,
        output: '63 Omar',
        steps: ['<code>total</code> و<code>best</code> ساكنتان لأنهما تعملان على قائمة لا على لاعب واحد.', 'تصلان إلى <code>points_</code> الخاص لأنهما عضوان في الصنف.', 'المجموع 63 وأفضل لاعب Omar.'],
        why: 'الدالة الساكنة لا ترى كائنًا ضمنيًا، لكنها تتعامل مع أي كائنات تُمرَّر إليها.' },
      { t: 'h3', h: 'جدول ثابت على مستوى الصنف' },
      { t: 'code', level: 'ADVANCED', title: 'بيانات مرجعية لا تتغير', code: String.raw`#include <iostream>
using namespace std;

class Weekday {
    static constexpr const char* kNames[7] = {"Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"};
    int d_;
public:
    explicit Weekday(int d) : d_(((d % 7) + 7) % 7) {}
    const char* name() const { return kNames[d_]; }
    Weekday next() const { return Weekday(d_ + 1); }
};

int main() {
    Weekday w(5);
    cout << w.name() << " " << w.next().name() << " " << w.next().next().name() << " " << Weekday(-1).name() << endl;
}`,
        output: 'Thu Fri Sat Fri',
        steps: ['<code>kNames</code> جدول واحد مشترك لكل الكائنات.', 'الكائن يخزن رقم اليوم فقط (<code>d_</code>)، والاسم يُقرأ من الجدول.', 'الأيام: 5 هو Thu، ثم Fri، ثم Sat (الدوران)، و-1 تعني Fri.'],
        why: 'لو خزّن كل كائن النص لتضاعفت الذاكرة بلا فائدة.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm5a-static', title: 'مستوى الصنف ومستوى الكائن', cap: 'الصندوق العلوي مستوى الصنف (واحد)، والصناديق الثلاثة مستوى الكائن (لكل منها نسخته).' }
    ]},
    { id: 'examples', blocks: [
      { t: 'p', h: 'مثال تطبيقي: مدرسة بطلاب. اسم المدرسة وبادئة الرقم وعدد الطلاب على مستوى الصنف، والاسم والدرجة على مستوى الكائن:' },
      { t: 'code', level: 'REAL-WORLD', title: 'مدرسة وطلاب', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Student {
    inline static int enrolled_ = 0;
    static constexpr const char* kSchool = "Nile School";
    static constexpr int kFirstId = 2000;

    int id_;
    string name_;
    int grade_;
public:
    Student(string name, int grade) : id_(kFirstId + enrolled_++), name_(std::move(name)), grade_(grade) {}
    string card() const { return string(kSchool) + " #" + to_string(id_) + " " + name_ + " (grade " + to_string(grade_) + ")"; }
    static int enrolled() { return enrolled_; }
};

int main() {
    Student a("Hana", 5), b("Adam", 6);
    cout << a.card() << endl << b.card() << endl << Student::enrolled() << " enrolled" << endl;
}`,
        output: 'Nile School #2000 Hana (grade 5)\nNile School #2001 Adam (grade 6)\n2 enrolled',
        steps: ['اسم المدرسة ورقم البداية وعدد المسجلين ساكنة: واحدة للجميع.', 'الرقم والاسم والصف عادية.', 'كل طالب يأخذ رقمًا تلقائيًا يبدأ من 2000.'],
        why: 'القرار دائمًا: هل هذه القيمة تخص الطالب أم المدرسة؟' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'الصنف مقابل الكائن', head: ['', 'مستوى الكائن', 'مستوى الصنف'], rows: [
        ['الإعلان', 'عادي', '<code>static</code>'],
        ['النسخ', 'لكل كائن', 'واحدة'],
        ['يحتاج كائنًا', 'نعم', 'لا'],
        ['في <code>sizeof</code>', 'نعم', 'لا'],
        ['الدوال', 'تصل للاثنين', 'تصل للساكن (والخاص عبر كائن مُمرَّر)'],
        ['مثال', '<code>salary_</code>', '<code>count_</code>']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'school', t: 'مدرسة', h: 'اسم المدرسة ساكن، ودرجة الطالب عادية.' },
        { ic: 'cart', t: 'متجر', h: 'نسبة الضريبة ساكنة، وسعر المنتج عادي.' },
        { ic: 'cpu', t: 'ألعاب', h: 'عدد الأعداء النشطين ساكن، وصحة كل عدو عادية.' },
        { ic: 'bank', t: 'بنك', h: 'معدل الفائدة الأساسي ساكن، ورصيد كل حساب عادي.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Student {
    string schoolName_;     // ✗ نسخة في كل طالب
};`, why: 'تكرار قيمة مشتركة يهدر الذاكرة ويسمح بتناقضها بين الكائنات.', right: String.raw`class Student {
    static constexpr const char* kSchool = "Nile School";   // ✓`, avoid: 'القيمة المشتركة تُخزن مرة واحدة.' },
      { t: 'fix', wrong: String.raw`class Product {
    inline static double price_ = 10;   // ✗ سعر مشترك`, why: 'كل المنتجات ستشترك في سعر واحد وهو خطأ.', right: String.raw`class Product {
    double price_;                       // ✓ لكل منتج سعره`, avoid: 'ما يختلف بين الكائنات يجب أن يبقى عاديًا.' },
      { t: 'fix', wrong: String.raw`static int count_;       // ✗ مكتوب في كل ملف
// a.cpp: int A::count_ = 0;
// b.cpp: int A::count_ = 0;`, why: 'تعريف خارجي في ملفين يسبب «multiple definition».', right: String.raw`inline static int count_ = 0;   // ✓ تعريف واحد مضمون`, avoid: 'استعمل <code>inline static</code> أو عرّفه في ملف واحد.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['اسأل عن كل عضو جديد: هل تختلف قيمته بين الكائنات؟', 'القيم الثابتة المشتركة <code>static constexpr</code>.', 'الإحصاءات عن مجموعة كائنات دوال ساكنة تأخذ المجموعة.', 'جداول المراجع (أسماء، رموز) على مستوى الصنف.', 'لا تخزن في الكائن ما يمكن قراءته من الصنف.', 'اجعل الساكن المتغير خاصًا مع دوال ساكنة للوصول.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['لكل كائن أعضاؤه العادية، وللصنف أعضاؤه الساكنة.', 'الساكن لا يدخل في حجم الكائن.', 'القرار: هل تختلف القيمة بين الكائنات؟ نعم عادي، لا ساكن.', 'الدوال الساكنة تعمل على مجموعة الكائنات أو على حالة الصنف.', 'الجداول والثوابت المشتركة تخزن مرة واحدة على مستوى الصنف.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'بقيت نقطة تقنية مهمة: متى تُهيَّأ الأعضاء الساكنة وبأي ترتيب؟ في الدرس القادم، <span class="en">Static Initialization</span>، نتناول التهيئة الساكنة ومشكلة ترتيب التهيئة بين الملفات.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'أي الأعضاء التالية ساكن في صنف <code>Car</code>: عدد العجلات القياسي (4)، لون السيارة، عدد السيارات المنتجة؟ اكتب الصنف واطبع عدد المنتجة بعد صنع سيارتين.',
      hint: 'لون السيارة يختلف بين السيارات.',
      solution: { h: 'الساكن: عدد العجلات القياسي (<code>static constexpr</code>) وعدد المنتجة. الناتج <code>4 2</code>.', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Car {
    inline static int made_ = 0;
    string color_;
public:
    static constexpr int kWheels = 4;
    explicit Car(string c) : color_(std::move(c)) { ++made_; }
    static int made() { return made_; }
};

int main() {
    Car a("red"), b("blue");
    cout << Car::kWheels << " " << Car::made() << endl;
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'أضف إلى <code>Player</code> دالة ساكنة <code>average(const vector&lt;Player&gt;&amp;)</code> تعيد متوسط النقاط. استعملها مع 10 و20 و30.',
      hint: 'اقسم المجموع على العدد.',
      solution: { h: 'الناتج <code>20</code>.', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

class Player {
    int pts_;
public:
    explicit Player(int p) : pts_(p) {}
    static double average(const vector<Player>& ps) {
        if (ps.empty()) return 0;
        int t = 0;
        for (const Player& p : ps) t += p.pts_;
        return static_cast<double>(t) / ps.size();
    }
};

int main() {
    vector<Player> v{Player(10), Player(20), Player(30)};
    cout << Player::average(v) << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'اشرح لماذا يُعد تخزين اسم الشهر نصًا في كل كائن <code>Date</code> مضيعة، وكيف يحل الجدول الساكن المشكلة؟ احسب كم كائنًا يضاعف الذاكرة.',
      hint: 'قارن بين تخزين رقم صغير وتخزين نص.',
      solution: { h: 'كل كائن سيحمل نسخة من النص (عدة بايتات). الجدول الساكن يخزّنه مرة واحدة والكائن يحمل رقم الشهر (بايت أو اثنين) فيقل استهلاك الذاكرة بنسبة كبيرة كلما زاد عدد الكائنات.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'أي قيمة يجب أن تكون على مستوى الصنف؟',
      options: ['اسم الموظف', 'عدد الموظفين الكلي', 'راتب الموظف', 'رقم هاتفه'], answer: 1,
      explain: 'لا تخص موظفًا بعينه.',
      wrong: { 0: 'تخص الكائن.', 2: 'تخص الكائن.', 3: 'تخص الكائن.' } },
    { type: 'mcq', q: 'هل يدخل العضو الساكن في <code>sizeof</code> الكائن؟',
      options: ['نعم دائمًا', 'لا', 'أحيانًا', 'فقط في الأعضاء العامة'], answer: 1,
      explain: 'يُخزن مرة واحدة خارج الكائنات.',
      wrong: { 0: 'لا.', 2: 'لا.', 3: 'لا.' } },
    { type: 'tf', q: 'كل ما يتكرر قيمته في كل الكائنات يجب أن يكون ساكنًا.', answer: true,
      explain: 'تكراره يهدر الذاكرة ويسمح بالتناقض.' },
    { type: 'tf', q: 'السعر الذي يختلف بين المنتجات يمكن أن يكون ساكنًا.', answer: false,
      explain: 'يجب أن يبقى عاديًا.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
class A {
    inline static int n = 10;
    int id_;
public:
    A() : id_(n) { n += 5; }
    int id() const { return id_; }
};
int main() {
    A x, y, z;
    cout << x.id() << " " << y.id() << " " << z.id() << endl;
}`,
      options: ['10 15 20', '10 10 10', '15 20 25', '10 20 30'], answer: 0,
      explain: 'كل كائن يأخذ القيمة الحالية ثم تزيد بـ 5: 10 ثم 15 ثم 20.',
      wrong: { 1: 'n تتغير.', 2: 'يأخذ قبل الزيادة.', 3: 'الزيادة 5 لا 10.' } },
    { type: 'error', q: 'ما الخطأ في تخزين اسم المدرسة هكذا؟', code: String.raw`class Student {
    string school_ = "Nile School";
    string name_;
};`,
      options: ['لا يُترجم', 'يُخزَّن نص المدرسة في كل كائن بلا حاجة', 'لأن string خاص', 'لأن الصنف'], answer: 1,
      explain: 'قيمة مشتركة يجب أن تكون ساكنة.',
      wrong: { 0: 'يُترجم.', 2: 'ليس الخطأ.', 3: 'ليس الخطأ.' } },
    { type: 'complete', q: 'أكمل الكلمات لتعريف ثابت مشترك وقت الترجمة.', code: 'class A {\n    static ________ int kMax = 10;\n};', accepted: ['constexpr'],
      explain: '<code>static constexpr</code> للثوابت المشتركة.' },
    { type: 'analysis', q: 'لماذا تكون <code>total(const vector&lt;Player&gt;&amp;)</code> ساكنة؟',
      options: ['لأنها تعمل على مجموعة لاعبين لا على لاعب واحد', 'لأنها سريعة', 'لأنها خاصة', 'لأنها const'], answer: 0,
      explain: 'لا ترتبط بكائن واحد.',
      wrong: { 1: 'ليس السبب.', 2: 'ليس السبب.', 3: 'ليس السبب.' } },
    { type: 'thinking', q: 'ما فائدة الجدول الساكن <code>kNames</code> في <code>Weekday</code>؟',
      options: ['يخزن النصوص مرة واحدة بدل نسخة في كل كائن', 'يمنع إنشاء الكائنات', 'يجعل الدالة خاصة', 'يغيّر الحجم'], answer: 0,
      explain: 'يوفر الذاكرة ويضمن الاتساق.',
      wrong: { 1: 'لا.', 2: 'لا.', 3: 'لا.' } }
  ]
};
