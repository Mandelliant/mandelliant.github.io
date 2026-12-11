// Opens a gallery image larger when it is selected.
(function () {
  var box = document.querySelector('.lightbox');
  if (!box || !box.showModal) return;
  var big = box.querySelector('img');
  var cap = box.querySelector('p');

  document.querySelectorAll('.gallery button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var img = btn.querySelector('img');
      var fig = btn.closest('figure').querySelector('figcaption');
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      cap.textContent = fig ? fig.textContent : '';
      box.showModal();
    });
  });

  // Selecting the dark area around the image closes it.
  box.addEventListener('click', function (e) {
    if (e.target === box) box.close();
  });
})();
