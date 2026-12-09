const navigation = document.querySelector(".site-nav");
const menuButton = navigation.querySelector(".menu-toggle");
const menuLinks = navigation.querySelector(".nav-links");

function setMenuOpen(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("menu-open", open);
}

menuButton.hidden = false;
navigation.classList.add("menu-ready");

menuButton.addEventListener("click", () => {
  setMenuOpen(menuButton.getAttribute("aria-expanded") === "false");
});

menuLinks.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || menuButton.getAttribute("aria-expanded") !== "true") return;

  setMenuOpen(false);
  const section = link.hash && document.getElementById(link.hash.slice(1));
  if (section) {
    section.setAttribute("tabindex", "-1");
    section.focus({ preventScroll: true });
  }
});

navigation.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuButton.focus();
  }
});

document.addEventListener("click", (event) => {
  if (navigation.classList.contains("menu-open") && !navigation.contains(event.target)) {
    setMenuOpen(false);
  }
});
