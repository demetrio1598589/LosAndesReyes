/**
 * utils.js — Utilidades reutilizables para renderizado, enlaces e interacciones
 */

import { CONFIG } from "./config.js";

/**
 * Crea un elemento HTML de forma segura con clases, atributos y texto.
 * @param {string} tag
 * @param {Object} options
 * @returns {HTMLElement}
 */
export function createEl(tag, { className = "", text = "", attrs = {}, children = [] } = {}) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined && text !== null && text !== "") {
    el.textContent = text;
  }
  for (const [key, val] of Object.entries(attrs)) {
    if (val !== undefined && val !== null) {
      el.setAttribute(key, String(val));
    }
  }
  for (const child of children) {
    if (child) el.appendChild(child);
  }
  return el;
}

/**
 * Crea un icono de Font Awesome 6 accesible (decorativo por defecto).
 * @param {string} iconClass
 * @param {string} extraClass
 * @returns {HTMLElement}
 */
export function createIcon(iconClass, extraClass = "") {
  return createEl("i", {
    className: `${iconClass}${extraClass ? ` ${extraClass}` : ""}`,
    attrs: { "aria-hidden": "true" }
  });
}

/**
 * Verifica si una URL externa está configurada con protocolo válido.
 * @param {string} url
 * @returns {boolean}
 */
export function isValidExternalUrl(url) {
  if (typeof url !== "string") return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

/**
 * Configura un enlace externo o muestra un aviso discreto si la URL está pendiente.
 * @param {HTMLAnchorElement} anchor
 * @param {string} url
 * @param {string} pendingMessage
 */
export function configureExternalLink(anchor, url, pendingMessage = CONFIG.ui.mensajeEnlacePendiente) {
  if (isValidExternalUrl(url)) {
    anchor.href = url.trim();
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.removeAttribute("data-pending");
  } else {
    anchor.href = "#pendiente";
    anchor.setAttribute("data-pending", "true");
    anchor.addEventListener("click", (event) => {
      event.preventDefault();
      showToast(pendingMessage);
    });
  }
}

let toastTimer = null;

/**
 * Muestra una notificación temporal accesible en la parte inferior.
 * @param {string} message
 */
export function showToast(message) {
  let toast = document.getElementById("app-toast");
  if (!toast) {
    toast = createEl("div", {
      className: "app-toast",
      attrs: {
        id: "app-toast",
        role: "status",
        "aria-live": "polite"
      }
    });
    document.body.appendChild(toast);
  }

  toast.replaceChildren(
    createIcon("fa-solid fa-circle-info"),
    createEl("span", { text: message })
  );
  toast.classList.add("is-visible");

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 3600);
}

/**
 * Sincroniza los colores definidos en config.js con las variables CSS del documento.
 * @param {Object} paleta
 */
export function applyConfigPalette(paleta) {
  if (!paleta) return;
  const root = document.documentElement.style;
  const map = {
    celeste: "--color-celeste",
    azulOscuro: "--color-azul-oscuro",
    rosado: "--color-rosado",
    amarillo: "--color-amarillo",
    verde: "--color-verde",
    rosaPastel: "--color-rosa-pastel",
    beige: "--color-beige",
    verdePastel: "--color-verde-pastel"
  };

  for (const [key, cssVar] of Object.entries(map)) {
    if (paleta[key]) {
      root.setProperty(cssVar, paleta[key]);
    }
  }
}

/**
 * Inicializa Intersection Observer para animaciones de entrada al hacer scroll.
 */
export function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal");
  if (!targets.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.14,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  targets.forEach((el) => observer.observe(el));
}

/**
 * Desplazamiento suave hacia una sección por ID respetando el alto del navbar.
 * @param {string} sectionId
 */
export function scrollToSection(sectionId) {
  const target = document.getElementById(sectionId);
  if (!target) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = target.getBoundingClientRect().top + window.scrollY - (CONFIG.ui.scrollOffset || 80);

  window.scrollTo({
    top: Math.max(0, top),
    behavior: prefersReducedMotion ? "auto" : "smooth"
  });
}
