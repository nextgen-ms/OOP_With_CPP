/* Module 03 — Lesson 14: Constructor Delegation */
window.LESSONS['m3-l14'] = {
  ar: 'تفويض الـ Constructor (Constructor Delegation)',
  meta: { min: 45, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'افتح أي صنف حقيقي كتبه فريق لعدة أشهر وستجد فيه خمسة أو ستة constructors متقاربة: واحد بلا معاملات، وواحد بمعامل، وواحد باثنين، وآخر بكل المعاملات. وغالبًا تجد أن كل واحد منها يكرر نفس الأسطر: تحقق من القيم، تهيئة الأعضاء، تسجيل رسالة، زيادة عدّاد. في الأسبوع الأول يبدو التكرار بريئًا. ثم يُضاف شرط تحقق جديد في constructor واحد وينسى المبرمج الآخرين، فينشأ كائنان من الصنف نفسه أحدهما سليم والآخر لا.' },
      { t: 'p', h: 'C++11 أعطتنا حلًّا مباشرًا اسمه <strong>تفويض الـ constructor</strong> (<span class="en">Constructor Delegation</span>): يستطيع constructor أن يقول في قائمة التهيئة «لا تهيّئ أنت، استدعِ constructor آخر من الصنف نفسه ليقوم بالعمل كله». يبقى كود التهيئة مكتوبًا في مكان واحد، وبقية الـ constructors تصير أغلفة رقيقة تمرر قيمًا افتراضية فقط. في هذا الدرس نتعلم الصيغة، ونتتبع ترتيب تنفيذ الأجسام بالطباعة، ونعرف القيود التي تحكمها، ثم نقارنها بطريقتين أقدم: دالة <code>init()</code> الخاصة وقيم الأعضاء الافتراضية (<span class="en">default member initializers</span>).' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'كتابة constructor مفوِّض بالصيغة <code>Class(args) : Class(other_args) { }</code> واختيار الـ constructor الهدف بالمعاملات.',
        'تحديد الـ constructor «الهدف» (<span class="en">target constructor</span>) وفهم أنه الوحيد الذي يهيّئ الأعضاء.',
        'معرفة ترتيب التنفيذ: تهيئة الأعضاء ثم جسم الهدف ثم أجسام المفوِّضين من الأعمق إلى المدخل.',
        'حفظ القيد الأساسي: قائمة التهيئة للـ constructor المفوِّض لا تحتوي إلا على استدعاء التفويض.',
        'تمييز التفويض عن استدعاء constructor داخل الجسم (الذي ينشئ كائنًا مؤقتًا ولا يهيّئ <code>this</code>).',
        'فهم أثر الاستثناء: متى يُستدعى الـ destructor ومتى لا يُستدعى عند الرمي من constructor مفوِّض.',
        'اكتشاف حلقات التفويض (<span class="en">delegation cycles</span>) وتفاديها.',
        'المقارنة بين التفويض ودالة <code>init()</code> والقيم الافتراضية للأعضاء والمعاملات الافتراضية واختيار الأنسب.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'المشكلة: كود تهيئة مكرر' },
      { t: 'p', h: 'لنأخذ صنفًا بثلاثة constructors تُنسخ فيها قائمة التهيئة نفسها. لاحظ أن أي تعديل مستقبلي، كأن نغيّر طريقة حساب الحقل الثاني، سيطلب منا تعديل ثلاثة أماكن:' },
      { t: 'code', level: 'BASIC', title: 'قبل التفويض: التكرار في كل constructor', code: String.raw`class Box {
    int w_, h_, d_;
public:
    Box(int w, int h, int d) : w_(w), h_(h), d_(d) { /* check dimensions */ }
    Box(int w, int h)        : w_(w), h_(h), d_(1) { /* the same check, copied */ }
    Box(int side)            : w_(side), h_(side), d_(side) { /* the same check, copied again */ }
};`,
        steps: ['الـ constructors الثلاثة كلها تهيّئ الأعضاء الثلاثة بنفسها، وكل واحد منها يعيد كتابة التحقق.', 'القيمة الافتراضية للعمق (<code>1</code>) مكتوبة في مكان، وفكرة «المكعب» (<code>side</code> ثلاث مرات) في مكان آخر.'],
        why: 'القاعدة التي نريدها: كل معلومة (قيمة افتراضية، شرط تحقق، تسجيل) تُكتب مرة واحدة. حين تتكرر نفقد هذا الضمان، وتتباعد الـ constructors مع الزمن.',
        notes: ['الدرس السادس تناول المعاملات الافتراضية كحل جزئي. تنفع حين تكون القيم الافتراضية في آخر القائمة فقط، ولا تعبّر عن صور مثل <code>Box(int side)</code> التي تكرر قيمة واحدة في ثلاثة أماكن.'] },
      { t: 'h3', h: 'الصيغة: constructor يفوّض إلى constructor' },
      { t: 'def', term: 'Delegating Constructor', h: 'constructor تتكوّن قائمة تهيئته من استدعاء واحد فقط لـ constructor آخر من <strong>الصنف نفسه</strong>: <code>Class(...) : Class(args) { body }</code>. يُسمّى الآخر <em>الهدف</em> (<span class="en">target constructor</span>)، ويُختار بقواعد الـ overload resolution العادية بحسب الوسائط المكتوبة بين القوسين.' },
      { t: 'p', h: 'بالتفويض تصير الأصناف السابقة هكذا: constructor واحد «كامل» يهيّئ، وبقية الـ constructors تفوّض إليه:' },
      { t: 'code', level: 'BASIC', title: 'الصيغة المختصرة: هدف واحد وأغلفة', code: String.raw`class Box {
    int w_, h_, d_;
public:
    Box(int w, int h, int d) : w_(w), h_(h), d_(d) { /* check dimensions: once */ }
    Box(int w, int h) : Box(w, h, 1) {}          // delegates to the 3-argument one
    Box(int side)     : Box(side, side, side) {} // delegates as well
    Box()             : Box(1) {}                // delegates to Box(int), which delegates onward
};`,
        steps: ['<code>Box(int w, int h, int d)</code> هو الهدف النهائي: يهيّئ الأعضاء ويحتوي التحقق.', 'قائمة التهيئة في الثلاثة الآخرين مكوّنة من <code>Box(...)</code> فقط. المترجم يختار الـ constructor المناسب بحسب عدد الوسائط ونوعها.', 'التفويض يمكن أن يكون سلسلة: <code>Box()</code> يفوّض إلى <code>Box(int)</code> الذي يفوّض إلى ذي الثلاثة.'],
        why: 'صار التحقق والتهيئة في سطر واحد من الكود. إن تغيّر شرط التحقق عدّلنا مكانًا واحدًا، وكل الصور تستفيد.',
        notes: ['يجوز أن يكون الهدف خاصًا (<code>private</code>) في صنف عام الواجهة. يستعمله الصنف داخليًا ولا يراه المستخدم، وسنرى ذلك في مثال لاحق.'] },
      { t: 'h3', h: 'ترتيب التنفيذ: من يعمل أولًا؟' },
      { t: 'p', h: 'السؤال الذي يخطئ فيه المبتدئون: إذا كان لـ constructor المفوِّض جسم، فهل ينفَّذ قبل جسم الهدف أم بعده؟ الجواب: <strong>بعده</strong>. القاعدة بالترتيب:' },
      { t: 'table', head: ['الخطوة', 'ماذا يحدث'], rows: [
        ['1', 'يُستدعى الـ constructor المدخل (الذي كتبه المستخدم)، لكن قائمة تهيئته لا تهيّئ شيئًا، فيمرّ مباشرة إلى الهدف.'],
        ['2', 'في الهدف النهائي تُهيَّأ الأعضاء (والـ base classes) بحسب <strong>ترتيب إعلانها</strong> في الصنف، مرة واحدة.'],
        ['3', 'ينفَّذ <strong>جسم الهدف</strong> أولًا.'],
        ['4', 'ثم يعود التنفيذ للخلف: يعمل جسم الـ constructor الذي فوّض إليه المدخل، ثم الذي قبله، وصولًا إلى جسم المدخل.']
      ]},
      { t: 'p', h: 'السبب في هذا الترتيب منطقي: لا يصح أن يعمل جسم مفوِّض فيه عمل يعتمد على أعضاء لم تُهيَّأ بعد. فالـ constructor الذي ينتهي جسمه أولًا هو الذي أكمل تهيئة الكائن، وكل من فوقه يعمل على كائن <em>مكتمل التهيئة</em>. ويمكنك أن تعتبر أجسام المفوِّضين «مراحل تكميلية» تضبط الكائن بعد أن أصبح سليمًا. ولمزيد من الوضوح، ارجع إلى الرسم الذي سيأتي في قسم المرئيات.' },
      { t: 'callout', k: 'key', title: 'قاعدة الحفظ', h: 'الأعضاء تُهيَّأ مرة واحدة فقط، في الهدف. الأجسام تنفَّذ بترتيب عكسي لترتيب التفويض: الهدف أولًا، ثم من فوّض إليه، ثم المدخل.' },
      { t: 'h3', h: 'القيود التي يجب حفظها' },
      { t: 'ul', items: [
        '<strong>التفويض وحده في القائمة</strong>: لا يجوز أن تكتب في قائمة التهيئة تفويضًا وإلى جانبه تهيئة عضو أو base. السبب أن الهدف سيهيّئ الأعضاء كلها، فلا يصح أن تُهيَّأ مرتين.',
        '<strong>الهدف من الصنف نفسه</strong>: لا تفوّض إلى constructor صنف آخر. إن أردت استدعاء constructor الـ base class فتلك قائمة تهيئة عادية، وليست تفويضًا.',
        '<strong>لا حلقات</strong>: إذا فوّض <code>A</code> إلى <code>B</code> وفوّض <code>B</code> إلى <code>A</code> فالبرنامج غير سليم (<span class="en">ill-formed</span>)، ولا يُلزَم المترجم بإصدار رسالة، فبعض المترجمات تنبّه وبعضها يترك المشكلة إلى وقت التشغيل (ويكون التكرار لا نهائيًا).',
        '<strong>قائمة القيم الافتراضية للأعضاء لا تُستعمل في المفوِّض</strong>: الهدف هو من يطبّقها (أو يتجاوزها بقائمة التهيئة). لا تعدّها ضمن عمل المفوِّض.',
        '<strong>الاستدعاء داخل الجسم ليس تفويضًا</strong>: <code>Box(w, h, 1);</code> داخل جسم constructor تنشئ كائنًا مؤقتًا بلا اسم ثم يُهدم. أما <code>this</code> فلم يتغير. هذا من أكثر أخطاء الباب شيوعًا.'
      ]},
      { t: 'code', level: 'BASIC', title: 'لا تشغّل هذا: صور الخطأ المعتادة', code: String.raw`struct W {
    int a_, b_;
    W(int a, int b) : a_(a), b_(b) {}

    W(int a) : W(a, 0), b_(1) {}
    // error: mem-initializer for 'W::b_' follows constructor delegation
    // (clang: an initializer for a delegating constructor must appear alone)
};

struct Cycle {
    Cycle(int)    : Cycle() {}
    Cycle()       : Cycle(1) {}   // ill-formed: the two delegate to each other, no diagnostic required
};`,
        steps: ['في <code>W(int a)</code> كتبنا تفويضًا ثم <code>b_(1)</code>. المترجم يرفض لأن القائمة لا تقبل إلا التفويض وحده.', 'في <code>Cycle</code> كل constructor يفوّض إلى الآخر، فلا يوجد هدف يهيّئ أي شيء أبدًا. هذا تعريف غير سليم، وتختلف المترجمات في كيفية إبلاغك به.'],
        why: 'القيدان لهما مصدر واحد: التهيئة تحدث في مكان واحد فقط. الهدف يهيّئ كل شيء، ومن فوّض إليه لا يُعاد تهيئة شيء عنده.',
        notes: ['لتغيير قيمة عضو بعد التفويض: غيّرها داخل <em>جسم</em> المفوِّض بالإسناد (<code>b_ = 1;</code>) أو مرّر القيمة الصحيحة كوسيط إلى الهدف.'] }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'ثلاثة بدائل لإزالة التكرار' },
      { t: 'p', h: 'التفويض ليس الطريقة الوحيدة لمنع التكرار، ولا أفضلها في كل حال. هذه الطرق الأربع، ولكل منها ثمن:' },
      { t: 'table', head: ['الطريقة', 'كيف تعمل', 'حدودها'], rows: [
        ['دالة <code>init()</code> خاصة', 'كل constructor يستدعيها في جسمه', 'الأعضاء تُهيَّأ افتراضيًا أولًا ثم تُسند. لا تصلح مع <code>const</code> والمراجع. ويمكن استدعاؤها خطأً مرتين'],
        ['المعاملات الافتراضية', '<code>Box(int w = 1, int h = 1, int d = 1)</code>', 'القيم الافتراضية تُقرأ من اليمين فقط. وتتبدل أنواع الاستدعاء المسموح بها بتغيير الترتيب'],
        ['قيم الأعضاء الافتراضية', '<code>int d_ = 1;</code> في تعريف العضو', 'تغطي القيمة الافتراضية فقط. ولا تغطي الحساب المشترك أو التحقق'],
        ['تفويض الـ constructor', '<code>Box(int s) : Box(s, s, s) {}</code>', 'قيد القائمة الواحدة، ولا يسمح بتهيئة إضافية بعد التفويض']
      ]},
      { t: 'p', h: 'الاختيار العملي: إن كانت كل الفروقات بين الـ constructors مجرد قيم افتراضية لأعضاء بسيطة فاستعمل قيم الأعضاء الافتراضية. إن كان الفرق في <em>كيفية استخراج</em> القيم من الوسائط (مثل <code>side</code> يتحول إلى ثلاث قيم) فاستعمل التفويض. وإن كان لديك عمل خارج التهيئة نفسها (فتح ملف، تسجيل رسالة) فضعه في جسم الهدف.' },
      { t: 'h3', h: 'لماذا <code>init()</code> أضعف؟' },
      { t: 'p', h: 'الدالة الخاصة تُستدعى بعد أن أنهى الـ constructor تهيئة الأعضاء. فكل عضو من نوع صنف له default constructor يُبنى أولًا بالقيم الافتراضية ثم يُغيَّر بالإسناد: عمل مضاعف أحيانًا مكلف (نص يُحجز ثم يُستبدل، أو أداة يُفتح لها مورد ثم يُستبدل). والأخطر من ذلك أن <code>init()</code> لا تستطيع تهيئة عضو <code>const</code> أو مرجع، لأن هذه تُهيَّأ حصرًا في قائمة التهيئة. أما التفويض فيمرّ بقائمة التهيئة الحقيقية في الهدف، فيحصل كل عضو على أفضل تهيئة ممكنة.' },
      { t: 'h3', h: 'الهدف الخاص: واجهة صغيرة وهدف كامل' },
      { t: 'p', h: 'نمط شائع أن يعرّف الصنف constructor كامل المعاملات في القسم <code>private</code> ويفوّض إليه constructors العامة. هكذا لا تُعرَض للمستخدم صيغة معقدة، ولا يستطيع أحد بناء كائن بتركيبة لم يقصدها المصمم. وتبقى مواضع التهيئة كلها في مكان واحد.' },
      { t: 'h3', h: 'الاستثناءات: أين ينتهي «الكائن مبنيّ»؟' },
      { t: 'p', h: 'القاعدة التي تضبط ما سيحدث عند الرمي (<code>throw</code>): يُعتبر الكائن <strong>مبنيًّا بالكامل</strong> حين ينتهي <em>أي</em> constructor من تهيئته، أي حين ينتهي الهدف. فإن رمى جسم الهدف نفسه استثناءً فالكائن لم يكتمل: لا يعمل destructor الصنف، وتُهدم الأعضاء التي بُنيت فقط. أما إن رمى جسم constructor مفوِّض بعد انتهاء الهدف فقد صار الكائن كاملًا، فيعمل destructor الصنف أولًا ثم تُهدم الأعضاء. وهذا فرق دقيق يهمّ من يحجز مورد في الـ constructor، لأن الحماية قد تتغير بحسب موضع الرمي.' },
      { t: 'callout', k: 'warn', title: 'انتبه', h: 'إن كان الـ destructor يحرر مورد حُجز في الهدف فتفويض جسمٍ يرمي أمر آمن، لأن الـ destructor سيعمل. وإن حجز المفوِّض مورد في جسمه <em>بعد</em> الهدف ثم رمى فعليه أن ينظف بنفسه لأن الـ destructor يعمل وقد يتعامل مع حالة ناقصة. فاجعل الحجز في الهدف قدر الإمكان.' },
      { t: 'h3', h: 'التفويض مع الأصناف المشتقة' },
      { t: 'p', h: 'الصنف المشتق يستطيع أن يفوّض بين constructors الخاصة به، لكنه لا يفوّض إلى constructor الصنف الأساسي. استدعاء constructor الـ base هو ببساطة جزء من قائمة تهيئة الهدف (وسنتناوله في وحدة الوراثة). والقيد نفسه: الاستدعاء الذي يحتوي تفويضًا لا يستطيع أن يضم تهيئة base إلى جانبه.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm3f-delegation', title: 'سلسلة التفويض وترتيب التنفيذ', cap: 'المدخل يفوّض إلى الوسيط الذي يفوّض إلى الهدف. الأعضاء تُهيَّأ مرة واحدة في الهدف، ثم تعمل الأجسام من الهدف نحو المدخل.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'سلسلة تفويض: هدف واحد يطبع', code: String.raw`#include <iostream>
using namespace std;

struct Widget {
    int a_, b_, c_;
    Widget(int a, int b, int c) : a_(a), b_(b), c_(c) {
        cout << "target(" << a_ << "," << b_ << "," << c_ << ")\n";
    }
    Widget(int a, int b) : Widget(a, b, 0) {}
    Widget(int a)        : Widget(a, 0) {}
    Widget()             : Widget(0) {}
};

int main() {
    Widget w1;
    Widget w2(5);
    Widget w3(5, 6);
    Widget w4(5, 6, 7);
}`,
        output: "target(0,0,0)\ntarget(5,0,0)\ntarget(5,6,0)\ntarget(5,6,7)",
        steps: ['<code>Widget w1;</code> تستدعي <code>Widget()</code> الذي يفوّض إلى <code>Widget(0)</code> ثم <code>Widget(0, 0)</code> ثم <code>Widget(0, 0, 0)</code>. لا أحد منها يطبع إلا الهدف.', 'مهما كان المدخل فالطباعة واحدة لأن كل المسارات تنتهي بالهدف نفسه، وكل ما اختلف هو القيم المارّة.', 'لم نكرر في الأغلفة أي تهيئة. قائمتها تحتوي استدعاء التفويض وفقط، وجسمها فارغ.'],
        why: 'أربعة مداخل لكائن واحد، وجملة طباعة واحدة. نفس المبدأ ينطبق على التحقق وتسجيل الأحداث وفتح الموارد: اكتبه في الهدف.',
        notes: ['لو كتبنا <code>Widget(int a) : Widget(a, 0) {}</code> بدل <code>Widget(a, 0, 0)</code> فالنتيجة نفسها. السلسلة المتدرجة أوضح حين تكون القيم الافتراضية مرتبة من الأخيرة إلى الأولى.'] },
      { t: 'code', level: 'BASIC', title: 'ترتيب الأجسام: الهدف ثم المفوِّضون', code: String.raw`#include <iostream>
using namespace std;

struct Widget {
    int first_, second_;
    Widget(int a, int b, int c) : first_(a), second_(b + c) {
        cout << "3: target body, first=" << first_ << " second=" << second_ << "\n";
    }
    Widget(int a, int b) : Widget(a, b, 0) {
        cout << "2: body of Widget(a, b)\n";
    }
    Widget(int a) : Widget(a, 0) {
        cout << "1: body of Widget(a), the entry\n";
    }
};

int main() {
    Widget w(7);
    cout << "main continues, first=" << w.first_ << "\n";
}`,
        output: "3: target body, first=7 second=0\n2: body of Widget(a, b)\n1: body of Widget(a), the entry\nmain continues, first=7",
        steps: ['<code>Widget w(7)</code> تدخل من أقصى الخارج: <code>Widget(int a)</code>. قائمة تهيئته لا تهيّئ شيئًا فتنتقل إلى <code>Widget(a, 0)</code> ثم إلى الهدف.', 'تُهيَّأ <code>first_</code> و<code>second_</code> في الهدف فقط، ثم يطبع جسمه السطر الذي رقمه 3.', 'يعود التنفيذ للخلف: السطر 2 من جسم <code>Widget(a, b)</code> ثم السطر 1 من جسم المدخل.', 'لم يظهر أي سطر قبل «3»، وهذا يؤكد أن أجسام المفوِّضين لا تعمل قبل الهدف.'],
        why: 'أرقام الأسطر مختارة لتطابق الرسم: الهدف هو المرحلة الأولى للتنفيذ، والمدخل هو الأخيرة. لذلك أي عمل «ختامي» يخص صورة استدعاء معينة (مثل طباعة اسم خاص) يوضع في جسم المفوِّض، وأي عمل لكل الكائنات يوضع في الهدف.',
        notes: ['ترتيب الأعضاء <code>first_</code> ثم <code>second_</code> هو ترتيب إعلانها في الصنف، وليس ترتيب كتابتها في قائمة التهيئة.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'التحقق في مكان واحد', code: String.raw`#include <iostream>
using namespace std;

class Rect {
    int w_, h_;
public:
    Rect(int w, int h) : w_(w > 0 ? w : 1), h_(h > 0 ? h : 1) {
        cout << "Rect " << w_ << "x" << h_ << " area=" << area() << "\n";
    }
    Rect() : Rect(1, 1) {}
    explicit Rect(int side) : Rect(side, side) {}
    int area() const { return w_ * h_; }
};

int main() {
    Rect a;
    Rect b(4);
    Rect c(3, -2);
    Rect d(0);
}`,
        output: "Rect 1x1 area=1\nRect 4x4 area=16\nRect 3x1 area=3\nRect 1x1 area=1",
        steps: ['شرط «الأبعاد موجبة» مكتوب مرة واحدة في الهدف <code>Rect(int, int)</code>.', '<code>Rect c(3, -2)</code> تُصحَّح العرض إلى <code>1</code> بالشرط نفسه. و<code>Rect d(0)</code> تفوّض إلى الهدف بـ <code>(0, 0)</code> فتصير <code>1x1</code>.', 'لاحظ أن <code>Rect(int side)</code> مكتوب بـ <code>explicit</code>، وسنفصّل معناه في الدرس القادم. لا يؤثر على التفويض.'],
        why: 'كل الصور (الافتراضية، المربع، العامة) تستفيد من التحقق نفسه بلا نسخ. لو أضفنا غدًا حدًّا أعلى للأبعاد لكتبناه في سطر واحد.',
        notes: ['<code>area()</code> تُستدعى داخل جسم الهدف لأن الأعضاء اكتملت تهيئتها قبل بدء الجسم.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'init() أم قيم افتراضية أم تفويض؟ عدّ عمليات التهيئة', code: String.raw`#include <iostream>
using namespace std;

struct Tracer {
    Tracer()                 { cout << " T()"; }
    Tracer(int)              { cout << " T(int)"; }
    Tracer& operator=(int)   { cout << " T=int"; return *this; }
};

struct ByInit {                      // a private init() helper
    Tracer t_; int n_;
    ByInit()      { init(0); }
    ByInit(int n) { init(n); }
    void init(int n) { t_ = n; n_ = n; }
};

struct ByDelegation {                // delegation to a full constructor
    Tracer t_; int n_;
    ByDelegation(int n) : t_(n), n_(n) {}
    ByDelegation() : ByDelegation(0) {}
};

struct ByDefaults {                  // default member initializers
    Tracer t_{0}; int n_ = 0;
    ByDefaults() {}
    ByDefaults(int n) : n_(n) {}
};

int main() {
    cout << "init(5):";       ByInit a(5);        cout << "\n";
    cout << "delegation():";  ByDelegation b;     cout << "\n";
    cout << "defaults(5):";   ByDefaults c(5);    cout << "\n";
}`,
        output: "init(5): T() T=int\ndelegation(): T(int)\ndefaults(5): T(int)",
        steps: ['في <code>ByInit</code> يُبنى <code>t_</code> أولًا بالـ default constructor (<code>T()</code>)، ثم تأتي <code>init</code> فتسنده (<code>T=int</code>): عمليتان لعضو واحد.', 'في <code>ByDelegation</code> يمر الاستدعاء بالهدف ويهيّئ <code>t_(n)</code> مباشرة: عملية واحدة هي <code>T(int)</code>.', 'في <code>ByDefaults</code> القيمة الافتراضية <code>t_{0}</code> تُستعمل لأن قائمة التهيئة لم تذكر <code>t_</code>. والنتيجة عملية واحدة أيضًا.'],
        why: 'طريقة <code>init()</code> تدفع ثمنًا مضاعفًا مع الأعضاء غير البسيطة، وتعجز عن <code>const</code> والمراجع. التفويض والقيم الافتراضية يعطيان تهيئة مباشرة. اختر القيم الافتراضية للثوابت البسيطة والتفويض حين تختلف طريقة بناء القيم.',
        notes: ['إن لم يكن لـ <code>Tracer</code> constructor افتراضي فلن يُترجم <code>ByInit</code> أصلًا، لأن <code>t_</code> لا يمكن تهيئته في قائمة فارغة.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'الفخ: استدعاء constructor داخل الجسم لا يفوّض', code: String.raw`#include <iostream>
using namespace std;

struct Bad {
    int a_ = 0, b_ = 0;
    Bad(int a, int b) : a_(a), b_(b) { cout << "init(" << a_ << "," << b_ << ")\n"; }
    Bad(int a) {
        Bad(a, 9);                       // a temporary Bad, then destroyed; *this untouched
        cout << "body: a_=" << a_ << " b_=" << b_ << "\n";
    }
};

struct Good {
    int a_, b_;
    Good(int a, int b) : a_(a), b_(b) { cout << "init(" << a_ << "," << b_ << ")\n"; }
    Good(int a) : Good(a, 9) {
        cout << "body: a_=" << a_ << " b_=" << b_ << "\n";
    }
};

int main() {
    Bad x(4);
    Good y(4);
}`,
        output: "init(4,9)\nbody: a_=0 b_=0\ninit(4,9)\nbody: a_=4 b_=9",
        steps: ['في <code>Bad</code>: السطر <code>Bad(a, 9);</code> في الجسم ينشئ كائنًا مؤقتًا ويُظهر «init(4,9)» ثم يزول. أما <code>x</code> نفسه فبقي بقيمه الافتراضية <code>0</code> و<code>0</code>.', 'في <code>Good</code>: التفويض في القائمة يهيّئ <code>this</code> بالهدف، فتصبح قيمه <code>4</code> و<code>9</code> قبل بدء الجسم.'],
        why: 'الكود يُترجم في الحالتين بلا أي تحذير، ويبدو متشابهًا للقارئ المتعجل. الفرق في موضع الاستدعاء: القائمة تعني تفويضًا، والجسم يعني كائنًا آخر.',
        notes: ['القيم الافتراضية <code>= 0</code> في <code>Bad</code> هي التي منعت أن تكون القراءة في <code>body</code> قراءةً لقيمة غير مهيأة. بدونها كان ناتجه غير معرَّف.'] },
      { t: 'code', level: 'ADVANCED', title: 'الاستثناء: قبل انتهاء الهدف وبعده', code: String.raw`#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

struct Res {
    Res()  { cout << "Res built\n"; }
    ~Res() { cout << "Res gone\n"; }
};

class Doc {
    Res r_;
    string name_;
    int pages_;
public:
    Doc(string n, int pages) : name_(n), pages_(pages) {
        cout << "target body\n";
        if (pages_ < 0) throw runtime_error("negative pages");
    }
    Doc(string n) : Doc(n, 0) {
        cout << "delegating body, about to throw\n";
        throw runtime_error("rejected by the entry");
    }
    ~Doc() { cout << "~Doc(" << name_ << ")\n"; }
};

int main() {
    try { Doc d("a", -1); }
    catch (const exception& e) { cout << "caught: " << e.what() << "\n"; }
    cout << "--\n";
    try { Doc d("b"); }
    catch (const exception& e) { cout << "caught: " << e.what() << "\n"; }
}`,
        output: "Res built\ntarget body\nRes gone\ncaught: negative pages\n--\nRes built\ntarget body\ndelegating body, about to throw\n~Doc(b)\nRes gone\ncaught: rejected by the entry",
        steps: ['الحالة الأولى: الهدف نفسه رمى، فلم يكتمل الكائن. يعمل destructor العضو <code>Res</code> فقط («Res gone»)، ولا يظهر <code>~Doc</code>.', 'الحالة الثانية: انتهى الهدف بسلام (ظهر «target body») ثم رمى جسم المدخل. صار الكائن مكتملًا بحكم اللغة، فيعمل <code>~Doc(b)</code> أولًا ثم تُهدم الأعضاء («Res gone»).'],
        why: 'الحد الفاصل هو نهاية الهدف. من يكتب destructor لصنف يحجز موردًا في الـ constructor عليه أن يعرف أن الـ destructor قد يعمل على كائن أنهى هدفه وفشل في مرحلة لاحقة.',
        notes: ['في الحالة الأولى هدمُ <code>Res</code> يتم رغم عدم اكتمال الكائن، فالأعضاء التي نجح بناؤها تُهدم دائمًا.'] },
      { t: 'code', level: 'ADVANCED', title: 'هدف خاص وأغلفة عامة مع قيم افتراضية للأعضاء', code: String.raw`#include <iostream>
#include <string>
#include <utility>
using namespace std;

struct Part {
    static inline int built = 0;
    Part() { ++built; }
};

class Gadget {
    Part p_;
    int level_ = 3;                    // used only if the target does not mention level_
    string tag_ = "none";
    bool verbose_ = false;

    Gadget(int level, string tag, bool verbose)    // private: the single target
        : level_(level), tag_(std::move(tag)), verbose_(verbose) {}

public:
    Gadget() : Gadget(1, "basic", false) {}
    Gadget(string tag) : Gadget(2, std::move(tag), false) {}
    Gadget(string tag, bool verbose) : Gadget(2, std::move(tag), verbose) {}

    void describe() const {
        cout << tag_ << " level=" << level_ << " verbose=" << boolalpha << verbose_ << "\n";
    }
};

int main() {
    Gadget a;
    Gadget b("custom");
    Gadget c("loud", true);
    a.describe();
    b.describe();
    c.describe();
    cout << "Part built: " << Part::built << "\n";
}`,
        output: "basic level=1 verbose=false\ncustom level=2 verbose=false\nloud level=2 verbose=true\nPart built: 3",
        steps: ['الهدف الخاص يذكر الأعضاء الثلاثة، فتُتجاهل قيمها الافتراضية في الإعلان (<code>3</code> و<code>"none"</code> و<code>false</code>).', '<code>Part p_</code> غير مذكور في الهدف، فيُبنى افتراضيًا مرة واحدة لكل كائن. ثلاثة كائنات تعطي <code>built = 3</code>: مهما طالت سلسلة التفويض فالأعضاء لا تُبنى أكثر من مرة.', 'المستخدم يرى ثلاث صور عامة فقط، ولا يستطيع استدعاء <code>Gadget(int, string, bool)</code> من الخارج.'],
        why: 'العدّاد <code>Part::built</code> دليل عملي على أن التفويض لا يضاعف تهيئة الأعضاء. وبوجود هدف خاص يتحكم المصمم بالتركيبات الصالحة للمستخدم.',
        notes: ['القيم الافتراضية في الإعلان هنا شبكة أمان لأي constructor يذكر عضوًا ولا يذكر آخر. في هذا المثال لا يصل إليها أحد.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'سجل طلاب: رقم تسلسلي تلقائي في الهدف الأخير', code: String.raw`#include <iostream>
#include <string>
#include <utility>
using namespace std;

class Student {
    static inline int nextId_ = 1;
    int id_;
    string name_;
    int credits_;
public:
    Student(int id, string name, int credits)
        : id_(id), name_(std::move(name)), credits_(credits) {}

    Student(string name, int credits)
        : Student(nextId_++, std::move(name), credits) {}   // new record: next number

    explicit Student(string name)
        : Student(std::move(name), 0) {}                    // new student, no credits yet

    void print() const {
        cout << "#" << id_ << " " << name_ << " credits=" << credits_ << "\n";
    }
};

int main() {
    Student a("Sara");
    Student b("Omar", 12);
    Student restored(40, "Lina", 30);     // existing record: keeps its own id
    Student c("Noor");
    a.print();
    b.print();
    restored.print();
    c.print();
}`,
        output: "#1 Sara credits=0\n#2 Omar credits=12\n#40 Lina credits=30\n#3 Noor credits=0",
        steps: ['الهدف <code>Student(int, string, int)</code> يستقبل رقمًا جاهزًا، ويصلح لاستعادة سجل من التخزين.', '<code>Student(string, int)</code> يولّد الرقم بتفويض: <code>nextId_++</code> يُحسب مرة واحدة قبل استدعاء الهدف.', '<code>Student("Sara")</code> يمر بسلسلة من اثنين: الاسم فقط، ثم الاسم والرصيد، ثم الهدف. الرقم يُولَّد مرة واحدة.', 'السجل المستعاد (<code>#40</code>) لا يستهلك رقمًا من العدّاد، فيأخذ <code>Noor</code> الرقم <code>3</code>.'],
        why: 'تحديد الرقم موضوع مستقل عن تخزين الحقول. فصلناهما: الهدف يخزّن فقط، والغلاف يقرر من أين يأتي الرقم. لو أراد الفريق غدًا مصدرًا آخر للأرقام لغيّر غلافًا واحدًا.',
        notes: ['الوسائط الممرَّرة بـ <code>std::move</code> هنا للنصوص فقط، وهي لا تغيّر المنطق ولا ترتيب التفويض.', 'الأسماء وقيم الرصيد في المثال للتوضيح فقط وليست بيانات حقيقية.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'مقارنة طرق منع تكرار كود التهيئة', head: ['', 'تفويض', '<code>init()</code> خاصة', 'قيم أعضاء افتراضية', 'معاملات افتراضية'], rows: [
        ['يهيّئ الأعضاء مباشرة (بلا إسناد)', 'نعم', 'لا: افتراضي ثم إسناد', 'نعم', 'نعم'],
        ['يصلح مع <code>const</code> والمراجع', 'نعم', 'لا', 'نعم (const) / لا (مراجع)', 'نعم'],
        ['يحسب قيمًا من وسائط مختلفة', 'نعم', 'نعم', 'لا', 'محدود'],
        ['مكان التحقق', 'في الهدف مرة واحدة', 'في <code>init()</code>', 'لا يغطيه', 'في constructor واحد'],
        ['تعدد صور الاستدعاء', 'غير محدود', 'غير محدود', 'غير محدود', 'مقيّد بترتيب المعاملات'],
        ['خطر الخطأ', 'حلقات التفويض', 'استدعاء مكرر أو منسي', 'تجاوزها في بعض الـ constructors', 'غموض مع التحميل الزائد']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'shield', t: 'تحقق مركزي', h: 'صنف تواريخ أو مبالغ أو أبعاد يتحقق من القيم مرة واحدة في الهدف، ثم تفوّض كل صور الإدخال (نص، أجزاء، قيم جاهزة) إليه.' },
        { ic: 'users', t: 'سجلات بأرقام تلقائية', h: 'غلاف يولد الرقم التسلسلي ويفوّض، وغلاف آخر يستعيد سجلًا بأرقامه القديمة. الهدف واحد في الحالتين.' },
        { ic: 'cpu', t: 'إعدادات وخيارات', h: 'كائن إعدادات له مستوى وحجم وخيار تفصيلي: الهدف الخاص يستقبلها كلها، والواجهات العامة تعرض ثلاث تركيبات مفيدة فقط.' },
        { ic: 'file', t: 'موارد يجب تسجيلها', h: 'صنف يحجز مصدرًا ويسجل الحدث: التسجيل مكانه جسم الهدف فيعمل مرة واحدة لكل كائن مهما كانت صورة الاستدعاء.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: 'struct W {\n    int a_, b_;\n    W(int a, int b) : a_(a), b_(b) {}\n    W(int a) : W(a, 0), b_(1) {}   // ✗ تفويض ومعه تهيئة عضو\n};', why: 'قائمة التهيئة لا تقبل التفويض مع غيره. الهدف يهيّئ كل شيء، فتهيئة <code>b_</code> مرة أخرى تعني تهيئته مرتين. المترجم يرفض: <em>mem-initializer for W::b_ follows constructor delegation</em>.', right: 'struct W {\n    int a_, b_;\n    W(int a, int b) : a_(a), b_(b) {}\n    W(int a) : W(a, 1) {}          // ✓ نمرر القيمة المطلوبة إلى الهدف\n};', avoid: 'إن احتجتَ قيمة مختلفة فمرّرها وسيطًا إلى الهدف، أو عدّل العضو في جسم المفوِّض بالإسناد.' },
      { t: 'fix', wrong: 'Box(int side) {\n    Box(side, side, side);    // ✗ ينشئ كائنًا مؤقتًا ثم يُهدم\n}\n// الكائن الحالي تُرك بلا تهيئة', why: 'استدعاء constructor داخل الجسم لا يفوّض. هو تعبير ينشئ كائنًا بلا اسم من <code>Box</code>. الكائن الحالي <code>this</code> لم يُهيَّأ بما ظننت، وقد يحمل قيمًا عشوائية.', right: 'Box(int side) : Box(side, side, side) {}   // ✓ في قائمة التهيئة', avoid: 'التفويض يُكتب بعد النقطتين فقط، لا في الجسم.' },
      { t: 'fix', wrong: 'struct Cycle {\n    Cycle(int) : Cycle() {}\n    Cycle()    : Cycle(1) {}   // ✗ كلاهما يفوّض إلى الآخر\n};', why: 'لا يوجد constructor يهيّئ الأعضاء فعلًا. البرنامج غير سليم، وقد لا يُبلغك المترجم، فيدخل البرنامج تكرارًا لا ينتهي حين يُشغَّل.', right: 'struct Cycle {\n    int v_;\n    Cycle(int v) : v_(v) {}        // ✓ الهدف يهيّئ\n    Cycle() : Cycle(1) {}\n};', avoid: 'ارسم سلسلة التفويض في رأسك: يجب أن تنتهي بهدف يهيّئ الأعضاء بلا تفويض.' },
      { t: 'fix', wrong: 'class File {\n    std::string path_;\npublic:\n    File() { init(""); }\n    File(std::string p) { init(p); }\n    void init(std::string p) { path_ = p; }   // ✗ افتراضي ثم إسناد\n};', why: 'العضو <code>path_</code> يُبنى فارغًا ثم يُسند. وإذا أضفتَ عضوًا <code>const</code> أو مرجعًا لاحقًا فلن تستطيع تهيئته من <code>init()</code> أصلًا.', right: 'class File {\n    std::string path_;\npublic:\n    File(std::string p) : path_(std::move(p)) {}   // ✓ هدف واحد\n    File() : File("") {}\n};', avoid: 'استعمل التفويض بدل دالة <code>init()</code> في أي صنف جديد.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'اجعل constructor واحدًا هو الهدف، وهو الذي يحتوي كل التحقق وكل التهيئة، ودع بقية الـ constructors تمرر قيمًا فقط.',
        'اكتب سلسلة التفويض من الأقل معاملات إلى الأكثر، وانتبه ألا تنشئ حلقة.',
        'لا تضع في قائمة التهيئة للمفوِّض أي شيء سوى التفويض.',
        'ضع العمل الذي يخص كل الكائنات في جسم الهدف، والعمل الخاص بصورة استدعاء معينة في جسم المفوِّض.',
        'اجعل الهدف <code>private</code> إن كانت صيغته معقدة أو تسمح بتركيبات لا تريدها.',
        'إن كان الفرق بين الـ constructors قيمًا افتراضية بسيطة فجرّب أولًا قيم الأعضاء الافتراضية.',
        'تفادَ <code>init()</code> في الأصناف الجديدة. فهي تُسبب تهيئة مضاعفة ولا تعمل مع <code>const</code> والمراجع.',
        'احجز الموارد في جسم الهدف وليس في جسم المفوِّض، لتتضح حدود «الكائن مبنيّ» عند الاستثناءات.',
        'اكتب التفويض في قائمة التهيئة دائمًا. استدعاء constructor في الجسم ينشئ كائنًا مؤقتًا ولا يغيّر <code>this</code>.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'التفويض هو أن يستدعي constructor آخر من الصنف نفسه في قائمة تهيئته: <code>Class(a) : Class(a, 0) {}</code>.',
        'الهدف (target) هو الذي يهيّئ الأعضاء مرة واحدة. والمفوِّضون أغلفة تمرر القيم.',
        'ترتيب الأجسام: جسم الهدف أولًا، ثم جسم من فوّض إليه، وصولًا إلى جسم المدخل.',
        'قائمة تهيئة المفوِّض لا تحوي إلا التفويض. والحلقات غير سليمة.',
        'استدعاء <code>Class(...)</code> داخل جسم constructor ينشئ كائنًا مؤقتًا ولا يفوّض.',
        'الكائن يُعدّ مبنيًّا بعد انتهاء الهدف. فرمي جسم مفوِّض يُشغّل الـ destructor، ورمي الهدف لا يُشغّله.',
        'التفويض أفضل من <code>init()</code> لأنه يهيّئ مباشرة ويصلح مع <code>const</code> والمراجع.',
        'القيم الافتراضية للأعضاء تكفي حين تكون الفروق قيمًا ثابتة. والتفويض يكفي حين تكون الفروق في طريقة حساب القيم.'
      ]}
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'لاحظتَ في أمثلة هذا الدرس كلمة <code>explicit</code> على بعض الـ constructors وتجاوزناها. سببها أن constructor بمعامل واحد، مثل <code>Rect(int side)</code>، يُستعمل بلا طلب منك لتحويل <code>int</code> إلى <code>Rect</code> أينما احتاج المترجم. في الدرس القادم نتعلم هذا التحويل الضمني، ومتى يفيد ومتى يسبب أخطاء صامتة، ونتعلم <strong>الـ constructors الصريحة</strong> (<span class="en">Explicit Constructors</span>) التي تمنعه.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>struct Point</code> بعضوين <code>x</code> و<code>y</code>، وconstructor هدف <code>Point(int x, int y)</code> يطبع <code>Point(x,y)</code>. أضف <code>Point(int v)</code> يفوّض بالقيمة نفسها للمحورين، و<code>Point()</code> يفوّض إلى <code>Point(0)</code>. أنشئ <code>Point a; Point b(3); Point c(3, 4);</code> وتوقّع ما يُطبع.',
      hint: 'الهدف هو الوحيد الذي يطبع، فكل كائن يطبع سطرًا واحدًا فقط.',
      solution: { h: 'يطبع <code>Point(0,0)</code> ثم <code>Point(3,3)</code> ثم <code>Point(3,4)</code>. كل constructor عدا الهدف يفوّض ولا يطبع.', code: "#include <iostream>\nusing namespace std;\n\nstruct Point {\n    int x, y;\n    Point(int x_, int y_) : x(x_), y(y_) {\n        cout << \"Point(\" << x << \",\" << y << \")\\n\";\n    }\n    Point(int v) : Point(v, v) {}\n    Point() : Point(0) {}\n};\n\nint main() {\n    Point a;\n    Point b(3);\n    Point c(3, 4);\n}" } },
    { type: 'practical', level: 'متوسط',
      q: 'اكتب <code>class Account</code> بالأعضاء <code>owner_</code> و<code>balance_</code> و<code>limit_</code>. الهدف <code>Account(string owner, int balance, int limit)</code> يصحّح الرصيد السالب إلى <code>0</code> ويطبع <code>target</code> ثم الأعضاء. أضف <code>Account(string owner)</code> يفوّض بـ <code>(owner, 0, 100)</code> ويطبع في جسمه <code>owner only</code>، و<code>Account()</code> يفوّض إلى <code>Account("guest")</code> ويطبع <code>default</code>. أنشئ <code>Account a;</code> و<code>Account b("Sara", -5, 50);</code> واذكر الناتج.',
      hint: 'الهدف أولًا، ثم جسم <code>Account(string)</code>، ثم جسم المدخل <code>Account()</code>.',
      solution: { h: 'للكائن <code>a</code> تظهر الأسطر بترتيب: <code>target guest 0 100</code> ثم <code>owner only</code> ثم <code>default</code>. وللكائن <code>b</code> يظهر <code>target Sara 0 50</code> فقط، لأن الرصيد <code>-5</code> صُحّح إلى <code>0</code> ولم يمر بأي مفوِّض.', code: "#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Account {\n    string owner_;\n    int balance_, limit_;\npublic:\n    Account(string owner, int balance, int limit)\n        : owner_(owner), balance_(balance < 0 ? 0 : balance), limit_(limit) {\n        cout << \"target \" << owner_ << \" \" << balance_ << \" \" << limit_ << endl;\n    }\n    Account(string owner) : Account(owner, 0, 100) {\n        cout << \"owner only\" << endl;\n    }\n    Account() : Account(\"guest\") {\n        cout << \"default\" << endl;\n    }\n};\n\nint main() {\n    Account a;\n    Account b(\"Sara\", -5, 50);\n}" } },
    { type: 'practical', level: 'متقدم',
      q: 'حوّل هذا الصنف من <code>init()</code> إلى تفويض: عنده عضو <code>const int id_</code> وعضو <code>std::string name_</code> وعضو <code>int uses_</code>. اجعل الهدف الخاص <code>Item(int id, string name, int uses)</code>، والعام <code>Item(string name)</code> يولّد <code>id</code> من عدّاد ساكن <code>nextId_</code> ويفوّض، و<code>Item()</code> يفوّض بالاسم <code>"unnamed"</code>. اشرح لماذا لم يكن <code>id_</code> ثابتًا ممكنًا مع <code>init()</code>.',
      hint: 'عضو <code>const</code> يُهيَّأ حصرًا في قائمة التهيئة، والدالة <code>init()</code> تعمل في الجسم.',
      solution: { h: 'الهدف يهيّئ <code>const int id_</code> في قائمته، وهذا غير ممكن في جسم <code>init()</code> لأن <code>id_</code> يكون قد تهيّأ قبل الجسم ولا يقبل الإسناد. الناتج: <code>1 unnamed 0</code> ثم <code>2 pen 0</code>. وكل كائن يأخذ رقمًا واحدًا فقط من العدّاد لأنه يُحسب مرة واحدة في الغلاف.', code: "#include <iostream>\n#include <string>\n#include <utility>\nusing namespace std;\n\nclass Item {\n    static inline int nextId_ = 1;\n    const int id_;\n    string name_;\n    int uses_;\n    Item(int id, string name, int uses)\n        : id_(id), name_(std::move(name)), uses_(uses) {}\npublic:\n    Item(string name) : Item(nextId_++, std::move(name), 0) {}\n    Item() : Item(\"unnamed\") {}\n    void print() const { cout << id_ << \" \" << name_ << \" \" << uses_ << endl; }\n};\n\nint main() {\n    Item a;\n    Item b(\"pen\");\n    a.print();\n    b.print();\n}" } }
  ],
  quiz: [
    { type: 'mcq', q: 'أي سطر يعرّف constructor مفوِّضًا؟',
      options: ['<code>S(int a) : x_(a) {}</code>', '<code>S(int a) : S(a, 0) {}</code>', '<code>S(int a) { S(a, 0); }</code>', '<code>S(int a) : Base(a) {}</code>'], answer: 1,
      explain: 'التفويض هو استدعاء constructor من الصنف نفسه في <em>قائمة التهيئة</em>. الخيار الثالث ينشئ مؤقتًا داخل الجسم، والرابع يستدعي constructor الصنف الأساسي.',
      wrong: { 0: 'هذا تهيئة عادية لعضو، لا تفويض.', 2: 'الاستدعاء في الجسم ينشئ كائنًا مؤقتًا ولا يهيّئ الكائن الحالي.', 3: 'هذا constructor الـ base class، ويختلف عن التفويض.' } },
    { type: 'mcq', q: 'إذا فوّض constructor <code>A</code> إلى constructor <code>B</code> وكان لكل منهما جسم يطبع، فما ترتيب تنفيذ الجسمين؟',
      options: ['جسم A ثم جسم B', 'جسم B ثم جسم A', 'يُنفَّذان معًا', 'لا يُنفَّذ جسم A أبدًا'], answer: 1,
      explain: 'ينتهي الهدف (B) أولًا بتهيئة الأعضاء وتنفيذ جسمه، ثم يعود التحكم إلى جسم المفوِّض (A).',
      wrong: { 0: 'هذا ترتيب الاستدعاء لا ترتيب التنفيذ للأجسام.', 2: 'التنفيذ متتابع.', 3: 'يُنفَّذ جسم المفوِّض بعد الهدف.' } },
    { type: 'tf', q: 'يجوز أن يكتب constructor مفوِّض في قائمة تهيئته تفويضًا وتهيئة لعضو آخر معًا.', answer: false,
      explain: 'القائمة لا تقبل إلا التفويض وحده. الهدف يهيّئ الأعضاء كلها، وتهيئة عضو ثانية تعني تهيئته مرتين، فيرفض المترجم ذلك.' },
    { type: 'tf', q: 'إذا رمى جسم constructor مفوِّض استثناءً بعد أن أنهى الهدف عمله، فإن destructor الصنف يُستدعى.', answer: true,
      explain: 'بعد انتهاء الهدف يُعدّ الكائن مبنيًّا بالكامل، فيعمل destructor الصنف ثم تُهدم الأعضاء. أما رمي الهدف نفسه فلا يستدعي destructor الصنف.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: "#include <iostream>\nusing namespace std;\n\nstruct S {\n    int x_;\n    S(int a, int b) : x_(a + b) { cout << \"A\" << x_ << \" \"; }\n    S(int a) : S(a, 10) { cout << \"B\" << x_ << \" \"; x_ += 1; }\n    S() : S(5) { cout << \"C\" << x_ << \" \"; }\n};\n\nint main() {\n    S s;\n    cout << s.x_ << \" \";\n    S t(1);\n    cout << t.x_ << endl;\n}",
      options: ['C16 B15 A15 16 B12 A11 12', 'A15 B15 C16 16 A11 B11 12', 'A15 B16 C16 16 A11 B12 12', 'A15 B15 C15 16 A11 B11 11'], answer: 1,
      explain: '<code>S s;</code> يمر عبر <code>S()</code> ثم <code>S(5)</code> ثم الهدف <code>S(5, 10)</code> فيصير <code>x_=15</code> ويطبع A15. ثم جسم <code>S(5)</code> يطبع B15 ويرفع x_ إلى 16، ثم جسم <code>S()</code> يطبع C16، وتُطبع القيمة 16. وللكائن <code>t</code>: A11 ثم B11 وتصبح x_ = 12.',
      wrong: { 0: 'يعكس الترتيب: أجسام المفوِّضين لا تعمل قبل الهدف.', 2: 'يطبع القيمة بعد الزيادة داخل B، لكن الطباعة تسبق <code>x_ += 1</code>.', 3: 'يطبع C بالقيمة قبل الزيادة، لكن جسم <code>S(5)</code> رفع القيمة قبل أن يعمل جسم <code>S()</code>.' } },
    { type: 'error', q: 'ما مشكلة هذا الكود؟', code: 'struct W {\n    int a_, b_;\n    W(int a, int b) : a_(a), b_(b) {}\n    W(int a) : W(a, 0), b_(1) {}\n};',
      options: ['لا مشكلة، <code>b_</code> سيأخذ القيمة 1 بعد الهدف', 'الخطأ أن القائمة جمعت التفويض مع تهيئة عضو، والمترجم يرفضها', 'الخطأ أن <code>W(int)</code> و<code>W(int, int)</code> لا يمكن أن يتجاورا', 'الخطأ أن الأعضاء لا تُهيَّأ في constructor ذي معامل واحد'], answer: 1,
      explain: 'الرسالة: <em>mem-initializer for W::b_ follows constructor delegation</em>. التفويض يجب أن يكون وحده في القائمة. الحل: <code>W(int a) : W(a, 1) {}</code>.',
      wrong: { 0: 'لا تُهيَّأ مرتين، والمترجم يرفض الكود أصلًا.', 2: 'تحميل الدوال الزائد مسموح.', 3: 'الأعضاء تُهيَّأ بلا قيد على عدد المعاملات.' } },
    { type: 'complete', q: 'أكمل التفويض: <code>Point()</code> يريد أن يستدعي <code>Point(int, int)</code> بالقيمتين صفر.', code: 'struct Point {\n    int x, y;\n    Point(int x_, int y_) : x(x_), y(y_) {}\n    Point() : ____(0, 0) {}\n};', accepted: ['Point', 'Point '],
      explain: 'التفويض يستعمل اسم الصنف نفسه في قائمة التهيئة: <code>Point() : Point(0, 0) {}</code>.' },
    { type: 'analysis', q: 'ما ناتج هذا البرنامج؟', code: "#include <iostream>\nusing namespace std;\n\nstruct Id {\n    static inline int next = 100;\n    int v;\n    Id() : v(next++) {}\n};\n\nstruct Doc {\n    Id id;\n    int pages;\n    Doc(int p) : pages(p) {}\n    Doc() : Doc(1) {}\n    Doc(int a, int b) : Doc(a + b) {}\n};\n\nint main() {\n    Doc a;\n    Doc b(2, 3);\n    Doc c(4);\n    cout << a.id.v << \":\" << a.pages << \" \"\n         << b.id.v << \":\" << b.pages << \" \"\n         << c.id.v << \":\" << c.pages << endl;\n}",
      options: ['100:1 101:5 102:4', '100:1 102:5 104:4', '100:1 101:1 102:1', '100:1 101:5 103:4'], answer: 0,
      explain: 'كل <code>Doc</code> يمر بهدف واحد هو <code>Doc(int)</code>، فيُبنى العضو <code>id</code> مرة واحدة مهما كان عدد المفوِّضين قبله. الأرقام 100 و101 و102، وعدد الصفحات 1 و5 و4.',
      wrong: { 1: 'يظن أن كل constructor في السلسلة يبني <code>id</code> مرة جديدة.', 2: 'ينسى أن <code>b</code> يحمل القيمة <code>a + b = 5</code>، و<code>c</code> القيمة 4.', 3: 'يعدّ ارتفاعًا في العدّاد لا يحدث في أي كائن.' } },
    { type: 'thinking', q: 'لماذا تُفضَّل سلسلة تفويض على دالة <code>init()</code> تستدعيها كل الـ constructors؟',
      options: ['لأن <code>init()</code> لا يمكن أن تكون خاصة', 'لأن <code>init()</code> تعمل بعد تهيئة الأعضاء، فتكلّف تهيئة وإسنادًا ولا تصلح مع <code>const</code> والمراجع', 'لأن التفويض يجعل الـ constructor أسرع دائمًا بمقدار ثابت', 'لأن التفويض يسمح بإنشاء كائنات بلا destructor'], answer: 1,
      explain: 'الأعضاء تُهيَّأ قبل جسم الـ constructor. فكل ما تفعله <code>init()</code> هو إسناد على كائنات بُنيت افتراضيًا، ولا تصلح مع العضو الثابت أو المرجعي. التفويض يمر بقائمة التهيئة في الهدف.',
      wrong: { 0: 'يمكن أن تكون خاصة، لكن هذا لا يحل المشكلة.', 2: 'لا توجد زيادة ثابتة مضمونة، فالفرق يخص الأعضاء غير البسيطة.', 3: 'الـ destructor يعمل في الحالتين بلا علاقة بالتفويض.' } }
  ]
};
