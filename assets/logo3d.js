// 3D-логотип Marina Zueva: настоящая модель (logo3d.glb) поверх плоской картинки img[data-3d].
// Как у Нади: поворот в одну сторону, на ребре логотип подменяется лицевой стороной,
// поэтому надпись никогда не читается зеркально. Лицом к зрителю медленнее, через ребро быстрее.
// Слабое устройство, экономия трафика или «меньше движения» = остаётся плоская картинка.
(function () {
  var me = document.currentScript, GLB = new URL('logo3d.glb', me ? me.src : location.href).href;
  var LOGO_W = 2.0, LOGO_H = 0.52, FOV = 10; // размер модели в метрах, угол обзора
  function radius(box) {
    var r = box.getBoundingClientRect(), a = (r.width || 4) / (r.height || 1);
    var t = 2 * Math.tan(FOV / 2 * Math.PI / 180);
    return Math.max(LOGO_W * 1.06 / (t * a), LOGO_H * 1.25 / t);
  }
  function load3d() {
    var imgs = document.querySelectorAll('img[data-3d]');
    if (!imgs.length) return;
    var c = navigator.connection || {}, mem = navigator.deviceMemory || 4, cores = navigator.hardwareConcurrency || 4;
    if (c.saveData || mem < 3 || cores < 4 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var s = document.createElement('script');
    s.type = 'module'; s.src = 'https://cdn.jsdelivr.net/npm/@google/model-viewer@3.5.0/dist/model-viewer.min.js';
    s.onload = function () {
      var items = [];
      imgs.forEach(function (img, i) {
        var box = document.createElement('span'); box.className = 'logo3d';
        img.parentNode.insertBefore(box, img); box.appendChild(img);
        var mv = document.createElement('model-viewer');
        var A = { src: GLB, 'camera-orbit': '0deg 90deg ' + radius(box).toFixed(2) + 'm', 'camera-target': '0m 0m 0m',
          'field-of-view': FOV + 'deg', 'min-field-of-view': '5deg', 'min-camera-orbit': 'auto auto 0.5m', 'max-camera-orbit': 'auto auto 60m',
          'tone-mapping': 'neutral', exposure: '1.25', 'shadow-intensity': '0', 'interaction-prompt': 'none',
          loading: 'eager', reveal: 'auto', 'aria-hidden': 'true', orientation: '0deg 0deg 0deg' };
        for (var k in A) mv.setAttribute(k, A[k]);
        mv.tabIndex = -1;
        var pb = document.createElement('div'); pb.setAttribute('slot', 'progress-bar'); mv.appendChild(pb);
        var it = { mv: mv, box: box, p: 0.5 + i * 0.29, fast: false, on: true };
        mv.addEventListener('load', function () { box.classList.add('is-3d'); });
        box.addEventListener('pointerenter', function () { it.fast = true; });
        box.addEventListener('pointerleave', function () { it.fast = false; });
        if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { it.on = e[0].isIntersecting; }).observe(box);
        addEventListener('resize', function () { mv.setAttribute('camera-orbit', '0deg 90deg ' + radius(box).toFixed(2) + 'm'); });
        box.appendChild(mv); items.push(it);
      });
      var T = 9, last = 0;
      function tick(t) {
        var dt = last ? Math.min((t - last) / 1000, 0.1) : 0; last = t;
        items.forEach(function (it) {
          if (!it.on) return;
          it.p = (it.p + dt / T * (it.fast ? 2.5 : 1)) % 1;
          var u = 2 * it.p - 1, th = 90 * (0.45 * u + 0.55 * u * u * u);
          it.mv.setAttribute('orientation', '0deg 0deg ' + th.toFixed(2) + 'deg');
        });
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    };
    document.head.appendChild(s);
  }
  if (document.readyState === 'complete') setTimeout(load3d, 300);
  else addEventListener('load', function () { setTimeout(load3d, 300); });
})();
