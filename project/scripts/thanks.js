const params = new URLSearchParams(window.location.search);
const summary = document.querySelector("#summary");
const heading = document.querySelector("#thanks-heading");
const message = document.querySelector("#thanks-message");
const requestCount = document.querySelector("#request-count");

function addRow(label, value) {
  if (!value) {
    return;
  }
  const term = document.createElement("dt");
  const detail = document.createElement("dd");
  term.textContent = label;
  detail.textContent = value;
  summary.append(term, detail);
}

function saveRequest() {
  const query = window.location.search;
  const requests = JSON.parse(localStorage.getItem("consultationRequests")) || [];
  if (localStorage.getItem("lastRequestQuery") !== query) {
    requests.push({
      name: params.get("fullName"),
      service: params.get("service"),
      savedOn: new Date().toISOString()
    });
    localStorage.setItem("consultationRequests", JSON.stringify(requests));
    localStorage.setItem("lastRequestQuery", query);
  }
  return requests.length;
}

function showConfirmation() {
  const fullName = params.get("fullName");
  const firstName = fullName.trim().split(" ")[0];
  heading.textContent = `Thank you, ${firstName}!`;
  message.textContent = `Your request about "${params.get("service")}" has been received. I will reply to ${params.get("email")} soon.`;

  const rows = [
    ["Name", fullName],
    ["Email", params.get("email")],
    ["Phone", params.get("phone")],
    ["Company", params.get("company")],
    ["Company size", params.get("size")],
    ["Service", params.get("service")],
    ["Situation", params.get("situation")],
    ["Contact by", params.getAll("contactVia").join(", ")],
    ["Preferred date", params.get("date")],
    ["Your goals", params.get("message")]
  ];
  rows.forEach(([label, value]) => addRow(label, value));

  const total = saveRequest();
  const noun = total === 1 ? "request" : "requests";
  requestCount.textContent = `You have sent ${total} consultation ${noun} from this device.`;
}

function showEmptyState() {
  message.textContent = "No request was found. Please use the contact form to book your free consultation.";
  requestCount.remove();
  summary.previousElementSibling.remove();
  summary.remove();
}

if (params.get("fullName")) {
  showConfirmation();
} else {
  showEmptyState();
}
