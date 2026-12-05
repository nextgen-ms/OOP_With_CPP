/* ==========================================================
   محرّك عرض الدروس: يحوّل بيانات الدرس (JSON) إلى HTML منظم
   ========================================================== */
(function () {
  const H = window.NGHighlight, I = NGIcons.icon;
  const esc = H.esc;

  const SECTION_ICONS = {
    intro: 'book', objectives: 'target', concepts: 'bulb', deep: 'brain', visual: 'tree', examples: 'code', comparison: 'layers',
    scenarios: 'building', mistakes: 'warn', practices: 'award', summary: 'list', exercises: 'pencil', quiz: 'checkCircle', next: 'arrowLeft'
  };
  const SECTION_TITLES = {
    intro: 'مقدمة الدرس', objectives: 'أهداف التعلم', concepts: 'المفاهيم الأساسية', deep: 'شرح معمّق', visual: 'شروحات مرئية',
    examples: 'أمثلة C++', comparison: 'مقارنة', scenarios: 'سيناريوهات من الواقع', mistakes: 'الأخطاء الشائعة', practices: 'أفضل الممارسات',
    summary: 'ملخص الدرس', exercises: 'التمارين', quiz: 'الاختبار', next: 'الدرس التالي'
  };

  const slug = s => String(s).toLowerCase().replace(/[^a-z0-9؀-ۿ]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'x';

  /* ---------- كود ---------- */
  function codeLines(code) {
    const raw = String(code).replace(/\n+$/, '').split('\n');
    const html = H.highlight(String(code).replace(/\n+$/, '')).split('\n');
    return html.map((h, i) => {
      const r = raw[i] || '';
      const cls = /\/\/\s*(✗|ERROR)/.test(r) ? ' bad' : (/\/\/\s*(✓|OK)\b/.test(r) ? ' good' : '');
      return '<span class="ln' + cls + '">' + (h || ' ') + '</span>';
    }).join('\n');
  }
  function codeBlock(code, label) {
    return '<div class="code-wrap"><div class="code-bar"><span class="code-lang en">' + esc(label || 'C++') + '</span>' +
      '<button type="button" class="copy-btn" data-copy aria-label="نسخ الكود">' + I('copy') + '<span>نسخ</span></button></div>' +
      '<pre class="code" dir="ltr" tabindex="0"><code>' + codeLines(code) + '</code></pre></div>';
  }

  /* ---------- كتل المحتوى ---------- */
  const B = {
    p: b => '<p>' + b.h + '</p>',
    h3: (b, ctx) => { const id = ctx.sid + '-' + slug(b.h) + '-' + (ctx.n++); ctx.toc.push({ id, title: b.h, level: 2 }); return '<h3 id="' + id + '" class="sub-h">' + b.h + '</h3>'; },
    ul: b => '<ul class="lst">' + b.items.map(i => '<li>' + i + '</li>').join('') + '</ul>',
    ol: b => '<ol class="lst">' + b.items.map(i => '<li>' + i + '</li>').join('') + '</ol>',
    def: b => '<div class="def"><span class="def-t en">' + esc(b.term) + '</span><div>' + b.h + '</div></div>',
    callout: b => {
      const k = b.k || 'info', ic = { tip: 'bulb', warn: 'warn', info: 'info', key: 'star', bad: 'warn' }[k] || 'info';
      return '<aside class="callout ' + k + '">' + I(ic) + '<div>' + (b.title ? '<b>' + b.title + '</b>' : '') + '<div>' + b.h + '</div></div></aside>';
    },
    code: (b, ctx) => {
      const id = ctx.sid + '-ex-' + (ctx.n++);
      if (b.title) ctx.toc.push({ id, title: b.title, level: 2 });
      let h = '<figure class="code-ex" id="' + id + '">';
      h += '<div class="code-ex-head">' + (b.level ? '<span class="lv-pill en">' + esc(b.level) + '</span>' : '') + (b.title ? '<b>' + b.title + '</b>' : '') + '</div>';
      h += codeBlock(b.code, b.lang);
      if (b.output != null) h += '<div class="out-box"><span class="out-t">' + I('play') + 'الناتج المتوقع</span><pre dir="ltr">' + esc(b.output) + '</pre></div>';
      if (b.steps && b.steps.length) h += '<div class="steps"><h4>شرح الكود خطوة بخطوة</h4><ol>' + b.steps.map(s => '<li>' + s + '</li>').join('') + '</ol></div>';
      if (b.why) h += '<div class="why"><h4>لماذا نكتب الكود بهذا الأسلوب؟</h4><p>' + b.why + '</p></div>';
      if (b.notes && b.notes.length) h += '<div class="notes"><h4>ملاحظات مهمة</h4><ul>' + b.notes.map(s => '<li>' + s + '</li>').join('') + '</ul></div>';
      return h + '</figure>';
    },
    table: b => {
      let h = '<div class="tbl-wrap">';
      if (b.cap) h += '<div class="tbl-cap">' + b.cap + '</div>';
      h += '<div class="tbl-scroll"><table class="cmp"><thead><tr>' + b.head.map(x => '<th>' + x + '</th>').join('') + '</tr></thead><tbody>' +
        b.rows.map(r => '<tr>' + r.map((c, i) => (i === 0 ? '<th scope="row">' + c + '</th>' : '<td>' + c + '</td>')).join('') + '</tr>').join('') + '</tbody></table></div></div>';
      return h;
    },
    diagram: b => {
      const d = NGDiagrams.build(b.id);
      if (!d) return '';
      return '<figure class="diagram" data-diagram="' + b.id + '"><div class="dg-head"><b>' + b.title + '</b>' +
        '<button type="button" class="icon-btn sm" data-zoom aria-label="تكبير الرسم">' + I('zoom') + '</button></div>' +
        '<div class="dg-canvas" data-parts=\'' + esc(JSON.stringify(d.parts)).replace(/'/g, '&#39;') + '\'>' + d.svg + '</div>' +
        '<div class="dg-info" aria-live="polite"><span class="hint">' + I('info') + 'اضغط على أي عنصر في الرسم (أو مرّر المؤشر فوقه) لقراءة شرحه.</span></div>' +
        (b.cap ? '<figcaption>' + b.cap + '</figcaption>' : '') + '</figure>';
    },
    fix: b => '<div class="fixbox">' +
      '<div class="fx bad"><div class="fx-t">' + I('x') + 'كود خاطئ</div>' + codeBlock(b.wrong, 'C++ — خطأ') + '</div>' +
      '<div class="fx why"><div class="fx-t">' + I('info') + 'سبب الخطأ</div><div class="fx-b">' + b.why + '</div></div>' +
      '<div class="fx good"><div class="fx-t">' + I('check') + 'الكود الصحيح</div>' + codeBlock(b.right, 'C++ — صحيح') + '</div>' +
      (b.avoid ? '<div class="fx avoid"><div class="fx-t">' + I('shield') + 'كيف تتجنب تكرار المشكلة</div><div class="fx-b">' + b.avoid + '</div></div>' : '') + '</div>',
    cards: b => '<div class="scn-grid">' + b.items.map(c => '<div class="scn"><div class="scn-ic">' + I(c.ic || 'building') + '</div><div><b>' + c.t + '</b><p>' + c.h + '</p></div></div>').join('') + '</div>'
  };

  function renderBlocks(blocks, ctx) {
    return (blocks || []).map(b => (B[b.t] ? B[b.t](b, ctx) : '')).join('\n');
  }

  /* ---------- التمارين ---------- */
  function renderExercises(lessonId, list) {
    if (!list || !list.length) return '';
    return '<div class="ex-list">' + list.map((e, i) => {
      const id = e.id || (lessonId + '-x' + (i + 1));
      const typ = { practical: 'تمرين برمجي', thinking: 'سؤال تفكير', analysis: 'تحليل كود' }[e.type] || 'تمرين';
      return '<div class="exer" data-ex="' + id + '" data-type="' + (e.type || 'practical') + '">' +
        '<div class="exer-head"><span class="num">' + (i + 1) + '</span><span class="badge ' + (e.level === 'متقدم' ? 'orange' : '') + '">' + typ + ' · ' + e.level + '</span></div>' +
        '<div class="exer-q">' + e.q + '</div>' + (e.code ? codeBlock(e.code) : '') +
        (e.hint ? '<details class="hint-box"><summary>' + I('bulb') + 'تلميح</summary><div>' + e.hint + '</div></details>' : '') +
        '<div class="exer-work"><label for="' + id + '-a" class="sr-only">إجابتك</label><textarea class="textarea" id="' + id + '-a" placeholder="اكتب حلّك هنا (يُحفظ في المتصفح مؤقتًا)… ثم افتح الحل النموذجي للمقارنة." spellcheck="false" data-ans></textarea>' +
        '<div class="exer-actions"><button type="button" class="btn ghost sm" data-reveal disabled>' + I('eye') + 'اعرض الحل النموذجي</button><span class="note" data-lockmsg>حاول أولًا: اكتب محاولتك (٢٠ حرفًا على الأقل) ليظهر الحل.</span></div></div>' +
        '<div class="exer-sol" hidden><h4>الحل النموذجي</h4>' + (e.solution.h ? '<div>' + e.solution.h + '</div>' : '') + (e.solution.code ? codeBlock(e.solution.code) : '') +
        '<div class="exer-self"><span>كيف كان حلك؟</span><button type="button" class="btn primary sm" data-self="solved">' + I('check') + 'حللته بنجاح</button><button type="button" class="btn ghost sm" data-self="review">' + I('refresh') + 'أحتاج مراجعة</button></div></div>' +
        '</div>';
    }).join('') + '</div>';
  }

  /* ---------- الدرس كاملًا ---------- */
  function renderLesson(lesson, meta) {
    const toc = [];
    let html = '';
    const secs = lesson.sections || [];
    secs.forEach(sec => {
      const sid = 'sec-' + sec.id;
      const ctx = { sid: sid, toc: [], n: 1 };
      const title = sec.title || SECTION_TITLES[sec.id] || sec.id;
      const body = renderBlocks(sec.blocks, ctx);
      toc.push({ id: sid, title: title, level: 1, icon: SECTION_ICONS[sec.id] });
      ctx.toc.forEach(t => toc.push(t));
      html += '<section class="lsec" id="' + sid + '" data-sec="' + sec.id + '"><h2 class="sec-h"><span class="sec-ic">' + I(SECTION_ICONS[sec.id] || 'book') + '</span>' + title + '</h2>' + body + '</section>';
    });
    if (lesson.exercises && lesson.exercises.length) {
      toc.push({ id: 'sec-exercises', title: SECTION_TITLES.exercises, level: 1, icon: 'pencil' });
      html += '<section class="lsec" id="sec-exercises"><h2 class="sec-h"><span class="sec-ic">' + I('pencil') + '</span>' + SECTION_TITLES.exercises + '</h2>' +
        '<p class="note" style="margin-bottom:1rem">لا يظهر الحل النموذجي قبل أن تحاول. حاول أولًا مهما كانت محاولتك ناقصة؛ فهذا ما يبني الفهم.</p>' + renderExercises(meta.id, lesson.exercises) + '</section>';
    }
    if (lesson.quiz && lesson.quiz.length) {
      toc.push({ id: 'sec-quiz', title: SECTION_TITLES.quiz, level: 1, icon: 'checkCircle' });
      html += '<section class="lsec" id="sec-quiz"><h2 class="sec-h"><span class="sec-ic">' + I('checkCircle') + '</span>' + SECTION_TITLES.quiz + '</h2><div id="quiz-mount"></div></section>';
    }
    toc.push({ id: 'sec-next', title: SECTION_TITLES.next, level: 1, icon: 'arrowLeft' });
    html += '<section class="lsec" id="sec-next"><h2 class="sec-h"><span class="sec-ic">' + I('arrowLeft') + '</span>' + SECTION_TITLES.next + '</h2><div id="next-mount"></div></section>';
    return { html: html, toc: toc };
  }

  /* ---------- ربط التفاعلات ---------- */
  function copyText(t) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t);
    return new Promise((res, rej) => {
      try { const a = document.createElement('textarea'); a.value = t; a.style.position = 'fixed'; a.style.opacity = '0'; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); res(); } catch (e) { rej(e); }
    });
  }
  function bindDiagram(fig) {
    const canvas = fig.querySelector('.dg-canvas'), info = fig.querySelector('.dg-info');
    let parts = {};
    try { parts = JSON.parse(canvas.dataset.parts); } catch (e) { /* ignore */ }
    const show = el => {
      const k = el.dataset.part;
      fig.querySelectorAll('.dg-part.on').forEach(x => x.classList.remove('on'));
      fig.querySelectorAll('.dg-part[data-part="' + k + '"]').forEach(x => x.classList.add('on'));
      info.innerHTML = '<span class="info-k">' + I('info') + '</span><span>' + esc(parts[k] || '') + '</span>';
    };
    fig.querySelectorAll('.dg-part').forEach(el => {
      el.addEventListener('click', () => show(el));
      el.addEventListener('mouseenter', () => show(el));
      el.addEventListener('focus', () => show(el));
      el.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); show(el); } });
    });
  }
  function bind(root) {
    root.querySelectorAll('[data-copy]').forEach(btn => {
      if (btn.dataset.bound) return; btn.dataset.bound = 1;
      btn.addEventListener('click', () => {
        const code = btn.closest('.code-wrap').querySelector('code');
        copyText(code.textContent).then(() => {
          const sp = btn.querySelector('span'); const old = sp.textContent;
          btn.classList.add('done'); sp.textContent = 'تم النسخ';
          setTimeout(() => { btn.classList.remove('done'); sp.textContent = old; }, 1600);
        }).catch(() => NGUI.toast('تعذر النسخ تلقائيًا، حدد الكود وانسخه يدويًا'));
      });
    });
    root.querySelectorAll('figure.diagram').forEach(fig => {
      if (fig.dataset.bound) return; fig.dataset.bound = 1;
      bindDiagram(fig);
      fig.querySelector('[data-zoom]').addEventListener('click', () => {
        let dlg = document.getElementById('zoom-dlg');
        if (!dlg) {
          dlg = document.createElement('dialog'); dlg.id = 'zoom-dlg'; dlg.className = 'ng-dialog zoom';
          dlg.innerHTML = '<div class="dlg-body"><div class="dlg-head"><h3 id="zoom-title"></h3><button type="button" class="icon-btn" data-x aria-label="إغلاق">' + I('x') + '</button></div><div id="zoom-body"></div></div>';
          document.body.appendChild(dlg);
          dlg.querySelector('[data-x]').addEventListener('click', () => dlg.close());
          dlg.addEventListener('click', ev => { if (ev.target === dlg) dlg.close(); });
        }
        dlg.querySelector('#zoom-title').textContent = fig.querySelector('.dg-head b').textContent;
        const clone = fig.cloneNode(true);
        clone.querySelector('.dg-head').remove();
        clone.removeAttribute('data-bound');
        const body = dlg.querySelector('#zoom-body'); body.innerHTML = ''; body.appendChild(clone);
        bindDiagram(clone);
        dlg.showModal();
      });
    });
    root.querySelectorAll('.exer').forEach(ex => {
      if (ex.dataset.bound) return; ex.dataset.bound = 1;
      const id = ex.dataset.ex, ta = ex.querySelector('[data-ans]'), rv = ex.querySelector('[data-reveal]'), sol = ex.querySelector('.exer-sol'), msg = ex.querySelector('[data-lockmsg]');
      const key = 'ng_draft_' + id;
      try { ta.value = sessionStorage.getItem(key) || ''; } catch (e) { /* ignore */ }
      const check = () => {
        const ok = ta.value.trim().length >= 20;
        rv.disabled = !ok && sol.hidden; msg.style.display = (ok || !sol.hidden) ? 'none' : '';
        try { sessionStorage.setItem(key, ta.value); } catch (e) { /* ignore */ }
      };
      ta.addEventListener('input', check); check();
      rv.addEventListener('click', () => { sol.hidden = false; rv.disabled = true; msg.style.display = 'none'; bind(sol); });
      const st = NGStore.get().exercises[id];
      if (st) { ex.classList.add(st.status); if (st.status) { sol.hidden = false; msg.style.display = 'none'; rv.disabled = true; } }
      ex.querySelectorAll('[data-self]').forEach(b => b.addEventListener('click', () => {
        const status = b.dataset.self;
        NGStore.setExercise(id, ex.closest('[data-lesson]') ? ex.closest('[data-lesson]').dataset.lesson : '', status);
        ex.classList.remove('solved', 'review'); ex.classList.add(status);
        NGUI.toast(status === 'solved' ? 'أحسنت! سُجّل التمرين كمحلول' : 'سُجّل للمراجعة لاحقًا', status === 'solved' ? 'ok' : '');
        document.dispatchEvent(new CustomEvent('ng:progress'));
      }));
    });
  }

  window.NGRender = { renderLesson, bind, codeBlock, SECTION_TITLES, SECTION_ICONS };
})();
