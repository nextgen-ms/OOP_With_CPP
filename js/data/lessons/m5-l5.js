/* Module 05 — Lesson 05: Friend Functions */
window.LESSONS['m5-l5'] = {
  ar: 'الدوال الصديقة (Friend Functions)',
  meta: { min: 40, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'الأعضاء الخاصة محمية من الخارج، وهذا هو الأصل. لكن أحيانًا تحتاج دالة <em>ليست عضوًا</em> في الصنف إلى الوصول إلى تفاصيله، مثل دالة تطبع كائنًا أو تقارن كائنين من صنفين مختلفين. هنا تأتي الصداقة (<span class="en">friend</span>): الصنف نفسه يمنح دالة محددة حق الوصول.' },
      { t: 'p', h: 'الصداقة أداة محدودة الاستعمال: تُستعمل عندما يكون الوصول منطقيًا ولا يناسب أن تكون الدالة عضوًا، وليست طريقة لكسر التغليف.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['إعلان دالة صديقة (<span class="en">friend function</span>) داخل الصنف.', 'معرفة أن الدالة الصديقة ليست عضوًا ولا تملك <code>this</code>.', 'تعريف الدالة الصديقة داخل الصنف أو خارجه.', 'استعمال الصداقة مع دالة تعمل على كائنين من صنفين.', 'معرفة أن الصداقة تُمنح ولا تُؤخذ، ولا تُورَّث ولا تنتقل.', 'التمييز بين متى تكون الصداقة مناسبة ومتى يكفي الوصول العام.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'الصيغة' },
      { t: 'code', level: 'BASIC', title: 'أبسط دالة صديقة', code: String.raw`#include <iostream>
using namespace std;

class Secret {
    int code_ = 1234;
    friend void reveal(const Secret& s);   // grants access
};

void reveal(const Secret& s) {
    cout << "code=" << s.code_ << endl;     // private access allowed
}

int main() {
    Secret s;
    reveal(s);
}`,
        output: 'code=1234',
        steps: ['<code>friend</code> داخل الصنف تعني أن <code>reveal</code> مسموح لها بالوصول إلى الخاص.', '<code>reveal</code> دالة عادية خارج الصنف، تُستدعى دون <code>s.</code> قبلها.', 'تصل إلى <code>code_</code> الخاص عبر الكائن الممرَّر.'],
        why: 'الإعلان <code>friend</code> يمكن وضعه في أي قسم (public/private) دون فرق.' },
      { t: 'table', cap: 'خصائص الدالة الصديقة', head: ['الخاصية', 'التفصيل'], rows: [
        ['عضو في الصنف؟', 'لا'],
        ['تملك <code>this</code>؟', 'لا، تحتاج كائنًا معاملًا'],
        ['تُستدعى بـ', '<code>f(obj)</code> لا <code>obj.f()</code>'],
        ['تتأثر بـ public/private', 'لا، موضع الإعلان لا يهم'],
        ['من يمنحها؟', 'الصنف نفسه فقط']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'الصنف هو الذي يعلن صديقه. دالة خارجية لا تستطيع أن «تعلن نفسها» صديقة لصنف.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'تعريف الدالة داخل الصنف' },
      { t: 'code', level: 'INTERMEDIATE', title: 'friend مع تعريف داخلي', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Point {
    int x_, y_;
public:
    Point(int x, int y) : x_(x), y_(y) {}
    friend ostream& operator<<(ostream& os, const Point& p) {
        return os << "(" << p.x_ << ", " << p.y_ << ")";
    }
    friend bool same(const Point& a, const Point& b) {
        return a.x_ == b.x_ && a.y_ == b.y_;
    }
};

int main() {
    Point a(1, 2), b(1, 2), c(3, 4);
    cout << a << " " << boolalpha << same(a, b) << " " << same(a, c) << endl;
}`,
        output: '(1, 2) true false',
        steps: ['التعريف داخل الصنف يجعلها <code>inline</code> ضمنيًا، لكنها تبقى <em>غير عضو</em>.', '<code>operator&lt;&lt;</code> مثال شائع لأن الطرف الأيسر <code>ostream</code> وليس صنفنا.', '<code>same</code> دالة صديقة عادية تقارن كائنين.'],
        why: 'الدالة المعرفة داخل الصنف بـ friend تُرى فقط بالبحث المعتمد على المعاملات (ADL).' },
      { t: 'h3', h: 'صداقة تربط صنفين' },
      { t: 'code', level: 'ADVANCED', title: 'دالة واحدة صديقة لصنفين', code: String.raw`#include <iostream>
using namespace std;

class Wallet;   // forward declaration

class Bank {
    double cash_ = 500;
    friend void transfer(Bank& b, Wallet& w, double amount);
};

class Wallet {
    double money_ = 20;
    friend void transfer(Bank& b, Wallet& w, double amount);
};

void transfer(Bank& b, Wallet& w, double amount) {
    if (amount > b.cash_) return;
    b.cash_ -= amount;
    w.money_ += amount;
    cout << b.cash_ << " " << w.money_ << endl;
}

int main() {
    Bank bank; Wallet wallet;
    transfer(bank, wallet, 150);
}`,
        output: '350 170',
        steps: ['<code>transfer</code> تحتاج الوصول إلى خاص في صنفين، فكل صنف يعلنها صديقة.', 'التصريح الأمامي <code>class Wallet;</code> يسمح بذكر الاسم قبل تعريفه.', 'الناتج: 350 و170.'],
        why: 'دالة واحدة تعمل على صنفين تكون مبررًا حقيقيًا للصداقة.' },
      { t: 'h3', h: 'الصداقة لا تنتقل ولا تُورَّث' },
      { t: 'p', h: '«صديق صديقي ليس صديقي»، و«صديق الأب ليس صديق الابن». لو أعلن <code>A</code> الدالة <code>f</code> صديقة فلا يمنح هذا <code>f</code> أي حق على صنف آخر، ولا على الأصناف المشتقة من <code>A</code> إلا عبر ما تراه كواجهة الأب.' },
      { t: 'callout', k: 'warn', title: 'تنبيه', h: 'كل <code>friend</code> يوسّع واجهة الصنف الفعلية. أي تغيير في أعضاء الصنف الخاصة قد يكسر الدوال الصديقة، لذلك احتفظ بقائمتها قصيرة.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm5a-relations', title: 'الصداقة مقابل العلاقات', cap: 'الصداقة ليست علاقة ملكية بين الكائنات، بل إذن وصول على مستوى الصنف.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'تقرير موظف', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Employee {
    string name_;
    double salary_;
public:
    Employee(string n, double s) : name_(std::move(n)), salary_(s) {}
    friend void report(const Employee& e);
};

void report(const Employee& e) {
    cout << e.name_ << ": " << e.salary_ << endl;
}

int main() {
    Employee e("Ali", 6000);
    report(e);
}`,
        output: 'Ali: 6000',
        steps: ['<code>report</code> دالة طباعة خارجية تحتاج الاسم والراتب الخاصين.', 'لا حاجة لـ getters إضافية لو كان الوصول محصورًا بهذه الدالة.'],
        why: 'بديل عملي: دالة عامة <code>print()</code> عضو، فاختر الأبسط.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'friend مقابل getter مقابل دالة عضو', head: ['', 'friend', 'getter', 'دالة عضو'], rows: [
        ['الوصول للخاص', 'مباشر', 'عبر دالة', 'مباشر'],
        ['تغيير الواجهة العامة', 'لا', 'نعم', 'نعم'],
        ['يُستدعى', '<code>f(obj)</code>', '<code>obj.get()</code>', '<code>obj.f()</code>'],
        ['الأنسب', 'عملية على كائنين أو operator', 'قراءة قيمة', 'سلوك الكائن']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'print', t: 'طباعة', h: '<code>operator&lt;&lt;</code> يطبع كائنًا بتفاصيله الخاصة.' },
        { ic: 'compare', t: 'مقارنة', h: 'دالة تقارن كائنين داخليًا.' },
        { ic: 'bank', t: 'تحويل', h: 'دالة تعمل على حسابين أو صنفين.' },
        { ic: 'math', t: 'رياضيات', h: '<code>operator+</code> خارجي لكائن مع عدد.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`void peek(const Secret& s) {
    cout << s.code_;    // ✗ code_ خاص ولا friend`, why: 'الدالة غير مصرّح لها.', right: String.raw`class Secret { friend void peek(const Secret&); /*...*/ };   // ✓`, avoid: 'الصنف يجب أن يعلنها صديقة.' },
      { t: 'fix', wrong: String.raw`class A { friend void f(); };
f();   // ✗ إذا لم تُعرَّف f`, why: 'إعلان friend ليس تعريفًا للدالة.', right: String.raw`void f() { /* ... */ }   // ✓ عرّفها`, avoid: 'عرّف الدالة في مكان ما.' },
      { t: 'fix', wrong: String.raw`class A {
    void f() { /*...*/ }
    friend void g(A&);   // ✗ ثم g.f()`, why: 'الدالة الصديقة ليست عضوًا فلا تُستدعى بـ <code>a.g()</code>.', right: String.raw`g(a);   // ✓`, avoid: 'استدعها كدالة عادية.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['استعمل <code>friend</code> عندما تكون الدالة جزءًا منطقيًا من واجهة الصنف.', 'فضّل <code>operator&lt;&lt;</code> صديقًا لأن الطرف الأيسر ليس صنفك.', 'اجعل قائمة الأصدقاء قصيرة.', 'وثّق سبب الصداقة بتعليق.', 'إن كفى getter بسيط فهو أفضل من friend.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['<code>friend</code> يمنح دالة خارجية حق الوصول إلى الأعضاء الخاصة.', 'الدالة الصديقة ليست عضوًا ولا <code>this</code> لها.', 'الصنف وحده يمنح الصداقة.', 'الصداقة لا تنتقل ولا تُورَّث.', 'مناسبة لـ <code>operator&lt;&lt;</code> ودوال العمل على كائنين.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'هل يمكن لصنف كامل أن يكون صديقًا؟ نعم. الدرس القادم: <span class="en">Friend Classes</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب صنف <code>Box</code> بقيمة خاصة <code>side_ = 4</code> ودالة صديقة <code>volume</code> تطبع المكعب (الضلع ثلاث مرات).',
      hint: 'استعمل <code>friend</code>.',
      solution: { h: 'الناتج <code>64</code>.', code: String.raw`#include <iostream>
using namespace std;

class Box {
    int side_ = 4;
    friend int volume(const Box& b);
};

int volume(const Box& b) { return b.side_ * b.side_ * b.side_; }

int main() { cout << volume(Box()) << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'أضف <code>operator&lt;&lt;</code> صديقًا للصنف <code>Money</code> بحيث يطبع <code>"EGP 250"</code>.',
      hint: 'المعامل الأول <code>ostream&amp;</code>.',
      solution: { h: 'الناتج <code>EGP 250</code>.', code: String.raw`#include <iostream>
using namespace std;

class Money {
    int amount_;
public:
    explicit Money(int a) : amount_(a) {}
    friend ostream& operator<<(ostream& os, const Money& m) {
        return os << "EGP " << m.amount_;
    }
};

int main() { cout << Money(250) << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'اكتب صنفين <code>Cup</code> و<code>Jug</code> (كمية ml) ودالة صديقة <code>pour</code> تنقل 100ml من الإبريق إلى الكوب. ابدأ بـ 500 و0.',
      hint: 'الدالة صديقة للصنفين.',
      solution: { h: 'الناتج <code>400 100</code>.', code: String.raw`#include <iostream>
using namespace std;

class Jug;
class Cup {
    int ml_ = 0;
    friend void pour(Jug& j, Cup& c, int amount);
};
class Jug {
    int ml_ = 500;
    friend void pour(Jug& j, Cup& c, int amount);
};

void pour(Jug& j, Cup& c, int amount) {
    if (amount > j.ml_) return;
    j.ml_ -= amount;
    c.ml_ += amount;
    cout << j.ml_ << " " << c.ml_ << endl;
}

int main() {
    Jug j; Cup c;
    pour(j, c, 100);
}` } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما معنى <code>friend void f(const A&);</code> داخل A؟',
      options: ['f عضو في A', 'f مسموح لها بالوصول إلى الخاص في A', 'f تُورَّث', 'f ساكنة'], answer: 1,
      explain: 'منح وصول لا عضوية.',
      wrong: { 0: 'ليست عضوًا.', 2: 'لا تورَّث.', 3: 'ليست ساكنة.' } },
    { type: 'mcq', q: 'كيف تُستدعى الدالة الصديقة؟',
      options: ['<code>obj.f()</code>', '<code>f(obj)</code>', '<code>A::f()</code> دائمًا', '<code>this-&gt;f()</code>'], answer: 1,
      explain: 'لأنها ليست عضوًا.',
      wrong: { 0: 'ليست عضوًا.', 2: 'ليست ساكنة.', 3: 'لا this.' } },
    { type: 'tf', q: 'الدالة الصديقة تملك المؤشر <code>this</code>.', answer: false,
      explain: 'ليست عضوًا.' },
    { type: 'tf', q: 'الصنف هو من يمنح الصداقة.', answer: true,
      explain: 'لا تُؤخذ بالقوة.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
class A {
    int v_ = 7;
    friend int twice(const A& a);
};
int twice(const A& a) { return a.v_ * 2; }
int main() { cout << twice(A()) << endl; }`,
      options: ['7', '14', 'خطأ ترجمة', '0'], answer: 1,
      explain: '<code>v_</code> = 7 فالضعف 14.',
      wrong: { 0: 'نصف الناتج.', 2: 'الدالة صديقة فلا خطأ.', 3: 'ليس صفرًا.' } },
    { type: 'error', q: 'ما الخطأ هنا؟', code: String.raw`class A { int v_ = 1; };
int get(const A& a) { return a.v_; }`,
      options: ['لا friend ولا getter فالوصول إلى الخاص ممنوع', 'لأن int', 'لأن const', 'لا خطأ'], answer: 0,
      explain: 'يحتاج friend أو دالة عامة.',
      wrong: { 1: 'ليس السبب.', 2: 'ليس السبب.', 3: 'خطأ ترجمة.' } },
    { type: 'complete', q: 'أكمل لتمنح الدالة حق الوصول.', code: 'class A {\n    int v_;\n    ______ void show(const A&);\n};', accepted: ['friend'],
      explain: 'الكلمة المفتاحية <code>friend</code>.' },
    { type: 'analysis', q: 'لماذا يكون <code>operator&lt;&lt;</code> غالبًا دالة صديقة؟',
      options: ['لأن الطرف الأيسر <code>ostream</code> وليس صنفنا', 'لأنه أسرع', 'لأنه خاص', 'لأنه ساكن'], answer: 0,
      explain: 'لا يمكن أن يكون عضوًا في ostream.',
      wrong: { 1: 'ليس السبب.', 2: 'ليس السبب.', 3: 'ليس السبب.' } },
    { type: 'thinking', q: 'ما أكبر خطر في الإكثار من friend؟',
      options: ['اتساع الواجهة الفعلية وصعوبة تغيير التفاصيل الداخلية', 'بطء البرنامج', 'عدم الترجمة', 'استهلاك ذاكرة'], answer: 0,
      explain: 'كل صديق يعتمد على التفاصيل.',
      wrong: { 1: 'لا.', 2: 'لا.', 3: 'لا.' } }
  ]
};
