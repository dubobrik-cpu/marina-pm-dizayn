// 13.12 Работы: фото открывается крупно по нажатию, закрывается нажатием, крестиком или Esc
document.addEventListener('click', e => {
  const img = e.target.closest('.ryad img');
  if (!img) return;
  const lb = document.createElement('div');
  lb.className = 'lb';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-label', 'Фото крупно');
  const cap = img.closest('figure').querySelector('figcaption');
  lb.innerHTML = '<button type="button" aria-label="Закрыть">×</button>';
  const big = new Image(); big.src = img.currentSrc || img.src; big.alt = img.alt;
  lb.appendChild(big);
  if (cap) { const p = document.createElement('p'); p.textContent = cap.textContent; lb.appendChild(p); }
  const close = () => { lb.remove(); document.removeEventListener('keydown', esc); };
  const esc = k => { if (k.key === 'Escape') close(); };
  lb.addEventListener('click', close);
  document.addEventListener('keydown', esc);
  document.body.appendChild(lb);
});
// одно видео за раз
document.addEventListener('play', e => {
  document.querySelectorAll('.ryad video').forEach(v => { if (v !== e.target) v.pause(); });
}, true);
