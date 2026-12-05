/* Module 03 — Lesson 12: Object Lifetime */
window.LESSONS['m3-l12'] = {
  ar: 'عمر الكائن (Object Lifetime)',
  meta: { min: 45, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'في الدرس السابق عرفنا من يُنشأ قبل من. اليوم نسأل سؤالًا أعمق: <strong>كم يعيش الكائن؟</strong> فالكائن ليس موجودًا «دائمًا». له لحظة ميلاد حين يكتمل الـ constructor، ولحظة موت حين يبدأ الـ destructor، وما بينهما هو عمره (<span class="en">lifetime</span>). الخطأ الذي يقع فيه المبتدئ، وأحيانًا المحترف، هو استعمال كائن خارج عمره: الإمساك بمرجع أو مؤشر إلى متغير محلي انتهت دالته، أو إلى مؤقت انتهت عبارته. والنتيجة سلوك غير معرَّف قد يبدو «يعمل» اليوم ثم ينهار غدًا.' },
      { t: 'p', h: 'ما يحدد عمر الكائن في C++ هو <strong>مدة التخزين</strong> (<span class="en">storage duration</span>) التي أُنشئ بها: أربع مدد فقط، لكل منها قاعدتها. وإذا حفظتها وعرفت كيف تسأل «من يملك هذا الكائن ومتى يزول؟» قبل أن تكتب أي مؤشر أو مرجع، فقد أمنت أكثر أخطاء الذاكرة شيوعًا.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'تحديد مدة التخزين لأي كائن: تلقائية، ساكنة، ديناميكية، أو خاصة بالخيط (<code>thread_local</code>).',
        'معرفة بداية عمر الكائن ونهايته بدقة، وما الذي يمكن فعله داخل الـ constructor والـ destructor.',
        'فهم عمر المتغير داخل النطاق (<span class="en">block scope</span>) وكيف يُهدم عند كل مخرج: نهاية، <code>break</code>، <code>continue</code>، <code>return</code>.',
        'فهم أن المتغير الساكن داخل دالة يُهيَّأ مرة واحدة عند أول مرور، وأنه يبقى إلى نهاية البرنامج.',
        'معرفة عمر الكائنات المؤقتة (<span class="en">temporaries</span>) وقاعدة إطالة عمرها عند ربطها بمرجع ثابت.',
        'التعرف على المرجع والمؤشر المعلَّقين (<span class="en">dangling</span>) ومصادرهما الشائعة وطرق تفاديهما.',
        'فهم مشكلة ترتيب بناء الكائنات العامة بين الملفات وكيف يعالجها المتغير الساكن المحلي.',
        'ربط العمر بالملكية: استعمال المؤشرات الذكية لتتبع من يحرر الكائن الديناميكي.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'ما عمر الكائن؟' },
      { t: 'def', term: 'Object Lifetime', h: 'الفترة التي يكون فيها الكائن موجودًا وصالحًا للاستعمال. <strong>تبدأ</strong> عند اكتمال الـ constructor، و<strong>تنتهي</strong> عند بدء الـ destructor. قبل البداية وبعد النهاية لا يجوز التعامل مع الكائن على أنه حي، حتى لو كانت ذاكرته ما زالت موجودة فعلًا.' },
      { t: 'p', h: 'لاحظ أن «الذاكرة» غير «الكائن». ذاكرة المتغير المحلي تُحجز عند دخول النطاق وتُرد عند خروجه، أما <em>الكائن</em> فيبدأ حين يُنفَّذ سطر تعريفه ويكتمل بناؤه. وتبقى هذه الدقة مهمة: داخل الـ constructor الكائن لم يكتمل (أعضاؤه تُبنى، وجسمه يعمل)، وداخل الـ destructor الكائن في طور الانتهاء لكن أعضاءه ما زالت حية. أما بعد خروج الـ destructor فأي استعمال لأي مؤشر أو مرجع إليه سلوك غير معرَّف.' },
      { t: 'h3', h: 'مدد التخزين الأربع' },
      { t: 'table', head: ['المدة', 'كيف تنشأ', 'متى يبدأ العمر؟', 'متى ينتهي؟'], rows: [
        ['تلقائية (<span class="en">automatic</span>)', 'متغير محلي عادي، معاملات الدوال', 'عند سطر التعريف', 'عند خروج النطاق'],
        ['ساكنة (<span class="en">static</span>)', 'متغير عام، أو <code>static</code> محلي أو عضو ساكن', 'قبل <code>main</code> للعام، أو عند أول مرور للمحلي', 'نهاية البرنامج، بعكس اكتمال الإنشاء'],
        ['ديناميكية (<span class="en">dynamic</span>)', 'تعبير <code>new</code>', 'عند تنفيذ <code>new</code>', 'عند <code>delete</code> (إن لم يُستدعَ فلا نهاية)'],
        ['خاصة بالخيط (<span class="en">thread</span>)', 'المحدد <code>thread_local</code>', 'مع الخيط (أو عند أول استعمال)', 'عند انتهاء ذلك الخيط، ولكل خيط نسخة']
      ]},
      { t: 'p', h: 'أغلب كودك اليومي تلقائي. الساكن للإعدادات والحالة المشتركة. الديناميكي حين يلزم أن يتجاوز الكائن النطاق الذي أُنشئ فيه. و<code>thread_local</code> نادر في البداية، يكفي أن تعرف أن لكل خيط نسخة مستقلة من المتغير تنتهي مع الخيط. سنعمل في هذا الدرس بالثلاثة الأولى.' },
      { t: 'h3', h: 'النطاق وانتهاء العمر' },
      { t: 'p', h: 'عمر المتغير التلقائي ينتهي عند الخروج من النطاق الذي أُعلن فيه، <strong>بأي طريقة</strong>: الوصول للقوس الأخير، أو <code>return</code>، أو <code>break</code> و<code>continue</code> من حلقة، أو <code>goto</code> إلى الخارج، أو استثناء. في كل هذه الحالات يستدعي المترجم destructors الكائنات التي اكتمل بناؤها في النطاق بعكس ترتيب إنشائها. كذلك كل دورة من دورات الحلقة تدخل جسمها وتخرج منه، فالمتغير المعرَّف داخل جسم الحلقة يُبنى ويُهدم <em>في كل دورة</em> وليس مرة واحدة.' },
      { t: 'h3', h: 'المتغير الساكن المحلي' },
      { t: 'p', h: 'المتغير <code>static</code> داخل دالة له عمر البرنامج لكن نطاقه الدالة. يُهيَّأ <strong>مرة واحدة</strong> عند أول مرور للتنفيذ على سطر تعريفه، وتتجاهل الاستدعاءات التالية سطر التعريف تمامًا، فلا يعاد بناؤه ولا تُعاد قيمته الابتدائية. وهو يُهدم في نهاية البرنامج مع بقية الكائنات الساكنة بعكس اكتمال إنشائها. ومنذ C++11 يضمن المعيار أن هذا البناء آمن حتى لو وصلت عدة خيوط إلى سطر التعريف معًا.' },
      { t: 'callout', k: 'tip', title: 'للتذكر', h: 'الساكن المحلي مثل «متغير عام له قفل على الباب»: يُبنى عند أول دخول، ولا يراه غير الدالة، ويبقى حتى النهاية.' },
      { t: 'h3', h: 'الكائنات المؤقتة (معاينة)' },
      { t: 'p', h: 'التعبير الذي ينشئ كائنًا بلا اسم، مثل <code>T(5)</code> أو قيمة تعيدها دالة تُستعمل في عبارة، ينتج <strong>كائنًا مؤقتًا</strong>. يُهدم المؤقت في نهاية <em>العبارة الكاملة</em> (<span class="en">full-expression</span>) التي أنشأته، أي عند الفاصلة المنقوطة عادةً، ويكون ذلك بعد انتهاء استدعاءات الدوال التي استعملته داخل العبارة نفسها. فالمؤقت صالح أثناء العبارة وميت بعدها.' },
      { t: 'p', h: 'وهناك استثناء مفيد يُسمى <strong>إطالة العمر</strong> (<span class="en">lifetime extension</span>): إن ربطت مؤقتًا بمرجع ثابت اسمه (<code>const T&amp; r = make();</code>) فإن عمر المؤقت يمتد إلى نهاية نطاق المرجع. هذه الإطالة تعمل مع المرجع المعرَّف في المكان نفسه فقط: لا تنتقل عبر دالة تعيد المرجع، ولا تعمل لعضو مرجعي في class ما عدا حالات خاصة. فلا تعتمد عليها إلا في الصيغة البسيطة.' },
      { t: 'h3', h: 'المرجع والمؤشر المعلَّقان' },
      { t: 'def', term: 'Dangling', h: 'مرجع أو مؤشر يشير إلى كائن انتهى عمره. قد تكون الذاكرة نفسها ما تزال تحمل قيمًا قديمة فيبدو البرنامج صحيحًا، وقد يُعاد استعمالها لشيء آخر فتظهر قيم غريبة، وقد ينهار البرنامج. كل استعمال له سلوك غير معرَّف، والمترجم لا يمنعه غالبًا.' },
      { t: 'p', h: 'مصادره الشائعة ثلاثة: إعادة مرجع أو عنوان لمتغير محلي من دالة، والاحتفاظ بمؤشر إلى كائن معرَّف في حلقة بعد انتهائها، واستعمال نتيجة تخص مؤقتًا (<code>c_str()</code> من <code>string</code> مؤقت) بعد انتهاء العبارة. الإصلاح دائمًا واحد في الفكرة: <strong>اجعل ما تشير إليه أطول عمرًا ممن يشير إليه</strong>، أو أعد قيمة بدل الإشارة.' },
      { t: 'code', level: 'BASIC', title: 'لا تشغّل هذا: قوائم تُنتج مراجع معلَّقة', code: String.raw`#include <string>

// ✗ كل دالة هنا تعيد إشارة إلى شيء يموت عند عودتها
const std::string& label() {
    std::string s = "temp";
    return s;                    // s يُهدم عند نهاية الدالة
}

int* address() {
    int x = 5;
    return &x;                   // x يزول بزوال النطاق
}

void keep() {
    const char* p = std::string("abc").c_str();   // المؤقت يموت عند الفاصلة
    // p هنا معلَّق
}`,
        steps: ['<code>label()</code> تعيد مرجعًا إلى <code>s</code> وهو متغير تلقائي ينتهي عمره عند خروج الدالة، فيصل المستدعي إلى مرجع لكائن مهدوم.', '<code>address()</code> تعيد عنوان <code>x</code> وهو منتهي العمر بعد العودة.', '<code>keep()</code> تأخذ مؤشرًا إلى حروف داخل <code>string</code> مؤقتة هُدمت في نهاية العبارة نفسها.'],
        why: 'ليس لهذه الأمثلة مخرجات لأن سلوكها غير معرَّف: قد تطبع «temp» في تجربة وقد تنهار في أخرى. لهذا عرضناها كقوائم للاطلاع فقط. الإصلاح في الأقسام اللاحقة: إعادة القيمة نفسها (<code>return s;</code> بنوع <code>std::string</code>) بدل المرجع.',
        notes: ['أدوات مثل <code>-fsanitize=address</code> تكشف كثيرًا منها أثناء الاختبار.'] },
      { t: 'h3', h: 'الكائنات العامة: فخ الترتيب بين الملفات' },
      { t: 'p', h: 'داخل ملف واحد تُبنى الكائنات العامة بترتيب تعريفها. أما بين <strong>ملفين مصدريين</strong> (<span class="en">translation units</span>) فالترتيب غير محدد: قد يُبنى كائن في <code>b.cpp</code> قبل كائن في <code>a.cpp</code> يعتمد عليه، فيستعمل شيئًا لم يُبنَ بعد. تُعرف هذه المشكلة بـ <span class="en">Static Initialization Order Fiasco</span>. والحل المعتمد: لا تعتمد على كائن عام في ملف آخر، بل اطلبه عبر دالة تعيد <em>ساكنًا محليًا</em> يُبنى عند أول طلب. هكذا يُبنى المعتمَد عليه دائمًا قبل من يطلبه، ويُهدم بعده بحكم عكس الإنشاء.' },
      { t: 'h3', h: 'العمر والملكية' },
      { t: 'p', h: 'أصعب أسئلة العمر تخص الكائنات الديناميكية: من يملك الكائن، ومن يحرره، وهل ما زال حيًا لمن يشير إليه؟ الجواب المنظم هو <strong>الملكية الواضحة</strong>: يملك كائنٌ واحد المورد ويحرره في destructor، ومن عداه يستعمل ولا يحرر. و<code>unique_ptr</code> هو هذا العقد مكتوبًا في النوع، ويسمح بنقل الملكية بين النطاقات (كإعادته من دالة) دون أن يتغير شيء في من يحرر. سنكمل هذا في وحدات لاحقة.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'داخل الـ constructor والـ destructor' },
      { t: 'ul', items: [
        'داخل جسم الـ constructor الأعضاء كلها حية، لكن الكائن نفسه لم يكتمل. فلا تُمرِّر <code>this</code> إلى مكان يحتفظ به ويعدّه كائنًا كاملًا (مثلًا تسجيل نفسك في قائمة قبل اكتمال التهيئة) إن كانت هناك احتمالية فشل لاحقة.',
        'داخل الـ destructor الأعضاء ما زالت حية، فاستعملها لتعرف ماذا تحرر، ولا تُمرر <code>this</code> إلى أي طرف يحتفظ به بعد انتهاء الـ destructor.'
      ]},
      { t: 'h3', h: 'الكائن يعيش ما دام مالكه حيًا' },
      { t: 'p', h: 'القاعدة الذهبية للأعمار هي أن <em>العمر يتبع المالك</em>. الكائن المحلي مالكه النطاق. العضو مالكه الكائن الحاوي. عنصر المصفوفة مالكه المصفوفة. الكائن الذي أنشأه <code>new</code> مالكه من يستدعي <code>delete</code> (أو المؤشر الذكي). وإذا كان المرجع أو المؤشر الذي تحمله يعيش أطول من مالك ما يشير إليه فأنت أمام مشكلة، ولو لم يبدُ ذلك في أول تشغيل.' },
      { t: 'h3', h: 'قاعدة عملية لتفادي التعليق' },
      { t: 'table', head: ['أريد أن...', 'افعل', 'تجنب'], rows: [
        ['أعيد قيمة من دالة', 'أعدها <em>بالقيمة</em> (النسخ أو النقل، والمترجم يحذف النسخة غالبًا)', 'إعادة مرجع أو مؤشر لمتغير محلي'],
        ['أعيد كائنًا يعيش أطول من الدالة', 'أعد <code>unique_ptr</code> أو كائنًا بالقيمة', 'إعادة <code>new</code> مؤشرًا خامًا بلا اتفاق على من يحرره'],
        ['أمرر كائنًا لدالة تستعمله فقط', 'مرجع ثابت <code>const T&amp;</code>', 'تخزين المرجع في مكان يعيش بعد عودة الدالة'],
        ['أحتفظ بنص من دالة', 'خزّنه في <code>std::string</code> وانسخه', 'الاحتفاظ بـ <code>c_str()</code> أو <code>string_view</code> من مؤقت']
      ]},
      { t: 'callout', k: 'warn', title: 'لا تعتمد على destructor ساكن لعمل حرج', h: 'ترتيب الكائنات الساكنة عند نهاية البرنامج معقد، وقد يتدخل خيط يعمل، أو استدعاء <code>_Exit</code>. اجعل الأعمال المهمة (حفظ، إغلاق ملف حرج) صريحة داخل <code>main</code>، ولا تتركها لـ destructor كائن عام وحده.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm3e-lifetime', title: 'مدد التخزين وأعمار الكائنات', cap: 'ينتهي عمر كل كائن بحسب مدة تخزينه: النطاق للتلقائي، البرنامج للساكن، وأمرك للديناميكي.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'مدد التخزين الثلاث في برنامج واحد', code: String.raw`#include <iostream>
using namespace std;

struct Tracer {
    const char* name;
    Tracer(const char* n) : name(n) { cout << "ctor " << name << endl; }
    ~Tracer() { cout << "dtor " << name << endl; }
};

Tracer g("global");                      // مدة تخزين ساكنة

int main() {
    Tracer a("automatic");               // مدة تخزين تلقائية
    static Tracer s("static-local");     // ساكنة، تُبنى عند المرور
    Tracer* d = new Tracer("dynamic");   // ديناميكية، يديرها المبرمج
    cout << "using all four" << endl;
    delete d;
    cout << "main ends" << endl;
}`,
        output: "ctor global\nctor automatic\nctor static-local\nctor dynamic\nusing all four\ndtor dynamic\nmain ends\ndtor automatic\ndtor static-local\ndtor global",
        steps: ['<code>g</code> عام فمدته ساكنة: يُبنى قبل أن يبدأ <code>main</code> وتظهر رسالته أولًا.', '<code>a</code> تلقائي يُبنى عند سطره، و<code>s</code> ساكن محلي يُبنى عند مرور التنفيذ بتعريفه، و<code>d</code> ديناميكي يُبنى عند <code>new</code>.', 'نهدم <code>d</code> بأيدينا بـ <code>delete</code> فتظهر «dtor dynamic» قبل «main ends».', 'عند نهاية <code>main</code> يُهدم <code>a</code> أولًا، ثم الساكنان بعكس اكتمال إنشائهما: <code>s</code> ثم <code>g</code>.'],
        why: 'التمييز بين المدد هو أصل كل سؤال عن العمر. نفس الصنف <code>Tracer</code> يعيش بطرق مختلفة بحسب مكان وطريقة تعريفه، لا بحسب النوع.',
        notes: ['ترتيب البناء والهدم بين الكائنات شرحناه في الدرس السابق، هنا ننتبه إلى <em>متى</em> يبدأ كل عمر وينتهي.'] },
      { t: 'code', level: 'BASIC', title: 'العمر داخل الحلقات والأقواس: كل مخرج يهدم', code: String.raw`#include <iostream>
using namespace std;

struct T {
    int id;
    T(int i) : id(i) { cout << "+" << id << " "; }
    ~T() { cout << "-" << id << " "; }
};

int main() {
    for (int i = 1; i <= 4; ++i) {
        T t(i);                          // يُبنى ويُهدم في كل دورة
        if (i == 2) continue;            // الخروج بـ continue يهدم t
        if (i == 4) break;               // وكذلك break
        cout << "body" << i << " ";
    }
    cout << "| ";
    {
        T outer(10);
        {
            T inner(20);
        }
        cout << "mid ";
    }
    cout << "done" << endl;
}`,
        output: "+1 body1 -1 +2 -2 +3 body3 -3 +4 -4 | +10 +20 -20 mid -10 done",
        steps: ['كل دورة من الحلقة تبني <code>t</code> جديدًا وتهدمه: <code>+1 ... -1</code> ثم <code>+2 ... -2</code> وهكذا. فهو ليس كائنًا واحدًا عبر الدورات.', 'الدورة 2 تخرج بـ <code>continue</code> قبل أن تطبع <code>body</code>، لكن <code>-2</code> يظهر لأن المخرج يهدم <code>t</code>. وكذلك الدورة 4 تنتهي بـ <code>break</code> فتظهر <code>-4</code> ولا تعود الحلقة.', 'الأقواس المتداخلة: <code>outer</code> أولًا، وداخله <code>inner</code> الذي يموت عند قوسه، ثم تُطبع <code>mid</code>، وبعدها يموت <code>outer</code> عند القوس الخارجي.'],
        why: 'المتغير المعرَّف داخل نطاق يعيش بقدر هذا النطاق: لا أكثر ولا أقل. وهذا يعطيك أداة تحكم في العمر: ضع الكائن في أضيق قوس يحتاجه ليموت مبكرًا.' },
      { t: 'code', level: 'INTERMEDIATE', title: 'المتغير الساكن المحلي: يُهيَّأ مرة واحدة', code: String.raw`#include <iostream>
using namespace std;

struct Table {
    Table() { cout << "Table built" << endl; }
    ~Table() { cout << "Table destroyed" << endl; }
    int lookup(int k) const { return k * 10; }
};

int nextId() {
    static int n = 0;                    // يُهيَّأ مرة واحدة فقط
    return ++n;
}

int freshId() {
    int n = 0;                           // تلقائي: يعود صفرًا كل مرة
    return ++n;
}

int lookupOnce(int k) {
    static Table t;                      // يُبنى عند أول استدعاء
    return t.lookup(k);
}

int main() {
    cout << nextId() << nextId() << nextId() << endl;
    cout << freshId() << freshId() << freshId() << endl;
    cout << "before first lookup" << endl;
    cout << lookupOnce(1) << endl;
    cout << lookupOnce(2) << endl;
    cout << "main ends" << endl;
}`,
        output: "123\n111\nbefore first lookup\nTable built\n10\n20\nmain ends\nTable destroyed",
        steps: ['<code>nextId()</code> فيها <code>static int n = 0;</code>: تُنفَّذ التهيئة في الاستدعاء الأول فقط، ثم تستمر القيمة بين الاستدعاءات فتعيد 1 ثم 2 ثم 3.', '<code>freshId()</code> تحوي متغيرًا تلقائيًا <code>n = 0</code> يُنشأ في كل استدعاء، فتعيد 1 دائمًا.', '<code>lookupOnce</code> فيها كائن ساكن محلي من <code>Table</code>: لا تظهر «Table built» قبل «before first lookup»، بل عند أول استدعاء، ولا تتكرر في الثاني.', 'يُهدم <code>Table</code> بعد انتهاء <code>main</code> (سطر «Table destroyed» الأخير).'],
        why: 'الساكن المحلي يجمع ميزتين: بناء كسول (عند الحاجة فقط)، وبقاء حتى نهاية البرنامج. وهو أساس نمط «ساكن عند أول طلب» الذي يحل فخ الترتيب بين الملفات.',
        notes: ['سطر <code>cout << nextId() << nextId() << nextId()</code> مضمون ترتيب تقييمه من اليسار في C++17، فتظهر 123.', 'لو كانت قيمة التهيئة تعتمد على معامل الدالة لتجاهل الاستدعاء الثاني المعامل الجديد. تحذير شائع.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'عمر الكائنات المؤقتة وإطالة العمر', code: String.raw`#include <iostream>
using namespace std;

struct T {
    int id;
    T(int i) : id(i) { cout << "+" << id << " "; }
    ~T() { cout << "-" << id << " "; }
    int twice() const { return id * 2; }
};

T make(int i) { return T(i); }
void show(const T& t) { cout << "show" << t.id << " "; }

int main() {
    cout << "A: ";
    make(1);
    cout << "| B: ";
    int k = make(2).twice();
    cout << "k=" << k << " | C: ";
    show(make(3));
    cout << "| D: ";
    {
        const T& r = make(4);
        cout << "mid" << r.id << " ";
    }
    cout << "end" << endl;
}`,
        output: "A: +1 -1 | B: +2 -2 k=4 | C: +3 show3 -3 | D: +4 mid4 -4 end",
        steps: ['A: <code>make(1);</code> ينتج مؤقتًا يُهدم عند الفاصلة المنقوطة: <code>+1 -1</code> مباشرة.', 'B: <code>make(2).twice()</code> يستعمل المؤقت داخل العبارة فيعطي 4، ويُهدم بعد انتهاء العبارة: <code>+2 -2</code> ثم نطبع <code>k=4</code>.', 'C: المؤقت يمر إلى <code>show</code> بمرجع ثابت، فيظهر <code>show3</code> بين <code>+3</code> و<code>-3</code>، فهو حي أثناء الاستدعاء وميت بعده.', 'D: ربطنا المؤقت بمرجع ثابت <code>r</code> فامتد عمره إلى نهاية القوس: <code>mid4</code> تظهر قبل <code>-4</code>.'],
        why: 'المؤقت صالح داخل عبارته فقط. وإذا احتجته بعدها فاربطه بمرجع ثابت اسمه (أو خزّن نسخة منه). والمقارنة بين C وD تُظهر الفرق: الأولى تنتهي عند الفاصلة، والثانية تمتد بفضل المرجع.',
        notes: ['في C++17 <code>return T(i);</code> يبني الكائن مباشرة في مكانه بلا نسخة ولا نقل، لذا نرى بناءً واحدًا لكل مؤقت.', 'إطالة العمر تعمل مع الربط المباشر فقط (<code>const T&amp; r = make(4);</code>).'] },
      { t: 'code', level: 'ADVANCED', title: 'الملكية الديناميكية: الكائن يتجاوز الدالة التي أنشأته', code: String.raw`#include <iostream>
#include <memory>
#include <string>
using namespace std;

class Res {
    string name_;
public:
    explicit Res(string n) : name_(std::move(n)) { cout << "open " << name_ << endl; }
    ~Res() { cout << "close " << name_ << endl; }
};

unique_ptr<Res> make(const string& n) {
    cout << "factory starts" << endl;
    return make_unique<Res>(n);          // الكائن يعيش بعد خروج الدالة
}

int main() {
    auto a = make("A");
    cout << "back in main" << endl;
    {
        auto b = make("B");
        cout << "inner block ends" << endl;
    }
    a = make("C");                       // يُبنى C ثم يُهدم A
    cout << "after reassign" << endl;
    a.reset();
    cout << "after reset" << endl;
}`,
        output: "factory starts\nopen A\nback in main\nfactory starts\nopen B\ninner block ends\nclose B\nfactory starts\nopen C\nclose A\nafter reassign\nclose C\nafter reset",
        steps: ['الدالة <code>make</code> تبني <code>Res</code> وتعيده في <code>unique_ptr</code>، فيعيش بعد انتهاء الدالة التي أنشأته: عمره عمر مالكه لا عمر الدالة.', 'المتغير <code>b</code> في القوس الداخلي يملك <code>B</code> فيغلق عند القوس: <code>close B</code> بعد «inner block ends».', '<code>a = make("C")</code>: يُبنى <code>C</code> أولًا ثم يُنقل إلى <code>a</code>، وعند ذلك يُغلق الكائن القديم <code>A</code>. فترى <code>open C</code> قبل <code>close A</code>.', '<code>a.reset()</code> يحرر <code>C</code> فورًا. ما بعده لا يوجد ما يُهدم عند نهاية <code>main</code>.'],
        why: 'هذا هو عمر ديناميكي مُدار: كل كائن له مالك واحد معلوم، ولا مكان لـ <code>delete</code> يدوي، ولا نافذة لتسريب أو تحرير مزدوج. والعمر يتبع المالك لا النطاق الذي أُنشئ فيه.',
        notes: ['<code>explicit</code> قبل constructor المعامل الواحد يمنع التحويل الضمني من <code>string</code> إلى <code>Res</code>.', 'تعيين مؤشر جديد إلى <code>unique_ptr</code> يهدم القديم بعد بناء الجديد في هذا المثال، لأن بناء الكائن الجديد يتم قبل التعيين.'] },
      { t: 'code', level: 'ADVANCED', title: 'علاج ترتيب الكائنات العامة بساكن محلي', code: String.raw`#include <iostream>
using namespace std;

struct Registry {
    Registry()  { cout << "Registry up" << endl; }
    ~Registry() { cout << "Registry down" << endl; }
    void add(const char* n) { cout << "  registered " << n << endl; }
};

Registry& registry() {
    static Registry r;                   // يُبنى عند أول طلب له
    return r;
}

struct Plugin {
    const char* name;
    Plugin(const char* n) : name(n) {
        registry().add(name);            // نطلب السجل وقت بناء الكائن العام
        cout << "Plugin " << name << " up" << endl;
    }
    ~Plugin() { cout << "Plugin " << name << " down" << endl; }
};

Plugin p1("p1");
Plugin p2("p2");

int main() {
    cout << "main runs" << endl;
}`,
        output: "Registry up\n  registered p1\nPlugin p1 up\n  registered p2\nPlugin p2 up\nmain runs\nPlugin p2 down\nPlugin p1 down\nRegistry down",
        steps: ['الكائنان العامان <code>p1</code> و<code>p2</code> يُبنيان قبل <code>main</code>، وفي كل constructor نطلب السجل عبر <code>registry()</code>.', 'أول طلب يبني السجل <code>r</code> (الساكن المحلي) ويكتمل بناؤه <em>قبل</em> أن يكمل <code>p1</code> بناءه. فيظهر «Registry up» أولًا.', 'عند الهدم تُعكس الأحداث بحسب اكتمال الإنشاء: <code>p2</code> ثم <code>p1</code> ثم السجل. فالسجل أطول عمرًا ممن يستعمله، كما نريد.'],
        why: 'لم نعتمد على ترتيب تعريف بين ملفات: من يحتاج السجل يطلبه، وبذلك يُضمن بناؤه قبله وهدمه بعده. هذه هي الطريقة المعتمدة لإدارة الكائنات المشتركة العامة.',
        notes: ['الأفضل تقليل الكائنات العامة من الأساس وتمرير ما يلزم بالمعاملات.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'معاملة تتراجع تلقائيًا عند الخروج المبكر', code: String.raw`#include <iostream>
using namespace std;

class Account {
    int balance_;
public:
    explicit Account(int b) : balance_(b) {}
    int balance() const { return balance_; }
    void set(int b) { balance_ = b; }
};

class Transaction {
    Account& acc_;
    int saved_;
    bool committed_ = false;
public:
    explicit Transaction(Account& a) : acc_(a), saved_(a.balance()) {}
    Transaction(const Transaction&) = delete;
    Transaction& operator=(const Transaction&) = delete;
    void commit() { committed_ = true; }
    ~Transaction() {
        if (!committed_) {
            acc_.set(saved_);            // تراجع تلقائي عند الخروج بلا commit
            cout << "  rolled back to " << saved_ << endl;
        }
    }
};

bool withdraw(Account& acc, int amount, int fee) {
    Transaction tx(acc);
    acc.set(acc.balance() - amount);
    if (acc.balance() < 0) return false;     // خروج مبكر: تراجع
    acc.set(acc.balance() - fee);
    if (acc.balance() < 0) return false;     // خروج مبكر آخر: تراجع
    tx.commit();
    return true;
}

void attempt(Account& acc, int amount, int fee) {
    cout << "try " << amount << "+" << fee << endl;
    bool ok = withdraw(acc, amount, fee);
    cout << "  ok=" << ok << " balance=" << acc.balance() << endl;
}

int main() {
    cout << boolalpha;
    Account acc(100);
    attempt(acc, 60, 5);
    attempt(acc, 50, 5);
    attempt(acc, 30, 20);
}`,
        output: "try 60+5\n  ok=true balance=35\ntry 50+5\n  rolled back to 35\n  ok=false balance=35\ntry 30+20\n  rolled back to 35\n  ok=false balance=35",
        steps: ['<code>Transaction</code> يحفظ الرصيد الأصلي في الـ constructor ويستعيده في الـ destructor ما لم يُستدعَ <code>commit()</code>.', 'المحاولة الأولى تصل إلى <code>commit()</code> فتنجح، والـ destructor لا يرجع شيئًا.', 'في المحاولتين الثانية والثالثة يحدث <code>return false</code> مبكر قبل <code>commit</code> (مرة بعد السحب ومرة بعد الرسوم)، فيتراجع الـ destructor إلى 35.'],
        why: 'عمر الكائن مربوط بنطاق الدالة فهو يشهد كل طريق خروج. بدل أن نكتب «استعد الرصيد» في كل <code>return</code> نكتبها مرة واحدة في destructor. نفس النمط في المعاملات الحقيقية: «إن لم أُثبت فتراجع».',
        notes: ['حظرنا النسخ لأن نسختين من المعاملة ستتراجعان مرتين.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'سجل الكائنات الحية: عمر ينتهي بإلغاء التسجيل', code: String.raw`#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Widget;
vector<const Widget*> live;              // سجل الكائنات الحية

class Widget {
    string name_;
public:
    explicit Widget(string n) : name_(std::move(n)) { live.push_back(this); }
    Widget(const Widget&) = delete;
    Widget& operator=(const Widget&) = delete;
    ~Widget() { live.erase(find(live.begin(), live.end(), this)); }
    const string& name() const { return name_; }
};

void dump(const char* label) {
    cout << label << ": " << live.size() << " [";
    for (size_t i = 0; i < live.size(); ++i) cout << (i ? " " : "") << live[i]->name();
    cout << "]" << endl;
}

int main() {
    dump("start");
    Widget a("a");
    {
        Widget b("b");
        Widget c("c");
        dump("inner");
    }
    dump("after block");
    Widget* h = new Widget("heap");
    dump("with heap");
    delete h;
    dump("end");
}`,
        output: "start: 0 []\ninner: 3 [a b c]\nafter block: 1 [a]\nwith heap: 2 [a heap]\nend: 1 [a]",
        steps: ['كل <code>Widget</code> يضع عنوانه في <code>live</code> عند بنائه ويحذفه عند هدمه.', 'في القوس الداخلي <code>b</code> و<code>c</code> مسجلان فيظهران في «inner»، وبعد القوس يختفيان فيبقى <code>a</code> وحده.', 'الكائن الديناميكي <code>heap</code> يظهر ما دام حيًا ويختفي عند <code>delete</code>. وفي النهاية يبقى <code>a</code> حتى ينتهي <code>main</code>.'],
        why: 'السجل يحمل مؤشرات إلى كائنات، فلو لم يلغِ الكائن تسجيله عند موته لبقي السجل يشير إلى كائنات ميتة (مؤشرات معلَّقة). الـ destructor هو المكان الذي يضمن إلغاء التسجيل في كل المخارج.',
        notes: ['القائمة تخزن مؤشرات لا تملك الكائنات، فهي «مراقبة» فقط: من يملكها غيرها.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'مدد التخزين: المقارنة', head: ['', 'تلقائية', 'ساكنة', 'ديناميكية'], rows: [
        ['يبدأ العمر', 'عند سطر التعريف', 'قبل <code>main</code> أو عند أول مرور', 'عند <code>new</code>'],
        ['ينتهي العمر', 'عند خروج النطاق', 'نهاية البرنامج', 'عند <code>delete</code>'],
        ['من يتحكم؟', 'المترجم', 'المترجم', 'المبرمج (أو مؤشر ذكي)'],
        ['حجم الكائن', 'محدود بحجم المكدس', 'ثابت معروف', 'يحدد وقت التشغيل'],
        ['الخطر الأشهر', 'مرجع معلَّق عند الإرجاع', 'ترتيب البناء بين الملفات', 'تسريب أو تحرير مزدوج'],
        ['مثال', '<code>T t;</code> داخل دالة', '<code>static T t;</code>', '<code>new T</code>']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'bank', t: 'معاملات وتراجع', h: 'كائن معاملة بنطاق الدالة يتراجع تلقائيًا في كل خروج لا يمر بـ <code>commit</code>.' },
        { ic: 'cpu', t: 'ذاكرة مؤقتة (cache) مشتركة', h: 'ساكن محلي يُبنى عند أول طلب ويبقى حتى نهاية البرنامج: بناء كسول بلا فخ ترتيب.' },
        { ic: 'file', t: 'كائن يخرج من دالة', h: 'دالة مصنع (factory) تعيد <code>unique_ptr</code> فيصبح عمر الكائن مرتبطًا بمن استلمه.' },
        { ic: 'shield', t: 'مراقبون وسجلات', h: 'كائن يسجل نفسه عند البناء ويلغي تسجيله عند الهدم لئلا يبقى مؤشر معلَّق في السجل.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`const std::string& greeting() {
    std::string s = "hello";
    return s;                    // ✗ مرجع إلى متغير سينتهي عمره
}
// std::cout << greeting();      // سلوك غير معرَّف`, why: '<code>s</code> متغير تلقائي ينتهي عمره عند خروج الدالة. المرجع المعاد يشير إلى كائن هُدم، وأي قراءة منه سلوك غير معرَّف.', right: String.raw`std::string greeting() {
    std::string s = "hello";
    return s;                    // ✓ تُعاد القيمة (تُنقل أو تُحذف نسختها)
}`, avoid: 'لا تعد مرجعًا أو مؤشرًا إلى متغير محلي. أعد بالقيمة. أما إعادة مرجع فاحصرها فيما يعيش أطول من الدالة (عضو في كائن حي، متغير ساكن).' },
      { t: 'fix', wrong: String.raw`const char* name = std::string("abc").c_str();  // ✗
std::cout << name;               // المؤقت مات عند الفاصلة المنقوطة`, why: '<code>c_str()</code> يشير إلى حروف داخل الـ <code>string</code> المؤقتة، وهي تُهدم عند نهاية العبارة فيصبح <code>name</code> مؤشرًا معلَّقًا.', right: String.raw`std::string tmp = "abc";         // ✓ كائن بنطاق أطول
const char* name = tmp.c_str();
std::cout << name;`, avoid: 'لا تحتفظ بمؤشر أو مرجع داخلي (<code>c_str()</code>، <code>data()</code>، <code>string_view</code>) من كائن مؤقت. اجعل الكائن نفسه يعيش بقدر استعمالك.' },
      { t: 'fix', wrong: String.raw`Item* last = nullptr;
for (int i = 0; i < 3; ++i) {
    Item it(i);
    last = &it;                  // ✗ it يموت في نهاية كل دورة
}
last->use();                     // ← مؤشر معلَّق`, why: 'المتغير المعرَّف داخل جسم الحلقة يُبنى ويُهدم في كل دورة. بعد الحلقة يشير <code>last</code> إلى كائن انتهى عمره.', right: String.raw`std::vector<Item> items;
for (int i = 0; i < 3; ++i)
    items.emplace_back(i);       // ✓ المصفوفة تملك العناصر
items.back().use();`, avoid: 'لا تحتفظ بعنوان متغير يعيش أقل مما تعيشه أنت. إن احتجت الكائن بعد الحلقة فاجعله مملوكًا لحاوية معرَّفة قبل الحلقة.' },
      { t: 'fix', wrong: String.raw`int baseFor(int x) {
    static int base = x;         // ✗ يُهيَّأ بأول استدعاء فقط
    return base;
}
// baseFor(5) → 5 ، baseFor(9) → 5 أيضًا`, why: 'تهيئة المتغير الساكن المحلي تحدث مرة واحدة. تتجاهل الاستدعاءات اللاحقة سطر التعريف، فلا تأخذ قيمة <code>x</code> الجديدة.', right: String.raw`int baseFor(int x) {
    static int base = 0;         // ✓ حالة مشتركة بين الاستدعاءات
    base += x;
    return base;                 // ← أو لا تستعمل static إن لم تكن الحالة مشتركة
}`, avoid: 'لا تضع قيمة تتغير بتغير المعاملات في تهيئة <code>static</code>. استعمله للحالة التي تريدها فعلًا أن تبقى وتتراكم.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'قبل أن تأخذ مرجعًا أو مؤشرًا اسأل: من يملك هذا الكائن، وهل يعيش أطول مني؟',
        'أعد القيم من الدوال بالقيمة، ولا تعد مرجعًا أو عنوانًا لمتغير محلي.',
        'ضع كل كائن في أضيق نطاق يحتاجه، فيموت مبكرًا ويحرر ما يملك في الوقت المناسب.',
        'لا تحتفظ بنتيجة <code>c_str()</code> أو <code>data()</code> أو <code>string_view</code> من مؤقت.',
        'لا تعتمد على ترتيب بناء الكائنات العامة بين الملفات: استعمل ساكنًا محليًا عند أول طلب، أو قلل الكائنات العامة.',
        'اجعل الديناميكي في <code>unique_ptr</code> بملكية واحدة واضحة، وانقل الملكية بالإرجاع أو <code>std::move</code>.',
        'كل كائن يسجل نفسه في مكان خارجي يلغي تسجيله في destructor.',
        'فعّل <code>-Wall -Wextra</code> وجرّب <code>-fsanitize=address,undefined</code> لكشف الاستعمال بعد انتهاء العمر.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'عمر الكائن يبدأ باكتمال الـ constructor وينتهي ببدء الـ destructor، وعمر الذاكرة قد يكون أطول.',
        'أربع مدد تخزين: تلقائية (النطاق)، ساكنة (البرنامج)، ديناميكية (<code>new</code> إلى <code>delete</code>)، خاصة بالخيط.',
        'المتغير التلقائي يُهدم عند أي خروج من نطاقه: نهاية، <code>break</code>، <code>continue</code>، <code>return</code>، استثناء. ومتغير جسم الحلقة يُبنى ويُهدم في كل دورة.',
        'الساكن المحلي يُهيَّأ مرة واحدة عند أول مرور ويبقى للنهاية.',
        'المؤقت يموت في نهاية العبارة الكاملة، ما لم يُربط بمرجع ثابت فيمتد عمره إلى نهاية نطاق المرجع.',
        'المرجع أو المؤشر المعلَّق يشير إلى كائن انتهى عمره: استعماله سلوك غير معرَّف ويجب تجنبه بأن تعيد القيم وتحدد المالك.',
        'ترتيب بناء الكائنات العامة بين الملفات غير محدد، ويعالج بساكن محلي يُبنى عند أول طلب.',
        'العمر يتبع المالك: النطاق، أو الكائن الحاوي، أو المؤشر الذكي.'
      ]}
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'أخذنا في هذا الدرس معاينة سريعة للكائنات المؤقتة: تُهدم في نهاية العبارة، وقد يمتد عمرها بمرجع ثابت. في الدرس القادم نخصص لها درسًا كاملًا: <strong>الكائنات المؤقتة</strong> (<span class="en">Temporary Objects</span>). متى تُنشأ، وكيف تتولد من التحويلات وقيم الإرجاع، وما علاقتها بتحسينات النسخ، وكيف نتجنب الأخطاء التي تنشأ عن فهم عمرها فهمًا خاطئًا.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>struct Tracer</code> بمعرّف <code>id</code> يطبع <code>+id</code> في الـ constructor و<code>-id</code> في الـ destructor. ثم حلقة <code>for</code> من 0 إلى 2 تبني <code>Tracer t(i)</code> في جسمها، وتخرج بـ <code>continue</code> عند <code>i == 1</code>، وتطبع <code>body</code> + i في غير ذلك. ما الناتج؟',
      hint: 'كل دورة تبني <code>t</code> وتهدمه، وكل مخرج (حتى <code>continue</code>) يهدم الكائن.',
      solution: { h: 'يطبع <code>+0 body0 -0 +1 -1 +2 body2 -2</code>. في الدورة 1 يُنفَّذ <code>continue</code> قبل <code>body</code> لكن <code>-1</code> يظهر لأن الخروج من نطاق الجسم يهدم <code>t</code> أيًّا كان المخرج.', code: String.raw`#include <iostream>
using namespace std;

struct Tracer {
    int id;
    Tracer(int i) : id(i) { cout << "+" << id << " "; }
    ~Tracer() { cout << "-" << id << " "; }
};

int main() {
    for (int i = 0; i < 3; ++i) {
        Tracer t(i);
        if (i == 1) continue;
        cout << "body" << i << " ";
    }
    cout << endl;
}` } },
    { type: 'practical', level: 'متوسط', q: 'اكتب دالة <code>ticket()</code> تعيد 101 ثم 102 ثم 103 عند استدعائها ثلاث مرات (استعمل متغيرًا ساكنًا محليًا)، ودالة <code>touch()</code> فيها كائن ساكن محلي من <code>Cache</code> يطبع رسالة في الـ constructor والـ destructor. استدعِ <code>touch()</code> مرتين بين رسالتي <code>start</code> و<code>end</code>. ما الناتج، ومتى تظهر رسالة الـ destructor؟',
      hint: 'الساكن المحلي يُبنى عند أول مرور على تعريفه فقط، ويُهدم بعد انتهاء <code>main</code>.',
      solution: { h: 'يطبع 101 102 103، ثم <code>start</code>، ثم عند أول <code>touch()</code> تظهر «Cache built» مرة واحدة فقط، ثم «touched» مرتين، ثم <code>end</code>. رسالة «Cache destroyed» تأتي آخر شيء بعد انتهاء <code>main</code>.', code: String.raw`#include <iostream>
using namespace std;

struct Cache {
    Cache() { cout << "Cache built" << endl; }
    ~Cache() { cout << "Cache destroyed" << endl; }
};

int ticket() {
    static int last = 100;
    return ++last;
}

void touch() {
    static Cache c;
    cout << "touched" << endl;
}

int main() {
    cout << ticket() << " " << ticket() << " " << ticket() << endl;
    cout << "start" << endl;
    touch();
    touch();
    cout << "end" << endl;
}` } },
    { type: 'analysis', level: 'متقدم', q: 'ما الخطأ في الدالة التالية؟ وكيف تصلحها بطريقتين مختلفتين؟',
      code: String.raw`const std::string& firstWord(const std::string& text) {
    std::string word = text.substr(0, text.find(' '));
    return word;
}`,
      hint: 'ما عمر <code>word</code>؟ وماذا تعيد الدالة بالضبط؟',
      solution: { h: '<code>word</code> متغير تلقائي ينتهي عمره عند خروج الدالة، فالمرجع المعاد معلَّق وقراءته سلوك غير معرَّف. الإصلاح الأول والأفضل: أن تعيد الدالة <code>std::string</code> بالقيمة (<code>std::string firstWord(...)</code> و<code>return word;</code>)، فيُنقل الناتج أو تُحذف نسخته. الإصلاح الثاني: أن تغيّر الواجهة إلى دالة تملأ معاملًا مرجعيًا يملكه المستدعي (<code>void firstWord(const std::string&amp; text, std::string&amp; out)</code>) فيكون عمر النتيجة بيد من طلبها. أما المرجع إلى <code>text</code> نفسه فكان ليصح لأنه يعيش أطول من الدالة، لكن الجزء المقتطع كائن جديد لا بد أن يملكه أحد.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما مدة تخزين كائن أنشأه التعبير <code>new T</code>؟', options: ['تلقائية: يُهدم عند نهاية النطاق', 'ساكنة: يُهدم عند نهاية البرنامج', 'ديناميكية: يبقى حتى <code>delete</code>', 'خاصة بالخيط'], answer: 2,
      explain: 'كائن <code>new</code> عمره بيد المبرمج: يبقى حتى يُستدعى <code>delete</code> عليه، ولا يزول بزوال المؤشر المحلي الذي يحمل عنوانه.',
      wrong: { 0: 'التلقائي هو المتغير المحلي العادي لا ما أنشأه <code>new</code>.', 1: 'الساكن للعام و<code>static</code>، ولو لم يُحذف كائن الـ heap لم يُهدم أصلًا.', 3: 'هذه لـ <code>thread_local</code>.' } },
    { type: 'mcq', q: 'متى يُهيَّأ المتغير <code>static int n = 0;</code> داخل دالة؟', options: ['في كل استدعاء للدالة', 'مرة واحدة عند أول مرور على تعريفه', 'قبل <code>main</code> دائمًا', 'عند نهاية البرنامج'], answer: 1,
      explain: 'الساكن المحلي يُهيَّأ مرة واحدة عند أول وصول التنفيذ إلى سطر تعريفه، وتتجاهل الاستدعاءات اللاحقة هذا السطر.',
      wrong: { 0: 'هذا حال المتغير التلقائي لا الساكن.', 2: 'هذا للكائنات العامة. الساكن المحلي يبنى عند أول مرور.', 3: 'ينتهي عمره في النهاية لا يبدأ فيها.' } },
    { type: 'tf', q: 'إذا ربطنا كائنًا مؤقتًا بمرجع ثابت <code>const T&amp; r = make();</code> فإن عمر المؤقت يمتد إلى نهاية نطاق <code>r</code>.', answer: true, explain: 'هذه قاعدة إطالة العمر: الربط المباشر بمرجع ثابت يمدد عمر المؤقت إلى نهاية نطاق المرجع.' },
    { type: 'tf', q: 'يجوز إعادة مرجع إلى متغير محلي من دالة ما دمنا نستعمله فورًا بعد العودة.', answer: false, explain: 'المتغير المحلي ينتهي عمره بخروج الدالة، فالمرجع معلَّق ولو استُعمل فورًا: سلوك غير معرَّف، قد يبدو صحيحًا مصادفة فقط.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct T {
    int id;
    T(int i) : id(i) { cout << "+" << id << " "; }
    ~T() { cout << "-" << id << " "; }
};
T make(int i) { return T(i); }
void show(const T& t) { cout << "show" << t.id << " "; }
int main() {
    show(make(1));
    cout << "| ";
    const T& r = make(2);
    cout << "mid ";
    make(3);
    cout << "end ";
}`, options: ['+1 show1 -1 | +2 mid +3 -3 end -2', '+1 show1 | -1 +2 mid +3 end -3 -2', '+1 -1 show1 | +2 mid +3 -3 end -2', '+1 show1 -1 | +2 +3 mid -3 end -2'], answer: 0,
      explain: 'المؤقت الأول يعيش حتى نهاية العبارة <code>show(make(1));</code> فتظهر <code>show1</code> قبل <code>-1</code>. المرجع <code>r</code> يمدد عمر المؤقت الثاني إلى نهاية <code>main</code> فيُهدم <code>-2</code> آخر شيء. أما <code>make(3);</code> فمؤقت يُهدم فورًا عند الفاصلة.',
      wrong: { 1: 'المؤقتات المحذوفة تُهدم عند نهاية عبارتها لا لاحقًا.', 2: 'المؤقت حي أثناء استدعاء <code>show</code> فتسبق <code>show1</code> الهدم.', 3: '<code>make(3);</code> لا يُبنى قبل <code>mid</code>: العبارة تأتي بعد الطباعة.' } },
    { type: 'error', q: 'ما المشكلة في هذا السطر؟', code: String.raw`const char* p = std::string("hi").c_str();
std::cout << p;`, options: ['لا مشكلة: <code>c_str()</code> ينسخ النص', '<code>p</code> يشير إلى حروف <code>string</code> مؤقتة هُدمت في نهاية العبارة الأولى', 'لا يجوز إنشاء <code>string</code> بلا اسم', 'الخطأ في <code>cout</code> لا في السطر الأول'], answer: 1,
      explain: '<code>c_str()</code> لا ينسخ بل يشير إلى مخزن داخلي للـ <code>string</code> المؤقتة، وتُهدم عند الفاصلة المنقوطة فيصبح <code>p</code> معلَّقًا والقراءة سلوك غير معرَّف.',
      wrong: { 0: 'العكس: يعيد مؤشرًا إلى مخزن الكائن نفسه.', 2: 'إنشاء مؤقت جائز، والمشكلة في عمره.', 3: '<code>cout</code> سليم لو كان <code>p</code> صالحًا.' } },
    { type: 'complete', q: 'أي كلمة محجوزة تجعل المتغير المحلي يعيش حتى نهاية البرنامج ويُهيَّأ مرة واحدة؟', code: String.raw`int counter() {
    ____ int n = 0;
    return ++n;
}`, accepted: ['static'], explain: 'المحدد <code>static</code> يعطي المتغير المحلي مدة تخزين ساكنة: يُهيَّأ عند أول مرور ويبقى بين الاستدعاءات.' },
    { type: 'analysis', q: 'ما ناتج هذا البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct T {
    int id;
    T(int i) : id(i) { cout << "+" << id << " "; }
    ~T() { cout << "-" << id << " "; }
};
int main() {
    for (int i = 1; i <= 3; ++i) {
        T t(i);
        if (i == 2) break;
        cout << "b" << i << " ";
    }
    cout << "| ";
}`, options: ['+1 b1 -1 +2 -2 |', '+1 b1 +2 -1 -2 |', '+1 b1 -1 +2 | -2', '+1 b1 -1 +2 -2 +3 b3 -3 |'], answer: 0,
      explain: 'كل دورة تبني <code>t</code> وتهدمه. الدورة 1 تطبع <code>b1</code> ثم تنتهي فيُهدم <code>-1</code>. الدورة 2 تبني <code>+2</code> ثم <code>break</code> يخرج من الحلقة لكنه يهدم <code>t</code> أولًا (<code>-2</code>). ثم تُطبع <code>|</code>.',
      wrong: { 1: '<code>t</code> من الدورة 1 يُهدم عند نهايتها قبل بناء الثاني.', 2: '<code>break</code> يهدم <code>t</code> قبل مغادرة الحلقة، لا بعد <code>|</code>.', 3: '<code>break</code> أوقف الحلقة فلم تبدأ الدورة 3.' } },
    { type: 'thinking', q: 'لماذا يعدّ نمط «ساكن محلي داخل دالة تعيد مرجعًا» حلًا لمشكلة ترتيب بناء الكائنات العامة بين الملفات؟', options: ['لأن المترجم يرتب الملفات تلقائيًا', 'لأنه يُبنى عند أول طلب له، فيكتمل قبل من يطلبه ويُهدم بعده', 'لأن الساكن المحلي لا يُهدم أبدًا', 'لأنه يعمل فقط حين يوجد ملف واحد'], answer: 1,
      explain: 'الساكن المحلي يُبنى عند أول مرور، فمن يطلبه يضمن وجوده. وبما أن بناءه اكتمل قبل اكتمال بناء الطالب فهدمه يأتي بعد هدم الطالب بحكم عكس الإنشاء.',
      wrong: { 0: 'ترتيب الملفات بين وحدات الترجمة غير محدد ولا يتدخل المترجم فيه.', 2: 'يُهدم عند نهاية البرنامج كغيره من الساكن.', 3: 'يحل المشكلة تحديدًا حين تتعدد الملفات.' } }
  ]
};
