// Menus that show functions as real math (stacked fractions, roots, exponents).
// It reads the plain words in each choice, so nothing here needs editing when a menu changes.
(() => {
const SUP = { '⁰':0,'¹':1,'²':2,'³':3,'⁴':4,'⁵':5,'⁶':6,'⁷':7,'⁸':8,'⁹':9,'⁺':'+','⁻':'-','ˣ':'x','ⁿ':'n','ᵏ':'k','ᵗ':'t','ᐟ':'/' }, SUB = { '₀':0,'₁':1,'₂':2,'₃':3,'₄':4,'₅':5,'₆':6,'₇':7,'₈':8,'₉':9,'ₙ':'n','₊':'+','₋':'-' };
const SYM = { '−':'-','·':'\\cdot ','×':'\\times ','÷':'\\div ','π':'\\pi ','θ':'\\theta ','μ':'\\mu ','σ':'\\sigma ','∞':'\\infty ','→':'\\to ','≤':'\\le ','≥':'\\ge ','≠':'\\ne ','±':'\\pm ','∫':'\\int ','Σ':'\\sum ','⟨':'\\langle ','⟩':'\\rangle ','Δ':'\\Delta ','≈':'\\approx ','‴':"'''",'′':"'",'″':"''",'…':'\\ldots ','<':'\\lt ','>':'\\gt ' };
const FN = ['arcsin','arccos','arctan','sin','cos','tan','sec','csc','cot','log','ln'], OPEN = { '(':')','[':']' };
// Turn one piece of typed math into TeX
function toTex(s) {
  s = s.replace(/\s*\/\s*/g, '/').replace(/^(.+) over (.+)$/, '($1)/($2)'); let i = 0;
  const inner = close => { let d = 0, j = i; for (; j < s.length; j++) { if ('(['.includes(s[j])) d++; else if (')]'.includes(s[j])) { if (!d) break; d--; } } const t = s.slice(i, j); i = Math.min(s.length, j + 1); return t; };
  const bare = a => a.length === 1 && a[0].in !== undefined ? a[0].in : a.map(x => x.t).join('');
  const atom = () => { const c = s[i];
    if (c in SUP) { let e = ''; while (s[i] in SUP) e += SUP[s[i++]]; return { t: `^{${e}}` }; }
    if (c in SUB) { let e = ''; while (s[i] in SUB) e += SUB[s[i++]]; return { t: `_{${e}}` }; }
    if (c === '^') { i++; if (s[i] === '(') { i++; return { t: `^{${toTex(inner())}}` }; } return { t: `^{${s[i++]}}` }; }
    if (c === '√' || c === '∛') { i++; const o = c === '√' ? '\\sqrt' : '\\sqrt[3]'; if (s[i] === '(') { i++; return { t: `${o}{${toTex(inner())}}` }; } let e = ''; while (i < s.length && /[a-zA-Z0-9.−]/.test(s[i])) e += s[i++] === '−' ? '-' : s[i - 1]; while (s[i] in SUP) e += `^{${SUP[s[i++]]}}`; return { t: `${o}{${e}}` }; }
    if (c in OPEN) { i++; const e = toTex(inner()); const end = s[i - 1] === ')' || s[i - 1] === ']' ? s[i - 1] : OPEN[c]; const big = /\\frac|\\sum/.test(e); return { t: big ? `\\left${c}${e}\\right${end}` : c + e + end, in: c === '(' ? e : undefined }; }
    if (c === '|') { const j = s.indexOf('|', i + 1); if (j > 0) { const e = toTex(s.slice(i + 1, j)); i = j + 1; return { t: `\\left|${e}\\right|` }; } }
    const f = FN.find(f => s.startsWith(f, i)); if (f) { i += f.length; while (s[i] in SUP || s[i] in SUB) return { t: `\\${f}` }; if (s[i] === ' ') { i++; return { t: `\\${f} ` + (i < s.length ? atom().t : '') }; } return { t: `\\${f}` + (s[i] === '(' ? '' : ' ') }; }
    if (/^d[xyt](?![a-z])/.test(s.slice(i)) && s[i - 1] === ' ') { i += 2; return { t: `\\,d${s[i - 1]}` }; }
    const wd = s.slice(i).match(/^[a-z]{4,}/); if (wd) { i += wd[0].length; return { t: `\\text{${wd[0]}}` }; }
    i++; return { t: SYM[c] ?? c }; };
  const stop = c => c === undefined || /[\s,=+−\-<>≤≥→±:]/.test(c);
  let out = '', run = [];
  const flush = () => { out += run.map(x => x.t).join(''); run = []; };
  while (i < s.length) { const c = s[i];
    if (c === '/') { i++; const den = []; while (!stop(s[i]) && s[i] !== '/') den.push(atom()); run = [{ t: `\\frac{${bare(run)}}{${bare(den)}}` }]; }
    else if (stop(c)) { flush(); out += c === ' ' ? ' ' : SYM[c] ?? c; i++; }
    else run.push(atom()); }
  flush(); return out; }
const MATH = /[=√∛∫Σπ⁰¹²³⁴⁵⁶⁷⁸⁹ˣⁿᵏ^′″|≤≥⟨\/·]|\b(sin|cos|tan|sec|csc|cot|ln|log|arcsin|arccos|arctan)\b/;
// Split a choice into words and math, and draw each part
function pretty(s) {
  s = s.replace(/\/[−-](\d+)/g, '/(−$1)'); if (/normalcdf|^Gear |mi\/h\)|normalcdf/.test(s)) return esc(s); const T = s.split(' '), strip = t => t.replace(/^[("]+|[),.:;"]+$/g, ''), kind = t => { const w = strip(t); return /\$/.test(t) || /^[A-Za-z][A-Za-z’'-]+$/.test(w) && !FN.includes(w) && !/^(d[xyt]|xy)$/.test(w) ? 'w' : /^[\d.,%]+$/.test(t) ? 'n' : 'm'; };
  const K = T.map(kind); T.forEach((t, i) => { if (/^[aA]$/.test(strip(t)) && K[i + 1] === 'w' && T[i + 1] !== 'to') K[i] = 'w'; if (t === 'over' && /^(sin|e|ln|1)/.test(T[0])) K[i] = 'm'; });
  K.forEach((k, i) => { if (k === 'n') K[i] = K[i - 1] || (K[i + 1] === 'n' ? 'm' : K[i + 1]) || 'm'; });
  const even = t => (t.match(/[([⟨]/g) || []).length === (t.match(/[)\]⟩]/g) || []).length;
  const P = []; T.forEach((t, i) => { const l = P[P.length - 1]; l && l[0] === K[i] && !(K[i] === 'm' && /[,:]$/.test(l[1]) && even(l[1])) ? l[1] += ' ' + t : P.push([K[i], t]); });
  return P.map(([k, t]) => { if (k === 'w') return esc(t); const m = t.match(/^(.*?)([:,]?)$/), tex = toTex(m[1]); try { return katex.renderToString((/\\frac|\\int|\\sum/.test(tex) ? '\\displaystyle ' : '') + tex, { throwOnError: true }) + m[2]; } catch { return esc(t); } }).join(' '); }
const UNIT = /^°?(m|s|h|ft|in|cm|mi|gal|hour|minute|day|year|second|week|min|mph|lb|F|sq|yd)[²³]?(\/(m|s|h|ft|in|cm|mi|gal|hour|minute|min|sec|day|week|year|second|F)[²³]?)?$/;
// Any sentence on a card: words stay words, and math (x, f(x), t = 3, √5, dy/dx) is drawn as real math
const ANY = /^a$|[=√∛∫Σπθ⁰¹²³⁴⁵⁶⁷⁸⁹ˣⁿᵏᵗ₀₁₂₃ₙ^′″|≤≥≠≈<>±∞Δ⟨·×÷\/()+−]|(^|[\s(])[b-hj-zB-HJ-Z](?=$|[\s,.;:?!)(])|\b(sin|cos|tan|sec|csc|cot|ln|log)\b/, memo = new Map();
function words(s) {
  const T = s.split(' '), strip = t => t.replace(/^[(“"]+|[),.:;”"?!]+$/g, ''), par = t => (t.match(/[([⟨]/g) || []).length - (t.match(/[)\]⟩]/g) || []).length;
  const K = T.map((t, i) => { const w = strip(t); if (!t) return 'w'; if (/[$%_…“”]/.test(t) && !/[=√π]/.test(t) || /^[−-]?[\d.,]+$/.test(w) && !/[()]/.test(t)) return /\d/.test(t) ? 'n' : 'w';
    if (UNIT.test(w) && (/[²³\/°]/.test(w) || w.length > 1 || /\d[.,\d]*$/.test(T[i - 1] || ''))) return 'w';
    if (/^(I|II|III|IV|A|B)$/.test(w) && !/[=(|]/.test(T[i + 1] || '') && !/[=]/.test(T[i - 1] || '') && !/[()]/.test(t)) return 'w';
    if (/^[aA]$/.test(w) && !/[()]/.test(t) && !/^[=<>≤≥+−·]/.test(T[i + 1] || '') && !/^[=<>≤≥+−·]$/.test(T[i - 1] || '') && /^[“(]?((\d+-)?[A-Za-z]{2,}|[b-z][.,?]?$)/.test(T[i + 1] || '') && !/^(and|is|to|for|times)$/.test(T[i + 1] || '')) return 'w';
    if (/^\((m|h|ft|in|s)\)$/.test(t)) return 'w'; if (/^(sin|cos|tan|sec|csc|cot)[²³]/.test(w) || /^d\S*[a-zθ][²]?\/d[xtθ]/.test(w)) return 'm';
    if (/^[A-Za-z]+([’'-][A-Za-z]+)*$/.test(w) && w.length > 1 && !FN.includes(w) && !/^(d[xyturvθ]|xy|bi|ac|uv|kt|bx|ab|lim|[xyt][’']s)$/.test(w) || /^[A-Za-z]{2,}([-/][A-Za-z]{2,})+$/.test(w)) return 'w';
    if (/^(log|ln)$/.test(w) && !/^[\d(xθ]/.test(T[i + 1] || '') || /^\d+-[a-z]+$/.test(w)) return 'w'; if (/^([xyznt]-[a-z]+|[nt]th|e\.g)$/i.test(w)) return 'w'; return 'm'; });
  K.forEach((k, i) => { if (k === 'n') { const op = t => t && !/[A-Za-z]{2}/.test(t) && /^[=<>≤≥≠≈+−·×÷±→\/]$/.test(t); K[i] = op(T[i - 1]) || op(T[i + 1]) ? 'm' : 'n'; } });
  const P = []; T.forEach((t, i) => { const l = P[P.length - 1], k = K[i] === 'n' ? 'w' : K[i]; l && l[0] === k && !(k === 'm' && /[,:;.?]$/.test(l[1]) && par(l[1]) === 0) ? l[1] += ' ' + t : P.push([k, t]); });
  return P.map(([k, t]) => { if (k === 'w') return esc(t); let [, a, m, b] = t.match(/^([“"]?)(.*?)([,.:;?”"]*)$/), c = ''; while (par(m) > 0 && m[0] === '(') { a += '('; m = m.slice(1); } while (par(m) < 0 && /\)$/.test(m)) { c = ')' + c; m = m.slice(0, -1); } if (!/[A-Za-z0-9∞π√θ]/.test(m) || par(m) || (m.match(/\|/g) || []).length % 2) return esc(t);
    try { const x = toTex(m).replace(/^lim ([a-z])\\to (\S+) /, '\\lim_{$1\\to $2}');  return esc(a) + katex.renderToString((/\\frac|\\int|\\sum/.test(x) ? '\\displaystyle ' : '') + x, { throwOnError: true }) + c + esc(b); } catch { return esc(t); } }).join(' '); }
self.mathWords = s => { s = '' + s; if (!self.katex || /<\/?[a-z]/i.test(s) || !ANY.test(s)) return null; if (!memo.has(s)) { if (memo.size > 4000) memo.clear(); memo.set(s, s.replace(/P\(([^()]*)\)/g, (q, a) => /\b(and|or|not)\b/.test(a) ? `\\(P(${a.replace(/\b(and|or|not)\b/g, '\\text{ $1 }')})\\)` : q).split(/(\\\(.*?\\\))/).map((p, i) => i % 2 ? (/\\text/.test(p) ? katex.renderToString(p.slice(2, -2), { throwOnError: false }) : p) : !ANY.test(p) ? esc(p) : p.replace(/^(\s*)(.*?)(\s*)$/s, (q, a, m, b) => a + (m ? words(m) : '') + b)).join('')); } return memo.get(s); };
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
let shut = null; document.addEventListener('pointerdown', e => { if (shut && !e.target.closest('.dd')) shut(); });
// Put a math menu in front of every select that has math in it
self.mathMenus = root => { shut = null; if (!self.katex) return; root.querySelectorAll('select').forEach(sel => {
  if (![...sel.options].some(o => MATH.test(o.textContent))) return;
  const box = document.createElement('div'), btn = document.createElement('button'), list = document.createElement('ul'), lab = root.querySelector(`label[for="${sel.id}"]`), O = [...sel.options];
  box.className = 'dd'; btn.type = 'button'; btn.id = sel.id + '-b'; list.id = sel.id + '-l'; list.hidden = true; list.setAttribute('role', 'listbox'); btn.setAttribute('role', 'combobox'); btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-controls', list.id);
  if (lab) { lab.id = sel.id + '-t'; lab.htmlFor = btn.id; btn.setAttribute('aria-labelledby', lab.id + ' ' + btn.id); list.setAttribute('aria-labelledby', lab.id); }
  list.innerHTML = O.map((o, i) => `<li role="option" id="${sel.id}-${i}" data-i="${i}">${pretty(o.textContent)}</li>`).join('');
  let on = sel.selectedIndex; const open = () => !list.hidden;
  const paint = () => { btn.innerHTML = `<span>${list.children[sel.selectedIndex].innerHTML}</span>`; [...list.children].forEach((l, i) => { l.setAttribute('aria-selected', i === sel.selectedIndex); l.classList.toggle('at', i === on); }); btn.setAttribute('aria-expanded', open()); if (open()) { btn.setAttribute('aria-activedescendant', list.children[on].id); const l = list.children[on]; if (l.offsetTop < list.scrollTop) list.scrollTop = l.offsetTop; else if (l.offsetTop + l.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = l.offsetTop + l.offsetHeight - list.clientHeight; } else btn.removeAttribute('aria-activedescendant'); };
  const show = v => { if (v && shut) shut(); list.hidden = !v; on = sel.selectedIndex; shut = v ? () => show(false) : null; paint(); };
  const pick = i => { if (i !== sel.selectedIndex) { sel.selectedIndex = i; sel.dispatchEvent(new Event('input', { bubbles: true })); } show(false); };
  btn.onclick = () => show(!open()); list.onclick = e => { const l = e.target.closest('li'); if (l) { pick(+l.dataset.i); btn.focus(); } }; list.onpointermove = e => { const l = e.target.closest('li'); if (l && +l.dataset.i !== on) { on = +l.dataset.i; paint(); } };
  btn.onblur = e => { if (open() && !box.contains(e.relatedTarget)) setTimeout(() => { if (open() && !box.matches(':active')) show(false); }, 120); };
  btn.onkeydown = e => { const k = e.key, n = O.length; if (k === 'Escape' && open()) { show(false); e.preventDefault(); } else if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(k)) { e.preventDefault(); const j = k === 'Home' ? 0 : k === 'End' ? n - 1 : Math.max(0, Math.min(n - 1, (open() ? on : sel.selectedIndex) + (k === 'ArrowDown' ? 1 : -1))); if (open()) { on = j; paint(); } else pick(j); } else if ((k === 'Enter' || k === ' ') && open()) { e.preventDefault(); pick(on); } };
  sel.style.display = 'none'; sel.after(box); box.append(btn, list); paint(); }); };
self.mathPretty = pretty;
})();
