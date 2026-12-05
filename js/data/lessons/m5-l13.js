/* Module 05 — Lesson 13: Object Ownership */
window.LESSONS['m5-l13'] = {
  ar: 'ملكية الكائنات (Object Ownership)',
  meta: { min: 45, level: 'متقدم' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'كل كائن في الذاكرة الديناميكية يجب أن يكون له <strong>مالك واحد واضح</strong> مسؤول عن تحريره. حين يغيب المالك نحصل على تسريب، وحين يتعدد المالكون دون تنسيق نحصل على حذف مزدوج. الملكية (<span class="en">Ownership</span>) هي السؤال: «من يحذف هذا الكائن، ومتى؟»' },
      { t: 'p', h: 'C++ الحديثة تعبّر عن الإجابة بالأنواع: <code>unique_ptr</code> لمالك واحد، و<code>shared_ptr</code> لملكية مشتركة، و<code>weak_ptr</code> لمراقب، والمؤشر الخام أو المرجع لمجرد الاستعمال.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['تحديد المالك في أي تصميم.', 'استعمال <code>unique_ptr</code> للملكية الحصرية ونقلها بـ <code>std::move</code>.', 'استعمال <code>shared_ptr</code> للملكية المشتركة ومعرفة <code>use_count</code>.', 'استعمال <code>weak_ptr</code> للرابط غير المالك وكسر الدورات.', 'استعمال المؤشر الخام والمرجع للاستعارة فقط.', 'تجنب <code>new/delete</code> المباشر.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'أدوات الملكية', head: ['الأداة', 'المعنى', 'الاستعمال'], rows: [
        ['عضو بالقيمة', 'مالك حصري، عمر الكل', 'الافتراضي'],
        ['<code>unique_ptr&lt;T&gt;</code>', 'مالك حصري على الكومة', 'اختياري/متعدد الأشكال/كبير'],
        ['<code>shared_ptr&lt;T&gt;</code>', 'ملكية مشتركة بعدّاد', 'عندما لا يوجد مالك واحد واضح'],
        ['<code>weak_ptr&lt;T&gt;</code>', 'مراقب غير مالك', 'كسر الدورات، تخزين مؤقت'],
        ['<code>T*</code> / <code>T&amp;</code>', 'استعارة بلا ملكية', 'معاملات الدوال والعلاقات غير المالكة']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'المؤشر الخام <strong>لا يعني الملكية أبدًا</strong> في C++ الحديثة. من يملك يستعمل مؤشرًا ذكيًا أو عضوًا بالقيمة.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'مالك واحد: unique_ptr' },
      { t: 'code', level: 'BASIC', title: 'ملكية حصرية ونقلها', code: String.raw`#include <iostream>
#include <memory>
#include <string>
using namespace std;

struct Doc {
    string title;
    explicit Doc(string t) : title(std::move(t)) { cout << "open " << title << endl; }
    ~Doc() { cout << "close " << title << endl; }
};

unique_ptr<Doc> make(string t) { return make_unique<Doc>(std::move(t)); }

int main() {
    unique_ptr<Doc> a = make("Report");
    unique_ptr<Doc> b = std::move(a);          // ownership moves to b
    cout << (a ? "a owns" : "a empty") << " " << (b ? "b owns" : "b empty") << endl;
}`,
        output: 'open Report\na empty b owns\nclose Report',
        steps: ['<code>make</code> تعيد مالكًا جديدًا (نقل تلقائي).', '<code>std::move</code> ينقل الملكية: يصبح <code>a</code> فارغًا.', 'يُحذف المستند مرة واحدة عند زوال <code>b</code>.'],
        why: 'نسخ <code>unique_ptr</code> ممنوع، ونقله مسموح.' },
      { t: 'h3', h: 'ملكية مشتركة: shared_ptr' },
      { t: 'code', level: 'INTERMEDIATE', title: 'العدّاد يحرّر عند الصفر', code: String.raw`#include <iostream>
#include <memory>
#include <string>
using namespace std;

struct Resource {
    string name;
    explicit Resource(string n) : name(std::move(n)) { cout << "create " << name << endl; }
    ~Resource() { cout << "destroy " << name << endl; }
};

int main() {
    shared_ptr<Resource> a = make_shared<Resource>("Cache");
    cout << a.use_count() << endl;
    {
        shared_ptr<Resource> b = a;
        cout << a.use_count() << endl;
    }
    cout << a.use_count() << endl;
    a.reset();
    cout << "end" << endl;
}`,
        output: 'create Cache\n1\n2\n1\ndestroy Cache\nend',
        steps: ['كل نسخة من <code>shared_ptr</code> ترفع العدّاد.', 'خروج <code>b</code> من نطاقه يخفض العدّاد إلى 1.', '<code>reset()</code> يوصل العدّاد إلى 0 فيُدمَّر المورد قبل «end».'],
        why: 'العدّاد هو الذي يقرر متى يموت الكائن لا مالك بعينه.' },
      { t: 'h3', h: 'weak_ptr: مراقب لا يمنع الحذف' },
      { t: 'code', level: 'ADVANCED', title: 'كسر دورة الملكية', code: String.raw`#include <iostream>
#include <memory>
#include <string>
using namespace std;

struct Child;

struct Parent {
    string name;
    shared_ptr<Child> child;
    explicit Parent(string n) : name(std::move(n)) {}
    ~Parent() { cout << "~Parent" << endl; }
};

struct Child {
    weak_ptr<Parent> parent;                  // does not own: no cycle
    ~Child() { cout << "~Child" << endl; }
};

int main() {
    auto p = make_shared<Parent>("Dad");
    p->child = make_shared<Child>();
    p->child->parent = p;
    cout << p.use_count() << " " << p->child->parent.lock()->name << endl;
}`,
        output: '1 Dad\n~Parent\n~Child',
        steps: ['<code>weak_ptr</code> لا يزيد العدّاد فلا تتكوّن دورة.', '<code>lock()</code> يعيد <code>shared_ptr</code> مؤقتًا إن كان الكائن حيًا.', 'تُدمَّر الاثنان عند نهاية <code>main</code>: <code>~Parent</code> ثم <code>~Child</code>.', 'الناتج: <code>1 Dad</code> ثم الهادمان.'],
        why: 'لو كان <code>parent</code> من نوع <code>shared_ptr</code> لما حُرِّر أي منهما.' },
      { t: 'h3', h: 'الاستعارة: مؤشر خام أو مرجع' },
      { t: 'code', level: 'ADVANCED', title: 'الدالة تستعمل ولا تملك', code: String.raw`#include <iostream>
#include <memory>
#include <string>
using namespace std;

struct Logger {
    string prefix;
    void log(const string& m) const { cout << prefix << m << endl; }
};

void process(const Logger& lg) {               // borrows: no ownership transfer
    lg.log("processing");
}

void consume(unique_ptr<Logger> lg) {          // takes ownership
    lg->log("consumed");
}                                              // destroyed here

int main() {
    auto l = make_unique<Logger>(Logger{"[log] "});
    process(*l);
    process(*l);
    consume(std::move(l));
    cout << (l ? "still here" : "gone") << endl;
}`,
        output: '[log] processing\n[log] processing\n[log] consumed\ngone',
        steps: ['<code>process</code> تستعير بمرجع؛ يمكن استدعاؤها مرارًا.', '<code>consume</code> تستلم الملكية فتدمّر الكائن بنهايتها.', 'بعد النقل يصبح <code>l</code> فارغًا: <code>gone</code>.'],
        why: 'نوع المعامل يخبر القارئ: مرجع = استعارة، <code>unique_ptr</code> بالقيمة = استلام ملكية.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm5a-ownership', title: 'أنواع الملكية', cap: 'خط مملوء للملكية الحصرية، ومتقطع للاستعارة أو المراقبة.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'محرر يملك مستندات', code: String.raw`#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

class Document {
    string title_;
public:
    explicit Document(string t) : title_(std::move(t)) {}
    const string& title() const { return title_; }
};

class Editor {
    vector<unique_ptr<Document>> docs_;         // exclusive ownership
public:
    Document& open(string title) {
        docs_.push_back(make_unique<Document>(std::move(title)));
        return *docs_.back();
    }
    unique_ptr<Document> close(size_t i) {       // hands ownership to caller
        auto d = std::move(docs_[i]);
        docs_.erase(docs_.begin() + i);
        return d;
    }
    size_t count() const { return docs_.size(); }
};

int main() {
    Editor e;
    e.open("A"); e.open("B"); e.open("C");
    auto closed = e.close(1);
    cout << closed->title() << " " << e.count() << endl;
}`,
        output: 'B 2',
        steps: ['المحرر يملك مستنداته عبر <code>unique_ptr</code> داخل <code>vector</code>.', '<code>close</code> تنقل الملكية إلى المستدعي.', 'الناتج: <code>B 2</code>.'],
        why: 'عناوين المستندات تبقى ثابتة حتى لو أعاد الـ vector التخصيص لأن الكائنات على الكومة.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'أي مؤشر أستعمل؟', head: ['السؤال', 'الجواب'], rows: [
        ['مالك واحد', '<code>unique_ptr</code> (أو عضو بالقيمة)'],
        ['عدة مالكين فعليين', '<code>shared_ptr</code>'],
        ['أراقب دون منع الحذف', '<code>weak_ptr</code>'],
        ['أستعمل ضمن دالة فقط', 'مرجع أو مؤشر خام']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'editor', t: 'محرر', h: 'يملك مستنداته بـ unique_ptr.' },
        { ic: 'cache', t: 'ذاكرة مؤقتة', h: 'shared_ptr بين عدة مستعملين.' },
        { ic: 'tree', t: 'شجرة', h: 'الأب يملك الأبناء، والابن يراقب أباه بـ weak_ptr.' },
        { ic: 'ui', t: 'واجهة', h: 'النافذة تملك أزرارها، والأزرار تستعير النافذة.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`Doc* d = new Doc("x");
// نسيان delete ✗`, why: 'تسريب ذاكرة.', right: String.raw`auto d = make_unique<Doc>("x");   // ✓`, avoid: 'لا تستعمل new/delete مباشرة.' },
      { t: 'fix', wrong: String.raw`unique_ptr<Doc> a = make_unique<Doc>("x");
unique_ptr<Doc> b = a;   // ✗ نسخ ممنوع`, why: 'المالك الوحيد لا يُنسخ.', right: String.raw`unique_ptr<Doc> b = std::move(a);   // ✓`, avoid: 'انقل الملكية.' },
      { t: 'fix', wrong: String.raw`Doc* raw = a.get();
a.reset();
raw->title;   // ✗ مؤشر معلق`, why: 'المؤشر الخام يعيش بعد المالك.', right: String.raw`// استعمله فقط أثناء حياة المالك`, avoid: 'لا تخزّن get() طويلًا.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['لكل كائن مالك واحد واضح.', 'العضو بالقيمة أولًا، ثم unique_ptr، ثم shared_ptr عند الضرورة.', 'استعمل make_unique وmake_shared.', 'المرجع/المؤشر الخام للاستعارة فقط.', 'كسر الدورات بـ weak_ptr.', 'عبّر عن الملكية في توقيع الدالة.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الملكية: من يحذف الكائن ومتى.', '<code>unique_ptr</code> حصرية، و<code>shared_ptr</code> مشتركة، و<code>weak_ptr</code> مراقبة.', 'المؤشر الخام لا يملك.', 'نقل الملكية بـ <code>std::move</code>.', 'الأنواع تعبّر عن نية التصميم.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'آخر العلاقات: أضعفها وأكثرها شيوعًا. الدرس القادم: <span class="en">Dependency Between Classes</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'أنشئ <code>unique_ptr&lt;int&gt;</code> بقيمة 7 وانقله إلى متغير آخر ثم اطبع أيهما فارغ.',
      hint: '<code>std::move</code>.',
      solution: { h: 'الناتج <code>empty 7</code>.', code: String.raw`#include <iostream>
#include <memory>
using namespace std;

int main() {
    auto a = make_unique<int>(7);
    auto b = std::move(a);
    cout << (a ? "full" : "empty") << " " << *b << endl;
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'أنشئ <code>shared_ptr</code> وانسخه مرتين واطبع <code>use_count</code> قبل وبعد نسخة واحدة تخرج من نطاق.',
      hint: 'العدّاد.',
      solution: { h: 'الناتج <code>3 2</code>.', code: String.raw`#include <iostream>
#include <memory>
using namespace std;

int main() {
    auto a = make_shared<int>(1);
    auto b = a;
    int before = 0;
    {
        auto c = a;
        before = static_cast<int>(a.use_count());
    }
    cout << before << " " << a.use_count() << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا يكون <code>Child::parent</code> من نوع <code>weak_ptr</code> وليس <code>shared_ptr</code>؟',
      hint: 'فكر في الدورة.',
      solution: { h: 'لو كان shared_ptr لامتلك كل منهما الآخر فتتكون دورة ولا يصل العدّاد إلى الصفر فيتسرب الاثنان. weak_ptr يراقب دون ملكية.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'أي أداة تعبّر عن مالك واحد؟',
      options: ['<code>unique_ptr</code>', '<code>shared_ptr</code>', '<code>weak_ptr</code>', '<code>T*</code>'], answer: 0,
      explain: 'حصرية.',
      wrong: { 1: 'مشتركة.', 2: 'مراقبة.', 3: 'لا ملكية.' } },
    { type: 'mcq', q: 'ماذا يعني مؤشر خام في C++ الحديثة؟',
      options: ['استعارة دون ملكية', 'ملكية حصرية', 'ملكية مشتركة', 'مورد ساكن'], answer: 0,
      explain: 'لا يملك.',
      wrong: { 1: 'لا.', 2: 'لا.', 3: 'لا.' } },
    { type: 'tf', q: 'يمكن نسخ <code>unique_ptr</code>.', answer: false,
      explain: 'يُنقل فقط.' },
    { type: 'tf', q: '<code>weak_ptr</code> يزيد عدّاد المراجع.', answer: false,
      explain: 'لا يزيده.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
#include <memory>
using namespace std;
int main() {
    auto a = make_shared<int>(5);
    auto b = a;
    auto c = a;
    b.reset();
    cout << a.use_count() << endl;
}`,
      options: ['1', '2', '3', '0'], answer: 1,
      explain: 'ثلاث نسخ ثم أُعيد ضبط واحدة: 2.',
      wrong: { 0: 'يوجد a وc.', 2: 'b أُعيدت.', 3: 'ليس صفرًا.' } },
    { type: 'error', q: 'ما الخطأ هنا؟', code: String.raw`unique_ptr<int> a = make_unique<int>(1);
unique_ptr<int> b = a;`,
      options: ['نسخ unique_ptr ممنوع', 'لأن int', 'لأن make_unique', 'لا خطأ'], answer: 0,
      explain: 'يلزم <code>std::move</code>.',
      wrong: { 1: 'ليس السبب.', 2: 'ليس السبب.', 3: 'خطأ ترجمة.' } },
    { type: 'complete', q: 'أكمل لنقل الملكية.', code: 'auto b = std::______(a);', accepted: ['move'],
      explain: '<code>std::move</code>.' },
    { type: 'analysis', q: 'ما فائدة <code>weak_ptr</code>؟',
      options: ['مراقبة دون منع الحذف وكسر الدورات', 'تسريع shared_ptr', 'تحويل لمؤشر خام', 'منع النسخ'], answer: 0,
      explain: 'لا يزيد العدّاد.',
      wrong: { 1: 'لا.', 2: 'لا.', 3: 'لا.' } },
    { type: 'thinking', q: 'ماذا يعبّر توقيع <code>void f(unique_ptr&lt;T&gt;)</code>؟',
      options: ['f تستلم الملكية', 'f تستعير', 'f تنسخ', 'f ساكنة'], answer: 0,
      explain: 'الملكية تنتقل للدالة.',
      wrong: { 1: 'الاستعارة بمرجع.', 2: 'لا نسخ.', 3: 'لا.' } }
  ]
};
