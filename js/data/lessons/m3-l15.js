/* Module 03 — Lesson 15: Explicit Constructors */
window.LESSONS['m3-l15'] = {
  ar: 'الـ Constructors الصريحة (Explicit Constructors)',
  meta: { min: 45, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'تخيّل دالة <code>charge(Money m)</code> في نظام مدفوعات، وزميلًا يكتب <code>charge(5)</code> وهو يقصد خمسة دولارات، بينما الصنف يخزّن السنتات فيُحصَّل خمسة سنتات. الكود يُترجم بلا أي تحذير. لا أحد كتب <code>Money(5)</code>، ولا أحد طلب تحويلًا، ومع ذلك أنشأ المترجم كائن <code>Money</code> من الرقم <code>5</code> من تلقاء نفسه. هذا هو <strong>التحويل الضمني</strong> (<span class="en">implicit conversion</span>) عبر constructor، وهو ميزة صُمّمت لتجعل الكود أقصر، لكنها تجعل المترجم يخمّن نيتك، والتخمين خطأ في أحيان كثيرة.' },
      { t: 'p', h: 'الكلمة المحجوزة <code>explicit</code> تقول للمترجم: «لا تستعمل هذا الـ constructor إلا إذا كتب المبرمج اسم الصنف صراحة». في هذا الدرس نعرف أي constructors تُعدّ «محوِّلة»، وكيف تختلف <span class="en">copy-initialization</span> عن <span class="en">direct-initialization</span>، وأين يحدث التحويل الضمني دون أن نلاحظ (وسائط الدوال والإرجاع)، وكيف تتصرف الأقواس المعقوفة مع الصريح، ونلقي نظرة أولى على <code>explicit operator bool</code>. ونتبع قاعدة أن الأخطاء التي يعطيها المترجم تظهر في الأمثلة كتعليقات، فالكود المعروض للقراءة والتتبع ولا يُشغَّل في الموقع.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'تعريف الـ converting constructor: أي constructor يمكن استدعاؤه بوسيط واحد ولم يُعلَّم بـ <code>explicit</code>.',
        'التعرف على المواضع التي يحدث فيها التحويل الضمني: التهيئة بعلامة <code>=</code>، وتمرير الوسائط، و<code>return</code>، والمقارنات.',
        'كتابة <code>explicit</code> على الـ constructors بوسيط واحد ومعرفة أثره على كل صيغة تهيئة.',
        'التمييز بين <span class="en">copy-initialization</span> و<span class="en">direct-initialization</span> و<span class="en">list-initialization</span> وأيها يقبل الصريح.',
        'فهم قاعدة «تحويل واحد معرَّف من المستخدم» (<span class="en">one user-defined conversion</span>) ولماذا تفشل بعض الأسطر التي تبدو بريئة.',
        'معرفة أن <code>explicit</code> يؤثر أيضًا على الـ constructors متعددة المعاملات حين تُستعمل الأقواس المعقوفة بعلامة <code>=</code> أو في <code>return</code>.',
        'تقدير متى يكون التحويل الضمني مناسبًا ومتى يجب منعه.',
        'التعرف المبدئي على <code>explicit operator bool</code> وسبب وجوده.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'الـ constructor الذي يحوّل بصمت' },
      { t: 'def', term: 'Converting Constructor', h: 'أي constructor غير صريح يمكن استدعاؤه بوسيط واحد (إما لأنه يأخذ معاملًا واحدًا، أو لأن بقية معاملاته لها قيم افتراضية). يعطي المترجم إذنًا بتحويل قيمة من نوع المعامل إلى نوع الصنف <strong>تلقائيًا</strong>، أينما احتاج التعبير إلى كائن من هذا الصنف.' },
      { t: 'p', h: 'لنأخذ صنف أطوال بسيطًا. لاحظ أن <code>show</code> تتوقع <code>Meters</code> لكننا نمرر لها أرقامًا، ويقبل المترجم ذلك:' },
      { t: 'code', level: 'BASIC', title: 'التحويل الضمني: رقم يصير كائنًا', code: String.raw`#include <iostream>
using namespace std;

class Meters {
    double v_;
public:
    Meters(double v) : v_(v) { cout << "Meters(" << v_ << ")\n"; }
    double value() const { return v_; }
};

void show(Meters m) { cout << "length = " << m.value() << " m\n"; }

int main() {
    Meters a = 5;     // copy-initialization: int -> double -> Meters
    show(a);
    show(2.5);        // a double becomes a Meters silently
    show(7);          // so does an int
}`,
        output: "Meters(5)\nlength = 5 m\nMeters(2.5)\nlength = 2.5 m\nMeters(7)\nlength = 7 m",
        steps: ['<code>Meters(double)</code> يأخذ معاملًا واحدًا وليس صريحًا، فهو converting constructor.', 'في <code>Meters a = 5;</code> يحوّل المترجم <code>5</code> إلى <code>double</code> (تحويل قياسي) ثم يستدعي الـ constructor (تحويل معرَّف من المستخدم). الصيغة مسموحة لأنها تحتوي تحويلًا واحدًا معرَّفًا من المستخدم فقط.', 'في <code>show(2.5)</code> و<code>show(7)</code> يُنشأ <code>Meters</code> مؤقت ويُمرَّر إلى المعامل. لم يكتب أحد <code>Meters</code> في موضع الاستدعاء، ولا يعرف قارئ السطر أن كائنًا بُني هنا.'],
        why: 'السطر <code>show(7)</code> لا يخبر القارئ بالوحدة ولا بأن تحويلًا حدث. هذا مقبول في صنف يمثّل «الرقم نفسه»، لكنه مشكلة في صنف له معنى خاص مثل الطول أو المال.',
        notes: ['الدالة التي تأخذ <code>Meters</code> بالقيمة تُنشأ لها نسخة جديدة من الوسيط، وهنا تتكون النسخة مباشرة من الرقم دون نسخ إضافي (من C++17 يُلغى النسخ في هذه الحالة).'] },
      { t: 'h3', h: 'الحل: explicit' },
      { t: 'def', term: 'explicit', h: 'محدِّد يوضع قبل تعريف الـ constructor ويمنع استعماله في التحويلات الضمنية و<span class="en">copy-initialization</span>. يبقى الـ constructor صالحًا للاستدعاء حين يكتب المبرمج نوع الكائن بنفسه: <code>Meters(5)</code> أو <code>Meters m(5)</code> أو <code>static_cast&lt;Meters&gt;(5)</code>.' },
      { t: 'code', level: 'BASIC', title: 'نفس الصنف بعد إضافة explicit', code: String.raw`#include <iostream>
using namespace std;

class Meters {
    double v_;
public:
    explicit Meters(double v) : v_(v) { cout << "Meters(" << v_ << ")\n"; }
    double value() const { return v_; }
};

void show(Meters m) { cout << "length = " << m.value() << " m\n"; }

int main() {
    Meters a(5);                 // direct-initialization: allowed
    Meters b{2.5};               // direct-list-initialization: allowed
    Meters c = Meters(7);        // the type is written, then the temporary initializes c
    show(a);
    show(Meters(3));
    show(static_cast<Meters>(4));
    // Meters d = 5;             // error: conversion from 'int' to non-scalar type 'Meters' requested
    // show(2.5);                // error: could not convert '2.5' from 'double' to 'Meters'
    cout << c.value() + b.value() << "\n";
}`,
        output: "Meters(5)\nMeters(2.5)\nMeters(7)\nlength = 5 m\nMeters(3)\nlength = 3 m\nMeters(4)\nlength = 4 m\n9.5",
        steps: ['الأسطر الثلاثة الأولى تذكر <code>Meters</code> صراحة بصيغ مختلفة، وكلها مقبولة.', '<code>show(Meters(3))</code> و<code>show(static_cast&lt;Meters&gt;(4))</code> يكتبان التحويل بوضوح، فالقارئ يرى أن كائنًا يُبنى.', 'السطران المعلَّقان يشرحان الرفض: لا تحويل ضمني من <code>int</code> أو <code>double</code> إلى <code>Meters</code>.', 'الأرقام <code>7</code> و<code>2.5</code> جُمعت في السطر الأخير على الأعضاء المخزّنة فقط عبر <code>value()</code>.'],
        why: 'لم نفقد شيئًا من الصنف: كل الصيغ التي تُظهر نية المبرمج لا تزال تعمل. ما اختفى هو التحويل الذي يحدث دون أن يُكتب.',
        notes: ['رسالة الخطأ تختلف من مترجم لآخر، لكنها تقول دائمًا إن التحويل من النوع الأصلي إلى الصنف غير ممكن، ويذكر بعضها صراحة أن الـ constructor <code>explicit</code>.'] },
      { t: 'h3', h: 'ثلاث صيغ للتهيئة وما يقبله explicit' },
      { t: 'p', h: 'لفهم <code>explicit</code> يجب أن نميّز صيغ التهيئة، فالقاعدة تعتمد على الصيغة وليس على الكائن نفسه:' },
      { t: 'table', head: ['الصيغة', 'الاسم', 'يقبل الـ explicit؟'], rows: [
        ['<code>T x(5);</code>', 'تهيئة مباشرة <span class="en">direct-initialization</span>', 'نعم'],
        ['<code>T x{5};</code>', 'تهيئة مباشرة بقائمة <span class="en">direct-list-initialization</span>', 'نعم'],
        ['<code>T x = 5;</code>', 'تهيئة بالنسخ <span class="en">copy-initialization</span>', '<strong>لا</strong>'],
        ['<code>T x = {5};</code>', 'تهيئة بالنسخ بقائمة <span class="en">copy-list-initialization</span>', '<strong>لا</strong>'],
        ['<code>f(5)</code> مع معامل <code>T</code>', 'تهيئة المعامل بالنسخ', '<strong>لا</strong>'],
        ['<code>return 5;</code> في دالة تُرجع <code>T</code>', 'تهيئة القيمة المرجَعة بالنسخ', '<strong>لا</strong>'],
        ['<code>static_cast&lt;T&gt;(5)</code> و<code>T(5)</code>', 'تحويل صريح', 'نعم']
      ]},
      { t: 'callout', k: 'key', title: 'قاعدة الحفظ', h: 'الصيغ التي لا تكتب فيها اسم النوع بجانب القيمة (علامة <code>=</code>، الوسيط، <code>return</code>) هي صيغ التحويل الضمني، وهي التي يمنعها <code>explicit</code>. أما الصيغ التي تذكر النوع فمسموحة.' },
      { t: 'h3', h: 'متى يتساوى التنفيذ ومتى يختلف الحكم؟' },
      { t: 'p', h: 'لا يختلف الناتج بين <code>T x(5)</code> و<code>T x = 5</code> في وقت التشغيل من C++17: كلاهما ينتهي باستدعاء الـ constructor مرة واحدة بدون نسخ. الفرق في <strong>وقت الترجمة</strong>: المترجم في الصيغة الثانية يبحث عن تحويل ضمني، فلا يجد الـ constructor الصريح. وهذا الفرق هو ما يعطي <code>explicit</code> قيمته: لا يغيّر سلوك الكود الصحيح، يرفض الكود الذي لا يُظهر نية صاحبه.' },
      { t: 'code', level: 'BASIC', title: 'لا تشغّل هذا: كل الصيغ الممنوعة في سطور', code: String.raw`class Rect {
public:
    explicit Rect(int side);
};

void draw(Rect r);
Rect make() {
    // return 5;               // error: could not convert '5' from 'int' to 'Rect'
    return Rect(5);            // ok
}

int main() {
    Rect a(5);                 // ok: direct-initialization
    Rect b{5};                 // ok: direct-list-initialization
    // Rect c = 5;             // error: conversion from 'int' to non-scalar type 'Rect' requested
    // Rect d = {5};           // error: converting to 'Rect' from initializer list would use explicit constructor
    // draw(5);                // error: could not convert '5' from 'int' to 'Rect'
    draw(Rect(5));             // ok
    draw(static_cast<Rect>(5));// ok
}`,
        steps: ['كل سطر معلَّق يستعمل التحويل الضمني: علامة <code>=</code> أو وسيط دالة أو <code>return</code>.', 'كل سطر سليم يكتب اسم الصنف أو يستعمل <code>static_cast</code>.', 'الصنف هنا بلا تعريف للـ constructor لأن الغرض فحص أماكن القبول والرفض فقط.'],
        why: 'استعمل هذه القائمة كمرجع سريع: إذا كتبت قيمة حيث يُتوقع كائن ولم تكتب اسم الصنف، فأنت تطلب تحويلًا ضمنيًا.',
        notes: ['رسائل الخطأ المنقولة هنا مأخوذة من صياغة GCC. clang وMSVC يستعملان صياغات أخرى لكن المعنى واحد.'] }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'ما الصنف الذي يستحق التحويل الضمني؟' },
      { t: 'p', h: 'القاعدة المتبعة في المكتبات الجيدة: <strong>اجعل الـ constructor بوسيط واحد صريحًا افتراضيًا</strong>، واحذف <code>explicit</code> فقط إذا كان التحويل طبيعيًا ولا يفقد معلومات ولا يغيّر المعنى. ولهذا ترى في المكتبة القياسية:' },
      { t: 'ul', items: [
        '<code>std::string</code> يُبنى من <code>const char*</code> بلا <code>explicit</code>، لأن النص الحرفي «هو» نص، والتحويل طبيعي ويُستعمل في كل الكود.',
        '<code>std::vector&lt;int&gt;</code> يأخذ حجمًا في constructor <strong>صريح</strong>: <code>std::vector&lt;int&gt; v(5)</code> مقبول و<code>std::vector&lt;int&gt; v = 5;</code> مرفوض. فالرقم لا «يكون» متجهًا، بل هو عدد العناصر.',
        '<code>std::unique_ptr&lt;T&gt;</code> يأخذ المؤشر الخام في constructor صريح، لأن تحويل مؤشر إلى مالك له يعني نقل ملكية، ويجب أن يُكتب بوضوح.'
      ]},
      { t: 'p', h: 'والفكرة نفسها مفيدة لأصنافك: هل الرقم الذي أمامي «هو» كائن من هذا الصنف، أم مجرد معلومة تُستعمل لبنائه؟ الطول والمبلغ والمنفذ والرقم المعرِّف كلها أرقام لها «معنى» زائد، فبناؤها من رقم عادي يجب أن يكون مقصودًا.' },
      { t: 'h3', h: 'ثلاثة أخطار للتحويل الضمني' },
      { t: 'ol', items: [
        '<strong>تحويلات لا يتوقعها القارئ</strong>: <code>charge(5)</code> تبدو دالة تأخذ عددًا، بينما معاملها <code>Money</code>.',
        '<strong>اختيار دالة محمّلة غير مقصودة</strong>: إن وُجد صنفان يقبلان <code>int</code> ضمنيًا، ودالتان تحملان الاسم نفسه، فالاستدعاء قد يكون غامضًا (<span class="en">ambiguous</span>) أو يختار دالة لم تفكر بها.',
        '<strong>عمليات غير مقصودة</strong>: عامل مقارنة أو جمع معرَّف للصنف يصبح صالحًا للأرقام، فتُقارَن قيم ذات وحدات مختلفة بلا أي إنذار.'
      ]},
      { t: 'code', level: 'INTERMEDIATE', title: 'لا تشغّل هذا: غموض بين صنفين يقبلان int', code: String.raw`struct Celsius    { Celsius(int d); };
struct Fahrenheit { Fahrenheit(int d); };

void heat(Celsius c);
void heat(Fahrenheit f);

int main() {
    // heat(30);               // error: call of overloaded 'heat(int)' is ambiguous
    heat(Celsius(30));         // clear
}`,
        steps: ['كل من <code>Celsius</code> و<code>Fahrenheit</code> يقبل <code>int</code> ضمنيًا، وكل تحويل منهما من الرتبة نفسها، فلا يفضل المترجم أحدهما.', 'الاستدعاء الصريح يحل الغموض.'],
        why: 'هنا اكتشفنا المشكلة لأن المترجم لم يجد ترجيحًا. لو كان أحد الصنفين فقط يقبل <code>int</code> ضمنيًا لاختاره المترجم بصمت، وقد يكون ذلك غير ما أردت.',
        notes: ['لو كان الـ constructor في كل صنف <code>explicit</code> لما دخل أي منهما في ترشيح الاستدعاء <code>heat(30)</code>، ولظهر خطأ «لا توجد دالة مطابقة»، وهو أوضح وأصدق.'] },
      { t: 'h3', h: 'تحويل واحد معرَّف من المستخدم فقط' },
      { t: 'p', h: 'القاعدة التي تفسّر أخطاء محيّرة: يسمح المترجم في التحويل الضمني بسلسلة تحتوي <strong>تحويلًا قياسيًا</strong> (مثل <code>int</code> إلى <code>double</code>) ثم <strong>تحويلًا واحدًا معرَّفًا من المستخدم</strong> (constructor أو دالة تحويل) ثم تحويلًا قياسيًا آخر. أما تحويلان معرَّفان من المستخدم في السلسلة نفسها فلا يسمح بهما. مثال شهير: <code>const char*</code> إلى <code>std::string</code> (تحويل معرَّف) ثم إلى صنفك (تحويل معرَّف ثانٍ).' },
      { t: 'h3', h: 'الأقواس المعقوفة والـ constructors متعددة المعاملات' },
      { t: 'p', h: 'الظن الشائع أن <code>explicit</code> يخص constructors الوسيط الواحد. لكن منذ C++11 صار له أثر على أي constructor يُستدعى بقائمة بين أقواس معقوفة في سياق <span class="en">copy-list-initialization</span>: <code>T x = {1, 2};</code> أو <code>return {1, 2};</code> أو <code>f({1, 2})</code>. إن كان الـ constructor الذي يطابق <code>(int, int)</code> صريحًا فكل هذه الصيغ مرفوضة، وتبقى <code>T x(1, 2)</code> و<code>T x{1, 2}</code> و<code>T{1, 2}</code>.' },
      { t: 'code', level: 'INTERMEDIATE', title: 'صريح وغير صريح بوسيطين', code: String.raw`#include <iostream>
using namespace std;

struct Open {
    int x, y;
    Open(int x_, int y_) : x(x_), y(y_) {}
};
struct Closed {
    int x, y;
    explicit Closed(int x_, int y_) : x(x_), y(y_) {}
};

Open   makeOpen()   { return {1, 2}; }            // copy-list-initialization
Closed makeClosed() { return Closed{5, 6}; }      // the type must be written

void useOpen(Open p)     { cout << "Open "   << p.x << "," << p.y << "\n"; }
void useClosed(Closed p) { cout << "Closed " << p.x << "," << p.y << "\n"; }

int main() {
    Open a = {3, 4};
    useOpen(a);
    useOpen({7, 8});
    useOpen(makeOpen());

    Closed c1(1, 2);
    Closed c2{3, 4};
    useClosed(c1);
    useClosed(c2);
    useClosed(Closed{9, 10});
    useClosed(makeClosed());
    // Closed c3 = {1, 2};        // error: converting to 'Closed' from initializer list would use explicit constructor
    // useClosed({1, 2});         // error: same reason
    // Closed make() { return {5, 6}; }   // error: same reason
}`,
        output: "Open 3,4\nOpen 7,8\nOpen 1,2\nClosed 1,2\nClosed 3,4\nClosed 9,10\nClosed 5,6",
        steps: ['<code>Open</code> يقبل <code>{3, 4}</code> في ثلاثة أماكن: التهيئة بعلامة <code>=</code> والوسيط و<code>return</code>.', '<code>Closed</code> يقبل <code>(1, 2)</code> و<code>{3, 4}</code> ثم <code>Closed{9, 10}</code>، أي كل صيغة تُظهر النوع أو تستعمل التهيئة المباشرة.', 'الأسطر الثلاثة المعلَّقة هي الصيغ التي ترفضها قاعدة <span class="en">copy-list-initialization</span> حين يكون الـ constructor الذي ستختاره صريحًا.'],
        why: 'هذه نقطة تختلف عن الوسيط الواحد: لا يوجد هنا «تحويل من رقم»، لكن <code>explicit</code> يمنع أن تُكتب القائمة وحدها فيُستنتج النوع منها. لهذا تضع كثير من المكتبات <code>explicit</code> على constructors متعددة المعاملات التي لا يُستحسن أن تُبنى من قائمة مجردة.',
        notes: ['ما يُكتب بعد <code>return</code> أو في موضع الوسيط يُسمّى قائمة تهيئة مجرّدة، ولا يُعرف نوعها إلا من السياق، لذلك سُمّيت الصيغة «تهيئة بالنسخ».', 'من C++20 يمكن كتابة <code>explicit(شرط)</code> لجعل الصراحة مشروطة. في هذا الدرس نلتزم بـ C++17.'] },
      { t: 'h3', h: 'تحويلات تظهر في المقارنات' },
      { t: 'p', h: 'عامل المقارنة الذي يأخذ الكائنين بالقيمة أو بمرجع ثابت يقبل تلقائيًا أي قيمة تتحول ضمنيًا، لذلك قد تُقارَن الأنواع الخاطئة. الصنف الذي يهمه المنطق يجب أن يمنع هذا حتى لا يتحول <code>price == 3</code> إلى مقارنة سنتات بدولارات.' },
      { t: 'code', level: 'INTERMEDIATE', title: 'الخطأ الصامت: مقارنة ودفع بالوحدة الخطأ', code: String.raw`#include <iostream>
using namespace std;

class Money {
    long cents_;
public:
    Money(long cents) : cents_(cents) {}                     // implicit: the problem
    long cents() const { return cents_; }
    friend bool operator==(Money a, Money b) { return a.cents_ == b.cents_; }
};

void charge(Money m) { cout << "charging " << m.cents() << " cents\n"; }

int main() {
    Money price(300);              // three dollars, stored as cents
    charge(5);                     // the caller thought: five dollars
    if (price == 3)                // the caller thought: three dollars
        cout << "price is 3\n";
    else
        cout << "price is not 3\n";
}`,
        output: "charging 5 cents\nprice is not 3",
        steps: ['<code>charge(5)</code> يُحوِّل <code>5</code> إلى <code>Money(5)</code>، أي خمسة سنتات.', '<code>price == 3</code> تُحوَّل فيها <code>3</code> إلى <code>Money(3)</code> فتُقارَن 300 مع 3، والنتيجة <code>false</code>.', 'لا يظهر أي تحذير، ولا يوجد فرق ظاهر بين هذا الكود والكود الصحيح.'],
        why: 'لو كتبنا <code>explicit Money(long cents)</code> لرفض المترجم السطرين، ولاضطر الكاتب إلى <code>charge(Money(500))</code> و<code>price == Money(300)</code>، وكل منهما يُظهر الوحدة التي في ذهنه.',
        notes: ['حل أفضل في الأنظمة الحقيقية: دوال مصنِّعة بأسماء واضحة مثل <code>Money::fromDollars(5)</code> و<code>Money::fromCents(5)</code> تجعل الوحدة جزءًا من الاسم. نفعل ذلك في الدرس القادم بأسلوب آخر.'] },
      { t: 'h3', h: 'الصنف مقابل الدالة المحوِّلة: <code>operator bool</code> نظرة أولى' },
      { t: 'p', h: 'التحويل الضمني لا يأتي من الـ constructors فقط. الصنف يستطيع أن يعرّف <strong>دالة تحويل</strong> (<span class="en">conversion function</span>) إلى نوع آخر، مثل <code>operator bool() const</code>. لو كانت ضمنية تصير مصدر التحويلات الصامتة نفسها: يصبح الكائن عددًا في عمليات الجمع والمقارنة. الحل هو <code>explicit operator bool</code>: يعمل فقط في <strong>السياقات الشرطية</strong> (<code>if</code> و<code>while</code> و<code>!</code> و<code>&&</code> و<code>||</code> وشرط <code>?:</code>)، ويحتاج <code>static_cast&lt;bool&gt;</code> في غيرها. نعود لتفاصيل دوال التحويل في الدرس التالي.' },
      { t: 'code', level: 'ADVANCED', title: 'explicit operator bool مقابل الضمني', code: String.raw`#include <iostream>
using namespace std;

class Handle {
    int id_;
public:
    explicit Handle(int id) : id_(id) {}
    explicit operator bool() const { return id_ != 0; }
};

struct SloppyHandle {
    int id_;
    SloppyHandle(int id) : id_(id) {}
    operator bool() const { return id_ != 0; }        // implicit
};

int main() {
    Handle h(7), none(0);
    if (h) cout << "h is valid\n";
    if (!none) cout << "none is invalid\n";
    bool ok = static_cast<bool>(h);
    cout << "ok=" << ok << "\n";
    cout << (h && !none ? "both conditions hold\n" : "no\n");
    // bool b = h;                 // error: cannot convert 'Handle' to 'bool' in initialization
    // int  n = h + 1;             // error: no match for 'operator+'
    // if (h == none) {}           // error: no match for 'operator=='

    SloppyHandle s1(7), s2(9);
    cout << "sloppy equal? " << (s1 == s2) << "\n";   // both become bool true
    cout << "sloppy sum: " << (s1 + 1) << "\n";       // bool 1 plus 1
}`,
        output: "h is valid\nnone is invalid\nok=1\nboth conditions hold\nsloppy equal? 1\nsloppy sum: 2",
        steps: ['<code>if (h)</code> و<code>!none</code> و<code>h && !none</code> كلها سياقات شرطية، فيعمل <code>explicit operator bool</code>.', 'خارج الشرط (التهيئة <code>bool b = h;</code>، والجمع، والمقارنة بين كائنين) يُرفض الكود، وإن أردنا القيمة كتبنا <code>static_cast&lt;bool&gt;(h)</code>.', '<code>SloppyHandle</code> يُترجم كل ذلك: <code>s1 == s2</code> يحوّل كلًّا منهما إلى <code>true</code> فيتساويان رغم اختلاف الرقمين، و<code>s1 + 1</code> تعطي <code>2</code>.'],
        why: 'المقارنة بين <code>7</code> و<code>9</code> أعطت «متساوٍ» لأن المقارنة جرت على قيمتين منطقيتين. هذه من أشهر الأسباب التي جعلت المعيار يضيف <code>explicit</code> على دوال التحويل في C++11.',
        notes: ['السياق الشرطي لا يحتاج <code>static_cast</code>، وهذا يُسمّى <span class="en">contextual conversion to bool</span>. هو الاستثناء الذي يجعل <code>explicit operator bool</code> مريحًا في الاستعمال اليومي.'] },
      { t: 'h3', h: 'متى نترك التحويل ضمنيًا عن قصد' },
      { t: 'p', h: 'للتحويل الضمني استعمالات مشروعة: حين يكون الصنف «غلافًا» حقيقيًا لقيمة من نوع أبسط، ويريد المستخدم كتابة التعبيرات الرياضية كما تُكتب على الورق. الكسر مثال جيد: <code>half + 1</code> و<code>2 + half</code> يجب أن تعملا. نلاحظ أن عامل الجمع هنا دالة صديقة غير عضوة، فيمكن أن يكون الوسيط الأيسر عددًا أيضًا.' },
      { t: 'code', level: 'ADVANCED', title: 'تحويل ضمني مقصود: كسر يقبل الأعداد الصحيحة', code: String.raw`#include <iostream>
using namespace std;

class Fraction {
    int num_, den_;
public:
    Fraction(int n = 0, int d = 1) : num_(n), den_(d) {}   // also converts from int
    friend Fraction operator+(Fraction a, Fraction b) {
        return Fraction(a.num_ * b.den_ + b.num_ * a.den_, a.den_ * b.den_);
    }
    void print() const { cout << num_ << "/" << den_ << "\n"; }
};

int main() {
    Fraction half(1, 2);
    Fraction r1 = half + 1;      // 1 -> Fraction(1, 1)
    Fraction r2 = 2 + half;      // works because operator+ is not a member
    r1.print();
    r2.print();
}`,
        output: "3/2\n5/2",
        steps: ['<code>Fraction(int n = 0, int d = 1)</code> يمكن استدعاؤه بوسيط واحد، فهو converting constructor رغم أن له معاملين.', '<code>half + 1</code> تصير <code>half + Fraction(1, 1)</code> فتعطي <code>(1*1 + 1*2) / (2*1) = 3/2</code>.', '<code>2 + half</code> تصير <code>Fraction(2, 1) + half</code> فتعطي <code>5/2</code>. لو كان العامل دالة عضوة لما عملت هذه الصيغة، لأن الوسيط الأيسر لا يخضع للتحويل.'],
        why: 'هنا التحويل «طبيعي»: الرقم <code>1</code> هو الكسر <code>1/1</code>، ولا تضيع معلومة ولا يتغير المعنى. هذا الفرق بين الكسر والـ <code>Money</code> السابق: الكسر لا وحدات له.',
        notes: ['الكسر المطبوع غير مبسّط، والمثال لا يتعلق بالتبسيط.', 'المعاملات الافتراضية تجعل constructor بمعاملين converting constructor أيضًا، فلا تغفل عنها عند مراجعة الصنف.'] },
      { t: 'h3', h: 'كيف يعمل مع <code>std::string</code> تحديدًا' },
      { t: 'code', level: 'ADVANCED', title: 'تحويلان معرَّفان لا يجتمعان', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Tag {
    string text;
    Tag(const string& t) : text(t) {}          // implicit, from std::string
};

void show(const Tag& t) { cout << "[" << t.text << "]\n"; }

int main() {
    string s = "alpha";
    show(s);                    // std::string -> Tag: one user-defined conversion
    show(Tag("beta"));          // direct-init: "beta" -> std::string for the parameter
    Tag t("gamma");
    show(t);
    show(string("delta"));
    // show("epsilon");         // error: const char[8] -> std::string -> Tag needs two user-defined conversions
    // Tag u = "zeta";          // error: same reason
}`,
        output: "[alpha]\n[beta]\n[gamma]\n[delta]",
        steps: ['<code>show(s)</code> يحتاج تحويلًا واحدًا معرَّفًا (<code>string</code> إلى <code>Tag</code>) فيُقبل.', '<code>Tag("beta")</code> تهيئة مباشرة: المطلوب هنا تحويل واحد فقط وهو <code>const char*</code> إلى <code>string</code> لربطه بمعامل الـ constructor.', '<code>show("epsilon")</code> يحتاج <code>const char*</code> إلى <code>string</code> ثم <code>string</code> إلى <code>Tag</code>، أي تحويلين معرَّفين، فيُرفض.'],
        why: 'هذا السبب في أن أسطرًا تبدو متشابهة تنجح أحيانًا وتفشل أحيانًا. وإضافة <code>explicit</code> لا تغيّر هذه القاعدة، لكنها تقلل عدد المواضع التي تحتاج أن تتذكر فيها هذا القيد.',
        notes: ['من يحتاج الصيغة <code>show("epsilon")</code> يمكنه إضافة constructor ثانٍ من <code>const char*</code> إلى <code>Tag</code>، فيصير التحويل واحدًا.'] }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm3g-explicit', title: 'ما الذي يمنعه explicit وما الذي يتركه؟', cap: 'نفس الـ constructor <code>Rect(int)</code> بدون <code>explicit</code> ومعه: الصيغ الأربع التي لا تذكر النوع بجانب القيمة هي وحدها التي تتغير.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'INTERMEDIATE', title: 'مَن يُنشأ ومتى يُهدم؟ عدّ الاستدعاءات', code: String.raw`#include <iostream>
using namespace std;

struct Tracer {
    int id;
    Tracer(int i) : id(i) { cout << "ctor " << id << "\n"; }
    ~Tracer()             { cout << "dtor " << id << "\n"; }
};

void take(Tracer t) { cout << "in take " << t.id << "\n"; }

int main() {
    Tracer a(1);         // direct-initialization
    Tracer b = 2;        // copy-initialization: same cost in C++17
    take(3);             // the parameter is initialized from 3
    cout << "end of main\n";
}`,
        output: "ctor 1\nctor 2\nctor 3\nin take 3\ndtor 3\nend of main\ndtor 2\ndtor 1",
        steps: ['<code>a</code> و<code>b</code> يظهر لكل منهما <code>ctor</code> واحد، لا فرق في وقت التشغيل بين الصيغتين.', '<code>take(3)</code> يبني المعامل مباشرة من <code>3</code>، ثم يُهدم عند انتهاء الدالة. التحويل الضمني لا يضيف عملية نسخ.', 'الهدم بترتيب عكسي لإنشاء المتغيرات المحلية: <code>b</code> ثم <code>a</code>.'],
        why: 'كل ما يفعله <code>explicit</code> أنه يرفض بعض الأسطر عند الترجمة. لا يغيّر عدد الاستدعاءات في الأسطر التي يقبلها، فهو بلا تكلفة في وقت التشغيل.',
        notes: ['قبل C++17 كان بإمكان المترجم أن يولّد نسخة إضافية في <code>Tracer b = 2;</code> ويشترط أن يكون copy/move constructor متاحًا حتى لو حُذفت. ومن C++17 لا يُشترط ذلك في هذه الحالة.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'واجهة اتصال: منفذ ومهلة بأنواع منفصلة', code: String.raw`#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

class Port {
    int value_;
public:
    explicit Port(int v) : value_(v) {
        if (v < 1 || v > 65535)
            throw invalid_argument("port out of range: " + to_string(v));
    }
    int value() const { return value_; }
};

class Timeout {
    int ms_;
public:
    explicit Timeout(int ms) : ms_(ms) {}
    int ms() const { return ms_; }
};

void connectTo(const string& host, Port p, Timeout t) {
    cout << "connect " << host << ":" << p.value()
         << " timeout=" << t.ms() << "ms\n";
}

int main() {
    connectTo("localhost", Port(8080), Timeout(2000));
    connectTo("localhost", Port{443}, Timeout{500});
    // connectTo("localhost", 2000, 8080);   // error: cannot convert 'int' to 'Port'
    try {
        connectTo("localhost", Port(70000), Timeout(500));
    } catch (const invalid_argument& e) {
        cout << "rejected: " << e.what() << "\n";
    }
}`,
        output: "connect localhost:8080 timeout=2000ms\nconnect localhost:443 timeout=500ms\nrejected: port out of range: 70000",
        steps: ['كل من <code>Port</code> و<code>Timeout</code> يلف عددًا صحيحًا بمعنى مختلف، و<code>explicit</code> يمنع بناءهما من <code>int</code> حرّ.', 'السطر المعلَّق كان سيمرّ لو كانت المعاملات <code>int</code> عادية: يضع المهلة مكان المنفذ وبالعكس. الآن يرفضه المترجم لأن <code>2000</code> ليس <code>Port</code>.', 'التحقق من المدى في constructor <code>Port</code> مكانه الوحيد. وأي منفذ خارج المدى يُرمى كاستثناء قبل أن تبدأ الدالة.'],
        why: 'الصنف يحمل رقمًا واحدًا، لكن <code>explicit</code> يجعل كتابة النوع إلزامية في موضع الاستدعاء، فيقرأ القارئ <code>Port(8080)</code> و<code>Timeout(2000)</code> ولا يحتاج لمراجعة تعريف الدالة.',
        notes: ['المنفذ الصالح في بروتوكولات TCP وUDP عدد من 1 إلى 65535 بحكم تمثيله في 16 بتًا (الصفر محجوز). والقيم في الأمثلة للتوضيح فقط.', 'استعملنا الصيغتين <code>Port(8080)</code> و<code>Port{443}</code> لإظهار أن كلتيهما مقبولة.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'مقارنة بين constructor ضمني وصريح', head: ['', 'بدون <code>explicit</code>', 'مع <code>explicit</code>'], rows: [
        ['<code>T x(5);</code>', 'مسموح', 'مسموح'],
        ['<code>T x = 5;</code>', 'مسموح (تحويل ضمني)', 'خطأ ترجمة'],
        ['تمرير <code>5</code> لمعامل من النوع <code>T</code>', 'مسموح', 'خطأ ترجمة'],
        ['<code>return 5;</code> في دالة تُرجع <code>T</code>', 'مسموح', 'خطأ ترجمة'],
        ['<code>T x = {1, 2};</code> لـ constructor بمعاملين', 'مسموح', 'خطأ ترجمة'],
        ['<code>static_cast&lt;T&gt;(5)</code>', 'مسموح', 'مسموح'],
        ['<code>x == 5</code> بدالة مقارنة تأخذ <code>T</code>', 'مسموح، والرقم يُحوَّل', 'خطأ إلا إن عرّفت مقارنة بالرقم'],
        ['مثال من المكتبة القياسية', '<code>std::string</code> من <code>const char*</code>', '<code>std::vector</code> من الحجم، و<code>std::unique_ptr</code> من المؤشر'],
        ['مناسب حين', 'الرقم «هو» الكائن بلا فقد معنى', 'الرقم معلومة لبناء الكائن وله معنى إضافي']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'bank', t: 'مبالغ وعملات', h: 'صنف <code>Money</code> يخزّن السنتات: <code>explicit</code> يمنع <code>charge(5)</code> وقراءتها كدولارات أو كسنتات. الكاتب يختار <code>Money::fromCents</code> أو <code>Money(500)</code> علنًا.' },
        { ic: 'network', t: 'منافذ وعناوين', h: 'الأرقام <code>8080</code> و<code>2000</code> لا تقول لك شيئًا. أصناف <code>Port</code> و<code>Timeout</code> الصريحة تمنع قلب ترتيب المعاملات دون أن ينتبه أحد.' },
        { ic: 'cpu', t: 'مؤشرات ومقابض الموارد', h: 'المقبض الذي يملك مواردًا يُبنى من مؤشر خام بصيغة صريحة، لأن البناء هو لحظة انتقال الملكية ويجب أن تظهر في الكود.' },
        { ic: 'shapes', t: 'رياضيات طبيعية', h: 'كسور وأعداد مركبة ومتجهات يُسمح فيها بتحويل ضمني من العدد، لأن <code>1</code> هو <code>1/1</code> فعلًا، وتُكتب العمليات كما في الورق.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Buffer {
    size_t size_;
public:
    Buffer(size_t n) : size_(n) {}      // ✗ ضمني
};
void print(const Buffer& b);

int main() {
    Buffer b = 10;       // يُترجم: ما معنى «10» هنا؟
    print(10);           // وهذا أيضًا
}`, why: 'الرقم <code>10</code> يتحول إلى كائن <code>Buffer</code> بلا أي تنبيه. القارئ لا يعرف إن كان حجمًا أو محتوى أو شيئًا آخر. هذا ما تجنبته المكتبة القياسية حين جعلت constructor حجم <code>std::vector</code> صريحًا.', right: String.raw`class Buffer {
    size_t size_;
public:
    explicit Buffer(size_t n) : size_(n) {}   // ✓
};
void print(const Buffer& b);

int main() {
    Buffer b(10);        // ✓ النية واضحة
    print(Buffer(10));   // ✓
}`, avoid: 'اجعل كل constructor بوسيط واحد صريحًا ما لم تكن تريد التحويل فعلًا وبوعي.' },
      { wrong_label: 'x', t: 'fix', wrong: String.raw`struct Pt {
    int x, y;
    explicit Pt(int a, int b) : x(a), y(b) {}
};

Pt origin() {
    return {0, 0};            // ✗ copy-list-initialization
}`, why: 'الصنف صريح، والقائمة المجردة <code>{0, 0}</code> في <code>return</code> تحتاج تحويلًا ضمنيًا إلى <code>Pt</code>. المترجم يرفض: <em>converting to \'Pt\' from initializer list would use explicit constructor</em>.', right: String.raw`Pt origin() {
    return Pt{0, 0};          // ✓ النوع مكتوب
}`, avoid: 'عند <code>explicit</code> اكتب اسم النوع في <code>return</code> ومعاملات الدوال وعند التهيئة بعلامة <code>=</code>.' },
      { t: 'fix', wrong: String.raw`struct Tag {
    std::string text;
    Tag(const std::string& t) : text(t) {}
};

Tag t = "hello";              // ✗ تحويلان معرَّفان`, why: 'من <code>const char*</code> إلى <code>std::string</code> تحويل معرَّف، ومن <code>std::string</code> إلى <code>Tag</code> تحويل معرَّف آخر. المترجم يسمح بتحويل واحد معرَّف فقط، فيرفض السطر.', right: String.raw`Tag t("hello");               // ✓ تهيئة مباشرة
Tag u = Tag("hello");         // ✓
Tag v = std::string("hello"); // ✓ تحويل واحد`, avoid: 'عندما تفشل تهيئة بالنسخ بلا سبب ظاهر فعُدّ التحويلات المعرَّفة التي تمر بها. الأسهل أن تحوّل إلى تهيئة مباشرة.' },
      { t: 'fix', wrong: String.raw`class Stream {
public:
    operator bool() const;     // ✗ ضمني
};

Stream a, b;
bool same = (a == b);          // يُترجم: يقارن قيمتين منطقيتين
int n = a + 3;                 // ويُترجم أيضًا`, why: 'دالة التحويل الضمنية تعطي الكائن كل خصائص <code>bool</code> والأعداد: المقارنة والجمع والإزاحة. كل ذلك بلا أي معنى للصنف.', right: String.raw`class Stream {
public:
    explicit operator bool() const;   // ✓
};

Stream a, b;
if (a) { /* ok */ }
// bool same = (a == b);   // خطأ ترجمة: لا يوجد operator==`, avoid: 'استعمل <code>explicit operator bool</code> دائمًا، فهو يعمل في الشروط ويُمنع في كل ما سواها.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'اكتب <code>explicit</code> على كل constructor يُستدعى بوسيط واحد، واحذفه فقط حين تقرر أن التحويل الضمني جزء مقصود من تصميم الصنف.',
        'اسأل نفسك: هل الرقم أو النص الذي أمامي «هو» كائن من الصنف دون فقد معنى؟ إن كان لا فاجعل الـ constructor صريحًا.',
        'لا تنسَ الـ constructors التي لها معاملات إضافية بقيم افتراضية، فهي أيضًا تُستدعى بوسيط واحد وتحوِّل ضمنيًا.',
        'أضف <code>explicit</code> على constructors متعددة المعاملات التي لا تريد أن تُبنى من قائمة مجردة في <code>return</code> أو وسيط دالة.',
        'استعمل التهيئة المباشرة (<code>T x(5)</code> و<code>T x{5}</code>) عندما تعمل مع أصناف صريحة، فهي الصيغة التي تُظهر النية.',
        'اجعل دوال التحويل إلى <code>bool</code> صريحة: <code>explicit operator bool</code>.',
        'إن كان التحويل الضمني مقصودًا (كسر من عدد) فاجعل عوامل الجمع والمقارنة دوال غير عضوة لتعمل في الاتجاهين.',
        'للأنواع التي تحمل وحدات (مال، طول، منفذ) اجعل النوع نفسه يقول المعنى، ولا تستعمل <code>int</code> و<code>double</code> عارية في واجهات الدوال.',
        'عند ظهور رسالة «لا يمكن التحويل» لا تحذف <code>explicit</code> لتسكت المترجم. اكتب اسم الصنف في الاستدعاء، فهذا ما أرادته القاعدة.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'الـ constructor الذي يُستدعى بوسيط واحد ولم يُعلَّم <code>explicit</code> هو converting constructor، ويُستعمل في التحويلات الضمنية.',
        'يحدث التحويل الضمني في التهيئة بعلامة <code>=</code> وفي تمرير الوسائط وفي <code>return</code> وفي العوامل.',
        '<code>explicit</code> يمنع هذه المواضع، ويبقي <code>T x(5)</code> و<code>T x{5}</code> و<code>T(5)</code> و<code>static_cast&lt;T&gt;(5)</code>.',
        'من C++17 لا فرق في عدد استدعاءات الـ constructor بين <code>T x(5)</code> و<code>T x = 5</code>. الفرق في وقت الترجمة فقط.',
        'التحويل الضمني يسمح بتحويل واحد معرَّف من المستخدم في السلسلة، ولهذا يفشل <code>Tag t = "hello"</code> حين يكون <code>Tag</code> مبنيًا من <code>std::string</code>.',
        '<code>explicit</code> على constructor متعدد المعاملات يمنع <code>T x = {1, 2}</code> و<code>return {1, 2}</code> ووسيطًا بقائمة مجردة.',
        'يُبقي المصممون التحويل الضمني حين يكون طبيعيًا وبلا فقد معنى (<code>std::string</code> من <code>const char*</code>، وكسر من عدد صحيح).',
        '<code>explicit operator bool</code> يسمح بالاستعمال في الشروط وحدها ويمنع المقارنة والجمع الخاطئين.'
      ]}
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الـ <code>explicit</code> يغلق باب التحويل الضمني الذي يمر عبر constructor الصنف، لكنه لا يحمي من كل شيء. فالتحويلات القياسية بين الأنواع الأساسية (من <code>double</code> إلى <code>int</code>، ومن <code>bool</code> إلى <code>int</code>، ومن <code>char</code> إلى <code>int</code>) ما زالت تعمل عند استدعاء constructor، ودوال التحويل <code>operator T</code> ما زالت تحتاج دراسة. في الدرس القادم نتعلم <strong>منع التحويلات الضمنية غير المرغوبة</strong> (<span class="en">Preventing Unwanted Implicit Conversions</span>) بحذف الـ overloads بـ <code>= delete</code> والاستفادة من حماية الأقواس المعقوفة من التضييق (<span class="en">narrowing</span>) وبأصناف تغلف القيم الخام.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب الصنف <code>Celsius</code> بعضو <code>double</code> وconstructor صريح يأخذ الدرجة، ودالة <code>value()</code>. ثم اكتب <code>void report(Celsius c)</code> تطبع <code>temp = القيمة C</code>. أنشئ <code>Celsius a(25);</code> ومرّره، ثم مرّر <code>Celsius(30.5)</code> مباشرة. اذكر الناتج، وأي سطر سيُرفض لو كتبت <code>report(18.0);</code>؟',
      hint: 'الاستدعاء <code>report(18.0)</code> يحتاج تحويلًا ضمنيًا من <code>double</code> إلى <code>Celsius</code>.',
      solution: { h: 'الناتج: <code>temp = 25 C</code> ثم <code>temp = 30.5 C</code>. السطر <code>report(18.0);</code> يُرفض لأن الـ constructor صريح، فلا يُستعمل في تهيئة المعامل بالنسخ.', code: String.raw`#include <iostream>
using namespace std;

class Celsius {
    double deg_;
public:
    explicit Celsius(double d) : deg_(d) {}
    double value() const { return deg_; }
};

void report(Celsius c) { cout << "temp = " << c.value() << " C\n"; }

int main() {
    Celsius a(25);
    report(a);
    report(Celsius(30.5));
    // report(18.0);   // error: could not convert '18.0' from 'double' to 'Celsius'
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'عندك <code>int area(int w, int h)</code> ويُستدعى خطأً بـ <code>area(h, w)</code> دون أن يلاحظ أحد. أنشئ صنفين صريحين <code>Width</code> و<code>Height</code> (كل منهما يلف <code>int</code> ويُظهره عبر <code>get()</code>) واجعل الدالة <code>int area(Width w, Height h)</code>. استدعها بـ <code>area(Width(4), Height(3))</code> وسجّل ناتجها، ثم اشرح ما الذي يحدث إن كتبت <code>area(Height(3), Width(4))</code> وإن كتبت <code>area(4, 3)</code>.',
      hint: 'كل من <code>Width</code> و<code>Height</code> نوع مستقل، ولا تحويل بينهما، ولا تحويل ضمني من <code>int</code> إلى أي منهما.',
      solution: { h: 'الناتج <code>area = 12</code>. الاستدعاءان الآخران يُرفضان عند الترجمة: الأول لأن <code>Height</code> ليس <code>Width</code> ولا يمكن تحويله إليه، والثاني لأن <code>int</code> لا يُحوَّل ضمنيًا إلى أيٍّ منهما.', code: String.raw`#include <iostream>
using namespace std;

class Width {
    int v_;
public:
    explicit Width(int v) : v_(v) {}
    int get() const { return v_; }
};

class Height {
    int v_;
public:
    explicit Height(int v) : v_(v) {}
    int get() const { return v_; }
};

int area(Width w, Height h) { return w.get() * h.get(); }

int main() {
    cout << "area = " << area(Width(4), Height(3)) << "\n";
    // area(Height(3), Width(4));   // error: no conversion between the two types
    // area(4, 3);                  // error: could not convert '4' from 'int' to 'Width'
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'اكتب الصنف <code>Slot</code> الذي يحمل فهرسًا <code>int</code>. اجعل الـ constructor <code>explicit Slot(int i = -1)</code> و<code>explicit operator bool() const</code> ترجع <code>true</code> إذا كان الفهرس غير سالب، ودالة <code>index()</code>. اكتب <code>Slot find(const int* a, int n, int v)</code> تُرجع <code>Slot(i)</code> لموضع القيمة أو <code>Slot()</code> إن لم توجد. جرّب على المصفوفة <code>{4, 8, 15}</code> بالبحث عن 8 ثم 9 واطبع <code>found at 1</code> أو <code>not found</code> بحسب الحالة، دون أن تكتب أي <code>static_cast</code> أو مقارنة.',
      hint: 'استعمل <code>if (auto s = find(...))</code> أو خزّن النتيجة في متغير ثم اختبره في <code>if</code> مباشرة، فهو سياق شرطي.',
      solution: { h: 'الناتج: <code>found at 1</code> ثم <code>not found</code>. الدالة تُرجع <code>Slot(i)</code> و<code>Slot()</code> بصيغ تذكر النوع، فتقبلها الـ constructors الصريحة. والشرط <code>if (s)</code> سياق شرطي فيعمل <code>explicit operator bool</code> بلا cast.', code: String.raw`#include <iostream>
using namespace std;

class Slot {
    int idx_;
public:
    explicit Slot(int i = -1) : idx_(i) {}
    explicit operator bool() const { return idx_ >= 0; }
    int index() const { return idx_; }
};

Slot find(const int* a, int n, int v) {
    for (int i = 0; i < n; ++i)
        if (a[i] == v) return Slot(i);
    return Slot();
}

int main() {
    const int data[] = {4, 8, 15};
    for (int target : {8, 9}) {
        Slot s = find(data, 3, target);
        if (s) cout << "found at " << s.index() << "\n";
        else   cout << "not found\n";
    }
}` } }
  ],
  quiz: [
    { type: 'mcq', q: 'أي سطر يُرفض عند الترجمة؟ علمًا بأن <code>struct T { explicit T(int); };</code>',
      options: ['<code>T a(5);</code>', '<code>T b{5};</code>', '<code>T c = 5;</code>', '<code>T d = T(5);</code>'], answer: 2,
      explain: 'التهيئة بعلامة <code>=</code> هي <span class="en">copy-initialization</span> وتحتاج تحويلًا ضمنيًا، والـ constructor الصريح لا يشارك في التحويلات الضمنية. باقي الصيغ تذكر النوع أو تستعمل تهيئة مباشرة.',
      wrong: { 0: 'التهيئة المباشرة تقبل الـ constructor الصريح.', 1: 'التهيئة المباشرة بقائمة تقبله أيضًا.', 3: 'كتبنا <code>T(5)</code> صراحة، ثم تُستعمل النتيجة لتهيئة <code>d</code>، وهذا مقبول.' } },
    { type: 'mcq', q: 'ما الـ constructor الذي يُعدّ converting constructor؟',
      options: ['<code>explicit S(int a);</code>', '<code>S(int a, int b);</code>', '<code>S(int a, int b = 0);</code>', '<code>S();</code>'], answer: 2,
      explain: 'الـ constructor الذي يمكن استدعاؤه بوسيط واحد وغير صريح هو converting constructor. بالمعامل الافتراضي يصير <code>S(int a, int b = 0)</code> قابلًا للاستدعاء بوسيط واحد.',
      wrong: { 0: 'الصريح لا يُستعمل في التحويلات الضمنية.', 1: 'يحتاج وسيطين دائمًا، فلا يحوّل من قيمة واحدة (ويتأثر بـ <code>explicit</code> فقط عند التهيئة بقائمة).', 3: 'constructor افتراضي بلا وسيط ولا يحوّل من قيمة.' } },
    { type: 'tf', q: 'في C++17، <code>T x = 5;</code> تستدعي constructor الصنف مرة واحدة فقط (إن لم يكن صريحًا)، ولا يضيف المترجم نسخة إضافية.', answer: true,
      explain: 'من C++17 يُلغى النسخ إلغاءً مضمونًا في هذه الحالة، فيبني الـ constructor الكائن <code>x</code> مباشرة. الفرق بين الصيغتين في الترجمة فقط.' },
    { type: 'tf', q: '<code>explicit</code> لا أثر له إلا على الـ constructors التي تأخذ معاملًا واحدًا بالتحديد.', answer: false,
      explain: 'يؤثر كذلك على constructors متعددة المعاملات في سياق <span class="en">copy-list-initialization</span>: <code>T x = {1, 2};</code> و<code>return {1, 2};</code> ووسيط دالة <code>f({1, 2})</code> تُرفض إن كان الـ constructor الذي يطابق القائمة صريحًا.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`#include <iostream>
using namespace std;

struct A {
    A(int)             { cout << "A(int) "; }
    explicit A(double) { cout << "A(double) "; }
};

void f(A) { cout << "f "; }

int main() {
    A a = 1;
    A b(2.5);
    f(3);
    f(A(4.5));
    cout << endl;
}`,
      options: ['A(int) A(double) A(double) f A(double) f', 'A(double) A(double) A(int) f A(int) f', 'A(int) A(double) A(int) f A(double) f', 'لا يُترجم لأن السطر <code>f(3)</code> غامض'], answer: 2,
      explain: '<code>A a = 1;</code> تهيئة بالنسخ، فلا يُنظر إلا في الـ constructors غير الصريحة، فيُختار <code>A(int)</code>. <code>A b(2.5)</code> تهيئة مباشرة، فيُختار <code>A(double)</code> لأنه مطابق تمامًا. <code>f(3)</code> تهيئة معامل بالنسخ فيُستعمل <code>A(int)</code>. <code>f(A(4.5))</code> يبني بـ <code>A(double)</code> ثم تعمل <code>f</code>.',
      wrong: { 0: 'يظن أن <code>f(3)</code> قد يختار <code>A(double)</code> الصريح، لكنه لا يشارك في التحويلات الضمنية.', 1: 'يخلط بين الصريح وغير الصريح في الأسطر الأولى. <code>1</code> نوعها <code>int</code> وتطابق <code>A(int)</code>.', 3: 'لا غموض: الـ constructor الصريح لا يدخل في الترشيح في <code>f(3)</code>.' } },
    { type: 'error', q: 'ما سبب فشل ترجمة هذا الكود؟', code: String.raw`class Celsius {
    double d_;
public:
    explicit Celsius(double d) : d_(d) {}
};

void heat(Celsius c);

int main() {
    heat(25.0);
}`,
      options: ['لأن <code>heat</code> غير معرّفة', 'لأن المعامل <code>Celsius</code> يُهيَّأ بالنسخ من <code>25.0</code> ولا يمكن استعمال constructor صريح', 'لأن <code>25.0</code> ليس من النوع <code>double</code>', 'لأن <code>explicit</code> لا يُوضع على constructor له معامل <code>double</code>'], answer: 1,
      explain: 'تمرير وسيط يُهيِّئ المعامل بالنسخ، وهذا يحتاج تحويلًا ضمنيًا من <code>double</code> إلى <code>Celsius</code>. الـ constructor الصريح لا يُستعمل هنا. الحل: <code>heat(Celsius(25.0))</code>.',
      wrong: { 0: 'الدالة معلنة، وغياب تعريفها يظهر أثره في الربط لا في الترجمة.', 2: '<code>25.0</code> من النوع <code>double</code> فعلًا، والمشكلة في تحويله إلى <code>Celsius</code>.', 3: 'يجوز وضع <code>explicit</code> على أي constructor.' } },
    { type: 'complete', q: 'أكمل التعريف لمنع بناء <code>Meters</code> من رقم عبر التحويل الضمني.', code: 'class Meters {\n    double v_;\npublic:\n    ________ Meters(double v) : v_(v) {}\n};', accepted: ['explicit', 'explicit '],
      explain: 'الكلمة المحجوزة <code>explicit</code> قبل اسم الـ constructor تمنعه من المشاركة في <span class="en">copy-initialization</span> والتحويلات الضمنية.' },
    { type: 'analysis', q: 'علمًا بأن <code>struct P { explicit P(int, int); };</code> أي الأسطر التالية فقط تفشل في الترجمة؟<br><code>(1) P a(1, 2);</code><br><code>(2) P b{3, 4};</code><br><code>(3) P c = {5, 6};</code><br><code>(4) P d = P(7, 8);</code>',
      options: ['السطر (3) فقط', 'السطران (3) و(4)', 'الأسطر (2) و(3) و(4)', 'كل الأسطر الأربعة'], answer: 0,
      explain: 'السطران (1) و(2) تهيئة مباشرة. السطر (4) يكتب النوع صراحة. السطر (3) هو <span class="en">copy-list-initialization</span> ويحتاج constructor غير صريح، فيُرفض.',
      wrong: { 1: 'السطر (4) يكتب <code>P(7, 8)</code> فيُستدعى الـ constructor الصريح مباشرة.', 2: 'السطر (2) تهيئة مباشرة بقائمة، وهي مقبولة.', 3: 'ثلاثة منها تذكر النوع أو تستعمل التهيئة المباشرة.' } },
    { type: 'thinking', q: 'لماذا <code>std::string s = "abc";</code> مقبول بينما <code>std::vector&lt;int&gt; v = 5;</code> مرفوض؟',
      options: ['لأن <code>std::string</code> صنف أقدم', 'لأن constructor النص غير صريح (النص الحرفي «هو» نص)، أما constructor حجم المتجه فصريح لأن الرقم ليس متجهًا بل عدد عناصره', 'لأن المتجهات لا تُهيَّأ بعلامة <code>=</code> مهما كان الـ constructor', 'لأن <code>vector</code> يحتاج دائمًا قائمة تهيئة'], answer: 1,
      explain: 'قرار التصميم مبني على المعنى: <code>const char*</code> إلى <code>string</code> تحويل طبيعي لا يفقد شيئًا، فتُرك ضمنيًا. أما <code>vector(size_type)</code> فرقمه حجم، وقراءة <code>v = 5</code> على أنها «متجه فيه 5» توحي بمعنى غير صحيح، فهو صريح.',
      wrong: { 0: 'القدم لا علاقة له بالقاعدة.', 2: 'يمكن تهيئة المتجه بعلامة <code>=</code> من متجه آخر أو من قائمة، والمرفوض هو التحويل من الحجم.', 3: 'يُبنى المتجه بلا قائمة أيضًا: <code>vector&lt;int&gt; v(5);</code>.' } }
  ]
};
