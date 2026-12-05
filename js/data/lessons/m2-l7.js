/* Module 02 — Lesson 07: Public Access Modifier */
window.LESSONS['m2-l7'] = {
  ar: 'المعدِّل public: تصميم الواجهة العامة للـ class',
  meta: { min: 30, level: 'مبتدئ - متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'كل class له وجهان: <strong>وجه يراه العالم</strong> ووجه يخصه وحده. الوجه الأول هو ما تكتبه تحت <code>public:</code>، وهو الشيء الوحيد الذي يعرفه بقية البرنامج عن الـ class. كل سطر تضعه هنا هو <strong>وعد</strong> تقطعه لكل من سيستخدم الـ class اليوم وغدًا.' },
      { t: 'p', h: 'لذلك ليس السؤال «كيف أكتب <code>public</code>؟» فالصياغة بسيطة جدًا. السؤال الحقيقي: <strong>ماذا أضع فيها وماذا أمنع من دخولها؟</strong> في هذا الدرس نتعامل مع <code>public</code> كأداة تصميم: ما الذي يدخل الواجهة، لماذا تُعد البيانات العامة خطرًا على المدى الطويل، كيف تبقى الواجهة مستقرة بينما يتغير التنفيذ بالكامل، وكيف تقرأ دوال الواجهة كعقد (<span class="en">contract</span>) له شروط ونتائج.' },
      { t: 'callout', k: 'key', title: 'الفكرة المحورية', h: 'الواجهة العامة هي <strong>أصغر مجموعة دوال تكفي المستخدم لإنجاز عمله</strong>. ما لا يحتاجه المستخدم لا يدخل فيها، لأن كل ما يدخل يصبح التزامًا لا يمكن التراجع عنه بسهولة.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'تحديد ما يستحق أن يكون <code>public</code> وما يجب إبقاؤه داخليًا باستخدام اختبار عملي من سؤالين.',
        'شرح لماذا تفقد البيانات <code>public</code> القدرة على فرض الـ <span class="en">invariants</span> وعلى تغيير التنفيذ لاحقًا.',
        'تصميم واجهة <strong>مستقرة</strong> بحيث يمكن استبدال التخزين الداخلي دون لمس كود المستخدم.',
        'قراءة كل دالة <code>public</code> كعقد: شرط مسبق (<span class="en">precondition</span>)، نتيجة، وما يحدث عند الفشل.',
        'كتابة دوال واجهة تعبّر عن <strong>نية العمل</strong> بدل كشف الأجزاء الداخلية، مع استخدام صحيح لـ <code>const</code>.',
        'معرفة متى تكون <code>struct</code> ببيانات عامة قرارًا سليمًا ومتى تكون خطأ.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'def', term: 'Public Interface', h: 'مجموعة الأعضاء المعلنة تحت <code>public:</code>. هي <strong>السطح الوحيد</strong> الذي يتعامل معه أي كود خارج الـ class، وبالتالي هي ما يجب توثيقه واختباره والحفاظ عليه.' },
      { t: 'def', term: 'Contract', h: 'اتفاق ضمني بين الـ class ومستخدمه: «إن أعطيتني مدخلات تحقق الشروط المسبقة فسأضمن النتيجة وأحافظ على حالة الكائن سليمة». الدوال العامة هي بنود هذا العقد.' },
      { t: 'def', term: 'Implementation Detail', h: 'كل ما يخص <strong>كيف</strong> يعمل الـ class (نوع الحاوية، ترتيب الحقول، دوال مساعدة). يمكن أن يتغير في أي نسخة جديدة دون إخطار أحد، بشرط أن تبقى الواجهة كما هي.' },
      { t: 'table', head: ['السؤال', 'إجابة تدعو إلى public', 'إجابة تدعو إلى إخفائه'], rows: [
        ['هل يحتاجه المستخدم لإنجاز مهمته؟', 'نعم، هو جزء من «ماذا يفعل» الكائن', 'لا، هو جزء من «كيف» يفعله'],
        ['هل أستطيع الالتزام به سنوات؟', 'نعم، فكرته مستقرة', 'لا، قد أغيّره عند أول تحسين'],
        ['هل يمكن استخدامه بشكل خاطئ يكسر الكائن؟', 'لا، أي استخدام آمن', 'نعم، فيجب تغليفه بدالة تتحقق'],
        ['هل يكشف نوعًا داخليًا (vector، مؤشر)؟', 'لا', 'نعم، فهو يربط الخارج بالتنفيذ']
      ]},
      { t: 'callout', k: 'info', title: 'ما الذي يغطيه m2-l1 و m2-l8؟', h: 'عرفنا الصياغة وفكرة الإخفاء في دروس سابقة، وتناول <code>m2-l8</code> المعدِّل <code>private</code> بالتفصيل. هنا نركز على الجانب الآخر من الجدار: <strong>كيف تُصمَّم الواجهة العامة نفسها</strong>.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'اختبار السؤالين قبل كتابة public' },
      { t: 'p', h: 'قبل أن تكتب أي دالة تحت <code>public:</code> اسأل: <strong>١) هل سيحتاج المستخدم هذا فعلًا؟</strong> و<strong>٢) هل أستطيع شرحه دون ذكر كيفية التخزين؟</strong> إن فشلت إحدى الإجابتين فالدالة إما زائدة أو تسرّب تفاصيل. مثال: <code>vector&lt;Item&gt;&amp; getItemsVector()</code> تفشل في الاختبار الثاني لأن اسمها وحده يكشف أن التخزين <code>vector</code>.' },
      { t: 'h3', h: 'لماذا تُعد البيانات العامة خطرًا؟' },
      { t: 'ul', items: [
        '<strong>لا يمكن فرض قواعد:</strong> أي سطر في المشروع يستطيع كتابة قيمة غير صالحة، ولا توجد نقطة واحدة تراقب التعديل.',
        '<strong>التخزين مجمّد:</strong> إن كان <code>age</code> عامًا من نوع <code>int</code> فلا يمكنك تغييره إلى تاريخ ميلاد دون كسر كل من كتب <code>p.age</code>.',
        '<strong>لا نقطة اعتراض:</strong> لا يمكنك إضافة تسجيل (<span class="en">logging</span>) أو تنبيه أو فحص عند القراءة أو الكتابة لأن الوصول مباشر.',
        '<strong>الأخطاء بعيدة عن مصدرها:</strong> تنكسر القيمة في ملف وتنفجر في ملف آخر، فيصعب تتبعها.',
        '<strong>الاعتماد يتضاعف:</strong> كل استعمال لعضو عام يزيد عدد الأماكن التي تتأثر عند تغييره.'
      ]},
      { t: 'callout', k: 'warn', title: 'ليست كل البيانات العامة سيئة', h: 'نوع بسيط يمثل «حزمة قيم» بلا قواعد، مثل <code>struct Point { int x, y; };</code> أو سجل نتائج، يصح أن يكون عامًا لأن أي قيمة لـ <code>x</code> و<code>y</code> صالحة. القاعدة: <strong>إن وُجد invariant أو احتمال تغيير تخزين فاجعل البيانات خاصة</strong>.' },
      { t: 'h3', h: 'واجهة مستقرة، تنفيذ متغيِّر' },
      { t: 'p', h: 'قوة الواجهة العامة تظهر حين تغيّر ما خلفها. صف <code>class Stack</code> بدوال <code>push</code> و<code>pop</code> و<code>top</code> و<code>empty</code>. اليوم يستخدم <code>vector</code>، وغدًا مصفوفة ثابتة أو قائمة مترابطة. ما دام المستخدم لا يرى إلا الدوال الأربع فلن يحتاج إلى تعديل سطر واحد. هذا هو معنى <strong>التغليف</strong> من زاوية الصيانة: الواجهة هي نقطة الثبات.' },
      { t: 'h3', h: 'الدالة العامة كعقد' },
      { t: 'p', h: 'لكل دالة عامة ثلاثة أسئلة يجب أن تجيب عنها بوضوح:' },
      { t: 'ul', items: [
        '<strong>الشرط المسبق (precondition):</strong> ما الذي يجب أن يكون صحيحًا قبل الاستدعاء؟ (مثلًا «الـ stack ليس فارغًا» قبل <code>top()</code>).',
        '<strong>الأثر (postcondition):</strong> ما الذي سيصبح صحيحًا بعده؟ (حجم الـ stack زاد بواحد).',
        '<strong>الفشل:</strong> ماذا يحدث إن خُرق الشرط؟ تعيد <code>false</code>؟ تتجاهل؟ تحذّر في الوثائق أن السلوك غير معرّف؟'
      ]},
      { t: 'p', h: 'الأفضل أن تجعل الفشل <strong>صريحًا</strong> مثل <code>bool tryPop(int&amp; out)</code> بدلًا من إرجاع قيمة سحرية مثل <code>-1</code> قد تكون قيمة صالحة.' },
      { t: 'h3', h: 'واجهة تعبّر عن النية لا عن البنية' },
      { t: 'p', h: 'قارن <code>setBalance(x)</code> بـ <code>withdraw(x)</code>. الأولى تكشف أن هناك رصيدًا يُكتب مباشرة، والثانية تعبّر عن عملية تجارية لها قواعد. الواجهة الجيدة تُسمّى بأفعال من لغة المجال (<code>enroll</code>, <code>checkout</code>, <code>cancel</code>) وتخفي كيف تتغير الحقول.' },
      { t: 'h3', h: 'const والواجهة' },
      { t: 'p', h: 'كل دالة عامة لا تعدّل الكائن يجب أن تكون <code>const</code>. هذا جزء من العقد: «استدعائي لن يغيّر حالتك»، وهو ما يتيح استخدامها على كائنات ثابتة وتمرير الكائن بـ <code>const&amp;</code> بلا قلق.' },
      { t: 'callout', k: 'tip', title: 'الواجهة الصغيرة أسهل في الحفظ والاختبار', h: 'عدد حالات الاختبار يتناسب مع عدد الدوال العامة وتركيباتها. واجهة من خمس دوال أسهل تغطية من خمس عشرة، والدالة التي لم تُكتب لا تحتاج صيانة.' },
      { t: 'h3', h: 'ترتيب الواجهة في الملف' },
      { t: 'p', h: 'عُرفًا يُكتب قسم <code>public:</code> أولًا في تعريف الـ class لأن القارئ يريد أن يعرف ماذا يستطيع فعله بالـ class قبل أن يعرف كيف يعمل. ثم <code>protected:</code> ثم <code>private:</code>. هذا ليس شرط لغة بل أدب قراءة؛ والـ class الذي يبدأ بحقوله الخاصة يجبر القارئ على المرور بالتفاصيل قبل الفائدة.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm2b-public-iface', title: 'الواجهة العامة', cap: 'العميل (main أو أي class آخر) يتحدث إلى الدوال العامة فقط، بينما البيانات والدوال المساعدة تبقى مخفية ويمكن تغييرها بحرية.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'واجهة صغيرة: عدّاد', code: String.raw`#include <iostream>
using namespace std;

class Counter {
    int count = 0;                       // خاص: تفصيلة داخلية
public:
    void increment() { ++count; }        // عملية
    void reset() { count = 0; }          // عملية
    int value() const { return count; }  // استعلام لا يغيّر الحالة
};

int main() {
    Counter c;
    c.increment();
    c.increment();
    c.increment();
    cout << c.value() << endl;
    c.reset();
    cout << c.value() << endl;
    const Counter frozen;                // كائن ثابت
    cout << frozen.value() << endl;      // مسموح لأن value() هي const
    // frozen.increment();               // ✗ ERROR: passing 'const Counter' as 'this' discards qualifiers
}`,
        output: '3\n0\n0',
        steps: ['الواجهة ثلاث دوال فقط: عمليتان تغيّران الحالة، واستعلام واحد يقرأها.', '<code>value()</code> معلّمة <code>const</code> فيمكن استدعاؤها على <code>frozen</code>.', 'لا توجد <code>setCount</code> عمدًا: المستخدم لا يحتاج أن يكتب أي رقم، يحتاج فقط أن يزيد أو يصفّر.', 'لا يعرف المستخدم أن العدّاد <code>int</code>؛ ولو صار <code>long long</code> لم يتغير كوده.'],
        why: 'أصغر واجهة تكفي المهمة. كل ما حُذف (setter، getter لعضو آخر) هو التزام لم نقطعه.',
        notes: ['الكائن الثابت يحتاج قيمة ابتدائية أو قيمة افتراضية للأعضاء كي يُنشأ؛ هنا تكفيه <code>count = 0</code>.', 'السطر المعلّق يوضح أن <code>const</code> جزء من العقد وليس زينة.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'واجهة مستقرة فوق تخزين داخلي', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

class IntStack {
    vector<int> data;                    // يمكن تغييره لمصفوفة أو list دون أن يعلم أحد
public:
    void push(int v) { data.push_back(v); }
    bool tryPop(int& out) {              // الفشل صريح: bool بدل قيمة سحرية
        if (data.empty()) return false;
        out = data.back();
        data.pop_back();
        return true;
    }
    bool empty() const { return data.empty(); }
    size_t size() const { return data.size(); }
};

int main() {
    IntStack s;
    s.push(10);
    s.push(20);
    s.push(30);
    cout << s.size() << endl;
    int x = 0;
    while (s.tryPop(x)) cout << x << " ";
    cout << endl;
    cout << s.empty() << " " << s.tryPop(x) << endl;
}`,
        output: '3\n30 20 10 \n1 0',
        steps: ['المستخدم يرى أربع دوال فقط ولا يعرف شيئًا عن <code>vector</code>.', '<code>tryPop</code> تعيد <code>false</code> عند الفراغ بدل رمي قيمة وهمية؛ العقد: «إن نجحت فالقيمة في <code>out</code>».', 'الحلقة <code>while (s.tryPop(x))</code> تعمل لأن الفشل مدمج في القيمة المرجعة.', 'آخر سطر: <code>empty()</code> تعطي 1 ثم <code>tryPop</code> تعطي 0.'],
        why: 'لو استبدلنا <code>vector</code> بمصفوفة بحجم ثابت لبقي <code>main</code> كما هو حرفيًا: هذا هو اختبار نجاح الواجهة المستقرة.',
        notes: ['اختيار <code>size_t</code> لأن هذا ما تعيده الحاويات القياسية.', 'التعليق يشرح العقد، لا يكرر الكود.'] },
      { t: 'code', level: 'ADVANCED', title: 'ثمن البيانات العامة مقابل الواجهة', code: String.raw`#include <iostream>
using namespace std;

struct BadRange {                        // بيانات عامة: لا حماية
    int lo = 0, hi = 10;
    int width() const { return hi - lo; }
};

class Range {
    int lo = 0, hi = 10;                 // invariant: lo <= hi
public:
    bool set(int l, int h) {
        if (l > h) return false;         // العقد: يُرفض أي مدى معكوس
        lo = l; hi = h;
        return true;
    }
    int low() const { return lo; }
    int high() const { return hi; }
    int width() const { return hi - lo; }
};

int main() {
    BadRange b;
    b.lo = 50;                           // مسموح، فينكسر الشرط بصمت
    cout << "bad width: " << b.width() << endl;

    Range r;
    bool ok = r.set(50, 20);             // مرفوض
    cout << "set ok: " << ok << ", width: " << r.width() << endl;
    ok = r.set(5, 20);
    cout << "set ok: " << ok << ", width: " << r.width() << endl;
}`,
        output: 'bad width: -40\nset ok: 0, width: 10\nset ok: 1, width: 15',
        steps: ['<code>BadRange</code> يسمح لأي سطر بكتابة <code>lo = 50</code> فيصير العرض سالبًا دون أي إنذار.', '<code>Range::set</code> تضبط الحدين معًا لأن ضبط حد واحد قد يكسر الشرط مؤقتًا.', 'المحاولة الأولى مرفوضة وبقيت القيم القديمة (العرض 10)، فالكائن لم يدخل حالة سيئة.', 'المحاولة الثانية صحيحة فصار العرض 15.'],
        why: 'الفرق ليس في عدد الأسطر بل في <strong>من يضمن الشرط</strong>: في الأولى كل المبرمجين مسؤولون، وفي الثانية دالة واحدة مسؤولة.',
        notes: ['الـ <code>struct</code> هنا كان خيارًا خاطئًا لأن هناك invariant؛ لو كان مجرد نقطة <code>x,y</code> لكان مقبولًا.', 'نفس الفكرة بتفصيل أكبر في <code>m2-l8</code>.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'سلة مشتريات بواجهة تعبّر عن النية', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Cart {
    struct Line { string name; double price; int qty; };   // تفصيلة داخلية
    vector<Line> lines;
    double discount = 0;                                   // نسبة بين 0 و 1

    double subtotal() const {                              // مساعدة خاصة
        double s = 0;
        for (const auto& l : lines) s += l.price * l.qty;
        return s;
    }
public:
    bool add(const string& name, double price, int qty = 1) {
        if (price < 0 || qty <= 0) return false;           // شرط مسبق
        for (auto& l : lines)
            if (l.name == name) { l.qty += qty; return true; }
        lines.push_back({name, price, qty});
        return true;
    }
    bool applyDiscount(double ratio) {
        if (ratio < 0 || ratio > 0.5) return false;        // سياسة العمل: حد أقصى 50%
        discount = ratio;
        return true;
    }
    double total() const { return subtotal() * (1 - discount); }
    int itemCount() const {
        int n = 0;
        for (const auto& l : lines) n += l.qty;
        return n;
    }
    bool empty() const { return lines.empty(); }
};

int main() {
    Cart cart;
    cart.add("Pen", 2.5, 4);
    cart.add("Book", 20);
    cart.add("Pen", 2.5);                  // يدمج مع السطر الموجود
    cout << cart.itemCount() << " items, total " << cart.total() << endl;
    cout << cart.applyDiscount(0.9) << endl;   // مرفوض
    cout << cart.applyDiscount(0.1) << endl;
    cout << "total " << cart.total() << endl;
    cout << cart.add("Bad", -1) << " " << cart.empty() << endl;
}`,
        output: '6 items, total 32.5\n0\n1\ntotal 29.25\n0 0',
        steps: ['الواجهة: <code>add</code> و<code>applyDiscount</code> و<code>total</code> و<code>itemCount</code> و<code>empty</code>، أفعال من لغة المتجر.', '<code>Line</code> و<code>lines</code> و<code>subtotal</code> كلها خاصة؛ المستخدم لا يعرف أن هناك struct داخلي.', '<code>add</code> تدمج الكميات للاسم نفسه، وهذه قاعدة عمل لا تظهر في الواجهة إلا في سلوكها.', 'الخصم المرفوض لم يغيّر الحالة (المجموع بقي كما كان قبل القبول).', 'محاولة إضافة سعر سالب فشلت ولم تُنشئ سطرًا.'],
        why: 'لو كشفنا <code>lines</code> لخرجت قواعد دمج الكميات وحدود الخصم من الـ class إلى كل مكان يستعمل السلة، ولصار تغيير سياسة الخصم تعديلًا على المشروع كله.',
        notes: ['<code>Line</code> مثال على نوع متداخل خاص: لا حاجة لأي كود خارجي لمعرفته.', 'القيم العشرية 32.5 و29.25 تُطبع بدقة الافتراضي (6 أرقام) فتظهر كما هي.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'خيارات كشف الحالة في الواجهة', head: ['الخيار', 'مثال', 'الحكم'], rows: [
        ['عضو بيانات public', '<code>int count;</code>', 'مقبول فقط في سجلات بلا قواعد'],
        ['getter + setter بلا تحقق', '<code>getX()</code> / <code>setX(v)</code>', 'عضو عام متنكر؛ لا قيمة له'],
        ['getter فقط', '<code>int value() const</code>', 'جيد للقراءة'],
        ['دالة تعبّر عن العملية', '<code>increment()</code>', 'الأفضل: تحمل قاعدة عمل'],
        ['إعادة مرجع غير ثابت', '<code>int&amp; value()</code>', 'يهدم الحماية']
      ]},
      { t: 'table', cap: 'مصمم واجهة جيد مقابل سيئ', head: ['الصفة', 'واجهة جيدة', 'واجهة سيئة'], rows: [
        ['الحجم', 'صغيرة ومركّزة', 'كل شيء مكشوف «للاحتياط»'],
        ['التسمية', 'أفعال المجال: <code>checkout()</code>', 'أسماء حقول: <code>setStatus(3)</code>'],
        ['الفشل', 'صريح (bool أو استثناء)', 'قيم سحرية أو تجاهل صامت'],
        ['الثبات', 'تتغير التفاصيل ولا تتغير الواجهة', 'كل تغيير داخلي يوجب تغيير المستخدمين'],
        ['const', 'على كل ما لا يعدّل', 'غائب فلا تعمل مع الكائنات الثابتة']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'cart', t: 'واجهة سلة', h: 'تُعرِّض <code>add</code> و<code>total</code> فقط. استبدال الحاوية أو إضافة ضريبة لا يمس صفحات المتجر.' },
        { ic: 'cpu', t: 'مكتبة قياسية', h: '<code>std::vector</code> يعلن <code>push_back</code> و<code>size</code> منذ عقود بينما تغيّر تنفيذه مرارًا؛ لا أحد لاحظ لأن الواجهة ثابتة.' },
        { ic: 'bank', t: 'عقد مالي', h: '<code>withdraw</code> تضمن ألا يصبح الرصيد سالبًا؛ هذا العقد هو ما يعتمد عليه مبرمج الصراف الآلي.' },
        { ic: 'building', t: 'فرق متعددة', h: 'الفريق أ يكتب الـ class والفريق ب يستخدمه؛ الواجهة المكتوبة هي نقطة الاتفاق الوحيدة بينهما.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class User {
public:
    string name;
    int age;                      // ✗ كل شيء عام
};

int main() {
    User u;
    u.age = -5;                   // لا أحد يمنع هذا
}`, why: 'البيانات العامة تسمح بحالات مستحيلة، ولا توجد نقطة تفرض أن <code>age</code> ضمن مدى منطقي أو تغيّر طريقة تخزينها لاحقًا.', right: String.raw`class User {
    string name;
    int age = 0;
public:
    bool setAge(int a) {
        if (a < 0 || a > 150) return false;
        age = a;
        return true;
    }
    int getAge() const { return age; }
    const string& getName() const { return name; }
};`, avoid: 'اجعل الحقول خاصة وابدأ بأصغر واجهة تلزم.' },
      { t: 'fix', wrong: String.raw`class Library {
    vector<string> books;
public:
    vector<string>& getBooks() { return books; }   // ✗ يسرّب التخزين
};

// في مكان بعيد:
lib.getBooks().clear();                            // مسح كل شيء!`, why: 'الواجهة تكشف نوع التخزين وتسمح بأي عملية عليه، فصار الـ class بلا سيطرة وصار تغيير الـ <code>vector</code> مستحيلًا.', right: String.raw`class Library {
    vector<string> books;
public:
    void add(const string& title) { books.push_back(title); }
    bool has(const string& title) const {
        for (const auto& b : books) if (b == title) return true;
        return false;
    }
    size_t count() const { return books.size(); }
};`, avoid: 'اكشف <strong>عمليات</strong> يحتاجها المستخدم، لا الحاوية نفسها.' },
      { t: 'fix', wrong: String.raw`class Stack {
    vector<int> d;
public:
    int pop() {
        int v = d.back();           // ✗ سلوك غير معرّف إن كان فارغًا
        d.pop_back();
        return v;
    }
};`, why: 'العقد غير مكتوب: ماذا يحدث عند الفراغ؟ هنا الاستدعاء على vector فارغ <span class="en">undefined behavior</span>، والمستخدم لا يعلم.', right: String.raw`class Stack {
    vector<int> d;
public:
    bool empty() const { return d.empty(); }
    bool tryPop(int& out) {
        if (d.empty()) return false;
        out = d.back();
        d.pop_back();
        return true;
    }
};`, avoid: 'اجعل الفشل جزءًا من الواجهة (<code>bool</code> أو استثناء) أو وثّق الشرط المسبق بوضوح.' },
      { t: 'fix', wrong: String.raw`class Meter {
    double v = 0;
public:
    double get() { return v; }     // ✗ ليست const
};

void show(const Meter& m) {
    cout << m.get();               // ✗ ERROR: passing 'const Meter' as 'this' discards qualifiers
}`, why: 'نسيان <code>const</code> على دالة استعلام يمنع استخدامها مع <code>const&amp;</code>، وهي الطريقة المعتادة لتمرير الكائنات للدوال.', right: String.raw`class Meter {
    double v = 0;
public:
    double get() const { return v; }   // ✓
};`, avoid: 'اجعل <code>const</code> عادة آلية لكل دالة لا تغيّر الكائن.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'ابدأ بأصغر واجهة ممكنة وأضف الدوال عند ظهور حاجة حقيقية، فالحذف لاحقًا أصعب من الإضافة.',
        'سمِّ الدوال بأفعال من لغة المجال (<code>deposit</code>, <code>enroll</code>) لا بأسماء الحقول (<code>setBalance</code>).',
        'اجعل الشروط المسبقة والفشل جزءًا من التصميم: <code>bool</code> أو استثناء أو تعليق صريح.',
        'علّم كل دالة استعلام بـ <code>const</code>، وأعد الكائنات الكبيرة بـ <code>const&amp;</code>.',
        'لا تُعد مراجع غير ثابتة ولا مؤشرات إلى أعضاء داخلية، ولا تكشف نوع الحاوية في الاسم أو في نوع الإرجاع.',
        'اكتب قسم <code>public:</code> أولًا ليقرأ المستخدم ما يستطيع فعله قبل تفاصيل التنفيذ.',
        'خصّص <code>struct</code> ذات البيانات العامة للسجلات التي ليس لها شروط، وإلا فاستخدم <code>class</code>.',
        'اختبر الواجهة كما يراها المستخدم؛ إن احتجت اختبار دالة خاصة فربما تحتاج واجهة أفضل.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        '<code>public</code> هو ما تعد به الآخرين؛ لذلك يجب أن يكون صغيرًا ومدروسًا.',
        'البيانات العامة تمنع فرض الـ invariants وتجمّد التخزين، فاستعملها فقط في السجلات البسيطة.',
        'الواجهة المستقرة تتيح تغيير التنفيذ الداخلي دون تعديل كود المستخدم.',
        'كل دالة عامة عقد: شرط مسبق، أثر، وسلوك عند الفشل؛ ويُفضَّل أن يكون الفشل صريحًا.',
        'الواجهة الجيدة تعبّر عن <strong>النية</strong> بأفعال المجال لا عن بنية الحقول.',
        'استخدم <code>const</code> في كل دالة لا تعدّل، ولا تكشف مرجعًا غير ثابت لأي عضو داخلي.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'صمم <code>class Light</code> يمثل مصباحًا: حالة التشغيل خاصة. الواجهة: <code>turnOn()</code>، <code>turnOff()</code>، <code>toggle()</code>، و<code>bool isOn() const</code>. لا تضف أي setter. جرّبه في <code>main</code> بتبديل ثلاث مرات.',
      hint: '<code>toggle</code> تعكس القيمة بـ <code>on = !on</code>. لا حاجة لدالة تضبط الحالة مباشرة.',
      solution: { h: 'الحالة منطقية واحدة ولا يوجد مدخل خارجي يستطيع كتابتها، فلا يمكن للمستخدم وضع قيمة غير صالحة أصلًا.', code: String.raw`#include <iostream>
using namespace std;

class Light {
    bool on = false;
public:
    void turnOn()  { on = true; }
    void turnOff() { on = false; }
    void toggle()  { on = !on; }
    bool isOn() const { return on; }
};

int main() {
    Light l;
    for (int i = 0; i < 3; ++i) {
        l.toggle();
        cout << l.isOn() << " ";
    }
    cout << endl;
}` } },
    { type: 'thinking', level: 'متوسط', q: 'تصمم <code>class Student</code> فيه: <code>id</code> ثابت، <code>name</code> قابل للتعديل، <code>grades</code> (قائمة درجات)، <code>average</code> (يُحسب منها). قرر الواجهة العامة المناسبة: ما الدوال التي تكتبها؟ وماذا تتجنب كشفه؟ ولماذا لا تضع <code>getGrades()</code> الذي يعيد الـ vector بمرجع غير ثابت؟',
      hint: 'اسأل: ما العمليات التي يحتاجها المستخدم؟ هل المتوسط مخزَّن أم مشتق؟ وماذا يحدث إن عُدّلت الدرجات من الخارج؟',
      solution: { h: 'الواجهة المقترحة: <code>int getId() const</code>، <code>const string&amp; getName() const</code>، <code>void rename(const string&amp;)</code>، <code>bool addGrade(int)</code> مع التحقق من المدى، <code>double average() const</code> مشتق ولا يُخزَّن، و<code>size_t gradeCount() const</code>. نتجنب <code>getGrades()</code> غير الثابت لأنه يسمح بإدخال درجات خارج المدى أو بمسح القائمة، فيتخطى <code>addGrade</code> وكل قواعدها؛ كما أنه يربط المستخدمين بنوع التخزين. إن لزم عرض الدرجات فنعيد <code>const vector&lt;int&gt;&amp;</code> بقرار واعٍ، أو نوفر دالة لعرض عنصر بالفهرس.' } },
    { type: 'analysis', level: 'متقدم', q: 'يبدو أن هذا الـ class يحمي الرصيد، لكن واجهته تفسد عقده. حدد كل مشكلة في الواجهة ثم أعد كتابتها.',
      code: String.raw`class Wallet {
    double balance = 0;
public:
    double getBalance() { return balance; }
    void setBalance(double b) { balance = b; }
    double* balancePtr() { return &balance; }
};`,
      hint: 'ابحث عن ثلاثة عيوب: const، setter بلا تحقق، ومؤشر إلى عضو خاص.',
      solution: { h: 'العيوب: (1) <code>getBalance</code> غير <code>const</code> فلا تعمل مع كائنات ثابتة. (2) <code>setBalance</code> تقبل أي قيمة بما فيها السالبة، فهي عضو عام متنكر. (3) <code>balancePtr</code> تسلّم المؤشر فتُلغي الخصوصية كليًّا. الإصلاح: دوال تعبّر عن العمليات وتفحص الشروط، وبلا مؤشر.', code: String.raw`class Wallet {
    double balance = 0;                  // invariant: balance >= 0
public:
    double getBalance() const { return balance; }
    bool deposit(double x) {
        if (x <= 0) return false;
        balance += x;
        return true;
    }
    bool withdraw(double x) {
        if (x <= 0 || x > balance) return false;
        balance -= x;
        return true;
    }
};` } }
  ],
  quiz: [
    { type: 'mcq', q: 'أي مما يلي يمثل أفضل تعريف للواجهة العامة لـ class؟', options: ['كل الأعضاء المعلنة تحت <code>public:</code> وهي ما يعتمد عليه المستخدمون', 'كل أعضاء الـ class مهما كان معدِّلها', 'الدوال الخاصة فقط', 'ملف الـ header فقط'], answer: 0,
      explain: 'الواجهة العامة هي السطح الذي يراه الكود الخارجي، وهو بالتحديد الأعضاء العامة.',
      wrong: { 1: 'الأعضاء الخاصة ليست جزءًا من الواجهة.', 2: 'الدوال الخاصة هي تفاصيل التنفيذ، عكس الواجهة.', 3: 'ملف الـ header وعاء، لكن الواجهة تُعرَّف بالمعدِّل لا بالملف.' } },
    { type: 'mcq', q: 'ما أكبر ضرر لجعل <code>vector&lt;Item&gt;&amp; getItems()</code> دالة عامة؟', options: ['يبطئ البرنامج كثيرًا', 'يسمح بتعديل التخزين من الخارج ويربط المستخدمين بنوع الحاوية', 'يمنع استخدام <code>const</code>', 'يجعل الـ class غير قابل للنسخ'], answer: 1,
      explain: 'المرجع غير الثابت يعطي صلاحية كاملة على الحاوية، ونوع الإرجاع نفسه يكشف أن التخزين <code>vector</code>.',
      wrong: { 0: 'المرجع لا يبطئ شيئًا، المشكلة في التصميم لا في الأداء.', 2: '<code>const</code> ما زال ممكنًا في أماكن أخرى؛ ليس هذا الضرر.', 3: 'النسخ لا يتأثر بوجود getter.' } },
    { type: 'tf', q: 'إن كانت الواجهة العامة ثابتة فيمكن تغيير الأعضاء الخاصة بحرية دون كسر كود المستخدمين.', answer: true,
      explain: 'هذا هو جوهر التغليف: المستخدم يعتمد على الواجهة فقط، فتبديل التخزين الداخلي لا يظهر له.' },
    { type: 'tf', q: 'الأفضل دائمًا كتابة <code>getX()</code> و<code>setX()</code> لكل عضو خاص لأن ذلك يعطي أقصى حماية.', answer: false,
      explain: 'getter وsetter بلا تحقق أو قاعدة يعادلان عضوًا عامًا. الأفضل دوال تعبّر عن العملية وتحمي الشروط.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`class Counter {
    int n = 0;
public:
    void inc(int by = 1) { n += by; }
    bool dec() {
        if (n == 0) return false;
        --n;
        return true;
    }
    int get() const { return n; }
};
int main() {
    Counter c;
    c.inc();
    c.inc(5);
    cout << c.dec() << c.dec() << " " << c.get() << endl;
    Counter d;
    cout << d.dec() << " " << d.get();
}`, options: ['11 4 0 0', '10 4 0 0', '11 6 0 0', '11 4 1 0'], answer: 0,
      explain: 'بعد <code>inc()</code> و<code>inc(5)</code> تصبح القيمة 6. الاستدعاءان <code>dec</code> ينجحان فيطبعان 1 و1 ثم تبقى 4. العداد الثاني فارغ فيفشل <code>dec</code> (0) وقيمته 0.',
      wrong: { 1: 'الاستدعاء الثاني لـ <code>dec</code> ينجح أيضًا لأن القيمة 5 بعد الأول.', 2: 'القيمة تنقص بمقدار 2 فتصبح 4 وليس 6.', 3: 'العداد الثاني فارغ فيفشل <code>dec</code> ويطبع 0.' } },
    { type: 'error', q: 'لماذا لا يُترجم هذا الكود؟', code: String.raw`class Gauge {
    int level = 3;
public:
    int read() { return level; }
};
void print(const Gauge& g) {
    cout << g.read();
}`, options: ['لأن <code>read</code> غير <code>const</code> وتُستدعى على كائن ثابت', 'لأن <code>level</code> خاص', 'لأن <code>print</code> لا تعيد قيمة', 'لأن <code>Gauge</code> بلا constructor'], answer: 0,
      explain: 'كائن <code>const</code> لا يستدعي إلا الدوال المعلَّمة <code>const</code>. الحل: <code>int read() const</code>.',
      wrong: { 1: 'الوصول إلى الخاص يحدث داخل دالة عضو وهو مسموح.', 2: '<code>void</code> مقبول.', 3: 'يوجد constructor افتراضي تلقائي.' } },
    { type: 'complete', q: 'أكمل الدالة لتفشل صراحةً عند الفراغ:', code: String.raw`class Box {
    int items = 0;
public:
    ____ take() {
        if (items == 0) return false;
        --items;
        return true;
    }
};`, accepted: ['bool'], explain: 'الدالة تعيد <code>true</code> أو <code>false</code> لتخبر المستخدم بنجاح العملية، فنوع الإرجاع <code>bool</code>.' },
    { type: 'analysis', q: 'أي واجهة تعد الأفضل لـ class يمثل مخزن مشروبات (<code>Fridge</code>)؟', options: ['<code>vector&lt;string&gt;&amp; getDrinks()</code> فقط', '<code>store(name)</code>، <code>bool take(name)</code>، <code>size_t count() const</code>', 'عضو <code>public vector&lt;string&gt; drinks</code>', '<code>setDrinks(vector&lt;string&gt;)</code> و<code>getDrinks()</code>'], answer: 1,
      explain: 'الدوال تعبّر عن عمليات المجال (تخزين، أخذ، عدّ)، وتخفي الحاوية، وتجعل الفشل صريحًا.',
      wrong: { 0: 'تسرّب الحاوية وتتيح أي عملية.', 2: 'بيانات عامة بلا أي حماية.', 3: 'getter وsetter يعادلان كشف العضو بالكامل.' } },
    { type: 'thinking', q: 'تريد تغيير تخزين <code>class Playlist</code> من <code>vector</code> إلى <code>deque</code>. متى يكون ذلك آمنًا دون تعديل كود الاستخدام؟', options: ['حين لا تُعيد الواجهة أي مرجع أو مؤشر إلى الحاوية ولا تكشف نوعها', 'لا يكون آمنًا أبدًا', 'حين تكون الحاوية عضوًا عامًا', 'حين لا يوجد <code>const</code> في الواجهة'], answer: 0,
      explain: 'الواجهة التي لا تكشف نوع الحاوية تسمح بتبديلها بحرية؛ كل كشف للتخزين يربط المستخدمين به.',
      wrong: { 1: 'آمن تمامًا حين تُحترم الواجهة.', 2: 'العضو العام يجعل التغيير مستحيلًا دون كسر الكود.', 3: '<code>const</code> لا علاقة له بإمكانية تبديل التخزين.' } }
  ]
};
