/**
 * GLOBAL VENTURE & PRODUCT CONFIGURATION
 * Single source of truth for naming, partner/school labels, version,
 * review lenses, and artifact routing across all pages.
 */
window.SITE_CONFIG = {
  // Naming & Venture Identity (Edit once — updates across the site)
  productName: "School Operations & Management System",
  productShortName: "SOpsMS",
  productCode: "TrueLMS-Ops",
  ventureLabel: "Venture Product HQ · PM / PO / BA Baseline",
  partnerContext: "External Partner & First-School Validation Track",
  schoolName: "Reference Partner School",
  organizationName: "Edriot Labs",

  // Document Control
  version: "v0.1 · Product & Governance Baseline",
  status: "Stakeholder-Ready Product Baseline (Pre-Engineering)",
  lastUpdated: "December 2026",

  // Executive Positioning
  tagline: "Phone-first, low-friction school operations designed around real-world school workflows, explicit authority, and trustworthy records.",
  referenceProfile: "1 Campus · Nursery to Class 8 · ~500 Learners · Daily Homework · Student Fee Operations",

  // Specialist Review Lenses
  team: [
  //  { name: "Bai Lu", role: "CEO, Strategy & Capital", lens: "School value, adoption, sustainability, product boundary" },
  //  { name: "Lu Xueqi", role: "0-to-1 & Validation", lens: "Real-world learning, speed, first-school experiments" },
  //  { name: "Ria", role: "Product & Business Analysis", lens: "User journeys, requirements, completeness, acceptance" },
   // { name: "Lu Si", role: "Data & Economics", lens: "Volume, operating cost, pricing and evidence" },
   // { name: "Luna", role: "Product Engineering & UX", lens: "Interaction model, data concepts, mobile-first usability" },
   // { name: "Ela", role: "TPM, Systems & Security", lens: "Access control, dependencies, lifecycle, resilience" },
   // { name: "Jess", role: "Delivery & Operations", lens: "Process sequencing, ownership, calendar and execution" },
   // { name: "Lila", role: "Product Documentation & Synthesis", lens: "Coherence, decision tracking, living documentation" }
  ],

  // Master Artifact Registry (Clean folder slugs)
  artifacts: [
    { id: "home", title: "Venture Overview", shortTitle: "Overview", slug: "", owner: "PM / PO / BA & Leadership", timing: "Living HQ", category: "HQ", summary: "Executive thesis, operational model, visual explainers, scope boundaries, and full 12-artifact index." },
    { id: "brd", title: "Business Requirements Document (BRD)", shortTitle: "1. BRD", slug: "brd/", owner: "Business Analyst / Project Manager", timing: "Upfront before delivery", category: "Strategy", summary: "Business problem, measurable outcomes, high-level scope, and commercial/partner justification." },
    { id: "prd", title: "Product Requirements Document (PRD)", shortTitle: "2. PRD", slug: "prd/", owner: "Product Manager", timing: "Before build / release planning", category: "Strategy", summary: "Product vision, design principles, V0.1 vs. V1.0 scope, core capabilities, and success metrics." },
    { id: "stakeholders", title: "Stakeholder & User Analysis", shortTitle: "3. Stakeholders", slug: "stakeholders/", owner: "PM / BA / UX", timing: "Discovery & scope evolution", category: "Discovery & UX", summary: "Roles, needs, pain points, authority/influence, and overlapping social identities." },
    { id: "user-journeys", title: "User Journeys", shortTitle: "4. User Journeys", slug: "user-journeys/", owner: "UX / Product Designer / PM", timing: "Design & workflow scoping", category: "Discovery & UX", summary: "End-to-end phone-first user flows across touchpoints, states, and emotional moments." },
    { id: "use-cases", title: "Use Cases", shortTitle: "5. Use Cases", slug: "use-cases/", owner: "BA / Systems Analyst / PM", timing: "Complex workflow specification", category: "Behavior & Logic", summary: "Preconditions, main flows, alternate paths, and failure/exception handling." },
    { id: "process-models", title: "Process Models", shortTitle: "6. Process Models", slug: "process-models/", owner: "BA / Operations Lead", timing: "Before workflow automation", category: "Behavior & Logic", summary: "Multi-dimensional classification, visual diagrams, and SO-01 to SO-20 lifecycle inventory." },
    { id: "functional-requirements", title: "Functional Requirements", shortTitle: "7. Functional Reqs", slug: "functional-requirements/", owner: "PM / BA / Lead", timing: "Specs, backlog & QA alignment", category: "Behavior & Logic", summary: "Concrete capabilities, inputs, outputs, and operational behaviors required by the product." },
    { id: "business-rules", title: "Business Rules", shortTitle: "8. Business Rules", slug: "business-rules/", owner: "Domain SME / BA / PM", timing: "Explicit across lifecycle", category: "Behavior & Logic", summary: "Deterministic rules for authority, delegation, affiliations, corrections, fees, and safeguarding." },
    { id: "nfr", title: "Non-Functional Requirements", shortTitle: "9. Non-Functional Reqs", slug: "nfr/", owner: "Security / Ops / PM", timing: "Alongside functional specs", category: "Quality & Delivery", summary: "Mobile speed, tenant isolation, context clarity, connectivity resilience, privacy, and auditability." },
    { id: "user-stories", title: "User Stories & Acceptance Criteria", shortTitle: "10. User Stories", slug: "user-stories/", owner: "Product Owner / PM / QA", timing: "Iterative release & QA", category: "Quality & Delivery", summary: "Filterable Epics A–M and NFR stories with MoSCoW priorities and testable acceptance criteria." },
    { id: "roadmap", title: "Product Roadmap", shortTitle: "11. Roadmap", slug: "roadmap/", owner: "Product Manager / Leadership", timing: "Quarterly / per release", category: "Planning & Governance", summary: "Phased discovery-to-rollout sequence, V0.1 foundation, and explicitly deferred tracks." },
    { id: "risks-assumptions", title: "Product Risks & Assumptions", shortTitle: "12. Risks & Assumptions", slug: "risks-assumptions/", owner: "PM / Lead / BA", timing: "Living governance log", category: "Planning & Governance", summary: "Evidence classes, key risk/assumption mitigations, open decisions (OQ-01–OQ-14), and readiness bar." }
  ]
};