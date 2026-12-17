/**
 * Shared Navigation, Global Variable Binding & Layout Injector
 */
(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) return;

  const pageId = document.body.dataset.page || "home";
  const currentArtifact = cfg.artifacts.find(a => a.id === pageId) || cfg.artifacts[0];

  // Update <title> dynamically using global config
  document.title = pageId === "home"
    ? `${cfg.productShortName} — ${cfg.productName}`
    : `${currentArtifact.title} | ${cfg.productShortName}`;

  // Group artifacts by category for sidebar
  const categories = ["HQ", "Strategy", "Discovery & UX", "Behavior & Logic", "Quality & Delivery", "Planning & Governance"];
  let navHtml = "";
  categories.forEach(cat => {
    const items = cfg.artifacts.filter(a => a.category === cat);
    if (!items.length) return;
    navHtml += `<div class="nav-group-label">${cat}</div>`;
    items.forEach(item => {
      const active = item.id === pageId ? "active" : "";
      navHtml += `<a class="nav-link ${active}" href="${item.file}">${item.shortTitle}</a>`;
    });
  });

  // Inject Sidebar
  const sidebarEl = document.getElementById("site-sidebar");
  if (sidebarEl) {
    sidebarEl.innerHTML = `
      <div class="brand-box">
        <span class="brand-code">${cfg.productShortName}</span>
        <h1 class="brand-title">${cfg.productName}</h1>
        <p class="brand-sub">${cfg.version} · ${cfg.schoolName}</p>
      </div>
      <nav aria-label="Product Artifacts">${navHtml}</nav>
    `;
  }

  // Inject Topbar
  const topbarEl = document.getElementById("site-topbar");
  if (topbarEl) {
    topbarEl.innerHTML = `
      <div class="topbar-left">
        <button class="menu-btn" id="menu-toggle" aria-label="Toggle Menu">☰</button>
        <div class="breadcrumb">
          <a href="index.html">${cfg.productShortName}</a>
          ${pageId !== "home" ? ` / <strong>${currentArtifact.title}</strong>` : ` / <strong>Product HQ</strong>`}
        </div>
      </div>
      <div class="meta-pill">${cfg.status}</div>
    `;
  }

  // Inject Footer
  const footerEl = document.getElementById("site-footer");
  if (footerEl) {
    footerEl.innerHTML = `
      <span><strong>${cfg.productName} (${cfg.productShortName})</strong> · ${cfg.organizationName}</span>
      <span>Reference: ${cfg.schoolName} · Updated ${cfg.lastUpdated}</span>
    `;
  }

  // Mobile Menu Toggle
  const toggleBtn = document.getElementById("menu-toggle");
  if (toggleBtn && sidebarEl) {
    toggleBtn.addEventListener("click", () => sidebarEl.classList.toggle("open"));
  }

  // Bind any data-config="key" placeholders anywhere in page HTML
  document.querySelectorAll("[data-config]").forEach(el => {
    const key = el.getAttribute("data-config");
    if (cfg[key] !== undefined) {
      el.textContent = cfg[key];
    }
  });
})();
