const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav");

hamburger.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", String(isOpen));
  hamburger.setAttribute("aria-label", isOpen ? "Menü schließen" : "Menü öffnen");
});

document.querySelectorAll("#nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Menü öffnen");
  });
});

document.querySelectorAll(".text-button").forEach((button) => {
  button.addEventListener("click", () => {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    const willOpen = panel.hidden;
    panel.hidden = !willOpen;
    button.setAttribute("aria-expanded", String(willOpen));
    button.textContent = willOpen ? "WENIGER ANZEIGEN" : "MEHR ERFAHREN";
  });
});

const form = document.getElementById("form");
const thankYou = document.getElementById("thankYou");
const again = document.getElementById("again");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  form.classList.add("hidden");
  thankYou.classList.remove("hidden");
  thankYou.scrollIntoView({ behavior: "smooth", block: "center" });
});

again.addEventListener("click", () => {
  form.reset();
  thankYou.classList.add("hidden");
  form.classList.remove("hidden");
  document.getElementById("opinion").focus();
});
