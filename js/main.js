/**
 * main.js — Punto de entrada de la aplicación Bajada de Reyes
 */

import { CONFIG } from "./config.js";
import { EVENTO } from "./data.js";
import { applyConfigPalette, initScrollReveal } from "./utils.js";
import { renderNavbar } from "./components/navbar.js";
import { renderHero } from "./components/hero.js";
import { renderOrquestas } from "./components/orquestas.js";
import { renderUbicacion } from "./components/ubicacion.js";
import { renderCronograma } from "./components/cronograma.js";
import { renderAsistencia } from "./components/asistencia.js";
import { renderFooter } from "./components/footer.js";

function initHeroSvgInteractions() {
  const svg = document.getElementById("hero-reyes-svg");
  if (!svg) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  const kings = svg.querySelectorAll("#rey-melchor, #rey-gaspar, #rey-baltasar");
  kings.forEach((king) => {
    king.style.cursor = "pointer";
    king.addEventListener("mouseenter", () => {
      king.classList.add("is-highlighted");
    });
    king.addEventListener("mouseleave", () => {
      king.classList.remove("is-highlighted");
    });
  });

  const star = svg.querySelector("#estrella-guia");
  if (star) {
    star.style.cursor = "pointer";
    star.addEventListener("click", () => {
      svg.classList.remove("svg-burst");
      void svg.offsetWidth;
      svg.classList.add("svg-burst");
    });
  }
}

function initPageEntranceSequence() {
  const headerEl = document.getElementById("navbar-container");
  const heroSection = document.getElementById("inicio");
  if (!heroSection) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) {
    if (headerEl) headerEl.classList.add("is-header-ready");
    heroSection.classList.add("is-loaded");
    return;
  }

  let heroStarted = false;
  const startHero = () => {
    if (heroStarted) return;
    heroStarted = true;
    heroSection.classList.add("is-loaded");
  };

  const runSequence = () => {
    if (!headerEl) {
      startHero();
      return;
    }

    requestAnimationFrame(() => {
      headerEl.classList.add("is-header-entering");
    });

    const onHeaderEnd = (event) => {
      if (event.target !== headerEl || event.animationName !== "headerEnter") return;
      headerEl.classList.add("is-header-ready");
      startHero();
    };

    headerEl.addEventListener("animationend", onHeaderEnd, { once: true });
    // Respaldo exacto tras 1 segundo para continuar con el Hero sin bloqueos
    setTimeout(() => {
      headerEl.classList.add("is-header-ready");
      startHero();
    }, 1020);
  };

  if (document.readyState === "complete") {
    runSequence();
  } else {
    window.addEventListener("load", runSequence, { once: true });
    setTimeout(runSequence, 1400);
  }
}

function initApp() {
  applyConfigPalette(CONFIG.paleta);

  if (EVENTO.nombre && EVENTO.organizador) {
    document.title = `${EVENTO.nombre} — ${EVENTO.organizador} | ${EVENTO.ciudad}`;
  }

  renderNavbar(document.getElementById("navbar-container"));
  renderHero(document.getElementById("inicio"));
  renderOrquestas(document.getElementById("orquestas"));
  renderUbicacion(document.getElementById("ubicacion"));
  renderCronograma(document.getElementById("cronograma"));
  renderAsistencia(document.getElementById("asistencia"));
  renderFooter(document.getElementById("footer-container"));

  initHeroSvgInteractions();
  initPageEntranceSequence();
  initScrollReveal();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
