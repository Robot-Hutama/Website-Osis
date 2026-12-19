(function () {
  'use strict';

  try {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var style = document.createElement('style');
      style.textContent = '.reveal { transition: none !important; opacity: 1 !important; transform: none !important; }';
      document.head.appendChild(style);
    }
  } catch (e) {

  }


  try {
    var picker = document.querySelector('.kategori-picker');
    var kategoriInput = document.getElementById('kategori');
    if (picker && kategoriInput) {
      var chips = picker.querySelectorAll('.kategori-chip');

      function pilihChip(chip) {
        for (var i = 0; i < chips.length; i++) {
          var aktif = chips[i] === chip;
          chips[i].classList.toggle('active', aktif);
          chips[i].setAttribute('aria-pressed', aktif ? 'true' : 'false');
        }
        kategoriInput.value = chip.getAttribute('data-value');
      }

      for (var c = 0; c < chips.length; c++) {
        chips[c].addEventListener('click', function (e) {
          pilihChip(e.currentTarget);
        });
      }

      var formAspirasi = document.getElementById('aspirasiForm');
      if (formAspirasi) {
        formAspirasi.addEventListener('reset', function () {
          setTimeout(function () {
            var val = kategoriInput.value;
            for (var j = 0; j < chips.length; j++) {
              var cocok = chips[j].getAttribute('data-value') === val;
              chips[j].classList.toggle('active', cocok);
              chips[j].setAttribute('aria-pressed', cocok ? 'true' : 'false');
            }
          }, 0);
        });
      }
    }
  } catch (e) {

  }
})();
