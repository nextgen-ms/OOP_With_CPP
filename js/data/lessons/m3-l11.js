/* Module 03 — Lesson 11: Constructor and Destructor Execution Order */
window.LESSONS['m3-l11'] = {
  ar: 'ترتيب تنفيذ الـ Constructor والـ Destructor',
  meta: { min: 45, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'في الدرسين الأخيرين عرفنا أن الكائن يبدأ بـ constructor وينتهي بـ destructor. لكن البرامج الحقيقية لا تحوي كائنًا واحدًا: فيها كائنات محلية متتابعة، وأعضاء داخل كائنات، ومصفوفات، وكائنات عامة، وكائنات على الـ heap. والسؤال الذي يتكرر عند كل من يتتبع ناتج برنامج فيه رسائل طباعة: <strong>من يُنشأ أولًا ومن يُهدم أولًا؟</strong> والجواب ليس تخمينًا ولا يختلف من مترجم لآخر، فلغة C++ تحدده بقواعد ثابتة تكفي بضع دقائق لحفظها.' },
      { t: 'p', h: 'أهمية هذا الدرس عملية قبل أن تكون أكاديمية. حين يعتمد كائن على آخر (اتصال يكتب في سجل، قفل يحمي بيانات، مخزن يُفرَّغ في ملف) فإن الترتيب يفصل بين برنامج سليم وبرنامج يستعمل شيئًا مات قبل لحظة. وسنتعلم هنا كيف نقرأ الترتيب بدقة، وكيف نصمم الـ class بحيث يصبح الترتيب الصحيح هو الترتيب الوحيد الممكن.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'تطبيق قاعدة الإنشاء بترتيب التعريف والهدم بالعكس على المتغيرات المحلية في النطاقات المتداخلة وفي الدوال.',
        'التمييز بين ترتيب إعلان الأعضاء وترتيب كتابتها في قائمة التهيئة، ومعرفة أيهما يحكم التنفيذ فعلًا.',
        'تتبع كائن يحوي كائنات أخرى (<span class="en">member objects</span>) على أكثر من مستوى: من يُبنى قبل جسم الـ constructor ومن يُهدم بعد جسم الـ destructor.',
        'معرفة ترتيب إنشاء وهدم عناصر المصفوفات، والمصفوفات متعددة الأبعاد.',
        'قراءة ترتيب الكائنات العامة والساكنة والمحلية في برنامج واحد.',
        'فهم أن كائنات الـ heap يحدد المبرمج لحظة هدمها بـ <code>delete</code>، وأن <code>delete[]</code> يهدم عناصر المصفوفة بالعكس.',
        'استنتاج ترتيب الإنشاء والهدم عند فشل constructor في منتصف البناء (استثناء).',
        'استعمال الترتيب كأداة تصميم: ضع ما يعتمد عليه غيرك أولًا، وتعرّف على شكل الترتيب مع الوراثة كمعاينة سريعة لما سنفصله في الوحدة 5.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'القاعدة الأم: الهدم صورة معكوسة للإنشاء' },
      { t: 'def', term: 'Execution Order', h: 'ترتيب التنفيذ: التسلسل الذي يستدعي به المترجم الـ constructors عند بناء الكائنات والـ destructors عند هدمها. القاعدة العامة أن <strong>ما اكتمل بناؤه أولًا يُهدم أخيرًا</strong>، وما اكتمل بناؤه أخيرًا يُهدم أولًا.' },
      { t: 'p', h: 'لماذا هذه القاعدة بالذات؟ لأن الكائن الذي أُنشئ لاحقًا قد استعمل في بنائه كائنًا أُنشئ قبله (مرّر إليه مرجعًا، أو أخذ منه قيمة، أو سجّل نفسه عنده). فلو هُدم السابق أولًا لبقي اللاحق يشير إلى ما لم يعد موجودًا. الهدم العكسي يجعل كل كائن يموت وكل ما اعتمد عليه ما زال حيًا. وهذا هو نفس انضباط المكدس (<span class="en">stack</span>): آخر من دخل أول من يخرج.' },
      { t: 'h3', h: 'المتغيرات المحلية' },
      { t: 'p', h: 'داخل نطاق واحد يُبنى كل متغير محلي عند وصول التنفيذ إلى سطر تعريفه، لا قبل ذلك. لذلك الكائن المعرَّف بعد <code>return</code> مبكر لا يُبنى ولا يُهدم. وعند الخروج من النطاق، بأي طريقة، تُهدم الكائنات التي اكتمل بناؤها بعكس ترتيب بنائها. وكل قوس <code>{ }</code> جديد نطاق مستقل بحياته الخاصة، كما أن كل استدعاء دالة له نطاق جسمه الذي تنتهي به كائناته قبل العودة إلى المستدعي.' },
      { t: 'h3', h: 'الأعضاء: ترتيب الإعلان وحده هو المرجع' },
      { t: 'p', h: 'عند بناء كائن له أعضاء من أنواع لها constructors، يُبنى كل عضو <strong>بترتيب إعلانه داخل الـ class</strong>، ثم يبدأ جسم الـ constructor. هنا فخ شهير: ترتيب الأعضاء في <em>قائمة التهيئة</em> لا يغيّر شيئًا من الترتيب الفعلي. يمكنك كتابة القائمة بأي ترتيب، لكن التنفيذ يتبع الإعلان دائمًا، والمترجم قد ينبهك بتحذير <code>-Wreorder</code> حين يختلف الترتيبان.' },
      { t: 'callout', k: 'warn', title: 'قائمة التهيئة لا تحدد الترتيب', h: 'لو اعتمد عضو على قيمة عضو آخر في قائمة التهيئة، فاعتماده سليم فقط إذا كان العضو الآخر <em>معلنًا قبله</em> في الـ class. كتابة القائمة بالترتيب الصحيح لا تكفي ولا تضمن شيئًا. التعديل الوحيد المؤثر هو نقل سطر الإعلان نفسه.' },
      { t: 'h3', h: 'الكائن الحاوي مقابل أعضائه' },
      { t: 'table', head: ['المرحلة', 'عند الإنشاء', 'عند الهدم'], rows: [
        ['1', 'الأعضاء بترتيب إعلانها', 'جسم destructor الكائن الحاوي'],
        ['2', 'جسم constructor الكائن الحاوي', 'الأعضاء بعكس ترتيب إعلانها'],
        ['النتيجة', 'الكائن الحاوي هو <em>آخر</em> ما يكتمل', 'الكائن الحاوي هو <em>أول</em> ما يبدأ بالهدم']
      ]},
      { t: 'p', h: 'بهذا يصح تصور بسيط: الكائن الحاوي «غلاف» يُغلَق بعد اكتمال محتواه ويُفتَح قبل تفكيكه. وفي جسم الـ constructor وجسم الـ destructor تكون كل الأعضاء حية وصالحة للاستعمال، ولهذا يستطيع الـ destructor أن يقرأ أعضاءه ليعرف ماذا يحرر.' },
      { t: 'h3', h: 'المصفوفات' },
      { t: 'p', h: 'عناصر المصفوفة <code>T a[n]</code> تُبنى بترتيب الفهرس من <code>0</code> إلى <code>n-1</code>، وتُهدم بعكس ذلك من <code>n-1</code> إلى <code>0</code>. وإن أعطيت قائمة تهيئة أقصر من الحجم فُهيئت العناصر الأولى بها وبُنيت بقية العناصر بالـ constructor الافتراضي، فلا بد أن يكون موجودًا. والمصفوفة متعددة الأبعاد تُبنى عناصرها بترتيب الصفوف (آخر فهرس يتغير أسرع)، وتُهدم بعكس ذلك بالضبط.' },
      { t: 'h3', h: 'الكائنات العامة والساكنة والمحلية' },
      { t: 'ul', items: [
        '<strong>الكائن العام (<span class="en">global</span>) أو الساكن في نطاق الملف:</strong> يُبنى قبل أن يبدأ تنفيذ جسم <code>main</code> ويُهدم بعد انتهائه، بترتيب تعريفه داخل الملف الواحد وعكسه عند الهدم.',
        '<strong>الكائن المحلي الساكن (<code>static</code> داخل دالة):</strong> يُبنى عند أول مرور للتنفيذ على سطر تعريفه ولمرة واحدة، ويُهدم عند نهاية البرنامج.',
        '<strong>المحلي العادي:</strong> يُبنى عند سطر تعريفه ويُهدم عند نهاية نطاقه، وهذا قبل أي كائن ساكن أو عام في نهاية البرنامج.',
        'القاعدة الموحدة لنهاية البرنامج: تُهدم الكائنات الساكنة بعكس ترتيب <em>اكتمال إنشائها</em>، فالمحلي الساكن الذي بُني بعد عام يُهدم قبله.'
      ]},
      { t: 'callout', k: 'note', title: 'عدة ملفات مصدرية', h: 'ترتيب بناء الكائنات العامة بين <em>ملفات مصدرية مختلفة</em> (<span class="en">translation units</span>) غير محدد. لا تبنِ شيئًا على ترتيب بين ملفين. سنفصل هذه المشكلة ومعالجتها في الدرس القادم. في هذا الدرس نكتفي بملف واحد ترتيبه واضح.' },
      { t: 'h3', h: 'كائنات الـ heap' },
      { t: 'p', h: 'الكائن الذي ينشئه <code>new</code> يُبنى عند تنفيذ تعبير <code>new</code> ولا يُهدم إلا عند <code>delete</code> عليه. لا يوجد ترتيب تلقائي بين كائنين على الـ heap: أنت من يقرر الترتيب بتسلسل سطور <code>delete</code>. أما مصفوفة <code>new T[n]</code> فلها ترتيب داخلي كأي مصفوفة: تُبنى من الأول للأخير وتُهدم بـ <code>delete[]</code> من الأخير للأول. والكائن الذي لا يُستدعى عليه <code>delete</code> لا يُنفَّذ له destructor أبدًا، ولو انتهى البرنامج.' },
      { t: 'h3', h: 'معاينة: الوراثة' },
      { t: 'p', h: 'حين يرث class من آخر فالقاعدة نفسها: الأب جزء من الابن وأول ما يُبنى. فيُبنى <em>الأب</em> أولًا، ثم أعضاء الابن بترتيب إعلانها، ثم جسم constructor الابن. ويُهدم عكس هذا تمامًا: جسم destructor الابن، ثم أعضاؤه بالعكس، ثم الأب. هذه معاينة فقط، والتفاصيل (قائمة التهيئة للأب، الـ <code>virtual</code> destructor، الوراثة المتعددة) مكانها الوحدة 5.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'ما يحدث إذا فشل الـ constructor في المنتصف' },
      { t: 'p', h: 'إن رمى constructor استثناءً قبل نهايته فالكائن لم يكتمل، وبذلك <strong>لا يُنفَّذ destructor له</strong>. لكن الأعضاء التي اكتمل بناؤها قبل نقطة الفشل تُهدم بعكس ترتيب بنائها كالمعتاد، أما العضو الذي رمى فلم يكتمل فلا يُهدم، وأما الأعضاء التي بعده في الإعلان فلم تُبنَ أصلًا. فتصل إلى الحالة المنطقية: لا تتسرب موارد الأعضاء الكاملة، ولا يُهدم ما لم يُبنَ.' },
      { t: 'p', h: 'وتأتي من هنا نصيحة التصميم التي ذكرناها: كل مورد في عضو له destructor خاص به. لو حجز constructor الكائن الحاوي ذاكرة خام بنفسه ثم رمى لاحقًا لتسربت، لأن destructor الحاوي لن يعمل. أما لو كانت الذاكرة في <code>vector</code> مكتمل البناء فالـ vector هو من يُهدم.' },
      { t: 'h3', h: 'الترتيب كأداة تصميم' },
      { t: 'p', h: 'لأن الإعلان يحدد الترتيب، فإن ترتيب الأعضاء داخل الـ class جزء من تصميمه. القاعدة العملية: ضع الأعضاء بحيث <strong>يأتي المعتمَد عليه قبل المعتمِد</strong>. السجل (<span class="en">logger</span>) قبل الاتصال الذي يكتب فيه، والإعدادات قبل ما يقرأ منها، والقفل قبل البيانات التي يحميها. هكذا يُبنى كل شيء وما يحتاجه جاهز، ويُهدم كل شيء وما يحتاجه ما زال موجودًا. وهذا الشرط لا يفرضه المترجم عليك، ويصعب اكتشافه بالاختبار لأن الخطأ يظهر كسلوك غير معرَّف أحيانًا فقط.' },
      { t: 'h3', h: 'وظيفة قراءة المخرجات' },
      { t: 'p', h: 'عندما تُعطى برنامجًا فيه رسائل في الـ constructor والـ destructor وتُسأل عن ناتجه، اتبع هذه الخطوات: (1) حدد الكائنات العامة وابدأ بها، (2) ادخل <code>main</code> ونفّذ سطرًا سطرًا، وعند كل تعريف كائن اطبع رسالة constructor مع رسائل أعضائه قبل جسمه، (3) اكتب بجانب كل نطاق قائمة بما أُنشئ فيه، (4) عند كل إغلاق نطاق أو <code>return</code> اطبع رسائل الـ destructor بعكس القائمة، (5) في النهاية اهدم المحلي في <code>main</code>، ثم الساكن والعام بعكس إنشائها. كل خطأ تقريبًا يأتي من القفز فوق إحدى هذه الخطوات.' },
      { t: 'callout', k: 'tip', title: 'قائمة ذهنية', h: 'ارسم عمودًا لكل نطاق. الإنشاء يضيف إلى أسفل العمود، والهدم يزيل من الأسفل أولًا. هذه طريقة المكدس، وهي تعطي الإجابة الصحيحة دائمًا لهذا النوع من الأسئلة.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm3e-order', title: 'ترتيب الإنشاء والهدم لكائن له أعضاء', cap: 'الأعضاء تُبنى بترتيب الإعلان قبل جسم الـ constructor، وتُهدم بعكس ذلك بعد جسم الـ destructor.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'المتغيرات المحلية عبر النطاقات والدوال', code: String.raw`#include <iostream>
using namespace std;

struct Mark {
    const char* tag;
    Mark(const char* t) : tag(t) { cout << "+" << tag << " "; }
    ~Mark() { cout << "-" << tag << " "; }
};

void inner() {
    Mark x("x");
    Mark y("y");
    cout << "[inner body] ";
}

int main() {
    Mark a("a");
    Mark b("b");
    inner();
    Mark c("c");
    cout << "[main body] ";
}`,
        output: "+a +b +x +y [inner body] -y -x +c [main body] -c -b -a",
        steps: ['<code>main</code> تُنشئ <code>a</code> ثم <code>b</code> فتطبع <code>+a +b</code>. بعد ذلك تستدعي <code>inner()</code> التي تبني <code>x</code> ثم <code>y</code>.', 'جسم <code>inner</code> يطبع <code>[inner body]</code>، وعند عودتها تُهدم متغيراتها بالعكس <code>-y -x</code> قبل أن تتابع <code>main</code>. فنطاق الدالة ينتهي بعودتها.', 'بعد العودة يُبنى <code>c</code> ثم يُطبع <code>[main body]</code>. وعند نهاية <code>main</code> تُهدم الثلاثة بعكس إنشائها: <code>-c -b -a</code>.', 'لاحظ أن <code>c</code> يُهدم قبل <code>b</code> مع أنه بُني بعد استدعاء الدالة: الترتيب يخص ترتيب إنشاء الكائنات المتبقية حية في النطاق نفسه فقط.'],
        why: 'استعملنا رموزًا قصيرة <code>+</code> و<code>-</code> في سطر واحد لنرى التسلسل كله دفعة واحدة. هذا أسلوب مفيد لاختبار فهمك: اكتب توقعك قبل التشغيل ثم قارن.',
        notes: ['لم تُبنَ <code>c</code> قبل استدعاء <code>inner()</code> لأن إنشاء الكائن يحدث عند وصول التنفيذ إلى سطر تعريفه.'] },
      { t: 'code', level: 'BASIC', title: 'ترتيب الإعلان لا ترتيب قائمة التهيئة', code: String.raw`#include <iostream>
using namespace std;

struct Part {
    int id;
    Part(int i) : id(i) { cout << "Part" << id << " built" << endl; }
    ~Part() { cout << "Part" << id << " destroyed" << endl; }
};

class Gadget {
    Part first_;                  // أُعلن أولًا
    Part second_;                 // أُعلن ثانيًا
public:
    Gadget() : second_(2), first_(1) {          // الترتيب هنا معكوس عن الإعلان
        cout << "Gadget body" << endl;
    }
    ~Gadget() { cout << "~Gadget body" << endl; }
};

int main() {
    Gadget g;
}`,
        output: "Part1 built\nPart2 built\nGadget body\n~Gadget body\nPart2 destroyed\nPart1 destroyed",
        steps: ['كتبنا قائمة التهيئة <code>second_(2), first_(1)</code> بترتيب معكوس عن إعلان الأعضاء.', 'ومع ذلك يُبنى <code>first_</code> أولًا لأنه أُعلن أولًا، ثم <code>second_</code>، ثم يبدأ جسم <code>Gadget()</code>.', 'عند الهدم يعمل جسم <code>~Gadget</code> أولًا ثم <code>Part2</code> ثم <code>Part1</code>.'],
        why: 'القائمة تحدد بماذا نُهيئ كل عضو، أما الإعلان فيحدد متى. افصل في ذهنك بين «القيمة» و«الترتيب» ولن تتعثر في هذا الفخ.',
        notes: ['المترجم (<code>g++ -Wall</code>) يعطي تحذير <code>-Wreorder</code> هنا ولا يمنع البناء، فخذ التحذير بجدية.', 'الأفضل كتابة القائمة بنفس ترتيب الإعلان دائمًا لتطابق ما يقرأه الإنسان مع ما يحدث فعلًا.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'كائنات داخل كائنات على مستويين', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Room {
    string name_;
public:
    Room(string n) : name_(std::move(n)) { cout << "  Room " << name_ << " up" << endl; }
    ~Room() { cout << "  Room " << name_ << " down" << endl; }
};

class Floor {
    int level_;
    Room hall_;
    Room office_;
public:
    Floor(int level)
        : level_(level), hall_("hall" + to_string(level)), office_("office" + to_string(level)) {
        cout << " Floor " << level_ << " ready" << endl;
    }
    ~Floor() { cout << " Floor " << level_ << " closing" << endl; }
};

class Building {
    Floor ground_;
    Floor first_;
public:
    Building() : ground_(0), first_(1) { cout << "Building open" << endl; }
    ~Building() { cout << "Building closing" << endl; }
};

int main() {
    Building b;
    cout << "inside main" << endl;
}`,
        output: "Room hall0 up\n  Room office0 up\n Floor 0 ready\n  Room hall1 up\n  Room office1 up\n Floor 1 ready\nBuilding open\ninside main\nBuilding closing\n Floor 1 closing\n  Room office1 down\n  Room hall1 down\n Floor 0 closing\n  Room office0 down\n  Room hall0 down",
        steps: ['<code>Building</code> يحوي <code>ground_</code> ثم <code>first_</code> من النوع <code>Floor</code>، وكل <code>Floor</code> يحوي <code>Room</code> اسمه <code>hall</code> وآخر <code>office</code>.', 'قبل أي رسالة من جسم <code>Building()</code>: يُبنى <code>ground_</code> كاملًا (غرفتاه ثم جسمه)، ثم <code>first_</code> كاملًا بالطريقة نفسها. ثم تظهر «Building open».', 'عند الهدم ينعكس كل شيء على كل مستوى: جسم <code>~Building</code> أولًا، ثم <code>first_</code> (جسمه ثم <code>office</code> ثم <code>hall</code>)، ثم <code>ground_</code> بالطريقة نفسها.', 'لو رسمت الشجرة لوجدت الإنشاء يتبع تجولًا يبدأ من الأعماق، والهدم هو المسار المعكوس.'],
        why: 'القاعدة تطبَّق بشكل تكراري (<span class="en">recursive</span>): كل كائن عضو يمر بنفس إجراء الإنشاء والهدم داخل نفسه. لست بحاجة لحفظ حالة خاصة، يكفي فهم القاعدة وتطبيقها طبقةً طبقة.',
        notes: ['<code>to_string</code> من <code>&lt;string&gt;</code> تحوّل الرقم إلى نص، واستعملناها لتركيب أسماء الغرف.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'مصفوفات الكائنات وقائمة التهيئة الجزئية', code: String.raw`#include <iostream>
using namespace std;

class Item {
    int id_;
    static int made_;                    // يعدّ العناصر المبنية افتراضيًا
public:
    Item() : id_(++made_) { cout << "default(" << id_ << ") "; }
    Item(int id) : id_(id) { cout << "make(" << id_ << ") "; }
    ~Item() { cout << "free(" << id_ << ") "; }
};
int Item::made_ = 0;

int main() {
    cout << "A: ";
    {
        Item row[3];
    }
    cout << endl << "B: ";
    {
        Item row[3] = {Item(10), Item(20)};
    }
    cout << endl << "C: ";
    {
        Item grid[2][2];
    }
    cout << endl;
}`,
        output: "A: default(1) default(2) default(3) free(3) free(2) free(1)\nB: make(10) make(20) default(4) free(4) free(20) free(10)\nC: default(5) default(6) default(7) default(8) free(8) free(7) free(6) free(5)",
        steps: ['الحالة A: ثلاثة عناصر افتراضية تأخذ المعرفات 1 و2 و3 بالترتيب، وتُهدم 3 ثم 2 ثم 1.', 'الحالة B: القائمة <code>{Item(10), Item(20)}</code> أقصر من الحجم، فبُني العنصران الأولان بها والثالث بالـ constructor الافتراضي (المعرف 4). الهدم يبدأ بالفهرس الأخير: 4 ثم 20 ثم 10.', 'الحالة C: مصفوفة 2×2 تُبنى بترتيب الصفوف (5 و6 ثم 7 و8) وتُهدم بعكس ذلك تمامًا: 8 ثم 7 ثم 6 ثم 5.'],
        why: 'المعرّف الذي يعطيه العدّاد الساكن عند كل بناء افتراضي يعطينا «أثرًا» يكشف الترتيب، فنرى أن الفهرس 0 أول من يُبنى وآخر من يُهدم. أسلوب العدّاد يتكرر كثيرًا عند اختبار الترتيب.',
        notes: ['<code>Item(10)</code> داخل قائمة التهيئة تُبنى مباشرة في موضع العنصر (بلا نسخ) في C++17.', 'لا تعتمد على ترتيب هدم عناصر <code>std::vector</code>: المعيار لا يحدده، والمصفوفة الخام هي ما تضمن هذا الترتيب.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'معاينة الوراثة: الأب ثم العضو ثم الابن', code: String.raw`#include <iostream>
using namespace std;

struct Engine {
    Engine()  { cout << "Engine()" << endl; }
    ~Engine() { cout << "~Engine()" << endl; }
};
struct Vehicle {                         // الأب
    Vehicle()  { cout << "Vehicle()" << endl; }
    ~Vehicle() { cout << "~Vehicle()" << endl; }
};
struct Truck : Vehicle {                 // الابن
    Engine engine_;
    Truck()  { cout << "Truck()" << endl; }
    ~Truck() { cout << "~Truck()" << endl; }
};

int main() {
    Truck t;
}`,
        output: "Vehicle()\nEngine()\nTruck()\n~Truck()\n~Engine()\n~Vehicle()",
        steps: ['<code>Truck</code> يرث من <code>Vehicle</code> ويحوي عضوًا <code>engine_</code>.', 'البناء: الأب <code>Vehicle()</code> أولًا، ثم عضو الابن <code>Engine()</code>، ثم جسم <code>Truck()</code>.', 'الهدم: جسم <code>~Truck()</code>، ثم عضوه <code>~Engine()</code>، ثم <code>~Vehicle()</code>. هي الصورة المعكوسة تمامًا.'],
        why: 'القاعدة نفسها بلا استثناء: الأب جزء من الابن وهو ما يُبنى أولًا ويُهدم آخرًا. سنعرف في الوحدة 5 كيف نمرر وسائط إلى constructor الأب، وما معنى destructor افتراضي.',
        notes: ['هذا المثال لا يستعمل مؤشرًا للأب، فلا يحتاج إلى <code>virtual</code>. موضوع الهدم عبر مؤشر الأب مؤجل إلى الوحدة 5.'] },
      { t: 'code', level: 'ADVANCED', title: 'عام وساكن محلي ومحلي: من يعيش أطول؟', code: String.raw`#include <iostream>
using namespace std;

struct Tracer {
    const char* name;
    Tracer(const char* n) : name(n) { cout << "ctor " << name << endl; }
    ~Tracer() { cout << "dtor " << name << endl; }
};

Tracer g1("global1");
Tracer g2("global2");

void visit() {
    static Tracer once("static-local");
    cout << "visit" << endl;
}

int main() {
    cout << "main starts" << endl;
    Tracer local("local");
    visit();
    visit();
    cout << "main ends" << endl;
}`,
        output: "ctor global1\nctor global2\nmain starts\nctor local\nctor static-local\nvisit\nvisit\nmain ends\ndtor local\ndtor static-local\ndtor global2\ndtor global1",
        steps: ['الكائنان <code>g1</code> و<code>g2</code> يُبنيان قبل أن يُطبع «main starts»: هما عامان ويبدأ عمرهما مع البرنامج، بترتيب تعريفهما.', '<code>local</code> يُبنى عند سطره داخل <code>main</code>. ثم أول استدعاء لـ <code>visit()</code> يبني <code>once</code> (الساكن المحلي)، والاستدعاء الثاني لا يبنيه مجددًا.', 'عند نهاية <code>main</code> يُهدم <code>local</code> أولًا، ثم تبدأ مرحلة هدم الساكن: <code>once</code> الذي اكتمل بناؤه آخرًا، ثم <code>g2</code>، ثم <code>g1</code>.'],
        why: 'عمر الكائن الساكن مرتبط بالبرنامج لا بالنطاق. وبما أن <code>once</code> اكتمل بناؤه بعد <code>g2</code> فهو يُهدم قبله، وهذا تطبيق للقاعدة الأم على كائنات النطاق الساكن.',
        notes: ['ترتيب بناء الكائنات العامة هنا مضمون لأنها كلها في ملف واحد. بين ملفين لا ضمان.'] },
      { t: 'code', level: 'ADVANCED', title: 'كائنات الـ heap: أنت من يحدد الترتيب', code: String.raw`#include <iostream>
using namespace std;

class Unit {
    int id_;
    static int next_;
public:
    Unit() : id_(++next_) { cout << "Unit" << id_ << " up" << endl; }
    ~Unit() { cout << "Unit" << id_ << " down" << endl; }
};
int Unit::next_ = 0;

int main() {
    Unit* p = new Unit;                  // Unit1
    Unit* q = new Unit;                  // Unit2
    cout << "-- delete in creation order --" << endl;
    delete p;
    delete q;
    cout << "-- array of three --" << endl;
    Unit* arr = new Unit[3];             // Unit3, Unit4, Unit5
    delete[] arr;
    cout << "-- forgotten --" << endl;
    Unit* lost = new Unit;               // Unit6: لا delete
    (void)lost;
    cout << "end of main" << endl;
}`,
        output: "Unit1 up\nUnit2 up\n-- delete in creation order --\nUnit1 down\nUnit2 down\n-- array of three --\nUnit3 up\nUnit4 up\nUnit5 up\nUnit5 down\nUnit4 down\nUnit3 down\n-- forgotten --\nUnit6 up\nend of main",
        steps: ['أنشأنا <code>p</code> (Unit1) ثم <code>q</code> (Unit2) بـ <code>new</code>، ثم هدمناهما بترتيب الإنشاء نفسه: <code>delete p; delete q;</code>. لم يعاكس شيء الترتيب لأن لا قاعدة تلقائية هنا: تسلسل سطورك هو الترتيب.', '<code>new Unit[3]</code> تبني Unit3 و4 و5 بالترتيب، و<code>delete[]</code> يهدمها 5 ثم 4 ثم 3 كأي مصفوفة.', '<code>lost</code> (Unit6) لم نستدعِ عليه <code>delete</code>، فلا تظهر رسالة «Unit6 down» أبدًا مع انتهاء البرنامج: لا destructor، وهذا تسرب.'],
        why: 'عند كائنات الـ heap تتحمل مسؤولية الترتيب. إن اعتمد <code>q</code> على <code>p</code> فعليك أن تحذف <code>q</code> أولًا. والأسهل ألا تدير الترتيب بيدك: ضع كل كائن في مؤشر ذكي يعلن بنفسه نطاقه، فيحصل هدمها بترتيب النطاقات تلقائيًا.',
        notes: ['<code>(void)lost;</code> تمنع تحذير «متغير غير مستعمل» وتوضح أننا نترك المؤشر عمدًا. هذا تسرب مقصود للتوضيح، لا يصلح في كود حقيقي.', 'يطلق نظام التشغيل الذاكرة عند انتهاء العملية، لكن دون تنفيذ destructor. لذلك لو كان الـ destructor يغلق ملفًا أو يسجل خاتمة، لضاع ذلك.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'خدمة تعتمد على سجل: الترتيب يحمي من الاستعمال بعد الموت', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Logger {
public:
    Logger()  { cout << "[log] opened" << endl; }
    void say(const string& m) { cout << "[log] " << m << endl; }
    ~Logger() { cout << "[log] closed" << endl; }
};

class Connection {
    Logger& log_;
public:
    explicit Connection(Logger& l) : log_(l) { log_.say("connection up"); }
    ~Connection() { log_.say("connection down"); }
};

class Service {
    Logger log_;              // يجب أن يسبق من يستعمله
    Connection conn_;
public:
    Service() : log_(), conn_(log_) { log_.say("service ready"); }
    ~Service() { log_.say("service stopping"); }
};

int main() {
    Service s;
    cout << "working..." << endl;
}`,
        output: "[log] opened\n[log] connection up\n[log] service ready\nworking...\n[log] service stopping\n[log] connection down\n[log] closed",
        steps: ['<code>Service</code> يعلن <code>log_</code> قبل <code>conn_</code>، لأن الاتصال يحتفظ بمرجع للسجل ويكتب فيه حتى عند إغلاقه.', 'البناء: السجل أولًا، ثم الاتصال (الذي يكتب «connection up» في سجل موجود فعلًا)، ثم جسم الخدمة.', 'الهدم: جسم <code>~Service</code> (يكتب «service stopping» والسجل حي)، ثم <code>conn_</code> (يكتب «connection down» والسجل ما زال حيًا)، ثم أخيرًا السجل نفسه يُغلق.'],
        why: 'لو عكسنا سطري الإعلان لانهدم السجل قبل الاتصال، ولكتب destructor الاتصال في كائن مات: سلوك غير معرَّف. المترجم لا يحذرك، فالانضباط في ترتيب الإعلان هو الضمان الوحيد. اجعل المعتمَد عليه أولًا في الـ class.' },
      { t: 'code', level: 'REAL-WORLD', title: 'فشل الإنشاء في المنتصف: من يُهدم ومن لا يُهدم', code: String.raw`#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

class Part {
    string name_;
public:
    Part(string n, bool fail = false) : name_(std::move(n)) {
        cout << "building " << name_ << endl;
        if (fail) throw runtime_error(name_ + " failed");
        cout << "built " << name_ << endl;
    }
    ~Part() { cout << "destroying " << name_ << endl; }
};

class Machine {
    Part a_;
    Part b_;
    Part c_;
public:
    Machine() : a_("a"), b_("b", true), c_("c") { cout << "Machine body" << endl; }
    ~Machine() { cout << "~Machine" << endl; }
};

int main() {
    try {
        Machine m;
        cout << "never reached" << endl;
    } catch (const exception& e) {
        cout << "caught: " << e.what() << endl;
    }
}`,
        output: "building a\nbuilt a\nbuilding b\ndestroying a\ncaught: b failed",
        steps: ['<code>Machine</code> يبني <code>a_</code> بنجاح (<code>building a</code> ثم <code>built a</code>).', 'ثم يبدأ بناء <code>b_</code> فيطبع <code>building b</code> ويرمي استثناءً قبل أن يكتمل. لا <code>built b</code>، ولا <code>destroying b</code> لأن <code>b_</code> لم يكتمل.', 'الأعضاء المكتملة قبل نقطة الفشل (<code>a_</code>) تُهدم تلقائيًا: <code>destroying a</code>. أما <code>c_</code> فلم يُبنَ، وجسم <code>Machine()</code> لم يُنفَّذ، و<code>~Machine</code> لم يُستدعَ لأن الكائن لم يكتمل.', 'بعد ذلك فقط يصل التنفيذ إلى <code>catch</code> في <code>main</code>. الموارد حُررت قبل معالجة الخطأ.'],
        why: 'هذا ما يجعل الأعضاء ذات الـ destructor أمانًا تلقائيًا: لا تحتاج الخدمة إلى كود تنظيف لحالة «فشلت في منتصف البناء». يكفي أن يملك كل عضو موردًا واحدًا ويحرره بنفسه.',
        notes: ['لا يُستدعى destructor كائن لم يكتمل بناؤه، لكن أعضاءه المكتملة تُهدم بعكس الترتيب.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'ترتيب الإنشاء والهدم حسب نوع الكائن', head: ['النوع', 'متى يُبنى؟', 'متى يُهدم؟', 'ترتيب الهدم بين أمثاله'], rows: [
        ['محلي في نطاق', 'عند سطر تعريفه', 'عند نهاية النطاق', 'عكس الإنشاء'],
        ['عضو في كائن', 'قبل جسم constructor الحاوي', 'بعد جسم destructor الحاوي', 'عكس ترتيب الإعلان'],
        ['عنصر في مصفوفة', 'بترتيب الفهرس 0 ... n-1', 'عند هدم المصفوفة', 'من n-1 إلى 0'],
        ['عام/ساكن في ملف', 'قبل <code>main</code> (بترتيب التعريف)', 'بعد <code>main</code>', 'عكس اكتمال الإنشاء'],
        ['ساكن محلي', 'عند أول مرور على تعريفه', 'عند نهاية البرنامج', 'يدخل مع بقية الساكنة بعكس الإنشاء'],
        ['على الـ heap', 'عند <code>new</code>', 'عند <code>delete</code> فقط', 'ما تكتبه أنت'],
        ['الأب في الوراثة (معاينة)', 'قبل أعضاء الابن وجسمه', 'بعد أعضاء الابن', 'عكس البناء']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'shield', t: 'سجل وخدمات', h: 'الأخبار والتنبيهات المكتوبة عند الإغلاق تحتاج سجلًا حيًا. ضع السجل أولًا ليبقى حيًا آخر الجميع.' },
        { ic: 'bank', t: 'اتصال ومعاملة', h: 'كائن المعاملة (transaction) يعتمد على كائن الاتصال: يُبنى بعده ويُهدم قبله، لتتراجع المعاملة قبل أن يُغلق الاتصال.' },
        { ic: 'file', t: 'مخزن وملف', h: 'مخزن مؤقت يفرّغ محتواه في ملف عند هدمه. الملف يجب أن يُعلن قبل المخزن حتى يبقى مفتوحًا أثناء التفريغ.' },
        { ic: 'cpu', t: 'مصفوفة مكوّنات', h: 'مصفوفة أجهزة أو لاعبين أو أزرار: تُبنى بالفهرس 0 أولًا وتُهدم بآخر فهرس أولًا، وهو ما يعتمد عليه من يفترض آخر من أضيف أول من يُزال.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Buffer {
    int* data_;
    int size_;
public:
    Buffer(int n)
        : size_(n), data_(new int[size_]) {}   // ✗ data_ يُبنى أولًا
};`, why: 'الإعلان هو المرجع: <code>data_</code> أُعلن قبل <code>size_</code> فيُهيَّأ أولًا، ويقرأ <code>size_</code> قبل أن تأخذ قيمة. القيمة عشوائية وحجم الحجز غير معروف: سلوك غير معرَّف. كتابة <code>size_(n)</code> أولًا في القائمة لا تنفع.', right: String.raw`class Buffer {
    int size_;
    int* data_;                        // ✓ الحجم أولًا
public:
    Buffer(int n)
        : size_(n), data_(new int[n]) {}   // ✓ ونستعمل n مباشرة
};`, avoid: 'استعمل معامل الـ constructor (<code>n</code>) لا عضوًا آخر عند التهيئة. وإن لزم الاعتماد على عضو فاجعله معلنًا قبل المعتمِد، وأبقِ قائمة التهيئة بنفس ترتيب الإعلان.' },
      { t: 'fix', wrong: String.raw`class Service {
    Connection conn_;          // ✗ يعلَن قبل السجل
    Logger log_;
public:
    Service() : conn_(log_), log_() {}   // log_ لم يُبنَ بعد!
};`, why: '<code>conn_</code> يُبنى أولًا ويأخذ مرجعًا إلى <code>log_</code> لم يُبنَ، ثم يُهدم السجل قبل الاتصال فيكتب الاتصال في سجل ميت عند إغلاقه. كلتا اللحظتين سلوك غير معرَّف.', right: String.raw`class Service {
    Logger log_;               // ✓ المعتمَد عليه أولًا
    Connection conn_;
public:
    Service() : log_(), conn_(log_) {}
};`, avoid: 'رتّب الأعضاء من الأقل اعتمادًا إلى الأكثر اعتمادًا، واكتب تعليقًا عند الأعضاء التي يشترط الترتيب لها.' },
      { t: 'fix', wrong: String.raw`Cache* c = new Cache;
Store* s = new Store(*c);     // s يحتفظ بمرجع إلى c
delete c;                     // ✗ هُدم المعتمَد عليه أولًا
delete s;                     // ← Store يستعمل c بعد موته`, why: 'لا ترتيب تلقائيًا بين كائنات الـ heap. هدمنا <code>c</code> أولًا وهو ما يعتمد عليه <code>s</code>، فاستعمله destructor الـ Store بعد موته.', right: String.raw`auto c = std::make_unique<Cache>();
auto s = std::make_unique<Store>(*c);   // ✓ s يُعلن بعد c
// عند نهاية النطاق: s يُهدم أولًا ثم c`, avoid: 'ضع كائنات الـ heap في مؤشرات ذكية معلنة بترتيب الاعتماد فيصبح الهدم العكسي تلقائيًا، أو اكتب سطور <code>delete</code> بعكس الإنشاء.' },
      { t: 'fix', wrong: String.raw`void run() {
    Tracer* t = new Tracer("temp");
    cout << "done" << endl;
}   // ✗ ظننا أن destructor يعمل هنا`, why: 'المؤشر المحلي يزول عند نهاية الدالة لكن الكائن على الـ heap لا. لا destructor ولا رسالة ولا تحرير، حتى عند نهاية البرنامج.', right: String.raw`void run() {
    Tracer t("temp");           // ✓ على الـ stack: يُهدم عند نهاية الدالة
    cout << "done" << endl;
}`, avoid: 'لا تستعمل <code>new</code> لكائن يكفيه نطاق محلي. إن احتجت الـ heap فضع الكائن في <code>unique_ptr</code>.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'اكتب قائمة التهيئة بنفس ترتيب إعلان الأعضاء دائمًا، وفعّل <code>-Wall</code> لتظهر لك تحذيرات <code>-Wreorder</code>.',
        'رتّب الأعضاء بحيث يأتي المعتمَد عليه قبل المعتمِد، ووثّق ذلك بتعليق عند الإعلان إن كان الترتيب شرطًا للصحة.',
        'لا تُهيّئ عضوًا بقيمة عضو آخر إن أمكن. استعمل معاملات الـ constructor مباشرة.',
        'اترك الأعضاء تُهدم وحدها: لا تستدعِ destructor عضو بيدك ولا تكرر تحريره.',
        'ضع كائنات الـ heap في مؤشرات ذكية معلنة بترتيب الاعتماد ليصبح الهدم تلقائيًا وعكسيًا.',
        'اجعل لكل عضو مالكًا للمورد destructorَه الخاص، فإذا فشل البناء في المنتصف تُحرَّر الأعضاء المكتملة وحدها.',
        'لا تبنِ منطقًا على ترتيب بناء كائنات عامة موزعة في ملفات مختلفة.',
        'عند تتبع مخرجات برنامج بالورقة، ارسم عمودًا لكل نطاق وأضف وأزل من أسفله.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'القاعدة الأم: الهدم عكس الإنشاء. ما اكتمل بناؤه أولًا يُهدم أخيرًا.',
        'المحلي يُبنى عند سطر تعريفه ويُهدم عند نهاية نطاقه، وقد لا يُبنى أصلًا إذا سبقه <code>return</code> أو استثناء.',
        'الأعضاء تُبنى بترتيب الإعلان في الـ class قبل جسم الـ constructor، وتُهدم بعكس ذلك بعد جسم الـ destructor. ترتيب قائمة التهيئة لا يؤثر.',
        'عناصر المصفوفة تُبنى من الفهرس 0 وتُهدم من الأخير. الناقص في قائمة التهيئة يُبنى افتراضيًا.',
        'العام والساكن يُبنيان قبل <code>main</code> (في الملف الواحد بترتيب التعريف) ويُهدمان بعد انتهائها بعكس اكتمال الإنشاء. ساكن الدالة يُبنى عند أول مرور.',
        'كائن الـ heap يُهدم عند <code>delete</code> فقط، والترتيب بين كائنين بيدك، و<code>delete[]</code> يهدم عناصر المصفوفة بالعكس.',
        'إن فشل الـ constructor في المنتصف فلا destructor للكائن، لكن الأعضاء المكتملة تُهدم بالعكس.',
        'الترتيب جزء من التصميم: ضع المعتمَد عليه أولًا. ومع الوراثة (معاينة) يُبنى الأب أولًا ويُهدم آخرًا.'
      ]}
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'عرفنا الآن <em>متى</em> يُبنى كل كائن ويُهدم بالنسبة لغيره. بقي أن نفهم <em>كم يعيش</em>: ما الذي يحدد عمر الكائن؟ في الدرس القادم ندرس <strong>عمر الكائن</strong> (<span class="en">Object Lifetime</span>) ومدد التخزين الأربع: التلقائي والساكن والديناميكي والخاص بالخيط. وسنرى ماذا يحدث للمؤقتات، وما المرجع المعلَّق الذي يشير إلى كائن هُدم، ومتى يُبنى المتغير الساكن المحلي، ولماذا ترتيب بناء الكائنات العامة بين الملفات فخ حقيقي.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>class Slot</code> يعطي كل كائن معرّفًا من عدّاد ساكن، ويطبع <code>+id</code> في الـ constructor و<code>-id</code> في الـ destructor. في <code>main</code> أنشئ <code>a</code>، ثم داخل قوس مصفوفة <code>Slot row[2]</code>، ثم <code>b</code>، ثم اطبع <code>|</code>. ما الناتج؟',
      hint: 'المصفوفة تُبنى من الفهرس 0 وتُهدم من الأخير، والقوس ينهي نطاقها قبل إنشاء <code>b</code>.',
      solution: { h: 'يطبع <code>+1 +2 +3 -3 -2 +4 | -4 -1</code>. <code>a</code> هو 1، وعنصرا المصفوفة 2 و3، وتُهدم المصفوفة عند القوس بترتيب 3 ثم 2، ثم يُنشأ <code>b</code> (4)، وعند نهاية <code>main</code> يُهدم 4 ثم 1.', code: String.raw`#include <iostream>
using namespace std;

class Slot {
    int id_;
    static int next_;
public:
    Slot() : id_(++next_) { cout << "+" << id_ << " "; }
    ~Slot() { cout << "-" << id_ << " "; }
};
int Slot::next_ = 0;

int main() {
    Slot a;
    {
        Slot row[2];
    }
    Slot b;
    cout << "| ";
}` } },
    { type: 'practical', level: 'متوسط', q: 'عرّف ثلاث structs هي <code>Header</code> و<code>Body</code> و<code>Footer</code>، كل منها يطبع حرفًا في الـ constructor وحرفًا مسبوقًا بـ <code>~</code> في الـ destructor. ثم <code>Report</code> يعلنها بهذا الترتيب لكنه يكتب قائمة التهيئة معكوسة <code>f_(), h_(), b_()</code>. ما الناتج؟ وما التحذير الذي سيظهر مع <code>-Wall</code>؟',
      hint: 'الإعلان وحده هو المرجع. جسم الـ constructor آخر ما ينفَّذ، وجسم الـ destructor أول ما ينفَّذ.',
      solution: { h: 'يطبع <code>H B F R | ~R ~F ~B ~H</code> بترتيب الإعلان رغم عكس القائمة. يحذر المترجم من <code>-Wreorder</code> لأن ترتيب القائمة يخالف الإعلان.', code: String.raw`#include <iostream>
using namespace std;

struct Header { Header() { cout << "H "; } ~Header() { cout << "~H "; } };
struct Body   { Body()   { cout << "B "; } ~Body()   { cout << "~B "; } };
struct Footer { Footer() { cout << "F "; } ~Footer() { cout << "~F "; } };

class Report {
    Header h_;
    Body b_;
    Footer f_;
public:
    Report() : f_(), h_(), b_() { cout << "R "; }
    ~Report() { cout << "~R "; }
};

int main() {
    Report r;
    cout << "| ";
}` } },
    { type: 'analysis', level: 'متقدم', q: 'يكتب destructor الـ <code>Connection</code> رسالة إلى السجل عند إغلاقه. ما الخطأ في هذا الـ class؟ وما الإصلاح؟',
      code: String.raw`class Service {
    Connection conn_;
    Logger log_;
public:
    Service() : log_(), conn_(log_) {}
};
// ~Connection(): log_.say("closing");`,
      hint: 'ما الذي يُبنى أولًا: <code>log_</code> أم <code>conn_</code>؟ وما الذي يُهدم أولًا؟',
      solution: { h: 'الإعلان يضع <code>conn_</code> قبل <code>log_</code>، فيُبنى الاتصال أولًا ويأخذ مرجعًا إلى سجل لم يُبنَ بعد، ثم يُهدم السجل قبل الاتصال فيكتب destructor الاتصال في سجل ميت. كلا الحالين سلوك غير معرَّف، وكتابة <code>log_()</code> أولًا في القائمة لا تغير ذلك. الإصلاح: نقل إعلان <code>log_</code> إلى ما قبل <code>conn_</code>، وكتابة القائمة بالترتيب نفسه، مع تعليق يبيّن أن الترتيب شرط. ويفضل تصميم الاتصال بحيث لا يعتمد على السجل أثناء الهدم إن أمكن.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الذي يحدد الترتيب الفعلي لبناء أعضاء الـ class؟', options: ['الترتيب الذي كُتبت به في قائمة التهيئة', 'ترتيب إعلانها داخل الـ class', 'الترتيب الأبجدي لأسمائها', 'يختار المترجم الترتيب الأسرع'], answer: 1,
      explain: 'الإعلان هو المرجع. قائمة التهيئة تحدد القيم لا الترتيب، والمترجم ينبه عند الاختلاف بتحذير <code>-Wreorder</code>.',
      wrong: { 0: 'هذا فخ شائع: ترتيب القائمة لا يؤثر في التنفيذ.', 2: 'الأبجدية لا علاقة لها بالترتيب.', 3: 'الترتيب محدد بالمعيار ولا يتركه للمترجم.' } },
    { type: 'mcq', q: 'أُنشئت المصفوفة <code>T arr[4];</code> في نطاق. أي عنصر يُهدم أولًا عند الخروج منه؟', options: ['<code>arr[0]</code>', '<code>arr[3]</code>', 'كلها معًا', 'لا يُهدم عنصر منها تلقائيًا'], answer: 1,
      explain: 'تُبنى العناصر من الفهرس 0 إلى 3 وتُهدم بعكس ذلك: يبدأ الهدم بالفهرس 3 وينتهي بالفهرس 0.',
      wrong: { 0: 'هذا أول ما يُبنى، وهو آخر ما يُهدم.', 2: 'الهدم متتابع بترتيب محدد.', 3: 'مصفوفة محلية تُهدم عناصرها تلقائيًا عند نهاية النطاق.' } },
    { type: 'tf', q: 'إذا كتبت قائمة التهيئة بترتيب معاكس لترتيب إعلان الأعضاء، فإن الأعضاء تُبنى بترتيب القائمة.', answer: false, explain: 'تُبنى الأعضاء بترتيب إعلانها دائمًا. القائمة تحدد القيم فقط، وتحذير <code>-Wreorder</code> ينبهك للاختلاف.' },
    { type: 'tf', q: 'إذا أنشأنا كائنين بـ <code>new</code> وكتبنا <code>delete p; delete q;</code> فإن المترجم يهدمهما تلقائيًا بعكس ترتيب إنشائهما مهما كان ترتيب سطور <code>delete</code>.', answer: false, explain: 'كائنات الـ heap لا ترتيب تلقائيًا لها: يُهدم كل كائن عند <code>delete</code> عليه، فترتيب السطور هو ترتيب الهدم.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct T {
    int id;
    T(int i) : id(i) { cout << "+" << id << " "; }
    ~T() { cout << "-" << id << " "; }
};
struct Pair {
    T x;
    T y;
    Pair() : y(2), x(1) { cout << "P "; }
    ~Pair() { cout << "~P "; }
};
int main() {
    Pair p;
    T z(3);
    cout << "| ";
}`, options: ['+1 +2 P +3 | -3 ~P -2 -1', '+2 +1 P +3 | -3 ~P -1 -2', '+1 +2 P +3 | ~P -1 -2 -3', '+1 +2 P +3 | -3 -2 -1 ~P'], answer: 0,
      explain: 'العضو <code>x</code> أُعلن قبل <code>y</code> فيُبنى أولًا (+1 ثم +2) رغم أن القائمة تكتب <code>y</code> أولًا. بعدها جسم <code>Pair()</code> يطبع P، ثم يُبنى <code>z</code>. عند نهاية <code>main</code> يُهدم <code>z</code> أولًا (-3) ثم <code>p</code>: جسم <code>~Pair</code> أولًا (~P)، ثم <code>y</code> (-2)، ثم <code>x</code> (-1).',
      wrong: { 1: 'هذا ما يحدث لو حكمت قائمة التهيئة، وهي لا تحكم.', 2: 'الكائن <code>z</code> الأحدث يُهدم قبل <code>p</code>.', 3: 'جسم <code>~Pair</code> يُنفَّذ قبل هدم أعضائه لا بعده.' } },
    { type: 'error', q: 'ما المشكلة في هذا الـ constructor؟', code: String.raw`class Table {
    int* cells_;
    int count_;
public:
    Table(int n) : count_(n), cells_(new int[count_]) {}
};`, options: ['لا مشكلة: <code>count_</code> مكتوب أولًا في القائمة', '<code>cells_</code> يُبنى أولًا لأنه أُعلن أولًا، فيقرأ <code>count_</code> قبل تهيئته', 'لا يجوز استعمال <code>new</code> في قائمة التهيئة', 'الخطأ أن <code>count_</code> من نوع <code>int</code>'], answer: 1,
      explain: 'ترتيب التنفيذ هو ترتيب الإعلان: <code>cells_</code> أولًا. فيستعمل <code>count_</code> وقيمتها غير محددة بعد: سلوك غير معرَّف. الإصلاح استعمال <code>n</code> أو تعديل ترتيب الإعلان.',
      wrong: { 0: 'كتابة <code>count_</code> أولًا في القائمة لا تغير ترتيب التنفيذ.', 2: 'استعمال <code>new</code> هناك صحيح.', 3: 'النوع <code>int</code> سليم، والمشكلة في الترتيب.' } },
    { type: 'complete', q: 'عند هدم <code>T arr[4];</code> يُهدم العنصر ذو الفهرس ____ أولًا. اكتب الرقم.', code: String.raw`T arr[4];
// at scope exit: ~T() runs first on arr[____]`, accepted: ['3', '٣'], explain: 'الهدم بعكس البناء: الفهرس 3 أولًا ثم 2 ثم 1 ثم 0.' },
    { type: 'analysis', q: 'ما ناتج هذا البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct S {
    int id;
    S(int i) : id(i) { cout << "c" << id << " "; }
    ~S() { cout << "d" << id << " "; }
};
S g(1);
void f() {
    static S s(2);
    S t(3);
}
int main() {
    f();
    f();
    S m(4);
    cout << "| ";
}`, options: ['c1 c2 c3 d3 c3 d3 c4 | d4 d2 d1', 'c1 c2 c3 d3 c3 d3 c4 | d4 d1 d2', 'c1 c3 d3 c2 c3 d3 c4 | d4 d1 d2', 'c1 c2 c3 d3 d2 c3 d3 c4 | d4 d1'], answer: 0,
      explain: 'العام <code>g</code> (1) يُبنى قبل <code>main</code>. أول <code>f()</code> يبني الساكن <code>s</code> (2) ثم <code>t</code> (3) ويهدم <code>t</code>. الاستدعاء الثاني لا يبني الساكن مجددًا، فقط <code>t</code> (c3 d3). ثم <code>m</code> (4) ويُطبع <code>|</code>. عند النهاية: <code>m</code> أولًا (d4)، ثم الساكنان بعكس اكتمال إنشائهما: <code>s</code> (d2) ثم <code>g</code> (d1).',
      wrong: { 1: 'الساكن <code>s</code> اكتمل بناؤه بعد <code>g</code> فيُهدم قبله.', 2: 'العام يُبنى قبل <code>main</code> فيظهر c1 أولًا ثم c2 داخل أول <code>f()</code>.', 3: 'الساكن المحلي لا يُهدم عند عودة الدالة، بل عند نهاية البرنامج.' } },
    { type: 'thinking', q: 'لماذا يجب أن يُعلن <code>Logger log_;</code> قبل <code>Connection conn_;</code> إن كان destructor الاتصال يكتب في السجل؟', options: ['لأن المترجم يرفض الترتيب المعاكس', 'لأن الهدم عكس الإنشاء: ما أُعلن أولًا يُهدم أخيرًا، فيبقى السجل حيًا حين يعمل destructor الاتصال', 'لأن السجل أصغر حجمًا فيُحجز أولًا', 'لأن الكائن الذي أُعلن أولًا يُهدم أولًا'], answer: 1,
      explain: 'الإعلان أولًا يعني إنشاء أولًا وهدمًا أخيرًا. هكذا يضمن الترتيب أن المعتمَد عليه حي طوال حياة من يعتمد عليه. والمترجم لا يفحص هذا الشرط، فهو مسؤولية المصمم.',
      wrong: { 0: 'المترجم لا يرفضه، والخطأ يظهر سلوكًا غير معرَّف وقت التشغيل.', 2: 'الحجم لا علاقة له بالترتيب.', 3: 'العكس صحيح: ما أُعلن أولًا يُهدم أخيرًا.' } }
  ]
};
