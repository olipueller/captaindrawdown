// Census search — loads full search-index.txt (pipe-delimited) and filters client-side
(function() {
  let data = [];
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  if (!input || !results) return;

  input.disabled = true;
  input.placeholder = 'Loading 112K researchers...';

  fetch('/data/census/search-index.txt?v=2026112901')
    .then(r => r.text())
    .then(txt => {
      data = txt.trim().split('\n').map(line => {
        const [name, openalex, country, pathway, papers, status] = line.split('|');
        return { name, key: '', openalex, country: country || '', pathway: pathway || '', papers: parseInt(papers) || 0, status: status || '' };
      });
      data.forEach(a => { a.key = fold(a.name); });
      input.disabled = false;
      input.placeholder = `Search ${data.length.toLocaleString()} researchers by name, country, or pathway...`;
    })
    .catch(() => { input.placeholder = 'Failed to load researcher data'; });

  // "Pett-Ridge" has to find "Pett‐Ridge" (another hyphen), "Thran" has to find "Thrän", "O'Hare" "O’Hare":
  // accents off, every kind of hyphen and apostrophe as one, on both sides.
  function fold(s) {
    return (s || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[\u2010-\u2015\u2212\u00ad-]/g, '-').replace(/[\u2018\u2019\u02bc`´']/g, "'")
      .replace(/\s+/g, ' ').toLowerCase().trim();
  }

  input.addEventListener('input', function() {
    const q = fold(this.value);
    if (q.length < 2) { results.innerHTML = ''; return; }
    const matches = data.filter(a =>
      a.key.includes(q) ||
      fold(a.country).includes(q) ||
      fold(a.pathway).includes(q)
    ).slice(0, 30);
    if (matches.length === 0) {
      results.innerHTML = '<div style="padding:12px;color:#888;">No researchers found.</div>';
      return;
    }
    results.innerHTML = matches.map(a =>
      `<div style="padding:10px 12px;border-bottom:1px solid rgba(255,255,255,0.1);">
        <strong>${a.name}</strong> — ${a.country || '?'}
        ${a.pathway ? ' — ' + a.pathway : ''}
        (${a.papers} papers, ${a.status})
        ${a.openalex ? ' <a href="' + a.openalex + '" target="_blank" style="color:#6ba3d6;">OpenAlex</a>' : ''}
      </div>`
    ).join('');
  });
})();
