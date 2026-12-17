import { applyConfigPalette, initScrollReveal, createEl, createIcon } from "./utils.js";
import { CONFIG } from "./config.js";
import { renderNavbar } from "./components/navbar.js";
import { renderFooter } from "./components/footer.js";

applyConfigPalette(CONFIG.paleta);
renderNavbar(document.getElementById("navbar-container"));
renderFooter(document.getElementById("footer-container"));
initScrollReveal();

const directionsHeader = document.getElementById("navbar-container");
if (directionsHeader) {
  directionsHeader.classList.add("is-header-ready");
}

const countdown = document.getElementById("countdown");
const eventDate = new Date("2027-01-09T18:00:00-05:00");
const eventEndDate = new Date("2027-01-10T00:00:00-05:00");

function renderCountdown() {
  if (!countdown) return;

  const remaining = eventDate.getTime() - Date.now();

  if (Date.now() >= eventDate.getTime() && Date.now() < eventEndDate.getTime()) {
    countdown.className = "countdown-card countdown-card--ended reveal is-visible";
    countdown.replaceChildren(
      createEl("div", {
        className: "countdown-state",
        children: [
          createIcon("fa-solid fa-music"),
          createEl("strong", { text: "¡Estamos en fiesta!" })
        ]
      })
    );
    return;
  }

  if (Date.now() >= eventEndDate.getTime()) {
    countdown.className = "countdown-card countdown-card--ended reveal is-visible";
    countdown.replaceChildren(
      createEl("div", {
        className: "countdown-state",
        children: [
          createIcon("fa-solid fa-circle-check"),
          createEl("strong", { text: "Evento terminado" })
        ]
      })
    );
    return;
  }

  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const units = [
    ["Días", days],
    ["Horas", hours],
    ["Minutos", minutes],
    ["Segundos", seconds]
  ];

  countdown.className = "countdown-card reveal is-visible";
  countdown.replaceChildren(
    createEl("div", {
      className: "countdown-title",
      children: [
        createIcon("fa-solid fa-hourglass-half"),
        createEl("strong", { text: "La celebración comienza en" })
      ]
    }),
    createEl("div", {
      className: "countdown-grid",
      children: units.map(([label, value]) =>
        createEl("div", {
          className: "countdown-unit",
          children: [
            createEl("span", { className: "countdown-value", text: String(value).padStart(2, "0") }),
            createEl("span", { className: "countdown-label", text: label })
          ]
        })
      )
    })
  );
}

renderCountdown();
setInterval(renderCountdown, 1000);
