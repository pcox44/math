// Builds each page from links.js. You shouldn't need to edit this file.
(() => {
  const page = document.body.className, main = document.getElementById('main'), data = LINKS[page];
  const safe = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const open = url => `href="${safe(url)}" target="_blank" rel="noopener"`;
  const link = ([name, url]) => url ? `<a ${open(url)}>${safe(name)}</a>` : `<span class="soon">${safe(name)}<small>coming soon</small></span>`;
  const section = (title, body) => `<section><h2>${title}</h2>${body}</section>`;

  if (page === 'cool') {
    const tones = ['#ffce2e', '#fff', '#1769b5', '#d9201f', '#fff', '#ffce2e'];
    main.innerHTML = `<div class="projects">${data.map((p, i) => { const t = tones[(i + Math.floor(i / 4) * 2) % 6]; return `<a ${open(p.url)}><div class="pic" style="--t:${t}">${p.picture === 'tarsier' ? '<img src="qu0x.webp" alt="">' : picture(p.picture, t)}</div><div><b>${safe(p.name)}</b>${safe(p.about)}</div></a>`; }).join('')}</div>`;
    return;
  }
  if (!data.units) { main.innerHTML = '<div class="blank"><p>Coming soon.</p><i></i><i></i><i></i><i></i></div>'; return; }
  const boxes = (list, k) => `<div class="boxes" style="--k:${k}">${list.map((b, i) => `<div class="hue${i % 4 + 1}"><h3>${safe(b.name)}</h3><div class="links">${b.links.map(link).join('')}</div></div>`).join('')}</div>`;
  main.innerHTML =
    section('Start here', `<div class="start">${data.start.map(s => s.links
      ? `<div class="many"><b>${safe(s.name)}</b><p>${safe(s.about)}</p><div>${s.links.map(link).join('')}</div></div>`
      : s.url
      ? `<a ${open(s.url)}><b>${safe(s.name)}</b>${safe(s.about)}</a>`
      : `<div class="soon"><b>${safe(s.name)}</b>${safe(s.about)}<small>coming soon</small></div>`).join('')}</div>`) +
    section('Units', data.units.map((u, i) => `<div class="unit hue${i % 4 + 1}"><div class="num" aria-label="Unit ${safe(u.unit)}">${safe(u.unit)}</div><h3>${safe(u.name)}</h3><div class="links" style="--n:${u.links.length}">${u.links.map(link).join('')}</div></div>`).join('')) +
    (data.tests ? section('Practice FRQ tests', boxes(data.tests, 5)) : '') +
    (data.review ? section('AP exam review', boxes(data.review, 3)) : '');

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
    if (kind === 'floor') for (let i = 0; i < 24; i++) for (let j = 0; j < 15; j++) if (Math.floor((i + 1) * 3 / (j + 1)) % 2) r.push(`<path d="M${i * 10} ${j * 10}h10v10h-10z" fill="${ink}"/>`);
    return `<svg viewBox="0 0 240 150" aria-hidden="true" fill="none">${r.join('')}</svg>`;
  }
})();
