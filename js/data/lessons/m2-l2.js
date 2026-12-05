/* Module 02 — Lesson 02: Class Declaration and Definition */
window.LESSONS['m2-l2'] = {
  ar: 'تصريح وتعريف الـ Class (تقسيم الملفات)',
  meta: { min: 24, level: 'مبتدئ' },
  sections: [
    { id: 'intro', blocks: [
      { t: 'p', h: 'حتى الآن كتبنا كل شيء داخل ملف واحد. في المشاريع الحقيقية نقسم الـ class إلى ملفين: <strong>header</strong> يعرض واجهته، و<strong>source</strong> يحتوي تنفيذه. هذا هو الفرق بين <span class="en">declaration</span> و<span class="en">definition</span>.' }
    ]},
    { id: 'objectives', blocks: [
      { t: 'ul', items: [
        'التمييز بين تصريح الـ class وتعريف دواله.',
        'كتابة ملفات <code>.h</code> و<code>.cpp</code> لـ class واحد.',
        'استخدام <span class="en">include guards</span> أو <code>#pragma once</code>.',
        'استخدام عامل النطاق <code>::</code> لتعريف دوال العضو خارج الـ class.',
        'فهم كيف تُترجم الملفات وتُربط معًا.'
      ]}
    ]},
    { id: 'concepts', blocks: [
      { t: 'def', term: 'Declaration', h: 'إخبار المترجم بوجود شيء وبشكله (اسم الـ class وأعضائه وتوقيعات دواله) دون ذكر تنفيذ الدوال.' },
      { t: 'def', term: 'Definition', h: 'كتابة التنفيذ الفعلي لدالة، أو إنشاء الشيء نفسه.' },
      { t: 'p', h: 'الـ header هو ما يحتاجه من <strong>يستخدم</strong> الـ class. والـ source هو ما يحتاجه من <strong>ينفّذه</strong>.' },
      { t: 'h3', h: 'لماذا نقسّم؟' },
      { t: 'ul', items: [
        'تغيير تنفيذ دالة لا يستلزم إعادة ترجمة كل الملفات التي تستخدم الـ class.',
        'الـ header يعمل كتوثيق مختصر لواجهة الـ class.',
        'إخفاء تفاصيل التنفيذ (وقد تُوزَّع الـ headers مع مكتبة مترجمة).'
      ]}
    ]},
    { id: 'deep', blocks: [
      { t: 'h3', h: 'مسار الترجمة' },
      { t: 'p', h: 'كل ملف <code>.cpp</code> يُترجم منفردًا إلى <span class="en">object file</span>، ثم يربطها الـ <span class="en">linker</span> ببعضها فيحل استدعاء الدوال إلى أماكن تعريفها.' },
      { t: 'h3', h: 'حماية الـ header من التضمين المتكرر' },
      { t: 'p', h: 'لو ضُمّن الـ header مرتين في نفس الملف (مباشرة أو عبر header آخر) فسيظهر خطأ «إعادة تعريف». نحميه بأحد أسلوبين:' },
      { t: 'ul', items: [
        '<code>#ifndef / #define / #endif</code> (قياسي ويعمل في كل مكان).',
        '<code>#pragma once</code> (أبسط ومدعوم في كل المترجمات الرئيسية، لكنه غير قياسي رسميًا).'
      ]},
      { t: 'callout', k: 'warn', title: 'ممنوع في الـ header', h: 'لا تكتب <code>using namespace std;</code> في ملف header؛ فهي تفرض أسماء <code>std</code> على كل ملف يضمّنه. اكتب <code>std::string</code> صراحة.' }
    ]},
    { id: 'visual', blocks: [
      { t: 'diagram', id: 'file-split', title: 'من ثلاثة ملفات إلى برنامج واحد', cap: 'الـ header يُضمَّن في الملفين، وكل .cpp يُترجم لحاله ثم يربطها الـ linker.' }
    ]},
    { id: 'examples', blocks: [
      { t: 'code', level: 'BASIC', title: 'تعريف الدوال داخل الـ class (inline)', code: String.raw`#include <iostream>

class Circle {
public:
    double r = 1;
    double area() const { return 3.14159265 * r * r; }   // تعريف داخل الـ class
};

int main() {
    Circle c;
    c.r = 2;
    std::cout << c.area() << std::endl;
}`,
        output: '12.5664',
        steps: ['الدالة المعرّفة داخل الـ class تُعدّ <code>inline</code> ضمنيًا.', 'مناسبة للدوال القصيرة جدًا.'],
        why: 'للدوال الصغيرة (getters) نكتب التنفيذ في مكانه لسهولة القراءة.' },
      { t: 'code', level: 'INTERMEDIATE', title: 'تقسيم الـ class إلى header وsource', code: String.raw`// ===== Student.h =====
#pragma once
#include <string>

class Student {
public:
    Student(const std::string& name, double gpa);

    void print() const;
    double getGpa() const;

private:
    std::string name_;
    double gpa_;
};

// ===== Student.cpp =====
#include "Student.h"
#include <iostream>

Student::Student(const std::string& name, double gpa)
    : name_(name), gpa_(gpa) {}

void Student::print() const {
    std::cout << name_ << " : " << gpa_ << std::endl;
}

double Student::getGpa() const { return gpa_; }

// ===== main.cpp =====
#include "Student.h"

int main() {
    Student s("Sara", 3.8);
    s.print();
}`,
        output: 'Sara : 3.8',
        steps: ['<code>Student.h</code> يحتوي التصريح فقط، و<code>#pragma once</code> يمنع التضمين المتكرر.', 'في <code>Student.cpp</code> نكتب <code>Student::print</code>: العامل <code>::</code> يخبر المترجم أن الدالة تنتمي للـ class.', '<code>main.cpp</code> يضمّن الـ header ويستخدم الـ class دون أن يرى التنفيذ.', 'الأسماء المنتهية بـ <code>_</code> اصطلاح شائع للأعضاء الخاصة.'],
        why: 'لو عدّلنا <code>print()</code> فسيُعاد ترجمة <code>Student.cpp</code> فقط ثم الربط.',
        notes: ['نفس <code>const</code> يجب أن تظهر في التصريح والتعريف معًا.', 'الأوامر للترجمة: <code>g++ main.cpp Student.cpp -o app</code>.'] },
      { t: 'code', level: 'ADVANCED', title: 'Include guards التقليدية', code: String.raw`// ===== Account.h =====
#ifndef ACCOUNT_H
#define ACCOUNT_H

class Account {
public:
    explicit Account(double initial = 0);
    bool deposit(double amount);
    double balance() const;
private:
    double balance_;
};

#endif // ACCOUNT_H

// ===== Account.cpp =====
#include "Account.h"

Account::Account(double initial) : balance_(initial) {}

bool Account::deposit(double amount) {
    if (amount <= 0) return false;
    balance_ += amount;
    return true;
}

double Account::balance() const { return balance_; }`,
        steps: ['أول مرة يُضمَّن فيها الملف يُعرَّف <code>ACCOUNT_H</code> ويُقرأ المحتوى.', 'في المرات التالية يكون الماكرو معرفًا فيُتجاوز كل شيء حتى <code>#endif</code>.', 'القيمة الافتراضية <code>initial = 0</code> تُكتب في التصريح فقط ولا تتكرر في التعريف.'],
        why: 'هذا الأسلوب يعمل مع كل المترجمات بلا استثناء، وهو ما تراه في مكتبات كثيرة.',
        notes: ['اجعل اسم الماكرو فريدًا (مثلًا بصيغة اسم المشروع + اسم الملف).'] },
      { t: 'code', level: 'REAL-WORLD', title: 'خطأ ربط شائع', code: String.raw`// Student.h  : void print() const;   تم تصريحها
// Student.cpp: لم نكتب تعريفها!
//
// g++ main.cpp Student.cpp
// undefined reference to 'Student::print() const'`,
        steps: ['الترجمة تنجح لأن التصريح موجود.', 'يفشل الـ linker لأنه لا يجد التعريف.', 'السبب غالبًا: نسيان التعريف، أو خطأ في التوقيع (مثل نسيان <code>const</code>)، أو نسيان إضافة ملف الـ .cpp لأمر الترجمة.'],
        why: 'معرفة الفرق بين أخطاء المترجم وأخطاء الـ linker توفر ساعات من البحث.' }
    ]},
    { id: 'comparison', blocks: [
      { t: 'table', cap: 'Declaration مقابل Definition', head: ['', 'Declaration', 'Definition'], rows: [
        ['المحتوى', 'الاسم والتوقيع', 'التنفيذ الفعلي'],
        ['مثال', '<code>void print() const;</code>', '<code>void Student::print() const { … }</code>'],
        ['مكانه', 'ملف header', 'ملف source (.cpp)'],
        ['عدد المرات', 'يمكن تكراره', 'مرة واحدة فقط في البرنامج']
      ]}
    ]},
    { id: 'scenarios', blocks: [
      { t: 'cards', items: [
        { ic: 'building', t: 'مشروع بفريق', h: 'مبرمج يكتب Account.cpp وآخر يستخدم Account.h دون انتظار اكتمال التنفيذ.' },
        { ic: 'cpu', t: 'مكتبات جاهزة', h: 'تحصل على header وملف مترجم، فتعرف الواجهة دون الاطلاع على التنفيذ.' }
      ]}
    ]},
    { id: 'mistakes', blocks: [
      { t: 'fix', wrong: String.raw`// Student.cpp
void print() const {            // نسينا Student::
    std::cout << name_;
}`, why: 'بدون <code>Student::</code> تُعدّ هذه دالة عامة جديدة لا علاقة لها بالـ class، فلا ترى <code>name_</code>.', right: String.raw`// Student.cpp
void Student::print() const {
    std::cout << name_;
}`, avoid: 'ابدأ كل تعريف خارجي بـ <code>ClassName::</code>.' },
      { t: 'fix', wrong: String.raw`// Student.h  (بلا حماية)
class Student { /* ... */ };
// main.cpp يضمّنه مرتين بشكل غير مباشر
// error: redefinition of 'class Student'`, why: 'التضمين المتكرر يعيد تعريف نفس الـ class.', right: String.raw`// Student.h
#pragma once
class Student { /* ... */ };`, avoid: 'ضع <code>#pragma once</code> أو include guards في كل header.' }
    ]},
    { id: 'practices', blocks: [
      { t: 'ul', items: [
        'ضع تعريف كل class في زوج ملفات: <code>Name.h</code> و<code>Name.cpp</code>.',
        'الـ header يضمّن ما يحتاجه فقط، ولا يضمّن <code>iostream</code> إلا إن احتاجه فعلًا.',
        'لا تكتب <code>using namespace</code> في الـ headers.',
        'ضع الدوال القصيرة جدًا inline داخل الـ class، والباقي في الـ .cpp.',
        'استخدم أسماء متسقة وحافظ على ترتيب: public أولًا ثم private.'
      ]}
    ]},
    { id: 'summary', blocks: [
      { t: 'ul', items: [
        'الـ header يصرّح، والـ source يعرّف.',
        'العامل <code>::</code> يربط الدالة بالـ class عند تعريفها خارجه.',
        'نحمي الـ header بـ <code>#pragma once</code> أو include guards.',
        'ترجمة كل .cpp منفردة ثم الربط تعني إعادة ترجمة أقل عند التعديل.',
        'خطأ undefined reference يعني مشكلة في الربط لا في الصياغة.'
      ]}
    ]}
  ],
  exercises: [
    { type: 'practical', level: 'متوسط', q: 'قسّم <code>class Rectangle</code> (w, h، دالتا <code>area()</code> و<code>perimeter()</code>) إلى <code>Rectangle.h</code> و<code>Rectangle.cpp</code> مع constructor يأخذ الأبعاد.',
      hint: 'استخدم <code>#pragma once</code> و<code>Rectangle::</code> في الـ cpp، وليكن الأعضاء private.',
      solution: { h: 'لاحظ تكرار <code>const</code> في التصريح والتعريف.', code: String.raw`// Rectangle.h
#pragma once
class Rectangle {
public:
    Rectangle(double w, double h);
    double area() const;
    double perimeter() const;
private:
    double w_, h_;
};

// Rectangle.cpp
#include "Rectangle.h"
Rectangle::Rectangle(double w, double h) : w_(w), h_(h) {}
double Rectangle::area() const { return w_ * h_; }
double Rectangle::perimeter() const { return 2 * (w_ + h_); }` } },
    { type: 'thinking', level: 'متقدم', q: 'لماذا لا يُفضَّل كتابة <code>using namespace std;</code> داخل ملف header؟',
      hint: 'فكّر فيمن يضمّن هذا الـ header.',
      solution: { h: 'لأنها تُحقن في كل ملف يضمّن الـ header، فقد تسبب تعارض أسماء مع أسماء المستخدم دون علمه. الأفضل <code>std::</code> صراحة.' } }
  ],
  quiz: [
    { type: 'mcq', q: 'ما وظيفة العامل <code>::</code> في <code>void Student::print() const</code>؟', options: ['الوصول لعضو في كائن', 'ربط التعريف بالـ class الذي ينتمي إليه', 'تعريف namespace', 'مقارنة بين نوعين'], answer: 1,
      explain: '<code>::</code> هو scope resolution operator ويحدد أن print دالة عضو في Student.', wrong: { 0: 'هذا دور النقطة <code>.</code>.', 2: 'تعريف namespace يكون بكلمة namespace.', 3: 'ليس عامل مقارنة.' } },
    { type: 'mcq', q: 'ما سبب استخدام <code>#pragma once</code> أو include guards؟', options: ['تسريع البرنامج وقت التشغيل', 'منع تضمين نفس الـ header أكثر من مرة في ملف واحد', 'إخفاء الكود', 'تفعيل الـ inline'], answer: 1,
      explain: 'تمنع إعادة التعريف الناتجة عن التضمين المتكرر.', wrong: { 0: 'تأثيرها على وقت الترجمة لا التشغيل.', 2: 'لا تخفي شيئًا.', 3: 'لا علاقة بالـ inline.' } },
    { type: 'tf', q: 'تعريف دالة عضو داخل جسم الـ class يجعلها inline ضمنيًا.', answer: true, explain: 'هذه قاعدة في C++.' },
    { type: 'tf', q: 'لا بأس بوضع <code>using namespace std;</code> في كل ملفات الـ header.', answer: false, explain: 'تفرض أسماء std على كل ملف يضمّنها وقد تسبب تعارضات.' },
    { type: 'predict', q: 'ما الذي يحدث عند ترجمة هذا المشروع؟', code: String.raw`// A.h : class A { public: void f(); };
// A.cpp: (لا يحتوي تعريف f)
// main.cpp: #include "A.h"  int main(){ A a; a.f(); }`, options: ['ينجح كل شيء', 'خطأ نحوي في main', 'خطأ ربط: undefined reference إلى A::f()', 'يطبع 0'], answer: 2,
      explain: 'الترجمة تتم بسبب التصريح، لكن الـ linker لا يجد التعريف.', wrong: { 0: 'لا يوجد تعريف للدالة.', 1: 'main سليم نحويًا.', 3: 'لن يُنتج برنامج أصلًا.' } },
    { type: 'error', q: 'ما الخطأ في تعريف الدالة التالي (في ملف .cpp)؟', code: String.raw`// Student.h: double getGpa() const;
double getGpa() const { return gpa_; }`, options: ['لا يوجد Student:: قبل اسم الدالة', 'لا يجوز استخدام const', 'يجب أن تكون void', 'لا خطأ'], answer: 0,
      explain: 'يجب كتابة <code>double Student::getGpa() const</code>.', wrong: { 1: 'const مطلوبة لتطابق التصريح.', 2: 'النوع double صحيح.', 3: 'يوجد خطأ.' } },
    { type: 'complete', q: 'أكمل: <code>double Rectangle____area() const { return w_ * h_; }</code>', accepted: ['::'], explain: 'نستخدم <code>::</code> ليرتبط التعريف بالـ class.' },
    { type: 'analysis', q: 'لماذا ترجمة <code>g++ main.cpp</code> وحدها تفشل بينما الـ class معرَّف في Student.cpp؟', options: ['لأن main.cpp لا يضمّن iostream', 'لأن Student.cpp لم يُضَف للترجمة فلا يجد الـ linker التعريفات', 'لأن Student.h فارغ', 'لأن main غير موجودة'], answer: 1,
      explain: 'يجب تمرير كل ملفات .cpp ذات الصلة للترجمة والربط.', wrong: { 0: 'ليس السبب.', 2: 'قد لا يكون فارغًا.', 3: 'main موجودة.' } },
    { type: 'thinking', q: 'أي التنظيم الأفضل لنظام فيه class Account كبير؟', options: ['كل شيء في main.cpp', 'Account.h للواجهة وAccount.cpp للتنفيذ', 'كتابة الـ class في كل ملف يحتاجه', 'تضمين ملف cpp داخل ملف cpp آخر'], answer: 1,
      explain: 'فصل الواجهة عن التنفيذ يسهل الصيانة والترجمة.', wrong: { 0: 'لا يتسع للمشاريع الكبيرة.', 2: 'تكرار ومخالفة لقاعدة التعريف الواحد.', 3: 'ممارسة سيئة.' } }
  ]
};
