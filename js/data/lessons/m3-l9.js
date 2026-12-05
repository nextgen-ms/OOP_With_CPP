/* Module 03 — Lesson 9: Deep Copy */
window.LESSONS['m3-l9'] = {
  ar: 'النسخ العميق (Deep Copy)',
  meta: { min: 45, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'في الدرس السابق شخّصنا المشكلة: المترجم يولّد copy constructor ينسخ عنوان المؤشر فقط، فيتشارك الأصل والنسخة كتلة واحدة في الـ heap، وينتهي الأمر بتعديل غير مقصود أو بتحرير مزدوج. اليوم نكتب العلاج. الفكرة بسيطة جدًا حين نقولها بالكلمات: <strong>لا تنسخ العنوان، انسخ ما عنده</strong>. أي أن النسخة تحجز كتلتها الخاصة ثم تنقل إليها محتوى الأصل عنصرًا عنصرًا.' },
      { t: 'p', h: 'سنكتب الـ copy constructor العميق على <code>IntArray</code> نفسها التي انهارت في الدرس الماضي، ونثبت بالطباعة أنها صارت مستقلة وآمنة. ثم نلقي نظرة أولى على الشريك الذي لا ينفصل عنه: عامل الإسناد <code>operator=</code>، لأن النسخ يحدث في مكانين لا في مكان واحد. وننتهي بالدرس الأهم عمليًا: متى لا تكتب شيئًا من هذا أصلًا، لأن <code>std::string</code> و<code>std::vector</code> يفعلان ذلك عنك. التغطية الكاملة لعامل الإسناد وقاعدة الثلاثة تأتي في الوحدات القادمة، وهنا نضع الأساس فقط.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'تعريف النسخ العميق (<span class="en">deep copy</span>) وتمييزه عن النسخ السطحي بتتبع الذاكرة.',
        'كتابة copy constructor عميق بثلاث خطوات: حجز كتلة جديدة بحجم المصدر، نسخ العناصر، ونسخ بقية الأعضاء.',
        'إثبات استقلال النسخة بمقارنة العناوين وبتعديل أحد الكائنين وقراءة الآخر.',
        'معرفة سبب ضرورة <code>const T&amp;</code> في معامل الـ copy constructor، وسبب أن الـ destructor يصبح آمنًا مع النسخ العميق.',
        'التعرف على نسخة عامل الإسناد العميقة (<span class="en">copy assignment operator</span>) ومشكلة الإسناد الذاتي <code>a = a</code>.',
        'فهم قاعدة الثلاثة (<span class="en">Rule of Three</span>) كفكرة: إن احتجت أحد الثلاثة (destructor، copy constructor، copy assignment) فغالبًا تحتاج الثلاثة.',
        'الاطلاع على نمط <span class="en">copy-and-swap</span> كطريقة مختصرة وآمنة لكتابة الإسناد.',
        'إدراك أن العضو <code>std::string</code> أو <code>std::vector</code> يغنيك عن كل هذا الكود (<span class="en">Rule of Zero</span>).'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'ما هو النسخ العميق؟' },
      { t: 'def', term: 'Deep Copy', h: 'نسخ كائن بحيث تحصل كل نسخة على <em>موارد خاصة بها</em>: لكل مؤشر مالك يُحجز مورد جديد ويُنقل إليه محتوى المورد الأصلي. بعد النسخ لا تشترك النسختان في أي شيء في الـ heap.' },
      { t: 'p', h: 'عُد إلى تشبيه الورقة والعنوان: النسخ السطحي ينسخ الورقة، والعميق يبني بيتًا جديدًا ويعيد ترتيب محتويات البيت القديم فيه، ثم يكتب على الورقة الجديدة عنوان البيت الجديد. لكل كائن بيته، ولا يهدم أحدهما بيت الآخر.' },
      { t: 'h3', h: 'ثلاث خطوات تتكرر دائمًا' },
      { t: 'ul', items: [
        '<strong>احجز:</strong> <code>data_(new int[other.size_])</code> في قائمة التهيئة، بحجم المصدر لا بحجم افتراضي.',
        '<strong>انسخ المحتوى:</strong> حلقة (أو <code>std::copy</code>) تنقل العناصر من <code>other.data_</code> إلى <code>data_</code>.',
        '<strong>انسخ بقية الأعضاء:</strong> القيم العادية مثل <code>size_</code> تُنسخ مباشرة. لا تنسَ أيًا منها، فالمترجم لن ينسخ شيئًا نيابة عنك بعد أن كتبت الـ constructor بنفسك.'
      ]},
      { t: 'callout', k: 'key', title: 'حين تكتب الـ copy constructor فكل شيء عليك', h: 'النسخة المولَّدة تنسخ كل الأعضاء. أما النسخة التي تكتبها أنت فلا تنسخ إلا ما كتبته فيها. عضو نسيته يبقى بلا قيمة معرَّفة إن كان نوعًا أساسيًا، وهذا من أكثر أخطاء النسخ العميق شيوعًا.' },
      { t: 'h3', h: 'لماذا يصبح الـ destructor آمنًا؟' },
      { t: 'p', h: 'لأن العقد صار واضحًا: كل كائن يملك كتلة واحدة وحده، وكل destructor يحرر كتلة صاحبه. لا تحرير مزدوج لأنه لا توجد كتلة يشترك فيها اثنان، ولا مؤشر معلَّق لأن هدم أحدهما لا يمس ذاكرة الآخر. هذا هو «الثنائي»: destructor يحرر + copy constructor عميق، ومعه الثالث الذي نراه الآن.' },
      { t: 'h3', h: 'النسخ يحدث في مكانين لا في مكان واحد' },
      { t: 'p', h: 'الـ copy constructor يعمل حين <em>يُنشأ</em> كائن جديد من كائن موجود: <code>IntArray b = a;</code>. لكن ماذا لو كان <code>b</code> موجودًا بالفعل ويحمل كتلته الخاصة، ثم كتبنا <code>b = a;</code>؟ هنا لا يُنشأ شيء، بل يُسند إلى كائن حي، والذي يُستدعى هو عامل الإسناد <code>operator=</code>. والنسخة التي يولّدها المترجم له هي أيضًا سطحية، فتسرّب كتلة <code>b</code> القديمة وتجعل الكائنين يتشاركان كتلة واحدة.' },
      { t: 'table', head: ['', 'Copy Constructor', 'Copy Assignment <code>operator=</code>'], rows: [
        ['متى يُستدعى؟', 'عند <em>إنشاء</em> كائن جديد من كائن آخر', 'عند الإسناد إلى كائن <em>موجود</em>'],
        ['مثال', '<code>IntArray b = a;</code>', '<code>b = a;</code>'],
        ['حالة الكائن قبل التنفيذ', 'غير موجود بعد: لا شيء يُحرَّر', 'موجود ويملك موردًا: يجب تحرير القديم'],
        ['الإسناد الذاتي', 'غير ممكن', 'ممكن: <code>a = a;</code> ويجب أن يعمل'],
        ['الإرجاع', 'لا شيء', '<code>T&amp;</code> (يعيد <code>*this</code>)']
      ]},
      { t: 'h3', h: 'قاعدة الثلاثة (فكرة أولية)' },
      { t: 'def', term: 'Rule of Three', h: 'إذا احتاج الـ class إلى تعريف واحد من هذه الثلاثة بنفسك: <strong>destructor</strong>، <strong>copy constructor</strong>، <strong>copy assignment operator</strong>، فمن المرجّح جدًا أنه يحتاج الثلاثة. السبب أن الحاجة لأحدها تعني أن الـ class يدير موردًا، وكل من الثلاثة يتعامل مع ذلك المورد.' },
      { t: 'p', h: 'لا تحفظ هذه القاعدة كحكم، بل كتنبيه: ما إن تكتب <code>delete[]</code> في destructor فاسأل نفسك فورًا «وماذا عن النسخ والإسناد؟». سنعود إلى القاعدة وأخواتها (الخمسة والصفر) في وحدة لاحقة بتفصيل أكبر، ومعها النقل (<span class="en">move</span>).' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'تفاصيل الإسناد العميق' },
      { t: 'p', h: 'عامل الإسناد يختلف عن الـ constructor بأن عليه أن يتصرف في كتلة <em>قديمة</em> يملكها الكائن. الترتيب الآمن هو: (1) تحقق من الإسناد الذاتي، (2) احجز الكتلة الجديدة وانسخ إليها، (3) حرر الكتلة القديمة، (4) اجعل المؤشر يشير إلى الجديدة، (5) أعد <code>*this</code>. لاحظ أن الحجز والنسخ يسبقان التحرير: لو فشل <code>new</code> (رمى <code>bad_alloc</code>) بقي الكائن كما كان سليمًا، ولم نفقد بياناته.' },
      { t: 'callout', k: 'warn', title: 'لماذا الإسناد الذاتي مهم؟', h: 'لو كتبت العامل على الشكل «حرر القديم ثم انسخ من المصدر» فعند <code>a = a</code> يكون المصدر هو الكائن نفسه: تحرر كتلته ثم تقرأ منها! هذا سلوك غير معرَّف. الاختبار <code>if (this == &amp;other)</code> يحل المشكلة، وترتيب «احجز وانسخ أولًا» يحلها أيضًا حتى بلا اختبار، لكن الاختبار أوضح للقارئ.' },
      { t: 'h3', h: 'نمط copy-and-swap' },
      { t: 'p', h: 'بدل كتابة منطق التحرير والنسخ مرتين (في الـ constructor وفي العامل)، يستعمل نمط <span class="en">copy-and-swap</span> حيلة ذكية: يأخذ العامل معامله <strong>بالقيمة</strong>، فيتولى الـ copy constructor النسخ العميق عنه، ثم يبادل الكائن محتوياته مع هذه النسخة المؤقتة. وحين تنتهي الدالة تُهدم النسخة المؤقتة وهي تحمل الكتلة القديمة، فتتحرر تلقائيًا. النتيجة: كود قصير، يعالج الإسناد الذاتي (بثمن نسخة إضافية)، ويعطي ضمانًا قويًا عند الاستثناءات. سنعمّق فيه لاحقًا، وهنا نراه مثالًا واحدًا فقط.' },
      { t: 'h3', h: 'ماذا عن الحجم صفر؟' },
      { t: 'p', h: 'التعبير <code>new int[0]</code> صحيح في C++ ويعيد مؤشرًا صالحًا للتحرير بـ <code>delete[]</code> (لكن لا يجوز الوصول إلى أي عنصر عبره). لذلك لا تحتاج حالة خاصة لنسخ مصفوفة فارغة في الأمثلة التعليمية. أما إن كنت تستعمل <code>nullptr</code> للدلالة على «لا كتلة»، فتأكد أن النسخ يعالجها: <code>delete[] nullptr</code> آمن، لكن <code>new int[n]</code> مع <code>n</code> سالب أو فك مؤشر صفري ليس كذلك.' },
      { t: 'h3', h: 'العمق بحسب المستوى: نسخ ما يملكه الكائن فقط' },
      { t: 'p', h: 'النسخ العميق لا يعني نسخ كل ما يمكن الوصول إليه من مؤشرات، بل نسخ ما <em>يملكه</em> الكائن. إن كان لديك مؤشر لا يملك (مرجع إلى كائن خارجي يضمن بقاءه) فانسخه سطحيًا عن قصد. وإن كان الكائن يحمل كائنات أخرى مالكة، فنسخها يتم باستدعاء نسخها هي (كل class مسؤول عن نسخ نفسه). لهذا تجد أن الأعضاء من نوع <code>vector</code> و<code>string</code> لا تحتاج إلى عناية: نسخها العميق مكتوب لك.' },
      { t: 'h3', h: 'قاعدة الصفر: أفضل نسخة هي التي لا تكتبها' },
      { t: 'def', term: 'Rule of Zero', h: 'صمّم classes لا تحتاج destructor ولا copy constructor ولا copy assignment مكتوبة. اترك إدارة الموارد لأنواع مكتبة المعيار (<code>string</code> و<code>vector</code> و<code>unique_ptr</code> و<code>shared_ptr</code>)، فيولّد المترجم الأعضاء الخاصة الصحيحة تلقائيًا.' },
      { t: 'p', h: 'كتابة النسخ العميق يدويًا مهارة ضرورية لفهم ما يجري ولقراءة الكود القديم وللحالات التي تدير فيها مواردًا خاصة، لكنها ليست الأسلوب الافتراضي في الكود الحديث. وجود <code>new[]</code> في class من classes تطبيقك علامة تستحق السؤال: «هل يغني <code>vector</code>؟».' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm3d-deep-copy', title: 'النسخ العميق: كتلة لكل كائن', cap: 'العناوين مختلفة والمحتوى متطابق، فيحرر كل destructor كتلة واحدة هي كتلة صاحبه.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'أبسط نسخة عميقة: عدد واحد في الـ heap', code: String.raw`#include <iostream>
using namespace std;

class Num {
    int* p_;
public:
    Num(int v) : p_(new int(v)) {}
    Num(const Num& other) : p_(new int(*other.p_)) {}   // كتلة جديدة بالقيمة نفسها
    ~Num() { delete p_; }
    int get() const { return *p_; }
    void set(int v) { *p_ = v; }
    bool sharesWith(const Num& o) const { return p_ == o.p_; }
};

int main() {
    cout << boolalpha;
    Num a(5);
    Num b = a;
    b.set(9);
    cout << "a=" << a.get() << " b=" << b.get() << endl;
    cout << "shares: " << a.sharesWith(b) << endl;
}`,
        output: "a=5 b=9\nshares: false",
        steps: ['الـ constructor يحجز <code>int</code> واحدة في الـ heap ويحفظ عنوانها في <code>p_</code>.', 'الـ copy constructor يحجز <code>int</code> جديدة قيمتها <code>*other.p_</code> (محتوى الأصل لا عنوانه) ويجعل <code>p_</code> تشير إليها.', '<code>b.set(9)</code> يغير كتلة <code>b</code> وحدها، فيبقى <code>a</code> على القيمة 5. ومقارنة المؤشرين تعطي <code>false</code>: كتلتان مختلفتان.', 'عند نهاية <code>main</code> يهدم كل كائن كتلته هو، فلا تحرير مزدوج.'],
        why: 'هذا هو المثال نفسه الذي أرانا النتيجة <code>9 9</code> في التمرين السابق. تغيير سطر واحد (<code>new int(*other.p_)</code> بدل <code>other.p_</code>) غيّر السلوك كله، وصار الـ destructor آمنًا.',
        notes: ['علامة <code>*</code> في <code>*other.p_</code> هي التي تقرأ <em>القيمة</em>. غيابها يعيدنا إلى نسخ العنوان.', 'ما حُجز بـ <code>new</code> يُحرَّر بـ <code>delete</code>، وما حُجز بـ <code>new[]</code> يُحرَّر بـ <code>delete[]</code>. لا تخلط بينهما.'] },
      { t: 'code', level: 'BASIC', title: 'مصفوفة ديناميكية: احجز ثم انسخ العناصر', code: String.raw`#include <iostream>
using namespace std;

class IntArray {
    int* data_;
    int size_;
public:
    IntArray(int n) : data_(new int[n]), size_(n) {
        for (int i = 0; i < n; ++i) data_[i] = (i + 1) * 10;
    }
    IntArray(const IntArray& other) : data_(new int[other.size_]), size_(other.size_) {
        cout << "copy ctor: allocating " << size_ << " ints" << endl;
        for (int i = 0; i < size_; ++i) data_[i] = other.data_[i];   // نسخ العناصر واحدًا واحدًا
    }
    ~IntArray() { delete[] data_; }
    int get(int i) const { return data_[i]; }
    void set(int i, int v) { data_[i] = v; }
    int size() const { return size_; }
};

void print(const char* name, const IntArray& x) {
    cout << name << ":";
    for (int i = 0; i < x.size(); ++i) cout << " " << x.get(i);
    cout << endl;
}

int main() {
    IntArray a(3);
    IntArray b = a;
    a.set(0, 99);
    print("a", a);
    print("b", b);
}`,
        output: "copy ctor: allocating 3 ints\na: 99 20 30\nb: 10 20 30",
        steps: ['<code>IntArray b = a;</code> ينفذ الـ copy constructor مرة واحدة، فتظهر رسالته (حجز ثلاث أعداد).', 'قائمة التهيئة تحجز كتلة بحجم المصدر. ثم تنقل الحلقة العناصر 10 و20 و30 واحدًا واحدًا.', 'تعديل <code>a[0]</code> إلى 99 لا يظهر في <code>b</code>: كتلتان مستقلتان.', 'دالة الطباعة تأخذ <code>const IntArray&amp;</code> فلا تنسخ شيئًا (لا رسالة نسخ إضافية).'],
        why: 'رسالة الطباعة داخل الـ copy constructor أداة تعلم ممتازة: تريك بالضبط أين تحدث النسخ في برنامجك. لاحظ غيابها عن استدعاءي <code>print</code>.',
        notes: ['طباعة داخل الـ copy constructor للتعلم فقط. في الكود الحقيقي تُترك صامتة.', 'لو غيّرنا معامل <code>print</code> إلى <code>IntArray x</code> (بالقيمة) لظهرت رسالة النسخ عند كل استدعاء.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'نظرة أولى على عامل الإسناد العميق', code: String.raw`#include <algorithm>
#include <initializer_list>
#include <iostream>
using namespace std;

class IntArray {
    int* data_;
    size_t size_;
public:
    IntArray(initializer_list<int> init) : data_(new int[init.size()]), size_(init.size()) {
        copy(init.begin(), init.end(), data_);
    }
    IntArray(const IntArray& o) : data_(new int[o.size_]), size_(o.size_) {
        copy(o.data_, o.data_ + size_, data_);
    }
    IntArray& operator=(const IntArray& o) {
        if (this == &o) return *this;            // حماية من الإسناد الذاتي
        int* fresh = new int[o.size_];           // احجز ثم انسخ أولًا
        copy(o.data_, o.data_ + o.size_, fresh);
        delete[] data_;                          // ثم حرر القديم
        data_ = fresh;
        size_ = o.size_;
        return *this;
    }
    ~IntArray() { delete[] data_; }
    void print(const char* name) const {
        cout << name << " (" << size_ << "):";
        for (size_t i = 0; i < size_; ++i) cout << " " << data_[i];
        cout << endl;
    }
    int* raw() const { return data_; }
};

int main() {
    cout << boolalpha;
    IntArray a{1, 2, 3};
    IntArray b{7, 8};
    a.print("a");
    b.print("b");
    a = b;
    a.print("a after a = b");
    cout << "separate blocks: " << (a.raw() != b.raw()) << endl;
    int* before = a.raw();
    a = a;
    a.print("a after a = a");
    cout << "block untouched: " << (a.raw() == before) << endl;
}`,
        output: "a (3): 1 2 3\nb (2): 7 8\na after a = b (2): 7 8\nseparate blocks: true\na after a = a (2): 7 8\nblock untouched: true",
        steps: ['الـ copy constructor يعمل عند إنشاء النسخ، أما <code>a = b</code> فيعمل عليه <code>operator=</code> لأن <code>a</code> موجود ويملك كتلة من ثلاث عناصر.', 'العامل يحجز كتلة جديدة بحجم <code>b</code> (اثنان)، وينسخ إليها، ثم يحرر كتلة <code>a</code> القديمة ويبدّل المؤشر. لذلك صار حجم <code>a</code> اثنين.', 'مقارنة <code>raw()</code> تثبت أن الكتلتين منفصلتان.', '<code>a = a</code> يمر عبر الاختبار <code>this == &amp;o</code> فيعود فورًا، والكتلة كما هي.'],
        why: 'لو اكتفينا بالنسخة المولَّدة لتسربت كتلة <code>a</code> القديمة، ولصار الكائنان يملكان كتلة واحدة ثم يحرراها معًا. لهذا يلزم الشريك الثالث، والترتيب (احجز، انسخ، حرر، بدّل) يحافظ على سلامة الكائن لو فشل الحجز.',
        notes: ['الإسناد يعيد <code>*this</code> بمرجع ليسمح بالتسلسل <code>a = b = c;</code>.', 'استعملنا <code>initializer_list</code> فقط لنهيئ المصفوفة بقيم مباشرة، وهي ليست موضوع الدرس.', 'هذه نظرة أولى. الإسناد وحالاته يُفصَّل لاحقًا في وحدة تحميل العوامل.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'نمط copy-and-swap: النسخ في المعامل', code: String.raw`#include <algorithm>
#include <iostream>
#include <utility>
using namespace std;

class IntArray {
    int* data_;
    int size_;
public:
    static int copies;
    IntArray(int n, int v) : data_(new int[n]), size_(n) { fill(data_, data_ + n, v); }
    IntArray(const IntArray& o) : data_(new int[o.size_]), size_(o.size_) {
        ++copies;
        copy(o.data_, o.data_ + size_, data_);
    }
    // copy-and-swap: المعامل بالقيمة، فالنسخ يتم في الـ copy constructor
    IntArray& operator=(IntArray other) {
        swap(data_, other.data_);
        swap(size_, other.size_);
        return *this;                        // other يحمل الكتلة القديمة ويحررها عند نهاية الدالة
    }
    ~IntArray() { delete[] data_; }
    void print(const char* name) const {
        cout << name << ":";
        for (int i = 0; i < size_; ++i) cout << " " << data_[i];
        cout << endl;
    }
};
int IntArray::copies = 0;

int main() {
    IntArray a(3, 1);
    IntArray b(2, 7);
    a = b;
    a.print("a");
    cout << "copies: " << IntArray::copies << endl;
    a = a;
    a.print("a");
    cout << "copies: " << IntArray::copies << endl;
}`,
        output: "a: 7 7\ncopies: 1\na: 7 7\ncopies: 2",
        steps: ['<code>operator=(IntArray other)</code> يأخذ معامله بالقيمة. لذلك <code>a = b</code> ينشئ <code>other</code> بنسخة عميقة من <code>b</code> (يزيد العداد إلى 1).', 'الدالة تبادل مؤشر الحجم والمحتوى بين <code>*this</code> و<code>other</code>. الآن <code>a</code> يملك الكتلة الجديدة، و<code>other</code> يملك كتلة <code>a</code> القديمة.', 'عند نهاية الدالة يُهدم <code>other</code> فيحرر الكتلة القديمة تلقائيًا.', '<code>a = a</code> آمن بلا أي اختبار، لكنه يكلّف نسخة إضافية (العداد 2).'],
        why: 'كل منطق النسخ العميق عاش في مكان واحد (الـ copy constructor)، وكتب العامل نفسه في سطرين. وإن رمت عملية النسخ استثناءً فهذا يحدث قبل دخول الدالة، فيبقى الكائن الأصلي سليمًا.',
        notes: ['العداد <code>copies</code> عضو <code>static</code> نعرّفه خارج الـ class وهو أداة قياس فقط.', 'في كود حقيقي نعرّف <code>swap</code> دالة مستقلة، ونستفيد من النقل لاحقًا (<span class="en">move</span>) لتفادي النسخة عند الإسناد من مؤقت. هذا يأتي في وحدة لاحقة.'] },
      { t: 'code', level: 'ADVANCED', title: 'نسخ عميق لمصفوفة ثنائية مسطحة', code: String.raw`#include <algorithm>
#include <iostream>
using namespace std;

class Matrix {
    int rows_, cols_;
    int* cells_;                             // مصفوفة مسطحة rows_ * cols_
public:
    Matrix(int r, int c) : rows_(r), cols_(c), cells_(new int[r * c]) {
        for (int i = 0; i < r * c; ++i) cells_[i] = i + 1;
    }
    Matrix(const Matrix& o) : rows_(o.rows_), cols_(o.cols_), cells_(new int[o.rows_ * o.cols_]) {
        copy(o.cells_, o.cells_ + rows_ * cols_, cells_);
    }
    ~Matrix() { delete[] cells_; }
    int& at(int r, int c) { return cells_[r * cols_ + c]; }
    int at(int r, int c) const { return cells_[r * cols_ + c]; }
    void print(const char* name) const {
        cout << name << ":" << endl;
        for (int r = 0; r < rows_; ++r) {
            for (int c = 0; c < cols_; ++c) cout << " " << at(r, c);
            cout << endl;
        }
    }
};

int main() {
    Matrix m(2, 3);
    Matrix snapshot = m;
    m.at(1, 2) = 0;
    m.print("m");
    snapshot.print("snapshot");
}`,
        output: "m:\n 1 2 3\n 4 5 0\nsnapshot:\n 1 2 3\n 4 5 6",
        steps: ['الـ class يخزن المصفوفة الثنائية في كتلة واحدة مسطحة بحجم <code>rows_ * cols_</code>، والخلية (r, c) تقع في الفهرس <code>r * cols_ + c</code>.', 'الـ copy constructor يحجز الحجم الكلي ثم ينسخ بـ <code>std::copy</code> في استدعاء واحد، وينسخ <code>rows_</code> و<code>cols_</code> في قائمة التهيئة.', 'تعديل الخلية (1, 2) في <code>m</code> إلى 0 لا يظهر في <code>snapshot</code>، فالنسخة لقطة حقيقية.'],
        why: 'تسطيح المصفوفة الثنائية يجعل النسخ العميق كتلة واحدة بدل <code>int**</code> يحتاج حجزًا وتحريرًا لكل صف. أي بنية أبسط تعني نسخًا أبسط وأخطاء أقل.',
        notes: ['<code>at</code> مُحمَّلة مرتين: نسخة تعيد مرجعًا للتعديل، وأخرى ثابتة للقراءة من كائن <code>const</code>.', 'نسيان <code>rows_</code> أو <code>cols_</code> في النسخة يجعل <code>at</code> يقرأ خارج الكتلة. تذكّر: كل عضو عليك.'] },
      { t: 'code', level: 'ADVANCED', title: 'قاعدة الصفر: <code>string</code> و<code>vector</code> يكفيان', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Student {
    string name_;
    vector<int> grades_;
public:
    Student(string name) : name_(std::move(name)) {}
    void add(int g) { grades_.push_back(g); }
    void rename(const string& n) { name_ = n; }
    void print() const {
        cout << name_ << ":";
        for (int g : grades_) cout << " " << g;
        cout << endl;
    }
};   // لا copy constructor ولا destructor ولا operator=: قاعدة الصفر

int main() {
    Student a("Sara");
    a.add(90);
    a.add(85);
    Student b = a;                           // نسخة عميقة تلقائيًا
    b.rename("Sara (copy)");
    b.add(70);
    Student c("Omar");
    c = a;                                   // إسناد عميق تلقائيًا
    a.add(60);
    a.print();
    b.print();
    c.print();
}`,
        output: "Sara: 90 85 60\nSara (copy): 90 85 70\nSara: 90 85",
        steps: ['<code>Student</code> لا يعرّف destructor ولا نسخًا ولا إسنادًا. أعضاؤه <code>string</code> و<code>vector</code> يديران ذاكرتهما.', '<code>Student b = a</code> نسخة عميقة بلا كود: ثم تعديل اسم <code>b</code> ودرجاته لا يمس <code>a</code>.', '<code>c = a</code> إسناد عميق مولَّد: يحل محل اسم <code>c</code> ودرجاته بنسخة من <code>a</code>. وإضافة 60 إلى <code>a</code> بعد ذلك لا تظهر في <code>c</code>.'],
        why: 'هذا هو هدف الدرس: أن تعرف كيف يعمل النسخ العميق لكي لا تكتبه حين لا حاجة. الـ class أقصر وأصح وأسرع تطويرًا من نسخة <code>char*</code> المماثلة، ويدعم النقل تلقائيًا.',
        notes: ['<code>std::move(name)</code> في الـ constructor ينقل نص المعامل بدل نسخه. موضوع لاحق، وأبقيناه لأنه النمط الشائع.', 'المترجم يولّد الأعضاء الخاصة الأربعة كلها حين لا تعرّف أيًا منها.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'محرر نصوص: لقطة للتراجع (undo)', code: String.raw`#include <cstring>
#include <iostream>
using namespace std;

class TextBuffer {
    char* text_;
public:
    TextBuffer(const char* s) : text_(new char[strlen(s) + 1]) { strcpy(text_, s); }
    TextBuffer(const TextBuffer& o) : text_(new char[strlen(o.text_) + 1]) { strcpy(text_, o.text_); }
    TextBuffer& operator=(const TextBuffer& o) {
        if (this != &o) {
            char* fresh = new char[strlen(o.text_) + 1];
            strcpy(fresh, o.text_);
            delete[] text_;
            text_ = fresh;
        }
        return *this;
    }
    ~TextBuffer() { delete[] text_; }
    void replace(const char* s) {
        char* fresh = new char[strlen(s) + 1];
        strcpy(fresh, s);
        delete[] text_;
        text_ = fresh;
    }
    const char* c_str() const { return text_; }
};

int main() {
    TextBuffer doc("draft one");
    TextBuffer undo = doc;                   // لقطة للتراجع
    doc.replace("draft two, longer");
    cout << "doc:  " << doc.c_str() << endl;
    cout << "undo: " << undo.c_str() << endl;
    doc = undo;                              // تراجع
    cout << "doc after undo: " << doc.c_str() << endl;
}`,
        output: "doc:  draft two, longer\nundo: draft one\ndoc after undo: draft one",
        steps: ['<code>TextBuffer</code> يحفظ النص في <code>char*</code> حُجز بحجم الطول + 1 لحرف النهاية <code>\\0</code>.', '<code>undo = doc</code> لقطة عميقة: نص مستقل في كتلة مستقلة. بعدها استبدلنا نص <code>doc</code> فلم تتغير اللقطة.', '<code>doc = undo</code> هو الإسناد: ينسخ النص الجديد، يحرر الكتلة الأطول، ويعيد <code>doc</code> إلى حالته الأولى.'],
        why: 'مثال شائع للنسخ العميق: أن تحتفظ بلقطة من حالة كائن لتعود إليها. لو كانت النسخة سطحية لتغيّرت «اللقطة» مع الأصل وفقد المستخدم تراجعه، وهو ما رأيناه في درس النسخ السطحي.',
        notes: ['<code>strcpy</code> و<code>strlen</code> من <code>&lt;cstring&gt;</code>، ويجب أن تتسع الكتلة للنص وحرف النهاية.', 'في مشروع حقيقي كان <code>std::string</code> يختصر هذا الـ class كله إلى سطر واحد.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'مكدس بسعة: النسخ بالقيمة مقابل المرجع', code: String.raw`#include <algorithm>
#include <iostream>
using namespace std;

class IntStack {
    int* items_;
    int capacity_;
    int count_;
public:
    static int copies;
    explicit IntStack(int capacity) : items_(new int[capacity]), capacity_(capacity), count_(0) {}
    IntStack(const IntStack& o) : items_(new int[o.capacity_]), capacity_(o.capacity_), count_(o.count_) {
        ++copies;
        copy(o.items_, o.items_ + count_, items_);   // نسخ العناصر المستعملة فقط
    }
    IntStack& operator=(const IntStack&) = delete;   // لا نحتاج الإسناد هنا: نحظره صراحة
    ~IntStack() { delete[] items_; }
    void push(int v) { if (count_ < capacity_) items_[count_++] = v; }
    int top() const { return items_[count_ - 1]; }
    int size() const { return count_; }
};
int IntStack::copies = 0;

int peekByValue(IntStack s) { s.push(999); return s.top(); }
int peekByRef(const IntStack& s) { return s.top(); }

int main() {
    IntStack st(4);
    st.push(1);
    st.push(2);
    cout << "by value: " << peekByValue(st) << ", size still " << st.size() << endl;
    cout << "by ref:   " << peekByRef(st) << endl;
    cout << "copies: " << IntStack::copies << endl;
}`,
        output: "by value: 999, size still 2\nby ref:   2\ncopies: 1",
        steps: ['<code>peekByValue(st)</code> يستقبل نسخة عميقة (العداد 1). الدالة تدفع 999 فيها وتعيد قمتها، فتتغير النسخة وحدها وبقي حجم <code>st</code> اثنين.', '<code>peekByRef</code> تأخذ <code>const&amp;</code> فلا نسخ ولا حجز ولا تحرير: لذلك بقي العداد على 1.', 'الـ copy constructor ينسخ <code>count_</code> عنصرًا فقط (المستعمل) لا <code>capacity_</code>، لكنه يحجز السعة كاملة ليبقى النسخة قادرة على الدفع.', 'عامل الإسناد محذوف صراحة بـ <code>= delete</code> لأننا لا نحتاجه، وهذا أسلم من تركه سطحيًا.'],
        why: 'يبيّن الدرس هنا فرق التكلفة: كل تمرير بالقيمة حجز وتحرير ونسخ. النسخ العميق صحيح لكنه ليس مجانيًا، فمرّر الكائنات المالكة بـ <code>const&amp;</code> ما لم تقصد النسخة.',
        notes: ['لو لم نحذف العامل لسمح المترجم بـ <code>a = b</code> بنسخة سطحية ولعدنا إلى المشكلة، وهذه فائدة قاعدة الثلاثة.', 'نسخ <code>count_</code> عنصرًا لا <code>capacity_</code> يتجنب قراءة عناصر لم تُهيّأ.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'ثلاث طرق لحل مشكلة المؤشر المالك', head: ['', 'نسخ عميق مكتوب', 'حظر النسخ <code>= delete</code>', 'استعمال <code>vector</code>/<code>string</code>'], rows: [
        ['الكود المطلوب', 'copy ctor + operator= + destructor', 'سطران', 'لا شيء'],
        ['هل تُنسخ الكائنات؟', 'نعم، بنسخة مستقلة', 'لا: خطأ ترجمة', 'نعم، تلقائيًا'],
        ['خطر الخطأ البشري', 'مرتفع: نسيان عضو أو إسناد ذاتي', 'منخفض', 'شبه معدوم'],
        ['متى تختاره؟', 'تدير مواردًا خاصة وتحتاج النسخ', 'الكائن لا معنى لنسخه (ملف، قفل)', 'الأصل: ذاكرة ونصوص عادية']
      ]},
      { t: 'table', cap: 'نسخة سطحية مقابل نسخة عميقة بعد <code>b = a</code>', head: ['', 'سطحية (المولَّدة)', 'عميقة (المكتوبة)'], rows: [
        ['عدد الكتل في الـ heap', 'واحدة', 'اثنتان'],
        ['<code>a.data_ == b.data_</code>', 'true', 'false'],
        ['تعديل <code>b</code> يظهر في <code>a</code>؟', 'نعم', 'لا'],
        ['هدم الكائنين', '✗ تحرير مزدوج', '✓ تحرير كل كتلة مرة'],
        ['تكلفة النسخ', 'ثابتة (نسخ عنوان)', 'تتناسب مع الحجم']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'file', t: 'تراجع في المحرر', h: 'لقطة عميقة من نص المستند قبل كل تعديل، تعود إليها بالإسناد.' },
        { ic: 'cpu', t: 'مخزن بيانات مؤقت', h: 'مصفوفة <code>new[]</code> لقراءات حساسات تُنسخ إلى كائن يحللها في خيط آخر دون التقاء الكائنين على ذاكرة واحدة.' },
        { ic: 'shapes', t: 'مصفوفات وصور', h: 'نسخة مستقلة من بكسلات صورة لتطبيق مرشح عليها دون إفساد الأصل.' },
        { ic: 'school', t: 'نموذج لعبة أو محاكاة', h: 'استنساخ حالة العالم لتجربة حركة ثم التخلي عنها إن لم تنجح.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class IntArray {
    int* data_;
    int size_;
public:
    IntArray(const IntArray& o) : data_(o.data_), size_(o.size_) {}   // ✗ كتبنا النسخة لكنها سطحية
    ~IntArray() { delete[] data_; }
};`, why: 'كتابة copy constructor لا تعني أنه عميق. نسخ المؤشر في قائمة التهيئة هو نسخ العنوان نفسه، وهو بالضبط ما تفعله النسخة المولَّدة.', right: String.raw`IntArray(const IntArray& o) : data_(new int[o.size_]), size_(o.size_) {   // ✓ كتلة جديدة
    std::copy(o.data_, o.data_ + size_, data_);
}`, avoid: 'اسأل دائمًا: هل تحتوي قائمة التهيئة على <code>new</code>؟ وهل تنسخ الحلقة <em>القيم</em> لا العناوين؟' },
      { t: 'fix', wrong: String.raw`IntArray(const IntArray& o) : data_(new int[o.size_]), size_(o.size_) {
    // ✗ نسينا نسخ العناصر
}`, why: 'الكتلة الجديدة غير مهيأة: عناصرها قيم غير معرَّفة، وقراءتها نتيجتها قيم عشوائية. الحجز وحده لا ينسخ شيئًا.', right: String.raw`IntArray(const IntArray& o) : data_(new int[o.size_]), size_(o.size_) {
    for (int i = 0; i < size_; ++i) data_[i] = o.data_[i];   // ✓
}`, avoid: 'اختبر النسخة بقراءة عناصرها مباشرة بعد الإنشاء، لا بفحص العناوين فقط.' },
      { t: 'fix', wrong: String.raw`IntArray& operator=(const IntArray& o) {
    delete[] data_;                         // ✗ قبل التحقق من أن o هو نفسه
    data_ = new int[o.size_];
    std::copy(o.data_, o.data_ + o.size_, data_);   // عند a = a نقرأ من ذاكرة محرَّرة
    size_ = o.size_;
    return *this;
}`, why: 'عند <code>a = a</code> يكون المصدر هو الكائن نفسه. حرّرنا كتلته ثم قرأنا منها: سلوك غير معرَّف.', right: String.raw`IntArray& operator=(const IntArray& o) {
    if (this == &o) return *this;           // ✓ الإسناد الذاتي
    int* fresh = new int[o.size_];          // ✓ احجز وانسخ أولًا
    std::copy(o.data_, o.data_ + o.size_, fresh);
    delete[] data_;
    data_ = fresh;
    size_ = o.size_;
    return *this;
}`, avoid: 'ضع اختبار الإسناد الذاتي في أول سطر، أو استعمل copy-and-swap فلا تحتاجه.' },
      { t: 'fix', wrong: String.raw`class Log {
    std::vector<int> entries_;
    int* scratch_;
public:
    Log() : scratch_(new int[16]) {}
    ~Log() { delete[] scratch_; }
    // ✗ المترجم يولد نسخة سطحية لـ scratch_ وإن كان entries_ سليمًا
};`, why: 'وجود عضو سليم (<code>vector</code>) لا يحمي العضو المؤشر. النسخة المولَّدة تنسخ كل عضو بطريقته: الـ vector عميق، والمؤشر سطحي.', right: String.raw`class Log {
    std::vector<int> entries_;
    std::vector<int> scratch_ = std::vector<int>(16);   // ✓ لا حاجة لأي destructor
};`, avoid: 'بدّل المؤشر الخام المالك بـ <code>vector</code> أو <code>unique_ptr</code> فتعود الصفر قاعدة نفسها.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'عند كتابة <code>delete[]</code> في destructor اكتب فورًا copy constructor وcopy assignment (أو احظرهما بـ <code>= delete</code>): لا تترك ثلثهما للمترجم.',
        'ابدأ قائمة التهيئة بحجز الكتلة وانسخ العناصر في الجسم، وتأكد أن كل عضو غير مؤشر مذكور في القائمة.',
        'في عامل الإسناد: تحقق من الإسناد الذاتي، واحجز وانسخ قبل أن تحرر القديم.',
        'فكّر في copy-and-swap حين تريد ضمانًا أقوى عند الاستثناءات وكودًا أقصر.',
        'مرّر الكائنات المالكة بـ <code>const T&amp;</code> إلا حين تقصد النسخة: التمرير بالقيمة حجز ونسخ وتحرير.',
        'فضّل <code>std::string</code> و<code>std::vector</code> و<code>unique_ptr</code> على <code>new[]</code> المباشر: قاعدة الصفر أقصر وأصح.',
        'اختبر النسخة بثلاثة أسئلة: هل العناوين مختلفة؟ هل المحتوى متطابق؟ هل تعديل أحدهما يترك الآخر؟',
        'استعمل <code>-fsanitize=address</code> أثناء التطوير لكشف التحرير المزدوج والوصول إلى ذاكرة محرَّرة.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'النسخ العميق يعطي كل نسخة كتلة خاصة بمحتوى مطابق: احجز بحجم المصدر ثم انسخ العناصر ثم انسخ بقية الأعضاء.',
        'مع النسخ العميق يصبح الـ destructor آمنًا لأن كل كتلة لها مالك واحد.',
        'الـ copy constructor ينفذ عند إنشاء كائن جديد، وعامل الإسناد عند الإسناد إلى كائن موجود، وكلاهما يحتاج نسخًا عميقًا.',
        'عامل الإسناد يتعامل مع كتلة قديمة: تحقق من الإسناد الذاتي، واحجز وانسخ، ثم حرر القديم وبدّل المؤشر وأعد <code>*this</code>.',
        'قاعدة الثلاثة: destructor وcopy constructor وcopy assignment تأتي معًا. ونمط copy-and-swap طريقة مختصرة لكتابة الإسناد.',
        'النسخة التي تكتبها أنت لا ينسخ المترجم فيها شيئًا: كل عضو عليك.',
        'قاعدة الصفر: إذا كانت أعضاؤك <code>string</code> و<code>vector</code> فلا تكتب أيًا من هذا، فهي تنسخ نفسها عميقًا.'
      ]}
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'ذكرنا الـ destructor عدة مرات في هذا الدرس باعتباره الشريك الذي يحرر، لكننا لم نتوقف عنده. في الدرس القادم نخصص له الوقت الكامل: صيغته <code>~ClassName()</code>، ومتى يُستدعى تلقائيًا، وترتيب الهدم، ولماذا لا نستدعيه بأيدينا، وكيف تقود فكرة «الحصول على المورد في الـ constructor وتحريره في الـ destructor» إلى نمط <span class="en">RAII</span> الذي يقوم عليه الجزء الأكبر من C++ الحديثة.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>class Score</code> يحجز <code>new int(v)</code> في <code>v_</code>، مع <code>get()</code> و<code>set(int)</code>، وcopy constructor عميق وdestructor. أنشئ <code>a(10)</code> ثم <code>b = a</code>، وغيّر <code>a</code> إلى 20 واطبع <code>a.get()</code> و<code>b.get()</code>.',
      hint: 'في الـ copy constructor: <code>v_(new int(*other.v_))</code>.',
      solution: { h: 'يطبع <code>20 10</code>: <code>b</code> احتفظ بقيمة الأصل وقت النسخ لأن له كتلته الخاصة.', code: String.raw`#include <iostream>
using namespace std;

class Score {
    int* v_;
public:
    Score(int v) : v_(new int(v)) {}
    Score(const Score& other) : v_(new int(*other.v_)) {}
    ~Score() { delete v_; }
    int get() const { return *v_; }
    void set(int v) { *v_ = v; }
};

int main() {
    Score a(10);
    Score b = a;
    a.set(20);
    cout << a.get() << " " << b.get() << endl;   // 20 10
}` } },
    { type: 'practical', level: 'متوسط', q: 'أضف إلى <code>Score</code> عامل إسناد عميقًا مع حماية من الإسناد الذاتي. اختبر: <code>a(1)</code> و<code>b(2)</code>، ثم <code>a = b</code>، ثم <code>b.set(8)</code>، واطبع القيمتين. بعدها نفّذ <code>a = a</code> واطبع <code>a</code>.',
      hint: 'داخل العامل: <code>if (this != &amp;o) *v_ = *o.v_;</code> يكفي هنا لأن الكتلة بحجم ثابت.',
      solution: { h: 'يطبع <code>2 8</code> ثم <code>2</code>. لما كان المورد <code>int</code> واحدة بحجم ثابت لم نحتج إلى حجز كتلة جديدة، فنسخ القيمة داخل الكتلة الحالية كافٍ، وهذا أبسط أشكال الإسناد العميق.', code: String.raw`#include <iostream>
using namespace std;

class Score {
    int* v_;
public:
    Score(int v) : v_(new int(v)) {}
    Score(const Score& other) : v_(new int(*other.v_)) {}
    Score& operator=(const Score& o) {
        if (this != &o) *v_ = *o.v_;         // الكتلة بحجم ثابت: ننسخ القيمة في مكانها
        return *this;
    }
    ~Score() { delete v_; }
    int get() const { return *v_; }
    void set(int v) { *v_ = v; }
};

int main() {
    Score a(1), b(2);
    a = b;
    b.set(8);
    cout << a.get() << " " << b.get() << endl;   // 2 8
    a = a;
    cout << a.get() << endl;                     // 2
}` } },
    { type: 'analysis', level: 'متقدم', q: 'ما الخطأ في عامل الإسناد التالي، ومتى يظهر؟ وكيف تصلحه بطريقتين؟',
      code: String.raw`IntArray& operator=(const IntArray& o) {
    delete[] data_;
    data_ = new int[o.size_];
    for (int i = 0; i < o.size_; ++i) data_[i] = o.data_[i];
    size_ = o.size_;
    return *this;
}`,
      hint: 'جرّب أن تتبع الكود عند <code>a = a</code>: ماذا يحدث للكتلة قبل أن نقرأ منها؟',
      solution: { h: 'الخطأ هو تحرير الكتلة القديمة قبل نسخ المصدر. يظهر عند الإسناد الذاتي <code>a = a</code>: المصدر <code>o</code> هو <code>*this</code> فنحرر كتلته ثم نقرأ منها (سلوك غير معرَّف). كما أن فشل <code>new</code> بعد التحرير يترك الكائن بمؤشر معلَّق. الإصلاح الأول: اختبار <code>if (this == &amp;o) return *this;</code> في البداية مع ترتيب احجز-انسخ-حرر. الإصلاح الثاني: copy-and-swap بأخذ المعامل بالقيمة وتبديل المحتوى، فيتولى الـ copy constructor النسخ وتتحرر الكتلة القديمة مع النسخة المؤقتة.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الذي يميز الـ copy constructor العميق عن المولَّد؟', options: ['ينسخ عنوان المؤشر بسرعة أكبر', 'يحجز كتلة جديدة وينسخ إليها محتوى الأصل', 'يحرر كتلة الأصل ويأخذها', 'لا يحتاج destructor'], answer: 1,
      explain: 'النسخ العميق يعني أن لكل كائن مورده الخاص بمحتوى مطابق. النسخة المولَّدة هي التي تنسخ العنوان فقط.',
      wrong: { 0: 'نسخ العنوان هو النسخ السطحي.', 2: 'هذا نقل للملكية (move) وليس نسخًا.', 3: 'العكس: وجود كتلة لكل كائن يستلزم destructor يحررها.' } },
    { type: 'mcq', q: 'متى يُستدعى عامل الإسناد <code>operator=</code> بدل الـ copy constructor؟', options: ['عند <code>T b = a;</code>', 'عند تمرير كائن بالقيمة', 'عند <code>b = a;</code> وكان <code>b</code> موجودًا من قبل', 'عند إعادة كائن بالقيمة من دالة'], answer: 2,
      explain: 'الإسناد إلى كائن حي موجود هو عمل عامل الإسناد. أما إنشاء كائن جديد من كائن آخر (بالتهيئة أو التمرير أو الإرجاع) فهو عمل الـ copy constructor.',
      wrong: { 0: 'هذه تهيئة لكائن جديد رغم وجود علامة <code>=</code>: copy constructor.', 1: 'المعامل كائن جديد يُبنى: copy constructor.', 3: 'الكائن المرجَع يُبنى جديدًا: copy constructor أو حذف النسخ.' } },
    { type: 'tf', q: 'إذا كتبت copy constructor بنفسك فسيواصل المترجم نسخ الأعضاء التي لم تذكرها فيه.', answer: false, explain: 'النسخة المكتوبة تستبدل المولَّدة كليًا. العضو الذي لا تذكره في القائمة يُهيّأ افتراضيًا، والنوع الأساسي منه يبقى بلا قيمة معرَّفة.' },
    { type: 'tf', q: 'class أعضاؤه <code>std::string</code> و<code>std::vector&lt;int&gt;</code> فقط لا يحتاج copy constructor مكتوبًا ليكون نسخه عميقًا.', answer: true, explain: 'النسخة المولَّدة تنسخ كل عضو بطريقته، وكلا النوعين ينسخ نفسه عميقًا. هذه قاعدة الصفر.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct Box {
    int* p;
    Box(int v) : p(new int(v)) {}
    Box(const Box& o) : p(new int(*o.p)) {}
    ~Box() { delete p; }
};
int main() {
    Box a(1);
    Box b = a;
    *b.p = 7;
    Box c = b;
    *c.p += 1;
    cout << *a.p << " " << *b.p << " " << *c.p << endl;
}`, options: ['1 7 8', '7 7 8', '1 1 1', '8 8 8'], answer: 0,
      explain: 'كل نسخة عميقة لها كتلتها: <code>b</code> نسخة من <code>a</code> فتعديله إلى 7 لا يمس <code>a</code> (1). و<code>c</code> نسخة من <code>b</code> بقيمتها 7 ثم زادت 1 فصارت 8.',
      wrong: { 1: 'لو كان <code>b</code> مشتركًا مع <code>a</code> لظهر 7، لكن النسخة هنا عميقة.', 2: 'القيمة تتغير في <code>b</code> و<code>c</code> فلا تبقى 1.', 3: 'لا يوجد تشارك: كل كائن كتلته.' } },
    { type: 'error', q: 'ما المشكلة في هذا الـ copy constructor؟', code: String.raw`class IntArray {
    int* data_;
    int size_;
public:
    IntArray(const IntArray& o) : data_(new int[o.size_]), size_(o.size_) {}
    ~IntArray() { delete[] data_; }
};`, options: ['يحجز الكتلة لكنه لا ينسخ العناصر: ستحتوي قيمًا غير معرَّفة', 'ينسخ العنوان فيحدث تحرير مزدوج', 'لا يجوز استعمال <code>new</code> في قائمة التهيئة', 'المعامل يجب أن يكون بالقيمة'], answer: 0,
      explain: 'الكتلة الجديدة غير مهيأة، ولم تنسخ إليها الحلقة أي عنصر. فتكون القيم عشوائية. التحرير سليم لأن العناوين مختلفة.',
      wrong: { 1: 'العنوان جديد (<code>new</code>)، فلا تحرير مزدوج.', 2: 'هذا من الأنماط الصحيحة: القائمة هي أفضل مكان لحجز الكتلة.', 3: 'بالقيمة تعني نسخًا لا ينتهي: يجب أن يكون <code>const&amp;</code>.' } },
    { type: 'complete', q: 'أكمل النسخ في الـ copy constructor ليشمل كل عناصر المصدر:', code: String.raw`std::copy(other.data_, other.data_ + ____, data_);`, accepted: ['other.size_', 'size_', 'other.size_ '], explain: 'نهاية المدى هي بداية المصدر مضافًا إليها عدد العناصر: <code>other.data_ + other.size_</code>. وبما أن <code>size_</code> نسخ بالقيمة نفسها فكتابتها <code>size_</code> مقبولة.' },
    { type: 'analysis', q: 'كم كتلة <code>new[]</code> حية في الـ heap بعد تنفيذ هذا الكود، علمًا بأن للـ class نسخة عميقة؟', code: String.raw`IntArray a(4);
IntArray b = a;
IntArray c(4);
b = c;            // إسناد عميق مع تحرير كتلة b القديمة`,
      options: ['كتلة واحدة', 'كتلتان', 'ثلاث كتل', 'أربع كتل'], answer: 2,
      explain: '<code>a</code> كتلة، <code>b</code> كتلة مستقلة بالنسخ، <code>c</code> كتلة. عند <code>b = c</code> حُجزت الجديدة وحُررت القديمة، فبقيت ثلاث كتل (واحدة لكل كائن).',
      wrong: { 0: 'لكل كائن كتلته في النسخ العميق.', 1: 'الإسناد لا يدمج كتل الكائنات: بقي لكل كائن كتلته.', 3: 'كتلة <code>b</code> القديمة حُررت عند الإسناد، فلا تتراكم.' } },
    { type: 'thinking', q: 'لماذا لا يحتاج <code>class Student { std::string name_; std::vector&lt;int&gt; grades_; };</code> إلى copy constructor مكتوب؟', options: ['لأن المترجم لا يستدعي أي نسخ لأعضاء من مكتبة المعيار', 'لأن النسخة المولَّدة تنسخ كل عضو بدوره، وكل من <code>string</code> و<code>vector</code> يعرف أن ينسخ نفسه عميقًا', 'لأن <code>string</code> و<code>vector</code> يشتركان في الذاكرة بين النسخ دائمًا', 'لأن الـ classes الخالية من المؤشرات لا تُنسخ'], answer: 1,
      explain: 'النسخة المولَّدة تعمل عضوًا بعضو. وكل عضو هنا يحمل copy constructor عميقًا، فيكون الناتج عميقًا بلا كود منك: قاعدة الصفر.',
      wrong: { 0: 'بل يستدعيها وهي التي تنفذ النسخ العميق.', 2: 'التشارك بين النسخ ليس سلوك هذين النوعين، فكل نسخة تملك ذاكرتها.', 3: 'تُنسخ كل classes، والمؤشرات ليست شرطًا للنسخ.' } }
  ]
};
