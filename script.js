'use strict';

document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. CASE STUDY DATA (Masalah -> Solusi -> Dampak)
     ======================================================================== */
  const PROJECT_DETAILS = {
    'attendance-system': {
      category: 'HR Operations & Analytics',
      title: 'Sistem Rekapitulasi Kehadiran & Produktivitas Staf (RSCM)',
      context: 'Clinical Pathology Laboratory, RSCM \u2022 Mar 2021 \u2013 Nov 2024',
      problem:
        'Volume data operasional dan catatan kehadiran staf harian yang besar sebelumnya memerlukan proses rekapitulasi manual yang memakan waktu serta rentan terhadap ketidaksesuaian antar lembar data saat penyusunan laporan bulanan.',
      solution:
        'Merancang template pelaporan terstandar berbasis Microsoft Excel dengan mengintegrasikan rumus logika dan pencarian (VLOOKUP, HLOOKUP, SUMIFS, COUNTIFS, IF/IFS) serta Pivot Table dinamis untuk mengotomatisasi agregasi kehadiran dan metrik produktivitas harian maupun bulanan.',
      impact:
        'Mempercepat proses rekapitulasi laporan secara signifikan, meningkatkan akurasi validasi data, serta menghasilkan ringkasan kehadiran dan produktivitas staf yang siap digunakan manajemen—selaras langsung dengan fungsi HR Operations, attendance tracking, dan dukungan data payroll.',
      tools: [
        'Microsoft Excel Advanced',
        'Pivot Table',
        'VLOOKUP & HLOOKUP',
        'SUMIFS & COUNTIFS',
        'IF / IFS Logic',
        'HR Attendance Reporting'
      ]
    },
    'shift-scheduling': {
      category: 'Shift Scheduling & Coordination',
      title: 'Manajemen Jadwal Dokter Jaga & Koordinasi Lintas Tim',
      context: 'RSCM & PT Dexa Arfindo Pratama \u2022 2021 \u2013 Sekarang',
      problem:
        'Penjadwalan dokter jaga (on-call) dan koordinasi operasional antara tim internal serta pihak eksternal menuntut ketepatan tinggi; kesalahan input jadwal atau miskomunikasi alur kerja berisiko menghambat layanan operasional rumah sakit.',
      solution:
        'Menerapkan alur verifikasi berlapis sebelum input jadwal on-call ke dalam sistem informasi rumah sakit, menyusun dokumentasi serah terima yang rapi, serta membangun komunikasi proaktif antar unit internal dan mitra eksternal.',
      impact:
        'Terjaganya akurasi jadwal shift tanpa tumpang tindih, kepatuhan penuh terhadap standar dokumentasi operasional, serta koordinasi lintas tim yang responsif—keterampilan inti untuk shift scheduling, workforce administration, dan people operations.',
      tools: [
        'Shift & On-Call Scheduling',
        'Hospital System Entry',
        'Data Validation',
        'Cross-Team Communication',
        'SOP & Documentation Compliance'
      ]
    },
    'mdj-mengajar': {
      category: 'Budgeting & L&D Program',
      title: 'Perencanaan Anggaran & Pengadaan Program "MDJ Mengajar" (Baznas DKI Jakarta)',
      context: 'Baznas DKI Jakarta (Masa Depan Jakarta) \u2022 Sep 2024 \u2013 Sep 2026',
      problem:
        'Pelaksanaan program edukasi sosial "MDJ Mengajar" memerlukan keseimbangan antara keterbatasan anggaran, ketepatan pengadaan perlengkapan ajar, kesiapan materi, serta transparansi pelaporan kepada tim internal.',
      solution:
        'Menyusun rencana anggaran kebutuhan program secara rinci, mengoordinasikan proses pengadaan barang/perlengkapan, menyiapkan materi pembelajaran bersama tim relawan, dan mendokumentasikan laporan pertanggungjawaban kegiatan.',
      impact:
        'Program "MDJ Mengajar" terlaksana sesuai jadwal dan pagu anggaran dengan dokumentasi laporan yang akuntabel—relevan dengan fungsi HR Budgeting, pengelolaan program Learning & Development (L&D), serta event & training administration.',
      tools: [
        'Budget Planning',
        'Procurement Management',
        'Learning Material Preparation',
        'Internal Coordination',
        'Program Reporting'
      ]
    },
    'skripsi-manajemen': {
      category: 'Skripsi S1 Manajemen \u2022 Riset Kuantitatif',
      title: 'Pengaruh Price Discount dan Display Product terhadap Impulse Buying pada Konsumen Indomaret Menteng Sukabumi',
      context: 'Skripsi S1 Manajemen \u2022 Universitas Bina Sarana Informatika (2026)',
      problem:
        'Temuan studi terdahulu mengenai pengaruh potongan harga (price discount) dan penataan produk (display product) terhadap pembelian spontan (impulse buying) di sektor ritel belum sepenuhnya seragam, sehingga diperlukan pengujian empiris yang objektif untuk memahami perilaku konsumen secara terukur.',
      solution:
        'Merancang penelitian kuantitatif berbasis survei kuesioner pada 96 responden menggunakan teknik purposive sampling, melakukan uji validitas, reliabilitas, dan asumsi klasik, lalu menganalisis data melalui regresi linear berganda menggunakan perangkat lunak SPSS.',
      impact:
        'Terbukti secara empiris bahwa Price Discount (koefisien 0,449; sig. < 0,001) dan Display Product (koefisien 0,607; sig. < 0,001) berpengaruh positif dan signifikan baik secara parsial maupun simultan (F = 56,938; R\u00b2 = 55%). Membuktikan ketajaman riset kuantitatif, pengolahan survei, dan analisis statistik SPSS yang relevan untuk Employee Engagement Survey maupun People Analytics.',
      tools: [
        'SPSS Statistics',
        'Regresi Linear Berganda',
        'Desain Kuesioner & Survei (n = 96)',
        'Uji Validitas & Reliabilitas',
        'Data-Driven Recommendation'
      ]
    }
  };

  /* ========================================================================
     2. STICKY NAVBAR, MOBILE MENU & SMOOTH SCROLLING
     ======================================================================== */
  const navbar = document.getElementById('navbar');
  const navMenu = document.getElementById('navMenu');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function setMenuOpen(isOpen) {
    if (!navMenu || !hamburgerBtn) return;
    navMenu.classList.toggle('open', isOpen);
    hamburgerBtn.classList.toggle('open', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    hamburgerBtn.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
      const nextState = !navMenu.classList.contains('open');
      setMenuOpen(nextState);
    });
  }

  // Close mobile menu when clicking outside
  document.addEventListener('click', (event) => {
    if (
      navMenu &&
      navMenu.classList.contains('open') &&
      !navMenu.contains(event.target) &&
      hamburgerBtn &&
      !hamburgerBtn.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  // Smooth scrolling for internal anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      setMenuOpen(false);

      const navOffset = navbar ? navbar.offsetHeight + 12 : 84;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navOffset;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: 'smooth'
      });
    });
  });

  // Sticky navbar elevation & active nav link on scroll
  const observedTargets = navLinks
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? { link, el: document.querySelector(id) } : null;
    })
    .filter((item) => item && item.el);

  function handleScroll() {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 12);
    }

    const scrollPosition = window.scrollY + (navbar ? navbar.offsetHeight + 90 : 150);
    let currentMatch = observedTargets[0] || null;

    for (const item of observedTargets) {
      const top = item.el.getBoundingClientRect().top + window.scrollY;
      if (scrollPosition >= top) {
        currentMatch = item;
      }
    }

    // Highlight Contact when near bottom of page
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      currentMatch = observedTargets[observedTargets.length - 1] || currentMatch;
    }

    navLinks.forEach((link) => link.classList.remove('active'));
    if (currentMatch) {
      currentMatch.link.classList.add('active');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ========================================================================
     3. INTERACTIVE FILTERS (PROJECTS & SKILLS)
     ======================================================================== */
  function setupFilter(buttonSelector, itemSelector, btnAttr, itemAttr) {
    const buttons = Array.from(document.querySelectorAll(buttonSelector));
    const items = Array.from(document.querySelectorAll(itemSelector));

    if (!buttons.length || !items.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filterValue = btn.getAttribute(btnAttr);

        buttons.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-selected', String(isActive));
        });

        items.forEach((item) => {
          const category = item.getAttribute(itemAttr);
          const shouldShow = filterValue === 'all' || category === filterValue;
          item.classList.toggle('is-hidden', !shouldShow);
          if (shouldShow) {
            item.classList.add('is-visible');
          }
        });
      });
    });
  }

  setupFilter('[data-project-filter]', '.project-card', 'data-project-filter', 'data-project-category');
  setupFilter('[data-skill-filter]', '.skill-group-card', 'data-skill-filter', 'data-skill-category');

  /* ========================================================================
     4. ACCESSIBLE MODALS (PROJECT CASE STUDIES & BNSP COMPETENCIES)
     ======================================================================== */
  const projectModal = document.getElementById('projectModal');
  const closeProjectModalBtn = document.getElementById('closeProjectModal');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalContext = document.getElementById('modalContext');
  const modalProblem = document.getElementById('modalProblem');
  const modalSolution = document.getElementById('modalSolution');
  const modalImpact = document.getElementById('modalImpact');
  const modalTools = document.getElementById('modalTools');

  const bnspModal = document.getElementById('bnspModal');
  const openBnspModalBtn = document.getElementById('openBnspModalBtn');
  const closeBnspModalBtn = document.getElementById('closeBnspModal');

  let lastFocusedTrigger = null;

  function openModal(modalEl, closeBtnEl, triggerEl) {
    if (!modalEl) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    modalEl.hidden = false;
    // Trigger CSS transition on next animation frame
    requestAnimationFrame(() => {
      modalEl.classList.add('is-open');
    });
    document.body.classList.add('modal-open');
    if (closeBtnEl) {
      closeBtnEl.focus();
    }
  }

  function closeModal(modalEl) {
    if (!modalEl || modalEl.hidden) return;
    modalEl.classList.remove('is-open');
    document.body.classList.remove('modal-open');

    setTimeout(() => {
      if (!modalEl.classList.contains('is-open')) {
        modalEl.hidden = true;
      }
    }, 220);

    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  function openProjectDetail(projectId, triggerEl) {
    const data = PROJECT_DETAILS[projectId];
    if (!data || !projectModal) return;

    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalContext.textContent = data.context;
    modalProblem.textContent = data.problem;
    modalSolution.textContent = data.solution;
    modalImpact.textContent = data.impact;

    modalTools.innerHTML = '';
    data.tools.forEach((tool) => {
      const span = document.createElement('span');
      span.className = 'badge';
      span.textContent = tool;
      modalTools.appendChild(span);
    });

    openModal(projectModal, closeProjectModalBtn, triggerEl);
  }

  document.querySelectorAll('.project-card').forEach((card) => {
    const projectId = card.getAttribute('data-project-id');

    card.addEventListener('click', () => openProjectDetail(projectId, card));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openProjectDetail(projectId, card);
      }
    });
  });

  if (closeProjectModalBtn) {
    closeProjectModalBtn.addEventListener('click', () => closeModal(projectModal));
  }
  if (projectModal) {
    projectModal.addEventListener('click', (event) => {
      if (event.target === projectModal) closeModal(projectModal);
    });
  }

  if (openBnspModalBtn) {
    openBnspModalBtn.addEventListener('click', () => openModal(bnspModal, closeBnspModalBtn, openBnspModalBtn));
  }
  if (closeBnspModalBtn) {
    closeBnspModalBtn.addEventListener('click', () => closeModal(bnspModal));
  }
  if (bnspModal) {
    bnspModal.addEventListener('click', (event) => {
      if (event.target === bnspModal) closeModal(bnspModal);
    });
  }

  // Close active modal or mobile menu on Escape
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (projectModal && !projectModal.hidden) {
      closeModal(projectModal);
    } else if (bnspModal && !bnspModal.hidden) {
      closeModal(bnspModal);
    } else if (navMenu && navMenu.classList.contains('open')) {
      setMenuOpen(false);
    }
  });

  /* ========================================================================
     5. COPY EMAIL TO CLIPBOARD + TOAST NOTIFICATION
     ======================================================================== */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const toastEl = document.getElementById('toast');
  const toastMessageEl = document.getElementById('toastMessage');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl || !toastMessageEl) return;
    toastMessageEl.textContent = message;
    toastEl.classList.add('show');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 3000);
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }

    const tempInput = document.createElement('textarea');
    tempInput.value = text;
    tempInput.setAttribute('readonly', '');
    tempInput.style.position = 'fixed';
    tempInput.style.left = '-9999px';
    document.body.appendChild(tempInput);
    tempInput.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(tempInput);
    return copied;
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.getAttribute('data-email') || 'laviaaprak@gmail.com';
      try {
        await copyToClipboard(email);
        showToast('Email disalin!');
      } catch (_err) {
        showToast('Email: ' + email);
      }
    });
  }

  /* ========================================================================
     6. SCROLL REVEAL ANIMATION
     ======================================================================== */
  const revealElements = Array.from(document.querySelectorAll('.reveal'));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px'
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ========================================================================
     7. DYNAMIC FOOTER YEAR
     ======================================================================== */
  const currentYearEl = document.getElementById('currentYear');
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }
});
