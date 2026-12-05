/* Module 03 — Lesson 8: Shallow Copy */
window.LESSONS['m3-l8'] = {
  ar: 'النسخ السطحي (Shallow Copy)',
  meta: { min: 40, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'في الدرس السابق عرفنا أن المترجم يولّد copy constructor ينسخ كل عضو، وأنه يكفي حين تكون الأعضاء قيمًا أو كائنات تعرف كيف تنسخ نفسها. وقلنا إن المشكلة تبدأ حين يدير الـ class ذاكرته بنفسه. هذا الدرس يشرح المشكلة بالتفصيل: ماذا تعني كلمة «سطحي»، ولماذا تنتج كائنين يتشاركان بيانات واحدة دون أن تقصد، وكيف ينتهي الأمر بانهيار البرنامج.' },
      { t: 'p', h: 'الدرس تشخيصي بالدرجة الأولى: نتعلم أن نرى المشكلة قبل أن نعالجها. كل مثال هنا يمكنك تتبعه بالورقة والقلم: ما العنوان الذي يحمله كل مؤشر؟ وكم كتلة في الـ heap؟ ومن يحررها؟ وفي الدرس التالي نكتب العلاج (<span class="en">Deep Copy</span>) وقد أصبحنا نفهم لماذا نحتاجه. وللحفاظ على سلامة أمثلتنا، البرامج التي تُشغَّل هنا خالية من السلوك غير المعرَّف، وما يستحيل تشغيله بأمان عرضناه كقائمة بلا ناتج.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'تعريف النسخ السطحي (<span class="en">shallow copy</span>): نسخ قيمة المؤشر (العنوان) لا البيانات التي يشير إليها.',
        'تتبع ما يحدث في الذاكرة: كتلة واحدة في الـ heap وكائنان يشيران إليها.',
        'إثبات التشارك بمقارنة المؤشرين، وبتعديل البيانات عبر كائن ومشاهدة الأثر في الآخر.',
        'تفسير سيناريو الانهيار: الـ destructor الذي يحرر الكتلة مرتين (<span class="en">double free</span>) أو يترك مؤشرًا معلقًا (<span class="en">dangling pointer</span>).',
        'التمييز بين العضو المصفوفة <code>int a[3]</code> الذي يُنسخ بالكامل والعضو المؤشر <code>int*</code> الذي لا يُنسخ إلا عنوانه.',
        'معرفة متى يكون النسخ السطحي مقبولًا: مؤشرات لا تملك ما تشير إليه، أو تشارك مقصود بـ <code>shared_ptr</code>.',
        'التعرف على علامات الخطر في الـ class: مؤشر خام + <code>new</code> + destructor بلا copy constructor مكتوب.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'ما هو النسخ السطحي؟' },
      { t: 'def', term: 'Shallow Copy', h: 'نسخ كائن عضوًا بعضو دون متابعة المؤشرات: الأعضاء المؤشرة تُنسخ <em>قيمتها</em> (العنوان)، فيشير الأصل والنسخة إلى الكتلة نفسها في الذاكرة. هذا هو سلوك الـ copy constructor الذي يولّده المترجم.' },
      { t: 'p', h: 'تخيّل أنك تنسخ ورقة كُتب عليها عنوان بيت. النسخة تحمل العنوان نفسه، لا بيتًا جديدًا. من يذهب بحسب أي من الورقتين يصل إلى البيت ذاته، وإذا هدم أحدهما البيت وجد الآخر أرضًا فارغة. هذا بالضبط ما يحدث مع المؤشرات: نسخ العنوان لا نسخ ما عنده.' },
      { t: 'h3', h: 'ماذا يحدث في الذاكرة؟' },
      { t: 'p', h: 'لنأخذ class يحجز مصفوفة في الـ constructor: <code>data_ = new int[n];</code>. الكائن نفسه على الـ stack ويحتوي مؤشرًا (عنوانًا)، والمصفوفة الفعلية في الـ heap. عند <code>IntArray b = a;</code> تنسخ النسخة المولَّدة العضو <code>data_</code> بالقيمة. النتيجة:' },
      { t: 'ul', items: [
        'كتلة <strong>واحدة</strong> فقط في الـ heap، لم تُحجز كتلة جديدة للنسخة.',
        'كائنان على الـ stack (<code>a</code> و<code>b</code>)، كل منهما يحمل المؤشر نفسه (<code>a.data_ == b.data_</code> صحيحة).',
        'أي تعديل عبر <code>a</code> يظهر عبر <code>b</code> والعكس، لأنهما يريان المصفوفة ذاتها.',
        'الـ <code>size_</code> يُنسخ بالقيمة فهو مستقل في كل كائن، وهذا يخفي المشكلة أحيانًا لأن «الأمور تبدو سليمة».'
      ]},
      { t: 'callout', k: 'key', title: 'سؤال التشخيص', h: 'عند أي class فيه <strong>مؤشر خام</strong> اسأل: هل هذا الكائن <em>يملك</em> ما يشير إليه (هو من حجزه وهو من يحرره)؟ إن كان الجواب نعم فالنسخة المولَّدة خطر مؤكد، وعليك نسخة عميقة. وإن كان المؤشر مجرد «اطلاع» على شيء يملكه غيره فالنسخ السطحي هو المطلوب.' },
      { t: 'h3', h: 'ثلاثة أنواع من المشاكل' },
      { t: 'ul', items: [
        '<strong>تعديل غير مقصود (<span class="en">aliasing</span>):</strong> تعدل «نسختك» فتتغير بيانات الأصل. لا انهيار، لكن النتائج خاطئة بصمت.',
        '<strong>المؤشر المعلَّق (<span class="en">dangling pointer</span>):</strong> ينتهي أحد الكائنين ويحرر الكتلة، فيبقى الآخر يحمل عنوانًا لذاكرة لم تعد له. استعماله بعد ذلك سلوك غير معرَّف.',
        '<strong>التحرير المزدوج (<span class="en">double free</span>):</strong> يُهدم كل كائن بدوره فينفذ كل destructor <code>delete[] data_;</code> على الكتلة نفسها. تحرير ذاكرة محرَّرة سلوك غير معرَّف، وغالبًا ما ينتهي بانهيار أو بتلف في الـ heap.'
      ]},
      { t: 'h3', h: 'لماذا لا يحذرنا المترجم؟' },
      { t: 'p', h: 'لأن النسخ السطحي <em>صحيح لغويًا</em>: المؤشر قيمة، ونسخ القيمة مسموح. المترجم لا يعرف أن هذا المؤشر يملك كتلة يجب تحريرها، فهذه نية في ذهنك وليست في النوع. لذلك تأتي المشكلة وقت التشغيل لا وقت الترجمة، وقد تظهر بعيدًا عن سببها الأصلي.' },
      { t: 'table', head: ['', 'عضو مصفوفة <code>int a[3]</code>', 'عضو مؤشر <code>int* a</code>', 'عضو <code>vector&lt;int&gt;</code>'], rows: [
        ['أين البيانات؟', 'داخل الكائن نفسه', 'في الـ heap، والكائن يحمل عنوانها', 'يديرها الـ vector داخليًا'],
        ['النسخة المولَّدة', 'تنسخ العناصر كلها', 'تنسخ العنوان فقط', 'تنسخ العناصر (نسخ vector)'],
        ['استقلال النسخة؟', 'نعم', '✗ لا: مشاركة', 'نعم'],
        ['مخاطر الهدم', 'لا شيء', 'تحرير مزدوج أو مؤشر معلَّق', 'لا شيء'],
        ['العلاج', 'لا يحتاج', 'نسخة عميقة (الدرس 9)', 'لا يحتاج']
      ]}
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'الـ destructor هو الذي يحوّل المشكلة إلى انهيار' },
      { t: 'p', h: 'بدون destructor يبقى النسخ السطحي مجرد تشارك غير مقصود وتسرب ذاكرة. لكن بمجرد أن تكتب destructor يحرر الكتلة، وهو ما يجب فعله لأي class يحجز ذاكرة، تظهر المشكلة الخطيرة. فالكائنان يهدمان بترتيب عكسي لإنشائهما، وكل منهما ينفذ نفس الـ <code>delete[]</code> على العنوان ذاته. الأول ينجح، والثاني يحرر شيئًا حُرر. هذه هي الحالة الشهيرة لـ <span class="en">double free</span>، ولا يضمن المعيار أي سلوك لها.' },
      { t: 'p', h: 'لهذا نقول إن هذه الوحدة تتعلم «الثلاثي»: الـ destructor الذي يحرر، وهو يستلزم copy constructor عميقًا، وإلا انهار الأول بسبب النسخة المولَّدة. سنكتب هذا الثلاثي بالكامل في الدرسين التاليين.' },
      { t: 'h3', h: 'الأخطر أنها لا تظهر دائمًا' },
      { t: 'p', h: 'السلوك غير المعرَّف يعني «أي شيء»، بما فيه أن يعمل البرنامج. قد يمر التحرير المزدوج بسلام في تجربة صغيرة ثم ينهار في الإنتاج بعد تغيير بسيط، لأن الأمر يتوقف على مدير الذاكرة وحالته. لذلك لا تعتبر أن «لم ينهَر عندي» دليل صحة. الأدوات التي تكشف هذه الأخطاء هي مصححات الذاكرة، مثل خيار الترجمة <code>-fsanitize=address</code> في gcc وclang، وهي تُبلغ عن التحرير المزدوج والوصول لذاكرة محرَّرة.' },
      { t: 'h3', h: 'تمرير الكائن بالقيمة يضاعف المشكلة' },
      { t: 'p', h: 'تذكر من الدرس السابق أن التمرير بالقيمة ينسخ. إذا كان الكائن يملك مؤشرًا فالنسخة هنا سطحية، وهي مؤقتة تُهدم عند نهاية الدالة. فيُحرَّر الأصل <em>وهو ما زال حيًا</em> في المستدعي. أي: دالة بريئة المظهر مثل <code>void print(IntArray a)</code> قد تدمّر بيانات المستدعي بمجرد استدعائها. وحتى بدون destructor، فإن أي تعديل داخل الدالة يظهر في الأصل، وهو ما نراه في مثال الصور أدناه.' },
      { t: 'h3', h: 'ما الذي يجعل الأمر مقبولًا؟' },
      { t: 'ul', items: [
        '<strong>مؤشر لا يملك:</strong> يشير إلى نص حرفي (<code>const char*</code>) أو إلى كائن يملكه غيره ويضمن بقاءه. لا أحد يحرره من خلالنا، فالتشارك آمن.',
        '<strong>تشارك مقصود بإدارة صحيحة:</strong> <code>std::shared_ptr</code> يعدّ المالكين ويحرر الكتلة عند زوال آخر واحد. النسخ السطحي هنا هو المطلوب وهو آمن.',
        '<strong>مؤشر مؤقت لقراءة فقط:</strong> أن يحفظ الكائن عنوانًا ليقرأ منه ما دام يعرف أن صاحبه سيعيش أطول منه. وهذا يتطلب انضباطًا في العمر وليس شيئًا يمكن تجاهله.'
      ]},
      { t: 'callout', k: 'warn', title: 'ليست كل المؤشرات مالكة', h: 'التحدي في التصميم أن النوع <code>int*</code> لا يقول أيهما هو. لذلك تفضّل أنواع تفصح عن النية: <code>unique_ptr</code> للملكية الفريدة، و<code>shared_ptr</code> للمشتركة، و<code>vector</code> للمصفوفات الديناميكية، ولا تحتفظ بمؤشر خام إلا إذا كنت تعرف لماذا.' },
      { t: 'h3', h: 'كيف نثبت التشارك في برنامج آمن؟' },
      { t: 'p', h: 'لا نحتاج أن ننهار لنثبت أن النسخة سطحية. تكفي ثلاث إثباتات آمنة: (1) <strong>مقارنة المؤشرين</strong> وطباعة النتيجة (<code>a.data_ == b.data_</code>)، (2) <strong>تعديل عبر كائن وقراءة عبر الآخر</strong>، (3) <strong>تحرير واحد فقط</strong> ثم السؤال عن حالة الثاني دون لمس ذاكرته. هذه هي الأساليب التي استعملناها في أمثلة هذا الدرس، وكلها خالية من السلوك غير المعرَّف.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm3c-shallow', title: 'ما الذي ينسخه النسخ السطحي بالضبط؟', cap: 'الكائنان يحملان العنوان نفسه إلى كتلة واحدة في الـ heap، فيتحول هدمهما إلى تحرير مزدوج.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'مؤشر مشترك: كتلة واحدة وكائنان', code: String.raw`#include <iostream>
using namespace std;

class IntArray {
    int* data_;
    int size_;
public:
    IntArray(int n) : data_(new int[n]), size_(n) {
        for (int i = 0; i < n; ++i) data_[i] = (i + 1) * 10;
    }
    // لا destructor عمدًا: نريد رؤية التشارك فقط، والذاكرة تتسرب إلى نهاية البرنامج
    const int* address() const { return data_; }
    int get(int i) const { return data_[i]; }
    void set(int i, int v) { data_[i] = v; }
};

int main() {
    cout << boolalpha;
    IntArray a(3);
    IntArray b = a;                         // النسخة المولَّدة: تنسخ المؤشر فقط
    cout << "same address: " << (a.address() == b.address()) << endl;
    cout << "b[0] before: " << b.get(0) << endl;
    a.set(0, 99);                           // نعدّل عبر a
    cout << "b[0] after:  " << b.get(0) << endl;
}`,
        output: 'same address: true\nb[0] before: 10\nb[0] after:  99',
        steps: ['الـ constructor يحجز مصفوفة من ثلاثة أعداد (10 و20 و30) في الـ heap ويحفظ عنوانها في <code>data_</code>.', '<code>IntArray b = a;</code> يستخدم النسخة المولَّدة، فينسخ <code>data_</code> بالقيمة: لـ <code>b</code> العنوان نفسه. لذلك تطبع المقارنة <code>true</code>.', 'تعديل <code>a</code> عند الفهرس 0 يغيّر الكتلة المشتركة، فيقرأ <code>b</code> القيمة الجديدة 99 دون أن يلمسه أحد.'],
        why: 'هذا هو جوهر المشكلة بأبسط صورة وبلا أي سلوك غير معرَّف: حذفنا الـ destructor عمدًا، فلا تحرير مزدوج، لكن التشارك واضح. وتسريب الذاكرة هنا مقصود في برنامج قصير وإلا لوجب الإصلاح.',
        notes: ['لم نجعل <code>address()</code> تعيد مؤشرًا قابلًا للتعديل: لا نحتاج إلا للمقارنة.', 'في برنامج حقيقي لا تحذف الـ destructor أبدًا. فعلنا هذا فقط لنجنب العرض سلوكًا غير معرَّف.'] },
      { t: 'code', level: 'BASIC', title: 'مصفوفة داخل الكائن مقابل مؤشر إليها', code: String.raw`#include <iostream>
using namespace std;

struct WithArray   { int vals[3]; };        // المصفوفة جزء من الكائن
struct WithPointer { int* vals; };          // المصفوفة في مكان آخر

int main() {
    cout << boolalpha;
    WithArray a1 = {{1, 2, 3}};
    WithArray a2 = a1;
    a1.vals[0] = 100;
    cout << "array member:   a2[0]=" << a2.vals[0] << ", same storage=" << (&a1.vals[0] == &a2.vals[0]) << endl;

    WithPointer p1{new int[3]{1, 2, 3}};
    WithPointer p2 = p1;
    p1.vals[0] = 100;
    cout << "pointer member: p2[0]=" << p2.vals[0] << ", same storage=" << (p1.vals == p2.vals) << endl;
    delete[] p1.vals;                       // تحرير واحد فقط، ولا نلمس p2 بعده
}`,
        output: 'array member:   a2[0]=1, same storage=false\npointer member: p2[0]=100, same storage=true',
        steps: ['عضو المصفوفة <code>int vals[3]</code> يقع داخل الكائن نفسه، فنسخ الكائن ينسخ العناصر الثلاثة. تعديل <code>a1</code> لا يؤثر في <code>a2</code>.', 'عضو المؤشر لا يحمل غير عنوان. نسخه يعطي عنوانًا مطابقًا، فتعديل <code>p1.vals[0]</code> يظهر في <code>p2</code>.', 'حررنا الكتلة مرة واحدة فقط (<code>p1.vals</code>) ولم نستعمل <code>p2.vals</code> بعدها، فالبرنامج سليم.'],
        why: 'نفس الكلمة «نسخ» تعطي نتيجتين مختلفتين بحسب نوع العضو. ولهذا لا يكفي أن تسأل «هل فيه نسخة مولَّدة؟»، بل «ما أنواع أعضائه؟».',
        notes: ['قارنا <code>&amp;vals[0]</code> لا <code>vals</code> نفسه لأن مقارنة مصفوفتين مباشرة تعطي تحذير المترجم.', 'الصيغة <code>new int[3]{1, 2, 3}</code> ميزة C++11 لتهيئة المصفوفة الديناميكية.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'مؤشر لا يملك: النسخ السطحي مقبول', code: String.raw`#include <iostream>
using namespace std;

class Label {
    const char* text_;                      // يشير إلى نص حرفي، لا يملكه
public:
    Label(const char* t) : text_(t) {}
    const char* text() const { return text_; }
};

int main() {
    cout << boolalpha;
    Label a("OK");
    Label b = a;
    cout << a.text() << " " << b.text() << " same=" << (a.text() == b.text()) << endl;
}`,
        output: 'OK OK same=true',
        steps: ['<code>Label</code> يحفظ مؤشرًا إلى النص الحرفي <code>"OK"</code>، وهو مخزَّن في ذاكرة ثابتة طوال عمر البرنامج.', 'لا يوجد <code>new</code> ولا destructor، فلا أحد يحرر شيئًا.', 'النسخة تشير إلى النص نفسه، والمقارنة تعطي <code>true</code>، ولا ضرر في هذا التشارك.'],
        why: 'ما يجعل النسخ السطحي خطرًا هو <em>الملكية</em> وليس وجود المؤشر. هنا لا ملكية، فالتشارك آمن ومن الأفضل ألا نكلف أنفسنا نسخ نص لا يتغير.',
        notes: ['لو أخذ الـ class <code>const char*</code> من متغير محلي ينتهي عمره قبل الـ class لصار المؤشر معلقًا. الأمان هنا لأن النص حرفي.', 'الأفضل في الكود الحديث أن تحتفظ بـ <code>std::string</code> أو <code>std::string_view</code> بحسب الحاجة.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'تشارك مقصود وآمن بـ <code>shared_ptr</code>', code: String.raw`#include <iostream>
#include <memory>
using namespace std;

class Hits {
    shared_ptr<int> n_;                     // تشارك مقصود، وآخر مالك يحرر
public:
    Hits() : n_(make_shared<int>(0)) {}
    void hit() { ++*n_; }
    int total() const { return *n_; }
    long owners() const { return n_.use_count(); }
};

int main() {
    Hits a;
    Hits b = a;
    a.hit();
    b.hit();
    b.hit();
    cout << "a=" << a.total() << " b=" << b.total() << " owners=" << a.owners() << endl;
}`,
        output: 'a=3 b=3 owners=2',
        steps: ['العضو <code>shared_ptr&lt;int&gt;</code> يملك العدّاد. النسخة المولَّدة تنسخه، فتزيد عدّاد المالكين إلى 2 ولا تحجز عدادًا جديدًا.', 'ثلاث ضربات (واحدة عبر <code>a</code> واثنتان عبر <code>b</code>) تتراكم في العدّاد المشترك، فيقرأ الاثنان 3.', 'عند نهاية البرنامج يحرر آخر مالك الذاكرة مرة واحدة فقط: لا تحرير مزدوج.'],
        why: 'نفس سلوك المؤشر الخام المشترك لكن مع إدارة صحيحة للملكية. إذا كان التشارك هو المطلوب فهذا هو الشكل الآمن له.',
        notes: ['<code>use_count()</code> يعيد <code>long</code> ولذلك أخذناه كذلك.', 'تشارك الحالة بين النسخ قرار تصميم يجب توثيقه، فقد يفاجئ مستخدم الـ class.'] },
      { t: 'code', level: 'ADVANCED', title: 'نسخة سطحية بجانب نسخة عميقة يدوية', code: String.raw`#include <iostream>
using namespace std;

class IntArray {
    int* data_;
    int size_;
public:
    IntArray(int n) : data_(new int[n]), size_(n) {
        for (int i = 0; i < n; ++i) data_[i] = i;
    }
    IntArray clone() const {                // نسخة عميقة يدوية (الدرس القادم يجعلها الـ copy constructor)
        IntArray c(size_);
        for (int i = 0; i < size_; ++i) c.data_[i] = data_[i];
        return c;
    }
    const int* address() const { return data_; }
    int get(int i) const { return data_[i]; }
    void set(int i, int v) { data_[i] = v; }
};

int main() {
    cout << boolalpha;
    IntArray a(3);
    IntArray shallow = a;
    IntArray deep = a.clone();
    a.set(1, 77);
    cout << "shallow[1]=" << shallow.get(1) << " shared=" << (a.address() == shallow.address()) << endl;
    cout << "deep[1]   =" << deep.get(1) << " shared=" << (a.address() == deep.address()) << endl;
}`,
        output: 'shallow[1]=77 shared=true\ndeep[1]   =1 shared=false',
        steps: ['<code>shallow</code> نسخة مولَّدة: يشاركه <code>a</code> الكتلة، فيرى القيمة 77 بعد تعديل <code>a</code>.', '<code>clone()</code> يحجز كتلة جديدة بالحجم نفسه وينسخ العناصر واحدًا واحدًا، فيصير لـ <code>deep</code> كتلته الخاصة.', 'تعديل <code>a</code> لا يصل إلى <code>deep</code>: بقي عنصره 1، والمقارنة تثبت اختلاف العنوان.'],
        why: 'المقارنة الجنبية تضع الفرق أمامك: نفس البيانات الأولية ونفس التعديل، ونتيجتان مختلفتان. الفرق بين الشكلين هو بالضبط ما سنحوّله إلى copy constructor عميق في الدرس التالي.',
        notes: ['<code>return c;</code> داخل <code>clone()</code> يعيد كائنًا بالقيمة، ما يستدعي نسخة سطحية أو حذفًا (NRVO) في مترجمك. نتيجة المثال لا تتأثر بكلا الاحتمالين لأن أحدًا لا يحرر الكتلة، لكن هذا بالتحديد ما يدل على أن <code>clone()</code> بهذا الشكل ليس كاملًا: الحل الصحيح في الدرس 9.', 'ما زالت الذاكرة تتسرب هنا عمدًا لتفادي التحرير المزدوج.'] },
      { t: 'code', level: 'ADVANCED', title: 'مؤشر معلَّق: ما يظنه الكائن الثاني', code: String.raw`#include <iostream>
using namespace std;

class Buffer {
    int* data_;
public:
    Buffer(int n) : data_(new int[n]{}) {}
    void release() { delete[] data_; data_ = nullptr; }
    bool owns() const { return data_ != nullptr; }
};

int main() {
    cout << boolalpha;
    Buffer a(4);
    Buffer b = a;                           // نسخة سطحية
    cout << "before: a.owns=" << a.owns() << " b.owns=" << b.owns() << endl;
    a.release();                            // a يحرر الكتلة ويصفّر مؤشره
    cout << "after:  a.owns=" << a.owns() << " b.owns=" << b.owns() << endl;
    // b يظن أنه يملك كتلة لم تعد موجودة. لا نستعمله ولا نحرره بعد هذه النقطة
}`,
        output: 'before: a.owns=true b.owns=true\nafter:  a.owns=false b.owns=true',
        steps: ['بعد النسخة السطحية يحمل كلاهما العنوان نفسه، فيقول كلاهما <code>owns = true</code>.', '<code>a.release()</code> يحرر الكتلة ثم يصفّر مؤشر <code>a</code> فقط. لا يعرف <code>b</code> شيئًا عن هذا.', '<code>b.owns()</code> يظل <code>true</code> رغم أن مؤشره يشير إلى ذاكرة محرَّرة: هذا هو المؤشر المعلَّق. أي قراءة أو كتابة أو <code>delete</code> عبره بعد ذلك سلوك غير معرَّف، ولذلك نتوقف قبلها.'],
        why: 'هذا ما يجعل المشكلة خادعة: ما يظنه <code>b</code> عن نفسه لم يعد صحيحًا ولا طريقة له ليعرف. تصفير مؤشر <code>a</code> يحمي <code>a</code> فقط. الكائن الذي نسخناه منه لا يتأثر بما نفعله بالأصل.',
        notes: ['السطر الأخير لا يستعمل <code>b</code> حتى لا نتجاوز إلى سلوك غير معرَّف. هذا حد ما يمكن عرضه بأمان.', 'نفس السيناريو يحدث تلقائيًا عند الهدم: الـ destructor هو من يفعل ما فعله <code>release()</code> هنا.'] },
      { t: 'code', level: 'ADVANCED', title: 'السيناريو الكامل: تحرير مزدوج (قائمة للقراءة فقط)', code: String.raw`// قائمة للشرح فقط: لا تُشغَّل، فسلوكها غير معرَّف.
#include <iostream>
using namespace std;

class IntArray {
    int* data_;
    int size_;
public:
    IntArray(int n) : data_(new int[n]), size_(n) {}
    ~IntArray() { delete[] data_; }         // يحرر الكتلة التي يملكها
    // لا copy constructor مكتوب: يولّده المترجم سطحيًا
};

int main() {
    IntArray a(3);
    IntArray b = a;     // b.data_ == a.data_
}   // ← يُهدم b فيحرر الكتلة، ثم يُهدم a فيحررها مرة ثانية: double free`,
        steps: ['الـ destructor صحيح ظاهريًا: يحرر ما حجزه الـ constructor.', 'النسخة المولَّدة تنسخ المؤشر، فتشير <code>a</code> و<code>b</code> إلى كتلة واحدة.', 'عند نهاية <code>main</code> يُنفَّذ destructor كل كائن (<code>b</code> أولًا ثم <code>a</code>) فتُحرَّر الكتلة مرتين. هذه حالة <span class="en">double free</span> في سلوك غير معرَّف.'],
        why: 'لا ناتج لهذه القائمة عمدًا: السلوك غير معرَّف، فقد ينهار البرنامج برسالة من مدير الذاكرة، وقد يتلف الـ heap بصمت. بل قد يختلف بين مترجم وآخر، وهذا بحد ذاته خطر.',
        notes: ['شغّله على جهازك مع <code>-fsanitize=address</code> للاطلاع على تقرير المصحح عن التحرير المزدوج.', 'كل سطر في الـ class سليم منفردًا. الخطأ هو في <em>الجمع</em> بين destructor يحرر ونسخة مولَّدة سطحية.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'صورة تُمرَّر بالقيمة فتتغير في الأصل', code: String.raw`#include <iostream>
using namespace std;

class Image {
    int* px_;
    int n_;
public:
    Image(int n, int v) : px_(new int[n]), n_(n) {
        for (int i = 0; i < n; ++i) px_[i] = v;
    }
    void brighten(int by) { for (int i = 0; i < n_; ++i) px_[i] += by; }
    int sum() const { int s = 0; for (int i = 0; i < n_; ++i) s += px_[i]; return s; }
};

// المبرمج يتوقع أن img نسخة خاصة بالدالة
int previewSum(Image img) {
    img.brighten(50);
    return img.sum();
}

int main() {
    Image photo(4, 10);
    cout << "photo before: " << photo.sum() << endl;
    cout << "preview:      " << previewSum(photo) << endl;
    cout << "photo after:  " << photo.sum() << endl;
}`,
        output: 'photo before: 40\npreview:      240\nphoto after:  240',
        steps: ['الصورة أربع بكسلات قيمة كل منها 10، فمجموعها 40.', '<code>previewSum</code> تستقبل <code>Image</code> بالقيمة وتتوقع نسخة خاصة. لكنها سطحية، فيعدّل <code>brighten(50)</code> البكسلات المشتركة: 4 × 60 = 240.', 'بعد الاستدعاء تحمل <code>photo</code> الأصلية القيمة 240: دالة «معاينة» غيّرت الصورة الأصلية.'],
        why: 'هذا العطل بالذات يضيع ساعات في مشاريع حقيقية: لا انهيار ولا رسالة، فقط بيانات تتغير من حيث لا يتوقع أحد. والنقل بالقيمة كان من المفترض أن يحمينا.',
        notes: ['لو أضفنا destructor يحرر <code>px_</code> لتحول هذا إلى مؤشر معلَّق وتحرير مزدوج فوريين عند عودة الدالة. لذلك حذفناه من العرض.', 'الإصلاح الجذري: نسخة عميقة (الدرس 9)، أو تمرير <code>const Image&amp;</code> لدالة قراءة فقط.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'لقطة احتياطية معطوبة لمحرر نصوص', code: String.raw`#include <iostream>
#include <cstring>
using namespace std;

class Note {
    char* text_;
public:
    Note(const char* t) : text_(new char[strlen(t) + 8]) { strcpy(text_, t); }   // مساحة لبضعة أحرف
    void append(char c) { size_t n = strlen(text_); text_[n] = c; text_[n + 1] = '\0'; }
    const char* text() const { return text_; }
};

int main() {
    Note current("draft");
    Note backup = current;                  // نظن أنها لقطة احتياطية
    current.append('!');
    cout << "current: " << current.text() << endl;
    cout << "backup:  " << backup.text() << endl;
}`,
        output: 'current: draft!\nbackup:  draft!',
        steps: ['الملاحظة تحجز نصًا في الـ heap وتحفظ مؤشره في <code>text_</code>. أعطيناها مساحة زائدة ليكون <code>append</code> آمنًا.', '<code>backup = current</code> نسخة سطحية: النصان يشيران إلى الكتلة نفسها.', 'بعد إضافة <code>!</code> إلى <code>current</code> يظهر الحرف في <code>backup</code>: اللقطة الاحتياطية لم تحفظ شيئًا.'],
        why: 'قارن هذا بمثال <code>Settings</code> في الدرس السابق: هناك كانت الأعضاء <code>string</code> و<code>vector</code> فنجحت اللقطة. هنا تغيّر عضو واحد إلى <code>char*</code> فانكسرت. لذلك قرار «ما نوع العضو؟» هو أساس سلامة النسخ.',
        notes: ['في كود جديد استعمل <code>std::string</code> ولا تكتب هذه الإدارة بيدك: لا تحتاج حينها نسخة مكتوبة أصلًا.', 'الدالة <code>append</code> تفترض وجود مساحة. مثال تعليمي فقط، وليست نمطًا يُحتذى.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'شكلان للنسخ', head: ['', 'Shallow Copy', 'Deep Copy'], rows: [
        ['ماذا يُنسخ؟', 'قيمة المؤشر (العنوان)', 'البيانات التي يشير إليها'],
        ['عدد الكتل في الـ heap', 'واحدة', 'واحدة لكل كائن'],
        ['تعديل النسخة يؤثر في الأصل؟', 'نعم', 'لا'],
        ['الـ destructor مع المؤشر المالك', '✗ تحرير مزدوج', 'آمن'],
        ['من يولّده؟', 'المترجم تلقائيًا', 'أنت تكتبه (الدرس 9)'],
        ['متى يناسب؟', 'مؤشر لا يملك، أو <code>shared_ptr</code>', 'مؤشر يملك الذاكرة']
      ]},
      { t: 'table', cap: 'هل النسخة المولَّدة كافية لهذا العضو؟', head: ['العضو', 'الحكم', 'السبب'], rows: [
        ['<code>int</code>, <code>double</code>, <code>bool</code>', '✓ كافية', 'قيم تُنسخ بالبايت'],
        ['<code>int a[10]</code>', '✓ كافية', 'مصفوفة داخل الكائن، تنسخ كلها'],
        ['<code>std::string</code>, <code>std::vector</code>', '✓ كافية', 'تعرف كيف تنسخ نفسها'],
        ['<code>const char*</code> إلى نص حرفي', '✓ كافية', 'مؤشر لا يملك'],
        ['<code>std::shared_ptr&lt;T&gt;</code>', '✓ إن أردت التشارك', 'تُحرَّر الكتلة مرة واحدة'],
        ['<code>int*</code> من <code>new</code> يملكه الكائن', '✗ غير كافية', 'تنسخ العنوان: تحرير مزدوج'],
        ['<code>FILE*</code> أو مقبض مورد', '✗ غير كافية', 'تغلق الملف مرتين']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'cpu', t: 'مصفوفة ديناميكية', h: 'class يحجز <code>new int[n]</code> ويحرر في destructor: بلا نسخة مكتوبة تنهار النسخة عند الهدم.' },
        { ic: 'file', t: 'مستند ونسخة احتياطية', h: 'نص يُحفظ في <code>char*</code>: النسخة الاحتياطية تتغير مع الأصل ويفقد المستخدم لقطته.' },
        { ic: 'school', t: 'سجل طلاب', h: 'مؤشر إلى سجل الدرجات يتشاركه كائنان فيُعدّل طالب علامات زميله دون قصد.' },
        { ic: 'shield', t: 'موارد النظام', h: 'مقبض ملف أو اتصال يُغلق مرتين عند نسخ الكائن، أو يغلقه كائن بينما الآخر ما زال يستعمله.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class IntArray {
    int* data_;
public:
    IntArray(int n) : data_(new int[n]) {}
    ~IntArray() { delete[] data_; }
};

void show(IntArray a) {}        // ✗ نسخة سطحية تُهدم عند نهاية الدالة

int main() {
    IntArray x(3);
    show(x);                    // ← x.data_ حُرِّر! استعمال x لاحقًا غير معرَّف
}`, why: 'تمرير الكائن بالقيمة ينشئ نسخة سطحية، وعند نهاية الدالة يحرر destructor النسخة الكتلة المشتركة، فيصبح <code>x</code> الأصلي معلَّقًا ثم يحررها ثانية عند نهاية <code>main</code>.', right: String.raw`void show(const IntArray& a) {}   // ✓ لا نسخ

int main() {
    IntArray x(3);
    show(x);
}   // الإصلاح الدائم: copy constructor عميق (الدرس 9)`, avoid: 'تمرير بـ <code>const T&amp;</code> يخفي المشكلة لكنه لا يحلها: بمجرد نسخ الكائن في أي مكان تعود.' },
      { t: 'fix', wrong: String.raw`class Image {
    int* px_;
public:
    Image(int n) : px_(new int[n]) {}
    ~Image() { delete[] px_; }
};

Image a(4);
Image b = a;        // ✗ نسخة سطحية: b.px_ == a.px_`, why: 'الـ class يملك الكتلة ويحررها لكنه لا يعرّف كيف تُنسخ، فيولّد المترجم نسخة تنسخ العنوان فقط.', right: String.raw`class Image {
    int* px_;
    int n_;
public:
    Image(int n) : px_(new int[n]), n_(n) {}
    Image(const Image& o) : px_(new int[o.n_]), n_(o.n_) {   // ✓ كتلة جديدة
        for (int i = 0; i < n_; ++i) px_[i] = o.px_[i];
    }
    ~Image() { delete[] px_; }
};`, avoid: 'كل class يملك مؤشرًا ويحرره بـ destructor يحتاج copy constructor يكتبه بنفسه، وإلا فاحظر النسخ.' },
      { t: 'fix', wrong: String.raw`Buffer a(10);
Buffer b = a;
a.release();            // يصفّر مؤشر a فقط
b.release();            // ✗ b ما زال يحمل العنوان القديم: delete[] على ذاكرة محرَّرة`, why: 'تصفير المؤشر بعد التحرير يحمي صاحبه فقط. النسخة السطحية تحمل عنوانها الخاص ولا ترى التصفير.', right: String.raw`// ✓ تجنّب المشاركة من الأصل: نسخ عميق، أو حظر النسخ
class Buffer {
public:
    Buffer(int n);
    Buffer(const Buffer&) = delete;
    Buffer& operator=(const Buffer&) = delete;
};`, avoid: 'لا تصحح مشكلة المشاركة بتصفير المؤشرات. أصلح السبب: الكتلتان المطلوبتان.' },
      { t: 'fix', wrong: String.raw`class Note {
    char* text_;
public:
    Note(const char* t) { text_ = new char[strlen(t) + 1]; strcpy(text_, t); }
    ~Note() { delete[] text_; }
};

Note backup = current;      // ✗ لقطة احتياطية تشير إلى نص الأصل نفسه`, why: 'يظن المبرمج أن <code>backup</code> صورة مستقلة، لكنها تشير إلى نص <code>current</code> نفسه، فتتغير معه وتتحرر معه.', right: String.raw`#include <string>

class Note {
    std::string text_;                  // ✓ يعرف كيف ينسخ ويحرر نفسه
public:
    Note(const std::string& t) : text_(t) {}
};

Note backup = current;                  // نسخة مستقلة بلا أي كود إضافي`, avoid: 'استبدل <code>char*</code> بـ <code>std::string</code> و<code>new[]</code> بـ <code>std::vector</code> ما أمكن، فتختفي المشكلة من أصلها.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'اسأل عن كل مؤشر خام في الـ class: هل أملك ما يشير إليه؟ إن كان نعم فالنسخة المولَّدة ممنوعة عليك ما لم تكتب ما يناسبها.',
        'اعتبر وجود <code>new</code> في constructor وdestructor يحرر وغياب copy constructor مكتوب ثغرة تصميم حتى يثبت العكس.',
        'فضّل <code>std::string</code> و<code>std::vector</code> و<code>unique_ptr</code> على المؤشرات الخام المالكة: تحصل على نسخ سليم بلا كود.',
        'إذا أردت تشاركًا فاستعمل <code>shared_ptr</code> وانقل نيتك إلى النوع بدل الاعتماد على التعليقات.',
        'لإثبات أن نسختك سطحية قارن العناوين، أو عدّل عبر كائن واقرأ عبر الآخر؛ لا تنتظر الانهيار.',
        'شغّل اختباراتك بمصحح الذاكرة (<code>-fsanitize=address</code>) لكشف التحرير المزدوج والوصول لذاكرة محرَّرة.',
        'لا تعتبر «لم ينهَر البرنامج» دليل صحة: السلوك غير المعرَّف قد يعمل بالصدفة.',
        'لا تعالج المشاركة بتصفير المؤشرات بعد التحرير: يحمي كائنًا واحدًا فقط ويترك النسخ تحمل العنوان القديم.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'النسخ السطحي ينسخ قيمة المؤشر لا ما يشير إليه، فيتشارك الأصل والنسخة كتلة واحدة في الـ heap.',
        'هو سلوك الـ copy constructor الذي يولّده المترجم، وهو صحيح لغويًا فلا يحذرك منه.',
        'مظاهر المشكلة: تعديل غير مقصود يظهر في الكائن الآخر، ومؤشر معلَّق بعد تحرير أحدهما، وتحرير مزدوج عند هدم الاثنين.',
        'العضو المصفوفة <code>int a[3]</code> ينسخ بالكامل، أما العضو المؤشر فيُنسخ عنوانه فقط.',
        'مع destructor يحرر يتحول التشارك إلى <span class="en">double free</span>، وهو سلوك غير معرَّف قد يعمل أحيانًا ويفشل في أخرى.',
        'النسخ السطحي مقبول حين لا يملك المؤشر ما يشير إليه، أو حين يكون التشارك مقصودًا بـ <code>shared_ptr</code>.',
        'العلاج هو نسخ عميق مكتوب (الدرس القادم)، أو حظر النسخ، أو استعمال أنواع تدير نفسها.'
      ]}
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'عرفنا الداء وأعراضه: مؤشر مشترك، وتعديل خفي، وتحرير مزدوج. فما العلاج؟ أن نكتب copy constructor بأنفسنا يحجز لكل نسخة <strong>كتلتها الخاصة</strong> وينسخ العناصر واحدًا واحدًا، ثم نضيف إليه عامل الإسناد المناسب. في الدرس القادم نبني <span class="en">Deep Copy</span> خطوة خطوة على <code>IntArray</code> نفسها، ونختبر أنها صارت آمنة، ثم نربطها بالـ destructor في الدرس العاشر لنكتمل «الثلاثي» الذي يضمن دورة حياة سليمة.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>class Num</code> يحجز <code>new int(v)</code> في مؤشر <code>p_</code>، مع <code>get()</code> و<code>set(int)</code> (بلا destructor عمدًا). أنشئ <code>a(5)</code> ثم <code>b = a</code>، واجعل <code>b.set(9)</code>، واطبع <code>a.get()</code> و<code>b.get()</code>. ماذا تتوقع ولماذا؟',
      hint: 'النسخة المولَّدة تنسخ <code>p_</code> فقط، فالكائنان يريان الخلية نفسها.',
      solution: { h: 'يطبع البرنامج 9 9: <code>a</code> و<code>b</code> يشيران إلى <code>int</code> واحدة في الـ heap، فتعديل أحدهما يظهر في الآخر.', code: String.raw`#include <iostream>
using namespace std;

class Num {
    int* p_;
public:
    Num(int v) : p_(new int(v)) {}
    int get() const { return *p_; }
    void set(int v) { *p_ = v; }
};

int main() {
    Num a(5);
    Num b = a;
    b.set(9);
    cout << a.get() << " " << b.get() << endl;   // 9 9
}` } },
    { type: 'practical', level: 'متوسط', q: 'أضف إلى <code>Num</code> الدالة <code>bool sharesWith(const Num&amp; o) const</code> التي تعيد هل يشير الكائنان إلى الذاكرة نفسها. اختبرها مع نسخة (<code>b = a</code>) ومع كائن مستقل (<code>c(5)</code>) وأثبت بالطباعة أن النتيجتين مختلفتان.',
      hint: 'قارن المؤشرين <code>p_ == o.p_</code>. وفعّل <code>boolalpha</code> لطباعة <code>true</code>/<code>false</code>.',
      solution: { h: 'المقارنة تعيد <code>true</code> للنسخة السطحية و<code>false</code> للكائن المستقل رغم تساوي القيمتين (5). التساوي في القيمة لا يعني تساويًا في الذاكرة.', code: String.raw`#include <iostream>
using namespace std;

class Num {
    int* p_;
public:
    Num(int v) : p_(new int(v)) {}
    int get() const { return *p_; }
    void set(int v) { *p_ = v; }
    bool sharesWith(const Num& o) const { return p_ == o.p_; }
};

int main() {
    cout << boolalpha;
    Num a(5);
    Num b = a;
    Num c(5);
    cout << a.sharesWith(b) << " " << a.sharesWith(c) << endl;   // true false
}` } },
    { type: 'analysis', level: 'متقدم', q: 'ما الخطأ في هذا البرنامج، ولماذا لا يظهر عند الترجمة؟ وما العلاجات الثلاثة الممكنة (دون كتابة الكود الكامل)؟',
      code: String.raw`class IntArray {
    int* data_;
    int size_;
public:
    IntArray(int n) : data_(new int[n]), size_(n) {}
    ~IntArray() { delete[] data_; }
};

int main() {
    IntArray a(3);
    {
        IntArray b = a;
    }
    // نستعمل a هنا
}`,
      hint: 'ما الذي يحدث عند نهاية القوس الداخلي؟ ومن يملك الكتلة عندها؟',
      solution: { h: 'النسخة المولَّدة سطحية، فعند نهاية القوس الداخلي يُهدم <code>b</code> فيحرر الكتلة التي ما زالت <code>a</code> تحملها: يصبح <code>a.data_</code> معلَّقًا، واستعمال <code>a</code> بعدها سلوك غير معرَّف، ثم يحررها destructor <code>a</code> مرة ثانية عند نهاية <code>main</code> (تحرير مزدوج). لا يظهر خطأ الترجمة لأن النسخ السطحي مشروع لغويًا ولا يعرف المترجم أن المؤشر مالك. العلاجات: (1) copy constructor عميق يحجز كتلة لكل نسخة، (2) حظر النسخ بـ <code>= delete</code> إن لم نكن نحتاجها، (3) استبدال المؤشر الخام بـ <code>std::vector&lt;int&gt;</code> أو <code>std::unique_ptr&lt;int[]&gt;</code> ليتولى النوع الأمر.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ماذا ينسخ الـ copy constructor الذي يولّده المترجم حين يكون العضو مؤشرًا <code>int*</code>؟', options: ['المصفوفة التي يشير إليها المؤشر', 'قيمة المؤشر (العنوان) فقط', 'لا شيء: يترك العضو بلا قيمة', 'العنوان وكتلة جديدة بحجمها'], answer: 1,
      explain: 'المؤشر قيمة عادية تُنسخ بالبايت. النسخة تشير إلى الكتلة نفسها التي يشير إليها الأصل، وهذا هو معنى «سطحي».',
      wrong: { 0: 'هذا نسخ عميق ولا يفعله المترجم تلقائيًا.', 2: 'كل عضو يُنسخ، بما فيه المؤشر.', 3: 'المترجم لا يحجز ذاكرة جديدة في النسخة المولَّدة.' } },
    { type: 'mcq', q: 'أي من الأعضاء التالية يُنسخ نسخة مستقلة صحيحة بالنسخة المولَّدة؟', options: ['<code>int* data</code> من <code>new int[3]</code>', '<code>int data[3]</code>', '<code>FILE* f</code> يملكه الكائن', '<code>char* name</code> من <code>new char[10]</code>'], answer: 1,
      explain: 'المصفوفة العادية جزء من الكائن نفسه فتُنسخ عناصرها كلها. أما الثلاثة الأخرى فمؤشرات تنسخ عناوينها فقط.',
      wrong: { 0: 'مؤشر: يُنسخ العنوان لا الكتلة.', 2: 'مقبض مورد: يُنسخ العنوان، فيُغلق مرتين.', 3: 'مؤشر: التشارك والتحرير المزدوج.' } },
    { type: 'tf', q: 'النسخ السطحي لمؤشر <code>const char*</code> يشير إلى نص حرفي (<code>"OK"</code>) لا يسبب تحريرًا مزدوجًا.', answer: true, explain: 'الكائن لا يملك النص ولا يحرره، فلا أحد ينفذ <code>delete</code>. التشارك آمن.' },
    { type: 'tf', q: 'إذا لم ينهَر البرنامج عند تشغيله فهذا يثبت أنه لا يحتوي تحريرًا مزدوجًا.', answer: false, explain: 'التحرير المزدوج سلوك غير معرَّف: قد يمر دون أثر ظاهر ثم ينهار في بيئة أخرى. لا يُستدل بالسلامة من عدم الانهيار.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct Box { int* p; Box(int v) : p(new int(v)) {} };
int main() {
    Box a(1);
    Box b = a;
    *b.p = 7;
    Box c(1);
    cout << *a.p << " " << (a.p == b.p) << " " << (a.p == c.p) << endl;
}`, options: ['7 1 0', '1 1 0', '7 0 0', '1 0 1'], answer: 0,
      explain: '<code>b</code> نسخة سطحية من <code>a</code> فمؤشراهما متساويان (1). التعديل عبر <code>b</code> يغير ما يراه <code>a</code> فيصير 7. أما <code>c</code> فله كتلته الخاصة، فالمقارنة 0.',
      wrong: { 1: 'التعديل عبر <code>b</code> يظهر في <code>a</code> لأن الكتلة مشتركة، فلا تبقى القيمة 1.', 2: 'مؤشرا <code>a</code> و<code>b</code> متساويان، فالمقارنة الثانية 1 لا 0.', 3: 'القيمة تصبح 7 لا 1، و<code>c</code> كتلة مستقلة فمقارنته مع <code>a</code> تعطي 0.' } },
    { type: 'error', q: 'ما المشكلة في هذا الكود عند تشغيل <code>main</code>؟', code: String.raw`class Res {
    int* p_;
public:
    Res() : p_(new int[8]) {}
    ~Res() { delete[] p_; }
};

int main() {
    Res a;
    Res b = a;
}`, options: ['خطأ ترجمة: لا يوجد copy constructor', 'تحرير مزدوج: الكتلة نفسها تُحرَّر مرتين عند الهدم', 'تسرب ذاكرة: لا أحد يحرر الكتلة', 'لا مشكلة: الـ destructor يحمي من ذلك'], answer: 1,
      explain: 'النسخة المولَّدة سطحية فيحمل <code>a</code> و<code>b</code> المؤشر نفسه، وكل destructor يحرره، فتُحرَّر الكتلة مرتين (سلوك غير معرَّف).',
      wrong: { 0: 'المترجم يولد copy constructor تلقائيًا، فالكود يترجم.', 2: 'الكتلة تُحرَّر، بل أكثر من اللازم.', 3: 'الـ destructor هو الذي يسبب المشكلة هنا لا الذي يحمي منها.' } },
    { type: 'complete', q: 'أكمل الـ destructor الصحيح لمصفوفة حُجزت بـ <code>new int[n]</code>:', code: String.raw`~IntArray() { delete____ data_; }`, accepted: ['[]', '[ ]'], explain: 'ما حُجز بـ <code>new[]</code> يُحرَّر بـ <code>delete[]</code>. استعمال <code>delete</code> وحدها سلوك غير معرَّف.' },
    { type: 'analysis', q: 'كم كتلة تُحجز في الـ heap بعد تنفيذ هذا الكود؟', code: String.raw`IntArray a(4);        // الـ constructor يحجز new int[4]
IntArray b = a;       // النسخة المولَّدة
IntArray c(4);        // الـ constructor نفسه`,
      options: ['كتلة واحدة', 'كتلتان', 'ثلاث كتل', 'ست كتل'], answer: 1,
      explain: '<code>a</code> يحجز كتلة. <code>b</code> نسخة سطحية فلا يحجز شيئًا ويشير لكتلة <code>a</code>. <code>c</code> يحجز كتلته. المجموع كتلتان.',
      wrong: { 0: '<code>c</code> أُنشئ بالـ constructor العادي فحجز كتلته الخاصة.', 2: 'النسخة السطحية لا تحجز كتلة للكائن <code>b</code>.', 3: 'عدد الكتل لا يتبع عدد العناصر ولا عدد الكائنات هنا.' } },
    { type: 'thinking', q: 'لماذا لا يكفي تصفير المؤشر بعد <code>delete[]</code> لحل مشكلة النسخة السطحية؟', options: ['لأن <code>delete[]</code> لا يعمل على مؤشر صفري', 'لأن التصفير يحمي الكائن الذي صُفّر مؤشره فقط، أما النسخة فلها مؤشرها الخاص الذي ما زال يحمل العنوان القديم', 'لأن تصفير المؤشر يمسح الكتلة من الذاكرة', 'لأن المترجم يتجاهل التصفير'], answer: 1,
      explain: 'كل كائن يحمل نسخة خاصة من العنوان. تصفير مؤشر أحدهما لا يغيّر مؤشر الآخر، فيبقى معلَّقًا. العلاج بنسخة عميقة تعطي كل كائن كتلته.',
      wrong: { 0: 'بل <code>delete[]</code> على مؤشر صفري آمن ولا يفعل شيئًا.', 2: 'التصفير تغيير لمتغير المؤشر لا لمحتوى الكتلة.', 3: 'التصفير يعمل، لكنه لا يحل مشكلة المشاركة.' } }
  ]
};
