/* Module 05 — Lesson 11: Association vs Aggregation vs Composition */
window.LESSONS['m5-l11'] = {
  ar: 'الارتباط مقابل التجميع مقابل التركيب (Association vs Aggregation vs Composition)',
  meta: { min: 45, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'عرفنا ثلاث علاقات: الارتباط والتجميع والتركيب. المشكلة العملية ليست تعريفها، بل <strong>الاختيار</strong> بينها لموقف معين. الاختيار الخاطئ يعطي تسريبات أو مؤشرات معلقة أو نسخًا غير مقصودة.' },
      { t: 'p', h: 'هذا الدرس يضع الثلاثة في جدول قرار واحد، ويطبقها على المثال ذاته بثلاث طرق لتلاحظ أثر الاختيار على الكود والعمر والنسخ.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['التفريق بين الثلاثة بثلاثة أسئلة: من يملك؟ من يحدد العمر؟ هل يُشارك الجزء؟', 'اختيار التمثيل البرمجي المناسب لكل علاقة.', 'ملاحظة أثر الاختيار على النسخ والتدمير.', 'قراءة مخططات UML الأساسية للثلاث.', 'تحويل وصف نصي إلى علاقة صحيحة.', 'تجنب الإفراط في التركيب أو التجميع.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'أسئلة القرار' },
      { t: 'ol', items: ['<strong>هل يموت الجزء مع الكل؟</strong> نعم: تركيب.', '<strong>الجزء يوجد خارج الكل ويُشارك؟</strong> نعم: تجميع.', '<strong>مجرد معرفة أو استعمال دون «كل وجزء»؟</strong> ارتباط.'] },
      { t: 'table', cap: 'الجدول الحاسم', head: ['', 'ارتباط', 'تجميع', 'تركيب'], rows: [
        ['المعنى', 'يعرف / يستعمل', 'كل ← أجزاء (has-a)', 'كل ← أجزاء مملوكة'],
        ['الملكية', 'لا', 'لا', 'حصرية'],
        ['عمر الجزء', 'مستقل', 'مستقل', 'مرتبط بالكل'],
        ['مشاركة الجزء', 'ممكنة', 'ممكنة', 'غير ممكنة'],
        ['التمثيل', 'مؤشر/مرجع/معرّف', 'مؤشر/مرجع', 'قيمة / <code>unique_ptr</code>'],
        ['UML', 'خط', 'معين أجوف', 'معين مملوء']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'اسأل: «لو دُمّر الكل، ماذا يجب أن يحدث للجزء؟» يموت: تركيب. يبقى: تجميع أو ارتباط.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'المثال ذاته بثلاث طرق: القسم والموظف' },
      { t: 'p', h: 'الصنفان <code>Department</code> و<code>Employee</code> يمكن ربطهما بالطرق الثلاث. الفرق في الجواب عن سؤال العمر.' },
      { t: 'code', level: 'BASIC', title: 'ارتباط: الموظف يعرف قسمه', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Department { string name; };

class Employee {
    string name_;
    const Department* dept_;                // association: just knows
public:
    Employee(string n, const Department& d) : name_(std::move(n)), dept_(&d) {}
    void print() const { cout << name_ << " @ " << dept_->name << endl; }
};

int main() {
    Department it{"IT"};
    Employee e("Reem", it);
    e.print();
}`,
        output: 'Reem @ IT',
        steps: ['الموظف يعرف قسمه فقط.', 'لا أحد منهما يتحكم في عمر الآخر.', 'الناتج: <code>Reem @ IT</code>.'],
        why: 'يصلح عندما تكون العلاقة «يعرف».' },
      { t: 'code', level: 'INTERMEDIATE', title: 'تجميع: القسم يجمع موظفين خارجيين', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Employee { string name; };

class Department {
    string name_;
    vector<Employee*> staff_;               // aggregation: employees live elsewhere
public:
    explicit Department(string n) : name_(std::move(n)) {}
    void add(Employee& e) { staff_.push_back(&e); }
    size_t size() const { return staff_.size(); }
};

int main() {
    Employee a{"Reem"}, b{"Tarek"};
    size_t n = 0;
    {
        Department d("IT");
        d.add(a); d.add(b);
        n = d.size();
    }
    cout << n << " " << a.name << " " << b.name << endl;
}`,
        output: '2 Reem Tarek',
        steps: ['القسم يجمع الموظفين لكنه لا يملكهم.', 'بعد زوال القسم يبقى الموظفان.', 'الناتج: <code>2 Reem Tarek</code>.'],
        why: 'يصلح عندما يكون الأجزاء مستقلين ومشتركين.' },
      { t: 'code', level: 'ADVANCED', title: 'تركيب: القسم يملك مكاتبه', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Desk {
    int no_;
public:
    explicit Desk(int n) : no_(n) { cout << "+desk" << no_ << " "; }
    ~Desk() { cout << "-desk" << no_ << " "; }
};

class Office {
    vector<Desk> desks_;
public:
    Office(int count) {
        desks_.reserve(count);
        for (int i = 1; i <= count; ++i) desks_.emplace_back(i);
    }
};

int main() {
    {
        Office o(3);
        cout << "| ";
    }
    cout << endl;
}`,
        output: '+desk1 +desk2 +desk3 | -desk1 -desk2 -desk3 ',
        steps: ['المكاتب جزء من المكتب وتُنشأ داخله.', 'عند زوال <code>Office</code> تُدمَّر كلها بترتيب العناصر.', 'الناتج: <code>+desk1 +desk2 +desk3 | -desk1 -desk2 -desk3</code>.'],
        why: 'لاحظ أن <code>vector</code> يدمّر عناصره بترتيب التخزين، وهو تفصيل داخلي لا تعتمد عليه.' },
      { t: 'h3', h: 'أثر الاختيار على النسخ' },
      { t: 'code', level: 'ADVANCED', title: 'نسخ الكل: عميق أم سطحي؟', code: String.raw`#include <iostream>
#include <memory>
using namespace std;

struct Part { int v = 0; };

struct ByValue   { Part p; };                         // composition
struct ByPointer { Part* p; };                        // aggregation

int main() {
    Part shared;
    ByValue a; a.p.v = 1;
    ByValue b = a; b.p.v = 2;                         // independent copy
    ByPointer x{&shared}, y = x;                      // both point to same part
    y.p->v = 7;
    cout << a.p.v << " " << b.p.v << " " << x.p->v << " " << (x.p == y.p) << endl;
}`,
        output: '1 2 7 1',
        steps: ['التركيب ينسخ الجزء فتبقى <code>a</code> بقيمة 1 و<code>b</code> بقيمة 2.', 'في التجميع النسختان تشيران إلى الجزء ذاته.', 'الناتج: <code>1 2 7 1</code>.'],
        why: 'هذا الفرق يظهر فورًا في أخطاء النسخ إن اخترت التمثيل الخطأ.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm5a-relations', title: 'الثلاث علاقات', cap: 'خط للارتباط، ومعين أجوف للتجميع، ومعين مملوء للتركيب.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'p', h: 'مثال تصنيف: كل جملة لعلاقة. نكتب الكود المناسب لكل منها:' },
      { t: 'code', level: 'REAL-WORLD', title: 'ثلاث علاقات في نظام مدرسة', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Student { string name; };
struct Teacher { string name; };

class Classroom {
public:
    string id;
    vector<const Student*> students;       // aggregation: students exist outside
    const Teacher* teacher = nullptr;      // association: knows its teacher
    vector<string> boards{"front", "side"};// composition: boards belong to the room
};

int main() {
    Student s1{"Lama"}, s2{"Yara"};
    Teacher t{"Mr. Kamal"};
    Classroom c;
    c.id = "5A";
    c.students = {&s1, &s2};
    c.teacher = &t;
    cout << c.id << " " << c.students.size() << " " << c.teacher->name << " " << c.boards.size() << endl;
}`,
        output: '5A 2 Mr. Kamal 2',
        steps: ['الطلاب: تجميع، والمعلم: ارتباط، واللوحات: تركيب.', 'التمثيل يعكس العلاقة: مؤشرات للأولين، وقيمة للأخير.', 'الناتج: <code>5A 2 Mr. Kamal 2</code>.'],
        why: 'الأصل هو المعنى، ثم نختار التمثيل.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'علامات سريعة', head: ['إذا قيل...', 'فهو غالبًا'], rows: [
        ['«يتعامل مع» أو «يعرف»', 'ارتباط'],
        ['«يتكون من» لكن الأجزاء تبقى', 'تجميع'],
        ['«جزء لا يتجزأ» أو «يملك»', 'تركيب'],
        ['«يموت معه»', 'تركيب'],
        ['«يشاركه غيره»', 'تجميع أو ارتباط']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'hospital', t: 'مستشفى', h: 'الطبيب ← المريض: ارتباط.' },
        { ic: 'team', t: 'فريق', h: 'الفريق ← لاعبون: تجميع.' },
        { ic: 'house', t: 'بيت', h: 'البيت ← غرف: تركيب.' },
        { ic: 'shop', t: 'متجر', h: 'الطلب ← بنود الطلب: تركيب.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class House { vector<Room*> rooms_; };   // مع new بلا delete ✗`, why: 'تركيب منوي لكن الكود تجميع بلا مالك.', right: String.raw`class House { vector<Room> rooms_; };   // ✓`, avoid: 'اجعل المالك واضحًا.' },
      { t: 'fix', wrong: String.raw`class Team { vector<Player> ps_; };   // ✗ نسخ لاعبين`, why: 'تجميع حقيقي صُمم كتركيب: كل تعديل خارجي لا ينعكس.', right: String.raw`class Team { vector<Player*> ps_; };   // ✓`, avoid: 'اللاعب يعيش خارج الفريق.' },
      { t: 'fix', wrong: String.raw`class A { B* b_ = new B; };   // ✗ ولا destructor`, why: 'تسريب.', right: String.raw`class A { unique_ptr<B> b_ = make_unique<B>(); };   // ✓`, avoid: 'ملكية صريحة.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['اسأل «ماذا يحدث للجزء إذا دُمّر الكل؟» قبل أي تمثيل.', 'اجعل التمثيل مرآة للعلاقة.', 'فضّل التركيب بالقيمة للأجزاء المملوكة.', 'استعمل المؤشرات غير المالكة للتجميع والارتباط.', 'وثّق من يملك ومن يستعير.', 'لا تفرط في التركيب لما يجب أن يُشارك.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الارتباط: معرفة، التجميع: كل ← أجزاء مستقلة، التركيب: كل ← أجزاء مملوكة.', 'السؤال الحاسم: ماذا يحدث للجزء عند زوال الكل؟', 'التركيب بالقيمة، والباقيان بمؤشرات/مراجع.', 'النسخ يختلف: عميق في التركيب، سطحي في التجميع.', 'المعنى أولًا ثم التمثيل.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الآن نرى كيف تتفاعل العلاقات معًا في نظام. الدرس القادم: <span class="en">Object Relationships</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'صنّف كل علاقة: (1) محرك السيارة، (2) معلم وطلابه، (3) سائق وسيارته، (4) صفحات الكتاب.',
      hint: 'اسأل عن عمر الجزء.',
      solution: { h: '(1) تركيب، (2) تجميع، (3) ارتباط، (4) تركيب.' } },
    { type: 'practical', level: 'متوسط',
      q: 'اكتب <code>Playlist</code> (تجميع) و<code>Song</code> واطبع <code>2 songs</code> ثم تحقق أن الأغنية ما زالت موجودة بعد حذف القائمة.',
      hint: 'مؤشرات غير مالكة.',
      solution: { h: 'الناتج <code>2 songs</code> ثم <code>Intro alive</code>.', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Song { string title; };

class Playlist {
    vector<const Song*> items_;
public:
    void add(const Song& s) { items_.push_back(&s); }
    size_t size() const { return items_.size(); }
};

int main() {
    Song a{"Intro"}, b{"Outro"};
    {
        Playlist p;
        p.add(a); p.add(b);
        cout << p.size() << " songs" << endl;
    }
    cout << a.title << " alive" << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا يُعد <code>vector&lt;Room&gt;</code> داخل <code>House</code> مختلفًا في سلوك النسخ عن <code>vector&lt;Room*&gt;</code>؟',
      hint: 'عمق النسخ.',
      solution: { h: 'الأول ينسخ الغرف نسخًا عميقًا، فكل بيت له غرفه. الثاني ينسخ المؤشرات فقط فيشترك البيتان في الغرف نفسها.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما السؤال الأهم للتمييز بين التركيب والتجميع؟',
      options: ['هل يعيش الجزء بعد زوال الكل؟', 'هل الصنف كبير؟', 'هل الصنف عام؟', 'هل له destructor؟'], answer: 0,
      explain: 'عمر الجزء.',
      wrong: { 1: 'لا علاقة.', 2: 'لا علاقة.', 3: 'لا علاقة.' } },
    { type: 'mcq', q: 'أي تمثيل مناسب للتركيب؟',
      options: ['<code>vector&lt;Part&gt;</code>', '<code>vector&lt;Part*&gt;</code> بلا مالك', '<code>Part*</code> مشترك', '<code>const Part&amp;</code>'], answer: 0,
      explain: 'بالقيمة.',
      wrong: { 1: 'تجميع.', 2: 'تجميع/ارتباط.', 3: 'جزء خارجي.' } },
    { type: 'tf', q: 'نسخ كل يتضمن تركيبًا ينسخ أجزاءه.', answer: true,
      explain: 'أعضاء بالقيمة.' },
    { type: 'tf', q: 'الارتباط يعني أن أحد الكائنين يملك الآخر.', answer: false,
      explain: 'لا ملكية.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct P { int v = 1; };
struct A { P p; };
struct B { P* p; };
int main() {
    P s;
    A a1; A a2 = a1; a2.p.v = 5;
    B b1{&s}; B b2 = b1; b2.p->v = 8;
    cout << a1.p.v << " " << s.v << endl;
}`,
      options: ['1 8', '5 8', '1 1', '5 1'], answer: 0,
      explain: 'التركيب ينسخ فيبقى 1، والتجميع يغيّر الأصل فيصبح 8.',
      wrong: { 1: 'a1 لا يتغير.', 2: 's تغيّر.', 3: 'لا.' } },
    { type: 'error', q: 'ما مشكلة هذا الكود؟', code: String.raw`class House { Room* r_ = new Room; };`,
      options: ['تسريب لعدم وجود delete', 'Room', 'new', 'لا مشكلة'], answer: 0,
      explain: 'ملكية بلا إدارة.',
      wrong: { 1: 'ليس السبب.', 2: 'ليس السبب.', 3: 'تسريب.' } },
    { type: 'complete', q: 'أكمل: في التجميع نخزن الجزء كـ ______.', code: 'vector<Player______> players_;', accepted: ['*'],
      explain: 'مؤشر غير مالك.' },
    { type: 'analysis', q: 'أي علاقة تناسب «الطلب وبنوده»؟',
      options: ['تركيب', 'ارتباط', 'تجميع', 'لا شيء'], answer: 0,
      explain: 'البنود لا توجد بدون الطلب.',
      wrong: { 1: 'ليست مجرد معرفة.', 2: 'لا تعيش بعده.', 3: 'توجد علاقة.' } },
    { type: 'thinking', q: 'لماذا يُفضَّل أن يعكس التمثيل معنى العلاقة؟',
      options: ['ليفهم القارئ من يملك ومن يستعير', 'لتقليل الأسطر', 'لأن C++ تفرضه', 'للسرعة فقط'], answer: 0,
      explain: 'يوضح الملكية.',
      wrong: { 1: 'لا.', 2: 'لا.', 3: 'لا.' } }
  ]
};
