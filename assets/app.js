(function () {
  const CONFIG_KEY = "pmb-mahadaly-config";
  const THEME_KEY = "pmb-mahadaly-theme";
  const ADMIN_KEY = "pmb-mahadaly-admin";
  const script = document.currentScript;
  const root = script && script.dataset.root ? script.dataset.root : "";

  const defaults = {
    identity: {
      title: "MA'HAD ALY NURUL JADID",
      subtitle: "Penerimaan Mahasantri Baru",
      logo: `${root}assets/logo-ma.png`,
      logoSize: 36,
      logoCircle: true
    },
    theme: {
      primary: "#00264e",
      secondary: "#facc15",
      accent: "#0b7a60",
      pagePadding: 32,
      containerMax: 1536
    },
    menu: [
      { key: "dashboard", label: "Beranda", href: `${root}index.html`, show: true },
      { key: "marhalah", label: "Fakultas", href: `${root}fakultas/1/index.html`, show: true },
      { key: "info", label: "Info Pendaftaran", href: `${root}jalur_pendaftaran/index.html`, show: true },
      { key: "login", label: "Masuk", href: `${root}login-pmb/index.html`, show: true },
      { key: "register", label: "Daftar Baru", href: `${root}pendaftaran-pmb/index.html`, show: true },
      { key: "settings", label: "Pengaturan", href: `${root}pengaturan/index.html`, show: true, adminOnly: true }
    ],
    dashboard: {
      badge: "Penerimaan Mahasantri Baru",
      title: "Selamat Datang di Ma'had Aly Nurul Jadid",
      lead: "Pusat kaderisasi ahli fiqh muamalat dan munakahat berbasis pesantren. Silakan unduh brosur atau cek marhalah dan jalur pendaftaran yang tersedia di bawah ini.",
      wave: "PMB 2026 (Gelombang 2)",
      deadline: "2026-08-31T23:59:59+07:00",
      actions: [
        { icon: "fa-file-pdf", eyebrow: "Unduh Informasi", label: "Unduh Brosur", href: "brosur/index.html", color: "red", show: true },
        { icon: "fa-graduation-cap", eyebrow: "Unduh Informasi", label: "Profil Lulusan", href: "fakultas/1/index.html#lulusan", color: "green", show: true },
        { icon: "fa-user-plus", eyebrow: "", label: "Daftar Sekarang", href: "pendaftaran-pmb/index.html", color: "blue", show: true }
      ],
      countdownEyebrow: "Gelombang Saat Ini",
      countdownLabel: "Sisa Waktu Pendaftaran",
      schedule: [
        { icon: "fa-calendar-days", title: "Pendaftaran", text: "01 Juni 2026 s.d 31 Agustus 2026", show: true },
        { icon: "fa-pen-nib", title: "Seleksi Baca Kitab & Wawancara", text: "01 Juni 2026 s.d 31 Agustus 2026", show: true },
        { icon: "fa-id-card", title: "Daftar Ulang", text: "01 Juni 2026 s.d 31 Agustus 2026", show: true }
      ],
      search: {
        title: "Cari Program Studi",
        lead: "Temukan marhalah dan jalur pendaftaran yang sesuai dengan minat Anda.",
        placeholder: "Ketik nama prodi...",
        resultNote: "Menampilkan 1 sampai {count} dari {count} Program Studi"
      },
      costBanner: {
        title: "Ingin Tahu Rincian Biaya?",
        text: "Kami menerapkan sistem pembiayaan yang transparan dan terjangkau. Cek simulasi biaya pendidikan di sini.",
        button: "Cek Biaya Pendidikan",
        href: "biaya_pendidikan/index.html",
        show: true
      },
      infoPanels: [
        { id: "alur", icon: "fa-list-check", title: "Alur Pendaftaran", text: "Buat akun, lengkapi biodata, unggah berkas, ikuti seleksi baca kitab dan wawancara, lalu lakukan daftar ulang.", show: true },
        { id: "biaya", icon: "fa-calculator", title: "Biaya Pendidikan", text: "Biaya ditampilkan per semester dengan informasi uang pangkal satu kali selama masa studi.", show: true },
        { id: "brosur", icon: "fa-file-pdf", title: "Unduh Brosur", text: "Brosur PMB berisi jadwal, syarat berkas, jalur masuk, dan ringkasan program pendidikan Ma'had Aly.", show: true },
        { id: "lulusan", icon: "fa-user-graduate", title: "Profil Lulusan", text: "Lulusan diarahkan menjadi kader ahli fiqh muamalat dan munakahat yang menguasai tradisi kitab turats.", show: true },
        { id: "takhassus", icon: "fa-scale-balanced", title: "Takhassus Fiqh", text: "Konsentrasi kajian dirancang untuk memperdalam fiqh, ushul fiqh, qawaid, dan praktik bahsul masail.", show: true },
        { id: "kontak", icon: "fa-headset", title: "Kontak Panitia", text: "Panitia PMB siap membantu pertanyaan seputar jalur masuk, dokumen, jadwal seleksi, dan daftar ulang.", show: true }
      ]
    },
    pages: {
      "jalur_pendaftaran": {
        badge: "Info Pendaftaran",
        title: "Jalur Pendaftaran",
        lead: "Pilih jalur masuk sesuai kesiapan calon mahasantri."
      },
      "alur_pendaftaran": {
        badge: "Info Pendaftaran",
        title: "Alur Pendaftaran",
        lead: "Tahapan daftar dibuat ringkas agar calon mahasantri mudah mengikuti proses PMB."
      },
      "biaya_pendidikan": {
        badge: "Transparansi Biaya",
        title: "Biaya Pendidikan",
        lead: "Informasi biaya dibuat terpisah dengan tabel rincian per marhalah."
      },
      "brosur": {
        badge: "Unduh Informasi",
        title: "Brosur PMB",
        lead: "Halaman brosur berisi ringkasan informasi penting PMB Ma'had Aly."
      },
      "login-pmb": {
        badge: "Portal PMB",
        title: "Masuk Calon Mahasantri",
        lead: "Halaman login calon mahasantri dan akses admin."
      },
      "pendaftaran-pmb": {
        badge: "Formulir PMB",
        title: "Daftar Baru",
        lead: "Isi formulir pendaftaran awal untuk calon mahasantri baru."
      }
    },
    contact: {
      whatsapp: "62811361364",
      phone: "+62 811 3613 64",
      email: "pmb@mahadaly-nuruljadid.ac.id",
      address: "7FPW+PC7, Dusun Karang Anom, Karanganyar, Kec. Paiton, Probolinggo, Jawa Timur 67291"
    },
    footer: {
      title: "MA'HAD ALY",
      subtitle: "Nurul Jadid",
      text: "Kami berkomitmen mencetak kader ulama yang faqih, berakhlakul karimah, dan siap mengabdi melalui tradisi ilmiah pesantren.",
      contactTitle: "Kontak Kami",
      navTitle: "Navigasi",
      quickTitle: "Quick Access",
      links: [
        { label: "Beranda Utama", href: "index.html", show: true },
        { label: "Jalur Masuk", href: "jalur_pendaftaran/index.html", show: true },
        { label: "Informasi Biaya", href: "biaya_pendidikan/index.html", show: true },
        { label: "Alur Pendaftaran", href: "alur_pendaftaran/index.html", show: true }
      ],
      quick: [
        { label: "Calon Mahasantri", href: "pendaftaran-pmb/index.html", show: true },
        { label: "Akses Kolektif", href: "pendaftaran-pmb/index.html#kolektif", show: true },
        { label: "Portal Panitia", href: "login-pmb/index.html#panitia", show: true }
      ],
      social: [
        { icon: "fa-facebook-f", label: "Facebook", href: "https://mahadaly-nuruljadid.ac.id/", show: true },
        { icon: "fa-instagram", label: "Instagram", href: "https://mahadaly-nuruljadid.ac.id/", show: true },
        { icon: "fa-youtube", label: "YouTube", href: "https://mahadaly-nuruljadid.ac.id/", show: true },
        { icon: "fa-tiktok", label: "TikTok", href: "https://mahadaly-nuruljadid.ac.id/", show: true }
      ]
    },
    programs: [
      { name: "Fiqh Muamalat", cost: "Rp 3.250.000", jalur: "Reguler", marhalah: "Ma'had Aly", prodi: "Fiqh Muamalat", status: "BUKA" },
      { name: "Fiqh Munakahat", cost: "Rp 3.250.000", jalur: "Reguler", marhalah: "Ma'had Aly", prodi: "Fiqh Munakahat", status: "BUKA" },
      { name: "Ushul Fiqh dan Qawaid Fiqhiyah", cost: "Rp 3.100.000", jalur: "Beasiswa", marhalah: "I`dadiyah", prodi: "Ushul Fiqh", status: "BUKA" },
      { name: "Qiraatul Kutub", cost: "Rp 3.100.000", jalur: "Kader Pesantren", marhalah: "I`dadiyah", prodi: "Ushul Fiqh", status: "BUKA" },
      { name: "Bahsul Masail", cost: "Rp 3.000.000", jalur: "Reguler", marhalah: "Tamhidiyah", prodi: "Fiqh Muamalat", status: "BUKA" },
      { name: "Kajian Fathul Muin", cost: "Rp 3.000.000", jalur: "Reguler", marhalah: "Tamhidiyah", prodi: "Fiqh Munakahat", status: "BUKA" }
    ],
    routes: [
      { icon: "fa-user-graduate", status: "Dibuka", title: "Reguler", text: "Jalur umum bagi calon mahasantri yang mengikuti seleksi baca kitab, wawancara, dan verifikasi berkas dasar.", meta1Label: "Seleksi", meta1Text: "Baca kitab & wawancara", meta2Label: "Periode", meta2Text: "01 Juni - 31 Agustus 2026", docs: "Identitas, Ijazah, Pas Foto", button: "Daftar Jalur Ini", href: "pendaftaran-pmb/index.html", show: true },
      { icon: "fa-people-roof", status: "Dibuka", title: "Kader Pesantren", text: "Jalur kaderisasi untuk santri yang direkomendasikan pesantren asal dan diproyeksikan menjadi penggerak keilmuan fiqh.", meta1Label: "Seleksi", meta1Text: "Rekomendasi & baca kitab", meta2Label: "Prioritas", meta2Text: "Utusan lembaga pesantren", docs: "Surat Rekomendasi, Portofolio Ngaji", button: "Daftar Jalur Ini", href: "pendaftaran-pmb/index.html", show: true },
      { icon: "fa-book-quran", status: "Dibuka", title: "Beasiswa Tahfidz", text: "Jalur apresiasi bagi calon mahasantri yang memiliki hafalan Al-Qur'an dan siap mengikuti verifikasi hafalan.", meta1Label: "Seleksi", meta1Text: "Tasmi' & wawancara", meta2Label: "Dokumen", meta2Text: "Sertifikat / surat keterangan", docs: "Bukti Hafalan, Tes Tasmi'", button: "Daftar Jalur Ini", href: "pendaftaran-pmb/index.html", show: true },
      { icon: "fa-book-open-reader", status: "Dibuka", title: "Beasiswa Baca Kitab", text: "Jalur bagi calon mahasantri dengan kemampuan baca kitab yang kuat dan siap mengikuti ujian membaca serta memahami ibarat.", meta1Label: "Seleksi", meta1Text: "Baca kitab intensif", meta2Label: "Materi", meta2Text: "Fiqh, nahwu, sharraf", docs: "Teks Kitab, Wawancara Ilmiah", button: "Daftar Jalur Ini", href: "pendaftaran-pmb/index.html", show: true },
      { icon: "fa-medal", status: "Dibuka", title: "Prestasi Akademik", text: "Jalur apresiasi bagi calon mahasantri yang memiliki prestasi akademik, lomba keagamaan, atau capaian keilmuan pesantren.", meta1Label: "Seleksi", meta1Text: "Berkas prestasi & wawancara", meta2Label: "Penilaian", meta2Text: "Relevansi capaian", docs: "Sertifikat, Rekomendasi", button: "Daftar Jalur Ini", href: "pendaftaran-pmb/index.html", show: true },
      { icon: "fa-hands-holding-circle", status: "Dibuka", title: "Khidmah & Organisasi", text: "Jalur bagi calon mahasantri yang aktif mengabdi, berorganisasi, atau memiliki pengalaman kepanitiaan dan kepemimpinan santri.", meta1Label: "Seleksi", meta1Text: "Portofolio & wawancara", meta2Label: "Fokus", meta2Text: "Kepemimpinan santri", docs: "Portofolio, Riwayat Khidmah", button: "Daftar Jalur Ini", href: "pendaftaran-pmb/index.html", show: true }
    ],
    routeIntro: {
      title: "Jalur PMB Ma'had Aly",
      text: "Setiap jalur memiliki proses seleksi dan kelengkapan dokumen yang berbeda. Calon mahasantri dapat memilih satu jalur utama saat mengisi formulir pendaftaran.",
      button: "Daftar Sekarang",
      stepsTitle: "Tahapan Setelah Memilih Jalur",
      stepsText: "Alurnya dibuat ringkas agar calon mahasantri mudah menyiapkan berkas dan mengikuti seleksi sampai daftar ulang."
    },
    routeSteps: [
      { number: "1", title: "Buat Akun", text: "Masuk ke formulir pendaftaran dan isi identitas calon mahasantri.", show: true },
      { number: "2", title: "Pilih Jalur", text: "Tentukan jalur masuk sesuai prestasi, rekomendasi, atau kesiapan seleksi.", show: true },
      { number: "3", title: "Unggah Berkas", text: "Lengkapi dokumen wajib dan dokumen pendukung sesuai jalur.", show: true },
      { number: "4", title: "Ikuti Seleksi", text: "Ikuti baca kitab, wawancara, tasmi', atau verifikasi sesuai jalur.", show: true }
    ],
    textOverrides: [],
    customTexts: []
  };

  const isObject = value => value && typeof value === "object" && !Array.isArray(value);
  const clone = value => JSON.parse(JSON.stringify(value));
  const merge = (base, next) => {
    const out = clone(base);
    Object.keys(next || {}).forEach(key => {
      out[key] = isObject(out[key]) && isObject(next[key]) ? merge(out[key], next[key]) : next[key];
    });
    return out;
  };
  const read = () => {
    let config;
    try { config = merge(defaults, JSON.parse(localStorage.getItem(CONFIG_KEY) || "{}")); }
    catch (_) { config = clone(defaults); }
    if (Array.isArray(config.menu)) {
      const dashboard = config.menu.find(item => item.key === "dashboard");
      const marhalah = config.menu.find(item => item.key === "marhalah");
      const settings = config.menu.find(item => item.key === "settings");
      const login = config.menu.find(item => item.key === "login");
      const register = config.menu.find(item => item.key === "register");
      if (dashboard && dashboard.label === "Dashboard") dashboard.label = "Beranda";
      if (marhalah && marhalah.label === "Marhalah") marhalah.label = "Fakultas";
      if (login) {
        login.label = "Masuk";
        login.href = `${root}login-pmb/index.html`;
        login.show = true;
      }
      if (register) {
        register.label = "Daftar Baru";
        register.href = `${root}pendaftaran-pmb/index.html`;
        register.show = true;
      }
      if (settings) {
        settings.label = "Pengaturan";
        settings.href = `${root}pengaturan/index.html`;
        settings.show = true;
        settings.adminOnly = true;
      }
    }
    if (!config.theme) config.theme = clone(defaults.theme);
    if (!config.identity) config.identity = clone(defaults.identity);
    if (
      !config.identity.logo ||
      config.identity.logo.includes("/Downloads/") ||
      config.identity.logo.includes("logo ma.png")
    ) {
      config.identity.logo = `${root}assets/logo-ma.png`;
    }
    if (config.identity && (!config.identity.logoSize || config.identity.logoSize > 36)) config.identity.logoSize = 36;
    if (!config.theme.containerMax || config.theme.containerMax < 1536) config.theme.containerMax = 1536;
    if (!config.theme.pagePadding || config.theme.pagePadding < 16) config.theme.pagePadding = 32;
    return config;
  };
  const save = config => localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
  function migrateStoredConfig() {
    const config = read();
    const settings = config.menu && config.menu.find(item => item.key === "settings");
    const dashboard = config.menu && config.menu.find(item => item.key === "dashboard");
    const marhalah = config.menu && config.menu.find(item => item.key === "marhalah");
    const login = config.menu && config.menu.find(item => item.key === "login");
    const register = config.menu && config.menu.find(item => item.key === "register");
    if (settings) settings.label = "Pengaturan";
    if (settings) settings.href = `${root}pengaturan/index.html`;
    if (settings) settings.show = true;
    if (settings) settings.adminOnly = true;
    if (login) login.label = "Masuk";
    if (login) login.href = `${root}login-pmb/index.html`;
    if (login) login.show = true;
    if (register) register.label = "Daftar Baru";
    if (register) register.href = `${root}pendaftaran-pmb/index.html`;
    if (register) register.show = true;
    if (dashboard) dashboard.label = "Beranda";
    if (marhalah) marhalah.label = "Fakultas";
    save(config);
  }
  const getPath = path => path.split(".").reduce((acc, key) => acc && acc[key], read());
  const setPath = (obj, path, value) => {
    const parts = path.split(".");
    let node = obj;
    parts.slice(0, -1).forEach(part => {
      node[part] = isObject(node[part]) ? node[part] : {};
      node = node[part];
    });
    node[parts[parts.length - 1]] = value;
  };
  const safeSet = (storage, key, value) => {
    try { storage.setItem(key, value); return true; }
    catch (_) { return false; }
  };
  const safeGet = (storage, key) => {
    try { return storage.getItem(key); }
    catch (_) { return null; }
  };
  const setAdmin = value => {
    const text = value ? "true" : "false";
    safeSet(localStorage, ADMIN_KEY, text);
    safeSet(sessionStorage, ADMIN_KEY, text);
    document.cookie = `${ADMIN_KEY}=${text}; path=/; max-age=${value ? 604800 : 0}`;
    document.documentElement.classList.toggle("is-admin", value);
  };
  const isAdmin = () => {
    const queryAdmin = new URLSearchParams(location.search).get("admin") === "1";
    const cookieAdmin = document.cookie.split(";").some(part => part.trim() === `${ADMIN_KEY}=true`);
    return queryAdmin || safeGet(localStorage, ADMIN_KEY) === "true" || safeGet(sessionStorage, ADMIN_KEY) === "true" || cookieAdmin;
  };
  const adminSettingsUrl = () => new URL(`${root}pengaturan/index.html?admin=1`, location.href).href;
  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#039;"
  }[char]));
  const cleanIcon = value => String(value || "fa-circle").replace(/[^a-z0-9-]/gi, "");
  const linkFor = href => {
    if (!href) return "#";
    if (/^https?:|^mailto:|^tel:|^#/.test(href)) return href;
    return root + String(href).replace(/^(\.\.\/)+/, "").replace(/^\.\//, "");
  };

  if (new URLSearchParams(location.search).get("admin") === "1") {
    setAdmin(true);
  }

  function injectStyle() {
    const css = `
      :root{--pmb-primary:${read().theme.primary};--pmb-secondary:${read().theme.secondary};--pmb-accent:${read().theme.accent};--pmb-page-padding:${read().theme.pagePadding}px;--pmb-container-max:${read().theme.containerMax}px}
      body{--primary:var(--pmb-primary);--secondary:var(--pmb-secondary);--accent:var(--pmb-accent)}
      .container,.nav-inner{max-width:var(--pmb-container-max)!important;margin-left:auto!important;margin-right:auto!important;padding-left:var(--pmb-page-padding)!important;padding-right:var(--pmb-page-padding)!important}
      @media(max-width:860px){.container,.nav-inner{padding-left:16px!important;padding-right:16px!important}}
      .hero-shell,.page-hero{border-radius:22px!important}
      .brand img,.footer-brand img{padding:5px!important;border-radius:50%!important;background:#fff!important;border:1px solid rgba(0,38,78,.12)!important;box-shadow:0 8px 20px -14px rgba(0,0,0,.55)!important}
      .theme-toggle{width:38px;height:38px;display:inline-grid;place-items:center;border:0;border-radius:10px;color:var(--primary);background:#eef6ff;font:inherit;cursor:pointer}
      .admin-only{display:none!important}.is-admin .admin-only{display:inline-flex!important}.mobile-panel .admin-only{display:none!important}.is-admin .mobile-panel .admin-only{display:flex!important}
      html[data-theme="dark"] body{color:#e5edf8!important;background-color:#07111f!important;background-image:radial-gradient(rgba(148,163,184,.2) .5px,transparent .5px)!important}
      html[data-theme="dark"] .nav,html[data-theme="dark"] .mobile-panel,html[data-theme="dark"] .dropdown{background:rgba(8,18,33,.94)!important;border-color:rgba(148,163,184,.18)!important;box-shadow:0 20px 50px -26px rgba(0,0,0,.8)!important}
      html[data-theme="dark"] main,html[data-theme="dark"] section,html[data-theme="dark"] article,html[data-theme="dark"] .container{color:#e5edf8}
      html[data-theme="dark"] .brand,html[data-theme="dark"] .nav-link,html[data-theme="dark"] .nav-trigger,html[data-theme="dark"] .mobile-panel a,html[data-theme="dark"] .dropdown a,html[data-theme="dark"] h1,html[data-theme="dark"] h2,html[data-theme="dark"] h3,html[data-theme="dark"] h4,html[data-theme="dark"] th,html[data-theme="dark"] .program-title,html[data-theme="dark"] .program-chip,html[data-theme="dark"] .program-chip span,html[data-theme="dark"] .meta-box strong,html[data-theme="dark"] .time-box strong,html[data-theme="dark"] .schedule-row strong{color:#f8fafc!important}
      html[data-theme="dark"] .brand-sub,html[data-theme="dark"] .lead,html[data-theme="dark"] .card p,html[data-theme="dark"] .info-panel p,html[data-theme="dark"] td,html[data-theme="dark"] .section-sub,html[data-theme="dark"] .study-detail p,html[data-theme="dark"] .graduate-box li,html[data-theme="dark"] footer p,html[data-theme="dark"] footer a{color:#b8c5d7!important}
      html[data-theme="dark"] .hero-shell,html[data-theme="dark"] .page-hero,html[data-theme="dark"] .study-card,html[data-theme="dark"] .count-card,html[data-theme="dark"] .card,html[data-theme="dark"] .table-card,html[data-theme="dark"] .form,html[data-theme="dark"] .info-panel,html[data-theme="dark"] .study-detail,html[data-theme="dark"] .program-chip,html[data-theme="dark"] .route-card,html[data-theme="dark"] .route-step,html[data-theme="dark"] .settings-card,html[data-theme="dark"] .admin-gate{background:rgba(13,27,48,.92)!important;border-color:rgba(148,163,184,.2)!important;box-shadow:0 24px 60px -28px rgba(0,0,0,.75)!important}
      html[data-theme="dark"] .meta-box,html[data-theme="dark"] .graduate-box,html[data-theme="dark"] .time-box,html[data-theme="dark"] .schedule-row,html[data-theme="dark"] .select-wrap,html[data-theme="dark"] .search,html[data-theme="dark"] .pagination .page,html[data-theme="dark"] .admin-state,html[data-theme="dark"] .route-meta-item,html[data-theme="dark"] .route-docs span{background:#10213a!important;border-color:rgba(148,163,184,.22)!important;color:#e5edf8!important}
      html[data-theme="dark"] .program-table,html[data-theme="dark"] .study-head,html[data-theme="dark"] .cost-banner,html[data-theme="dark"] .quick a,html[data-theme="dark"] .social a{background:rgba(13,27,48,.92)!important;border-color:rgba(148,163,184,.2)!important}
      html[data-theme="dark"] .chip,html[data-theme="dark"] .page,html[data-theme="dark"] .contact-row,html[data-theme="dark"] .mobile-heading{background:#10213a!important;color:#b8c5d7!important;border-color:rgba(148,163,184,.18)!important}
      html[data-theme="dark"] .badge,html[data-theme="dark"] .icon,html[data-theme="dark"] .program-chip i,html[data-theme="dark"] .dropdown a i,html[data-theme="dark"] .mobile-panel a i,html[data-theme="dark"] .contact-icon{background:#172b49!important;color:#facc15!important;border-color:rgba(148,163,184,.24)!important}
      html[data-theme="dark"] input,html[data-theme="dark"] select,html[data-theme="dark"] textarea{color:#f8fafc!important;background:#07111f!important;border-color:rgba(148,163,184,.32)!important}
      html[data-theme="dark"] table,html[data-theme="dark"] thead,html[data-theme="dark"] tbody,html[data-theme="dark"] tr{background:transparent!important}
      html[data-theme="dark"] th,html[data-theme="dark"] td,html[data-theme="dark"] .mobile-group,html[data-theme="dark"] .program-table tr{border-color:rgba(148,163,184,.18)!important}
      html[data-theme="dark"] tbody tr:hover,html[data-theme="dark"] .mobile-panel a:hover,html[data-theme="dark"] .dropdown a:hover,html[data-theme="dark"] .nav-link:hover,html[data-theme="dark"] .nav-link.active,html[data-theme="dark"] .nav-trigger:hover,html[data-theme="dark"] .theme-toggle,html[data-theme="dark"] .mobile-menu{background:#10213a!important;color:#f8fafc!important}
      html[data-theme="dark"] .route-head h2,html[data-theme="dark"] .route-card h3,html[data-theme="dark"] .route-step h3,html[data-theme="dark"] .route-meta-item strong{color:#f8fafc!important}
      html[data-theme="dark"] .route-head p,html[data-theme="dark"] .route-card p,html[data-theme="dark"] .route-step p,html[data-theme="dark"] .route-meta-item span{color:#b8c5d7!important}
      html[data-theme="dark"] .page-hero::after,html[data-theme="dark"] .hero-shell::before,html[data-theme="dark"] .hero-shell::after,html[data-theme="dark"] .route-card::after{background:rgba(250,204,21,.08)!important}
      html[data-theme="dark"] .status{background:rgba(34,197,94,.14)!important;color:#86efac!important}
      html[data-theme="dark"] footer{background:#020817!important}
      .settings-shell{display:grid;grid-template-columns:260px 1fr;gap:18px;align-items:start}.settings-tabs{position:sticky;top:92px;display:grid;gap:8px}.settings-tab{justify-content:flex-start;border-radius:10px;box-shadow:none}.settings-panel{display:none}.settings-panel.active{display:block}.settings-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.settings-full{grid-column:1/-1}.settings-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}.settings-card textarea{min-height:160px}.admin-state{display:inline-flex;align-items:center;gap:8px;padding:8px 12px;border-radius:999px;background:#eefdf3;color:#15803d;font-weight:900;font-size:12px}.admin-gate{text-align:center;max-width:720px;margin:24px auto;padding:28px}.logout-admin{background:#dc2626;color:#fff}.settings-note{padding:12px 14px;border-radius:12px;background:#eef6ff;color:#00264e;font-weight:800}.settings-json{min-height:420px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12px;line-height:1.55}.settings-repeat{display:grid;gap:12px}.settings-repeat-item{border:1px solid #e5e7eb;border-radius:14px;padding:14px;background:#fff}.settings-repeat-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}.settings-repeat-head strong{font-size:14px}.settings-remove{min-height:34px;padding:8px 12px;background:#fee2e2;color:#991b1b;border-radius:10px;box-shadow:none}.settings-add{margin-top:12px}.settings-mini{font-size:12px;color:#64748b;font-weight:800}.admin-edit-toolbar{position:fixed;left:18px;bottom:18px;z-index:80;display:none;gap:8px}.is-admin .admin-edit-toolbar{display:flex}.admin-edit-toolbar button{border:0;border-radius:999px;padding:12px 14px;background:#00264e;color:white;font-weight:900;box-shadow:0 18px 36px -20px rgba(0,0,0,.8);cursor:pointer}.admin-editing [data-edit-selector]{outline:2px dashed rgba(37,99,235,.6);outline-offset:4px;cursor:text}.custom-text-card{margin:28px 0;padding:22px 24px;border:1px solid #e5e7eb;border-radius:18px;background:#fff;box-shadow:0 18px 44px -30px rgba(0,0,0,.45)}
      @media(max-width:860px){.settings-shell{grid-template-columns:1fr}.settings-tabs{position:static;grid-template-columns:repeat(2,minmax(0,1fr))}.settings-grid{grid-template-columns:1fr}.theme-toggle{width:38px;height:38px}}
    `;
    const style = document.createElement("style");
    style.setAttribute("data-pmb-app-style", "true");
    style.textContent = css;
    document.head.appendChild(style);
  }

  function applyTheme() {
    const theme = localStorage.getItem(THEME_KEY) || "light";
    document.documentElement.dataset.theme = theme;
    if (theme === "dark") {
      document.body.style.setProperty("background-color", "#07111f", "important");
      document.body.style.setProperty("color", "#e5edf8", "important");
      document.documentElement.style.setProperty("background-color", "#07111f", "important");
    } else {
      document.body.style.removeProperty("background-color");
      document.body.style.removeProperty("color");
      document.documentElement.style.removeProperty("background-color");
    }
    const button = document.getElementById("themeToggle");
    if (button) {
      button.innerHTML = theme === "dark" ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
      button.setAttribute("aria-label", theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap");
    }
  }

  function setAdminState() {
    document.documentElement.classList.toggle("is-admin", isAdmin());
  }

  function ensureControls(config) {
    const actions = document.querySelector(".nav-actions");
    if (actions && !document.getElementById("themeToggle")) {
      const button = document.createElement("button");
      button.className = "theme-toggle";
      button.id = "themeToggle";
      button.type = "button";
      button.addEventListener("click", () => {
        localStorage.setItem(THEME_KEY, document.documentElement.dataset.theme === "dark" ? "light" : "dark");
        applyTheme();
      });
      actions.insertBefore(button, actions.querySelector(".mobile-menu") || actions.firstChild);
    }
    const settings = config.menu.find(item => item.key === "settings");
    if (settings && settings.show) {
      const nav = document.querySelector(".nav-links");
      if (nav && !nav.querySelector("[data-admin-link]")) {
        const link = document.createElement("a");
        link.className = "nav-link admin-only";
        link.dataset.adminLink = "true";
        link.href = `${root}pengaturan/index.html`;
        link.innerHTML = `<i class="fa-solid fa-gear"></i> ${settings.label}`;
        nav.appendChild(link);
      }
      const mobile = document.querySelector(".mobile-panel .mobile-group:last-child");
      if (mobile && !mobile.querySelector("[data-admin-link]")) {
        const link = document.createElement("a");
        link.className = "admin-only";
        link.dataset.adminLink = "true";
        link.href = `${root}pengaturan/index.html`;
        link.innerHTML = `<i class="fa-solid fa-gear"></i> ${settings.label}`;
        mobile.appendChild(link);
      }
    }
  }

  function normalizeAdminLinks() {
    document.querySelectorAll("[data-admin-link]").forEach(link => {
      link.classList.add("admin-only");
      link.href = `${root}pengaturan/index.html`;
      link.innerHTML = '<i class="fa-solid fa-gear"></i> Pengaturan';
    });
  }

  function applyConfig() {
    const config = read();
    document.querySelectorAll(".brand img,.footer-brand img").forEach(img => {
      img.onerror = () => {
        img.onerror = null;
        img.src = `${root}assets/logo-ma.png`;
      };
      img.src = config.identity.logo;
      if (img.closest(".brand")) {
        img.style.width = `${config.identity.logoSize}px`;
        img.style.height = `${config.identity.logoSize}px`;
      } else {
        img.style.width = "";
        img.style.height = "";
      }
    });
    document.querySelectorAll(".brand-title").forEach(el => { el.textContent = config.identity.title; });
    document.querySelectorAll(".brand-sub").forEach(el => { el.textContent = config.identity.subtitle; });
    const footerStrong = document.querySelector(".footer-brand strong");
    if (footerStrong) footerStrong.innerHTML = `${escapeHtml(config.footer.title)}<br><span>${escapeHtml(config.footer.subtitle)}</span>`;
    const footerText = document.querySelector("footer p");
    if (footerText) footerText.textContent = config.footer.text;
    const footerHeadings = document.querySelectorAll("footer h3");
    if (footerHeadings[0]) footerHeadings[0].textContent = config.footer.contactTitle || "Kontak Kami";
    if (footerHeadings[1]) footerHeadings[1].textContent = config.footer.navTitle || "Navigasi";
    if (footerHeadings[2]) footerHeadings[2].textContent = config.footer.quickTitle || "Quick Access";
    const contactRows = document.querySelectorAll("footer .contact-row span:last-child");
    if (contactRows[0]) contactRows[0].textContent = config.contact.address;
    if (contactRows[1]) contactRows[1].textContent = config.contact.phone;
    if (contactRows[2]) contactRows[2].textContent = config.contact.email;
    const footerLinks = document.querySelector("footer .footer-links");
    if (footerLinks && Array.isArray(config.footer.links)) {
      footerLinks.innerHTML = config.footer.links.filter(item => item.show !== false).map(item => `<a href="${escapeHtml(linkFor(item.href))}">${escapeHtml(item.label)}</a>`).join("");
    }
    const quickLinks = document.querySelector("footer .quick");
    if (quickLinks && Array.isArray(config.footer.quick)) {
      quickLinks.innerHTML = config.footer.quick.filter(item => item.show !== false).map(item => `<a href="${escapeHtml(linkFor(item.href))}">${escapeHtml(item.label)}</a>`).join("");
    }
    const social = document.querySelector("footer .social");
    if (social && Array.isArray(config.footer.social)) {
      social.innerHTML = config.footer.social.filter(item => item.show !== false).map(item => `<a href="${escapeHtml(item.href)}" aria-label="${escapeHtml(item.label)}"><i class="fa-brands ${cleanIcon(item.icon)}"></i></a>`).join("");
    }
    document.querySelectorAll(".float-wa").forEach(link => { link.href = `https://wa.me/${config.contact.whatsapp}`; });

    if (location.pathname.endsWith("/") || location.pathname.endsWith("/index.html") && !location.pathname.includes("/pengaturan/")) {
      const hero = location.pathname.includes("/PMB MA/") ? config.dashboard : config.dashboard;
      const isDashboard = !/(\/(jalur_pendaftaran|alur_pendaftaran|biaya_pendidikan|login-pmb|pendaftaran-pmb|brosur|fakultas)\/)/.test(location.pathname);
      if (isDashboard) {
        const badge = document.querySelector(".hero-shell .badge");
        const h1 = document.querySelector(".hero-shell h1");
        const lead = document.querySelector(".hero-shell .lead");
        if (badge) badge.textContent = hero.badge;
        if (h1) h1.textContent = hero.title;
        if (lead) lead.textContent = hero.lead;
        const wave = document.querySelector(".count-card h2");
        if (wave) wave.textContent = hero.wave;
        const countEyebrow = document.querySelector(".count-eyebrow");
        if (countEyebrow) countEyebrow.textContent = hero.countdownEyebrow || "Gelombang Saat Ini";
        const countLabel = document.querySelector(".count-label");
        if (countLabel) countLabel.innerHTML = `<i class="fa-solid fa-clock"></i> ${escapeHtml(hero.countdownLabel || "Sisa Waktu Pendaftaran")}`;
      }
    }
    Object.keys(config.pages).forEach(key => {
      if (!location.pathname.includes(`/${key}/`)) return;
      const page = config.pages[key];
      const badge = document.querySelector(".page-hero .badge");
      const h1 = document.querySelector(".page-hero h1");
      const lead = document.querySelector(".page-hero .lead");
      if (badge) badge.textContent = page.badge;
      if (h1) h1.textContent = page.title;
      if (lead) lead.textContent = page.lead;
    });
  }

  function applyMenu() {
    const config = read();
    const byKey = Object.fromEntries(config.menu.map(item => [item.key, item]));
    const hrefFor = item => {
      if (!item) return "#";
      if (item.key === "settings") return `${root}pengaturan/index.html`;
      return linkFor(item.href);
    };
    const setOneLink = (link, item) => {
      if (!link) return;
      if (!item || !item.show) {
        link.style.display = "none";
        return;
      }
      link.style.display = "";
      link.href = hrefFor(item);
      if (link.classList.contains("btn")) link.textContent = item.label;
      else if (link.querySelector("i")) link.innerHTML = `${link.querySelector("i").outerHTML} ${item.label}`;
      else link.textContent = item.label;
    };
    const setMany = (selector, item) => {
      document.querySelectorAll(selector).forEach(link => setOneLink(link, item));
    };

    const directNav = [...document.querySelectorAll(".nav-links > a:not([data-admin-link])")];
    setOneLink(document.querySelector(".nav-links > .nav-item:first-child > a"), byKey.dashboard);
    setOneLink(directNav[0], byKey.dashboard);
    setOneLink(directNav[1], byKey.marhalah);
    setOneLink(directNav[2], byKey.info);
    setMany(".mobile-panel .mobile-group:first-child > a", byKey.dashboard);

    document.querySelectorAll(".nav-trigger").forEach(button => {
      const text = button.textContent;
      const item = text.includes("Marhalah") || text.includes("Fakultas") ? byKey.marhalah : text.includes("Info") ? byKey.info : null;
      if (!item) return;
      button.style.display = item.show ? "" : "none";
      button.innerHTML = `${item.label} <i class="fa-solid fa-chevron-down fa-xs"></i>`;
    });
    setMany('.nav-actions a[href*="login-pmb"], .mobile-panel a[href*="login-pmb"]', byKey.login);
    setMany('.nav-actions a[href*="pendaftaran-pmb"], .mobile-panel a[href*="pendaftaran-pmb"]', byKey.register);
    normalizeAdminLinks();
  }

  function renderDashboardContent() {
    const config = read();
    const dash = config.dashboard || {};
    const actions = document.querySelector(".hero-actions");
    if (actions && Array.isArray(dash.actions)) {
      actions.innerHTML = dash.actions.filter(item => item.show !== false).map(item => `
        <a class="btn btn-${escapeHtml(item.color || "blue")}" href="${escapeHtml(linkFor(item.href))}">
          <i class="fa-solid ${cleanIcon(item.icon)}"></i>
          <span>${item.eyebrow ? `<span class="eyebrow">${escapeHtml(item.eyebrow)}</span>` : ""}<span class="main-label">${escapeHtml(item.label)}</span></span>
        </a>
      `).join("");
    }
    const schedule = document.querySelector(".schedule");
    if (schedule && Array.isArray(dash.schedule)) {
      schedule.innerHTML = dash.schedule.filter(item => item.show !== false).map(item => `
        <div class="schedule-row">
          <i class="fa-solid ${cleanIcon(item.icon)}"></i>
          <div><span>${escapeHtml(item.title)}</span><strong>${escapeHtml(item.text)}</strong></div>
        </div>
      `).join("");
    }
    const searchTitle = document.querySelector(".study-head .section-title");
    if (searchTitle && dash.search) searchTitle.innerHTML = `<i class="fa-solid fa-magnifying-glass"></i> ${escapeHtml(dash.search.title)}`;
    const searchLead = document.querySelector(".study-head .section-sub");
    if (searchLead && dash.search) searchLead.textContent = dash.search.lead || "";
    const searchInput = document.getElementById("searchInput");
    if (searchInput && dash.search) searchInput.placeholder = dash.search.placeholder || "";
    const resultNote = document.getElementById("resultNote");
    if (resultNote && dash.search) {
      const count = (config.programs || []).length;
      resultNote.textContent = (dash.search.resultNote || "Menampilkan 1 sampai {count} dari {count} Program Studi").replaceAll("{count}", count);
    }
    const costBanner = document.querySelector(".cost-banner");
    if (costBanner && dash.costBanner) {
      costBanner.style.display = dash.costBanner.show === false ? "none" : "";
      const title = costBanner.querySelector("h2");
      const text = costBanner.querySelector("p");
      const button = costBanner.querySelector("a");
      if (title) title.textContent = dash.costBanner.title || "";
      if (text) text.textContent = dash.costBanner.text || "";
      if (button) {
        button.href = linkFor(dash.costBanner.href);
        button.innerHTML = `<i class="fa-solid fa-calculator"></i> ${escapeHtml(dash.costBanner.button || "Cek Biaya Pendidikan")}`;
      }
    }
    const infoPanels = document.querySelector(".info-panels");
    if (infoPanels && Array.isArray(dash.infoPanels)) {
      infoPanels.innerHTML = dash.infoPanels.filter(item => item.show !== false).map(item => `
        <article class="info-panel" id="${escapeHtml(item.id || "")}">
          <i class="fa-solid ${cleanIcon(item.icon)}"></i>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.text)}</p>
        </article>
      `).join("");
    }
  }

  function renderRouteContent() {
    if (!location.pathname.includes("/jalur_pendaftaran/")) return;
    const config = read();
    const intro = config.routeIntro || {};
    const heads = document.querySelectorAll(".route-head");
    if (heads[0]) {
      const title = heads[0].querySelector("h2");
      const text = heads[0].querySelector("p");
      const button = heads[0].querySelector("a");
      if (title) title.textContent = intro.title || "";
      if (text) text.textContent = intro.text || "";
      if (button) button.innerHTML = `<i class="fa-solid fa-user-plus"></i> ${escapeHtml(intro.button || "Daftar Sekarang")}`;
    }
    if (heads[1]) {
      const title = heads[1].querySelector("h2");
      const text = heads[1].querySelector("p");
      if (title) title.textContent = intro.stepsTitle || "";
      if (text) text.textContent = intro.stepsText || "";
    }
    const grid = document.querySelector(".route-grid");
    if (grid && Array.isArray(config.routes)) {
      grid.innerHTML = config.routes.filter(item => item.show !== false).map(item => {
        const docs = String(item.docs || "").split(",").map(doc => doc.trim()).filter(Boolean).map(doc => `<span><i class="fa-solid fa-file-lines"></i> ${escapeHtml(doc)}</span>`).join("");
        return `
          <article class="route-card">
            <div class="route-top"><span class="route-icon"><i class="fa-solid ${cleanIcon(item.icon)}"></i></span><span class="route-pill">${escapeHtml(item.status || "Dibuka")}</span></div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.text)}</p>
            <div class="route-meta"><div class="route-meta-item"><span>${escapeHtml(item.meta1Label)}</span><strong>${escapeHtml(item.meta1Text)}</strong></div><div class="route-meta-item"><span>${escapeHtml(item.meta2Label)}</span><strong>${escapeHtml(item.meta2Text)}</strong></div></div>
            <div class="route-docs">${docs}</div>
            <div class="route-actions"><a class="btn btn-blue" href="${escapeHtml(linkFor(item.href))}">${escapeHtml(item.button || "Daftar Jalur Ini")}</a></div>
          </article>
        `;
      }).join("");
    }
    const steps = document.querySelector(".route-steps");
    if (steps && Array.isArray(config.routeSteps)) {
      steps.innerHTML = config.routeSteps.filter(item => item.show !== false).map(item => `
        <article class="route-step"><strong>${escapeHtml(item.number)}</strong><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p></article>
      `).join("");
    }
  }

  function pageKey() {
    return location.pathname.replace(/\/index\.html$/, "/").replace(/.*\/PMB MA\//, "/");
  }

  function selectorFor(element) {
    const parts = [];
    let node = element;
    while (node && node.nodeType === 1 && node !== document.body) {
      let part = node.tagName.toLowerCase();
      if (node.id) {
        part += `#${node.id}`;
        parts.unshift(part);
        break;
      }
      const siblings = [...node.parentElement.children].filter(child => child.tagName === node.tagName);
      if (siblings.length > 1) part += `:nth-of-type(${siblings.indexOf(node) + 1})`;
      parts.unshift(part);
      node = node.parentElement;
    }
    return parts.join(" > ");
  }

  function renderCustomTexts() {
    const config = read();
    const mainContainer = document.querySelector("main .container");
    if (!mainContainer || !Array.isArray(config.customTexts)) return;
    document.querySelectorAll("[data-custom-text-block]").forEach(block => block.remove());
    const current = pageKey();
    config.customTexts.filter(item => item.show !== false && (item.page || "/") === current).forEach(item => {
      const block = document.createElement("article");
      block.className = "custom-text-card";
      block.dataset.customTextBlock = "true";
      block.innerHTML = `<h2>${escapeHtml(item.title || "Teks Tambahan")}</h2><p>${escapeHtml(item.text || "")}</p>`;
      mainContainer.appendChild(block);
    });
  }

  function applyTextOverrides() {
    const config = read();
    const current = pageKey();
    (config.textOverrides || []).filter(item => item.page === current).forEach(item => {
      const el = document.querySelector(item.selector);
      if (el) el.textContent = item.text || "";
    });
  }

  function setupInlineTextEditor() {
    if (!isAdmin() || location.pathname.includes("/pengaturan/")) return;
    if (document.querySelector(".admin-edit-toolbar")) return;
    const toolbar = document.createElement("div");
    toolbar.className = "admin-edit-toolbar";
    toolbar.innerHTML = `
      <button type="button" id="toggleInlineEdit"><i class="fa-solid fa-pen"></i> Edit Teks</button>
      <button type="button" id="addCustomText"><i class="fa-solid fa-plus"></i> Tambah Teks</button>
    `;
    document.body.appendChild(toolbar);
    const editableSelector = "main h1,main h2,main h3,main p,main li,main span,main strong,footer h3,footer p,footer a";
    const markEditable = () => {
      document.querySelectorAll(editableSelector).forEach(el => {
        if (!el.closest(".admin-edit-toolbar") && el.textContent.trim()) el.dataset.editSelector = selectorFor(el);
      });
    };
    document.getElementById("toggleInlineEdit").addEventListener("click", () => {
      markEditable();
      document.documentElement.classList.toggle("admin-editing");
    });
    document.getElementById("addCustomText").addEventListener("click", () => {
      const title = prompt("Judul teks tambahan:", "Informasi Tambahan");
      if (title === null) return;
      const text = prompt("Isi teks tambahan:", "");
      if (text === null) return;
      const config = read();
      config.customTexts = Array.isArray(config.customTexts) ? config.customTexts : [];
      config.customTexts.push({ page: pageKey(), title, text, show: true });
      save(config);
      location.reload();
    });
    document.addEventListener("click", event => {
      if (!document.documentElement.classList.contains("admin-editing")) return;
      const target = event.target.closest("[data-edit-selector]");
      if (!target) return;
      event.preventDefault();
      event.stopPropagation();
      const next = prompt("Ubah teks ini. Kosongkan bila ingin menghapus teks:", target.textContent.trim());
      if (next === null) return;
      const config = read();
      config.textOverrides = Array.isArray(config.textOverrides) ? config.textOverrides : [];
      const page = pageKey();
      const selector = target.dataset.editSelector;
      const existing = config.textOverrides.find(item => item.page === page && item.selector === selector);
      if (existing) existing.text = next;
      else config.textOverrides.push({ page, selector, text: next });
      save(config);
      target.textContent = next;
    }, true);
  }

  function renderPrograms() {
    const tbody = document.getElementById("programRows");
    if (!tbody) return;
    const config = read();
    tbody.innerHTML = config.programs.map(program => `
      <tr data-name="${program.name}" data-jalur="${program.jalur}" data-marhalah="${program.marhalah}" data-prodi="${program.prodi}">
        <td data-label="Program Studi"><div class="program-title">${program.name}</div></td>
        <td data-label="Biaya Pendidikan" class="cost"><strong>${program.cost}</strong><span>/ Semester</span><span class="chip"><i class="fa-solid fa-circle-info"></i> Uang Pangkal dapat diatur admin</span><em class="note">Cukup bayar 1x selama kuliah*</em></td>
        <td data-label="Jalur">${program.jalur}</td>
        <td data-label="Marhalah">${program.marhalah}</td>
        <td data-label="Status"><span class="status">${program.status}</span></td>
        <td data-label="Aksi"><a class="arrow" href="${root}pendaftaran-pmb/index.html" aria-label="Daftar ${program.name}"><i class="fa-solid fa-arrow-right"></i></a></td>
      </tr>
    `).join("");
  }

  function setupManagedCountdown() {
    const config = read();
    const boxes = ["days", "hours", "minutes", "seconds"].map(id => document.getElementById(id));
    if (boxes.some(box => !box)) return;
    const target = new Date(config.dashboard.deadline).getTime();
    if (!Number.isFinite(target)) return;
    const pad = value => String(value).padStart(2, "0");
    const update = () => {
      const distance = Math.max(0, target - Date.now());
      boxes[0].textContent = Math.floor(distance / (1000 * 60 * 60 * 24));
      boxes[1].textContent = pad(Math.floor((distance / (1000 * 60 * 60)) % 24));
      boxes[2].textContent = pad(Math.floor((distance / (1000 * 60)) % 60));
      boxes[3].textContent = pad(Math.floor((distance / 1000) % 60));
    };
    update();
    setInterval(update, 1000);
  }

  function setupLogin(config) {
    if (!location.pathname.includes("/login-pmb/")) return;
    const form = document.querySelector("form");
    if (!form) return;
    if (form.dataset.adminLoginReady === "true") return;
    form.dataset.adminLoginReady = "true";
    const note = document.createElement("p");
    note.className = "lead";
    note.style.marginTop = "14px";
    note.textContent = "Login admin: username admin, kata sandi admin123.";
    form.appendChild(note);
    const message = document.createElement("p");
    message.className = "lead";
    message.style.marginTop = "8px";
    message.style.fontWeight = "800";
    message.style.color = "#dc2626";
    form.appendChild(message);
    form.addEventListener("submit", event => {
      event.preventDefault();
      const email = (document.getElementById("email") || {}).value || "";
      const password = (document.getElementById("password") || {}).value || "";
      const username = email.trim().toLowerCase();
      if ((username === "admin" || username.includes("admin")) && password.trim() === "admin123") {
        setAdmin(true);
        setAdminState();
        location.href = adminSettingsUrl();
      } else {
        message.textContent = "Username atau kata sandi salah. Isi admin / admin123 untuk membuka Pengaturan.";
      }
    });
  }

  function field(label, path, type = "text") {
    const value = getPath(path);
    if (type === "textarea") return `<div class="field settings-full"><label>${label}</label><textarea data-setting="${path}">${escapeHtml(value || "")}</textarea></div>`;
    if (type === "checkbox") return `<div class="field"><label>${label}</label><select data-setting="${path}"><option value="true"${value ? " selected" : ""}>Tampil</option><option value="false"${!value ? " selected" : ""}>Sembunyi</option></select></div>`;
    return `<div class="field"><label>${label}</label><input data-setting="${path}" type="${type}" value="${escapeHtml(value || "")}"></div>`;
  }

  const repeatDefinitions = {
    "dashboard.actions": [
      ["label", "Teks tombol"], ["eyebrow", "Teks kecil"], ["href", "Link"], ["icon", "Ikon"], ["color", "Warna"], ["show", "Tampil"]
    ],
    "dashboard.schedule": [
      ["title", "Judul jadwal"], ["text", "Tanggal/Keterangan"], ["icon", "Ikon"], ["show", "Tampil"]
    ],
    "dashboard.infoPanels": [
      ["title", "Judul kartu"], ["text", "Isi teks"], ["icon", "Ikon"], ["id", "ID"], ["show", "Tampil"]
    ],
    "footer.links": [
      ["label", "Teks link"], ["href", "Link"], ["show", "Tampil"]
    ],
    "footer.quick": [
      ["label", "Teks link"], ["href", "Link"], ["show", "Tampil"]
    ],
    "footer.social": [
      ["label", "Nama"], ["href", "Link"], ["icon", "Ikon"], ["show", "Tampil"]
    ],
    "menu": [
      ["key", "Kode"], ["label", "Label"], ["href", "Link"], ["show", "Tampil"], ["adminOnly", "Khusus Admin"]
    ],
    "programs": [
      ["name", "Nama Program"], ["cost", "Biaya"], ["jalur", "Jalur"], ["marhalah", "Marhalah"], ["prodi", "Prodi"], ["status", "Status"]
    ],
    "routes": [
      ["title", "Nama jalur"], ["text", "Deskripsi"], ["status", "Status"], ["icon", "Ikon"], ["meta1Label", "Label info 1"], ["meta1Text", "Isi info 1"], ["meta2Label", "Label info 2"], ["meta2Text", "Isi info 2"], ["docs", "Dokumen"], ["button", "Teks tombol"], ["href", "Link"], ["show", "Tampil"]
    ],
    "routeSteps": [
      ["number", "Nomor"], ["title", "Judul tahap"], ["text", "Deskripsi"], ["show", "Tampil"]
    ],
    "customTexts": [
      ["page", "Halaman"], ["title", "Judul"], ["text", "Isi teks"], ["show", "Tampil"]
    ]
  };

  function repeatItemHtml(key, fields, item = {}, index = 0) {
    return `<div class="settings-repeat-item" data-repeat-item>
      <div class="settings-repeat-head"><strong>Item ${index + 1}</strong><button class="btn settings-remove" type="button" data-remove-repeat><i class="fa-solid fa-trash"></i> Hapus</button></div>
      <div class="settings-grid">
        ${fields.map(([name, label]) => {
          const value = item[name];
          if (name === "text" || name === "docs") {
            return `<div class="field settings-full"><label>${label}</label><textarea data-repeat-field="${name}">${escapeHtml(value || "")}</textarea></div>`;
          }
          if (name === "show" || name === "adminOnly") {
            return `<div class="field"><label>${label}</label><select data-repeat-field="${name}"><option value="true"${value !== false ? " selected" : ""}>Ya</option><option value="false"${value === false ? " selected" : ""}>Tidak</option></select></div>`;
          }
          return `<div class="field"><label>${label}</label><input data-repeat-field="${name}" value="${escapeHtml(value || "")}"></div>`;
        }).join("")}
      </div>
    </div>`;
  }

  function repeatGroup(title, key, note = "") {
    const fields = repeatDefinitions[key];
    const items = getPath(key) || [];
    return `<article class="card settings-card settings-full">
      <h2>${title}</h2>
      ${note ? `<p class="settings-mini">${note}</p>` : ""}
      <div class="settings-repeat" data-repeat="${key}" data-fields="${escapeHtml(JSON.stringify(fields))}">
        ${items.map((item, index) => repeatItemHtml(key, fields, item, index)).join("")}
      </div>
      <button class="btn btn-yellow settings-add" type="button" data-add-repeat="${key}"><i class="fa-solid fa-plus"></i> Tambah</button>
    </article>`;
  }

  function renderSettings() {
    if (!location.pathname.includes("/pengaturan/")) return;
    const mount = document.getElementById("settingsApp");
    if (!mount) return;
    if (!isAdmin()) {
      mount.innerHTML = `<section class="card admin-gate"><i class="icon fa-solid fa-lock"></i><h2>Pengaturan Khusus Admin</h2><p>Menu ini hanya tampil dan bisa dibuka setelah login admin.</p><a class="btn btn-navy" href="../login-pmb/index.html">Login Admin</a></section>`;
      return;
    }
    mount.innerHTML = `
      <div class="settings-shell">
        <aside class="settings-tabs">
          <button class="btn btn-yellow settings-tab active" type="button" data-tab="identitas">Identitas</button>
          <button class="btn btn-yellow settings-tab" type="button" data-tab="halaman">Halaman</button>
          <button class="btn btn-yellow settings-tab" type="button" data-tab="konten">Konten Dashboard</button>
          <button class="btn btn-yellow settings-tab" type="button" data-tab="menu">Menu</button>
          <button class="btn btn-yellow settings-tab" type="button" data-tab="program">Program</button>
          <button class="btn btn-yellow settings-tab" type="button" data-tab="jalur">Jalur</button>
          <button class="btn btn-yellow settings-tab" type="button" data-tab="lanjutan">Lanjutan</button>
        </aside>
        <section>
          <p class="admin-state"><i class="fa-solid fa-circle-check"></i> Login sebagai admin</p>
          <form id="settingsForm">
            <div class="settings-panel active" data-panel="identitas">
              <article class="card settings-card"><h2>Identitas, Logo, Warna, Kontak</h2><div class="settings-grid">
                ${field("Nama Lembaga", "identity.title")}
                ${field("Subjudul Brand", "identity.subtitle")}
                ${field("URL Logo", "identity.logo")}
                ${field("Ukuran Logo", "identity.logoSize", "number")}
                ${field("Warna Utama", "theme.primary", "color")}
                ${field("Warna Kuning", "theme.secondary", "color")}
                ${field("Warna Aksen", "theme.accent", "color")}
                ${field("Padding Desktop", "theme.pagePadding", "number")}
                ${field("Maksimal Lebar Konten", "theme.containerMax", "number")}
                ${field("WhatsApp", "contact.whatsapp")}
                ${field("Telepon", "contact.phone")}
                ${field("Email", "contact.email")}
                ${field("Alamat", "contact.address", "textarea")}
                ${field("Judul Footer", "footer.title")}
                ${field("Subjudul Footer", "footer.subtitle")}
                ${field("Teks Footer", "footer.text", "textarea")}
                ${field("Judul Kontak Footer", "footer.contactTitle")}
                ${field("Judul Navigasi Footer", "footer.navTitle")}
                ${field("Judul Quick Access", "footer.quickTitle")}
              </div></article>
              ${repeatGroup("Link Navigasi Footer", "footer.links", "Tambah, hapus, atau ubah link footer.")}
              ${repeatGroup("Quick Access Footer", "footer.quick")}
              ${repeatGroup("Sosial Media Footer", "footer.social", "Isi ikon contoh: fa-instagram, fa-youtube.")}
            </div>
            <div class="settings-panel" data-panel="halaman">
              <article class="card settings-card"><h2>Dashboard</h2><div class="settings-grid">
                ${field("Badge Dashboard", "dashboard.badge")}
                ${field("Judul Dashboard", "dashboard.title")}
                ${field("Deskripsi Dashboard", "dashboard.lead", "textarea")}
                ${field("Gelombang", "dashboard.wave")}
                ${field("Deadline", "dashboard.deadline")}
                ${field("Teks Kecil Countdown", "dashboard.countdownEyebrow")}
                ${field("Label Countdown", "dashboard.countdownLabel")}
                ${field("Judul Pencarian", "dashboard.search.title")}
                ${field("Deskripsi Pencarian", "dashboard.search.lead", "textarea")}
                ${field("Placeholder Pencarian", "dashboard.search.placeholder")}
                ${field("Catatan Hasil", "dashboard.search.resultNote")}
                ${field("Judul Banner Biaya", "dashboard.costBanner.title")}
                ${field("Teks Banner Biaya", "dashboard.costBanner.text", "textarea")}
                ${field("Tombol Banner Biaya", "dashboard.costBanner.button")}
                ${field("Link Banner Biaya", "dashboard.costBanner.href")}
                ${field("Tampilkan Banner Biaya", "dashboard.costBanner.show", "checkbox")}
              </div></article>
              ${Object.keys(read().pages).map(key => `<article class="card settings-card"><h2>${key}</h2><div class="settings-grid">${field("Badge", `pages.${key}.badge`)}${field("Judul", `pages.${key}.title`)}${field("Deskripsi", `pages.${key}.lead`, "textarea")}</div></article>`).join("")}
            </div>
            <div class="settings-panel" data-panel="konten">
              ${repeatGroup("Tombol Utama Dashboard", "dashboard.actions", "Bisa tambah/hapus tombol merah, hijau, biru, atau warna lain sesuai class tombol.")}
              ${repeatGroup("Jadwal di Kotak Gelombang", "dashboard.schedule")}
              ${repeatGroup("Kartu Informasi Dashboard", "dashboard.infoPanels", "Setiap item menjadi satu kotak informasi di bawah dashboard.")}
              ${repeatGroup("Teks Tambahan Bebas", "customTexts", "Halaman diisi seperti /, /jalur_pendaftaran/, /fakultas/1/. Teks ini tampil sebagai kartu tambahan di halaman tersebut.")}
            </div>
            <div class="settings-panel" data-panel="menu">${repeatGroup("Semua Menu Navbar", "menu", "Menu Pengaturan tetap khusus admin walau label dan urutannya diubah.")}</div>
            <div class="settings-panel" data-panel="program">
              ${repeatGroup("Program Studi dan Biaya", "programs", "Tambah/hapus baris program yang tampil pada tabel dashboard.")}
            </div>
            <div class="settings-panel" data-panel="jalur">
              <article class="card settings-card"><h2>Pengantar Jalur Pendaftaran</h2><div class="settings-grid">
                ${field("Judul Jalur", "routeIntro.title")}
                ${field("Deskripsi Jalur", "routeIntro.text", "textarea")}
                ${field("Tombol Jalur", "routeIntro.button")}
                ${field("Judul Tahapan", "routeIntro.stepsTitle")}
                ${field("Deskripsi Tahapan", "routeIntro.stepsText", "textarea")}
              </div></article>
              ${repeatGroup("Daftar Jalur Pendaftaran", "routes", "Dokumen dipisah koma, contoh: Identitas, Ijazah, Pas Foto.")}
              ${repeatGroup("Tahapan Pendaftaran", "routeSteps")}
            </div>
            <div class="settings-panel" data-panel="lanjutan">
              <article class="card settings-card">
                <h2>Semua Konfigurasi Website</h2>
                <p class="settings-note">Bagian ini untuk mengatur semua fitur tanpa coding. Ubah hanya jika paham format JSON. Pengaturan menu, warna, logo, halaman, kontak, footer, dan program tersimpan di sini.</p>
                <textarea class="settings-full settings-json" id="fullConfigJson">${JSON.stringify(read(), null, 2)}</textarea>
              </article>
            </div>
            <div class="settings-actions">
              <button class="btn btn-blue" type="submit"><i class="fa-solid fa-floppy-disk"></i> Simpan Semua</button>
              <button class="btn btn-yellow" id="resetSettings" type="button"><i class="fa-solid fa-rotate-left"></i> Reset</button>
              <button class="btn logout-admin" id="logoutAdmin" type="button"><i class="fa-solid fa-right-from-bracket"></i> Logout Admin</button>
            </div>
          </form>
        </section>
      </div>`;
    mount.querySelectorAll("[data-tab]").forEach(tab => {
      tab.addEventListener("click", () => {
        mount.querySelectorAll("[data-tab]").forEach(item => item.classList.toggle("active", item === tab));
        mount.querySelectorAll("[data-panel]").forEach(panel => panel.classList.toggle("active", panel.dataset.panel === tab.dataset.tab));
      });
    });
    mount.querySelectorAll("[data-add-repeat]").forEach(button => {
      button.addEventListener("click", () => {
        const key = button.dataset.addRepeat;
        const group = mount.querySelector(`[data-repeat="${key}"]`);
        if (!group) return;
        const fields = JSON.parse(group.dataset.fields || "[]");
        const index = group.querySelectorAll("[data-repeat-item]").length;
        group.insertAdjacentHTML("beforeend", repeatItemHtml(key, fields, {}, index));
      });
    });
    mount.addEventListener("click", event => {
      const remove = event.target.closest("[data-remove-repeat]");
      if (!remove) return;
      const item = remove.closest("[data-repeat-item]");
      if (item) item.remove();
    });
    document.getElementById("settingsForm").addEventListener("submit", event => {
      event.preventDefault();
      const config = read();
      const fullConfig = document.getElementById("fullConfigJson");
      if (fullConfig && fullConfig.value.trim()) {
        try {
          Object.assign(config, JSON.parse(fullConfig.value));
        } catch (_) {
          alert("Format JSON konfigurasi lanjutan belum benar.");
          return;
        }
      }
      mount.querySelectorAll("[data-setting]").forEach(input => {
        let value = input.value;
        if (input.type === "number") value = Number(value);
        if (value === "true" || value === "false") value = value === "true";
        setPath(config, input.dataset.setting, value);
      });
      mount.querySelectorAll("[data-repeat]").forEach(group => {
        const key = group.dataset.repeat;
        const items = [...group.querySelectorAll("[data-repeat-item]")].map(item => {
          const out = {};
          item.querySelectorAll("[data-repeat-field]").forEach(input => {
            let value = input.value;
            if (value === "true" || value === "false") value = value === "true";
            out[input.dataset.repeatField] = value;
          });
          return out;
        });
        setPath(config, key, items);
      });
      const settings = config.menu && config.menu.find(item => item.key === "settings");
      if (settings) {
        settings.label = settings.label || "Pengaturan";
        settings.href = `${root}pengaturan/index.html`;
        settings.show = true;
        settings.adminOnly = true;
      }
      save(config);
      alert("Pengaturan disimpan.");
      location.reload();
    });
    document.getElementById("resetSettings").addEventListener("click", () => {
      localStorage.removeItem(CONFIG_KEY);
      location.reload();
    });
    document.getElementById("logoutAdmin").addEventListener("click", () => {
      setAdmin(false);
      try { localStorage.removeItem(ADMIN_KEY); } catch (_) {}
      try { sessionStorage.removeItem(ADMIN_KEY); } catch (_) {}
      location.href = "../index.html";
    });
  }

  migrateStoredConfig();
  injectStyle();
  setAdminState();
  ensureControls(read());
  normalizeAdminLinks();
  applyTheme();
  applyConfig();
  applyMenu();
  renderDashboardContent();
  renderRouteContent();
  renderPrograms();
  renderCustomTexts();
  applyTextOverrides();
  setupManagedCountdown();
  setupLogin(read());
  renderSettings();
  setupInlineTextEditor();
})();
