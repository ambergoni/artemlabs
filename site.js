// Small interactive touches. The page still reads fine without this file.
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;

  document.getElementById('year').textContent = new Date().getFullYear();

  // Rotating "I ___" line
  var rot = document.querySelector('.rot');
  if (rot && !reduce) {
    var words = rot.dataset.words.split('|'), i = 0;
    setInterval(function () {
      rot.classList.add('out');
      setTimeout(function () {
        i = (i + 1) % words.length;
        rot.textContent = words[i];
        rot.classList.remove('out'); rot.classList.add('in');
        requestAnimationFrame(function () { requestAnimationFrame(function () { rot.classList.remove('in'); }); });
      }, 350);
    }, 2400);
  }

  // Show photo and CV only once the files actually exist
  var me = document.querySelector('.me');
  if (me) {
    var img = me.querySelector('img');
    var show = function () { if (img.naturalWidth) me.hidden = false; };
    if (img.complete) show(); else img.addEventListener('load', show);
  }
  var cv = document.querySelector('.cv-btn');
  if (cv && location.protocol.indexOf('http') === 0 && window.fetch) {
    fetch(cv.getAttribute('href'), { method: 'HEAD' }).then(function (r) { if (r.ok) cv.hidden = false; }).catch(function () {});
  }

  // Tabs
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  var panels = document.querySelector('.panels');
  function select(t, focus) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute('aria-selected', on);
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
    panels.style.setProperty('--panel-c', getComputedStyle(t).getPropertyValue('--tab'));
    if (focus) t.focus();
  }
  tabs.forEach(function (t, idx) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); select(tabs[(idx + d + tabs.length) % tabs.length], true); }
    });
  });
  if (tabs[0]) select(tabs[0]);

  // Records: load the player only when someone presses play
  var player = document.getElementById('player');
  var embeds = {
    yt: '<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/iYwDueMD0aE?autoplay=1" title="Neon Ghosts by Shinju Beats" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>',
    sp: '<div class="sp"><iframe src="https://open.spotify.com/embed/track/0K2PkJQiwB8EPxyKgT8eAt?utm_source=generator" height="152" title="Password by Cyber Forge" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe></div>'
  };
  document.querySelectorAll('.record').forEach(function (r) {
    r.addEventListener('click', function () {
      document.querySelectorAll('.record').forEach(function (x) { x.classList.toggle('playing', x === r); });
      player.innerHTML = embeds[r.dataset.embed];
      player.hidden = false;
    });
  });

  // Copy email
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(b.dataset.copy).then(function () {
        b.textContent = 'Copied ✓'; b.classList.add('done');
        setTimeout(function () { b.textContent = 'Copy'; b.classList.remove('done'); }, 1600);
      });
    });
  });

  if (reduce) return;

  // Magnetic buttons and tilting tiles (mouse only)
  if (fine) {
    document.querySelectorAll('.magnet').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * 0.18 + 'px,' + (e.clientY - r.top - r.height / 2) * 0.25 + 'px)';
      });
      el.addEventListener('mouseleave', function () { el.style.transform = ''; });
    });
    document.querySelectorAll('.tile').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%');
        el.style.setProperty('--ry', (x - .5) * 8 + 'deg'); el.style.setProperty('--rx', (.5 - y) * 8 + 'deg');
      });
      el.addEventListener('mouseleave', function () { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
    });
  }

  // Fade sections in as they scroll into view
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('.sides, .tile, .records, .hi').forEach(function (el, n) {
      if (el.getBoundingClientRect().top > innerHeight) {
        el.classList.add('reveal');
        if (el.classList.contains('tile')) el.style.transitionDelay = (n % 2) * 90 + 'ms';
        io.observe(el);
      }
    });
  }
})();
