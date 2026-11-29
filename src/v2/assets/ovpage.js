// Standalone overview pages (overview/*.html): keep the reader inside the overview. Links that would leave it become
// plain text, and a verse reference shows the verse in a small card at the bottom instead of opening the chapter.
(function () {
  // remember this step for the hub's progress (sola.ovj)
  try { var id = location.pathname.split('/').pop().replace(/\.html$/, ''), seen = JSON.parse(localStorage.getItem('sola.ovj') || '[]'); if (id && seen.indexOf(id) < 0) { seen.push(id); localStorage.setItem('sola.ovj', JSON.stringify(seen)); } } catch (e) {}
  var root = document.querySelector('.ov-w'); if (!root || !window.obPeek) return;
  if (window.obKeepIn) window.obKeepIn(root);
  var card = document.createElement('div'); card.className = 'ob-peek fx'; card.hidden = true; document.body.appendChild(card);
  window.obPeek(root, card, { chapter: false });
})();
