// Small touches only. The page works fine without this file.

// On the real site, placeholders and empty slots are hidden. Open the file
// locally (or on localhost) to see every yellow placeholder again.
var LIVE = location.protocol === 'https:' && !/^(localhost|127\.)/.test(location.hostname);
if (LIVE) document.documentElement.classList.add('live');

// Year in the footer
document.getElementById('year').textContent = new Date().getFullYear();

// Missing photo or screenshot? Show a labelled slot instead of a broken image.
// Drop the file in with the name shown and it appears on its own.
document.querySelectorAll('img[data-label]').forEach(function (img) {
  function showSlot() {
    var box = img.parentElement;
    // Screenshots are optional: if there isn't one, hide the frame entirely.
    if (box.classList.contains('project-shot')) { box.classList.add('hide'); return; }
    // Live site: drop a polaroid whose photo isn't there yet.
    if (LIVE) {
      var fig = img.closest('figure');
      var strip = fig && fig.parentElement;
      if (fig) fig.remove();
      if (strip && strip.classList.contains('photo-strip') && !strip.querySelector('figure')) strip.remove();
      if (!document.querySelector('.hello figure')) document.querySelector('.hello').classList.add('no-photo');
      return;
    }
    img.remove();
    var slot = document.createElement('div');
    slot.className = 'slot';
    slot.innerHTML = '<span><b>' + 'Add a photo' + '</b>assets/' +
      (img.dataset.label.indexOf('/') === -1 ? 'photos/' : '') + img.dataset.label + '</span>';
    box.appendChild(slot);
  }
  if (img.complete && img.naturalWidth === 0) showSlot();
  else img.addEventListener('error', showSlot);
});

// Copy email
document.querySelectorAll('[data-copy]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var text = btn.dataset.copy;
    var done = function () {
      btn.textContent = 'Copied';
      setTimeout(function () { btn.textContent = 'Copy'; }, 1600);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {});
  });
});

// Gentle fade-in as sections scroll into view
if ('IntersectionObserver' in window) {
  var els = document.querySelectorAll('section > *');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach(function (el) {
    if (el.getBoundingClientRect().top > window.innerHeight) {
      el.classList.add('reveal');
      io.observe(el);
    }
  });
}

// Live site: hide CV downloads whose file hasn't been uploaded yet.
if (LIVE && window.fetch) {
  var cvLinks = Array.prototype.slice.call(document.querySelectorAll('.cv-file'));
  Promise.all(cvLinks.map(function (a) {
    return fetch(a.getAttribute('href'), { method: 'HEAD' })
      .then(function (r) { if (!r.ok) a.remove(); return r.ok; })
      .catch(function () { a.remove(); return false; });
  })).then(function (found) {
    if (found.indexOf(true) === -1) {
      var cv = document.getElementById('cv'); if (cv) cv.remove();
      var btn = document.querySelector('a.btn[href="#cv"]'); if (btn) btn.remove();
    }
  });
}
