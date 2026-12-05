/* ==========================================================
   هيكل المنهج الكامل — 7 وحدات
   إضافة درس جديد = إضافة ملف محتوى في js/data/lessons/ يسجّل نفسه في window.LESSONS
   دون أي تغيير في بنية الموقع.
   ========================================================== */
(function () {
  const M = [
    {
      n: 1, icon: 'brain', title: 'Introduction to Object-Oriented Programming', ar: 'مقدمة في البرمجة كائنية التوجه',
      desc: 'تفهم لماذا ظهرت OOP، وما المشكلة التي تحلها، وكيف تحوّل مشكلة واقعية إلى Objects.',
      lessons: [
        'Introduction to OOP', 'What is Object-Oriented Programming?', 'Programming Paradigms', 'Procedural Programming vs OOP',
        'Limitations of Procedural Programming', 'Why Do We Need OOP?', 'Real-World Modeling', 'Core Principles of OOP',
        'Understanding Objects and Classes', 'OOP in Real-World Software'
      ],
      apps: ['مقارنة تصميم نظام باستخدام Procedural Programming وOOP', 'تحليل نظام إدارة طلاب', 'تحويل مشكلة واقعية إلى Objects'],
      summary: [
        'OOP طريقة لتنظيم البرنامج حول كائنات تجمع البيانات والسلوك معًا، بدلًا من دوال تتبادل بيانات مكشوفة.',
        'المشكلة الأساسية في Procedural Programming عند كِبر النظام: البيانات مكشوفة للجميع والدوال متشابكة معها.',
        'الـ Class مخطط (Blueprint) والـ Object نسخة حقيقية منه في الذاكرة لها حالتها الخاصة.',
        'المبادئ الأربعة: Encapsulation وAbstraction وInheritance وPolymorphism.',
        'نمذجة الواقع تبدأ بالأسماء (Classes) والأفعال (Methods) والصفات (Attributes) ثم العلاقات بينها.'
      ]
    },
    {
      n: 2, icon: 'boxes', title: 'Classes and Objects', ar: 'الأصناف والكائنات',
      desc: 'الأساس العملي لكل ما بعده: كتابة Class وإنشاء Objects والتحكم في الوصول وفهم الذاكرة.',
      lessons: [
        'Introduction to Classes', 'Class Declaration and Definition', 'Creating Objects', 'Attributes and Data Members',
        'Member Functions', 'Accessing Class Members', 'Public Access Modifier', 'Private Access Modifier',
        'Protected Access Modifier', 'Access Modifiers Comparison', 'Multiple Objects', 'Class vs Object',
        'Object State and Behavior', 'Memory Representation of Objects', 'this Pointer', 'const Member Functions',
        'const Objects', 'Struct vs Class in C++', 'Organizing Classes', 'Practical Class Design'
      ],
      apps: ['Student Class', 'Bank Account Class', 'Product Class', 'Employee Class', 'Rectangle Class'],
      summary: [
        'الـ Class في C++ نوع بيانات جديد (user-defined type) يجمع data members وmember functions.',
        'الفصل بين التصريح (.h) والتعريف (.cpp) يجعل الكود قابلًا للصيانة والاختبار.',
        'private هو الوضع الافتراضي في class، بينما public هو الافتراضي في struct.',
        'المؤشر this يشير إلى الـ Object الذي استُدعيت عليه الدالة.',
        'const member functions تعد بعدم تعديل حالة الـ Object، وهي الوحيدة التي تُستدعى على const objects.'
      ]
    },
    {
      n: 3, icon: 'repeat', title: 'Constructors and Destructors', ar: 'دوال البناء والهدم',
      desc: 'دورة حياة الـ Object كاملة: كيف يولد، كيف يُنسخ، وكيف يُهدم بأمان.',
      lessons: [
        'Introduction to Constructors', 'Default Constructor', 'Parameterized Constructor', 'Constructor Overloading',
        'Constructor Initialization List', 'Default Arguments in Constructors', 'Copy Constructor', 'Shallow Copy',
        'Deep Copy', 'Destructor Fundamentals', 'Constructor and Destructor Execution Order', 'Object Lifetime',
        'Temporary Objects', 'Constructor Delegation', 'Explicit Constructors', 'Preventing Unwanted Implicit Conversions',
        'Practical Applications'
      ],
      apps: ['Bank Account Initialization', 'Student Records', 'Dynamic Resource Management', 'Object Lifecycle Demonstration'],
      summary: [
        'الـ Constructor يضمن أن كل Object يولد في حالة صالحة (valid state).',
        'Initialization List هي الطريقة الصحيحة لتهيئة الأعضاء، وهي إلزامية مع const وreference.',
        'Shallow copy ينسخ المؤشر نفسه، وDeep copy ينسخ البيانات التي يشير إليها.',
        'الـ Destructor يحرر الموارد، ويُستدعى بترتيب عكسي لترتيب الإنشاء.',
        'explicit يمنع التحويلات الضمنية غير المقصودة.'
      ]
    },
    {
      n: 4, icon: 'shield', title: 'Encapsulation and Abstraction', ar: 'التغليف والتجريد',
      desc: 'كيف تحمي بيانات الـ Object وتصمم واجهات عامة نظيفة تخفي التعقيد.',
      lessons: [
        'Introduction to Encapsulation', 'Data Hiding', 'Public and Private Members', 'Getters and Setters',
        'Validation Through Setters', 'Maintaining Object Invariants', 'Introduction to Abstraction', 'Abstraction vs Encapsulation',
        'Abstracting Complex Systems', 'Designing Public Interfaces', 'Information Hiding', 'Building Maintainable Classes',
        'Real-World Applications'
      ],
      apps: ['Secure Bank Account', 'Employee Salary System', 'Inventory Product', 'Student Grade Management'],
      summary: [
        'Encapsulation = ربط البيانات بالدوال التي تعمل عليها + منع الوصول المباشر للتفاصيل الداخلية.',
        'الـ Invariant شرط يجب أن يبقى صحيحًا دائمًا، والـ Class مسؤول عن حمايته.',
        'Abstraction تخفي «كيف» وتُظهر «ماذا»؛ وEncapsulation هي الآلية التي تمكّن ذلك.',
        'الواجهة العامة الصغيرة والواضحة تقلل الأخطاء وتسهل تغيير التنفيذ لاحقًا.'
      ]
    },
    {
      n: 5, icon: 'puzzle', title: 'Static Members, Friend Functions and Relationships', ar: 'الأعضاء الساكنة والعلاقات بين الكائنات',
      desc: 'الأعضاء المشتركة على مستوى الـ Class، والصداقة، وعلاقات Association وAggregation وComposition.',
      lessons: [
        'Static Data Members', 'Static Member Functions', 'Class-Level vs Object-Level Members', 'Static Initialization',
        'Friend Functions', 'Friend Classes', 'Operator Access and Friendship', 'Association', 'Aggregation', 'Composition',
        'Association vs Aggregation vs Composition', 'Object Relationships', 'Object Ownership', 'Dependency Between Classes'
      ],
      apps: ['Company and Employees', 'Department and Teachers', 'Car and Engine', 'Library and Books', 'Shopping Cart and Products'],
      summary: [
        'العضو static واحد للـ Class كله وليس لكل Object نسخة منه.',
        'friend يكسر الـ Encapsulation بشكل مقصود ومحدود، فاستخدمه بحذر.',
        'Composition: الجزء يموت بموت الكل. Aggregation: الجزء يعيش مستقلًا. Association: علاقة استخدام عامة.',
        'تحديد «من يملك من» (Ownership) هو أهم قرار في تصميم العلاقات.'
      ]
    },
    {
      n: 6, icon: 'inheritance', title: 'Inheritance', ar: 'الوراثة',
      desc: 'إعادة استخدام الكود وبناء تسلسلات هرمية، مع فهم مشاكلها مثل Diamond Problem.',
      lessons: [
        'Introduction to Inheritance', 'Base Class and Derived Class', 'Code Reusability', 'Public Inheritance',
        'Protected Inheritance', 'Private Inheritance', 'Single Inheritance', 'Multilevel Inheritance', 'Multiple Inheritance',
        'Hierarchical Inheritance', 'Hybrid Inheritance', 'Constructor Execution in Inheritance', 'Destructor Execution in Inheritance',
        'Access Control in Inheritance', 'Function Hiding', 'Function Overriding', 'Using Base Class Members',
        'The Scope Resolution Operator', 'Diamond Problem', 'Virtual Inheritance', 'When to Use Inheritance',
        'Inheritance vs Composition', 'Inheritance Design Best Practices'
      ],
      apps: ['Employee Hierarchy', 'Vehicle Management', 'University Management', 'Banking System', 'Shape Hierarchy'],
      summary: [
        'الوراثة تعبر عن علاقة «is-a»، فإن لم تصح العبارة فالأفضل Composition.',
        'ترتيب الإنشاء: Base ثم Derived، وترتيب الهدم عكسي.',
        'نوع الوراثة (public/protected/private) يحدد كيف تُرى أعضاء الـ Base من الخارج.',
        'Diamond Problem تحلها virtual inheritance لكنها تزيد التعقيد، فاحذر.'
      ]
    },
    {
      n: 7, icon: 'shapes', title: 'Polymorphism', ar: 'تعدد الأشكال',
      desc: 'كتابة كود يتعامل مع «النوع العام» ويتصرف بحسب «النوع الحقيقي» وقت التشغيل.',
      lessons: [
        'Introduction to Polymorphism', 'Types of Polymorphism', 'Compile-Time Polymorphism', 'Runtime Polymorphism',
        'Function Overloading', 'Operator Overloading', 'Function Overriding', 'Virtual Functions', 'Dynamic Binding',
        'Static Binding vs Dynamic Binding', 'Virtual Function Tables — Conceptual Explanation', 'Pure Virtual Functions',
        'Abstract Classes', 'Interface Design in C++', 'Virtual Destructors', 'Object Slicing', 'Upcasting and Downcasting',
        'dynamic_cast', 'Polymorphism Through Base Pointers', 'Polymorphism Through References', 'Practical Polymorphic Design'
      ],
      apps: ['Payment Processing System', 'Notification System', 'Shape Calculator', 'Employee Payroll System', 'Media Player Architecture'],
      summary: [
        'Compile-time polymorphism (overloading, templates) يُحسم وقت الترجمة، وRuntime polymorphism (virtual) وقت التشغيل.',
        'virtual + مؤشر/مرجع للـ Base = استدعاء الدالة الخاصة بالنوع الحقيقي.',
        'أي Base class يُستخدم بوليمورفيزم يحتاج virtual destructor.',
        'Object slicing يحدث عند تمرير Derived by value إلى Base.'
      ]
    }
  ];

  const modules = M.map(m => ({
    id: 'm' + m.n, n: m.n, icon: m.icon, title: m.title, ar: m.ar, desc: m.desc, apps: m.apps, summary: m.summary,
    lessons: m.lessons.map((t, i) => ({ id: 'm' + m.n + '-l' + (i + 1), n: i + 1, title: t, module: 'm' + m.n }))
  }));

  const flat = [];
  modules.forEach(m => m.lessons.forEach(l => flat.push(l)));
  const byId = {};
  flat.forEach(l => { byId[l.id] = l; });
  const modById = {};
  modules.forEach(m => { modById[m.id] = m; });

  window.LESSONS = window.LESSONS || {};
  /* NG_PUBLISHED: قائمة الدروس المنشورة ومدتها (يولّدها tools/build.js). محتوى الدرس نفسه يُحمَّل عند الطلب فقط. */
  const PUB = window.NG_PUBLISHED || {};
  window.LESSONS = window.LESSONS || {};
  const loading = {};
  function load(id) {
    if (window.LESSONS[id]) return Promise.resolve(window.LESSONS[id]);
    if (!PUB[id]) return Promise.resolve(null);
    if (loading[id]) return loading[id];
    const mod = id.split('-')[0];
    const dgp = loadDg(mod);
    return (loading[id] = dgp.then(function () { return new Promise(function (res) {
      const s = document.createElement('script');
      s.src = 'js/data/lessons/' + id + '.js';
      s.async = true;
      s.onload = function () { res(window.LESSONS[id] || null); };
      s.onerror = function () { delete loading[id]; res(null); };
      document.head.appendChild(s);
    }); }));
  }
  const dgLoaded = {};
  function loadDg(mod) {
    if (dgLoaded[mod]) return dgLoaded[mod];
    return (dgLoaded[mod] = new Promise(function (res) {
      const s = document.createElement('script');
      s.src = 'js/data/dg-' + mod + '.js'; s.onload = s.onerror = function () { res(); };
      document.head.appendChild(s);
    }));
  }
  window.NGCourse = {
    modules, flat, byId, modById,
    total: flat.length,
    lesson: id => byId[id] || null,
    content: id => (window.LESSONS && window.LESSONS[id]) || null,   // متاح فقط بعد load()
    load: load,
    loadMany: ids => Promise.all(ids.map(load)),
    minutes: id => PUB[id] || 0,
    hasContent: id => !!PUB[id],
    published: () => flat.filter(l => PUB[l.id]),
    indexOf: id => flat.findIndex(l => l.id === id),
    next: id => { const i = flat.findIndex(l => l.id === id); return i >= 0 && i < flat.length - 1 ? flat[i + 1] : null; },
    prev: id => { const i = flat.findIndex(l => l.id === id); return i > 0 ? flat[i - 1] : null; },
    moduleOf: id => { const l = byId[id]; return l ? modById[l.module] : null; }
  };
})();
