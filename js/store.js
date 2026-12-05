/* ==========================================================
   نظام حفظ التقدم — يعتمد على localStorage فقط (على جهاز الطالب)
   كل الأرقام في لوحة الطالب تُحسب من هذه البيانات الفعلية.
   ========================================================== */
(function () {
  const KEY = 'ng_oop_cpp_v1';
  const blank = () => ({
    profile: { name: '' },
    completed: {},          // lessonId -> ts
    lastLesson: null,       // lessonId
    bookmarks: {},          // lessonId -> ts
    attempts: [],           // {lessonId, ts, score, total, pct, wrong:[qid]}
    mistakes: {},           // qid -> {lessonId, count, resolved}
    exercises: {},          // exerciseId -> {lessonId, ts, status:'solved'|'review'}
    activity: [],           // {ts, type, lessonId, text}
    days: []                // 'YYYY-MM-DD'
  });

  let mem = null;
  let canPersist = true;

  function load() {
    if (mem) return mem;
    try {
      const raw = localStorage.getItem(KEY);
      mem = raw ? Object.assign(blank(), JSON.parse(raw)) : blank();
    } catch (e) {
      canPersist = false;
      mem = blank();
    }
    return mem;
  }
  function save() {
    if (!canPersist) return;
    try { localStorage.setItem(KEY, JSON.stringify(mem)); }
    catch (e) { canPersist = false; }
  }
  const today = () => {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  function touchDay() {
    const s = load(), t = today();
    if (!s.days.includes(t)) { s.days.push(t); if (s.days.length > 400) s.days = s.days.slice(-400); }
  }
  function log(type, lessonId, text) {
    const s = load();
    s.activity.unshift({ ts: Date.now(), type, lessonId: lessonId || null, text: text || '' });
    if (s.activity.length > 120) s.activity.length = 120;
    touchDay();
  }

  const Store = {
    get: load,
    canPersist: () => canPersist,
    name() { return load().profile.name || ''; },
    setName(n) { load().profile.name = (n || '').trim().slice(0, 40); save(); },

    visit(id) { const s = load(); s.lastLesson = id; touchDay(); save(); },
    isDone(id) { return !!load().completed[id]; },
    setDone(id, v, title) {
      const s = load();
      if (v) { if (!s.completed[id]) { s.completed[id] = Date.now(); log('complete', id, 'أكملت درس ' + (title || id)); } }
      else delete s.completed[id];
      save();
    },
    isBookmarked(id) { return !!load().bookmarks[id]; },
    toggleBookmark(id) {
      const s = load();
      if (s.bookmarks[id]) delete s.bookmarks[id]; else s.bookmarks[id] = Date.now();
      save();
      return !!s.bookmarks[id];
    },

    recordAttempt(lessonId, wrong, total, title) {
      const s = load();
      const score = total - wrong.length;
      s.attempts.push({ lessonId, ts: Date.now(), score, total, pct: total ? Math.round(score / total * 100) : 0, wrong: wrong.slice() });
      if (s.attempts.length > 300) s.attempts = s.attempts.slice(-300);
      log('quiz', lessonId, 'اختبار ' + (title || lessonId) + ': ' + score + '/' + total);
      save();
    },
    markQuestion(qid, lessonId, correct) {
      const s = load();
      if (correct) { if (s.mistakes[qid]) s.mistakes[qid].resolved = true; }
      else {
        const m = s.mistakes[qid] || { lessonId, count: 0, resolved: false };
        m.count++; m.resolved = false; m.lessonId = lessonId; s.mistakes[qid] = m;
      }
      save();
    },
    setExercise(id, lessonId, status) {
      const s = load();
      if (!status) delete s.exercises[id];
      else { s.exercises[id] = { lessonId, ts: Date.now(), status }; if (status === 'solved') log('exercise', lessonId, 'حللت تمرينًا عمليًا'); }
      touchDay(); save();
    },

    attemptsFor(id) { return load().attempts.filter(a => a.lessonId === id); },
    bestFor(id) { const a = Store.attemptsFor(id); return a.length ? Math.max.apply(null, a.map(x => x.pct)) : null; },
    lastFor(id) { const a = Store.attemptsFor(id); return a.length ? a[a.length - 1] : null; },
    unresolvedMistakes() {
      const m = load().mistakes;
      return Object.keys(m).filter(k => !m[k].resolved).map(k => Object.assign({ qid: k }, m[k]));
    },
    needsReview(id) {
      const l = Store.lastFor(id);
      if (l && l.pct < 70) return true;
      return Store.unresolvedMistakes().some(m => m.lessonId === id);
    },

    streak() {
      const days = new Set(load().days);
      let n = 0;
      const d = new Date();
      const f = x => x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
      if (!days.has(f(d))) d.setDate(d.getDate() - 1);   // لا نكسر السلسلة قبل نهاية اليوم
      while (days.has(f(d))) { n++; d.setDate(d.getDate() - 1); }
      return n;
    },
    reset() { mem = blank(); save(); },
    exportJSON() { return JSON.stringify(load(), null, 2); }
  };
  window.NGStore = Store;
})();
