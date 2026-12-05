/* Module 03 — Lesson 13: Temporary Objects */
window.LESSONS['m3-l13'] = {
  ar: 'الكائنات المؤقتة (Temporary Objects)',
  meta: { min: 45, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'كتبتَ <code>cout &lt;&lt; std::string("a") + "b";</code> أو <code>show(Point(1, 2));</code> أو <code>int n = make().size();</code> عشرات المرات. في كل سطر منها وُلد كائن لم تسمّه، عاش لحظة، ثم اختفى قبل أن تصل إلى السطر التالي. هذا هو <strong>الكائن المؤقت</strong> (<span class="en">temporary object</span>). في الدرس السابق أخذنا عنه لمحة سريعة ضمن موضوع العمر. اليوم نفتحه بالتفصيل، لأن أسئلة كثيرة في C++ الحديثة تدور حوله: كم نسخة تُصنع حين أمرر كائنًا إلى دالة؟ هل تُنسخ القيمة العائدة من دالة؟ لماذا يعمل <code>const T&amp; r = make();</code> ولا يعمل بلا <code>const</code>؟ ولماذا يُقفل المورد ثم يُفتح في اللحظة نفسها حين ننسى أن نسمّي الحارس؟' },
      { t: 'p', h: 'وفي C++17 تغيّر أهم شيء في هذا الباب: صار <strong>حذف النسخة</strong> (<span class="en">copy elision</span>) في بعض الحالات <em>مضمونًا</em> في اللغة نفسها، لا مجرد تحسين يفعله المترجم إن شاء. سنقيس كل ذلك بطريقة عملية: صنف مزوّد بعدّادات تطبع كم مرة بُني الكائن وكم مرة نُسخ وكم مرة نُقل، فنرى الجواب مطبوعًا بدل أن نخمّنه.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'تعريف الكائن المؤقت، وتمييز <span class="en">prvalue</span> عن <span class="en">lvalue</span>، وتسمية المصادر الشائعة التي تنتج مؤقتات.',
        'معرفة متى يموت المؤقت بدقة: نهاية العبارة الكاملة، وبترتيب عكس إنشائه.',
        'فهم لماذا يرتبط المؤقت بـ <code>const T&amp;</code> و<code>T&amp;&amp;</code> ولا يرتبط بـ <code>T&amp;</code>، وكيف يمتد عمره عند الربط المباشر.',
        'معرفة أن الإطالة لا تنتقل عبر الدوال ولا عبر الـ constructors، وتحديد المواضع التي تبقى فيها مرجعًا معلَّقًا.',
        'تتبع المؤقتات في تمرير المعاملات (بالقيمة وبمرجع ثابت) وفي القيم العائدة من الدوال.',
        'شرح الحذف المضمون للنسخة في C++17 والفرق بينه وبين <span class="en">NRVO</span> الاختياري.',
        'قياس عدد النسخ والنقل بصنف مزوّد بعدّادات وقراءة النتيجة.',
        'تجنب فخ الحارس المؤقت غير المسمّى (<span class="en">unnamed guard</span>) والمؤشر المعلَّق إلى مؤقت.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'ما الكائن المؤقت؟' },
      { t: 'def', term: 'Temporary Object', h: 'كائن بلا اسم ينشئه المترجم (أو ننشئه نحن صراحةً) لتخزين نتيجة تعبير، ويزول تلقائيًا في نهاية <strong>العبارة الكاملة</strong> (<span class="en">full-expression</span>) التي أنشأته، ما لم يُمدَّد عمره بقاعدة خاصة.' },
      { t: 'p', h: 'لفهم المصدر نحتاج أن نعرف تصنيف التعبيرات. التعبير الذي له هوية ومكان في الذاكرة ويمكن أخذ عنوانه (اسم متغير مثل <code>x</code>) يسمى <span class="en">lvalue</span>. أما التعبير الذي يمثل «قيمة خالصة» تُستعمل لتهيئة كائن، مثل <code>T(5)</code> أو <code>make()</code> أو <code>3 + 4</code>، فيسمى <span class="en">prvalue</span> (اختصار <em>pure rvalue</em>). والـ prvalue بذاته ليس كائنًا بعد. هو «وصفة» لإنشاء كائن. فإذا احتاج البرنامج كائنًا فعليًا من هذه الوصفة، كأن يربطها بمرجع أو يستدعي عليها دالة عضوًا، تنشأ عملية تسمى <span class="en">temporary materialization</span> فيولد المؤقت فعلًا.' },
      { t: 'h3', h: 'متى يُنشأ المؤقت؟' },
      { t: 'table', head: ['المصدر', 'مثال', 'ملاحظة'], rows: [
        ['استدعاء constructor صريح', '<code>Point(1, 2)</code>', 'كائن بلا اسم، كما في <code>show(Point(1, 2))</code>'],
        ['قيمة عائدة من دالة بالقيمة', '<code>make()</code>', 'يصير مؤقتًا إذا استُعملت قيمته دون تسميتها (مثل <code>make().size()</code>)'],
        ['تحويل ضمني بين الأنواع', '<code>show(500)</code> حيث الدالة تأخذ <code>const Money&amp;</code>', 'يبني المترجم <code>Money</code> من <code>int</code> بالـ constructor غير <code>explicit</code>'],
        ['نتيجة معامل لنوع صنف', '<code>a + b</code> حين يعيد <code>operator+</code> كائنًا', 'ناتج الجمع كائن مؤقت'],
        ['تحويل صريح', '<code>static_cast&lt;T&gt;(x)</code>', 'يعطي prvalue إن كان النوع المطلوب ليس مرجعًا'],
        ['تعبير <code>throw</code>', '<code>throw MyError("x")</code>', 'ينشأ كائن الاستثناء ويُنسخ إلى مكان خاص يديره وقت التشغيل']
      ]},
      { t: 'p', h: 'لاحظ أن الأعداد الأولية (<code>5</code>، <code>3.14</code>) ليست كائنات مؤقتة بالمعنى الذي يعنينا، فلا destructor لها ولا أثر ظاهرًا. تظهر قيمة الفكرة مع الأصناف التي تطبع أو تحجز مورد أو تحمل حالة، ولهذا نستعمل في الأمثلة أصنافًا تطبع رسائل البناء والهدم.' },
      { t: 'h3', h: 'العبارة الكاملة: حدّ العمر' },
      { t: 'def', term: 'Full-expression', h: 'التعبير الذي ليس جزءًا من تعبير أكبر. في العادة هو العبارة المنتهية بفاصلة منقوطة، وكذلك الشرط داخل <code>if</code> و<code>while</code> و<code>for</code>، وتعبير التهيئة لمتغير.' },
      { t: 'p', h: 'القاعدة الأولى: المؤقت يعيش <strong>حتى نهاية العبارة الكاملة</strong> التي أُنشئ فيها، لا أقل ولا أكثر. بمعنى أنه حي طوال استدعاء الدوال التي يمرّ بها داخل العبارة، وميت في أول لحظة بعد الفاصلة المنقوطة. والقاعدة الثانية: إذا وُلد في العبارة نفسها أكثر من مؤقت فإنها تُهدم <strong>بعكس ترتيب اكتمال إنشائها</strong>، كما يحدث للمتغيرات المحلية. وسبب هذا التفصيل أن العبارة قد تحتاج مؤقتًا واحدًا وهي تستعمل مؤقتًا آخر في دالة تُستدعى بعده، ولا يصح أن يختفي الأول وبقي الثاني يعتمد عليه.' },
      { t: 'callout', k: 'tip', title: 'اختبار سريع', h: 'ضع في خيالك نقطة عند الفاصلة المنقوطة: كل ما وُلد قبلها دون أن يُسمّى سيُهدم عندها. وإن ظهر لك أن شيئًا ما يحتاج أن يعيش بعدها فسمِّه وضعه في متغير.' },
      { t: 'h3', h: 'الربط بالمراجع: من يستطيع إمساك المؤقت؟' },
      { t: 'table', head: ['الصيغة', 'ترتبط بمؤقت؟', 'العمر', 'التعديل'], rows: [
        ['<code>T&amp; r = make();</code>', 'لا، خطأ ترجمة', '—', '—'],
        ['<code>const T&amp; r = make();</code>', 'نعم', 'يمتد إلى نهاية نطاق <code>r</code>', 'لا (للقراءة فقط)'],
        ['<code>T&amp;&amp; r = make();</code>', 'نعم', 'يمتد إلى نهاية نطاق <code>r</code>', 'نعم'],
        ['<code>T t = make();</code>', 'لا ربط: يُهيَّأ <code>t</code> مباشرة', 'عمر <code>t</code> نفسه', 'نعم'],
        ['<code>auto&amp;&amp; r = make();</code>', 'نعم (مرجع شامل)', 'يمتد إلى نهاية نطاق <code>r</code>', 'يتبع النوع']
      ]},
      { t: 'p', h: 'السبب في منع <code>T&amp;</code> من الارتباط بمؤقت أن المؤقت سيموت قريبًا، وأي تعديل تجريه عليه عبر مرجع عادي يضيع بلا أثر، وغالبًا هو خطأ منطقي من المبرمج. فاللغة تقول: إذا أردت فقط أن تقرأ ما في المؤقت فاستعمل <code>const T&amp;</code>، وإذا أردت أن تنتزع محتواه فاستعمل <code>T&amp;&amp;</code>، وإذا أردت كائنًا خاصًا بك فانسخه.' },
      { t: 'h3', h: 'إطالة العمر: ما تفعله وما لا تفعله' },
      { t: 'p', h: 'حين يرتبط المؤقت <em>مباشرةً</em> بمرجع جديد معرَّف في المكان نفسه، يمتد عمره ليساوي عمر المرجع. لكن لهذه الإطالة حدودًا يجب أن تحفظها:' },
      { t: 'ul', items: [
        '<strong>لا تنتقل عبر دالة</strong>: إذا مررتَ المؤقت إلى دالة أعادت مرجعًا إليه (<code>const T&amp; id(const T&amp; t) { return t; }</code>) فالمرجع العائد لا يطيل العمر، ويموت المؤقت عند نهاية العبارة.',
        '<strong>لا تعمل داخل الـ constructor</strong>: عضو مرجعي <code>const T&amp; ref_;</code> مهيأ في قائمة التهيئة من مؤقت يبقى معلَّقًا بعد انتهاء الـ constructor.',
        '<strong>تعمل مع الـ aggregate</strong> المهيأ بالأقواس المعقوفة: <code>View v{make(), 1};</code> حيث العضو مرجع، فيمتد عمر المؤقت مع <code>v</code>.',
        '<strong>تعمل مع الاختيار الشرطي</strong> بين مؤقتين: <code>const T&amp; r = c ? make(1) : make(2);</code> فيمتد عمر ما اختير.',
        'معاملات الدوال التي هي مراجع مرتبطة بمؤقت تبقى حية إلى نهاية العبارة الكاملة التي فيها الاستدعاء، لا إلى نهاية الدالة فقط.'
      ]},
      { t: 'p', h: 'وهذه خلاصة تعليم المقارنة: اعتمد على الإطالة في الصورة الساذجة <code>const T&amp; r = make();</code> فقط، وإن احتجت الكائن في مواضع أخرى فاجعله متغيرًا عاديًا. والأقوى أن تكتب <code>T t = make();</code> ولا تحتاج إلى مرجع أصلًا، لأن حذف النسخة المضمون في C++17 يجعلها بلا تكلفة.' },
      { t: 'h3', h: 'المؤقتات والدوال: المعاملات والقيم العائدة' },
      { t: 'p', h: 'حين تمرر <code>T(...)</code> إلى دالة تأخذ <code>T</code> <strong>بالقيمة</strong>، فإن المعامل نفسه يُهيَّأ مباشرةً من الـ prvalue، فلا ينشأ مؤقت إضافي ولا تحدث نسخة (من C++17). وحين تأخذ الدالة <code>const T&amp;</code> فعندها يُنشأ المؤقت فعلًا ويرتبط به المرجع، ويبقى حيًا حتى نهاية العبارة الكاملة التي فيها الاستدعاء. أما إذا مرّرتَ <em>متغيرًا</em> باسمه إلى دالة تأخذ بالقيمة فتحدث نسخة، ما لم تنقله بـ <code>std::move</code> فتحدث عملية نقل.' },
      { t: 'p', h: 'وعند الإرجاع بالقيمة: <code>return T(5);</code> تهيئ الكائن الذي سيستلمه المستدعي مباشرةً. لا ينشأ كائن داخل الدالة ثم يُنقل. وسنفصل ذلك في فقرة الحذف المضمون.' },
      { t: 'h3', h: 'الحذف المضمون للنسخة في C++17' },
      { t: 'def', term: 'Guaranteed Copy Elision', h: 'منذ C++17 تنص اللغة على أن تهيئة كائن من <strong>prvalue من النوع نفسه</strong> لا تنشئ كائنًا مؤقتًا ثم تنسخه أو تنقله، بل يُبنى الكائن النهائي مباشرةً في مكانه. لا يُستدعى copy constructor ولا move constructor، ولا يشترط أن يكونا موجودين أصلًا.' },
      { t: 'p', h: 'نتيجة ذلك أن أنواعًا لا تُنسخ ولا تُنقل (مثل الحارس <code>Lock</code> أو الذرية <code>std::atomic</code>) صارت تصلح قيمةً عائدةً من الدوال ومعاملًا ممررًا بالقيمة من prvalue. وهذا غير <span class="en">NRVO</span> (<span class="en">Named Return Value Optimization</span>)، أي إعادة متغير <em>له اسم</em> (<code>T r; ...; return r;</code>)، فهو لا يزال <strong>اختياريًا</strong>: تفعله معظم المترجمات عادةً لكن المعيار لا يضمنه، ويتطلب أن يكون copy أو move constructor متاحًا.' },
      { t: 'table', head: ['الحالة', 'C++14', 'C++17'], rows: [
        ['<code>T a = T(1);</code>', 'اختياري، ويتطلب copy/move متاحًا', 'مضمون، لا copy ولا move'],
        ['<code>f(T(1))</code> والمعامل بالقيمة', 'اختياري', 'مضمون'],
        ['<code>return T(1);</code>', 'اختياري', 'مضمون'],
        ['<code>T r; return r;</code> (NRVO)', 'اختياري', 'اختياري (غير مضمون)'],
        ['<code>T a = b;</code> حيث <code>b</code> متغير', 'نسخة', 'نسخة']
      ]},
      { t: 'h3', h: 'المؤشر المعلَّق إلى مؤقت' },
      { t: 'p', h: 'الخطر العملي لكل ما سبق أن تأخذ مؤشرًا أو مرجعًا إلى مؤقت ثم تستعمله بعد الفاصلة المنقوطة. القوائم الآتية للاطلاع فقط ولا تُشغَّل، لأن سلوكها غير معرَّف:' },
      { t: 'code', level: 'BASIC', title: 'لا تشغّل هذا: ثلاث طرق لتعليق مرجع على مؤقت', code: String.raw`#include <string>

struct Holder {
    const std::string& ref_;
    Holder(const std::string& s) : ref_(s) {}      // ✗ يخزن مرجعًا بلا إطالة عمر
};

const std::string& same(const std::string& s) { return s; }

void demo() {
    Holder h(std::string("temp"));    // المؤقت يموت عند الفاصلة، و h.ref_ معلَّق
    const std::string& r = same(std::string("temp"));   // المرجع العائد لا يمدد العمر
    const char* p = (std::string("a") + "b").c_str();    // مؤشر إلى مخزن مؤقت ميت
    // أي قراءة من h.ref_ أو r أو p هنا سلوك غير معرَّف
}`,
        steps: ['<code>Holder h(std::string("temp"))</code> تربط المعامل بالمؤقت، ثم يُنسخ <em>المرجع</em> إلى العضو <code>ref_</code> داخل الـ constructor. الإطالة لا تنتقل إلى العضو، فيموت المؤقت عند الفاصلة المنقوطة.', '<code>same(...)</code> دالة تعيد مرجعًا إلى معاملها. نتيجتها مرجع إلى المؤقت نفسه، لكن ربطها بمتغير جديد لا يمد عمر ما أنشأه الاستدعاء الداخلي.', 'السطر الثالث يأخذ <code>c_str()</code> من نص مؤقت ناتج عن الجمع، والنص يُهدم في نهاية العبارة.'],
        why: 'القاعدة واحدة: العمر الممتد يشمل المؤقت المرتبط مباشرةً بمرجع في العبارة نفسها فقط. الإصلاح: خزّن القيمة بدل المرجع (<code>std::string ref_;</code>) أو أعطِ المؤقت اسمًا ينتهي عمره بعد من يستعمله.',
        notes: ['<code>-fsanitize=address</code> يكشف كثيرًا من هذه الحالات أثناء الاختبار.', 'المترجم قد ينبهك بتحذير في بعض الصور البسيطة، لكن لا تعتمد على ذلك.'] }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'ترتيب التقييم وأثره على المؤقتات' },
      { t: 'p', h: 'لتعرف أي المؤقتات يُبنى أولًا لا بد من معرفة ترتيب تقييم المعاملات. في C++17 صار ترتيب تقييم بعض التعبيرات محددًا: في <code>a &lt;&lt; b</code> وفي <code>a.f(b)</code> يُقيَّم الطرف الأيسر (<code>a</code>) قبل الأيمن. لكن معاملات الاستدعاء <code>f(x(), y())</code> وطرفا <code>+</code> وغيرها <strong>ما زال ترتيب تقييمها غير محدد</strong>، ويجوز للمترجم أن يبني <code>y()</code> قبل <code>x()</code>. لذلك لا تكتب برنامجًا تعتمد فيه على ترتيب بناء مؤقتين داخل معاملات دالة واحدة. وما هو مضمون دائمًا أن الهدم يكون <em>عكس البناء</em> مهما كان الترتيب.' },
      { t: 'h3', h: 'لماذا لا يُفترض «مؤقت = نسخة»؟' },
      { t: 'p', h: 'يشيع في الكتب القديمة أن كل تعبير مؤقت يعني نسخة مكلفة. والواقع الآن أن الجزء الأكبر من تلك النسخ <em>لم يعد يحدث</em>: أغلب مواضع التهيئة من prvalue تحذف النسخة بحكم اللغة. وما يبقى هو النسخ التي تصنعها أنت حين تأخذ متغيرًا بالقيمة، أو تخزن مؤقتًا في حاوية، أو تعيد متغيرًا محليًا بصيغة يمنع المترجم معها NRVO (مثل إعادة متغيرين مختلفين حسب شرط).' },
      { t: 'callout', k: 'key', title: 'القاعدة', h: 'اكتب <code>return T(args);</code> حين تستطيع، ولا تكتب <code>return std::move(local);</code> إطلاقًا: هو يعطل حذف النسخة الذي سيحدث ويحولها إلى عملية نقل.' },
      { t: 'h3', h: 'الحارس غير المسمّى' },
      { t: 'p', h: 'الأنماط المبنية على RAII (أقفال، مؤقتات زمنية، حراس نطاق) تعتمد على أن الكائن يعيش حتى نهاية النطاق. فإذا كتبتَ <code>Guard("db");</code> بدل <code>Guard g("db");</code> فقد أنشأتَ مؤقتًا يُبنى ويُهدم في العبارة نفسها، فيُقفل المورد ثم يُفتح في اللحظة ذاتها، والكود الذي كان يفترض أن يكون محميًا يعمل بعدهما بلا حماية. هذا خطأ شائع جدًا في الشيفرة الحقيقية، ولا يعطي المترجم خطأً (لأن التعبير صحيح لغويًا). بعض المترجمات ينبه بتحذير. والمعيار لا يمنعه إلا أن تضع الصنف تحت <code>[[nodiscard]]</code> على مستوى الصنف، فتحذّر المترجمات من تجاهل كائن من هذا النوع.' },
      { t: 'h3', h: 'المؤقتات والحاويات' },
      { t: 'p', h: 'حين تكتب <code>v.push_back(Item(1))</code> ينشأ <code>Item(1)</code> مؤقتًا ثم تُهيَّأ العنصر داخل الحاوية <em>بنقله</em> من هذا المؤقت (إن كان للصنف move constructor)، فيكون الإجمالي بناءً ونقلًا. أما <code>v.emplace_back(1)</code> فتمرر الوسائط مباشرة إلى constructor العنصر داخل مخزن الحاوية: بناء واحد بلا مؤقت ولا نقل. وقد تضاعف إعادة التخصيص (<span class="en">reallocation</span>) عدد النقل لأن العناصر القديمة تُنقل إلى المخزن الجديد، ولهذا نستعمل <code>reserve</code> في التجارب لتثبيت العدّادات.' },
      { t: 'h3', h: 'قائمة فحص للتعامل مع المؤقتات' },
      { t: 'table', head: ['السؤال', 'الجواب الآمن'], rows: [
        ['هل أحتاج الكائن بعد هذه العبارة؟', 'سمِّه واجعله متغيرًا ينتمي إلى النطاق المناسب'],
        ['هل أمرر مؤقتًا إلى دالة تحفظ مرجعه؟', 'اجعل الدالة تأخذ بالقيمة أو تخزن نسخة'],
        ['هل أستعمل <code>c_str()</code> أو <code>data()</code> أو <code>string_view</code> من مؤقت؟', 'لا، خزّن المصدر في متغير يعيش مدة الاستعمال'],
        ['هل الصنف حارس RAII؟', 'سمِّه دائمًا وأضف <code>[[nodiscard]]</code> إن أمكن'],
        ['هل أعيد متغيرًا محليًا؟', 'أعده بالقيمة ولا تستعمل <code>std::move</code> معه']
      ]}
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm3f-temporary', title: 'عمر المؤقت والعبارة الكاملة', cap: 'ينتهي المؤقت العادي عند الفاصلة المنقوطة، ويمتد عمر المؤقت المرتبط بمرجع ثابت إلى نهاية نطاق المرجع.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'متى يولد المؤقت ومتى يموت داخل العبارة', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Name {
    string s;
    Name(string x) : s(x) { cout << "[" << s << " born] "; }
    ~Name() { cout << "[" << s << " gone] "; }
    size_t len() const { return s.size(); }
};

int main() {
    cout << "1: ";
    Name("alpha");
    cout << "| 2: ";
    size_t n = Name("beta").len();
    cout << "n=" << n << " | 3: ";
    cout << Name("gamma").len() << " " << Name("delta").len();
    cout << endl;
}`,
        output: "1: [alpha born] [alpha gone] | 2: [beta born] [beta gone] n=4 | 3: [gamma born] 5 [delta born] 5[delta gone] [gamma gone]",
        steps: ['<code>Name("alpha");</code> عبارة كاملة تنشئ مؤقتًا بلا استعمال، فيظهر «born» ثم «gone» فورًا قبل أن يصل التنفيذ إلى ما بعد الفاصلة.', '<code>Name("beta").len()</code> تستدعي دالة عضوًا على المؤقت. هو حي أثناء الاستدعاء ويموت قبل أن تُطبع <code>n</code> في العبارة التالية، فتظهر «gone» قبل <code>n=4</code>.', 'العبارة الأخيرة فيها مؤقتان بترتيب إنشاء من اليسار إلى اليمين (في C++17): gamma أولًا فيظهر <code>5</code> ثم المسافة ثم يولد delta فيظهر <code>5</code>. وعند الفاصلة يُهدم delta قبل gamma لأن الهدم عكس الإنشاء.'],
        why: 'ترى هنا قاعدتين في برنامج واحد: الحدّ هو الفاصلة المنقوطة (فإن gamma بقي حيًا حتى بعد طباعة آخر قيمة)، والهدم عكسي. ولا تعتمد على هذا المثال إلا لأن عامل <code>&lt;&lt;</code> يقيّم يساره قبل يمينه في C++17.',
        notes: ['قيمة <code>5</code> هي طول «gamma» وطول «delta»: كلاهما خمسة حروف.'] },
      { t: 'code', level: 'BASIC', title: 'الربط بالمراجع: const& و&& يمدّدان العمر', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Name {
    string s;
    Name(string x) : s(x) { cout << "[" << s << " born] "; }
    ~Name() { cout << "[" << s << " gone] "; }
    size_t len() const { return s.size(); }
};

Name make(const string& s) { return Name(s); }

int main() {
    {
        const Name& r = make("one");
        cout << "using " << r.s << " ";
    }
    cout << "| ";
    {
        Name&& rr = make("two");
        rr.s += "!";
        cout << "using " << rr.s << " ";
    }
    cout << "| ";
    make("three");
    cout << "end" << endl;
}`,
        output: "[one born] using one [one gone] | [two born] using two! [two! gone] | [three born] [three gone] end",
        steps: ['<code>const Name&amp; r = make("one");</code> تربط المؤقت العائد من <code>make</code> بالمرجع مباشرة، فلا يظهر «gone» بعد السطر مباشرة بل بعد استعمال <code>r</code> داخل القوس، حين ينتهي نطاق <code>r</code>.', '<code>Name&amp;&amp; rr</code> ترتبط بالمؤقت أيضًا ويمتد عمره، وبما أن المرجع غير ثابت فنعدّل المؤقت (<code>rr.s += "!"</code>) وتظهر القيمة المعدلة وقت الهدم: «two!».', '<code>make("three");</code> بلا ربط: يموت فورًا عند الفاصلة.'],
        why: 'المرجع الثابت يمنع التعديل، ومرجع <code>&amp;&amp;</code> يسمح به. أما <code>Name&amp; bad = make("x");</code> فلا يُترجم لأن المرجع العادي لا يرتبط بـ prvalue. الإطالة هنا حدثت لأن الربط جرى في <em>نفس</em> العبارة التي ينشأ فيها المؤقت.',
        notes: ['تعيد الدالة <code>make</code> كائنًا بالقيمة، وبفضل الحذف المضمون لا يُنسخ عند خروجه من <code>make</code> (لا يوجد copy constructor يُستدعى هنا أصلًا ولا نراه).'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'عدّادات النسخ والنقل: أين تحدث النسخ فعلًا؟', code: String.raw`#include <iostream>
using namespace std;

struct C {
    static inline int ctor = 0, copy = 0, mv = 0;
    C() { ++ctor; }
    C(const C&) { ++copy; }
    C(C&&) noexcept { ++mv; }
    static void report(const char* label) {
        cout << label << ": ctor=" << ctor << " copy=" << copy << " move=" << mv << endl;
        ctor = copy = mv = 0;
    }
};

void byValue(C) {}
void byConstRef(const C&) {}
C make() { return C(); }

int main() {
    { C a = C();            C::report("C a = C()"); }
    { byValue(C());         C::report("byValue(C())"); }
    { byConstRef(C());      C::report("byConstRef(C())"); }
    { C b = make();         C::report("C b = make()"); }
    { C c = C(make());      C::report("C c = C(make())"); }
    { C x; C::report("C x (the source)"); byValue(x); C::report("byValue(x)"); }
    { C x; C::report("C x (the source)"); C y = x; C::report("C y = x"); }
    { C x; C::report("C x (the source)"); C z = std::move(x); C::report("C z = std::move(x)"); }
}`,
        output: "C a = C(): ctor=1 copy=0 move=0\nbyValue(C()): ctor=1 copy=0 move=0\nbyConstRef(C()): ctor=1 copy=0 move=0\nC b = make(): ctor=1 copy=0 move=0\nC c = C(make()): ctor=1 copy=0 move=0\nC x (the source): ctor=1 copy=0 move=0\nbyValue(x): ctor=0 copy=1 move=0\nC x (the source): ctor=1 copy=0 move=0\nC y = x: ctor=0 copy=1 move=0\nC x (the source): ctor=1 copy=0 move=0\nC z = std::move(x): ctor=0 copy=0 move=1",
        steps: ['الأسطر الخمسة الأولى كلها تهيئ من prvalue: <code>C()</code> و<code>byValue(C())</code> و<code>byConstRef(C())</code> و<code>make()</code> و<code>C(make())</code>. في كل منها <code>ctor=1 copy=0 move=0</code>: بُني كائن واحد فقط في مكانه النهائي.', 'عند <code>byValue(x)</code> يمرر المتغير <code>x</code> (lvalue) بالقيمة، فيُنسخ إلى المعامل: <code>copy=1</code> ولا <code>ctor</code> جديد لأن النسخة تمر بـ copy constructor.', 'السطران بعد ذلك كلاهما يبني <code>x</code> أولًا، فنطبع عدّاده بعد البناء ونصفّره. ثم <code>C y = x</code> نسخة، و<code>C z = std::move(x)</code> نقل.'],
        why: 'هذه هي الصورة الكاملة: لا نسخ ولا نقل عند التهيئة من prvalue، نسخة عند التهيئة من lvalue، ونقل عند التهيئة من <code>std::move(lvalue)</code>. بهذا يتحول سؤال «هل هذا مكلف؟» إلى سؤال «هل التعبير الذي أهيّئ منه prvalue أم lvalue؟».',
        notes: ['حذف النسخة المضمون يعمل حتى لو لم يكن للصنف copy أو move constructor، كما نرى في المثال التالي.', 'تحذيرات «set but not used» من المترجم متوقعة هنا لأن المتغيرات في الأقواس للقياس فقط.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'التحويل الضمني يصنع مؤقتًا في كل استدعاء', code: String.raw`#include <iostream>
using namespace std;

struct Money {
    int cents;
    Money(int c) : cents(c) { cout << "Money(" << c << ") born; "; }
    ~Money() { cout << "Money(" << cents << ") gone; "; }
};

void show(const Money& m) { cout << "show " << m.cents << "; "; }

int main() {
    cout << "1: ";
    show(500);
    cout << endl << "2: ";
    show(Money(700));
    cout << endl << "3: ";
    for (int i = 1; i <= 2; ++i) show(i * 100);
    cout << endl;
}`,
        output: "1: Money(500) born; show 500; Money(500) gone;\n2: Money(700) born; show 700; Money(700) gone;\n3: Money(100) born; show 100; Money(100) gone; Money(200) born; show 200; Money(200) gone;",
        steps: ['<code>show(500)</code> تطلب الدالة <code>const Money&amp;</code> ونحن نمرر <code>int</code>. يبني المترجم مؤقتًا من <code>Money(int)</code> ويربط المرجع به. يظهر «born» قبل «show» و«gone» بعدها لأن المؤقت يعيش حتى نهاية عبارة الاستدعاء.', '<code>show(Money(700))</code> نفس النتيجة لكن البناء صريح، وهي مكافئة تمامًا للسطر الأول.', 'الحلقة تبني مؤقتًا جديدًا في كل دورة وتهدمه: التحويل يتكرر بتكرار الاستدعاء.'],
        why: 'التحويل الضمني مريح لكنه يخفي بناء كائن (وقد يكون ثقيلًا) في كل استدعاء. إذا لم تكن تريد هذا السلوك فاجعل الـ constructor <code>explicit</code> فلا يُترجم <code>show(500)</code>، ويُطلب منك أن تكتب <code>show(Money(500))</code> صراحةً.',
        notes: ['في الحلقة، كل دورة عبارة كاملة مستقلة، فيموت المؤقت قبل أن تبدأ الدورة التالية.'] },
      { t: 'code', level: 'ADVANCED', title: 'الحذف المضمون: أنواع لا تُنسخ ولا تُنقل', code: String.raw`#include <iostream>
using namespace std;

const void* bornAt = nullptr;

struct Pinned {
    int v;
    Pinned(int x) : v(x) { bornAt = this; cout << "Pinned(" << v << ") built\n"; }
    Pinned(const Pinned&) = delete;
    Pinned(Pinned&&) = delete;
    ~Pinned() { cout << "Pinned(" << v << ") destroyed\n"; }
};

Pinned level3() { return Pinned(7); }
Pinned level2() { return level3(); }
Pinned level1() { return level2(); }

void take(Pinned p) { cout << "take got " << p.v << "\n"; }

int main() {
    Pinned p = level1();
    cout << "same object: " << (&p == bornAt) << "\n";
    take(Pinned(9));
    Pinned q = Pinned(Pinned(3));
    cout << "q.v = " << q.v << "\n";
}`,
        output: "Pinned(7) built\nsame object: 1\nPinned(9) built\ntake got 9\nPinned(9) destroyed\nPinned(3) built\nq.v = 3\nPinned(3) destroyed\nPinned(7) destroyed",
        steps: ['<code>Pinned</code> يحذف copy وmove constructor معًا، ومع ذلك <code>Pinned p = level1();</code> يُترجم. السلسلة <code>level1 → level2 → level3</code> تعيد prvalue من الدالة التالية، فيُبنى الكائن مرة واحدة فقط، داخل <code>p</code> مباشرةً.', 'نتحقق بأن <code>this</code> المسجل أثناء البناء يساوي عنوان <code>p</code> في <code>main</code>: ينتج <code>same object: 1</code>.', '<code>take(Pinned(9))</code> تهيئ المعامل بالقيمة من prvalue: بناء واحد وهدم واحد، ويُهدم المعامل بعد انتهاء العبارة (بعد سطر «take got»).', '<code>Pinned(Pinned(3))</code> لا يصنع كائنين: التعبير الداخلي والخارجي كلاهما prvalue من النوع نفسه فيُدمجان في كائن واحد.'],
        why: 'قبل C++17 كان هذا الكود لا يُترجم (لأن حذف النسخة اختياري ويتطلب وجود copy أو move). الآن هو جزء من تعريف اللغة، ولهذا صارت دوال المصنع (<span class="en">factory functions</span>) تعيد أنواعًا ثابتة المكان كالأقفال بلا حاجة إلى مؤشرات.',
        notes: ['عنوان <code>this</code> لا نطبعه لأنه يتغير بين التشغيلات، بل نقارنه بعنوان <code>p</code> ونطبع نتيجة المقارنة فقط.'] },
      { t: 'code', level: 'ADVANCED', title: 'الإطالة في الـ aggregate وفي المعامل الثلاثي', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Name {
    string s;
    Name(string x) : s(x) { cout << "[" << s << " born] "; }
    ~Name() { cout << "[" << s << " gone] "; }
};
Name make(const string& s) { return Name(s); }

struct View {          // aggregate: no user constructor
    const Name& n;
    int tag;
};

int main() {
    {
        View v{make("agg"), 1};
        cout << "using " << v.n.s << " ";
    }
    cout << "| ";
    {
        const Name& r = true ? make("yes") : make("no");
        cout << "picked " << r.s << " ";
    }
    cout << "end" << endl;
}`,
        output: "[agg born] using agg [agg gone] | [yes born] picked yes [yes gone] end",
        steps: ['<code>View</code> aggregate (بلا constructor مكتوب)، وعضوه <code>const Name&amp; n</code> مهيأ بالأقواس <code>{make("agg"), 1}</code>. المؤقت يرتبط بالعضو المرجعي فيمتد عمره إلى نهاية <code>v</code>، فتظهر «using agg» قبل «gone».', 'الشرط الثلاثي <code>true ? make("yes") : make("no")</code> ينتج prvalue من أحد الفرعين فقط، ويرتبط به <code>r</code>. المؤقت الآخر لا يُبنى أصلًا لأن الفرع غير المختار لا يُقيَّم.'],
        why: 'لو كتبنا <code>View</code> بـ constructor يأخذ <code>const Name&amp;</code> ويخزنه (كما في مثال التعليق المعلَّق في قسم المفاهيم) لانقلب الحال: الإطالة تنتهي عند نهاية الاستدعاء الداخلي. الفرق في أن التهيئة بالأقواس لـ aggregate هي ربط مباشر للمرجع العضو بالمؤقت.',
        notes: ['لا تبنِ تصميمك على هذه الحالة الدقيقة. هي موجودة في اللغة لكن قراءتها تحتاج انتباهًا. الأوضح تخزين القيمة.', 'تعيد المحولات في النص صور <code>true ? a : b</code> المنطقية للتوضيح فقط.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'فخ الحارس المؤقت غير المسمّى', code: String.raw`#include <iostream>
#include <string>
using namespace std;

struct Guard {
    string what;
    Guard(string w) : what(w) { cout << "lock " << what << endl; }
    ~Guard() { cout << "unlock " << what << endl; }
};

void wrong() {
    Guard("table");                 // temporary: unlocked at once
    cout << "  working..." << endl;
}

void right() {
    Guard g("table");               // named: lives to end of scope
    cout << "  working..." << endl;
}

int main() {
    cout << "wrong:" << endl;
    wrong();
    cout << "right:" << endl;
    right();
}`,
        output: "wrong:\nlock table\nunlock table\n  working...\nright:\nlock table\n  working...\nunlock table",
        steps: ['في <code>wrong</code> العبارة <code>Guard("table");</code> تنشئ مؤقتًا وتهدمه عند الفاصلة، فيظهر «lock» ثم «unlock» متتابعين قبل «working...». أي أن العمل تم والقفل غير مقفل.', 'في <code>right</code> الحارس <code>g</code> متغير له اسم، فيعيش حتى نهاية الدالة: «working...» بين «lock» و«unlock».'],
        why: 'الفرق بين السطرين حرف واحد تقريبًا، والنتيجة قسم حرج محمي أو غير محمي. اجعل أصناف الحراس <code>[[nodiscard]]</code> وفعّل <code>-Wall -Wextra</code>، وراجع أي عبارة تنشئ كائنًا من صنف له destructor ذي أثر ولا تحتفظ به.',
        notes: ['في الشيفرة الحقيقية يستعمل المبرمجون <code>std::lock_guard&lt;std::mutex&gt; g(m);</code> ويقعون في الخطأ نفسه إذا حذفوا الاسم <code>g</code>.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'push_back أم emplace_back: عدّ المؤقتات والنقل', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Item {
    static inline int ctor = 0, copy = 0, mv = 0;
    int id;
    Item(int i) : id(i) { ++ctor; }
    Item(const Item& o) : id(o.id) { ++copy; }
    Item(Item&& o) noexcept : id(o.id) { ++mv; }
    static void report(const char* label) {
        cout << label << ": ctor=" << ctor << " copy=" << copy << " move=" << mv << endl;
        ctor = copy = mv = 0;
    }
};

int main() {
    vector<Item> v;
    v.reserve(4);                    // no reallocation below
    v.push_back(Item(1));            Item::report("push_back(Item(1))");
    v.emplace_back(2);               Item::report("emplace_back(2)");
    Item lv(3);                      Item::report("Item lv(3)");
    v.push_back(lv);                 Item::report("push_back(lv)");
    v.push_back(std::move(lv));      Item::report("push_back(std::move(lv))");
    cout << "size=" << v.size() << endl;
}`,
        output: "push_back(Item(1)): ctor=1 copy=0 move=1\nemplace_back(2): ctor=1 copy=0 move=0\nItem lv(3): ctor=1 copy=0 move=0\npush_back(lv): ctor=0 copy=1 move=0\npush_back(std::move(lv)): ctor=0 copy=0 move=1\nsize=4",
        steps: ['<code>push_back(Item(1))</code> ينشئ المؤقت (<code>ctor=1</code>) ثم يهيئ العنصر داخل الحاوية بنقله منه (<code>move=1</code>).', '<code>emplace_back(2)</code> ترسل <code>2</code> إلى constructor العنصر داخل المخزن: بناء واحد بلا نسخ ولا نقل.', 'تمرير متغير: <code>push_back(lv)</code> تنسخ (<code>copy=1</code>)، و<code>push_back(std::move(lv))</code> تنقل (<code>move=1</code>).', 'استعملنا <code>reserve(4)</code> قبل الإضافات حتى لا تُنقل العناصر القديمة عند إعادة التخصيص فتتداخل الأعداد.'],
        why: 'المؤقت داخل <code>push_back(Item(1))</code> هو الذي يفسر النقل. وفي الأصناف الثقيلة (نصوص، مخازن كبيرة) يكون النقل رخيصًا، لكن البناء في المكان أرخص. لا تغيّر كل <code>push_back</code> إلى <code>emplace_back</code> آليًا، بل اختر <code>emplace_back</code> حين تملك وسائط البناء ولا تملك الكائن جاهزًا.',
        notes: ['لو أزلنا <code>reserve</code> لتغيرت أرقام النقل بحسب سياسة نمو الحاوية في المكتبة المستعملة، وهذا مثال على ضرورة تثبيت الشروط قبل القياس.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'طرق استقبال القيمة المؤقتة في دالة', head: ['', 'بالقيمة <code>T</code>', 'مرجع ثابت <code>const T&amp;</code>', 'مرجع <code>T&amp;&amp;</code>', 'مرجع <code>T&amp;</code>'], rows: [
        ['يقبل prvalue', 'نعم، مباشرةً بلا نسخة', 'نعم، يُنشأ مؤقت ويُربط', 'نعم، يُنشأ مؤقت ويُربط', 'لا، خطأ ترجمة'],
        ['يقبل lvalue', 'نعم، بنسخة', 'نعم، بلا نسخة', 'لا (إلا بـ <code>std::move</code>)', 'نعم'],
        ['عمر المؤقت', 'جزء من المعامل، ينتهي مع الاستدعاء', 'إلى نهاية العبارة الكاملة', 'إلى نهاية العبارة الكاملة', '—'],
        ['تعديل الكائن الممرَّر', 'يعدّل النسخة فقط', 'غير مسموح', 'مسموح وغالبًا يستولي على المحتوى', 'مسموح'],
        ['مناسب لـ', 'أنواع صغيرة، أو حين تحتاج نسخة خاصة', 'القراءة فقط للأنواع الكبيرة', 'الاستيلاء على المحتوى (نقل)', 'معاملات الإخراج']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'shield', t: 'الأقفال والحراس', h: 'كل حارس RAII يسمَّى دائمًا. المؤقت غير المسمّى يقفل ويفتح في العبارة نفسها فلا يحمي شيئًا.' },
        { ic: 'file', t: 'دوال المصنع', h: 'دالة تعيد <code>return Report(args);</code> بالقيمة. من C++17 لا تُنسخ ولا تُنقل ويصح ذلك حتى مع أنواع غير قابلة للنسخ.' },
        { ic: 'cpu', t: 'تمرير الأنواع الكبيرة', h: 'دالة تقرأ نصًا كبيرًا تأخذ <code>const std::string&amp;</code> فيقبل المؤقت الناتج من <code>make()</code> بلا نسخة ويموت بعد الاستدعاء.' },
        { ic: 'code', t: 'تحويلات المعاملات', h: 'نمرر <code>500</code> إلى دالة تتوقع <code>Money</code>. ينشأ مؤقت في كل استدعاء، فنجعل الـ constructor <code>explicit</code> إذا كان التحويل غير مقصود.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: 'void update() {\n    Lock("db");               // ✗ مؤقت: يُقفل ويُفتح في العبارة نفسها\n    modifyTable();            // يعمل بلا قفل\n}', why: 'التعبير <code>Lock("db")</code> يُنشئ prvalue مؤقتًا بلا اسم. يعمل destructor عند الفاصلة المنقوطة مباشرةً، فيُرفع القفل قبل السطر التالي.', right: 'void update() {\n    Lock guard("db");         // ✓ متغير مسمّى: يعيش إلى نهاية الدالة\n    modifyTable();\n}', avoid: 'سمِّ كل كائن RAII. وعلّم أصناف الحراس بـ <code>[[nodiscard]]</code> وفعّل تحذيرات المترجم.' },
      { t: 'fix', wrong: 'class Logger {\n    const std::string& prefix_;\npublic:\n    Logger(const std::string& p) : prefix_(p) {}   // ✗\n};\nLogger log(std::string("app"));   // prefix_ معلَّق بعد الفاصلة', why: 'الإطالة لا تعمل عبر الـ constructor: المؤقت <code>std::string("app")</code> يموت في نهاية العبارة، وبقي <code>prefix_</code> مرجعًا إلى ميت.', right: 'class Logger {\n    std::string prefix_;      // ✓ يخزن قيمة\npublic:\n    Logger(std::string p) : prefix_(std::move(p)) {}\n};', avoid: 'لا تخزّن مرجعًا في عضو إلا إذا كنت تضمن أن ما يشير إليه أطول عمرًا من الكائن. وإلا فخزّن نسخة.' },
      { t: 'fix', wrong: 'std::string name() { return "abc"; }\nconst char* p = name().c_str();   // ✗\nstd::cout << p;                    // سلوك غير معرَّف', why: '<code>name()</code> تعيد مؤقتًا يموت عند الفاصلة. <code>c_str()</code> يشير إلى مخزنه الداخلي، فيصير <code>p</code> معلَّقًا.', right: 'std::string s = name();           // ✓ كائن مسمّى بنطاق كاف\nconst char* p = s.c_str();\nstd::cout << p;', avoid: 'خذ المؤشرات الداخلية فقط من كائنات مسمّاة تعيش مدة الاستعمال.' },
      { t: 'fix', wrong: 'Big make();\nBig b = std::move(make());          // ✗ لا فائدة، وقد يمنع الحذف\nBig f() { Big r; return std::move(r); }   // ✗ يمنع NRVO', why: '<code>make()</code> أصلًا prvalue، فتغليفه بـ <code>std::move</code> يحوله إلى xvalue ويضيف عملية نقل لا لزوم لها. و<code>return std::move(r)</code> يمنع المترجم من تطبيق NRVO فيحدث نقل.', right: 'Big b = make();                      // ✓ بناء مباشر بلا نقل\nBig f() { Big r; return r; }         // ✓ يسمح بـ NRVO أو بنقل تلقائي', avoid: 'لا تضع <code>std::move</code> على prvalue ولا على متغير محلي يُعاد بالاسم.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'اعتبر الفاصلة المنقوطة حدّ عمر كل مؤقت، ولا تحتفظ بمرجع أو مؤشر إليه بعدها.',
        'اعتمد على إطالة العمر في الصيغة المباشرة <code>const T&amp; r = make();</code> فقط، والأفضل أن تكتب <code>T t = make();</code>.',
        'مرر الأنواع الكبيرة للدوال القارئة بـ <code>const T&amp;</code>، والصغيرة بالقيمة.',
        'أعد الكائنات من الدوال بالقيمة، واكتب <code>return T(args);</code> أو <code>return local;</code> بلا <code>std::move</code>.',
        'لا تخزّن مرجعًا إلى معامل في عضو من أعضاء الصنف. خزّن قيمة.',
        'سمِّ كل حارس RAII، وأضف <code>[[nodiscard]]</code> على أصناف الحراس.',
        'استعمل <code>explicit</code> مع الـ constructors ذات المعامل الواحد حتى لا تُنشأ مؤقتات بالتحويل الضمني دون أن تدري.',
        'لا تعتمد على ترتيب بناء مؤقتين داخل معاملات دالة واحدة. هو غير محدد.',
        'قس بدل أن تخمّن: صنف بعدّادات نسخ ونقل يريك الجواب في دقيقة.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'المؤقت كائن بلا اسم ينشأ من تعبير prvalue عندما يلزم كائن فعلي، كاستدعاء constructor صريح أو قيمة عائدة أو تحويل ضمني.',
        'يعيش المؤقت حتى نهاية العبارة الكاملة ويُهدم بعكس ترتيب إنشائه.',
        '<code>const T&amp;</code> و<code>T&amp;&amp;</code> ترتبطان بالمؤقت وتمدّدان عمره إلى نهاية نطاق المرجع، أما <code>T&amp;</code> فلا ترتبط.',
        'الإطالة لا تنتقل عبر الدوال ولا عبر constructor، وتعمل مع الربط المباشر ومع aggregate المهيأ بالأقواس.',
        'في C++17 التهيئة من prvalue من النوع نفسه تبني الكائن في مكانه مباشرة: لا نسخ ولا نقل، حتى مع أنواع غير قابلة للنسخ.',
        'NRVO (إعادة متغير محلي بالاسم) يبقى اختياريًا، ولا تُعطّله بـ <code>std::move</code>.',
        'تمرير lvalue بالقيمة ينسخ، وتمرير <code>std::move(lvalue)</code> ينقل، وتمرير prvalue لا ينسخ ولا ينقل.',
        'الحارس غير المسمّى مؤقت يعمل ثم يزول فورًا. سمِّ كل حارس.',
        'المؤشر المعلَّق إلى مؤقت (<code>c_str()</code> وغيره) خطأ يُمنع بتسمية المالك قبل الاستعمال.'
      ]}
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'عرفنا الآن متى يعيش الكائن ومتى يموت، وكيف يُبنى من prvalue دون نسخ. في الدرس القادم ننتقل إلى سؤال يخص الـ constructors أنفسها: ماذا نفعل حين يكون لدينا عدة constructors ويتكرر فيها كود التهيئة نفسه؟ سنتعلم <strong>تفويض الـ constructor</strong> (<span class="en">Constructor Delegation</span>) الذي يسمح لـ constructor أن يستدعي آخر من الصنف نفسه، ونقارنه بدالة <code>init()</code> الخاصة وبالقيم الافتراضية للأعضاء.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>struct Tag</code> بمعرّف <code>id</code> يطبع <code>+id</code> في الـ constructor و<code>-id</code> في الـ destructor، ودالة <code>use(const Tag&amp;)</code> تطبع <code>use</code> + id. في <code>main</code> استدعِ <code>use(Tag(1))</code>، ثم اربط <code>Tag(2)</code> بمرجع ثابت داخل قوس واطبع <code>hold</code> + id، ثم أنشئ <code>Tag(3);</code> بلا استعمال. ما الناتج ولماذا؟',
      hint: 'المؤقت الأول يموت عند نهاية عبارة الاستدعاء، والثاني عند نهاية القوس الذي فيه المرجع، والثالث عند الفاصلة.',
      solution: { h: 'يطبع <code>+1 use1 -1 | +2 hold2 -2 | +3 -3 end</code>. الأول يعيش طوال استدعاء <code>use</code> ويموت عند الفاصلة. الثاني ارتبط بمرجع ثابت فعاش حتى نهاية القوس. الثالث بلا استعمال فوُلد ومات في العبارة نفسها.', code: "#include <iostream>\nusing namespace std;\n\nstruct Tag {\n    int id;\n    Tag(int i) : id(i) { cout << \"+\" << id << \" \"; }\n    ~Tag() { cout << \"-\" << id << \" \"; }\n};\n\nvoid use(const Tag& t) { cout << \"use\" << t.id << \" \"; }\n\nint main() {\n    use(Tag(1));\n    cout << \"| \";\n    {\n        const Tag& r = Tag(2);\n        cout << \"hold\" << r.id << \" \";\n    }\n    cout << \"| \";\n    Tag(3);\n    cout << \"end\" << endl;\n}" } },
    { type: 'practical', level: 'متوسط',
      q: 'عرّف <code>struct Counted</code> بعدّادين ساكنين <code>copies</code> و<code>moves</code> (<code>static inline int</code>) يزيدهما copy constructor وmove constructor، ودالة <code>report(label)</code> تطبعهما وتصفّرهما. جرّب: <code>byValue(Counted())</code>، <code>byValue(x)</code>، <code>byConstRef(x)</code>، <code>byConstRef(factory())</code>، <code>Counted y = factory();</code>، <code>Counted z = std::move(y);</code>. توقّع الأعداد ثم تحقق.',
      hint: 'prvalue لا ينسخ ولا ينقل في C++17. المتغير الممرَّر بالقيمة ينسخ. <code>std::move</code> ينقل.',
      solution: { h: 'تُطبع الأعداد <code>copies=0 moves=0</code> في كل الحالات عدا اثنتين: <code>byValue(x)</code> ينسخ (<code>copies=1</code>)، و<code>std::move(y)</code> ينقل (<code>moves=1</code>). أما التهيئة من <code>Counted()</code> و<code>factory()</code> فتبني الكائن مباشرة في مكانه.', code: "#include <iostream>\nusing namespace std;\n\nstruct Counted {\n    static inline int copies = 0, moves = 0;\n    Counted() {}\n    Counted(const Counted&) { ++copies; }\n    Counted(Counted&&) noexcept { ++moves; }\n    static void report(const char* label) {\n        cout << label << \": copies=\" << copies << \" moves=\" << moves << endl;\n        copies = moves = 0;\n    }\n};\n\nvoid byValue(Counted) {}\nvoid byConstRef(const Counted&) {}\nCounted factory() { return Counted(); }\n\nint main() {\n    byValue(Counted());           Counted::report(\"byValue(Counted())\");\n    Counted x;\n    byValue(x);                   Counted::report(\"byValue(x)\");\n    byConstRef(x);                Counted::report(\"byConstRef(x)\");\n    byConstRef(factory());        Counted::report(\"byConstRef(factory())\");\n    Counted y = factory();        Counted::report(\"Counted y = factory()\");\n    Counted z = std::move(y);     Counted::report(\"Counted z = std::move(y)\");\n}" } },
    { type: 'practical', level: 'متقدم',
      q: 'اكتب <code>struct Lock</code> يحذف copy وmove constructors ويطبع <code>lock name</code> و<code>unlock name</code>. أضف دالة <code>update()</code> تحمي عملها بحارس مسمّى، ودالة مصنع <code>Lock acquire(const string&amp;)</code> تعيد <code>Lock(n)</code> بالقيمة. أثبت أن <code>Lock l = acquire("file");</code> يُترجم في C++17 ويحمل القفل حتى نهاية <code>main</code>.',
      hint: 'الإرجاع من prvalue من النوع نفسه يُبنى في مكانه، فلا حاجة إلى copy أو move.',
      solution: { h: 'يطبع <code>lock db</code> ثم <code>updating</code> ثم <code>unlock db</code>، ثم <code>lock file</code> و<code>holding file</code> وفي نهاية <code>main</code> يظهر <code>unlock file</code>. لولا الحذف المضمون في C++17 لما قبل المترجم <code>return Lock(n);</code> مع حذف الـ constructors.', code: "#include <iostream>\n#include <string>\nusing namespace std;\n\nstruct Lock {\n    string name;\n    explicit Lock(string n) : name(n) { cout << \"lock \" << name << endl; }\n    Lock(const Lock&) = delete;\n    Lock(Lock&&) = delete;\n    ~Lock() { cout << \"unlock \" << name << endl; }\n};\n\nLock acquire(const string& n) { return Lock(n); }\n\nvoid update() {\n    Lock guard(\"db\");\n    cout << \"updating\" << endl;\n}\n\nint main() {\n    update();\n    Lock l = acquire(\"file\");\n    cout << \"holding \" << l.name << endl;\n}" } }
  ],
  quiz: [
    { type: 'mcq', q: 'متى يُهدم المؤقت <code>Tmp(5)</code> في العبارة <code>use(Tmp(5)).run();</code>؟',
      options: ['فور انتهاء استدعاء <code>use</code>', 'في نهاية العبارة الكاملة، أي عند الفاصلة المنقوطة', 'عند نهاية الدالة التي فيها العبارة', 'عند نهاية البرنامج'], answer: 1,
      explain: 'المؤقت يعيش حتى نهاية العبارة الكاملة التي أنشأته، فيبقى حيًا خلال الاستدعاءات كلها داخلها ويموت عند الفاصلة المنقوطة.',
      wrong: { 0: 'الاستدعاء جزء من العبارة، والمؤقت لا يموت عند عودة الدالة الداخلية.', 2: 'هذا عمر المتغير المحلي لا المؤقت.', 3: 'هذا للكائنات الساكنة.' } },
    { type: 'mcq', q: 'لماذا لا يُترجم <code>std::string&amp; r = std::string("x");</code>؟',
      options: ['لأن <code>string</code> لا تُنشأ بلا اسم', 'لأن المرجع العادي <code>T&amp;</code> لا يرتبط بـ prvalue', 'لأن المؤقتات ممنوعة في C++17', 'لأن النص قصير'], answer: 1,
      explain: 'المرجع غير الثابت من نوع lvalue لا يرتبط بمؤقت. يلزم <code>const std::string&amp;</code> أو <code>std::string&amp;&amp;</code> أو متغير عادي.',
      wrong: { 0: 'إنشاء المؤقت جائز، المشكلة في الربط.', 2: 'المؤقتات أساسية في اللغة.', 3: 'الطول لا علاقة له.' } },
    { type: 'tf', q: 'في C++17 التعبير <code>T a = T(1);</code> يستدعي copy constructor أو move constructor ثم يهدم مؤقتًا.', answer: false,
      explain: 'منذ C++17 التهيئة من prvalue من النوع نفسه تبني الكائن مباشرةً في مكانه، فلا ينشأ مؤقت ولا يُستدعى copy ولا move.' },
    { type: 'tf', q: 'إطالة العمر تعمل حتى لو أعادت دالة مرجعًا إلى المؤقت، فيبقى المؤقت حيًا بعد عودة الدالة وانتهاء العبارة.', answer: false,
      explain: 'الإطالة تعمل مع الربط المباشر فقط. المرجع العائد من دالة لا يمدد عمر المؤقت الذي أنشأه الاستدعاء، فيموت عند نهاية العبارة ويصبح المرجع معلَّقًا.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: "#include <iostream>\nusing namespace std;\n\nstruct T {\n    int id;\n    T(int i) : id(i) { cout << \"+\" << id << \" \"; }\n    ~T() { cout << \"-\" << id << \" \"; }\n};\n\nT make(int i) { return T(i); }\nint value(const T& t) { return t.id; }\n\nint main() {\n    cout << value(make(1)) << \" \";\n    const T& r = make(2);\n    cout << \"mid \";\n    cout << value(make(3)) + r.id << \" \";\n    cout << \"end \";\n}",
      options: ['+1 1 -1 +2 mid +3 5 -3 end -2', '+1 -1 1 +2 mid +3 -3 5 end -2', '+1 1 -1 +2 mid +3 5 -3 end', '+1 1 -1 +2 -2 mid +3 5 -3 end'], answer: 0,
      explain: 'في <code>cout &lt;&lt; value(make(1)) &lt;&lt; " ";</code> يعيش المؤقت حتى نهاية العبارة كلها، فتُطبع <code>1</code> والمسافة قبل <code>-1</code>. المؤقت <code>+2</code> ارتبط بـ <code>const T&amp; r</code> فعاش إلى نهاية <code>main</code> فيظهر <code>-2</code> في آخر الناتج. والمؤقت الثالث يموت بعد طباعة <code>5</code> (3 + 2) وبعد المسافة.',
      wrong: { 1: 'يفترض أن المؤقت يموت قبل أن تُطبع القيمة، والواقع أنه يموت عند الفاصلة المنقوطة.', 2: 'ينسى أن المؤقت الممتد <code>r</code> يُهدم في نهاية <code>main</code>.', 3: 'يظن أن المرجع الثابت لا يمدد عمر المؤقت.' } },
    { type: 'error', q: 'ما المشكلة في هذا الكود؟', code: 'struct Config {\n    const std::string& name_;\n    Config(const std::string& n) : name_(n) {}\n};\nConfig c(std::string("main"));\nstd::cout << c.name_;',
      options: ['لا مشكلة: المرجع الثابت يمدد عمر المؤقت إلى نهاية <code>c</code>', '<code>name_</code> مرجع معلَّق، لأن المؤقت مات عند نهاية عبارة التعريف ولم تنتقل الإطالة عبر الـ constructor', 'لا يجوز تهيئة المرجع في قائمة التهيئة', 'الخطأ في <code>cout</code>'], answer: 1,
      explain: 'المعامل <code>n</code> ارتبط بالمؤقت لمدة الاستدعاء، ثم نسخ الـ constructor المرجع إلى <code>name_</code>. الإطالة لا تنتقل إلى العضو، فيموت المؤقت عند الفاصلة المنقوطة والقراءة بعدها سلوك غير معرَّف.',
      wrong: { 0: 'الإطالة تعمل مع الربط المباشر لا عبر constructor.', 2: 'تهيئة المرجع في القائمة هي الطريقة الصحيحة.', 3: 'الطباعة سليمة لو كان المرجع حيًا.' } },
    { type: 'complete', q: 'أي كلمة تجعل الحارس يعيش حتى نهاية النطاق بدل أن يموت في العبارة نفسها؟ (أكمل بالاسم المناسب في سطر التعريف)', code: 'void work() {\n    Lock ____("db");   // اسم المتغير\n    run();\n}', accepted: ['guard', 'g', 'lk', 'lock', 'l'],
      explain: 'يكفي أن يحمل الكائن أي اسم ليصبح متغيرًا محليًا يعيش إلى نهاية النطاق. بلا اسم يكون <code>Lock("db");</code> مؤقتًا يُهدم عند الفاصلة.' },
    { type: 'analysis', q: 'ما ناتج هذا البرنامج؟', code: "#include <iostream>\nusing namespace std;\n\nstruct C {\n    static inline int copies = 0, moves = 0;\n    C() {}\n    C(const C&) { ++copies; }\n    C(C&&) noexcept { ++moves; }\n};\n\nC make() { return C(); }\nvoid take(C) {}\n\nint main() {\n    C a = make();\n    C b = a;\n    take(C());\n    take(b);\n    take(std::move(a));\n    cout << \"copies=\" << C::copies << \" moves=\" << C::moves << endl;\n}",
      options: ['copies=2 moves=1', 'copies=3 moves=1', 'copies=2 moves=0', 'copies=1 moves=2'], answer: 0,
      explain: '<code>C a = make();</code> تهيئة من prvalue: لا نسخ. <code>C b = a;</code> نسخة (1). <code>take(C())</code> prvalue: لا شيء. <code>take(b)</code> نسخة (2). <code>take(std::move(a))</code> نقل (1). فالناتج <code>copies=2 moves=1</code>.',
      wrong: { 1: 'يعدّ <code>make()</code> أو <code>take(C())</code> نسخة، وهي محذوفة بالضمان في C++17.', 2: 'ينسى أن <code>std::move(a)</code> يستدعي move constructor.', 3: 'يعدّ النسخ نقلًا والعكس.' } },
    { type: 'thinking', q: 'لماذا يُنصح بكتابة <code>return local;</code> لا <code>return std::move(local);</code> لدالة تعيد متغيرًا محليًا؟',
      options: ['لأن <code>std::move</code> يسبب خطأ ترجمة', 'لأن <code>std::move</code> يحوّل التعبير إلى xvalue فيمنع NRVO ويجبر على عملية نقل', 'لأن <code>return local;</code> يعيد مرجعًا', 'لأن المتغير المحلي لا يُنقل أبدًا'], answer: 1,
      explain: 'عند <code>return local;</code> يستطيع المترجم بناء <code>local</code> في مكان القيمة العائدة (NRVO) أو معاملته كـ rvalue تلقائيًا. أما <code>std::move(local)</code> فيتعارض مع شرط الحذف ويجعل النقل حتميًا.',
      wrong: { 0: 'يُترجم لكنه أسوأ أداءً.', 2: '<code>return local;</code> يعيد قيمة إن كان نوع الإرجاع قيمة.', 3: 'يُعامل المتغير المحلي المعاد كـ rvalue تلقائيًا ضمن شروط محددة.' } }
  ]
};
