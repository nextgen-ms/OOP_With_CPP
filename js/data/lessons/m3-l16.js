/* Module 03 — Lesson 16: Preventing Unwanted Implicit Conversions */
window.LESSONS['m3-l16'] = {
  ar: 'منع التحويلات الضمنية غير المرغوبة (Preventing Unwanted Implicit Conversions)',
  meta: { min: 50, level: 'متقدم' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'في الدرس السابق أغلقنا باب التحويل الذي يمر عبر constructor الصنف بكلمة <code>explicit</code>. لكن انظر إلى هذا السطر: <code>Counter c(3.9);</code> حيث <code>Counter</code> صنف مصمَّم لعدد صحيح. المترجم لا يرفضه: يحوّل <code>3.9</code> إلى <code>3</code> ويكمل، والكسر <code>0.9</code> يضيع دون إنذار. وهذا التحويل لا علاقة له بـ <code>explicit</code>، فهو تحويل <strong>قياسي</strong> (<span class="en">standard conversion</span>) بين نوعين أساسيين، وبنفس الطريقة يتحول <code>true</code> إلى <code>1</code>، ويصير الحرف <code>\'A\'</code> العدد <code>65</code>.' },
      { t: 'p', h: 'في هذا الدرس نجمع الأدوات التي تمنع هذه التحويلات: <code>= delete</code> على دوال محمّلة بعينها، والقالب المحذوف الذي يلتقط «أي نوع آخر»، وحماية الأقواس المعقوفة من التضييق (<span class="en">narrowing</span>)، و<code>enum class</code> بدل <code>enum</code>، وغلاف الأنواع القوية (<span class="en">strong typedef</span>) لأصنافنا نحن، وأخيرًا <code>explicit</code> على دوال التحويل <code>operator T</code>. الأخطاء التي يعطيها المترجم تظهر في الأمثلة كتعليقات، فالكود معروض للقراءة والتتبع ولا يُشغَّل في الموقع.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'التفريق بين التحويل الذي يمر عبر constructor صنفك وبين التحويل القياسي بين الأنواع الأساسية الذي لا يمنعه <code>explicit</code>.',
        'استعمال <code>= delete</code> على overload محدد لجعل استدعائه خطأ ترجمة.',
        'فهم أن الدالة المحذوفة <strong>تشارك في اختيار الـ overload</strong> ولا تختفي من القائمة، ولماذا يهم هذا.',
        'كتابة constructor أو دالة قالبية محذوفة تلتقط كل نوع غير المطلوب.',
        'معرفة قاعدة التضييق في التهيئة بأقواس معقوفة وما الذي يُرفض وما الذي يُسمح به.',
        'استعمال <code>enum class</code> لمنع تحويل المعدَّدات إلى أعداد وبينها.',
        'بناء غلاف نوع قوي لقيمة خام وفهم لماذا يمنع خلط الوحدات والمعرِّفات.',
        'تعريف <code>operator T</code> وجعله <code>explicit</code> متى ينبغي.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'ما الذي لا يمنعه explicit؟' },
      { t: 'p', h: 'مع الـ constructor <code>Counter(int)</code> تعمل هذه الاستدعاءات كلها، لأن لكل من <code>double</code> و<code>bool</code> و<code>char</code> تحويلًا قياسيًا إلى <code>int</code>. والمترجم يختار الـ constructor الوحيد المتاح ويطبق التحويل. أضفنا هنا <code>explicit</code> ولم يتغير شيء:' },
      { t: 'code', level: 'BASIC', title: 'لا تشغّل هذا: explicit لا يوقف التحويل القياسي', code: String.raw`class Counter {
public:
    explicit Counter(int n);
};

int main() {
    Counter a(3);        // exact match
    Counter b(3.9);      // compiles: double -> int, the 0.9 is lost
    Counter c(true);     // compiles: bool -> int, becomes 1
    Counter d('A');      // compiles: char -> int, becomes 65
}`,
        steps: ['<code>explicit</code> يمنع التحويل <strong>إلى</strong> الصنف من وسيط واحد في الصيغ التي لا تذكر النوع. هنا نكتب <code>Counter</code> صراحة، فالصيغ كلها مسموحة.', 'المشكلة في المرحلة التالية: وسيط الـ constructor نفسه هو <code>int</code>، والمترجم يحوّل <code>double</code> و<code>bool</code> و<code>char</code> إلى <code>int</code> بتحويلات قياسية.', 'لا يعطي المترجم أي خطأ، وقد يعطي تحذيرًا إن طلبته بخيارات مثل <code>-Wconversion</code>.'],
        why: 'الحماية التي تحتاجها هنا مختلفة: ليست «ممنوع بناء الصنف من رقم»، بل «ممنوع بناؤه من <em>هذا النوع</em> من الأرقام». وهذا بالضبط ما تقدمه <code>= delete</code>.',
        notes: ['اختيار الدالة المحمّلة يفضّل المطابقة التامة، ثم الترقية (<span class="en">promotion</span>) مثل <code>char</code> إلى <code>int</code>، ثم التحويل القياسي (<span class="en">conversion</span>) مثل <code>double</code> إلى <code>int</code>. ومعرفة هذا الترتيب أساس هذا الدرس.'] },
      { t: 'h3', h: '= delete على الـ overloads' },
      { t: 'def', term: 'Deleted Function', h: 'دالة (أو constructor) أُعلنت بـ <code>= delete;</code> بدل أن يكون لها جسم. وجودها في الصنف أو في النطاق يجعلها مرشحة للاختيار كأي overload، لكن إن كانت هي الفائزة بالاختيار فالاستدعاء <strong>ينتهي بخطأ ترجمة</strong> بدل أن يختار المترجم دالة أخرى بتحويل.' },
      { t: 'p', h: 'الخدعة أن نحذف الـ overloads التي تصطاد الأنواع التي نريد منعها، فتفوز هي بالمطابقة التامة ثم تُرفض. انظر كيف نمنع الـ <code>double</code> والـ <code>bool</code>:' },
      { t: 'code', level: 'BASIC', title: 'حذف overload لكل نوع ممنوع', code: String.raw`#include <iostream>
using namespace std;

class Counter {
    int n_;
public:
    Counter(int n) : n_(n) { cout << "Counter(" << n_ << ")\n"; }
    Counter(double) = delete;           // exact match for double: chosen, then rejected
    Counter(bool)   = delete;           // exact match for bool
    int value() const { return n_; }
};

int main() {
    Counter a(3);
    Counter b('A');                     // promotion to int beats conversion to double or bool
    Counter c = 7;
    cout << a.value() + b.value() + c.value() << "\n";
    // Counter d(3.9);                  // error: use of deleted function 'Counter::Counter(double)'
    // Counter e(true);                 // error: use of deleted function 'Counter::Counter(bool)'
}`,
        output: "Counter(3)\nCounter(65)\nCounter(7)\n75",
        steps: ['<code>Counter a(3)</code> يطابق <code>Counter(int)</code> تمامًا.', '<code>Counter b(\'A\')</code>: الحرف <code>char</code> يُرقّى إلى <code>int</code> وهي ترقية، وهي أفضل من التحويل إلى <code>double</code> أو <code>bool</code>. فيفوز <code>Counter(int)</code> وتمر القيمة <code>65</code>. هذه ثغرة لم نسدها.', '<code>Counter c = 7</code> تهيئة بالنسخ من <code>int</code> وهي مطابقة تامة.', 'السطران المعلّقان: <code>3.9</code> نوعه <code>double</code> فتفوز <code>Counter(double)</code> المحذوف ويتوقف الترجمة، وكذلك <code>true</code> مع <code>Counter(bool)</code>.'],
        why: 'لو حذفنا الـ constructor المحذوف من القائمة لتحوّل <code>3.9</code> إلى <code>int</code> بصمت. الحذف ليس غيابًا للدالة، بل <em>حضور مقصود</em> يوقف الاستدعاء حين يكون هو الأنسب.',
        notes: ['الرقم <code>65</code> ظهر لأن <code>\'A\'</code> في الجدول الشائع (ASCII) يساوي 65، وهي قيمة يعتمد عليها المثال على الأنظمة الشائعة.', 'ثغرة <code>char</code> نغلقها في القسم التالي بالقالب المحذوف، وهو أعم من كتابة overload لكل نوع.'] },
      { t: 'p', h: 'والحذف لا يقتصر على الـ constructors: أي دالة حرة أو عضو يقبل التحويلات نفسها. هنا دالة تضبط السرعة، ونرفض الكسور والقيم المنطقية:' },
      { t: 'code', level: 'BASIC', title: 'دالة حرة بـ overloads محذوفة', code: String.raw`#include <iostream>
using namespace std;

void setSpeed(int kmh) { cout << "speed " << kmh << " km/h\n"; }
void setSpeed(double) = delete;
void setSpeed(bool)   = delete;

int main() {
    setSpeed(80);
    setSpeed(short(50));        // short -> int is a promotion
    setSpeed('A');              // char  -> int is a promotion
    // setSpeed(60.5);          // error: use of deleted function 'void setSpeed(double)'
    // setSpeed(true);          // error: use of deleted function 'void setSpeed(bool)'
    // setSpeed(3.5f);          // error: float -> double is a promotion, so the deleted double wins
    // setSpeed(5L);            // error: call of overloaded 'setSpeed(long int)' is ambiguous
}`,
        output: "speed 80 km/h\nspeed 50 km/h\nspeed 65 km/h",
        steps: ['القيم <code>80</code> و<code>short(50)</code> و<code>\'A\'</code> تصل إلى <code>setSpeed(int)</code> مطابقة أو ترقية.', '<code>3.5f</code> من النوع <code>float</code> وترقيته إلى <code>double</code> أفضل من تحويله إلى <code>int</code>، فيفوز المحذوف.', '<code>5L</code> من النوع <code>long</code>، وتحويله إلى <code>int</code> و<code>double</code> و<code>bool</code> كلها تحويلات من الرتبة نفسها، فالاستدعاء غامض (<span class="en">ambiguous</span>). والنتيجة خطأ ترجمة أيضًا، لكن برسالة مختلفة.'],
        why: 'هذا يريك أن حذف overloads بأسماء الأنواع صيدٌ غير مضمون: <code>long</code> و<code>unsigned</code> و<code>char</code> و<code>float</code> كلها تتصرف بطرق مختلفة. وهنا تأتي أهمية القالب المحذوف.',
        notes: ['الغموض في <code>5L</code> يمنع الاستدعاء، وهذا كافٍ كنتيجة. لكنه يحدث لأن المترجم لا يستطيع الترجيح، لا لأن أحدًا قصده.'] },
      { t: 'callout', k: 'key', title: 'الفكرة الأساسية', h: 'الدالة المحذوفة تدخل في اختيار الـ overload كغيرها، فإن فازت ظهر خطأ. لذلك لا تنفع الحذف لمنع شيء <em>لا يصل إلى أي overload</em>، ولا يتجنب المترجم الدالة المحذوفة ليختار غيرها.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'القالب المحذوف: التقط كل ما عدا المطلوب' },
      { t: 'p', h: 'بدل كتابة overload محذوف لكل نوع، نكتب <strong>قالبًا</strong> يقبل أي نوع ونحذفه. القاعدة: إن وُجد overload غير قالبي مطابق تمامًا وقالب مطابق تمامًا، فغير القالبي هو الفائز. أما إن كان غير القالبي يحتاج ترقية أو تحويلًا فالقالب هو الفائز لأنه يطابق نوع الوسيط تمامًا، ثم يُرفض الاستدعاء.' },
      { t: 'code', level: 'INTERMEDIATE', title: 'القالب المحذوف لـ constructor ولدالة', code: String.raw`#include <iostream>
using namespace std;

class Id {
    int v_;
public:
    Id(int v) : v_(v) {}
    template <class T> Id(T) = delete;        // every other type
    int value() const { return v_; }
};

void log(int n) { cout << "log " << n << "\n"; }
template <class T> void log(T) = delete;

int main() {
    Id a(5);
    Id b = 9;
    Id c{static_cast<int>(3.9)};              // the cast says: I know it is truncated
    cout << a.value() + b.value() + c.value() << "\n";
    log(4);
    // Id d(5L);              // error: use of deleted function 'Id::Id(T) [with T = long int]'
    // Id e('A');             // error: [with T = char]: the template beats the promotion
    // Id f(true);            // error: [with T = bool]
    // log(2.5);              // error: use of deleted function 'void log(T) [with T = double]'
}`,
        output: "17\nlog 4",
        steps: ['<code>Id a(5)</code> و<code>Id b = 9</code>: الوسيط <code>int</code> ويوجد <code>Id(int)</code> غير قالبي مطابق تمامًا، فيفضَّل على القالب.', '<code>Id c{static_cast&lt;int&gt;(3.9)}</code>: التحويل مكتوب صراحة، فالوسيط صار <code>int</code> وتمر. القيمة <code>3</code>. المجموع <code>5 + 9 + 3 = 17</code>.', '<code>Id d(5L)</code> و<code>Id e(\'A\')</code> و<code>Id f(true)</code>: القالب يطابق <code>long</code> و<code>char</code> و<code>bool</code> تمامًا، فيفوز بدل <code>Id(int)</code> الذي يحتاج تحويلًا أو ترقية، ثم يُرفض لأنه محذوف.'],
        why: 'بهذا الأسلوب تتحول القاعدة من «ممنوع هذه الأنواع» إلى «مسموح <code>int</code> فقط»، والفرق كبير: أي نوع جديد يظهر بعد سنوات، مثل <code>long long</code> أو <code>unsigned</code>، مرفوض تلقائيًا.',
        notes: ['حتى <code>char</code> يُرفض هنا، بخلاف المثال السابق. هذا هو الأسلوب الأقوى.', 'لا يتعارض القالب المحذوف مع <em>copy constructor</em> الصنف: لا يُنشأ منه constructor بوسيط من نوع الصنف نفسه بالقيمة، فنسخ <code>Id</code> يبقى سليمًا.', 'ثمن هذه الخدعة: رسالة الخطأ تذكر القالب ونوع الوسيط، وتحتاج قراءة سطرين لفهمها، لكنها تدل على المشكلة بدقة.'] },
      { t: 'h3', h: 'التهيئة بأقواس معقوفة وقاعدة التضييق' },
      { t: 'def', term: 'Narrowing Conversion', h: 'تحويل ضمني يمكن أن يفقد قيمة: من <code>double</code> إلى <code>int</code>، أو من <code>long</code> إلى <code>int</code> (إن لم يكن ثابتًا يتسع له)، أو من <code>int</code> إلى <code>unsigned char</code> حين لا تتسع القيمة. في التهيئة بأقواس معقوفة <code>T x{v}</code> يُعدّ التضييق مخالفة للمعيار (<span class="en">ill-formed</span>)، بينما التهيئة بأقواس عادية <code>T x(v)</code> تقبله بصمت.' },
      { t: 'p', h: 'القاعدة لا تمنع كل تحويل: ما يُحفظ فيه كل شيء مسموح، وكذلك الثابت الذي يُعرف وقت الترجمة أنه يتسع في النوع الهدف. لذلك تنجح <code>unsigned char e{200}</code> وتفشل <code>unsigned char e{300}</code>. ولاحظ أن <code>g++</code> يعطي <em>خطأ</em> مع الثوابت و<em>تحذيرًا</em> مع المتغيرات (يمكن تحويله إلى خطأ بالخيار <code>-Werror=narrowing</code>)، أما clang فيعطي خطأ في الحالتين.' },
      { t: 'code', level: 'INTERMEDIATE', title: 'أقواس عادية تقص بصمت وأقواس معقوفة تحرس', code: String.raw`#include <iostream>
using namespace std;

struct Level {
    int v;
    Level(int x) : v(x) {}
};

int main() {
    double d = 3.9;
    int big = 300;

    int a(d);                            // 3: the fraction is lost silently
    unsigned char b(big);                // 44: 300 modulo 256
    cout << a << " " << int(b) << "\n";

    int c{7};
    unsigned char e{200};                // constant that fits: allowed
    double f{2};                         // int -> double of a constant that is exact: allowed
    Level l1{7};
    cout << c << " " << int(e) << " " << f << " " << l1.v << "\n";

    Level l3(d);                         // parentheses: accepted, becomes 3
    cout << l3.v << "\n";
    // int g{3.9};                       // error: narrowing conversion of 3.9 from 'double' to 'int'
    // unsigned char h{300};             // error: narrowing conversion of 300 from 'int' to 'unsigned char'
    // Level l2{2.5};                    // error: narrowing conversion of 2.5 from 'double' to 'int'
    // int k{d};                         // ill-formed: g++ warns, clang errors
}`,
        output: "3 44\n7 200 2 7\n3",
        steps: ['<code>int a(d)</code> و<code>unsigned char b(big)</code> بأقواس عادية: لا اعتراض. الأول <code>3</code>، والثاني <code>300</code> modulo <code>256</code> تساوي <code>44</code> (قيمة معرَّفة لأن النوع بلا إشارة).', 'الأسطر ذات الأقواس المعقوفة السليمة تتحقق من أن القيمة تتسع تمامًا في النوع الهدف.', '<code>Level l3(d)</code> تمرر <code>double</code> إلى <code>Level(int)</code> بأقواس عادية فتُقصّ إلى <code>3</code>، ولو كُتبت <code>Level l2{2.5}</code> لُرفضت.', 'التضييق يُفحص أيضًا على وسائط الـ constructor حين يُستدعى بالأقواس المعقوفة، لا على المتغير المُنشأ وحده.'],
        why: 'الأقواس المعقوفة تحوّل كثيرًا من أخطاء الأرقام من وقت التشغيل إلى وقت الترجمة، وهذه أرخص طريقة للحماية. لكنها لا تفيد إن كان الوسيط نفسه يطابق overload بدون تضييق، مثل <code>Counter c{true}</code> (من <code>bool</code> إلى <code>int</code> ليس تضييقًا لأن كل قيمة تتسع).',
        notes: ['من أسباب نصيحة «فضّل <code>{}</code>» في C++ الحديثة: تمنع التضييق وتمنع «أكثر الصيغ إزعاجًا» (<span class="en">most vexing parse</span>).', 'للأنواع التي لها constructor يأخذ <code>std::initializer_list</code> تغيّر الأقواس المعقوفة اختيار الـ constructor أيضًا، وقد لا تريد ذلك في كل الأصناف.'] },
      { t: 'h3', h: 'enum class بدل enum' },
      { t: 'p', h: 'المعدَّد القديم <code>enum</code> يحوّل إلى <code>int</code> تلقائيًا، وأسماؤه تتسرب إلى النطاق المحيط. فيمر <code>Widget w(Blue)</code> بوصفه عددًا بلا تحذير، وتُجمع الألوان كأرقام. أما <code>enum class</code> (المعدَّد المحصور، <span class="en">scoped enumeration</span>) فلا يتحول إلى عدد ولا يُبنى من عدد إلا بـ <code>static_cast</code> صريح، وأسماؤه لا تظهر إلا بعد اسمه: <code>Mode::Fast</code>.' },
      { t: 'code', level: 'INTERMEDIATE', title: 'enum يتسرب أعدادًا و enum class يصرّ على النوع', code: String.raw`#include <iostream>
using namespace std;

enum Color { Red, Green, Blue };
enum class Mode { Fast, Safe };

struct Widget {
    Widget(int size) { cout << "Widget size " << size << "\n"; }
};
struct Gadget {
    explicit Gadget(Mode m) { cout << "Gadget mode " << static_cast<int>(m) << "\n"; }
};

int main() {
    Widget w(Blue);                    // the unscoped enum silently becomes int 2
    int sum = Red + Green + Blue;      // arithmetic on colours: 0 + 1 + 2
    cout << "sum " << sum << "\n";

    Gadget g(Mode::Safe);
    Mode m = Mode::Fast;
    if (m == Mode::Fast) cout << "fast\n";
    Gadget k{m};
    // Gadget h(1);                    // error: no matching function (int is not Mode)
    // Gadget j(Blue);                 // error: Color does not convert to Mode
    // int n = Mode::Safe;             // error: cannot convert 'Mode' to 'int'
    // if (m == 0) {}                  // error: no match for 'operator=='
    // Mode z = 1;                     // error: invalid conversion from 'int' to 'Mode'
}`,
        output: "Widget size 2\nsum 3\nGadget mode 1\nfast\nGadget mode 0",
        steps: ['<code>Blue</code> من <code>enum</code> عادي يتحول إلى <code>int</code> بترقية، فيقبله <code>Widget(int)</code>. لا يعترض أحد على أن اللون صار «مقاسًا».', '<code>Gadget(Mode)</code> يطلب <code>Mode</code> ولا يقبل <code>int</code> ولا <code>Color</code>، وتُرفض الأسطر الأربعة المعلقة.', 'عند الحاجة الفعلية للرقم (مثلًا للطباعة) نكتب <code>static_cast&lt;int&gt;</code>، وهذا يجعل القارئ يعرف أنه خروج مقصود من النوع.', 'المقارنة <code>m == Mode::Fast</code> بين قيمتين من النوع نفسه مسموحة دائمًا.'],
        why: 'لو كانت <code>Mode</code> من <code>enum</code> عادي لقبل <code>Gadget</code> أي رقم أو أي لون. استعمال <code>enum class</code> مع <code>explicit</code> يغلق البابين معًا: لا تحويل من الأعداد، ولا من معدَّدات أخرى.',
        notes: ['في C++11 وما بعدها يمكن تحديد النوع الأساسي: <code>enum class Mode : unsigned char { Fast, Safe };</code> فيصغر حجم المخزَّن.', 'هذا الدرس يقتصر على منع التحويلات. موضوع المعدَّدات نفسه أوسع من هنا.'] },
      { t: 'h3', h: 'الأنواع القوية: غلاف لقيمة خام (Strong Typedef)' },
      { t: 'p', h: '<code>using Meters = int;</code> و<code>using Feet = int;</code> ليستا نوعين مختلفين، بل اسمان للنوع نفسه، فيمرر المترجم أحدهما مكان الآخر بلا اعتراض. الحل أن يكون كل منهما <strong>صنفًا</strong> يلف القيمة، وconstructor صريحًا. وحتى لا نكرر الصنف بعدد الوحدات نكتب قالبًا واحدًا يحمل «وسمًا» (<span class="en">tag</span>) فارغًا يميّز كل نوع عن الآخر. نكتب هذا لأصنافنا نحن، ولا نعدل في أنواع المكتبة القياسية.' },
      { t: 'code', level: 'ADVANCED', title: 'غلاف نوع قوي بوسم فارغ', code: String.raw`#include <iostream>
#include <type_traits>
using namespace std;

template <class Tag>
class Strong {
    int v_;
public:
    explicit Strong(int v) : v_(v) {}
    int get() const { return v_; }
    friend bool operator==(Strong a, Strong b) { return a.v_ == b.v_; }
    friend bool operator<(Strong a, Strong b)  { return a.v_ < b.v_; }
};

struct UserTag {};
struct OrderTag {};
using UserId  = Strong<UserTag>;
using OrderId = Strong<OrderTag>;

void ship(OrderId o, UserId u) {
    cout << "ship order " << o.get() << " to user " << u.get() << "\n";
}

int main() {
    UserId  u(5);
    OrderId o(17);
    ship(o, u);
    cout << boolalpha;
    cout << "same order: " << (o == OrderId(17)) << "\n";
    cout << "int -> UserId: "      << is_convertible<int, UserId>::value << "\n";
    cout << "UserId -> OrderId: "  << is_convertible<UserId, OrderId>::value << "\n";
    cout << "UserId from int(ctor): " << is_constructible<UserId, int>::value << "\n";
    // ship(u, o);           // error: could not convert 'u' from 'UserId' to 'OrderId'
    // ship(17, 5);          // error: could not convert '17' from 'int' to 'OrderId'
    // if (o == u) {}        // error: no match for 'operator=='
}`,
        output: "ship order 17 to user 5\nsame order: true\nint -> UserId: false\nUserId -> OrderId: false\nUserId from int(ctor): true",
        steps: ['<code>Strong&lt;UserTag&gt;</code> و<code>Strong&lt;OrderTag&gt;</code> نوعان منفصلان تمامًا، رغم أنهما يلفّان <code>int</code> وبالكود نفسه. الوسم <code>UserTag</code> لا يحتوي شيئًا، وظيفته الوحيدة أن يُنتج نوعين.', 'الـ constructor صريح، فلا يتحول <code>17</code> ولا <code>5</code> إلى أي منهما بالتحويل الضمني.', 'عامل المقارنة معرَّف لنوعين متطابقين فقط، فلا تُقارَن <code>OrderId</code> مع <code>UserId</code>.', '<code>is_convertible</code> يتحقق وقت الترجمة من غياب التحويلين، و<code>is_constructible</code> يؤكد أن البناء الصريح ما زال ممكنًا.'],
        why: 'ترتيب <code>ship(u, o)</code> بالخطأ كان سينجح لو كانت المعرّفات <code>int</code>، ويرسل الطلب إلى مستخدم خاطئ دون أي تنبيه. الغلاف يحوّل هذا الخطأ إلى خطأ ترجمة بتكلفة صفر في وقت التشغيل، لأن الصنف لا يحمل غير <code>int</code> واحد.',
        notes: ['نكتب الأعمال المطلوبة فقط (<code>==</code> و<code>&lt;</code>). لا نضيف <code>+</code> لمعرّفات لا معنى لجمعها.', 'عندما تحتاج وحدات قابلة للجمع (أطوال مثلًا) تضيف <code>operator+</code> للنوع نفسه فقط، فيمنع جمع <code>Meters</code> مع <code>Feet</code> دون أن ننشئ دوال تحويل بينهما.'] },
      { t: 'h3', h: 'دوال التحويل: operator T و explicit' },
      { t: 'p', h: 'الاتجاه الثاني للتحويل: ليس «من نوع إلى صنفي» بل «من صنفي إلى نوع». الصنف يعرّف <strong>دالة تحويل</strong> (<span class="en">conversion function</span>) بالشكل <code>operator T() const</code>، بلا نوع إرجاع مكتوب. إن كانت ضمنية فلكائن الصنف كل ما للنوع <code>T</code> من عمليات. وإن جعلناها <code>explicit</code> لم تُستعمل إلا مع <code>static_cast</code> أو التهيئة المباشرة (وفي السياقات الشرطية لـ <code>bool</code> كما رأينا في الدرس السابق).' },
      { t: 'code', level: 'ADVANCED', title: 'operator double الضمني مقابل الصريح', code: String.raw`#include <iostream>
using namespace std;

class Temp {
    double d_;
public:
    explicit Temp(double d) : d_(d) {}
    operator double() const { return d_; }                 // implicit
};

class Ratio {
    int n_, d_;
public:
    Ratio(int n, int d) : n_(n), d_(d) {}
    explicit operator double() const { return double(n_) / d_; }   // explicit
};

int main() {
    Temp t(21.5);
    double x = t;                      // implicit conversion
    int n = t;                         // double -> int on top of it: 21
    cout << x << " " << n << " " << t + 1 << " " << (t == 21.5) << "\n";

    Ratio r(1, 4);
    double y = static_cast<double>(r);
    double z(r);                       // direct-initialization may use an explicit conversion function
    cout << y << "\n" << z << "\n";
    // double w = r;                   // error: cannot convert 'Ratio' to 'double' in initialization
    // double s = r + 1;               // error: no match for 'operator+'
    // int m = r;                      // error: cannot convert 'Ratio' to 'int' in initialization
}`,
        output: "21.5 21 22.5 1\n0.25\n0.25",
        steps: ['<code>Temp</code> يتحول إلى <code>double</code> ضمنيًا، ثم قد يُقصّ إلى <code>int</code>: سلسلة من تحويلين قياسيين بعد دالة التحويل. ويدخل <code>t + 1</code> و<code>t == 21.5</code> في عمليات <code>double</code> العادية.', '<code>Ratio</code> لا يتحول إلا بطلب صريح: <code>static_cast&lt;double&gt;(r)</code> أو <code>double z(r)</code>.', 'الأسطر الثلاثة المعلقة هي التهيئة بعلامة <code>=</code> والجمع والتحويل إلى <code>int</code>، وكلها تحتاج تحويلًا ضمنيًا فتُرفض.'],
        why: 'الدالة الضمنية تجعل <code>Temp</code> «عددًا» في كل مكان، حتى حيث لا معنى لذلك (مثلًا تجمع درجة حرارة مع سعر). الدالة الصريحة تسمح بالخروج من النوع عند الحاجة دون أن تسمح بالتسرب.',
        notes: ['هذه قاعدة عملية: ابدأ بـ <code>explicit operator T()</code> دائمًا، وأزل <code>explicit</code> فقط إذا كان صنفك «غلافًا شفافًا» فعلًا.', 'من يحتاج الرقم كثيرًا يضع دالة عضوة باسم واضح مثل <code>toDouble()</code> بدل التحويل.'] }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm3g-conversions', title: 'أي overload يفوز في Counter c(arg)؟', cap: 'الـ constructors المحذوفة تفوز بالمطابقة التامة للنوع الممنوع فيُرفض الاستدعاء، بينما يمر <code>char</code> عبر الترقية إلى <code>int</code> ما لم نسدّ هذه الثغرة.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'مستوى الصوت: نسبة صحيحة ومعدَّد لا يختلط', code: String.raw`#include <iostream>
#include <stdexcept>
#include <string>
using namespace std;

class Percent {
    int v_;
public:
    explicit Percent(int v) : v_(v) {
        if (v < 0 || v > 100)
            throw out_of_range("percent out of range: " + to_string(v));
    }
    template <class T> Percent(T) = delete;          // 0.5, 5L, true, 'x' ... all rejected
    int value() const { return v_; }
};

enum class Channel { Left, Right, Both };

void setVolume(Channel ch, Percent p) {
    cout << "volume ";
    switch (ch) {
        case Channel::Left:  cout << "left";  break;
        case Channel::Right: cout << "right"; break;
        case Channel::Both:  cout << "both";  break;
    }
    cout << " = " << p.value() << "%\n";
}

int main() {
    setVolume(Channel::Both, Percent(40));
    setVolume(Channel::Left, Percent{75});
    // setVolume(Channel::Right, Percent(0.5));    // error: deleted: 0.5 is a fraction, not a percent
    // setVolume(2, Percent(10));                  // error: int is not a Channel
    // setVolume(Percent(10), Channel::Left);      // error: arguments swapped
    // setVolume(Channel::Left, 40);               // error: int is not a Percent
    try {
        setVolume(Channel::Right, Percent(130));
    } catch (const out_of_range& e) {
        cout << "rejected: " << e.what() << "\n";
    }
}`,
        output: "volume both = 40%\nvolume left = 75%\nrejected: percent out of range: 130",
        steps: ['<code>Percent</code> يجمع ثلاث حمايات: <code>explicit</code> يمنع <code>40</code> العارية، والقالب المحذوف يمنع <code>0.5</code> و<code>true</code> وأي نوع غير <code>int</code>، والـ constructor نفسه يتحقق من المدى.', '<code>Channel</code> معدَّد محصور، فلا يُمرَّر رقم مكانه، ولا تتبدل المعاملات دون أن يعترض المترجم.', 'الاستدعاء الأخير يمرّ إلى الـ constructor بقيمة <code>130</code>: النوع صحيح لكن المدى خارج المسموح، فيُرمى الاستثناء قبل أن تبدأ <code>setVolume</code>.'],
        why: 'كل خطأ بُلّغ عنه في وقت مبكر بشكل مختلف: أخطاء <em>النوع</em> (الكسر، الترتيب، الرقم العاري) عند الترجمة، وخطأ <em>القيمة</em> (130) عند التشغيل بالاستثناء. وكل خطأ نمنعه عند الترجمة هو اختبار لا نحتاج أن نكتبه.',
        notes: ['اللجوء إلى القالب المحذوف مع <code>explicit</code> يعني أن <code>Percent(40)</code> وحدها تعمل، وأن <code>Percent p = 40;</code> مرفوضة أيضًا.', 'من يريد قبول الكسور بشكل صريح يضيف دالة مصنِّعة بالاسم، مثل <code>Percent::fromFraction(0.5)</code>، فيكتب المعنى في الاسم.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'لا تشغّل هذا: أي أنواع تصل إلى أي overload؟', code: String.raw`struct K {
    K(int);
    K(long);
    K(double) = delete;
};

int main() {
    K a(1);               // exact int
    K b(2L);              // exact long
    K c('x');             // char -> int is a promotion: int
    K d(short(3));        // short -> int is a promotion: int
    // K e(1.5f);         // float -> double is a promotion: the deleted double wins
    // K f(1u);           // unsigned -> int, long, double: all conversions: ambiguous
    // K g(2.5);          // exact double: deleted
}`,
        steps: ['القاعدة: مطابقة تامة، ثم ترقية، ثم تحويل. التحويلات التي من الرتبة نفسها تُنتج غموضًا ما لم يمنع القالب ذلك.', '<code>float</code> ترقيته الوحيدة إلى <code>double</code>، لهذا يفوز المحذوف رغم أن المبرمج كان يظن أن الكسر القصير مختلف عن الطويل.', 'لحماية شاملة نبدّل الـ overloads المحذوفة المتفرقة بقالب واحد محذوف كما في القسم السابق.'],
        why: 'هذه مراجعة سريعة ليقرأ المبرمج السطور ويحدد أي overload سيُختار قبل أن يضغط زر الترجمة.',
        notes: ['الخطأ <em>الغامض</em> و<em>المحذوف</em> كلاهما يوقفان الترجمة، لكن مصدرهما مختلف: الأول لا ترجيح، والثاني ترجيح انتهى بدالة ممنوعة.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'أدوات منع التحويل غير المرغوب: ما تمنعه وما تتركه', head: ['الأداة', 'ما الذي تمنعه', 'ما الذي لا تمنعه'], rows: [
        ['<code>explicit</code> على constructor', 'التحويل الضمني من النوع إلى صنفك (<code>T x = 5</code>، وسيط، <code>return</code>)', 'التحويلات القياسية بين الأنواع الأساسية داخل الـ constructor (<code>3.9</code> إلى <code>int</code>)'],
        ['<code>= delete</code> على overload محدد', 'أنواعًا بعينها (<code>double</code> و<code>bool</code>)، بأن يفوز المحذوف', 'الأنواع التي لم تحذفها: <code>long</code> قد يُحدث غموضًا و<code>char</code> يمر ترقية'],
        ['قالب محذوف <code>template&lt;class T&gt; ... = delete</code>', 'كل نوع عدا الذي كتبته غير قالبي', 'ما يطابقه الـ overload غير القالبي مطابقة تامة'],
        ['تهيئة بأقواس معقوفة <code>{}</code>', 'التضييق (<code>double</code> إلى <code>int</code>، ثابت لا يتسع)', 'التحويلات التي لا تفقد قيمة (<code>bool</code> إلى <code>int</code>)، وقد تعطي <code>g++</code> تحذيرًا للمتغيرات بدل خطأ'],
        ['<code>enum class</code>', 'التحويل الضمني إلى <code>int</code> ومن <code>int</code> وبين المعدَّدات', 'الخروج بـ <code>static_cast</code> الصريح'],
        ['غلاف نوع قوي', 'خلط معرّفين أو وحدتين من القيمة الخام نفسها', 'الأخطاء داخل القيمة (مدى، قيمة سالبة) إلا بالتحقق في الـ constructor'],
        ['<code>explicit operator T</code>', 'تحول الكائن ضمنيًا إلى <code>T</code> وانتقاله لعمليات <code>T</code>', 'الاستعمال في سياقات <code>bool</code> الشرطية، و<code>static_cast</code>']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'bank', t: 'مبالغ ونسب مئوية', h: 'صنف <code>Percent</code> بـ <code>int</code> فقط يمنع أن يكتب أحدهم <code>0.5</code> وهو يقصد النصف، أو <code>true</code> ظنًا أنها 100%. الفرق بين «50» و«0.5» يظهر كخطأ ترجمة.' },
        { ic: 'network', t: 'معرّفات الكيانات', h: 'معرّف المستخدم ومعرّف الطلب وكلاهما رقم. غلاف نوع قوي لكل منهما يمنع تبديل ترتيب معاملات <code>ship(order, user)</code> دون أن ينتبه أحد.' },
        { ic: 'cpu', t: 'حالات وأوضاع', h: 'أوضاع الجهاز والقنوات والألوان تُكتب كـ <code>enum class</code>، فلا يُمرَّر رقم أو لون مكان وضع التشغيل.' },
        { ic: 'shapes', t: 'مكتبات رياضية', h: 'صنف المتجه أو الكسر قد يبقي التحويلات الضمنية مقصودة، لكن دوال التحويل منه إلى <code>double</code> تُجعل صريحة حتى لا يصير المتجه «رقمًا» في كل عملية.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Seats {
public:
    explicit Seats(int n);
};

Seats s(2.5);     // ✗ يُترجم: يصير 2`, why: 'ظن الكاتب أن <code>explicit</code> يكفي. لكنه يحمي من التحويل إلى <code>Seats</code> فقط، أما وسيط الـ constructor فيقبل <code>double</code> بتحويل قياسي يقص الكسر بصمت.', right: String.raw`class Seats {
public:
    explicit Seats(int n);
    template <class T> Seats(T) = delete;     // ✓
};

Seats s(2.5);     // ✗ خطأ ترجمة: الدالة المحذوفة
Seats t(40);      // ✓`, avoid: 'اجمع <code>explicit</code> مع القالب المحذوف حين يكون نوع الوسيط جزءًا من العقد.' },
      { t: 'fix', wrong: String.raw`void setSpeed(int kmh);
void setSpeed(double) = delete;

setSpeed('A');     // ✗ يمر: char يُرقّى إلى int
setSpeed(3.5f);    // ✗ مرفوض لأن float يُرقّى إلى double`, why: 'حذف نوع واحد لا يسدّ الأنواع المجاورة. <code>char</code> يُرقّى إلى <code>int</code> فيمر، و<code>float</code> يُرقّى إلى <code>double</code> فيُرفض بدلًا مما يفترضه الكاتب.', right: String.raw`void setSpeed(int kmh);
template <class T> void setSpeed(T) = delete;   // ✓ كل ما عدا int مرفوض

setSpeed(80);       // ✓
// setSpeed('A');   // خطأ: T = char`, avoid: 'لا تعتمد على حذف overloads بأسماء أنواع محددة، واجعل القالب هو المعيار.' },
      { t: 'fix', wrong: String.raw`enum Mode { Fast, Safe };
struct Gadget {
    explicit Gadget(Mode m);
};

Gadget g(1);     // ✗ خطأ ترجمة، لكن:
int x = Safe;    // ✗ يُترجم: المعدَّد يصير int
Mode m = Fast;
if (m == 5) {}   // ✗ يُترجم: مقارنة بلا معنى`, why: 'المعدَّد العادي يتحول إلى <code>int</code> ضمنيًا، فتُقارَن قيمه بأعداد وتُجمع وتُمرَّر لدوال تتوقع أعدادًا. أسماؤه أيضًا تتسرب إلى النطاق وقد تتعارض مع أسماء أخرى.', right: String.raw`enum class Mode { Fast, Safe };
struct Gadget {
    explicit Gadget(Mode m);
};

Gadget g(Mode::Safe);              // ✓
int x = static_cast<int>(Mode::Safe);   // ✓ خروج مقصود`, avoid: 'اكتب <code>enum class</code> افتراضيًا، واستعمل <code>enum</code> القديم فقط حين تحتاج التحويل الضمني فعلًا.' },
      { t: 'fix', wrong: String.raw`using UserId  = int;
using OrderId = int;

void ship(OrderId o, UserId u);
ship(user, order);     // ✗ يُترجم: كلاهما int`, why: '<code>using</code> يعطي اسمًا آخر للنوع نفسه ولا يصنع نوعًا جديدًا. لذلك لا يستطيع المترجم أن يميّز بين المعرّفين، والخطأ يظهر في وقت التشغيل أو لا يظهر أبدًا.', right: String.raw`template <class Tag>
class Strong {
    int v_;
public:
    explicit Strong(int v) : v_(v) {}
    int get() const { return v_; }
};
struct UserTag {};
struct OrderTag {};
using UserId  = Strong<UserTag>;
using OrderId = Strong<OrderTag>;

ship(user, order);     // ✗ خطأ ترجمة: أنواع مختلفة`, avoid: 'استعمل <code>using</code> للاختصار فقط. وللحماية من الخلط اصنع صنفًا.' },
      { t: 'fix', wrong: String.raw`class Meter {
    double v_;
public:
    explicit Meter(double v) : v_(v) {}
    operator double() const { return v_; }   // ✗ ضمنية
};

Meter a(3), b(5);
bool same = (a == b);       // يُترجم: يقارن double
double avg = (a + b) / 2;   // يُترجم أيضًا
int n = a;                  // يُترجم: 3`, why: 'الدالة الضمنية تجعل <code>Meter</code> مرشحًا لكل عمليات <code>double</code> وللتحويل بعدها إلى <code>int</code>. صارت أي دالة تأخذ رقمًا تقبل <code>Meter</code>.', right: String.raw`class Meter {
    double v_;
public:
    explicit Meter(double v) : v_(v) {}
    explicit operator double() const { return v_; }   // ✓
};

Meter a(3);
double d = static_cast<double>(a);   // ✓ خروج مقصود
// int n = a;                        // خطأ ترجمة`, avoid: 'اجعل كل <code>operator T</code> صريحًا، وأزل <code>explicit</code> فقط بعد دراسة مقصودة.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'اكتب <code>explicit</code> على constructors الوسيط الواحد أولًا، ثم اسأل: هل يقبل الـ constructor أنواعًا أساسية لا أريدها؟ إن نعم فأضف القالب المحذوف.',
        'فضّل قالبًا محذوفًا واحدًا على قائمة طويلة من الـ overloads المحذوفة، فالقائمة تنسى <code>long</code> و<code>char</code> و<code>float</code> وأخواتها.',
        'تذكّر أن الدالة المحذوفة تشارك في الاختيار: وضع <code>= delete</code> على دالة لا يصل إليها أي استدعاء لا يفيد.',
        'اكتب التهيئة بأقواس معقوفة <code>{}</code> للقيم الرقمية، فتمنع التضييق في الثوابت، ويمكنك تحويل التحذير إلى خطأ بخيارات الترجمة مثل <code>-Werror=narrowing</code>.',
        'استبدل <code>enum</code> القديم بـ <code>enum class</code> إلا عند الحاجة الحقيقية للتحويل الضمني.',
        'لا تستعمل <code>using</code> لتمييز المعرّفات والوحدات، واصنع أنواعًا قوية بالوسم الفارغ لأصنافك.',
        'ابدأ كل <code>operator T</code> بـ <code>explicit</code>. وإن كان الاستعمال شائعًا فاكتب دالة عضوة باسم واضح (<code>toDouble()</code>).',
        'جرّب في ملف اختبار الأسطر التي يجب أن ترفضها (<code>is_convertible</code> و<code>static_assert</code>) كي لا يفتح أحد الباب لاحقًا بتعديل عابر.',
        'لا تحذف الحماية لتسكت رسالة خطأ. اكتب التحويل الذي تقصده صراحة بـ <code>static_cast</code> أو بدالة مصنِّعة باسم واضح.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        '<code>explicit</code> يمنع التحويل إلى صنفك، لكنه لا يمنع التحويلات القياسية لوسيط الـ constructor (<code>double</code> إلى <code>int</code>، <code>bool</code> إلى <code>int</code>، <code>char</code> إلى <code>int</code>).',
        '<code>= delete</code> يجعل overload محددًا خطأ ترجمة، ولكن الدالة المحذوفة تبقى مرشحة: إن فازت بالاختيار فُرض الخطأ.',
        'ترتيب الاختيار: مطابقة تامة، ثم ترقية، ثم تحويل. لذلك يمر <code>char</code> إلى <code>int</code> ويُرفض <code>float</code> مع <code>double</code> المحذوف.',
        'القالب المحذوف يلتقط كل نوع لا يطابقه الـ overload غير القالبي مطابقة تامة، وهو أقوى من تعداد الأنواع.',
        'التهيئة بأقواس معقوفة تمنع التضييق: ثوابت لا تتسع تعطي خطأ، والمتغيرات تعطي خطأ في clang وتحذيرًا في <code>g++</code>.',
        '<code>enum class</code> لا يتحول ضمنيًا من أو إلى الأعداد، ويحتاج <code>static_cast</code> للخروج.',
        'غلاف النوع القوي (قالب بوسم فارغ وconstructor صريح) يجعل المعرّفات والوحدات أنواعًا منفصلة بلا تكلفة تشغيل.',
        '<code>explicit operator T</code> يسمح بـ <code>static_cast</code> والتهيئة المباشرة، ويمنع تسرب الكائن إلى عمليات <code>T</code>.'
      ]}
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'أنهينا الأدوات التي تغلق أبواب التحويل غير المقصود. صار عندنا صنف يبنى بصيغ واضحة، ويرفض الأنواع الخاطئة، ولا يتسرب خارجًا بغير إذن. في الدرس القادم نجمع ما تعلمناه في الوحدة كلها (<span class="en">Constructors and Destructors</span>) في مشاريع صغيرة: <strong>تطبيقات عملية</strong> (<span class="en">Practical Applications</span>) نصمم فيها أصنافًا تملك موارد، ونختار فيها بين الـ constructors المختلفة، وننظم الهدم والتحويلات معًا.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب الصنف <code>Seats</code> بـ constructor <code>Seats(int n)</code> يطبع <code>seats = n</code>، واحذف <code>Seats(double)</code> و<code>Seats(bool)</code>. أنشئ <code>Seats a(40);</code> و<code>Seats b(short(12));</code> واذكر الناتج. ثم قل أي سطور تُرفض من: <code>Seats(3.5)</code> و<code>Seats(true)</code> و<code>Seats(\'A\')</code>، ولماذا يمر الأخير؟',
      hint: 'للمقارنة بين الأنواع: مطابقة تامة، ثم ترقية، ثم تحويل. ما نتيجة ترقية <code>char</code>؟',
      solution: { h: 'الناتج: <code>seats = 40</code> ثم <code>seats = 12</code>. يُرفض <code>Seats(3.5)</code> (يفوز <code>Seats(double)</code> المحذوف) و<code>Seats(true)</code> (يفوز <code>Seats(bool)</code> المحذوف). أما <code>Seats(\'A\')</code> فيمر بقيمة <code>65</code> لأن <code>char</code> يُرقّى إلى <code>int</code>، والترقية أفضل من التحويل إلى <code>double</code> أو <code>bool</code>.', code: String.raw`#include <iostream>
using namespace std;

class Seats {
public:
    Seats(int n) { cout << "seats = " << n << "\n"; }
    Seats(double) = delete;
    Seats(bool)   = delete;
};

int main() {
    Seats a(40);
    Seats b(short(12));
    // Seats c(3.5);     // error: use of deleted function 'Seats::Seats(double)'
    // Seats d(true);    // error: use of deleted function 'Seats::Seats(bool)'
    // Seats e('A');     // compiles: promotion to int, prints seats = 65
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'عرّف <code>enum class Dir { Up, Down };</code> ودالة <code>int step(Dir d)</code> تُرجع <code>+1</code> للأعلى و<code>-1</code> للأسفل. احسب مجموع <code>step(Dir::Up) + step(Dir::Up) + step(Dir::Down)</code> واطبعه، واطبع كذلك العدد الأساسي لـ <code>Dir::Down</code> بـ <code>static_cast</code>. ثم اشرح لماذا يُرفض <code>step(0)</code> وكذلك <code>int n = Dir::Up;</code>.',
      hint: 'المعدَّد المحصور لا يتحول ضمنيًا إلى <code>int</code> ولا يُبنى من <code>int</code> بدون cast.',
      solution: { h: 'الناتج: <code>net = 1</code> ثم <code>Down = 1</code>. الاستدعاء <code>step(0)</code> مرفوض لأن العدد لا يتحول ضمنيًا إلى <code>Dir</code>. والسطر <code>int n = Dir::Up;</code> مرفوض لأن <code>Dir</code> المحصور لا يتحول ضمنيًا إلى <code>int</code>. الخروج الوحيد هو <code>static_cast</code> الصريح.', code: String.raw`#include <iostream>
using namespace std;

enum class Dir { Up, Down };

int step(Dir d) { return d == Dir::Up ? 1 : -1; }

int main() {
    int net = step(Dir::Up) + step(Dir::Up) + step(Dir::Down);
    cout << "net = " << net << "\n";
    cout << "Down = " << static_cast<int>(Dir::Down) << "\n";
    // step(0);              // error: cannot convert 'int' to 'Dir'
    // int n = Dir::Up;      // error: cannot convert 'Dir' to 'int' in initialization
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'اكتب القالب <code>Id&lt;Tag&gt;</code> بعضو <code>int</code> وconstructor صريح و<code>get()</code> و<code>operator==</code> صديقًا لنوعين متطابقين. عرّف <code>UserId</code> و<code>OrderId</code> بوسمين فارغين. اكتب <code>void show(OrderId o, UserId u)</code> تطبع <code>order 17 owned by user 5</code>، واطبع نتيجة <code>OrderId(17) == OrderId(17)</code> بـ <code>boolalpha</code>. ثم اشرح لماذا يُرفض <code>show(UserId(5), OrderId(17))</code>.',
      hint: 'الصنفان مختلفان لأن الوسم مختلف، ولا يوجد أي تحويل بينهما.',
      solution: { h: 'الناتج: <code>order 17 owned by user 5</code> ثم <code>true</code>. المعاملان المتبدلان مرفوضان لأن <code>UserId</code> و<code>OrderId</code> نوعان منفصلان (<code>Id&lt;UserTag&gt;</code> و<code>Id&lt;OrderTag&gt;</code>) ولا يوجد constructor أو دالة تحويل بينهما، والـ constructor الصريح لا يُستعمل في التحويلات الضمنية.', code: String.raw`#include <iostream>
using namespace std;

template <class Tag>
class Id {
    int v_;
public:
    explicit Id(int v) : v_(v) {}
    int get() const { return v_; }
    friend bool operator==(Id a, Id b) { return a.v_ == b.v_; }
};

struct UserTag {};
struct OrderTag {};
using UserId  = Id<UserTag>;
using OrderId = Id<OrderTag>;

void show(OrderId o, UserId u) {
    cout << "order " << o.get() << " owned by user " << u.get() << "\n";
}

int main() {
    show(OrderId(17), UserId(5));
    cout << boolalpha << (OrderId(17) == OrderId(17)) << "\n";
    // show(UserId(5), OrderId(17));   // error: could not convert 'UserId' to 'OrderId'
}` } }
  ],
  quiz: [
    { type: 'mcq', q: 'ماذا يحدث عند استدعاء <code>f(2.5)</code> إذا كان لدينا <code>void f(int);</code> و<code>void f(double) = delete;</code>؟',
      options: ['يُختار <code>f(int)</code> وتُقصّ القيمة إلى 2', 'يفوز <code>f(double)</code> المحذوف فيتوقف الترجمة بخطأ', 'يُتجاهل المحذوف ويُنفَّذ <code>f(int)</code> بتحذير', 'الاستدعاء غامض دائمًا'], answer: 1,
      explain: 'الدالة المحذوفة تشارك في اختيار الـ overload. وللقيمة <code>2.5</code> من النوع <code>double</code> مطابقة تامة مع <code>f(double)</code>، فتفوز، ثم يرفض المترجم الاستدعاء لأنها محذوفة.',
      wrong: { 0: 'هذا ما كان سيحدث لو لم نحذف الـ overload.', 2: 'المحذوف لا يُتجاهل، بل يُختار ثم يُرفض.', 3: 'لا غموض: <code>f(double)</code> مطابقة تامة.' } },
    { type: 'mcq', q: 'أي سطر مخالف للمعيار (تضييق)؟ علمًا بأن <code>double d = 1.5;</code>',
      options: ['<code>int a(d);</code>', '<code>int b{d};</code>', '<code>int c = d;</code>', '<code>int e = static_cast&lt;int&gt;(d);</code>'], answer: 1,
      explain: 'التهيئة بأقواس معقوفة تمنع التضييق من <code>double</code> إلى <code>int</code>. (يعطي <code>g++</code> تحذيرًا لمتغير غير ثابت بدل خطأ، لكن الصيغة مخالفة للمعيار.) الصيغ الأخرى تقبل التحويل أو تكتبه صراحة.',
      wrong: { 0: 'الأقواس العادية تقبل التحويل بصمت.', 2: 'التهيئة بعلامة <code>=</code> تقبل التحويل القياسي، ولو خسرت الكسر.', 3: 'التحويل مكتوب صراحة فهو مقبول.' } },
    { type: 'tf', q: 'الدالة المعلنة بـ <code>= delete</code> تُحذف من قائمة المرشحين عند الاستدعاء، فيختار المترجم أقرب دالة أخرى.', answer: false,
      explain: 'الدالة المحذوفة تبقى مرشحة. وإن كانت هي الأنسب فاز بها الاختيار، ويصير الاستدعاء خطأ ترجمة. وهذا ما يجعل الحذف وسيلة منع فعالة.' },
    { type: 'tf', q: 'قيم <code>enum class</code> تتحول ضمنيًا إلى <code>int</code> عند الحاجة، مثل المعدَّد العادي.', answer: false,
      explain: 'هذا الفرق الأساسي: المعدَّد المحصور لا يتحول ضمنيًا إلى أي نوع عددي، ولا يُبنى من عدد. نحتاج <code>static_cast</code> في الاتجاهين.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`#include <iostream>
using namespace std;

struct K {
    K(int)    { cout << "int "; }
    K(long)   { cout << "long "; }
    K(double) = delete;
};

int main() {
    K a(1);
    K b(2L);
    K c('x');
    K d(short(3));
    cout << endl;
}`,
      options: ['int long int int', 'int long long int', 'int long int long', 'لا يُترجم'], answer: 0,
      explain: '<code>1</code> يطابق <code>K(int)</code>. <code>2L</code> يطابق <code>K(long)</code>. الحرف <code>\'x\'</code> يُرقّى إلى <code>int</code>، والترقية أفضل من التحويل إلى <code>long</code> أو <code>double</code>. وكذلك <code>short(3)</code> يُرقّى إلى <code>int</code>. لا يفوز المحذوف في أي استدعاء، فيُترجم الكود.',
      wrong: { 1: 'الحرف يُرقّى إلى <code>int</code>، وليس تحويلًا إلى <code>long</code>.', 2: '<code>short</code> أيضًا يُرقّى إلى <code>int</code>.', 3: 'المحذوف <code>K(double)</code> لا يفوز بأي استدعاء هنا، فلا خطأ.' } },
    { type: 'error', q: 'ما سبب فشل ترجمة هذا الكود؟', code: String.raw`class Temp {
public:
    Temp(int d);
    Temp(double) = delete;
};

int main() {
    Temp t(21.5);
}`,
      options: ['لأن <code>Temp(int)</code> غير صريح', 'لأن <code>21.5</code> نوعه <code>double</code> فيفوز الـ constructor المحذوف بالاختيار', 'لأن الـ constructor المحذوف يحتاج جسمًا', 'لأن <code>21.5</code> يتحول إلى <code>int</code> بتضييق ممنوع'], answer: 1,
      explain: 'للقيمة <code>21.5</code> مطابقة تامة مع <code>Temp(double)</code>، فهو الفائز، وهو محذوف، فيتوقف الترجمة برسالة «use of deleted function».',
      wrong: { 0: 'كون الـ constructor غير صريح لا يسبب خطأ هنا.', 2: 'الدالة المحذوفة لا جسم لها بالتعريف.', 3: 'الأقواس هنا عادية، والتضييق يخص الأقواس المعقوفة، وهو ليس السبب.' } },
    { type: 'complete', q: 'أكمل التعريف حتى يُرفض بناء <code>Counter</code> من <code>double</code> عند الترجمة.', code: 'class Counter {\npublic:\n    Counter(int n);\n    Counter(double) ________;\n};', accepted: ['= delete', '=delete'],
      explain: 'الكتابة <code>= delete</code> بعد قائمة المعاملات تجعل الـ constructor محذوفًا، فإن فاز بالاختيار توقف الترجمة.' },
    { type: 'analysis', q: 'علمًا بأن <code>struct K { K(int); K(double) = delete; };</code> أي الأسطر التالية فقط يفشل في الترجمة؟<br><code>(1) K a(1);</code><br><code>(2) K b(\'c\');</code><br><code>(3) K c(1.5f);</code><br><code>(4) K d(true);</code>',
      options: ['السطر (3) فقط', 'السطران (2) و(3)', 'السطران (3) و(4)', 'السطران (1) و(3)'], answer: 0,
      explain: 'الحرف <code>char</code> و<code>bool</code> يُرقّيان إلى <code>int</code>، فيفوز <code>K(int)</code> في (2) و(4). أما <code>float</code> فترقيته إلى <code>double</code>، وهي أفضل من تحويله إلى <code>int</code>، فيفوز المحذوف في (3). والسطر (1) مطابقة تامة.',
      wrong: { 1: 'الحرف يُرقّى إلى <code>int</code>، فلا يفوز المحذوف.', 2: '<code>bool</code> يُرقّى إلى <code>int</code> أيضًا وهو أفضل من تحويله إلى <code>double</code>.', 3: 'السطر (1) مطابقة تامة مع <code>K(int)</code>.' } },
    { type: 'thinking', q: 'لماذا لا يمنع القالب المحذوف <code>template&lt;class T&gt; Id(T) = delete;</code> الاستدعاء <code>Id a(5);</code> حين يوجد أيضًا <code>Id(int)</code>؟',
      options: ['لأن القوالب لا تدخل في اختيار الـ overload', 'لأن overload غير القالبي المطابق تمامًا يُفضَّل على القالب حين تتساوى المطابقة', 'لأن <code>5</code> تتحول إلى <code>T</code> بأفضل من تحويلها إلى <code>int</code>', 'لأن المترجم يتجاهل كل ما هو محذوف'], answer: 1,
      explain: 'إن تساوت رتبة المطابقة بين دالة غير قالبية وتخصيص من قالب، فُضِّلت غير القالبية. فتفوز <code>Id(int)</code> مع <code>5</code>، ويفوز القالب مع كل نوع آخر لأنه يطابقه تمامًا بينما <code>Id(int)</code> يحتاج ترقية أو تحويلًا.',
      wrong: { 0: 'القوالب تشارك في الاختيار كأي overload.', 2: 'كلاهما مطابقة تامة، والترجيح للدالة غير القالبية.', 3: 'المحذوف يشارك في الاختيار ولا يُتجاهل.' } }
  ]
};
