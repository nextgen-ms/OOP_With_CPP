/* Module 02 — Lesson 19: Organizing Classes */
window.LESSONS['m2-l19'] = {
  ar: 'تنظيم الـ Classes: ملفات .h و .cpp',
  meta: { min: 28, level: 'متوسط' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'حتى الآن كتبنا كل شيء في ملف واحد: الـ class ثم <code>main</code>. هذا مناسب للتعلم، لكنه لا يصمد في مشروع حقيقي. تخيّل أن لديك عشرين class وكل واحد يحتاج مئات الأسطر: ملف واحد بهذا الحجم يصعب قراءته، ويُعاد ترجمته كاملًا عند أي تعديل صغير، ولا يستطيع فريقك العمل عليه معًا.' },
      { t: 'p', h: 'الحل الذي تتبعه كل مشاريع <span class="en">C++</span> هو <strong>فصل الواجهة عن التنفيذ</strong>: ملف <span class="en">header</span> (<code>.h</code>) يصرّح بما يقدمه الـ class، وملف <span class="en">source</span> (<code>.cpp</code>) يحتوي كيف يعمل. في هذا الدرس نتعلم كيف تُقسَّم الأمور، ولماذا نحتاج <span class="en">include guards</span>، وما معنى التصريح والتعريف، وكيف يبدو مشروع منظم.' },
      { t: 'callout', k: 'info', title: 'ملاحظة عن الأمثلة', h: 'الموقع لا يُشغّل الكود. الأمثلة متعددة الملفات تظهر بعلامات <code>===== file =====</code> تفصل بين الملفات، وكل ملف منها يُحفظ باسمه ثم تُترجم ملفات <code>.cpp</code> معًا.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'التمييز بين <span class="en">declaration</span> (التصريح) و<span class="en">definition</span> (التعريف).',
        'تقسيم class إلى <code>.h</code> يحوي الواجهة و<code>.cpp</code> يحوي التنفيذ باستخدام <code>Class::method</code>.',
        'حماية الـ header من التضمين المتكرر بـ <span class="en">include guards</span> أو <code>#pragma once</code>.',
        'فهم متى تكون الدالة <code>inline</code> ولماذا يجوز تعريفها داخل الـ header.',
        'استخدام <span class="en">forward declaration</span> لتقليل الاعتماد بين الملفات.',
        'رسم هيكل مشروع بسيط: class واحد لكل ملفين، ومجلدات للواجهة والتنفيذ.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'h3', h: 'التصريح والتعريف' },
      { t: 'def', term: 'Declaration', h: 'تصريح: يخبر المترجم أن اسمًا موجود (دالة أو class أو متغير) وبأي شكل، دون أن يحدد جسمها. يجوز تكراره في أكثر من ملف.' },
      { t: 'def', term: 'Definition', h: 'تعريف: يعطي الشيء وجوده الفعلي (جسم الدالة أو الذاكرة). يجب أن يكون <strong>واحدًا فقط</strong> في البرنامج كله، وهذا هو <span class="en">One Definition Rule</span>.' },
      { t: 'h3', h: 'ماذا نضع في الـ header وماذا في الـ cpp؟' },
      { t: 'table', head: ['الملف', 'يحتوي', 'مثال'], rows: [
        ['<code>.h</code>', 'تعريف الـ class (الأعضاء وتصريحات الدوال)، الدوال <code>inline</code> القصيرة، التصريحات', '<code>class Book { void print() const; };</code>'],
        ['<code>.cpp</code>', 'تعريفات الدوال الأعضاء بصيغة <code>Class::method</code>', '<code>void Book::print() const { ... }</code>']
      ]},
      { t: 'h3', h: 'عامل نطاق الدقة :: ' },
      { t: 'p', h: 'خارج جسم الـ class نكتب اسم الدالة مسبوقًا باسم الـ class وعامل <code>::</code> (<span class="en">scope resolution</span>) ليعرف المترجم أن هذه الدالة تنتمي للـ class: <code>int Counter::get() const</code>. التوقيع (النوع والمعاملات و<code>const</code>) يجب أن يطابق التصريح تمامًا.' },
      { t: 'h3', h: 'كيف يتم البناء؟' },
      { t: 'p', h: 'المترجم يعامل كل ملف <code>.cpp</code> كوحدة ترجمة مستقلة (<span class="en">translation unit</span>): يقرأ <code>#include</code> كأنه لصق نص الـ header في مكانه، ثم ينتج ملفًا كائنيًا (<code>.o</code>). بعدها يربط الـ <span class="en">linker</span> الملفات الكائنية ويصل كل استدعاء بتعريفه الوحيد.' }
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'Include guards و #pragma once' },
      { t: 'p', h: 'إذا ضمّن ملف واحد الـ header مرتين (مباشرة أو عبر header آخر) يظهر تعريف الـ class مرتين، فيشتكي المترجم من <span class="en">redefinition</span>. الحماية التقليدية:' },
      { t: 'code', level: 'BASIC', title: 'شكل الحارس القياسي', code: String.raw`// ===== Book.h =====
#ifndef BOOK_H
#define BOOK_H

class Book { /* ... */ };

#endif // BOOK_H`, steps: ['أول تضمين: <code>BOOK_H</code> غير معرّف، فيُقرأ المحتوى ويُعرَّف الماكرو.', 'أي تضمين لاحق في نفس وحدة الترجمة: الماكرو معرّف، فيتخطى المعالج كل ما بين <code>#ifndef</code> و<code>#endif</code>.'], why: 'الحارس لا يمنع تضمين الملف في وحدات ترجمة مختلفة (وهذا مطلوب)، بل يمنع التكرار داخل وحدة واحدة.' },
      { t: 'p', h: 'البديل الأقصر <code>#pragma once</code> في أول الملف. ليس جزءًا من المعيار الرسمي لكن كل المترجمات الشائعة تدعمه. اختر واحدًا واثبت عليه في المشروع. اسم الماكرو في الطريقة الأولى يجب أن يكون فريدًا، لذلك يُشتق عادة من اسم الملف أو المسار.' },
      { t: 'h3', h: 'inline: التعريف داخل الـ header' },
      { t: 'p', h: 'الدالة العضو المعرَّفة داخل جسم الـ class تُعدّ <code>inline</code> تلقائيًا. وكلمة <code>inline</code> في C++ تعني أساسًا أن الدالة يجوز أن يظهر تعريفها في أكثر من وحدة ترجمة بشرط أن تكون التعريفات متطابقة، وهي ليست أمرًا للمترجم بدمج الكود. لهذا يمكن وضع getter قصير في الـ header بلا مشاكل ربط.' },
      { t: 'callout', k: 'warn', title: 'احذر', h: 'تعريف دالة <strong>عادية</strong> (ليست inline ولا template) في header وتضمينه في ملفي cpp يعطي خطأ <span class="en">multiple definition</span> من الـ linker. إما انقل الجسم إلى cpp أو اجعلها <code>inline</code>.' },
      { t: 'h3', h: 'Forward declaration' },
      { t: 'p', h: 'إذا كان class يحتاج فقط <strong>اسم</strong> class آخر (مؤشر أو مرجع أو اسم في توقيع دالة) فلا داعي لتضمين header الآخر؛ يكفي <code>class Author;</code>. هذا يقلل الاعتماد ويسرّع البناء ويكسر الدورات (<span class="en">circular includes</span>). أما إذا احتجت حجم النوع (عضو بالقيمة، أو استدعاء دالة منه) فيجب التضمين الكامل في الـ cpp.' },
      { t: 'table', head: ['ما تحتاجه', 'يكفي forward declaration؟'], rows: [
        ['مؤشر أو مرجع إلى النوع', 'نعم'],
        ['النوع في توقيع دالة (تصريح فقط)', 'نعم'],
        ['عضو من النوع <strong>بالقيمة</strong>', 'لا، نحتاج الـ header كاملًا'],
        ['استدعاء دالة من النوع أو الوراثة منه', 'لا']
      ]},
      { t: 'h3', h: 'تقسيم الهيكل: class واحد لكل ملفين' },
      { t: 'ul', items: [
        'لكل class ملف <code>Name.h</code> وملف <code>Name.cpp</code> يحملان اسمه تمامًا.',
        'الـ header يضمّن فقط ما يحتاجه لتعريف الواجهة (<code>&lt;string&gt;</code> مثلًا)، ولا يضع <code>using namespace std;</code> أبدًا لأنه سيُفرض على كل من يضمّنه.',
        'الـ cpp يضمّن header الخاص به <strong>أولًا</strong> لإثبات أنه مكتفٍ بذاته.',
        '<code>main.cpp</code> يضمّن الـ headers التي يحتاجها ويجمع الأجزاء.',
        'مجلد <code>include/</code> للواجهات و<code>src/</code> للتنفيذ و<code>tests/</code> للاختبارات، وكلها يرتبها ملف بناء مثل CMake.'
      ]}
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'm2f-project-tree', title: 'هيكل مشروع منظم', cap: 'الواجهات في include، والتنفيذ ونقطة الدخول في src. كل .cpp يُترجم مرة واحدة.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'التصريح ثم التعريف بـ Class::method', code: String.raw`#include <iostream>
using namespace std;

// ---- هذا ما سيكون في Counter.h ----
class Counter {
    int value_ = 0;
public:
    void increment();            // declaration فقط
    int get() const;             // declaration فقط
};

// ---- وهذا ما سيكون في Counter.cpp ----
void Counter::increment() { ++value_; }
int Counter::get() const { return value_; }

int main() {
    Counter c;
    c.increment();
    c.increment();
    cout << c.get() << endl;
}`,
        output: '2',
        steps: ['داخل الـ class كتبنا التصريحات: الاسم والمعاملات ونوع الإرجاع و<code>const</code>.', 'خارجه عرّفنا كل دالة بصيغة <code>Counter::name</code> ليرتبط الجسم بالـ class.', 'داخل الدوال المعرَّفة هكذا نصل لـ <code>value_</code> مباشرة لأننا ضمن نطاق الـ class.', 'استدعاء <code>increment()</code> مرتين يعطي قيمة 2.'],
        why: 'هذه هي الصورة المصغّرة للتقسيم: ما فوق الخط يصلح لملف .h، وما تحته لملف .cpp. نبدأ في ملف واحد لنفهم الصيغة قبل فصل الملفات.',
        notes: ['نسيان <code>const</code> في التعريف بينما هو في التصريح يعطي خطأ: لا توجد دالة بهذا التوقيع في الـ class.'] },
      { t: 'code', level: 'INTERMEDIATE', title: 'فصل Counter إلى ثلاثة ملفات', code: String.raw`===== Counter.h =====
#pragma once

class Counter {
    int value_ = 0;
public:
    void increment();
    int get() const;
    bool isZero() const { return value_ == 0; }   // inline تلقائيًا
};

===== Counter.cpp =====
#include "Counter.h"

void Counter::increment() { ++value_; }
int Counter::get() const { return value_; }

===== main.cpp =====
#include <iostream>
#include "Counter.h"

int main() {
    Counter c;
    std::cout << c.isZero() << " ";
    c.increment();
    std::cout << c.get() << " " << c.isZero() << std::endl;
}`,
        output: '1 1 0',
        steps: ['<code>Counter.h</code> يعرّف الـ class ويصرّح بدوالّه، ويحمل getter قصيرًا معرَّفًا في مكانه.', '<code>Counter.cpp</code> يضمّن الـ header أولًا ثم يعرّف الدالتين غير المضمّنتين.', '<code>main.cpp</code> يضمّن الـ header فقط، ولا يعرف شيئًا عن محتوى <code>Counter.cpp</code>.', 'البناء: <code>g++ -std=c++17 main.cpp Counter.cpp -o app</code>.', 'الناتج: <code>isZero</code> قبل الزيادة 1، ثم القيمة 1، ثم <code>isZero</code> بعدها 0.'],
        why: 'لو عدّلنا جسم <code>increment()</code> فقط أُعيدت ترجمة <code>Counter.cpp</code> وحده ثم الربط، بينما <code>main.cpp</code> لا يتأثر. هذا هو المكسب الحقيقي للتقسيم في المشاريع الكبيرة.',
        notes: ['لاحظ أن <code>main.cpp</code> لا يحتاج <code>using namespace std;</code>؛ كتبنا <code>std::</code> صراحة.', 'المجموعة تُترجم بأمر واحد يضم ملفات الـ cpp كلها.'] },
      { t: 'code', level: 'ADVANCED', title: 'Forward declaration لكسر الدورة بين class ين', code: String.raw`===== Author.h =====
#pragma once
#include <string>

class Book;                              // forward declaration: لا نحتاج الحجم

class Author {
    std::string name_;
    const Book* latest_ = nullptr;       // مؤشر فقط
public:
    explicit Author(std::string n) : name_(std::move(n)) {}
    void setLatest(const Book* b) { latest_ = b; }
    void print() const;                  // التنفيذ في cpp حيث نعرف Book كاملًا
};

===== Book.h =====
#pragma once
#include <string>

class Book {
    std::string title_;
public:
    explicit Book(std::string t) : title_(std::move(t)) {}
    const std::string& title() const { return title_; }
};

===== Author.cpp =====
#include "Author.h"
#include "Book.h"                        // هنا نحتاج التعريف الكامل
#include <iostream>

void Author::print() const {
    std::cout << name_;
    if (latest_) std::cout << " -> " << latest_->title();
    std::cout << std::endl;
}

===== main.cpp =====
#include "Author.h"
#include "Book.h"

int main() {
    Author a("Sara");
    a.print();
    Book b("Clean C++");
    a.setLatest(&b);
    a.print();
}`,
        output: 'Sara\nSara -> Clean C++',
        steps: ['<code>Author.h</code> لا يضمّن <code>Book.h</code>؛ يكتفي بالتصريح <code>class Book;</code> لأن العضو مجرد مؤشر.', 'استدعاء <code>latest_->title()</code> يحتاج التعريف الكامل، فنقلناه إلى <code>Author.cpp</code> الذي يضمّن <code>Book.h</code>.', 'لو احتاج <code>Book.h</code> بدوره إلى Author لكفاه تصريح مماثل، فلا تنشأ دورة تضمين.', 'الطباعة الأولى بلا كتاب، والثانية بعد ربط المؤشر.'],
        why: 'كل header يضمّن أقل ما يمكن. تغيير <code>Book.h</code> لن يُجبر إعادة ترجمة كل من يضمّن <code>Author.h</code> فقط لأنهم يحتاجون Author.',
        notes: ['المؤشر الخام هنا لا يملك الكائن؛ مدى حياة <code>Book</code> مسؤولية من يستخدمه.', 'لا يمكن لتصريح مسبق أن يعوّض عن تضمين عندما تحتاج حجم النوع أو دوالّه.'] },
      { t: 'code', level: 'REAL-WORLD', title: 'مشروع صغير: class Product بمجلدين', code: String.raw`===== include/shop/Product.h =====
#pragma once
#include <string>

namespace shop {

class Product {
    std::string name_;
    double price_;
    int stock_;
public:
    Product(std::string name, double price, int stock);
    const std::string& name() const { return name_; }
    int stock() const { return stock_; }
    bool sell(int n);
    double stockValue() const;
};

} // namespace shop

===== src/Product.cpp =====
#include "shop/Product.h"

namespace shop {

Product::Product(std::string name, double price, int stock)
    : name_(std::move(name)),
      price_(price < 0 ? 0 : price),
      stock_(stock < 0 ? 0 : stock) {}

bool Product::sell(int n) {
    if (n <= 0 || n > stock_) return false;
    stock_ -= n;
    return true;
}

double Product::stockValue() const { return price_ * stock_; }

} // namespace shop

===== src/main.cpp =====
#include <iostream>
#include "shop/Product.h"

int main() {
    shop::Product p("Pen", 2.5, 10);
    std::cout << p.sell(4) << " " << p.stock() << " " << p.stockValue() << std::endl;
    std::cout << p.sell(20) << " " << p.stock() << std::endl;
}`,
        output: '1 6 15\n0 6',
        steps: ['الواجهة في <code>include/shop/</code> والتنفيذ في <code>src/</code>، والـ namespace يمنع تصادم الأسماء مع مكتبات أخرى.', 'الـ constructor يطبّق قاعدة الـ invariant: لا سعر ولا مخزون سالب.', 'البناء: <code>g++ -std=c++17 -Iinclude src/Product.cpp src/main.cpp -o app</code>. الخيار <code>-Iinclude</code> يخبر المترجم بمكان الـ headers.', 'بيع 4 من 10 ينجح فيبقى 6 وقيمة المخزون 6 × 2.5 = 15، وبيع 20 يُرفض والمخزون كما هو.'],
        why: 'هذا هو الشكل الذي سترى عليه معظم المشاريع الحقيقية: مسار الـ include يحمل اسم المكتبة، فيصبح <code>#include "shop/Product.h"</code> واضح المصدر.',
        notes: ['اسم المجلد داخل <code>include</code> يمنع تعارض <code>Product.h</code> مع header بنفس الاسم في مكتبة أخرى.', 'في المشاريع الكبيرة يتولى CMake تمرير أوامر الترجمة بدلًا من كتابتها يدويًا.'] }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'ما الذي يوضع أين؟', head: ['العنصر', 'الـ header (.h)', 'الـ source (.cpp)'], rows: [
        ['تعريف الـ class', 'نعم', 'لا'],
        ['تصريحات الدوال الأعضاء', 'نعم', 'لا'],
        ['أجسام الدوال العادية', 'لا (تسبب multiple definition)', 'نعم'],
        ['أجسام الدوال <code>inline</code> والقصيرة جدًا', 'نعم', 'نادرًا'],
        ['الـ templates (كاملة)', 'نعم', 'لا (يحتاجها المترجم عند الاستخدام)'],
        ['<code>using namespace std;</code>', 'ممنوع', 'مقبول بحذر'],
        ['<code>#include</code> لما يحتاجه التعريف', 'نعم', 'ما يحتاجه التنفيذ فقط']
      ]},
      { t: 'table', cap: '#pragma once مقابل include guard', head: ['الجانب', '#pragma once', '#ifndef / #define / #endif'], rows: [
        ['الكتابة', 'سطر واحد', 'ثلاثة أسطر واسم ماكرو فريد'],
        ['المعيار', 'غير رسمي لكنه مدعوم عمليًا', 'جزء من المعيار'],
        ['خطر الخطأ', 'قليل', 'تكرار اسم الماكرو في ملفين يعطل أحدهما بصمت']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'building', t: 'مكتبة قابلة للنشر', h: 'تسلّم المستخدم ملفات <code>.h</code> مع المكتبة المترجمة، فيرى الواجهة دون أن يرى التنفيذ.' },
        { ic: 'cpu', t: 'أزمنة البناء', h: 'في مشروع كبير يُعاد ترجمة الـ cpp المعدَّل فقط، ويُقلّل التضمين الزائد عدد الملفات المتأثرة بكل تعديل.' },
        { ic: 'code', t: 'العمل الجماعي', h: 'كل مطوّر يملك class في ملفاته، فتقلّ تعارضات الدمج ويسهل أن تراجع الفريق الكود.' },
        { ic: 'shield', t: 'إخفاء التفاصيل', h: 'الحقول الخاصة تبقى في الـ header لكن منطق الدوال المعقد يبقى خارج متناول من يقرأ الواجهة فقط.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`// ===== Point.h =====
class Point {
    int x_, y_;
public:
    int x() const;
};

// ===== main.cpp =====
#include "Point.h"
#include "Point.h"      // ✗ مضمّن مرتين: ERROR: redefinition of 'class Point'`, why: 'بلا حارس، يُنسخ تعريف الـ class مرتين داخل وحدة الترجمة نفسها. يحدث هذا في الغالب بطريقة غير مباشرة عندما يضمّن header آخر نفس الملف.', right: String.raw`// ===== Point.h =====
#pragma once
class Point {
    int x_, y_;
public:
    int x() const;
};`, avoid: 'ابدأ كل header بـ <code>#pragma once</code> أو بحارس، دون استثناء.' },
      { t: 'fix', wrong: String.raw`// ===== Util.h =====
int twice(int x) { return 2 * x; }   // ✗ تعريف عادي في header

// a.cpp و b.cpp يضمّنان Util.h
// الـ linker: multiple definition of 'twice(int)'`, why: 'كل ملف cpp ينتج نسخة من التعريف، فيجد الـ linker تعريفين لنفس الدالة وينتهك قاعدة التعريف الواحد.', right: String.raw`// ===== Util.h =====
inline int twice(int x) { return 2 * x; }   // ✓ inline: التكرار مسموح

// أو: نصرّح في Util.h  int twice(int x);
// ونعرّفها مرة واحدة في Util.cpp`, avoid: 'ضع تصريحًا في الـ header وجسمًا في cpp، أو اجعل الدالة <code>inline</code> إن كانت قصيرة.' },
      { t: 'fix', wrong: String.raw`// ===== Counter.h =====
class Counter {
public:
    int get() const;
};

// ===== Counter.cpp =====
int Counter::get() { return 5; }   // ✗ نسينا const: no declaration matches`, why: 'التوقيع في التعريف يجب أن يطابق التصريح بما في ذلك <code>const</code> بعد القوسين. غير ذلك يعتبره المترجم دالة مختلفة غير موجودة في الـ class.', right: String.raw`int Counter::get() const { return 5; }   // ✓ يطابق التصريح`, avoid: 'انسخ التوقيع من الـ header ثم أضف <code>Class::</code> قبل الاسم.' },
      { t: 'fix', wrong: String.raw`// ===== Util.h =====
#pragma once
#include <string>
using namespace std;         // ✗ يُفرض على كل من يضمّن هذا الملف
string shout(const string& s);`, why: 'أي ملف يضمّن هذا الـ header سيحصل على <code>using namespace std;</code> دون أن يختار ذلك، وقد يسبب تعارض أسماء يصعب تتبعه.', right: String.raw`// ===== Util.h =====
#pragma once
#include <string>
std::string shout(const std::string& s);   // ✓ أسماء مؤهلة`, avoid: 'في الـ headers اكتب <code>std::</code> دائمًا.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'ملف header وملف cpp لكل class، يحملان اسمه، ومعهما حارس تضمين.',
        'اجعل الـ header <strong>مكتفيًا بذاته</strong>: يضمّن ما يحتاجه كي يُترجم لو كان أول سطر في ملف.',
        'ضمّن header الـ class أولًا في ملف الـ cpp الخاص به لتكشف أي نقص في الاكتفاء الذاتي مبكرًا.',
        'لا تضع <code>using namespace</code> في أي header.',
        'استخدم forward declaration كلما كان المؤشر أو المرجع يكفي.',
        'اجعل الـ getter القصير فقط داخل الـ header، وانقل المنطق الأطول إلى cpp.',
        'استخدم namespace باسم المشروع، ومسارات تضمين تحمل اسم المكتبة.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'التصريح يخبر باسم الشيء وشكله، والتعريف يمنحه وجوده، ويجب أن يكون التعريف واحدًا في البرنامج.',
        'الـ header يحمل الواجهة، والـ cpp يحمل التنفيذ بصيغة <code>Class::method</code> بتوقيع مطابق تمامًا.',
        '<code>#pragma once</code> أو include guard يمنعان التعريف المكرر داخل وحدة الترجمة.',
        'الدالة <code>inline</code> يجوز تعريفها في header؛ الدالة العادية لا.',
        'الـ forward declaration تكفي عند الحاجة للاسم فقط، وتقلل الاعتماد.',
        'الهيكل المنظم: class واحد لكل ملفين، وواجهات في <code>include</code>، وتنفيذ في <code>src</code>.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'مبتدئ', q: 'قسّم الـ class التالي إلى <code>Light.h</code> و<code>Light.cpp</code> مع <code>#pragma once</code>، بحيث تكون <code>toggle()</code> معرَّفة في الـ cpp و<code>isOn()</code> داخل الـ header.<br><code>class Light { bool on_ = false; public: void toggle() { on_ = !on_; } bool isOn() const { return on_; } };</code>',
      hint: 'انقل جسم <code>toggle</code> فقط، واكتب <code>void Light::toggle()</code>.',
      solution: { h: 'التصريح في الـ header والتعريف في الـ cpp، و<code>isOn</code> تبقى inline داخل الـ class.', code: String.raw`===== Light.h =====
#pragma once

class Light {
    bool on_ = false;
public:
    void toggle();
    bool isOn() const { return on_; }
};

===== Light.cpp =====
#include "Light.h"

void Light::toggle() { on_ = !on_; }` } },
    { type: 'thinking', level: 'متوسط', q: 'في <code>Order.h</code> تحتاج الدالة <code>void addCustomer(const Customer&amp; c);</code> وعضوًا <code>Customer* owner_;</code>. هل تضمّن <code>Customer.h</code> في الـ header؟ وما الذي يتغير لو كان العضو <code>Customer owner_;</code> بالقيمة؟',
      hint: 'اسأل: هل يحتاج المترجم حجم Customer في هذا الملف؟',
      solution: { h: 'يكفي <code>class Customer;</code> لأن المرجع والمؤشر لا يحتاجان الحجم، ونضمّن <code>Customer.h</code> في <code>Order.cpp</code>. لو صار العضو بالقيمة لوجب تضمين <code>Customer.h</code> في الـ header لأن المترجم يحتاج الحجم ليحدد حجم <code>Order</code> نفسه.' } },
    { type: 'analysis', level: 'متقدم', q: 'يشتكي الـ linker من <code>multiple definition of Config::path()</code> بعد تضمين <code>Config.h</code> في ملفين. ما السبب؟ وما حلّان ممكنان؟',
      code: String.raw`// Config.h
#pragma once
#include <string>
class Config {
public:
    std::string path();
};
std::string Config::path() { return "app.ini"; }`,
      hint: 'انظر أين كُتب جسم الدالة وفي أي ملف.',
      solution: { h: 'الجسم مكتوب خارج الـ class في الـ header وليس <code>inline</code>، فيُنتج كل cpp يضمّنه تعريفًا خاصًا به وينتهك قاعدة التعريف الواحد. الحل الأول: نقل التعريف إلى <code>Config.cpp</code>. الحل الثاني: كتابة <code>inline</code> قبل التعريف، أو تعريف الدالة داخل جسم الـ class. لاحظ أن <code>#pragma once</code> لا يساعد هنا لأنه يعمل داخل وحدة ترجمة واحدة فقط.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما الفرق بين التصريح والتعريف؟', options: ['لا فرق بينهما', 'التصريح يعلن الاسم والشكل، والتعريف يعطي الجسم أو الذاكرة', 'التعريف يُكتب في الـ header فقط', 'التصريح يخص الـ classes فقط'], answer: 1,
      explain: 'التصريح يخبر المترجم بوجود الاسم وشكله، ويجوز تكراره. التعريف يمنحه وجودًا فعليًا ويجب أن يكون واحدًا.',
      wrong: { 0: 'هناك فرق جوهري، وعليه تقوم قاعدة التعريف الواحد.', 2: 'التعريفات العادية تبقى في cpp وإلا تعددت.', 3: 'ينطبق المفهوم على الدوال والمتغيرات والـ classes.' } },
    { type: 'mcq', q: 'ما وظيفة <code>#pragma once</code> أو <code>#ifndef/#define/#endif</code> في الـ header؟', options: ['تسريع تنفيذ البرنامج', 'منع تضمين الملف أكثر من مرة في وحدة الترجمة نفسها', 'إخفاء الكود عن المستخدم', 'جعل الدوال inline'], answer: 1,
      explain: 'الحارس يمنع تكرار محتوى الـ header داخل وحدة ترجمة واحدة، فلا يظهر تعريف الـ class مرتين.',
      wrong: { 0: 'لا أثر له على وقت التشغيل.', 2: 'الـ header يبقى مرئيًا بالكامل.', 3: 'لا علاقة له بـ inline.' } },
    { type: 'tf', q: 'الدالة العضو المعرَّفة داخل جسم الـ class تُعتبر <code>inline</code> تلقائيًا.', answer: true, explain: 'هذه قاعدة اللغة، ولهذا يجوز وضع getter قصير داخل الـ header دون خطأ ربط.' },
    { type: 'tf', q: 'يجوز وضع <code>using namespace std;</code> في header لأنه يوفر الكتابة.', answer: false, explain: 'سيُفرض على كل ملف يضمّن الـ header، وقد يسبب تعارض أسماء. في الـ headers نستخدم <code>std::</code>.' },
    { type: 'predict', q: 'ما ناتج هذا البرنامج؟', code: String.raw`#include <iostream>
using namespace std;

class Box {
    int n_ = 3;
public:
    int get() const;
    void add(int k);
};

void Box::add(int k) { n_ += k; }
int Box::get() const { return n_ * 2; }

int main() {
    Box b;
    b.add(4);
    cout << b.get();
}`, options: ['14', '7', '8', 'خطأ ترجمة'], answer: 0,
      explain: 'n_ تبدأ بـ 3 ثم تصبح 7 بعد <code>add(4)</code>، والدالة <code>get()</code> ترجع 7 × 2 = 14.',
      wrong: { 1: 'نسيت الضرب في 2 داخل get.', 2: 'تجاهلت قيمة n_ الابتدائية 3 عند الجمع.', 3: 'التعريفات بـ <code>Box::</code> مطابقة للتصريحات.' } },
    { type: 'error', q: 'لماذا لا يترجم هذا الكود؟', code: String.raw`class Timer {
public:
    int elapsed() const;
};

int Timer::elapsed() { return 10; }`, options: ['لأن الدالة لا يجوز تعريفها خارج الـ class', 'لأن التعريف نسي const فلا يطابق التصريح', 'لأن Timer كلمة محجوزة', 'لا يوجد خطأ'], answer: 1,
      explain: 'الـ <code>const</code> جزء من توقيع الدالة العضو. التعريف بدونها دالة مختلفة غير مصرَّح بها داخل الـ class.',
      wrong: { 0: 'التعريف خارج الـ class هو الأسلوب المعتاد.', 2: 'ليست كلمة محجوزة.', 3: 'يوجد خطأ في تطابق التوقيع.' } },
    { type: 'complete', q: 'أكمل الحارس الذي يمنع التضمين المتكرر:', code: String.raw`#ifndef STUDENT_H
____ STUDENT_H

class Student { };

#endif`, accepted: ['#define', 'define'], explain: 'السطر <code>#define STUDENT_H</code> يعرّف الماكرو بعد أول تضمين، فيتخطى المعالج المحتوى في المرات التالية.' },
    { type: 'analysis', q: 'ملف <code>Author.h</code> فيه عضو <code>const Book* latest_;</code> ويستخدم الاسم <code>Book</code> فقط في المؤشر. ما أفضل أسلوب للـ header؟', options: ['<code>#include "Book.h"</code> دائمًا', '<code>class Book;</code> ثم تضمين Book.h في Author.cpp', 'نسخ تعريف Book داخل Author.h', 'حذف المؤشر'], answer: 1,
      explain: 'المؤشر لا يحتاج الحجم، فيكفي التصريح المسبق. نضمّن الـ header الكامل في الـ cpp حيث تُستدعى دوال Book.',
      wrong: { 0: 'يعمل لكنه يزيد الاعتماد ويبطئ البناء ويفتح باب دورات التضمين.', 2: 'تكرار التعريف يخالف قاعدة التعريف الواحد.', 3: 'الحذف يغيّر التصميم ولا يعالج المشكلة.' } },
    { type: 'thinking', q: 'مشروع فيه ثلاثة classes. أي تنظيم هو الأنسب؟', options: ['كل الكود في main.cpp لسهولة النسخ', 'ملف .h و .cpp لكل class، وmain.cpp يجمعها، مع حارس تضمين في كل header', 'ثلاثة ملفات cpp فقط بلا headers', 'تعريف كل الدوال العادية داخل الـ headers'], answer: 1,
      explain: 'هذا هو التنظيم القياسي: واجهة منفصلة عن تنفيذ، وإعادة ترجمة محدودة عند التعديل، وحارس يمنع التكرار.',
      wrong: { 0: 'لا يصمد مع كبر المشروع ويُعاد ترجمته كله عند أي تعديل.', 2: 'بلا headers لا تستطيع الملفات الأخرى معرفة الواجهات.', 3: 'يسبب multiple definition عند التضمين في أكثر من cpp.' } }
  ]
};
