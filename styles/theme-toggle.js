/* Lightweight Light / Dark theme toggle (persisted in localStorage). */
(function () {
  var KEY = 'bytlearn-theme';
  var root = document.documentElement;

  function apply(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    var btn = document.getElementById('bytThemeToggle');
    if (btn) {
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      btn.textContent = theme === 'dark' ? '☀ Light' : '☾ Dark';
    }
  }

  var saved = 'light';
  try { saved = localStorage.getItem(KEY) || 'light'; } catch (e) {}
  apply(saved);

  function mount() {
    if (document.getElementById('bytThemeToggle')) return;
    var btn = document.createElement('button');
    btn.id = 'bytThemeToggle';
    btn.type = 'button';
    btn.className = 'theme-toggle-btn';
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
    });
    document.body.appendChild(btn);
    apply(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
