/* Module 02 — Lesson 08: Private Access Modifier */
window.LESSONS['m2-l8'] = {
  ar: 'المعدِّل private: حماية البيانات وبناء الواجهة',
  meta: { min: 30, level: 'مبتدئ - متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'كتبنا حتى الآن أعضاء <code>public</code> يصل إليها الجميع. لكن قوة <span class="en">OOP</span> الحقيقية تبدأ حين نقول: «هذه البيانات لي وحدي». المعدِّل <code>private</code> يجعل العضو مرئيًا <strong>داخل الـ class فقط</strong>، فيستحيل على أي كود خارجي أن يقرأه أو يعدّله إلا عبر الدوال التي سمحتَ بها.' },
      { t: 'p', h: 'في هذا الدرس نذهب أبعد من «اجعل البيانات private»: نرى لماذا هو الوضع الافتراضي في <code>class</code>، وكيف نصمم <span class="en">getters</span> و<span class="en">setters</span> تحمي ولا تكشف، ومتى نستخدم دوال مساعدة <code>private</code>، ولماذا <code>private</code> يحمي من <strong>الأنواع</strong> لا من <strong>الكائنات</strong>، وأخيرًا نلمس فكرة الـ <span class="en">invariants</span> التي سنبني عليها الوحدات القادمة.' },
      { t: 'callout', k: 'key', title: 'الفكرة المحورية', h: 'الحماية ليست غرضها منع المبرمجين الآخرين من «الغش»، بل <strong>ضمان أن الكائن لا يدخل أبدًا في حالة غير صالحة</strong> لأن كل تعديل يمرّ عبر كود واحد تتحكم فيه.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'شرح أن <code>private</code> هو الافتراضي في <code>class</code> وقراءة رسائل الخطأ التي تنتج عن مخالفته.',
        'تصميم <span class="en">getters</span> و<span class="en">setters</span> تتحقق من القيم ولا تسرّب مرجعًا للبيانات الداخلية.',
        'استخدام دوال مساعدة <code>private</code> لإخفاء تفاصيل التنفيذ.',
        'فهم أن <code>private</code> يعمل على مستوى الـ class: الكائن يصل إلى private كائن آخر من نفس النوع.',
        'تحديد الـ <span class="en">invariant</span> لـ class بسيط وحمايته بدالة واحدة تتحكم بالتعديل.',
        'التمييز بين ما يجب كشفه وما يجب إخفاؤه (وعدم كتابة getter وsetter لكل عضو آليًا).'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'def', term: 'private', h: 'عضو (بيانات أو دالة) لا يمكن الوصول إليه إلا من <strong>دوال الـ class نفسه</strong> (وأصدقائه <code>friend</code> التي سنراها لاحقًا). أي محاولة من الخارج تنتج <strong>خطأ ترجمة</strong> وليس خطأ وقت تشغيل.' },
      { t: 'def', term: 'Invariant', h: 'شرط يجب أن يكون صحيحًا <strong>دائمًا</strong> لكل كائن سليم، مثل «الرصيد ≥ 0» أو «المقام ≠ 0». تحمي الـ class الـ invariant عبر جعل البيانات private وتعديلها فقط في دوال تفحص الشرط.' },
      { t: 'table', head: ['العنصر', 'من داخل الـ class', 'من الخارج (main أو class آخر)'], rows: [
        ['عضو <code>private</code>', 'مسموح', 'خطأ ترجمة'],
        ['عضو <code>public</code>', 'مسموح', 'مسموح'],
        ['دالة مساعدة <code>private</code>', 'تُستدعى من دوال الـ class', 'خطأ ترجمة']
      ]},
      { t: 'callout', k: 'info', title: 'الافتراضي', h: 'في <code>class</code> كل ما يُكتب قبل أول <code>public:</code> هو <code>private</code> تلقائيًا (بخلاف <code>struct</code>). كتابة <code>private:</code> صراحةً مسموحة وتزيد الوضوح، وكلاهما يعطي نفس السلوك.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'ما الذي يحميه private بالضبط؟' },
      { t: 'p', h: '<code>private</code> يتحقق منه <strong>المترجم</strong> لا المعالج. لا يشفّر البيانات ولا يخفيها في الذاكرة؛ هو مجرد قاعدة تُفرض وقت الترجمة على الأسماء. لذلك تعطيك ثقة تامة: إن ترجم الكود فلا أحد خارج الـ class لمس العضو، وبالتالي يكفيك أن تراجع دوال الـ class وحدها للعثور على أي تعديل خاطئ.' },
      { t: 'h3', h: 'Getters و Setters: حارس لا نافذة' },
      { t: 'ul', items: [
        '<strong>Getter</strong> يعيد قيمة (غالبًا <code>const</code>). يعيد <strong>نسخة</strong> للأنواع الصغيرة، و<code>const&amp;</code> للكبيرة مثل <code>string</code>.',
        '<strong>Setter</strong> يغيّر القيمة بعد التحقق، ويُفضَّل أن يخبر المستدعي بنجاح العملية (<code>bool</code>) أو يرمي استثناءً (سنتعلمه في وحدة الاستثناءات).',
        'ليس كل عضو يحتاج getter، ولا يحتاج كل getter إلى setter. العضو الذي لا يهم الخارج يبقى مخفيًا كليًا، والعضو القابل للقراءة فقط يكتفي بـ getter.',
        'الأفضل أن تعبّر الدوال عن <strong>نية</strong>: <code>deposit(x)</code> و<code>withdraw(x)</code> أوضح من <code>setBalance(getBalance() + x)</code> وتحمي القواعد في مكان واحد.'
      ]},
      { t: 'callout', k: 'warn', title: 'Getter يعيد مرجعًا غير ثابت = ثغرة', h: 'الدالة <code>int&amp; getX() { return x; }</code> تعيد اسمًا بديلًا للعضو الخاص نفسه، فيستطيع أي كود كتابة <code>obj.getX() = -999</code> متجاوزًا كل التحقق. أعد بالقيمة أو بـ <code>const&amp;</code>.' },
      { t: 'h3', h: 'دوال مساعدة private' },
      { t: 'p', h: 'كثير من الدوال تخدم الـ class داخليًا ولا يجب أن تكون جزءًا من واجهته: تحويل، تطبيع قيمة (<span class="en">normalization</span>)، فحص صلاحية، حساب وسيط. اجعلها <code>private</code> لثلاثة أسباب: (1) تصغير الواجهة العامة فيسهل تعلمها، (2) حرية تغييرها أو حذفها دون كسر أحد، (3) منع الاستدعاء في توقيت خاطئ، مثل دالة تفترض أن الكائن في حالة وسطية.' },
      { t: 'h3', h: 'private على مستوى الـ class لا الكائن' },
      { t: 'p', h: 'قاعدة الوصول في <span class="en">C++</span> تُطبَّق على <strong>النوع</strong>. داخل دالة عضو في <code>Wallet</code> يمكنك الوصول إلى الأعضاء الخاصة لأي كائن <code>Wallet</code> آخر تصل إليه (معامل، مرجع، مؤشر). هذا ما يجعل دوال مثل المقارنة والنسخ والدمج سهلة الكتابة، دون الحاجة لـ getters داخلية. وفي المقابل، كائن من نوع مختلف أو دالة عادية لا يحصلان على هذا الامتياز.' },
      { t: 'h3', h: 'نظرة أولى على الـ invariants' },
      { t: 'p', h: 'اسأل نفسك قبل كتابة أي class: <strong>ما الشروط التي يجب أن تبقى صحيحة دائمًا؟</strong> مثال: في <code>Fraction</code> المقام لا يساوي صفرًا؛ في <code>StockItem</code> المحجوز لا يزيد على المتوفر. حين تعرف الـ invariant: (1) اجعل البيانات المعنية private، (2) اجعل كل دالة عامة <strong>تفترض</strong> صحته عند الدخول و<strong>تضمنه</strong> عند الخروج، (3) ارفض أي إدخال يكسره. سنعود لهذه الفكرة بقوة مع الـ constructors في الوحدة الثالثة.' },
      { t: 'callout', k: 'warn', title: 'لا تفرط في الحماية الشكلية', h: 'class فيه <code>private int x;</code> مع <code>getX()</code> و<code>setX()</code> بلا أي تحقق لا يحمي شيئًا؛ هو عمليًا عضو <code>public</code> بثمن أعلى. القيمة تأتي من الـ invariant، وليس من وجود الدوال.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm2b-private-wall', title: 'جدار private', cap: 'الكود الخارجي يرى الواجهة العامة فقط؛ الأعضاء الخاصة خلف الجدار ولا يصل إليها إلا كود الـ class نفسه.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'بيانات private وواجهة تتحقق', code: String.raw`#include <iostream>
using namespace std;

class Thermometer {
    double celsius = 20.0;            // private تلقائيًا (class)
public:
    double getCelsius() const { return celsius; }
    double getFahrenheit() const { return celsius * 9 / 5 + 32; }
    bool setCelsius(double c) {
        if (c < -273.15) return false;   // أقل من الصفر المطلق مستحيل
        celsius = c;
        return true;
    }
};

int main() {
    Thermometer t;
    cout << t.getCelsius() << endl;        // 20
    cout << t.setCelsius(-300) << endl;    // 0 (رُفض)
    t.setCelsius(100);
    cout << t.getFahrenheit() << endl;     // 212
    cout << t.getCelsius() << endl;        // 100
    // t.celsius = -500;                   // ✗ ERROR: 'double Thermometer::celsius' is private within this context
}`,
        output: '20\n0\n212\n100',
        steps: ['لم نكتب <code>private:</code> لكن <code>celsius</code> خاص لأنه قبل أول <code>public:</code> في class.', '<code>getFahrenheit</code> قيمة <strong>مشتقة</strong> لا تُخزَّن؛ لا يوجد عضو فهرنهايت يمكن أن يختلف مع celsius.', 'القيمة <code>-300</code> مرفوضة لأن الـ invariant هو «الحرارة ≥ -273.15» فبقيت 20.', 'السطر المعلَّق لو أُلغي تعليقه لأوقف الترجمة بالكامل.'],
        why: 'أصل الفكرة: قيمة واحدة مخزنة، وكل تعديل يمر عبر دالة تفحصها، وكل الباقي يُشتق منها.',
        notes: ['طباعة <code>bool</code> تعطي <code>0</code> أو <code>1</code> ما لم نستخدم <code>boolalpha</code>.', 'رسالة الخطأ الفعلية تختلف قليلًا بين المترجمات، لكنها دائمًا تذكر كلمة <code>private</code>.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'دوال مساعدة private وتطبيع القيم', code: String.raw`#include <iostream>
using namespace std;

class Fraction {
    int num = 0;
    int den = 1;                       // invariant: den > 0 ودائمًا مختصر

    int gcd(int a, int b) const { return b == 0 ? a : gcd(b, a % b); }
    void normalize() {
        if (den < 0) { num = -num; den = -den; }
        int g = gcd(num < 0 ? -num : num, den);
        if (g > 1) { num /= g; den /= g; }
    }
public:
    bool set(int n, int d) {
        if (d == 0) return false;
        num = n;
        den = d;
        normalize();
        return true;
    }
    void print() const { cout << num << "/" << den << endl; }
};

int main() {
    Fraction f;
    f.set(6, -8);
    f.print();
    cout << f.set(1, 0) << endl;
    f.print();
    f.set(10, 5);
    f.print();
    // f.normalize();      // ✗ ERROR: 'void Fraction::normalize()' is private within this context
}`,
        output: '-3/4\n0\n-3/4\n2/1',
        steps: ['<code>gcd</code> و<code>normalize</code> تفاصيل تنفيذ؛ المستخدم لا يحتاجهما ولا يجوز أن يستدعيهما.', '<code>set(6, -8)</code> يمر بالتطبيع: المقام السالب ينتقل للبسط، ثم يُختصر بقسمة الجميع على 2 فنحصل على <code>-3/4</code>.', 'المحاولة <code>set(1, 0)</code> تفشل ويبقى الكائن بحالته السابقة (ضمان الاستثناء بمعناه البسيط).', 'بفضل التطبيع داخل <code>set</code> وحدها، يضمن الـ class أن كل كائن مختصر دائمًا.'],
        why: 'لو كان <code>normalize</code> عامًا لاستطاع أحدهم استدعاءه والكائن في حالة غير مكتملة، أو اعتمد كودٌ عليه فصار حذفه مستحيلًا.',
        notes: ['الدوال العضوة الخاصة يمكنها استدعاء بعضها بحرية، وترتيب تعريفها داخل الـ class لا يهم.', 'غالبًا تضع الدوال المساعدة الخاصة في أسفل الـ class أو أعلاه بعيدًا عن الواجهة العامة لتسهيل القراءة.'] },
      { t: 'code', level: 'ADVANCED', title: 'private على مستوى الـ class لا الكائن', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Wallet {
    string owner;
    int coins;
public:
    Wallet(string o, int c) : owner(o), coins(c) {}

    // نصل إلى owner الخاص بكائن آخر دون getter
    bool sameOwner(const Wallet& other) const { return owner == other.owner; }

    void takeAllFrom(Wallet& other) {
        coins += other.coins;          // نقرأ ونعدّل private لكائن آخر
        other.coins = 0;
    }
    int total() const { return coins; }
};

int main() {
    Wallet a("Sara", 10), b("Sara", 5), c("Omar", 7);
    cout << boolalpha << a.sameOwner(b) << " " << a.sameOwner(c) << endl;
    a.takeAllFrom(c);
    cout << a.total() << " " << c.total() << endl;
}`,
        output: 'true false\n17 0',
        steps: ['داخل <code>sameOwner</code> نقرأ <code>other.owner</code> مباشرة مع أنه <code>private</code> لأن <code>other</code> من نفس النوع <code>Wallet</code>.', 'في <code>takeAllFrom</code> عدّلنا <code>other.coins</code> وهو عضو خاص في كائن مختلف عن <code>*this</code>.', 'دالة عادية خارج الـ class لن تستطيع فعل أي من ذلك دون أن تكون <code>friend</code> أو تستخدم getters.'],
        why: 'هذا ما يجعل كتابة عمليات النسخ والمقارنة والدمج طبيعية داخل الـ class، لكنه يعني أيضًا أن «الكائن» ليس حدًّا للحماية بل «النوع».',
        notes: ['الـ constructor مع قائمة التهيئة <code>: owner(o), coins(c)</code> ندرسه تفصيلًا في الوحدة الثالثة؛ نستخدمه هنا لإعطاء قيم ابتدائية فقط.', 'حين تأخذ <code>Wallet&amp; other</code> بدل <code>const</code> فأنت تعدّله؛ انتبه لأنه قد يكون نفس الكائن (<code>a.takeAllFrom(a)</code>).'] },
      { t: 'code', level: 'REAL-WORLD', title: 'invariant حقيقي: مخزون ومحجوز', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class StockItem {
    string name;
    int onHand;
    int reserved = 0;
    // invariant: 0 <= reserved <= onHand  (محمي بتعديل واحد فقط عبر الدوال)
public:
    StockItem(string n, int q) : name(n), onHand(q < 0 ? 0 : q) {}

    int available() const { return onHand - reserved; }

    bool reserve(int n) {
        if (n <= 0 || n > available()) return false;
        reserved += n;
        return true;
    }
    bool ship(int n) {
        if (n <= 0 || n > reserved) return false;
        reserved -= n;
        onHand -= n;
        return true;
    }
    void print() const {
        cout << name << ": onHand=" << onHand << " reserved=" << reserved
             << " available=" << available() << endl;
    }
};

int main() {
    StockItem s("Lamp", 10);
    cout << boolalpha << s.reserve(4) << " " << s.reserve(7) << endl;
    s.ship(3);
    s.print();
    cout << s.ship(5) << endl;
}`,
        output: 'true false\nLamp: onHand=7 reserved=1 available=6\nfalse',
        steps: ['الـ invariant مكتوب كتعليق عند البيانات: هذا أفضل توثيق لكل class.', '<code>reserve(7)</code> يُرفض لأن المتوفر 6 فقط، وإلا صار المحجوز أكبر مما نملك.', '<code>ship</code> ينقص <code>reserved</code> و<code>onHand</code> معًا ليبقى الفرق (المتوفر) ثابتًا ومنطقيًا.', 'لا توجد دالة تسمح بجعل <code>reserved</code> أكبر من <code>onHand</code>، فالـ invariant مضمون بالبناء.'],
        why: 'لو كان <code>reserved</code> عامًا لصار كل سطر في المشروع يكتب عليه مرشَّحًا لكسر الشرط، ولاحتجت لمراجعة المشروع كله بدل class واحد.',
        notes: ['الطباعة المتعددة الأسطر لعبارة <code>cout</code> واحدة لا تؤثر على النتيجة؛ فقط ننسق للقراءة.', 'نفس الفكرة تظهر في الحجوزات والحسابات والـ buffers وأي نظام فيه «كمية» مقيدة.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'public مقابل private لنفس العضو', head: ['', 'العضو public', 'العضو private + دوال'], rows: [
        ['من يعدّله؟', 'أي كود في المشروع', 'دوال الـ class فقط'],
        ['فرض القواعد', 'مستحيل', 'في مكان واحد'],
        ['تغيير طريقة التخزين', 'يكسر كل من استخدمه', 'داخلي، لا يؤثر على الخارج'],
        ['الأخطاء', 'تظهر في أي مكان بعيد عن المصدر', 'تتركز في دوال الـ class'],
        ['التكلفة', 'لا شيء', 'كتابة دوال (والمترجم يحوّلها غالبًا إلى <code>inline</code> بلا تكلفة)']
      ]},
      { t: 'table', cap: 'أنماط الواجهة', head: ['النمط', 'مثال', 'متى؟'], rows: [
        ['قراءة فقط', '<code>int getId() const</code>', 'قيمة لا تتغير بعد الإنشاء'],
        ['قراءة وكتابة مع تحقق', '<code>bool setAge(int)</code>', 'قيمة لها حدود'],
        ['عملية بنيّة', '<code>deposit(x)</code>', 'تغيير يتبع قاعدة عمل'],
        ['قيمة مشتقة', '<code>area() const</code>', 'تُحسب من أعضاء أخرى'],
        ['لا شيء', '—', 'تفصيلة داخلية بحتة']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'bank', t: 'حساب بنكي', h: 'الرصيد private لا يتغير إلا عبر <code>deposit</code> و<code>withdraw</code> اللتين تفرضان قواعد المبالغ.' },
        { ic: 'cpu', t: 'مكتبة تشفير', h: 'المفتاح السري عضو private؛ لا يوجد getter له أصلًا، فلا سبيل لتسريبه عبر الواجهة.' },
        { ic: 'cart', t: 'سلة التسوق', h: 'الـ vector الداخلي للعناصر private، والمجموع يُحسب ولا يُخزَّن فلا يختل أبدًا مع المحتوى.' },
        { ic: 'building', t: 'مكتبة مشتركة', h: 'الفريق يغيّر تنفيذ الـ class (مثلًا من vector إلى map) دون أن يضطر مئات المستخدمين لتعديل كودهم.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Account {
    double balance = 0;          // private
public:
    void deposit(double x) { balance += x; }
};

int main() {
    Account a;
    a.balance = 1000;            // ✗ ERROR: 'double Account::balance' is private within this context
    cout << a.balance;           // ✗ ERROR: نفس الخطأ عند القراءة
}`, why: 'الوصول إلى عضو خاص من خارج الـ class، قراءةً كان أو كتابةً، خطأ ترجمة. ليس تحذيرًا؛ البرنامج لا يُبنى.', right: String.raw`class Account {
    double balance = 0;
public:
    bool deposit(double x) { if (x <= 0) return false; balance += x; return true; }
    double getBalance() const { return balance; }     // ✓ قراءة فقط
};

int main() {
    Account a;
    a.deposit(1000);
    cout << a.getBalance();
}`, avoid: 'لا تلغِ <code>private</code> لتتخلص من الخطأ. أضف دالة تعبّر عن العملية المطلوبة (إيداع، قراءة) ودعها تفرض القواعد.' },
      { t: 'fix', wrong: String.raw`class Score {
    int value = 0;
public:
    int& get() { return value; }     // ✗ يعيد مرجعًا غير ثابت إلى عضو خاص
};

int main() {
    Score s;
    s.get() = -999;                  // يتجاوز أي تحقق ويعدّل private فعليًا
}`, why: 'المرجع غير الثابت هو الاسم الحقيقي للعضو، فمن يحمله يكتب عليه كما يشاء. الحماية سقطت دون أي خطأ ترجمة.', right: String.raw`class Score {
    int value = 0;
public:
    int get() const { return value; }           // ✓ نسخة
    bool set(int v) { if (v < 0) return false; value = v; return true; }
};`, avoid: 'أعد القيمة بالنسخة أو بـ <code>const&amp;</code>، ولا تعد مرجعًا غير ثابت لعضو خاص إلا لتصميم متعمَّد مثل <code>operator[]</code> في الحاويات.' },
      { t: 'fix', wrong: String.raw`class Person {
    string name;
    int age;
    double salary;
public:
    // ✗ getter و setter لكل عضو دون تفكير
    string getName() const { return name; }  void setName(string n) { name = n; }
    int getAge() const { return age; }       void setAge(int a) { age = a; }
    double getSalary() const { return salary; }  void setSalary(double s) { salary = s; }
};`, why: 'هذا يطابق عمليًا أعضاء <code>public</code>: لا تحقق، ولا قيم ابتدائية، ولا قواعد. الحماية شكلية.', right: String.raw`class Person {
    string name;
    int age = 0;
    double salary = 0;
public:
    Person(string n, int a) : name(n), age(a >= 0 ? a : 0) {}
    const string& getName() const { return name; }     // قراءة فقط: الاسم لا يتغير
    int getAge() const { return age; }
    void birthday() { ++age; }                         // نية، لا setter
    bool raise(double pct) { if (pct <= 0) return false; salary *= 1 + pct / 100; return true; }
};`, avoid: 'اكتب الواجهة من منظور <strong>ماذا يفعل الكائن</strong>، وليس من منظور ما يملكه. كل getter/setter يجب أن يبرر وجوده.' },
      { t: 'fix', wrong: String.raw`class Box {
    int w = 1;
public:
    int getW() { return w; }       // ✗ ليست const
};

void show(const Box& b) {
    cout << b.getW();              // ✗ ERROR: passing 'const Box' as 'this' discards qualifiers
}`, why: 'الدالة غير الثابتة لا تُستدعى على كائن ثابت. نسيان <code>const</code> على الـ getter يقيّد كل من يمرر الكائن بـ <code>const&amp;</code>.', right: String.raw`class Box {
    int w = 1;
public:
    int getW() const { return w; }  // ✓
};`, avoid: 'كل دالة لا تعدّل الكائن تُعلَّم بـ <code>const</code>، وكل getter يجب أن يكون كذلك.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'ابدأ من الصفر: <strong>كل البيانات private</strong>، ثم افتح ما يلزم فقط.',
        'اكتب الـ invariant كتعليق بجوار البيانات، وتأكد أن كل دالة عامة تحفظه.',
        'ضع <code>const</code> على كل getter، وأعد الأنواع الكبيرة بـ <code>const&amp;</code>.',
        'فضّل دوالًا تعبّر عن العملية (<code>withdraw</code>) على setter خام (<code>setBalance</code>).',
        'خزّن المصدر الأصلي فقط واشتق الباقي (<code>getFahrenheit</code> بدل عضو ثانٍ).',
        'اجعل الدوال المساعدة والتفاصيل الداخلية <code>private</code> كي تبقى الواجهة صغيرة.',
        'لا تعد مرجعًا غير ثابت أو مؤشرًا إلى عضو خاص إلا لسبب مدروس.',
        'أعطِ كل عضو قيمة ابتدائية حتى لا يبدأ الكائن بقيم عشوائية.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        '<code>private</code> يمنع الوصول من خارج الـ class ويُفحص وقت الترجمة؛ وهو الافتراضي في <code>class</code>.',
        'Getter يقرأ (مع <code>const</code>)، وSetter يتحقق قبل أن يكتب؛ وأفضل منهما دالة تعبّر عن نية العمل.',
        'الدوال المساعدة <code>private</code> تُخفي التفاصيل وتُصغّر الواجهة وتتيح تغيير التنفيذ بحرية.',
        '<code>private</code> مرتبط بـ<strong>النوع</strong>: كائن من نوع <code>T</code> يصل إلى private كائن آخر من <code>T</code>.',
        'الـ invariant هو سبب الحماية: شرط ثابت تضمنه دوال الـ class لكل كائن.',
        'getter يعيد مرجعًا غير ثابت أو getter+setter بلا تحقق يُسقطان الحماية فعليًا.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>class Grade</code> بعضو private <code>score</code> (0 إلى 100، قيمته الابتدائية 0). أضف <code>bool set(int)</code> يرفض القيم خارج المدى، و<code>int get() const</code>، ودالة <code>char letter() const</code> ترجع <code>A</code> لـ 90 فأكثر، <code>B</code> لـ 80 فأكثر، وإلا <code>F</code>. جرّب في <code>main</code>.',
      hint: 'الحرف يُشتق من score ولا يُخزَّن. تذكر <code>const</code> على الدوال التي لا تعدّل.',
      solution: { h: 'الـ invariant هو «0 ≤ score ≤ 100» وتحميه <code>set</code> وحدها، و<code>letter()</code> قيمة مشتقة.', code: String.raw`#include <iostream>
using namespace std;

class Grade {
    int score = 0;                       // invariant: 0..100
public:
    bool set(int s) {
        if (s < 0 || s > 100) return false;
        score = s;
        return true;
    }
    int get() const { return score; }
    char letter() const {
        if (score >= 90) return 'A';
        if (score >= 80) return 'B';
        return 'F';
    }
};

int main() {
    Grade g;
    g.set(95);
    cout << g.get() << " " << g.letter() << endl;
    cout << g.set(150) << " " << g.get() << endl;
}` } },
    { type: 'thinking', level: 'متوسط', q: 'لديك <code>class Order</code> فيه: <code>id</code> (لا يتغير بعد الإنشاء)، <code>status</code> (لا ينتقل إلا من «جديد» إلى «مدفوع» إلى «مشحون»)، <code>items</code> (قائمة)، و<code>cachedTotal</code> (مجموع محسوب لتسريع القراءة). لكل عضو قرر: private أم public؟ هل يحتاج getter؟ setter؟ ولماذا؟',
      hint: 'اسأل عن كل عضو: ما الـ invariant؟ هل يمكن اشتقاقه؟ هل تغييره المباشر ممكن أن يكسر شيئًا؟',
      solution: { h: '<code>id</code>: private + getter فقط (ثابت). <code>status</code>: private + getter، والتغيير عبر دوال نية مثل <code>pay()</code> و<code>ship()</code> تفرض ترتيب الانتقال بدل setter خام. <code>items</code>: private، وتعدَّل عبر <code>addItem</code> و<code>removeItem</code> اللتين تحدّثان <code>cachedTotal</code> أيضًا. <code>cachedTotal</code>: private بلا getter مباشر ولا setter أبدًا؛ تفصيلة داخلية، وتظهر للخارج عبر <code>total() const</code>. جعله public يسمح بتعارضه مع <code>items</code> (invariant: المجموع = مجموع العناصر).' } },
    { type: 'analysis', level: 'متقدم', q: 'يبدو هذا الـ class محميًّا، لكن كل الـ invariant ينهار بسهولة. اشرح كيف، ثم أصلحه.',
      code: String.raw`class Range {
    int lo = 0, hi = 10;                 // invariant: lo <= hi
public:
    int& low()  { return lo; }
    int& high() { return hi; }
    int width() const { return hi - lo; }
};
// Range r;  r.low() = 50;  r.width() يعطي -40`,
      hint: 'ماذا يعني أن <code>low()</code> يعيد <code>int&amp;</code>؟ وهل يمكنك تعديل الحدين بشكل متزامن؟',
      solution: { h: 'المرجع غير الثابت يسمح بكتابة أي قيمة مباشرة في <code>lo</code> و<code>hi</code> متجاوزًا الشرط <code>lo ≤ hi</code>. الحل: getters تعيد بالقيمة، ودالة واحدة تضبط الحدين معًا وتتحقق منهما (لأن ضبط حد واحد منفردًا قد يكسر الشرط مؤقتًا).', code: String.raw`class Range {
    int lo = 0, hi = 10;                 // invariant: lo <= hi
public:
    int low() const  { return lo; }
    int high() const { return hi; }
    bool set(int l, int h) {
        if (l > h) return false;
        lo = l; hi = h;
        return true;
    }
    int width() const { return hi - lo; }
};` } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الذي يحدث عند كتابة <code>obj.secret</code> في <code>main</code> إذا كان <code>secret</code> عضوًا خاصًا؟', options: ['خطأ ترجمة', 'تحذير فقط ويستمر البرنامج', 'خطأ وقت تشغيل (crash)', 'يُعاد صفر'], answer: 0,
      explain: 'قواعد الوصول يفحصها المترجم وقت الترجمة، فلا يُنتَج البرنامج أصلًا.',
      wrong: { 1: 'ليس تحذيرًا؛ الترجمة تفشل.', 2: 'الخطأ يظهر قبل التشغيل وليس أثناءه.', 3: 'لا يُنفَّذ شيء لأن الترجمة فشلت.' } },
    { type: 'mcq', q: 'أي دالة تعد getter سليمًا لعضو <code>string name</code> الخاص؟', options: ['<code>string&amp; getName() { return name; }</code>', '<code>const string&amp; getName() const { return name; }</code>', '<code>string* getName() { return &amp;name; }</code>', '<code>void getName(string n) { name = n; }</code>'], answer: 1,
      explain: 'إعادة <code>const&amp;</code> تتجنب نسخ النص وتمنع التعديل، و<code>const</code> على الدالة يسمح باستدعائها على كائن ثابت.',
      wrong: { 0: 'المرجع غير الثابت يسمح بتعديل العضو الخاص من الخارج.', 2: 'المؤشر غير الثابت يكشف العضو كذلك.', 3: 'هذه setter وليست getter.' } },
    { type: 'tf', q: 'داخل دالة عضو في <code>Wallet</code> يمكن قراءة العضو الخاص <code>coins</code> لكائن <code>Wallet</code> آخر يُمرَّر كمعامل.', answer: true,
      explain: 'قاعدة <code>private</code> على مستوى الـ class لا الكائن: كل دوال <code>Wallet</code> تصل إلى أعضاء أي <code>Wallet</code>.' },
    { type: 'tf', q: 'وضع <code>getX()</code> و<code>setX()</code> بلا أي تحقق على عضو خاص يحقق نفس حماية الـ encapsulation.', answer: false,
      explain: 'بلا تحقق أو قاعدة يصبح العضو عمليًا public. القيمة الفعلية تأتي من فرض الـ invariant داخل الدوال.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`class A {
    int v = 1;
public:
    void bump(const A& o) { v += o.v; }
    int get() const { return v; }
};
int main() {
    A a, b;
    b.bump(a);
    b.bump(b);
    cout << a.get() << " " << b.get();
}`, options: ['1 4', '2 4', '1 3', 'خطأ ترجمة'], answer: 0,
      explain: 'الوصول إلى <code>o.v</code> مسموح (نفس النوع). الاستدعاء الأول يجعل b.v = 1+1 = 2، والثاني (الكائن نفسه) 2+2 = 4، و a لم يتغير.',
      wrong: { 1: 'a لا يُعدَّل؛ bump تعدّل المستقبِل فقط.', 2: 'في الاستدعاء الثاني o هي b نفسه بقيمة 2 فالناتج 4.', 3: 'الوصول لـ <code>o.v</code> مسموح داخل دالة عضو من نفس الـ class.' } },
    { type: 'error', q: 'لماذا لا يُترجم هذا الكود؟', code: String.raw`class Fraction {
    int num = 0, den = 1;
    void reduce() { /* ... */ }
public:
    void set(int n, int d) { num = n; den = d; reduce(); }
};
int main() {
    Fraction f;
    f.set(2, 4);
    f.reduce();
}`, options: ['لأن <code>reduce</code> دالة private وتُستدعى من <code>main</code>', 'لأن <code>set</code> لا تعيد قيمة', 'لأن <code>den</code> لا يمكن تهيئته داخل الـ class', 'لأن <code>reduce</code> فارغة'], answer: 0,
      explain: 'الدوال الخاصة قابلة للاستدعاء فقط من داخل الـ class؛ استدعاؤها من <code>main</code> يعطي خطأ ترجمة.',
      wrong: { 1: 'الدالة <code>void</code> سليمة.', 2: 'القيم الابتدائية داخل الـ class مسموحة منذ C++11.', 3: 'الدوال الفارغة مسموحة.' } },
    { type: 'complete', q: 'أكمل ليصبح الـ getter قابلًا للاستدعاء على كائن ثابت:', code: String.raw`class T {
    int v = 3;
public:
    int get() ____ { return v; }
};`, accepted: ['const'], explain: 'إضافة <code>const</code> بعد قائمة المعاملات تعني أن الدالة لا تعدّل الكائن فتُستدعى على <code>const T&amp;</code>.' },
    { type: 'analysis', q: 'أي تصميم يحمي الـ invariant «الرصيد لا يكون سالبًا» بأفضل شكل؟', options: ['<code>double balance;</code> عضو public مع تعليق يطلب من المستخدمين الانتباه', 'عضو private مع <code>setBalance(double)</code> بلا تحقق', 'عضو private مع <code>withdraw(double)</code> يفحص المبلغ ويرفض الزائد', 'عضو private مع <code>double&amp; balance()</code> ليعدّله الجميع'], answer: 2,
      explain: 'الدالة التي تعبّر عن العملية وتفحص الشرط هي الوحيدة القادرة على الضمان.',
      wrong: { 0: 'التعليق لا يفرض شيئًا.', 1: 'setter بلا تحقق يعادل public.', 3: 'المرجع غير الثابت يتجاوز أي فحص.' } },
    { type: 'thinking', q: 'لديك class فيه عضو <code>celsius</code> وتريد عرض فهرنهايت أيضًا. ما الأفضل؟', options: ['إضافة عضو <code>fahrenheit</code> ثانٍ وتحديث الاثنين عند كل تغيير', 'عضو <code>fahrenheit</code> public ليضبطه المستخدم', 'دالة <code>getFahrenheit() const</code> تحسبه من celsius', 'تخزين الاثنين في متغيرات عامة'], answer: 2,
      explain: 'تخزين قيمة واحدة واشتقاق الباقي يستبعد إمكانية تناقض القيمتين؛ وهذا شكل مبسط من حماية الـ invariant.',
      wrong: { 0: 'عضوان يمكن أن يختلفا إن نسي أحدهم تحديث أحدهما.', 1: 'كشفه يسمح بكسر العلاقة بينه وبين celsius.', 3: 'المتغيرات العامة أسوأ تصميمًا.' } }
  ]
};
