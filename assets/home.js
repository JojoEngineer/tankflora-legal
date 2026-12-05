/* Quiet scroll reveals for the home page. Nothing is sent or stored. Content is only hidden by the class this
   script adds, so the page is complete if it never runs. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('shown');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -40px 0px' });

  var targets = document.querySelectorAll(
    'main section:not(.closing) > h2, main section > .note, .loop li, .feature, .data li, #pro .card, .closing');
  Array.prototype.forEach.call(targets, function (el) {
    // Whatever is already on screen stays put.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('reveal');
    observer.observe(el);
  });
})();
