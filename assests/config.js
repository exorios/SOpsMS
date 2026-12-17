/**
 * GLOBAL PRODUCT CONFIGURATION
 * Edit values here once to update the product name, school name,
 * version, metadata, and references across ALL 13 pages.
 */
window.SITE_CONFIG = {
  // Naming (Subject to change — update here only)
  productName: "School Operations & Management System",
  productShortName: "SOpsMS",
  productCode: "TrueLMS-Ops",
  schoolName: "Reference Partner School",
  organizationName: "Edriot Labs",

  // Document Control
  version: "v0.1 (Full Product Baseline)",
  status: "Active Product Specification — Pre-Engineering",
  lastUpdated: "December 2026",
  baseUrl: "/SOpsMS",

  // Tagline & Reference Profile
  tagline: "Phone-first, low-friction school operations designed around real-world workflows, explicit authority, and trustworthy records.",
  referenceProfile: "Single Campus · Nursery to Class 8 · ~500 Learners · Daily Homework · Student Fee Operations",

  // Product & Leadership Review Lenses (from Lifecycle Spec)
  team: [
    { name: "Bai Lu", role: "CEO, Strategy & Capital", lens: "School value, adoption, sustainability, product boundary" },
    { name: "Lu Xueqi", role: "0-to-1 & Validation", lens: "Real-world learning, speed, first-school experiments" },
    { name: "Ria", role: "Product & Business Analysis", lens: "User journeys, requirements, completeness, acceptance" },
    { name: "Lu Si", role: "Data & Economics", lens: "Volume, operating cost, pricing and evidence" },
    { name: "Luna", role: "Product Engineering & UX", lens: "Interaction model, data concepts, mobile-first usability" },
    { name: "Ela", role: "TPM, Systems & Security", lens: "Access control, dependencies, lifecycle, resilience" },
    { name: "Jess", role: "Delivery & Operations", lens: "Process sequencing, ownership, calendar and execution" },
    { name: "Lila", role: "Product Documentation & Synthesis", lens: "Coherence, decision tracking, living documentation" }
  ],

  // Master Artifact Registry (drives navigation & landing page cards)
  artifacts: [
    {
      id: "home",
      title: "Overview",
      shortTitle: "Overview",
      file: "index.html",
      owner: "Product Leadership",
      timing: "Living HQ",
      category: "HQ",
      summary: "Executive overview, product direction, scope boundaries, and artifact map."
    },
    {
      id: "brd",
      title: "Business Requirements Document (BRD)",
      shortTitle: "1. BRD",
      file: "brd.html",
      owner: "Business Analyst / Project Manager",
      timing: "Upfront before delivery",
      category: "Strategy",
      summary: "The business problem, measurable objectives, expected outcomes, high-level scope, and commercial justification."
    },
    {
      id: "prd",
      title: "Product Requirements Document (PRD)",
      shortTitle: "2. PRD",
      file: "prd.html",
      owner: "Product Manager",
      timing: "Before sprint planning or build",
      category: "Strategy",
      summary: "Product vision, release scope, core capabilities, user/system requirements, and success metrics."
    },
    {
      id: "stakeholders",
      title: "Stakeholder & User Analysis",
      shortTitle: "3. Stakeholders",
      file: "stakeholders.html",
      owner: "PM / BA / UX",
      timing: "Early discovery & evolving",
      category: "Discovery & UX",
      summary: "Who is affected or involved, their roles, needs, pain points, influence, and sign-off responsibilities."
    },
    {
      id: "user-journeys",
      title: "User Journeys",
      shortTitle: "4. User Journeys",
      file: "user-journeys.html",
      owner: "UX / Product Designer / PM",
      timing: "During design and scoping",
      category: "Discovery & UX",
      summary: "End-to-end flows showing how people interact with the product across touchpoints, states, and emotions."
    },
    {
      id: "use-cases",
      title: "Use Cases",
      shortTitle: "5. Use Cases",
      file: "use-cases.html",
      owner: "BA / Systems Analyst / PM",
      timing: "Specifying complex workflows",
      category: "Behavior & Logic",
      summary: "Detailed actor-system interactions, preconditions, main paths, alternate flows, and edge/failure scenarios."
    },
    {
      id: "process-models",
      title: "Process Models",
      shortTitle: "6. Process Models",
      file: "process-models.html",
      owner: "BA / Operations Lead",
      timing: "Before automating workflows",
      category: "Behavior & Logic",
      summary: "How real-world operations work—steps, handoffs, SO-01 to SO-20 lifecycle inventory, and visual process flows."
    },
    {
      id: "functional-requirements",
      title: "Functional Requirements",
      shortTitle: "7. Functional Reqs",
      file: "functional-requirements.html",
      owner: "PM / BA / Tech Lead",
      timing: "Feeds specs, backlog & QA",
      category: "Behavior & Logic",
      summary: "Concrete behaviors, features, inputs/outputs, and capabilities the product must provide."
    },
    {
      id: "business-rules",
      title: "Business Rules",
      shortTitle: "8. Business Rules",
      file: "business-rules.html",
      owner: "Domain SME / BA / PM",
      timing: "Explicit across product lifecycle",
      category: "Behavior & Logic",
      summary: "Policies, regulatory constraints, thresholds, delegation limits, and deterministic decision logic."
    },
    {
      id: "nfr",
      title: "Non-Functional Requirements",
      shortTitle: "9. Non-Functional Reqs",
      file: "nfr.html",
      owner: "Architect / Security / SRE / PM",
      timing: "Alongside functional specs",
      category: "Quality & Delivery",
      summary: "Quality attributes: mobile usability, tenant isolation, privacy, connectivity resilience, auditability, and localization."
    },
    {
      id: "user-stories",
      title: "User Stories & Acceptance Criteria",
      shortTitle: "10. User Stories",
      file: "user-stories.html",
      owner: "Product Owner / PM / QA",
      timing: "Iterative during sprints",
      category: "Quality & Delivery",
      summary: "Complete Epics A–M backlog with stable IDs, MoSCoW priorities, and testable pass/fail acceptance criteria."
    },
    {
      id: "roadmap",
      title: "Product Roadmap",
      shortTitle: "11. Roadmap",
      file: "roadmap.html",
      owner: "Product Manager / Leadership",
      timing: "Reviewed quarterly / per release",
      category: "Planning & Governance",
      summary: "Phased direction, themes, priorities, sequencing logic, V0.1 foundation, and deferred capabilities."
    },
    {
      id: "risks-assumptions",
      title: "Product Risks & Assumptions",
      shortTitle: "12. Risks & Assumptions",
      file: "risks-assumptions.html",
      owner: "PM / Tech Lead / BA",
      timing: "Living log from discovery to launch",
      category: "Planning & Governance",
      summary: "Evidence classes, unverified beliefs, open decisions register (OQ-01–OQ-14), and mitigation/validation plans."
    }
  ]
};
