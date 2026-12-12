// 12.12 волна от пальца на кнопках «Записаться» (только в вариантах ?v=1-3)
document.addEventListener('pointerdown', function (e) {
  if (!document.documentElement.classList.contains('nv')) return;
  var a = e.target.closest('a.btn[href="#zapis"], header .book, .zone');
  if (!a) return;
  var b = a.classList.contains('zone') ? a.querySelector('span') : a;
  if (!b) return;
  var r = b.getBoundingClientRect(), d = Math.max(r.width, r.height);
  var w = document.createElement('i');
  w.className = 'zm-wave';
  w.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (e.clientX - r.left - d / 2) + 'px;top:' + (e.clientY - r.top - d / 2) + 'px';
  b.appendChild(w);
  setTimeout(function () { w.remove(); }, 650);
});
