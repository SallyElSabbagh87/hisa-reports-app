/* HISA Reports App: English / Arabic.
   The app is written in English. In Arabic this file turns the page right to left and
   swaps the app's own words for Arabic as they appear. Names, comments, subject names and
   the school's report and form layouts are left as they are. */
(function () {
  var KEY = 'hisa_lang';
  var lang = 'en';
  try { lang = localStorage.getItem(KEY) === 'ar' ? 'ar' : 'en'; } catch (e) {}

  var D = {
    'HISA Reports App': 'تطبيق تقارير HISA',
    'Weekly and monthly reports on every student, in every subject, in one place.': 'تقارير أسبوعية وشهرية عن كل طالب في كل مادة، في مكان واحد.',
    "Teachers fill in their subject's own weekly and monthly forms": 'يملأ المعلمون نماذج مادتهم الأسبوعية والشهرية',
    'School leaders follow every class and subject': 'تتابع إدارة المدرسة كل فصل وكل مادة',
    'Private to staff: no access for parents or students': 'خاص بالعاملين: لا يدخله أولياء الأمور ولا الطلاب',
    'For HISA staff only': 'للعاملين في HISA فقط',
    'Welcome back': 'مرحبًا بعودتك',
    'Sign in with the username and PIN from the administration.': 'سجّل الدخول باسم المستخدم والرقم السري من الإدارة.',
    'Username or number': 'اسم المستخدم أو الرقم',
    'PIN': 'الرقم السري',
    'Sign in': 'تسجيل الدخول',
    'Signing in…': 'جارٍ تسجيل الدخول…',
    'Forgot your PIN? Please ask the school administration.': 'نسيت الرقم السري؟ اطلبه من إدارة المدرسة.',
    'e.g. 1001': 'مثلًا 1001',
    'My classes': 'فصولي',
    'Reports': 'التقارير',
    'Sign out': 'تسجيل الخروج',
    'Welcome': 'أهلًا بك',
    'Your classes': 'فصولك',
    'Choose a class to see its students.': 'اختر فصلًا لترى طلابه.',
    'Weekly': 'أسبوعي', 'Monthly': 'شهري',
    'Week': 'الأسبوع', 'Month': 'الشهر', 'week': 'الأسبوع', 'month': 'الشهر',
    'Fill the whole class in a table': 'املأ الفصل كله في جدول',
    'Save and next student': 'حفظ والانتقال للطالب التالي',
    'Save': 'حفظ',
    'Saved': 'تم الحفظ', 'Saved.': 'تم الحفظ.', 'Saving…': 'جارٍ الحفظ…', 'Looking…': 'جارٍ البحث…',
    'Back to class list': 'العودة إلى قائمة الفصل',
    'Table': 'جدول',
    'Whole class': 'الفصل كله',
    'Save this class': 'حفظ هذا الفصل',
    'Students left blank are not saved.': 'الطلاب المتروكون فارغين لا يُحفظون.',
    'Overview': 'نظرة عامة',
    'Who has reported': 'من سلّم التقارير',
    'Which classes and subjects are in for this': 'الفصول والمواد التي سُلّمت تقاريرها لهذا',
    'Show': 'عرض',
    'Not finished': 'لم يكتمل',
    'Everything': 'الكل',
    'Student care': 'متابعة الطلاب',
    'To follow up': 'للمتابعة',
    'Follow up': 'المتابعة',
    'Tools': 'أدوات',
    'Students with a weak point this': 'الطلاب الذين لديهم نقطة ضعف هذا',
    ', most first. Open a report to see it in full.': '، الأكثر أولًا. افتح التقرير لتراه كاملًا.',
    'Student report': 'تقرير الطالب',
    "Every subject's reports, in the school's own report layout, ready to print.": 'تقارير كل المواد بتصميم تقارير المدرسة، جاهزة للطباعة.',
    'Class': 'الفصل', 'Student': 'الطالب', 'Students': 'الطلاب', 'Subject': 'المادة', 'Subjects': 'المواد',
    'Teacher': 'المعلم', 'Term': 'الترم', 'Whole year': 'العام الدراسي كله',
    'Report card': 'الشهادة', 'Card': 'الشهادة',
    "Made on the spot from the latest reports: a class, a year or the whole school across every subject, behaviour and attendance, or one subject at a time, or one student's report card.":
      'تُعدّ فورًا من آخر التقارير: فصل أو سنة دراسية أو المدرسة كلها في كل المواد والسلوك والحضور، أو مادة واحدة، أو شهادة طالب واحد.',
    'Class, year or school': 'فصل أو سنة أو المدرسة',
    'One student': 'طالب واحد',
    'Make report': 'إعداد التقرير',
    'Print': 'طباعة',
    'Class report': 'تقرير الفصل',
    'One class: students down the side, subjects across. Tap a report to open it.': 'فصل واحد: الطلاب في الصفوف والمواد في الأعمدة. اضغط على تقرير لفتحه.',
    'By subject': 'حسب المادة', 'One subject across classes.': 'مادة واحدة في كل الفصول.',
    'By teacher': 'حسب المعلم', 'What one teacher reported.': 'ما سلّمه معلم واحد.',
    'Administration': 'الإدارة',
    'Enter reports': 'إدخال التقارير',
    'Enter or correct a report for any class and subject.': 'أدخل أو صحّح تقريرًا لأي فصل ومادة.',
    'Data': 'البيانات', 'Export': 'تصدير',
    'Download reports as a CSV file for Excel or Google Sheets.': 'نزّل التقارير كملف CSV لبرنامج Excel أو Google Sheets.',
    'Download this': 'تنزيل هذا', 'Download term': 'تنزيل الترم',
    "The file holds students' names, so please keep it inside the school.": 'الملف فيه أسماء الطلاب، لذا يُرجى إبقاؤه داخل المدرسة.',
    'Close': 'إغلاق',
    'Principal': 'مدير المدرسة', 'Vice Principal': 'نائب المدير', 'Head of Subject': 'رئيس القسم',
    'Head of Section': 'رئيس المرحلة', 'Admin': 'الإدارة',
    'Complete': 'مكتمل', 'Classes done': 'الفصول المكتملة', 'Partly done / not started': 'مكتمل جزئيًا / لم يبدأ',
    'Teachers with work left': 'معلمون لديهم عمل متبقٍ', 'Reported': 'سُلّم', 'Status': 'الحالة',
    'Not started': 'لم يبدأ', 'Part done': 'مكتمل جزئيًا', 'Done': 'تم',
    'Every week': 'كل أسبوع', 'Every month': 'كل شهر', 'All classes': 'كل الفصول',
    'All subjects': 'كل المواد', 'Every subject': 'كل المواد', 'Whole school': 'المدرسة كلها',
    'Whole class (one card each)': 'الفصل كله (شهادة لكل طالب)',
    'No students in this class yet.': 'لا يوجد طلاب في هذا الفصل بعد.',
    'No students in this class yet. The administration adds them in the Students tab.': 'لا يوجد طلاب في هذا الفصل بعد. تضيفهم الإدارة في تبويب Students.',
    'No students to follow up this week.': 'لا يوجد طلاب للمتابعة هذا الأسبوع.',
    'No students to follow up this month.': 'لا يوجد طلاب للمتابعة هذا الشهر.',
    'Everything is in for this week.': 'سُلّمت كل التقارير لهذا الأسبوع.',
    'Everything is in for this month.': 'سُلّمت كل التقارير لهذا الشهر.',
    'No reports saved yet.': 'لا توجد تقارير محفوظة بعد.',
    'No report saved for this student yet.': 'لا يوجد تقرير محفوظ لهذا الطالب بعد.',
    'No students here yet.': 'لا يوجد طلاب هنا بعد.', 'No students yet': 'لا يوجد طلاب بعد',
    'No students take this subject here.': 'لا يدرس أي طالب هنا هذه المادة.',
    'No subjects to show.': 'لا توجد مواد لعرضها.', 'No teachers to show.': 'لا يوجد معلمون لعرضهم.',
    'No reports': 'لا توجد تقارير', 'no students': 'لا يوجد طلاب',
    'Report form': 'نموذج التقرير',
    'Set the whole class:': 'تحديد للفصل كله:',
    'Level…': 'المستوى…', 'Effort…': 'المجهود…', 'Homework…': 'الواجب…', 'Behaviour…': 'السلوك…',
    'Excellent': 'ممتاز', 'Very good': 'جيد جدًا', 'Good': 'جيد', 'Satisfactory': 'مقبول', 'Needs support': 'يحتاج دعمًا',
    'Fair': 'متوسط', 'Weak': 'ضعيف', 'All done': 'أُنجز كله', 'Partly done': 'أُنجز جزئيًا', 'Not done': 'لم يُنجز',
    'No homework': 'لا يوجد واجب', 'Needs improvement': 'يحتاج تحسينًا',
    '(fills empty boxes only; open a student for Behaviour & Attitudes)': '(يملأ الخانات الفارغة فقط؛ افتح صفحة الطالب للسلوك والاتجاهات)',
    'Level': 'المستوى', 'Effort': 'المجهود', 'Homework': 'الواجب', 'Behaviour': 'السلوك', 'Comment': 'تعليق',
    'Attendance': 'الحضور', 'Note': 'ملاحظة', 'Notes': 'ملاحظات', 'Why': 'السبب', 'Result': 'النتيجة', 'Attitude': 'الاتجاهات',
    'Behaviour & Attitudes': 'السلوك والاتجاهات', 'Behaviour & attitudes': 'السلوك والاتجاهات',
    'Always': 'دائمًا', 'Usually': 'غالبًا', 'Sometimes': 'أحيانًا', 'Rarely': 'نادرًا',
    'A short comment (optional)': 'تعليق قصير (اختياري)',
    'Tick all': 'تحديد الكل',
    'Weekly report': 'التقرير الأسبوعي', 'Monthly report': 'التقرير الشهري',
    'Weekly reports': 'التقارير الأسبوعية', 'Monthly reports': 'التقارير الشهرية',
    "Start from last week's ticks": 'ابدأ من علامات الأسبوع الماضي',
    "Start from last month's answers": 'ابدأ من إجابات الشهر الماضي',
    'Choose a class and a subject.': 'اختر فصلًا ومادة.',
    'You have no classes yet. Please ask the administration to add you in the Assignments tab.': 'ليس لديك فصول بعد. اطلب من الإدارة إضافتك في تبويب Assignments.',
    'Please choose at least one answer or write a comment before saving.': 'اختر إجابة واحدة على الأقل أو اكتب تعليقًا قبل الحفظ.',
    'Please tick or fill in at least one box before saving.': 'ضع علامة أو املأ خانة واحدة على الأقل قبل الحفظ.',
    'Please type your username and PIN.': 'اكتب اسم المستخدم والرقم السري.',
    'Could not reach the server. Please try again.': 'تعذّر الوصول إلى الخادم. حاول مرة أخرى.',
    'Something went wrong. Please try again.': 'حدث خطأ ما. حاول مرة أخرى.',
    'You are offline. Please connect to the internet and try again.': 'أنت غير متصل بالإنترنت. اتصل بالإنترنت وحاول مرة أخرى.',
    'You were signed out. Please sign in again.': 'تم تسجيل خروجك. سجّل الدخول مرة أخرى.',
    'Choose a subject.': 'اختر مادة.',
    'Only the administration can do this.': 'هذا متاح للإدارة فقط.',
    'Only the administration can open this.': 'هذه الصفحة متاحة للإدارة فقط.',
    'Student not found.': 'لم يُعثر على الطالب.',
    'That month is not in the school year (see the Weeks tab).': 'هذا الشهر ليس ضمن العام الدراسي (راجع تبويب Weeks).',
    'That week is not in the Weeks tab.': 'هذا الأسبوع غير موجود في تبويب Weeks.',
    'The username or PIN is not right. Please check and try again.': 'اسم المستخدم أو الرقم السري غير صحيح. راجعهما وحاول مرة أخرى.',
    'Too many wrong tries. Please wait 10 minutes and try again.': 'محاولات خاطئة كثيرة. انتظر 10 دقائق ثم حاول مرة أخرى.',
    'You can only see your own classes.': 'يمكنك رؤية فصولك فقط.',
    'You cannot see this subject.': 'لا يمكنك رؤية هذه المادة.',
    'You can see the whole school, and you can enter or correct any report.': 'يمكنك رؤية المدرسة كلها، ويمكنك إدخال أي تقرير أو تصحيحه.',
    'You can see the whole school.': 'يمكنك رؤية المدرسة كلها.',
    'You can see nothing yet: please ask the administration to fill the Sees column.': 'لا يمكنك رؤية شيء بعد: اطلب من الإدارة ملء عمود Sees.',
    'Students who need support': 'طلاب يحتاجون دعمًا', 'Results by subject': 'النتائج حسب المادة',
    'What teachers wrote (latest)': 'ما كتبه المعلمون (الأحدث)', 'Every student (weakest first)': 'كل الطلاب (الأضعف أولًا)',
    'The 30 lowest results': 'أقل 30 نتيجة', 'Most often flagged': 'الأكثر تكرارًا في الملاحظات',
    'Average result': 'متوسط النتيجة', 'Overall result': 'النتيجة العامة', 'Weakest subject': 'أضعف مادة',
    'Checkpoints': 'نقاط المتابعة', 'Rating': 'التقييم', 'Summary': 'الملخص', 'Made on': 'تاريخ الإعداد',
    'Monday': 'الاثنين', 'Tuesday': 'الثلاثاء', 'Wednesday': 'الأربعاء', 'Thursday': 'الخميس',
    'Friday': 'الجمعة', 'Saturday': 'السبت', 'Sunday': 'الأحد'
  };
  var MONTHS = { January: 'يناير', February: 'فبراير', March: 'مارس', April: 'أبريل', May: 'مايو', June: 'يونيو',
    July: 'يوليو', August: 'أغسطس', September: 'سبتمبر', October: 'أكتوبر', November: 'نوفمبر', December: 'ديسمبر' };

  // Counted nouns: one, two, 3 to 10, 11 and over
  function count(n, w) {
    n = +n;
    var f = { student: ['طالب واحد', 'طالبان', 'طلاب', 'طالبًا', 'طالب'], subject: ['مادة واحدة', 'مادتان', 'مواد', 'مادة', 'مادة'],
      report: ['تقرير واحد', 'تقريران', 'تقارير', 'تقريرًا', 'تقرير'], answer: ['إجابة واحدة', 'إجابتان', 'إجابات', 'إجابة', 'إجابة'],
      point: ['نقطة واحدة', 'نقطتان', 'نقاط', 'نقطة', 'نقطة'] }[w];
    if (n === 0) return '0 ' + f[4];
    if (n === 1) return f[0]; if (n === 2) return f[1];
    var m = n % 100;
    return n + ' ' + (m >= 3 && m <= 10 ? f[2] : f[3]);
  }
  var NOUN = { students: 'student', student: 'student', subjects: 'subject', subject: 'subject', reports: 'report', report: 'report' };
  var TERM = { '1': 'الترم الأول', '2': 'الترم الثاني', '3': 'الترم الثالث' };

  var RULES = [
    [/^Week (\d+)$/, function (m) { return 'الأسبوع ' + m[1]; }],
    [/^Month (\d+)$/, function (m) { return 'الشهر ' + m[1]; }],
    [/^Term (\d)$/, function (m) { return TERM[m[1]] || 'الترم ' + m[1]; }],
    [/^Year (\d+)$/, function (m) { return 'السنة ' + m[1]; }],
    [/^Class ([0-9][0-9A-Za-z]*)$/, function (m) { return 'فصل ' + m[1]; }],
    [/^(\d+) (January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})$/, function (m) { return m[1] + ' ' + MONTHS[m[2]] + ' ' + m[3]; }],
    [/^Good (morning|afternoon|evening), (.*)$/, function (m) { return (m[1] === 'morning' ? 'صباح الخير' : 'مساء الخير') + '، ' + m[2]; }],
    [/^Student (\d+) of (\d+)$/, function (m) { return 'الطالب ' + m[1] + ' من ' + m[2]; }],
    [/^of (\d+)$/, function (m) { return 'من ' + m[1]; }],
    [/^of (\d+) students? done$/, function (m) { return 'من أصل ' + count(m[1], 'student') + ' مكتمل'; }],
    [/^(\d+) of (\d+) done\.?$/, function (m) { return m[1] + ' من ' + m[2] + ' مكتمل' + (m[0].slice(-1) === '.' ? '.' : ''); }],
    [/^(\d+) of (\d+) students$/, function (m) { return m[1] + ' من ' + count(m[2], 'student'); }],
    [/^(\d+) (students?|subjects?|reports?)$/, function (m) { return count(m[1], NOUN[m[2]]); }],
    [/^(\d+) (weekly|monthly)( reports?)?$/, function (m) { return count(m[1], 'report') + (m[2] === 'weekly' ? ' أسبوعي' : ' شهري'); }],
    [/^(\d+) students? need support$/, function (m) { return count(m[1], 'student') + ' يحتاج دعمًا'; }],
    [/^Saved (\d+) of (\d+) students\.$/, function (m) { return 'تم حفظ ' + m[1] + ' من ' + count(m[2], 'student') + '.'; }],
    [/^(\d+) left blank\.$/, function (m) { return 'ترك ' + count(m[1], 'student') + ' فارغًا.'; }],
    [/^Copied (\d+) answers from (.+)\. Please check them, then save\.$/, function (m) { return 'نُسخت ' + count(m[1], 'answer') + ' من ' + tr(m[2]) + '. راجعها ثم احفظ.'; }],
    [/^Nothing to copy from (.+)\.$/, function (m) { return 'لا يوجد ما يُنسخ من ' + tr(m[1]) + '.'; }],
    [/^Nothing saved for (.+) the (week|month) before\.$/, function (m) { return 'لا يوجد شيء محفوظ لـ ' + m[1] + (m[2] === 'week' ? ' في الأسبوع السابق.' : ' في الشهر السابق.'); }],
    [/^this (week|month) is closed for changes$/, function (m) { return (m[1] === 'week' ? 'هذا الأسبوع' : 'هذا الشهر') + ' مغلق أمام التعديل'; }],
    [/^This (week|month) is closed for changes\.$/, function (m) { return (m[1] === 'week' ? 'هذا الأسبوع' : 'هذا الشهر') + ' مغلق أمام التعديل.'; }],
    [/^Tap a report to open it\.$/, function () { return 'اضغط على تقرير لفتحه.'; }],
    [/^You can see (.+)\.$/, function (m) { return 'يمكنك رؤية ' + tr(m[1]) + '.'; }],
    [/^Saved (?!\d+ of \d+ students\.)(?!.*\. \S)(.+)\.$/, function (m) { return 'تم حفظ ' + m[1] + '.'; }],
    [/^(\d+) (point|points) flagged$/, function (m) { return count(m[1], 'point') + ' للمتابعة'; }]
  ];

  function tr(s) {
    if (Object.prototype.hasOwnProperty.call(D, s)) return D[s];
    for (var i = 0; i < RULES.length; i++) { var m = s.match(RULES[i][0]); if (m) return RULES[i][1](m); }
    // A line made of parts: "Week 15 · 2026-12-13", "8A · Maths · Weekly report: 3 of 4 done."
    var seps = [' · ', ': ', '. '];
    for (var j = 0; j < seps.length; j++) {
      if (s.indexOf(seps[j]) > 0 || (seps[j] === ' · ' && s.indexOf('· ') === 0)) {
        var parts = s.split(seps[j]), changed = false;
        var out = parts.map(function (p, k) {
          var tail = seps[j] === '. ' && k < parts.length - 1 ? '.' : '';
          var lead = p.match(/^· /) ? '· ' : '';
          var core = p.slice(lead.length);
          var t = tr(core + tail);
          if (t !== core + tail) { changed = true; return lead + (tail && t.slice(-1) === '.' ? t.slice(0, -1) : t); }
          if (tail) { t = tr(core); if (t !== core) { changed = true; return lead + t; } }
          return p;
        });
        if (changed) return out.join(seps[j] === ': ' ? ': ' : seps[j]);
      }
    }
    return s;
  }
  window.hisaT = function (s) { return lang === 'ar' ? trText(String(s)) : s; };

  function trText(v) {
    var m = v.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!m[2] || !/[A-Za-z]/.test(m[2])) return v;
    var t = tr(m[2].replace(/\s+/g, ' '));
    return t === m[2].replace(/\s+/g, ' ') ? v : m[1] + t + m[3];
  }

  // Remember the English so the page can switch back
  var ORIG = window.WeakMap ? new WeakMap() : null, ATTR = ['placeholder', 'title', 'aria-label'];
  var SKIP = '.rf, .rfp, #printArea, script, style, textarea, [data-noi18n]';
  function skip(el) { return !el || (el.closest && el.closest(SKIP)); }
  var busy = false;
  function doText(n) {
    if (skip(n.parentElement)) return;
    var o = ORIG && ORIG.get(n);
    if (o && o.ar === n.nodeValue) return;           // already ours
    var en = n.nodeValue, ar = trText(en);
    if (ar !== en) { if (ORIG) ORIG.set(n, { en: en, ar: ar }); n.nodeValue = ar; }
  }
  function doEl(el) {
    if (skip(el)) return;
    ATTR.forEach(function (a) {
      var v = el.getAttribute(a); if (!v) return;
      var key = 'data-en-' + a;
      if (el.getAttribute(key + '-ar') === v) return;
      var t = trText(v);
      if (t !== v) { el.setAttribute(key, v); el.setAttribute(key + '-ar', t); el.setAttribute(a, t); }
    });
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1 || skip(root)) return;
    doEl(root);
    var tw = document.createTreeWalker(root, 5, null, false), n;
    while ((n = tw.nextNode())) { if (n.nodeType === 3) doText(n); else if (n.nodeType === 1) doEl(n); }
  }
  function restore() {
    var tw = document.createTreeWalker(document.body, 5, null, false), n;
    while ((n = tw.nextNode())) {
      if (n.nodeType === 3) { var o = ORIG && ORIG.get(n); if (o && o.ar === n.nodeValue) n.nodeValue = o.en; }
      else ATTR.forEach(function (a) { var k = 'data-en-' + a; if (n.hasAttribute && n.hasAttribute(k)) { n.setAttribute(a, n.getAttribute(k)); n.removeAttribute(k); n.removeAttribute(k + '-ar'); } });
    }
  }
  var obs = window.MutationObserver ? new MutationObserver(function (list) {
    if (lang !== 'ar' || busy) return;
    busy = true;
    try {
      list.forEach(function (r) {
        if (r.type === 'characterData') doText(r.target);
        else if (r.type === 'attributes') doEl(r.target);
        else for (var i = 0; i < r.addedNodes.length; i++) walk(r.addedNodes[i]);
      });
    } finally { busy = false; }
  }) : null;

  // Messages in pop-up boxes
  var alert0 = window.alert;
  window.alert = function (m) { return alert0.call(window, lang === 'ar' ? trText(String(m)) : m); };

  var css = document.createElement('style');
  css.textContent =
    '.lang-sw{display:inline-flex;gap:2px;padding:3px;border-radius:999px;background:var(--line-2,#f0ebe3);border:1px solid var(--line,#e8e2d8)}' +
    '.lang-sw button{border:none;background:transparent;padding:5px 12px;font-size:13px;border-radius:999px;color:var(--ink-2,#454d5d);box-shadow:none}' +
    '.lang-sw button.on{background:var(--maroon,#6f1a13);color:#fff;font-weight:600}' +
    '.lang-row{display:flex;justify-content:flex-end;margin:-6px 0 14px}' +
    '.topbar .lang-sw{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.25)}' +
    '.topbar .lang-sw button{color:rgba(255,255,255,.85);padding:4px 10px}' +
    '.topbar .lang-sw button.on{background:#fff;color:var(--maroon,#6f1a13)}' +
    '.lang-sw button[data-l=ar]{font-family:"Noto Sans Arabic",Tahoma,sans-serif}' +
    'html[lang=ar] body{font-family:"Noto Sans Arabic",Inter,Tahoma,sans-serif}' +
    'html[lang=ar] *{letter-spacing:0 !important}' +
    'html[lang=ar] .field-l,html[lang=ar] .eyebrow,html[lang=ar] .nav-g{text-transform:none}' +
    'html[dir=rtl] .rf:not([dir=rtl]),html[dir=rtl] .rfp:not([dir=rtl]){direction:ltr;text-align:left}' +
    'html[dir=rtl] select{background-position:left 12px center;padding-left:32px;padding-right:12px}' +
    'html[dir=rtl] .lg-brand:after{right:auto;left:-120px}html[dir=rtl] .lg-brand:before{right:auto;left:-60px}' +
    'html[dir=rtl] .switch{margin-left:0;margin-right:10px}' +
    'html[dir=rtl] .me .who{text-align:left}' +
    'html[dir=rtl] .classbtn,html[dir=rtl] .students button,html[dir=rtl] th,html[dir=rtl] td{text-align:right}' +
    'html[dir=rtl] .rf th,html[dir=rtl] .rf td,html[dir=rtl] .rfp th,html[dir=rtl] .rfp td{text-align:inherit}' +
    'html[dir=rtl] .classbtn:before{left:auto;right:0}' +
    'html[dir=rtl] .count{margin-left:0;margin-right:auto}' +
    'html[dir=rtl] .hello:before{left:auto;right:0}' +
    'html[dir=rtl] .hello .when{margin-left:0;margin-right:auto;text-align:left}' +
    'html[dir=rtl] .lang-row{justify-content:flex-start}' +
    'html[dir=rtl] .num,html[dir=rtl] .c{direction:ltr}' +
    'html[dir=rtl] svg.i.arrow,html[dir=rtl] .back svg{transform:scaleX(-1)}';
  document.head.appendChild(css);

  function switcher() {
    var w = document.createElement('div');
    w.className = 'lang-sw'; w.setAttribute('data-noi18n', '');
    w.setAttribute('role', 'group'); w.setAttribute('aria-label', 'Language / اللغة');
    w.innerHTML = '<button type="button" data-l="en">English</button><button type="button" data-l="ar" lang="ar">العربية</button>';
    w.addEventListener('click', function (e) { var b = e.target.closest('button[data-l]'); if (b) setLang(b.getAttribute('data-l')); });
    return w;
  }
  function addSwitchers() {
    var card = document.querySelector('#loginView .lg-card');
    if (card && !card.querySelector('.lang-sw')) {
      var row = document.createElement('div'); row.className = 'lang-row'; row.setAttribute('data-noi18n', '');
      row.appendChild(switcher()); card.insertBefore(row, card.firstChild);
    }
    var me = document.querySelector('.topbar .me');
    if (me && !me.querySelector('.lang-sw')) me.insertBefore(switcher(), me.firstChild);
  }
  function mark() {
    Array.prototype.forEach.call(document.querySelectorAll('.lang-sw button'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-l') === lang);
      b.setAttribute('aria-pressed', b.getAttribute('data-l') === lang ? 'true' : 'false');
    });
  }
  function setLang(l) {
    lang = l === 'ar' ? 'ar' : 'en';
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    var h = document.documentElement;
    h.setAttribute('lang', lang); h.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    if (obs) obs.disconnect();
    busy = true;
    try { if (lang === 'ar') walk(document.body); else restore(); } finally { busy = false; }
    if (lang === 'ar' && obs) obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
    document.title = lang === 'ar' ? 'تطبيق تقارير HISA' : 'HISA Reports App';
    mark();
  }
  window.hisaSetLang = setLang;
  addSwitchers();
  setLang(lang);
})();
