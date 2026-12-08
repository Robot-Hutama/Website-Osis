# TODOS

## Website OSIS

### Fitur deepening yang di-defer (pasca-lomba)

**What:** Countdown agenda, ticker pengumuman index, keyboard prev/next lightbox, dan section numbers (01 —).

**Why:** Diturunkan dari build lomba (keputusan D4, /plan-eng-review 2026-12-01) karena rubrik juri 60 detik tidak mengeksplorasi fitur interaktif; waktu diarahkan ke konten asli dan identitas SMAS HUTAMA. Fitur ini tetap dianggap bagus untuk versi pasca-lomba.

**Context:** Desain aslinya di design doc `docs/designs/osis-lomba-static-site.md` (Recommended Approach step 4-5 versi sebelum D4). Saat menghidupkan lagi: countdown butuh tanggal mesin (atribut data pada kartu agenda — markup `agenda.html:61-62` sekarang tanggal terpisah dalam span), ticker butuh sumber konten + container `#ticker`, keyboard nav pakai delegated keydown tanpa menyentuh perilaku Escape di `js/main.js:108`. Semua masuk `js/osis-extra.js` / `css/osis-extra.css` sesuai aturan additive-only.

**Effort:** M
**Priority:** P3
**Depends on:** Build lomba selesai dan ter-deploy; hook-list exception disetujui user.

## Completed

- none yet
