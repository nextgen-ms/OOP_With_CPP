/* Module 03 — Lesson 3: Parameterized Constructor */
window.LESSONS['m3-l3'] = {
  ar: 'الـ Parameterized Constructor',
  meta: { min: 30, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'الـ default constructor يعطي كل الكائنات حالة واحدة موحدة. لكن العالم الحقيقي لا يعمل هكذا: حساب بنكي يُفتح باسم صاحبه ومبلغ محدد، ومستطيل يُرسم بعرض وارتفاع معروفين، وطالب يُسجَّل برقمه الجامعي. لا يمكن أن تبدأ هذه الكائنات «فارغة» ثم تنتظر من يملؤها. الحل هو أن يستقبل الـ <span class="en">constructor</span> <strong>معلومات</strong> عند الولادة.' },
      { t: 'p', h: 'هذا هو الـ <span class="en">Parameterized Constructor</span>: constructor له معاملات. في هذا الدرس نتعلم كيف نكتبه ونستدعيه بالصيغ الثلاث (الأقواس والأقواس المعقوفة والإسناد)، وكيف نتحقق من القيم قبل قبولها، وما الفرق بين المعامل والعضو عند تطابق الاسم، ولماذا تحمي <code>{}</code> من التحويلات الضيقة، وكيف تمرر الحاويات والـ <code>new</code> الوسائط إلى الـ constructor.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'كتابة <span class="en">parameterized constructor</span> واستدعاؤه بالصيغ: <code>T t(a, b)</code> و<code>T t{a, b}</code> و<code>T t = T(a, b)</code>.',
        'حل مشكلة تطابق اسم المعامل مع اسم العضو باستخدام <code>this-&gt;</code> أو أسماء مختلفة.',
        'تمرير الكائنات الكبيرة (مثل <code>string</code>) بـ <code>const&amp;</code> بدل النسخ.',
        'التحقق من الوسائط داخل الـ constructor والتعامل مع القيم الخاطئة (تصحيح أو استثناء).',
        'فهم أثر التحويل الضمني والتحويل الضيق (<span class="en">narrowing</span>) على الوسائط.',
        'تمرير الوسائط إلى الـ constructor عند استخدام <code>new</code> والمصفوفات و<code>emplace_back</code>.',
        'إدراك أثر كتابة parameterized constructor على الـ default constructor.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'ما هو الـ Parameterized Constructor؟' },
      { t: 'def', term: 'Parameterized Constructor', h: 'هو <span class="en">constructor</span> يستقبل معاملًا واحدًا أو أكثر بلا قيم افتراضية لها، ويستخدمها لتحديد الحالة الابتدائية للكائن. بقواعد الـ constructor العامة نفسها: اسمه اسم الـ class وبلا نوع إرجاع.' },
      { t: 'p', h: 'الوسائط التي تكتبها عند تعريف الكائن تتحول إلى معاملات الـ constructor بنفس الترتيب والأنواع. المترجم يختار الـ constructor المناسب بمطابقة عدد الوسائط وأنواعها (وهذا سيصبح مهمًا جدًا في الدرس القادم عن التحميل الزائد).' },
      { t: 'h3', h: 'صيغ الاستدعاء' },
      { t: 'ul', items: [
        '<code>Rect r(3, 4);</code> — الأقواس التقليدية (<span class="en">direct initialization</span>).',
        '<code>Rect r{3, 4};</code> — الأقواس المعقوفة (<span class="en">list initialization</span>): تمنع التحويلات الضيقة.',
        '<code>Rect r = Rect(3, 4);</code> — إنشاء كائن مؤقت ثم تهيئة r به (في C++17 يُنشأ r مباشرة بلا نسخ).',
        '<code>new Rect(3, 4)</code> — الإنشاء على الـ heap وتُعاد عنوانه.',
        '<code>Rect(3, 4)</code> وحدها — كائن مؤقت (<span class="en">temporary</span>) يموت في نهاية العبارة.'
      ]},
      { t: 'callout', k: 'key', title: 'تذكير بالدرس السابق', h: 'بمجرد أن تكتب parameterized constructor يختفي الـ default constructor الضمني. فالسطر <code>Rect r;</code> يصبح خطأ ترجمة إلا إذا أضفت <code>Rect() = default;</code> أو constructor آخر يُستدعى بلا وسائط. هذا في الغالب مقصود: أنت تطلب أن يولد كل كائن ببيانات.' },
      { t: 'h3', h: 'ماذا تفعل بالوسائط؟' },
      { t: 'p', h: 'لها استخدامان رئيسيان: <strong>(1)</strong> نسخها إلى الأعضاء لتكون الحالة الابتدائية، <strong>(2)</strong> التحقق منها قبل ذلك لضمان الـ invariants. الـ constructor هو المكان الوحيد المضمون الذي يرى كل قيمة تدخل الكائن في بدايته، فهو أنسب نقطة للتحقق.' },
      { t: 'h3', h: 'تطابق الأسماء: المعامل والعضو' },
      { t: 'p', h: 'كثيرًا ما نريد تسمية المعامل بنفس اسم العضو لأنه يمثل نفس المعنى. المشكلة أن اسم المعامل يخفي اسم العضو داخل الدالة (<span class="en">shadowing</span>)، فالسطر <code>x = x;</code> يسند المعامل إلى نفسه ولا يمس العضو. العلاج: <code>this-&gt;x = x;</code> أو أسماء مختلفة (مثل <code>x_</code> للعضو، وهو العُرف الذي نستخدمه في الدورة). وفي الدرس الخامس سنرى أن قائمة التهيئة تحل المشكلة بأناقة لأن العضو يقع خارج القوسين.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'تمرير الوسائط: بالقيمة أم بالمرجع؟' },
      { t: 'p', h: 'الأنواع الصغيرة (<code>int</code>, <code>double</code>, <code>char</code>) تُمرَّر بالقيمة. أما الكائنات الأكبر مثل <code>std::string</code> و<code>std::vector</code> فالأفضل أن تُمرَّر بـ <code>const T&amp;</code> لتجنب نسخة إضافية. وسنرى لاحقًا أن التمرير بالقيمة ثم النقل (<code>move</code>) نمط حديث بديل، لكن <code>const&amp;</code> هو الأبسط والأوضح الآن.' },
      { t: 'h3', h: 'التحقق من القيم: ثلاث استراتيجيات' },
      { t: 'table', head: ['الاستراتيجية', 'مثال', 'متى تناسب؟'], rows: [
        ['التصحيح (<span class="en">clamp</span>)', '<code>if (v &lt; 0) v = 0;</code>', 'قيمة هامشية يمكن تحويلها لأقرب قيمة مقبولة دون ضرر'],
        ['رمي استثناء', '<code>throw std::invalid_argument(...)</code>', 'قيمة لا يمكن إصلاحها ويُراد رفض ولادة الكائن'],
        ['<code>assert</code>', '<code>assert(v &gt;= 0);</code>', 'أخطاء برمجة داخلية تُكتشف أثناء التطوير فقط']
      ]},
      { t: 'p', h: 'إن رمى الـ constructor استثناءً فالكائن <strong>لم يولد</strong> أصلًا: لا يُنفَّذ له destructor، ولا يبقى أي متغير يشير إليه. هذا ما يضمن أن لا يوجد كائن بحالة غير صالحة. الأعضاء التي اكتمل بناؤها قبل الاستثناء تُهدم تلقائيًا.' },
      { t: 'h3', h: 'التحويل الضمني والتحويل الضيق' },
      { t: 'p', h: 'عندما يكون معامل الـ constructor من نوع <code>int</code> وتمرر <code>3.7</code> بالأقواس العادية <code>Box b(3.7)</code> فإن المترجم يحول القيمة إلى 3 بصمت (قد يحذّر فقط). أما مع الأقواس المعقوفة <code>Box b{3.7}</code> فالتحويل الذي يفقد معلومات (<span class="en">narrowing</span>) ممنوع ويعطي خطأ ترجمة. هذه إحدى فوائد <code>{}</code>: تكشف الأخطاء التي تمر بصمت.' },
      { t: 'callout', k: 'warn', title: 'الـ constructor بمعامل واحد يعمل كمحوِّل', h: 'الـ constructor الذي يمكن استدعاؤه بوسيط واحد يسمح أيضًا بالتحويل الضمني: <code>Temp t = 39;</code> يعمل لأن <code>39</code> تتحول إلى <code>Temp</code> عبر الـ constructor. قد يكون هذا مفيدًا أو مصدر مفاجآت، وسنتعلم كيف نمنعه بالكلمة <code>explicit</code> في الدرسين 15 و16.' },
      { t: 'h3', h: 'الوسائط مع new والمصفوفات والحاويات' },
      { t: 'ul', items: [
        '<code>new Tag("a")</code> تحجز على الـ heap وتستدعي الـ constructor بالوسائط وتعيد مؤشرًا.',
        'المصفوفة لا تقبل وسائط مباشرة؛ نهيّئ كل عنصر بقائمة: <code>Tag arr[2] = { Tag("x"), Tag("y") };</code>.',
        '<code>v.emplace_back(args...)</code> تمرر الوسائط مباشرة إلى constructor العنصر وتبنيه في مكانه داخل الـ vector، بينما <code>push_back(Tag("x"))</code> تبني مؤقتًا أولًا.',
        'الكائن المؤقت <code>Tag("x")</code> يُبنى ويُهدم في العبارة نفسها، وهو يفيد عند تمريره إلى دالة.'
      ]},
      { t: 'h3', h: 'المعاملات المتعددة من نفس النوع' },
      { t: 'p', h: 'الـ constructor <code>Rect(double w, double h)</code> يقبل <code>Rect(3, 4)</code> و<code>Rect(4, 3)</code> بنفس السهولة، ولا يفرّق المترجم بين الترتيبين. أخطاء تبديل الوسائط من أصعب الأخطاء اكتشافًا لأنها تترجم وتعمل. العلاجات: أسماء واضحة للمعاملات، والتحقق من المدى، وأنواع مميزة (مثل <code>struct</code> للعرض و<code>struct</code> للارتفاع) عندما يكون الخطأ مكلفًا.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm3a-param-ctor', title: 'من الوسائط إلى الحالة الابتدائية', cap: 'القيم التي تكتبها عند التعريف تصل إلى معاملات الـ constructor، يتحقق منها، ثم تستقر في الأعضاء.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'أول parameterized constructor', code: String.raw`#include <iostream>
using namespace std;

class Rectangle {
    double w_, h_;
public:
    Rectangle(double w, double h) {         // معاملان
        w_ = w;
        h_ = h;
    }
    double area() const { return w_ * h_; }
};

int main() {
    Rectangle r(3, 4.5);                    // الوسيطان يصلان إلى w و h
    cout << r.area() << endl;
}`,
        output: '13.5',
        steps: ['السطر <code>Rectangle r(3, 4.5)</code> يستدعي الـ constructor ذا المعاملين: <code>w = 3</code> و<code>h = 4.5</code>.', 'القيمة الصحيحة <code>3</code> تتحول تلقائيًا إلى <code>double</code> لأن المعامل من نوع <code>double</code>.', 'الجسم ينسخ القيمتين إلى العضوين الخاصين، فتصبح المساحة 3 × 4.5 = 13.5.'],
        why: 'المستطيل بلا أبعاد لا معنى له. بدل إنشاء كائن ثم استدعاء setters نمرر الأبعاد عند الولادة فيصبح الكائن جاهزًا فورًا.',
        notes: ['لا يوجد الآن <code>Rectangle r;</code> صالحة، لأن الـ constructor الضمني اختفى.', 'الأسماء <code>w</code> و<code>h</code> للمعاملات و<code>w_</code> و<code>h_</code> للأعضاء حتى لا تختلط.'] },
      { t: 'code', level: 'BASIC', title: 'تطابق الأسماء مع this', code: String.raw`#include <iostream>
using namespace std;

class Point {
    int x, y;
public:
    Point(int x, int y) {
        this->x = x;                        // العضو = المعامل
        this->y = y;
    }
    void print() const { cout << "(" << x << ", " << y << ")" << endl; }
};

int main() {
    Point p(3, 4);
    p.print();
}`,
        output: '(3, 4)',
        steps: ['داخل الـ constructor المعاملان <code>x</code> و<code>y</code> يخفيان العضوين بنفس الاسم.', '<code>this-&gt;x</code> يشير صراحة إلى العضو، و<code>x</code> وحدها إلى المعامل.', 'الإسناد <code>this-&gt;x = x</code> ينقل القيمة الممررة إلى الحالة الداخلية.'],
        why: 'تسمية المعامل بنفس معنى العضو مقروءة، لكنها تتطلب <code>this-&gt;</code> حتى لا يقع الخطأ الشهير <code>x = x</code>.',
        notes: ['العُرف المفضل في الدورة: العضو <code>x_</code> والمعامل <code>x</code> فلا حاجة لـ <code>this</code>.', 'كتابة <code>x = x;</code> تُترجم بلا خطأ لكنها لا تفعل شيئًا مفيدًا.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'صيغ الاستدعاء المختلفة', code: String.raw`#include <iostream>
using namespace std;

class Temp {
    double v_;
public:
    Temp(double v) { v_ = v; }
    double get() const { return v_; }
};

int main() {
    Temp a(36.6);                           // direct initialization
    Temp b{37.0};                           // list initialization
    Temp c = Temp(38.5);                    // كائن مؤقت ثم تهيئة
    Temp d = 39;                            // تحويل ضمني من int
    auto e = Temp{40};                      // auto مع الأقواس المعقوفة
    cout << a.get() << " " << b.get() << " " << c.get() << " "
         << d.get() << " " << e.get() << endl;
}`,
        output: '36.6 37 38.5 39 40',
        steps: ['كل الأسطر الخمسة تنتهي باستدعاء <code>Temp(double)</code> مرة واحدة للكائن.', 'في <code>Temp d = 39;</code> يحوّل المترجم الرقم 39 إلى <code>Temp</code> عبر الـ constructor (تحويل ضمني).', 'الطباعة بـ <code>cout</code> تحذف الأصفار الزائدة: 37.0 تظهر 37.'],
        why: 'نرى هنا أن الصيغ متكافئة في هذا المثال، لكن لكل صيغة ميزة: <code>{}</code> تمنع التحويل الضيق، والإسناد <code>=</code> تفتح باب التحويل الضمني.',
        notes: ['من C++17 لا يحدث نسخ إضافي في <code>Temp c = Temp(38.5);</code>؛ يُبنى c مباشرة.', 'الكلمة <code>explicit</code> تمنع صيغة <code>Temp d = 39;</code> وسنتعلمها لاحقًا.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'التحقق من الوسائط داخل الـ constructor', code: String.raw`#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

class Account {
    string owner_;
    double balance_;
public:
    Account(const string& owner, double initial) {
        if (owner.empty())
            throw invalid_argument("empty owner");
        if (initial < 0)
            throw invalid_argument("negative balance");
        owner_ = owner;
        balance_ = initial;
    }
    void print() const { cout << owner_ << ": " << balance_ << endl; }
};

int main() {
    try {
        Account a("Sara", 500);
        a.print();
        Account b("Omar", -5);              // يرمي استثناءً: b لا يولد
        b.print();                          // لا يُنفَّذ أبدًا
    } catch (const invalid_argument& e) {
        cout << "rejected: " << e.what() << endl;
    }
}`,
        output: 'Sara: 500\nrejected: negative balance',
        steps: ['الكائن <code>a</code> يمر بالفحوص ويُبنى سليمًا، فتُطبع حالته.', 'عند <code>b</code> الرصيد سالب، فيرمي الـ constructor استثناءً قبل نسخ أي قيمة إلى الأعضاء.', 'الاستثناء يقفز مباشرة إلى <code>catch</code>، ولا يوجد كائن <code>b</code> ليُستخدم أو يُهدم.'],
        why: 'هذا هو الجانب الأقوى لـ parameterized constructor: لا يمكن أن يوجد كائن <code>Account</code> برصيد سالب، لأن الـ constructor يرفض ولادته.',
        notes: ['الاسم <code>owner</code> يُمرَّر بـ <code>const string&amp;</code> فلا تُنسخ سلسلة طويلة بلا داعٍ.', 'الفحص قبل الإسناد يضمن أن لا يتغير أي عضو عند الفشل.'] },
      { t: 'code', level: 'ADVANCED', title: 'التحويل الضيق: الأقواس العادية والمعقوفة', code: String.raw`#include <iostream>
using namespace std;

class Box {
    int side_;
public:
    Box(int s) { side_ = s; }
    int side() const { return side_; }
};

int main() {
    Box a(3.7);                             // يُقتطع إلى 3 (قد يحذّر المترجم)
    Box b{static_cast<int>(3.7)};           // الاقتطاع صريح ومقصود
    // Box c{3.7};                          // ✗ ERROR: narrowing double -> int
    cout << a.side() << " " << b.side() << endl;
}`,
        output: '3 3',
        steps: ['<code>Box a(3.7)</code> تعمل لكن الجزء العشري يضيع بصمت: الناتج 3.', 'مع <code>static_cast&lt;int&gt;</code> يصبح الاقتطاع قرارًا صريحًا يراه القارئ.', 'السطر المعلّق يفشل لأن <code>{}</code> تمنع أي تحويل قد يفقد معلومات، فينبهنا المترجم لمشكلة محتملة.'],
        why: 'تمرير قيمة عشرية لمعامل صحيح خطأ منطقي غالبًا. استخدام الأقواس المعقوفة يحول هذا الخطأ الصامت إلى خطأ ترجمة.',
        notes: ['التحويل الثابت من <code>int</code> إلى <code>double</code> مسموح مع <code>{}</code> إن كانت القيمة تُمثَّل بدقة، ولذلك عملت <code>Temp{40}</code> في المثال السابق.', 'الخيار الأفضل في الغالب: اجعل نوع المعامل مناسبًا لمعنى القيمة.'] },
      { t: 'code', level: 'ADVANCED', title: 'الوسائط مع new والمصفوفة والـ vector', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Tag {
    string name_;
public:
    Tag(const string& n) {
        name_ = n;
        cout << "Tag(" << name_ << ")" << endl;
    }
    const string& name() const { return name_; }
};

int main() {
    Tag t1("a");                                  // مباشرة
    Tag* p = new Tag("heap");                     // على الـ heap
    Tag arr[2] = { Tag("x"), Tag("y") };          // مصفوفة بقائمة تهيئة

    vector<Tag> v;
    v.reserve(2);                                 // لا نريد نسخًا أثناء النمو
    v.emplace_back("e1");                         // الوسائط تذهب مباشرة إلى constructor
    v.emplace_back("e2");

    cout << t1.name() << p->name() << arr[1].name() << v[1].name() << endl;
    delete p;
}`,
        output: 'Tag(a)\nTag(heap)\nTag(x)\nTag(y)\nTag(e1)\nTag(e2)\naheapye2',
        steps: ['كل واحد من الأسطر الأربعة الأولى يستدعي <code>Tag(const string&amp;)</code> مرة واحدة بالوسيط المكتوب.', 'المصفوفة تحتاج تهيئة كل عنصر على حدة، فكتبنا قائمة من كائنين مؤقتين تُبنى مباشرة داخل العناصر.', '<code>emplace_back</code> تمرر <code>"e1"</code> إلى constructor العنصر فيُبنى في مكانه، و<code>reserve(2)</code> تمنع إعادة حجز ونسخ.', 'السطر الأخير يطبع الأسماء الأربعة متتابعة بلا فواصل.'],
        why: 'هذه هي الأماكن التي ستمرر فيها وسائط للـ constructors في الكود الحقيقي: الكائنات المباشرة، والـ heap، والمصفوفات، والحاويات.',
        notes: ['لو لم نستدعِ <code>reserve</code> لأعاد الـ vector حجز ذاكرة جديدة ونقل العنصر الأول عند نموه، وهي عملية نسخ أو نقل سنفصلها في دروس الـ copy constructor.', 'أي <code>new</code> يحتاج <code>delete</code> مناظرًا؛ سنستخدم مؤشرات ذكية لاحقًا.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'بند فاتورة يحسب إجماليه عند الولادة', code: String.raw`#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>
using namespace std;

class LineItem {
    string name_;
    double price_;
    int qty_;
public:
    LineItem(const string& name, double price, int qty) {
        if (price < 0 || qty <= 0)
            throw invalid_argument("bad line item: " + name);
        name_ = name;
        price_ = price;
        qty_ = qty;
    }
    double total() const { return price_ * qty_; }
    const string& name() const { return name_; }
};

int main() {
    vector<LineItem> invoice;
    invoice.emplace_back("pen", 1.5, 4);
    invoice.emplace_back("notebook", 3.25, 2);
    try {
        invoice.emplace_back("ruler", -1, 1);
    } catch (const invalid_argument& e) {
        cout << e.what() << endl;
    }
    double sum = 0;
    for (const auto& item : invoice) {
        cout << item.name() << ": " << item.total() << endl;
        sum += item.total();
    }
    cout << "sum = " << sum << endl;
}`,
        output: 'bad line item: ruler\npen: 6\nnotebook: 6.5\nsum = 12.5',
        steps: ['كل بند يولد بالاسم والسعر والكمية، ويتحقق الـ constructor منها فلا تدخل قيمة غير منطقية.', 'البند الثالث له سعر سالب، فيرمي الـ constructor استثناءً ولا يُضاف شيء إلى الـ vector.', 'نحسب الإجمالي من البنود الصحيحة فقط: 6 + 6.5 = 12.5.'],
        why: 'في الأنظمة المالية لا نريد أبدًا كائنًا بسعر سالب أو كمية صفر. التحقق عند الولادة يعني أن كل كائن موجود في الـ vector صحيح بالضرورة.',
        notes: ['لو بدّلنا ترتيب الوسائط عند الاستدعاء (3.25 ثم 2 ثم الاسم) لما ترجم الكود لاختلاف الأنواع، وهذه ميزة الأنواع المختلفة في المعاملات.', 'الأموال الحقيقية تُمثَّل بأعداد صحيحة (أصغر وحدة) أو بأنواع عشرية دقيقة لتفادي أخطاء الكسور العشرية.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'حسابات بنكية بأرقام تسلسلية', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class BankAccount {
    inline static int nextId_ = 1000;       // C++17: تعريف داخل الـ class
    int id_;
    string owner_;
    double balance_;
public:
    BankAccount(const string& owner, double opening) {
        id_ = nextId_++;                    // كل كائن يأخذ رقمًا جديدًا
        owner_ = owner;
        balance_ = opening < 0 ? 0 : opening;
    }
    void print() const {
        cout << "#" << id_ << " " << owner_ << " " << balance_ << endl;
    }
};

int main() {
    BankAccount a("Sara", 500);
    BankAccount b("Omar", -20);             // يُصحَّح إلى صفر
    BankAccount c("Lina", 120.5);
    a.print();
    b.print();
    c.print();
}`,
        output: '#1000 Sara 500\n#1001 Omar 0\n#1002 Lina 120.5',
        steps: ['الرقم التسلسلي عضو ساكن مشترك بين كل الكائنات، يزداد مع كل constructor.', 'المالك والرصيد الافتتاحي يأتيان من الوسائط، أما الرقم فيولده الـ constructor نفسه.', 'رصيد <code>b</code> السالب يُصحَّح إلى صفر بدل رفض الكائن، وهذا خيار تصميم مختلف عن مثال الاستثناء.'],
        why: 'الـ constructor لا يقتصر على نسخ الوسائط: قد يولّد بيانات (أرقام، تواريخ إنشاء) ويفرض قواعد النطاق، وهو يجمع كل ذلك في مكان واحد.',
        notes: ['<code>inline static</code> تتيح تعريف العضو الساكن داخل الـ class بلا سطر منفصل في ملف cpp.', 'لو كانت الأرقام تتشارك بين خيوط متعددة (threads) لوجب جعل العدّاد <code>atomic</code>.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'صيغ بناء الكائن بوسائط', head: ['الصيغة', 'مثال', 'تمنع التحويل الضيق؟', 'ملاحظة'], rows: [
        ['أقواس عادية', '<code>T t(3, 4);</code>', 'لا', 'أقدم صيغة؛ تصبح تصريح دالة عند غياب الوسائط'],
        ['أقواس معقوفة', '<code>T t{3, 4};</code>', 'نعم', 'الأكثر أمانًا؛ قد تفضّل constructor يقبل <code>initializer_list</code> إن وُجد'],
        ['إسناد', '<code>T t = T(3, 4);</code>', 'لا', 'من C++17 بلا نسخ إضافي'],
        ['إسناد ضمني', '<code>T t = 3;</code>', 'لا', 'يتطلب constructor بمعامل واحد غير <code>explicit</code>'],
        ['heap', '<code>new T(3, 4)</code>', 'لا', 'يحتاج <code>delete</code> أو مؤشرًا ذكيًا']
      ]},
      { t: 'table', cap: 'default مقابل parameterized', head: ['الجانب', 'Default Constructor', 'Parameterized Constructor'], rows: [
        ['الوسائط', 'لا يحتاج وسائط', 'يستقبل بيانات'],
        ['الحالة الابتدائية', 'موحدة لجميع الكائنات', 'تتحدد بحسب الوسائط'],
        ['يولده المترجم؟', 'نعم، إن لم يُكتب أي constructor', 'لا، لا بد أن تكتبه'],
        ['مناسب لـ', 'عدّادات، قوائم فارغة، إعدادات', 'كائنات لا معنى لها بلا بيانات'],
        ['يعمل مع المصفوفات و<code>vector(n)</code>', 'نعم', 'لا مباشرة، بل بقائمة تهيئة صريحة']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'bank', t: 'فتح حساب بنكي', h: 'المالك والمبلغ الافتتاحي إلزاميان. الـ constructor يرفض القيم الخاطئة ويصدر رقم الحساب.' },
        { ic: 'school', t: 'تسجيل طالب', h: 'الاسم والرقم الجامعي والتخصص تُمرَّر عند التسجيل، فلا يوجد طالب بلا هوية.' },
        { ic: 'cart', t: 'بنود الطلبات', h: 'اسم المنتج والسعر والكمية تُمرَّر مرة واحدة، ويحسب الكائن إجماليه فورًا.' },
        { ic: 'shapes', t: 'الأشكال الهندسية', h: 'دائرة بنصف قطر، ومستطيل بعرض وارتفاع. الأبعاد جزء من تعريف الشكل نفسه.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Point {
    int x_, y_;
public:
    Point(int x, int y) {
        x = x;                      // ✗ يسند المعامل لنفسه
        y = y;
    }
    int x() const { return x_; }
};`, why: 'المعامل <code>x</code> يخفي أي شيء آخر بهذا الاسم داخل الدالة، فالإسناد <code>x = x</code> لا يغير العضو أبدًا. تبقى <code>x_</code> بقيمة عشوائية.', right: String.raw`class Point {
    int x_, y_;
public:
    Point(int x, int y) {
        x_ = x;                     // ✓ أسماء مختلفة
        y_ = y;
    }
    int x() const { return x_; }
};`, avoid: 'سمِّ الأعضاء بلاحقة <code>_</code> أو استخدم <code>this-&gt;</code> صراحة. وفعّل تحذيرات المترجم <code>-Wall -Wextra</code>.' },
      { t: 'fix', wrong: String.raw`class Account {
    double balance_;
public:
    Account(double b) { balance_ = b; }   // لا تحقق
};

int main() {
    Account a(-500);               // ✗ يُقبل رصيد سالب
}`, why: 'الـ constructor نسخ الوسيط دون فحص، فولد كائن يخالف قاعدة العمل (الرصيد غير السالب). كل الدوال الأخرى ستفترض الصحة وتعمل على بيانات خاطئة.', right: String.raw`class Account {
    double balance_;
public:
    Account(double b) {
        if (b < 0) throw std::invalid_argument("negative");
        balance_ = b;
    }
};`, avoid: 'لكل قاعدة تخص القيم الابتدائية فحص في الـ constructor. هذا أرخص مكان لإيقاف الخطأ.' },
      { t: 'fix', wrong: String.raw`class Rect {
    double w_, h_;
public:
    Rect(double w, double h) { w_ = w; h_ = h; }
};

int main() {
    Rect r;                        // ✗ ERROR: no default constructor
    Rect arr[3];                   // ✗ ERROR
}`, why: 'الـ constructor بوسائط أطفأ الـ constructor الضمني. التعريف بلا وسائط والمصفوفات يحتاجان constructor بلا وسائط.', right: String.raw`int main() {
    Rect r(3, 4);                  // ✓
    Rect arr[3] = { Rect(1, 1), Rect(2, 2), Rect(3, 3) };   // ✓
}`, avoid: 'إما أن تمرر الوسائط دائمًا، أو تضيف <code>Rect() = default;</code> إن كان للمستطيل الفارغ معنى.' },
      { t: 'fix', wrong: String.raw`class Box {
    int side_;
public:
    Box(int s) { side_ = s; }
};

int main() {
    Box a(3.9);                    // ✗ تمر بصمت وتصبح 3
    Box b{3.9};                    // ✗ ERROR: narrowing
}`, why: 'الأقواس العادية تقتطع القيمة العشرية بلا إنذار فتضيع معلومات. الأقواس المعقوفة تمنع هذا التحويل وتعطي خطأ ترجمة.', right: String.raw`int main() {
    Box a(static_cast<int>(3.9));  // ✓ اقتطاع صريح
    Box b{4};                      // ✓ قيمة صحيحة أصلًا
}`, avoid: 'اختر نوع المعامل بحسب المعنى، وفضّل <code>{}</code> عند الشك لأنها تكشف التحويلات الخطرة.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'اطلب في الـ constructor كل ما يلزم لتكوين كائن صالح، ولا أكثر.',
        'تحقق من الوسائط قبل نسخها إلى الأعضاء، وارفض أو صحّح بحسب طبيعة القاعدة.',
        'مرر الكائنات غير الصغيرة (<code>string</code> وغيرها) بـ <code>const&amp;</code> والأنواع الأساسية بالقيمة.',
        'سمِّ الأعضاء بلاحقة <code>_</code> لتفادي تطابق أسماء المعاملات، أو استخدم <code>this-&gt;</code>.',
        'فضّل الأقواس المعقوفة عند تهيئة كائن بوسائط من أنواع مختلفة لتكشف التحويلات الضيقة.',
        'لا تضف default constructor «للتسهيل» إن كان الكائن الفارغ خاطئًا منطقيًا.',
        'احذر من معاملات متتالية من نفس النوع؛ أعطها أسماء واضحة أو أنواعًا مميزة إن كان التبديل خطيرًا.',
        'اجعل الـ constructor هو المكان الوحيد الذي تتحقق فيه القواعد الابتدائية، ولا تكررها في كل دالة.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'الـ <span class="en">parameterized constructor</span> يستقبل وسائط تحدد الحالة الابتدائية للكائن.',
        'الاستدعاء بالأقواس <code>T t(a, b)</code> أو بالمعقوفة <code>T t{a, b}</code> أو بالإسناد، والمعقوفة تمنع التحويل الضيق.',
        'كتابته تُطفئ الـ default constructor الضمني، ما لم تعده بـ <code>= default</code>.',
        'تطابق اسم المعامل مع العضو يتطلب <code>this-&gt;</code> أو أسماء مختلفة (<code>x_</code> للعضو).',
        'الـ constructor أنسب مكان للتحقق من الوسائط: تصحيح أو استثناء يمنع ولادة كائن معطوب.',
        'الوسائط تمر إلى الـ constructor عند <code>new</code> وفي قوائم تهيئة المصفوفات وعبر <code>emplace_back</code>.',
        'الـ constructor بمعامل واحد يسمح بتحويل ضمني، ويُمنَع بالكلمة <code>explicit</code> (دروس لاحقة).'
      ]}
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'لدينا الآن نوعان من الـ constructors: بلا وسائط وبوسائط. لكن لا شيء يمنع أن يوفر الـ class الاثنين معًا، وأكثر: <code>Account()</code> و<code>Account(string)</code> و<code>Account(string, double)</code>. كيف يختار المترجم بينها؟ وما القواعد التي تحكم التحميل الزائد للـ constructors، وما الأخطاء التي تظهر عند الغموض؟ هذا موضوع الدرس القادم: <span class="en">Constructor Overloading</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>class Circle</code> له constructor يستقبل نصف القطر <code>r</code> (من النوع <code>double</code>) ويخزنه في عضو خاص <code>r_</code>، ودالة <code>area() const</code> ترجع <code>3.14 * r_ * r_</code>. أنشئ دائرة نصف قطرها 2 واطبع مساحتها.',
      hint: 'الـ constructor: <code>Circle(double r) { r_ = r; }</code>.',
      solution: { h: 'نمرر نصف القطر عند الولادة، فلا توجد دائرة بلا نصف قطر.', code: String.raw`#include <iostream>
using namespace std;

class Circle {
    double r_;
public:
    Circle(double r) { r_ = r; }
    double area() const { return 3.14 * r_ * r_; }
};

int main() {
    Circle c(2);
    cout << c.area() << endl;    // 12.56
}` } },
    { type: 'practical', level: 'متوسط', q: 'اكتب <code>class Student</code> له constructor <code>(const string& name, int id)</code> يرمي <code>invalid_argument</code> إذا كان الاسم فارغًا أو كان الرقم غير موجب. اختبره بكائن صحيح وآخر خاطئ، والتقط الاستثناء واطبع رسالته.',
      hint: 'افحص القيم أولًا ثم أسند إلى الأعضاء، وتذكر <code>#include &lt;stdexcept&gt;</code>.',
      solution: { h: 'الفحص قبل الإسناد يضمن أن لا يولد كائن بحالة غير صالحة.', code: String.raw`#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

class Student {
    string name_;
    int id_;
public:
    Student(const string& name, int id) {
        if (name.empty() || id <= 0)
            throw invalid_argument("invalid student");
        name_ = name;
        id_ = id;
    }
    void print() const { cout << id_ << " " << name_ << endl; }
};

int main() {
    try {
        Student a("Sara", 7);
        a.print();
        Student b("", 8);
        b.print();
    } catch (const invalid_argument& e) {
        cout << e.what() << endl;
    }
}` } },
    { type: 'analysis', level: 'متقدم', q: 'ما الذي يحدث عند ترجمة كل سطر في <code>main</code> أدناه؟ وما قيمة <code>a.get()</code> لو ترجم السطر الأول؟',
      code: String.raw`class Num {
    int v_;
public:
    Num(int v) { v_ = v; }
    int get() const { return v_; }
};

int main() {
    Num a(2.9);
    Num b{2.9};
    Num c;
    Num d = 5;
}`,
      hint: 'ثلاثة أسطر فيها مشكلة محتملة: أي منها تحذير، وأي منها خطأ؟',
      solution: { h: '<code>Num a(2.9);</code> يترجم (قد يحذر المترجم) ويقتطع القيمة فتصبح <code>a.get()</code> تساوي 2. <code>Num b{2.9};</code> خطأ ترجمة بسبب التحويل الضيق من double إلى int. <code>Num c;</code> خطأ ترجمة لأن كتابة constructor بوسائط أطفأت الـ default constructor. <code>Num d = 5;</code> صحيح عبر التحويل الضمني من int إلى Num.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الذي يحدد أي constructor سيُستدعى عند كتابة <code>Rect r(3, 4);</code>؟', options: ['ترتيب كتابة الـ constructors في الـ class', 'عدد وأنواع الوسائط الممررة', 'اسم المتغير <code>r</code>', 'وجود <code>public:</code> قبل الـ constructor فقط'], answer: 1,
      explain: 'المترجم يطابق عدد الوسائط وأنواعها مع توقيعات الـ constructors المتاحة ويختار الأنسب.',
      wrong: { 0: 'الترتيب لا يؤثر في الاختيار.', 2: 'اسم المتغير لا علاقة له.', 3: 'محدد الوصول شرط للوصول وليس للاختيار.' } },
    { type: 'mcq', q: 'أيّ حل أنسب لتفادي <code>x = x;</code> داخل الـ constructor؟', options: ['حذف المعامل', 'استخدام <code>this-&gt;x = x;</code> أو تسمية العضو <code>x_</code>', 'جعل العضو public', 'كتابة الـ constructor بلا جسم'], answer: 1,
      explain: 'المعامل يخفي العضو بنفس الاسم، فنفرّق صراحة باستخدام <code>this-&gt;</code> أو بأسماء مختلفة.',
      wrong: { 0: 'نحتاج المعامل لاستقبال القيمة.', 2: 'الوصول لا يحل مشكلة الأسماء.', 3: 'يترك الأعضاء بلا قيم.' } },
    { type: 'tf', q: 'بعد كتابة parameterized constructor يظل المترجم يولّد default constructor ضمنيًا.', answer: false, explain: 'كتابة أي constructor تُوقف توليد الضمني. نستعيده بـ <code>T() = default;</code> إن أردنا.' },
    { type: 'tf', q: '<code>Box b{3.7};</code> تُرفض إذا كان معامل الـ constructor من نوع <code>int</code>، بينما <code>Box b(3.7);</code> تُقبل.', answer: true, explain: 'الأقواس المعقوفة تمنع التحويل الضيق (double إلى int)، أما العادية فتقتطع القيمة بصمت.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`#include <iostream>
using namespace std;

class Rect {
    int w_, h_;
public:
    Rect(int w, int h) { w_ = w; h_ = h; }
    int area() const { return w_ * h_; }
};

int main() {
    Rect a(3, 4);
    Rect b = Rect(5, 2);
    cout << a.area() + b.area();
}`, options: ['22', '12', '10', '32'], answer: 0,
      explain: 'المساحتان 12 و10، ومجموعهما 22.',
      wrong: { 1: 'هذه مساحة a وحدها.', 2: 'هذه مساحة b وحدها.', 3: 'الناتج خاطئ في الجمع.' } },
    { type: 'error', q: 'ما سبب فشل ترجمة هذا الكود؟', code: String.raw`class Account {
    double balance_;
public:
    Account(double b) { balance_ = b; }
};

int main() {
    Account a;
}`, options: ['لأن balance_ private', 'لأن الـ constructor بوسائط يلغي الـ default constructor الضمني', 'لأن double لا يُمرَّر لـ constructor', 'لا يوجد خطأ'], answer: 1,
      explain: 'لا يوجد constructor يُستدعى بلا وسائط. الحل: <code>Account a(100);</code> أو إضافة <code>Account() = default;</code>.',
      wrong: { 0: 'الأعضاء الخاصة لا تمنع الـ constructor من العمل.', 2: 'يمكن تمرير double.', 3: 'السطر <code>Account a;</code> هو الخطأ.' } },
    { type: 'complete', q: 'أكمل لاستخدام الأقواس المعقوفة في بناء كائن:', code: String.raw`Point p____3, 4};`, accepted: ['{', '{ '], explain: 'الصيغة <code>Point p{3, 4};</code> تستدعي الـ constructor وتمنع التحويلات الضيقة.' },
    { type: 'analysis', q: 'ماذا تفعل الكلمة <code>reserve(2)</code> في الكود أدناه ولماذا استخدمناها مع <code>emplace_back</code>؟', code: String.raw`vector<Tag> v;
v.reserve(2);
v.emplace_back("e1");
v.emplace_back("e2");`,
      options: ['تحجز مكانًا لعنصرين فلا يعيد الـ vector نسخ العناصر عند النمو', 'تنشئ عنصرين افتراضيين', 'تحذف العناصر الزائدة', 'تجعل <code>emplace_back</code> تستدعي destructor'], answer: 0,
      explain: 'الحجز المسبق يعني أن الإضافتين تتمان دون إعادة حجز وبلا نسخ للعناصر الموجودة، فنرى استدعاء constructor واحدًا لكل عنصر فقط.',
      wrong: { 1: 'الحجز لا ينشئ عناصر.', 2: 'لا يحذف شيئًا.', 3: 'لا علاقة له بالـ destructor.' } },
    { type: 'thinking', q: 'ما أفضل مكان لفحص أن رصيد الافتتاح غير سالب في <code>Account</code>؟', options: ['في كل دالة تستخدم الرصيد', 'في الـ constructor، لأنه المكان الذي يمر به كل كائن عند ولادته', 'في <code>main</code> قبل إنشاء الكائن', 'لا حاجة لفحصه'], answer: 1,
      explain: 'الفحص في الـ constructor يضمن أن لا يولد أي كائن مخالف، ولا تتكرر القاعدة في أماكن متعددة.',
      wrong: { 0: 'يكرر الفحص ويترك فجوات.', 2: 'يعتمد على التزام كل مستخدم للـ class.', 3: 'تُكسر القاعدة عند أول قيمة خاطئة.' } }
  ]
};
