$(function () {
  var $blocks = $('.promise-strip, .featured, .categories, .quote-section, .newsletter').addClass('reveal');

  if (!('IntersectionObserver' in window)) {
    $blocks.addClass('visible');
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        $(entry.target).addClass('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  $blocks.each(function () { observer.observe(this); });
});