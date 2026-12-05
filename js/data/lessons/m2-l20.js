/* Module 02 — Lesson 20: Practical Class Design */
window.LESSONS['m2-l20'] = {
  ar: 'تصميم Classes عملية: Student و BankAccount و Product و Employee و Rectangle',
  meta: { min: 32, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'تعلمنا في هذه الوحدة كل أدوات الـ class: الأعضاء، والـ constructors، والـ <code>const</code>، والتغليف، وتنظيم الملفات. المهارة الآن هي <strong>جمعها في تصميم سليم</strong>. التصميم الجيد لا يعني كثرة الدوال؛ يعني أن الكائن لا يمكن أن يصل إلى حالة خاطئة مهما استخدمه الآخرون.' },
      { t: 'p', h: 'سنبني خمسة classes صغيرة تتكرر في كل كتاب وكل مشروع: <span class="en">Student</span> و<span class="en">BankAccount</span> و<span class="en">Product</span> و<span class="en">Employee</span> و<span class="en">Rectangle</span>. في كل واحد نسأل نفس الأسئلة: ما حالته؟ ما القاعدة التي يجب أن تبقى صحيحة؟ ما الواجهة الأقل التي تكفي؟' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'تحديد <span class="en">invariant</span> لكل class قبل كتابة أي دالة.',
        'تصميم واجهة صغيرة تحمي الحالة: حقول private ودوال تتحقق وتعيد نجاحًا أو فشلًا.',
        'قراءة مخطط <span class="en">UML</span> بسيط (الاسم، الحقول، الدوال، علامات <code>+</code> و<code>-</code>) وتحويله إلى كود.',
        'تطبيق التصميم على خمسة أمثلة: Student وBankAccount وProduct وEmployee وRectangle.',
        'استخدام قائمة تحقق (<span class="en">design checklist</span>) لمراجعة أي class قبل اعتماده.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'الـ Invariant أولًا' },
      { t: 'def', term: 'Invariant', h: 'شرط يجب أن يكون صحيحًا للكائن <strong>طوال حياته</strong>: بعد الإنشاء، وقبل أي استدعاء لدالة عامة وبعده. مثال: رصيد الحساب لا يقل عن صفر.' },
      { t: 'p', h: 'الـ constructor مسؤول عن <strong>إقامة</strong> الـ invariant، وكل دالة عامة مسؤولة عن <strong>الحفاظ</strong> عليه. ولأن الحقول private فلا يستطيع أحد من الخارج كسره. بهذا يصبح فحص الصحة مرة واحدة داخل الـ class بدل تكراره في كل مكان يستخدمه.' },
      { t: 'h3', h: 'قراءة مخطط UML المبسط' },
      { t: 'p', h: 'يُرسم الـ class كمستطيل من ثلاثة أقسام: الاسم، ثم الحقول، ثم الدوال. العلامة <code>-</code> تعني private و<code>+</code> تعني public، ويأتي النوع بعد النقطتين: <code>- balance : double</code> أو <code>+ withdraw(x) : bool</code>.' },
      { t: 'table', head: ['الرمز', 'المعنى', 'مثال'], rows: [
        ['<code>-</code>', 'private', '<code>- gpa : double</code>'],
        ['<code>+</code>', 'public', '<code>+ print() const</code>'],
        ['<code>: type</code>', 'نوع الحقل أو نوع إرجاع الدالة', '<code>+ deposit(x) : bool</code>'],
        ['<code>const</code> بعد القوسين', 'دالة لا تعدّل الحالة', '<code>+ area() const</code>']
      ]},
      { t: 'h3', h: 'الأسئلة التي تسبق كل class' },
      { t: 'ul', items: [
        'ما الحقول التي تمثل حالته؟ (أقلّ ما يلزم.)',
        'ما الـ invariant؟ ماذا يحدث إذا حاول أحدهم تجاوزه: إهمال، تصحيح، أم رفض وإرجاع <code>false</code>؟',
        'ما الذي يحتاج المستخدم فعله؟ هذه هي الدوال العامة، وما عداها يبقى private.',
        'أي الدوال لا تعدّل الحالة؟ تُوسَم <code>const</code>.'
      ]}
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'الأصناف الخمسة وقواعدها' },
      { t: 'table', head: ['الـ class', 'الـ invariant', 'الدوال التي تحرسه'], rows: [
        ['<span class="en">Student</span>', 'المعدل بين 0 و4', '<code>setGpa(g)</code> ترفض ما خارج النطاق'],
        ['<span class="en">BankAccount</span>', 'الرصيد غير سالب', '<code>deposit</code> و<code>withdraw</code> تتحققان من المبلغ'],
        ['<span class="en">Product</span>', 'المخزون لا ينقص عن صفر', '<code>sell</code> ترفض الطلب الأكبر من المتاح'],
        ['<span class="en">Employee</span>', 'الراتب الأساسي غير سالب، والعلاوة بنسبة منطقية', '<code>raise</code> ترفض نسبة غير موجبة أو مبالغًا فيها'],
        ['<span class="en">Rectangle</span>', 'الأبعاد غير سالبة', 'الـ constructor و<code>scale</code>']
      ]},
      { t: 'callout', k: 'info', title: 'القيم المستخدمة أمثلة', h: 'حدود مثل «المعدل حتى 4» أو «العلاوة حتى 50 بالمئة» هنا قرارات تصميم للتدريب. في مشروع حقيقي يحددها من يملك المتطلبات (الجامعة أو الشركة أو البنك).' },
      { t: 'h3', h: 'ثلاث سياسات عند الفشل' },
      { t: 'ul', items: [
        '<strong>الرفض مع إرجاع bool</strong>: مناسب للعمليات التي قد تفشل بصورة عادية (سحب أكبر من الرصيد).',
        '<strong>التصحيح الصامت</strong> (clamp): مناسب للإنشاء حين نريد كائنًا صالحًا دائمًا، لكن وثّقه حتى لا يفاجأ المستخدم.',
        '<strong>الاستثناء (exception)</strong>: الأنسب لأخطاء البرمجة أو الحالات التي لا يمكن للمستدعي تجاهلها. سندرسها في وحدة الاستثناءات.'
      ]},
      { t: 'h3', h: 'قائمة التحقق قبل اعتماد أي class' },
      { t: 'table', head: ['السؤال', 'الإجابة المتوقعة'], rows: [
        ['هل الحقول private؟', 'نعم، إلا لو كان النوع بيانات سلبية فيكون struct'],
        ['هل الـ constructor يقيم الـ invariant؟', 'نعم، فلا يوجد كائن بحالة خاطئة'],
        ['هل كل دالة لا تعدّل الحالة <code>const</code>؟', 'نعم'],
        ['هل الواجهة العامة أصغر ما يمكن؟', 'نعم، لا getter ولا setter بلا حاجة'],
        ['هل تُرجع الدوال التي قد تفشل نتيجة واضحة؟', 'نعم (bool أو استثناء)'],
        ['هل الأسماء تعبّر عن السلوك لا عن التنفيذ؟', 'نعم: <code>withdraw</code> لا <code>setBalanceMinus</code>'],
        ['هل يمكن اختباره بسهولة؟', 'نعم: يمكن إنشاؤه وفحص حالته دون الاعتماد على شيء خارجي']
      ]}
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm2f-five-classes', title: 'الأصناف الخمسة في مخطط UML', cap: 'كل class: حالة private وواجهة عامة صغيرة، وكل واحد منها يحرس invariant واضحًا.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'Student: معدل لا يخرج عن 0 و4', code: String.raw`#include <iostream>
#include <string>
#include <utility>
using namespace std;

class Student {
    int id_;
    string name_;
    double gpa_ = 0;
public:
    Student(int id, string name, double gpa = 0)
        : id_(id), name_(move(name)) { setGpa(gpa); }

    bool setGpa(double g) {
        if (g < 0 || g > 4) return false;     // يحافظ على الـ invariant
        gpa_ = g;
        return true;
    }
    void print() const { cout << id_ << " " << name_ << " " << gpa_ << endl; }
};

int main() {
    Student s(1, "Sara", 3.5);
    s.print();
    cout << boolalpha << s.setGpa(5) << endl;  // مرفوض
    s.print();
    s.setGpa(3.9);
    s.print();
}`,
        output: '1 Sara 3.5\nfalse\n1 Sara 3.5\n1 Sara 3.9',
        steps: ['الحقول الثلاثة private، فلا يصل إليها أحد إلا عبر الواجهة.', 'الـ constructor يمرّر المعدل إلى <code>setGpa</code>، فنستعمل منطق التحقق نفسه عند الإنشاء وبعده.', '<code>setGpa(5)</code> تُرفض وتُرجع <code>false</code>، فيبقى المعدل 3.5.', '<code>setGpa(3.9)</code> مقبولة فتتغير القيمة.', '<code>print()</code> لا تعدّل الحالة فهي <code>const</code>.'],
        why: 'مكان واحد للتحقق من المعدل. لو استعملنا حقلًا عامًا لتكرر الفحص في كل مكان ولنسيه أحدهم.',
        notes: ['لا يوجد getter للمعدل لأننا لم نحتجه؛ أضفه فقط حين يظهر طلب فعلي.', 'إذا مرّرت معدلًا غير صالح للـ constructor يبقى المعدل 0؛ هذه سياسة يجب توثيقها.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'BankAccount: الرصيد لا ينزل تحت الصفر', code: String.raw`#include <iostream>
#include <string>
#include <utility>
using namespace std;

class BankAccount {
    string owner_;
    double balance_ = 0;
public:
    explicit BankAccount(string owner, double initial = 0)
        : owner_(move(owner)) {
        if (initial > 0) balance_ = initial;
    }

    bool deposit(double x) {
        if (x <= 0) return false;
        balance_ += x;
        return true;
    }
    bool withdraw(double x) {
        if (x <= 0 || x > balance_) return false;
        balance_ -= x;
        return true;
    }
    double balance() const { return balance_; }
    const string& owner() const { return owner_; }
};

int main() {
    BankAccount a("Omar", 100);
    cout << a.deposit(50) << " "        // 1
         << a.withdraw(500) << " "      // 0: أكبر من الرصيد
         << a.withdraw(30) << " "       // 1
         << a.balance() << endl;
    cout << a.deposit(-5) << " " << a.balance() << endl;
}`,
        output: '1 0 1 120\n0 120',
        steps: ['الـ constructor يرفض الرصيد الابتدائي السالب بترك الرصيد صفرًا.', '<code>deposit(50)</code> ينجح فيصبح 150، و<code>withdraw(500)</code> مرفوض لأنه أكبر من الرصيد.', '<code>withdraw(30)</code> ينجح فيصبح الرصيد 120.', '<code>deposit(-5)</code> مرفوض ولا يتغير الرصيد.', 'استخدمنا <code>cout</code> بسلسلة <code>&lt;&lt;</code> وهي تُقيَّم من اليسار لليمين منذ C++17.'],
        why: 'الواجهة تعبّر عن عمليات البنك (إيداع، سحب) لا عن تعديل رقم. لا يوجد <code>setBalance</code> لأنه سيفتح الباب لكسر الـ invariant.',
        notes: ['الرصيد النقدي الحقيقي يُخزَّن عادة كعدد صحيح بأصغر وحدة (مثل القروش) لتجنب أخطاء الفاصلة العائمة؛ استخدمنا double هنا للتبسيط.'] },
      { t: 'code', level: 'ADVANCED', title: 'Product و Employee: قواعد أعمال داخل الـ class', code: String.raw`#include <iostream>
#include <string>
#include <utility>
using namespace std;

class Product {
    string name_;
    double price_;
    int stock_;
public:
    Product(string name, double price, int stock)
        : name_(move(name)),
          price_(price < 0 ? 0 : price),
          stock_(stock < 0 ? 0 : stock) {}

    bool sell(int n) {
        if (n <= 0 || n > stock_) return false;
        stock_ -= n;
        return true;
    }
    void restock(int n) { if (n > 0) stock_ += n; }
    int stock() const { return stock_; }
    double stockValue() const { return price_ * stock_; }
};

class Employee {
    string name_;
    double base_;
    static constexpr double kTaxRate = 0.10;     // قيمة تدريبية
public:
    Employee(string name, double base)
        : name_(move(name)), base_(base < 0 ? 0 : base) {}

    bool raise(double pct) {
        if (pct <= 0 || pct > 50) return false;  // سياسة تدريبية
        base_ += base_ * pct / 100;
        return true;
    }
    double netSalary() const { return base_ * (1 - kTaxRate); }
    double base() const { return base_; }
};

int main() {
    Product p("Pen", 2.5, 10);
    cout << p.sell(3) << " " << p.sell(8) << " " << p.stock() << endl;
    p.restock(5);
    cout << p.stock() << " " << p.stockValue() << endl;

    Employee e("Huda", 1000);
    cout << e.raise(10) << " " << e.raise(80) << " "
         << e.base() << " " << e.netSalary() << endl;
}`,
        output: '1 0 7\n12 30\n1 0 1100 990',
        steps: ['<code>sell(3)</code> ينجح فيبقى 7، و<code>sell(8)</code> يُرفض لأنه أكبر من المتاح، فيبقى المخزون 7.', '<code>restock(5)</code> يضيف فيصبح 12، وقيمة المخزون 12 × 2.5 = 30.', '<code>raise(10)</code> يضيف 100 للراتب الأساسي فيصبح 1100، بينما <code>raise(80)</code> يُرفض بحسب سياسة الحد الأقصى.', 'الصافي = 1100 × 0.9 = 990.', 'الثابت <code>kTaxRate</code> داخل الـ class مشترك بين كل الكائنات ولا يُخزَّن في كل كائن.'],
        why: 'القاعدة (حد العلاوة، عدم بيع ما ليس موجودًا) تعيش داخل الـ class. أي شاشة أو أداة تستخدمه تلتزم بها دون تكرار.',
        notes: ['<code>static constexpr</code> داخل الـ class مسموح بلا تعريف إضافي منذ C++17.', 'لو تغيّرت نسبة الضريبة يكفي تعديل سطر واحد.'] },
      { t: 'code', level: 'ADVANCED', title: 'Rectangle: invariant في الإنشاء والتعديل', code: String.raw`#include <iostream>
using namespace std;

class Rectangle {
    double w_, h_;
public:
    Rectangle(double w, double h)
        : w_(w < 0 ? 0 : w), h_(h < 0 ? 0 : h) {}

    double area() const { return w_ * h_; }
    double perimeter() const { return 2 * (w_ + h_); }
    bool scale(double f) {
        if (f <= 0) return false;
        w_ *= f;
        h_ *= f;
        return true;
    }
};

int main() {
    Rectangle r(4, 5);
    cout << r.area() << " " << r.perimeter() << endl;
    cout << r.scale(2) << " " << r.area() << endl;
    cout << r.scale(-1) << " " << r.area() << endl;
    Rectangle bad(-3, 7);                        // يُصحَّح إلى 0 × 7
    cout << bad.area() << endl;
}`,
        output: '20 18\n1 80\n0 80\n0',
        steps: ['المساحة 4 × 5 = 20 والمحيط 2 × (4 + 5) = 18.', '<code>scale(2)</code> يضاعف البعدين فتصبح المساحة 8 × 10 = 80.', '<code>scale(-1)</code> مرفوض فلا يتغير شيء.', 'البعد السالب في الـ constructor يُصحَّح إلى 0، فتكون المساحة 0.'],
        why: 'حتى أبسط class له قاعدة. الدوال <code>area</code> و<code>perimeter</code> تفترض أن الأبعاد غير سالبة، وهذا الافتراض مضمون لأن الأبعاد private.',
        notes: ['لا نحتاج destructor ولا نسخًا مخصصًا هنا؛ الأعضاء أنواع بسيطة (قاعدة الصفر).'] },
      { t: 'code', level: 'REAL-WORLD', title: 'متجر صغير: Product و BankAccount معًا', code: String.raw`#include <iostream>
#include <string>
#include <utility>
#include <vector>
using namespace std;

class Product {
    string name_;
    double price_;
    int stock_;
public:
    Product(string name, double price, int stock)
        : name_(move(name)), price_(price < 0 ? 0 : price), stock_(stock < 0 ? 0 : stock) {}
    const string& name() const { return name_; }
    double price() const { return price_; }
    bool sell(int n) {
        if (n <= 0 || n > stock_) return false;
        stock_ -= n;
        return true;
    }
    int stock() const { return stock_; }
};

class Till {                                    // صندوق المتجر
    double cash_ = 0;
public:
    void receive(double x) { if (x > 0) cash_ += x; }
    double cash() const { return cash_; }
};

struct Request { size_t index; int qty; };       // بيانات سلبية: struct

int main() {
    vector<Product> shelf;
    shelf.emplace_back("Pen", 2.5, 10);
    shelf.emplace_back("Notebook", 4.0, 3);
    Till till;

    vector<Request> requests{{0, 4}, {1, 5}, {1, 3}, {0, 7}};
    for (const Request& r : requests) {
        Product& p = shelf[r.index];
        if (p.sell(r.qty)) {
            till.receive(p.price() * r.qty);
            cout << "sold " << r.qty << " " << p.name() << endl;
        } else {
            cout << "rejected " << r.qty << " " << p.name() << endl;
        }
    }
    cout << till.cash() << " " << shelf[0].stock() << " " << shelf[1].stock() << endl;
}`,
        output: 'sold 4 Pen\nrejected 5 Notebook\nsold 3 Notebook\nrejected 7 Pen\n22 6 0',
        steps: ['<code>Request</code> بيانات سلبية بلا invariant، فهو <code>struct</code>، بينما <code>Product</code> و<code>Till</code> classes تحرس حالتها.', 'بيع 4 أقلام ينجح (6 متبقية) ويدخل الصندوق 10، وطلب 5 دفاتر يُرفض لأن المتاح 3.', 'بيع 3 دفاتر ينجح فيدخل 12 ويصبح مخزونها 0، وطلب 7 أقلام يُرفض لأن المتاح 6.', 'مجموع الصندوق 10 + 12 = 22، والمخزون المتبقي 6 و0.'],
        why: 'هذه هي الفكرة: مجموعة classes صغيرة، كل واحد يحرس قاعدته، وبرنامج التطبيق يستخدم نتائج <code>bool</code> ليقرر. لا يوجد في <code>main</code> أي فحص للمخزون.',
        notes: ['<code>vector&lt;Product&gt;</code> يتطلب أن يكون النوع قابلًا للنسخ أو النقل، وهو كذلك لأن أعضاءه كذلك.', 'الدالة <code>emplace_back</code> تُنشئ العنصر مباشرة داخل الـ vector بتمرير معاملات الـ constructor.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'مقارنة تصميمين لحساب بنكي', head: ['الجانب', 'تصميم ضعيف (حقول عامة)', 'تصميم جيد (واجهة محمية)'], rows: [
        ['الحالة', '<code>double balance;</code> عامة', '<code>balance_</code> private'],
        ['من يتحقق من القاعدة؟', 'كل من يستخدم الـ class (وقد ينسى)', 'الـ class نفسه مرة واحدة'],
        ['إمكان الوصول لحالة خاطئة', 'ممكن (<code>a.balance = -999</code>)', 'مستحيل من الخارج'],
        ['تغيير التمثيل الداخلي لاحقًا', 'يكسر كل الكود المستخدم', 'يقتصر على الـ class'],
        ['إرجاع نتيجة الفشل', 'غير موجود', '<code>bool</code> من <code>withdraw</code>']
      ]},
      { t: 'table', cap: 'نمط الواجهة في الأصناف الخمسة', head: ['الـ class', 'دوال تغيّر الحالة', 'دوال const'], rows: [
        ['Student', 'setGpa', 'print'],
        ['BankAccount', 'deposit, withdraw', 'balance, owner'],
        ['Product', 'sell, restock', 'stock, stockValue'],
        ['Employee', 'raise', 'netSalary, base'],
        ['Rectangle', 'scale', 'area, perimeter']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'school', t: 'نظام جامعي', h: '<code>Student</code> يحرس المعدل والرقم الأكاديمي، وتبنى فوقه التسجيل والكشوف.' },
        { ic: 'bank', t: 'نظام مصرفي', h: '<code>BankAccount</code> هو النواة: كل ما فوقه (تحويل، كشف حساب) يعتمد على سلامة الرصيد.' },
        { ic: 'cart', t: 'متجر إلكتروني', h: '<code>Product</code> يمنع بيع ما ليس في المخزن، والسلة والطلبات تستخدم نتيجة <code>sell</code>.' },
        { ic: 'shapes', t: 'رسوميات وتصميم', h: '<code>Rectangle</code> وأشباهه: أبعاد صالحة دائمًا، فلا تحدث قسمة على صفر ولا مساحات سالبة.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Student {
public:
    int id;
    double gpa;                   // ✗ عام: يقبل 99 أو -5
};

int main() {
    Student s;
    s.gpa = 99;                   // لا شيء يمنع القيمة الخاطئة
}`, why: 'الحقل العام يعني أن كل سطر في البرنامج مسؤول عن التحقق من المعدل، وهذا لن يحدث. الـ invariant بلا حارس ليس invariant.', right: String.raw`class Student {
    int id_;
    double gpa_ = 0;
public:
    explicit Student(int id) : id_(id) {}
    bool setGpa(double g) {
        if (g < 0 || g > 4) return false;
        gpa_ = g;
        return true;
    }
};`, avoid: 'اجعل الحقل private وأتح التعديل عبر دالة تتحقق.' },
      { t: 'fix', wrong: String.raw`class BankAccount {
    double balance_ = 0;
public:
    double balance() const { return balance_; }
    void setBalance(double b) { balance_ = b; }   // ✗ setter أعمى
};`, why: 'الـ setter الذي يقبل أي قيمة يعيد الحقل العام بثوب آخر. العملية الحقيقية هي إيداع وسحب، لا «اكتب هذا الرقم».', right: String.raw`class BankAccount {
    double balance_ = 0;
public:
    double balance() const { return balance_; }
    bool deposit(double x)  { if (x <= 0) return false; balance_ += x; return true; }
    bool withdraw(double x) { if (x <= 0 || x > balance_) return false; balance_ -= x; return true; }
};`, avoid: 'اسم الدوال يعبّر عن عمليات المجال (deposit, withdraw, sell)، لا عن تعديل الحقول (set...).' },
      { t: 'fix', wrong: String.raw`class Rectangle {
    double w_, h_;
public:
    double area() { return w_ * h_; }   // ✗ نسينا const، وw_ و h_ غير مهيأتين
};

int main() {
    const Rectangle r;                  // ERROR: uninitialized const object
    std::cout << r.area();
}`, why: 'لا يوجد constructor يقيم الـ invariant، والأبعاد قيم عشوائية. كما أن <code>area</code> ليست <code>const</code>، فلا تُستدعى على كائن ثابت.', right: String.raw`class Rectangle {
    double w_, h_;
public:
    Rectangle(double w, double h) : w_(w < 0 ? 0 : w), h_(h < 0 ? 0 : h) {}
    double area() const { return w_ * h_; }
};`, avoid: 'اكتب constructor يهيّئ كل الحقول، ووسم <code>const</code> على كل دالة لا تعدّل الحالة.' },
      { t: 'fix', wrong: String.raw`class Employee {
    double base_;
public:
    Employee(double b) : base_(b) {}
    double& base() { return base_; }   // ✗ يعيد مرجعًا للحقل الخاص
};

Employee e(1000);
e.base() = -50;                        // كُسر الـ invariant من الخارج`, why: 'إرجاع مرجع غير ثابت إلى حقل خاص يمنح الخارج وصولًا للكتابة، فيفقد التغليف معناه.', right: String.raw`class Employee {
    double base_;
public:
    explicit Employee(double b) : base_(b < 0 ? 0 : b) {}
    double base() const { return base_; }   // ✓ بالقيمة
};`, avoid: 'أرجع القيم الصغيرة بالقيمة، والكبيرة بمرجع <code>const&amp;</code>، ولا تُرجع مرجعًا قابلًا للتعديل إلى حقل خاص.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'ابدأ بكتابة الـ invariant في جملة، ثم صمّم الـ constructor والدوال حولها.',
        'الحقول private، والواجهة العامة بقدر الحاجة فقط.',
        'سمِّ الدوال بأفعال المجال: <code>deposit</code> و<code>sell</code> و<code>raise</code> لا <code>setX</code>.',
        'كل دالة لا تعدّل الحالة تُوسَم <code>const</code>.',
        'الدالة التي قد تفشل بصورة طبيعية تُرجع <code>bool</code> أو تحمل خطأ واضحًا، ولا تفشل بصمت.',
        'وثّق سياسة التصحيح (clamp) في أي constructor يعدّل القيمة بدل أن يرفضها.',
        'استخدم <code>struct</code> لبيانات الطلبات والنتائج التي لا تحمل قاعدة.',
        'قبل أن تعتمد الـ class مرّ على قائمة التحقق في هذا الدرس.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'التصميم الجيد يبدأ بـ invariant صريح لكل class.',
        'الـ constructor يقيم الـ invariant، والدوال العامة تحافظ عليه، والحقول private تحميه.',
        'UML يلخص الـ class في ثلاثة أقسام: الاسم والحقول (<code>-</code>) والدوال (<code>+</code>).',
        'الأصناف الخمسة: Student (معدل)، BankAccount (رصيد)، Product (مخزون)، Employee (راتب)، Rectangle (أبعاد).',
        'الدوال تعبّر عن عمليات المجال وتُرجع نتيجة نجاح أو فشل، ولا نستخدم setters عمياء.',
        'قائمة التحقق تضبط الجودة: private، constructor، const، واجهة صغيرة، نتائج واضحة، سهولة اختبار.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>class Counter</code> فيه عداد private يبدأ من 0، ودالة <code>increment()</code>، ودالة <code>decrement()</code> تُرجع <code>false</code> ولا تنزل تحت الصفر، ودالة <code>value() const</code>.',
      hint: 'الـ invariant: العداد غير سالب. في decrement افحص القيمة قبل الإنقاص.',
      solution: { h: 'الـ decrement يتحقق أن العداد أكبر من الصفر قبل الإنقاص.', code: String.raw`#include <iostream>
using namespace std;

class Counter {
    int n_ = 0;
public:
    void increment() { ++n_; }
    bool decrement() {
        if (n_ == 0) return false;
        --n_;
        return true;
    }
    int value() const { return n_; }
};

int main() {
    Counter c;
    c.increment();
    cout << c.decrement() << c.decrement() << " " << c.value() << endl;   // 10 0
}` } },
    { type: 'practical', level: 'متوسط', q: 'صمّم <code>class Temperature</code> بحقل <code>celsius_</code> private، وconstructor يرفض (يصحّح إلى -273.15) أي قيمة أقل من الصفر المطلق، ودالتين <code>celsius() const</code> و<code>fahrenheit() const</code>. اطبع درجة 100 مئوية بالفهرنهايت.',
      hint: 'فهرنهايت = مئوية × 9/5 + 32. استخدم 9.0 لتجنب القسمة الصحيحة.',
      solution: { h: 'الـ invariant: لا تقل الدرجة عن -273.15. الدالة <code>fahrenheit</code> تحوّل بدون تعديل الحالة.', code: String.raw`#include <iostream>
using namespace std;

class Temperature {
    double c_;
public:
    explicit Temperature(double c) : c_(c < -273.15 ? -273.15 : c) {}
    double celsius() const { return c_; }
    double fahrenheit() const { return c_ * 9.0 / 5.0 + 32; }
};

int main() {
    Temperature t(100);
    cout << t.fahrenheit() << endl;    // 212
}` } },
    { type: 'thinking', level: 'متقدم', q: 'تراجع class اسمه <code>Cart</code> يحمل <code>vector&lt;Product&gt; items</code> عامًا و<code>double total</code> عامًا. ما الـ invariants التي يمكن كسرها؟ وكيف تعيد تصميمه؟',
      hint: 'ماذا لو أضفت عنصرًا إلى items ولم تحدّث total؟',
      solution: { h: 'الـ invariant: <code>total</code> يساوي مجموع أسعار العناصر. بحقول عامة يستطيع أي كود إضافة عنصر دون تحديث المجموع أو تعديل المجموع مباشرة. التصميم الأفضل: جعل الحقلين private، ودالة <code>add(const Product&amp;)</code> تضيف وتحدّث المجموع معًا، ودالة <code>total() const</code> للقراءة، أو حساب المجموع عند الطلب فلا يوجد حقل مكرر يمكن أن يختلف.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الـ invariant؟', options: ['دالة تُستدعى تلقائيًا عند الإنشاء', 'شرط يبقى صحيحًا للكائن طوال حياته', 'نوع من أنواع الـ constructors', 'متغير ثابت داخل الـ class'], answer: 1,
      explain: 'الـ invariant قاعدة يجب أن تصح بعد الإنشاء وقبل أي دالة عامة وبعدها، مثل: الرصيد غير سالب.',
      wrong: { 0: 'هذا وصف الـ constructor.', 2: 'الـ invariant مفهوم تصميمي لا نوع من الـ constructors.', 3: 'لا علاقة له بالمتغيرات الثابتة.' } },
    { type: 'mcq', q: 'في مخطط UML، ماذا تعني العلامة <code>-</code> قبل <code>balance : double</code>؟', options: ['public', 'private', 'static', 'const'], answer: 1,
      explain: 'العلامة <code>-</code> تعني private، و<code>+</code> تعني public.',
      wrong: { 0: 'public يُرمز له بـ +.', 2: 'static يُشار إليه عادة بتسطير الاسم.', 3: 'const ليست رمز وصول.' } },
    { type: 'tf', q: 'وجود <code>setBalance(double)</code> يقبل أي رقم في <code>BankAccount</code> تصميم جيد لأنه يحمي الحقل.', answer: false, explain: 'إن قبل أي قيمة فهو كحقل عام. الأفضل دوال المجال <code>deposit</code> و<code>withdraw</code> مع تحقق.' },
    { type: 'tf', q: 'الدالة التي لا تعدّل حالة الكائن (مثل <code>area()</code>) يُستحسن وسمها <code>const</code>.', answer: true, explain: 'تسمح بالاستدعاء على كائنات ثابتة وتوضح النية للقارئ.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`#include <iostream>
using namespace std;

class Stock {
    int n_;
public:
    explicit Stock(int n) : n_(n < 0 ? 0 : n) {}
    bool take(int k) {
        if (k <= 0 || k > n_) return false;
        n_ -= k;
        return true;
    }
    int left() const { return n_; }
};

int main() {
    Stock s(5);
    cout << s.take(2) << s.take(4) << s.take(3) << " " << s.left();
}`, options: ['110 0', '101 0', '100 3', '111 -4'], answer: 1,
      explain: 'take(2) ينجح فيبقى 3 (النتيجة 1)، و take(4) يُرفض لأن المتاح 3 (النتيجة 0)، و take(3) ينجح فيبقى 0 (النتيجة 1). الناتج 101 ثم المتبقي 0.',
      wrong: { 0: 'take(4) مرفوض لأن المتاح 3 فقط.', 2: 'take(3) ينجح لأن المتاح 3 بالضبط.', 3: 'المخزون لا يصبح سالبًا أبدًا بسبب الفحص.' } },
    { type: 'error', q: 'ما المشكلة في تصميم هذا الـ class؟', code: String.raw`class Employee {
    double salary_;
public:
    explicit Employee(double s) : salary_(s) {}
    double& salary() { return salary_; }
};`, options: ['لا توجد مشكلة', 'الدالة ترجع مرجعًا غير ثابت لحقل خاص فيُكسر التغليف', 'الحقل يجب أن يكون public', 'explicit ممنوعة هنا'], answer: 1,
      explain: 'بعد <code>e.salary() = -1</code> لا يستطيع الـ class حماية قاعدته. الحل: إرجاع القيمة أو مرجع <code>const</code>، وتعديل الراتب عبر دالة تتحقق.',
      wrong: { 0: 'هناك ثغرة تغليف واضحة.', 2: 'الحقل العام يسوء الأمر.', 3: 'explicit مناسبة لـ constructor بمعامل واحد.' } },
    { type: 'complete', q: 'أكمل الدالة ليبقى المخزون غير سالب:', code: String.raw`bool sell(int n) {
    if (n <= 0 || ____) return false;
    stock_ -= n;
    return true;
}`, accepted: ['n > stock_', 'n>stock_', 'stock_ < n', 'stock_<n'], explain: 'نرفض الطلب إذا كانت الكمية أكبر من المتاح: <code>n &gt; stock_</code>.' },
    { type: 'analysis', q: 'أي مما يلي يُحسب أفضل واجهة لـ <code>BankAccount</code>؟', options: ['<code>setBalance(double)</code> و<code>balance()</code>', '<code>deposit(double)</code> و<code>withdraw(double)</code> بنتيجة bool و<code>balance() const</code>', 'حقل <code>balance</code> عام فقط', 'دالة واحدة <code>update(double, int)</code> بمعاملات غامضة'], answer: 1,
      explain: 'الواجهة الجيدة تعبّر عن عمليات المجال وتتحقق وتُبلغ بالنتيجة.',
      wrong: { 0: 'setter أعمى يكسر الـ invariant.', 2: 'لا حماية للحالة.', 3: 'الأسماء والمعاملات الغامضة تصعّب الفهم والاختبار.' } },
    { type: 'thinking', q: 'أي سؤال لا ينتمي لقائمة التحقق قبل اعتماد الـ class؟', options: ['هل الـ constructor يقيم الـ invariant؟', 'هل الدوال غير المعدِّلة موسومة const؟', 'هل الواجهة العامة أصغر ما يمكن؟', 'هل عدد الأسطر يتجاوز مئة سطر؟'], answer: 3,
      explain: 'عدد الأسطر ليس معيار جودة بحد ذاته. المهم الـ invariant والتغليف والواجهة والـ const.',
      wrong: { 0: 'سؤال أساسي في القائمة.', 1: 'وسم const جزء من القائمة.', 2: 'تصغير الواجهة جزء من القائمة.' } }
  ]
};
