/* Module 05 — Lesson 08: Association */
window.LESSONS['m5-l8'] = {
  ar: 'الارتباط (Association)',
  meta: { min: 40, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'البرامج الحقيقية ليست أصنافًا معزولة؛ كائناتها <strong>تتعاون</strong>. الطالب يسجل في مقرر، والطبيب يعالج مريضًا، والسائق يقود سيارة. أوسع أشكال هذا التعاون يسمى <em>الارتباط</em> (<span class="en">Association</span>): كائن «يعرف» كائنًا آخر ويستعمله، دون أن يملكه أو يتحكم في عمره.' },
      { t: 'p', h: 'الدرس يشرح الارتباط وأنواعه (واحد لواحد، وواحد لكثير، وكثير لكثير) وكيف نمثله بمؤشرات ومراجع وحاويات.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['تعريف الارتباط (<span class="en">association</span>) بين كائنين.', 'تمثيل الارتباط بمؤشر أو مرجع أو معرّف.', 'التمييز بين ارتباط اتجاهي وثنائي الاتجاه.', 'فهم الكثرة (<span class="en">multiplicity</span>): 1:1 و1:N وN:M.', 'معرفة أن عمر الكائنين مستقل في الارتباط.', 'تجنب المؤشرات المعلقة (<span class="en">dangling</span>).'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'def', term: 'الارتباط (Association)', h: 'علاقة «يعرف» أو «يستعمل» بين كائنين مستقلين؛ لا ملكية فيها ولا يتحكم أحدهما في عمر الآخر.' },
      { t: 'table', cap: 'أنواع الكثرة', head: ['النوع', 'مثال', 'التمثيل المعتاد'], rows: [
        ['1 : 1', 'موظف ← بطاقة دخول', 'مؤشر أو مرجع'],
        ['1 : N', 'معلم ← عدة طلاب', '<code>vector&lt;Student*&gt;</code>'],
        ['N : M', 'طلاب ↔ مقررات', 'قوائم في الطرفين']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'في الارتباط: الكائنان يُنشآن ويُدمَّران <strong>بشكل مستقل</strong>. الحامل للمؤشر لا يحذف المشار إليه.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'ارتباط واحد لواحد بمؤشر' },
      { t: 'code', level: 'BASIC', title: 'سائق وسيارة', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Car {
    string plate_;
public:
    explicit Car(string p) : plate_(std::move(p)) {}
    const string& plate() const { return plate_; }
};

class Driver {
    string name_;
    const Car* car_ = nullptr;      // association: knows, does not own
public:
    explicit Driver(string n) : name_(std::move(n)) {}
    void assign(const Car* c) { car_ = c; }
    void describe() const {
        cout << name_ << " drives " << (car_ ? car_->plate() : string("nothing")) << endl;
    }
};

int main() {
    Car car("ABC-123");
    Driver d("Hany");
    d.describe();
    d.assign(&car);
    d.describe();
}`,
        output: 'Hany drives nothing\nHany drives ABC-123',
        steps: ['<code>Driver</code> يحتفظ بمؤشر إلى <code>Car</code> ولا يحذفه.', 'المؤشر قد يكون <code>nullptr</code> أي لا ارتباط حاليًا.', 'الناتج: <code>Hany drives nothing</code> ثم <code>Hany drives ABC-123</code>.'],
        why: 'نستعمل <code>const Car*</code> لأن السائق لا يعدّل السيارة هنا.' },
      { t: 'h3', h: 'واحد لكثير' },
      { t: 'code', level: 'INTERMEDIATE', title: 'معلم وطلابه', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Student {
    string name_;
public:
    explicit Student(string n) : name_(std::move(n)) {}
    const string& name() const { return name_; }
};

class Teacher {
    string name_;
    vector<const Student*> students_;
public:
    explicit Teacher(string n) : name_(std::move(n)) {}
    void add(const Student& s) { students_.push_back(&s); }
    void list() const {
        cout << name_ << ":";
        for (const Student* s : students_) cout << " " << s->name();
        cout << " (" << students_.size() << ")" << endl;
    }
};

int main() {
    Student a("Sara"), b("Omar"), c("Lina");
    Teacher t("Dr. Nabil");
    t.add(a); t.add(b); t.add(c);
    t.list();
}`,
        output: 'Dr. Nabil: Sara Omar Lina (3)',
        steps: ['<code>Teacher</code> يخزن مؤشرات؛ الطلاب موجودون خارجه.', 'حذف المعلم لا يحذف الطلاب.', 'الناتج: <code>Dr. Nabil: Sara Omar Lina (3)</code>.'],
        why: 'الشرط: الطلاب يجب أن يعيشوا أطول من استعمال المعلم لهم.' },
      { t: 'h3', h: 'كثير لكثير: الطرفان يعرفان بعضهما' },
      { t: 'code', level: 'ADVANCED', title: 'طلاب ومقررات', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Course;

class Student {
    string name_;
    vector<Course*> courses_;
public:
    explicit Student(string n) : name_(std::move(n)) {}
    const string& name() const { return name_; }
    const vector<Course*>& courses() const { return courses_; }
    void addCourse(Course* c) { courses_.push_back(c); }
};

class Course {
    string title_;
    vector<Student*> students_;
public:
    explicit Course(string t) : title_(std::move(t)) {}
    const string& title() const { return title_; }
    size_t size() const { return students_.size(); }
    void enroll(Student& s) {              // keeps both sides consistent
        students_.push_back(&s);
        s.addCourse(this);
    }
};

int main() {
    Student a("Sara"), b("Omar");
    Course c1("C++"), c2("Algorithms");
    c1.enroll(a); c1.enroll(b); c2.enroll(a);
    cout << c1.title() << ":" << c1.size() << " " << c2.title() << ":" << c2.size()
         << " " << a.name() << ":" << a.courses().size() << endl;
}`,
        output: 'C++:2 Algorithms:1 Sara:2',
        steps: ['الارتباط ثنائي الاتجاه: كل طرف يعرف الآخر.', '<code>enroll</code> تحدّث الطرفين معًا للحفاظ على الاتساق.', 'الناتج: <code>C++:2 Algorithms:1 Sara:2</code>.'],
        why: 'أي ارتباط ثنائي يحتاج دالة واحدة تحدّث الطرفين، وإلا اختلت البيانات.' },
      { t: 'h3', h: 'خطر المؤشر المعلق' },
      { t: 'callout', k: 'warn', title: 'تنبيه', h: 'لو دُمّر الكائن المشار إليه بينما ما زال مؤشره محفوظًا، صار المؤشر معلقًا واستعماله سلوك غير معرّف. تأكد أن عمر المشار إليه أطول، أو استعمل معرّفًا (id) بدل المؤشر الخام.' },
      { t: 'code', level: 'ADVANCED', title: 'ارتباط بمعرّف', code: String.raw`#include <iostream>
#include <map>
#include <string>
using namespace std;

struct Customer { string name; };

class Order {
    int id_;
    int customerId_;                         // association by id, not by pointer
public:
    Order(int id, int cid) : id_(id), customerId_(cid) {}
    int customerId() const { return customerId_; }
    int id() const { return id_; }
};

int main() {
    map<int, Customer> customers{{1, {"Mona"}}, {2, {"Adel"}}};
    Order o(900, 2);
    auto it = customers.find(o.customerId());
    cout << o.id() << " -> " << (it != customers.end() ? it->second.name : "unknown") << endl;
}`,
        output: '900 -> Adel',
        steps: ['<code>Order</code> يحتفظ بمعرّف العميل فقط.', 'البحث يتم عند الحاجة، وإن اختفى العميل نحصل على «unknown» بأمان.', 'الناتج: <code>900 -&gt; Adel</code>.'],
        why: 'المعرّف يحل مشكلة العمر على حساب بحث إضافي.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm5a-relations', title: 'الارتباط بين الكائنات', cap: 'الارتباط أضعف علاقة: كائنان مستقلان يعرف أحدهما الآخر.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'طبيب ومرضى', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Patient {
    string name_;
public:
    explicit Patient(string n) : name_(std::move(n)) {}
    const string& name() const { return name_; }
};

class Doctor {
    string name_;
    vector<const Patient*> patients_;
public:
    explicit Doctor(string n) : name_(std::move(n)) {}
    void treat(const Patient& p) { patients_.push_back(&p); }
    void report() const {
        cout << "Dr. " << name_ << " treats " << patients_.size() << ": ";
        for (size_t i = 0; i < patients_.size(); ++i) cout << (i ? ", " : "") << patients_[i]->name();
        cout << endl;
    }
};

int main() {
    Patient p1("Hoda"), p2("Karim");
    Doctor d("Salma");
    d.treat(p1); d.treat(p2);
    d.report();
}`,
        output: 'Dr. Salma treats 2: Hoda, Karim',
        steps: ['المرضى والطبيب مستقلون في وجودهم.', 'الطبيب يعرف مرضاه فقط.'],
        why: 'ما يجعلها ارتباطًا: لا أحد يملك الآخر.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'طرق تمثيل الارتباط', head: ['الطريقة', 'مزايا', 'عيوب'], rows: [
        ['مؤشر خام', 'بسيط، يقبل null', 'قد يعلق'],
        ['مرجع', 'لا يكون null', 'لا يُعاد ربطه'],
        ['معرّف (id)', 'آمن من التعليق', 'يتطلب بحثًا'],
        ['<code>weak_ptr</code>', 'يكتشف الانتهاء', 'يتطلب shared_ptr عند المالك']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'school', t: 'مدرسة', h: 'معلم ← طلاب.' },
        { ic: 'hospital', t: 'مستشفى', h: 'طبيب ← مرضى.' },
        { ic: 'shop', t: 'متجر', h: 'طلب ← عميل.' },
        { ic: 'uni', t: 'جامعة', h: 'طلاب ↔ مقررات.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`~Teacher() { for (auto* s : students_) delete s; }   // ✗`, why: 'المعلم لا يملك الطلاب في الارتباط.', right: String.raw`~Teacher() = default;   // ✓`, avoid: 'لا تحذف ما لا تملكه.' },
      { t: 'fix', wrong: String.raw`void enroll(Student& s) { students_.push_back(&s); }   // ✗ الطرف الآخر لا يعلم`, why: 'البيانات تصبح غير متسقة.', right: String.raw`void enroll(Student& s) { students_.push_back(&s); s.addCourse(this); }   // ✓`, avoid: 'حدّث الطرفين معًا.' },
      { t: 'fix', wrong: String.raw`Car* make() { Car c("X"); return &c; }   // ✗ يعيد عنوان محلي`, why: 'المؤشر سيعلق فور خروج الدالة.', right: String.raw`Car c("X");   // ✓ عمر أطول من الحامل`, avoid: 'تأكد من عمر المشار إليه.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['سمّ العلاقة: من يعرف من؟ وبأي كثرة؟', 'استعمل <code>const</code> للمؤشر إن لم تُرد التعديل.', 'لا تحذف ما لا تملكه.', 'حدّث طرفي الارتباط الثنائي في دالة واحدة.', 'فكّر في العمر: من يعيش أطول؟', 'اعتمد معرّفًا عند عدم ضمان العمر.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الارتباط: كائن يعرف كائنًا آخر دون ملكية.', 'الكثرة: 1:1 أو 1:N أو N:M.', 'يُمثل بمؤشر أو مرجع أو معرّف.', 'العمران مستقلان.', 'الحذر من المؤشرات المعلقة.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'هناك ارتباط أقوى قليلًا: «كل» و«جزء» دون ملكية حصرية. الدرس القادم: <span class="en">Aggregation</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>Author</code> و<code>Book</code> حيث الكتاب يشير إلى مؤلفه عبر <code>const Author*</code> واطبع <code>Naguib wrote Palace Walk</code>.',
      hint: 'المؤشر لا يمتلك.',
      solution: { h: 'الناتج <code>Naguib wrote Palace Walk</code>.', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Author {
    string name_;
public:
    explicit Author(string n) : name_(std::move(n)) {}
    const string& name() const { return name_; }
};

class Book {
    string title_;
    const Author* author_;
public:
    Book(string t, const Author& a) : title_(std::move(t)), author_(&a) {}
    void print() const { cout << author_->name() << " wrote " << title_ << endl; }
};

int main() {
    Author a("Naguib");
    Book b("Palace Walk", a);
    b.print();
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'اكتب <code>Team</code> تخزن مؤشرات إلى لاعبين واطبع عددهم بعد إضافة ثلاثة.',
      hint: '<code>vector&lt;const Player*&gt;</code>.',
      solution: { h: 'الناتج <code>3</code>.', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

struct Player { int n; };

class Team {
    vector<const Player*> ps_;
public:
    void add(const Player& p) { ps_.push_back(&p); }
    size_t size() const { return ps_.size(); }
};

int main() {
    Player a{1}, b{2}, c{3};
    Team t;
    t.add(a); t.add(b); t.add(c);
    cout << t.size() << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا يُفضَّل أحيانًا تخزين معرّف العميل في الطلب بدل مؤشر؟',
      hint: 'فكّر في عمر الكائنات.',
      solution: { h: 'لأن المعرّف لا يعلق إذا حُذف العميل؛ نبحث عنه عند الحاجة ونتعامل مع غيابه بأمان، بخلاف المؤشر الذي يصبح معلقًا.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما أهم صفة للارتباط؟',
      options: ['الكائنان مستقلان في العمر', 'أحدهما يحذف الآخر', 'لا يستعملان بعضهما', 'أحدهما جزء من الآخر'], answer: 0,
      explain: 'لا ملكية.',
      wrong: { 1: 'هذا تركيب.', 2: 'يستعملان.', 3: 'هذا تجميع/تركيب.' } },
    { type: 'mcq', q: 'أي كثرة تمثل «طلاب ↔ مقررات»؟',
      options: ['1:1', '1:N', 'N:M', '0:0'], answer: 2,
      explain: 'كثير لكثير.',
      wrong: { 0: 'لا.', 1: 'لا.', 3: 'لا.' } },
    { type: 'tf', q: 'المؤشر في الارتباط يعني أن الحامل مسؤول عن حذف المشار إليه.', answer: false,
      explain: 'لا يملكه.' },
    { type: 'tf', q: 'الارتباط الثنائي يحتاج تحديث الطرفين معًا.', answer: true,
      explain: 'للاتساق.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
#include <vector>
using namespace std;
struct P { int v; };
int main() {
    P a{3}, b{4};
    vector<const P*> v{&a, &b};
    a.v = 10;
    int s = 0;
    for (auto* p : v) s += p->v;
    cout << s << endl;
}`,
      options: ['7', '14', '10', '4'], answer: 1,
      explain: 'المؤشرات تشير إلى الأصل: 10 + 4.',
      wrong: { 0: 'نسخة قديمة لا تُستعمل.', 2: 'يُجمع الاثنان.', 3: 'يُجمع الاثنان.' } },
    { type: 'error', q: 'ما الخطأ هنا؟', code: String.raw`const Car* make() {
    Car c("X");
    return &c;
}`,
      options: ['مؤشر معلق لعنوان كائن محلي', 'لأن const', 'لأن Car', 'لا خطأ'], answer: 0,
      explain: 'الكائن يُدمَّر عند خروج الدالة.',
      wrong: { 1: 'ليس السبب.', 2: 'ليس السبب.', 3: 'سلوك غير معرّف.' } },
    { type: 'complete', q: 'أكمل: مؤشر يعني «لا ارتباط حاليًا».', code: 'const Car* car_ = ________;', accepted: ['nullptr'],
      explain: '<code>nullptr</code>.' },
    { type: 'analysis', q: 'لماذا لا يحذف المعلم الطلاب في destructor؟',
      options: ['لأنه لا يملكهم', 'لأنه بطيء', 'لأنه خاص', 'لأنه ساكن'], answer: 0,
      explain: 'الارتباط بلا ملكية.',
      wrong: { 1: 'ليس السبب.', 2: 'ليس السبب.', 3: 'ليس السبب.' } },
    { type: 'thinking', q: 'ما فائدة المعرّف بدل المؤشر؟',
      options: ['تجنب التعليق عند اختلاف الأعمار', 'سرعة أكبر', 'حجم أصغر دائمًا', 'منع البحث'], answer: 0,
      explain: 'البحث الآمن.',
      wrong: { 1: 'لا.', 2: 'لا.', 3: 'لا.' } }
  ]
};
