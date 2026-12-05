/* Module 01 — Lesson 04: Procedural Programming vs OOP */
window.LESSONS['m1-l4'] = {
  ar: 'البرمجة الإجرائية مقابل البرمجة كائنية التوجه',
  meta: { min: 28, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'قبل <span class="en">OOP</span> كانت أغلب البرامج تُكتب بالأسلوب الإجرائي (<span class="en">Procedural</span>) كما في لغة C: دوال تعمل على بيانات. هذا الأسلوب ممتاز للبرامج الصغيرة، لكنه يتعثر كلما كبر النظام. في هذا الدرس نبني نفس البرنامج بالأسلوبين ونرى الفرق عمليًا.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'شرح كيف يفكر كل أسلوب في نفس المشكلة.',
        'تحديد نقاط ضعف الأسلوب الإجرائي في الأنظمة الكبيرة.',
        'ملاحظة كيف يحل <span class="en">OOP</span> هذه النقاط (دون أن يكون حلًا سحريًا).',
        'اختيار الأسلوب المناسب لحجم المشكلة.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'def', term: 'Procedural Programming', h: 'يقسم البرنامج إلى <strong>دوال (procedures)</strong> تنفَّذ بالتسلسل وتعمل على بيانات منفصلة عنها، تُمرَّر إليها أو تكون عامة.' },
      { t: 'def', term: 'Object-Oriented Programming', h: 'يقسم البرنامج إلى <strong>كائنات</strong> تجمع بياناتها ودوالها معًا، وتتعاون بإرسال رسائل لبعضها.' },
      { t: 'p', h: 'الفرق ليس في أن أحدهما «أقوى»؛ بل في <strong>أين تعيش البيانات ومن يحق له تعديلها</strong>.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'حدود الأسلوب الإجرائي' },
      { t: 'ul', items: [
        '<strong>بيانات مكشوفة:</strong> أي دالة تستطيع تعديل أي بيانات، فيصعب تتبّع من أفسد القيمة.',
        '<strong>تشابك الدوال بالبيانات:</strong> تغيير شكل البيانات (مثلًا إضافة حقل) يستلزم مراجعة كل الدوال التي تلمسها.',
        '<strong>صعوبة إعادة الاستخدام:</strong> الدوال مرتبطة ببنية بيانات محددة، فيكثر النسخ واللصق.',
        '<strong>ضعف النمذجة:</strong> الواقع كيانات (عملاء وحسابات) بينما الكود قوائم خطوات.',
        '<strong>تعقيد الفريق:</strong> لا توجد حدود واضحة تسمح لمبرمجين بالعمل على أجزاء مستقلة.'
      ]},
      { t: 'h3', h: 'كيف تعالجها OOP؟' },
      { t: 'ul', items: [
        'البيانات داخل الكائن ومحمية بـ <code>private</code>.',
        'تغيير الداخل لا يكسر الخارج ما دامت الواجهة ثابتة.',
        'الوراثة والـ composition لإعادة الاستخدام.',
        'الـ classes تطابق كيانات المشكلة.'
      ]},
      { t: 'callout', k: 'warn', title: 'توازن', h: 'OOP لها تكلفة: تصميم أكثر، وملفات أكثر. للبرنامج الذي يحسب متوسط أرقام، الأسلوب الإجرائي أفضل. اختر الأسلوب بحسب المشكلة.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'proc-vs-oop', title: 'نفس النظام بأسلوبين', cap: 'يسارًا: دوال تعدّل بيانات عامة (خطوط متشابكة). يمينًا: كل كائن يملك بياناته ويتعامل مع الآخرين عبر دوال.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'حساب بنكي بالأسلوب الإجرائي', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Account {              // بيانات فقط
    string owner;
    double balance;
};

void deposit(Account& a, double amount) {
    a.balance += amount;      // لا تحقق!
}

void withdraw(Account& a, double amount) {
    a.balance -= amount;      // قد يصير سالبًا!
}

int main() {
    Account acc{"Sara", 100};
    withdraw(acc, 500);
    cout << acc.balance << endl;
}`,
        output: '-400',
        steps: ['<code>Account</code> struct بيانات مكشوفة بلا قواعد.', 'الدوال <code>deposit</code> و<code>withdraw</code> خارجية تأخذ الحساب كمعامل.', 'لا شيء يمنع رصيدًا سالبًا، ولا يمنع أي دالة أخرى من كتابة <code>acc.balance = 999999</code>.'],
        why: 'أردنا إظهار المشكلة: القواعد (لا سحب بأكثر من الرصيد) غير مفروضة في مكان واحد، فكل من يستخدم الحساب مسؤول عن تذكرها.' },
      { t: 'code', level: 'INTERMEDIATE', title: 'نفس الحساب بالأسلوب الكائني', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Account {
    string owner;
    double balance;
public:
    Account(string o, double b) : owner(move(o)), balance(b) {}

    bool deposit(double amount) {
        if (amount <= 0) return false;
        balance += amount;
        return true;
    }
    bool withdraw(double amount) {
        if (amount <= 0 || amount > balance) return false;
        balance -= amount;
        return true;
    }
    double getBalance() const { return balance; }
};

int main() {
    Account acc("Sara", 100);
    if (!acc.withdraw(500)) cout << "Rejected" << endl;
    cout << acc.getBalance() << endl;
}`,
        output: 'Rejected\n100',
        steps: ['البيانات private، فلا يلمسها أحد من الخارج.', 'القواعد داخل <code>withdraw</code> مرة واحدة فقط.', 'السحب الزائد يُرفض ويبقى الرصيد 100.'],
        why: 'تحولت «قواعد البنك» من التزام على المستخدمين إلى ضمان يفرضه الـ class نفسه.',
        notes: ['<code>move</code> هنا هي <code>std::move</code> متاحة بسبب <code>using namespace std;</code>، ويُفضل تضمين <code>&lt;utility&gt;</code>.'] },
      { t: 'code', level: 'ADVANCED', title: 'تغيير داخلي بلا كسر للخارج', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

// الإصدار الجديد: نسجل تاريخ العمليات داخليًا
class Account {
    double balance = 0;
    vector<double> history;          // تفصيلة داخلية جديدة
public:
    bool deposit(double amount) {
        if (amount <= 0) return false;
        balance += amount;
        history.push_back(amount);
        return true;
    }
    double getBalance() const { return balance; }
    size_t operations() const { return history.size(); }
};

int main() {                          // هذا الكود لم يتغير
    Account acc;
    acc.deposit(50);
    acc.deposit(25);
    cout << acc.getBalance() << " / " << acc.operations() << endl;
}`,
        output: '75 / 2',
        steps: ['أضفنا <code>history</code> داخل الـ class دون أي تغيير في طريقة استخدامه.', 'الكود الخارجي يستمر بنفس الاستدعاءات.', 'لو كان الرصيد struct مكشوفًا لكان على كل دالة تعدّله أن تضيف السجل يدويًا.'],
        why: 'هذه فائدة الـ encapsulation عمليًا: حرية تغيير التنفيذ مع بقاء الواجهة.' },
      { t: 'code', level: 'REAL-WORLD', title: 'لماذا يهم هذا في الأنظمة الكبيرة', code: String.raw`// إجرائي: لو أضفنا حقلًا "isFrozen" فعلينا تعديل كل دالة تلمس الرصيد
void withdraw(Account& a, double x);      // يجب إضافة فحص isFrozen
void transfer(Account& a, Account& b, double x);   // وهنا أيضًا
void applyInterest(Account& a);           // وهنا أيضًا ...

// كائني: نعدّل مكانًا واحدًا
class Account {
    bool frozen = false;
public:
    bool withdraw(double x) {
        if (frozen) return false;         // القاعدة الجديدة هنا فقط
        /* ... */ return true;
    }
};`,
        steps: ['في نظام حقيقي قد توجد عشرات الدوال التي تلمس الرصيد.', 'نسيان فحص واحد = ثغرة (سحب من حساب مجمّد).', 'في OOP كل الوصول يمر عبر دوال الـ class.'],
        why: 'كلما كبر النظام زادت قيمة حصر القواعد في مكان واحد.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'Procedural مقابل OOP', head: ['الجانب', 'Procedural', 'OOP'], rows: [
        ['وحدة البناء', 'الدالة', 'الكائن / الـ class'],
        ['البيانات', 'منفصلة وغالبًا مكشوفة', 'داخل الكائن ومحمية'],
        ['التركيز', 'ماذا نفعل بالترتيب؟', 'من المسؤول عن ماذا؟'],
        ['التغيير', 'قد يمس دوالًا كثيرة', 'غالبًا يبقى داخل class'],
        ['إعادة الاستخدام', 'نسخ دوال أو معاملات', 'وراثة / composition'],
        ['الأنسب لـ', 'سكربتات وأدوات صغيرة', 'أنظمة بكيانات كثيرة وفرق']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'code', t: 'أداة صغيرة', h: 'برنامج يقرأ ملفًا ويحسب مجموعًا: دوال إجرائية تكفي بوضوح.' },
        { ic: 'building', t: 'نظام إدارة', h: 'عشرات الكيانات وعلاقاتها: OOP تفرض التنظيم وتسهل العمل الجماعي.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Account {
public:
    double balance;                         // كل شيء public
    void deposit(double x) { balance += x; }
};
// ما زال أي كود يكتب acc.balance = -5`, why: 'استخدام class لا يعني أنك تطبق OOP. بكشف البيانات عدنا فعليًا إلى أسلوب struct + دوال.', right: String.raw`class Account {
    double balance = 0;
public:
    void deposit(double x) { if (x > 0) balance += x; }
    double getBalance() const { return balance; }
};`, avoid: 'كلمة class وحدها لا تكفي؛ الحماية والتصميم هما ما يصنع الفرق.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'لا تفرض OOP على مشكلة صغيرة لا تحتاجها.',
        'عندما تتكرر فكرة «بيانات + دوال تعمل عليها» فهذا إشارة إلى class.',
        'استخدم الدوال المساعدة العادية للمنطق الذي لا ينتمي لكائن بعينه.',
        'قيّم التصميم: هل تغيير التنفيذ الداخلي يكسر الاستخدام الخارجي؟'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'الأسلوب الإجرائي: دوال + بيانات منفصلة؛ OOP: كائنات تجمع الاثنين.',
        'مشكلة الإجرائي في الكِبَر: بيانات مكشوفة وتشابك وصعوبة صيانة.',
        'OOP تحصر القواعد في الـ class وتحمي الحالة.',
        'اختر الأسلوب بحسب حجم المشكلة وتعقيدها.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'حوّل هذا الكود الإجرائي إلى <code>class Rectangle</code> يحمي الأبعاد ويحسب المساحة:', code: String.raw`struct Rect { double w, h; };
double area(const Rect& r) { return r.w * r.h; }`,
      hint: 'اجعل الأبعاد private وأضف constructor ودالة <code>area() const</code>.',
      solution: { h: 'يمكنك إضافة تحقق بأن الأبعاد موجبة.', code: String.raw`class Rectangle {
    double w, h;
public:
    Rectangle(double width, double height) : w(width > 0 ? width : 0), h(height > 0 ? height : 0) {}
    double area() const { return w * h; }
};` } },
    { type: 'thinking', level: 'متقدم', q: 'متى تفضّل الأسلوب الإجرائي على الكائني؟ اذكر مثالين وعلل.',
      hint: 'فكر في حجم المشكلة وهل توجد كيانات لها حالة وسلوك.',
      solution: { h: 'مثلًا: سكربت تحويل ملف CSV إلى JSON، أو دالة رياضية تحسب مجموعة أرقام. لا توجد كيانات بحالة ممتدة، فالدوال الصافية أبسط وأقل تكلفة. OOP تتفوق عندما توجد حالة متغيرة وعلاقات بين كيانات.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الفرق الجوهري بين الأسلوبين؟', options: ['الإجرائي أسرع دائمًا', 'OOP تضع البيانات والدوال معًا وتتحكم في الوصول للبيانات', 'OOP لا تستخدم دوالًا', 'الإجرائي لا يدعم الدوال'], answer: 1,
      explain: 'الفرق في مكان البيانات ومن يحق له تعديلها.', wrong: { 0: 'ليست قاعدة، والأداء قد يتساوى.', 2: 'OOP تستخدم الدوال كأعضاء.', 3: 'الإجرائي مبني على الدوال.' } },
    { type: 'mcq', q: 'أي مما يلي مشكلة نموذجية للأسلوب الإجرائي في الأنظمة الكبيرة؟', options: ['قلة الدوال', 'تعدد الدوال التي تعدّل نفس البيانات المكشوفة', 'بطء الترجمة دائمًا', 'عدم وجود متغيرات'], answer: 1,
      explain: 'عندما تعدّل دوال كثيرة نفس البيانات يصعب تتبع الأخطاء وفرض القواعد.', wrong: { 0: 'لا علاقة.', 2: 'لا علاقة.', 3: 'المتغيرات موجودة.' } },
    { type: 'tf', q: 'مجرد كتابة <code>class</code> مع جعل كل شيء <code>public</code> يحقق فوائد OOP كاملة.', answer: false, explain: 'بدون حماية الحالة نعود عمليًا إلى بيانات مكشوفة، فلا تتحقق فائدة الـ encapsulation.' },
    { type: 'tf', q: 'للبرامج الصغيرة جدًا قد يكون الأسلوب الإجرائي كافيًا وأبسط.', answer: true, explain: 'لا حاجة لتعقيد التصميم عندما تكون المشكلة صغيرة.' },
    { type: 'predict', q: 'ما ناتج هذا الكود؟', code: String.raw`class A {
    int v = 5;
public:
    bool set(int x) { if (x < 0) return false; v = x; return true; }
    int get() const { return v; }
};
int main() {
    A a;
    a.set(-3);
    a.set(8);
    cout << a.get();
}`, options: ['-3', '5', '8', 'خطأ ترجمة'], answer: 2,
      explain: 'الأولى مرفوضة، والثانية تضبط القيمة على 8.', wrong: { 0: 'القيمة السالبة مرفوضة.', 1: 'هذه القيمة الأصلية قبل set(8).', 3: 'الكود سليم.' } },
    { type: 'error', q: 'ما المشكلة في سياق OOP؟', code: String.raw`class Account {
public:
    double balance;
    void withdraw(double x) { balance -= x; }
};`, options: ['الدالة withdraw خاطئة نحويًا', 'balance public فيمكن تجاوز أي قاعدة وتعديلها مباشرة', 'يجب أن يكون الـ class struct', 'لا توجد مشكلة'], answer: 1,
      explain: 'ما دام balance public فلا قيمة لحماية withdraw.', wrong: { 0: 'الصياغة سليمة.', 2: 'struct يبقى مكشوفًا افتراضيًا.', 3: 'المشكلة تصميمية.' } },
    { type: 'complete', q: 'أكمل: لمنع الوصول المباشر لـ <code>balance</code> نضعه في قسم ____.', accepted: ['private', 'Private'], explain: 'قسم <code>private</code> يمنع الوصول من خارج الـ class.' },
    { type: 'analysis', q: 'أضفنا قاعدة «حساب مجمّد» لنظام كبير. ما الأفضل؟', options: ['تعديل كل دالة تلمس الرصيد يدويًا', 'تعديل دوال class الحساب فقط لأن كل الوصول يمر عبرها', 'تجاهل القاعدة', 'نسخ الكود في كل مكان'], answer: 1,
      explain: 'حصر الوصول في الـ class يجعل التعديل في مكان واحد.', wrong: { 0: 'هذا هو عيب الأسلوب الإجرائي.', 2: 'لا تحقق المطلوب.', 3: 'يزيد التكرار والأخطاء.' } },
    { type: 'thinking', q: 'برنامج يحسب مجموع أرقام من ملف. الأنسب:', options: ['hierarchy من 10 classes', 'دالة أو دالتين إجرائيتين', 'نظام وراثة متعدد', 'استخدام virtual functions'], answer: 1,
      explain: 'المشكلة صغيرة بلا كيانات حالة، فالحل البسيط أفضل.', wrong: { 0: 'تعقيد غير مبرر.', 2: 'غير ضروري.', 3: 'غير ضروري.' } }
  ]
};
