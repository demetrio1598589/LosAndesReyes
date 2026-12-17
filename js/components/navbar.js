/**
 * navbar.js — Barra de navegación principal responsive con menú móvil y scroll activo
 */

import { CONFIG } from "../config.js";
import { EVENTO, TEXTOS } from "../data.js";
import { createEl, createIcon, scrollToSection } from "../utils.js";

export function renderNavbar(container) {
  if (!container) return;

  const isDirectionsPage = /llegar\.html$/i.test(window.location.pathname);
  const homeUrl = isDirectionsPage ? "index.html" : "";

  const nav = createEl("nav", {
    className: "navbar container",
    attrs: { "aria-label": "Navegación principal" }
  });

  // Marca / Logotipo oficial
  const brandLink = createEl("a", {
    className: "navbar-brand",
    attrs: {
      href: `${homeUrl}#inicio`,
      "aria-label": `${EVENTO.nombre} — ${EVENTO.organizador}, ir al inicio`
    }
  });

  const logoWrapper = createEl("span", { className: "navbar-logo-box" });
  const logoImg = createEl("img", {
    className: "navbar-logo",
    attrs: {
      src: EVENTO.logo || CONFIG.logo.principal,
      alt: CONFIG.logo.alt,
      width: "148",
      height: "48"
    }
  });

  logoImg.addEventListener("error", () => {
    if (logoImg.dataset.fallbackApplied) {
      logoWrapper.replaceChildren(
        createEl("span", { className: "logo-fallback-text", text: EVENTO.organizador })
      );
      return;
    }
    logoImg.dataset.fallbackApplied = "true";
    logoImg.src = CONFIG.logo.alternativo;
  });

  logoWrapper.appendChild(logoImg);

  const brandTag = createEl("span", {
    className: "navbar-event-name",
    text: EVENTO.nombre
  });

  brandLink.append(logoWrapper, brandTag);

  // Botón hamburguesa móvil
  const toggleBtn = createEl("button", {
    className: "navbar-toggle",
    attrs: {
      type: "button",
      "aria-expanded": "false",
      "aria-controls": "navbar-menu",
      "aria-label": "Abrir menú de navegación"
    }
  });
  const toggleIcon = createIcon("fa-solid fa-bars");
  toggleBtn.appendChild(toggleIcon);

  // Menú de enlaces y botón de asistencia
  const menuPanel = createEl("div", {
    className: "navbar-menu",
    attrs: { id: "navbar-menu" }
  });

  const navList = createEl("ul", { className: "navbar-links" });
  const linkElements = [];

  CONFIG.navegacion.forEach((item, index) => {
    const li = createEl("li");
    const link = createEl("a", {
      className: `navbar-link${index === 0 ? " is-active" : ""}`,
      attrs: {
        href: `${homeUrl}#${item.id}`,
        "data-section": item.id
      },
      children: [
        createIcon(item.icono, "navbar-link-icon"),
        createEl("span", { text: item.etiqueta })
      ]
    });
    linkElements.push(link);
    li.appendChild(link);
    navList.appendChild(li);
  });

  const ctaBtn = createEl("a", {
    className: "btn btn-primary navbar-cta",
    attrs: {
      href: `${homeUrl}#asistencia`,
      "data-section": "asistencia"
    },
    children: [
      createIcon("fa-solid fa-ticket"),
      createEl("span", { text: TEXTOS.hero.ctaAsistencia })
    ]
  });

  menuPanel.append(navList, ctaBtn);
  nav.append(brandLink, toggleBtn, menuPanel);
  container.replaceChildren(nav);

  // Control del menú móvil
  const closeMenu = () => {
    menuPanel.classList.remove("is-open");
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.setAttribute("aria-label", "Abrir menú de navegación");
    toggleIcon.className = "fa-solid fa-bars";
    document.body.classList.remove("menu-open");
  };

  const openMenu = () => {
    menuPanel.classList.add("is-open");
    toggleBtn.setAttribute("aria-expanded", "true");
    toggleBtn.setAttribute("aria-label", "Cerrar menú de navegación");
    toggleIcon.className = "fa-solid fa-xmark";
    document.body.classList.add("menu-open");
  };

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    if (isExpanded) closeMenu();
    else openMenu();
  });

  // Navegación suave y cierre automático en móvil
  [brandLink, ...linkElements, ctaBtn].forEach((el) => {
    el.addEventListener("click", (event) => {
      const href = el.getAttribute("href");
      if (href && href.startsWith("#")) {
        event.preventDefault();
        scrollToSection(href.slice(1));
        closeMenu();
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuPanel.classList.contains("is-open")) {
      closeMenu();
      toggleBtn.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      menuPanel.classList.contains("is-open") &&
      !nav.contains(event.target)
    ) {
      closeMenu();
    }
  });

  // Estado visual de sección activa + sombra al hacer scroll
  initActiveSectionObserver(container, linkElements);
}

function initActiveSectionObserver(headerEl, linkElements) {
  const onScroll = () => {
    if (window.scrollY > 18) {
      headerEl.classList.add("is-scrolled");
    } else {
      headerEl.classList.remove("is-scrolled");
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (!("IntersectionObserver" in window)) return;

  const sectionIds = linkElements.map((link) => link.dataset.section).filter(Boolean);
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const activeId = entry.target.id;
          linkElements.forEach((link) => {
            link.classList.toggle("is-active", link.dataset.section === activeId);
          });
        }
      });
    },
    {
      rootMargin: "-35% 0px -50% 0px",
      threshold: 0.05
    }
  );

  sections.forEach((sec) => observer.observe(sec));
}
