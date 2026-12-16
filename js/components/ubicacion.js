/**
 * ubicacion.js — Sección de ubicación del evento y enlace configurable a Google Maps
 */

import { EVENTO, TEXTOS } from "../data.js";
import { configureExternalLink, createEl, createIcon } from "../utils.js";

const FALLBACK_VENUE_IMAGE = "assets/svg/ubicacion-placeholder.svg";

export function renderUbicacion(container) {
  if (!container) return;

  const wrapper = createEl("div", { className: "container" });

  const header = createEl("div", {
    className: "section-header reveal",
    children: [
      createEl("span", {
        className: "section-tag section-tag--celeste",
        children: [
          createIcon("fa-solid fa-location-dot"),
          createEl("span", { text: TEXTOS.ubicacion.etiqueta })
        ]
      }),
      createEl("h2", {
        className: "section-title",
        attrs: { id: "ubicacion-title" },
        text: TEXTOS.ubicacion.titulo
      }),
      createEl("p", {
        className: "section-subtitle",
        text: TEXTOS.ubicacion.subtitulo
      })
    ]
  });

  // Grid de dos columnas (móvil: imagen primero, información debajo)
  const layout = createEl("div", { className: "ubicacion-grid" });

  const mediaCol = createEl("div", { className: "ubicacion-media reveal" });
  const img = createEl("img", {
    className: "ubicacion-img",
    attrs: {
      src: EVENTO.imagenLugar || FALLBACK_VENUE_IMAGE,
      alt: `Ubicación del evento: ${EVENTO.lugar} en ${EVENTO.ciudad}`,
      loading: "lazy"
    }
  });
  img.addEventListener("error", () => {
    if (img.src.includes(FALLBACK_VENUE_IMAGE)) return;
    img.src = FALLBACK_VENUE_IMAGE;
  });
  mediaCol.appendChild(img);

  const infoCol = createEl("div", { className: "ubicacion-card reveal" });

  const placeHeader = createEl("div", {
    className: "ubicacion-place-head",
    children: [
      createEl("span", {
        className: "ubicacion-pin-badge",
        children: [createIcon("fa-solid fa-location-dot")]
      }),
      createEl("div", {
        children: [
          createEl("span", { className: "ubicacion-org", text: `${EVENTO.organizador} • ${EVENTO.ciudad}` }),
          createEl("h3", { className: "ubicacion-name", text: EVENTO.lugar })
        ]
      })
    ]
  });

  const detailsList = createEl("ul", { className: "ubicacion-details" });
  const details = [
    { icon: "fa-solid fa-map-pin", label: "Dirección", value: EVENTO.direccion },
    { icon: "fa-solid fa-calendar-days", label: "Fecha", value: EVENTO.fecha },
    { icon: "fa-solid fa-clock", label: "Hora", value: EVENTO.hora }
  ];

  details.forEach((detail) => {
    detailsList.appendChild(
      createEl("li", {
        className: "ubicacion-detail-item",
        children: [
          createIcon(detail.icon, "ubicacion-detail-icon"),
          createEl("div", {
            children: [
              createEl("span", { className: "ubicacion-detail-label", text: detail.label }),
              createEl("p", { className: "ubicacion-detail-value", text: detail.value })
            ]
          })
        ]
      })
    );
  });

  const mapsBtn = createEl("a", {
    className: "btn btn-primary btn-lg ubicacion-maps-btn",
    children: [
      createIcon("fa-solid fa-map-location-dot"),
      createEl("span", { text: TEXTOS.ubicacion.ctaMaps })
    ]
  });
  configureExternalLink(mapsBtn, EVENTO.maps);

  infoCol.append(placeHeader, detailsList, mapsBtn);
  layout.append(mediaCol, infoCol);
  wrapper.append(header, layout);
  container.replaceChildren(wrapper);
}
