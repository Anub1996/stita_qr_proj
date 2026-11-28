(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // scroll reveal
  var revealEls = document.querySelectorAll('.reveal, .meter');
  if (reduce || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  // 3D tilt + glare on site cards (mouse only)
  if (!reduce && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.card').forEach(function (card) {
      card.addEventListener('pointermove', function (ev) {
        var r = card.getBoundingClientRect();
        var x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
        card.style.setProperty('--ry', ((x - 0.5) * 10).toFixed(2) + 'deg');
        card.style.setProperty('--rx', ((0.5 - y) * 8).toFixed(2) + 'deg');
        card.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
        card.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
      });
      card.addEventListener('pointerleave', function () {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  // lightbox for any link marked data-lightbox
  var dlg;
  function openLightbox(href, caption) {
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'lightbox';
      dlg.innerHTML = '<button class="close" type="button" aria-label="Close">×</button><figure><img alt=""><figcaption></figcaption></figure>';
      document.body.appendChild(dlg);
      dlg.querySelector('.close').addEventListener('click', function () { dlg.close(); });
      dlg.addEventListener('click', function (ev) { if (ev.target === dlg) dlg.close(); });
    }
    var img = dlg.querySelector('img');
    img.src = href;
    img.alt = caption || '';
    dlg.querySelector('figcaption').textContent = caption || '';
    if (typeof dlg.showModal === 'function') { dlg.showModal(); } else { window.location.href = href; }
  }
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[data-lightbox]');
    if (!a || ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
    ev.preventDefault();
    openLightbox(a.getAttribute('href'), a.getAttribute('data-caption'));
  });

  // poster zoom
  var box = document.getElementById('posterBox'), zbtn = document.getElementById('zoomBtn');
  if (box && zbtn) {
    zbtn.addEventListener('click', function () {
      var img = box.querySelector('img');
      var on = box.classList.toggle('zoomed');
      if (on && !img.dataset.full) { img.dataset.full = '1'; img.src = img.getAttribute('data-full'); }
      zbtn.textContent = on ? 'Fit to screen' : 'Zoom in';
      zbtn.setAttribute('aria-pressed', String(on));
    });
  }

  // copy buttons
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function () { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = btn.getAttribute('data-label') || 'Copy'; }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { window.prompt('Copy this:', text); });
      } else { window.prompt('Copy this:', text); }
    });
  });
})();
