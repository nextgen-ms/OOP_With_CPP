/* رسومات إضافية للدرسين m1-l6 و m1-l7 */
(window.NG_DG = window.NG_DG || []).push(['m1b-change-ripple', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.text(170, 22, 'Procedural', { s: 14, b: 1, c: '#ffc86b' }) + D.text(480, 22, 'Object-Oriented', { s: 14, b: 1, c: '#9fe0ff' });
  s += '<line x1="325" y1="10" x2="325" y2="300" stroke="#2c4180" stroke-dasharray="4 6"/>';
  s += D.part('req', D.rect(95, 38, 150, 34, 'orange') + D.text(170, 60, 'New rule: frozen', { s: 12.5, b: 1, c: '#ffe0b3' }));
  [['withdraw()', 100], ['transfer()', 150], ['applyInterest()', 200], ['printStatement()', 250]].forEach(f => {
    s += D.line(170, 72, 170, 72);
    s += D.part('pfn', D.rect(80, f[1], 180, 34, 'red') + D.text(170, f[1] + 22, f[0], { s: 12.5, c: '#ffd0d5' }));
    s += D.path('M245 55 C300 55 300 ' + (f[1] + 17) + ' 262 ' + (f[1] + 17), { c: '#ff5d6c', m: 'dgArr', w: 1.5 });
  });
  s += D.text(170, 300, '4 places to edit — miss one = bug', { s: 11, c: '#ff8f9b' });
  s += D.part('req', D.rect(405, 38, 150, 34, 'orange') + D.text(480, 60, 'New rule: frozen', { s: 12.5, b: 1, c: '#ffe0b3' }));
  s += D.part('cls', D.rect(380, 110, 200, 120, 'green') + D.text(480, 134, 'class Account', { s: 14, b: 1, c: '#fff' }) +
    '<line x1="380" y1="144" x2="580" y2="144" stroke="#2fd09a" stroke-opacity=".6"/>' +
    D.text(480, 170, '- balance, - frozen', { s: 12, c: '#c8f7e6' }) + D.text(480, 196, '+ withdraw() ✎', { s: 12, c: '#ffe0b3' }) + D.text(480, 216, '+ transfer(), …', { s: 12, c: '#c3d2f5' }));
  s += D.path('M480 72 V110', { c: '#2fd09a', m: 'dgArr' });
  s += D.part('rest', D.rect(380, 250, 200, 34, 'plain') + D.text(480, 272, 'other code: unchanged', { s: 12, c: '#c3d2f5' }));
  s += D.text(480, 300, '1 place to edit', { s: 11, c: '#8fe0c0' });
  return {
    svg: D.wrap(650, 316, s, 'أثر تغيير متطلب في الأسلوب الإجرائي مقابل الكائني'),
    parts: {
      req: 'متطلب جديد: الحساب المجمّد لا يُسحب منه. السؤال: كم مكانًا في الكود سنضطر لتعديله؟',
      pfn: 'في الأسلوب الإجرائي كل دالة تلمس الرصيد تحتاج الفحص بنفسها. نسيان واحدة = ثغرة.',
      cls: 'في OOP كل وصول للرصيد يمر عبر دوال الـ class، فتضع القاعدة داخلها مرة واحدة.',
      rest: 'بقية البرنامج تستمر بنفس الاستدعاءات دون أي تعديل لأن الواجهة لم تتغير.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m1b-nouns-verbs', function () {
  const D = NGDiagrams;
  let s = '';
  s += D.part('sent', D.rect(20, 10, 600, 56, 'blue') + D.text(320, 34, '"A student enrolls in a course taught by a teacher"', { s: 14, b: 1, c: '#fff' }) +
    D.text(320, 55, 'requirement sentence', { s: 10.5, c: '#9fb4e6' }));
  const cols = [
    ['noun', 20, 'Nouns', '→ Classes', 'sky', ['Student', 'Course', 'Teacher']],
    ['attr', 225, 'Details / info', '→ Attributes', 'orange', ['name', 'id', 'code', 'capacity']],
    ['verb', 430, 'Verbs', '→ Methods', 'green', ['enroll()', 'teach()', 'hasSeat()']]
  ];
  cols.forEach(c => {
    s += D.path('M320 66 L' + (c[1] + 95) + ' 110', { c: '#46619c', m: 'dgArr', w: 1.6 });
    s += D.part(c[0], D.rect(c[1], 112, 190, 190, c[4]) + D.text(c[1] + 95, 138, c[2], { s: 14, b: 1, c: '#fff' }) + D.text(c[1] + 95, 158, c[3], { s: 11.5, c: '#ffd699' }));
    c[5].forEach((w, i) => { s += D.rect(c[1] + 25, 176 + i * 30, 140, 24, 'plain', { r: 7 }) + D.text(c[1] + 95, 193 + i * 30, w, { s: 12, c: '#e6efff' }); });
  });
  return {
    svg: D.wrap(640, 320, s, 'استخراج الكائنات من وصف نصي'),
    parts: {
      sent: 'نبدأ دائمًا من وصف المتطلبات بلغة بشرية، ثم نقرؤه جملة جملة.',
      noun: 'الأسماء ذات الحالة والسلوك هي classes مرشحة، لكن ليس كل اسم يستحق class.',
      attr: 'الصفات والمعلومات التي «يعرفها» الكائن تصبح data members.',
      verb: 'الأفعال هي ما «يفعله» الكائن وتصبح member functions، وتُسنَد للكائن الذي يملك البيانات اللازمة.'
    }
  };
}]);

(window.NG_DG = window.NG_DG || []).push(['m1b-student-uml', function () {
  const D = NGDiagrams;
  const st = D.uml(15, 20, 205, 'Student', ['- id : int', '- name : string', '- courses : vector<Enrollment>'], ['+ enroll(Course&) : bool', '+ gpa() : double'], 'sky', 'student');
  const en = D.uml(265, 20, 205, 'Enrollment', ['- course : Course*', '- grade : double', '- credits : int'], ['+ setGrade(double) : void'], 'green', 'enroll');
  const co = D.uml(515, 20, 205, 'Course', ['- code : string', '- capacity : int', '- teacher : Teacher*'], ['+ hasSeat() : bool'], 'orange', 'course');
  const te = D.uml(515, 235, 205, 'Teacher', ['- name : string'], ['+ teach(Course&) : void'], 'blue', 'teacher');
  let s = st.svg + en.svg + co.svg + te.svg;
  s += D.path('M220 95 H265', { c: '#27b4ff', ms: 'dgDiaF' }) + D.text(232, 87, '1', { s: 11, c: '#8fa5d8' }) + D.text(254, 87, '*', { s: 13, c: '#8fa5d8' });
  s += D.path('M470 95 H515', { c: '#27b4ff', m: 'dgArr' }) + D.text(482, 87, '*', { s: 13, c: '#8fa5d8' }) + D.text(505, 87, '1', { s: 11, c: '#8fa5d8' });
  s += D.path('M617 ' + (co.y + co.h) + ' V235', { c: '#27b4ff', m: 'dgArr' }) + D.text(630, 205, '1', { s: 11, c: '#8fa5d8' }) + D.text(630, 228, '*', { s: 13, c: '#8fa5d8' });
  s += D.text(20, 270, 'Student has Enrollments (composition)', { a: 'start', s: 10.5, c: '#7f93c4' }) + D.text(20, 288, 'Enrollment refers to a Course (association)', { a: 'start', s: 10.5, c: '#7f93c4' });
  s += D.text(20, 306, 'Teacher teaches many Courses', { a: 'start', s: 10.5, c: '#7f93c4' });
  return {
    svg: D.wrap(740, 360, s, 'مخطط UML لنظام إدارة الطلاب'),
    parts: {
      student: 'Student يعرف بياناته وقائمة تسجيلاته، ويقدر على التسجيل في مقرر وحساب معدله.',
      enroll: 'Enrollment كيان وسيط يمثل «تسجيل طالب في مقرر» ويحمل ما لا ينتمي لأي من الطرفين وحده: الدرجة وساعات المقرر.',
      course: 'Course يعرف كوده وسعته ومدرسه، ويقرر هل يوجد مقعد.',
      teacher: 'Teacher يدرّس عدة مقررات؛ ولكل مقرر مدرس واحد في هذا التصميم.'
    }
  };
}]);
