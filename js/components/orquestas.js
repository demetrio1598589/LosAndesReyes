/**
 * orquestas.js — Renderizado dinámico del grid de orquestas desde data.js
 */

import { ORQUESTAS, TEXTOS } from "../data.js";
import { createEl, createIcon } from "../utils.js";

const FALLBACK_IMAGE = "assets/svg/orquesta-placeholder.svg";

/**
 * Detecta si la imagen tiene un fondo uniforme (logos, flyers, etc.)
 * muestreando el perímetro. Si lo es, devuelve el color medio del fondo
 * para que el contenedor lo herede y la imagen se vea completa sin cortes.
 */
function detectUniformBackdrop(img) {
  try {
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0, size, size);
    const { data } = ctx.getImageData(0, 0, size, size);

    const samples = [];
    let sumR = 0;
    let sumG = 0;
    let sumB = 0;

    const addSample = (x, y) => {
      const idx = (y * size + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      samples.push([r, g, b]);
      sumR += r;
      sumG += g;
      sumB += b;
    };

    // Muestrear únicamente el borde exterior de la imagen.
    for (let i = 0; i < size; i += 1) {
      addSample(i, 0);
      addSample(i, size - 1);
      addSample(0, i);
      addSample(size - 1, i);
    }

    const count = samples.length;
    const avg = [sumR / count, sumG / count, sumB / count];
    const threshold = 24;
    const uniform = samples.every(([r, g, b]) =>
      Math.max(
        Math.abs(r - avg[0]),
        Math.abs(g - avg[1]),
        Math.abs(b - avg[2])
      ) <= threshold
    );

    if (!uniform) return null;
    return `rgb(${Math.round(avg[0])}, ${Math.round(avg[1])}, ${Math.round(avg[2])})`;
  } catch {
    return null;
  }
}

function applyUniformBackdrop(img, mediaBox) {
  if (!img.naturalWidth || !img.naturalHeight) return;
  const color = detectUniformBackdrop(img);
  if (!color) return;
  mediaBox.style.backgroundColor = color;
  mediaBox.classList.add("orquesta-media--uniform");
}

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
    img.addEventListener("load", () => applyUniformBackdrop(img, mediaBox));
    if (img.complete) {
      applyUniformBackdrop(img, mediaBox);
    }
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
