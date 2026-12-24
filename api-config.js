// Serve HTML on Vercel with vercel.json rewrites proxying API routes to Render (same-origin cookies).
async function api(path, options) {
  const opts = Object.assign({ credentials: 'same-origin' }, options || {});
  const response = await fetch(path, opts);
  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  if (!contentType.includes('application/json')) {
    const rawText = await response.text();
    const fallbackMessage =
      response.status === 502 || response.status === 503 || response.status === 504
        ? 'Server is waking up or unavailable. Please try again in a few seconds.'
        : (rawText.trim().slice(0, 180) || 'Unexpected server response (' + response.status + ').');
    if (response.status === 401 && path !== '/login') {
      localStorage.clear();
      location.replace('/login.html');
      throw new Error('Please sign in again.');
    }
    return {
      ok: response.ok,
      status: response.status,
      headers: response.headers,
      json: async function () { return { detail: fallbackMessage }; },
      text: async function () { return rawText; }
    };
  }
  if (response.status === 401 && path !== '/login') {
    localStorage.clear();
    location.replace('/login.html');
    throw new Error('Please sign in again.');
  }
  return response;
}
async function signOut() {
  try {
    await fetch('/logout', { method: 'POST', credentials: 'same-origin' });
  } finally {
    localStorage.clear();
    location.replace('/welcome.html');
  }
}
function escapeText(value) {
  const node = document.createElement('span');
  node.textContent = value;
  return node.innerHTML;
}
function studyMarkup(text) {
  const formulas = [];
  const plain = text.replace(/\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)|\$\$[\s\S]*?\$\$|\$[^$\n]+\$/g, m => {
    formulas.push(m);
    return 'BYTEX' + (formulas.length - 1) + 'END';
  });
  const box = document.createElement('div');
  box.innerHTML = DOMPurify.sanitize(marked.parse(plain).replace(/BYTEX(\d+)END/g,
    (_, i) => escapeText(formulas[i] || '')), { FORBID_TAGS: ['img', 'style', 'svg', 'math'], FORBID_ATTR: ['style'] });
  for (const a of box.querySelectorAll('a')) {
    a.removeAttribute('href');
  }
  renderMathInElement(box, {
    throwOnError: false, trust: false, delimiters: [
      { left: '$$', right: '$$', display: true }, { left: '\\[', right: '\\]', display: true },
      { left: '\\(', right: '\\)', display: false }, { left: '$', right: '$', display: false }
    ]
  });
  return box.innerHTML;
}
