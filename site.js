// Builds each page from links.js. You shouldn't need to edit this file.
(() => {
  const page = document.body.className, main = document.getElementById('main'), data = LINKS[page];
  const safe = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const open = url => `href="${safe(url)}" target="_blank" rel="noopener"`;
  const link = ([name, url]) => url ? `<a ${open(url)}>${safe(name)}</a>` : `<span class="soon">${safe(name)}<small>coming soon</small></span>`;
  const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const section = (title, body, id) => `<section${id ? ` id="${id}"` : ''}><h2>${title}</h2>${body}</section>`;
  // The bar that stays at the top of the screen, with a button for each part of the page
  const jumpBar = items => `<nav class="jump" aria-label="On this page">${items.map(([label, id, cls, name]) => `<a href="#${id}"${cls ? ` class="${cls}"` : ''}${name ? ` aria-label="${safe(name)}"` : ''}>${safe(label)}</a>`).join('')}</nav>`;

  if (page === 'cool') {
    const tones = ['#ffce2e', '#fff', '#1769b5', '#d9201f', '#fff', '#ffce2e'];
    let i = 0;
    const card = p => { const t = tones[(i + Math.floor(i / 4) * 2) % 6]; i++; return `<a ${open(p.url)}><div class="pic" style="--t:${t}">${picture(p.picture, t)}</div><div><b>${safe(p.name)}</b>${safe(p.about)}</div></a>`; };
    main.innerHTML = jumpBar(data.map(g => [g.section, slug(g.section)])) +
      data.map(g => section(safe(g.section), `<div class="projects${g.cards.length % 4 ? ' three' : ''}">${g.cards.map(card).join('')}</div>`, slug(g.section))).join('');
    return;
  }
  if (!data.units) { main.innerHTML = '<div class="blank"><p>Coming soon.</p><i></i><i></i><i></i><i></i></div>'; return; }
  const boxes = (list, k) => `<div class="boxes" style="--k:${k}">${list.map((b, i) => `<div class="hue${i % 4 + 1}"><h3>${safe(b.name)}</h3><div class="links">${b.links.map(link).join('')}</div></div>`).join('')}</div>`;
  // Each unit is one row, with its links under Learn, Practice and Watch
  const kind = name => /practice/i.test(name) ? 1 : /video/i.test(name) ? 2 : 0, KINDS = ['Learn', 'Practice', 'Watch'];
  const SHORT = { 'Practice Problems': 'Problems', 'Practice Solutions': 'Solutions', 'Videos by Topic': 'By Topic', 'Unit Review Video': 'Unit Review' };
  // Projects and Mandos named "Unit 3" go into Unit 3's row, so each unit has everything in one place.
  // Anything not named after a unit still gets its own box lower on the page.
  const byUnit = (list, u) => (list || []).find(b => b.name.trim() === 'Unit ' + u.unit);
  const extras = [['Mando', data.mandos], ['Projects', data.projects]].filter(([, list]) => list && data.units.some(u => byUnit(list, u)));
  const leftover = list => (list || []).filter(b => !data.units.some(u => b.name.trim() === 'Unit ' + u.unit));
  const label = (a, name) => a.replace('<a ', `<a aria-label="${safe(name)}" `);
  const unitTable = units => {
    const watch = units.some(u => u.links.some(l => kind(l[0]) === 2)), used = watch ? [0, 1, 2] : [0, 1];
    const widest = k => Math.max(...units.map(u => u.links.filter(l => kind(l[0]) === k).length));
    const cols = used.map(k => widest(k) + 'fr').concat(extras.map(([t, list]) => t === 'Projects' ? '1.7fr' : Math.max(...units.map(u => (byUnit(list, u) || { links: [] }).links.length)) + 'fr')).join(' ');
    const group = (title, cells, n, cls = '') => `<div class="group${cls}">${title ? `<h4>${title}</h4>` : ''}<div class="links" style="--n:${n}">${cells.join('')}</div></div>`;
    const row = (u, i) => {
      const groups = used.map(k => u.links.filter(l => kind(l[0]) === k)), full = groups.every(g => g.length);
      const cell = ([name, url], k) => label(link([full && k ? SHORT[name] || name : name, url]), `Unit ${u.unit} ${k && full && SHORT[name] ? (k === 1 ? 'Practice ' : 'Videos ') + SHORT[name] : name}`);
      const more = extras.map(([title, list]) => [title, (byUnit(list, u) || { links: [] }).links]);
      const extraCell = (title, l) => label(link(l), `Unit ${u.unit} ${title === 'Mando' ? 'Mando ' + l[0] : 'Project: ' + l[0]}`);
      const body = full
        ? groups.map((g, k) => group(KINDS[used[k]], g.map(l => cell(l, used[k])), g.length)).join('') +
          more.map(([title, ls]) => ls.length ? group(title, ls.map(l => extraCell(title, l)), title === 'Projects' ? 1 : ls.length, title === 'Projects' ? ' stack' : '') : group(title, ['<span class="none"></span>'], 1, ' empty')).join('')
        : group('', u.links.map(l => cell(l, 0)).concat(...more.map(([title, ls]) => ls.map(l => extraCell(title, l)))), u.links.length + more.reduce((a, [, ls]) => a + ls.length, 0), ' all');
      return `<div class="unit hue${i % 4 + 1}" id="unit-${slug(u.unit)}"><div class="num" aria-label="Unit ${safe(u.unit)}">${safe(u.unit)}</div><h3>${safe(u.name)}</h3>${body}</div>`;
    };
    const heads = used.map(k => KINDS[k]).concat(extras.map(e => e[0]));
    return `<section class="units" id="units" style="--cols:${cols}"><div class="unit heads"><h2>Units</h2>${heads.map(h => `<div aria-hidden="true">${h}</div>`).join('')}</div>${units.map(row).join('')}</section>`;
  };
  const reviewTitle = data.reviewTitle || 'AP Exam Review', projects = leftover(data.projects), mandos = leftover(data.mandos);
  const n = data.start.length, cols = n > 7 ? Math.ceil(n / 2) : n;
  main.innerHTML =
    jumpBar([['Start Here', 'start'], ['Units', 'units'],
      ...data.units.map((u, i) => [u.unit, 'unit-' + slug(u.unit), `chip hue${i % 4 + 1}`, 'Unit ' + u.unit]),
      ...(data.tests ? [['FRQ Tests', 'tests']] : []), ...(data.review ? [[reviewTitle.replace(/ Exam/, ''), 'review']] : []),
      ...(projects.length ? [['Projects', 'projects']] : []), ...(mandos.length ? [['Mandos', 'mandos']] : [])]) +
    `<section id="start"><div class="top-row"><h2>Start Here</h2><div class="links${cols * 2 - n === 1 ? ' fill' : ''}" style="--n:${cols}">${data.start.map(link).join('')}</div></div></section>` +
    unitTable(data.units) +
    (data.tests ? section('Practice FRQ Tests', boxes(data.tests, 5), 'tests') : '') +
    (data.review ? section(reviewTitle, boxes(data.review, data.review.length < 3 ? data.review.length : 3), 'review') : '') +
    (projects.length ? section('Projects', boxes(projects, 4), 'projects') : '') +
    (mandos.length ? section('Mandos', boxes(mandos, 4), 'mandos') : '');

  // Small drawings for the projects, all on a 240 by 150 canvas
  function picture(kind, tone) {
    const K = '#161412', R = '#d9201f', B = '#1769b5', Y = '#ffce2e', W = '#fff';
    const light = tone === W || tone === Y, ink = light ? K : W, r = [];
    const rect = (x, y, w, h, f, s = K, sw = 4) => r.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`);
    const line = (a, b, c, d, s = ink, w = 4) => r.push(`<path d="M${a} ${b}L${c} ${d}" stroke="${s}" stroke-width="${w}"/>`);
    const dot = (x, y, q, f, s = 'none', w = 0) => r.push(`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`);
    let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    if (kind === 'dice') [[1], [1, 2], [1, 2, 3], [4, 5, 6, 7], [1, 4, 5, 6, 7]].forEach((d, i) => {
      const x = 16 + i * 43, y = i % 2 ? 66 : 38; rect(x, y, 36, 36, W);
      const P = { 1: [18, 18], 2: [9, 9], 3: [27, 27], 4: [9, 9], 5: [27, 27], 6: [27, 9], 7: [9, 27] };
      (i === 1 ? [2, 3] : d).forEach(k => dot(x + P[k][0], y + P[k][1], 3.6, K)); });
    if (kind === 'sticks') { let x = 20; [62, 34, 71, 25].forEach((w, i) => { rect(x, 58, w, 34, [R, B, Y, K][i]); x += w; }); line(180, 30, 180, 120, ink, 5); line(20, 112, 180, 112, ink, 3); }
    if (kind === 'polygon') { const p = [...Array(7)].map((_, i) => [120 + 54 * Math.sin(i * 2 * Math.PI / 7), 77 - 54 * Math.cos(i * 2 * Math.PI / 7)]);
      r.push(`<path d="M${p.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L')}Z" fill="none" stroke="${ink}" stroke-width="5"/>`); p.forEach((q, i) => dot(...q, i === 2 ? 11 : 7, i === 2 ? Y : ink, K, i === 2 ? 4 : 0)); }
    if (kind === 'schur') for (let n = 1; n <= 13; n++) { const c = [1, 4, 10, 13].includes(n) ? W : [2, 3, 11, 12].includes(n) ? Y : B; const i = n - 1; dot(33 + (i % 5) * 43.5, 34 + Math.floor(i / 5) * 41, 16, c, K, 4); }
    if (kind === 'doors') for (let i = 0; i < 5; i++) { rect(18 + i * 42, 34, 34, 88, i === 3 ? Y : i % 2 ? B : R); rect(26 + i * 42, 44, 18, 8, W, K, 3); dot(45 + i * 42, 84, 3, K); }
    if (kind === 'collect') for (let i = 0; i < 24; i++) { const on = ![5, 9, 14, 16, 21].includes(i); rect(18 + (i % 8) * 26, 34 + Math.floor(i / 8) * 28, 22, 22, on ? [R, B, W, K][(i * 5) % 4] : 'none', K, 3); }
    if (kind === 'needle') { for (let i = 0; i < 6; i++) line(20 + i * 40, 0, 20 + i * 40, 150, ink, 3); for (let i = 0; i < 13; i++) { const x = 20 + rnd() * 200, y = 20 + rnd() * 110, t = rnd() * 3.14, c = 13 * Math.cos(t), s = 13 * Math.sin(t), hit = Math.floor((x - Math.abs(c) - 20) / 40) !== Math.floor((x + Math.abs(c) - 20) / 40); line(x - c, y - s, x + c, y + s, hit ? Y : K, 6); } }
    if (kind === 'dance') { const P = i => [120 + 64 * Math.sin(i * 2 * Math.PI / 60), 75 - 64 * Math.cos(i * 2 * Math.PI / 60)]; dot(120, 75, 64, 'none', ink, 3); for (let i = 1; i < 60; i++) line(...P(i), ...P(i * 2 % 60), ink, 1.3); }
    if (kind === 'grid') for (let i = 0; i < 60; i++) { const n = i + 1; rect((i % 10) * 24, Math.floor(i / 10) * 25, 24, 25, n % 15 === 0 ? K : n % 3 === 0 ? R : n % 5 === 0 ? B : n % 2 ? W : Y, K, 2); }
    if (kind === 'life') { for (let i = 0; i <= 12; i++) line(i * 20, 0, i * 20, 150, '#c9c5c0', 1.5); for (let j = 0; j < 8; j++) line(0, j * 20 + 5, 240, j * 20 + 5, '#c9c5c0', 1.5); [[2, 1], [3, 2], [1, 3], [2, 3], [3, 3], [8, 2], [9, 2], [8, 3], [9, 3], [6, 5], [7, 5], [8, 5]].forEach(([x, y], i) => rect(x * 20, y * 20 + 5, 20, 20, i < 5 ? R : i < 9 ? B : K, K, 2)); }
    if (kind === 'fern') { let x = 0, y = 0, d = ''; for (let i = 0; i < 2600; i++) { const p = rnd(); [x, y] = p < .01 ? [0, .16 * y] : p < .86 ? [.85 * x + .04 * y, -.04 * x + .85 * y + 1.6] : p < .93 ? [.2 * x - .26 * y, .23 * x + .22 * y + 1.6] : [-.15 * x + .28 * y, .26 * x + .24 * y + .44]; d += `M${(18 + y * 21).toFixed(1)} ${(75 - x * 21).toFixed(1)}h1.5`; } r.push(`<path d="${d}" stroke="${ink}" stroke-width="1.5"/>`); }
    const word = (t, x, y, q, f) => r.push(`<text x="${x}" y="${y}" font-family="Archivo,Arial" font-weight="850" font-size="${q}" text-anchor="middle" fill="${f}">${t}</text>`);
    if (kind === 'monty') [0, 1, 2].forEach(i => { rect(27 + i * 66, 24, 54, 104, i === 1 ? '#e6e3df' : i ? Y : B); if (i !== 1) dot(71 + i * 66, 78, 4, K); word(['1', '', '?'][i], 54 + i * 66, 72, 38, i ? K : W); if (i === 1) { dot(120, 92, 15, W, K, 4); line(109, 80, 104, 66, K); line(131, 80, 136, 66, K); dot(115, 90, 2.5, K); dot(125, 90, 2.5, K); } });
    if (kind === 'penney') ['H', 'T', 'H', 'T', 'H', 'H'].forEach((q, i) => { const x = 54 + (i % 3) * 66, y = 42 + Math.floor(i / 3) * 66; dot(x, y, 27, i > 2 ? q === 'T' ? B : R : q === 'H' ? Y : W, K, 5); word(q, x, y + 11, 31, i > 2 ? W : K); });
    if (kind === 'bet') [28, 128].forEach((x, i) => { rect(x, 40, 84, 70, i ? Y : W, K, 5); r.push(`<path d="M${x} 40l42 38l42-38" stroke="${K}" stroke-width="5"/>`); word(i ? '?' : '7', x + 42, 104, 26, K); });
    if (kind === 'plane') for (let i = 0; i < 24; i++) { const a = i % 6, b = Math.floor(i / 6), bad = [2, 9, 15].includes(i); rect(24 + a * 33, 14 + b * 29 + (b > 1 ? 12 : 0), 26, 22, i === 23 ? Y : bad ? R : B, K, 3); }
    if (kind === 'boxes') { for (let i = 0; i < 15; i++) rect(20 + (i % 5) * 42, 16 + Math.floor(i / 5) * 42, 33, 33, [1, 8, 10].includes(i) ? Y : i % 2 ? W : B, K, 4); r.push(`<path d="M80 33L160 75L38 118" stroke="${R}" stroke-width="6" stroke-linejoin="round"/>`); }
    if (kind === 'bayes') for (let i = 0; i < 60; i++) { rect(15 + (i % 12) * 17.8, 31 + Math.floor(i / 12) * 18, 14, 14, i < 3 ? R : i < 11 ? Y : W, K, 2.5); }
    if (kind === 'cal') { rect(40, 22, 160, 112, W, K, 5); rect(40, 22, 160, 26, R, K, 5); for (let i = 0; i < 21; i++) rect(52 + (i % 7) * 20, 60 + Math.floor(i / 7) * 23, 14, 15, [4, 16].includes(i) ? Y : '#dedcd8', K, i === 4 || i === 16 ? 3 : 0); }
    if (kind === 'galton') { for (let j = 0; j < 4; j++) for (let i = 0; i <= j; i++) dot(120 + (i - j / 2) * 27, 14 + j * 16, 4, ink); [8, 24, 48, 62, 48, 24, 8].forEach((h, i) => rect(26 + i * 27, 142 - h, 26, h, i === 3 ? R : B, K, 3)); dot(133, 70, 8, W, K, 4); }
    if (kind === 'double') [6, 12, 24, 48, 96].forEach((h, i) => { rect(18 + i * 42, 136 - h, 34, h, [R, B, K, B, R][i], K, 3); word('$' + 2 ** (i + 1), 35 + i * 42, 128 - h, 17, ink); });
    if (kind === 'abund') { const sig = n => { let s = 0; for (let d = 1; d <= n; d++) if (n % d === 0) s += d; return s; }; line(10, 75, 230, 75, ink, 3); for (let n = 1; n <= 60; n++) { const q = sig(n) / n; dot(8 + n * 3.7, 140 - (q - 1) * 65, q === 2 ? 8 : 4.5, q === 2 ? Y : q > 2 ? R : light ? B : W, K, q === 2 ? 4 : 0); } }
    if (kind === 'collatz') { let v = 27, p = [v]; while (v > 1) { v = v % 2 ? 3 * v + 1 : v / 2; p.push(v); } p = p.map((q, i) => [10 + i * 2, 138 - Math.pow(q / 9232, .5) * 122]); r.push(`<path d="M${p.map(q => q.map(z => z.toFixed(1)).join(' ')).join('L')}" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>`); dot(...p[0], 8, B, K, 4); dot(...p[77], 8, R, K, 4); dot(...p[111], 8, Y, K, 4); }
    if (kind === 'floor') for (let i = 0; i < 24; i++) for (let j = 0; j < 15; j++) if (Math.floor((i + 1) * 3 / (j + 1)) % 2) r.push(`<path d="M${i * 10} ${j * 10}h10v10h-10z" fill="${ink}"/>`);
    return `<svg viewBox="0 0 240 150" aria-hidden="true" fill="none">${r.join('')}</svg>`;
  }
})();
