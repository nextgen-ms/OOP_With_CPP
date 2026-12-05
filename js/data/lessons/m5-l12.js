/* Module 05 — Lesson 12: Object Relationships */
window.LESSONS['m5-l12'] = {
  ar: 'العلاقات بين الكائنات (Object Relationships)',
  meta: { min: 45, level: 'متقدم' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'الأنظمة الحقيقية ليست علاقة واحدة بين صنفين، بل <strong>شبكة</strong> من العلاقات: طلب له عميل (ارتباط) وله بنود (تركيب) ويشير إلى منتجات (تجميع/ارتباط). في هذا الدرس نركّب العلاقات معًا في نموذج صغير ونتتبع كيف تتفاعل: الإنشاء، التنقل بين الكائنات، الاتساق، والتدمير.' },
      { t: 'p', h: 'الهدف: أن تقرأ مخطط كائنات وتحوّله إلى كود سليم، وتعرف أين تقع المسؤوليات.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['ربط عدة أصناف بعلاقات متنوعة في نظام واحد.', 'التنقل بين الكائنات عبر العلاقات (<span class="en">navigation</span>).', 'الحفاظ على الاتساق بين طرفي العلاقة.', 'تحديد من يُنشئ الكائنات ومن يقتصر على استعمالها.', 'تجنب الدورات في الملكية.', 'تمثيل العلاقات الاختيارية بـ <code>nullptr</code>.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'عناصر وصف العلاقة', head: ['العنصر', 'سؤال', 'مثال'], rows: [
        ['الاتجاه', 'من يعرف من؟', 'الطلب يعرف العميل، والعميل لا يعرف طلباته'],
        ['الكثرة', 'كم؟', 'عميل واحد لطلبات كثيرة'],
        ['الملكية', 'من يملك؟', 'الطلب يملك بنوده'],
        ['الاختيارية', 'هل يجوز عدمها؟', 'الطلب قد لا يملك كوبون خصم']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'اكتب لكل علاقة: <strong>الاتجاه والكثرة والملكية</strong>. إذا لم تستطع أن تجيب عن الثلاثة فالتصميم غير مكتمل.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'نظام طلبات صغير' },
      { t: 'p', h: 'النظام: <code>Customer</code> (يعيش مستقلًا)، <code>Product</code> (في كتالوج مستقل)، <code>Order</code> (يشير للعميل ويملك البنود)، <code>OrderLine</code> (جزء من الطلب يشير للمنتج).' },
      { t: 'code', level: 'BASIC', title: 'تعريف الأصناف والعلاقات', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Customer { string name; };
struct Product  { string title; double price; };

class OrderLine {
    const Product* product_;          // association/aggregation: product lives in the catalog
    int qty_;
public:
    OrderLine(const Product& p, int q) : product_(&p), qty_(q) {}
    double total() const { return product_->price * qty_; }
    const Product& product() const { return *product_; }
    int qty() const { return qty_; }
};

class Order {
    const Customer* customer_;        // association
    vector<OrderLine> lines_;         // composition: lines belong to the order
public:
    explicit Order(const Customer& c) : customer_(&c) {}
    void add(const Product& p, int q) { lines_.emplace_back(p, q); }
    double total() const { double t = 0; for (const OrderLine& l : lines_) t += l.total(); return t; }
    void print() const {
        cout << customer_->name << ":" << endl;
        for (const OrderLine& l : lines_) cout << "  " << l.product().title << " x" << l.qty() << " = " << l.total() << endl;
        cout << "  total " << total() << endl;
    }
};

int main() {
    Customer c{"Nour"};
    Product pen{"Pen", 5}, book{"Book", 40};
    Order o(c);
    o.add(pen, 4);
    o.add(book, 2);
    o.print();
}`,
        output: 'Nour:\n  Pen x4 = 20\n  Book x2 = 80\n  total 100',
        steps: ['<code>Order</code> يشير للعميل (ارتباط) ويملك البنود (تركيب).', 'كل بند يشير لمنتج خارجي.', 'الإجمالي 4×5 + 2×40 = 100.'],
        why: 'ثلاث علاقات في ثلاثة أسطر: مؤشر، vector بالقيمة، مؤشر.' },
      { t: 'h3', h: 'التنقل بين الكائنات' },
      { t: 'code', level: 'INTERMEDIATE', title: 'من الطلب إلى المنتج إلى السعر', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Supplier { string name; };
struct Product  { string title; const Supplier* supplier; };

struct Line { const Product* product; };
struct Order { vector<Line> lines; };

int main() {
    Supplier s{"Delta"};
    Product p{"Cable", &s};
    Order o{{ {&p} }};
    // navigate: order -> line -> product -> supplier -> name
    cout << o.lines[0].product->supplier->name << endl;
}`,
        output: 'Delta',
        steps: ['التنقل يتبع المؤشرات خطوة خطوة.', 'سلسلة طويلة تعني اعتمادًا كبيرًا على بنية الآخرين (قانون ديميتر).', 'الناتج: <code>Delta</code>.'],
        why: 'اجعل الكائن يقدم دالة تعيد المطلوب بدل أن يتنقل المستدعي في السلسلة.' },
      { t: 'h3', h: 'العلاقة الثنائية والاتساق' },
      { t: 'code', level: 'ADVANCED', title: 'أب ← أبناء مع مؤشر للأب', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Folder;

class File {
    string name_;
    Folder* parent_ = nullptr;
    friend class Folder;
public:
    explicit File(string n) : name_(std::move(n)) {}
    const string& name() const { return name_; }
    Folder* parent() const { return parent_; }
};

class Folder {
    string name_;
    vector<File> files_;                  // composition
public:
    explicit Folder(string n) : name_(std::move(n)) {}
    File& add(string fname) {
        files_.emplace_back(std::move(fname));
        files_.back().parent_ = this;     // keep the back-link consistent
        return files_.back();
    }
    const string& name() const { return name_; }
    size_t size() const { return files_.size(); }
};

int main() {
    Folder docs("Docs");
    docs.add("notes.txt");
    File& f = docs.add("cv.txt");      // take the reference after the last add
    cout << f.parent()->name() << " " << docs.size() << endl;
}`,
        output: 'Docs 2',
        steps: ['<code>Folder</code> يملك ملفاته (تركيب) والملف يعرف أباه (ارتباط).', '<code>add</code> تضبط الرابط العكسي دائمًا فلا يختل الاتساق.', 'أخذنا المرجع <code>f</code> بعد آخر إضافة، لأن إضافة عنصر قد تُعيد توزيع الـ vector فتُبطل المراجع القديمة.', 'الناتج: <code>Docs 2</code>.'],
        why: 'الصداقة هنا مبررة لأن Folder وFile صُمما معًا.' },
      { t: 'h3', h: 'منع الدورات في الملكية' },
      { t: 'callout', k: 'warn', title: 'تنبيه', h: 'لو امتلك كل من <code>A</code> و<code>B</code> الآخر بالقيمة فلا يمكن حتى تعريف الصنفين (حجم لا نهائي). ولو امتلكاه عبر <code>shared_ptr</code> لتكوّنت دورة فلا يُحرَّر أحدهما أبدًا. اجعل اتجاه الملكية واحدًا، والاتجاه العكسي مؤشرًا غير مالك.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm5a-ownership', title: 'من يملك من؟', cap: 'الملكية في اتجاه واحد (خط ممتلئ)، والرابط العكسي مؤشر غير مالك.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'مدرسة: فصول وطلاب ومعلمون', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Student { string name; };

class Teacher {
    string name_;
public:
    explicit Teacher(string n) : name_(std::move(n)) {}
    const string& name() const { return name_; }
};

class Classroom {
    string id_;
    const Teacher* teacher_;                   // association (optional)
    vector<const Student*> students_;          // aggregation
public:
    explicit Classroom(string id) : id_(std::move(id)), teacher_(nullptr) {}
    void assign(const Teacher& t) { teacher_ = &t; }
    void enroll(const Student& s) { students_.push_back(&s); }
    void print() const {
        cout << id_ << " | teacher: " << (teacher_ ? teacher_->name() : string("none"))
             << " | students: " << students_.size() << endl;
    }
};

int main() {
    Student a{"Ali"}, b{"Dalia"};
    Teacher t("Ms. Heba");
    Classroom c("6B");
    c.print();
    c.assign(t);
    c.enroll(a); c.enroll(b);
    c.print();
}`,
        output: '6B | teacher: none | students: 0\n6B | teacher: Ms. Heba | students: 2',
        steps: ['المعلم اختياري: <code>nullptr</code> قبل التعيين.', 'الطلاب تجميع، والمعلم ارتباط.', 'الناتج: <code>6B | teacher: none | students: 0</code> ثم <code>6B | teacher: Ms. Heba | students: 2</code>.'],
        why: 'اختيارية العلاقة تُمثَّل بالمؤشر القابل للفراغ.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'قرارات التصميم', head: ['القرار', 'الخيارات', 'المعيار'], rows: [
        ['من يُنشئ؟', 'المالك أو مصنع خارجي', 'من يتحكم في العمر'],
        ['الاتجاه', 'أحادي أو ثنائي', 'هل يحتاج الطرفان المعرفة؟'],
        ['التنقل', 'مباشر أو عبر دوال', 'تقليل الاعتماد (Law of Demeter)'],
        ['الاتساق', 'دالة واحدة تحدّث الطرفين', 'تجنب التحديث اليدوي']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'shop', t: 'متجر', h: 'طلب ← عميل، بنود ← منتج.' },
        { ic: 'fs', t: 'ملفات', h: 'مجلد ← ملفات، ملف ← أب.' },
        { ic: 'school', t: 'مدرسة', h: 'فصل ← معلم، طلاب.' },
        { ic: 'game', t: 'لعبة', h: 'عالم ← كيانات ← مكونات.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`o.lines[0].product->supplier->name   // ✗ سلسلة طويلة في كل مكان`, why: 'اعتماد على بنية داخلية بعيدة.', right: String.raw`o.supplierName(0)   // ✓ دالة تخفي المسار`, avoid: 'اطلب من الكائن بدل أن تتنقل داخله.' },
      { t: 'fix', wrong: String.raw`files_.back().parent_ = nullptr;   // ✗ نسيان ضبط الأب`, why: 'اختلال الرابط العكسي.', right: String.raw`files_.back().parent_ = this;   // ✓ داخل دالة الإضافة`, avoid: 'وحّد التحديث في دالة واحدة.' },
      { t: 'fix', wrong: String.raw`class A { shared_ptr<B> b_; };
class B { shared_ptr<A> a_; };   // ✗ دورة`, why: 'لن يتحرر الكائنان أبدًا.', right: String.raw`class B { A* a_; };   // ✓ أو weak_ptr`, avoid: 'الاتجاه العكسي غير مالك.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['ارسم العلاقات قبل الكتابة: اتجاه، كثرة، ملكية.', 'اجعل الملكية في اتجاه واحد.', 'الرابط العكسي مؤشر غير مالك.', 'حدّث الطرفين في دالة واحدة.', 'قلل سلاسل التنقل الطويلة.', 'مثّل الاختيارية بمؤشر قابل للفراغ.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الأنظمة شبكة علاقات وليست علاقة واحدة.', 'لكل علاقة: اتجاه وكثرة وملكية.', 'الاتساق بين الطرفين مسؤولية دالة واحدة.', 'الملكية بلا دورات.', 'التنقل الطويل يزيد الاعتماد.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'سؤال الملكية يستحق درسًا مستقلًا. الدرس القادم: <span class="en">Object Ownership</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'أنشئ <code>Customer</code> و<code>Order</code> يشير إليه وأطبع <code>Order for Nour</code>.',
      hint: 'مؤشر ثابت.',
      solution: { h: 'الناتج <code>Order for Nour</code>.', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Customer { string name; };

class Order {
    const Customer* c_;
public:
    explicit Order(const Customer& c) : c_(&c) {}
    void print() const { cout << "Order for " << c_->name << endl; }
};

int main() {
    Customer c{"Nour"};
    Order(c).print();
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'أضف إلى <code>Order</code> دالة <code>itemCount()</code> تعيد عدد البنود، وجرّبها مع بندين.',
      hint: 'vector بالقيمة.',
      solution: { h: 'الناتج <code>2</code>.', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

struct Line { int qty; };

class Order {
    vector<Line> lines_;
public:
    void add(int q) { lines_.push_back({q}); }
    size_t itemCount() const { return lines_.size(); }
};

int main() {
    Order o;
    o.add(1); o.add(3);
    cout << o.itemCount() << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا يُفضَّل أن يكون مؤشر <code>File</code> إلى أبيه <code>Folder*</code> خامًا وليس <code>shared_ptr</code>؟',
      hint: 'تجنب الدورات.',
      solution: { h: 'لأن Folder يملك Files، فلو امتلك File أباه عبر shared_ptr لتكوّنت دورة ملكية ولن يُحرَّر أي منهما. المؤشر الخام غير المالك يحل المشكلة.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما العناصر الثلاثة لوصف أي علاقة؟',
      options: ['الاتجاه والكثرة والملكية', 'الاسم والنوع والحجم', 'public وprivate وprotected', 'القيمة والمرجع والمؤشر'], answer: 0,
      explain: 'ثلاثة أسئلة.',
      wrong: { 1: 'لا.', 2: 'لا.', 3: 'لا.' } },
    { type: 'mcq', q: 'كيف نمثل علاقة اختيارية؟',
      options: ['مؤشر قابل للفراغ', 'مرجع', 'متغير ساكن', 'ثابت'], answer: 0,
      explain: '<code>nullptr</code> يعني لا علاقة.',
      wrong: { 1: 'المرجع إلزامي.', 2: 'لا.', 3: 'لا.' } },
    { type: 'tf', q: 'يمكن أن يملك كل من A وB الآخر بالقيمة.', answer: false,
      explain: 'حجم لا نهائي.' },
    { type: 'tf', q: 'الرابط العكسي من الجزء إلى الكل يجب أن يكون مؤشرًا غير مالك.', answer: true,
      explain: 'تجنب الدورات.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
#include <vector>
using namespace std;
struct L { int q; double p; };
int main() {
    vector<L> ls{{2, 5.0}, {1, 10.0}, {3, 2.0}};
    double t = 0;
    for (auto& l : ls) t += l.q * l.p;
    cout << t << endl;
}`,
      options: ['26', '20', '30', '36'], answer: 0,
      explain: '10 + 10 + 6 = 26.',
      wrong: { 1: 'ناقص.', 2: 'زائد.', 3: 'زائد.' } },
    { type: 'error', q: 'ما الخطأ هنا؟', code: String.raw`class A { shared_ptr<B> b_; };
class B { shared_ptr<A> a_; };`,
      options: ['دورة ملكية: لا يُحرَّر أي منهما', 'لأن shared_ptr', 'لأن class', 'لا خطأ'], answer: 0,
      explain: 'عدّاد المراجع لا يصل إلى صفر.',
      wrong: { 1: 'ليس السبب.', 2: 'ليس السبب.', 3: 'تسريب.' } },
    { type: 'complete', q: 'أكمل: يضبط الرابط العكسي بقيمة <code>______</code>.', code: 'files_.back().parent_ = ______;', accepted: ['this'],
      explain: '<code>this</code> هو الفولدر الحالي.' },
    { type: 'analysis', q: 'لماذا نخفي مسار التنقل بدالة؟',
      options: ['لتقليل الاعتماد على البنية الداخلية', 'للسرعة', 'لإخفاء الأخطاء', 'لأنها ساكنة'], answer: 0,
      explain: 'قانون ديميتر.',
      wrong: { 1: 'لا.', 2: 'لا.', 3: 'لا.' } },
    { type: 'thinking', q: 'ما فائدة تحديث الطرفين في دالة واحدة؟',
      options: ['ضمان الاتساق بين الرابطين', 'تسريع البرنامج', 'تقليل الذاكرة', 'منع النسخ'], answer: 0,
      explain: 'دالة واحدة مسؤولة.',
      wrong: { 1: 'لا.', 2: 'لا.', 3: 'لا.' } }
  ]
};
