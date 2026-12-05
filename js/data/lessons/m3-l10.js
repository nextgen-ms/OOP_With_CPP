/* Module 03 — Lesson 10: Destructor Fundamentals */
window.LESSONS['m3-l10'] = {
  ar: 'أساسيات الـ Destructor',
  meta: { min: 45, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'الـ constructor يمنح الكائن حياته: يهيئ أعضاءه ويحصل على ما يحتاج من موارد. لكن لكل بداية نهاية، ومن يضمن أن ما حُجز يُردّ؟ في الدروس الماضية كتبنا <code>delete[] data_;</code> داخل destructor أكثر من مرة دون أن نشرح شيئًا عنه. اليوم نقف عنده: ما هو، كيف نكتبه، ومتى يُستدعى، ولماذا يُعدّ من أقوى أفكار C++ وأكثرها تميزًا بين اللغات.' },
      { t: 'p', h: 'الفكرة الجوهرية أن C++ تعطيك <strong>نقطة نهاية مضمونة</strong> لكل كائن: بمجرد أن يخرج من نطاقه، سواء بالنهاية الطبيعية أو بـ <code>return</code> مبكر أو باستثناء، ينفّذ المترجم كودًا من اختيارك. وهذا يحوّل مشكلة «لا تنسَ تحرير الذاكرة» من انضباط يتطلب ذاكرة المبرمج إلى ضمان تتولاه اللغة، وهو أساس النمط المعروف بـ <span class="en">RAII</span> الذي نقدمه في آخر الدرس.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'كتابة destructor بصيغته الصحيحة <code>~ClassName()</code> وفهم قيوده: بلا معاملات، بلا نوع إرجاع، واحد فقط لكل class.',
        'معرفة متى يُستدعى تلقائيًا: نهاية النطاق، <code>delete</code>، نهاية البرنامج للكائنات الساكنة، ونهاية العبارة للمؤقتات.',
        'تتبع ترتيب الهدم: عكس ترتيب الإنشاء، وللأعضاء: بعد جسم الـ destructor وبعكس ترتيب إعلانها.',
        'تحرير الموارد في الـ destructor: ذاكرة <code>new[]</code> بـ <code>delete[]</code>، ومقابض مثل <code>FILE*</code>.',
        'فهم أن الـ destructor يُستدعى أثناء <span class="en">stack unwinding</span> عند رمي الاستثناءات.',
        'تفسير سبب أن الـ destructor يجب ألا يرمي استثناءً، وسبب عدم استدعائه يدويًا.',
        'التمييز بين الـ destructor الذي يولّده المترجم وذاك الذي تكتبه، ومتى يلزم الثاني.',
        'التعرف على نمط <span class="en">RAII</span>: الحصول على المورد في الـ constructor وتحريره في الـ destructor.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'ما هو الـ destructor؟' },
      { t: 'def', term: 'Destructor', h: 'دالة عضو خاصة تُنفَّذ تلقائيًا <em>قبل</em> انتهاء عمر الكائن مباشرة. اسمها اسم الـ class مسبوقًا بعلامة <code>~</code>، ووظيفتها «ترتيب البيت»: تحرير ما حصل عليه الكائن (ذاكرة، ملفات، أقفال، اتصالات).' },
      { t: 'h3', h: 'الصيغة وقيودها' },
      { t: 'ul', items: [
        'الاسم <code>~ClassName</code> حرفيًا، فللـ class <code>Book</code> يكون <code>~Book()</code>.',
        '<strong>بلا معاملات:</strong> لا يمكن تمرير شيء إليه، لأنه يُستدعى من المترجم وليس منك.',
        '<strong>بلا نوع إرجاع</strong> (ولا حتى <code>void</code>): لا شيء يتلقى النتيجة.',
        '<strong>واحد فقط:</strong> لا تحميل زائد (<span class="en">overloading</span>) للـ destructor، فالمترجم يجب أن يعرف بلا لبس أيّ نسخة ينفذ.',
        'يُكتب عادة في القسم <code>public</code>.',
        'إن لم تكتب واحدًا ولّد المترجم destructor تلقائيًا يهدم الأعضاء، لكنه <strong>لا يفعل شيئًا</strong> بما تشير إليه المؤشرات الخام.'
      ]},
      { t: 'code', level: 'BASIC', title: 'شكل الـ destructor', code: String.raw`class Book {
public:
    Book();                 // constructor: نفس اسم الـ class
    ~Book();                // destructor: ~ + اسم الـ class، بلا معاملات ولا نوع إرجاع
};`, steps: ['الـ constructor بلا نوع إرجاع.', 'الـ destructor كذلك، مع العلامة <code>~</code> وقوسين فارغين.'], why: 'القاعدتان متقابلتان: واحد يبني ولا يستقبل حاجة بعد البناء، وآخر يهدم ولا يستقبل شيئًا.' },
      { t: 'h3', h: 'متى يُستدعى؟' },
      { t: 'table', head: ['الكائن', 'متى يُهدم', 'من ينفّذ؟'], rows: [
        ['متغير محلي (<span class="en">automatic</span>)', 'عند الخروج من النطاق الذي أُعلن فيه', 'المترجم تلقائيًا'],
        ['كائن على الـ heap (<code>new</code>)', 'عند <code>delete</code> عليه', 'أنت تستدعي <code>delete</code>'],
        ['كائن ساكن/عام (<span class="en">static</span>)', 'عند نهاية البرنامج، بعكس إنشائها', 'المترجم'],
        ['كائن مؤقت (<span class="en">temporary</span>)', 'في نهاية العبارة التي أنشأته', 'المترجم'],
        ['عضو في كائن', 'بعد انتهاء جسم destructor الكائن الحاوي', 'المترجم'],
        ['عنصر في <code>vector</code>', 'عند إزالته أو هدم الـ vector', 'الـ vector']
      ]},
      { t: 'callout', k: 'key', title: 'الكائن على الـ heap لا يهدم نفسه', h: 'المتغير الذي يحمل المؤشر (<code>Noisy* p</code>) ينتهي عند خروج النطاق، لكن <em>الكائن الذي يشير إليه</em> لا يُهدم إلا بـ <code>delete p;</code>. هذا فرق جوهري بين «مؤشر» و«كائن»، ومن أسباب تفضيل <code>unique_ptr</code> الذي يستدعي <code>delete</code> عنك.' },
      { t: 'h3', h: 'ترتيب الهدم' },
      { t: 'p', h: 'القاعدة الذهبية: <strong>الأخير إنشاءً أول هدمًا</strong> (<span class="en">LIFO</span>). لو أنشأت <code>a</code> ثم <code>b</code> ثم <code>c</code> في نطاق واحد فسيُهدمون <code>c</code> ثم <code>b</code> ثم <code>a</code>. وهذا ليس اعتباطيًا: كائن أُنشئ لاحقًا قد يعتمد على كائن أُنشئ قبله، فيجب أن يزول الأول قبل الثاني. ومع الأعضاء تنعكس صورة الـ constructor: أعضاء الكائن تُبنى بترتيب <em>إعلانها</em> في الـ class (لا بترتيب قائمة التهيئة) قبل جسم الـ constructor، وتُهدم بعكس هذا الترتيب بعد جسم الـ destructor.' },
      { t: 'h3', h: 'ماذا نحرر في الـ destructor؟' },
      { t: 'p', h: 'كل ما <em>حصل عليه</em> الكائن ولا يعيده تلقائيًا غيره. الأعضاء العادية مثل <code>int</code> و<code>string</code> و<code>vector</code> تهدم نفسها، فلا تحرّرها بيدك. أما ما يجب عليك تحريره صراحة فهو ما أخذته من خارج منظومة الأنواع التي تحرر نفسها: ذاكرة <code>new</code> / <code>new[]</code>، مقابض ملفات <code>FILE*</code>، مقابض شبكة أو قواعد بيانات، أقفال، وما إلى ذلك من «موارد» (<span class="en">resources</span>).' },
      { t: 'ul', items: [
        'ما حُجز بـ <code>new</code> يُحرَّر بـ <code>delete</code>، وما حُجز بـ <code>new[]</code> يُحرَّر بـ <code>delete[]</code>. الخلط بينهما سلوك غير معرَّف.',
        'ما فُتح بـ <code>fopen</code> يُغلق بـ <code>fclose</code>.',
        'لا حاجة لاختبار <code>if (p != nullptr)</code> قبل <code>delete</code>: <code>delete nullptr</code> آمن ولا يفعل شيئًا. (أما <code>fclose(nullptr)</code> فلا، لذا اختبره.)'
      ]},
      { t: 'h3', h: 'ربطه بما سبق: الثلاثي من جديد' },
      { t: 'p', h: 'بمجرد أن يملك الكائن موردًا ويحرره في destructor، تعود إلينا مشكلة النسخ: النسخة السطحية ستحرر المورد نفسه مرتين. لذلك، كما رأينا في الدرسين السابقين، الـ destructor يجر خلفه copy constructor وcopy assignment (قاعدة الثلاثة). فإما أن تكتبهما بنسخ عميق، أو تحظرهما بـ <code>= delete</code>، أو تتخلى عن المؤشر الخام لصالح نوع يدير نفسه.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'الـ destructor والاستثناءات: stack unwinding' },
      { t: 'p', h: 'حين يُرمى استثناء، يبحث البرنامج صعودًا في سلسلة الاستدعاءات عن <code>catch</code> مناسب. وفي أثناء الصعود يخرج من كل نطاق في الطريق، فيُنفَّذ destructor كل كائن محلي اكتمل إنشاؤه بترتيبه المعتاد. هذه العملية تسمى <span class="en">stack unwinding</span>، وهي ما يجعل الكود الذي يعتمد الـ destructors سليمًا مع الاستثناءات بلا أي <code>try/catch</code> إضافي لتحرير الموارد.' },
      { t: 'p', h: 'ملاحظة دقيقة: إن رمى <em>الـ constructor</em> استثناءً فالكائن لم يكتمل ولا يُستدعى destructor له، لكن الأعضاء التي اكتمل بناؤها قبل الرمي تُهدم. لهذا يوصى أن يكون كل مورد ملكًا لعضو ذي destructor خاص به (مثل <code>vector</code> أو <code>unique_ptr</code>) بدل أن يحجز الـ constructor ذاكرة خام ثم يحاول شيئًا قد يرمي.' },
      { t: 'h3', h: 'يجب ألا يرمي الـ destructor استثناءً' },
      { t: 'callout', k: 'warn', title: 'قاعدة صارمة', h: 'الـ destructors في C++11 فما بعد معلَّمة ضمنيًا <code>noexcept</code>. إن خرج استثناء من destructor فالنتيجة استدعاء <code>std::terminate</code> وإنهاء البرنامج. والأخطر: لو رمى destructor أثناء stack unwinding لاستثناء آخر فهناك استثناءان في الوقت نفسه ولا طريقة لمعالجتهما، فينتهي البرنامج حتمًا.' },
      { t: 'p', h: 'ما الحل إذن إن كان التحرير نفسه قد يفشل (إغلاق ملف مثلًا)؟ تلتقط الفشل داخل الـ destructor وتتعامل معه (سجّله، أو تجاهله بوعي). وإن كان المستخدم يحتاج معرفة النجاح فوفّر دالة <code>close()</code> صريحة تُبلّغ بالأخطاء، ودع الـ destructor يغلق بصمت ما لم يُغلق بعد.' },
      { t: 'h3', h: 'لماذا لا نستدعي الـ destructor يدويًا؟' },
      { t: 'p', h: 'الصيغة <code>obj.~Book();</code> مسموحة لغويًا، لكنها تفعل شيئًا مختلفًا عمّا يتوقعه المبتدئ: تنفّذ جسم الـ destructor دون أن تنهي عمر <em>تخزين</em> الكائن. فالكائن ما زال في نطاقه، وسيُنفَّذ الـ destructor مرة ثانية عند الخروج منه، فيتكرر تحرير المورد، وهذا سلوك غير معرَّف. الحالة الوحيدة المشروعة هي مع <span class="en">placement new</span> عند بناء مدراء ذاكرة مخصصين، وهي موضوع متقدم لا يخص عملك اليومي.' },
      { t: 'p', h: 'إن أردت «إنهاء مبكرًا» لمورد فاكتب دالة صريحة (<code>release()</code> أو <code>close()</code>) تحرره وتضبط المؤشر على <code>nullptr</code>، ويظل الـ destructor يستدعيها بأمان. أو ببساطة اجعل الكائن في نطاق أضيق: قوس إضافي <code>{ ... }</code> يكفي ليُهدم الكائن عندما تريد.' },
      { t: 'h3', h: 'ما لا يعمل فيه الـ destructor' },
      { t: 'ul', items: [
        '<code>std::abort()</code> ينهي البرنامج فورًا بلا أي destructor.',
        '<code>std::exit()</code> يهدم الكائنات الساكنة لكنه <strong>لا</strong> يهدم المتغيرات المحلية في الدوال الجارية.',
        'انهيار البرنامج أو قتله من النظام: لا شيء يُنفَّذ. فلا تعتمد على destructor لحفظ بيانات حرجة وحيدة.',
        'كائنات الـ heap التي لم يُستدعَ <code>delete</code> عليها: تتسرب ولا تُهدم (يُحرّرها النظام عند نهاية العملية لكن دون destructor).'
      ]},
      { t: 'h3', h: 'RAII: الفكرة الكبرى' },
      { t: 'def', term: 'RAII', h: '<span class="en">Resource Acquisition Is Initialization</span>: اربط عمر المورد بعمر كائن. تحصل على المورد في الـ constructor وتحرره في الـ destructor، فيُضمن تحريره مهما كانت طريقة الخروج من النطاق (نهاية، <code>return</code> مبكر، استثناء).' },
      { t: 'p', h: 'الاسم غريب لكن الفكرة بسيطة: ما دام الكائن حيًا فالمورد معه، وما إن يموت يُردّ المورد. معظم مكتبة المعيار مبنية هكذا: <code>vector</code> و<code>string</code> يملكان ذاكرتهما، و<code>unique_ptr</code> و<code>shared_ptr</code> يملكان كائنات، و<code>ifstream</code> و<code>ofstream</code> يغلقان ملفاتهما، و<code>lock_guard</code> يفك قفله. والقاعدة العملية: <strong>لا تحرر موردًا بيدك في منتصف دالة؛ اجعله كائنًا يتحرر وحده.</strong>' },
      { t: 'callout', k: 'tip', title: 'لماذا يتفوق هذا على try/finally؟', h: 'في لغات أخرى تكتب كتلة <code>finally</code> عند كل موضع يُستعمل فيه المورد وقد تنساها. في C++ تكتب منطق التحرير <em>مرة واحدة</em> في destructor الـ class، ويُنفَّذ تلقائيًا عند كل استعمال له.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm3d-destructor', title: 'الـ destructor عند نهاية النطاق', cap: 'يُدخل المترجم استدعاءات الهدم عند القوس الأخير بترتيب عكس الإنشاء، والاستدعاء اليدوي يكررها.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'متى يُستدعى الـ destructor؟ تتبع بالطباعة', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Noisy {
    string name_;
public:
    Noisy(string name) : name_(std::move(name)) { cout << "  ctor " << name_ << endl; }
    ~Noisy() { cout << "  dtor " << name_ << endl; }
};

int main() {
    cout << "main begins" << endl;
    Noisy a("A");
    {
        cout << "inner block begins" << endl;
        Noisy b("B");
        cout << "inner block ends" << endl;
    }
    cout << "main ends" << endl;
}`,
        output: "main begins\n  ctor A\ninner block begins\n  ctor B\ninner block ends\n  dtor B\nmain ends\n  dtor A",
        steps: ['<code>Noisy a("A")</code> يُنشأ أولًا، فيطبع الـ constructor سطره. وكل رسائل الـ constructor والـ destructor مزاحة بمسافتين لتتميز عن الرسائل الأخرى.', 'القوس الداخلي يفتح نطاقًا جديدًا: <code>b</code> يُبنى فيه ويُهدم عند القوس <code>}</code> قبل أن يُطبع «main ends».', '<code>a</code> يعيش حتى نهاية <code>main</code>، فيُهدم بعد آخر سطر في الدالة وليس قبله.'],
        why: 'طباعة رسالة في الـ constructor والـ destructor هي أبسط أداة لفهم أعمار الكائنات. ستجدها في كل تدريب عن هذا الموضوع، وفي تصحيح أخطاء الذاكرة الحقيقية أحيانًا.',
        notes: ['طباعة داخل الـ destructor للتعلم. في الكود الحقيقي يُفضَّل ألا يطبع destructor شيئًا.', '<code>std::move(name)</code> لنقل النص إلى العضو بدل نسخه، وسنفصّل النقل في وحدة لاحقة.'] },
      { t: 'code', level: 'BASIC', title: 'الهدم بعكس الإنشاء، وعند الخروج المبكر', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Noisy {
    string name_;
public:
    Noisy(string name) : name_(std::move(name)) { cout << "  ctor " << name_ << endl; }
    ~Noisy() { cout << "  dtor " << name_ << endl; }
};

int work(bool early) {
    Noisy first("first");
    Noisy second("second");
    if (early) {
        cout << "  early return" << endl;
        return 1;                            // الـ destructors تعمل هنا أيضًا
    }
    Noisy third("third");
    cout << "  normal end" << endl;
    return 0;
}

int main() {
    cout << "call 1" << endl;
    work(true);
    cout << "call 2" << endl;
    work(false);
}`,
        output: "call 1\n  ctor first\n  ctor second\n  early return\n  dtor second\n  dtor first\ncall 2\n  ctor first\n  ctor second\n  ctor third\n  normal end\n  dtor third\n  dtor second\n  dtor first",
        steps: ['في الاستدعاء الأول يعيد <code>return</code> المبكر القيمة قبل إنشاء <code>third</code>. ومع ذلك يهدم المترجم <code>second</code> ثم <code>first</code> فقط، لأن <code>third</code> لم يُبنَ أصلًا.', 'في الاستدعاء الثاني بُنيت الثلاثة، فيهدم بعكس إنشائها: <code>third</code> ثم <code>second</code> ثم <code>first</code>.', 'لم نكتب أي كود تنظيف عند <code>return</code>: المترجم يضيفه عند كل مخرج.'],
        why: 'هذا هو سبب أن الـ destructor أمين مع الخروج المبكر: كل مسار خروج يمر بنفس مرحلة الهدم. ولاحظ أن المهدوم هو ما <em>اكتمل إنشاؤه</em> فقط.',
        notes: ['الدالة تعيد قيمة لكننا نتجاهلها في <code>main</code>: مقبول لأنها ليست <code>[[nodiscard]]</code>.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'destructor يحرر ذاكرة: عدّاد الكتل الحية', code: String.raw`#include <iostream>
using namespace std;

class IntArray {
    int* data_;
    int size_;
public:
    static int alive;                        // عدد الكتل الحية، أداة قياس فقط
    IntArray(int n) : data_(new int[n]()), size_(n) { ++alive; }
    IntArray(const IntArray& o) : data_(new int[o.size_]), size_(o.size_) {
        for (int i = 0; i < size_; ++i) data_[i] = o.data_[i];
        ++alive;
    }
    IntArray& operator=(const IntArray&) = delete;
    ~IntArray() { delete[] data_; --alive; }
    int size() const { return size_; }
};
int IntArray::alive = 0;

void useTemporary() {
    IntArray tmp(100);
    cout << "inside function: " << IntArray::alive << endl;
}

int main() {
    cout << "start: " << IntArray::alive << endl;
    IntArray a(10);
    cout << "after a: " << IntArray::alive << endl;
    {
        IntArray b(20);
        IntArray c = b;
        cout << "in block: " << IntArray::alive << endl;
    }
    cout << "after block: " << IntArray::alive << endl;
    useTemporary();
    cout << "after call: " << IntArray::alive << endl;
}`,
        output: "start: 0\nafter a: 1\nin block: 3\nafter block: 1\ninside function: 2\nafter call: 1",
        steps: ['كل constructor (بما فيه النسخ) يزيد <code>alive</code>، والـ destructor ينقصه. فالعداد دائمًا عدد الكتل الحية.', 'داخل القوس الداخلي: <code>a</code> و<code>b</code> و<code>c</code> أي 3. بعد القوس يُهدم <code>c</code> ثم <code>b</code>، فيعود العدد إلى 1.', 'المتغير المحلي <code>tmp</code> في الدالة يزيد العدد إلى 2 ما دامت الدالة تعمل، ويختفي عند عودتها. فنعود إلى 1.', 'الكتلة المتبقية هي كتلة <code>a</code>، وتُحرَّر عند نهاية <code>main</code>.'],
        why: 'العداد الحي طريقة بسيطة لاختبار أن الـ destructor يحرر فعلًا: ينتهي برنامج سليم بعدّاد صفر. وإذا لم يُهدَم شيء فسيظل العداد مرتفعًا، وهو أسلوب اختبار حقيقي للتسريبات.',
        notes: ['<code>new int[n]()</code> بالأقواس الفارغة تهيئ العناصر بالصفر.', 'حظرنا الإسناد <code>= delete</code> لأن دعمه بنسخة عميقة ليس موضوعنا هنا.', 'العداد <code>static</code> مشترك بين كل الكائنات ويُعرَّف خارج الـ class.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'ترتيب هدم الأعضاء', code: String.raw`#include <iostream>
using namespace std;

class Engine {
public:
    Engine()  { cout << "Engine built" << endl; }
    ~Engine() { cout << "Engine destroyed" << endl; }
};
class Radio {
public:
    Radio()  { cout << "Radio built" << endl; }
    ~Radio() { cout << "Radio destroyed" << endl; }
};
class Car {
    Engine engine_;                          // أُعلن أولًا
    Radio radio_;                            // أُعلن ثانيًا
public:
    Car()  { cout << "Car body ready" << endl; }
    ~Car() { cout << "Car body closing" << endl; }
};

int main() {
    Car car;
    cout << "driving" << endl;
}`,
        output: "Engine built\nRadio built\nCar body ready\ndriving\nCar body closing\nRadio destroyed\nEngine destroyed",
        steps: ['عند بناء <code>Car</code> تُبنى أعضاؤه أولًا بترتيب إعلانها (<code>Engine</code> ثم <code>Radio</code>)، ثم يُنفَّذ جسم الـ constructor.', 'عند الهدم ينعكس كل شيء: يُنفَّذ جسم <code>~Car</code> أولًا، ثم تُهدم الأعضاء بعكس الإعلان: <code>Radio</code> ثم <code>Engine</code>.', 'لم نكتب أي كود لهدم الأعضاء: يتم تلقائيًا بعد انتهاء جسم الـ destructor.'],
        why: 'جسم الـ destructor ينفَّذ والأعضاء ما زالت حية وصالحة، فيمكنك استعمالها داخله بأمان. وهذا يعطيك أيضًا حرية: لا تدمر الأعضاء بنفسك.',
        notes: ['الترتيب يتبع ترتيب <em>الإعلان</em> داخل الـ class لا ترتيب قائمة التهيئة.', 'لو كان <code>Car</code> يرث من class آخر لهُدم الأب بعد الأعضاء. نصل إليه في وحدة الوراثة.'] },
      { t: 'code', level: 'ADVANCED', title: 'الاستثناءات و stack unwinding', code: String.raw`#include <iostream>
#include <stdexcept>
using namespace std;

class Guard {
    const char* name_;
public:
    Guard(const char* name) : name_(name) { cout << "acquire " << name_ << endl; }
    ~Guard() { cout << "release " << name_ << endl; }
};

void risky() {
    Guard g1("file");
    Guard g2("lock");
    cout << "about to throw" << endl;
    throw runtime_error("disk full");
    cout << "never printed" << endl;
}

int main() {
    try {
        risky();
    } catch (const exception& e) {
        cout << "caught: " << e.what() << endl;
    }
    cout << "program continues" << endl;
}`,
        output: "acquire file\nacquire lock\nabout to throw\nrelease lock\nrelease file\ncaught: disk full\nprogram continues",
        steps: ['<code>risky()</code> ينشئ <code>g1</code> ثم <code>g2</code>، ثم يرمي استثناءً. السطر بعد <code>throw</code> لا يُنفَّذ أبدًا.', 'أثناء الخروج من <code>risky()</code> بسبب الاستثناء، يهدم المترجم المتغيرين المحليين بعكس إنشائهما: <code>lock</code> ثم <code>file</code>.', 'فقط بعد هذا يصل التنفيذ إلى كتلة <code>catch</code> في <code>main</code> وتُطبع رسالة الخطأ. أي أن الموارد حُررت <em>قبل</em> معالجة الخطأ.'],
        why: 'لم نكتب <code>try/catch</code> داخل <code>risky()</code> لتحرير شيء، ومع ذلك لم يتسرب أي مورد. الـ destructor وحده جعل الدالة آمنة مع الاستثناءات بلا كود تنظيف.',
        notes: ['السطر الذي بعد <code>throw</code> مقصود للتوضيح، وقد يحذر منه المترجم لأنه لا يُنفَّذ.', 'لو رمى <code>~Guard</code> بنفسه أثناء هذا الصعود لانتهى البرنامج بـ <code>terminate</code>. لذلك تبقى الـ destructors هادئة.'] },
      { t: 'code', level: 'ADVANCED', title: 'كائن الـ heap والمؤشر الذكي', code: String.raw`#include <iostream>
#include <memory>
#include <string>
using namespace std;

class Noisy {
    string name_;
public:
    Noisy(string name) : name_(std::move(name)) { cout << "ctor " << name_ << endl; }
    ~Noisy() { cout << "dtor " << name_ << endl; }
};

int main() {
    Noisy local("local");
    Noisy* raw = new Noisy("raw");           // على الـ heap: لا يُهدم تلقائيًا
    {
        unique_ptr<Noisy> smart = make_unique<Noisy>("smart");
        cout << "leaving inner block" << endl;
    }                                        // smart يهدم ما يملكه هنا
    cout << "deleting raw" << endl;
    delete raw;                              // هنا فقط يُنفَّذ destructor raw
    cout << "end of main" << endl;
}`,
        output: "ctor local\nctor raw\nctor smart\nleaving inner block\ndtor smart\ndeleting raw\ndtor raw\nend of main\ndtor local",
        steps: ['<code>local</code> كائن عادي يُهدم تلقائيًا عند نهاية <code>main</code>، وهذا آخر سطر في الناتج.', '<code>raw</code> مؤشر إلى كائن على الـ heap. لا يُنفَّذ destructor له عند أي قوس، بل فقط عند <code>delete raw</code>.', '<code>smart</code> هو <code>unique_ptr</code>: عند الخروج من القوس الداخلي يهدم الكائن الذي يملكه تلقائيًا. لا <code>delete</code> يدوي.'],
        why: 'تتبّع الناتج: رسالة <code>dtor smart</code> جاءت عند القوس، و<code>dtor raw</code> عند <code>delete</code> الصريح الذي كتبناه. نسيان هذا السطر يعني أن الرسالة لا تظهر أبدًا: تسرب. وهو الفرق العملي بين الإدارة اليدوية وRAII.',
        notes: ['<code>make_unique</code> من <code>&lt;memory&gt;</code> (C++14) وهو أفضل من <code>unique_ptr&lt;T&gt;(new T(...))</code>.', 'في كود جديد لا تحتاج هنا إلى <code>new</code>/<code>delete</code> أصلًا: <code>Noisy raw("raw")</code> على الـ stack يكفي إن لم تلزم حياة أطول.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'RAII لمقبض ملف: <code>FILE*</code>', code: String.raw`#include <cstdio>
#include <iostream>
using namespace std;

class TempFile {
    FILE* f_;
public:
    TempFile() : f_(tmpfile()) {
        cout << "opened: " << (f_ != nullptr) << endl;
    }
    TempFile(const TempFile&) = delete;
    TempFile& operator=(const TempFile&) = delete;
    ~TempFile() {
        if (f_) fclose(f_);                  // الإغلاق مضمون مهما خرجنا من النطاق
        cout << "closed" << endl;
    }
    bool write(const char* s) { return f_ && fputs(s, f_) >= 0; }
    bool readBack(char* out, int n) {
        if (!f_) return false;
        rewind(f_);
        return fgets(out, n, f_) != nullptr;
    }
};

int main() {
    cout << boolalpha;
    {
        TempFile tf;
        tf.write("hello raii");
        char line[32];
        if (tf.readBack(line, 32)) cout << "read: " << line << endl;
    }
    cout << "after scope" << endl;
}`,
        output: "opened: true\nread: hello raii\nclosed\nafter scope",
        steps: ['الـ constructor يفتح ملفًا مؤقتًا بـ <code>tmpfile()</code> (يُحذف تلقائيًا عند إغلاقه) ويحفظ المقبض.', '<code>write</code> و<code>readBack</code> تستعملان المقبض. وبعد الكتابة نعيد المؤشر إلى بداية الملف بـ <code>rewind</code> لنقرأ ما كتبناه.', 'عند نهاية النطاق الداخلي يعمل <code>~TempFile</code>: يغلق الملف ويطبع «closed» <em>قبل</em> «after scope».', 'حظرنا النسخ لأن نسخ المقبض سيغلقه مرتين.'],
        why: 'هذا هو نفس نمط <code>ofstream</code> الذي تستعمله يوميًا: الملف مفتوح ما دام الكائن حيًا ومغلق حتمًا بعده. لا تكتب <code>fclose</code> في أي مكان آخر، ولا يمكن نسيانه.',
        notes: ['<code>tmpfile()</code> يمكن أن يفشل (تعيد <code>nullptr</code>)، لذلك اختبرنا <code>f_</code> قبل <code>fclose</code> وقبل كل استعمال.', 'للنص في C++ فضّل <code>std::ofstream</code> و<code>ifstream</code>: يطبقان RAII جاهزًا. هذا المثال لشرح الفكرة على مقبض من لغة C.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'قفل بنطاق: <code>LockGuard</code> مبسّط', code: String.raw`#include <iostream>
using namespace std;

class LockGuard {
    bool& locked_;
public:
    explicit LockGuard(bool& flag) : locked_(flag) { locked_ = true; }
    ~LockGuard() { locked_ = false; }
    LockGuard(const LockGuard&) = delete;
    LockGuard& operator=(const LockGuard&) = delete;
};

bool balanceLocked = false;
int balance = 100;

bool withdraw(int amount) {
    LockGuard guard(balanceLocked);
    cout << "locked inside: " << balanceLocked << endl;
    if (amount > balance) return false;      // خروج مبكر: القفل يُحرَّر
    balance -= amount;
    return true;
}

int main() {
    cout << boolalpha;
    bool ok1 = withdraw(30);
    cout << "ok1=" << ok1 << " locked=" << balanceLocked << endl;
    bool ok2 = withdraw(500);
    cout << "ok2=" << ok2 << " locked=" << balanceLocked << endl;
    cout << "balance=" << balance << endl;
}`,
        output: "locked inside: true\nok1=true locked=false\nlocked inside: true\nok2=false locked=false\nbalance=70",
        steps: ['<code>LockGuard</code> يرفع الراية <code>balanceLocked</code> في الـ constructor ويخفضها في الـ destructor.', 'في <code>withdraw(30)</code> نجح السحب والقفل نُزع عند نهاية الدالة، فتطبع <code>locked=false</code>.', 'في <code>withdraw(500)</code> يحدث <code>return false</code> المبكر قبل أي سحب، ومع ذلك القفل حُرر أيضًا. الرصيد بقي 70 لأن السحب الثاني لم يحدث.'],
        why: 'هذه هي فكرة <code>std::lock_guard</code> بالضبط: القفل يُحرَّر في كل مسار خروج، بما فيه الأخطاء والرجوع المبكر. لو كتبنا <code>balanceLocked = false;</code> يدويًا في آخر الدالة لنسيناها في أحد المسارات فظل القفل مرفوعًا إلى الأبد.',
        notes: ['الراية هنا عادية للتبسيط. في برنامج متعدد الخيوط تستعمل <code>std::mutex</code> مع <code>std::lock_guard</code>.', 'خزّنا نتيجة الاستدعاء في متغير قبل الطباعة ليظهر ترتيب الرسائل بوضوح.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'Constructor مقابل Destructor', head: ['', 'Constructor', 'Destructor'], rows: [
        ['الاسم', '<code>ClassName</code>', '<code>~ClassName</code>'],
        ['المعاملات', 'أي عدد، ويمكن تحميله زائدًا', 'لا شيء'],
        ['العدد في الـ class', 'أكثر من واحد', 'واحد فقط'],
        ['متى يعمل؟', 'عند إنشاء الكائن', 'عند انتهاء عمره'],
        ['وظيفته', 'تهيئة الأعضاء والحصول على الموارد', 'تحرير الموارد'],
        ['الترتيب بين الكائنات', 'ترتيب التعريف', 'عكس ترتيب الإنشاء'],
        ['استدعاؤه يدويًا', 'يحدث بالإنشاء فقط', '✗ لا يُستدعى يدويًا']
      ]},
      { t: 'table', cap: 'من يحرر ماذا؟', head: ['العضو أو المورد', 'من يحرره؟', 'هل تكتب destructor؟'], rows: [
        ['<code>int</code>, <code>double</code>', 'لا شيء يلزم', 'لا'],
        ['<code>std::string</code>, <code>std::vector</code>', 'destructor النوع نفسه', 'لا'],
        ['<code>std::unique_ptr&lt;T&gt;</code>', 'destructor المؤشر الذكي', 'لا'],
        ['<code>int*</code> من <code>new[]</code>', 'أنت: <code>delete[]</code>', 'نعم'],
        ['<code>FILE*</code> من <code>fopen</code>', 'أنت: <code>fclose</code>', 'نعم'],
        ['<code>std::ofstream</code>', 'destructor الـ stream', 'لا']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'file', t: 'الملفات', h: 'class يفتح ملفًا في الـ constructor ويغلقه في الـ destructor: لا يبقى ملف مفتوحًا حتى لو خرجت الدالة باستثناء.' },
        { ic: 'cpu', t: 'الذاكرة الديناميكية', h: 'مصفوفة <code>new[]</code> يملكها كائن، وتُحرَّر بـ <code>delete[]</code> مرة واحدة في الـ destructor.' },
        { ic: 'shield', t: 'الأقفال والمزامنة', h: 'حارس قفل يُقفل عند إنشائه ويفتح عند هدمه، فلا يبقى قفل معلقًا عند أي <code>return</code>.' },
        { ic: 'bank', t: 'اتصالات وجلسات', h: 'اتصال بقاعدة بيانات أو جلسة شبكة تُفتح في الـ constructor وتُغلق في الـ destructor بصرف النظر عما يحدث بينهما.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class File {
    FILE* f_;
public:
    File(const char* p) : f_(fopen(p, "r")) {}
    ~File() { fclose(f_); }
};

void use() {
    File a("x.txt");
    a.~File();              // ✗ يستدعي الـ destructor يدويًا
}                           // ← وسيُستدعى مرة ثانية هنا: fclose مرتين`, why: 'الاستدعاء اليدوي لا يُنهي عمر الكائن، فيُنفَّذ الـ destructor ثانية عند نهاية النطاق وتُغلق الـ <code>FILE*</code> مرتين: سلوك غير معرَّف.', right: String.raw`void use() {
    {
        File a("x.txt");
        // استعمل a هنا
    }                       // ✓ يُغلق هنا تلقائيًا إن أردت إنهاءً مبكرًا
    // بقية الدالة بلا ملف
}`, avoid: 'لا تكتب <code>obj.~T()</code>. وإن أردت إنهاءً مبكرًا فاستعمل نطاقًا أضيق أو دالة <code>close()</code> صريحة.' },
      { t: 'fix', wrong: String.raw`class Buf {
    int* d_;
public:
    Buf() : d_(new int[10]) {}
    ~Buf() { delete d_; }       // ✗ delete بدل delete[]
};`, why: 'ما حُجز بـ <code>new[]</code> يجب أن يُحرَّر بـ <code>delete[]</code>. استعمال <code>delete</code> وحدها سلوك غير معرَّف.', right: String.raw`class Buf {
    std::vector<int> d_ = std::vector<int>(10);   // ✓ لا destructor مكتوب
};`, avoid: 'طابق دائمًا بين الحجز والتحرير: <code>new</code> مع <code>delete</code> و<code>new[]</code> مع <code>delete[]</code>. والأفضل ألا تحجز بيدك.' },
      { t: 'fix', wrong: String.raw`class Conn {
public:
    ~Conn() {
        if (!flush())
            throw std::runtime_error("flush failed");   // ✗ استثناء من destructor
    }
    bool flush();
};`, why: 'الـ destructors معلَّمة <code>noexcept</code> ضمنيًا: خروج استثناء منها يستدعي <code>std::terminate</code> وينهي البرنامج، وإن حدث أثناء stack unwinding فلا نجاة.', right: String.raw`class Conn {
public:
    bool close() { return flush(); }     // ✓ الإبلاغ عن الخطأ هنا، لمن يريد معرفته
    ~Conn() {
        try { flush(); } catch (...) {}  // ✓ ابتلاع الفشل بوعي
    }
    bool flush();
};`, avoid: 'لا تُخرج استثناءً من destructor. التقط الفشل داخله، أو وفّر دالة <code>close()</code> تبلّغ عنه.' },
      { t: 'fix', wrong: String.raw`class Res {
    int* p_;
public:
    Res() : p_(new int[4]) {}
    void release() { delete[] p_; }    // ✗ لا تصفير
    ~Res() { delete[] p_; }
};

Res r;
r.release();
// عند نهاية النطاق: ~Res() يحرر مرة ثانية`, why: 'دالة التحرير المبكر لم تصفّر المؤشر، فحررها الـ destructor ثانية.', right: String.raw`void release() {
    delete[] p_;
    p_ = nullptr;           // ✓ فيصبح تحريرها مرة ثانية بلا أثر
}`, avoid: 'أي دالة تحرر المورد قبل الـ destructor يجب أن تُلغي المؤشر (<code>nullptr</code>) لتبقى المعالجة المتكررة آمنة.' },
      { t: 'fix', wrong: String.raw`void make() {
    Noisy* p = new Noisy("heap");
    // ... ونسينا delete
}                               // ✗ لا destructor: الكائن يتسرب`, why: 'المؤشر المحلي يزول عند نهاية الدالة لكن الكائن الذي يشير إليه لا يُهدم: يظل في الـ heap بلا مالك.', right: String.raw`void make() {
    auto p = std::make_unique<Noisy>("heap");   // ✓ يُهدم عند نهاية الدالة
}`, avoid: 'لا تستعمل <code>new</code> الخام إلا للضرورة، وضعه فورًا في مؤشر ذكي.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'اجعل كل مورد في كائن ذي destructor: الذاكرة في <code>vector</code>/<code>unique_ptr</code>، والملفات في <code>fstream</code>، والأقفال في <code>lock_guard</code>.',
        'إن حجزت مواردًا بيدك فاكتب destructor يحررها، ثم فكّر فورًا في النسخ والإسناد (قاعدة الثلاثة) أو احظرهما.',
        'طابق التحرير مع الحجز: <code>delete</code> مع <code>new</code>، و<code>delete[]</code> مع <code>new[]</code>.',
        'لا تستدعِ <code>obj.~T()</code> أبدًا. اجعل النطاق أضيق أو وفّر <code>close()</code>.',
        'لا تُخرج استثناءً من destructor. التقطه داخله وتعامل معه.',
        'اجعل الـ destructor قصيرًا وهادئًا: لا طباعة ولا منطق معقد (الطباعة في أمثلتنا للتعليم فقط).',
        'استعمل عدّادًا ساكنًا أو أداة مثل <code>-fsanitize=address</code> للتحقق من عدم وجود تسريب.',
        'للكائنات التي لا معنى لنسخها (ملف، قفل، اتصال) احظر النسخ بـ <code>= delete</code>.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'الـ destructor دالة <code>~ClassName()</code> بلا معاملات ولا نوع إرجاع، واحدة لكل class، تُنفَّذ تلقائيًا قبل انتهاء عمر الكائن.',
        'يُستدعى عند نهاية النطاق للمتغيرات المحلية، وعند <code>delete</code> لكائنات الـ heap، وعند نهاية البرنامج للكائنات الساكنة.',
        'الهدم بعكس الإنشاء، والأعضاء تُهدم بعد جسم الـ destructor وبعكس ترتيب إعلانها.',
        'يعمل مع الخروج المبكر والاستثناءات (stack unwinding)، لذلك يتفوق على التنظيف اليدوي.',
        'يجب ألا يرمي استثناءً: الـ destructors <code>noexcept</code> ضمنيًا، والرمي يعني <code>std::terminate</code>.',
        'لا تستدعه يدويًا: سيُنفَّذ ثانية عند الخروج من النطاق فيتكرر التحرير.',
        'RAII: تحصل على المورد في الـ constructor وتحرره في الـ destructor، وهو أساس <code>vector</code> و<code>unique_ptr</code> و<code>fstream</code> و<code>lock_guard</code>.'
      ]}
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'أنهينا الآن نصف الصورة: كيف يبدأ الكائن وكيف ينتهي. بقي أن نجمع الخيوط. في الدرس القادم نتتبع <strong>دورة الحياة الكاملة</strong> (<span class="en">object lifecycle</span>) لكائن من أول سطر إلى آخر سطر: متى تعمل الـ constructors، ومتى النسخ، ومتى الهدم، وكيف يظهر هذا كله في برنامج واحد. ثم ننتقل إلى موضوعات تتعلق بوقت وصول الـ constructor والـ destructor عبر الأنواع المختلفة من الكائنات، فتصبح قراءة ناتج مثل هذه البرامج أمرًا مألوفًا.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>class Tracer</code> يطبع <code>hello</code> + اسمه في الـ constructor و<code>bye</code> + اسمه في الـ destructor. في <code>main</code> أنشئ <code>x</code>، ثم داخل قوس أنشئ <code>y</code> و<code>z</code>، ثم اطبع <code>done</code>. ما ترتيب الرسائل؟',
      hint: 'الأخير إنشاءً أول هدمًا، والأقواس تُنهي النطاق.',
      solution: { h: 'يطبع: hello x، hello y، hello z، bye z، bye y، done، ثم bye x. القوس الداخلي يهدم <code>z</code> ثم <code>y</code> فورًا عند إغلاقه، أما <code>x</code> فينتظر نهاية <code>main</code>.', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Tracer {
    string name_;
public:
    Tracer(string name) : name_(std::move(name)) { cout << "hello " << name_ << endl; }
    ~Tracer() { cout << "bye " << name_ << endl; }
};

int main() {
    Tracer x("x");
    {
        Tracer y("y");
        Tracer z("z");
    }
    cout << "done" << endl;
}` } },
    { type: 'practical', level: 'متوسط', q: 'اكتب <code>class Buffer</code> يحجز <code>new int[n]</code> ويحرره بـ <code>delete[]</code> في destructor، مع عضو ساكن <code>live</code> يعد الكائنات الحية (احظر النسخ). اطبع <code>live</code> قبل أي كائن، ثم داخل قوس بعد إنشاء <code>a(4)</code> وبعد <code>b(8)</code>، ثم بعد القوس.',
      hint: 'ازدد في الـ constructor وانقص في الـ destructor. عرّف العضو الساكن خارج الـ class: <code>int Buffer::live = 0;</code>.',
      solution: { h: 'يطبع 0 ثم 1 ثم 2 ثم 0: يعود العداد صفرًا بعد القوس لأن destructor كل كائن حرر كتلته ونقص العداد، وهذا دليل عملي على غياب التسرب.', code: String.raw`#include <iostream>
using namespace std;

class Buffer {
    int* data_;
public:
    static int live;
    Buffer(int n) : data_(new int[n]) { ++live; }
    Buffer(const Buffer&) = delete;
    Buffer& operator=(const Buffer&) = delete;
    ~Buffer() { delete[] data_; --live; }
};
int Buffer::live = 0;

int main() {
    cout << "live: " << Buffer::live << endl;
    {
        Buffer a(4);
        cout << "live: " << Buffer::live << endl;
        Buffer b(8);
        cout << "live: " << Buffer::live << endl;
    }
    cout << "live: " << Buffer::live << endl;
}` } },
    { type: 'analysis', level: 'متقدم', q: 'يملك هذا الـ class دالة <code>close()</code> ودestructor. ما الخطأ لو استُدعيت <code>close()</code> ثم خرج الكائن من نطاقه؟ وكيف تصلحه؟',
      code: String.raw`class Handle {
    int* data_;
public:
    Handle() : data_(new int[16]) {}
    void close() { delete[] data_; }
    ~Handle() { delete[] data_; }
};

void run() {
    Handle h;
    h.close();
}`,
      hint: 'ما قيمة <code>data_</code> بعد <code>close()</code>؟ وماذا يفعل <code>delete[]</code> لو نفّذه الـ destructor على العنوان نفسه؟',
      solution: { h: 'بعد <code>close()</code> يبقى <code>data_</code> يحمل العنوان القديم، وعند نهاية <code>run</code> يُنفَّذ الـ destructor فيحرر العنوان نفسه مرة ثانية: تحرير مزدوج وسلوك غير معرَّف. الإصلاح: أن تضبط <code>close()</code> المؤشر على <code>nullptr</code> بعد التحرير (فيصبح <code>delete[] nullptr</code> في الـ destructor بلا أثر)، ويفضَّل أن يستدعي الـ destructor <code>close()</code> نفسها فيكون منطق التحرير في مكان واحد. والأفضل استبدال المؤشر الخام بـ <code>std::vector&lt;int&gt;</code> أو <code>unique_ptr&lt;int[]&gt;</code> ليختفي الخطأ من أصله. وتذكّر أن حظر النسخ ضروري إن بقي المؤشر الخام.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'أي صيغة هي الـ destructor الصحيح للـ class <code>Book</code>؟', options: ['<code>void ~Book()</code>', '<code>~Book(int n)</code>', '<code>~Book()</code>', '<code>Book~()</code>'], answer: 2,
      explain: 'الـ destructor يكتب <code>~</code> قبل اسم الـ class، بلا معاملات ولا نوع إرجاع (ولا حتى <code>void</code>).',
      wrong: { 0: 'لا يُكتب نوع إرجاع للـ destructor.', 1: 'لا معاملات للـ destructor.', 3: 'العلامة <code>~</code> تسبق الاسم لا تلحقه.' } },
    { type: 'mcq', q: 'أنشئ المتغيرات <code>a</code> ثم <code>b</code> ثم <code>c</code> في نطاق واحد. بأي ترتيب تُهدم عند نهاية النطاق؟', options: ['a ثم b ثم c', 'c ثم b ثم a', 'بترتيب عشوائي', 'لا تُهدم تلقائيًا'], answer: 1,
      explain: 'الهدم بعكس الإنشاء (LIFO): الأخير إنشاءً أول هدمًا، لأن اللاحق قد يعتمد على السابق.',
      wrong: { 0: 'هذا ترتيب الإنشاء، والهدم يعاكسه.', 2: 'الترتيب محدد بالمعيار.', 3: 'المتغيرات المحلية تُهدم تلقائيًا عند الخروج من نطاقها.' } },
    { type: 'tf', q: 'يمكن تحميل الـ destructor تحميلًا زائدًا بحيث يستقبل معاملات مختلفة.', answer: false, explain: 'للـ class destructor واحد فقط بلا معاملات، لأن المترجم هو من يستدعيه ولا يمرر إليه شيئًا.' },
    { type: 'tf', q: 'كتابة <code>obj.~Book();</code> يدويًا ثم ترك الكائن يخرج من نطاقه يؤدي إلى تنفيذ الـ destructor مرتين.', answer: true, explain: 'الاستدعاء اليدوي لا ينهي عمر الكائن، فيُنفَّذ الـ destructor مرة أخرى عند نهاية النطاق: تحرير مزدوج وسلوك غير معرَّف.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct T {
    int id;
    T(int i) : id(i) { cout << "+" << id << " "; }
    ~T() { cout << "-" << id << " "; }
};
int main() {
    T a(1);
    {
        T b(2);
        T c(3);
    }
    T d(4);
    cout << "| ";
}`, options: ['+1 +2 +3 -3 -2 +4 | -4 -1', '+1 +2 +3 -1 -2 -3 +4 | -4', '+1 +2 +3 -3 -2 +4 | -1 -4', '+1 +2 +3 +4 | -3 -2 -4 -1'], answer: 0,
      explain: 'القوس الداخلي ينشئ 2 و3 ثم يهدمهما بالعكس (-3 -2) عند إغلاقه. بعد ذلك يُنشأ 4 ثم تُطبع <code>|</code>. عند نهاية <code>main</code> يُهدم الأخير إنشاءً أولًا: 4 ثم 1.',
      wrong: { 1: 'الهدم بعكس الإنشاء، والقوس يُنهي نطاق 2 و3 قبل 4.', 2: 'بعد <code>|</code> يُهدم 4 قبل 1 لأنه الأحدث.', 3: 'نطاق القوس ينتهي قبل إنشاء 4.' } },
    { type: 'error', q: 'ما المشكلة في هذا الـ destructor؟', code: String.raw`class Buf {
    char* d_;
public:
    Buf() : d_(new char[64]) {}
    ~Buf() { delete d_; }
};`, options: ['لا مشكلة: <code>delete</code> يعمل مع المصفوفات', 'سلوك غير معرَّف: ما حُجز بـ <code>new[]</code> يجب أن يُحرَّر بـ <code>delete[]</code>', 'لا يجوز أن يستعمل الـ destructor <code>delete</code>', 'الخطأ في الـ constructor لا في الـ destructor'], answer: 1,
      explain: 'الحجز بـ <code>new[]</code> يتطلب <code>delete[]</code>. الخلط بينهما سلوك غير معرَّف قد يمر بلا أثر أو يتلف الـ heap.',
      wrong: { 0: '<code>delete</code> للقيمة الواحدة فقط، وللمصفوفات <code>delete[]</code>.', 2: 'الـ destructor هو المكان الطبيعي لـ <code>delete</code>.', 3: 'الـ constructor صحيح، والخطأ في التحرير.' } },
    { type: 'complete', q: 'أكمل اسم الـ destructor للـ class <code>Timer</code>:', code: String.raw`class Timer {
public:
    ____() { }
};`, accepted: ['~Timer', '~Timer '], explain: 'اسم الـ destructor هو علامة <code>~</code> متبوعة باسم الـ class: <code>~Timer</code>.' },
    { type: 'analysis', q: 'ما ناتج هذا البرنامج؟ (كل <code>T</code> يطبع رقمه في الـ destructor)', code: String.raw`#include <iostream>
using namespace std;
struct T {
    int id;
    T(int i) : id(i) {}
    ~T() { cout << id; }
};
void f() {
    T a(1);
    T b(2);
    if (true) return;
    T c(3);
}
int main() {
    f();
    cout << endl;
}`, options: ['12', '21', '123', '321'], answer: 1,
      explain: 'أُنشئ <code>a</code> (1) ثم <code>b</code> (2)، ثم <code>return</code> المبكر يُهدم المتغيرين بالعكس: 2 ثم 1. أما <code>c</code> فلم يُنشأ لأن <code>return</code> سبقه.',
      wrong: { 0: 'الهدم بعكس الإنشاء، فيأتي 2 قبل 1.', 2: '<code>c</code> لم يُبنَ فلا يُهدم، والترتيب ليس تصاعديًا.', 3: 'الكائن <code>c</code> لم يُنشأ قبل الخروج المبكر.' } },
    { type: 'thinking', q: 'لماذا يُعدّ ربط تحرير المورد بـ destructor (RAII) أفضل من استدعاء دالة تحرير يدوية في آخر الدالة؟', options: ['لأنه أسرع تنفيذًا دائمًا', 'لأن التحرير يحدث عند كل مسار خروج: <code>return</code> مبكر أو استثناء أو نهاية عادية، بلا كود إضافي', 'لأن الـ destructor يستطيع رمي استثناءات بحرية', 'لأن المترجم يمنع حينها أي تسرب مهما كان'], answer: 1,
      explain: 'الاستدعاء اليدوي ينفّذ فقط في المسار الذي كتبته، وأي <code>return</code> مبكر أو استثناء يتخطاه. أما الـ destructor فيُنفَّذ عند كل مخرج من النطاق تلقائيًا.',
      wrong: { 0: 'ليست المسألة سرعة بل ضمان التحرير.', 2: 'العكس: يجب ألا يرمي الـ destructor.', 3: 'لا يمنع المترجم كل تسرب، فاستعمال <code>new</code> بلا إدارة يتسرب كما هو.' } }
  ]
};
