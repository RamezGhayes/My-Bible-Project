// Chapter study views: a small quick index at the top of each long section (its own headings), so you can jump inside it.
(function () {
  var n = 0;
  Array.prototype.forEach.call(document.querySelectorAll('.c5v .c5body.dc'), function (body) {
    var hs = body.querySelectorAll('h2, h3, .dunit h3');
    var list = Array.prototype.filter.call(hs, function (h) { return h.textContent.trim().length > 1 && !h.closest('.c5toc'); });
    if (list.length < 3) return;
    var nav = document.createElement('nav'); nav.className = 'c5toc'; nav.setAttribute('aria-label', 'داخل هذا القسم');
    list.forEach(function (h) {
      if (!h.id) h.id = 'c5h' + (++n);
      var a = document.createElement('a'); a.href = '#' + h.id; a.textContent = h.textContent.trim().slice(0, 40);
      a.addEventListener('click', function (e) { e.preventDefault(); h.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
      nav.appendChild(a);
    });
    body.insertBefore(nav, body.firstChild);
  });
})();
