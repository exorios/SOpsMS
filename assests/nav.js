/**
 * Shared Navigation, Global Variable Binding & Layout Injector
 */
(function () {
  const cfg = window.SITE_CONFIG || {
    productName: "School Operations & Management System",
    productShortName: "SOpsMS",
    schoolName: "Reference Partner School",
    organizationName: "Edriot Labs",
    version: "v0.1 (Full Product Baseline)",
    status: "Active Product Specification — Pre-Engineering",
    lastUpdated: "December 2026",
    referenceProfile: "Single Campus · Nursery to Class 8 · ~500 Learners",
    tagline: "Phone-first, low-friction school operations designed around real-world workflows, explicit authority, and trustworthy records.",
    artifacts: [
      { id: "home", title: "Overview", shortTitle: "Overview", file: "index.html", category: "HQ" },
      { id: "brd", title: "Business Requirements Document (BRD)", shortTitle: "1. BRD", file: "brd.html", category: "Strategy" },
      { id: "prd", title: "Product Requirements Document (PRD)", shortTitle: "2. PRD", file: "prd.html", category: "Strategy" },
      { id: "stakeholders", title: "Stakeholder & User Analysis", shortTitle: "3. Stakeholders", file: "stakeholders.html", category: "Discovery & UX" },
      { id: "user-journeys", title: "User Journeys", shortTitle: "4. User Journeys", file: "user-journeys.html", category: "Discovery & UX" }
    ]
  };

  const pageId = document.body.dataset.page || "home";
  const currentArtifact = cfg.artifacts.find(a => a.id === pageId) || cfg.artifacts[0];

  document.title = pageId === "home"
    ? `${cfg.productShortName} — ${cfg.productName}`
    : `${currentArtifact.title} | ${cfg.productShortName}`;

  const categories = ["HQ", "Strategy", "Discovery & UX", "Behavior & Logic", "Quality & Delivery", "Planning & Governance"];
  let navHtml = "";
  categories.forEach(cat => {
    const items = (cfg.artifacts || []).filter(a => a.category === cat);
    if (!items.length) return;
    navHtml += `<div class="nav-group-label">${cat}</div>`;
    items.forEach(item => {
      const active = item.id === pageId ? "active" : "";
      navHtml += `<a class="nav-link ${active}" href="${item.file}">${item.shortTitle}</a>`;
    });
  });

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

  const footerEl = document.getElementById("site-footer");
  if (footerEl) {
    footerEl.innerHTML = `
      <span><strong>${cfg.productName} (${cfg.productShortName})</strong> · ${cfg.organizationName}</span>
      <span>Reference: ${cfg.schoolName} · Updated ${cfg.lastUpdated}</span>
    `;
  }

  const toggleBtn = document.getElementById("menu-toggle");
  if (toggleBtn && sidebarEl) {
    toggleBtn.addEventListener("click", () => sidebarEl.classList.toggle("open"));
  }

  document.querySelectorAll("[data-config]").forEach(el => {
    const key = el.getAttribute("data-config");
    if (cfg[key] !== undefined) {
      el.textContent = cfg[key];
    }
  });
})();
