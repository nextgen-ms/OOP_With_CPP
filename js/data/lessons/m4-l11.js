/* Module 04 — Lesson 11: Information Hiding */
window.LESSONS['m4-l11'] = {
  ar: 'إخفاء المعلومات (Information Hiding)',
  meta: { min: 45, level: 'متقدم' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'في عام 1972 كتب ديفيد بارناس ورقة بحثية شهيرة بعنوان «حول معايير تقسيم النظام إلى وحدات». فكرتها الأساسية بسيطة وعميقة: <strong>اجعل كل وحدة تُخفي قرارًا تصميميًا قد يتغير</strong>. لا تقسم الكود بحسب خطوات التنفيذ، بل بحسب ما يُرجَّح أن يتغير.' },
      { t: 'p', h: 'هذا هو <strong>إخفاء المعلومات</strong> (<span class="en">Information Hiding</span>)، وهو أوسع من إخفاء البيانات: قد تخفي خوارزمية أو صيغة تنسيق أو ثابتًا أو اعتمادًا على مكتبة. وحين تتغير هذه القرارات لا يحتاج أحد غير صنفك أن يعرف.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['تعريف إخفاء المعلومات وتمييزه عن إخفاء البيانات.', 'تحديد القرارات التي يُرجَّح أن تتغير: الخوارزمية، الصيغة، الثوابت، المكتبات.', 'تصميم صنف يضع كل قرار منها في مكان واحد خلف واجهة ثابتة.', 'معرفة تقنية <span class="en">Pimpl</span> لإخفاء التنفيذ حتى عن عملية الترجمة.', 'تقييم تصميم بسؤال: «إن تغير هذا القرار فكم موضعًا أعدّل؟»', 'تجنب تسريب القرار عبر الواجهة (نوع إرجاع، اسم، معامل).'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'def', term: 'Information Hiding', h: 'أن تُحصر معرفة قرار تصميمي (قد يتغير) داخل وحدة واحدة، وتُعرض بقية النظام واجهة لا تكشفه.' },
      { t: 'h3', h: 'ما الذي نخفيه؟' },
      { t: 'table', cap: 'قرارات تتغير غالبًا', head: ['القرار', 'مثال', 'كيف يُخفى'], rows: [
        ['خوارزمية', 'فرز، بحث، ضغط', 'دالة عامة تُرجع النتيجة'],
        ['بنية بيانات', 'متجه أم خريطة', 'أعضاء خاصة وواجهة عمليات'],
        ['صيغة وتنسيق', 'شكل المعرّف أو التاريخ', 'دالة تبني النص في مكان واحد'],
        ['ثابت أو سياسة', 'حد أقصى، سعر الضريبة', 'ثابت خاص أو معامل في constructor'],
        ['اعتماد خارجي', 'ملف أم قاعدة بيانات', 'صنف وسيط يخفيه']
      ] },
      { t: 'callout', k: 'key', title: 'سؤال التصميم', h: 'لكل ملف أو صنف اسأل: <em>ما السر الذي يحفظه هذا الصنف؟</em> إن لم تجد سرًا فالصنف غالبًا مجرد تقسيم بلا داعٍ.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'إخفاء الصيغة' },
      { t: 'p', h: 'قرار «كيف يبدو رقم الطلب؟» سيتغير في يوم ما. إن كان كل كود يبني النص بنفسه فالتغيير يمس عشرات الأماكن. أما إن كانت الصيغة سرًا لصنف واحد فهي مكان واحد:' },
      { t: 'code', level: 'BASIC', title: 'صيغة المعرّف في مكان واحد', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class OrderId {
    int seq_;
public:
    explicit OrderId(int seq) : seq_(seq) {}
    string str() const {                         // the format is this class's secret
        string n = to_string(seq_);
        return "ORD-" + string(5 - n.size(), '0') + n;
    }
};

int main() {
    cout << OrderId(7).str() << " " << OrderId(4821).str() << endl;
}`,
        output: 'ORD-00007 ORD-04821',
        steps: ['المستعمل يطلب <code>str()</code> ولا يعرف التنسيق.', 'الصيغة <code>ORD-</code> متبوعة برقم من 5 خانات مسبوقًا بأصفار.', 'لو غيّرنا الصيغة إلى <code>#00007</code> عدّلنا هذه الدالة فقط.'],
        why: 'الصيغة سر الصنف، والكل يستعمل الواجهة.' },
      { t: 'h3', h: 'إخفاء الخوارزمية' },
      { t: 'code', level: 'INTERMEDIATE', title: 'لوحة متصدرين تخفي طريقة الترتيب', code: String.raw`#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Leaderboard {
    vector<pair<string, int>> scores_;
public:
    void add(const string& name, int score) { scores_.push_back({name, score}); }

    vector<string> top(int n) const {                    // how we rank is hidden here
        auto copy = scores_;
        sort(copy.begin(), copy.end(), [](auto& a, auto& b) {
            return a.second != b.second ? a.second > b.second : a.first < b.first;
        });
        vector<string> out;
        for (int i = 0; i < n && i < static_cast<int>(copy.size()); ++i) out.push_back(copy[i].first);
        return out;
    }
};

int main() {
    Leaderboard b;
    b.add("Sara", 80); b.add("Ali", 95); b.add("Hana", 80); b.add("Omar", 60);
    for (const string& n : b.top(3)) cout << n << " ";
    cout << endl;
}`,
        output: 'Ali Hana Sara ',
        steps: ['<code>top(n)</code> هي الواجهة: «أسماء أعلى n لاعبين».', 'الترتيب بالنقاط تنازليًا ثم بالاسم عند التعادل.', 'Ali (95) ثم Hana وSara متعادلان (80) فيُرتبان أبجديًا.'],
        why: 'لو تغيّرت قاعدة التعادل أو صارت الأرقام كبيرة بحيث نستعمل <code>partial_sort</code> فلا يتغير أحد غير هذا الصنف.',
        notes: ['الخوارزمية هنا سر لأننا لا نكشف الترتيب الداخلي، بل نعطي النتيجة فقط.'] },
      { t: 'h3', h: 'إخفاء التنفيذ عن الترجمة: Pimpl' },
      { t: 'p', h: 'حتى لو كانت الأعضاء <code>private</code> فهي موجودة في تصريح الصنف داخل الملف الرأسي، فيراها كل من يضمّنه، ويعاد ترجمتهم عند تغييرها. تقنية <span class="en">Pimpl</span> (<em>Pointer to Implementation</em>) تنقل التنفيذ كله إلى صنف داخلي معرَّف في ملف الـ <code>.cpp</code>، فلا يظهر التغيير في الواجهة. هنا نموذج في ملف واحد لتبيان الفكرة:' },
      { t: 'code', level: 'ADVANCED', title: 'Pimpl: التنفيذ خلف مؤشر', code: String.raw`#include <iostream>
#include <memory>
#include <vector>
using namespace std;

// ---- what a header would show ----
class Stats {
    struct Impl;                                   // declared, not defined here
    unique_ptr<Impl> p_;
public:
    Stats();
    ~Stats();
    void add(double v);
    double mean() const;
};

// ---- what the .cpp file would hold ----
struct Stats::Impl {
    vector<double> values;                         // free to change without touching the "header"
};
Stats::Stats() : p_(make_unique<Impl>()) {}
Stats::~Stats() = default;
void Stats::add(double v) { p_->values.push_back(v); }
double Stats::mean() const {
    if (p_->values.empty()) return 0;
    double s = 0;
    for (double v : p_->values) s += v;
    return s / p_->values.size();
}

int main() {
    Stats st;
    st.add(4); st.add(10); st.add(7);
    cout << st.mean() << endl;
}`,
        output: '7',
        steps: ['<code>Stats</code> لا يعرّف <code>Impl</code> في واجهته، يكتفي بإعلانه.', 'التنفيذ الحقيقي في <code>Stats::Impl</code> يخزن القيم في <code>vector</code>.', 'الـ destructor يُعرَّف بعد <code>Impl</code> لأن <code>unique_ptr</code> يحتاج النوع كاملًا عند الحذف.', 'المتوسط (4+10+7)/3 = 7.'],
        why: 'يمكن تغيير <code>Impl</code> كلية (مصفوفة، قاعدة بيانات) دون أن يُعاد ترجمة مستعملي <code>Stats</code>.',
        notes: ['في مشروع حقيقي يُوضع الجزء الأول في <code>stats.h</code> والثاني في <code>stats.cpp</code>. سنتناول التنظيم بالملفات لاحقًا.'] },
      { t: 'callout', k: 'warn', title: 'لا تُسرّب القرار عبر الواجهة', h: 'لو كان <code>top()</code> يُرجع <code>vector&lt;pair&lt;string,int&gt;&gt;&amp;</code> فقد كشفنا بنية التخزين. ولو كانت دالة اسمها <code>sortByScoreDesc()</code> فقد كشفنا أن هناك فرزًا. اختر أسماء وأنواعًا تتحدث عن الغاية.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm4a-hiding', title: 'كل وحدة تحفظ سرها', cap: 'ما وراء الجدار قرار يمكن أن يتغير: ما دامت الواجهة ثابتة فلا يشعر أحد.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'p', h: 'مثال تطبيقي: ذاكرة مؤقتة (<span class="en">Cache</span>) بسياسة طرد مخفية. المستعمل يطلب <code>get</code> و<code>put</code> فقط، ولا يعرف أي عنصر يُطرد عند الامتلاء:' },
      { t: 'code', level: 'REAL-WORLD', title: 'سياسة الطرد سر الصنف', code: String.raw`#include <deque>
#include <iostream>
#include <map>
#include <string>
using namespace std;

class Cache {
    size_t cap_;
    map<string, int> data_;
    deque<string> order_;                          // eviction policy (FIFO) lives here only
public:
    explicit Cache(size_t cap) : cap_(cap ? cap : 1) {}
    void put(const string& k, int v) {
        if (!data_.count(k)) {
            if (data_.size() == cap_) {
                data_.erase(order_.front());
                order_.pop_front();
            }
            order_.push_back(k);
        }
        data_[k] = v;
    }
    bool get(const string& k, int& v) const {
        auto it = data_.find(k);
        if (it == data_.end()) return false;
        v = it->second;
        return true;
    }
};

int main() {
    Cache c(2);
    c.put("a", 1); c.put("b", 2); c.put("c", 3);
    int v = 0;
    cout << c.get("a", v) << c.get("b", v) << c.get("c", v) << " " << v << endl;
}`,
        output: '011 3',
        steps: ['السعة 2: بعد إضافة a وb ثم c يمتلئ المخزن.', 'سياسة الطرد (الأقدم أولًا) تحذف <code>a</code>.', '<code>get("a")</code> تفشل، و<code>get("b")</code> و<code>get("c")</code> تنجحان، وآخر قيمة قُرئت 3.', 'النتيجة <code>011 3</code>.'],
        why: 'لو بدّلنا السياسة إلى «الأقل استعمالًا» (LRU) عدّلنا <code>put</code> و<code>get</code> داخل <code>Cache</code> دون أن يتغير مستعمل واحد.',
        notes: ['تغيير الواجهة (مثلًا فرض سياسة بمعامل) يكون قرارًا واعيًا لا أثرًا جانبيًا.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'إخفاء البيانات مقابل إخفاء المعلومات', head: ['الجانب', 'إخفاء البيانات', 'إخفاء المعلومات'], rows: [
        ['المنظور', 'الأعضاء (الحقول)', 'أي قرار تصميمي قد يتغير'],
        ['الأداة', '<code>private</code>', 'الوحدة والواجهة، وPimpl أحيانًا'],
        ['مثال', '<code>balance_</code> خاص', 'صيغة المعرّف، خوارزمية الفرز، سياسة الطرد'],
        ['العلاقة', 'حالة خاصة منه', 'المبدأ الأعم الذي يضم الأول']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'file', t: 'تنسيقات الملفات', h: 'قراءة CSV اليوم وJSON غدًا خلف نفس <code>load()</code>.' },
        { ic: 'chart', t: 'تقارير', h: 'خوارزمية التجميع قد تتغير دون تغيير نتائج الواجهة.' },
        { ic: 'network', t: 'عملاء شبكة', h: 'البروتوكول (HTTP/1 أو 2) تفصيل لا يظهر للمستعمل.' },
        { ic: 'bank', t: 'مالية', h: 'قواعد الرسوم والضرائب في مكان واحد.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`string id = "ORD-" + string(5 - n.size(), '0') + n;   // ✗ مكرر في 12 مكانًا`, why: 'تغيير الصيغة يستلزم البحث عن كل نسخة، وكل نسخة منسية خطأ جديد.', right: String.raw`string id = OrderId(n).str();    // ✓ مكان واحد`, avoid: 'اجعل الصيغة سرًا لصنف واحد.' },
      { t: 'fix', wrong: String.raw`const vector<pair<string,int>>& top() const;   // ✗ يكشف بنية التخزين`, why: 'المستعمل سيعتمد على أن العناصر أزواج، فلا تستطيع تغيير التمثيل.', right: String.raw`vector<string> top(int n) const;    // ✓ يعبّر عن الغاية فقط`, avoid: 'أرجع ما يحتاجه المستعمل، لا ما تخزنه.' },
      { t: 'fix', wrong: String.raw`class A {
public:
    vector<int> data;
    void sortAscending();        // ✗ الاسم يكشف الخوارزمية
};`, why: 'الاسم والحقل العام يلزمان الصنف بالتنفيذ، فلا يمكن التغيير.', right: String.raw`class A {
    vector<int> data_;
public:
    void normalize();            // ✓ اسم يعبّر عن الغاية
};`, avoid: 'سمِّ الدوال بغايتها لا بآليتها.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['اسأل عن كل صنف: ما السر الذي يخفيه؟ وإن لم يكن له سر فأعد النظر في وجوده.', 'اجمع القرار الواحد في مكان واحد (الصيغة، السياسة، الثابت).', 'أخفِ قرارات الخوارزمية وبنية البيانات خلف أسماء عمليات.', 'قدّر الاحتمال: ما سيتغير على الأرجح يُخفى أولًا.', 'لا تكشف أنواع التخزين من الواجهة.', 'استعمل Pimpl حين يكون تغيير التنفيذ متكررًا وتكلفة إعادة الترجمة مرتفعة.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['إخفاء المعلومات: كل وحدة تحفظ قرارًا تصميميًا قد يتغير.', 'هو أوسع من إخفاء البيانات ويضمه.', 'نخفي الخوارزميات والصيغ والثوابت وبنى البيانات والاعتمادات.', 'لا تُسرّب القرار عبر أسماء أو أنواع في الواجهة.', 'Pimpl يخفي التنفيذ حتى عن ملفات الترجمة.', 'مقياس النجاح: كم موضعًا أعدّل حين يتغير القرار؟ الأفضل واحد.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'تعلمنا ما نخفيه ولماذا. في الدرس القادم، <span class="en">Building Maintainable Classes</span>، نجمع الأفكار كلها في معايير تجعل الصنف سهل الفهم والتعديل بعد شهور: تماسك عالٍ، واعتماد أقل، واتساق، وقابلية اختبار.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب <code>class Invoice</code> بدالة <code>str()</code> تُرجع رقمًا مسبوقًا بالحرف <code>INV-</code> وبعده 4 خانات بأصفار. اطبع <code>Invoice(42).str()</code>.',
      hint: 'استعمل <code>to_string</code> و<code>string(n, \'0\')</code>.',
      solution: { h: 'الناتج <code>INV-0042</code>.', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Invoice {
    int n_;
public:
    explicit Invoice(int n) : n_(n) {}
    string str() const {
        string s = to_string(n_);
        return "INV-" + string(4 - s.size(), '0') + s;
    }
};

int main() {
    cout << Invoice(42).str() << endl;
}` } },
    { type: 'practical', level: 'متوسط',
      q: 'عدّل <code>Leaderboard::top</code> لتُرتَّب تصاعديًا (الأقل أولًا) دون أن يتغير توقيعها. اطبع أول اثنين من نفس البيانات.',
      hint: 'غيّر فقط معامل المقارنة داخل الدالة.',
      solution: { h: 'الناتج <code>Omar Hana</code>.', code: String.raw`#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Leaderboard {
    vector<pair<string, int>> s_;
public:
    void add(const string& n, int v) { s_.push_back({n, v}); }
    vector<string> top(int n) const {
        auto c = s_;
        sort(c.begin(), c.end(), [](auto& a, auto& b) {
            return a.second != b.second ? a.second < b.second : a.first < b.first;
        });
        vector<string> out;
        for (int i = 0; i < n && i < static_cast<int>(c.size()); ++i) out.push_back(c[i].first);
        return out;
    }
};

int main() {
    Leaderboard b;
    b.add("Sara", 80); b.add("Ali", 95); b.add("Hana", 80); b.add("Omar", 60);
    for (auto& n : b.top(2)) cout << n << " ";
    cout << endl;
}` } },
    { type: 'practical', level: 'متقدم',
      q: 'اشرح لماذا يجب تعريف destructor الصنف <code>Stats</code> في ملف الـ <code>.cpp</code> وبعد <code>Impl</code> عند استعمال <code>unique_ptr&lt;Impl&gt;</code> مع Pimpl.',
      hint: 'متى يحتاج <code>unique_ptr</code> إلى النوع كاملًا؟',
      solution: { h: 'لأن <code>unique_ptr</code> يستدعي <code>delete</code> على <code>Impl*</code> عند الحذف، وهذا يتطلب أن يكون <code>Impl</code> نوعًا كاملًا في موضع تعريف الـ destructor. لو تُرك الـ destructor افتراضيًا في الملف الرأسي فسيُولَّد حيث يكون <code>Impl</code> ناقصًا فيفشل الترجمة.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الذي ينص عليه إخفاء المعلومات؟',
      options: ['إخفاء الحقول فقط', 'أن تخفي كل وحدة قرارًا تصميميًا قد يتغير', 'كتابة كل شيء في صنف واحد', 'جعل الدوال عامة'], answer: 1,
      explain: 'المبدأ: حصر معرفة القرار المتغير داخل وحدة.',
      wrong: { 0: 'هذا إخفاء بيانات.', 2: 'عكس المطلوب.', 3: 'عكس المطلوب.' } },
    { type: 'mcq', q: 'أي مما يلي <strong>أقل</strong> احتمالًا لأن يكون «سرًّا» يستحق الإخفاء؟',
      options: ['صيغة رقم الطلب', 'خوارزمية الفرز', 'سياسة الطرد في الذاكرة المؤقتة', 'حقيقة أن 1 + 1 = 2'], answer: 3,
      explain: 'قيمة رياضية ثابتة لا تتغير.',
      wrong: { 0: 'قد تتغير.', 1: 'قد تتغير.', 2: 'قد تتغير.' } },
    { type: 'tf', q: 'إخفاء المعلومات أوسع من إخفاء البيانات.', answer: true,
      explain: 'يشمل الخوارزميات والصيغ والاعتمادات.' },
    { type: 'tf', q: 'وضع اسم الخوارزمية في اسم الدالة العامة (<code>bubbleSort</code>) يخدم إخفاء المعلومات.', answer: false,
      explain: 'يكشف التنفيذ ويقيّد تغييره.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <deque>
#include <iostream>
#include <map>
using namespace std;
class C {
    map<int,int> d_; deque<int> o_;
public:
    void put(int k, int v) {
        if (!d_.count(k)) {
            if (d_.size() == 2) { d_.erase(o_.front()); o_.pop_front(); }
            o_.push_back(k);
        }
        d_[k] = v;
    }
    bool has(int k) const { return d_.count(k) > 0; }
};
int main() {
    C c;
    c.put(1, 1); c.put(2, 2); c.put(3, 3);
    cout << c.has(1) << c.has(2) << c.has(3) << endl;
}`,
      options: ['011', '111', '110', '001'], answer: 0,
      explain: 'السعة 2: عند إضافة 3 يُطرد الأقدم وهو 1، فيبقى 2 و3.',
      wrong: { 1: '1 طُرد.', 2: '3 موجود.', 3: '2 موجود.' } },
    { type: 'error', q: 'ما العيب في هذه الواجهة من منظور إخفاء المعلومات؟', code: String.raw`class Leaderboard {
public:
    const vector<pair<string,int>>& entries() const;
};`,
      options: ['لا يُترجم', 'تكشف أن التخزين أزواج داخل متجه فيعتمد عليها المستعملون', 'تستعمل const', 'تُرجع مرجعًا'], answer: 1,
      explain: 'الواجهة تسرّب بنية التخزين.',
      wrong: { 0: 'يُترجم.', 2: 'const جيد.', 3: 'ليس العيب بحد ذاته.' } },
    { type: 'complete', q: 'أكمل التقنية المسماة Pimpl: Pointer to ________.', code: '// Pimpl', accepted: ['Implementation', 'implementation'],
      explain: 'Pimpl = Pointer to Implementation.' },
    { type: 'analysis', q: 'إن غيّرنا سياسة الطرد من FIFO إلى LRU داخل <code>Cache</code> فقط، فما الذي يتأثر؟',
      options: ['كل مستعملي الصنف', 'الصنف نفسه فقط إن بقيت الواجهة ثابتة', 'المترجم', 'لا شيء'], answer: 1,
      explain: 'التغيير محصور في الوحدة التي تُخفي القرار.',
      wrong: { 0: 'هذا ما نتجنبه.', 2: 'لا علاقة.', 3: 'الصنف يتغير.' } },
    { type: 'thinking', q: 'ما الاختبار العملي لإخفاء معلومات جيد؟',
      options: ['كم موضعًا أعدّل حين يتغير القرار؟ الأقل أفضل', 'كم دالة عامة عندي؟', 'طول الأسماء', 'عدد الملفات'], answer: 0,
      explain: 'النجاح أن يكون التعديل في موضع واحد.',
      wrong: { 1: 'ليس المقياس.', 2: 'ليس المقياس.', 3: 'ليس المقياس.' } }
  ]
};
