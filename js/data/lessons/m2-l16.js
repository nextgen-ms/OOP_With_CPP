/* Module 02 — Lesson 16: const Member Functions */
window.LESSONS['m2-l16'] = {
  ar: 'الدوال الأعضاء الثابتة const: ما معنى «لا تغيّر الكائن»؟',
  meta: { min: 36, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'كلمة <code>const</code> التي تأتي بعد قوسي الدالة العضو تبدو تفصيلًا صغيرًا، لكنها من أهم قرارات التصميم في الـ class: هي <strong>وعد</strong> يقرؤه كل من يستعمل الصنف. حين ترى <code>double area() const;</code> تعرف دون فتح الملف أن استدعاء <code>area()</code> لن يغيّر أبعاد المستطيل، وأنه آمن على أي كائن مهما كان الاسم الذي وصلت به إليه.' },
      { t: 'p', h: 'في هذا الدرس لا نكتفي بالقاعدة السطحية «ضع const على الـ getters». سنسأل أسئلة أدق: ما الذي <em>يفعله</em> المترجم فعلًا حين يرى <code>const</code>؟ وهل الوعد يشمل ما تشير إليه المؤشرات؟ وماذا لو احتجت إلى عدّاد أو ذاكرة مؤقتة (cache) داخل دالة تقرأ فقط؟ ولماذا يحق لك كتابة دالتين بنفس الاسم تختلفان في <code>const</code> وحدها؟' },
      { t: 'callout', k: 'key', title: 'الفكرة المركزية', h: 'الدالة <code>const</code> تعد بألّا تغيّر <strong>الحالة المنطقية (logical state)</strong> للكائن. المترجم يفرض شيئًا أضيق منها: ألّا تكتب إلى أي عضو بيانات مباشر. والفجوة بين الاثنين هي سبب وجود <code>mutable</code> وسبب وجود فخ المؤشرات في هذا الدرس.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'شرح ما يفعله <code>const</code> بعد التوقيع تقنيًا: نوع <code>this</code> يصبح <code>const T*</code>، وكل عضو بيانات يُعامَل كقراءة فقط.',
        'تمييز <strong>الثبات الفيزيائي (bitwise)</strong> عن <strong>الثبات المنطقي (logical)</strong> وتوقّع الحالات التي يخدعك فيها المترجم.',
        'استخدام <code>mutable</code> بشكل مبرَّر فقط: عدّاد استدعاءات، cache، قفل (mutex).',
        'تحميل (overload) الدالة بنسختين <code>const</code> وغير <code>const</code> وكتابة إحداهما بدلالة الأخرى دون تكرار الكود.',
        'معرفة أن <code>const</code> جزء من التوقيع لكن <code>const</code> على المعاملات المنقولة بالقيمة ليست كذلك.',
        'تطبيق قائمة إرشادات const-correctness على صنف حقيقي ومراجعة صنف مكتوب خطأً.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'ماذا يفعل const بعد التوقيع؟' },
      { t: 'p', h: 'كل دالة عضو تستقبل مؤشرًا خفيًا اسمه <code>this</code>. في الدالة العادية نوعه <code>T* const</code>، وفي الدالة المعلَّمة بـ <code>const</code> نوعه <code>const T* const</code>. من هذه الحقيقة الواحدة تنتج كل القواعد الباقية:' },
      { t: 'table', head: ['داخل الدالة const', 'النتيجة', 'السبب'], rows: [
        ['<code>w = 5;</code> (عضو بيانات)', '<span class="en">✗ ERROR</span>', '<code>this-&gt;w</code> من النوع <code>const double</code>'],
        ['<code>area();</code> (دالة const أخرى)', 'مسموح', 'تحتاج <code>const T*</code> وهذا ما نملكه'],
        ['<code>scale(2);</code> (دالة غير const)', '<span class="en">✗ ERROR</span>', 'تحتاج <code>T*</code> ولا يوجد تحويل ضمني من <code>const T*</code>'],
        ['<code>return w;</code> بالقيمة', 'مسموح', 'القراءة لا تحتاج كتابة'],
        ['<code>return &amp;w;</code>', 'يعيد <code>const double*</code>', 'العنوان نفسه يحمل صفة الثبات'],
        ['تعديل متغير محلي أو معامل', 'مسموح', 'الوعد يخص <em>الكائن</em> لا المتغيرات المحلية']
      ]},
      { t: 'def', term: 'const member function', h: 'دالة عضو تُعلَّم بـ <code>const</code> بعد قوسي المعاملات (وفي التصريح <em>والتعريف</em> معًا): <code>int get() const;</code> ثم <code>int Foo::get() const { ... }</code>. نسيانها في أحدهما يجعل المترجم يعدّها دالة مختلفة ويشتكي من أنه لا يوجد تصريح مطابق.' },
      { t: 'h3', h: 'من يستدعي من؟' },
      { t: 'p', h: 'السماح لا يسير في الاتجاهين. الدالة <code>const</code> تستدعي دوال <code>const</code> فقط، أما الدالة العادية فتستدعي النوعين. لذلك فإن إهمال <code>const</code> في دالة واحدة «صغيرة» يلوّث كل ما فوقها في سلسلة الاستدعاء، وهذا بالضبط ما يسمّى بـ <em>const poisoning</em> والعلاج أن تبدأ من الأسفل.' },
      { t: 'callout', k: 'info', title: 'لا علاقة له بالأداء غالبًا', h: 'التعليم بـ <code>const</code> لا يجعل الدالة أسرع في العادة؛ المترجم لا يعتمد عليه كثيرًا في التحسين لأن <code>const</code> لا تمنع كائنًا آخر (عبر اسم آخر) من التعديل. قيمته في <strong>الصحة والتوثيق</strong>.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'الثبات الفيزيائي مقابل الثبات المنطقي' },
      { t: 'p', h: 'المترجم يفرض <strong>bitwise constness</strong>: لا تكتب إلى بايتات الكائن نفسها. أما المبرمج فيقصد عادةً <strong>logical constness</strong>: «لا يتغير ما يراه المستخدم من حالة الكائن». هذان المفهومان يختلفان في اتجاهين متعاكسين:' },
      { t: 'table', head: ['الحالة', 'المترجم', 'المنطق', 'العلاج'], rows: [
        ['دالة <code>const</code> تكتب عبر مؤشر خاص بالكائن (يشير إلى ذاكرة <code>new</code>)', 'يقبلها (المؤشر نفسه لم يتغير)', 'تخرق الوعد', 'استعمل <code>vector</code> أو <code>unique_ptr</code> مع نسختين من الوصول، أو لا تعرض الكتابة'],
        ['دالة <code>const</code> تحدّث cache أو عدّاد', 'ترفضها (تكتب لعضو)', 'لا تخرق الوعد: القيمة الظاهرة لم تتغير', '<code>mutable</code>']
      ]},
      { t: 'callout', k: 'warn', title: 'فخ المؤشرات', h: 'داخل دالة <code>const</code> العضو <code>int* data</code> يصبح <code>int* const data</code> (المؤشر ثابت) وليس <code>const int* data</code>. أي أن الـ <em>pointee</em> يبقى قابلًا للتعديل. أعضاء مثل <code>vector&lt;int&gt;</code> و<code>string</code> و<code>array</code> أسلم لأنها تنقل الثبات إلى عناصرها تلقائيًا، فاحتفظ بالمؤشرات الخام لحالات نادرة.' },
      { t: 'h3', h: 'mutable: استثناء مُقنَّن' },
      { t: 'p', h: 'الكلمة <code>mutable</code> أمام عضو بيانات تعني: «هذا العضو ليس جزءًا من الحالة المنطقية، فاسمح بتغييره حتى من داخل دالة <code>const</code> ومن كائن <code>const</code>». الاستخدامات المقبولة محدودة:' },
      { t: 'ul', items: [
        '<strong>ذاكرة مؤقتة (cache):</strong> قيمة محسوبة تُحفظ عند أول طلب (lazy evaluation) وتُبطَل إذا تغيّرت المدخلات.',
        '<strong>إحصاءات وتتبّع:</strong> عدّاد استدعاءات أو مرات الوصول، لا يراه المستخدم كجزء من البيانات.',
        '<strong>مزامنة:</strong> <code>mutable std::mutex m;</code> لأن قفل الـ mutex يعدّل حالته بينما القراءة المنطقية لا تتغير (يظهر في دروس التزامن).',
        '<strong>تحسينات داخلية:</strong> مؤشر آخر عنصر وُجد (hint) في بحث متكرر.'
      ]},
      { t: 'callout', k: 'warn', title: 'اختبار الاستخدام الصحيح', h: 'اسأل: «لو أُعطيت نسختين من الكائن، إحداهما قبل استدعاء الدالة وأخرى بعده، هل يستطيع أي كود خارجي أن يميّز بينهما؟» إن كان الجواب نعم فالعضو ليس <code>mutable</code>. استخدام <code>mutable</code> لإسكات خطأ الترجمة هو الخطأ الأشهر.' },
      { t: 'p', h: 'ملاحظة ثانية: الـ cache يجب أن يُبطَل عند كل تعديل للمدخلات (انظر <code>setRadius</code> في المثال). نسيان الإبطال يعطي نتائج قديمة بصمت، وهو من أصعب الأخطاء تتبعًا.' },
      { t: 'h3', h: 'التحميل على const: نسختان لنفس الاسم' },
      { t: 'p', h: 'الـ <code>const</code> بعد القوسين جزء من التوقيع، فيصح وجود <code>X&amp; at(int)</code> و<code>const X&amp; at(int) const</code> معًا. المترجم يعامل <code>this</code> كمعامل خفي، فالاختيار يتم بنفس قواعد overload resolution:' },
      { t: 'ul', items: [
        'كائن غير ثابت ← تُفضَّل النسخة غير الثابتة (مطابقة أفضل) وتُقبل الثابتة عند غياب الأولى.',
        'كائن ثابت (أو مرجع/مؤشر const إليه) ← النسخة الثابتة فقط.',
        'إن وُجدت نسخة واحدة غير ثابتة فلا يمكن استعمالها على كائن ثابت أبدًا.'
      ]},
      { t: 'h3', h: 'تجنب تكرار المنطق: غير الثابتة تستعير من الثابتة' },
      { t: 'p', h: 'إن كان البحث أو التحقق من الحدود معقدًا، فكتابته مرتين مصدر أخطاء. القاعدة المعروفة (Scott Meyers): اكتب المنطق في النسخة الثابتة، ثم اجعل غير الثابتة تستدعيها بعد تحويل <code>*this</code> إلى <code>const</code> وتزيل الثبات عن النتيجة:' },
      { t: 'ul', items: [
        '<code>std::as_const(*this)</code> (من <code>&lt;utility&gt;</code>، C++17) تعطي <code>const T&amp;</code> بلا <code>static_cast</code> طويل.',
        '<code>const_cast</code> على <strong>النتيجة</strong> آمن هنا لأن الكائن الأصلي غير ثابت فعلًا (وإلا لما وصلنا إلى النسخة غير الثابتة).',
        'الاتجاه المعاكس (الثابتة تستدعي غير الثابتة) مرفوض: يخرق الوعد.'
      ]},
      { t: 'h3', h: 'هل const في التوقيع تفرّق دائمًا؟' },
      { t: 'table', head: ['التصريح', 'يغيّر التوقيع؟', 'التفسير'], rows: [
        ['<code>void f() const;</code> مقابل <code>void f();</code>', 'نعم', 'يغيّر نوع <code>this</code>'],
        ['<code>void g(const int x);</code> مقابل <code>void g(int x);</code>', 'لا', 'const على معامل بالقيمة تخص النسخة المحلية فقط (إعادة تعريف!)'],
        ['<code>void h(const int&amp; x);</code> مقابل <code>void h(int&amp; x);</code>', 'نعم', 'ثبات ما يُشار إليه'],
        ['<code>const int k() const;</code>', '—', 'const على إرجاع نوع أساسي بلا فائدة؛ تُهمَل'],
        ['<code>const string&amp; name() const;</code>', '—', 'مرجع ثابت لعضو: نمط الـ getters القياسي']
      ]},
      { t: 'h3', h: 'ماذا عن دوال لا يصح أن تكون const؟' },
      { t: 'p', h: 'الـ constructor والـ destructor لا يُعلَّمان <code>const</code> أبدًا (لأن بناء الكائن عملية كتابة)، والدوال <code>static</code> لا تملك <code>this</code> فلا معنى لـ <code>const</code> عليها. وأي دالة تغيّر حالة منطقية (<code>deposit</code>، <code>push_back</code>، <code>setX</code>) ليست <code>const</code> مهما حاولت.' },
      { t: 'callout', k: 'tip', title: 'getter يعيد مرجعًا', h: 'اجعل getters الكائنات الكبيرة تعيد <code>const T&amp;</code> وتكون <code>const</code> نفسها. تجنّب إعادة <code>T&amp;</code> من getter: تكسر التغليف لأنك تسلّم مفتاح العضو لكل من يستدعيك.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm2e-const-matrix', title: 'من يستطيع استدعاء ماذا؟', cap: 'الكائن العادي يستدعي الدالتين، والكائن const لا يستدعي إلا دالة const. وهذا هو سبب انتشار const على أي دالة لا تعدّل: كل دالة تُعلَّم تفتح أبوابًا أكثر أمام المستدعين.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'دوال const تقرأ وتستدعي بعضها', code: String.raw`#include <iostream>
using namespace std;

class Rect {
    double w, h;
public:
    Rect(double w, double h) : w(w), h(h) {}
    double area() const { return w * h; }
    double perimeter() const { return 2 * (w + h); }
    void scale(double k) { w *= k; h *= k; }

    void describe() const {
        cout << w << "x" << h
             << " area=" << area()                 // ✓ دالة const تستدعي const
             << " perimeter=" << perimeter() << endl;
        // scale(2);                               // ✗ ERROR: passing 'const Rect' as 'this' discards qualifiers
        // w = 0;                                  // ✗ ERROR: assignment of member in read-only object
    }
};

int main() {
    Rect r(3, 4);
    r.describe();
    r.scale(2);
    r.describe();
}`,
        output: '3x4 area=12 perimeter=14\n6x8 area=48 perimeter=28',
        steps: ['<code>area</code> و<code>perimeter</code> و<code>describe</code> معلَّمة بـ <code>const</code> لأنها تقرأ <code>w</code> و<code>h</code> فقط.', 'داخل <code>describe</code> يُستدعى <code>area()</code> بسلاسة لأنها <code>const</code> أيضًا، أما <code>scale(2)</code> فلو فُكَّ تعليقها لرفضها المترجم.', '<code>scale</code> غير <code>const</code> لأنها تعدّل الأبعاد، ويستدعيها <code>main</code> على كائن عادي.', 'الناتج الثاني يعكس الأبعاد الجديدة: 6×8.'],
        why: 'قاعدة الإبهام: إن كانت الدالة لا تحتاج الكتابة إلى أي عضو فهي <code>const</code>. أنت تعطي المستدعي ضمانًا مجانيًا وتفتح استعمالها على الكائنات الثابتة.',
        notes: ['التعليم بـ <code>const</code> يجب أن يظهر في التصريح داخل الـ class وفي التعريف خارجه معًا إذا فصلتهما.', 'الخطأ الأشهر يظهر عند المستدعي لا عند صاحب الدالة؛ فتعلّم قراءة رسالة <code>discards qualifiers</code>.'] },

      { t: 'code', level: 'INTERMEDIATE', title: 'فخ الثبات الفيزيائي: const لا تحمي ما يشير إليه المؤشر', code: String.raw`#include <iostream>
using namespace std;

class IntBuffer {
    int* data;
    int size;
public:
    explicit IntBuffer(int n) : data(new int[n]()), size(n) {}
    ~IntBuffer() { delete[] data; }
    IntBuffer(const IntBuffer&) = delete;
    IntBuffer& operator=(const IntBuffer&) = delete;

    int get(int i) const { return data[i]; }
    void poke(int i, int v) const { data[i] = v; }   // تُترجم! المؤشر لم يتغير، والذي يشير إليه تغيّر
    int sum() const {
        int s = 0;
        for (int i = 0; i < size; ++i) s += data[i];
        return s;
    }
    // void reset() const { data = nullptr; }         // ✗ ERROR: لا يمكن تغيير المؤشر نفسه
};

int main() {
    const IntBuffer b(3);       // كائن ثابت بالكامل ظاهريًا
    b.poke(0, 7);
    b.poke(2, 5);
    cout << b.get(0) << " " << b.get(1) << " " << b.get(2) << endl;
    cout << "sum=" << b.sum() << endl;
}`,
        output: '7 0 5\nsum=12',
        steps: ['داخل الدالة <code>const</code> يصبح <code>data</code> من النوع <code>int* const</code>؛ المؤشر مقفل، لكن <code>data[i]</code> تعني <code>*(data+i)</code> وهو <code>int</code> عادي قابل للكتابة.', 'لذلك تُترجم <code>poke</code> دون أي شكوى رغم أن الاسم والتوقيع يوحيان بأن الكائن للقراءة فقط.', 'السطر المعلَّق <code>data = nullptr</code> هو الوحيد الذي يلتقطه المترجم لأنه يكتب إلى العضو نفسه.', '<code>const IntBuffer b</code> تغيّرت محتوياته المنطقية عبر <code>poke</code> مرتين: الوعد انكسر والمترجم صامت.'],
        why: 'المترجم يفحص بايتات الكائن فقط، ولا يعرف أن الذاكرة المشار إليها «تنتمي» للكائن منطقيًا. المسؤولية عليك أنت.',
        notes: ['الإصلاح الصحيح: استبدل المؤشر بـ <code>vector&lt;int&gt;</code>؛ سيرفض المترجم عندها <code>poke</code> الثابتة لأن <code>data[i]</code> داخل دالة const تعيد <code>const int&amp;</code>.', 'وإن اضطررت إلى المؤشر الخام فاكتب نسختين من أي دالة تعرض عنصرًا: ثابتة تعيد <code>const int&amp;</code> وغير ثابتة تعيد <code>int&amp;</code>.', 'نسخ الكائن محذوف هنا عمدًا: الصنف يملك الذاكرة، والنسخ الافتراضي سيحذفها مرتين (موضوع الوحدة الرابعة).'] },

      { t: 'code', level: 'INTERMEDIATE', title: 'mutable: cache وعدّاد داخل دالة const', code: String.raw`#include <iostream>
using namespace std;

class Circle {
    double r;
    mutable double cachedArea;     // ليس جزءًا من الحالة المنطقية
    mutable bool valid;
    mutable int requests;          // إحصاء داخلي
    mutable int computations;
public:
    explicit Circle(double r) : r(r), cachedArea(0), valid(false), requests(0), computations(0) {}

    void setRadius(double nr) { r = nr; valid = false; }   // يُبطل الـ cache

    double area() const {
        ++requests;                                  // ✓ mutable
        if (!valid) {
            cachedArea = 3.14 * r * r;               // ✓ mutable
            valid = true;
            ++computations;
        }
        return cachedArea;
    }
    int getRequests() const { return requests; }
    int getComputations() const { return computations; }
};

int main() {
    const Circle c(10);
    cout << c.area() << " " << c.area() << " " << c.area() << endl;
    cout << "requests=" << c.getRequests() << " computations=" << c.getComputations() << endl;

    Circle d(10);
    d.area();
    d.setRadius(5);
    cout << d.area() << " " << d.getComputations() << endl;
}`,
        output: '314 314 314\nrequests=3 computations=1\n78.5 2',
        steps: ['<code>c</code> كائن ثابت، ومع ذلك تعمل <code>area()</code> عليه لأنها <code>const</code> والأعضاء الأربعة المعلَّمة <code>mutable</code> مستثناة من القفل.', 'ثلاثة طلبات لكن حساب واحد فقط: الأول يملأ الـ cache والباقيان يقرآنه.', '<code>setRadius</code> غير ثابتة لأنها تغيّر حالة منطقية، وتُبطل الـ cache فيعاد الحساب (computations تصبح 2).', 'من الخارج لا يمكن تمييز كائن بعد <code>area()</code> عن كائن قبلها، فالوعد المنطقي محفوظ.'],
        why: 'نسخة <code>area()</code> الثابتة تحافظ على الواجهة الطبيعية (<code>const Circle&amp;</code> يستدعيها) وتخفي التحسين داخل التنفيذ.',
        notes: ['لو نسيت <code>valid = false</code> في <code>setRadius</code> لأعادت <code>area()</code> قيمة قديمة؛ الـ cache يتطلب انضباطًا في كل نقطة تعديل.', 'في برامج متعددة الخيوط يحتاج <code>mutable</code> cache إلى حماية بـ <code>mutable mutex</code>، لأن «دالة const» تُستدعى من عدة خيوط معًا.'] },

      { t: 'code', level: 'ADVANCED', title: 'نسختان const / غير const دون تكرار المنطق', code: String.raw`#include <iostream>
#include <stdexcept>
#include <utility>
#include <vector>
using namespace std;

class Matrix {
    int rows_, cols_;
    vector<double> v;
public:
    Matrix(int r, int c) : rows_(r), cols_(c), v(r * c, 0.0) {}

    // المنطق الكامل (التحقق من الحدود) في مكان واحد: النسخة الثابتة
    const double& at(int r, int c) const {
        if (r < 0 || r >= rows_ || c < 0 || c >= cols_)
            throw out_of_range("Matrix::at");
        return v[r * cols_ + c];
    }
    // النسخة غير الثابتة تستعير منها
    double& at(int r, int c) {
        return const_cast<double&>(as_const(*this).at(r, c));
    }
    int rows() const { return rows_; }
    int cols() const { return cols_; }
};

void print(const Matrix& m) {                 // قراءة فقط: تُختار النسخة الثابتة
    for (int r = 0; r < m.rows(); ++r) {
        for (int c = 0; c < m.cols(); ++c)
            cout << m.at(r, c) << (c + 1 < m.cols() ? " " : "");
        cout << endl;
    }
}

int main() {
    Matrix m(2, 2);
    m.at(0, 0) = 1.5;                         // النسخة غير الثابتة
    m.at(1, 1) = 2;
    print(m);
    try {
        m.at(5, 5) = 1;                       // يرمي من المنطق المشترك
    } catch (const out_of_range& e) {
        cout << "error: " << e.what() << endl;
    }
}`,
        output: '1.5 0\n0 2\nerror: Matrix::at',
        steps: ['<code>as_const(*this)</code> يحوّل الكائن إلى <code>const Matrix&amp;</code> فيُختار الاستدعاء الثابت (وإلا ستستدعي الدالة نفسها إلى ما لا نهاية).', 'النتيجة <code>const double&amp;</code> تُزال عنها <code>const</code> بـ <code>const_cast</code>؛ وهذا آمن لأن الكائن الأصلي غير ثابت فعلًا.', 'في <code>print</code> المعامل <code>const Matrix&amp;</code> فتُستدعى الثابتة، وفي <code>main</code> الكائن عادي فتُستدعى غير الثابتة للكتابة.', 'التحقق من الحدود مكتوب مرة واحدة وإصلاحه يصلح النسختين.'],
        why: 'هذا نمط المكتبة القياسية (<code>vector::operator[]</code> وأخواته): واجهة واحدة بسلوكين، وتنفيذ واحد.',
        notes: ['الاتجاه العكسي (ثابتة تستدعي غير ثابتة وتضيف const) يُترجم لكنه خطير: يستدعي كود قد يعدّل من داخل دالة وعدت بعدم التعديل.', 'إن كانت الدالة بسيطة سطرًا واحدًا فتكرارها أفضل من <code>const_cast</code>.'] },

      { t: 'code', level: 'REAL-WORLD', title: 'Catalog: بحث بنسختين وإحصاء لا يراه أحد', code: String.raw`#include <iostream>
#include <string>
#include <utility>
#include <vector>
using namespace std;

class Book {
    string title_;
    int year_;
public:
    Book(string t, int y) : title_(move(t)), year_(y) {}
    const string& title() const { return title_; }
    int year() const { return year_; }
    void setYear(int y) { year_ = y; }
};

class Catalog {
    vector<Book> books_;
    mutable int lookups_ = 0;                       // إحصاء، لا يؤثر في الحالة المنطقية
public:
    void add(const string& t, int y) { books_.emplace_back(t, y); }

    const Book* find(const string& t) const {       // للقراءة فقط
        ++lookups_;
        for (const Book& b : books_)
            if (b.title() == t) return &b;
        return nullptr;
    }
    Book* find(const string& t) {                   // للتعديل: تعيد استخدام المنطق
        return const_cast<Book*>(as_const(*this).find(t));
    }
    int lookups() const { return lookups_; }
};

void audit(const Catalog& c) {                      // لا تستطيع تعديل أي كتاب
    for (const string& name : {"Dune", "Emma", "Zorba"}) {
        const Book* b = c.find(name);
        if (b) cout << b->title() << " " << b->year() << endl;
        else   cout << name << " missing" << endl;
    }
}

int main() {
    Catalog c;
    c.add("Dune", 1965);
    c.add("Emma", 1815);
    if (Book* b = c.find("Emma")) b->setYear(1816);  // غير ثابتة: تسمح بالتعديل
    audit(c);
    cout << "lookups=" << c.lookups() << endl;
}`,
        output: 'Dune 1965\nEmma 1816\nZorba missing\nlookups=4',
        steps: ['<code>find</code> الثابتة تعيد <code>const Book*</code> فلا يستطيع <code>audit</code> تغيير أي كتاب، وتعيد <code>nullptr</code> عند الغياب.', 'النسخة غير الثابتة تحوّل النتيجة إلى <code>Book*</code> لأن <code>main</code> يملك كتالوجًا عاديًا ويريد التصحيح.', '<code>lookups_</code> <code>mutable</code> فتزيد حتى في <code>audit</code>؛ وعدد الاستدعاءات 1 (من main) + 3 (من audit) = 4.', 'التحقق من وجود نتيجة <code>nullptr</code> إلزامي قبل الاستعمال في الحالتين.'],
        why: 'الواجهة تقول بوضوح: من يملك كتالوجًا ثابتًا يقرأ فقط، ومن يملك كتالوجًا عاديًا يعدّل. وحدة منطق، ونسختان، وإحصاء داخلي لا يخرق الوعد.',
        notes: ['الإرجاع بـ <code>const Book*</code> يعطي نفس الضمانة التي يعطيها <code>const Book&amp;</code> لكن يسمح بتمثيل «غير موجود».', 'لا تُرجع مؤشرات أو مراجع إلى عناصر vector ثم تضيف عناصر: قد تُعاد عنونة الذاكرة وتفسد المؤشرات (invalidation).'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'أين تضع const ومتى؟', head: ['الموضع', 'مثال', 'ما الذي يُقفل؟', 'متى؟'], rows: [
        ['بعد قوسي الدالة', '<code>int get() const;</code>', 'حالة الكائن عبر <code>this</code>', 'كل دالة لا تعدّل الحالة المنطقية'],
        ['نوع الإرجاع', '<code>const string&amp; name() const;</code>', 'ما يُشار إليه بالمرجع', 'getter يعيد عضوًا كبيرًا'],
        ['المعامل', '<code>void f(const Foo&amp; x);</code>', 'الوسيط داخل الدالة', 'تمرير كائن لا يُعدَّل'],
        ['عضو بيانات', '<code>const int id;</code>', 'العضو نفسه للأبد', 'معرّف ثابت يُهيَّأ في initializer list'],
        ['mutable', '<code>mutable int hits;</code>', 'لا شيء: استثناء من القفل', 'cache أو إحصاء أو mutex']
      ]},
      { t: 'table', cap: 'نسختان للدالة: كيف يختار المترجم؟', head: ['الاستدعاء على', 'النسخة المختارة', 'نوع الإرجاع'], rows: [
        ['<code>Matrix m;</code>', 'غير الثابتة', '<code>double&amp;</code>'],
        ['<code>const Matrix&amp; r = m;</code>', 'الثابتة', '<code>const double&amp;</code>'],
        ['<code>const Matrix k;</code>', 'الثابتة', '<code>const double&amp;</code>'],
        ['<code>unique_ptr&lt;Matrix&gt; p;</code> ثم <code>p-&gt;at()</code>', 'غير الثابتة', 'ثبات المؤشر الذكي لا يمتد للمؤشَر إليه']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'bank', t: 'كشف حساب', h: 'دوال <code>getBalance</code> و<code>printStatement</code> <code>const</code>، و<code>deposit</code> غير <code>const</code>؛ يستدعي قسم التقارير الأولى على <code>const Account&amp;</code> بأمان.' },
        { ic: 'cart', t: 'حساب الإجمالي مع cache', h: 'سلة تشتري <code>total()</code> <code>const</code> تخزن آخر إجمالي في <code>mutable</code> وتبطله عند <code>addItem</code>.' },
        { ic: 'cpu', t: 'عدّاد قراءات', h: 'ملف إعدادات <code>const Config</code> يحسب عدد مرات قراءة كل مفتاح في <code>mutable</code> لأغراض التشخيص.' },
        { ic: 'building', t: 'بحث بنسختين', h: '<code>Employees::find(id)</code> تعيد <code>const Employee*</code> للتقارير و<code>Employee*</code> لمن يعدّل الرواتب.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Stats {
    int hits = 0;
public:
    int getHits() const {
        return ++hits;            // ✗ ERROR: increment of member in read-only object
    }
};`, why: 'قراءة العدّاد وتغييره في دالة واحدة ليست قراءة. إن كان العدّاد إحصاءً داخليًا فاجعله <code>mutable</code> وافصل: الـ getter يقرأ فقط والزيادة تحدث في الدالة التي تُحصى.', right: String.raw`class Stats {
    mutable int hits = 0;
public:
    void record() const { ++hits; }       // إحصاء داخلي
    int getHits() const { return hits; }  // قراءة صافية
};`, avoid: 'لا تضع <code>mutable</code> إلا لما لا يراه المستخدم كحالة. وإن كان العدّاد جزءًا من الواجهة فالدالة التي تزيده غير <code>const</code>.' },
      { t: 'fix', wrong: String.raw`class Account {
    double balance = 0;
public:
    double getBalance() const { return balance; }
    void report() const {
        cout << getBalance() << endl;
        audit();                    // ✗ ERROR: passing 'const Account' as 'this' discards qualifiers
    }
    void audit() { /* تقرأ فقط لكن نُسي const */ }
};`, why: 'دالة <code>const</code> لا تستدعي إلا دوال <code>const</code>. السبب الحقيقي أن <code>audit</code> لا تعدّل شيئًا لكنها لم تُعلَّم؛ وليس أن <code>report</code> يجب أن تفقد <code>const</code>.', right: String.raw`class Account {
    double balance = 0;
public:
    double getBalance() const { return balance; }
    void report() const {
        cout << getBalance() << endl;
        audit();                    // ✓
    }
    void audit() const { /* قراءة فقط */ }
};`, avoid: 'ابدأ تعليم <code>const</code> من الدوال الصغرى (الـ getters) صعودًا إلى الدوال التي تستدعيها.' },
      { t: 'fix', wrong: String.raw`class Team {
    vector<string> names;
public:
    string& first() const { return names[0]; }   // ✗ ERROR: binding reference of type 'string&' discards qualifiers
};`, why: 'داخل الدالة الثابتة يُعامل <code>names</code> كـ <code>const vector</code> فتعيد <code>operator[]</code> منه <code>const string&amp;</code>، ولا يمكن تحويلها إلى <code>string&amp;</code>. الحل ليس <code>const_cast</code> بل نسختان.', right: String.raw`class Team {
    vector<string> names;
public:
    const string& first() const { return names[0]; }
    string& first() { return names[0]; }
};`, avoid: 'الـ getter الذي يعيد مرجعًا غير ثابت إلى عضو لا يمكن أن يكون <code>const</code>؛ فقدّم نسخة ثابتة بمرجع ثابت وأخرى عادية.' },
      { t: 'fix', wrong: String.raw`class Report {
    int count = 0;
public:
    void bump() const {
        const_cast<Report*>(this)->count++;    // ✗ سلوك غير معرّف إن كان الكائن const أصلًا
    }
};

int main() {
    const Report r;
    r.bump();                                    // ✗ UB
}`, why: 'تعديل كائن أُعلن <code>const</code> منذ إنشائه بواسطة <code>const_cast</code> سلوك غير معرّف (قد يعمل، وقد يتعطل، وقد يتجاهل المترجم التعديل). هذا هو بالضبط ما صُمم <code>mutable</code> لمنعه.', right: String.raw`class Report {
    mutable int count = 0;
public:
    void bump() const { ++count; }               // ✓
};`, avoid: 'لا تستعمل <code>const_cast</code> لإضافة قدرة كتابة على <code>this</code>؛ استعمل <code>mutable</code> إن كان العضو إحصاءً مشروعًا، وإلا أزل <code>const</code> من الدالة.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'اجعل <strong>كل getter وكل دالة طباعة أو حساب</strong> <code>const</code> افتراضيًا، وأزلها فقط حين تحتاج الكتابة فعلًا.',
        'الدالة التي تعيد <code>T&amp;</code> إلى عضو لا تكون <code>const</code>؛ قدّم معها نسخة <code>const T&amp;</code> ثابتة.',
        'اكتب المنطق في النسخة الثابتة وخلّ غير الثابتة تستدعيها مع <code>as_const</code> و<code>const_cast</code> على النتيجة فقط.',
        'لا تستخدم <code>mutable</code> إلا مع cache أو إحصاء أو mutex، واكتب تعليقًا يقول لماذا لا يُعدّ جزءًا من الحالة المنطقية.',
        'أبطل الـ cache في <strong>كل</strong> دالة غير ثابتة تغيّر مدخلاته، أو اجعل الحساب كسولًا بقيمة بوابة <code>valid</code> واحدة.',
        'أمسك بالمؤشرات الخام: عضو <code>T*</code> داخل دالة <code>const</code> لا يحميك؛ فضّل <code>vector</code> و<code>string</code> و<code>unique_ptr</code> مع نسختين من الوصول.',
        'في المراجعة: أي <code>const_cast</code> أو <code>mutable</code> جديد يستحق سؤال «لماذا؟» قبل القبول.',
        'اضبط تحذيرات المترجم (<code>-Wall -Wextra</code>) واستعمل أداة مثل clang-tidy: تُنبّه إلى دوال يمكن أن تكون <code>const</code> (<code>readability-make-member-function-const</code>).'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'الـ <code>const</code> بعد التوقيع تجعل <code>this</code> من النوع <code>const T*</code>: لا كتابة إلى أعضاء البيانات المباشرة ولا استدعاء لدالة غير <code>const</code>.',
        'المترجم يفرض الثبات الفيزيائي، والمطلوب منك الثبات المنطقي؛ والمؤشرات الخام هي أشهر ثغرة بينهما.',
        '<code>mutable</code> استثناء مُقنَّن لما لا يُرى من الخارج: cache وعدّاد ومزامنة.',
        'الدالة تُحمَّل على <code>const</code> وحدها؛ اكتب المنطق مرة في الثابتة وأعد استعماله في غير الثابتة.',
        '<code>const</code> على معامل بالقيمة لا تغيّر التوقيع، أما على <code>this</code> وعلى المراجع والمؤشرات فتغيّره.',
        'لا تستعمل <code>const_cast</code> لخرق الوعد؛ تعديل كائن ثابت أصلًا سلوك غير معرّف.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'اكتب <code>class Temperature</code> بعضو خاص <code>celsius</code> ودوال <code>getCelsius</code> و<code>toFahrenheit</code> (كلاهما <code>const</code>) و<code>set(double)</code>. أنشئ كائنًا <code>const</code> واطبع به الدرجتين، ثم اشرح في تعليق لماذا لا يمكن استدعاء <code>set</code> عليه.',
      hint: 'F = C * 9 / 5 + 32. الدالة التي تقرأ فقط تحتاج const بعد القوسين.',
      solution: { h: 'الدالتان القارئتان <code>const</code>، و<code>set</code> غير ثابتة لأنها تعدّل الحالة.', code: String.raw`#include <iostream>
using namespace std;

class Temperature {
    double celsius;
public:
    explicit Temperature(double c) : celsius(c) {}
    double getCelsius() const { return celsius; }
    double toFahrenheit() const { return celsius * 9 / 5 + 32; }
    void set(double c) { celsius = c; }
};

int main() {
    const Temperature boiling(100);
    cout << boiling.getCelsius() << "C = " << boiling.toFahrenheit() << "F" << endl;
    // boiling.set(50);   // ✗ ERROR: set غير const فيرفضها المترجم على كائن const
}` } },
    { type: 'practical', level: 'متوسط', q: 'أضف إلى <code>class Playlist</code> (فيها <code>vector&lt;string&gt; songs</code>) دالة <code>const string&amp; longest() const</code> تعيد أطول عنوان، وعدّادًا <code>mutable int searches</code> يزداد في كل استدعاء، ودالة <code>int getSearches() const</code>. تحقق في <code>main</code> من أن عدّاد كائن ثابت يزداد.',
      hint: 'ابدأ بأول عنصر ثم قارن أطوال الباقي. العدّاد يزيد في <code>longest</code> نفسها.',
      solution: { h: 'العدّاد <code>mutable</code> لأنه إحصاء داخلي لا يُعدّ جزءًا من حالة القائمة المنطقية.', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Playlist {
    vector<string> songs;
    mutable int searches = 0;
public:
    void add(const string& s) { songs.push_back(s); }
    const string& longest() const {
        ++searches;
        const string* best = &songs.at(0);
        for (const string& s : songs)
            if (s.size() > best->size()) best = &s;
        return *best;
    }
    int getSearches() const { return searches; }
};

int main() {
    Playlist p;
    p.add("Yesterday"); p.add("Bohemian Rhapsody"); p.add("Hey");
    const Playlist& view = p;
    cout << view.longest() << endl;
    view.longest();
    cout << view.getSearches() << endl;
}` } },
    { type: 'analysis', level: 'متقدم', q: 'الكود التالي يُترجم لكنه يخرق الوعد المنطقي لـ <code>const</code> بطريقتين. حدّدهما وأعد كتابة الـ class بإصلاح آمن (دون <code>const_cast</code>).',
      code: String.raw`class Scores {
    int* values;
    int n;
    int calls = 0;
public:
    Scores(int n) : values(new int[n]()), n(n) {}
    ~Scores() { delete[] values; }
    int& at(int i) const { return values[i]; }
    int total() const {
        int s = 0;
        for (int i = 0; i < n; ++i) s += values[i];
        return s;
    }
};`,
      hint: 'الأولى: ماذا تعيد <code>at</code> وهي const؟ الثانية: العضو <code>calls</code> لا يُستعمل أصلًا، فانتبه لما يكشفه المؤشر.',
      solution: { h: 'الأولى: <code>at() const</code> تعيد <code>int&amp;</code> إلى ذاكرة يملكها الكائن، فيكتب من يملك <code>const Scores&amp;</code>. الثانية: ثبات المؤشر الخام لا يحمي الذاكرة التي يشير إليها، فأي دالة <code>const</code> يمكنها كتابة <code>values[i]</code>. الحل: <code>vector</code> ونسختان للوصول (وبه يسقط الحاجة إلى destructor).', code: String.raw`class Scores {
    vector<int> values;
public:
    explicit Scores(int n) : values(n, 0) {}
    const int& at(int i) const { return values.at(i); }
    int& at(int i) { return values.at(i); }
    int total() const {
        int s = 0;
        for (int v : values) s += v;
        return s;
    }
};` } }
  ],
  quiz: [
    { type: 'mcq', q: 'ماذا يحدث لنوع <code>this</code> داخل دالة عضو معلَّمة بـ <code>const</code> في class اسمه <code>T</code>؟', options: ['يبقى <code>T*</code>', 'يصبح <code>const T*</code>', 'يصبح <code>T&amp;</code>', 'يصبح <code>static T*</code>'], answer: 1,
      explain: 'الـ const بعد التوقيع تغيّر نوع المؤشر الخفي إلى <code>const T* const</code>؛ ومنه تنتج كل القيود على الكتابة واستدعاء الدوال غير الثابتة.',
      wrong: { 0: 'هذا نوعه في الدالة العادية.', 2: '<code>this</code> مؤشر وليس مرجعًا.', 3: 'static لا علاقة لها؛ الدوال static لا تملك this.' } },
    { type: 'mcq', q: 'أي الحالات التالية مناسب لـ <code>mutable</code>؟', options: ['عضو <code>balance</code> في دالة تحاول طباعته', 'cache لمساحة دائرة يُحدَّث داخل <code>area() const</code>', 'تعديل رصيد حساب داخل دالة <code>report() const</code>', 'تجاوز خطأ الترجمة في دالة get'], answer: 1,
      explain: 'الـ cache ليس جزءًا من الحالة المنطقية: لا يستطيع مستخدم الصنف التمييز بين كائن قبل الحساب وبعده.',
      wrong: { 0: 'قراءة الرصيد لا تحتاج mutable.', 2: 'الرصيد حالة منطقية؛ لا يجوز تعديله من دالة const.', 3: 'استعمال mutable لإسكات المترجم هو الخطأ الأشهر.' } },
    { type: 'tf', q: 'داخل دالة <code>const</code>، العضو <code>int* p</code> يصبح من النوع <code>const int*</code>، فلا يمكن الكتابة عبره.', answer: false,
      explain: 'يصبح <code>int* const</code>: المؤشر نفسه مقفل لكن الذاكرة التي يشير إليها تبقى قابلة للكتابة. لذلك تُعدّ المؤشرات الخام ثغرة في const-correctness.' },
    { type: 'tf', q: 'يمكن لصنف أن يحتوي دالتين <code>int&amp; at(int)</code> و<code>const int&amp; at(int) const</code> معًا.', answer: true,
      explain: 'الـ const بعد التوقيع جزء منه (يغيّر نوع <code>this</code>)، فهما دالتان مختلفتان، ويختار المترجم حسب ثبات الكائن.' },
    { type: 'predict', q: 'ما ناتج البرنامج التالي؟', code: String.raw`class A {
public:
    A() {}
    void f()       { cout << "N "; }
    void f() const { cout << "C "; }
};

void g(const A& a) { a.f(); }

int main() {
    A a;
    const A b;
    a.f();
    b.f();
    g(a);
}`, options: ['N C C', 'N N C', 'C C C', 'N C N'], answer: 0,
      explain: '<code>a.f()</code> على كائن عادي تختار النسخة غير الثابتة (N). <code>b.f()</code> كائن ثابت فتختار الثابتة (C). في <code>g</code> المعامل <code>const A&amp;</code> فتُختار الثابتة (C) حتى لو مُرّر كائن عادي.',
      wrong: { 1: 'b كائن const فلا تُستدعى غير الثابتة عليه.', 2: 'a كائن عادي فتُفضَّل النسخة غير الثابتة.', 3: 'داخل g الكائن يُرى كـ const مهما كان الأصل.' } },
    { type: 'error', q: 'لماذا لا يُترجم هذا الكود؟', code: String.raw`class Counter {
    int n = 0;
public:
    int next() const { return ++n; }
};`, options: ['لا يجوز استعمال <code>++</code> في return', 'الدالة <code>const</code> تحاول تعديل العضو <code>n</code>', 'يجب أن يكون <code>n</code> عامًا', 'الدالة تحتاج constructor'], answer: 1,
      explain: 'داخل الدالة الثابتة <code>n</code> من النوع <code>const int</code>. إما أن تزيل <code>const</code> (لأن الدالة تعدّل فعلًا) أو أن يكون العدّاد إحصاءً داخليًا فيصبح <code>mutable</code>.',
      wrong: { 0: 'التعبير صحيح لغويًا.', 2: 'الأعضاء الخاصة متاحة داخل دوال الصنف.', 3: 'لا علاقة بالـ constructor.' } },
    { type: 'complete', q: 'أكمل الكلمة المفتاحية ليُسمح بتعديل <code>hits</code> داخل <code>get() const</code>:', code: String.raw`class Page {
    ____ int hits = 0;
public:
    int get() const { return ++hits; }
};`, accepted: ['mutable'], explain: 'الكلمة <code>mutable</code> تستثني العضو من قفل الدوال الثابتة. لكن تذكر شرطها: ألا يكون العضو جزءًا من الحالة المنطقية.' },
    { type: 'analysis', q: 'لماذا تُكتب النسخة غير الثابتة من <code>at()</code> عادةً بدلالة الثابتة وليس العكس؟', options: ['لأن الثابتة أسرع دائمًا', 'لأن استدعاء غير ثابتة من ثابتة يخرق وعد عدم التعديل، أما العكس فآمن لأن الكائن غير ثابت أصلًا', 'لأن المترجم يمنع العكس', 'لا فرق بين الاتجاهين'], answer: 1,
      explain: 'النسخة غير الثابتة تُستدعى على كائن قابل للتعديل أصلًا فإزالة const من النتيجة آمنة. أما الثابتة فوعدت بالقراءة فقط ولا يجوز أن تُنفّذ كودًا قد يكتب.',
      wrong: { 0: 'لا علاقة بالسرعة.', 2: 'قد يُترجم الاتجاه العكسي عبر const_cast لكنه خطر.', 3: 'الفرق جوهري في سلامة الضمان.' } },
    { type: 'thinking', q: 'صنف <code>Report</code> فيه cache لنص مُنسَّق (<code>mutable string cached</code>) وتُستدعى <code>render() const</code> من خيطين معًا على نفس الكائن. ما المشكلة وما الحل الأنسب؟', options: ['لا مشكلة لأن الدالة const', 'سباق بيانات (data race) على الـ cache؛ يحتاج <code>mutable std::mutex</code> يقفل الدالة', 'يجب إزالة const من الدالة فقط', 'يكفي جعل الـ cache عامًا'], answer: 1,
      explain: 'الدالة <code>const</code> لا تعني أنها آمنة للتزامن: تعديل <code>mutable</code> من خيطين يعطي data race. المعيار أن تُحمى الأعضاء <code>mutable</code> بـ <code>mutable mutex</code> (أو <code>atomic</code>).',
      wrong: { 0: 'const لا تضمن السلامة في التزامن إذا وُجد mutable.', 2: 'إزالة const لن تحل السباق وتضر المستدعين.', 3: 'العضو العام يزيد المشكلة سوءًا.' } }
  ]
};
