/* Module 06 — Lesson 06: Private Inheritance */
window.LESSONS['m6-l6'] = {
  ar: 'الوراثة الخاصة (Private Inheritance)',
  meta: { min: 30, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'في <code>class D : private B</code> تصير كل أعضاء الأساس العامة والمحمية <strong>خاصة</strong> داخل <code>D</code>. تعني العلاقة «مُنفَّذ بواسطة» (<span class="en">implemented-in-terms-of</span>) وليس is-a. نادرًا ما تحتاجها، والتركيب غالبًا أبسط، لكنها تفيد حين نحتاج الوصول إلى أعضاء protected أو نتخصص في دوال افتراضية.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['معرفة أثر private على أعضاء الأساس.', 'التمييز بين is-a و«implemented-in-terms-of».', 'كشف عضو واحد بـ <code>using</code>.', 'معرفة أن upcast ممنوع من الخارج.', 'المقارنة بالتركيب.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'الوصول في الوراثة الخاصة', head: ['في الأساس', 'في المشتق'], rows: [
        ['public', 'private'],
        ['protected', 'private'],
        ['private', 'غير متاح']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'الوراثة الخاصة «سر تنفيذ»: لا يعرف الخارج أن D مشتق من B. وهي الافتراضية في <code>class</code> إن لم تكتب نوعها!' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'تنفيذ داخلي', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

class Stack : private vector<int> {
public:
    void push(int x) { push_back(x); }
    int pop() { int v = back(); pop_back(); return v; }
    bool empty() const { return vector<int>::empty(); }
};

int main() {
    Stack s;
    s.push(1); s.push(2);
    cout << s.pop() << s.pop() << " " << boolalpha << s.empty() << endl;
    // s.size() -> error: hidden
}`,
        output: '21 true',
        steps: ['<code>Stack</code> يستعمل <code>vector</code> داخليًا دون كشف واجهته.', 'الخارج يرى <code>push</code> و<code>pop</code> و<code>empty</code> فقط.', 'الناتج: <code>21 true</code>.'],
        why: 'هذا يعمل لكن <code>vector</code> عضو هنا أبسط وأوضح.' },
      { t: 'h3', h: 'كشف عضو واحد بـ using' },
      { t: 'code', level: 'INTERMEDIATE', title: 'إتاحة ما نريد', code: String.raw`#include <iostream>
#include <string>
using namespace std;

class Text : private string {
public:
    using string::size;                  // expose only size()
    using string::string;                // inherit constructors
};

int main() {
    Text t("hello");
    cout << t.size() << endl;
}`,
        output: '5',
        steps: ['كل أعضاء <code>string</code> خاصة إلا ما كشفناه.', '<code>using string::size</code> تعيد <code>size</code> عامة.', 'الناتج: <code>5</code>.'],
        why: 'نكشف فقط ما يلزم.' },
      { t: 'h3', h: 'بديل: التركيب' },
      { t: 'code', level: 'ADVANCED', title: 'الأوضح والأكثر مرونة', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

class Stack {
    vector<int> v_;
public:
    void push(int x) { v_.push_back(x); }
    int pop() { int x = v_.back(); v_.pop_back(); return x; }
    bool empty() const { return v_.empty(); }
};

int main() {
    Stack s;
    s.push(3); s.push(4);
    cout << s.pop() << s.pop() << " " << boolalpha << s.empty() << endl;
}`,
        output: '43 true',
        steps: ['السلوك نفسه بعضو <code>vector</code> بدل وراثة خاصة.', 'لا اقتران بالوراثة ولا مخاطر تحويل.', 'الناتج: <code>43 true</code>.'],
        why: 'الوراثة الخاصة تُفضَّل فقط إن احتجنا ميزة منها (protected أو virtual).' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm6a-hierarchy', title: 'Private Inheritance', cap: 'الوراثة الخاصة تعني «يُنفَّذ بواسطة» لا «هو نوع من».' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'مسجل مبني على كتابة', code: String.raw`#include <iostream>
#include <sstream>
using namespace std;

class Recorder : private ostringstream {
public:
    void note(const string& s) { *this << s << ";"; }
    string text() const { return str(); }
};

int main() {
    Recorder r;
    r.note("a"); r.note("b");
    cout << r.text() << endl;
}`,
        output: 'a;b;',
        steps: ['<code>Recorder</code> يستعمل ostringstream داخليًا.', 'الخارج لا يراه كـ stream.'],
        why: 'ما زال التركيب بديلًا شائعًا.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'الوراثة الخاصة مقابل التركيب', head: ['', 'private', 'تركيب'], rows: [
        ['العلاقة', 'implemented-in-terms-of', 'has-a'],
        ['الاقتران', 'أعلى', 'أقل'],
        ['الوصول لـ protected', 'نعم', 'لا'],
        ['الأفضلية', 'نادرة', 'الغالب']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'lock', t: 'تنفيذ', h: 'إخفاء الصنف المُستعمل.' },
        { ic: 'proto', t: 'protected', h: 'حاجة للوصول للأعضاء المحمية.' },
        { ic: 'virt', t: 'virtual', h: 'تخصيص دالة افتراضية.' },
        { ic: 'rare', t: 'نادر', h: 'غالبًا التركيب.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`class Dog : Animal {};   // ✗ private افتراضيًا`, why: 'لا يعبّر عن is-a ولا يراه الخارج.', right: String.raw`class Dog : public Animal {};   // ✓`, avoid: 'اكتب النوع صراحة.' },
      { t: 'fix', wrong: String.raw`Base* p = &derived;   // ✗ من الخارج مع private`, why: 'العلاقة غير مرئية.', right: String.raw`// اجعلها public أو أضف دالة تحويل صريحة`, avoid: 'لا تعتمد على upcast.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['فضّل التركيب على الوراثة الخاصة.', 'استعمل using لكشف ما يلزم فقط.', 'وثّق أن العلاقة implemented-in-terms-of.', 'اكتب نوع الوراثة صراحة.', 'لا تستعملها لـ is-a.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['الوراثة الخاصة تجعل كل أعضاء الأساس خاصة.', 'تعني «مُنفَّذ بواسطة».', 'using يكشف عضوًا بعينه.', 'الافتراضي في class هو private.', 'التركيب غالبًا أفضل.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'الدرس القادم: <span class="en">Single Inheritance</span>.' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اجعل <code>Safe</code> يرث <code>Lock</code> وراثة خاصة ويكشف <code>open()</code> فقط.',
      hint: 'using.',
      solution: { h: 'الناتج <code>opened</code>.', code: String.raw`#include <iostream>
using namespace std;

struct Lock { void open() const { cout << "opened" << endl; } void jam() const {} };
class Safe : private Lock { public: using Lock::open; };

int main() { Safe().open(); }` } },
    { type: 'practical', level: 'متوسط',
      q: 'أعد كتابة <code>Stack</code> بالتركيب مع <code>push</code> و<code>top</code>.',
      hint: 'عضو vector.',
      solution: { h: 'الناتج <code>9</code>.', code: String.raw`#include <iostream>
#include <vector>
using namespace std;

class Stack {
    vector<int> v_;
public:
    void push(int x) { v_.push_back(x); }
    int top() const { return v_.back(); }
};

int main() { Stack s; s.push(4); s.push(9); cout << s.top() << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'اذكر حالة تفيد فيها الوراثة الخاصة دون التركيب.',
      hint: 'الوصول لـ protected.',
      solution: { h: 'حين نحتاج الوصول إلى أعضاء protected في الأساس أو إعادة تعريف دالة افتراضية فيه، وهو ما لا يتيحه التركيب.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ماذا يصير public الأساس في الوراثة الخاصة؟',
      options: ['private', 'public', 'protected', 'محذوف'], answer: 0,
      explain: 'يصير خاصًا.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. يصير خاصًا.', 2: 'هذا الخيار لا يطابق القاعدة. يصير خاصًا.', 3: 'هذا الخيار لا يطابق القاعدة. يصير خاصًا.' } },
    { type: 'mcq', q: 'ماذا تعني الوراثة الخاصة؟',
      options: ['مُنفَّذ بواسطة', 'is-a', 'has-a', 'friend'], answer: 0,
      explain: 'تفصيل تنفيذ.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تفصيل تنفيذ.', 2: 'هذا الخيار لا يطابق القاعدة. تفصيل تنفيذ.', 3: 'هذا الخيار لا يطابق القاعدة. تفصيل تنفيذ.' } },
    { type: 'tf', q: 'الوراثة الافتراضية في class هي private.', answer: true,
      explain: 'اكتب public صراحة.' },
    { type: 'tf', q: 'الوراثة الخاصة هي الأفضل لإعادة الاستعمال دائمًا.', answer: false,
      explain: 'التركيب غالبًا أفضل.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
struct B { int f() const { return 4; } };
class D : private B { public: using B::f; };
int main() { cout << D().f() << endl; }`,
      options: ['4', '0', 'خطأ', '2'], answer: 0,
      explain: 'using يكشف f.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. using يكشف f.', 2: 'هذا الخيار لا يطابق القاعدة. using يكشف f.', 3: 'هذا الخيار لا يطابق القاعدة. using يكشف f.' } },
    { type: 'error', q: 'لماذا الخطأ؟', code: String.raw`struct B { void f() {} };
class D : private B {};
int main() { D d; d.f(); }`,
      options: ['f خاصة في D', 'لأن struct', 'لأن main', 'لا خطأ'], answer: 0,
      explain: 'الأساس عام صار خاصًا.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. الأساس عام صار خاصًا.', 2: 'هذا الخيار لا يطابق القاعدة. الأساس عام صار خاصًا.', 3: 'هذا الخيار لا يطابق القاعدة. الأساس عام صار خاصًا.' } },
    { type: 'complete', q: 'أكمل لكشف الدالة.', code: '______ B::f;', accepted: ['using'],
      explain: 'using.' },
    { type: 'analysis', q: 'ما البديل الأفضل غالبًا؟',
      options: ['التركيب', 'public', 'protected', 'friend'], answer: 0,
      explain: 'أبسط وأقل اقترانًا.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. أبسط وأقل اقترانًا.', 2: 'هذا الخيار لا يطابق القاعدة. أبسط وأقل اقترانًا.', 3: 'هذا الخيار لا يطابق القاعدة. أبسط وأقل اقترانًا.' } },
    { type: 'thinking', q: 'متى لا يغني التركيب عن الوراثة الخاصة؟',
      options: ['حين نحتاج protected أو virtual في الأساس', 'دائمًا', 'أبدًا', 'حين نريد سرعة'], answer: 0,
      explain: 'ميزتان لا يوفرهما التركيب.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. ميزتان لا يوفرهما التركيب.', 2: 'هذا الخيار لا يطابق القاعدة. ميزتان لا يوفرهما التركيب.', 3: 'هذا الخيار لا يطابق القاعدة. ميزتان لا يوفرهما التركيب.' } }
  ]
};
