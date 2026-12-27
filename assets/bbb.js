/* Balance by Becks: mobile menu and testimonial carousels */
(function () {
  'use strict';
  var btn = document.querySelector('.menu-btn');
  if (btn) btn.addEventListener('click', function () {
    var nav = btn.closest('.nav'); var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  Array.prototype.forEach.call(document.querySelectorAll('[data-carousel]'), function (c) {
    var track = c.querySelector('.track'), slides = track.children, n = slides.length, i = 0;
    var dots = c.querySelector('.q-dots');
    for (var d = 0; d < n; d++) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-label', 'Show testimonial ' + (d + 1));
      b.addEventListener('click', (function (k) { return function () { go(k); }; })(d));
      dots.appendChild(b);
    }
    function go(k) {
      i = (k + n) % n;
      track.style.transform = 'translateX(-' + (i * 100) + '%)';
      Array.prototype.forEach.call(dots.children, function (el, j) { el.setAttribute('aria-current', j === i ? 'true' : 'false'); });
      Array.prototype.forEach.call(slides, function (el, j) { el.setAttribute('aria-hidden', j === i ? 'false' : 'true'); });
    }
    if (n < 2) { c.querySelectorAll('.q-arrow').forEach(function (a) { a.hidden = true; }); }
    c.querySelector('.q-prev').addEventListener('click', function () { go(i - 1); });
    c.querySelector('.q-next').addEventListener('click', function () { go(i + 1); });
    var x0 = null;
    c.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    c.addEventListener('touchend', function (e) {
      if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
    });
    go(0);
  });
})();
