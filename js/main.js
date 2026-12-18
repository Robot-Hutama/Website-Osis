const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', function () {
    navMenu.classList.toggle('open');
    navToggle.classList.toggle('active');
  });

  navMenu.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      navMenu.classList.remove('open');
      navToggle.classList.remove('active');
    });
  });
}

function ubahNavbar() {
  if (!navbar) return;
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', ubahNavbar);
ubahNavbar();

const revealElements = document.querySelectorAll('.reveal');

if (revealElements.length > 0 && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(function (el) {
    observer.observe(el);
  });
} else {
  revealElements.forEach(function (el) {
    el.classList.add('show');
  });
}

const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    filterButtons.forEach(function (b) {
      b.classList.remove('active');
    });
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    galleryItems.forEach(function (item) {
      const kategori = item.getAttribute('data-category');
      if (filter === 'semua' || kategori === filter) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

function tutupLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

if (lightbox && lightboxImg) {
  galleryItems.forEach(function (item) {
    item.addEventListener('click', function () {
      const thumb = item.querySelector('.gallery-thumb');
      const thumbImg = thumb ? thumb.querySelector('img') : null;
      const judul = item.getAttribute('data-caption') || '';
      lightboxImg.className = 'lightbox-img ' + thumb.className.replace('gallery-thumb', '');
      if (thumbImg) {
        lightboxImg.innerHTML = '';
        const img = document.createElement('img');
        img.src = thumbImg.getAttribute('src');
        img.alt = thumbImg.getAttribute('alt') || judul;
        lightboxImg.appendChild(img);
      }
      lightboxCaption.textContent = judul;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', tutupLightbox);
  }

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) {
      tutupLightbox();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      tutupLightbox();
    }
  });
}

function tampilkanStatus(pesan, tipe) {
  const formStatus = document.getElementById('formStatus');
  if (!formStatus) return;
  formStatus.textContent = pesan;
  formStatus.className = 'form-status ' + tipe;
}

const aspirasiForm = document.getElementById('aspirasiForm');

if (aspirasiForm) {
  aspirasiForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const kategori = document.getElementById('kategori').value;
    const pesan = document.getElementById('pesan').value.trim();
    const btnKirim = aspirasiForm.querySelector('button[type="submit"]');

    if (!pesan) {
      tampilkanStatus('Isi dulu aspirasinya ya.', 'error');
      return;
    }

    if (TELEGRAM_BOT_TOKEN.indexOf('GANTI') !== -1 || TELEGRAM_CHAT_ID.indexOf('GANTI') !== -1) {
      tampilkanStatus('Konfigurasi Telegram belum diisi. Edit file js/config.js terlebih dahulu.', 'error');
      return;
    }

    btnKirim.disabled = true;
    btnKirim.textContent = 'Mengirim...';

    const teks = 'Aspirasi Anonim Baru\n\nKategori: ' + kategori + '\nPesan: ' + pesan;

    try {
      const res = await fetch('https://api.telegram.org/bot' + TELEGRAM_BOT_TOKEN + '/sendMessage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: teks
        })
      });

      const data = await res.json();

      if (data.ok) {
        tampilkanStatus('Aspirasimu sudah terkirim. Terima kasih!', 'success');
        aspirasiForm.reset();
      } else {
        tampilkanStatus('Gagal mengirim. Coba lagi ya.', 'error');
      }
    } catch (err) {
      tampilkanStatus('Gagal mengirim. Periksa koneksi internetmu.', 'error');
    }

    btnKirim.disabled = false;
    btnKirim.textContent = 'Kirim Aspirasi';
  });
}