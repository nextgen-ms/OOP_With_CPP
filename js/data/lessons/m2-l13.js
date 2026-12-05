/* Module 02 — Lesson 13: Object State and Behavior */
window.LESSONS['m2-l13'] = {
  ar: 'حالة الكائن وسلوكه: نمذجة دورة حياة الطلب',
  meta: { min: 34, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'حتى الآن كانت «حالة» الكائن مجرد أرقام ونصوص نخزنها. لكن الكائنات الحقيقية تمر <strong>بمراحل</strong>: الطلب في المتجر يُنشأ، ثم يُدفع، ثم يُشحن؛ والباب مفتوح أو مغلق؛ والاتصال متصل أو منقطع. في كل مرحلة تختلف <strong>الأفعال المسموحة</strong>: لا يمكن شحن طلب لم يُدفع، ولا دفع طلب شُحن فعلًا.' },
      { t: 'p', h: 'في هذا الدرس نتعلم كيف نحوّل هذه القواعد من «تعليقات في ذهن المبرمج» إلى كود يفرضه الـ <span class="en">class</span> نفسه: نمثل المراحل بـ <code>enum class</code>، ونحمي كل انتقال بشرط، ونرفض الانتقالات غير الصحيحة، ونرى مفهوم الـ <span class="en">invariant</span> للمرة الأولى.' },
      { t: 'callout', k: 'key', title: 'الفكرة المحورية', h: 'الحالة ليست مجرد بيانات؛ إنها <strong>تحدد ما يستطيع الكائن فعله الآن</strong>. الكائن الجيد لا يسمح لأحد بتحريكه إلى حالة لا معنى لها.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'التمييز بين الحالة (<span class="en">state</span>) والسلوك (<span class="en">behavior</span>) وفهم أن الأولى تقيّد الثانية.',
        'تمثيل المراحل بـ <code>enum class</code> بدل أرقام سحرية أو <code>bool</code> متعددة.',
        'كتابة دوال انتقال محروسة (<span class="en">guarded transitions</span>) ترفض الانتقال غير الصحيح وتُبلغ المستدعي.',
        'بناء جدول انتقالات (<span class="en">transition table</span>) يجمع القواعد في مكان واحد.',
        'ذكر الـ <span class="en">invariants</span> التي يجب أن تبقى صحيحة قبل كل دالة public وبعدها.',
        'ملاحظة متى يصبح تشعب <code>if</code> على الحالة إشارة إلى تصميم أفضل.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'def', term: 'State', h: 'القيم المخزنة في الكائن في لحظة معينة. بعضها بيانات حرة (اسم، سعر)، وبعضها <strong>مرحلة</strong> في دورة حياة الكائن (<code>Created</code> أو <code>Paid</code>).' },
      { t: 'def', term: 'Behavior', h: 'الدوال التي يستطيع الكائن تنفيذها. السلوك يقرأ الحالة ويغيّرها، وكثيرًا ما <strong>يختلف أثره بحسب الحالة الحالية</strong>.' },
      { t: 'def', term: 'State Machine', h: 'نموذج يحدد مجموعة مراحل محدودة، والانتقالات المسموحة بينها. ما عداها ممنوع.' },
      { t: 'def', term: 'Invariant', h: 'شرط يجب أن يكون صحيحًا <strong>دائمًا</strong> على كائن سليم، مثل «الطلب المشحون له رقم تتبع». الدوال public مسؤولة عن إبقائه صحيحًا؛ وسنتوسع فيه عند الـ constructors في الوحدة الثالثة.' },
      { t: 'h3', h: 'دورة حياة الطلب' },
      { t: 'table', head: ['من', 'إلى', 'الدالة', 'شرط الانتقال'], rows: [
        ['<code>Created</code>', '<code>Paid</code>', '<code>pay()</code>', 'الحالة الحالية <code>Created</code>'],
        ['<code>Paid</code>', '<code>Shipped</code>', '<code>ship()</code>', 'الحالة الحالية <code>Paid</code>'],
        ['<code>Created</code> / <code>Paid</code>', '<code>Cancelled</code>', '<code>cancel()</code>', 'لم يُشحن بعد'],
        ['<code>Shipped</code> / <code>Cancelled</code>', '—', '—', 'حالة نهائية: لا انتقال منها']
      ]}
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'لماذا enum class وليس أرقامًا أو bool؟' },
      { t: 'ul', items: [
        'الرقم <code>state == 2</code> لا يقول شيئًا للقارئ؛ أما <code>State::Shipped</code> فتوثّق نفسها.',
        'مجموعة <code>bool</code> مثل <code>isPaid</code> و<code>isShipped</code> و<code>isCancelled</code> تسمح بتركيبات مستحيلة (مشحون وملغى معًا). مع enum واحد لا يوجد إلا قيمة واحدة في اللحظة، فالتركيب المستحيل <strong>غير قابل للتمثيل أصلًا</strong>.',
        '<code>enum class</code> محصور في نطاقه (<code>State::Paid</code>) فلا يتعارض مع أسماء أخرى، ولا يتحول ضمنيًا إلى <code>int</code>؛ فالمقارنة <code>state == 1</code> خطأ ترجمة.',
        'عند كتابة <code>switch</code> على enum يحذّرك المترجم (<code>-Wswitch</code>) إن نسيت حالة، فإضافة حالة جديدة لا تمر بصمت.'
      ]},
      { t: 'h3', h: 'الانتقال المحروس (Guarded Transition)' },
      { t: 'p', h: 'كل دالة تغيّر المرحلة تتبع نفس الشكل: <strong>افحص الشرط أولًا، ارفض مبكرًا، وإلا غيّر الحالة</strong>. هكذا لا يوجد مسار يصل إلى تعديل الحالة دون فحص.' },
      { t: 'ul', items: [
        'الدالة ترجع <code>bool</code> (أو enum للنتيجة) ليعرف المستدعي أن الطلب رُفض؛ لا نكتفي بالصمت.',
        'الحالة نفسها <code>private</code>: لا يوجد <code>setState()</code> عام، وإلا ضاعت كل الحماية. من يريد الانتقال يستدعي فعلًا له معنى (<code>pay</code>) لا «اضبط الحالة على Paid».',
        'الرفض ليس استثناءً بالضرورة: محاولة شحن طلب غير مدفوع خطأ متوقع من المستخدم، فنرجع <code>false</code>. أما الاستثناءات فسنتناولها في وحدة لاحقة.'
      ]},
      { t: 'h3', h: 'من الفحص المبعثر إلى جدول انتقالات' },
      { t: 'p', h: 'مع حالتين أو ثلاث يكفي <code>if</code> في كل دالة. لكن عند تعدد الحالات تتكرر الشروط وتتناقض. الحل أن نكتب القواعد <strong>مرة واحدة</strong> في جدول <code>canGo(from, to)</code> ونجعل كل الدوال تمر عبر دالة <code>moveTo(next)</code> واحدة. إضافة حالة جديدة تعني تعديل الجدول فقط.' },
      { t: 'h3', h: 'الحالة تحكم السلوك' },
      { t: 'p', h: 'الدالة الواحدة قد تفعل أشياء مختلفة بحسب الحالة: <code>addItem()</code> مقبولة في <code>Created</code> ومرفوضة بعد الدفع؛ و<code>cancel()</code> قد تُرجع المال إن كان الطلب مدفوعًا ولا تفعل ذلك إن لم يكن. هذا ما نسميه <strong>اقتران السلوك بالحالة</strong>.' },
      { t: 'table', head: ['الأسلوب', 'يناسب', 'عيبه'], rows: [
        ['<code>if</code> داخل كل دالة', 'حالتان أو ثلاث', 'تتكرر الشروط وقد تتناقض'],
        ['<code>switch</code> على enum', 'عدد معتدل من الحالات', 'كل دالة تحمل switch خاص بها'],
        ['جدول انتقالات + <code>moveTo</code>', 'قواعد انتقال كثيرة', 'لا يعبّر عن «ماذا يفعل كل فعل في كل حالة»'],
        ['كائن لكل حالة (State pattern)', 'سلوك مختلف جذريًا لكل حالة', 'تعقيد؛ يحتاج وراثة و virtual (الوحدة السابعة)']
      ]},
      { t: 'h3', h: 'الـ Invariants: نظرة أولى' },
      { t: 'p', h: 'الـ invariant عبارة منطقية عن الكائن مثل: «إن كانت الحالة <code>Shipped</code> فرقم التتبع غير فارغ». نكتب الدوال بحيث <strong>تبدأ بكائن يحققه وتنتهي بكائن يحققه</strong>، وأثناء التنفيذ قد يختل مؤقتًا فقط. وجود البيانات <code>private</code> هو ما يجعل هذا الضمان ممكنًا: لو كان <code>trackingCode</code> عامًا لكتب أحدهم الحالة وترك الرقم فارغًا.' },
      { t: 'callout', k: 'warn', title: 'لا تكشف الحالة بـ setter', h: 'الدالة <code>setState(State s)</code> العامة تلغي كل القواعد السابقة. إن احتجت قراءة الحالة فأضف <code>getState() const</code> فقط.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm2d-order-states', title: 'آلة حالات الطلب', cap: 'المراحل كعُقد والدوال المسموحة كأسهم؛ أي انتقال لا يوجد له سهم يُرفض.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'الحالة كـ enum class وانتقالان محروسان', code: String.raw`#include <iostream>
using namespace std;

enum class State { Created, Paid, Shipped };

const char* toText(State s) {
    switch (s) {
        case State::Created: return "Created";
        case State::Paid:    return "Paid";
        case State::Shipped: return "Shipped";
    }
    return "?";
}

class Order {
    State state = State::Created;
public:
    State getState() const { return state; }
    bool pay() {
        if (state != State::Created) return false;
        state = State::Paid;
        return true;
    }
    bool ship() {
        if (state != State::Paid) return false;
        state = State::Shipped;
        return true;
    }
};

int main() {
    Order o;
    cout << toText(o.getState()) << endl;
    cout << boolalpha;
    cout << "ship first: " << o.ship() << endl;
    cout << "pay: "        << o.pay()  << endl;
    cout << toText(o.getState()) << endl;
    cout << "pay again: "  << o.pay()  << endl;
    cout << "ship: "       << o.ship() << endl;
    cout << toText(o.getState()) << endl;
}`,
        output: 'Created\nship first: false\npay: true\nPaid\npay again: false\nship: true\nShipped',
        steps: ['الحالة الابتدائية <code>Created</code> مكتوبة داخل الـ class فكل طلب جديد يبدأ بمرحلة صحيحة.', '<code>ship()</code> قبل الدفع تُرفض لأن الشرط <code>state == Paid</code> غير متحقق، وتبقى الحالة كما هي.', 'كل دالة تتبع النمط: فحص → رفض مبكر → تغيير → <code>true</code>.', 'الدفع المكرر مرفوض لأن الحالة لم تعد <code>Created</code>.'],
        why: 'القواعد انتقلت من رأس المبرمج إلى الكود: لا يمكن الوصول إلى <code>Shipped</code> إلا عبر المرور بـ <code>Paid</code>.',
        notes: ['<code>toText</code> دالة حرة لأن تحويل enum إلى نص لا يحتاج حالة الكائن. يمكنك جعلها <code>static</code> داخل الـ class.', 'لم نضع <code>default:</code> في الـ <code>switch</code> عمدًا، ليحذّرك المترجم إن أضفت قيمة enum جديدة ونسيتها هنا.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'حالة نهائية والإلغاء المشروط', code: String.raw`#include <iostream>
using namespace std;

enum class State { Created, Paid, Shipped, Cancelled };

const char* name(State s) {
    switch (s) {
        case State::Created:   return "Created";
        case State::Paid:      return "Paid";
        case State::Shipped:   return "Shipped";
        case State::Cancelled: return "Cancelled";
    }
    return "?";
}

class Order {
    State state = State::Created;
    int rejected = 0;
    bool reject() { ++rejected; return false; }   // دالة مساعدة private
public:
    bool pay() {
        if (state != State::Created) return reject();
        state = State::Paid;
        return true;
    }
    bool ship() {
        if (state != State::Paid) return reject();
        state = State::Shipped;
        return true;
    }
    bool cancel() {
        if (state == State::Shipped || state == State::Cancelled) return reject();
        state = State::Cancelled;
        return true;
    }
    State getState() const { return state; }
    int rejectedCount() const { return rejected; }
};

int main() {
    Order a;
    a.pay();
    a.cancel();
    cout << "a: " << name(a.getState()) << endl;
    cout << boolalpha << "a.ship: " << a.ship() << endl;

    Order b;
    b.pay();
    b.ship();
    cout << "b.cancel: " << b.cancel() << endl;
    cout << "b: " << name(b.getState()) << endl;
    cout << "rejected: " << a.rejectedCount() << " " << b.rejectedCount() << endl;
}`,
        output: 'a: Cancelled\na.ship: false\nb.cancel: false\nb: Shipped\nrejected: 1 1',
        steps: ['<code>cancel()</code> مسموحة من <code>Created</code> و<code>Paid</code> فقط؛ من <code>Shipped</code> أو <code>Cancelled</code> تُرفض.', 'الطلب <code>a</code> أُلغي فصار <code>Cancelled</code>، وأي محاولة شحن بعدها تُرفض لأن الشرط <code>Paid</code> غير متحقق.', 'الدالة الخاصة <code>reject()</code> تجمع «عدّ الرفض ثم رجوع false» في سطر واحد قابل للتغيير لاحقًا (مثل التسجيل في log).', 'عدّاد الرفض حالة مستقلة عن المرحلة، وهو خاص بكل كائن.'],
        why: 'الحالات النهائية تظهر في الكود كغياب أي دالة تخرج منها؛ فلا نحتاج «قفلًا» إضافيًا.',
        notes: ['أسندنا قيمة ابتدائية لكل عضو داخل الـ class (درس إنشاء الكائنات) فلا توجد قيم عشوائية.', 'الدالة <code>reject()</code> تعدّل الحالة لذلك ليست <code>const</code>.'] },
      { t: 'code', level: 'ADVANCED', title: 'جدول انتقالات ودالة moveTo واحدة', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

enum class State { Created, Paid, Shipped, Cancelled };

const char* name(State s) {
    switch (s) {
        case State::Created:   return "Created";
        case State::Paid:      return "Paid";
        case State::Shipped:   return "Shipped";
        case State::Cancelled: return "Cancelled";
    }
    return "?";
}

// الصف = الحالة الحالية، العمود = الحالة المطلوبة (بترتيب enum)
constexpr bool kAllowed[4][4] = {
    /* Created   */ {false, true,  false, true },
    /* Paid      */ {false, false, true,  true },
    /* Shipped   */ {false, false, false, false},
    /* Cancelled */ {false, false, false, false}
};

class Order {
    State state = State::Created;
    vector<State> history{State::Created};
    int rejected = 0;
public:
    bool moveTo(State next) {
        if (!kAllowed[static_cast<int>(state)][static_cast<int>(next)]) {
            ++rejected;
            return false;
        }
        state = next;
        history.push_back(next);
        return true;
    }
    bool pay()    { return moveTo(State::Paid); }
    bool ship()   { return moveTo(State::Shipped); }
    bool cancel() { return moveTo(State::Cancelled); }

    int rejectedCount() const { return rejected; }
    string path() const {
        string s;
        for (size_t i = 0; i < history.size(); ++i) {
            if (i) s += " -> ";
            s += name(history[i]);
        }
        return s;
    }
};

int main() {
    Order o;
    o.ship();          // مرفوض
    o.pay();
    o.ship();
    o.cancel();        // مرفوض: الطلب شُحن
    cout << o.path() << endl;
    cout << "rejected: " << o.rejectedCount() << endl;
}`,
        output: 'Created -> Paid -> Shipped\nrejected: 2',
        steps: ['كل قواعد الانتقال في الجدول <code>kAllowed</code>؛ والدوال <code>pay/ship/cancel</code> مجرد أسماء مفهومة فوق <code>moveTo</code>.', '<code>static_cast&lt;int&gt;</code> ضروري لأن <code>enum class</code> لا يتحول ضمنيًا إلى فهرس.', 'الـ <code>history</code> يُحدَّث في مكان واحد فقط (داخل <code>moveTo</code>)، فلا يمكن نسيان تسجيل انتقال.', 'المحاولتان المرفوضتان لا تغيّران المسار ولا الحالة، لكنهما تزيدان العدّاد.'],
        why: 'إضافة حالة <code>Returned</code> مثلًا تعني توسيع الجدول وإضافة دالة قصيرة، دون لمس منطق الفحص.',
        notes: ['ترتيب الصفوف يعتمد على ترتيب قيم الـ enum؛ إن غيّرت الترتيب فعدّل الجدول. بدائل أكثر أمانًا: <code>std::map</code> أو مصفوفة بعناصر معنونة.', '<code>constexpr</code> على مصفوفة عامة في ملف واحد مقبول؛ في ملفات header متعددة استخدم <code>inline constexpr</code> (C++17).'] },
      { t: 'code', level: 'REAL-WORLD', title: 'السلوك المقترن بالحالة وفرض invariant', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Order {
public:
    enum class State { Created, Paid, Shipped };

private:
    State state = State::Created;
    vector<double> prices;
    string tracking;           // invariant: Shipped => !tracking.empty()

public:
    bool addItem(double price) {
        if (state != State::Created || price <= 0) return false;
        prices.push_back(price);
        return true;
    }
    double total() const {
        double t = 0;
        for (double p : prices) t += p;
        return t;
    }
    bool pay() {
        if (state != State::Created || prices.empty()) return false;
        state = State::Paid;
        return true;
    }
    bool ship(const string& code) {
        if (state != State::Paid || code.empty()) return false;
        tracking = code;
        state = State::Shipped;
        return true;
    }
    bool invariantHolds() const {
        return state != State::Shipped || !tracking.empty();
    }
    State getState() const { return state; }
};

int main() {
    Order o;
    cout << boolalpha;
    cout << "pay empty: " << o.pay() << endl;
    o.addItem(10);
    o.addItem(5.5);
    cout << "total: " << o.total() << endl;
    cout << "pay: " << o.pay() << endl;
    cout << "add after pay: " << o.addItem(3) << endl;
    cout << "ship no code: " << o.ship("") << endl;
    cout << "ship: " << o.ship("TRK-77") << endl;
    cout << "shipped: " << (o.getState() == Order::State::Shipped) << endl;
    cout << "invariant: " << o.invariantHolds() << endl;
}`,
        output: 'pay empty: false\ntotal: 15.5\npay: true\nadd after pay: false\nship no code: false\nship: true\nshipped: true\ninvariant: true',
        steps: ['نفس الدالة <code>addItem</code> تنجح في <code>Created</code> وتفشل بعد الدفع: السلوك تابع للحالة.', 'الدفع يتطلب شرطًا إضافيًا من البيانات (سلة غير فارغة) وليس مجرد المرحلة.', '<code>ship(code)</code> لا تغيّر الحالة إلى <code>Shipped</code> قبل أن تتأكد أن الرمز غير فارغ، ولا تكتب الاثنين إلا معًا؛ لذلك لا يوجد زمن يكون فيه الطلب مشحونًا بلا رقم تتبع من وجهة نظر الخارج.', '<code>invariantHolds()</code> دالة فحص مفيدة في الاختبارات؛ ولو كانت صحيحة دائمًا فهذه علامة تصميم سليم.'],
        why: 'الـ class هو الحارس الوحيد: لا يستطيع كود خارجي أن ينتج طلبًا مشحونًا بدون رقم، لأن الحقول <code>private</code> والانتقال الوحيد إلى Shipped يمر بـ <code>ship</code>.',
        notes: ['وضعنا <code>enum class State</code> داخل الـ class (nested) فيصبح اسمه <code>Order::State</code> ويرتبط بالنوع الذي يخدمه.', 'الطباعة <code>15.5</code> مضمونة لأن 15.5 تُمثَّل بدقة في <code>double</code>.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'طرق تمثيل مراحل الكائن', head: ['الطريقة', 'القراءة', 'تركيبات مستحيلة؟', 'تحقق المترجم'], rows: [
        ['<code>int state</code> برقم سحري', 'سيئة', 'ممكنة (قيمة 99)', 'لا شيء'],
        ['عدة <code>bool</code>', 'متوسطة', 'ممكنة (Paid و Cancelled معًا)', 'لا شيء'],
        ['<code>enum</code> عادي', 'جيدة', 'غير ممكنة لكن يتحول إلى int', 'ضعيف'],
        ['<code>enum class</code>', 'ممتازة', 'غير ممكنة', 'قوي: لا تحويل ضمني ولا تعارض أسماء']
      ]},
      { t: 'table', cap: 'الحالة العامة مقابل الحالة المحمية', head: ['', 'setState عام', 'دوال انتقال محروسة'], rows: [
        ['من يقرر الانتقال؟', 'أي كود خارجي', 'الـ class نفسه'],
        ['انتقال بلا معنى', 'ممكن', 'يُرفض'],
        ['تغيير القواعد لاحقًا', 'يمس كل مكان استُخدم فيه', 'مكان واحد'],
        ['الـ invariants', 'لا ضمان', 'مضمونة']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'cart', t: 'متجر إلكتروني', h: 'الطلب: Created ثم Paid ثم Shipped ثم Delivered، مع Cancelled من بعض المراحل. كل مرحلة تفتح أفعالًا وتغلق أخرى.' },
        { ic: 'bank', t: 'بطاقة مصرفية', h: 'Active ثم Blocked ثم Closed. الحالة Closed نهائية، والدفع ممنوع في Blocked.' },
        { ic: 'cpu', t: 'اتصال شبكي', h: 'Disconnected ثم Connecting ثم Connected. محاولة الإرسال في غير Connected يجب أن تُرفض.' },
        { ic: 'building', t: 'مستند بسير موافقة', h: 'Draft ثم InReview ثم Approved. التعديل مسموح في Draft فقط.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Order {
public:
    State state = State::Created;     // ✗ حالة عامة
};
int main() {
    Order o;
    o.state = State::Shipped;         // ✗ قفز من Created إلى Shipped
}`, why: 'الحالة العامة تسمح لأي كود بتجاوز القواعد كلها، ولا يملك الـ class وسيلة لمعرفة ذلك أو منعه.', right: String.raw`class Order {
    State state = State::Created;
public:
    State getState() const { return state; }
    bool pay() {
        if (state != State::Created) return false;
        state = State::Paid;
        return true;
    }
};`, avoid: 'اجعل الحالة private وأعطِ الخارج دوالًا تعبّر عن أفعال (pay) لا عن تعديل حقل.' },
      { t: 'fix', wrong: String.raw`bool pay() {
    state = State::Paid;              // ✗ غيّر أولًا
    if (state != State::Created)      // الفحص صار بلا معنى
        return false;
    return true;
}`, why: 'تغيير الحالة قبل الفحص يجعل الشرط يرى الحالة الجديدة دائمًا، فلا يُرفض شيء، والكائن يبقى في حالة خاطئة.', right: String.raw`bool pay() {
    if (state != State::Created)      // ✓ افحص أولًا
        return false;
    state = State::Paid;
    return true;
}`, avoid: 'الترتيب ثابت: افحص، ارفض مبكرًا، ثم عدّل.' },
      { t: 'fix', wrong: String.raw`class Order {
public:
    bool isPaid = false;
    bool isShipped = false;
    bool isCancelled = false;         // ✗ 8 تركيبات، معظمها بلا معنى
};`, why: 'ثلاث قيم bool تعطي ثماني تركيبات والمعنى الصحيح منها أربعة فقط؛ تصبح كل دالة مسؤولة عن تفادي التركيبات الباقية.', right: String.raw`enum class State { Created, Paid, Shipped, Cancelled };
class Order {
    State state = State::Created;     // ✓ قيمة واحدة في اللحظة
};`, avoid: 'عندما تتنافى الحالات فيما بينها استخدم enum واحدًا بدل عدة bool.' },
      { t: 'fix', wrong: String.raw`enum class State { Created, Paid };
int main() {
    State s = State::Paid;
    if (s == 1) { /* ... */ }         // ✗ ERROR: لا مقارنة مع int
}`, why: '<code>enum class</code> لا يتحول ضمنيًا إلى <code>int</code>، وهذا مقصود لمنع أخطاء الأرقام السحرية.', right: String.raw`if (s == State::Paid) { /* ✓ */ }
// وعند الحاجة الفعلية لرقم:
int code = static_cast<int>(s);`, avoid: 'قارن مع قيم الـ enum بالاسم، واستخدم <code>static_cast</code> فقط حين تحتاج رقمًا فعلًا.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'استخدم <code>enum class</code> لتمثيل المراحل المتنافية بدل مجموعة <code>bool</code>.',
        'اجعل الحالة <code>private</code> ولا تكتب لها <code>setter</code>؛ اكشف أفعالًا بأسماء من لغة المجال.',
        'نمط كل دالة انتقال: افحص، ارفض مبكرًا، ثم عدّل الحالة.',
        'أرجع نتيجة تدل على النجاح أو الفشل ولا تُسكِت الرفض.',
        'اجمع قواعد الانتقال في مكان واحد (دالة أو جدول) عندما تكثر الحالات.',
        'اكتب الـ invariants بصيغة جملة واضحة، واجعل دالة اختبار (<code>invariantHolds</code>) تفحصها في الاختبارات.',
        'ضع قيمة ابتدائية صريحة للحالة داخل الـ class.',
        'لا تستخدم <code>default:</code> في <code>switch</code> على enum إلا عند الضرورة، لتحصل على تحذير عند إضافة حالة.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'الحالة تحدد ما يستطيع الكائن فعله؛ والدوال تقرأ الحالة وتغيّرها.',
        '<code>enum class</code> يمثل المراحل المتنافية بوضوح ويمنع التركيبات المستحيلة.',
        'الانتقال المحروس: افحص ثم ارفض ثم عدّل، مع حالة <code>private</code>.',
        'جدول الانتقالات + <code>moveTo</code> يجمع القواعد في مكان واحد.',
        'الـ invariant شرط يضمنه الـ class دائمًا، وهو سبب حماية البيانات.',
        'السلوك المختلف جذريًا بحسب الحالة قد يستحق State pattern لاحقًا.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>class Door</code> بحالات <code>Closed</code> و<code>Open</code> و<code>Locked</code> (enum class). الدوال: <code>open()</code> مسموحة من Closed فقط، <code>close()</code> من Open فقط، <code>lock()</code> من Closed فقط، <code>unlock()</code> من Locked وتنقل إلى Closed. كلها ترجع bool. اختبرها في <code>main</code>.',
      hint: 'اتبع نفس نمط <code>pay()</code>: فحص الحالة الحالية، <code>return false</code>، ثم التغيير.',
      solution: { h: 'كل دالة تتحقق من شرط واحد، والحالة private مع getter.', code: String.raw`#include <iostream>
using namespace std;

enum class DoorState { Closed, Open, Locked };

class Door {
    DoorState state = DoorState::Closed;
public:
    bool open()   { if (state != DoorState::Closed) return false; state = DoorState::Open;   return true; }
    bool close()  { if (state != DoorState::Open)   return false; state = DoorState::Closed; return true; }
    bool lock()   { if (state != DoorState::Closed) return false; state = DoorState::Locked; return true; }
    bool unlock() { if (state != DoorState::Locked) return false; state = DoorState::Closed; return true; }
    DoorState getState() const { return state; }
};

int main() {
    Door d;
    cout << boolalpha;
    cout << d.lock() << " " << d.open() << " " << d.lock() << endl;   // true false false
    cout << d.unlock() << " " << d.open() << endl;
}` } },
    { type: 'analysis', level: 'متوسط', q: 'ما المشكلة التصميمية في هذا الـ class؟ وأعد تصميمه.',
      code: String.raw`class Download {
public:
    bool started = false;
    bool finished = false;
    bool failed = false;
    void finish() { finished = true; }
    void fail()   { failed = true; }
};`,
      hint: 'اكتب جميع تركيبات القيم الثلاث وحدد المستحيل منها. ثم من يمنع استدعاء <code>finish()</code> و<code>fail()</code> معًا؟',
      solution: { h: 'ثلاث قيم bool عامة تسمح بحالات مستحيلة (finished و failed معًا، أو finished بدون started) ولا شيء يمنع تعديلها مباشرة. الحل: enum class للمراحل المتنافية، وحالة private، وانتقالات محروسة:', code: String.raw`enum class DState { Idle, Running, Finished, Failed };

class Download {
    DState state = DState::Idle;
public:
    bool start()  { if (state != DState::Idle)    return false; state = DState::Running;  return true; }
    bool finish() { if (state != DState::Running) return false; state = DState::Finished; return true; }
    bool fail()   { if (state != DState::Running) return false; state = DState::Failed;   return true; }
    DState getState() const { return state; }
};` } },
    { type: 'thinking', level: 'متقدم', q: 'أضف إلى آلة حالات الطلب حالة <code>Delivered</code> بعد <code>Shipped</code>، وسياسة «الإرجاع» <code>Returned</code> مسموحة من Delivered فقط. ما التعديلات اللازمة في تصميم الجدول (ADVANCED)؟ وما الـ invariant الجديد الذي قد تضيفه؟',
      hint: 'عدد الصفوف والأعمدة سيتغير، وهل Shipped ما زالت حالة نهائية؟',
      solution: { h: 'يصبح الجدول 6×6: نضيف Delivered وReturned في enum ثم صفًا وعمودًا لكل منهما. Shipped تصير غير نهائية (تنتقل إلى Delivered)، وDelivered تنتقل إلى Returned فقط، وReturned نهائية. نضيف دالتين <code>deliver()</code> و<code>giveBack()</code> فوق <code>moveTo</code>. ومن الـ invariants الممكنة: «Delivered أو Returned تعني وجود رقم تتبع غير فارغ». المنطق الأساسي لـ <code>moveTo</code> لا يتغير، وهذه فائدة تركيز القواعد في جدول.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'لماذا يُفضَّل <code>enum class State</code> على ثلاث متغيرات <code>bool</code> لتمثيل مراحل الطلب المتنافية؟', options: ['لأن bool أبطأ', 'لأن enum واحد يمنع تركيبات الحالات المستحيلة بحكم أنه يحمل قيمة واحدة في اللحظة', 'لأن enum يحفظ الحالة على القرص', 'لأن bool لا يعمل داخل الـ class'], answer: 1,
      explain: 'مع bool متعددة يمكن أن تكون Paid وCancelled صحيحتين معًا؛ أما enum فلا يحمل إلا مرحلة واحدة.',
      wrong: { 0: 'الفرق في الأداء غير مهم هنا.', 2: 'لا علاقة له بالتخزين.', 3: 'bool يعمل كعضو، لكن التصميم ضعيف.' } },
    { type: 'mcq', q: 'ما الترتيب الصحيح داخل دالة انتقال محروسة؟', options: ['عدّل الحالة ثم افحص', 'افحص الشرط، ارفض مبكرًا إن لم يتحقق، ثم عدّل الحالة', 'عدّل الحالة وارجع true دائمًا', 'افحص بعد الرجوع من الدالة'], answer: 1,
      explain: 'يجب أن يسبق الفحص أي تعديل، وإلا يبقى الكائن في حالة خاطئة.',
      wrong: { 0: 'الفحص بعد التعديل يرى الحالة الجديدة فلا يمنع شيئًا.', 2: 'هذا يلغي الحماية كلها.', 3: 'ما بعد return لا يُنفَّذ.' } },
    { type: 'tf', q: 'وجود دالة public باسم <code>setState(State s)</code> لا يؤثر على قدرة الـ class على حماية قواعد الانتقال.', answer: false,
      explain: 'setState تسمح لأي كود بالقفز إلى أي حالة، فتفقد الانتقالات المحروسة أثرها وكذلك الـ invariants.' },
    { type: 'tf', q: 'يمكن مقارنة متغير من نوع <code>enum class State</code> مباشرة مع الرقم <code>1</code> بالمعامل <code>==</code>.', answer: false,
      explain: 'enum class لا يتحول ضمنيًا إلى int، والمقارنة مع رقم خطأ ترجمة؛ استخدم اسم القيمة أو static_cast.' },
    { type: 'predict', q: 'ما ناتج البرنامج التالي؟', code: String.raw`enum class S { New, Paid, Done };
class O {
    S s = S::New;
public:
    bool pay()  { if (s != S::New)  return false; s = S::Paid; return true; }
    bool done() { if (s != S::Paid) return false; s = S::Done; return true; }
};
int main() {
    O o;
    cout << o.done() << o.pay() << o.pay() << o.done();
}`, options: ['0101', '1111', '0110', '0100'], answer: 0,
      explain: 'done() قبل الدفع تفشل (0)، pay() تنجح (1)، pay() الثانية تفشل (0)، ثم done() تنجح (1). طباعة bool بدون boolalpha تعطي 0 أو 1.',
      wrong: { 1: 'ليست كل المحاولات صحيحة؛ بعضها يخالف الشرط.', 2: 'الدفع الثاني يفشل، لكن done() الأخيرة تنجح.', 3: 'done() الأخيرة تنجح بعد أن صارت الحالة Paid.' } },
    { type: 'error', q: 'ما الخطأ في هذا الكود؟', code: String.raw`enum class State { Created, Paid };
int main() {
    State s = State::Paid;
    if (s == 1) cout << "paid";
}`, options: ['لا يمكن تعريف enum class خارج الـ class', 'المقارنة بين enum class و int غير مسموحة (لا تحويل ضمني)', 'يجب أن يبدأ enum من 1', 'cout لا تطبع نصوصًا'], answer: 1,
      explain: 'عدم التحويل الضمني من enum class إلى int هو سبب استخدامه؛ الصحيح <code>s == State::Paid</code>.',
      wrong: { 0: 'يجوز تعريفه في النطاق العام.', 2: 'القيم تبدأ من 0 افتراضيًا ولا يهم.', 3: 'cout تطبع النصوص.' } },
    { type: 'complete', q: 'أكمل الدالة لتُرفض إن لم تكن الحالة Created:', code: String.raw`bool pay() {
    if (state != State::Created) ____ false;
    state = State::Paid;
    return true;
}`, accepted: ['return'], explain: 'نكتب <code>return false;</code> لإنهاء الدالة مبكرًا دون تعديل الحالة.' },
    { type: 'analysis', q: 'في الكود التالي، ما الـ invariant الذي لا يستطيع الـ class ضمانه؟', code: String.raw`class Order {
public:
    State state = State::Created;
    string tracking;
    bool ship(const string& c) {
        if (state != State::Paid) return false;
        tracking = c;
        state = State::Shipped;
        return true;
    }
};`, options: ['أن لا يُشحن طلب غير مدفوع عبر ship()', 'أن الطلب المشحون له tracking غير فارغ، لأن الأعضاء public وأي كود يستطيع تغييرها مباشرة', 'أن ship ترجع bool', 'أن الحالة الابتدائية Created'], answer: 1,
      explain: 'ship نفسها سليمة، لكن مع أعضاء public يستطيع أي كود كتابة <code>o.state = Shipped</code> وترك tracking فارغًا. الحماية تتطلب private.',
      wrong: { 0: 'ship تفرض هذا الشرط فعلًا عند استدعائها.', 2: 'نوع الإرجاع لا علاقة له بالضمان.', 3: 'الحالة الابتدائية مضبوطة.' } },
    { type: 'thinking', q: 'عند إضافة الحالة <code>Delivered</code> إلى enum، أي أسلوب يساعدك على اكتشاف كل <code>switch</code> نسي معالجتها؟', options: ['وضع <code>default:</code> في كل switch', 'ترك switch على enum بدون default وتفعيل تحذيرات المترجم (-Wall)', 'استخدام int بدل enum', 'نسخ الكود إلى ملف آخر'], answer: 1,
      explain: 'بدون default يحذّر GCC/Clang من القيم غير المعالجة (-Wswitch ضمن -Wall)، فتظهر لك المواضع المطلوب تحديثها.',
      wrong: { 0: 'default يُسكت التحذير فتفوتك المواضع.', 2: 'الأرقام تفقد كل فحوص المترجم.', 3: 'لا يحل المشكلة.' } }
  ]
};
