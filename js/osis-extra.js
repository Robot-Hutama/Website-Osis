/* ============================================================
   osis-extra.js — lapisan JS tambahan (T7)
   Hanya dua tanggung jawab, keduanya dengan null-guard:
   1. prefers-reduced-motion: matikan transisi reveal TANPA
      observer kedua (main.js tetap owner reveal-nya).
   2. Badge footer "Dibuat Tim IT OSIS 2026" disuntik ke
      .footer-bottom (T9) tanpa mengedit HTML halaman lama.
   Fitur lain (countdown, ticker, keyboard nav, section numbers)
   DI-DEFER ke TODOS.md per keputusan D4.
   ============================================================ */

(function () {
  'use strict';

  // 1. Guard reduced-motion: cukup matikan transisi .reveal,
  //    observer di main.js tetap jalan dan menambahkan .show,
  //    hanya animasinya yang tidak diputar.
  try {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var style = document.createElement('style');
      style.textContent = '.reveal { transition: none !important; opacity: 1 !important; transform: none !important; }';
      document.head.appendChild(style);
    }
  } catch (e) {
    /* matchMedia tidak tersedia: abaikan, halaman tetap jalan */
  }

  // 2. Badge footer — hanya jika kontainer ada (null-guard).
  try {
    var bottom = document.querySelector('.footer-bottom');
    if (bottom && !bottom.querySelector('.footer-badge')) {
      var badge = document.createElement('p');
      badge.className = 'footer-badge';
      badge.textContent = 'Dibuat Tim IT OSIS 2026';
      bottom.insertBefore(badge, bottom.firstChild);
    }
  } catch (e) {
    /* tanpa footer: tidak ada yang perlu dilakukan */
  }

  // 3. Chip kategori aspirasi — sinkron dengan input #kategori
  //    (main.js tetap membaca .value pada field tersebut untuk payload Telegram).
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

      // Setelah main.js memanggil aspirasiForm.reset(), samakan chip dengan
      // value default input tersembunyi (biasanya "Akademik").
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
    /* tanpa picker kategori: tidak ada yang perlu dilakukan */
  }
})();
