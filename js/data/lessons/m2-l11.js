/* Module 02 — Lesson 11: Multiple Objects */
window.LESSONS['m2-l11'] = {
  ar: 'التعامل مع كائنات متعددة: مصفوفات وvector والفرز والبحث',
  meta: { min: 35, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'كل ما كتبناه حتى الآن يدور حول كائن أو اثنين. لكن البرامج الحقيقية تدير <strong>عشرات وآلاف الكائنات</strong>: طلاب في فصل، منتجات في متجر، رسائل في صندوق بريد. هنا يظهر سؤالان: كيف نخزنها؟ وكيف نتعامل مع المجموعة كمجموعة: نمرّ عليها، نرتبها، نبحث فيها، نقارن بين عناصرها؟' },
      { t: 'p', h: 'سنستخدم المصفوفات و<code>std::vector</code> والمؤشرات، ونركز على ما يخطئ فيه المبتدئون: <strong>نسخ الكائنات بالخطأ في الحلقات</strong>، ومؤشرات تتحول إلى عناوين ميتة بعد نمو الـ vector، وتعريف «أصغر» بين كائنات. ثم نتعلم أداتين قياسيتين تغنيان عن آلاف الأسطر: <code>std::sort</code> مع <span class="en">lambda</span> لترتيب أي مجموعة حسب أي عضو، و<code>std::find_if</code> للبحث بأي شرط.' },
      { t: 'callout', k: 'key', title: 'الفكرة المحورية', h: 'كل كائن في المجموعة له <strong>حالته المستقلة</strong>: تعديل <code>v[0]</code> لا يؤثر في <code>v[1]</code>. ومعظم أخطاء المجموعات سببها أنك تعدّل <strong>نسخة</strong> ظنًا أنها الأصل.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'إنشاء مصفوفة كائنات وvector كائنات، وفهم متى تُستدعى الـ constructors (الافتراضي مقابل ذي المعاملات).',
        'المرور على المجموعة بحلقة range-for باستخدام <code>auto&amp;</code> و<code>const auto&amp;</code> وتجنب النسخ غير المقصود.',
        'إثبات أن حالة كل كائن مستقلة، وأن النسخ ينتج كائنًا منفصلًا.',
        'مقارنة الكائنات بدوال واضحة (<code>sameAs</code>) أو بـ <code>operator==</code> بدل مقارنة عناوينها.',
        'ترتيب مجموعة حسب عضو معين باستخدام <code>std::sort</code> مع lambda، مع معيار ثانوي لكسر التعادل.',
        'البحث والعدّ والتصفية بـ <code>find_if</code> و<code>count_if</code> و<code>max_element</code> وidiom <code>erase-remove</code>.',
        'معرفة متى تبطل المؤشرات والمراجع إلى عناصر vector (invalidation).'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'def', term: 'Array of objects', h: 'مصفوفة ثابتة الحجم من نوع class: <code>Student s[3];</code>. كل عنصر كائن كامل، ويُستدعى لكل منها constructor. إن لم تُهيّأ صراحةً فيلزم وجود <strong>constructor افتراضي</strong>.' },
      { t: 'def', term: 'std::vector&lt;T&gt;', h: 'مصفوفة ديناميكية تنمو تلقائيًا وتُدير ذاكرتها. تحتفظ بالكائنات <strong>بالقيمة</strong> متجاورة في الذاكرة، وتنسخها أو تنقلها عند النمو.' },
      { t: 'def', term: 'Lambda', h: 'دالة مجهولة تُكتب في مكان استعمالها: <code>[](const A&amp; a, const A&amp; b) { return a.x &lt; b.x; }</code>. تُستخدم كـ <span class="en">comparator</span> أو <span class="en">predicate</span> مع خوارزميات المكتبة القياسية.' },
      { t: 'table', cap: 'خوارزميات المجموعات الأكثر استخدامًا (header: algorithm)', head: ['الخوارزمية', 'تفعل', 'تعيد'], rows: [
        ['<code>sort(b, e, cmp)</code>', 'ترتب المدى حسب المقارنة', '—'],
        ['<code>find_if(b, e, pred)</code>', 'أول عنصر يحقق الشرط', 'iterator (أو <code>e</code> إن لم يوجد)'],
        ['<code>count_if(b, e, pred)</code>', 'تعدّ العناصر المحققة', 'عدد'],
        ['<code>max_element(b, e, cmp)</code>', 'أكبر عنصر حسب المقارنة', 'iterator'],
        ['<code>remove_if</code> + <code>erase</code>', 'حذف العناصر المحققة', 'نهاية جديدة ثم يُمسح الذيل']
      ]},
      { t: 'callout', k: 'info', title: 'مراجعة', h: 'عرفنا الوصول إلى الأعضاء بـ <code>.</code> و<code>-&gt;</code> في <code>m2-l6</code>. هنا نستخدمهما على عناصر مجموعات: <code>v[i].f()</code> مع الفهرس، و<code>it-&gt;f()</code> مع الـ iterator، و<code>p-&gt;f()</code> مع المؤشر.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'مصفوفة كائنات: متى يُستدعى أي constructor؟' },
      { t: 'p', h: 'عند كتابة <code>Student s[3];</code> يُستدعى الـ constructor الافتراضي ثلاث مرات. إن كان الـ class لا يملكه (لأن لديه constructor بمعاملات فقط) فالترجمة تفشل. وعند كتابة <code>Student s[3] = { Student("Ali", 70), Student("Sara", 90) };</code> تُهيَّأ المتبقية (العنصر الثالث) بالـ constructor الافتراضي. المصفوفات الخام لا تعرف حجمها ولا تنمو؛ لذلك تُفضَّل <code>std::vector</code> أو <code>std::array</code> في الكود الحديث.' },
      { t: 'h3', h: 'vector: القيم تعيش داخله' },
      { t: 'p', h: 'الـ <code>vector&lt;Student&gt;</code> يخزن كائنات <code>Student</code> نفسها، لا مؤشرات إليها. <code>push_back(s)</code> تنسخ <code>s</code> داخل الـ vector، أما <code>emplace_back(args...)</code> فتبني الكائن في مكانه مباشرة من معاملات الـ constructor دون كائن مؤقت. واستعمل <code>reserve(n)</code> إن عرفتَ العدد مسبقًا لتتجنب إعادة التخصيص.' },
      { t: 'h3', h: 'فخ range-for: auto مقابل auto&amp;' },
      { t: 'ul', items: [
        '<code>for (auto s : v)</code> ينسخ كل عنصر في <code>s</code>؛ تعديل <code>s</code> لا يؤثر في الـ vector، والنسخ مكلف للكائنات الكبيرة.',
        '<code>for (auto&amp; s : v)</code> مرجع للأصل: يسمح بالتعديل.',
        '<code>for (const auto&amp; s : v)</code> مرجع ثابت: للقراءة بلا نسخ ولا تعديل. <strong>هو الخيار الافتراضي</strong>.'
      ]},
      { t: 'callout', k: 'warn', title: 'الخطأ الصامت الأشهر', h: '<code>for (auto s : students) s.addBonus(5);</code> تُترجم وتعمل بلا أي خطأ، لكنها تعدّل نسخًا وتُهملها. لا يظهر أي تحذير، والنتيجة أن لا شيء يتغير.' },
      { t: 'h3', h: 'الاستقلال والنسخ' },
      { t: 'p', h: 'النسخ (<code>Student copy = v[0];</code>) ينتج كائنًا مستقلًّا؛ تعديل أحدهما لا يؤثر في الآخر. وكذلك عناصر الـ vector مستقلة بعضها عن بعض. لكن إن احتوى الـ class على <strong>مؤشر خام</strong> فالنسخة تشارك الهدف نفسه (shallow copy) وهذا موضوع وحدة إدارة الذاكرة.' },
      { t: 'h3', h: 'المقارنة: القيمة أم الهوية؟' },
      { t: 'p', h: 'مقارنة كائنين <code>a == b</code> تتطلب أن تعرّف <code>operator==</code> أو دالة تصرّح بالمعنى (<code>sameAs</code>)؛ المترجم لا يقارن الأعضاء تلقائيًا (في C++17). أما مقارنة <strong>العناوين</strong> <code>&amp;a == &amp;b</code> فتسأل: «هل هما نفس الكائن؟» (الهوية)، وهي سؤال مختلف عن «هل لهما نفس القيم؟». اختر ما تقصده بوضوح.' },
      { t: 'h3', h: 'الفرز بـ std::sort ولامبدا' },
      { t: 'p', h: 'الصيغة: <code>sort(v.begin(), v.end(), cmp)</code> حيث <code>cmp(a, b)</code> تعيد <code>true</code> إن كان <code>a</code> يجب أن يسبق <code>b</code>. شروط المقارنة الصحيحة (<span class="en">strict weak ordering</span>): <strong>لا تعد true للعنصرين المتساويين</strong> (استخدم <code>&lt;</code> أو <code>&gt;</code> لا <code>&lt;=</code>)، وأن تكون متسقة. خرق هذا الشرط يسبب سلوكًا غير معرّف وقد ينهار البرنامج.' },
      { t: 'p', h: 'لكسر التعادل أضف معيارًا ثانويًا: قارن أولًا بالأهم، وإن تساويا فبالثانوي. وإن أردت الحفاظ على الترتيب الأصلي بين المتساويين استعمل <code>stable_sort</code>.' },
      { t: 'h3', h: 'البحث بـ find_if' },
      { t: 'p', h: '<code>find_if</code> تعيد <strong>iterator</strong> للعنصر الأول المحقق، أو <code>v.end()</code> إن لم يوجد. فافحص دائمًا <code>it != v.end()</code> قبل الاستعمال، وإلا فإن فك مرجعية <code>end()</code> سلوك غير معرّف. ويمكنك أخذ العنوان <code>&amp;*it</code> لتحصل على مؤشر، لكن تذكّر المخاطر أدناه.' },
      { t: 'h3', h: 'إبطال المؤشرات والمراجع (invalidation)' },
      { t: 'p', h: 'حين ينمو الـ vector (<code>push_back</code> يتجاوز السعة) يُنقل كل المحتوى إلى ذاكرة جديدة، فتصبح <strong>كل</strong> المؤشرات والمراجع والـ iterators السابقة عناوين ميتة. وكذلك <code>erase</code> و<code>insert</code> تبطل ما بعد موضع التعديل. القاعدة: لا تحتفظ بمؤشر إلى عنصر vector عبر عملية قد تغيّر حجمه؛ احتفظ بالفهرس أو أعد البحث.' },
      { t: 'callout', k: 'tip', title: 'متى مصفوفة مؤشرات؟', h: 'للـ polymorphism (أنواع مختلفة مشتقة من أب واحد) استعمل <code>vector&lt;unique_ptr&lt;Base&gt;&gt;</code>. أما لنوع واحد بسيط فالـ <code>vector&lt;T&gt;</code> بالقيمة أبسط وأسرع وأكثر أمانًا.' },
      { t: 'h3', h: 'حذف عناصر: idiom erase-remove' },
      { t: 'p', h: '<code>remove_if</code> لا تحذف فعليًا؛ تنقل العناصر «المُبقاة» إلى الأمام وتعيد iterator إلى بداية الذيل الذي يُهمل. ثم يمسحه <code>erase</code>: <code>v.erase(remove_if(v.begin(), v.end(), pred), v.end());</code>. (دالة <code>std::erase_if</code> المختصرة مرتبطة بـ C++20 فلا نستعملها هنا.)' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm2c-objects-array', title: 'كائنات متعددة في vector', cap: 'كل عنصر كائن كامل بحالته الخاصة؛ الفهرس يختار الكائن، والتعديل يتم على العنصر المحدد دون أن يتأثر غيره.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'مصفوفة كائنات وحالات مستقلة', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Student {
    string name = "?";
    int score = 0;
public:
    Student() = default;                                   // يلزم لـ Student arr[n]
    Student(string n, int s) : name(std::move(n)), score(s) {}
    const string& getName() const { return name; }
    int getScore() const { return score; }
    void addBonus(int b) { score += b; }
};

int main() {
    Student arr[3] = { Student("Ali", 70), Student("Sara", 90), Student("Omar", 80) };
    arr[1].addBonus(5);                                    // يؤثر في Sara وحدها
    for (int i = 0; i < 3; ++i)
        cout << arr[i].getName() << " " << arr[i].getScore() << endl;

    Student blank[2];                                      // الـ constructor الافتراضي مرتين
    cout << blank[0].getName() << " " << blank[1].getScore() << endl;
}`,
        output: 'Ali 70\nSara 95\nOmar 80\n? 0',
        steps: ['كل عنصر في <code>arr</code> كائن كامل؛ <code>arr[1].addBonus(5)</code> غيّر <code>Sara</code> وحدها.', 'الأعضاء <code>name</code> و<code>score</code> لها قيم ابتدائية، فالكائنات الافتراضية آمنة.', '<code>blank[2]</code> تتطلب constructor افتراضيًا؛ حذفه يجعل السطر خطأ ترجمة.', 'حجم المصفوفة الخام ثابت (3) ولا تعرف شيئًا عنه، فكتبنا الحلقة بالرقم يدويًا.'],
        why: 'هذا أساس «المجموعة»: كائنات مستقلة متجاورة، يعمل عليها الفهرس. الخطوة التالية هي الـ vector.',
        notes: ['استخدمنا <code>std::move</code> مع string؛ لا يحتاج <code>#include &lt;utility&gt;</code> عمليًا لأن <code>&lt;string&gt;</code> يجلبه.', 'المصفوفات الخام مقبولة للتعلم، أما في الكود الفعلي فالأفضل <code>vector</code> أو <code>array</code>.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'vector: مراجع، نسخ، وفخ الحلقة', code: String.raw`#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Student {
    string name;
    int score;
public:
    Student(string n, int s) : name(std::move(n)), score(s) {}
    const string& getName() const { return name; }
    int getScore() const { return score; }
    void addBonus(int b) { score += b; }
};

int total(const vector<Student>& v) {
    int t = 0;
    for (const auto& s : v) t += s.getScore();            // قراءة بلا نسخ
    return t;
}

int main() {
    vector<Student> v;
    v.emplace_back("Ali", 70);                            // بناء في المكان
    v.emplace_back("Sara", 90);
    v.emplace_back("Omar", 80);
    cout << total(v) << endl;

    for (auto s : v) s.addBonus(10);                      // ✗ يعدّل نسخًا
    cout << total(v) << endl;

    for (auto& s : v) s.addBonus(10);                     // ✓ يعدّل الأصل
    cout << total(v) << endl;

    Student copy = v[0];                                  // نسخة مستقلة
    copy.addBonus(100);
    cout << v[0].getScore() << " " << copy.getScore() << endl;

    Student* p = &v[1];                                   // مؤشر إلى العنصر
    p->addBonus(1);
    cout << v[1].getScore() << endl;
}`,
        output: '240\n240\n270\n80 180\n101',
        steps: ['القيمة 240 = 70+90+80. حلقة <code>auto s</code> لم تغيّر شيئًا (240 مرة ثانية).', 'حلقة <code>auto&amp;</code> أضافت 10 لكل واحد فصار المجموع 270.', '<code>copy</code> كائن مستقل: ارتفع إلى 180 وبقي <code>v[0]</code> عند 80.', '<code>p-&gt;addBonus(1)</code> غيّر <code>v[1]</code> فعلًا لأن <code>p</code> يشير إلى العنصر نفسه.', '<code>total</code> تأخذ <code>const vector&amp;</code> فلا تنسخ ولا تعدّل.'],
        why: 'الفرق بين <code>auto</code> و<code>auto&amp;</code> هو الفرق بين تعديل نسخة وتعديل الأصل؛ وهو أكثر أسباب «الكود يعمل لكن لا شيء يتغير».',
        notes: ['لا يملك <code>Student</code> constructor افتراضيًا هنا، ولا يحتاجه الـ vector طالما نضيف بـ <code>emplace_back</code>.', 'المؤشر <code>p</code> صالح فقط ما لم يتغير حجم <code>v</code> بعد أخذه.'] },
      { t: 'code', level: 'ADVANCED', title: 'الفرز والبحث والعدّ بـ lambda', code: String.raw`#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Student {
    string name;
    int score;
public:
    Student(string n, int s) : name(std::move(n)), score(s) {}
    const string& getName() const { return name; }
    int getScore() const { return score; }
    bool sameAs(const Student& o) const { return name == o.name && score == o.score; }
};

int main() {
    vector<Student> v = { {"Ali", 70}, {"Sara", 90}, {"Omar", 90}, {"Lina", 85} };

    // الدرجة تنازليًا، وعند التعادل بالاسم تصاعديًا
    sort(v.begin(), v.end(), [](const Student& a, const Student& b) {
        if (a.getScore() != b.getScore()) return a.getScore() > b.getScore();
        return a.getName() < b.getName();
    });
    for (const auto& s : v) cout << s.getName() << ":" << s.getScore() << " ";
    cout << endl;

    string target = "Lina";
    auto it = find_if(v.begin(), v.end(),
                      [&target](const Student& s) { return s.getName() == target; });
    if (it != v.end())
        cout << "found " << it->getName() << " at index " << (it - v.begin()) << endl;

    auto weak = find_if(v.begin(), v.end(), [](const Student& s) { return s.getScore() < 50; });
    cout << (weak == v.end() ? "no weak students" : "weak found") << endl;

    int high = count_if(v.begin(), v.end(), [](const Student& s) { return s.getScore() >= 85; });
    cout << high << " high scorers" << endl;

    cout << boolalpha << v[0].sameAs(v[1]) << " " << v[0].sameAs(v[0]) << endl;
}`,
        output: 'Omar:90 Sara:90 Lina:85 Ali:70 \nfound Lina at index 2\nno weak students\n3 high scorers\nfalse true',
        steps: ['المقارنة تعيد <code>true</code> حين يجب أن يسبق <code>a</code> العنصر <code>b</code>: درجة أكبر أولًا، وعند التساوي اسم أصغر أبجديًا (Omar قبل Sara).', '<code>[&amp;target]</code> يلتقط المتغير بالمرجع ليستعمله الشرط داخل lambda.', '<code>find_if</code> تعيد iterator؛ طرح <code>v.begin()</code> يعطي الفهرس (2).', 'لو لم يوجد طالب بدرجة أقل من 50 فالنتيجة <code>v.end()</code> ولا يجوز فك مرجعيتها.', '<code>sameAs</code> تعبّر عن تساوي القيم، وكائن يساوي نفسه دائمًا.'],
        why: 'ثلاثة أسطر من المكتبة القياسية تحل ما يتطلب حلقات يدوية متعددة، والمقارنة نفسها تكتبها أنت فتنقل المعنى بدقة.',
        notes: ['لا نستعمل <code>&lt;=</code> في المقارنة لأن <code>sort</code> تشترط ألا تعيد true للمتساويين.', '<code>int high = count_if(...)</code> نوع الإرجاع فعليًا <code>ptrdiff_t</code> لكن التحويل آمن هنا.', '<code>{"Ali", 70}</code> تعمل لأن constructor غير <code>explicit</code>.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'مخزون منتجات: ترتيب وبحث وحذف', code: String.raw`#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Product {
    string name;
    double price;
    int stock;
public:
    Product(string n, double p, int s) : name(std::move(n)), price(p), stock(s) {}
    const string& getName() const { return name; }
    double getPrice() const { return price; }
    int getStock() const { return stock; }
    bool take(int n) {
        if (n <= 0 || n > stock) return false;
        stock -= n;
        return true;
    }
};

class Inventory {
    vector<Product> items;
public:
    void add(const string& n, double p, int s) { items.emplace_back(n, p, s); }

    // مؤشر ثابت أو nullptr؛ يبطل عند أي add أو erase لاحق
    const Product* find(const string& n) const {
        auto it = find_if(items.begin(), items.end(),
                          [&n](const Product& p) { return p.getName() == n; });
        return it == items.end() ? nullptr : &*it;
    }

    bool take(const string& n, int qty) {
        auto it = find_if(items.begin(), items.end(),
                          [&n](const Product& p) { return p.getName() == n; });
        return it != items.end() && it->take(qty);
    }

    void sortByPrice() {
        sort(items.begin(), items.end(),
             [](const Product& a, const Product& b) { return a.getPrice() < b.getPrice(); });
    }

    void removeOutOfStock() {
        items.erase(remove_if(items.begin(), items.end(),
                              [](const Product& p) { return p.getStock() == 0; }),
                    items.end());
    }

    double totalValue() const {
        double t = 0;
        for (const auto& p : items) t += p.getPrice() * p.getStock();
        return t;
    }

    void print() const {
        for (const auto& p : items)
            cout << p.getName() << " $" << p.getPrice() << " x" << p.getStock() << endl;
    }
};

int main() {
    Inventory inv;
    inv.add("Mouse", 15.5, 4);
    inv.add("Cable", 3, 10);
    inv.add("Monitor", 120, 2);
    inv.add("Hub", 25, 1);

    cout << inv.totalValue() << endl;
    cout << boolalpha << inv.take("Hub", 1) << " " << inv.take("Hub", 1) << " " << inv.take("Ghost", 1) << endl;
    inv.removeOutOfStock();
    inv.sortByPrice();
    inv.print();

    const Product* p = inv.find("Monitor");
    if (p) cout << "Monitor stock " << p->getStock() << endl;
    cout << (inv.find("Hub") == nullptr) << endl;
}`,
        output: '357\ntrue false false\nCable $3 x10\nMouse $15.5 x4\nMonitor $120 x2\nMonitor stock 2\ntrue',
        steps: ['القيمة الإجمالية الأولية 357 = 62 (الفأرة) + 30 (الكابل) + 240 (الشاشة) + 25 (المحوّل).', '<code>take("Hub", 1)</code> تنجح مرة واحدة ثم تفشل (المخزون صفر)، و<code>take("Ghost", 1)</code> تفشل لعدم وجود المنتج.', '<code>removeOutOfStock</code> تستعمل erase-remove لحذف Hub ذي المخزون صفر.', '<code>sortByPrice</code> ترتب تصاعديًا حسب السعر فقط.', '<code>find</code> تعيد <code>const Product*</code> أو <code>nullptr</code>؛ وتوثّق أن المؤشر يبطل بعد أي تعديل.'],
        why: 'المجموعة نفسها <code>private</code>، والواجهة تعرّض عمليات (add, take, find, sort) لا الـ vector، فنغير التخزين لاحقًا (map مثلًا) دون كسر المستخدمين.',
        notes: ['تحذير: المؤشر الذي تعيده <code>find</code> لا يُحفظ عبر <code>add</code> أو <code>erase</code>.', 'قيم <code>double</code> تُطبع بالشكل الافتراضي: 15.5، 3، 120 دون أصفار زائدة.', 'يمكن لـ <code>const</code> دالة أن تستدعي <code>find_if</code> على <code>items</code> لأن القراءة فقط.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'خيارات تخزين مجموعة كائنات', head: ['الخيار', 'الحجم', 'يملك الكائنات؟', 'متى؟'], rows: [
        ['<code>T arr[N]</code>', 'ثابت', 'نعم', 'تعلم؛ حجم معروف وصغير'],
        ['<code>std::array&lt;T,N&gt;</code>', 'ثابت', 'نعم', 'حجم ثابت مع واجهة حاوية قياسية'],
        ['<code>vector&lt;T&gt;</code>', 'ديناميكي', 'نعم', 'الافتراضي في أغلب الحالات'],
        ['<code>vector&lt;unique_ptr&lt;T&gt;&gt;</code>', 'ديناميكي', 'نعم (عبر مؤشر)', 'polymorphism أو كائنات غير قابلة للنسخ'],
        ['<code>vector&lt;T*&gt;</code>', 'ديناميكي', 'لا', 'عرض مؤقت لكائنات يملكها غيرك']
      ]},
      { t: 'table', cap: 'طرق المرور على المجموعة', head: ['الطريقة', 'نسخ؟', 'تعديل؟', 'التوصية'], rows: [
        ['<code>for (auto s : v)</code>', 'نعم', 'على النسخة فقط', 'تجنبه للكائنات'],
        ['<code>for (auto&amp; s : v)</code>', 'لا', 'نعم', 'عند التعديل'],
        ['<code>for (const auto&amp; s : v)</code>', 'لا', 'لا', 'الافتراضي للقراءة'],
        ['<code>for (size_t i = 0; i &lt; v.size(); ++i)</code>', 'لا', 'نعم', 'حين تحتاج الفهرس'],
        ['<code>for (auto it = v.begin(); ...)</code>', 'لا', 'نعم', 'حين تحذف أثناء المرور']
      ]},
      { t: 'table', cap: 'مقارنة الكائنات', head: ['الغرض', 'الأداة', 'ملاحظة'], rows: [
        ['تساوي القيم', '<code>operator==</code> أو <code>sameAs</code>', 'تعرّفها أنت'],
        ['هل هما نفس الكائن؟', '<code>&amp;a == &amp;b</code>', 'مقارنة هوية'],
        ['ترتيب للفرز', 'lambda أو <code>operator&lt;</code>', 'strict weak ordering'],
        ['أكبر عنصر', '<code>max_element</code> مع comparator', 'تعيد iterator']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'building', t: 'قائمة طلاب', h: '<code>vector&lt;Student&gt;</code> مع <code>sort</code> بالمعدل ثم <code>find_if</code> لإيجاد طالب بالاسم، وهي مهمة يومية لأي نظام تعليمي.' },
        { ic: 'cart', t: 'عناصر سلة', h: 'كل سطر كائن مستقل؛ دمج الكميات للاسم نفسه يعتمد على <code>find_if</code> ثم تعديل العنصر بمرجع.' },
        { ic: 'cpu', t: 'جسيمات في محاكاة', h: 'مئات الآلاف من الكائنات الصغيرة بالقيمة في vector واحد؛ التجاور في الذاكرة يعطي أداءً ممتازًا.' },
        { ic: 'bank', t: 'سجل معاملات', h: 'ترتيب حسب التاريخ أو المبلغ بـ lambda، و<code>count_if</code> لعدّ المعاملات المرفوضة.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`vector<Student> v = { {"Ali", 70}, {"Sara", 90} };

for (auto s : v)
    s.addBonus(5);            // ✗ يعدّل نسخة ثم يهملها

cout << v[0].getScore();      // لا يزال 70`, why: '<code>auto</code> بدون <code>&amp;</code> ينسخ كل عنصر؛ التعديل يقع على النسخة، والكود يُترجم ويعمل بلا أي إنذار.', right: String.raw`for (auto& s : v)
    s.addBonus(5);            // ✓ مرجع للعنصر الأصلي`, avoid: 'اكتب <code>const auto&amp;</code> للقراءة و<code>auto&amp;</code> للتعديل، ولا تكتب <code>auto</code> وحدها للكائنات.' },
      { t: 'fix', wrong: String.raw`vector<Student> v;
v.emplace_back("Ali", 70);
Student* p = &v[0];
v.emplace_back("Sara", 90);   // قد تعيد التخصيص
p->addBonus(1);               // ✗ undefined behavior: p يشير لذاكرة محررة`, why: 'نمو الـ vector قد ينقل العناصر إلى ذاكرة جديدة فتبطل كل المؤشرات والمراجع السابقة، والخطأ يظهر أحيانًا فقط (حسب السعة).', right: String.raw`vector<Student> v;
v.reserve(10);                // أو احتفظ بالفهرس بدل المؤشر
v.emplace_back("Ali", 70);
v.emplace_back("Sara", 90);
size_t idx = 0;               // فهرس لا يبطل
v[idx].addBonus(1);           // ✓`, avoid: 'لا تحتفظ بمؤشر إلى عنصر عبر عملية قد تغيّر الحجم؛ خذ المؤشر قبل الاستعمال مباشرةً أو استعمل الفهرس.' },
      { t: 'fix', wrong: String.raw`sort(v.begin(), v.end(), [](const Student& a, const Student& b) {
    return a.getScore() <= b.getScore();   // ✗ true للمتساويين
});`, why: 'المقارنة يجب أن تكون <span class="en">strict</span>: عند التساوي ترجع <code>false</code>. استعمال <code>&lt;=</code> يخرق الشرط ويسبب سلوكًا غير معرّف وقد يتعطل البرنامج مع بيانات فيها تكرار.', right: String.raw`sort(v.begin(), v.end(), [](const Student& a, const Student& b) {
    return a.getScore() < b.getScore();    // ✓ أو > للتنازلي
});`, avoid: 'استخدم <code>&lt;</code> أو <code>&gt;</code> فقط، وأضف معيارًا ثانويًا عند التعادل.' },
      { t: 'fix', wrong: String.raw`auto it = find_if(v.begin(), v.end(),
                  [](const Student& s) { return s.getName() == "Zed"; });
cout << it->getName();        // ✗ إن لم يوجد: it == v.end()`, why: 'عند عدم وجود عنصر تعيد <code>find_if</code> قيمة <code>end()</code>، وفك مرجعيتها سلوك غير معرّف.', right: String.raw`auto it = find_if(v.begin(), v.end(),
                  [](const Student& s) { return s.getName() == "Zed"; });
if (it != v.end())
    cout << it->getName();    // ✓
else
    cout << "not found";`, avoid: 'اختبر <code>it != v.end()</code> قبل أي استعمال لنتيجة <code>find_if</code>.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'افضّل <code>vector</code> على المصفوفة الخام في كل كود جديد.',
        'اكتب <code>const auto&amp;</code> للقراءة و<code>auto&amp;</code> للتعديل؛ ولا تترك <code>auto</code> وحدها مع الكائنات.',
        'مرّر المجموعات للدوال بـ <code>const vector&lt;T&gt;&amp;</code> لا بالقيمة.',
        'استعمل <code>emplace_back</code> لبناء الكائنات في مكانها، و<code>reserve</code> إن عرفت العدد.',
        'لا تحتفظ بمؤشر أو مرجع أو iterator لعنصر عبر <code>push_back</code> أو <code>erase</code>.',
        'اجعل مقارنة الفرز <code>&lt;</code> أو <code>&gt;</code> مع معيار ثانوي لكسر التعادل (<code>stable_sort</code> للحفاظ على الترتيب الأصلي).',
        'افحص <code>it != v.end()</code> بعد كل <code>find_if</code>.',
        'اجعل الـ vector عضوًا <code>private</code> في class المجموعة، واكشف عمليات (<code>add</code>, <code>find</code>) لا الحاوية نفسها.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'كل كائن في المجموعة مستقل الحالة؛ النسخ ينتج كائنًا منفصلًا.',
        'مصفوفة الكائنات تحتاج constructor افتراضيًا (أو تهيئة كاملة)، أما <code>vector</code> فيدير الحجم والذاكرة.',
        '<code>for (auto s : v)</code> ينسخ؛ استعمل <code>auto&amp;</code> للتعديل و<code>const auto&amp;</code> للقراءة.',
        'المقارنة بين الكائنات تحتاج تعريفًا صريحًا: <code>operator==</code> أو دالة؛ ومقارنة العناوين تسأل عن الهوية.',
        '<code>sort</code> + lambda ترتب حسب أي عضو، و<code>find_if</code> تبحث وتعيد iterator يجب فحصه مقابل <code>end()</code>.',
        'نمو الـ vector وحذف العناصر يبطلان المؤشرات والمراجع والـ iterators؛ استعمل الفهرس أو أعد البحث.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'عرّف <code>class Book</code> فيه <code>title</code> و<code>year</code> (constructor بمعاملين وgetters). أنشئ <code>vector&lt;Book&gt;</code> بثلاثة كتب، ثم رتبها <strong>تصاعديًا بسنة النشر</strong> بـ <code>sort</code> ولامبدا وأطبعها.',
      hint: 'ضع <code>#include &lt;algorithm&gt;</code> واستعمل <code>a.getYear() &lt; b.getYear()</code> في المقارنة.',
      solution: { h: 'المقارنة تعيد <code>true</code> حين يجب أن تسبق <code>a</code> العنصر <code>b</code>، فيكفي <code>&lt;</code> على السنة للترتيب التصاعدي.', code: String.raw`#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Book {
    string title;
    int year;
public:
    Book(string t, int y) : title(std::move(t)), year(y) {}
    const string& getTitle() const { return title; }
    int getYear() const { return year; }
};

int main() {
    vector<Book> v = { {"C++ Primer", 2012}, {"Effective C++", 2005}, {"Clean Code", 2008} };
    sort(v.begin(), v.end(), [](const Book& a, const Book& b) {
        return a.getYear() < b.getYear();
    });
    for (const auto& b : v) cout << b.getYear() << " " << b.getTitle() << endl;
}` } },
    { type: 'thinking', level: 'متوسط', q: 'تحتفظ في <code>vector&lt;Student&gt;</code> بمؤشر <code>Student* best</code> إلى أعلى طالب درجة، ثم تضيف طلابًا جددًا وتستعمل <code>best</code> لاحقًا. ما الخطر؟ اقترح حلين. وهل يتغير الجواب لو كان الـ vector من نوع <code>vector&lt;unique_ptr&lt;Student&gt;&gt;</code>؟',
      hint: 'فكر ماذا يحدث لذاكرة العناصر عند تجاوز السعة، وماذا يخزّن الـ vector في الحالة الثانية.',
      solution: { h: 'الخطر: <code>push_back</code> قد يعيد التخصيص وينقل العناصر، فيصبح <code>best</code> عنوانًا ميتًا (undefined behavior). الحل الأول: احتفظ <strong>بالفهرس</strong> <code>size_t bestIdx</code> وهو لا يبطل. الحل الثاني: أعد حساب الأفضل بـ <code>max_element</code> عند الحاجة، أو احجز السعة مسبقًا بـ <code>reserve</code> إن كان العدد الأقصى معروفًا (مع بقاء الحذف خطرًا). في حالة <code>vector&lt;unique_ptr&lt;Student&gt;&gt;</code> تبقى الكائنات في أماكنها في الذاكرة، والذي ينتقل هو المؤشرات الذكية فقط، فيبقى <code>Student*</code> الخام صالحًا ما بقي الكائن نفسه حيًا؛ لكن الحذف من الـ vector يدمّر الكائن.' } },
    { type: 'analysis', level: 'متقدم', q: 'يريد المبرمج إعطاء كل طالب بقيمة <code>score &lt; 60</code> خمس درجات إضافية ثم حذف من بقي أقل من 60، لكن النتيجة لا تتغير. حدد كل الأخطاء ثم صحّح الكود.',
      code: String.raw`for (auto s : v)
    if (s.getScore() < 60) s.addBonus(5);

for (size_t i = 0; i < v.size(); ++i)
    if (v[i].getScore() < 60) v.erase(v.begin() + i);`,
      hint: 'حلقة النسخ، ثم ما يحدث للفهرس بعد <code>erase</code> داخل حلقة بعداد.',
      solution: { h: 'الخطأ الأول: <code>auto s</code> تعدّل نسخًا. الخطأ الثاني: <code>erase</code> داخل حلقة فهرسية تحرّك العناصر لليسار، فيُتخطى العنصر الذي بعد المحذوف. الحل: مرجع <code>auto&amp;</code>، ثم idiom erase-remove:', code: String.raw`for (auto& s : v)
    if (s.getScore() < 60) s.addBonus(5);

v.erase(remove_if(v.begin(), v.end(),
        [](const Student& s) { return s.getScore() < 60; }),
        v.end());` } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما أفضل نوع حلقة لقراءة عناصر <code>vector&lt;Student&gt;</code> دون نسخ أو تعديل؟', options: ['<code>for (const auto&amp; s : v)</code>', '<code>for (auto s : v)</code>', '<code>for (auto&amp; s : v)</code>', '<code>for (Student s : v)</code>'], answer: 0,
      explain: 'المرجع الثابت يمنع النسخ ويمنع التعديل غير المقصود، وهو الخيار الافتراضي للقراءة.',
      wrong: { 1: 'ينسخ كل عنصر.', 2: 'يمنع النسخ لكنه يسمح بالتعديل بلا حاجة.', 3: 'ينسخ كل عنصر أيضًا.' } },
    { type: 'mcq', q: 'ماذا تعيد <code>find_if</code> إذا لم يوجد عنصر يحقق الشرط؟', options: ['<code>v.end()</code>', '<code>nullptr</code>', '<code>-1</code>', '<code>v.begin()</code>'], answer: 0,
      explain: 'تعيد iterator يساوي نهاية المدى، ويجب فحصه قبل فك مرجعيته.',
      wrong: { 1: 'تعيد iterator لا مؤشرًا.', 2: 'لا تعيد فهرسًا.', 3: 'ستشير إلى أول عنصر وتخدعك.' } },
    { type: 'tf', q: 'نسخ كائن من vector إلى متغير جديد ينتج كائنًا مستقلًا: تعديل أحدهما لا يغيّر الآخر (إن لم تكن هناك مؤشرات خام داخلية).', answer: true,
      explain: 'النسخ ينشئ كائنًا جديدًا بنفس القيم؛ تعديل النسخة لا يمس الأصل.' },
    { type: 'tf', q: 'من الآمن أن تحتفظ بمؤشر إلى <code>v[0]</code> وتستعمله بعد عدة استدعاءات لـ <code>push_back</code> على نفس الـ vector.', answer: false,
      explain: 'قد تعيد <code>push_back</code> تخصيص الذاكرة فتصبح كل المؤشرات والمراجع السابقة غير صالحة.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`struct P { int v; };
int main() {
    vector<P> a = { {1}, {2}, {3} };
    for (auto p : a) p.v *= 10;
    for (auto& p : a) p.v += 1;
    P b = a[0];
    b.v = 99;
    cout << a[0].v << " " << a[1].v << " " << b.v;
}`, options: ['2 3 99', '11 21 99', '10 20 99', '99 3 99'], answer: 0,
      explain: 'الحلقة الأولى تضرب نسخًا فلا أثر. الثانية تزيد 1 فتصبح القيم 2 و3 و4. <code>b</code> نسخة من <code>a[0]</code> فتعديله إلى 99 لا يغيّر <code>a[0]</code>.',
      wrong: { 1: 'الضرب في 10 جرى على نسخ فلم يؤثر.', 2: 'الضرب لم يحدث فعليًا، وزيادة 1 حدثت.', 3: '<code>b</code> نسخة مستقلة فلا تغيّر <code>a[0]</code>.' } },
    { type: 'error', q: 'لماذا لا يُترجم هذا الكود؟', code: String.raw`class Item {
    int w;
public:
    Item(int x) : w(x) {}
    int get() const { return w; }
};
int main() {
    vector<Item> v = { Item(3), Item(1), Item(2) };
    sort(v.begin(), v.end());
}`, options: ['لأن <code>Item</code> لا يملك <code>operator&lt;</code> ولم نمرّر comparator', 'لأن <code>vector</code> لا يمكن فرزه', 'لأن <code>w</code> خاص', 'لأن <code>Item</code> بلا constructor افتراضي'], answer: 0,
      explain: '<code>sort</code> تحتاج معرفة كيف يُقارَن كائنان؛ بلا <code>operator&lt;</code> أو comparator لا يعرف المترجم. الحل: <code>sort(v.begin(), v.end(), [](const Item&amp; a, const Item&amp; b){ return a.get() &lt; b.get(); });</code>.',
      wrong: { 1: 'الـ vector قابل للفرز بالطبع.', 2: 'لا علاقة لخصوصية <code>w</code> هنا؛ المشكلة في المقارنة.', 3: '<code>sort</code> لا تحتاج constructor افتراضيًا.' } },
    { type: 'complete', q: 'أكمل لترتيب العناصر <strong>تنازليًا</strong> حسب <code>v</code>:', code: String.raw`sort(a.begin(), a.end(), [](const P& x, const P& y) {
    return x.v ____ y.v;
});`, accepted: ['>'], explain: 'المقارنة تعيد <code>true</code> حين يجب أن يسبق <code>x</code> العنصر <code>y</code>؛ للترتيب التنازلي نستعمل <code>&gt;</code> (وهي صارمة).' },
    { type: 'analysis', q: 'أي كود يحذف من <code>vector&lt;Student&gt; v</code> كل طالب درجته أقل من 50 بشكل صحيح في C++17؟', options: ['<code>v.erase(remove_if(v.begin(), v.end(), pred), v.end());</code>', '<code>for (auto s : v) if (pred(s)) v.erase(&amp;s);</code>', '<code>remove_if(v.begin(), v.end(), pred);</code> وحدها', '<code>v.erase_if(pred);</code>'], answer: 0,
      explain: '<code>remove_if</code> تنقل المُبقاة إلى الأمام وتعيد بداية الذيل، ثم <code>erase</code> تحذفه فعليًا (idiom erase-remove).',
      wrong: { 1: 'نسخ وعنوان مؤقت، وأي حذف أثناء المرور يبطل الـ iterators.', 2: 'لا تغيّر حجم الـ vector وحدها؛ تبقى عناصر مكررة في الذيل.', 3: 'لا توجد دالة عضو بهذا الاسم؛ <code>std::erase_if</code> من C++20.' } },
    { type: 'thinking', q: 'تدير مجموعة طلاب وتريد إيجاد أول طالب اسمه محدد ثم رفع درجته. ما الأسلم؟', options: ['<code>find_if</code> ثم فحص <code>it != end()</code> ثم <code>it-&gt;addBonus(..)</code> مباشرة', 'نسخ الطالب إلى متغير محلي ثم <code>addBonus</code> عليه', 'حفظ <code>&amp;v[0]</code> قبل عمليات الإضافة واستعماله لاحقًا', 'فرز الـ vector في كل مرة ثم الأخذ من البداية'], answer: 0,
      explain: 'الـ iterator يشير إلى العنصر الأصلي، فالتعديل يقع عليه فعلًا؛ وفحص <code>end()</code> يحمي من عدم الوجود.',
      wrong: { 1: 'التعديل يقع على النسخة فلا يتغير الأصل.', 2: 'المؤشر يبطل عند نمو الـ vector.', 3: 'الفرز لا يضمن أن العنصر المطلوب في البداية، وهو مكلف.' } }
  ]
};
