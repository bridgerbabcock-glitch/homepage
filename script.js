const tabs = document.querySelectorAll(".tab");
const pages = document.querySelectorAll("[data-page-panel]");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".tabs");

function showPage(pageName) {
  tabs.forEach((tab) => {
    const isActive = tab.dataset.page === pageName;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-current", isActive ? "page" : "false");
  });

  pages.forEach((page) => page.classList.toggle("active", page.id === pageName));
  navigation.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  history.replaceState(null, "", `#${pageName}`);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => showPage(tab.dataset.page));
});

document.querySelectorAll("[data-go]").forEach((button) => {
  button.addEventListener("click", () => showPage(button.dataset.go));
});

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

const initialPage = window.location.hash.slice(1);
if (["home", "research", "publications", "teaching", "contact"].includes(initialPage)) {
  showPage(initialPage);
} else {
  showPage("home");
}
