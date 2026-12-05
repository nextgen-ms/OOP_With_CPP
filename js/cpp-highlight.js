/* ملوّن أكواد C++ خفيف يعمل بدون اتصال بالإنترنت */
(function () {
  const KW = new Set(('alignas alignof and auto bool break case catch class const consteval constexpr const_cast continue decltype default delete do dynamic_cast else enum explicit export extern final for friend goto if inline mutable namespace new noexcept not nullptr operator or override private protected public register reinterpret_cast return sizeof static static_assert static_cast struct switch template this throw try typedef typeid typename union using virtual volatile while true false').split(' '));
  const TYPES = new Set('int double float char long short unsigned signed void size_t string wstring vector map set array list deque pair tuple optional unique_ptr shared_ptr weak_ptr ostream istream int8_t int16_t int32_t int64_t uint8_t uint32_t uint64_t'.split(' '));
  const STDV = new Set('cout cin cerr endl move make_unique make_shared swap sort'.split(' '));

  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  /* التوكن متعدد الأسطر يُقسَّم لأن كل سطر سيُغلَّف بعنصر مستقل */
  const span = (c, s) => esc(s).split('\n').map(p => p ? '<span class="' + c + '">' + p + '</span>' : '').join('\n');

  const RE = new RegExp([
    '(\\/\\/[^\\n]*)',                                   // 1 line comment
    '(\\/\\*[\\s\\S]*?\\*\\/)',                          // 2 block comment
    '(^[ \\t]*#[^\\n]*)',                                // 3 preprocessor
    '("(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])+\')', // 4 string/char
    '(\\b\\d[\\d\']*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?[fFuUlL]*\\b|\\b0[xX][0-9a-fA-F]+\\b)', // 5 number
    '([A-Za-z_]\\w*)',                                   // 6 identifier
    '(::|->|<<|>>|\\+\\+|--|==|!=|<=|>=|&&|\\|\\||[+\\-*\\/%=<>!&|^~?:.])' // 7 operator
  ].join('|'), 'gm');

  function highlight(code) {
    let out = '', last = 0, prevWord = '', m;
    RE.lastIndex = 0;
    while ((m = RE.exec(code))) {
      if (m.index > last) out += esc(code.slice(last, m.index));
      const t = m[0];
      if (m[1] || m[2]) out += span('hl-c', t);
      else if (m[3]) {
        const mm = t.match(/^([ \t]*)(#\s*\w+)([\s\S]*)$/);
        out += mm ? esc(mm[1]) + span('hl-p', mm[2]) + span('hl-s', mm[3]) : span('hl-p', t);
      }
      else if (m[4]) out += span('hl-s', t);
      else if (m[5]) out += span('hl-n', t);
      else if (m[6]) {
        const next = code.slice(RE.lastIndex).match(/^\s*(\()/);
        if (KW.has(t)) out += span('hl-k', t);
        else if (TYPES.has(t)) out += span('hl-t', t);
        else if (prevWord === 'class' || prevWord === 'struct' || prevWord === 'enum' || prevWord === 'public' || prevWord === 'protected' || prevWord === 'private') out += span('hl-t', t);
        else if (STDV.has(t)) out += span('hl-f', t);
        else if (next) out += /^[A-Z]/.test(t) ? span('hl-t', t) : span('hl-f', t);
        else if (/^[A-Z][A-Za-z0-9]*$/.test(t) && t.length > 1 && !/^[A-Z0-9_]+$/.test(t)) out += span('hl-t', t);
        else out += esc(t);
        prevWord = t;
      }
      else { out += span('hl-o', t); }
      if (!m[6] && !m[1] && !m[2] && t.trim() && !/^[:<>*&.]+$/.test(t)) prevWord = '';
      last = RE.lastIndex;
      if (t.length === 0) RE.lastIndex++;
    }
    if (last < code.length) out += esc(code.slice(last));
    return out;
  }
  window.NGHighlight = { highlight, esc };
})();
