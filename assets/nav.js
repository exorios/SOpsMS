/**
 * Shared Navigation, Global Variable Binding & Layout Injector
 * Supports clean root URL (./) and folder-based pages (prd/ -> .../SOpsMS/prd/)
 */
(function () {
  const cfg = window.SITE_CONFIG || {
    productName: "School Operations & Management System",
    productShortName: "SOpsMS",
    ventureLabel: "Venture Product HQ · PM / PO / BA Baseline",
    schoolName: "Reference Partner School",
    organizationName: "Edriot Labs",
    version: "v0.1 · Product & Governance Baseline",
    status: "Stakeholder-Ready Product Baseline (Pre-Engineering)",
    lastUpdated: "December 2026",
    referenceProfile: "1 Campus · Nursery to Class 8 · ~500 Learners",
    tagline: "Phone-first, low-friction school operations designed around real-world school workflows, explicit authority, and trustworthy records.",
    artifacts: [
      { id: "home", title: "Venture Overview", shortTitle: "Overview", slug: "", category: "HQ" },
      { id: "brd", title: "Business Requirements Document (BRD)", shortTitle: "1. BRD", slug: "brd/", category: "Strategy" },
      { id: "prd", title: "Product Requirements Document (PRD)", shortTitle: "2. PRD", slug: "prd/", category: "Strategy" },
      { id: "stakeholders", title: "Stakeholder & User Analysis", shortTitle: "3. Stakeholders", slug: "stakeholders/", category: "Discovery & UX" },
      { id: "user-journeys", title: "User Journeys", shortTitle: "4. User Journeys", slug: "user-journeys/", category: "Discovery & UX" },
      { id: "use-cases", title: "Use Cases", shortTitle: "5. Use Cases", slug: "use-cases/", category: "Behavior & Logic" },
      { id: "process-models", title: "Process Models", shortTitle: "6. Process Models", slug: "process-models/", category: "Behavior & Logic" },
      { id: "functional-requirements", title: "Functional Requirements", shortTitle: "7. Functional Reqs", slug: "functional-requirements/", category: "Behavior & Logic" },
      { id: "business-rules", title: "Business Rules", shortTitle: "8. Business Rules", slug: "business-rules/", category: "Behavior & Logic" },
      { id: "nfr", title: "Non-Functional Requirements", shortTitle: "9. Non-Functional Reqs", slug: "nfr/", category: "Quality & Delivery" },
      { id: "user-stories", title: "User Stories & Acceptance Criteria", shortTitle: "10. User Stories", slug: "user-stories/", category: "Quality & Delivery" },
      { id: "roadmap", title: "Product Roadmap", shortTitle: "11. Roadmap", slug: "roadmap/", category: "Planning & Governance" },
      { id: "risks-assumptions", title: "Product Risks & Assumptions", shortTitle: "12. Risks & Assumptions", slug: "risks-assumptions/", category: "Planning & Governance" }
    ]
  };

  const pageId = document.body.dataset.page || "home";
  const isSubpage = pageId !== "home";
  const assetPrefix = isSubpage ? "../" : "./";
  const rootHref = isSubpage ? "../" : "./";
  const currentArtifact = cfg.artifacts.find(a => a.id === pageId) || cfg.artifacts[0];

  function resolveHref(item) {
    if (item.id === "home") return rootHref;
    const folder = item.slug || (item.file ? item.file.replace(/\.html$/, "/") : "");
    return isSubpage ? `../${folder}` : folder;
  }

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
      navHtml += `<a class="nav-link ${active}" href="${resolveHref(item)}">${item.shortTitle}</a>`;
    });
  });

  const sidebarEl = document.getElementById("site-sidebar");
  if (sidebarEl) {
    sidebarEl.innerHTML = `
      <div class="brand-box">
        <span class="brand-code">${cfg.productShortName}</span>
        <h1 class="brand-title">${cfg.productName}</h1>
        <p class="brand-sub">${cfg.ventureLabel || cfg.version}</p>
        <p class="brand-sub"><strong>School:</strong> ${cfg.schoolName}</p>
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
          <a href="${rootHref}">${cfg.productShortName}</a>
          ${pageId !== "home" ? ` / <strong>${currentArtifact.title}</strong>` : ` / <strong>Venture HQ</strong>`}
        </div>
      </div>
      <div class="meta-pill">${cfg.status}</div>
    `;
  }

  const footerEl = document.getElementById("site-footer");
  if (footerEl) {
    footerEl.innerHTML = `
      <span><strong>${cfg.productName} (${cfg.productShortName})</strong> · ${cfg.organizationName}</span>
      <span>${cfg.partnerContext || ""} · Updated ${cfg.lastUpdated}</span>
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

  document.querySelectorAll("link[rel='stylesheet']").forEach(link => {
    const href = link.getAttribute("href");
    if (href && href.startsWith("assets/") && isSubpage) {
      link.setAttribute("href", assetPrefix + href);
    }
  });
})();