/* Module 02 — Lesson 05: Member Functions */
window.LESSONS['m2-l5'] = {
  ar: 'الدوال الأعضاء (Member Functions)',
  meta: { min: 32, level: 'مبتدئ - متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'البيانات وحدها لا تصنع كائنًا مفيدًا. ما يحوّل مجموعة متغيرات إلى «شيء» له سلوك هو <span class="en">member functions</span>: دوال تُعرَّف داخل الـ class وتعمل على بيانات الكائن الذي استُدعيت عليه. بدل أن تكتب <code>deposit(account, 50)</code> تكتب <code>account.deposit(50)</code>، فتصبح العملية جزءًا من الكائن نفسه.' },
      { t: 'p', h: 'في هذا الدرس ننتقل من «كيف أكتب دالة عضو» إلى «كيف أصمم دوالًا جيدة»: أين نعرّفها، وكيف نسميها ونحمّلها بأكثر من نسخة (overloading)، ومتى نستعمل <span class="en">getters</span> و<span class="en">setters</span>، وكيف تستدعي الدوال بعضها، وما حيلة السلسلة <code>obj.a().b().c()</code>.' },
      { t: 'callout', k: 'key', title: 'القاعدة التصميمية', h: 'الدالة العضو الجيدة <strong>تفعل شيئًا واحدًا</strong>، واسمها فعل يصفه، وتترك الكائن في حالة صالحة قبلها وبعدها.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'تعريف الدالة داخل الـ class (inline ضمنًا) أو خارجه باستخدام <code>ClassName::</code> وفهم الفرق.',
        'كتابة <span class="en">getters</span> و<span class="en">setters</span> معقولة والتمييز بين «سلوك» و«وصول مباشر للبيانات».',
        'تحميل الدوال الأعضاء (<span class="en">overloading</span>) واستخدام القيم الافتراضية للمعاملات وتجنب الغموض بينهما.',
        'جعل دالة عضو تستدعي دالة عضو أخرى (خاصة المساعدة) لتفادي التكرار.',
        'إرجاع <code>*this</code> بالمرجع لبناء سلاسل استدعاء (<span class="en">method chaining</span>).',
        'تطبيق إرشادات تصميم الدوال: اسم واضح، مسؤولية واحدة، معاملات قليلة، <code>const</code> حين لا تعدّل.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'مكان تعريف الدالة' },
      { t: 'table', head: ['الأسلوب', 'الشكل', 'متى؟'], rows: [
        ['داخل الـ class', '<code>int get() const { return n; }</code>', 'دوال قصيرة (سطر أو اثنان)؛ تُعامَل ضمنًا كـ <code>inline</code>'],
        ['خارج الـ class', '<code>int Counter::get() const { return n; }</code>', 'دوال أطول، أو حين نفصل الواجهة عن التنفيذ (header/cpp)'],
        ['خارجه مع inline', '<code>inline int Counter::get() const {...}</code>', 'حين يبقى التعريف في الـ header ونريد تجنب خطأ التعريف المتعدد']
      ]},
      { t: 'ul', items: [
        'في التعريف الخارجي يجب كتابة <code>ClassName::</code> قبل اسم الدالة، ويجب أن يطابق التوقيع التصريح تمامًا (بما فيها <code>const</code>).',
        '«داخل الـ class» لا يعني أنها تنسخ مع كل كائن: توجد نسخة واحدة من الكود للجميع (ارجع إلى الرسم الذي يوضح المعامل المخفي <code>this</code>).',
        'قيم المعاملات الافتراضية تُكتب في التصريح فقط، ولا تتكرر في التعريف الخارجي.'
      ]},
      { t: 'h3', h: 'أنواع الدوال الأعضاء بحسب دورها' },
      { t: 'ul', items: [
        '<strong>Accessor / getter:</strong> يقرأ حالة (<code>const</code> دائمًا): <code>int balance() const</code>.',
        '<strong>Mutator / setter:</strong> يغيّر حالة: <code>void setName(string n)</code>.',
        '<strong>Operation:</strong> عملية ذات معنى في المجال: <code>deposit</code>, <code>withdraw</code>, <code>enqueue</code>.',
        '<strong>Query:</strong> سؤال بجواب منطقي أو قيمة مشتقة: <code>isEmpty()</code>, <code>area()</code>.',
        '<strong>Helper:</strong> دالة مساعدة داخلية لا تهم المستخدم (تُخفى لاحقًا بـ private).'
      ]}
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'Getters وSetters: ليست غاية بل أداة' },
      { t: 'p', h: 'الـ getter يعيد قيمة عضو، والـ setter يغيّرها. الخطأ الشائع للمبتدئين أن يكتبوا getter وsetter لكل عضو آليًا، فيصبح الـ class مجرد «حاوية بيانات متنكرة» لا تختلف عن عضو <code>public</code>. الـ setter يستحق الوجود حين <strong>يتحقق</strong> من القيمة أو يحافظ على علاقة بين الأعضاء. وإن لم يكن لديك قاعدة تحميها فاسأل: هل تحتاج الدالة <em>عملية</em> مسمّاة بدل setter عام؟ (<code>deposit(50)</code> أفضل من <code>setBalance(balance + 50)</code>).' },
      { t: 'ul', items: [
        'اسم الـ getter: <code>name()</code> أو <code>getName()</code>؛ المهم أن يتبع المشروع أسلوبًا واحدًا.',
        'الـ getter يكون <code>const</code> دائمًا، ويعيد النوع الصغير بالقيمة والكبير (string) بـ <code>const&amp;</code> حين لا تريد نسخة.',
        'لا تكتب setter لعضو يجب ألا يتغير بعد الإنشاء (هوية الكائن).'
      ]},
      { t: 'h3', h: 'Overloading للدوال الأعضاء' },
      { t: 'p', h: 'يمكن لعدة دوال في نفس الـ class أن تتشارك الاسم إذا اختلف <strong>عدد المعاملات أو أنواعها</strong> (لا نوع الإرجاع وحده). يختار المترجم النسخة الأنسب وقت الترجمة. يستحق التحميل حين تكون العمليات متشابهة فكريًا (<code>print(int)</code> و<code>print(string)</code>)، ولا يُستحسن إن اختلف معنى الدالتين.' },
      { t: 'h3', h: 'المعاملات الافتراضية (Default Arguments)' },
      { t: 'p', h: 'بدل كتابة نسختين <code>area()</code> و<code>area(double scale)</code> يمكن كتابة <code>double area(double scale = 1.0) const</code>. تُوضع القيم الافتراضية من اليمين إلى اليسار (لا معامل بلا قيمة بعد معامل له قيمة). وتحذَّر من الجمع بين overload وقيمة افتراضية بحيث يصير استدعاء مثل <code>f()</code> مطابقًا لنسختين: هذا <strong>ambiguous</strong> وخطأ ترجمة.' },
      { t: 'h3', h: 'دالة عضو تستدعي دالة عضو' },
      { t: 'p', h: 'داخل أي دالة عضو يمكن استدعاء باقي الدوال بالاسم مباشرة دون <code>obj.</code> لأن الاستدعاء ينتقل ضمنًا على الكائن نفسه (<code>this-&gt;</code>). هذه أفضل وسيلة لتفادي تكرار المنطق: اكتب التحقق أو الحساب مرة واحدة في دالة مساعدة، واستدعِها من كل مكان يحتاجها. ويفضَّل تسمية دوال الإجراءات بأفعال، ودوال الاستعلام بأسماء أو <code>is/has</code>.' },
      { t: 'h3', h: 'إرجاع *this لبناء السلاسل' },
      { t: 'p', h: 'الدالة التي تعدّل الكائن وتنهي بـ <code>return *this;</code> بنوع إرجاع <code>ClassName&amp;</code> تسمح بـ <code>obj.a().b().c();</code>. النقطة الحاسمة هي <strong>الإرجاع بالمرجع</strong>: لو كتبت <code>ClassName</code> بدون <code>&amp;</code> فسترجع نسخة، وتذهب التعديلات اللاحقة على النسخة المؤقتة لا على الكائن الأصلي. نقدّم هنا الفكرة بإيجاز، وسنتناول <code>this</code> نفسه بتفصيل أكبر لاحقًا.' },
      { t: 'h3', h: 'إرشادات تصميم الدالة العضو' },
      { t: 'ul', items: [
        '<strong>مسؤولية واحدة:</strong> إن احتجت «و» في وصفها (تتحقق <em>و</em> تحفظ <em>و</em> تطبع) فقسّمها.',
        '<strong>اسم فعل واضح:</strong> <code>addItem</code>, <code>removeItem</code> أفضل من <code>process</code> أو <code>doIt</code>.',
        '<strong>معاملات قليلة:</strong> ثلاثة فأقل في الغالب؛ أكثر من ذلك يشير إلى حاجة لـ struct أو لتقسيم.',
        '<strong>const حين لا تعدّل:</strong> يخبر القارئ ويسمح باستدعائها على كائنات const.',
        '<strong>تمرير بـ const&amp;</strong> للأنواع الكبيرة، وبالقيمة للأنواع الصغيرة (int, double).',
        '<strong>لا آثار جانبية مفاجئة:</strong> دالة اسمها <code>size()</code> يجب ألا تغيّر شيئًا.',
        '<strong>طباعة داخل المنطق؟ تجنّب:</strong> دالة الحساب ترجع قيمة، والطباعة تقرّرها الجهة المستدعية.'
      ]}
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm2a-method-call', title: 'ماذا يحدث عند استدعاء دالة عضو؟', cap: 'نسخة واحدة من كود الدالة تخدم كل الكائنات؛ المترجم يمرّر لها عنوان الكائن (this) فتعدّل بياناته هو دون غيره.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'تعريف داخل الـ class وخارجه', code: String.raw`#include <iostream>
using namespace std;

class Rectangle {
    double w = 0, h = 0;
public:
    void setSize(double width, double height);          // تصريح فقط
    double area() const { return w * h; }               // تعريف داخل الـ class
    double perimeter() const;                           // تصريح فقط
};

void Rectangle::setSize(double width, double height) { // تعريف خارجي
    w = width;
    h = height;
}

double Rectangle::perimeter() const {                   // const مطلوبة هنا أيضًا
    return 2 * (w + h);
}

int main() {
    Rectangle r;
    r.setSize(4, 3);
    cout << r.area() << " " << r.perimeter() << endl;
}`,
        output: '12 14',
        steps: ['<code>area()</code> قصيرة فعرّفناها داخل الـ class، وهي <code>inline</code> ضمنًا.', 'الدالتان الأخريان صرّحنا بهما في الـ class وعرّفناهما بالصيغة <code>Rectangle::name</code> بعد الـ class.', 'الكلمة <code>const</code> في <code>perimeter</code> يجب أن تتكرر في التعريف الخارجي لأنها جزء من التوقيع.', 'داخل <code>setSize</code> نصل إلى <code>w</code> و<code>h</code> مباشرة لأن الدالة عضو في الـ class.'],
        why: 'هذا الأسلوب هو أساس فصل الـ header عن الـ cpp: التصريحات في الـ class، والتعريفات الطويلة خارجه.',
        notes: ['لو نسينا <code>Rectangle::</code> لعُرِّفت دالة حرة جديدة اسمها <code>perimeter</code> ولا يجد المترجم تعريف الدالة العضو (undefined reference).', 'الفرق بين الأسلوبين تنظيمي وليس في السلوك (ما عدا <code>inline</code> ضمنًا).'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'Getters وSetters مع تحقق', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Thermostat {
    string room;
    double target = 20.0;
public:
    explicit Thermostat(const string& r) : room(r) {}

    const string& name() const { return room; }      // getter بلا نسخ
    double getTarget() const { return target; }

    bool setTarget(double t) {                       // setter يتحقق
        if (t < 10.0 || t > 30.0) return false;
        target = t;
        return true;
    }
};

int main() {
    Thermostat t("Living room");
    cout << t.name() << " " << t.getTarget() << endl;
    cout << t.setTarget(24.5) << " " << t.getTarget() << endl;
    cout << t.setTarget(99) << " " << t.getTarget() << endl;
}`,
        output: 'Living room 20\n1 24.5\n0 24.5',
        steps: ['<code>name()</code> يعيد <code>const string&amp;</code> فلا ينسخ النص، ولا يستطيع المستدعي تعديله عبره.', '<code>setTarget(24.5)</code> في المجال المسموح فتُحدَّث القيمة وتعيد <code>true</code>.', '<code>setTarget(99)</code> خارج المجال فتُرفض ويبقى <code>target</code> كما هو، وتعيد <code>false</code>.', 'لا يوجد setter للـ <code>room</code> لأن اسم الغرفة هوية لا تتغير.'],
        why: 'الـ setter هنا يحمي قاعدة (10 إلى 30 درجة) ويُبلغ المستدعي بالنتيجة، وهذا ما يميزه عن عضو public عادي.',
        notes: ['الإرجاع بالمرجع من getter يتطلب أن يعيش الكائن أطول من المرجع.', 'الكلمة <code>explicit</code> تمنع التحويل الضمني من <code>string</code> إلى <code>Thermostat</code>؛ سنشرحها في الوحدة الثالثة.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'Overloading والمعاملات الافتراضية', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Printer {
public:
    void print(int v) const            { cout << "int: " << v << endl; }
    void print(double v) const         { cout << "double: " << v << endl; }
    void print(const string& v) const  { cout << "string: " << v << endl; }

    void line(char ch = '-', int count = 10) const {
        cout << string(count, ch) << endl;
    }
};

int main() {
    Printer p;
    p.print(42);
    p.print(3.5);
    p.print("hello");          // const char* تتحول إلى string
    p.line();                  // '-' و 10
    p.line('=');               // '=' و 10
    p.line('*', 4);            // '*' و 4
}`,
        output: 'int: 42\ndouble: 3.5\nstring: hello\n----------\n==========\n****',
        steps: ['المترجم يختار نسخة <code>print</code> المطابقة لنوع المعامل وقت الترجمة.', 'النص <code>"hello"</code> من نوع <code>const char*</code> ولا تطابق <code>int</code> أو <code>double</code>، فيُحوَّل ضمنيًا إلى <code>string</code>.', 'الدالة <code>line</code> دالة واحدة تغطي ثلاث صيغ استدعاء بفضل القيم الافتراضية.', 'القيم الافتراضية من اليمين: لا يمكن تخطي <code>ch</code> وإعطاء <code>count</code> فقط.'],
        why: 'التحميل يعطي واجهة موحدة لعمليات متشابهة، والقيم الافتراضية تغني عن كتابة نسخ متعددة.',
        notes: ['لو أضفنا <code>void line()</code> بجانب نسخة بقيم افتراضية كاملة لصار <code>p.line()</code> غامضًا (ambiguous).', 'نوع الإرجاع وحده لا يميّز بين نسختين.'] },
      { t: 'code', level: 'ADVANCED', title: 'Method chaining بإرجاع *this', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class HtmlTag {
    string name;
    string attrs;
    string text;
public:
    explicit HtmlTag(const string& n) : name(n) {}

    HtmlTag& attr(const string& k, const string& v) {
        attrs += " " + k + "=\"" + v + "\"";
        return *this;
    }
    HtmlTag& content(const string& t) {
        text = t;
        return *this;
    }
    string str() const {
        return "<" + name + attrs + ">" + text + "</" + name + ">";
    }
};

int main() {
    HtmlTag a("a");
    a.attr("href", "/home").attr("class", "nav").content("Home");
    cout << a.str() << endl;

    HtmlTag br("p");
    cout << br.content("Hi").str() << endl;
}`,
        output: '<a href="/home" class="nav">Home</a>\n<p>Hi</p>',
        steps: ['كل دالة تعدّل الكائن ثم تعيد <code>*this</code> بنوع <code>HtmlTag&amp;</code>، أي مرجعًا إلى الكائن نفسه.', 'في <code>a.attr(...).attr(...).content(...)</code> كل استدعاء يعمل على نفس الكائن <code>a</code>.', '<code>str()</code> دالة query غير معدِّلة فتنتهي بها السلسلة وتعيد النتيجة.', 'السلسلة تعمل أيضًا على كائن مؤقت أو متغير، وتقلل التكرار بدل <code>a.attr(...); a.attr(...);</code>.'],
        why: 'الأسلوب شائع في الـ builders وواجهات الإعداد، لأن قراءة السلسلة تشبه جملة: «أضف attr ثم attr ثم content».',
        notes: ['لو كان نوع الإرجاع <code>HtmlTag</code> بلا <code>&amp;</code> لأرجعت كل دالة نسخة ولفُقدت التعديلات اللاحقة على الأصل.', 'السلاسل الطويلة جدًا تصعّب التتبع؛ استعملها حيث تقرأ كجملة طبيعية.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'عربة تسوق: دوال تستدعي دوالًا مساعدة', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Cart {
    struct Line { string name; double price; int qty; };
    vector<Line> lines;
    double discountPct = 0;

    double rawTotal() const {                         // دالة مساعدة
        double sum = 0;
        for (const auto& l : lines) sum += l.price * l.qty;
        return sum;
    }
    bool valid(double price, int qty) const {         // تحقق في مكان واحد
        return price >= 0 && qty > 0;
    }
public:
    bool add(const string& name, double price, int qty = 1) {
        if (!valid(price, qty)) return false;
        lines.push_back({name, price, qty});
        return true;
    }
    void applyDiscount(double pct) {
        if (pct >= 0 && pct <= 50) discountPct = pct;
    }
    double total() const { return rawTotal() * (1 - discountPct / 100); }
    int itemCount() const {
        int n = 0;
        for (const auto& l : lines) n += l.qty;
        return n;
    }
    bool empty() const { return lines.empty(); }
};

int main() {
    Cart c;
    cout << c.empty() << endl;
    c.add("Pen", 2.0, 10);
    c.add("Notebook", 15.0);
    cout << c.add("Bad", -1.0) << endl;
    c.applyDiscount(10);
    cout << c.itemCount() << " items, total " << c.total() << endl;
}`,
        output: '1\n0\n11 items, total 31.5',
        steps: ['<code>add</code> يستدعي <code>valid</code> المساعدة فلا يكرر منطق التحقق في كل دالة تضيف.', '<code>total()</code> تستدعي <code>rawTotal()</code> ثم تطبّق الخصم: (20 + 15) × 0.9 = 31.5.', 'الدوال الاستعلامية (<code>total</code>, <code>itemCount</code>, <code>empty</code>) كلها <code>const</code>، والدوال التي تغيّر الحالة غير ذلك.', 'القيمة الافتراضية <code>qty = 1</code> تجعل <code>add("Notebook", 15.0)</code> مقروءة.'],
        why: 'الواجهة الظاهرة صغيرة ومفهومة (إضافة، خصم، مجموع)، والتفاصيل (الحساب والتحقق) في مساعدات تُعدَّل دون أن يلاحظ أحد.',
        notes: ['الـ <code>struct Line</code> المتداخل وبعض الدوال المساعدة أخفيناها بـ private (الافتراضي في class)؛ سنشرح ذلك في الدرس القادم.', 'الدالة <code>add</code> تعيد <code>bool</code> ليعرف المستدعي هل نجحت العملية.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'Overloading مقابل Default Arguments', head: ['', 'Overloading', 'Default argument'], rows: [
        ['الفكرة', 'عدة دوال بنفس الاسم وتواقيع مختلفة', 'دالة واحدة بقيم احتياطية للمعاملات'],
        ['متى؟', 'منطق مختلف حسب النوع أو العدد', 'نفس المنطق مع تفاصيل اختيارية'],
        ['الكود المكرر', 'كل نسخة لها جسمها', 'جسم واحد'],
        ['خطر', 'التباس في التحويلات الضمنية', 'ambiguity عند الجمع مع overload بلا معاملات'],
        ['مثال', '<code>print(int)</code> / <code>print(string)</code>', '<code>line(char c = \'-\', int n = 10)</code>']
      ]},
      { t: 'table', cap: 'Getter/Setter مقابل عملية مسمّاة', head: ['التصميم', 'مثال', 'الحكم'], rows: [
        ['setter خام', '<code>setBalance(1000000)</code>', 'يتجاوز أي قاعدة: يكاد يكون كعضو public'],
        ['setter بتحقق', '<code>setTarget(t)</code> ترفض 99', 'مقبول حين توجد قاعدة صالحة'],
        ['عملية مسمّاة', '<code>deposit(50)</code>, <code>withdraw(20)</code>', 'الأفضل: تعبّر عن نية العمل وتحمي القواعد']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'bank', t: 'حساب بنكي', h: '<code>deposit</code> و<code>withdraw</code> عمليات مسمّاة، و<code>balance() const</code> للقراءة؛ لا <code>setBalance</code> مطلقًا.' },
        { ic: 'network', t: 'طلب HTTP', h: 'Builder بسلاسل استدعاء: <code>req.url(...).header(...).body(...)</code> يقرأ كجملة.' },
        { ic: 'cart', t: 'سلة التسوق', h: '<code>add</code> بكمية افتراضية 1، ودالة مساعدة تحسب المجموع قبل الخصم.' },
        { ic: 'code', t: 'مكتبة الطباعة', h: '<code>print</code> محمّلة لأنواع مختلفة بالمعنى نفسه (طباعة قيمة)، فيستخدمها المبرمج دون التفكير في النوع.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Counter {
    int n = 0;
public:
    int get() const;
};

int get() const {          // ✗ ERROR: لا ClassName::
    return n;
}`, why: 'بدون <code>Counter::</code> لا يعرف المترجم أن هذا تعريف للدالة العضو، فيحاول تعريف دالة حرة بـ <code>const</code> (غير مسموح) ولا يرى <code>n</code>.', right: String.raw`int Counter::get() const {   // ✓
    return n;
}`, avoid: 'في التعريف الخارجي اكتب دائمًا <code>النوع ClassName::اسم(معاملات) const</code> مطابقًا للتصريح.' },
      { t: 'fix', wrong: String.raw`class Box {
public:
    void set(int v = 0);
};

void Box::set(int v = 0) {     // ✗ ERROR: القيمة الافتراضية مكررة
    value = v;
}`, why: 'القيمة الافتراضية للمعامل تُكتب مرة واحدة فقط (في التصريح داخل الـ class). تكرارها في التعريف الخارجي خطأ ترجمة.', right: String.raw`void Box::set(int v) {         // ✓ بدون = 0
    value = v;
}`, avoid: 'ضع القيم الافتراضية في التصريح (الـ header) فقط.' },
      { t: 'fix', wrong: String.raw`class Logger {
public:
    void log(int level = 1) {}
    void log() {}
};

int main() {
    Logger l;
    l.log();                   // ✗ ERROR: ambiguous
}`, why: 'الاستدعاء <code>log()</code> يطابق النسختين: الثانية مباشرة، والأولى بالقيمة الافتراضية، فلا يستطيع المترجم الاختيار.', right: String.raw`class Logger {
public:
    void log(int level = 1) {}   // ✓ نسخة واحدة تكفي
};`, avoid: 'لا تجمع overload بلا معاملات مع دالة قيمها الافتراضية كلها؛ اختر أحد الأسلوبين.' },
      { t: 'fix', wrong: String.raw`class Sb {
    string s;
public:
    Sb append(const string& t) {   // ✗ يعيد نسخة
        s += t;
        return *this;
    }
};
// sb.append("a").append("b");  // الثانية تعدّل نسخة مؤقتة`, why: 'نوع الإرجاع <code>Sb</code> بالقيمة ينشئ نسخة، فالاستدعاء الثاني يعدّل النسخة المؤقتة وتختفي التعديلات.', right: String.raw`class Sb {
    string s;
public:
    Sb& append(const string& t) {  // ✓ مرجع إلى الكائن نفسه
        s += t;
        return *this;
    }
};`, avoid: 'في سلاسل الاستدعاء أرجع <code>ClassName&amp;</code> دائمًا، لا <code>ClassName</code>.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'عرّف الدوال القصيرة داخل الـ class، والطويلة خارجه بـ <code>ClassName::</code>.',
        'اجعل كل دالة لا تعدّل الكائن <code>const</code>.',
        'فضّل العمليات المسمّاة على setters الخام: <code>deposit(x)</code> لا <code>setBalance(x)</code>.',
        'كل setter يجب أن يتحقق أو يحافظ على علاقة، وإلا فهو عضو public متنكر.',
        'استخدم الدوال المساعدة لإزالة التكرار، ولا تنسخ منطق التحقق في عدة أماكن.',
        'أرجع <code>*this</code> بالمرجع فقط حيث تقرأ السلسلة كجملة طبيعية.',
        'اختر بين overload والمعاملات الافتراضية، ولا تجمعهما بطريقة تسبب ambiguity.',
        'أرجع <code>bool</code> أو نتيجة من العمليات التي قد تفشل ليعرف المستدعي ماذا حدث.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'الدالة العضو تعمل على كائن، ونسخة واحدة من الكود تخدم كل الكائنات.',
        'التعريف داخل الـ class مناسب للقصير؛ الخارجي يحتاج <code>ClassName::</code> وتطابق التوقيع بما فيه <code>const</code>.',
        'الـ setter الجيد يتحقق من القيمة؛ والعملية المسمّاة غالبًا أفضل منه.',
        'Overloading يميّز بالمعاملات لا بنوع الإرجاع، والقيمة الافتراضية تُكتب في التصريح مرة واحدة.',
        'الدوال تستدعي بعضها بالاسم، والدوال المساعدة تقلل التكرار.',
        '<code>return *this</code> بنوع مرجع يتيح السلاسل، وبنوع القيمة يكسرها.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>class Counter</code> بعضو <code>n</code> ودوال <code>increment()</code> و<code>reset()</code> و<code>get() const</code>. عرّف <code>get</code> خارج الـ class. ثم اجعل <code>increment</code> و<code>reset</code> تعيدان مرجعًا لتعمل <code>c.increment().increment().get()</code>.',
      hint: 'نوع الإرجاع <code>Counter&amp;</code> مع <code>return *this;</code>. والتعريف الخارجي <code>int Counter::get() const</code>.',
      solution: { h: 'الدالتان المعدِّلتان تعيدان <code>*this</code> بالمرجع، والـ getter دالة <code>const</code> معرَّفة خارج الـ class.', code: String.raw`#include <iostream>
using namespace std;

class Counter {
    int n = 0;
public:
    Counter& increment() { ++n; return *this; }
    Counter& reset()     { n = 0; return *this; }
    int get() const;
};

int Counter::get() const { return n; }

int main() {
    Counter c;
    cout << c.increment().increment().increment().get() << endl;  // 3
    cout << c.reset().increment().get() << endl;                  // 1
}` } },
    { type: 'thinking', level: 'متوسط', q: 'تصمم class <code>Account</code>. لكل دالة قرر: هل هي مناسبة؟ ولماذا؟ (1) <code>void setBalance(double b)</code>. (2) <code>bool withdraw(double amount)</code>. (3) <code>double balance()</code> (بدون const). (4) <code>void processAndPrintAndSave()</code>.',
      hint: 'فكّر في: حماية القواعد، علامة const، ومبدأ المسؤولية الواحدة.',
      solution: { h: '(1) سيئة: تتجاوز قواعد الرصيد؛ الأفضل <code>deposit</code>/<code>withdraw</code>. (2) جيدة: عملية مسمّاة تتحقق من الرصيد وتُبلغ بالنتيجة. (3) ناقصة: يجب أن تكون <code>const</code> لأنها لا تعدّل. (4) سيئة: تجمع ثلاث مسؤوليات باسم غامض؛ تُقسَّم لثلاث دوال.' } },
    { type: 'analysis', level: 'متقدم', q: 'لماذا لا يُترجم الكود التالي؟ وكيف تصلحه مع الحفاظ على صيغتي الاستدعاء؟',
      code: String.raw`class Greeter {
public:
    void hello(string name = "friend") { cout << "Hello " << name; }
    void hello() { cout << "Hello"; }
};
int main() {
    Greeter g;
    g.hello();
}`,
      hint: 'كم دالة تطابق الاستدعاء <code>g.hello()</code>؟',
      solution: { h: 'الاستدعاء بلا معاملات يطابق النسخة الثانية مباشرة والأولى بالقيمة الافتراضية فيحدث ambiguity. نحذف أحد الأسلوبين: إما النسخة الثانية (فتبقى القيمة الافتراضية تغطي الصيغتين)، أو القيمة الافتراضية.', code: String.raw`class Greeter {
public:
    void hello(const string& name = "friend") const {
        cout << "Hello " << name << endl;
    }
};
// g.hello();        -> Hello friend
// g.hello("Sara");  -> Hello Sara` } }
  ],
  quiz: [
    { type: 'mcq', q: 'ماذا يجب أن يطابق التصريح في التعريف الخارجي للدالة العضو؟', options: ['الاسم فقط', 'الاسم وعدد المعاملات فقط', 'التوقيع كاملًا بما فيه <code>const</code> ونوع الإرجاع', 'لا شيء، المترجم يخمّن'], answer: 2,
      explain: 'التعريف الخارجي يجب أن يطابق التصريح تمامًا: الاسم والمعاملات وعلامة <code>const</code> ونوع الإرجاع، مسبوقًا بـ <code>ClassName::</code>.',
      wrong: { 0: 'التطابق على الاسم وحده لا يكفي.', 1: 'ينقص <code>const</code> ونوع الإرجاع.', 3: 'المترجم لا يخمّن، وسيشتكي من عدم التطابق.' } },
    { type: 'mcq', q: 'أي مما يلي يُعد overloading صحيحًا؟', options: ['<code>int f();</code> و<code>double f();</code>', '<code>void f(int);</code> و<code>void f(string);</code>', '<code>void f(int a);</code> و<code>void f(int b);</code>', '<code>void f();</code> و<code>void f() const;</code> مع أنهما في دالتين حرتين'], answer: 1,
      explain: 'التحميل يتطلب اختلاف عدد المعاملات أو أنواعها. نوع الإرجاع وحده أو اختلاف أسماء المعاملات لا يكفي.',
      wrong: { 0: 'اختلاف نوع الإرجاع فقط لا يكفي.', 2: 'أسماء المعاملات ليست جزءًا من التوقيع.', 3: 'const على الدالة الحرة غير مسموح أصلًا.' } },
    { type: 'tf', q: 'القيمة الافتراضية لمعامل دالة عضو تُكرَّر في التصريح وفي التعريف الخارجي.', answer: false,
      explain: 'تُكتب مرة واحدة فقط (عادة في التصريح)، وتكرارها في التعريف الخارجي خطأ ترجمة.' },
    { type: 'tf', q: 'الدالة العضو المعرَّفة داخل الـ class تُنسخ ضمن كل كائن فيزداد بها <code>sizeof</code>.', answer: false,
      explain: 'كود الدالة يوجد مرة واحدة للـ class كله، ولا يدخل في <code>sizeof</code> الكائن؛ الكائن يحمل بياناته فقط.' },
    { type: 'predict', q: 'ما ناتج البرنامج التالي؟', code: String.raw`class C {
    int n = 0;
public:
    C add(int k) { n += k; return *this; }
    int get() const { return n; }
};
int main() {
    C c;
    c.add(1).add(2).add(3);
    cout << c.get();
}`, options: ['6', '1', '3', '0'], answer: 1,
      explain: 'نوع الإرجاع <code>C</code> بالقيمة: <code>add(1)</code> يعدّل الأصل (n=1) ثم يعيد نسخة؛ الاستدعاءان التاليان يعدّلان نسخًا مؤقتة، فيبقى الأصل 1.',
      wrong: { 0: 'لن تصل التعديلات الثانية والثالثة للأصل لأن الإرجاع بالقيمة.', 2: 'آخر تعديل جرى على نسخة مؤقتة.', 3: 'الاستدعاء الأول عدّل الأصل فعلًا.' } },
    { type: 'error', q: 'ما سبب فشل ترجمة هذا الكود؟', code: String.raw`class Box {
public:
    void set(int v = 0);
};
void Box::set(int v = 0) {}`, options: ['<code>set</code> يجب أن تكون <code>const</code>', 'القيمة الافتراضية مكررة في التعريف الخارجي', 'لا يمكن تعريف دالة عضو خارج الـ class', 'الاسم <code>set</code> محجوز'], answer: 1,
      explain: 'القيمة الافتراضية للمعامل يجوز تحديدها مرة واحدة فقط؛ تكرارها في التعريف الخارجي يسبب خطأ redefinition of default argument.',
      wrong: { 0: 'الدالة تعدّل أو لا تعدّل؛ ليس هذا سبب الخطأ.', 2: 'التعريف الخارجي مسموح ومعتاد.', 3: 'ليس محجوزًا.' } },
    { type: 'complete', q: 'أكمل تعريف الدالة العضو خارج الـ class:', code: String.raw`class Circle {
    double r = 1;
public:
    double area() const;
};

double ____ area() const {
    return 3.14159 * r * r;
}`, accepted: ['Circle::', 'Circle ::'], explain: 'التعريف الخارجي يكتب <code>Circle::area</code> ليربط الدالة بالـ class؛ أي <code>double Circle::area() const</code>.' },
    { type: 'analysis', q: 'أي تصميم لعملية السحب أفضل؟', code: String.raw`// A
void setBalance(double b) { balance = b; }

// B
bool withdraw(double amount) {
    if (amount <= 0 || amount > balance) return false;
    balance -= amount;
    return true;
}`, options: ['A، لأنها أبسط وأكثر عمومية', 'B، لأنها عملية مسمّاة تحمي القواعد وتبلغ بالنتيجة', 'متساويان', 'A، لأنها بلا شروط فهي أسرع'], answer: 1,
      explain: 'B تعبّر عن نية العمل (سحب)، وتتحقق من الشروط، وتعيد نجاحًا أو فشلًا. أما A فتسمح بوضع أي رقم دون قاعدة.',
      wrong: { 0: 'العمومية هنا عيب: تسمح بقيم باطلة.', 2: 'الفرق كبير في حماية الحالة.', 3: 'السرعة ليست معيار التصميم هنا.' } },
    { type: 'thinking', q: 'عندك دالة عضو <code>report()</code> تتحقق من البيانات، وتحسب الإحصاءات، وتطبعها، وتحفظها في ملف. ماذا تفعل؟', options: ['لا شيء، دالة واحدة أسهل', 'تقسّمها إلى دوال صغيرة لكل مسؤولية، وتبقي الطباعة والحفظ خارج منطق الحساب', 'تجعلها <code>const</code> فقط', 'تحولها إلى مجموعة معاملات افتراضية'], answer: 1,
      explain: 'مبدأ المسؤولية الواحدة: التحقق والحساب والعرض والتخزين مهام مختلفة، وفصلها يسهّل الاختبار وإعادة الاستخدام.',
      wrong: { 0: 'الدالة الكبيرة صعبة الاختبار والتعديل.', 2: 'const لا تحل مشكلة تعدد المسؤوليات (وهي تحفظ ملفًا أصلًا).', 3: 'القيم الافتراضية لا علاقة لها بالتقسيم.' } }
  ]
};
