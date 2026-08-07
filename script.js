// Status bar year
document.getElementById('statusbar-year').textContent = new Date().getFullYear();

// Status bar "Ln, Col" reacts to scroll position — a small nod to an
// editor's cursor position indicator, purely decorative.
const posEl = document.getElementById('statusbar-pos');
function updatePosition() {
  const scrolled = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? scrolled / docHeight : 0;
  const line = Math.max(1, Math.round(progress * 240));
  const col = Math.max(1, Math.round((scrolled % 80)));
  posEl.textContent = `Ln ${line}, Col ${col}`;
}
window.addEventListener('scroll', updatePosition, { passive: true });
updatePosition();
