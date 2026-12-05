/* Module 05 — Lesson 10: Composition */
window.LESSONS['m5-l10'] = {
  ar: 'التركيب (Composition)',
  meta: { min: 40, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'السيارة <em>تملك</em> محركها: لا معنى للمحرك الخاص بهذه السيارة بدونها، وإذا دُمّرت السيارة دُمّر معها. الغرفة جزء من البيت، والصفحة جزء من الكتاب. هذه علاقة أقوى من التجميع تسمى <em>التركيب</em> (<span class="en">Composition</span>): الكل <strong>يملك</strong> أجزاءه ملكية حصرية ويتحكم في عمرها.' },
      { t: 'p', h: 'في C++ التركيب هو الأبسط والأكثر طبيعية: الجزء <strong>عضو بالقيمة</strong> داخل الكل، فيُبنى معه ويُدمَّر معه تلقائيًا دون أي <code>new/delete</code>.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['تعريف التركيب (<span class="en">composition</span>) وصلته بالملكية.', 'تمثيله بأعضاء بالقيمة أو <code>unique_ptr</code>.', 'فهم ترتيب بناء وتدمير الأجزاء والكل.', 'تمرير معاملات المُنشئ للأجزاء عبر قائمة التهيئة.', 'الإنشاء والإتلاف التلقائي دون destructor يدوي.', 'التمييز بينه وبين التجميع.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'def', term: 'التركيب (Composition)', h: 'علاقة «كل ← أجزاء» يملك فيها الكل أجزاءه ملكية حصرية؛ تُبنى معه وتُدمَّر معه ولا توجد بدونه.' },
      { t: 'table', cap: 'تمثيل التركيب', head: ['الطريقة', 'متى؟'], rows: [
        ['عضو بالقيمة', 'الجزء دائمًا موجود وحجمه معروف (الأفضل)'],
        ['<code>unique_ptr&lt;T&gt;</code>', 'جزء اختياري أو متعدد الأشكال أو كبير'],
        ['<code>vector&lt;T&gt;</code> بالقيمة', 'أجزاء متعددة يملكها الكل']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'ترتيب البناء: الأجزاء (بترتيب إعلانها) ثم جسم مُنشئ الكل. ترتيب التدمير: العكس تمامًا.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'عضو بالقيمة' },
      { t: 'code', level: 'BASIC', title: 'سيارة ومحركها', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Engine {
    int hp_;
public:
    explicit Engine(int hp) : hp_(hp) { cout << "Engine(" << hp_ << ")" << endl; }
    ~Engine() { cout << "~Engine" << endl; }
    int hp() const { return hp_; }
};

class Car {
    string model_;
    Engine engine_;                       // composition: owned by value
public:
    Car(string m, int hp) : model_(std::move(m)), engine_(hp) { cout << "Car " << model_ << endl; }
    ~Car() { cout << "~Car" << endl; }
};

int main() {
    Car c("Sedan", 150);
}`,
        output: 'Engine(150)\nCar Sedan\n~Car\n~Engine',
        steps: ['المحرك يُبنى أولًا قبل جسم مُنشئ السيارة.', 'عند نهاية <code>main</code> تُدمَّر السيارة ثم محركها.', 'الناتج: <code>Engine(150)</code> و<code>Car Sedan</code> و<code>~Car</code> و<code>~Engine</code>.'],
        why: 'لا حاجة لـ <code>new</code> أو <code>delete</code>: اللغة تتكفل.' },
      { t: 'h3', h: 'ترتيب البناء حسب الإعلان' },
      { t: 'code', level: 'INTERMEDIATE', title: 'ترتيب الإعلان هو الأهم', code: String.raw`#include <iostream>
using namespace std;

struct Part {
    const char* n;
    explicit Part(const char* name) : n(name) { cout << "+" << n << " "; }
    ~Part() { cout << "-" << n << " "; }
};

class Whole {
    Part a_{"A"};
    Part b_{"B"};
    Part c_{"C"};
public:
    Whole() { cout << "[body] "; }
    ~Whole() { cout << "[~body] "; }
};

int main() {
    Whole w;
    cout << endl;
}`,
        output: '+A +B +C [body] \n[~body] -C -B -A ',
        steps: ['الأجزاء تُبنى بترتيب إعلانها في الصنف: A ثم B ثم C.', 'ثم يُنفَّذ جسم المُنشئ.', 'التدمير بالعكس: جسم الهادم ثم C ثم B ثم A.'],
        why: 'تأكد من ترتيب الإعلان إذا كان جزء يعتمد على آخر.' },
      { t: 'h3', h: 'جزء اختياري بـ unique_ptr' },
      { t: 'code', level: 'ADVANCED', title: 'ملكية حصرية بمؤشر ذكي', code: String.raw`#include <iostream>
#include <memory>
#include <string>
using namespace std;

class Battery {
    int mah_;
public:
    explicit Battery(int m) : mah_(m) {}
    int mah() const { return mah_; }
};

class Phone {
    string name_;
    unique_ptr<Battery> battery_;           // owned, optional
public:
    explicit Phone(string n) : name_(std::move(n)) {}
    void install(int mah) { battery_ = make_unique<Battery>(mah); }
    void remove() { battery_.reset(); }
    void status() const {
        cout << name_ << ": " << (battery_ ? to_string(battery_->mah()) + "mAh" : string("no battery")) << endl;
    }
};

int main() {
    Phone p("Nova");
    p.status();
    p.install(4500);
    p.status();
    p.remove();
    p.status();
}`,
        output: 'Nova: no battery\nNova: 4500mAh\nNova: no battery',
        steps: ['<code>unique_ptr</code> يملك البطارية ويحذفها تلقائيًا.', '<code>reset()</code> يدمّر الجزء فورًا.', 'الناتج: <code>no battery</code> ثم <code>4500mAh</code> ثم <code>no battery</code>.'],
        why: 'هذا تركيب لأن الهاتف يملك البطارية حصريًا، رغم أنها اختيارية.' },
      { t: 'h3', h: 'أجزاء متعددة مملوكة' },
      { t: 'code', level: 'ADVANCED', title: 'بيت وغرفه', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Room {
    string name_;
    double area_;
public:
    Room(string n, double a) : name_(std::move(n)), area_(a) {}
    double area() const { return area_; }
    const string& name() const { return name_; }
};

class House {
    vector<Room> rooms_;                    // owned by value
public:
    void addRoom(string n, double a) { rooms_.emplace_back(std::move(n), a); }
    double total() const { double t = 0; for (const Room& r : rooms_) t += r.area(); return t; }
    size_t count() const { return rooms_.size(); }
};

int main() {
    House h;
    h.addRoom("Living", 30.5);
    h.addRoom("Kitchen", 12);
    h.addRoom("Bedroom", 18);
    cout << h.count() << " rooms, " << h.total() << " m2" << endl;
}`,
        output: '3 rooms, 60.5 m2',
        steps: ['<code>vector&lt;Room&gt;</code> بالقيمة: البيت يملك غرفه.', 'لا يمكن لغرفة أن تعيش بعد هدم البيت.', 'الناتج: <code>3 rooms, 60.5 m2</code>.'],
        why: 'الغرف ليست قابلة للمشاركة مع بيت آخر.' },
      { t: 'h3', h: 'تعمّق: النسخ في التركيب' },
      { t: 'p', h: 'لأن الجزء عضو بالقيمة، فنسخ الكل ينسخ أجزاءه نسخًا عميقًا بشكل طبيعي، وهذا فرق جوهري عن التجميع الذي ينسخ المؤشرات فقط.' },
      { t: 'code', level: 'ADVANCED', title: 'نسخ الكل ينسخ الأجزاء', code: String.raw`#include <iostream>
using namespace std;

struct Counter { int n = 0; };

class Machine {
public:
    Counter c;                              // composed (public only for the demo)
};

int main() {
    Machine a;
    a.c.n = 5;
    Machine b = a;                          // copies the part as well
    b.c.n = 99;
    cout << a.c.n << " " << b.c.n << endl;
}`,
        output: '5 99',
        steps: ['النسخة <code>b</code> لها <code>Counter</code> خاص بها.', 'تعديل <code>b.c.n</code> لا يمس <code>a</code>.', 'الناتج: <code>5 99</code>.'],
        why: 'في التجميع بالمؤشرات كانت النسختان ستشيران لنفس الجزء.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm5a-relations', title: 'التركيب (Composition)', cap: 'المعين المملوء: الجزء ملك حصري للكل ويُدمَّر معه.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'كتاب وصفحاته', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Page {
    int no_;
    string text_;
public:
    Page(int n, string t) : no_(n), text_(std::move(t)) {}
    int no() const { return no_; }
    const string& text() const { return text_; }
};

class Book {
    string title_;
    vector<Page> pages_;
public:
    explicit Book(string t) : title_(std::move(t)) {}
    void write(string text) { pages_.emplace_back(static_cast<int>(pages_.size()) + 1, std::move(text)); }
    void print() const {
        cout << title_ << " (" << pages_.size() << " pages)" << endl;
        for (const Page& p : pages_) cout << "  p" << p.no() << ": " << p.text() << endl;
    }
};

int main() {
    Book b("Notes");
    b.write("Intro");
    b.write("Details");
    b.print();
}`,
        output: 'Notes (2 pages)\n  p1: Intro\n  p2: Details',
        steps: ['الصفحات تُنشأ داخل الكتاب ولا توجد خارجه.', 'حذف الكتاب يحذف صفحاته.'],
        why: 'هذا تركيب نموذجي.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'التركيب مقابل التجميع', head: ['', 'تركيب', 'تجميع'], rows: [
        ['الملكية', 'حصرية', 'غير حصرية'],
        ['عمر الجزء', 'مرتبط بالكل', 'مستقل'],
        ['التخزين', 'قيمة / unique_ptr', 'مؤشر / مرجع'],
        ['destructor يدوي', 'لا', 'لا'],
        ['نسخ الكل', 'ينسخ الأجزاء', 'ينسخ المؤشرات']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'car', t: 'سيارة', h: 'محرك وعجلات تُبنى معها وتُدمَّر معها.' },
        { ic: 'house', t: 'بيت', h: 'غرف لا توجد بدونه.' },
        { ic: 'book', t: 'كتاب', h: 'صفحات تابعة له.' },
        { ic: 'phone', t: 'هاتف', h: 'بطارية وشاشة مملوكتان.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Car {
    Engine* engine_ = new Engine(150);   // ✗ تسريب بدون delete`, why: 'ملكية يدوية بلا destructor.', right: String.raw`class Car {
    Engine engine_{150};   // ✓ بالقيمة`, avoid: 'فضّل العضو بالقيمة.' },
      { t: 'fix', wrong: String.raw`class Car {
    Engine& engine_;     // ✗ هذا ليس تركيبًا`, why: 'المرجع يعني الجزء موجود خارجًا.', right: String.raw`Engine engine_;   // ✓`, avoid: 'التركيب = ملكية بالقيمة.' },
      { t: 'fix', wrong: String.raw`class A {
    Part b_{"B"};   // يُبنى أولًا؟
    Part a_{"A"};
public:
    A() : a_("A"), b_("B") {}   // ✗ الترتيب المكتوب لا يغيّر الفعلي`, why: 'الترتيب الفعلي هو ترتيب الإعلان.', right: String.raw`// رتّب الإعلان كما تريد البناء`, avoid: 'رتب الأعضاء في التعريف.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['اجعل الجزء عضوًا بالقيمة كلما أمكن.', 'استعمل <code>unique_ptr</code> للجزء الاختياري أو متعدد الأشكال.', 'لا تكتب <code>new/delete</code> للأجزاء.', 'رتّب إعلان الأعضاء بحسب الاعتماد.', 'اترك destructor الافتراضي ما لم تحتج غيره.', 'استعمل قائمة التهيئة لتمرير معاملات الأجزاء.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['التركيب: الكل يملك أجزاءه حصريًا.', 'تُبنى الأجزاء قبل الكل وتُدمَّر بعده.', 'التخزين بالقيمة هو الأصل.', '<code>unique_ptr</code> للجزء الاختياري.', 'نسخ الكل ينسخ أجزاءه.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الآن نضع العلاقات الثلاث جنبًا إلى جنب لنعرف كيف نختار. الدرس القادم: <span class="en">Association vs Aggregation vs Composition</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>Laptop</code> يملك <code>Battery</code> بالقيمة واطبع <code>Laptop 60Wh</code>.',
      hint: 'العضو بالقيمة.',
      solution: { h: 'الناتج <code>Laptop 60Wh</code>.', code: String.raw`#include <iostream>
using namespace std;

class Battery {
    int wh_;
public:
    explicit Battery(int w) : wh_(w) {}
    int wh() const { return wh_; }
};

class Laptop {
    Battery b_;
public:
    explicit Laptop(int wh) : b_(wh) {}
    void print() const { cout << "Laptop " << b_.wh() << "Wh" << endl; }
};

int main() { Laptop(60).print(); }` } },
    { type: 'practical', level: 'متوسط',
      q: 'اطبع ترتيب البناء والتدمير لصنف <code>Box</code> يملك جزأين <code>X</code> ثم <code>Y</code>.',
      hint: 'ترتيب الإعلان.',
      solution: { h: 'الناتج <code>+X +Y [Box] [~Box] -Y -X</code>.', code: String.raw`#include <iostream>
using namespace std;

struct X { X() { cout << "+X "; } ~X() { cout << "-X "; } };
struct Y { Y() { cout << "+Y "; } ~Y() { cout << "-Y "; } };

class Box {
    X x_;
    Y y_;
public:
    Box() { cout << "[Box] "; }
    ~Box() { cout << "[~Box] "; }
};

int main() {
    { Box b; }
    cout << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا يُعد <code>vector&lt;Room&gt;</code> داخل <code>House</code> تركيبًا بينما <code>vector&lt;Room*&gt;</code> قد لا يكون؟',
      hint: 'من يملك الغرف؟',
      solution: { h: 'بالقيمة يملك البيت الغرف فتموت معه. أما المؤشرات الخام فلا تحدد المالك؛ قد يكون التجميع إلا لو حذفها البيت صراحة أو استعمل <code>unique_ptr</code>.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما أبسط تمثيل للتركيب؟',
      options: ['مؤشر خام', 'عضو بالقيمة', 'متغير ساكن', 'مرجع'], answer: 1,
      explain: 'يُبنى ويُدمَّر مع الكل تلقائيًا.',
      wrong: { 0: 'يحتاج إدارة يدوية.', 2: 'لا.', 3: 'يعني جزءًا خارجيًا.' } },
    { type: 'mcq', q: 'ما ترتيب تدمير الأجزاء؟',
      options: ['بنفس ترتيب البناء', 'عكس ترتيب البناء', 'عشوائي', 'لا تُدمَّر'], answer: 1,
      explain: 'العكس تمامًا.',
      wrong: { 0: 'العكس.', 2: 'محدد.', 3: 'تُدمَّر.' } },
    { type: 'tf', q: 'نسخ الكل في التركيب ينسخ الأجزاء.', answer: true,
      explain: 'لأنها أعضاء بالقيمة.' },
    { type: 'tf', q: 'الجزء في التركيب يعيش بعد زوال الكل.', answer: false,
      explain: 'يُدمَّر معه.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct P { P() { cout << "p"; } ~P() { cout << "q"; } };
struct W {
    P x;
    W() { cout << "w"; }
    ~W() { cout << "v"; }
};
int main() { { W w; } cout << endl; }`,
      options: ['pwvq', 'wpqv', 'pwqv', 'wvpq'], answer: 0,
      explain: 'يُبنى P ثم W، ويُدمَّر W (v) ثم P (q).',
      wrong: { 1: 'الجزء يسبق.', 2: 'الهادم يسبق.', 3: 'الجزء يسبق.' } },
    { type: 'error', q: 'ما مشكلة هذا الكود؟', code: String.raw`class Car {
    Engine* e_ = new Engine(1);
};`,
      options: ['تسريب لأن لا delete', 'لأن Engine', 'لأن new', 'لا مشكلة'], answer: 0,
      explain: 'ملكية يدوية بلا destructor.',
      wrong: { 1: 'ليس السبب.', 2: 'ليس السبب.', 3: 'تسريب.' } },
    { type: 'complete', q: 'أكمل لتمثيل ملكية حصرية لجزء اختياري.', code: '________<Battery> battery_;', accepted: ['unique_ptr'],
      explain: '<code>unique_ptr</code>.' },
    { type: 'analysis', q: 'لماذا لا نحتاج destructor يدويًا في التركيب بالقيمة؟',
      options: ['لأن الأجزاء تُدمَّر تلقائيًا مع الكل', 'لأن C++ لا تهتم', 'لأنها ساكنة', 'لأنها const'], answer: 0,
      explain: 'RAII.',
      wrong: { 1: 'لا.', 2: 'لا.', 3: 'لا.' } },
    { type: 'thinking', q: 'متى نختار <code>unique_ptr</code> بدل العضو بالقيمة؟',
      options: ['حين يكون الجزء اختياريًا أو متعدد الأشكال', 'دائمًا', 'أبدًا', 'حين لا يكون له مُنشئ'], answer: 0,
      explain: 'لأن العضو بالقيمة إلزامي ومحدد النوع.',
      wrong: { 1: 'لا.', 2: 'لا.', 3: 'لا.' } }
  ]
};
