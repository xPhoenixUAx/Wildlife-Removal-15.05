(function () {
  const config = window.SiteConfig;
  const depth = location.pathname.split("/").filter(Boolean).length - 1;
  const root = depth > 0 ? "../".repeat(depth) : "";

  const icons = {
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-2.8 8.5-7 10-4.2-1.5-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-5"/></svg>',
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>',
    feather: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4c-7 0-12 4-14 10-1 3-1 5-1 5s2 0 5-1c6-2 10-7 10-14z"/><path d="M4 20l9-9"/><path d="M9 15h5"/><path d="M11 12h5"/></svg>',
    scan: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8V5a1 1 0 0 1 1-1h3"/><path d="M16 4h3a1 1 0 0 1 1 1v3"/><path d="M20 16v3a1 1 0 0 1-1 1h-3"/><path d="M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M7 12h10"/><path d="M12 7v10"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v4"/><path d="M17 3v4"/><path d="M4 8h16"/><path d="M5 5h14a1 1 0 0 1 1 1v14H4V6a1 1 0 0 1 1-1z"/><path d="M8 12h3"/><path d="M13 12h3"/><path d="M8 16h3"/></svg>',
    map: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18l-6 3V6l6-3 6 3 6-3v15l-6 3-6-3z"/><path d="M9 3v15"/><path d="M15 6v15"/></svg>',
    tool: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0 5 5L11 20l-4-4 8.7-8.7z"/><path d="M7 16l-3 3 1 1 3-3"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4c-8 0-14 5-14 12 0 2 1 3 1 3s1-1 3-1c7 0 10-6 10-14z"/><path d="M4 20c4-7 9-9 14-12"/></svg>',
    camera: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h4l2-3h4l2 3h4v13H4z"/><circle cx="12" cy="13" r="4"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>'
  };
  const brandLogo = `
    <svg class="brand-logo" viewBox="0 0 58 58" aria-hidden="true">
      <defs>
        <linearGradient id="brandLogoGradient" x1="8" y1="6" x2="50" y2="52" gradientUnits="userSpaceOnUse">
          <stop stop-color="#d7a268"/>
          <stop offset=".55" stop-color="#8fa66a"/>
          <stop offset="1" stop-color="#355f47"/>
        </linearGradient>
        <linearGradient id="brandLogoCore" x1="17" y1="12" x2="42" y2="48" gradientUnits="userSpaceOnUse">
          <stop stop-color="#244638"/>
          <stop offset="1" stop-color="#0d241d"/>
        </linearGradient>
      </defs>
      <path class="brand-logo-field" d="M29 3.8c11.8 0 21.5 8.8 22.7 20.2 1.5 14.6-8.4 25.9-22.7 30.1C14.7 49.9 4.8 38.6 6.3 24 7.5 12.6 17.2 3.8 29 3.8z"/>
      <path class="brand-logo-core" d="M29 8.7c9.2 0 16.8 6.8 17.7 15.8 1.1 11.4-6.5 19.7-17.7 23.3-11.2-3.6-18.8-11.9-17.7-23.3.9-9 8.5-15.8 17.7-15.8z"/>
      <path class="brand-logo-ring" d="M15.8 30.6c4.3 8.4 9.8 12 13.2 13.4 3.4-1.4 8.9-5 13.2-13.4"/>
      <path class="brand-logo-roof" d="M15.8 27.8c6-7.6 14-11.1 26.4-10.3"/>
      <path class="brand-logo-eave" d="M20.6 27.9h18.8"/>
      <path class="brand-logo-leaf" d="M18.7 36.8c11.4.3 18.9-5.6 22.2-16.5-11.8.1-19.4 5.6-22.2 16.5z"/>
      <path class="brand-logo-vein" d="M19 36.6c5.9-6.2 11.8-9.9 19.8-13.6"/>
      <path class="brand-logo-branch" d="M23.4 32.1c2.8.4 5.4.2 7.8-.7"/>
      <path class="brand-logo-branch" d="M28.5 28.7c2.1.2 4.2-.1 6.3-.9"/>
      <circle class="brand-logo-track" cx="37.8" cy="38.9" r="2.05"/>
      <circle class="brand-logo-track" cx="43.4" cy="35.3" r="1.45"/>
      <circle class="brand-logo-track" cx="44.2" cy="41.7" r="1.25"/>
      <path class="brand-logo-ground" d="M17.5 41.7c4.7 2.8 8.5 4 11.5 4 3 0 6.8-1.2 11.5-4"/>
    </svg>`;

  function link(url) {
    return root + url;
  }

  function header() {
    return `
      <header class="site-header" data-header>
        <a class="brand" href="${link("index.html")}" aria-label="${config.brand.name} home">
          <span class="brand-mark">${brandLogo}</span>
          <span class="brand-copy"><strong>${config.brand.shortName}</strong><small>Wildlife coordination</small></span>
        </a>
        <nav class="desktop-nav" aria-label="Primary navigation">
          <a href="${link("index.html")}">Home</a>
          <div class="nav-group">
            <button type="button" aria-expanded="false">Services</button>
            <div class="nav-dropdown">
              <a href="${link("services.html")}"><span>${icons.map}</span>All Services</a>
              ${config.services.map((item) => `<a href="${link(item.url)}"><span>${icons[item.icon]}</span>${item.title}</a>`).join("")}
            </div>
          </div>
          <a href="${link("about.html")}">About</a>
          <a href="${link("contact.html")}">Contact</a>
        </nav>
        <a class="header-call" href="${config.brand.phoneHref}">${config.brand.phone}</a>
        <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" data-menu-open>${icons.menu}</button>
      </header>
      <div class="mobile-menu" data-menu aria-hidden="true">
        <div class="mobile-menu-panel">
          <button class="menu-close" type="button" aria-label="Close menu" data-menu-close>${icons.close}</button>
          <nav class="mobile-menu-main" aria-label="Main mobile navigation">
            <span class="mobile-menu-label">Main pages</span>
            <a href="${link("index.html")}">Home</a>
            <a href="${link("about.html")}">About</a>
            <a href="${link("contact.html")}">Contact</a>
          </nav>
          <nav class="mobile-menu-services" aria-label="Mobile service navigation">
            <span class="mobile-menu-label">Service groups</span>
            <a class="mobile-menu-all" href="${link("services.html")}">All Services</a>
            ${config.services.map((item) => `<a href="${link(item.url)}">${item.title}</a>`).join("")}
          </nav>
          <a class="btn btn-primary" href="${config.brand.phoneHref}">${config.cta.secondary}</a>
        </div>
      </div>`;
  }

  function footer() {
    return `
      <footer class="site-footer">
        <div class="footer-grid">
          <div class="footer-about">
            <a class="brand footer-brand" href="${link("index.html")}"><span class="brand-mark">${brandLogo}</span><span class="brand-copy"><strong>${config.brand.shortName}</strong><small>${config.brand.tagline}</small></span></a>
            <p class="footer-intro">${config.footerIntro}</p>
            <ul class="footer-notes">
              ${config.footerNotes.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </div>
          <div class="footer-links">
            <h2>Service Groups</h2>
            ${config.services.map((item) => `<a href="${link(item.url)}">${item.title}</a>`).join("")}
          </div>
          <div class="footer-links footer-legal">
            <h2>Legal</h2>
            ${config.legalLinks.map((item) => `<a href="${link(item.url)}">${item.label}</a>`).join("")}
          </div>
          <div class="footer-contact">
            <h2>Contact</h2>
            <a href="${config.brand.phoneHref}">${config.brand.phone}</a>
            <a href="${config.brand.emailHref}">${config.brand.email}</a>
            <p>${config.brand.hours}</p>
            <p>${config.brand.serviceArea}</p>
          </div>
        </div>
        <div class="footer-disclaimer">
          <p>${config.footerDisclaimer}</p>
        </div>
        <div class="footer-bottom">
          <span>&copy; ${new Date().getFullYear()} ${config.brand.name}</span>
          <span>Free homeowner intake and provider connection service.</span>
        </div>
      </footer>`;
  }

  function cookieBanner() {
    return `
      <aside class="cookie-banner" data-cookie-banner aria-label="Cookie notice">
        <div class="cookie-copy">
          <strong>Cookie Notice</strong>
          <p>We use essential cookies to keep this site working and may use optional cookies to understand visits and improve intake forms.</p>
          <a href="${link("legal/cookies.html")}">Cookie Policy</a>
        </div>
        <div class="cookie-actions">
          <button class="cookie-btn cookie-btn-ghost" type="button" data-cookie-choice="declined">Decline</button>
          <button class="cookie-btn cookie-btn-primary" type="button" data-cookie-choice="accepted">Accept</button>
        </div>
      </aside>`;
  }

  function pageLoader() {
    return `
      <div class="page-loader" data-page-loader aria-hidden="true">
        <div class="page-loader-card">
          <span class="page-loader-mark">${brandLogo}</span>
          <span class="page-loader-ring" aria-hidden="true"></span>
          <strong>Loading</strong>
        </div>
      </div>`;
  }

  function mobileFab() {
    return `
      <a class="mobile-fab" href="${config.brand.phoneHref}" aria-label="Call intake" data-mobile-fab>
        <span>${icons.phone}</span>
        <strong>Call</strong>
      </a>`;
  }

  document.querySelectorAll("[data-site-header]").forEach((node) => (node.innerHTML = header()));
  document.querySelectorAll("[data-site-footer]").forEach((node) => (node.innerHTML = footer()));
  document.body.insertAdjacentHTML("beforeend", pageLoader());
  document.body.insertAdjacentHTML("beforeend", mobileFab());
  document.querySelectorAll("[data-icon]").forEach((node) => {
    node.innerHTML = icons[node.dataset.icon] || icons.check;
  });
  document.querySelectorAll("[data-year]").forEach((node) => (node.textContent = new Date().getFullYear()));

  const cookieKey = "fieldHabitatCookieConsent";
  const cookieChoice = localStorage.getItem(cookieKey);
  if (!cookieChoice) {
    document.body.insertAdjacentHTML("beforeend", cookieBanner());
    requestAnimationFrame(() => {
      const banner = document.querySelector("[data-cookie-banner]");
      banner && banner.classList.add("is-visible");
    });
  }
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-cookie-choice]");
    if (!button) return;
    localStorage.setItem(cookieKey, button.dataset.cookieChoice);
    const banner = document.querySelector("[data-cookie-banner]");
    banner && banner.classList.remove("is-visible");
    setTimeout(() => banner && banner.remove(), 260);
  });

  const loader = document.querySelector("[data-page-loader]");
  function showPageLoader() {
    if (!loader) return;
    loader.classList.add("is-visible");
    loader.setAttribute("aria-hidden", "false");
  }
  function hidePageLoader() {
    if (!loader) return;
    loader.classList.remove("is-visible");
    loader.setAttribute("aria-hidden", "true");
  }
  window.addEventListener("pageshow", hidePageLoader);
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event.target.closest("a[href]");
    if (!anchor) return;
    const href = anchor.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("javascript:")) return;
    if (anchor.target && anchor.target !== "_self") return;
    if (anchor.hasAttribute("download")) return;
    let url;
    try {
      url = new URL(href, window.location.href);
    } catch (_) {
      return;
    }
    if (url.origin !== window.location.origin) return;
    if (url.pathname === window.location.pathname && url.hash) return;
    showPageLoader();
  });

  const headerNode = document.querySelector("[data-header]");
  const syncHeader = () => headerNode && headerNode.classList.toggle("is-solid", window.scrollY > 24);
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  const mobileFabNode = document.querySelector("[data-mobile-fab]");
  const syncMobileFab = () => {
    if (!mobileFabNode) return;
    const show = window.matchMedia("(max-width: 760px)").matches && window.scrollY > 180;
    mobileFabNode.classList.toggle("is-visible", show);
  };
  syncMobileFab();
  window.addEventListener("scroll", syncMobileFab, { passive: true });
  window.addEventListener("resize", syncMobileFab);

  const menu = document.querySelector("[data-menu]");
  const openBtn = document.querySelector("[data-menu-open]");
  const closeBtn = document.querySelector("[data-menu-close]");
  function setMenu(open) {
    if (!menu || !openBtn) return;
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    openBtn.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-locked", open);
  }
  openBtn && openBtn.addEventListener("click", () => setMenu(true));
  headerNode && headerNode.addEventListener("click", (event) => {
    if (window.innerWidth > 900) return;
    if (event.clientX < window.innerWidth - 88 || event.clientY > 78) return;
    setMenu(true);
  });
  closeBtn && closeBtn.addEventListener("click", () => setMenu(false));
  menu && menu.addEventListener("click", (event) => {
    if (event.target.matches("a") || event.target === menu) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });

  document.querySelectorAll(".faq button").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const expanded = item.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(expanded));
    });
  });

  const form = document.querySelector("[data-contact-form]");
  const modal = document.querySelector("[data-modal]");
  form && form.addEventListener("submit", (event) => {
    event.preventDefault();
    modal && modal.classList.add("is-open");
    document.body.classList.add("modal-locked");
  });
  document.querySelectorAll("[data-modal-close]").forEach((button) => {
    button.addEventListener("click", () => {
      modal && modal.classList.remove("is-open");
      document.body.classList.remove("modal-locked");
    });
  });

  const observer = "IntersectionObserver" in window && new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((node) => observer ? observer.observe(node) : node.classList.add("is-visible"));
})();
