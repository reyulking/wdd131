const dateInput = document.querySelector("#date");
const serviceSelect = document.querySelector("#service");

function formatDate(date) {
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function setMinimumDate() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  dateInput.min = formatDate(tomorrow);
}

function checkWeekday() {
  if (!dateInput.value) {
    dateInput.setCustomValidity("");
    return;
  }
  const day = new Date(`${dateInput.value}T00:00:00`).getDay();
  const isWeekend = day === 0 || day === 6;
  dateInput.setCustomValidity(isWeekend ? "Please choose a weekday (Monday to Friday)." : "");
}

function preselectService() {
  const requested = new URLSearchParams(window.location.search).get("service");
  const matches = Array.from(serviceSelect.options).some(option => option.value === requested);
  if (matches) {
    serviceSelect.value = requested;
  }
}

setMinimumDate();
preselectService();
dateInput.addEventListener("input", checkWeekday);
