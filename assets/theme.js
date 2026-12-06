{
  const root = document.documentElement;
  const states = ['sky', 'peach', 'mint', 'dark'];
  const labels = { sky: 'Sky', peach: 'Peach', mint: 'Mint', dark: 'Dark' };
  let s = 'sky';
  let picked = false;
  try {
    const saved = localStorage.getItem('enosh-theme');
    if (states.includes(saved)) { s = saved; picked = true; }
  } catch (e) {}
  const apply = () => {
    if (!s) { delete root.dataset.mode; root.dataset.pal = 'sky'; return; }
    if (s === 'dark') { root.dataset.mode = 'dark'; root.dataset.pal = 'sky'; }
    else { root.dataset.mode = 'light'; root.dataset.pal = s; }
  };
  apply();
  const btn = document.getElementById('theme');
  if (btn) {
    const label = btn.querySelector('.tl');
    const show = () => {
      if (label) label.textContent = picked ? labels[s] : 'Theme';
      btn.setAttribute('aria-label', 'Change theme, now ' + labels[s]);
    };
    show();
    btn.addEventListener('click', () => {
      s = states[(states.indexOf(s) + 1) % states.length];
      picked = true;
      apply();
      show();
      try { localStorage.setItem('enosh-theme', s); } catch (e) {}
    });
  }
}
