/* Module 06 — Lesson 23: Inheritance Design Best Practices */
window.LESSONS['m6-l23'] = {
  ar: 'أفضل ممارسات تصميم الوراثة (Inheritance Design Best Practices)',
  meta: { min: 35, level: 'متقدم' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'هذا الدرس يجمع قواعد الوحدة في دليل عملي لتصميم هرمٍ سليم: ماذا نضع في الأساس، كيف نصمم الهادم والنسخ، متى نستعمل <code>final</code>، وكيف نتجنب التقطيع والأخطاء الشائعة.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: ['تطبيق قائمة تحقق لتصميم هرم.', 'تصميم أساس متعدد الأشكال صحيح (هادم، نسخ).', 'تجنب التقطيع بتعطيل النسخ.', 'استعمال <code>override</code> و<code>final</code>.', 'إبقاء الهرم ضحلًا والواجهة صغيرة.'] }
    ]},
    { id: 'concepts', blocks: [
      { t: 'table', cap: 'قائمة التحقق', head: ['القاعدة', 'السبب'], rows: [
        ['وراثة public لـ is-a فقط', 'استبدال سليم'],
        ['هادم virtual في الأساس متعدد الأشكال', 'حذف آمن'],
        ['override في كل إعادة تعريف', 'كشف الأخطاء'],
        ['عطّل النسخ في الأساس متعدد الأشكال', 'تجنب التقطيع'],
        ['هرم ضحل وواجهة صغيرة', 'سهولة الصيانة'],
        ['فضّل التركيب', 'اقتران أضعف']
      ] },
      { t: 'callout', k: 'key', title: 'قاعدة', h: 'الأساس متعدد الأشكال: هادم <code>virtual</code> + نسخ معطّل + دوال مجردة صغيرة.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'code', level: 'BASIC', title: 'أساس مصمم جيدًا', code: String.raw`#include <iostream>
#include <memory>
using namespace std;

class Shape {
public:
    Shape() = default;
    Shape(const Shape&) = delete;              // prevent slicing
    Shape& operator=(const Shape&) = delete;
    virtual ~Shape() = default;
    virtual double area() const = 0;
};

class Square final : public Shape {
    double s_;
public:
    explicit Square(double s) : s_(s) {}
    double area() const override { return s_ * s_; }
};

int main() {
    unique_ptr<Shape> p = make_unique<Square>(3);
    cout << p->area() << endl;
    // Square a(1); Shape b = a;   // error: copying Shape is deleted
}`,
        output: '9',
        steps: ['النسخ محذوف فلا تقطيع.', 'الهادم افتراضي.', '<code>final</code> يغلق <code>Square</code>.', 'الناتج: <code>9</code>.'],
        why: 'تصميم دفاعي بسيط.' },
      { t: 'h3', h: 'النسخ المتعدد الأشكال: clone' },
      { t: 'code', level: 'INTERMEDIATE', title: 'نسخ بدل التقطيع', code: String.raw`#include <iostream>
#include <memory>
using namespace std;

struct Shape {
    virtual ~Shape() = default;
    virtual unique_ptr<Shape> clone() const = 0;
    virtual const char* name() const = 0;
};
struct Circle : Shape {
    unique_ptr<Shape> clone() const override { return make_unique<Circle>(*this); }
    const char* name() const override { return "circle"; }
};

int main() {
    unique_ptr<Shape> a = make_unique<Circle>();
    unique_ptr<Shape> b = a->clone();          // copy with the real type
    cout << b->name() << endl;
}`,
        output: 'circle',
        steps: ['<code>clone</code> تنسخ الكائن بنوعه الحقيقي.', 'بدل نسخ الأساس فقط.', 'الناتج: <code>circle</code>.'],
        why: 'النسخ عبر الأساس يحتاج دالة افتراضية.' },
      { t: 'h3', h: 'واجهة صغيرة وتحقق' },
      { t: 'code', level: 'ADVANCED', title: 'NVI: واجهة عامة غير افتراضية', code: String.raw`#include <iostream>
using namespace std;

class Task {
public:
    virtual ~Task() = default;
    void run() {                               // non-virtual public API
        cout << "start ";
        doRun();                               // customization point
        cout << "end" << endl;
    }
private:
    virtual void doRun() = 0;
};

class Print : public Task {
    void doRun() override { cout << "printing "; }
};

int main() { Print p; p.run(); }`,
        output: 'start printing end',
        steps: ['الدالة العامة تضبط الخطوات الثابتة.', 'المشتقات تخصص جزءًا خاصًا فقط.', 'الناتج: <code>start printing end</code>.'],
        why: 'نمط NVI يحمي ثوابت الأساس.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm6a-hierarchy', title: 'Inheritance Design Best Practices', cap: 'قائمة قواعد تجمع ما تعلمناه في الوحدة.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'REAL-WORLD', title: 'إشعارات', code: String.raw`#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

class Notifier {
public:
    virtual ~Notifier() = default;
    virtual void send(const string& m) const = 0;
};
class Email final : public Notifier { public: void send(const string& m) const override { cout << "email: " << m << endl; } };
class Sms final : public Notifier { public: void send(const string& m) const override { cout << "sms: " << m << endl; } };

int main() {
    vector<unique_ptr<Notifier>> v;
    v.push_back(make_unique<Email>());
    v.push_back(make_unique<Sms>());
    for (auto& n : v) n->send("hello");
}`,
        output: 'email: hello\nsms: hello',
        steps: ['واجهة صغيرة (دالة واحدة) وأصناف نهائية.'],
        why: 'تصميم بسيط وقابل للتوسع.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'تجنب', head: ['الخطأ', 'البديل'], rows: [
        ['هرم عميق', 'هرم ضحل/تركيب'],
        ['وراثة للتوفير', 'تركيب'],
        ['نسخ الأساس', 'clone'],
        ['بيانات في أساس المتعدد', 'واجهات']
      ] }
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'api', t: 'واجهات', h: 'دالة أو اثنتان.' },
        { ic: 'plug', t: 'إضافات', h: 'Notifier متعدد التنفيذ.' },
        { ic: 'ui', t: 'واجهة', h: 'Widget بأساس صغير.' },
        { ic: 'game', t: 'لعبة', h: 'Entity ومكونات.' }
      ] }
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`struct Base { virtual void f() {} };   // ✗ هادم غير virtual`, why: 'حذف غير آمن.', right: String.raw`struct Base { virtual ~Base() = default; };   // ✓`, avoid: 'هادم virtual.' },
      { t: 'fix', wrong: String.raw`Shape s = circle;   // ✗ تقطيع`, why: 'يفقد المشتق.', right: String.raw`unique_ptr<Shape> s = circle.clone();   // ✓`, avoid: 'استعمل clone.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: ['is-a + استبدال قبل الوراثة.', 'هادم virtual وعطّل النسخ.', 'override وfinal.', 'واجهة صغيرة.', 'هرم ضحل.', 'فضّل التركيب.'] }
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: ['صمم الأساس متعدد الأشكال بعناية.', 'النسخ عبر clone.', 'NVI يحمي الثوابت.', 'override/final دائمًا.', 'الأبسط هو الأفضل.'] }
    ]},
    { id: 'next', blocks: [
      { t: 'p', h: 'أنهيت الوحدة السادسة. الوحدة السابعة: <strong>تعدد الأشكال</strong> (<span class="en">Polymorphism</span>).' }
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ',
      q: 'اكتب أساسًا بهادم افتراضي ونسخ محذوف ومشتقًا.',
      hint: 'قائمة التحقق.',
      solution: { h: 'الناتج <code>ok</code>.', code: String.raw`#include <iostream>
using namespace std;

struct B { B() = default; B(const B&) = delete; virtual ~B() = default; virtual const char* f() const { return "ok"; } };
struct D : B {};

int main() { D d; cout << d.f() << endl; }` } },
    { type: 'practical', level: 'متوسط',
      q: 'أضف <code>clone()</code> إلى أساس ومشتق واطبع نوع النسخة.',
      hint: 'نسخ افتراضي.',
      solution: { h: 'الناتج <code>dog</code>.', code: String.raw`#include <iostream>
#include <memory>
using namespace std;

struct A { virtual ~A() = default; virtual unique_ptr<A> clone() const = 0; virtual const char* n() const = 0; };
struct Dog : A { unique_ptr<A> clone() const override { return make_unique<Dog>(*this); } const char* n() const override { return "dog"; } };

int main() { unique_ptr<A> a = make_unique<Dog>(); cout << a->clone()->n() << endl; }` } },
    { type: 'practical', level: 'متقدم',
      q: 'ما فائدة نمط NVI؟',
      hint: 'ثوابت الأساس.',
      solution: { h: 'يجعل الدالة العامة غير افتراضية فتضبط الخطوات الثابتة (قبل/بعد)، وتترك نقاط التخصيص خاصة للمشتقات.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'أي قاعدة لحذف آمن؟',
      options: ['هادم virtual', 'هادم private', 'لا هادم', 'static'], answer: 0,
      explain: 'virtual.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. virtual.', 2: 'هذا الخيار لا يطابق القاعدة. virtual.', 3: 'هذا الخيار لا يطابق القاعدة. virtual.' } },
    { type: 'mcq', q: 'كيف نتجنب التقطيع؟',
      options: ['تعطيل النسخ واستعمال clone', 'تسريع', 'friend', 'static'], answer: 0,
      explain: 'منع النسخ.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. منع النسخ.', 2: 'هذا الخيار لا يطابق القاعدة. منع النسخ.', 3: 'هذا الخيار لا يطابق القاعدة. منع النسخ.' } },
    { type: 'tf', q: 'الهرم الضحل أفضل.', answer: true,
      explain: 'صيانة أسهل.' },
    { type: 'tf', q: 'override اختيارية ولا فائدة منها.', answer: false,
      explain: 'مفيدة جدًا.' },
    { type: 'predict', q: 'ما ناتج البرنامج؟', code: String.raw`#include <iostream>
using namespace std;
class T {
public:
    virtual ~T() = default;
    void run() { cout << "["; step(); cout << "]" << endl; }
private:
    virtual void step() = 0;
};
class U : public T { void step() override { cout << "x"; } };
int main() { U u; u.run(); }`,
      options: ['[x]', 'x', '[]', 'خطأ'], answer: 0,
      explain: 'NVI.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. NVI.', 2: 'هذا الخيار لا يطابق القاعدة. NVI.', 3: 'هذا الخيار لا يطابق القاعدة. NVI.' } },
    { type: 'error', q: 'ما المشكلة؟', code: String.raw`struct B { virtual void f() {} };
B* p = new D; delete p;`,
      options: ['هادم غير افتراضي', 'لا يُترجم', 'بطيء', 'لا مشكلة'], answer: 0,
      explain: 'سلوك غير معرّف.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. سلوك غير معرّف.', 2: 'هذا الخيار لا يطابق القاعدة. سلوك غير معرّف.', 3: 'هذا الخيار لا يطابق القاعدة. سلوك غير معرّف.' } },
    { type: 'complete', q: 'أكمل لإغلاق الصنف.', code: 'class Square ______ : public Shape {};', accepted: ['final'],
      explain: 'final.' },
    { type: 'analysis', q: 'لماذا نعطل النسخ في الأساس؟',
      options: ['لتجنب التقطيع', 'للسرعة', 'لإخفاء الأعضاء', 'لتقليل الكود'], answer: 0,
      explain: 'التقطيع.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. التقطيع.', 2: 'هذا الخيار لا يطابق القاعدة. التقطيع.', 3: 'هذا الخيار لا يطابق القاعدة. التقطيع.' } },
    { type: 'thinking', q: 'ما فائدة final؟',
      options: ['إغلاق التوسعة عند الحاجة', 'تسريع دائمًا', 'إخفاء', 'حذف'], answer: 0,
      explain: 'تصميم نهائي.',
      wrong: { 1: 'هذا الخيار لا يطابق القاعدة. تصميم نهائي.', 2: 'هذا الخيار لا يطابق القاعدة. تصميم نهائي.', 3: 'هذا الخيار لا يطابق القاعدة. تصميم نهائي.' } }
  ]
};
