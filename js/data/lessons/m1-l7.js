/* Module 01 — Lesson 07: Real-World Modeling */
window.LESSONS['m1-l7'] = {
  ar: 'نمذجة الواقع: من المشكلة إلى الكائنات',
  meta: { min: 32, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'أصعب خطوة في <span class="en">OOP</span> ليست كتابة <code>class</code>؛ بل معرفة <strong>أي classes أكتب</strong>. المبتدئ يفتح المحرر فورًا ويبدأ بالكتابة، والمصمم الجيد يبدأ بالورقة: يقرأ المشكلة ويستخرج الكائنات وعلاقاتها، ثم يكتب الكود الذي يكاد يكتب نفسه.' },
      { t: 'p', h: 'في هذا الدرس نتعلم طريقة عملية قابلة للتكرار لتحويل أي وصف واقعي إلى تصميم كائني، ونطبقها على مثالين من الوحدة: <strong>تحليل نظام إدارة طلاب</strong> و<strong>تحويل مشكلة واقعية إلى Objects</strong>.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'استخراج الـ classes والـ attributes والـ methods من وصف نصي.',
        'التمييز بين ما يستحق أن يكون class وما يكفي أن يكون attribute.',
        'تحديد العلاقات بين الكائنات (<span class="en">has-a</span> و<span class="en">uses</span> و<span class="en">is-a</span>) وعدد المشاركين (<span class="en">multiplicity</span>).',
        'إسناد كل دالة إلى الكائن الذي يملك البيانات اللازمة لها.',
        'رسم مخطط <span class="en">UML</span> أولي وترجمته إلى كود C++.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'خطوات النمذجة الخمس' },
      { t: 'ol', items: [
        '<strong>اقرأ المتطلبات</strong> بلغة بشرية واضحة، وأعد صياغتها بجمل قصيرة إن لزم.',
        '<strong>استخرج الأسماء</strong>: هي الـ classes المرشحة (طالب، مقرر، مدرس).',
        '<strong>استخرج المعلومات</strong> التي يجب أن يعرفها كل كيان: تصبح <span class="en">attributes</span>.',
        '<strong>استخرج الأفعال</strong> وأسندها إلى الكائن الذي يملك البيانات: تصبح <span class="en">methods</span>.',
        '<strong>حدد العلاقات</strong> بين الكائنات وعدد كل طرف، ثم ارسمها.'
      ]},
      { t: 'def', term: 'Class candidate', h: 'اسم في المتطلبات له <strong>حالة تتغير</strong> و<strong>سلوك</strong> أو <strong>قواعد</strong> تستحق الحماية. إن كان مجرد معلومة بسيطة فهو attribute.' },
      { t: 'h3', h: 'اختبار «هل يستحق class؟»' },
      { t: 'table', head: ['السؤال', 'إن كانت الإجابة نعم', 'مثال'], rows: [
        ['هل له عدة صفات مرتبطة ببعضها؟', 'غالبًا class', '<code>Address</code> (شارع، مدينة، رمز بريدي)'],
        ['هل له سلوك أو قواعد؟', 'class', '<code>Course</code> يعرف هل يوجد مقعد'],
        ['هل تتعدد نسخه ولكل نسخة حالتها؟', 'class', 'كل طالب له بياناته'],
        ['هل هو قيمة واحدة بلا سلوك؟', 'attribute', 'اسم الطالب <code>string</code>']
      ]},
      { t: 'h3', h: 'أنواع العلاقات' },
      { t: 'ul', items: [
        '<strong>has-a:</strong> كائن يحتوي كائنًا آخر (<code>Order</code> يحتوي <code>OrderLine</code>).',
        '<strong>uses / knows:</strong> كائن يتعامل مع آخر أو يشير إليه (<code>Enrollment</code> يشير إلى <code>Course</code>).',
        '<strong>is-a:</strong> كائن هو نوع من آخر (<code>Teacher</code> هو <code>Person</code>)، وهي موضوع الوراثة لاحقًا.'
      ]},
      { t: 'callout', k: 'info', title: 'ملاحظة', h: 'سنتناول العلاقات (<span class="en">Association</span> و<span class="en">Aggregation</span> و<span class="en">Composition</span>) بالتفصيل في الوحدة الخامسة. اكتفِ الآن بالتمييز العام بينها.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'من الجملة إلى التصميم: مثال الطلاب' },
      { t: 'p', h: 'المتطلب: «<em>يسجل الطالب في مقررات، ولكل مقرر مدرس وسعة محددة، ويحصل الطالب على درجة في كل مقرر، ويُحسب معدله بحسب ساعات المقررات</em>».' },
      { t: 'table', head: ['الاستخراج', 'النتيجة'], rows: [
        ['الأسماء', 'طالب، مقرر، مدرس، درجة، معدل، ساعات، سعة'],
        ['classes', '<code>Student</code> و<code>Course</code> و<code>Teacher</code>، ومعهم كيان وسيط <code>Enrollment</code> (تسجيل)'],
        ['لماذا Enrollment؟', 'الدرجة ليست صفة للطالب وحده ولا للمقرر وحده؛ هي صفة «لتسجيل هذا الطالب في هذا المقرر»'],
        ['attributes', 'الطالب: id, name — المقرر: code, capacity, credits — التسجيل: grade'],
        ['أفعال → methods', 'enroll → <code>Student</code> (يملك قائمة تسجيلاته) • hasSeat → <code>Course</code> (يملك السعة) • gpa → <code>Student</code>'],
        ['ليست classes', 'الدرجة والمعدل والساعات والسعة: قيم بسيطة، أي attributes أو نتائج حساب']
      ]},
      { t: 'callout', k: 'key', title: 'قاعدة إسناد الدوال', h: 'الدالة تذهب إلى <strong>الكائن الذي يملك البيانات التي تحتاجها</strong>. من يعرف السعة والعدد الحالي هو <code>Course</code>، فهو من يقرر <code>hasSeat()</code>، لا <code>Student</code>.' },
      { t: 'h3', h: 'مثال ثانٍ: تحويل مشكلة واقعية' },
      { t: 'p', h: 'المشكلة: «<em>مقهى يبيع مشروبات وحلويات؛ يطلب الزبون عدة أصناف بكميات مختلفة، ويحصل على خصم 10% إذا تجاوز الإجمالي 100</em>».' },
      { t: 'ul', items: [
        'الأسماء: مقهى، مشروب، حلوى، زبون، صنف، كمية، طلب، إجمالي، خصم.',
        'classes: <code>MenuItem</code> (صنف في القائمة) • <code>OrderLine</code> (سطر: صنف + كمية) • <code>Order</code> (مجموعة أسطر).',
        'الخصم ليس class؛ هو <strong>قاعدة</strong> تعيش في <code>Order</code> لأنه من يعرف الإجمالي.',
        'العلاقات: <code>Order</code> يحتوي عدة <code>OrderLine</code> (has-a) • كل <code>OrderLine</code> يشير إلى <code>MenuItem</code> (uses).'
      ]},
      { t: 'h3', h: 'أخطاء شائعة في الاستخراج' },
      { t: 'ul', items: [
        '<strong>class لكل اسم:</strong> يتحول التصميم إلى عشرات الـ classes الفارغة.',
        '<strong>God class:</strong> class واحد يعرف ويفعل كل شيء (<code>System</code> أو <code>Manager</code>).',
        '<strong>تجاهل الكيان الوسيط:</strong> وضع الدرجة داخل <code>Student</code> يفشل عند تعدد المقررات.',
        '<strong>إسناد الدالة للكائن الخطأ:</strong> دوال تحتاج بيانات ليست عند صاحبها فتضطر لجلبها من الخارج.'
      ]}
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm1b-nouns-verbs', title: 'استخراج الكائنات من جملة متطلبات', cap: 'الأسماء → classes، والمعلومات → attributes، والأفعال → methods.' },
      { t: 'diagram', id: 'm1b-student-uml', title: 'مخطط UML لنظام إدارة الطلاب', cap: 'الأرقام على الأسهم تمثل عدد المشاركين (multiplicity): 1 يقابل عدّة (*).' },
      { t: 'diagram', id: 'uml-notation', title: 'تذكير بقراءة صندوق UML', cap: 'الأقسام الثلاثة ورموز الوصول المستخدمة في المخطط السابق.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'مكتبة: كتاب وعضو', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Book {
    string title_;
    bool available_ = true;
public:
    explicit Book(string t) : title_(move(t)) {}
    bool lend() {
        if (!available_) return false;
        available_ = false;
        return true;
    }
    void giveBack() { available_ = true; }
    bool available() const { return available_; }
};

class Member {
    string name_;
    int borrowed_ = 0;                       // invariant: 0 <= borrowed_ <= 2
public:
    explicit Member(string n) : name_(move(n)) {}
    bool borrow(Book& b) {
        if (borrowed_ >= 2) return false;
        if (!b.lend()) return false;
        ++borrowed_;
        return true;
    }
    int count() const { return borrowed_; }
};

int main() {
    Book b1("C++"), b2("OOP"), b3("UML");
    Member m("Sara");
    cout << boolalpha << m.borrow(b1) << " " << m.borrow(b2) << " " << m.borrow(b3) << " " << m.count() << endl;
}`,
        output: 'true true false 2',
        steps: ['من الجملة «عضو يستعير كتبًا» خرج class لكل من <code>Book</code> و<code>Member</code>.', 'الفعل «يستعير» أُسند إلى <code>Member</code>، لكنه يطلب من <code>Book</code> أن يُعار عبر <code>lend()</code> ولا يعدّل حالته مباشرة.', 'قاعدة «حد أقصى كتابان» عاشت في <code>Member</code>، وقاعدة «الكتاب المعار لا يُعار» عاشت في <code>Book</code>.', 'الاستعارة الثالثة رُفضت فبقي العدد 2.'],
        why: 'كل class حارس لقواعده هو، والتعاون بين الكائنات يتم بإرسال رسائل (استدعاء دوال) لا بتعديل البيانات.',
        notes: ['هذا مثال مبسّط: لا يتحقق من هوية من يُرجع الكتاب، وسنحسّنه بعلاقات أدق في الوحدة الخامسة.', '<code>move</code> هنا هي <code>std::move</code> المتاحة بسبب <code>using namespace std;</code>.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'تحليل نظام إدارة طلاب', code: String.raw`#include <iomanip>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Course {
    string code_;
    int capacity_;
    int taken_ = 0;
    int credits_;
public:
    Course(string code, int capacity, int credits)
        : code_(move(code)), capacity_(capacity), credits_(credits) {}
    bool reserveSeat() {                      // Course وحده يعرف السعة
        if (taken_ >= capacity_) return false;
        ++taken_;
        return true;
    }
    const string& code() const { return code_; }
    int credits() const { return credits_; }
};

struct Enrollment {                           // الكيان الوسيط
    Course* course;
    double grade;
    bool graded;
};

class Student {
    int id_;
    string name_;
    vector<Enrollment> enrollments_;
public:
    Student(int id, string name) : id_(id), name_(move(name)) {}

    bool enroll(Course& c) {
        for (const auto& e : enrollments_)
            if (e.course == &c) return false;     // لا تسجيل مكرر
        if (!c.reserveSeat()) return false;       // المقرر ممتلئ
        enrollments_.push_back({&c, 0.0, false});
        return true;
    }
    bool setGrade(const string& code, double g) {
        if (g < 0.0 || g > 4.0) return false;
        for (auto& e : enrollments_) {
            if (e.course->code() == code) { e.grade = g; e.graded = true; return true; }
        }
        return false;
    }
    double gpa() const {
        double points = 0;
        int credits = 0;
        for (const auto& e : enrollments_) {
            if (!e.graded) continue;
            points += e.grade * e.course->credits();
            credits += e.course->credits();
        }
        return credits ? points / credits : 0.0;
    }
    int id() const { return id_; }
    const string& name() const { return name_; }
};

int main() {
    Course cpp("CPP101", 1, 3), math("MATH201", 2, 4);
    Student s1(1, "Sara"), s2(2, "Omar");

    cout << boolalpha;
    cout << s1.enroll(cpp) << " " << s2.enroll(cpp) << endl;     // الثاني: المقرر ممتلئ
    cout << s1.enroll(math) << " " << s1.enroll(math) << endl;   // الثاني: مكرر

    s1.setGrade("CPP101", 4.0);
    s1.setGrade("MATH201", 3.0);
    cout << fixed << setprecision(2) << s1.name() << " GPA = " << s1.gpa() << endl;
}`,
        output: 'true false\ntrue false\nSara GPA = 3.43',
        steps: ['<code>Course</code> يملك السعة والعدد الحالي، ولذلك هو من يقرر في <code>reserveSeat()</code>.', '<code>Enrollment</code> يحمل الدرجة؛ لأنها خاصة بتسجيل «طالب في مقرر» بعينه.', '<code>Student::enroll</code> يتحقق من التكرار (قاعدة الطالب)، ثم يطلب مقعدًا من المقرر (قاعدة المقرر).', 'المعدل مرجَّح بالساعات: (4×3 + 3×4) ÷ 7 ≈ 3.43.', 'الدرجات تُقبل فقط من 0 إلى 4 (invariant).'],
        why: 'كل قاعدة وُضعت عند الكائن الذي يملك بياناتها. لا يستطيع أي كود خارجي تجاوز سعة المقرر أو تزييف المعدل.',
        notes: ['<code>Enrollment</code> هنا <code>struct</code> بسيطة للتبسيط؛ ويمكن جعلها class لاحقًا.', 'المؤشر <code>Course*</code> لا يملك المقرر؛ المقرر يجب أن يبقى حيًّا أطول من التسجيل (قضية ملكية سنفصلها في الوحدة الخامسة).', 'لتتبع المقاعد بشكل أدق سنحتاج لاحقًا إلى إلغاء التسجيل وهو يزيد تعقيد التصميم.'] },
      { t: 'code', level: 'ADVANCED', title: 'تحويل مشكلة المقهى إلى Objects', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class MenuItem {
    string name_;
    double price_;
public:
    MenuItem(string n, double p) : name_(move(n)), price_(p) {}
    const string& name() const { return name_; }
    double price() const { return price_; }
};

class OrderLine {
    const MenuItem* item_;                    // يشير إلى صنف في القائمة (uses)
    int qty_;
public:
    OrderLine(const MenuItem& item, int qty) : item_(&item), qty_(qty) {}
    double total() const { return item_->price() * qty_; }
};

class Order {
    vector<OrderLine> lines_;                 // has-a
public:
    bool add(const MenuItem& item, int qty) {
        if (qty <= 0) return false;
        lines_.emplace_back(item, qty);
        return true;
    }
    double total() const {
        double t = 0;
        for (const auto& l : lines_) t += l.total();
        return t;
    }
    double payable() const {                  // قاعدة الخصم تعيش هنا
        double t = total();
        return t > 100 ? t * 0.9 : t;
    }
};

int main() {
    MenuItem latte("Latte", 40), cake("Cake", 25);
    Order o;
    o.add(latte, 2);
    o.add(cake, 1);
    cout << "Total: " << o.total() << endl;
    cout << "Payable: " << o.payable() << endl;
}`,
        output: 'Total: 105\nPayable: 94.5',
        steps: ['من المشكلة خرجت ثلاث classes: الصنف، وسطر الطلب، والطلب.', 'الخصم لم يصبح class؛ هو قاعدة بسيطة داخل <code>Order</code> لأنه الكائن الذي يعرف الإجمالي.', '<code>OrderLine</code> يشير إلى <code>MenuItem</code> ولا ينسخه، فلو تغير سعر الصنف انعكس على الطلبات التي تشير إليه.', 'الإجمالي = 2×40 + 1×25 = 105 > 100 فيُطبَّق الخصم: 105 × 0.9 = 94.5.'],
        why: 'ترجمة النص إلى كائنات أنتجت كودًا يشبه الوصف: يمكن لشخص غير مبرمج قراءة الأسماء وفهم النظام.',
        notes: ['التحقق من أن الصنف يبقى حيًّا أثناء وجود الطلب مسؤوليتنا هنا لأننا نستخدم مؤشرًا.', 'استخدام <code>double</code> للمال مقبول في تمارين التعليم فقط؛ الأنظمة الحقيقية تستخدم أعدادًا صحيحة (قروش) أو class مخصصًا للمال، ويمكنك بناؤه بنفسك بعد دراسة الأصناف في الوحدة الثانية.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'جراج سيارات: توزيع المسؤوليات', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Ticket {
    string plate_;
    int entryHour_;
public:
    Ticket(string plate, int hour) : plate_(move(plate)), entryHour_(hour) {}
    const string& plate() const { return plate_; }
    int entryHour() const { return entryHour_; }
};

class Garage {
    size_t capacity_;
    double ratePerHour_;
    vector<Ticket> parked_;
public:
    Garage(size_t capacity, double rate) : capacity_(capacity), ratePerHour_(rate) {}

    bool enter(const string& plate, int hour) {
        if (parked_.size() >= capacity_) return false;
        parked_.emplace_back(plate, hour);
        return true;
    }
    double leave(const string& plate, int hour) {      // يرجع الأجرة، أو -1 إن لم توجد السيارة
        for (size_t i = 0; i < parked_.size(); ++i) {
            if (parked_[i].plate() != plate) continue;
            int hours = hour - parked_[i].entryHour();
            if (hours < 1) hours = 1;                  // أقل مدة ساعة
            parked_.erase(parked_.begin() + static_cast<long>(i));
            return hours * ratePerHour_;
        }
        return -1;
    }
    size_t occupied() const { return parked_.size(); }
};

int main() {
    Garage g(2, 10.0);
    cout << boolalpha << g.enter("A-100", 8) << " " << g.enter("B-200", 9) << " " << g.enter("C-300", 9) << endl;
    cout << g.leave("A-100", 11) << " " << g.occupied() << endl;
}`,
        output: 'true true false\n30 1',
        steps: ['من الوصف «سيارات تدخل وتخرج وتُحاسب بالساعة» خرج <code>Ticket</code> و<code>Garage</code>.', '<code>Garage</code> وحده يعرف السعة والسعر، فهو من يحسب الأجرة.', '<code>Ticket</code> يخزن ما يخصه فقط: اللوحة وساعة الدخول.', 'الدخول الثالث رُفض لأن السعة 2. الخروج بعد 3 ساعات = 3 × 10 = 30، ويتبقى سيارة واحدة.'],
        why: 'المسؤوليات موزعة بحسب من يملك المعلومات، فإضافة قاعدة جديدة (مثل سعر مختلف للمساء) تعدّل <code>Garage</code> فقط.',
        notes: ['<code>static_cast&lt;long&gt;</code> يتجنب تحذير تحويل الأنواع عند الجمع مع iterator.', 'تصميم أكثر واقعية سيستخدم ملكية للسيارة (<code>Vehicle</code>) وأنواعًا مختلفة؛ يأتي ذلك مع الوراثة.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'Class مقابل Attribute', head: ['', 'يصلح Class', 'يكفيه Attribute'], rows: [
        ['الصفات', 'عدة صفات مرتبطة', 'قيمة واحدة'],
        ['السلوك', 'له دوال وقواعد', 'لا سلوك'],
        ['التعدد', 'نسخ متعددة بحالات مستقلة', 'لا قيمة لنسخه منفصلًا'],
        ['مثال', '<code>Course</code>, <code>Order</code>, <code>Ticket</code>', 'اسم الطالب، السعر، رقم اللوحة']
      ]},
      { t: 'table', cap: 'العلاقات الشائعة', head: ['العلاقة', 'المعنى', 'مثال من الدرس'], rows: [
        ['<span class="en">has-a</span>', 'يحتوي كائنًا آخر', '<code>Order</code> ← <code>OrderLine</code>'],
        ['<span class="en">uses / refers</span>', 'يشير إلى كائن آخر أو يستدعيه', '<code>OrderLine</code> ← <code>MenuItem</code>'],
        ['<span class="en">is-a</span>', 'نوع من', '<code>Teacher</code> هو <code>Person</code> (لاحقًا)']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'school', t: 'جامعة', h: 'طالب ومقرر ومدرس وتسجيل: النمط نفسه يتكرر في أنظمة الحجز والتوظيف.' },
        { ic: 'cart', t: 'مقهى / متجر', h: 'صنف وسطر وطلب: نموذج «سلة» يتكرر في كل نظام مبيعات.' },
        { ic: 'hotel', t: 'فندق', h: 'غرفة وحجز ونزيل: الحجز كيان وسيط يحمل التواريخ والأسعار.' },
        { ic: 'car', t: 'مواقف سيارات', h: 'تذكرة وجراج: التذكرة تحمل بياناتها والجراج يحمل القواعد.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Student {
public:
    string name;
    double grade_cpp;       // درجة لكل مقرر كعضو منفصل
    double grade_math;
    double grade_physics;   // مقرر جديد = تعديل الـ class
};`, why: 'ربط الدرجة بالطالب مباشرة يفترض عددًا ثابتًا من المقررات، فيتطلب كل مقرر جديد تعديل الـ class، ولا يمكن ربط الدرجة بالساعات أو بالمقرر.', right: String.raw`struct Enrollment { Course* course; double grade; };

class Student {
    string name_;
    vector<Enrollment> enrollments_;   // أي عدد من المقررات
};`, avoid: 'إن ظهرت صفة «تخص علاقة بين كيانين» فاجعل لها كيانًا وسيطًا (Enrollment, Loan, Booking).' },
      { t: 'fix', wrong: String.raw`class System {            // God class
public:
    void addStudent();  void deleteCourse();
    void printReport(); void saveToFile();
    void calculateGpa(); void sendEmail();
    // 40 دالة أخرى …
};`, why: 'class واحد يعرف كل شيء يصعب فهمه واختباره وتغييره، فكل تعديل قد يكسر أجزاء لا علاقة لها.', right: String.raw`class Student { /* بياناته وقواعده */ };
class Course  { /* بياناته وقواعده */ };
class ReportPrinter { /* مسؤول عن الطباعة فقط */ };`, avoid: 'اجعل لكل class مسؤولية واحدة يمكن وصفها بجملة قصيرة.' },
      { t: 'fix', wrong: String.raw`class Student {
public:
    bool courseHasSeat(const Course& c) {
        return c.taken < c.capacity;     // يقرأ بيانات غيره
    }
};`, why: 'دالة تحتاج بيانات <code>Course</code> وضعت في <code>Student</code>. الصحيح أن تنتقل إلى من يملك البيانات.', right: String.raw`class Course {
    int capacity_, taken_ = 0;
public:
    bool hasSeat() const { return taken_ < capacity_; }
};`, avoid: 'إذا كانت الدالة تقرأ بيانات كائن آخر أكثر مما تقرأ بيانات كائنها، فهي في المكان الخطأ.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'ابدأ بالورقة: متطلبات ثم أسماء وأفعال ثم رسم، قبل أي كود.',
        'استخدم لغة المجال (<span class="en">domain language</span>) في أسماء الـ classes والدوال.',
        'ضع الدالة عند الكائن الذي يملك بياناتها.',
        'استخدم كيانًا وسيطًا عندما تخص الصفة علاقة بين كيانين.',
        'ابدأ بتصميم صغير يعمل ثم وسّعه؛ لا تحاول تصميم كل شيء دفعة واحدة.',
        'راجع التصميم بقراءة الجمل الأصلية: هل يبدو الكود مطابقًا لها؟'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'الأسماء → classes مرشحة، المعلومات → attributes، الأفعال → methods.',
        'ليس كل اسم class: الكيان يحتاج حالة وسلوكًا وقواعد.',
        'الدالة تذهب إلى الكائن الذي يملك بياناتها.',
        'الصفة التي تخص علاقة بين كيانين تحتاج كيانًا وسيطًا (<span class="en">Enrollment</span>).',
        'العلاقات الأساسية: <span class="en">has-a</span> و<span class="en">uses</span> و<span class="en">is-a</span>، مع تحديد multiplicity.',
        'تجنب <span class="en">God class</span>: اجعل لكل class مسؤولية واحدة.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'thinking', level: 'متوسط', q: 'من المتطلب: «<em>عيادة يحجز فيها المريض موعدًا مع طبيب في وقت محدد، ويكتب الطبيب وصفة بأدوية</em>»، استخرج الـ classes وأهم attributes ودالة لكل class، وحدد الكيان الوسيط إن وُجد.',
      hint: 'الموعد يربط مريضًا بطبيب في وقت: هل هو كيان؟',
      solution: { h: 'مثال: <code>Patient</code> (name, phone) ، <code>Doctor</code> (name, specialty — isFree(time)) ، <code>Appointment</code> (patient, doctor, time — cancel()) وهو الكيان الوسيط ، <code>Prescription</code> (appointment, medicines — addMedicine()). الأدوية يمكن أن تكون <code>vector&lt;string&gt;</code> في البداية.' } },
    { type: 'practical', level: 'متوسط', q: 'أضف إلى <code>Course</code> الدالة <code>int available() const</code> التي ترجع عدد المقاعد المتبقية، ثم اطبعها بعد تسجيل طالب واحد في مقرر سعته 3.',
      hint: 'المتبقي = capacity_ − taken_.',
      solution: { h: 'الدالة داخل <code>Course</code> لأنه يملك السعة والعدد.', code: String.raw`class Course {
    int capacity_, taken_ = 0;
public:
    explicit Course(int cap) : capacity_(cap) {}
    bool reserveSeat() { if (taken_ >= capacity_) return false; ++taken_; return true; }
    int available() const { return capacity_ - taken_; }
};
// Course c(3); c.reserveSeat(); cout << c.available();   // 2` } },
    { type: 'analysis', level: 'متقدم', q: 'في مثال المقهى، لماذا كانت قاعدة الخصم داخل <code>Order</code> وليست في <code>OrderLine</code> أو <code>main</code>؟ وماذا يحدث لو أردنا خصمًا مختلفًا لكل صنف؟',
      hint: 'من يعرف الإجمالي الكلي؟',
      solution: { h: 'لأن الخصم يعتمد على إجمالي الطلب كله، و<code>Order</code> هو الوحيد الذي يعرفه. لو وُضع في <code>main</code> لتكرر في كل مكان يُنشأ فيه طلب. أما الخصم لكل صنف فيعتمد على الصنف وكميته، فيكون في <code>OrderLine</code> أو <code>MenuItem</code>، وعند تعدد قواعد الخصم نستخرجها لاحقًا في class مستقل (استراتيجية).' } }
  ],
  quiz: [
    { type: 'mcq', q: 'عند تحويل وصف نصي إلى تصميم، الأسماء المهمة تتحول عادةً إلى:', options: ['methods', 'classes مرشحة', 'ملفات header', 'متغيرات عامة'], answer: 1,
      explain: 'الأسماء ذات الحالة والسلوك هي الـ classes المرشحة، أما الأفعال فتصبح methods.',
      wrong: { 0: 'الـ methods تأتي من الأفعال.', 2: 'الـ headers مسألة تنظيم ملفات لا نمذجة.', 3: 'المتغيرات العامة أسلوب إجرائي نتجنبه.' } },
    { type: 'mcq', q: 'لماذا نحتاج <code>Enrollment</code> في نظام الطلاب؟', options: ['لزيادة عدد الـ classes', 'لأن الدرجة تخص علاقة «طالب في مقرر» لا أحدهما وحده', 'لأن C++ تمنع الدرجة داخل Student', 'لأنه أسرع في التنفيذ'], answer: 1,
      explain: 'الدرجة صفة للتسجيل نفسه؛ بدونه لا يمكن تمثيل عدد غير ثابت من المقررات بدرجات مستقلة.',
      wrong: { 0: 'الهدف ليس الزيادة بل دقة النمذجة.', 2: 'لا قيد لغوي هنا؛ المشكلة تصميمية.', 3: 'ليس هدفه السرعة.' } },
    { type: 'tf', q: 'كل اسم يرد في المتطلبات يجب أن يتحول إلى class مستقل.', answer: false, explain: 'كثير من الأسماء مجرد معلومات (attributes) مثل الاسم والسعر. الـ class يلزم له حالة وسلوك وقواعد.' },
    { type: 'tf', q: 'الأفضل وضع الدالة في الكائن الذي يملك البيانات التي تحتاجها.', answer: true, explain: 'هكذا لا تضطر الدالة إلى قراءة بيانات غيرها، ويبقى الـ encapsulation سليمًا.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`class Seat {
    int free_;
public:
    explicit Seat(int n) : free_(n) {}
    bool take() { if (free_ == 0) return false; --free_; return true; }
    int left() const { return free_; }
};
int main() {
    Seat s(2);
    cout << boolalpha << s.take() << s.take() << s.take() << " " << s.left();
}`, options: ['truetruefalse 0', 'truetruetrue 0', 'truefalsefalse 1', 'truetruefalse 2'], answer: 0,
      explain: 'أول عمليتين تنجحان فيصبح المتاح 0، والثالثة تفشل.',
      wrong: { 1: 'الثالثة لا تنجح لأن المقاعد انتهت.', 2: 'الثانية تنجح لأن لدينا مقعدين.', 3: 'العدد المتبقي 0 لا 2.' } },
    { type: 'error', q: 'ما المشكلة التصميمية في هذا الـ class؟', code: String.raw`class Student {
public:
    string name;
    double grade_cpp;
    double grade_math;
    double grade_physics;
};`, options: ['الأسماء طويلة', 'يفترض عددًا ثابتًا من المقررات ويجب تعديله عند كل مقرر جديد', 'يجب أن تكون الدرجات int', 'لا توجد مشكلة'], answer: 1,
      explain: 'الحل: كيان وسيط (Enrollment) وقائمة تسجيلات بأي عدد.',
      wrong: { 0: 'ليست المشكلة في الأسماء.', 2: 'نوع double مناسب للدرجات.', 3: 'توجد مشكلة تصميمية واضحة.' } },
    { type: 'complete', q: 'أكمل: الكيان الذي يربط الطالب بالمقرر ويحمل الدرجة نسميه في المثال:', code: String.raw`struct ____ {
    Course* course;
    double grade;
};`, accepted: ['Enrollment'], explain: 'هو <code>Enrollment</code>: كيان وسيط يمثل تسجيل طالب في مقرر.' },
    { type: 'analysis', q: 'في الكود التالي، أي class يجب أن يحتوي الدالة <code>hasSeat()</code> ولماذا؟', code: String.raw`// Student: id, name, enrollments
// Course : code, capacity, taken
// السؤال: هل يوجد مقعد متاح في المقرر؟`, options: ['Student لأنه من يسجّل', 'Course لأنه يملك السعة والعدد الحالي', 'Teacher لأنه يدرّس', 'main لأنها تعرف كل شيء'], answer: 1,
      explain: 'من يملك البيانات هو من يجيب عن السؤال، ويحافظ على قواعدها.',
      wrong: { 0: 'Student لا يملك بيانات السعة.', 2: 'Teacher لا علاقة له بعدد المقاعد.', 3: 'وضعها في main يعيدنا للأسلوب الإجرائي.' } },
    { type: 'thinking', q: 'تقرأ متطلبات نظام فندق وتجد class اسمه <code>HotelSystem</code> بخمسين دالة. ما أفضل خطوة؟', options: ['إبقاؤه لأنه يجمع كل شيء', 'تقسيمه إلى classes ذات مسؤوليات واضحة (Room, Booking, Guest…)', 'تحويله إلى متغيرات عامة', 'نسخه عدة مرات'], answer: 1,
      explain: 'هذا God class؛ تقسيمه بحسب الكيانات والمسؤوليات يسهّل الفهم والاختبار والتغيير.',
      wrong: { 0: 'تركيز كل شيء في مكان واحد هو المشكلة نفسها.', 2: 'ذلك تراجع للأسلوب الإجرائي.', 3: 'النسخ يضاعف المشكلة.' } }
  ]
};
