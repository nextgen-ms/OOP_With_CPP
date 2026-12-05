/* Module 01 — Lesson 10: OOP in Real-World Software */
window.LESSONS['m1-l10'] = {
  ar: 'OOP في البرمجيات الحقيقية (ومراجعة الوحدة الأولى)',
  meta: { min: 32, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'بعد تسعة دروس من الأفكار والأمثلة الصغيرة، حان وقت السؤال: <strong>أين نرى <span class="en">OOP</span> في البرمجيات التي نستخدمها فعلًا؟</strong> الإجابة: في كل مكان تقريبًا. نافذة التطبيق، لاعب في لعبة، حساب في بنك، منتج في متجر، وحتى <code>std::string</code> و<code>std::vector</code> في مكتبة C++ القياسية هي <span class="en">classes</span>.' },
      { t: 'p', h: 'في هذا الدرس نرى كيف تظهر الركائز الأربع في أنظمة واقعية، ثم نختم الوحدة الأولى بمراجعة شاملة قبل الانتقال إلى كتابة <span class="en">classes</span> بتفصيل في الوحدة الثانية.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'تحديد أين تظهر <span class="en">classes</span> و<span class="en">objects</span> في مكتبات C++ القياسية.',
        'رؤية نمط «واجهة أساسية + أنواع متعددة» في واجهات المستخدم والألعاب والدفع.',
        'فهم فكرة الطبقات (<span class="en">layers</span>) في المعمارية وكيف تعزل الـ classes الأجزاء.',
        'المقارنة بين تصميم إجرائي وتصميم كائني لنفس النظام.',
        'مراجعة مفاهيم الوحدة الأولى كلها.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'مكتبة C++ القياسية مبنية بـ OOP' },
      { t: 'p', h: 'عندما تكتب <code>string s = "Hi"; s.push_back(\'!\');</code> فأنت تتعامل مع كائن له حالة داخلية (الحروف والسعة) وسلوك (<code>push_back</code>, <code>size</code>). لا تعرف كيف يدير الذاكرة وهذا <strong>abstraction</strong>، ولا تستطيع العبث بمؤشره الداخلي وهذا <strong>encapsulation</strong>.' },
      { t: 'h3', h: 'نمط متكرر: واجهة + أنواع' },
      { t: 'ul', items: [
        '<strong>واجهات المستخدم:</strong> <code>Widget</code> أساس، و<code>Button</code> و<code>TextBox</code> أنواع، وكلها لها <code>draw()</code>.',
        '<strong>الألعاب:</strong> <code>Entity</code> أساس، و<code>Player</code> و<code>Enemy</code> أنواع، وكلها لها <code>update()</code>.',
        '<strong>الدفع:</strong> <code>PaymentMethod</code> واجهة، وكل طريقة تنفذها.',
        '<strong>المعالجة:</strong> <code>Shape</code>، <code>Report</code>، <code>Exporter</code>…'
      ]},
      { t: 'p', h: 'القاسم المشترك: كود عام يعمل مع <strong>الواجهة</strong>، وأنواع جديدة تُضاف دون تعديل هذا الكود.' },
      { t: 'h3', h: 'الطبقات (Layers)' },
      { t: 'def', term: 'Layered Architecture', h: 'تقسيم النظام إلى طبقات، كل طبقة تعتمد على التي تحتها فقط (مثلًا: واجهة المستخدم ← منطق العمل ← الوصول للبيانات). كل طبقة تتكون من classes ذات مسؤوليات محددة.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'لماذا تنجح OOP في الأنظمة الكبيرة؟' },
      { t: 'ul', items: [
        '<strong>الحدود الواضحة:</strong> كل class مسؤول عن جزء، فيعمل فريقان على جزأين دون تضارب.',
        '<strong>الاستبدال:</strong> يمكن تغيير تنفيذ class (مثل طريقة التخزين) دون تغيير من يستخدمه.',
        '<strong>التوسع:</strong> إضافة نوع جديد لا تستلزم فتح كل الملفات.',
        '<strong>الاختبار:</strong> classes صغيرة بواجهات واضحة أسهل في الاختبار منفردة.'
      ]},
      { t: 'h3', h: 'الأطر البرمجية (Frameworks)' },
      { t: 'p', h: 'أطر مثل Qt لواجهات المستخدم، ومحركات الألعاب مثل Unreal، تقدم لك classes أساسية جاهزة ترث منها وتخصصها، وهي بذاتها أمثلة على الوراثة والـ polymorphism بحجم صناعي. فهمك لـ OOP هو مفتاح استخدامها.' },
      { t: 'h3', h: 'تحذير واقعي' },
      { t: 'callout', k: 'warn', title: 'لا تفرط في التجريد', h: 'ليست كل مشكلة تحتاج هرم وراثة. التصميم الجيد يبدأ بسيطًا ويتعقد فقط عندما تظهر حاجة فعلية للتنوع. هرم من عشر طبقات لمشكلة صغيرة علامة على سوء التصميم.' },
      { t: 'p', h: 'وسنرى في الوحدة الرابعة كيف نحدد متى يكون التجريد مفيدًا ومتى يكون عبئًا.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm1c-layers', title: 'طبقات نظام حقيقي', cap: 'كل طبقة مكوّنة من classes، وتعتمد على الطبقة التي تحتها عبر واجهات واضحة.' },
      { t: 'diagram', id: 'oop-pillars', title: 'الركائز الأربع', cap: 'تظهر كلها في أي نظام حقيقي بدرجات مختلفة.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'std::string وstd::vector كائنات', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    string s = "Hello";
    s.push_back('!');                // سلوك

    vector<int> v{3, 1, 2};
    v.push_back(5);                  // الكائن يدير ذاكرته داخليًا

    cout << s << " " << s.size() << " " << v.size() << " " << v.back() << endl;
}`,
        output: 'Hello! 6 4 5',
        steps: ['<code>s</code> كائن من class <code>std::string</code> يملك حالة (الحروف) وسلوكًا (<code>push_back</code>, <code>size</code>).', '<code>v</code> كائن من <code>std::vector&lt;int&gt;</code>، يزيد حجم ذاكرته تلقائيًا عند الإضافة.', 'لا نعرف كيف تُدار الذاكرة داخلهما، وهذا هو Abstraction.'],
        why: 'استخدمت OOP قبل أن تكتب class: المكتبة القياسية مليئة بها.',
        notes: ['الـ <span class="en">destructor</span> الخاص بكل منهما يحرر الذاكرة تلقائيًا عند خروجهما من النطاق.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'واجهة مستخدم: Widgets', code: String.raw`#include <iostream>
#include <memory>
#include <string>
#include <utility>
#include <vector>
using namespace std;

class Widget {
protected:
    string label;
public:
    explicit Widget(string l) : label(std::move(l)) {}
    virtual ~Widget() = default;
    virtual void draw() const = 0;
};

class Button : public Widget {
public:
    using Widget::Widget;                       // نرث الـ constructor
    void draw() const override { cout << "[ " << label << " ]" << endl; }
};

class TextBox : public Widget {
public:
    using Widget::Widget;
    void draw() const override { cout << label << ": ____" << endl; }
};

int main() {
    vector<unique_ptr<Widget>> ui;
    ui.push_back(make_unique<TextBox>("Name"));
    ui.push_back(make_unique<Button>("Save"));
    for (const auto& w : ui) w->draw();         // نفس النداء، رسم مختلف
}`,
        output: 'Name: ____\n[ Save ]',
        steps: ['<code>Widget</code> يحدد الواجهة المشتركة (<code>draw</code>) ويخزن الحالة المشتركة (<code>label</code>).', 'كل نوع يرسم نفسه بطريقته.', 'حلقة الرسم لا تعرف الأنواع الحقيقية؛ يكفيها أن كل عنصر <code>Widget</code>.', '<code>using Widget::Widget;</code> تورث الـ constructors حتى لا نكررها.'],
        why: 'لو أضفنا <code>Checkbox</code> لاحقًا فلن نغير حلقة الرسم أبدًا.',
        notes: ['هذه هي بنية معظم مكتبات واجهات المستخدم، وإن كانت أعقد بكثير.'] },
      { t: 'code', level: 'ADVANCED', title: 'لعبة: Entities', code: String.raw`#include <iostream>
#include <memory>
#include <string>
#include <utility>
#include <vector>
using namespace std;

class Entity {
protected:
    string name;
    int hp;
public:
    Entity(string n, int h) : name(std::move(n)), hp(h) {}
    virtual ~Entity() = default;
    virtual void update() = 0;
    bool alive() const { return hp > 0; }
    void hit(int d) { hp -= d; }
    void report() const { cout << name << " hp=" << hp << endl; }
};

class Player : public Entity {
public:
    Player() : Entity("Hero", 100) {}
    void update() override { hp += 5; if (hp > 100) hp = 100; }     // يتعافى
};

class Enemy : public Entity {
public:
    Enemy() : Entity("Orc", 30) {}
    void update() override { hp -= 1; }                              // ينزف
};

int main() {
    vector<unique_ptr<Entity>> world;
    world.push_back(make_unique<Player>());
    world.push_back(make_unique<Enemy>());

    world[0]->hit(20);
    world[1]->hit(35);

    for (auto& e : world) {
        e->update();
        e->report();
    }
    cout << (world[1]->alive() ? "orc alive" : "orc defeated") << endl;
}`,
        output: 'Hero hp=85\nOrc hp=-6\norc defeated',
        steps: ['كل كيان له حالة (<code>hp</code>) وسلوك مشترك (<code>hit</code>, <code>report</code>) وسلوك خاص (<code>update</code>).', 'اللاعب يتعافى 5 نقاط بعد الضربة: 100 − 20 + 5 = 85.', 'العدو: 30 − 35 − 1 = −6 فهو مهزوم.', 'حلقة الـ world تعمل على <code>Entity</code> دون معرفة أنواعه.'],
        why: 'هذا نمط «game loop»: عالم يحتوي كيانات ينادي <code>update()</code> على كل منها.',
        notes: ['الدوال المشتركة غير الافتراضية (<code>hit</code>) تُرث كما هي؛ والافتراضية فقط هي التي يختلف سلوكها بالنوع.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'متجر: طرق دفع', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class PaymentMethod {
public:
    virtual ~PaymentMethod() = default;
    virtual double fee(double amount) const = 0;
    virtual string name() const = 0;
};

class Card : public PaymentMethod {
public:
    double fee(double amount) const override { return amount * 0.02; }
    string name() const override { return "Card"; }
};

class Cash : public PaymentMethod {
public:
    double fee(double) const override { return 0; }
    string name() const override { return "Cash"; }
};

class Order {
    double total;
public:
    explicit Order(double t) : total(t) {}
    void pay(const PaymentMethod& m) const {
        cout << m.name() << ": " << total + m.fee(total) << endl;
    }
};

int main() {
    Order order(100);
    order.pay(Card());
    order.pay(Cash());
}`,
        output: 'Card: 102\nCash: 100',
        steps: ['<code>Order</code> لا يعرف أي طريقة دفع؛ يتعامل مع واجهة <code>PaymentMethod</code> فقط.', 'كل طريقة تحسب رسومها بنفسها (Encapsulation للقواعد الخاصة بها).', 'تمرير <code>Card()</code> مؤقتًا يعمل لأن المعامل <code>const&amp;</code> يقبل المؤقتات.', 'إضافة <code>Wallet</code> لاحقًا لا تمس <code>Order</code>.'],
        why: 'هذا ما يجعل المتاجر الحقيقية تضيف طرق دفع جديدة دون إعادة كتابة منطق الطلبات.',
        notes: ['تصميم حقيقي يستخدم أنواعًا أدق للمال بدل <code>double</code>؛ استخدمناه هنا للتبسيط.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'تصميم إجرائي مقابل كائني لنظام دفع', head: ['الجانب', 'إجرائي', 'كائني'], rows: [
        ['البنية', 'دالة <code>pay(type, amount)</code> فيها if/else على النوع', 'واجهة <code>PaymentMethod</code> وclass لكل نوع'],
        ['إضافة نوع جديد', 'تعديل الدالة الكبيرة (وكل دالة مشابهة)', 'إضافة class جديد فقط'],
        ['خطر الأخطاء', 'نسيان معالجة النوع الجديد في بعض الأماكن', 'المترجم يلزمك بتنفيذ الدوال الصرفة'],
        ['القراءة', 'منطق كل الأنواع مختلط في مكان واحد', 'كل نوع في ملفه ومسؤوليته']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'cpu', t: 'واجهات المستخدم', h: 'Window وButton وMenu كلها Widgets ترسم نفسها وتستقبل الأحداث.' },
        { ic: 'shapes', t: 'ألعاب الفيديو', h: 'كل لاعب وعدو وعنصر في العالم Entity له update() وdraw().' },
        { ic: 'bank', t: 'الأنظمة المالية', h: 'حسابات وعمليات ومدفوعات بقواعد صارمة تحميها classes.' },
        { ic: 'cart', t: 'التجارة الإلكترونية', h: 'منتج وسلة وطلب وشحن ودفع، ولكل طبقة مسؤوليتها.' },
        { ic: 'code', t: 'المكتبات والأطر', h: 'string وvector وفي Qt وغيرها: classes جاهزة تستخدمها وترثها.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`double pay(string type, double amount) {
    if (type == "card") return amount * 1.02;
    else if (type == "cash") return amount;
    // نسينا "wallet" هنا... وفي 5 دوال أخرى
    return amount;
}`, why: 'كلما أُضيف نوع جديد وجب تعديل كل if/else في كل مكان، ونسيان واحد ينتج خطأ صامتًا.', right: String.raw`class PaymentMethod {
public:
    virtual ~PaymentMethod() = default;
    virtual double fee(double amount) const = 0;
};
// كل نوع جديد = class جديد فقط`, avoid: 'عندما تجد سلسلة if/else تفحص «نوع» الكائن في أماكن متعددة، ففكّر في polymorphism.' },
      { t: 'fix', wrong: String.raw`class Entity { /* ... */ };
class Player : public Entity { };
class Inventory : public Entity { };   // Inventory is an Entity ؟!`, why: 'الوراثة هنا قسرية: المخزون ليس «كيانًا» في العالم بل شيء يمتلكه اللاعب.', right: String.raw`class Inventory { /* ... */ };
class Player : public Entity {
    Inventory inventory;               // ✓ has-a
};`, avoid: 'استخدم الوراثة للعلاقة is-a والـ composition للعلاقة has-a.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'ابدأ تصميمك بالكيانات الحقيقية في المجال، ثم حدد مسؤولياتها.',
        'اعتمد على الواجهات في الأماكن التي يُتوقع فيها تنوع الأنواع.',
        'لا تضف وراثة أو تجريدًا قبل ظهور حاجة فعلية.',
        'اجعل كل class مسؤولًا عن شيء واحد واضح.',
        'اقرأ تصاميم المكتبات القياسية والأطر؛ فهي دروس مجانية في التصميم.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'مكتبة C++ القياسية (<code>string</code>, <code>vector</code>…) مبنية على classes.',
        'النمط الشائع: واجهة أساسية + أنواع متعددة + كود عام يعمل مع الواجهة.',
        'الطبقات تعزل أجزاء النظام وتسهل الصيانة والتوسع.',
        'ما إن تظهر أنواع متعددة بسلوك مختلف، فتعدد الأشكال أفضل من سلاسل if/else.',
        'الإفراط في التجريد عيب كالنقص فيه.'
      ]},
      { t: 'h3', h: 'مراجعة الوحدة الأولى' },
      { t: 'table', head: ['المحور', 'الخلاصة'], rows: [
        ['<span class="en">OOP</span>', 'تنظيم البرنامج حول كائنات تجمع الحالة والسلوك.'],
        ['الأساليب البرمجية', 'OOP نموذج ضمن عدة نماذج، وC++ تدعمها كلها.'],
        ['إجرائي مقابل كائني', 'البيانات المكشوفة تفسد الأنظمة الكبيرة، وOOP تحصر القواعد.'],
        ['Class وObject', 'مخطط ونسخ منه، لكل نسخة حالتها وهويتها.'],
        ['النمذجة', 'الأسماء ← classes، الصفات ← بيانات، الأفعال ← دوال.'],
        ['الركائز الأربع', 'Encapsulation، Abstraction، Inheritance، Polymorphism.'],
        ['التعامل مع الكائنات', 'تمرير بـ const&amp;، إرجاع بالقيمة، دورة حياة بحسب النطاق.'],
        ['في الواقع', 'واجهات + أنواع، طبقات، وأطر عمل جاهزة.']
      ]},
      { t: 'callout', k: 'tip', title: 'الخطوة التالية', h: 'في الوحدة الثانية نبدأ كتابة <span class="en">classes</span> بتفصيل: الإعلان والتعريف، محددات الوصول، المؤشر <code>this</code>، و<code>const</code> member functions.' }
    ]}
  ],
  exercises: [
    { type: 'thinking', level: 'متوسط', q: '<strong>مقارنة تصميم:</strong> نظام لإدارة «طلبات توصيل» له ثلاثة أنواع مركبات (دراجة، سيارة، شاحنة) تختلف في حساب تكلفة التوصيل. صف تصميمًا إجرائيًا ثم كائنيًا، وبيّن ما يحدث عند إضافة «طائرة مسيّرة».',
      hint: 'إجرائي: دالة cost(type, km) بـ if/else. كائني: واجهة Vehicle ودالة virtual.',
      solution: { h: '<strong>إجرائي:</strong> دالة <code>cost(type, km)</code> فيها if/else لكل نوع، وإضافة المسيّرة تعني تعديل هذه الدالة وكل دالة مشابهة (تتبع، صيانة…) وقد ننسى بعضها. <strong>كائني:</strong> class <code>Vehicle</code> بدالة <code>cost(km) const = 0</code> وثلاثة classes مشتقة؛ إضافة <code>Drone</code> تعني class جديدًا فقط، ويعمل كود الطلبات دون أي تعديل.' } },
    { type: 'practical', level: 'متوسط', q: 'أضف إلى مثال المتجر <code>class Wallet : public PaymentMethod</code> برسوم 1%، واختبره مع <code>Order(200)</code>. لاحظ أنك لم تغيّر <code>Order</code> إطلاقًا.',
      hint: 'نفّذ الدالتين <code>fee</code> و<code>name</code> بـ <code>override</code>.',
      solution: { h: 'الرسوم: 200 × 0.01 = 2، فالإجمالي 202.', code: String.raw`class Wallet : public PaymentMethod {
public:
    double fee(double amount) const override { return amount * 0.01; }
    string name() const override { return "Wallet"; }
};

// في main:
// Order o(200);
// o.pay(Wallet());   // Wallet: 202` } },
    { type: 'practical', level: 'متقدم', q: 'عدّل مثال الواجهة لإضافة <code>Checkbox</code> ترسم <code>[x] label</code>، ثم اكتب دالة <code>drawAll(const vector&lt;unique_ptr&lt;Widget&gt;&gt;&amp;)</code> تعيد استخدام حلقة الرسم.',
      hint: 'ورّث من <code>Widget</code> وأعد تعريف <code>draw()</code> فقط.',
      solution: { h: 'لاحظ أن <code>drawAll</code> لا تتغير عند إضافة أي widget جديد.', code: String.raw`class Checkbox : public Widget {
public:
    using Widget::Widget;
    void draw() const override { std::cout << "[x] " << label << std::endl; }
};

void drawAll(const std::vector<std::unique_ptr<Widget>>& ui) {
    for (const auto& w : ui) w->draw();
}` } }
  ],
  quiz: [
    { type: 'mcq', q: 'أي مما يلي يوضح أن <code>std::vector</code> يطبق Encapsulation؟', options: ['أنه يعمل مع أي نوع', 'أنك لا تصل مباشرة لمؤشره الداخلي وسعته بل عبر دوال', 'أنه سريع', 'أنه موجود في المكتبة القياسية'], answer: 1,
      explain: 'الحالة الداخلية (المؤشر والسعة) مخفية ولا تتغير إلا عبر دوال الـ class.',
      wrong: { 0: 'هذه خاصية templates لا encapsulation.', 2: 'السرعة لا علاقة لها.', 3: 'مكان وجوده لا يحدد المبدأ.' } },
    { type: 'mcq', q: 'ما الفائدة الأبرز من نمط «واجهة + أنواع» في نظام دفع؟', options: ['تقليل حجم الملفات', 'إضافة طريقة دفع جديدة دون تعديل كود الطلبات', 'إلغاء الحاجة للاختبار', 'إخفاء الأخطاء'], answer: 1,
      explain: 'الكود العام يعتمد على الواجهة، فتظهر أنواع جديدة دون المساس به.',
      wrong: { 0: 'قد يزيد عدد الملفات.', 2: 'الاختبار يبقى لازمًا.', 3: 'لا يخفي الأخطاء.' } },
    { type: 'tf', q: 'من الأفضل دائمًا بناء هرم وراثة عميق مسبقًا تحسبًا لأي توسع مستقبلي.', answer: false,
      explain: 'الإفراط في التجريد عيب؛ يبدأ التصميم بسيطًا ويتعقد عند ظهور حاجة فعلية.' },
    { type: 'tf', q: 'تقسيم النظام إلى طبقات يعني أن كل طبقة تعتمد على التي تحتها عبر واجهات واضحة.', answer: true,
      explain: 'هذا هو جوهر المعمارية الطبقية، وهو يسهل التغيير والاختبار.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`class Base {
public:
    virtual ~Base() = default;
    virtual string who() const { return "Base"; }
};
class Mid : public Base {
public:
    string who() const override { return "Mid"; }
};
class Top : public Mid { };
int main() {
    Top t;
    Base& b = t;
    cout << b.who();
}`, options: ['Base', 'Mid', 'Top', 'خطأ ترجمة'], answer: 1,
      explain: '<code>Top</code> لم يعيد تعريف <code>who</code>، فتُنفَّذ أقرب نسخة في سلسلة الوراثة وهي نسخة <code>Mid</code>.',
      wrong: { 0: 'نسخة Mid تحجب نسخة Base.', 2: 'Top لا يعرّف who.', 3: 'الكود سليم.' } },
    { type: 'error', q: 'ما المشكلة في هذا الاستخدام لـ polymorphism؟', code: String.raw`vector<Widget> ui;          // Widget abstract
ui.push_back(Button("Save"));`, options: ['لا يمكن إنشاء vector من Widget abstract، ولو أمكن لحدث object slicing', 'يجب أن تكون Button بدون constructor', 'push_back لا تقبل مؤقتات', 'لا يوجد خطأ'], answer: 0,
      explain: 'الحاويات متعددة الأشكال تخزن مؤشرات (<code>unique_ptr&lt;Widget&gt;</code>)؛ تخزين الكائنات نفسها يقطع الـ derived (slicing) أو لا يترجم لأن Widget abstract.',
      wrong: { 1: 'لا علاقة بذلك.', 2: 'push_back تقبل المؤقتات.', 3: 'يوجد خطأ تصميمي.' } },
    { type: 'complete', q: 'أكمل لتصبح الواجهة قابلة للحذف بأمان عبر مؤشر base:', code: String.raw`class Widget {
public:
    ____ ~Widget() = default;
};`, accepted: ['virtual'], explain: 'الـ destructor الافتراضي يضمن تنفيذ destructor الـ derived عند الحذف عبر مؤشر base.' },
    { type: 'analysis', q: 'في تصميم لعبة، <code>Inventory</code> وُرِّث من <code>Entity</code> رغم أنه مجرد قائمة أغراض يحملها اللاعب. ما التقييم؟', code: String.raw`class Inventory : public Entity { /* ... */ };`,
      options: ['تصميم ممتاز', 'خطأ: العلاقة has-a والأفضل composition داخل Player', 'يجب أن يرث من Player', 'يجب جعل Entity struct'], answer: 1,
      explain: 'المخزون ليس كيانًا في العالم بل شيء يملكه اللاعب، فالصحيح أن يكون عضوًا داخل <code>Player</code>.',
      wrong: { 0: 'الوراثة هنا تخالف علاقة is-a.', 2: 'المخزون ليس لاعبًا.', 3: 'لا علاقة لـ struct بالمشكلة.' } },
    { type: 'thinking', q: 'نظام تقارير سيدعم صيغ تصدير PDF وExcel وCSV، ويُتوقع إضافة صيغ جديدة سنويًا. أي تصميم تختار؟', options: ['دالة export(format) بـ if/else', 'واجهة Exporter وclass لكل صيغة', 'class واحد يحتوي كل منطق الصيغ', 'نسخ الكود لكل صيغة'], answer: 1,
      explain: 'التنوع المتوقع مع إضافات متكررة هو الحالة المثالية لـ polymorphism عبر واجهة.',
      wrong: { 0: 'كل صيغة جديدة تعني تعديل الدالة.', 2: 'class ضخم يصعب صيانته.', 3: 'تكرار يزيد الأخطاء.' } }
  ]
};
