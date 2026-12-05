/* Module 05 — Lesson 09: Aggregation */
window.LESSONS['m5-l9'] = {
  ar: 'التجميع (Aggregation)',
  meta: { min: 40, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'الفريق يتكون من لاعبين، والقسم من معلمين، والمكتبة من كتب. هذه علاقة «كل ← أجزاء» (<span class="en">has-a</span>)، لكن الأجزاء <strong>تعيش بمعزل عن الكل</strong>: اللاعب يبقى لاعبًا لو حُلّ الفريق، والمعلم يبقى معلمًا لو أُغلق القسم. هذه العلاقة هي <em>التجميع</em> (<span class="en">Aggregation</span>).' },
      { t: 'p', h: 'نتعلم تمثيله بالكود، ولماذا تُخزَّن الأجزاء بمؤشرات أو مراجع لا بقيم، وما يترتب على ذلك في عمر الكائنات.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['تعريف التجميع وتمييزه عن الارتباط العام.', 'تمثيل التجميع بمؤشرات غير مالكة أو مراجع.', 'فهم أن عمر الأجزاء مستقل عن عمر الكل.', 'إضافة الأجزاء وإزالتها دون تدميرها.', 'مشاركة الجزء الواحد بين أكثر من «كل».', 'تجنب حذف الأجزاء من destructor الكل.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'def', term: 'التجميع (Aggregation)', h: 'علاقة «كل ← أجزاء» يحتوي فيها الكل على أجزاء، لكنه لا يملكها ملكية حصرية، والجزء يعيش بعد زوال الكل.' },
      { t: 'table', cap: 'التجميع والارتباط', head: ['', 'الارتباط', 'التجميع'], rows: [
        ['المعنى', 'يعرف ويستعمل', 'يحتوي منطقيًا (has-a)'],
        ['الملكية', 'لا', 'لا (مشتركة أو خارجية)'],
        ['عمر الجزء', 'مستقل', 'مستقل'],
        ['الرمز في UML', 'خط', 'خط بمعين <strong>أجوف</strong>']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'في التجميع الجزء <strong>يوجد خارج الكل</strong>. لذلك يُخزَّن بمؤشر/مرجع، ولا يُحذف عند تدمير الكل.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'فريق ولاعبون' },
      { t: 'code', level: 'BASIC', title: 'Team يجمّع Player', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Player {
    string name_;
public:
    explicit Player(string n) : name_(std::move(n)) {}
    const string& name() const { return name_; }
};

class Team {
    string name_;
    vector<Player*> players_;                  // aggregation: non-owning
public:
    explicit Team(string n) : name_(std::move(n)) {}
    void add(Player& p) { players_.push_back(&p); }
    size_t size() const { return players_.size(); }
    const string& name() const { return name_; }
};

int main() {
    Player a("Ali"), b("Sami");
    {
        Team t("Lions");
        t.add(a); t.add(b);
        cout << t.name() << " has " << t.size() << endl;
    }                                           // team destroyed here
    cout << a.name() << " still exists" << endl;
}`,
        output: 'Lions has 2\nAli still exists',
        steps: ['<code>Team</code> يخزن مؤشرات إلى لاعبين تم إنشاؤهم خارجه.', 'عند نهاية القوس يُدمَّر الفريق فقط.', 'اللاعب <code>a</code> ما زال حيًا ويُطبع اسمه.'],
        why: 'التجميع يعني «يحتوي لكن لا يملك».' },
      { t: 'h3', h: 'إزالة جزء من الكل' },
      { t: 'code', level: 'INTERMEDIATE', title: 'إضافة وإزالة', code: String.raw`#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Teacher {
    string name_;
public:
    explicit Teacher(string n) : name_(std::move(n)) {}
    const string& name() const { return name_; }
};

class Department {
    vector<Teacher*> staff_;
public:
    void hire(Teacher& t) { staff_.push_back(&t); }
    bool release(const Teacher& t) {
        auto it = find(staff_.begin(), staff_.end(), &t);
        if (it == staff_.end()) return false;
        staff_.erase(it);                      // removes the link, not the teacher
        return true;
    }
    size_t size() const { return staff_.size(); }
};

int main() {
    Teacher a("Dina"), b("Wael");
    Department d;
    d.hire(a); d.hire(b);
    cout << d.size() << " ";
    cout << boolalpha << d.release(a) << " " << d.release(a) << " " << d.size() << endl;
    cout << a.name() << " still valid" << endl;
}`,
        output: '2 true false 1\nDina still valid',
        steps: ['<code>erase</code> يزيل المؤشر من القائمة ولا يستدعي destructor للمعلم.', 'المحاولة الثانية لإزالة <code>a</code> تفشل.', 'الناتج: <code>2 true false 1</code> ثم <code>Dina still valid</code>.'],
        why: 'إزالة الرابط شيء، وتدمير الكائن شيء آخر.' },
      { t: 'h3', h: 'جزء مشترك بين كلّين' },
      { t: 'p', h: 'الأجزاء في التجميع قد تنتمي لأكثر من كل. المعلم الواحد قد يعمل في قسمين:' },
      { t: 'code', level: 'ADVANCED', title: 'مشاركة الجزء', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Teacher { string name; };

class Department {
    string title_;
    vector<const Teacher*> staff_;
public:
    explicit Department(string t) : title_(std::move(t)) {}
    void add(const Teacher& t) { staff_.push_back(&t); }
    void print() const {
        cout << title_ << ":";
        for (auto* t : staff_) cout << " " << t->name;
        cout << endl;
    }
};

int main() {
    Teacher math{"Dina"}, cs{"Wael"}, both{"Hany"};
    Department d1("Math"), d2("CS");
    d1.add(math); d1.add(both);
    d2.add(cs);   d2.add(both);
    d1.print();
    d2.print();
}`,
        output: 'Math: Dina Hany\nCS: Wael Hany',
        steps: ['<code>both</code> يظهر في القسمين لأن القسم لا يملكه.', 'لو كان الجزء مملوكًا حصريًا لما أمكن هذا.', 'الناتج: <code>Math: Dina Hany</code> و<code>CS: Wael Hany</code>.'],
        why: 'مشاركة الجزء بين أكثر من كل علامة فارقة للتجميع.' },
      { t: 'h3', h: 'تجميع بمرجع في المُنشئ' },
      { t: 'code', level: 'ADVANCED', title: 'مرجع ثابت لا يتغير', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Engine { int hp; };

class Garage {
    const Engine& spare_;          // aggregate: must exist, cannot be rebound
public:
    explicit Garage(const Engine& e) : spare_(e) {}
    int power() const { return spare_.hp; }
};

int main() {
    Engine e{120};
    Garage g(e);
    cout << g.power() << endl;
}`,
        output: '120',
        steps: ['المرجع يضمن أن الجزء موجود (لا <code>nullptr</code>).', 'لا يمكن إعادة ربطه بعد البناء.', 'الناتج: <code>120</code>.'],
        why: 'اختر المرجع إن كان الجزء إلزاميًا، والمؤشر إن كان اختياريًا أو متغيرًا.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm5a-relations', title: 'التجميع (Aggregation)', cap: 'المعين الأجوف: الكل يجمّع الأجزاء لكنها تبقى بعده.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'مكتبة وكتب', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Book {
    string title_;
public:
    explicit Book(string t) : title_(std::move(t)) {}
    const string& title() const { return title_; }
};

class Library {
    string name_;
    vector<const Book*> shelf_;
public:
    explicit Library(string n) : name_(std::move(n)) {}
    void shelve(const Book& b) { shelf_.push_back(&b); }
    void list() const {
        cout << name_ << " (" << shelf_.size() << "):";
        for (auto* b : shelf_) cout << " [" << b->title() << "]";
        cout << endl;
    }
};

int main() {
    Book b1("C++ Primer"), b2("Effective C++");
    Library lib("Central");
    lib.shelve(b1); lib.shelve(b2);
    lib.list();
}`,
        output: 'Central (2): [C++ Primer] [Effective C++]',
        steps: ['المكتبة تجمّع الكتب ولا تملكها.', 'الكتب يمكن أن تنتقل لمكتبة أخرى.'],
        why: 'حتى لو أُغلقت المكتبة تبقى الكتب.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'مؤشر أم مرجع للجزء؟', head: ['', 'مؤشر', 'مرجع'], rows: [
        ['اختياري', 'نعم (<code>nullptr</code>)', 'لا'],
        ['إعادة الربط', 'ممكن', 'غير ممكن'],
        ['في حاوية', 'نعم', 'لا (استعمل <code>reference_wrapper</code>)'],
        ['الاستعمال', 'مجموعة أو جزء اختياري', 'جزء إلزامي واحد']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'team', t: 'فريق', h: 'لاعبون يبقون بعد حل الفريق.' },
        { ic: 'dept', t: 'قسم', h: 'معلمون يعملون في أكثر من قسم.' },
        { ic: 'library', t: 'مكتبة', h: 'كتب تنتقل بين الفروع.' },
        { ic: 'playlist', t: 'قائمة تشغيل', h: 'أغانٍ موجودة خارج القائمة.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`~Team() { for (auto* p : players_) delete p; }   // ✗`, why: 'حذف أجزاء لا يملكها الفريق، وقد تكون مشتركة.', right: String.raw`~Team() = default;   // ✓`, avoid: 'لا تحذف الأجزاء.' },
      { t: 'fix', wrong: String.raw`void add(Player p) { players_.push_back(&p); }   // ✗ نسخة محلية`, why: 'مؤشر إلى نسخة تُدمَّر بنهاية الدالة.', right: String.raw`void add(Player& p) { players_.push_back(&p); }   // ✓`, avoid: 'مرّر بمرجع لا بقيمة.' },
      { t: 'fix', wrong: String.raw`Player makeAndAdd(Team& t) { Player p("X"); t.add(p); return p; }   // ✗`, why: 'الكائن المحلي يُدمَّر فيعلق المؤشر.', right: String.raw`Player p("X");   // ✓ أنشئه خارج الدالة بعمر أطول`, avoid: 'تأكد أن عمر الجزء يتجاوز الكل.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['خزّن الأجزاء بمؤشرات أو مراجع غير مالكة.', 'لا تحذف الأجزاء من destructor الكل.', 'مرّر الجزء بمرجع عند الإضافة، لا بقيمة.', 'تأكد أن الأجزاء تعيش أطول من الكل.', 'استعمل المرجع للجزء الإلزامي.', 'وثّق أن الصنف لا يملك الأجزاء.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['التجميع: كل يحتوي أجزاء لا يملكها.', 'عمر الجزء مستقل عن الكل.', 'يُمثَّل بمؤشرات أو مراجع.', 'الجزء قد يُشارك بين أكثر من كل.', 'تدمير الكل لا يدمّر أجزاءه.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'ماذا لو كان الكل <em>يملك</em> أجزاءه ويموت معه؟ هذا هو الدرس القادم: <span class="en">Composition</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>Playlist</code> تجمّع مؤشرات إلى <code>Song</code> واطبع عددها بعد إضافة أغنيتين.',
      hint: 'لا تحذف الأغاني.',
      solution: { h: 'الناتج <code>2</code>.', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

struct Song { int id; };

class Playlist {
    vector<const Song*> songs_;
public:
    void add(const Song& s) { songs_.push_back(&s); }
    size_t size() const { return songs_.size(); }
};

int main() {
    Song a{1}, b{2};
    Playlist p;
    p.add(a); p.add(b);
    cout << p.size() << endl;
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'أنشئ <code>Team</code> داخل قوس واحذفها ثم اطبع اسم لاعب ما زال موجودًا.',
      hint: 'التجميع لا يحذف الأجزاء.',
      solution: { h: 'الناتج <code>Ali alive</code>.', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Player { string name; };

class Team {
    vector<Player*> ps_;
public:
    void add(Player& p) { ps_.push_back(&p); }
};

int main() {
    Player a{"Ali"};
    {
        Team t;
        t.add(a);
    }
    cout << a.name << " alive" << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'اشرح لماذا يُعد <code>vector&lt;Player&gt;</code> (بالقيمة) داخل <code>Team</code> مناسبًا للتركيب وغير مناسب للتجميع.',
      hint: 'فكر في الملكية.',
      solution: { h: 'لأن التخزين بالقيمة يجعل الفريق مالكًا لنسخ اللاعبين فتموت معه (تركيب). أما التجميع فيتطلب أن يبقى اللاعبون خارجه فنخزن مؤشرات أو مراجع.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الذي يميز التجميع؟',
      options: ['الجزء يعيش بعد زوال الكل', 'الكل يحذف الجزء', 'لا علاقة بين الكائنين', 'الجزء لا يوجد إلا داخل الكل'], answer: 0,
      explain: 'عمر مستقل.',
      wrong: { 1: 'هذا تركيب.', 2: 'توجد علاقة.', 3: 'هذا تركيب.' } },
    { type: 'mcq', q: 'كيف يُخزَّن الجزء غالبًا في التجميع؟',
      options: ['بالقيمة', 'بمؤشر أو مرجع غير مالك', 'كمتغير ساكن', 'كثابت'], answer: 1,
      explain: 'لأنه موجود خارج الكل.',
      wrong: { 0: 'يعني ملكية.', 2: 'لا.', 3: 'لا.' } },
    { type: 'tf', q: 'destructor الكل في التجميع يحذف الأجزاء.', answer: false,
      explain: 'لا يملكها.' },
    { type: 'tf', q: 'الجزء الواحد قد يكون في أكثر من كل.', answer: true,
      explain: 'لأنه غير مملوك حصريًا.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
#include <vector>
using namespace std;
struct P { int v; };
class T {
    vector<P*> ps_;
public:
    void add(P& p) { ps_.push_back(&p); }
    int sum() const { int s = 0; for (auto* p : ps_) s += p->v; return s; }
};
int main() {
    P a{2}, b{3};
    T t;
    t.add(a); t.add(b);
    a.v = 10;
    cout << t.sum() << endl;
}`,
      options: ['5', '13', '10', '3'], answer: 1,
      explain: 'المؤشران إلى الأصل: 10 + 3.',
      wrong: { 0: 'نسخة قديمة.', 2: 'يُجمع الاثنان.', 3: 'يُجمع الاثنان.' } },
    { type: 'error', q: 'ما الخطأ هنا؟', code: String.raw`void add(Player p) { players_.push_back(&p); }`,
      options: ['مؤشر إلى نسخة محلية تُدمَّر', 'لأن push_back', 'لأن &', 'لا خطأ'], answer: 0,
      explain: 'يجب التمرير بمرجع.',
      wrong: { 1: 'ليس السبب.', 2: 'ليس السبب.', 3: 'سلوك غير معرّف.' } },
    { type: 'complete', q: 'أكمل: الكل لا يملك الأجزاء فلا يجوز أن يستدعي في destructor ______ عليها.', code: '~Team() { /* لا ______ */ }', accepted: ['delete'],
      explain: 'لا يحذف ما لا يملكه.' },
    { type: 'analysis', q: 'متى يُفضَّل المرجع على المؤشر لتمثيل الجزء؟',
      options: ['حين يكون الجزء إلزاميًا ولا يتغير', 'حين يكون اختياريًا', 'حين نريد حاوية', 'حين نريد حذفه'], answer: 0,
      explain: 'المرجع لا يكون فارغًا.',
      wrong: { 1: 'المؤشر أنسب.', 2: 'المؤشر أنسب.', 3: 'لا علاقة.' } },
    { type: 'thinking', q: 'ما الفرق العملي بين التجميع والارتباط؟',
      options: ['التجميع يعبّر عن «كل ← أجزاء» والارتباط مجرد معرفة', 'لا فرق', 'التجميع يحذف الأجزاء', 'الارتباط يملك'], answer: 0,
      explain: 'الفرق في المعنى (has-a).',
      wrong: { 1: 'يوجد فرق معنوي.', 2: 'لا يحذف.', 3: 'لا يملك.' } }
  ]
};
