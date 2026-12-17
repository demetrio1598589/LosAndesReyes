/**
 * orquestas.js — Renderizado dinámico del grid de orquestas desde data.js
 */

import { ORQUESTAS, TEXTOS } from "../data.js";
import { createEl, createIcon } from "../utils.js";

const FALLBACK_IMAGE = "assets/svg/orquesta-placeholder.svg";

export function renderOrquestas(container) {
  if (!container) return;

  const wrapper = createEl("div", { className: "container" });

  // Encabezado de sección
  const header = createEl("div", {
    className: "section-header reveal",
    children: [
      createEl("span", {
        className: "section-tag",
        children: [
          createIcon("fa-solid fa-music"),
          createEl("span", { text: TEXTOS.orquestas.etiqueta })
        ]
      }),
      createEl("h2", {
        className: "section-title",
        attrs: { id: "orquestas-title" },
        text: TEXTOS.orquestas.titulo
      }),
      createEl("p", {
        className: "section-subtitle",
        text: TEXTOS.orquestas.subtitulo
      })
    ]
  });

  wrapper.appendChild(header);

  // Estado vacío si aún no hay elementos en ORQUESTAS
  if (!Array.isArray(ORQUESTAS) || ORQUESTAS.length === 0) {
    const emptyState = createEl("div", {
      className: "empty-state-card reveal",
      children: [
        createEl("div", {
          className: "empty-state-icon",
          children: [createIcon("fa-solid fa-music")]
        }),
        createEl("h3", { text: TEXTOS.orquestas.vacioTitulo }),
        createEl("p", { text: TEXTOS.orquestas.vacioDescripcion })
      ]
    });
    wrapper.appendChild(emptyState);
    container.replaceChildren(wrapper);
    return;
  }

  // Grid dinámico sin límite artificial de orquestas
  const grid = createEl("div", {
    className: `orquestas-grid${ORQUESTAS.length <= 2 ? " orquestas-grid--compact" : ""}`
  });

  ORQUESTAS.forEach((orquesta, idx) => {
    const card = createEl("article", {
      className: `orquesta-card reveal`,
      attrs: { style: `--reveal-delay: ${Math.min(idx * 90, 360)}ms` }
    });

    const mediaBox = createEl("div", { className: "orquesta-media" });
    const img = createEl("img", {
      className: "orquesta-img",
      attrs: {
        src: orquesta.imagen || FALLBACK_IMAGE,
        alt: `Imagen de ${orquesta.nombre}`,
        loading: "lazy"
      }
    });
    img.addEventListener("error", () => {
      if (img.src.includes(FALLBACK_IMAGE)) return;
      img.src = FALLBACK_IMAGE;
    });
    mediaBox.appendChild(img);

    if (orquesta.estilo) {
      mediaBox.appendChild(
        createEl("span", {
          className: "orquesta-badge",
          children: [
            createIcon("fa-solid fa-star"),
            createEl("span", { text: orquesta.estilo })
          ]
        })
      );
    }

    const body = createEl("div", { className: "orquesta-body" });
    body.appendChild(
      createEl("h3", {
        className: "orquesta-name",
        text: orquesta.nombre
      })
    );

    if (orquesta.descripcion) {
      body.appendChild(
        createEl("p", {
          className: "orquesta-desc",
          text: orquesta.descripcion
        })
      );
    }

    card.append(mediaBox, body);
    grid.appendChild(card);
  });

  wrapper.appendChild(grid);
  container.replaceChildren(wrapper);
}
