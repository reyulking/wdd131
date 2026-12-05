const categories = [
  { key: "all", label: "All services" },
  { key: "start", label: "Getting started" },
  { key: "certification", label: "Certification" },
  { key: "improvement", label: "Improvement" }
];

const icons = {
  start: "icon-start.svg",
  certification: "icon-iso.svg",
  improvement: "icon-improve.svg"
};

const services = [
  {
    title: "Free Initial Consultation",
    category: "start",
    duration: "60 minutes",
    summary: "A no-obligation conversation about your goals, your current processes and the best first step for your business.",
    deliverables: ["Review of your current situation", "Recommended starting point", "Clear next steps and a rough timeline"]
  },
  {
    title: "QMS Design and Documentation",
    category: "start",
    duration: "4 to 10 weeks",
    summary: "Build a lean quality management system that fits how your business really works, with only the documents you need.",
    deliverables: ["Process map of your key activities", "Quality policy and measurable objectives", "Simple procedures, forms and records"]
  },
  {
    title: "QMS Gap Assessment",
    category: "certification",
    duration: "1 to 2 weeks",
    summary: "Compare your current practices with ISO 9001 requirements and see exactly what is missing.",
    deliverables: ["Prioritized gap report", "Strengths you can keep", "Action plan with owners and dates"]
  },
  {
    title: "ISO 9001 Certification Readiness",
    category: "certification",
    duration: "6 to 16 weeks",
    summary: "A guided path from your first meeting to audit day, so you walk into your certification audit with confidence.",
    deliverables: ["Step-by-step readiness roadmap", "Internal audit and management review support", "Mock certification audit", "Help responding to audit findings"]
  },
  {
    title: "ISO 9001:2026 Transition Support",
    category: "certification",
    duration: "2 to 6 weeks",
    summary: "Already certified to ISO 9001:2015? Plan your move to the 2026 edition before the 30 September 2029 deadline.",
    deliverables: ["Gap review against ISO 9001:2026", "Updated procedures and records", "Preparation for your transition audit"]
  },
  {
    title: "Internal Auditor Training",
    category: "improvement",
    duration: "2 days",
    summary: "Train your own people to audit the QMS and find improvement opportunities before an external auditor does.",
    deliverables: ["Auditing skills and techniques", "Ready-to-use audit checklists", "Practice audit with feedback"]
  },
  {
    title: "Process Improvement Review",
    category: "improvement",
    duration: "2 to 4 weeks",
    summary: "Find waste, delays and repeat problems in your operations, then fix them at the root cause.",
    deliverables: ["Root-cause analysis of recurring issues", "Corrective action plan", "Recommended performance indicators"]
  }
];

const filterBar = document.querySelector("#filter-bar");
const serviceList = document.querySelector("#service-list");
const resultCount = document.querySelector("#result-count");

function getSavedCategory() {
  const saved = localStorage.getItem("serviceFilter");
  const isValid = categories.some(category => category.key === saved);
  return isValid ? saved : "all";
}

function renderFilters(activeKey) {
  filterBar.innerHTML = categories.map(category => `
    <button type="button" class="filter-btn" data-category="${category.key}" aria-pressed="${category.key === activeKey}">${category.label}</button>`
  ).join("");
}

function buildCard(service) {
  const label = categories.find(category => category.key === service.category).label;
  const items = service.deliverables.map(item => `<li>${item}</li>`).join("");
  return `
    <article class="card">
      <img src="images/${icons[service.category]}" alt="" width="96" height="96" loading="lazy">
      <p class="tag">${label}</p>
      <h2>${service.title}</h2>
      <p class="meta">Typical duration: ${service.duration}</p>
      <p>${service.summary}</p>
      <details>
        <summary>What you get</summary>
        <ul>${items}</ul>
      </details>
      <a class="btn" href="contact.html?service=${encodeURIComponent(service.title)}">Ask about this service</a>
    </article>`;
}

function renderServices(activeKey) {
  const visible = activeKey === "all"
    ? services
    : services.filter(service => service.category === activeKey);
  serviceList.innerHTML = visible.map(buildCard).join("");
  const noun = visible.length === 1 ? "service" : "services";
  resultCount.textContent = `Showing ${visible.length} of ${services.length} ${noun}`;
}

function handleFilterClick(event) {
  const button = event.target.closest("button[data-category]");
  if (!button) {
    return;
  }
  const key = button.dataset.category;
  localStorage.setItem("serviceFilter", key);
  renderFilters(key);
  renderServices(key);
  filterBar.querySelector(`[data-category="${key}"]`).focus();
}

filterBar.addEventListener("click", handleFilterClick);
const startKey = getSavedCategory();
renderFilters(startKey);
renderServices(startKey);
