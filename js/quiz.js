/* ==========================================================
   محرك الاختبارات: تصحيح فوري، ترتيب عشوائي، حفظ المحاولات والأخطاء
   لا يعرض الإجابة قبل أن يجيب الطالب.
   ========================================================== */
(function () {
  const I = NGIcons.icon, esc = NGHighlight.esc;
  const TYPE_LABEL = {
    mcq: 'اختيار من متعدد', tf: 'صح أم خطأ', predict: 'توقع الناتج', error: 'اكتشف الخطأ',
    complete: 'أكمل الكود', analysis: 'تحليل كود', thinking: 'تفكير هندسي'
  };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  const norm = s => String(s).replace(/\s+/g, '').replace(/[“”]/g, '"');
  const level = p => p >= 90 ? ['ممتاز', 'ok', 'مستواك ممتاز في هذا الدرس. انتقل للدرس التالي بثقة.']
    : p >= 80 ? ['جيد جدًا', 'ok', 'فهمك قوي. راجع الأسئلة التي أخطأت فيها لتثبيت التفاصيل.']
    : p >= 70 ? ['جيد', 'mid', 'فهمت الأساس، لكن هناك نقاط تحتاج مراجعة قبل الانتقال.']
    : ['يحتاج مراجعة', 'low', 'نوصيك بإعادة قراءة الدرس ثم المحاولة مرة أخرى.'];

  function mount(el, cfg) {
    const qs = cfg.questions.map((q, i) => Object.assign({}, q, { id: q.id || ((cfg.lessonId || 'q') + '-q' + (i + 1)) }));
    let order = [], idx = 0, wrong = [], answered = false, picked = null;

    function history() {
      if (!cfg.lessonId) return '';
      const at = NGStore.attemptsFor(cfg.lessonId).slice(-5).reverse();
      if (!at.length) return '';
      const best = Math.max.apply(null, at.map(a => a.pct));
      return '<div class="qz-hist"><h4>سجل محاولاتك <span class="note">(أفضل نتيجة: ' + best + '%)</span></h4><ul>' +
        at.map(a => '<li><span>' + new Date(a.ts).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' }) + '</span><b>' + a.score + ' / ' + a.total + '</b><span class="pct ' + (a.pct >= 70 ? 'ok' : 'low') + '">' + a.pct + '%</span></li>').join('') + '</ul></div>';
    }

    function intro() {
      el.innerHTML = '<div class="qz">' +
        '<div class="qz-intro"><div class="qz-big">' + I('checkCircle') + '</div><div><h3>' + esc(cfg.title || 'اختبار') + '</h3>' +
        '<p>' + qs.length + ' سؤالًا بتصحيح فوري. ترتيب الأسئلة والاختيارات عشوائي في كل محاولة، وتُحفظ نتيجتك وأخطاؤك لتراجعها لاحقًا.</p>' +
        '<button type="button" class="btn primary" data-start>' + I('play') + 'ابدأ الاختبار</button></div></div>' + history() + '</div>';
      el.querySelector('[data-start]').addEventListener('click', start);
    }

    function start() { order = shuffle(qs.map((_, i) => i)); idx = 0; wrong = []; show(); }

    function show() {
      answered = false; picked = null;
      const q = qs[order[idx]];
      const total = qs.length;
      let body = '<div class="qz-top"><span class="qz-count">السؤال ' + (idx + 1) + ' من ' + total + '</span><span class="badge">' + (TYPE_LABEL[q.type] || 'سؤال') + '</span></div>' +
        '<div class="bar"><i style="width:' + (idx / total * 100) + '%"></i></div>' +
        '<div class="qz-q">' + q.q + '</div>' + (q.code ? NGRender.codeBlock(q.code) : '');
      if (q.type === 'complete' && q.accepted) {
        body += '<div class="field" style="margin-top:1rem"><label for="qz-in">اكتب الجزء الناقص:</label><input class="input ltr" id="qz-in" dir="ltr" autocomplete="off" spellcheck="false" placeholder="…"></div>';
      } else {
        const opts = q.type === 'tf' ? ['صح', 'خطأ'] : q.options;
        const ans = q.type === 'tf' ? (q.answer === true || q.answer === 0 ? 0 : 1) : q.answer;
        q._map = q.type === 'tf' ? [0, 1] : shuffle(opts.map((_, i) => i));
        q._ans = ans;
        body += '<div class="qz-opts" role="radiogroup" aria-label="الاختيارات">' + q._map.map((oi, pos) =>
          '<button type="button" class="opt" role="radio" aria-checked="false" data-o="' + oi + '"><span class="opt-k">' + (q.type === 'tf' ? (oi === 0 ? '✓' : '✗') : String.fromCharCode(65 + pos)) + '</span><span class="opt-t' + (/^[\x00-\x7f]/.test(String(opts[oi]).replace(/<[^>]+>/g, '')) && q.type !== 'tf' ? ' codey' : '') + '">' + opts[oi] + '</span></button>').join('') + '</div>';
      }
      body += '<div class="qz-fb" aria-live="polite"></div><div class="qz-actions"><button type="button" class="btn primary" data-check disabled>تحقق من الإجابة</button></div>';
      el.innerHTML = '<div class="qz">' + body + '</div>';
      const chk = el.querySelector('[data-check]');
      if (q.type === 'complete' && q.accepted) {
        const inp = el.querySelector('#qz-in');
        inp.addEventListener('input', () => { chk.disabled = !inp.value.trim(); });
        inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !chk.disabled && !answered) chk.click(); });
        inp.focus({ preventScroll: true });
      } else {
        el.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => {
          if (answered) return;
          el.querySelectorAll('.opt').forEach(x => { x.classList.remove('sel'); x.setAttribute('aria-checked', 'false'); });
          b.classList.add('sel'); b.setAttribute('aria-checked', 'true'); picked = +b.dataset.o; chk.disabled = false;
        }));
      }
      chk.addEventListener('click', () => check(q, chk));
    }

    function check(q, chk) {
      if (answered) return; answered = true;
      let ok, chosenText = '';
      if (q.type === 'complete' && q.accepted) {
        const v = el.querySelector('#qz-in').value;
        ok = q.accepted.some(a => norm(a) === norm(v));
        el.querySelector('#qz-in').disabled = true;
      } else {
        ok = picked === q._ans;
        el.querySelectorAll('.opt').forEach(b => {
          const oi = +b.dataset.o; b.disabled = true;
          if (oi === q._ans) b.classList.add('right');
          else if (oi === picked) b.classList.add('wrong');
        });
      }
      NGStore.markQuestion(q.id, q._lesson || cfg.lessonId, ok);
      if (!ok) wrong.push(q.id);
      let fb = '<div class="fb ' + (ok ? 'ok' : 'bad') + '"><div class="fb-h">' + I(ok ? 'checkCircle' : 'x') + '<b>' + (ok ? 'إجابة صحيحة' : 'إجابة غير صحيحة') + '</b></div>';
      if (!ok) {
        if (q.type === 'complete' && q.accepted) fb += '<p><b>الإجابة الصحيحة:</b> <code class="ltr">' + esc(q.accepted[0]) + '</code></p>';
        else {
          const opts = q.type === 'tf' ? ['صح', 'خطأ'] : q.options;
          fb += '<p><b>الإجابة الصحيحة:</b> <span class="' + (q.type === 'tf' ? '' : 'ans-code') + '">' + opts[q._ans] + '</span></p>';
          if (q.wrong && q.wrong[picked]) fb += '<p><b>لماذا اختيارك غير صحيح؟</b> ' + q.wrong[picked] + '</p>';
        }
      }
      fb += '<p><b>التفسير:</b> ' + q.explain + '</p>';
      if (ok && q.wrong && q.type !== 'tf' && q.type !== 'complete') {
        const others = Object.keys(q.wrong).filter(k => +k !== q._ans);
        if (others.length) fb += '<details class="why-others"><summary>لماذا الاختيارات الأخرى خاطئة؟</summary><ul>' + others.map(k => '<li><span class="ans-code">' + q.options[k] + '</span> — ' + q.wrong[k] + '</li>').join('') + '</ul></details>';
      }
      fb += '</div>';
      el.querySelector('.qz-fb').innerHTML = fb;
      NGRender.bind(el);
      const last = idx === qs.length - 1;
      chk.textContent = last ? 'عرض النتيجة' : 'السؤال التالي'; chk.disabled = false;
      const nb = chk.cloneNode(true); chk.replaceWith(nb);
      nb.addEventListener('click', () => { if (last) finish(); else { idx++; show(); el.scrollIntoView({ block: 'start', behavior: 'smooth' }); } });
      nb.focus({ preventScroll: true });
    }

    function finish() {
      const total = qs.length, score = total - wrong.length, pct = Math.round(score / total * 100);
      if (cfg.lessonId) NGStore.recordAttempt(cfg.lessonId, wrong, total, cfg.title);
      const L = level(pct);
      const wrongQs = qs.filter(q => wrong.indexOf(q.id) >= 0);
      el.innerHTML = '<div class="qz"><div class="qz-result ' + L[1] + '">' +
        '<div class="ring" style="--p:' + pct + '"><span>' + pct + '%</span></div>' +
        '<div><h3>' + L[0] + '</h3><p class="score">' + score + ' من ' + total + ' إجابة صحيحة</p><p>' + L[2] + '</p></div></div>' +
        (wrongQs.length ? '<div class="qz-wrong"><h4>الأسئلة التي أخطأت فيها</h4><ul>' + wrongQs.map(q => '<li>' + q.q.replace(/<[^>]+>/g, '').slice(0, 110) + '…</li>').join('') + '</ul></div>' : '<p class="perfect">' + I('trophy') + 'لا أخطاء في هذه المحاولة!</p>') +
        '<div class="qz-actions"><button type="button" class="btn primary" data-retry>' + I('refresh') + 'إعادة المحاولة</button>' +
        (cfg.onFinish ? '<span data-extra></span>' : '') + '</div>' + history() + '</div>';
      el.querySelector('[data-retry]').addEventListener('click', start);
      if (cfg.onFinish) cfg.onFinish({ score, total, pct, wrong: wrong.slice(), extra: el.querySelector('[data-extra]') });
      document.dispatchEvent(new CustomEvent('ng:progress'));
      el.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }

    intro();
  }
  window.NGQuiz = { mount, TYPE_LABEL };
})();
