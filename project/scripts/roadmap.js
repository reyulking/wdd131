const steps = [
  { id: 1, title: "Understand your context", detail: "Identify your customers, what they expect, and the risks and opportunities that matter most." },
  { id: 2, title: "Win leadership commitment", detail: "Owners and managers agree on a quality policy and clear, measurable objectives." },
  { id: 3, title: "Map your key processes", detail: "Draw how work flows from customer request to delivery, including who is responsible." },
  { id: 4, title: "Plan for risks and opportunities", detail: "Decide what could go wrong, what could go better, and what you will do about each." },
  { id: 5, title: "Document only what is needed", detail: "Write simple procedures and forms that people will actually use." },
  { id: 6, title: "Train and equip your people", detail: "Make sure everyone knows their role and has the tools and skills to do it well." },
  { id: 7, title: "Run the system and keep records", detail: "Work to your procedures and keep the evidence that shows they are followed." },
  { id: 8, title: "Audit and review", detail: "Complete an internal audit and hold a management review of the results." },
  { id: 9, title: "Fix the findings", detail: "Correct problems and remove their root causes so they do not return." },
  { id: 10, title: "Book your certification audit", detail: "Choose an accredited certification body and schedule your audit." }
];

const sizeBands = [
  { max: 10, baseDays: 8, staffHours: 4 },
  { max: 50, baseDays: 15, staffHours: 6 },
  { max: 200, baseDays: 25, staffHours: 8 },
  { max: Infinity, baseDays: 40, staffHours: 12 }
];

const maturityFactors = { none: 1, some: 0.7, mostly: 0.5 };

const checklist = document.querySelector("#checklist");
const progressBar = document.querySelector("#progress-bar");
const progressText = document.querySelector("#progress-text");
const form = document.querySelector("#estimator-form");
const resultBox = document.querySelector("#estimate-result");

/* ---------- Checklist ---------- */
function getCompleted() {
  const saved = JSON.parse(localStorage.getItem("qmsChecklist")) || [];
  return Array.isArray(saved) ? saved : [];
}

function renderChecklist() {
  const completed = getCompleted();
  checklist.innerHTML = steps.map(step => `
    <li>
      <input type="checkbox" id="step-${step.id}" value="${step.id}" ${completed.includes(step.id) ? "checked" : ""}>
      <label for="step-${step.id}"><strong>Step ${step.id}: ${step.title}</strong><span>${step.detail}</span></label>
    </li>`).join("");
  updateProgress(completed.length);
}

function updateProgress(done) {
  progressBar.value = done;
  if (done === 0) {
    progressText.textContent = `0 of ${steps.length} steps complete. Start with step 1.`;
  } else if (done === steps.length) {
    progressText.textContent = `All ${steps.length} steps complete. You are ready to book your certification audit!`;
  } else {
    progressText.textContent = `${done} of ${steps.length} steps complete.`;
  }
}

function handleCheck(event) {
  if (event.target.type !== "checkbox") {
    return;
  }
  const completed = steps
    .filter(step => document.querySelector(`#step-${step.id}`).checked)
    .map(step => step.id);
  localStorage.setItem("qmsChecklist", JSON.stringify(completed));
  updateProgress(completed.length);
}

/* ---------- Estimator ---------- */
function calculateEstimate({ employees, processes, maturity, goal }) {
  const band = sizeBands.find(item => employees <= item.max);
  let days = band.baseDays + Math.max(0, processes - 5) * 0.5;
  days *= maturityFactors[maturity];
  if (goal === "certification") {
    days += 4;
  }
  const weeks = Math.max(6, Math.ceil(days / 1.5));
  return {
    lowDays: Math.round(days * 0.85),
    highDays: Math.round(days * 1.15),
    weeks,
    staffHours: band.staffHours,
    totalStaffHours: band.staffHours * weeks
  };
}

function showEstimate(inputs) {
  const result = calculateEstimate(inputs);
  const goalText = inputs.goal === "certification" ? "including certification readiness" : "for a working QMS";
  resultBox.innerHTML = `
    <h3>Your estimate ${goalText}</h3>
    <ul>
      <li><strong>Consulting time:</strong> about ${result.lowDays} to ${result.highDays} days</li>
      <li><strong>Project length:</strong> about ${result.weeks} weeks</li>
      <li><strong>Your team's time:</strong> about ${result.staffHours} hours per week (around ${result.totalStaffHours} hours in total)</li>
    </ul>
    <p>This is an indicative estimate only. Certification body audit fees are separate and quoted by the certification body you choose.</p>
    <p><a class="btn" href="contact.html?service=${encodeURIComponent("Free Initial Consultation")}">Confirm it in a free consultation</a></p>`;
}

function showError(message) {
  resultBox.innerHTML = `<p class="error" role="alert">${message}</p>`;
}

function handleSubmit(event) {
  event.preventDefault();
  const inputs = {
    employees: Number(form.employees.value),
    processes: Number(form.processes.value),
    maturity: form.maturity.value,
    goal: form.goal.value
  };
  if (!inputs.employees || inputs.employees < 1) {
    showError("Please enter the number of employees (1 or more).");
  } else if (!inputs.processes || inputs.processes < 1 || inputs.processes > 30) {
    showError("Please enter between 1 and 30 key processes.");
  } else if (!inputs.maturity || !inputs.goal) {
    showError("Please answer all four questions.");
  } else {
    localStorage.setItem("qmsEstimate", JSON.stringify(inputs));
    showEstimate(inputs);
  }
}

function restoreEstimate() {
  const saved = JSON.parse(localStorage.getItem("qmsEstimate"));
  if (!saved) {
    return;
  }
  Object.keys(saved).forEach(name => {
    form[name].value = saved[name];
  });
  showEstimate(saved);
}

checklist.addEventListener("change", handleCheck);
form.addEventListener("submit", handleSubmit);
renderChecklist();
restoreEstimate();
