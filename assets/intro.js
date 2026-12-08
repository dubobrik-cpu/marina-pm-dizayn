// Заставка: играет один раз, потом плавно гаснет. Пропуск по кнопке или тапу.
(function () {
  var box = document.getElementById('intro'); if (!box) return;
  var v = box.querySelector('video');
  var done = false;
  function hide() { if (done) return; done = true; box.classList.add('hide'); setTimeout(function () { box.remove(); }, 1000); }
  box.addEventListener('click', hide);
  v.addEventListener('ended', function () { setTimeout(hide, 500); });
  var p = v.play(); if (p && p.catch) p.catch(hide); // автозапуск запрещён - сразу показываем сайт
  setTimeout(hide, 11000);
})();
