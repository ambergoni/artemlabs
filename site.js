// Small extras. The page reads fine without this file.
(function () {
  document.getElementById('year').textContent = new Date().getFullYear();

  // Show the photo and CV only once the files exist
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

  // Music: load a player only when someone presses play
  var player = document.getElementById('player');
  var embeds = {
    yt: '<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/iYwDueMD0aE?autoplay=1" title="Neon Ghosts by Shinju Beats" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>',
    sp: '<div class="sp"><iframe src="https://open.spotify.com/embed/track/0K2PkJQiwB8EPxyKgT8eAt?utm_source=generator" height="152" title="Password by Cyber Forge" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe></div>'
  };
  document.querySelectorAll('.play').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.play').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      player.innerHTML = embeds[b.dataset.embed];
      player.hidden = false;
    });
  });

  // Copy email
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(b.dataset.copy).then(function () {
        b.textContent = 'Copied';
        setTimeout(function () { b.textContent = 'Copy'; }, 1600);
      });
    });
  });

  // A gentle fade for sections below the fold
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove('pre'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.fade').forEach(function (el) {
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('pre'); io.observe(el); }
  });
})();
