/* Module 02 — Lesson 14: Memory Representation of Objects */
window.LESSONS['m2-l14'] = {
  ar: 'تمثيل الكائنات في الذاكرة: التراص والمحاذاة والـ padding',
  meta: { min: 36, level: 'متوسط - متقدم' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'الكائن في النهاية <strong>مقطع متصل من البايتات</strong>. عندما نكتب <code>Student s;</code> يحجز المترجم عددًا محددًا من البايتات ويضع فيها الأعضاء واحدًا بعد الآخر. فهم هذا التمثيل يجيب عن أسئلة عملية: لماذا حجم الـ <span class="en">struct</span> أكبر من مجموع حقوله؟ لماذا يغيّر ترتيب الأعضاء الحجم؟ وكم يشغل كائن فيه مؤشر؟ ولماذا تكون عناصر المصفوفة متجاورة؟' },
      { t: 'p', h: 'ركّزنا في الدرس الأول من الوحدة على أن <code>sizeof</code> قد يزيد بسبب الـ padding. هنا نذهب أبعد: نقيس موضع كل عضو بـ <code>offsetof</code>، ونحسب المحاذاة بـ <code>alignof</code>، ونرتّب الأعضاء لتوفير الذاكرة، ونفرّق بين الكائن وما يشير إليه، ونرى كيف تُرصّ الكائنات في المصفوفات.' },
      { t: 'callout', k: 'warn', title: 'تنبيه عن الأرقام', h: 'كل الأرقام في هذا الدرس مأخوذة من <strong>منصة 64-bit على Linux مع GCC</strong> (نموذج LP64: <code>int</code> = 4، <code>long</code> و<code>double</code> والمؤشر = 8). المعيار لا يحدد هذه الأرقام، فاكتب كودًا يقيسها ولا يفترضها.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'حساب <code>sizeof</code> و<code>alignof</code> لـ class بحسب قواعد المحاذاة.',
        'استخدام <code>offsetof</code> لمعرفة موضع كل عضو، وفهم شرط الـ <span class="en">standard-layout</span>.',
        'إعادة ترتيب الأعضاء لتقليل الـ padding.',
        'تفسير حجم الـ class الفارغ، وحجم الكائن الذي يحتوي أعضاء فارغة أو متداخلة.',
        'التفريق بين حجم الكائن (shallow) وحجم الشيء الذي يشير إليه المؤشر (pointee).',
        'إثبات أن عناصر المصفوفة و<code>vector</code> متجاورة باستخدام الفروق بين العناوين دون طباعة العناوين نفسها.',
        'معرفة مفهوم الـ vptr على مستوى الفكرة فقط.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'def', term: 'sizeof', h: 'عدد البايتات التي يشغلها <strong>النوع</strong> أو الكائن، شاملةً الـ padding. دائمًا ≥ 1 ويُقاس وقت الترجمة.' },
      { t: 'def', term: 'Alignment (alignof)', h: 'قيد على العناوين المسموحة للكائن: يجب أن يكون عنوانه من مضاعفات هذا الرقم. نوع محاذاته 4 لا يوضع إلا عند عنوان يقبل القسمة على 4.' },
      { t: 'def', term: 'Padding', h: 'بايتات فارغة يضيفها المترجم داخل الـ class أو في آخره ليحقق قيود المحاذاة. لا تُستخدم ولا يجوز الاعتماد على قيمتها.' },
      { t: 'def', term: 'offsetof', h: 'ماكرو من <code>&lt;cstddef&gt;</code> يعطي بُعد العضو (بالبايت) عن بداية الكائن. يعمل بشكل مضمون مع أنواع <span class="en">standard-layout</span> فقط.' },
      { t: 'h3', h: 'قواعد التخطيط (على منصتنا)' },
      { t: 'table', head: ['القاعدة', 'المعنى'], rows: [
        ['محاذاة النوع الأساسي', 'عادة تساوي حجمه: <code>char</code> 1، <code>short</code> 2، <code>int</code> و<code>float</code> 4، <code>double</code> والمؤشر 8'],
        ['موضع كل عضو', 'أول عنوان بعد العضو السابق يكون من مضاعفات <code>alignof</code> العضو'],
        ['محاذاة الـ class', 'تساوي أكبر محاذاة بين أعضائه'],
        ['حجم الـ class', 'يُقرَّب للأعلى ليصير من مضاعفات محاذاته (<strong>tail padding</strong>)'],
        ['ترتيب الأعضاء', 'بنفس ترتيب التعريف (ضمن نفس قسم public/private)']
      ]},
      { t: 'callout', k: 'info', title: 'لماذا tail padding؟', h: 'لأن المصفوفة تضع الكائنات متلاصقة: لو كان حجم الكائن 13 والمحاذاة 4 لكان عنصر المصفوفة الثاني عند عنوان غير محاذٍ. التقريب يجعل <strong>كل عنصر محاذيًا</strong> تلقائيًا.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'كيف يرتّب المترجم الأعضاء؟' },
      { t: 'p', h: 'يمرّ على الأعضاء بالترتيب. لكل عضو: يضعه عند أقرب عنوان بعد نهاية السابق يحقق محاذاته، ويترك فراغًا (padding) إن لزم. في النهاية يقرّب الحجم الكلي إلى مضاعف أكبر محاذاة. لذلك <code>char</code> تليها <code>double</code> تكلّف 7 بايتات فراغًا، بينما <code>double</code> تليها <code>char</code> لا تكلّف شيئًا قبل الـ tail.' },
      { t: 'h3', h: 'القاعدة الذهبية لترتيب الأعضاء' },
      { t: 'p', h: 'رتّب الأعضاء <strong>من الأكبر محاذاة إلى الأصغر</strong> (double ثم int ثم short ثم char). هذا يقلل الفراغات الداخلية غالبًا إلى الصفر، ويبقى الـ tail padding فقط. نادرًا ما يستحق الأمر التضحية بوضوح الكود، لكنه يهم حين تُخزَّن ملايين الكائنات.' },
      { t: 'h3', h: 'Standard-layout و offsetof' },
      { t: 'p', h: 'النوع <span class="en">standard-layout</span> له تخطيط متوقع (متوافق مع C): أعضاؤه غير الساكنة كلها بنفس مستوى الوصول، لا يحتوي <code>virtual</code> ولا أعضاء من نوع مرجع، ولا يخلط أعضاء بيانات بين الـ class وأساسه بطريقة معقدة. تستطيع التحقق وقت الترجمة: <code>static_assert(std::is_standard_layout&lt;T&gt;::value)</code>. استخدام <code>offsetof</code> مع غيره سلوك مشروط ويعطي تحذيرًا (<code>-Winvalid-offsetof</code>).' },
      { t: 'h3', h: 'الـ class الفارغ' },
      { t: 'ul', items: [
        '<code>sizeof</code> لأي class فارغ = <strong>1</strong> على الأقل؛ لأن كل كائن يجب أن يملك عنوانًا مميزًا عن غيره.',
        'عندما يكون العضو الفارغ جزءًا من class آخر يأخذ بايتًا ثم يُحاذى ما بعده، فقد يكلف 4 أو 8 بايتات كاملة.',
        'عند <strong>الوراثة</strong> من class فارغ يستطيع المترجم إلغاء البايت تمامًا (<span class="en">Empty Base Optimization</span>)، وهي مطلوبة في الأنواع standard-layout وتعمل في GCC. هذا سبب كون بعض الـ policy classes بلا كلفة.'
      ]},
      { t: 'h3', h: 'المؤشرات: الكائن مقابل ما يشير إليه' },
      { t: 'p', h: 'العضو المؤشر يشغل <strong>حجم مؤشر فقط</strong> (8 بايتات هنا) مهما كان حجم الشيء الذي يشير إليه. لذلك: <code>sizeof</code> الـ class الذي يحمل <code>int*</code> ثابت، والمصفوفة التي يشير إليها قد تكون بحجم ميغابايت. ينتج عن ذلك فرق جوهري:' },
      { t: 'table', head: ['', 'نسخ سطحي (shallow)', 'نسخ عميق (deep)'], rows: [
        ['ما يُنسخ', 'قيمة المؤشر (العنوان) فقط', 'المؤشر <strong>وما يشير إليه</strong>'],
        ['النتيجة', 'كائنان يشيران لنفس الـ pointee', 'كل كائن له pointee مستقل'],
        ['الخطر', 'تعديل أحدهما يظهر في الآخر، وحذف أحدهما يعلّق الثاني', 'تكلفة نسخ أكبر']
      ]},
      { t: 'p', h: 'النسخ الافتراضي الذي يولّده المترجم <strong>سطحي</strong>. سنعالج هذا بالتفصيل في الوحدة الثالثة (copy constructor) والثامنة (RAII).' },
      { t: 'h3', h: 'تراص الكائنات في المصفوفة' },
      { t: 'p', h: 'في <code>T arr[n]</code> تكون العناصر متلاصقة تمامًا: عنوان العنصر <code>i</code> يساوي عنوان البداية + <code>i * sizeof(T)</code>، ولا فراغ بين العناصر غير الـ padding الداخلي لكل عنصر. الأمر نفسه في <code>std::vector&lt;T&gt;</code> داخل كتلته الديناميكية. لا نطبع العناوين الفعلية لأنها تتغير في كل تشغيل (ASLR)؛ نطبع <strong>الفروق</strong> بينها فقط فهي ثابتة.' },
      { t: 'h3', h: 'الـ vptr: إشارة فقط' },
      { t: 'p', h: 'عندما يحتوي الـ class دوال <code>virtual</code> يضيف المترجم داخل كل كائن مؤشرًا مخفيًا (<span class="en">vptr</span>) إلى جدول دوال، فيكبر الكائن بحجم مؤشر وتتغير محاذاته، ويفقد صفة standard-layout. سنفصّل ذلك في الوحدة السابعة؛ يكفي الآن أن تعلم أن <code>virtual</code> ليست مجانية في الذاكرة.' },
      { t: 'callout', k: 'warn', title: 'لا تفترض، قِس', h: 'استخدم <code>static_assert(sizeof(T) == N)</code> في الأماكن التي يعتمد فيها الكود فعلًا على الحجم (بروتوكولات، ملفات ثنائية). أي منصة مختلفة تكسر الترجمة بدل أن تفسد البيانات بصمت.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm2d-padding', title: 'الـ padding في الذاكرة', cap: 'كل عضو عند عنوان من مضاعفات محاذاته، والفراغات الرمادية هي الثمن؛ إعادة الترتيب تقلّلها.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'sizeof و alignof مع تغيير الترتيب', code: String.raw`#include <iostream>
using namespace std;

struct A { char c; int i; char d; };        // char، int، char
struct B { int i; char c; char d; };        // نفس الأعضاء بترتيب آخر
struct C { char a; double d; char b; };
struct D { double d; char a; char b; };

int main() {
    cout << "A: size=" << sizeof(A) << " align=" << alignof(A) << endl;
    cout << "B: size=" << sizeof(B) << " align=" << alignof(B) << endl;
    cout << "C: size=" << sizeof(C) << " align=" << alignof(C) << endl;
    cout << "D: size=" << sizeof(D) << " align=" << alignof(D) << endl;
}`,
        output: 'A: size=12 align=4\nB: size=8 align=4\nC: size=24 align=8\nD: size=16 align=8',
        steps: ['في <code>A</code>: <code>c</code> عند 0، ثم 3 بايتات فراغ ليبدأ <code>i</code> عند 4، ثم <code>d</code> عند 8، ثم 3 بايتات tail لتصير 12 من مضاعفات 4.', 'في <code>B</code>: <code>i</code> ثم <code>c</code> ثم <code>d</code> متتالية عند 0 و4 و5، والحجم 6 يُقرَّب إلى 8.', 'في <code>C</code> محاذاة <code>double</code> 8 فيُترك 7 بايتات بعد <code>a</code>، و7 أخرى في النهاية: 1+7+8+1+7 = 24.', 'في <code>D</code> تتجاور <code>a</code> و<code>b</code> بعد <code>d</code> ويبقى 6 بايتات tail فقط: 16.'],
        why: 'أعضاء متطابقة تعطي حجمين مختلفين بحسب الترتيب فقط؛ في <code>C</code> مقابل <code>D</code> توفير 33%.',
        notes: ['الأرقام لمنصة 64-bit Linux مع GCC. على منصات أخرى قد تختلف محاذاة <code>double</code> (مثلًا 4 على بعض الأنظمة 32-bit).', 'محاذاة الـ struct هي أكبر محاذاة بين أعضائه (4 في A وB، و8 في C وD).'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'offsetof: أين يقع كل عضو فعلًا؟', code: String.raw`#include <cstddef>
#include <iostream>
#include <type_traits>
using namespace std;

struct Rec  { char tag; int id; short s; double v; char flag; };
struct Fixed { double v; int id; short s; char tag; char flag; };

static_assert(is_standard_layout<Rec>::value, "offsetof needs standard layout");

int main() {
    cout << "tag "  << offsetof(Rec, tag)  << endl;
    cout << "id "   << offsetof(Rec, id)   << endl;
    cout << "s "    << offsetof(Rec, s)    << endl;
    cout << "v "    << offsetof(Rec, v)    << endl;
    cout << "flag " << offsetof(Rec, flag) << endl;
    cout << "size " << sizeof(Rec) << " align " << alignof(Rec) << endl;

    size_t fields = sizeof(char) + sizeof(int) + sizeof(short)
                  + sizeof(double) + sizeof(char);
    cout << "fields " << fields << " padding " << sizeof(Rec) - fields << endl;
    cout << "reordered size " << sizeof(Fixed) << endl;
}`,
        output: 'tag 0\nid 4\ns 8\nv 16\nflag 24\nsize 32 align 8\nfields 16 padding 16\nreordered size 16',
        steps: ['<code>tag</code> عند 0، ثم 3 بايتات فراغ ليبدأ <code>id</code> عند 4 (مضاعف 4).', '<code>s</code> عند 8 وتنتهي عند 10؛ فراغ 6 بايتات حتى 16 ليبدأ <code>double</code> المحاذى على 8.', '<code>flag</code> عند 24 وتنتهي عند 25، ثم 7 بايتات tail ليصير الحجم 32.', 'مجموع الفراغ = 3 + 6 + 7 = 16 بايت، أي نصف الحجم؛ وترتيب أكبر → أصغر يعيد الحجم إلى 16 (مجموع الأعضاء بالضبط).'],
        why: 'offsetof يحوّل الكلام النظري عن الـ padding إلى أرقام تراها بنفسك، ويصلح كاختبار (<code>static_assert</code>) لتخطيط بنية مُرسَلة عبر الشبكة.',
        notes: ['<code>offsetof</code> تحتاج <code>&lt;cstddef&gt;</code> وأنواعًا standard-layout. مع أنواع فيها <code>virtual</code> أو وراثة متعددة تعطي تحذيرًا ونتيجة غير مضمونة.', 'الأعضاء الثلاثة <code>public</code> بلا قسم مختلط، فترتيبها في الذاكرة هو ترتيب التعريف.', '<code>sizeof(Rec) - fields</code> من نوع <code>size_t</code> لذا تُطبع كرقم عادي.'] },
      { t: 'code', level: 'ADVANCED', title: 'الـ class الفارغ، والتداخل، و alignas', code: String.raw`#include <iostream>
using namespace std;

struct Empty {};
struct WithEmpty { Empty e; int x; };      // عضو فارغ داخل class
struct Derived : Empty { int x; };         // وراثة من class فارغ
struct Inner { char c; };
struct Outer { Inner a; int b; Inner c; };
struct alignas(16) Vec3 { float x, y, z; };

int main() {
    Empty e1, e2;
    cout << "Empty: " << sizeof(Empty) << endl;
    cout << "distinct addresses: " << boolalpha << (&e1 != &e2) << endl;
    cout << "WithEmpty: " << sizeof(WithEmpty) << endl;
    cout << "Derived: " << sizeof(Derived) << endl;
    cout << "Outer: size=" << sizeof(Outer) << " align=" << alignof(Outer) << endl;
    cout << "Vec3: size=" << sizeof(Vec3) << " align=" << alignof(Vec3) << endl;
}`,
        output: 'Empty: 1\ndistinct addresses: true\nWithEmpty: 8\nDerived: 4\nOuter: size=12 align=4\nVec3: size=16 align=16',
        steps: ['الـ class الفارغ يشغل بايتًا واحدًا ليكون لكل كائن منه عنوان مختلف، وهذا ما أثبتناه بمقارنة <code>&amp;e1 != &amp;e2</code>.', '<code>WithEmpty</code>: العضو الفارغ يأخذ بايتًا عند 0 ثم يُحاذى <code>int</code> عند 4، فيصير الحجم 8 رغم أن «المحتوى» 4 بايتات.', '<code>Derived</code> يرث من الفارغ فيلغي GCC البايت (Empty Base Optimization) وينتهي الحجم 4.', '<code>Outer</code>: كل <code>Inner</code> حجمه 1 ومحاذاته 1؛ <code>a</code> عند 0، <code>b</code> عند 4، <code>c</code> عند 8، والحجم يُقرَّب من 9 إلى 12.', '<code>alignas(16)</code> يرفع محاذاة <code>Vec3</code> إلى 16، فيقرَّب حجمه من 12 إلى 16.'],
        why: 'هذه الحالات الهامشية تفسر أسئلة مثل «لماذا كلفني هذا العضو الفارغ 4 بايتات؟» وتبيّن أن الوراثة والتداخل يخضعان للقواعد نفسها.',
        notes: ['<code>alignas</code> مفيد مع تعليمات SIMD أو لتفادي مشاركة cache line بين خيوط (false sharing).', 'نتيجة <code>Derived</code> (EBO) متوقعة في GCC وClang؛ المعيار يطلبها في الأنواع standard-layout، لكن تحقق بـ <code>sizeof</code> في مشروعك.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'مصفوفات الكائنات والمؤشرات: فروق العناوين لا العناوين', code: String.raw`#include <cstddef>
#include <iostream>
#include <vector>
using namespace std;

struct Particle { int id; float x, y; char alive; };
struct Buffer   { int* data; size_t n; };

int main() {
    Particle arr[4] = {};
    const char* b0 = reinterpret_cast<const char*>(&arr[0]);
    const char* b3 = reinterpret_cast<const char*>(&arr[3]);

    cout << "sizeof(Particle) = " << sizeof(Particle) << endl;
    cout << "sizeof(arr) = " << sizeof(arr) << endl;
    cout << "byte distance arr[0]->arr[3] = " << (b3 - b0) << endl;
    cout << "element distance = " << (&arr[3] - &arr[0]) << endl;

    vector<Particle> v(4);
    cout << boolalpha;
    cout << "vector contiguous: " << (&v[3] == &v[0] + 3) << endl;

    int storage[3] = {1, 2, 3};
    Buffer a{storage, 3};
    Buffer c = a;                 // نسخ سطحي: ينسخ المؤشر فقط
    c.data[0] = 99;
    cout << "sizeof(Buffer) = " << sizeof(Buffer)
         << ", pointee = " << sizeof(storage) << " bytes" << endl;
    cout << "shared pointee: " << (a.data == c.data)
         << ", a[0] = " << a.data[0] << endl;
}`,
        output: 'sizeof(Particle) = 16\nsizeof(arr) = 64\nbyte distance arr[0]->arr[3] = 48\nelement distance = 3\nvector contiguous: true\nsizeof(Buffer) = 16, pointee = 12 bytes\nshared pointee: true, a[0] = 99',
        steps: ['<code>Particle</code>: 4+4+4+1 = 13 بايتًا، والمحاذاة 4، فيقرَّب الحجم إلى 16 (tail padding). لذا أربعة عناصر = 64 بايتًا بلا فراغ بينها.', 'الفرق بين العنوانين محسوبًا بالبايت (عبر <code>const char*</code>) هو <code>3 * 16 = 48</code>، وبوحدات العناصر هو 3.', 'عناصر <code>vector</code> متجاورة أيضًا داخل كتلة واحدة، فـ <code>&amp;v[3] == &amp;v[0] + 3</code>.', '<code>Buffer</code> يحمل مؤشرًا (8) و<code>size_t</code> (8) فحجمه 16 بغض النظر عن حجم المصفوفة التي يشير إليها (12 بايتًا هنا).', 'نسخ <code>Buffer</code> نسخ المؤشر فقط؛ كتابة <code>c.data[0]</code> غيّرت العنصر الذي يراه <code>a</code> لأن الـ pointee واحد.'],
        why: 'نثبت خصائص التخطيط بأرقام مستقرة بدل طباعة عناوين تتغير كل تشغيل. وكذلك نرى لماذا النسخ الافتراضي لكائن يحمل مؤشرًا قد يكون خطيرًا حين يملك الكائن ذاك الـ pointee.',
        notes: ['حسابات <code>reinterpret_cast</code> إلى <code>const char*</code> للقراءة والقياس مسموحة؛ لا تعدّل الكائنات عبرها.', 'استخدمنا مصفوفة على الـ stack بدل <code>new</code> حتى لا نناقش التحرير هنا؛ المشكلة نفسها تظهر مع الـ heap وتصير أخطر (double delete).', 'قيمة <code>sizeof(Particle) = 16</code> تفترض <code>float</code> بحجم 4 (قياسي على المنصات الشائعة).'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'نفس الأعضاء بترتيبين (64-bit GCC)', head: ['التعريف', 'الحجم', 'الفراغ', 'الملاحظة'], rows: [
        ['<code>char; int; char</code>', '12', '6', 'فراغ داخلي + tail'],
        ['<code>int; char; char</code>', '8', '2', 'tail فقط'],
        ['<code>char; double; char</code>', '24', '14', 'أسوأ ترتيب'],
        ['<code>double; char; char</code>', '16', '6', 'tail فقط']
      ]},
      { t: 'table', cap: 'حجم الكائن مقابل ما يشير إليه', head: ['العضو', 'يدخل في sizeof الكائن؟', 'ملاحظة'], rows: [
        ['<code>int x</code>', 'نعم، 4 بايتات', 'قيمة داخل الكائن'],
        ['<code>int arr[10]</code>', 'نعم، 40 بايتًا', 'مصفوفة مضمّنة'],
        ['<code>int* p</code>', 'نعم، 8 بايتات فقط', 'المؤشر وليس الـ pointee'],
        ['<code>std::vector&lt;int&gt;</code>', 'حجم الـ vector نفسه (ثابت)', 'العناصر في كتلة heap منفصلة'],
        ['دالة عضو', 'لا', 'الدوال تخص الـ class لا الكائن']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'cpu', t: 'محاكاة جسيمات', h: 'ملايين الكائنات في مصفوفة: ترتيب الأعضاء يحدد كم كائنًا يتسع في cache line، فيؤثر مباشرة على السرعة.' },
        { ic: 'code', t: 'بروتوكول شبكة', h: 'رأس الرسالة يجب أن يطابق تخطيطًا ثابتًا؛ تستخدم static_assert على sizeof وoffsetof لتكتشف أي اختلاف في الـ padding.' },
        { ic: 'building', t: 'أنظمة مدمجة', h: 'ذاكرة محدودة: إعادة ترتيب أعضاء struct مستخدم بكثرة توفر بايتات كثيرة.' },
        { ic: 'bank', t: 'مشاركة بيانات مع C', h: 'نمرر standard-layout structs إلى مكتبات C، لأن تخطيطها متوقع ومتوافق.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`struct Header { char type; int length; };
char buffer[5];
// ✗ نفترض أن الحجم 5 وننسخ مباشرة
memcpy(&hdr, buffer, sizeof(Header));`, why: 'حجم <code>Header</code> هنا 8 لا 5 بسبب الـ padding، فالنسخ يقرأ بايتات خارج <code>buffer</code> ويضع القيم في أماكن خاطئة.', right: String.raw`static_assert(sizeof(Header) == 8, "layout changed");
// أو الأسلم: نقرأ الحقول واحدًا واحدًا
hdr.type = buffer[0];
memcpy(&hdr.length, buffer + 1, sizeof(hdr.length));`, avoid: 'لا تفترض أن sizeof يساوي مجموع الحقول؛ تحقق منه بـ static_assert أو تعامل مع الحقول فرديًا.' },
      { t: 'fix', wrong: String.raw`struct P { char c; int i; };
static_assert(sizeof(P) == 5, "packed");    // ✗ ERROR: static assertion failed`, why: 'الحجم الفعلي 8 بسبب 3 بايتات padding بين <code>c</code> و<code>i</code>، فيفشل الـ static_assert وقت الترجمة.', right: String.raw`struct P { char c; int i; };
static_assert(sizeof(P) == 8, "unexpected layout");   // ✓ على منصتنا
static_assert(offsetof(P, i) == 4, "i offset");`, avoid: 'اكتب الحجم المتوقع بعد قياسه، وعامل الفشل كإشارة إلى اختلاف منصة لا كخطأ في الاختبار.' },
      { t: 'fix', wrong: String.raw`struct Buffer { int* data; size_t n; };
Buffer a{new int[3]{1, 2, 3}, 3};
Buffer b = a;          // ✗ نسخ سطحي
delete[] a.data;
b.data[0] = 5;         // ✗ dangling pointer`, why: 'النسخ يشارك الـ pointee. بعد تحرير <code>a.data</code> يصبح <code>b.data</code> يشير إلى ذاكرة محررة، والكتابة فيها سلوك غير معرّف.', right: String.raw`// الحل العملي: اجعل vector يملك البيانات
struct Buffer { std::vector<int> data; };
Buffer a{{1, 2, 3}};
Buffer b = a;          // ✓ نسخ عميق لمحتوى الـ vector`, avoid: 'الكائن الذي يملك موردًا لا يحمل مؤشرًا خامًا إلا بنسخ وهدم مدروسين؛ فضّل vector أو smart pointer.' },
      { t: 'fix', wrong: String.raw`struct Empty {};
static_assert(sizeof(Empty) == 0, "empty is free");   // ✗ ERROR`, why: 'حجم أي كائن لا يقل عن 1، ليكون لكل كائن عنوان مميز.', right: String.raw`static_assert(sizeof(Empty) == 1, "empty class takes a byte");`, avoid: 'لا تعتبر الـ class الفارغ بلا كلفة كعضو؛ إن أردت صفر كلفة فاستخدم الوراثة (EBO).' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'لا تفترض قيم <code>sizeof</code> بين المنصات؛ إن اعتمد كودك عليها فاكتب <code>static_assert</code>.',
        'رتّب أعضاء الـ structs الكثيرة من الأكبر محاذاة إلى الأصغر عندما يهم التوفير، وتجاهله عندما يؤثر على وضوح الكود.',
        'لا تخلط أقسام <code>public</code>/<code>private</code> بين أعضاء البيانات دون داعٍ، فقد يغيّر ذلك ترتيبها وصفة الـ standard-layout.',
        'استخدم <code>offsetof</code> فقط على أنواع standard-layout وتحقق منها بـ <code>std::is_standard_layout</code>.',
        'لا تعتمد على قيمة بايتات الـ padding ولا تقارن الكائنات بـ <code>memcmp</code>.',
        'تذكّر أن العضو المؤشر لا يضم الـ pointee في حجمه؛ حدّد من يملكه ومن يحرّره.',
        'في الاختبارات اطبع فروق العناوين أو الأحجام لا العناوين نفسها.',
        'خزّن الكائنات الصغيرة المتكررة في <code>vector</code> متجاور بدل مؤشرات متفرقة للاستفادة من التراص.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'الكائن مقطع بايتات متصل، وأعضاؤه بترتيب التعريف مع padding يحقق المحاذاة.',
        'محاذاة الـ class هي أكبر محاذاة بين أعضائه، وحجمه من مضاعفاتها (tail padding).',
        'ترتيب الأعضاء من الأكبر للأصغر يقلل الفراغات؛ <code>offsetof</code> يكشف أماكنها.',
        'الـ class الفارغ حجمه 1، وقد يُلغى عند الوراثة منه (EBO).',
        'العضو المؤشر يشغل 8 بايتات فقط، ونسخ الكائن ينسخ المؤشر لا الـ pointee.',
        'عناصر المصفوفة و<code>vector</code> متجاورة: المسافة بين العنصرين = فرق الفهرسين × <code>sizeof</code>.',
        '<code>virtual</code> تضيف vptr مخفيًا للكائن (تفصيل الوحدة السابعة).',
        'أرقامنا لـ 64-bit Linux/GCC؛ قِس ولا تفترض.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'متوسط', q: 'للبنية التالية احسب الحجم (64-bit GCC) ثم أعد ترتيب الأعضاء لتقليله، وأثبت النتيجتين بـ <code>static_assert</code>.',
      code: String.raw`struct Msg { bool ok; double ts; short code; int id; bool last; };`,
      hint: 'ارسم الأعضاء بالترتيب: ok عند 0، ثم ts عند 8، وهكذا. ثم رتّب من الأكبر محاذاة.',
      solution: { h: 'الترتيب الأصلي: ok عند 0، ts عند 8، code عند 16، id عند 20، last عند 24، والحجم 32 (tail 7). بالترتيب الجديد (double، int، short، bool، bool) المجموع 16 بلا فراغ داخلي.', code: String.raw`#include <iostream>
using namespace std;

struct Msg   { bool ok; double ts; short code; int id; bool last; };
struct Msg2  { double ts; int id; short code; bool ok; bool last; };

static_assert(sizeof(Msg)  == 32, "original");
static_assert(sizeof(Msg2) == 16, "reordered");

int main() {
    cout << sizeof(Msg) << " " << sizeof(Msg2) << endl;
}` } },
    { type: 'analysis', level: 'متوسط', q: 'ما ناتج هذه الطباعة ولماذا؟ (64-bit GCC)',
      code: String.raw`struct S { char* name; int n; };
int main() {
    char big[1000];
    S s{big, 1000};
    cout << sizeof(S) << " " << sizeof(big) << " " << sizeof(*s.name);
}`,
      hint: 'ما نوع <code>*s.name</code>؟ وماذا يحمل الـ struct فعلًا؟',
      solution: { h: 'الناتج <code>16 1000 1</code>. الـ struct يحمل مؤشرًا (8) و<code>int</code> (4) + 4 padding = 16، ولا يضم المصفوفة التي يشير إليها. <code>sizeof(big)</code> = 1000، و<code>*s.name</code> هو <code>char</code> واحد = 1.' } },
    { type: 'thinking', level: 'متقدم', q: 'لماذا يبقى <code>sizeof(std::vector&lt;int&gt;)</code> ثابتًا مهما أضفنا عناصر؟ وماذا يعني ذلك لمصفوفة <code>vector&lt;vector&lt;int&gt;&gt;</code> من حيث التراص؟',
      hint: 'ما الذي يخزنه الـ vector داخل كائنه نفسه؟',
      solution: { h: 'الـ vector يحتفظ داخل كائنه بمؤشرات (أو مؤشر وأحجام) إلى كتلة عناصر على الـ heap، فحجم الكائن ثابت (24 بايتًا في libstdc++ على 64-bit) والعناصر خارجه. ولذلك <code>vector&lt;vector&lt;int&gt;&gt;</code> يضع كائنات vector متجاورة، لكن عناصر كل vector داخلي في كتلة منفصلة، فلا تراص بين صفوف مختلفة. لحصول على تراص كامل نستخدم vector واحدًا بحجم rows*cols.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'على 64-bit GCC ما قيمة <code>sizeof</code> للبنية <code>struct { char a; double d; }</code>؟', options: ['9', '12', '16', '8'], answer: 2,
      explain: 'a عند 0، ثم 7 بايتات padding ليبدأ d عند 8 (محاذاة 8)، والحجم 16.',
      wrong: { 0: 'هذا مجموع الحقول بلا padding.', 1: 'لا يوافق أي قاعدة محاذاة هنا.', 3: 'لا يكفي لاحتواء char وdouble معًا.' } },
    { type: 'mcq', q: 'لماذا يُقرَّب حجم الـ class ليصير من مضاعفات محاذاته (tail padding)؟', options: ['لإخفاء الأعضاء الخاصة', 'ليبقى كل عنصر في مصفوفة منه محاذيًا عند وضع العناصر متلاصقة', 'لأن الـ destructor يحتاجها', 'لأن sizeof يجب أن يكون زوجيًا'], answer: 1,
      explain: 'العنصر التالي يبدأ فور انتهاء السابق؛ فلو لم يُقرَّب الحجم لاختلت محاذاة العناصر اللاحقة.',
      wrong: { 0: 'لا علاقة له بمستوى الوصول.', 2: 'الـ destructor لا يؤثر على التخطيط.', 3: 'ليس شرطًا زوجيًا، بل مضاعفًا للمحاذاة.' } },
    { type: 'tf', q: '<code>sizeof</code> لأي class فارغ (بلا أعضاء بيانات) يساوي صفرًا.', answer: false,
      explain: 'الحجم 1 على الأقل ليكون لكل كائن عنوان مميز.' },
    { type: 'tf', q: 'الـ class الذي يحوي <code>int*</code> يزيد حجمه إذا أشار المؤشر إلى مصفوفة أكبر.', answer: false,
      explain: 'المؤشر يشغل حجم مؤشر ثابت (8 على 64-bit) والـ pointee خارج الكائن.' },
    { type: 'predict', q: 'ما الناتج على 64-bit GCC؟', code: String.raw`struct X { char a; int b; char c; };
struct Y { int b; char a; char c; };
int main() {
    cout << sizeof(X) << " " << sizeof(Y);
}`, options: ['12 8', '6 6', '8 8', '12 12'], answer: 0,
      explain: 'في X فراغ بعد a وفراغ نهائي فيصير 12؛ وفي Y يكفي tail واحد: 4+1+1=6 تقرَّب إلى 8.',
      wrong: { 1: 'هذا مجموع الأعضاء بلا padding.', 2: 'X يحتاج فراغًا داخليًا يرفعه إلى 12.', 3: 'Y يرتّب الأعضاء بشكل أفضل.' } },
    { type: 'error', q: 'ما الذي سيحدث عند ترجمة الكود التالي (64-bit GCC)؟', code: String.raw`struct P { char c; int i; };
static_assert(sizeof(P) == 5, "packed");`, options: ['يُترجم بنجاح', 'يفشل الـ static_assert لأن الحجم الفعلي 8 بسبب الـ padding', 'خطأ لأن static_assert لا تعمل مع sizeof', 'يُترجم لكن يطبع تحذيرًا فقط'], answer: 1,
      explain: 'بين c وi ثلاثة بايتات padding، والحجم 8. شرط static_assert خاطئ فتفشل الترجمة.',
      wrong: { 0: 'الشرط خاطئ.', 2: 'sizeof ثابت وقت الترجمة فيصلح.', 3: 'فشل الـ static_assert خطأ لا تحذير.' } },
    { type: 'complete', q: 'أكمل لمعرفة بُعد العضو <code>i</code> داخل <code>P</code> (يتطلب <code>&lt;cstddef&gt;</code>):', code: String.raw`size_t pos = ____(P, i);`, accepted: ['offsetof'], explain: 'الماكرو <code>offsetof(P, i)</code> يعيد موضع العضو بالبايت من بداية الكائن.' },
    { type: 'analysis', q: 'أي ترتيب لأعضاء البنية التالية يعطي أقل حجم (64-bit GCC)؟ الأعضاء: <code>char a; double b; short c; int d;</code>', options: ['a, b, c, d', 'b, d, c, a', 'a, c, d, b', 'c, a, b, d'], answer: 1,
      explain: 'الترتيب الأكبر محاذاة أولًا: b (8) ثم d (4) ثم c (2) ثم a (1) يعطي 15 بايتًا تقرَّب إلى 16 دون فراغات داخلية.',
      wrong: { 0: 'a ثم b يفرض 7 بايتات فراغ أولًا ثم فراغات أخرى: الحجم 24.', 2: 'تنتهي بـ b عند 8 بعد 8 بايتات تقريبًا، فيصير الحجم 16 لكن مع فراغات داخلية لا لزوم لها؛ والترتيب الأفضل هو الأكبر أولًا بلا فراغ داخلي.', 3: 'يبدأ بفراغات داخلية قبل b ثم بعد.' } },
    { type: 'thinking', q: 'كتب زميلك <code>memcmp(&a, &b, sizeof(T))</code> لمقارنة كائنين من نوع فيه padding. ما الخطر؟', options: ['لا خطر إطلاقًا', 'قد يختلف محتوى بايتات الـ padding رغم تساوي كل الأعضاء، فتُرجع المقارنة نتيجة خاطئة', 'memcmp لا تعمل مع structs أبدًا', 'sizeof(T) يُرجع دائمًا 0'], answer: 1,
      explain: 'بايتات الـ padding غير محددة القيمة، وقد تختلف بين كائنين متساويين منطقيًا؛ قارن الأعضاء واحدًا واحدًا أو عرّف operator==.',
      wrong: { 0: 'الخطر حقيقي.', 2: 'تعمل لكنها تقرأ بايتات الـ padding أيضًا.', 3: 'sizeof لا يرجع 0.' } }
  ]
};
