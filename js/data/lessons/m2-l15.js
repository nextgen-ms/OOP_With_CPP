/* Module 02 — Lesson 15: this Pointer */
window.LESSONS['m2-l15'] = {
  ar: 'المؤشر this',
  meta: { min: 28, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'تعلمنا أن لكل كائن نسخته الخاصة من البيانات، وأن كود الدوال محفوظ <strong>مرة واحدة فقط</strong> للـ class كله. هذا يطرح سؤالًا مهمًا: عندما نكتب <code>a.deposit(50)</code> ثم <code>b.deposit(20)</code>، كيف تعرف الدالة الواحدة هل تعدّل رصيد <code>a</code> أم رصيد <code>b</code>؟' },
      { t: 'p', h: 'الجواب هو المؤشر المخفي <code>this</code>: معامل إضافي يمرره المترجم تلقائيًا في كل استدعاء لدالة عضو، ويحمل عنوان الكائن الذي استُدعيت عليه الدالة. في هذا الدرس نفهم طبيعته، ونتعلم استخداماته العملية: حل تضارب الأسماء، وتسلسل الاستدعاءات (<span class="en">method chaining</span>)، ومقارنة الكائن بنفسه.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'شرح كيف يمرر المترجم <code>this</code> كمعامل مخفي ولماذا نحتاجه.',
        'معرفة نوع <code>this</code> في الدوال العادية (<code>Class* const</code>) وفي الدوال <code>const</code> (<code>const Class*</code>).',
        'استخدام <code>this-&gt;</code> لحل تضارب أسماء المعاملات مع أسماء الأعضاء.',
        'بناء دوال تُرجع <code>*this</code> بالمرجع لتسلسل الاستدعاءات بشكل صحيح.',
        'مقارنة <code>this</code> بعنوان معامل لاكتشاف حالة «الكائن مع نفسه».',
        'تفسير لماذا لا تملك الدوال <code>static</code> مؤشر <code>this</code>.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'ما هو this؟' },
      { t: 'def', term: 'this', h: 'مؤشر مخفي متاح داخل كل <strong>دالة عضو غير static</strong>، يحمل عنوان الكائن الذي استُدعيت عليه الدالة. نوعه في الدالة العادية <code>Class* const</code> (مؤشر ثابت العنوان إلى كائن قابل للتعديل).' },
      { t: 'p', h: 'عندما تكتب داخل الدالة <code>balance += amount;</code> فالمترجم يفهمها فعليًا على أنها <code>this-&gt;balance += amount;</code>. أي استخدام لاسم عضو داخل دالة عضو يُقرأ ضمنيًا عبر <code>this</code>.' },
      { t: 'h3', h: 'ماذا يفعل المترجم؟' },
      { t: 'p', h: 'يحوّل الاستدعاء <code>a.deposit(50)</code> إلى ما يشبه <code>Account::deposit(&amp;a, 50)</code>، فيصير عنوان <code>a</code> هو المعامل الأول المخفي. هذه صورة مبسطة (الأسماء الداخلية الحقيقية تختلف)، لكنها تفسر السلوك تمامًا.' },
      { t: 'callout', k: 'key', title: 'تذكّر', h: 'كل <span class="en">object</span> يحمل بياناته، والدالة مشتركة. <code>this</code> هو الجسر الذي يربط الدالة المشتركة بالبيانات الخاصة بكل كائن.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'نوع this بحسب الدالة' },
      { t: 'table', head: ['الدالة', 'نوع this', 'معنى ذلك'], rows: [
        ['عادية <code>void f()</code>', '<code>Class* const</code>', 'تستطيع تعديل أعضاء الكائن، لكن لا يمكن جعل this يشير لكائن آخر'],
        ['<code>void f() const</code>', '<code>const Class* const</code>', 'لا تستطيع تعديل أعضاء الكائن (تفصيلها في الدرسين القادمين)'],
        ['<code>static void f()</code>', 'لا يوجد this', 'لا ترتبط بكائن معين فلا تملك مؤشرًا إليه']
      ]},
      { t: 'p', h: 'ملاحظة: <code>this</code> نفسه «قيمة» مؤقتة (<span class="en">prvalue</span>) وليس متغيرًا، فلا يمكنك كتابة <code>this = &amp;other;</code>. لذلك يوصف نوعه بأنه مؤشر لا يتغير عنوانه.' },
      { t: 'h3', h: 'الاستخدامات العملية' },
      { t: 'ul', items: [
        '<strong>حل تضارب الأسماء:</strong> عندما يحمل المعامل نفس اسم العضو، فالاسم المحلي «يحجب» (<span class="en">shadows</span>) العضو، ونستخدم <code>this-&gt;name</code> للوصول للعضو.',
        '<strong>تسلسل الاستدعاءات:</strong> إرجاع <code>*this</code> بالمرجع (<code>Class&amp;</code>) يتيح كتابة <code>obj.a().b().c()</code> فيُطبَّق كل استدعاء على نفس الكائن.',
        '<strong>تمرير الكائن الحالي:</strong> لدالة أخرى أو لكائن آخر (مثل تسجيل الكائن نفسه عند كائن مدير).',
        '<strong>حماية الكائن من نفسه:</strong> فحص <code>this == &amp;other</code> عند النسخ، وهو أساس فحص «الإسناد الذاتي» الذي سنراه في الوحدة الثالثة.'
      ]},
      { t: 'h3', h: 'لماذا لا تملك الدوال static مؤشر this؟' },
      { t: 'p', h: 'الدالة <code>static</code> تنتمي إلى الـ <span class="en">class</span> نفسه لا إلى كائن، وقد تُستدعى دون وجود أي كائن (<code>Account::count()</code>). فلا يوجد «كائن حالي» ليحمل <code>this</code> عنوانه، وبالتالي لا يمكنها الوصول لأعضاء غير static مباشرة. سنتناول الأعضاء static بالتفصيل في الوحدة الخامسة.' },
      { t: 'callout', k: 'warn', title: 'لا تفرط في استخدامه', h: 'لا حاجة لكتابة <code>this-&gt;</code> في كل سطر؛ فهي لا تضيف معنى حيث لا يوجد تضارب. استخدمها عندما تحل مشكلة فعلية أو توضح قصدك.' },
      { t: 'callout', k: 'info', title: 'علاقة هذا الدرس بما قبله وما بعده', h: 'في درس الذاكرة رأينا أن الدوال مشتركة والبيانات مستقلة؛ <code>this</code> هو الآلية التي تجعل هذا ممكنًا. وفي الدرس التالي سنرى كيف يغيّر <code>const</code> نوع <code>this</code>.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm2e-this-call', title: 'كيف يُمرَّر this؟', cap: 'استدعاءان بكائنين مختلفين لدالة واحدة؛ الفرق الوحيد هو العنوان المخفي الذي يُمرَّر.' },
      { t: 'diagram', id: 'object-memory', title: 'تذكير: البيانات منفصلة والدوال مشتركة', cap: 'لأن الدوال مشتركة نحتاج this لنعرف أي كائن نعدّل.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'حل تضارب الأسماء', code: String.raw`#include <iostream>
using namespace std;

class Point {
    int x = 0;
    int y = 0;
public:
    void set(int x, int y) {
        this->x = x;     // العضو = المعامل
        this->y = y;
    }
    void print() const { cout << "(" << x << ", " << y << ")" << endl; }
};

int main() {
    Point p;
    p.set(3, 4);
    p.print();
}`,
        output: '(3, 4)',
        steps: ['المعاملان <code>x</code> و<code>y</code> لهما نفس اسم العضوين، فداخل <code>set</code> الاسم <code>x</code> وحده يعني المعامل.', '<code>this-&gt;x</code> تعني بوضوح «العضو x في الكائن الحالي».', 'بدون <code>this-&gt;</code> سيكون السطر <code>x = x;</code> إسنادًا للمعامل إلى نفسه ولن يتغير العضو.'],
        why: 'هذا يسمح باختيار أسماء معاملات واضحة تطابق الأعضاء دون اضطرارنا لاختراع أسماء مثل <code>newX</code>.',
        notes: ['بديل شائع: تسمية الأعضاء بلاحقة مثل <code>x_</code> فلا يحدث تضارب أصلًا.', 'الأفضل في الدوال التي تهيئ الكائن استخدام قائمة التهيئة (<span class="en">initializer list</span>)، وستأتي في الوحدة الثالثة.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'تسلسل الاستدعاءات بإرجاع *this', code: String.raw`#include <iostream>
using namespace std;

class Rectangle {
    double w = 1, h = 1;
public:
    Rectangle& setWidth(double w)  { this->w = w; return *this; }
    Rectangle& setHeight(double h) { this->h = h; return *this; }
    Rectangle& scale(double k)     { w *= k; h *= k; return *this; }
    double area() const { return w * h; }
};

int main() {
    Rectangle r;
    r.setWidth(4).setHeight(3).scale(2);   // سلسلة على نفس الكائن
    cout << r.area() << endl;
}`,
        output: '48',
        steps: ['كل دالة تُرجع <code>*this</code> أي الكائن نفسه، ونوع الإرجاع <code>Rectangle&amp;</code> مرجع لا نسخة.', '<code>r.setWidth(4)</code> تعدّل <code>r</code> وتعيده، فيُستدعى عليه <code>setHeight(3)</code> وهكذا.', '<code>scale(2)</code> تضاعف الأبعاد فيصبح العرض 8 والارتفاع 6، وبالتالي المساحة 8×6 = 48.'],
        why: 'الإرجاع بالمرجع هو ما يجعل السلسلة تعمل على الكائن الأصلي، بينما الإرجاع بالقيمة ينشئ نسخة مؤقتة تُعدَّل بدلًا منه.',
        notes: ['<code>*this</code> هو الكائن نفسه، و<code>this</code> هو عنوانه.', 'هذا الأسلوب منتشر في واجهات «Fluent» ومكتبات البناء (builders).'] },
      { t: 'code', level: 'ADVANCED', title: 'أنواع this والمقارنة بالعنوان', code: String.raw`#include <iostream>
#include <string>
#include <type_traits>
using namespace std;

class Tag {
    string text;
public:
    explicit Tag(string t) : text(std::move(t)) {}

    // في دالة عادية: this من النوع Tag*
    Tag& copyFrom(const Tag& other) {
        static_assert(is_same<decltype(this), Tag*>::value, "non-const this");
        if (this == &other) {                      // هل هو نفس الكائن؟
            cout << "self-copy ignored" << endl;
            return *this;
        }
        text = other.text;
        cout << "copied: " << text << endl;
        return *this;
    }

    // في دالة const: this من النوع const Tag*
    const string& get() const {
        static_assert(is_same<decltype(this), const Tag*>::value, "const this");
        return text;
    }
};

int main() {
    Tag a("A"), b("B");
    a.copyFrom(b);
    a.copyFrom(a);
    cout << a.get() << endl;
}`,
        output: 'copied: B\nself-copy ignored\nB',
        steps: ['<code>decltype(this)</code> يعطي نوع <code>this</code>، و<code>static_assert</code> يتحقق منه وقت الترجمة: <code>Tag*</code> في الدالة العادية و<code>const Tag*</code> في الدالة <code>const</code>.', '<code>this == &amp;other</code> يقارن عنوان الكائن الحالي بعنوان المعامل؛ إن تساويا فهما نفس الكائن.', '<code>a.copyFrom(a)</code> تكشف حالة النسخ الذاتي فنتجنب عملًا لا فائدة منه.'],
        why: 'في الأصناف التي تدير موارد ديناميكية قد يكون النسخ الذاتي خطيرًا (تحرير الذاكرة قبل نسخها). فحص العنوان تحصين بسيط وشائع.',
        notes: ['<code>decltype(this)</code> من C++11، وهي أداة تعليمية هنا لإثبات النوع ولا تُكتب في الكود المعتاد.', 'سنعيد هذا الفحص داخل <code>operator=</code> في الوحدة الثالثة.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'Query Builder بواجهة متسلسلة', code: String.raw`#include <iostream>
#include <string>
#include <utility>
using namespace std;

class Query {
    string table_;
    string where_;
    int limit_ = -1;
public:
    Query& from(string t)  { table_ = std::move(t); return *this; }
    Query& where(string w) { where_ = std::move(w); return *this; }
    Query& limit(int n)    { limit_ = n; return *this; }

    string build() const {
        string sql = "SELECT * FROM " + table_;
        if (!where_.empty()) sql += " WHERE " + where_;
        if (limit_ >= 0)     sql += " LIMIT " + to_string(limit_);
        return sql;
    }
};

int main() {
    Query q;
    q.from("users").where("age > 18").limit(10);
    cout << q.build() << endl;
}`,
        output: 'SELECT * FROM users WHERE age > 18 LIMIT 10',
        steps: ['كل دالة ضبط تعدّل جزءًا من الحالة وتعيد المرجع إلى نفس الكائن.', 'الاستدعاءات المتسلسلة تُقرأ كجملة طبيعية: من users حيث age > 18 بحد أقصى 10.', '<code>build()</code> دالة <code>const</code> لأنها تقرأ الحالة فقط وتنتج نصًا.'],
        why: 'الواجهة المتسلسلة تقلل التكرار (<code>q.</code> في كل سطر) وتجعل الكود أوضح، ومنتشرة في مكتبات الاستعلام والإعدادات.',
        notes: ['هذا مثال تعليمي لبناء نص فقط؛ لا يحمي من حقن SQL ولا يصلح لاستخدام حقيقي مع قواعد البيانات.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'this مقابل *this مقابل &amp;other', head: ['العبارة', 'ماذا تعني', 'نوعها (في دالة عادية)'], rows: [
        ['<code>this</code>', 'عنوان الكائن الحالي', '<code>Class*</code>'],
        ['<code>*this</code>', 'الكائن الحالي نفسه', '<code>Class&amp;</code> (قيمة lvalue)'],
        ['<code>&amp;other</code>', 'عنوان كائن آخر مُمرَّر كمعامل', '<code>const Class*</code> إذا كان other ثابتًا'],
        ['<code>this-&gt;x</code>', 'العضو x للكائن الحالي', 'نوع العضو']
      ]},
      { t: 'table', cap: 'الإرجاع بالمرجع مقابل بالقيمة عند التسلسل', head: ['', 'Class&amp; (مرجع)', 'Class (قيمة)'], rows: [
        ['ما يُرجَع', 'الكائن الأصلي نفسه', 'نسخة منه'],
        ['السلسلة تعدّل', 'الكائن الأصلي', 'نسخًا مؤقتة تتبعثر'],
        ['التكلفة', 'لا نسخ', 'نسخ في كل خطوة'],
        ['الاستخدام الصحيح للتسلسل', 'نعم', 'لا']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'code', t: 'مكتبات الإعدادات', h: 'واجهات مثل <code>Window().title("A").size(800, 600).show()</code> تعتمد على إرجاع <code>*this</code>.' },
        { ic: 'cart', t: 'بناء الطلبات', h: 'بناء كائن طلب أو استعلام بخطوات اختيارية يقرأ كجملة واحدة.' },
        { ic: 'network', t: 'تسجيل الكائن لدى مدير', h: 'كائن يمرر <code>this</code> إلى مدير الأحداث ليستدعيه لاحقًا (مع الحذر من عمر الكائن).' },
        { ic: 'shield', t: 'تصميم النسخ والإسناد', h: 'فحص <code>this != &amp;other</code> في عوامل الإسناد لحماية الأصناف التي تملك موارد.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Counter {
public:
    int n = 0;
    Counter add(int x) {      // يرجع نسخة!
        n += x;
        return *this;
    }
};
// Counter c; c.add(1).add(2).add(3);   → c.n == 1 فقط`, why: 'الإرجاع بالقيمة ينشئ نسخة مؤقتة من الكائن، فيُطبَّق الاستدعاء التالي على النسخة وليس على <code>c</code>. لذلك لا يتغير <code>c</code> إلا بالاستدعاء الأول.', right: String.raw`class Counter {
public:
    int n = 0;
    Counter& add(int x) {     // يرجع مرجعًا للكائن نفسه
        n += x;
        return *this;
    }
};
// Counter c; c.add(1).add(2).add(3);   → c.n == 6`, avoid: 'اجعل دوال التسلسل تُرجع <code>Class&amp;</code> دائمًا، وراجع نوع الإرجاع إن لم تتغير الحالة كما تتوقع.' },
      { t: 'fix', wrong: String.raw`class Item {
    int count = 0;
public:
    static int total() {
        return count;        // ✗ ERROR: لا يوجد this
    }
};`, why: 'الدالة <code>static</code> لا ترتبط بكائن فلا تملك <code>this</code>، وبالتالي لا يمكنها قراءة عضو غير static مباشرة. المترجم لا يعرف أي كائن تقصد.', right: String.raw`class Item {
    static int count;        // عضو static: مشترك بين الكائنات
public:
    static int total() { return count; }   // ✓
};
int Item::count = 0;`, avoid: 'إن احتاجت الدالة بيانات كائن فاجعلها دالة عادية، وإن كانت المعلومة مشتركة فاجعلها static.' },
      { t: 'fix', wrong: String.raw`class Student {
    int id;
public:
    void setId(int id) {
        id = id;          // يُسند المعامل إلى نفسه
    }
};`, why: 'الاسم <code>id</code> داخل الدالة يشير إلى المعامل، فالسطر لا يغيّر العضو إطلاقًا، ويبقى العضو بقيمة غير معرفة.', right: String.raw`class Student {
    int id = 0;
public:
    void setId(int id) {
        this->id = id;    // العضو = المعامل
    }
};`, avoid: 'فعّل تحذيرات المترجم (<code>-Wall -Wshadow</code>) فهي تنبه إلى حجب الأسماء، أو اعتمد لاحقة للأعضاء مثل <code>id_</code>.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'استخدم <code>this-&gt;</code> فقط عند الحاجة: تضارب أسماء، أو لتوضيح قصد، أو داخل القوالب عند الوصول لأعضاء الأصناف الأم.',
        'دوال التسلسل تُرجع <code>Class&amp;</code> وتنتهي بـ <code>return *this;</code>.',
        'لا تحتفظ بـ <code>this</code> أو مؤشر للكائن بعد انتهاء عمره (مؤشر معلّق).',
        'تجنب <code>delete this;</code> إلا في تصميمات خاصة جدًا وبفهم كامل لعواقبها.',
        'في الأصناف التي تملك موارد، افحص الإسناد الذاتي قبل تحرير أي مورد.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        '<code>this</code> معامل مخفي يحمل عنوان الكائن الذي استُدعيت عليه الدالة العضو.',
        'نوعه <code>Class* const</code> في الدالة العادية و<code>const Class*</code> في الدالة <code>const</code>.',
        'نستخدمه لحل تضارب الأسماء ولتمرير الكائن الحالي ولإرجاع <code>*this</code> بالمرجع في التسلسل.',
        'الإرجاع بالقيمة يكسر التسلسل لأنه يعمل على نسخ.',
        'الدوال <code>static</code> لا تملك <code>this</code> ولا تصل لأعضاء الكائن مباشرة.',
        'فحص <code>this == &amp;other</code> أساس حماية الإسناد الذاتي.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>class Counter</code> فيه <code>int n</code> ودوال <code>add(int)</code> و<code>reset()</code> و<code>get() const</code>، بحيث يمكن كتابة <code>c.add(5).add(7).reset().add(1);</code>. ما قيمة <code>get()</code> بعدها؟',
      hint: 'كل دالة تغيّر الحالة تُرجع <code>Counter&amp;</code> مع <code>return *this;</code>.',
      solution: { h: 'بعد التسلسل تكون القيمة 1 لأن <code>reset()</code> صفّرت العداد قبل <code>add(1)</code>.', code: String.raw`#include <iostream>
using namespace std;

class Counter {
    int n = 0;
public:
    Counter& add(int x) { n += x; return *this; }
    Counter& reset()    { n = 0;  return *this; }
    int get() const { return n; }
};

int main() {
    Counter c;
    c.add(5).add(7).reset().add(1);
    cout << c.get() << endl;   // 1
}` } },
    { type: 'analysis', level: 'متوسط', q: 'ماذا تطبع الدالة <code>main</code> التالية؟ ولماذا؟', code: String.raw`class Node {
public:
    int v = 0;
    Node* self() { return this; }
};
int main() {
    Node a, b;
    cout << (a.self() == &a) << (a.self() == &b);
}`,
      hint: 'ماذا يرجع <code>this</code> داخل الدالة عند استدعائها على <code>a</code>؟',
      solution: { h: 'تطبع <code>10</code>. لأن <code>a.self()</code> ترجع عنوان <code>a</code> نفسه، فهي تساوي <code>&amp;a</code> ولا تساوي <code>&amp;b</code>.' } },
    { type: 'thinking', level: 'متقدم', q: 'صمم <code>class Settings</code> بواجهة متسلسلة تسمح بـ <code>Settings().theme("dark").fontSize(14).autoSave(true)</code>. هل سيعمل التسلسل على كائن مؤقت؟ وماذا لو أردنا تخزين النتيجة في متغير؟',
      hint: 'الكائن المؤقت يعيش حتى نهاية العبارة الكاملة. وماذا لو خزّنت المرجع المُرجَع فقط؟',
      solution: { h: 'يعمل التسلسل على الكائن المؤقت لأن الدوال تُرجع مرجعًا إليه طوال العبارة. لكن <code>auto&amp; s = Settings().theme("dark");</code> يترك <code>s</code> مرجعًا لكائن مؤقت دُمّر بنهاية العبارة (مرجع معلّق). لتخزين الإعدادات انسخ الكائن أو أنشئه أولًا: <code>Settings s; s.theme("dark");</code> أو أضف دالة <code>build()</code> تُرجع قيمة.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الذي يحمله المؤشر <code>this</code> داخل دالة عضو؟', options: ['عنوان الـ class', 'عنوان الكائن الذي استُدعيت عليه الدالة', 'عنوان أول دالة في الـ class', 'قيمة أول عضو بيانات'], answer: 1,
      explain: 'يمرر المترجم عنوان الكائن كمعامل مخفي، فيحمل <code>this</code> عنوان الكائن الحالي.',
      wrong: { 0: 'الـ class وصف ولا يملك عنوانًا بهذا المعنى في وقت التشغيل.', 2: 'لا علاقة لعناوين الدوال بـ this.', 3: 'this مؤشر وليس قيمة عضو.' } },
    { type: 'mcq', q: 'ما نوع <code>this</code> داخل دالة عضو <code>const</code> في class اسمه <code>Box</code>؟', options: ['Box*', 'const Box*', 'Box&', 'static Box*'], answer: 1,
      explain: 'في الدالة const يشير this إلى كائن ثابت، فنوعه <code>const Box*</code> ولذلك لا يمكن تعديل الأعضاء عبره.',
      wrong: { 0: 'هذا نوعه في الدالة غير const.', 2: 'this مؤشر وليس مرجعًا.', 3: 'static ليست جزءًا من نوع this، والدوال static لا تملك this أصلًا.' } },
    { type: 'tf', q: 'تستطيع الدالة <code>static</code> استخدام <code>this</code> للوصول إلى أعضاء الكائن.', answer: false,
      explain: 'الدوال static لا ترتبط بكائن معين فلا تملك this.' },
    { type: 'tf', q: 'إرجاع <code>*this</code> بالمرجع (<code>Class&amp;</code>) هو ما يسمح بتسلسل الاستدعاءات على نفس الكائن.', answer: true,
      explain: 'الإرجاع بالمرجع يعيد الكائن الأصلي نفسه فيُطبَّق الاستدعاء التالي عليه.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`class C {
public:
    int n = 0;
    C add(int x) { n += x; return *this; }   // يرجع بالقيمة
};
int main() {
    C c;
    c.add(1).add(2).add(3);
    cout << c.n;
}`, options: ['6', '1', '3', '0'], answer: 1,
      explain: 'الاستدعاء الأول يعدّل c فتصبح 1 ثم يرجع نسخة مؤقتة، والاستدعاءان التاليان يعدّلان تلك النسخة فقط.',
      wrong: { 0: 'كان سيصح لو كان نوع الإرجاع C&amp;.', 2: 'التعديلات اللاحقة طُبقت على نسخة مؤقتة لا على c.', 3: 'الاستدعاء الأول عدّل c فعلًا.' } },
    { type: 'error', q: 'ما الخطأ في هذا الكود؟', code: String.raw`class A {
    int v = 0;
public:
    static int get() { return this->v; }
};`, options: ['v يجب أن تكون public', 'الدالة static لا تملك this', 'نسيان const بعد get()', 'لا يوجد خطأ'], answer: 1,
      explain: 'الدوال static لا تملك مؤشر this فلا يمكنها الوصول إلى <code>v</code> غير static.',
      wrong: { 0: 'المشكلة ليست في مستوى الوصول.', 2: 'الدالة static لا يمكن أن تكون const.', 3: 'يوجد خطأ ترجمة.' } },
    { type: 'complete', q: 'أكمل لتمييز العضو عن المعامل:', code: String.raw`void setAge(int age) {
    ____->age = age;
}`, accepted: ['this'], explain: 'نستخدم <code>this-&gt;age</code> للإشارة إلى العضو في الكائن الحالي.' },
    { type: 'analysis', q: 'لماذا يفحص هذا الكود <code>this == &amp;other</code>؟', code: String.raw`Tag& copyFrom(const Tag& other) {
    if (this == &other) return *this;
    text = other.text;
    return *this;
}`, options: ['لتسريع المقارنة بين النصوص', 'لاكتشاف أن الكائن يُنسخ إلى نفسه وتجنب العمل غير اللازم أو الخطر', 'لأن المترجم يشترطها', 'لتحويل other إلى مؤشر'], answer: 1,
      explain: 'تساوي العنوانين يعني أن الكائن نفسه، فلا داعي للنسخ، وقد يكون النسخ خطرًا في الأصناف التي تدير موارد.',
      wrong: { 0: 'الفحص يقارن عناوين وليس نصوصًا.', 2: 'ليس إلزاميًا من المترجم.', 3: 'لا يحوّل شيئًا.' } },
    { type: 'thinking', q: 'تريد واجهة <code>logger.level("info").tag("db").write("msg")</code>. ما التصميم الصحيح للدالتين <code>level</code> و<code>tag</code>؟', options: ['تُرجعان void', 'تُرجعان Logger بالقيمة', 'تُرجعان Logger&amp; وتنتهيان بـ return *this', 'تُرجعان مؤشرًا جديدًا بـ new في كل مرة'], answer: 2,
      explain: 'الإرجاع بالمرجع مع <code>*this</code> يضمن أن السلسلة كلها تعمل على نفس الكائن دون نسخ أو تخصيص ديناميكي.',
      wrong: { 0: 'لا يمكن ربط استدعاء بعد void.', 1: 'ينسخ الكائن وتتبعثر التعديلات.', 3: 'تسريب ذاكرة وتعقيد بلا مبرر.' } }
  ]
};
