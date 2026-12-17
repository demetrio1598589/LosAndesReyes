/**
 * footer.js — Pie de página estilo festival (4 columnas + tarjeta CTA + redes con color de marca)
 */

import { CONFIG } from "../config.js";
import { EVENTO, REDES_SOCIALES, TEXTOS } from "../data.js";
import { configureExternalLink, createEl, createIcon, scrollToSection } from "../utils.js";

function createFooterWatermarks() {
  const bg = createEl("div", {
    className: "footer-bg-decor",
    attrs: { "aria-hidden": "true" }
  });

  bg.innerHTML = `
    <span class="footer-wm footer-wm--star"><i class="fa-solid fa-star"></i></span>
    <span class="footer-wm footer-wm--music"><i class="fa-solid fa-music"></i></span>
    <span class="footer-wm footer-wm--crown"><i class="fa-solid fa-crown"></i></span>
    <span class="footer-wm footer-wm--gift"><i class="fa-solid fa-gift"></i></span>
  `;
  return bg;
}

export function renderFooter(container) {
  if (!container) return;

  const isDirectionsPage = /llegar\.html$/i.test(window.location.pathname);
  const homeUrl = isDirectionsPage ? "index.html" : "";

  // Barra superior segmentada en los 4 colores oficiales
  const colorBar = createEl("div", {
    className: "footer-color-bar",
    attrs: { "aria-hidden": "true" },
    children: [
      createEl("span", { className: "footer-color-seg footer-color-seg--celeste" }),
      createEl("span", { className: "footer-color-seg footer-color-seg--amarillo" }),
      createEl("span", { className: "footer-color-seg footer-color-seg--rosado" }),
      createEl("span", { className: "footer-color-seg footer-color-seg--verde" })
    ]
  });

  const watermarks = createFooterWatermarks();
  const wrapper = createEl("div", { className: "container footer-grid" });

  // COLUMNA 1: Logo, título + año, agradecimiento y redes sociales
  const brandCol = createEl("div", { className: "footer-brand" });

  const logoLink = createEl("a", {
    className: "footer-logo-link",
    attrs: {
      href: `${homeUrl}#inicio`,
      "aria-label": `${EVENTO.nombre} — volver al inicio`
    }
  });

  const logoBox = createEl("span", { className: "footer-logo-box" });
  const logoImg = createEl("img", {
    className: "footer-logo",
    attrs: {
      src: EVENTO.logo || CONFIG.logo.principal,
      alt: CONFIG.logo.alt,
      width: "160",
      height: "52",
      loading: "lazy"
    }
  });

  logoImg.addEventListener("error", () => {
    if (logoImg.dataset.fallbackApplied) {
      logoBox.replaceChildren(
        createEl("span", { className: "logo-fallback-text", text: EVENTO.organizador })
      );
      return;
    }
    logoImg.dataset.fallbackApplied = "true";
    logoImg.src = CONFIG.logo.alternativo;
  });

  logoBox.appendChild(logoImg);
  logoLink.appendChild(logoBox);
  logoLink.addEventListener("click", (event) => {
    if (isDirectionsPage) return;
    event.preventDefault();
    scrollToSection("inicio");
  });

  const titleRow = createEl("h2", {
    className: "footer-event-title",
    children: [
      createEl("span", { text: EVENTO.nombre }),
      createEl("span", { className: "footer-year-badge", text: EVENTO.anio })
    ]
  });

  const thanks = createEl("p", {
    className: "footer-thanks",
    text: TEXTOS.footer.agradecimiento
  });

  const socialList = createEl("ul", {
    className: "footer-social-list",
    attrs: { "aria-label": "Redes sociales" }
  });

  if (Array.isArray(REDES_SOCIALES)) {
    REDES_SOCIALES.forEach((red) => {
      const socialLink = createEl("a", {
        className: "footer-social-link",
        attrs: {
          "aria-label": red.nombre,
          "data-brand": red.id,
          "data-tooltip": red.nombre,
          title: red.nombre
        },
        children: [createIcon(red.icono)]
      });
      configureExternalLink(
        socialLink,
        red.url,
        `El perfil oficial de ${red.nombre} aún está pendiente de configuración.`
      );
      socialList.appendChild(createEl("li", { children: [socialLink] }));
    });
  }

  brandCol.append(logoLink, titleRow, thanks, socialList);

  // COLUMNA 2: EXPLORA (navegación)
  const navCol = createEl("nav", {
    className: "footer-nav",
    attrs: { "aria-label": "Enlaces del pie de página" }
  });
  navCol.appendChild(
    createEl("h3", {
      className: "footer-heading footer-heading--explora",
      children: [
        createIcon("fa-solid fa-compass"),
        createEl("span", { text: TEXTOS.footer.exploraTitulo })
      ]
    })
  );

  const navList = createEl("ul", { className: "footer-links" });
  const footerLinks = [
    ...CONFIG.navegacion.map((item) => ({
      id: item.id,
      etiqueta: item.id === "ubicacion" ? "Lugar" : item.etiqueta
    })),
    { id: "asistencia", etiqueta: "Asistencia" }
  ];

  footerLinks.forEach((item) => {
    const link = createEl("a", {
      className: "footer-link",
      attrs: { href: `${homeUrl}#${item.id}` },
      children: [
        createIcon("fa-solid fa-chevron-right", "footer-link-chevron"),
        createEl("span", { text: item.etiqueta })
      ]
    });
    link.addEventListener("click", (event) => {
      if (isDirectionsPage) return;
      event.preventDefault();
      scrollToSection(item.id);
    });
    navList.appendChild(createEl("li", { children: [link] }));
  });
  navCol.appendChild(navList);

  // COLUMNA 3: EL EVENTO (fecha, hora, lugar y Cómo llegar)
  const eventCol = createEl("div", { className: "footer-event-col" });
  eventCol.appendChild(
    createEl("h3", {
      className: "footer-heading footer-heading--evento",
      children: [
        createIcon("fa-solid fa-calendar-days"),
        createEl("span", { text: TEXTOS.footer.eventoTitulo })
      ]
    })
  );

  const eventList = createEl("ul", {
    className: "footer-event-list",
    children: [
      createEl("li", {
        className: "footer-event-item",
        children: [
          createEl("span", {
            className: "footer-event-icon footer-event-icon--celeste",
            children: [createIcon("fa-solid fa-calendar-days")]
          }),
          createEl("span", { className: "footer-event-text", text: EVENTO.fecha })
        ]
      }),
      createEl("li", {
        className: "footer-event-item",
        children: [
          createEl("span", {
            className: "footer-event-icon footer-event-icon--amarillo",
            children: [createIcon("fa-solid fa-clock")]
          }),
          createEl("span", { className: "footer-event-text", text: EVENTO.hora })
        ]
      }),
      createEl("li", {
        className: "footer-event-item",
        children: [
          createEl("span", {
            className: "footer-event-icon footer-event-icon--rosado",
            children: [createIcon("fa-solid fa-location-dot")]
          }),
          createEl("div", {
            className: "footer-event-place",
            children: [
              createEl("strong", { text: EVENTO.lugar }),
              createEl("span", { text: EVENTO.direccion })
            ]
          })
        ]
      })
    ]
  });

  const mapsLink = createEl("a", {
    className: "footer-maps-link",
    children: [
      createIcon("fa-solid fa-map-location-dot"),
      createEl("span", { text: TEXTOS.ubicacion.ctaMaps })
    ]
  });
  configureExternalLink(mapsLink, EVENTO.maps);

  eventCol.append(eventList, mapsLink);

  // COLUMNA 4: Tarjeta pastel flotante "¿Nos acompañas?"
  const ctaCard = createEl("div", { className: "footer-cta-card" });

  const crownBadge = createEl("span", {
    className: "footer-cta-crown",
    attrs: { "aria-hidden": "true" },
    children: [createIcon("fa-solid fa-crown")]
  });

  const ctaTitle = createEl("h3", {
    className: "footer-cta-title",
    text: TEXTOS.footer.ctaTitulo
  });

  const ctaDesc = createEl("p", {
    className: "footer-cta-desc",
    text: TEXTOS.footer.ctaDescripcion
  });

  const ctaBtn = createEl("a", {
    className: "btn btn-primary footer-cta-btn",
    children: [
      createIcon("fa-solid fa-ticket"),
      createEl("span", { text: TEXTOS.asistencia.ctaConfirmar })
    ]
  });
  configureExternalLink(ctaBtn, EVENTO.formulario);

  const ctaNote = createEl("p", {
    className: "footer-cta-note",
    children: [
      createIcon("fa-solid fa-circle-info"),
      createEl("span", { text: TEXTOS.footer.ctaNota })
    ]
  });

  ctaCard.append(crownBadge, ctaTitle, ctaDesc, ctaBtn, ctaNote);

  wrapper.append(brandCol, navCol, eventCol, ctaCard);

  // Barra inferior: Copyright, frase comunidad y botón Volver arriba
  const backTopBtn = createEl("button", {
    className: "footer-back-top",
    attrs: { type: "button", "aria-label": "Volver arriba" },
    children: [
      createIcon("fa-solid fa-arrow-up"),
      createEl("span", { text: TEXTOS.footer.volverArriba })
    ]
  });
  backTopBtn.addEventListener("click", () => {
    if (isDirectionsPage) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    scrollToSection("inicio");
  });

  const bottomBar = createEl("div", {
    className: "footer-bottom",
    children: [
      createEl("div", {
        className: "container footer-bottom-inner",
        children: [
          createEl("p", {
            text: `© ${EVENTO.anio} ${EVENTO.nombre} — ${EVENTO.organizador}, ${EVENTO.ciudad}`
          }),
          createEl("p", {
            className: "footer-community",
            children: [
              createEl("span", { text: TEXTOS.footer.hechoCon }),
              createIcon("fa-solid fa-heart", "footer-heart")
            ]
          }),
          backTopBtn
        ]
      })
    ]
  });

  container.replaceChildren(colorBar, watermarks, wrapper, bottomBar);
}
