const root = document.documentElement;
const lang = () => (root.lang === 'id' ? 'id' : 'en');

document.getElementById('lang').addEventListener('click', () => {
  root.lang = lang() === 'id' ? 'en' : 'id';
  try { localStorage.setItem('lang', root.lang); } catch { /* storage can be blocked; the switch still works */ }
  document.dispatchEvent(new Event('langchange'));
});

for (const button of document.querySelectorAll('[data-copy]')) {
  const label = button.innerHTML;
  button.addEventListener('click', async () => {
    const code = button.previousElementSibling;
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = lang() === 'id' ? 'Tersalin' : 'Copied';
    } catch {
      getSelection().selectAllChildren(code);
      button.textContent = lang() === 'id' ? 'Tekan Ctrl+C' : 'Press Ctrl+C';
    }
    setTimeout(() => { button.innerHTML = label; }, 1600);
  });
}
// game.js listens for this to set its opening text in the right language.
addEventListener('load', () => document.dispatchEvent(new Event('langchange')));
