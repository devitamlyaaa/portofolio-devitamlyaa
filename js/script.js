const i18nData = {
    id: {
      nav_skills: "Keahlian",
      nav_experience: "Pengalaman",
      nav_projects: "Proyek",
      nav_contact: "Kontak",

      proj1_desc: "Website proyek internal yang menampilkan layanan, paket harga, dan portofolio secara profesional.",
      proj2_desc: "Website simulasi kredit mobil untuk membantu pengguna menghitung estimasi angsuran cicilan.",
      proj3_desc: "Proyek magang untuk mengunggah dan menandatangani dokumen PDF secara digital.",
      proj4_desc: "Perangkat IoT berbasis ESP32 untuk memantau suhu dan kelembaban pada lingkungan greenhouse.",
      proj5_desc: "Dashboard pemantauan greenhouse real-time dengan fitur kontrol otomatisasi.",
      proj6_desc: "Platform produktivitas mahasiswa dengan manajemen tugas dan sumber belajar terintegrasi.",
      proj7_desc: "Platform ulasan kecantikan dengan rekomendasi dan sistem rating produk.",
      proj8_desc: "Alat sandi teks yang mengenkripsi teks melalui transformasi keyboard (flip horizontal, flip vertikal, shift melingkar).",
      proj9_desc: "Aplikasi dashboard modern untuk membantu administrator memantau dan mengelola data secara efisien dengan ringkasan statistik dan navigasi intuitif.",
      contact_label: "Hubungi Saya",
      contact_cv_label: "Resume",
      contact_cv_val: "Unduh CV",
      footer_copy: "© 2026 Devita Melya — Hak Cipta Dilindungi",
      footer_back: "Kembali ke atas ↑",
    },
    en: {
      nav_skills: "Skills",
      nav_experience: "Experience",
      nav_projects: "Projects",
      nav_contact: "Contact",

      proj1_desc: "Internal project website showcasing services, pricing, and portfolio professionally.",
      proj2_desc: "Car loan simulation website helping users calculate installment estimations.",
      proj3_desc: "Internship project for uploading and digitally signing PDF documents.",
      proj4_desc: "ESP32-based IoT device for monitoring temperature and humidity in greenhouse environments.",
      proj5_desc: "Real-time greenhouse monitoring dashboard with automatic control features.",
      proj6_desc: "Student productivity platform with task management and learning resources.",
      proj7_desc: "Beauty review platform featuring recommendations and product ratings.",
      proj8_desc: "Text cipher tool that encodes text through a series of keyboard transformations (horizontal flip, vertical flip, and circular shift).",
      proj9_desc: "A modern dashboard application designed to help administrators monitor and manage data efficiently with statistical summaries and intuitive navigation.",
      contact_label: "Get In Touch",
      contact_cv_label: "Resume",
      contact_cv_val: "Download CV",
      footer_copy: "© 2026 Devita Melya — All rights reserved",
      footer_back: "Back to top ↑",
    }
  };
  function setLanguage(lang) {
    if (!i18nData[lang]) lang = 'en';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-alt-en]').forEach(img => {
      if (!(img instanceof HTMLImageElement)) return;
      img.alt = lang === 'id' ? img.dataset.altId : img.dataset.altEn;
    });

    document.querySelectorAll('[data-id]').forEach(el => {
      if (!(el instanceof HTMLElement)) return;
      el.dataset.en ??= el.textContent;
      el.textContent = el.dataset[lang];
    });
    document.querySelectorAll('.lang-btn').forEach(b => b.setAttribute('aria-pressed', String(b.id === 'lang-btn-' + lang)));

    const btnId = document.getElementById('lang-btn-id');
    const btnEn = document.getElementById('lang-btn-en');
    if (btnId) btnId.classList.toggle('active', lang === 'id');
    if (btnEn) btnEn.classList.toggle('active', lang === 'en');

    // Update text elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (i18nData[lang] && i18nData[lang][key]) {
        el.textContent = i18nData[lang][key];
      }
    });
    // Update HTML elements
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (i18nData[lang] && i18nData[lang][key]) {
        el.innerHTML = i18nData[lang][key];
      }
    });
    try {
      localStorage.setItem('portfolio_lang_v2', lang);
    } catch {}
  }

const menu = document.getElementById('menu');
function collapse(){
  menu.setAttribute('aria-expanded','false');
}
menu.onclick = () => menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', e => { if(e.target !== menu) collapse(); });
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true'){
    collapse();
    menu.focus();
  }
});
let language;
try { language = localStorage.getItem('portfolio_lang_v2'); } catch {}
setLanguage(language === 'id' ? 'id' : 'en');

const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click', () => {
  const category = button.getAttribute('data-filter');
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelectorAll('[data-tags]').forEach(card => {
    const matches = category === 'all' || card.getAttribute('data-tags').split(' ').includes(category);
    card.toggleAttribute('hidden', !matches);
  });
  for (const selector of ['.featured', '.project-list']) {
    const group = document.querySelector(selector);
    const empty = !group.querySelector('[data-tags]:not([hidden])');
    group.toggleAttribute('hidden', empty);
    if (selector === '.project-list') group.previousElementSibling.toggleAttribute('hidden', empty);
  }
}));


document.querySelectorAll('[data-slider]').forEach((slider) => {
  const imgs = [...slider.querySelectorAll('.work-slides img')];
  const dots = [...slider.querySelectorAll('.work-slide-dots span')];
  let idx = 0;
  const go = (n) => {
    idx = (n + imgs.length) % imgs.length;
    imgs.forEach((im, i) => im.classList.toggle('is-active', i === idx));
    dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
  };
  slider.querySelector('.prev')?.addEventListener('click', () => go(idx - 1));
  slider.querySelector('.next')?.addEventListener('click', () => go(idx + 1));
});