// Serve the HTML and the API from the same origin. Never send credentials to a fixed server.
async function api(path, options) {
  const response = await fetch(path, options);
  if (response.status === 401 && path !== '/login') {
    localStorage.clear();
    location.replace('/login.html');
    throw new Error('Please sign in again.');
  }
  return response;
}
async function signOut() {
  await fetch('/logout', {method:'POST'});
  localStorage.clear();
  location.replace('/welcome.html');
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
    return 'BYTEX' + (formulas.length-1) + 'END';
  });
  const box = document.createElement('div');
  box.innerHTML = DOMPurify.sanitize(marked.parse(plain).replace(/BYTEX(\d+)END/g,
    (_, i) => escapeText(formulas[i] || '')), {FORBID_TAGS:['img','style','svg','math'],FORBID_ATTR:['style']});
  for (const a of box.querySelectorAll('a')) {
    if (!/^\/source\/\d+#page=\d+$/.test(a.getAttribute('href') || '')) a.removeAttribute('href');
    else {a.target='_blank'; a.rel='noopener';}
  }
  renderMathInElement(box, {throwOnError:false,trust:false,delimiters:[
    {left:'$$',right:'$$',display:true},{left:'\\[',right:'\\]',display:true},
    {left:'\\(',right:'\\)',display:false},{left:'$',right:'$',display:false}
  ]});
  return box.innerHTML;
}
