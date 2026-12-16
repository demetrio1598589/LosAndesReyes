/**
 * cronograma.js — Línea de tiempo vertical alternada generada desde data.js
 */

import { CRONOGRAMA, TEXTOS } from "../data.js";
import { createEl, createIcon } from "../utils.js";

const VALID_ACCENTS = new Set(["celeste", "rosado", "amarillo", "verde", "azul"]);

export function renderCronograma(container) {
  if (!container) return;

  const wrapper = createEl("div", { className: "container" });

  const header = createEl("div", {
    className: "section-header reveal",
    children: [
      createEl("span", {
        className: "section-tag section-tag--amarillo",
        children: [
          createIcon("fa-solid fa-calendar-days"),
          createEl("span", { text: TEXTOS.cronograma.etiqueta })
        ]
      }),
      createEl("h2", {
        className: "section-title",
        attrs: { id: "cronograma-title" },
        text: TEXTOS.cronograma.titulo
      }),
      createEl("p", {
        className: "section-subtitle",
        text: TEXTOS.cronograma.subtitulo
      })
    ]
  });

  wrapper.appendChild(header);

  if (!Array.isArray(CRONOGRAMA) || CRONOGRAMA.length === 0) {
    const emptyState = createEl("div", {
      className: "empty-state-card reveal",
      children: [
        createEl("div", {
          className: "empty-state-icon",
          children: [createIcon("fa-solid fa-calendar-days")]
        }),
        createEl("h3", { text: TEXTOS.cronograma.vacioTitulo }),
        createEl("p", { text: TEXTOS.cronograma.vacioDescripcion })
      ]
    });
    wrapper.appendChild(emptyState);
    container.replaceChildren(wrapper);
    return;
  }

  const timeline = createEl("ol", {
    className: "timeline",
    attrs: { "aria-label": "Cronograma de actividades del evento" }
  });

  CRONOGRAMA.forEach((actividad, index) => {
    const sideClass = index % 2 === 0 ? "timeline-item--left" : "timeline-item--right";
    const accent = VALID_ACCENTS.has(actividad.acento) ? actividad.acento : "celeste";

    const item = createEl("li", {
      className: `timeline-item ${sideClass} timeline-accent--${accent} reveal`,
      attrs: { style: `--reveal-delay: ${Math.min(index * 90, 360)}ms` }
    });

    // Nodo central con icono Font Awesome
    const marker = createEl("div", {
      className: "timeline-marker",
      attrs: { "aria-hidden": "true" },
      children: [createIcon(actividad.icono || "fa-solid fa-star")]
    });

    // Tarjeta de actividad
    const card = createEl("article", { className: "timeline-card" });

    const timeBadge = createEl("span", {
      className: "timeline-time",
      children: [
        createIcon("fa-solid fa-clock"),
        createEl("span", { text: actividad.hora || "Hora por confirmar" })
      ]
    });

    const title = createEl("h3", {
      className: "timeline-title",
      text: actividad.titulo
    });

    card.append(timeBadge, title);

    if (actividad.descripcion) {
      card.appendChild(
        createEl("p", {
          className: "timeline-desc",
          text: actividad.descripcion
        })
      );
    }

    item.append(marker, card);
    timeline.appendChild(item);
  });

  wrapper.appendChild(timeline);
  container.replaceChildren(wrapper);
}
