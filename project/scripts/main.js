const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-nav");

function setNavState(isOpen) {
  siteNav.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", isOpen);
  navToggle.textContent = isOpen ? "Close" : "Menu";
}

function toggleNav() {
  setNavState(!siteNav.classList.contains("open"));
}

function closeNavOnEscape(event) {
  if (event.key === "Escape" && siteNav.classList.contains("open")) {
    setNavState(false);
    navToggle.focus();
  }
}

function setFooterDetails() {
  document.querySelector("#currentyear").textContent = `${new Date().getFullYear()}`;
  document.querySelector("#lastModified").textContent = `${document.lastModified}`;
}

navToggle.addEventListener("click", toggleNav);
document.addEventListener("keydown", closeNavOnEscape);
setFooterDetails();
