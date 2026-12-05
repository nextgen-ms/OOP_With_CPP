/* Module 04 — Lesson 01: Introduction to Encapsulation */
window.LESSONS['m4-l1'] = {
  ar: 'مقدمة في التغليف (Introduction to Encapsulation)',
  meta: { min: 40, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'في الوحدة السابقة تعلمنا كيف يولد الكائن في حالة صالحة وكيف يموت بأمان. لكن ولادة سليمة لا تكفي: ماذا لو عدّل أحدهم الكائن بعد أن ولد فجعله حالة غير منطقية؟ حساب بنكي برصيد <code>-100</code>، أو منتج كميته <code>-7</code>، أو منظم حرارة مضبوط على 500 درجة. من يمنع هذا؟' },
      { t: 'p', h: 'التغليف (<span class="en">Encapsulation</span>) هو الإجابة: نجمع <strong>البيانات</strong> مع <strong>الدوال التي تعمل عليها</strong> في كبسولة واحدة، ثم نمنع الخارج من لمس البيانات مباشرة، فلا يصل إليها أحد إلا من خلال دوال نكتبها نحن وتتحقق من القواعد. هذا الدرس يشرح الفكرة من الصفر، ويبني الأساس لباقي الوحدة.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'تعريف التغليف بأنه ربط البيانات بالدوال التي تعمل عليها مع منع الوصول المباشر لتفاصيل الحالة.',
        'رؤية المشكلة بعينها: <code>struct</code> مكشوف يسمح بحالات مستحيلة دون أن يعترض أحد.',
        'تحويل الصنف المكشوف إلى صنف مغلَّف يفرض قواعده في مكان واحد.',
        'فهم أن لكل كائن <strong>حالة</strong> (<span class="en">state</span>) و<strong>واجهة</strong> (<span class="en">interface</span>) تمر منها كل التغييرات.',
        'معرفة فوائد التغليف: حماية الحالة، قاعدة واحدة بدل عشر نسخ، وحرية تغيير التنفيذ الداخلي.',
        'كتابة صنف يحتفظ بشرط ثابت بسيط (<span class="en">invariant</span>) مثل «الرصيد لا يكون سالبًا».'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'تعريف التغليف' },
      { t: 'def', term: 'Encapsulation', h: 'تجميع بيانات الكائن والدوال التي تعمل عليها داخل وحدة واحدة (الصنف)، مع <strong>إخفاء الحالة الداخلية</strong> عن الخارج بحيث لا تُقرأ ولا تُعدَّل إلا عبر دوال عامة معرَّفة في الصنف.' },
      { t: 'p', h: 'للتغليف وجهان، ويخلط الناس بينهما: <strong>التجميع</strong> (الصنف يضم البيانات والدوال معًا)، و<strong>الحماية</strong> (الحالة <code>private</code> والواجهة <code>public</code>). كلاهما يخدم هدفًا واحدًا: ألا يوجد أي مسار لتغيير الحالة يتجاوز قواعد الصنف.' },
      { t: 'h3', h: 'الحالة والواجهة' },
      { t: 'ul', items: [
        '<strong>الحالة (state):</strong> القيم المخزنة في الأعضاء (<code>balance_</code> و<code>frozen_</code>).',
        '<strong>الواجهة (interface):</strong> الدوال العامة التي يستعملها الآخرون (<code>deposit</code> و<code>withdraw</code> و<code>balance</code>).',
        '<strong>التنفيذ (implementation):</strong> كيف نخزن الحالة وكيف تعمل الدوال؛ وهو ما نخفيه.'
      ]},
      { t: 'callout', k: 'key', title: 'الفكرة الأساسية', h: 'الصنف المغلَّف يحمي <strong>نفسه</strong>. لا يعتمد على أن يكون كل من يستعمله حذرًا، بل يجعل الخطأ غير ممكن من الأصل أو يرفضه بوضوح.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'المشكلة: بيانات مكشوفة' },
      { t: 'p', h: 'خذ هذا الحساب البنكي المبني بـ <code>struct</code> وكل أعضائه عامة. الكود يعمل، ولا يشكو منه المترجم، لكن انظر ماذا يفعل المستعمل:' },
      { t: 'code', level: 'BASIC', title: 'struct مكشوف بلا حماية', code: String.raw`#include <iostream>
using namespace std;

struct Account {
    double balance;
    bool frozen;
};

void report(const Account& a) {
    cout << "balance = " << a.balance << ", frozen = " << boolalpha << a.frozen << endl;
}

int main() {
    Account acc{100.0, false};
    acc.balance -= 250.0;      // nobody stops this
    acc.frozen = true;
    acc.balance += 50.0;       // frozen account still changed
    report(acc);
}`,
        output: 'balance = -100, frozen = true',
        steps: ['<code>Account</code> مجرد حاويات لقيمتين، وكل عضو عام.', 'السطر الأول يجعل الرصيد <code>-100</code> دون اعتراض.', 'تجميد الحساب لا يمنع تعديله بعد ذلك؛ فالتجميد مجرد علَم لا يقرؤه أحد.', 'الدالة <code>report</code> تطبع الحالة المستحيلة كأنها طبيعية.'],
        why: 'لا مكان في هذا الكود يحرس القاعدة، فالمسؤولية موزعة على كل من يلمس الحقول.',
        notes: ['<code>boolalpha</code> يطبع <code>true</code>/<code>false</code> بدل 1/0.', 'قد يكون هذا النمط مناسبًا لبيانات بلا قواعد، لا لحساب مالي.'] },
      { t: 'callout', k: 'warn', title: 'المترجم لا يعرف قواعد عملك', h: 'رصيد سالب وتعديل على حساب مجمَّد لم يعترض عليهما أحد. القاعدة «لا سحب أكثر من الرصيد» موجودة في رأس الكاتب فقط، وليست في الكود. وكل جزء في البرنامج يلمس <code>balance</code> يحتاج أن يتذكرها.' },
      { t: 'h3', h: 'الحل: صنف يحرس حالته' },
      { t: 'p', h: 'نضع الحالة في <code>private</code>، ونكتب دوالًا عامة تتحقق من الشروط قبل أن تغيّر شيئًا. والآن أي كود، في أي مكان، يمر عبر القاعدة نفسها لأن القاعدة مكتوبة مرة واحدة داخل الصنف:' },
      { t: 'code', level: 'INTERMEDIATE', title: 'الحساب المغلَّف', code: String.raw`#include <iostream>
using namespace std;

class Account {
    double balance_;
    bool frozen_ = false;
public:
    explicit Account(double opening) : balance_(opening < 0 ? 0 : opening) {}

    bool deposit(double amount) {
        if (frozen_ || amount <= 0) return false;
        balance_ += amount;
        return true;
    }
    bool withdraw(double amount) {
        if (frozen_ || amount <= 0 || amount > balance_) return false;
        balance_ -= amount;
        return true;
    }
    void freeze() { frozen_ = true; }
    double balance() const { return balance_; }
};

int main() {
    Account acc(100.0);
    cout << boolalpha;
    cout << acc.withdraw(250.0) << " " << acc.balance() << endl;
    cout << acc.deposit(50.0)   << " " << acc.balance() << endl;
    acc.freeze();
    cout << acc.deposit(10.0)   << " " << acc.balance() << endl;
}`,
        output: 'false 100\ntrue 150\nfalse 150',
        steps: ['السحب بـ 250 من رصيد 100 يُرفض فتُطبع <code>false 100</code>.', 'الإيداع 50 ينجح فيصير الرصيد 150.', 'بعد <code>freeze()</code> يُرفض الإيداع والرصيد يبقى 150.'],
        why: 'كل مسار لتغيير الرصيد يمر عبر دالة تفحص القواعد، فلا يوجد مسار مختصر.',
        notes: ['الـ constructor <code>explicit</code> لمنع التحويل الضمني من رقم إلى حساب (درس الوحدة السابقة).', 'قيمة الإرجاع <code>bool</code> تتيح للمستدعي معرفة هل نجحت العملية.'] },
      { t: 'ol', items: [
        'الأعضاء <code>balance_</code> و<code>frozen_</code> خاصة، فسطر مثل <code>acc.balance_ = -5;</code> يتوقف عند الترجمة.',
        'الـ constructor يضمن ألا يبدأ الحساب برصيد سالب.',
        '<code>withdraw</code> ترفض السحب إن زاد على الرصيد أو كان الحساب مجمدًا، وتخبر المستدعي بالنتيجة عبر <code>bool</code>.',
        'الدالة <code>balance()</code> تسمح بالقراءة فقط: لا طريق لتعديل الرصيد منها.'
      ]},
      { t: 'h3', h: 'قاعدة واحدة في مكان واحد' },
      { t: 'p', h: 'لو كانت قاعدة «السعر لا يقل عن صفر» مكتوبة في عشرة مواضع من البرنامج، فالموضع الحادي عشر سينساها. أما حين تعيش القاعدة داخل الصنف، فتكتبها مرة وتُطبَّق دائمًا. وعند تغيير القاعدة تعدّل مكانًا واحدًا.' },
      { t: 'callout', k: 'tip', title: 'اختبار بسيط', h: 'اسأل نفسك: هل أستطيع أن أضع الكائن في حالة مستحيلة بكتابة سطر خارج الصنف؟ إن كان الجواب نعم فالصنف غير مغلَّف بما يكفي.' },
      { t: 'h3', h: 'التغليف لا يعني getter وsetter لكل شيء' },
      { t: 'p', h: 'خطأ شائع: جعل كل عضو <code>private</code> ثم إضافة <code>getX()</code> و<code>setX()</code> لكل عضو. هذا ليس تغليفًا حقيقيًا، بل <code>struct</code> مكشوف بخطوات إضافية، لأن الـ setter الذي يقبل أي قيمة لا يحمي شيئًا. التغليف الحقيقي هو أن تصمم <strong>عمليات ذات معنى</strong> (<code>deposit</code> و<code>withdraw</code>) لا أن تكشف الحقول. وسنفصل الـ getters والـ setters في درس خاص.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm4a-capsule', title: 'struct مكشوف مقابل صنف مغلَّف', cap: 'في اليسار يلمس كل مستدعٍ البيانات مباشرة فلا قاعدة تحرسها. وفي اليمين تدخل كل التغييرات من بوابة الدوال العامة، حيث تُفحص القواعد.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'p', h: 'أمثلة تتدرج من الفكرة المجردة إلى صنف يشبه ما تكتبه في مشروع حقيقي. جميع البرامج تعمل كما هي والنواتج تحت كل مثال.' },
      { t: 'code', level: 'INTERMEDIATE', title: 'منظم حرارة: قاعدة المدى في مكان واحد', code: String.raw`#include <iostream>
using namespace std;

class Thermostat {
    int target_ = 20;          // allowed range: 10..30
    int changes_ = 0;
public:
    void setTarget(int t) {
        if (t < 10) t = 10;
        if (t > 30) t = 30;
        if (t != target_) { target_ = t; ++changes_; }
    }
    int target() const { return target_; }
    int changes() const { return changes_; }
};

int main() {
    Thermostat th;
    th.setTarget(25);
    th.setTarget(99);
    th.setTarget(30);
    th.setTarget(-5);
    cout << th.target() << " " << th.changes() << endl;
}`,
        output: '10 3',
        steps: ['<code>setTarget(25)</code> يغيّر القيمة من 20 إلى 25 (تغيير أول).', '<code>setTarget(99)</code> تُقصّ إلى 30 ثم تُقبل (تغيير ثانٍ).', '<code>setTarget(30)</code> لا يغيّر شيئًا فلا يزيد العدّاد.', '<code>setTarget(-5)</code> تُقصّ إلى 10 (تغيير ثالث).'],
        why: 'قاعدة المدى 10..30 مكتوبة في دالة واحدة. لو أردت مدى آخر عدّلتها مرة واحدة.',
        notes: ['العدّاد <code>changes_</code> حالة داخلية لا يعدّلها غير الصنف.'] },
      { t: 'code', level: 'ADVANCED', title: 'الحالة المترابطة تتغير معًا', code: String.raw`#include <iostream>
using namespace std;

class Stack {
    int items_[3];
    int count_ = 0;
public:
    bool push(int v) {
        if (count_ == 3) return false;
        items_[count_++] = v;
        return true;
    }
    bool pop(int& out) {
        if (count_ == 0) return false;
        out = items_[--count_];
        return true;
    }
    int size() const { return count_; }
};

int main() {
    Stack s;
    for (int i = 1; i <= 4; ++i) cout << s.push(i * 10) << ' ';
    cout << "| " << s.size() << endl;
    int v = 0;
    s.pop(v);
    cout << v << ' ' << s.size() << endl;
}`,
        output: '1 1 1 0 | 3\n30 2',
        steps: ['أول ثلاث عمليات <code>push</code> تنجح (1 1 1) والرابعة تُرفض (0) لأن المصفوفة ممتلئة، ثم يُطبع الحجم 3.', '<code>pop</code> تُخرج آخر عنصر مضاف وهو 30 وتنقص الحجم إلى 2.'],
        why: 'العضوان <code>items_</code> و<code>count_</code> مترابطان، فيتغيران في دالة واحدة. لو كان <code>count_</code> عامًا لأفسد أحدهم العلاقة بينهما.',
        notes: ['<code>pop(int&amp;)</code> تُرجع النجاح وتعطي القيمة عبر مرجع.', 'حذف عنصر لا يمسح القيمة من المصفوفة، لكنه يخرجها من الحالة المنطقية للصنف.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'عنصر مخزون يحرس كميته', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class StockItem {
    string name_;
    int qty_;
    int minQty_;
public:
    StockItem(string name, int qty, int minQty)
        : name_(std::move(name)), qty_(qty < 0 ? 0 : qty), minQty_(minQty) {}

    void add(int n) { if (n > 0) qty_ += n; }
    bool remove(int n) {
        if (n <= 0 || n > qty_) return false;
        qty_ -= n;
        return true;
    }
    bool needsReorder() const { return qty_ < minQty_; }
    void print() const {
        cout << name_ << ": " << qty_ << (needsReorder() ? "  [reorder]" : "") << endl;
    }
};

int main() {
    StockItem pen("Pen", 12, 10);
    pen.print();
    pen.remove(5);
    pen.print();
    cout << boolalpha << pen.remove(100) << endl;
    pen.add(20);
    pen.print();
}`,
        output: 'Pen: 12\nPen: 7  [reorder]\nfalse\nPen: 27',
        steps: ['العنصر يبدأ بكمية 12 وحد أدنى 10 فلا يحتاج إعادة طلب.', '<code>remove(5)</code> تنقص الكمية إلى 7، فتصير أقل من الحد وتظهر <code>[reorder]</code>.', '<code>remove(100)</code> مرفوضة (أكبر من المتاح) وتُرجع <code>false</code>.', '<code>add(20)</code> ترفع الكمية إلى 27 فيختفي التنبيه.'],
        why: 'قاعدة «لا كمية سالبة» وقاعدة «متى نعيد الطلب» داخل الصنف، فلا يحتاج مستدعٍ أن يعرفهما.',
        notes: ['الدالة <code>needsReorder()</code> مشتقة من الحالة، ولا يوجد حقل مخزَّن يمكن أن يخرج عن الاتفاق.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'struct مكشوف مقابل صنف مغلَّف', head: ['الجانب', 'struct مكشوف', 'صنف مغلَّف'], rows: [
        ['الوصول للحالة', 'مباشر من أي مكان', 'عبر دوال عامة فقط'],
        ['مكان القواعد', 'مبعثرة في كل موضع استعمال', 'مرة واحدة داخل الصنف'],
        ['الحالات المستحيلة', 'ممكنة (رصيد سالب)', 'ممنوعة أو مرفوضة'],
        ['تغيير التنفيذ', 'يكسر كل من يلمس الحقول', 'آمن ما دامت الواجهة ثابتة'],
        ['الاختبار', 'يلزم فحص كل مواضع الاستعمال', 'يكفي اختبار الصنف'],
        ['الاستعمال المناسب', 'تجميع بسيط لقيم بلا قواعد', 'كل شيء له شروط ثابتة']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'bank', t: 'حساب بنكي', h: 'الرصيد لا ينزل تحت الصفر، والحساب المجمد لا يقبل عمليات. كل العمليات تمر من <code>deposit</code> و<code>withdraw</code>.' },
        { ic: 'cart', t: 'سلة تسوق', h: 'مجموع السلة يُحسب من العناصر، فلا يعدّله أحد يدويًا ويختلف عن مجموع أسعارها.' },
        { ic: 'cpu', t: 'جهاز', h: 'درجة حرارة الهدف تُقصّ ضمن مدى آمن بدل أن يضبطها كل مستدعٍ بقيمة قد تتلف الجهاز.' },
        { ic: 'school', t: 'درجات طالب', h: 'الدرجة بين 0 و100 فقط، وحساب المعدل يعتمد على ذلك دائمًا.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Account {
public:
    double balance;      // ✗ عام
    void deposit(double a) { balance += a; }
};

Account acc;
acc.balance = -500;      // يتجاوز كل القواعد`, why: 'وجود دوال تتحقق لا يفيد إن بقيت البيانات عامة، فيكفي أن يتجاوزها مستدعٍ واحد. الدوال هنا ديكور بلا حماية.', right: String.raw`class Account {
    double balance_ = 0;     // ✓ خاص
public:
    void deposit(double a) { if (a > 0) balance_ += a; }
    double balance() const { return balance_; }
};`, avoid: 'اجعل الأعضاء التي لها شروط <code>private</code> ولا تترك لها مسارًا مباشرًا.' },
      { t: 'fix', wrong: String.raw`class Box {
    int w_ = 1;
public:
    int  getW() const { return w_; }
    void setW(int w)  { w_ = w; }     // ✗ يقبل أي شيء
};`, why: 'الأعضاء خاصة شكلًا، لكن الـ setter يقبل أي قيمة فلا يحمي شيئًا، وهو يوازي عضوًا عامًا تمامًا.', right: String.raw`class Box {
    int w_ = 1;
public:
    int  width() const { return w_; }
    void setWidth(int w) { if (w > 0) w_ = w; }   // ✓ يفرض القاعدة
};`, avoid: 'لا تكتب setter ما لم يفرض قاعدة. وإن لم توجد قاعدة فاسأل إن كان العضو يحتاج أصلًا لأن يتغير من الخارج.' },
      { t: 'fix', wrong: String.raw`class Stack {
public:
    int items[10];
    int count;           // ✗ المستدعي يعدّلها وحده
};`, why: 'الحقلان مترابطان: <code>count</code> يصف عدد العناصر المستعملة من <code>items</code>. لو غيّر أحد <code>count</code> وحده انكسرت العلاقة بينهما.', right: String.raw`class Stack {
    int items_[10];
    int count_ = 0;
public:
    bool push(int v) { if (count_ == 10) return false; items_[count_++] = v; return true; }
    int size() const { return count_; }
};`, avoid: 'الأعضاء التي ترتبط ببعضها بشرط تُغلَّف معًا بحيث تتغير في دالة واحدة.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'ابدأ بجعل كل أعضاء البيانات <code>private</code>، واكشف فقط ما تحتاجه الواجهة فعلًا.',
        'صمم الواجهة بعمليات ذات معنى (<code>deposit</code>، <code>reserve</code>، <code>cancel</code>) لا بحقول مكشوفة.',
        'اكتب القواعد (الـ invariants) في تعليق أعلى الصنف، ثم تأكد أن كل دالة تحافظ عليها.',
        'اجعل الـ constructor يرفض الحالة الأولية الخاطئة أو يصححها.',
        'أعد <code>bool</code> أو رمز حالة من العمليات التي قد تُرفض، فلا يعرف المستدعي النجاح بالتخمين.',
        'اجعل دوال القراءة <code>const</code>، فهي لا تغيّر الحالة وتصلح للاستعمال مع الكائنات الثابتة.',
        'استعمل <code>struct</code> للتجميع البسيط بلا قواعد (نقطة، لون) وليس للأشياء التي لها شروط.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'التغليف يجمع البيانات والدوال في الصنف ويخفي الحالة خلف واجهة عامة.',
        'الـ <code>struct</code> المكشوف يسمح بحالات مستحيلة لأن القواعد لا تسكن الصنف.',
        'الصنف المغلَّف يفرض القواعد في مكان واحد، فيطبقها كل مستدعٍ تلقائيًا.',
        'الحالة تُخفى (<code>private</code>) والواجهة تُعلن (<code>public</code>)، والتنفيذ يمكن تغييره دون كسر المستعملين.',
        'getter وsetter لكل حقل ليسا تغليفًا حقيقيًا ما لم يفرضا قاعدة.',
        'الاختبار العملي: هل يمكنني من خارج الصنف أن أصنع حالة مستحيلة؟ إن نعم فالتغليف ناقص.'
      ]}
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'عرفنا الآن لماذا نغلّف. في الدرس القادم، <span class="en">Data Hiding</span>، نفصل بين فكرة التغليف وفكرة <strong>إخفاء البيانات</strong>، ونرى كيف يتيح إخفاء طريقة التخزين تغييرها لاحقًا دون أن يلاحظ أحد، وكيف يمكن لدالة بريئة أن تسرّب الحالة الداخلية رغم أنها <code>private</code>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب الصنف <code>Light</code> بعضو خاص <code>level_</code> بين 0 و100، ودالة <code>set(int)</code> تقصّ القيمة إلى هذا المدى، ودالة <code>level() const</code>. استدعِ <code>set(150)</code> ثم <code>set(-4)</code> ثم <code>set(60)</code> واطبع القيمة بعد كل استدعاء.',
      hint: 'استعمل الشرط الثلاثي: <code>v &lt; 0 ? 0 : (v &gt; 100 ? 100 : v)</code>.',
      solution: { h: 'الناتج: <code>100 0 60</code>. القيمة تُقصّ داخل الصنف فلا يستطيع المستدعي تجاوز المدى.', code: String.raw`#include <iostream>
using namespace std;

class Light {
    int level_ = 0;   // 0..100
public:
    void set(int v) { level_ = v < 0 ? 0 : (v > 100 ? 100 : v); }
    int level() const { return level_; }
};

int main() {
    Light l;
    l.set(150);
    cout << l.level() << " ";
    l.set(-4);
    cout << l.level() << " ";
    l.set(60);
    cout << l.level() << endl;
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'اكتب الصنف <code>Counter</code> بـ constructor صريح يأخذ <code>limit</code>، ودالة <code>inc()</code> تُرجع <code>bool</code> (false عند بلوغ الحد دون الزيادة)، ودالة <code>value()</code>. أنشئ <code>Counter c(2)</code> واستدعِ <code>inc()</code> ثلاث مرات ثم اطبع <code>value()</code>.',
      hint: 'الشرط داخل <code>inc</code> يفحص <code>n_ &gt;= limit_</code> قبل الزيادة.',
      solution: { h: 'الناتج: <code>true true false 2</code>. المحاولة الثالثة تُرفض والعدّاد يبقى 2.', code: String.raw`#include <iostream>
using namespace std;

class Counter {
    int n_ = 0;
    int limit_;
public:
    explicit Counter(int limit) : limit_(limit) {}
    bool inc() { if (n_ >= limit_) return false; ++n_; return true; }
    int value() const { return n_; }
};

int main() {
    Counter c(2);
    cout << boolalpha << c.inc() << " " << c.inc() << " " << c.inc() << " " << c.value() << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'خذ الصنف <code>StockItem</code> من المثال الأخير وأضف دالة <code>restock(int target)</code> ترفع الكمية إلى <code>target</code> إن كانت أقل منه ولا تفعل شيئًا إن كانت أكبر. اشرح لماذا لا تحتاج أن تفحص <code>qty_</code> من خارج الصنف أصلًا.',
      hint: 'الدالة عضو في الصنف فتصل إلى <code>qty_</code> الخاص مباشرة.',
      solution: { h: 'تُكتب <code>void restock(int target) { if (target &gt; qty_) qty_ = target; }</code> داخل الصنف. لا نحتاج فحص <code>qty_</code> من الخارج لأن القاعدة (لا نقصان عبر restock) تسكن الدالة نفسها، فلا يستطيع مستدعٍ أن يخطئ فيها.', code: String.raw`void restock(int target) {
    if (target > qty_) qty_ = target;   // لا يُنقص الكمية أبدًا
}` } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما التعريف الأدق للتغليف (Encapsulation)؟',
      options: ['جعل كل الدوال <code>public</code>', 'ربط البيانات بالدوال التي تعمل عليها وإخفاء الحالة خلف واجهة', 'نسخ الكائنات بسرعة', 'كتابة الأصناف في ملف واحد'], answer: 1,
      explain: 'التغليف يجمع الحالة والعمليات في صنف، ويخفي الحالة بحيث لا تتغير إلا عبر واجهة تفرض القواعد.',
      wrong: { 0: 'هذا يكشف الصنف ولا يغلّفه.', 2: 'لا علاقة له بالنسخ.', 3: 'تنظيم الملفات موضوع آخر.' } },
    { type: 'mcq', q: 'ما مشكلة <code>struct Account { double balance; };</code> التي تُعالج بالتغليف؟',
      options: ['بطؤه في التنفيذ', 'أن أي كود يستطيع إعطاء <code>balance</code> قيمة مستحيلة', 'أنه لا يُترجم', 'أنه لا يحتوي دوال'], answer: 1,
      explain: 'العضو العام يمكن تعديله من أي مكان دون قواعد، فتظهر حالات مثل الرصيد السالب.',
      wrong: { 0: 'لا فرق في السرعة.', 2: 'يُترجم دون مشكلة.', 3: 'الـ struct يمكن أن يحتوي دوالًا لكنه لا يحمي الحالة.' } },
    { type: 'tf', q: 'جعل العضو <code>private</code> مع <code>setX(int v) { x_ = v; }</code> يحقق حماية كاملة.', answer: false,
      explain: 'الـ setter الذي يقبل أي قيمة يساوي عضوًا عامًا فعليًا. الحماية تأتي من فرض قاعدة داخل الدالة.' },
    { type: 'tf', q: 'تغيير طريقة تخزين الحالة داخل صنف مغلَّف لا يكسر الكود الذي يستعمل الواجهة العامة.', answer: true,
      explain: 'الواجهة هي العقد مع المستعملين، وما دامت ثابتة يمكن تغيير التنفيذ الداخلي بحرية.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
class Box {
    int w_ = 1;
public:
    void set(int w) { if (w > 0) w_ = w; }
    int get() const { return w_; }
};
int main() {
    Box b;
    b.set(5);
    b.set(-3);
    b.set(0);
    b.set(7);
    cout << b.get() << endl;
}`,
      options: ['5', '7', '0', '-3'], answer: 1,
      explain: 'القيمتان <code>-3</code> و<code>0</code> مرفوضتان لأن الشرط <code>w &gt; 0</code> لم يتحقق، فتبقى القيمة 5 ثم تصير 7.',
      wrong: { 0: 'القيمة 7 مقبولة فتُحدّث الحالة.', 2: 'الصفر مرفوض ولا يُخزَّن.', 3: 'القيمة السالبة مرفوضة.' } },
    { type: 'error', q: 'ما سبب فشل ترجمة <code>acc.balance_ = -5;</code> في main للصنف المغلَّف <code>Account</code>؟',
      options: ['لأن <code>-5</code> سالبة', 'لأن <code>balance_</code> عضو خاص لا يُوصل إليه من خارج الصنف', 'لأن <code>acc</code> ثابت', 'لأن الصنف بلا constructor'], answer: 1,
      explain: 'الأعضاء <code>private</code> لا تُرى إلا من دوال الصنف، فيرفض المترجم الوصول المباشر.',
      wrong: { 0: 'المترجم لا يفحص القيم هنا.', 2: 'لا علاقة بثبات الكائن.', 3: 'الصنف يملك constructor افتراضيًا أو معرَّفًا.' } },
    { type: 'complete', q: 'أكمل الكلمة حتى لا يستطيع كود خارج الصنف تعديل <code>balance_</code>.', code: 'class Account {\n________:\n    double balance_ = 0;\npublic:\n    double balance() const { return balance_; }\n};', accepted: ['private'],
      explain: 'الكلمة <code>private</code> تجعل ما بعدها مخفيًا عن خارج الصنف.' },
    { type: 'analysis', q: 'ماذا يطبع هذا الجزء؟<br><code>Account a(100); cout &lt;&lt; a.withdraw(250) &lt;&lt; &quot; &quot; &lt;&lt; a.balance();</code><br>علمًا أن <code>withdraw</code> ترفض إن كان المبلغ أكبر من الرصيد وتُرجع <code>false</code>، وتُطبع <code>bool</code> كـ <code>0</code>/<code>1</code> دون <code>boolalpha</code>.',
      options: ['<code>1 -150</code>', '<code>0 100</code>', '<code>0 -150</code>', '<code>1 100</code>'], answer: 1,
      explain: 'السحب مرفوض فتُرجع <code>false</code> وتُطبع <code>0</code>، ولا تتغير الحالة فيبقى الرصيد 100.',
      wrong: { 0: 'السحب لم ينجح والرصيد لا ينقص.', 2: 'الرفض يعني عدم تعديل الرصيد.', 3: 'القيمة المرتجعة <code>false</code> وليست <code>true</code>.' } },
    { type: 'thinking', q: 'لماذا يُعد وضع قاعدة «الكمية لا تكون سالبة» داخل الصنف أفضل من فحصها عند كل استدعاء؟',
      options: ['لأنه يقلل عدد الأسطر فقط', 'لأن القاعدة تُطبَّق على كل مستدعٍ تلقائيًا ويُعدَّل مكان واحد عند تغييرها', 'لأن المترجم يفرضها بنفسه', 'لأن الفحص عند الاستدعاء ممنوع في C++'], answer: 1,
      explain: 'حين تسكن القاعدة في الصنف، لا يوجد مسار يتجاوزها، وأي تغيير في القاعدة يُجرى في موضع واحد.',
      wrong: { 0: 'الفائدة في الأمان وسهولة الصيانة أكثر من عدد الأسطر.', 2: 'المترجم لا يعرف قواعد عملك.', 3: 'الفحص مسموح لكنه عرضة للنسيان.' } }
  ]
};
