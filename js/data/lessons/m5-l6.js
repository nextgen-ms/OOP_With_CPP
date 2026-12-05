/* Module 05 — Lesson 06: Friend Classes */
window.LESSONS['m5-l6'] = {
  ar: 'الأصناف الصديقة (Friend Classes)',
  meta: { min: 40, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'إذا احتاجت عدة دوال في صنف آخر إلى الوصول إلى خاص صنفك، فإعلان كل دالة صديقة مرهق. البديل: <strong>صنف صديق</strong> (<span class="en">friend class</span>) تكون كل دوال الصنف الآخر مسموحًا لها بالوصول.' },
      { t: 'p', h: 'وهناك خيار أدق: جعل <em>دالة عضو واحدة</em> من صنف آخر صديقة فقط. نرى الخيارين وأمثلة مناسبة، ومتى يكون الأفضل تجنبهما.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['إعلان صنف صديق: <code>friend class B;</code>.', 'إعلان دالة عضو واحدة صديقة: <code>friend void B::f(A&amp;);</code>.', 'معرفة أن الصداقة اتجاهية: A يعلن B صديقًا لا يعني العكس.', 'فهم أن الصداقة لا تُورَّث ولا تنتقل.', 'استعمال الصنف الصديق لأصناف متقاربة مثل صنف وأداة بناء أو مدير.', 'معرفة بدائل الصداقة.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'code', level: 'BASIC', title: 'صنف صديق', code: String.raw`#include <iostream>
using namespace std;

class Engine {
    int rpm_ = 800;
    friend class Mechanic;            // every Mechanic member may access
};

class Mechanic {
public:
    void tune(Engine& e) { e.rpm_ += 200; }
    void show(const Engine& e) const { cout << "rpm=" << e.rpm_ << endl; }
};

int main() {
    Engine e;
    Mechanic m;
    m.tune(e);
    m.show(e);
}`,
        output: 'rpm=1000',
        steps: ['<code>Engine</code> يعلن <code>Mechanic</code> صديقًا.', 'كل دوال <code>Mechanic</code> تصل إلى <code>rpm_</code> الخاص.', 'الناتج: <code>rpm=1000</code>.'],
        why: 'الإعلان <code>friend class Mechanic;</code> يعمل حتى لو لم يُعرَّف <code>Mechanic</code> بعد.' },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'الصداقة <strong>اتجاهية</strong>: <code>Engine</code> يمنح <code>Mechanic</code> الوصول، ولا يملك <code>Engine</code> أي حق على خاص <code>Mechanic</code>.' },
      { t: 'table', cap: 'أنواع الصداقة', head: ['النوع', 'الصيغة', 'النطاق'], rows: [
        ['دالة حرة', '<code>friend void f(A&amp;);</code>', 'دالة واحدة'],
        ['دالة عضو', '<code>friend void B::f(A&amp;);</code>', 'دالة واحدة في صنف آخر'],
        ['صنف كامل', '<code>friend class B;</code>', 'كل دوال B']
      ] }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'الاتجاه: لا تبادل تلقائي' },
      { t: 'code', level: 'INTERMEDIATE', title: 'الاتجاهية', code: String.raw`#include <iostream>
using namespace std;

class Vault {
    int gold_ = 100;
    friend class Guard;
};

class Guard {
    int badge_ = 7;
public:
    int peek(const Vault& v) const { return v.gold_; }       // allowed
    int badge() const { return badge_; }
};

int main() {
    Vault v;
    Guard g;
    cout << g.peek(v) << " " << g.badge() << endl;
    // Vault cannot read g.badge_ directly: no friendship in that direction
}`,
        output: '100 7',
        steps: ['<code>Guard</code> قرأ <code>gold_</code> الخاص بإذن من <code>Vault</code>.', '<code>Vault</code> لم يمنح <code>Guard</code> أي شيء بالعكس: <code>badge_</code> يبقى خاصًا بالنسبة له.', 'الناتج: <code>100 7</code>.'],
        why: 'الإذن يُعطى من المالك فقط.' },
      { t: 'h3', h: 'تقييد الصداقة بدالة عضو واحدة' },
      { t: 'p', h: 'لو لا تريد منح كل الصنف، أعلن دالة محددة. يتطلب ذلك أن يكون الصنف الآخر معرَّفًا كاملًا قبل ذلك، فنؤجل تعريف الدالة خارج الصنف:' },
      { t: 'code', level: 'ADVANCED', title: 'friend لدالة عضو واحدة', code: String.raw`#include <iostream>
using namespace std;

class Account;

class Auditor {
public:
    void inspect(const Account& a);   // declared only
    void other(const Account& a);     // NOT a friend
};

class Account {
    double balance_ = 900;
    friend void Auditor::inspect(const Account& a);
};

void Auditor::inspect(const Account& a) {
    cout << "balance=" << a.balance_ << endl;
}

int main() {
    Account acc;
    Auditor au;
    au.inspect(acc);
}`,
        output: 'balance=900',
        steps: ['<code>Auditor</code> يجب أن يكون معرَّفًا (بإعلان دواله) قبل <code>Account</code>.', 'فقط <code>inspect</code> صديقة، أما <code>other</code> فلا تصل إلى الخاص.', 'التعريف الفعلي لـ <code>inspect</code> بعد <code>Account</code> ليرى أعضاءه.'],
        why: 'هذا أدق من منح الصنف كله، ويقلل الاعتماد.' },
      { t: 'h3', h: 'مثال: صنف عقدة وقائمة' },
      { t: 'code', level: 'ADVANCED', title: 'Node و List', code: String.raw`#include <iostream>
using namespace std;

class List;

class Node {
    int value_;
    Node* next_ = nullptr;
    Node(int v) : value_(v) {}          // private: only List may create nodes
    friend class List;
};

class List {
    Node* head_ = nullptr;
    int size_ = 0;
public:
    ~List() { while (head_) { Node* n = head_; head_ = head_->next_; delete n; } }
    void push(int v) { Node* n = new Node(v); n->next_ = head_; head_ = n; ++size_; }
    void print() const {
        for (Node* n = head_; n; n = n->next_) cout << n->value_ << " ";
        cout << "(" << size_ << ")" << endl;
    }
};

int main() {
    List l;
    l.push(1); l.push(2); l.push(3);
    l.print();
}`,
        output: '3 2 1 (3)',
        steps: ['<code>Node</code> مُنشئه وأعضاؤه خاصة؛ لا يستطيع غير <code>List</code> بناء عقدة.', '<code>List</code> صديق فيتعامل مع <code>value_</code> و<code>next_</code> مباشرة.', 'الناتج: <code>3 2 1 (3)</code> لأن الإدراج في المقدمة.'],
        why: 'هذا استعمال طبيعي: صنفان صُمما معًا كتفصيل داخلي واحد.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm5a-relations', title: 'الصنف الصديق والعلاقات', cap: 'الصداقة إذن وصول بين صنفين، وتختلف عن علاقة الملكية بين الكائنات.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'مدير الإعدادات', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Settings {
    string theme_ = "dark";
    int fontSize_ = 14;
    friend class SettingsEditor;
public:
    void show() const { cout << theme_ << " " << fontSize_ << endl; }
};

class SettingsEditor {
public:
    void apply(Settings& s, const string& t, int f) {
        if (f < 8 || f > 32) return;     // validation lives in the editor
        s.theme_ = t;
        s.fontSize_ = f;
    }
};

int main() {
    Settings s;
    SettingsEditor ed;
    ed.apply(s, "light", 18);
    ed.apply(s, "blue", 99);     // rejected
    s.show();
}`,
        output: 'light 18',
        steps: ['<code>SettingsEditor</code> مسؤول عن التعديل والتحقق.', 'الإعداد الخاطئ (99) رُفض فبقي 18.', 'الناتج: <code>light 18</code>.'],
        why: 'الصنف الصديق يتحمل منطقًا مرتبطًا ببيانات صنف آخر.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'الدالة الصديقة مقابل الصنف الصديق', head: ['', 'دالة صديقة', 'صنف صديق'], rows: [
        ['النطاق', 'دالة واحدة', 'كل دوال الصنف'],
        ['الدقة', 'عالية', 'أقل'],
        ['الاعتماد', 'أقل', 'أكبر'],
        ['مناسب لـ', 'operator وعمليات محدودة', 'أصناف مصممة معًا']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'list', t: 'هياكل بيانات', h: 'Node و List صنفان مرتبطان بتفصيل داخلي.' },
        { ic: 'cfg', t: 'إعدادات', h: 'محرر يعدّل صنف الإعدادات.' },
        { ic: 'test', t: 'اختبار', h: 'صنف اختبار يصل إلى الداخل للتحقق.' },
        { ic: 'builder', t: 'بناء', h: 'Builder يملأ حقول Product الخاصة.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class A { friend class B; };
class B { int x_; };
// A a; a.x_ ...  ✗ ظنًا أن A صديق لـ B`, why: 'الصداقة اتجاهية.', right: String.raw`class B { int x_; friend class A; };   // ✓ إن أردت العكس`, avoid: 'يجب أن يمنحها B.' },
      { t: 'fix', wrong: String.raw`class Base { friend class F; };
class Derived : public Base {};
// F لا تصل لخاص Derived`, why: 'الصداقة لا تُورَّث.', right: String.raw`class Derived : public Base { friend class F; };   // ✓`, avoid: 'أعلنها في كل صنف.' },
      { t: 'fix', wrong: String.raw`class Account { friend void Auditor::inspect(const Account&); };
class Auditor { /* معرَّف بعد Account */ };`, why: 'Auditor يجب أن يكون معرَّفًا كاملًا قبل ذلك.', right: String.raw`class Auditor { public: void inspect(const class Account&); };`, avoid: 'رتّب التعريفات.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['اختر أضيق صداقة تحقق الغرض: دالة قبل صنف.', 'استعمل الصنف الصديق لأصناف مصممة كتفصيل واحد.', 'اكتب تعليقًا يشرح سبب الصداقة.', 'فكّر في واجهة عامة صغيرة قبل اللجوء للصداقة.', 'لا تجعل صنفًا صديقًا لكل شيء.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['<code>friend class B;</code> يمنح كل دوال B حق الوصول إلى الخاص.', 'يمكن تقييدها بدالة عضو واحدة.', 'الصداقة اتجاهية ولا تنتقل ولا تُورَّث.', 'مناسبة للأصناف المصممة معًا.', 'كل صداقة تزيد الاعتماد بين الأصناف.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الصداقة تُستعمل كثيرًا مع تحميل المعاملات. الدرس القادم: <span class="en">Operator Access and Friendship</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>Safe</code> بقيمة خاصة <code>pin_ = 1234</code> وصنفًا صديقًا <code>Owner</code> بدالة <code>open(const Safe&amp;, int)</code> تعيد <code>true</code> إذا طابق الرقم.',
      hint: 'استعمل <code>friend class</code>.',
      solution: { h: 'الناتج <code>true false</code>.', code: String.raw`#include <iostream>
using namespace std;

class Safe {
    int pin_ = 1234;
    friend class Owner;
};

class Owner {
public:
    bool open(const Safe& s, int pin) const { return s.pin_ == pin; }
};

int main() {
    Safe s; Owner o;
    cout << boolalpha << o.open(s, 1234) << " " << o.open(s, 1111) << endl;
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'اجعل <code>Printer</code> صديقة لصنف <code>Doc</code> (العنوان والصفحات خاصان) وتطبع <code>Report - 12 pages</code>.',
      hint: 'أنشئ دالة عضو في الصديق.',
      solution: { h: 'الناتج <code>Report - 12 pages</code>.', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Doc {
    string title_;
    int pages_;
    friend class Printer;
public:
    Doc(string t, int p) : title_(std::move(t)), pages_(p) {}
};

class Printer {
public:
    void print(const Doc& d) const { cout << d.title_ << " - " << d.pages_ << " pages" << endl; }
};

int main() { Printer().print(Doc("Report", 12)); }` } },
    { type: 'practical', level: 'متقدم',
      q: 'لماذا لا يستطيع <code>Vault</code> قراءة <code>badge_</code> الخاص بـ <code>Guard</code> في مثال الاتجاهية؟ وما الحل لو أردت ذلك؟',
      hint: 'اقرأ قاعدة الاتجاه.',
      solution: { h: 'لأن <code>Guard</code> لم يعلن <code>Vault</code> صديقًا. الحل: إضافة <code>friend class Vault;</code> داخل <code>Guard</code> أو إتاحة getter عام.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ماذا يعني <code>friend class B;</code> داخل A؟',
      options: ['A يصل إلى خاص B', 'كل دوال B تصل إلى خاص A', 'B يرث من A', 'A صديق B'], answer: 1,
      explain: 'A هو الذي يمنح.',
      wrong: { 0: 'العكس.', 2: 'ليست وراثة.', 3: 'العكس.' } },
    { type: 'mcq', q: 'هل الصداقة متبادلة تلقائيًا؟',
      options: ['نعم', 'لا', 'فقط للدوال', 'فقط في الوراثة'], answer: 1,
      explain: 'اتجاهية.',
      wrong: { 0: 'لا.', 2: 'لا.', 3: 'لا.' } },
    { type: 'tf', q: 'الصداقة تُورَّث للأصناف المشتقة.', answer: false,
      explain: 'لا تُورَّث.' },
    { type: 'tf', q: 'يمكن جعل دالة عضو واحدة فقط من صنف آخر صديقة.', answer: true,
      explain: '<code>friend void B::f(A&amp;);</code>.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
class A {
    int v_ = 3;
    friend class B;
};
class B {
public:
    int get(const A& a) const { return a.v_ * 10; }
};
int main() { cout << B().get(A()) << endl; }`,
      options: ['3', '30', 'خطأ ترجمة', '0'], answer: 1,
      explain: '<code>B</code> صديق فيقرأ 3 ويضربها بـ 10.',
      wrong: { 0: 'يضرب في 10.', 2: 'B صديق.', 3: 'ليس صفرًا.' } },
    { type: 'error', q: 'ما الخطأ هنا؟', code: String.raw`class A { int v_ = 1; };
class B {
public:
    int get(const A& a) { return a.v_; }
};`,
      options: ['لا صداقة فلا وصول إلى v_ الخاص', 'لأن get ليست const', 'لأن int', 'لا خطأ'], answer: 0,
      explain: 'A لم يعلن B صديقًا.',
      wrong: { 1: 'ليس السبب.', 2: 'ليس السبب.', 3: 'خطأ ترجمة.' } },
    { type: 'complete', q: 'أكمل لمنح الصنف Mechanic حق الوصول.', code: 'class Engine {\n    int rpm_;\n    ______ class Mechanic;\n};', accepted: ['friend'],
      explain: '<code>friend class</code>.' },
    { type: 'analysis', q: 'أي خيار أدق في منح الصلاحية؟',
      options: ['friend لدالة عضو واحدة', 'friend لصنف كامل', 'جعل كل الأعضاء عامة', 'حذف private'], answer: 0,
      explain: 'يحدد أقل وصول لازم.',
      wrong: { 1: 'أوسع.', 2: 'يكسر التغليف.', 3: 'يكسر التغليف.' } },
    { type: 'thinking', q: 'لماذا يُعد Node و List مثالًا مناسبًا للصنف الصديق؟',
      options: ['لأنهما تفصيل داخلي واحد صُمم معًا', 'لأن Node كبير', 'لأن List ساكن', 'لأن الصداقة أسرع'], answer: 0,
      explain: 'العلاقة بينهما وثيقة.',
      wrong: { 1: 'لا.', 2: 'لا.', 3: 'لا.' } }
  ]
};
