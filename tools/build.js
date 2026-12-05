#!/usr/bin/env node
/* يولّد ملفات الأداء من ملفات الدروس:
   js/data/manifest.js      قائمة الدروس المنشورة + مدة كل درس (صغير جدًا ويُحمَّل في كل الصفحات)
   js/data/dg-mN.js         رسومات كل وحدة في ملف (تُحمَّل عند فتح أول درس من الوحدة)
   js/data/search-index.js  فهرس بحث مختصر (يُحمَّل عند فتح البحث فقط)
   التشغيل بعد إضافة أي درس:  node tools/build.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), dir = path.join(root, 'js/data/lessons');
const files = fs.readdirSync(dir).filter(f => /^m\d+-l\d+\.js$/.test(f));
global.window = { LESSONS: {}, NG_DG: [] };
const pub = {}, search = [];
const strip = h => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim();
const TITLES = { intro: 'مقدمة الدرس', objectives: 'أهداف التعلم', concepts: 'المفاهيم الأساسية', deep: 'شرح معمّق', visual: 'شروحات مرئية', examples: 'أمثلة C++', comparison: 'مقارنة', scenarios: 'سيناريوهات من الواقع', mistakes: 'الأخطاء الشائعة', practices: 'أفضل الممارسات', summary: 'ملخص الدرس' };
files.forEach(f => { vm.runInThisContext(fs.readFileSync(path.join(dir, f), 'utf8'), { filename: f }); });
Object.keys(window.LESSONS).sort().forEach(id => {
  const l = window.LESSONS[id];
  if (!l.sections || !l.sections.length) return;
  pub[id] = (l.meta && l.meta.min) || 10;
  l.sections.forEach(sec => {
    const parts = [];
    (sec.blocks || []).forEach(b => {
      if (b.h) parts.push(strip(b.h)); if (b.title) parts.push(strip(b.title)); if (b.term) parts.push(b.term);
      if (b.items) b.items.forEach(i => parts.push(strip(typeof i === 'string' ? i : (i.t || '') + ' ' + (i.h || ''))));
    });
    search.push([id, 'sec-' + sec.id, sec.title || TITLES[sec.id] || sec.id, parts.join(' · ').slice(0, 700)]);
  });
});
const w = (f, s) => { fs.writeFileSync(path.join(root, 'js/data', f), s); console.log(f, (s.length / 1024).toFixed(1) + ' KB'); };
w('manifest.js', 'window.NG_PUBLISHED=' + JSON.stringify(pub) + ';\n');
w('search-index.js', 'window.NG_SEARCH=' + JSON.stringify(search) + ';\n');
fs.readdirSync(path.join(__dirname, '..', 'js', 'data')).filter(f => /^dg-.*\.js$/.test(f)).forEach(f => fs.unlinkSync(path.join(__dirname, '..', 'js', 'data', f)));
const mods = {};
fs.readdirSync(dir).filter(f => /^m(\d+)-dg-/.test(f)).sort().forEach(f => { const m = f.match(/^m(\d+)-/)[1]; (mods[m] = mods[m] || []).push(fs.readFileSync(path.join(dir, f), 'utf8')); });
Object.keys(mods).forEach(m => w('dg-m' + m + '.js', mods[m].join('\n;\n') + '\n'));
console.log('published lessons:', Object.keys(pub).length);
