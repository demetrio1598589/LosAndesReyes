/**
 * asistencia.js — Sección de conversión hacia el formulario externo (sin formulario interno)
 */

import { EVENTO, TEXTOS } from "../data.js";
import { configureExternalLink, createEl, createIcon } from "../utils.js";

function createAsistenciaDecorSvg() {
  const decor = createEl("div", {
    className: "asistencia-svg-decor",
    attrs: { "aria-hidden": "true" }
  });

  decor.innerHTML = `
    <svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <g id="asistencia-estrellas">
        <path class="svg-star-twinkle svg-delay-1" d="M120 75 L127 94 L146 101 L127 108 L120 127 L113 108 L94 101 L113 94 Z" fill="#FFD000" />
        <path class="svg-star-twinkle svg-delay-2" d="M1070 82 L1076 98 L1092 104 L1076 110 L1070 126 L1064 110 L1048 104 L1064 98 Z" fill="#FFD000" />
        <path class="svg-star-spin" d="M210 310 L216 324 L230 330 L216 336 L210 350 L204 336 L190 330 L204 324 Z" fill="#FFFFFF" opacity="0.7" />
        <circle class="svg-star-twinkle svg-delay-3" cx="990" cy="310" r="9" fill="#00C8FF" opacity="0.85" />
      </g>
      <g id="asistencia-corona" class="svg-crown-float" transform="translate(88 210)">
        <path d="M0 36 L10 6 L28 24 L42 0 L56 24 L74 6 L84 36 Z" fill="#FFD000" opacity="0.85" />
        <rect x="-2" y="36" width="88" height="12" rx="6" fill="#FFFFFF" opacity="0.9" />
      </g>
      <g id="asistencia-regalo" class="svg-gift-bounce svg-delay-2" transform="translate(1030 205)">
        <rect x="6" y="18" width="60" height="48" rx="9" fill="#00C8FF" opacity="0.92" />
        <rect x="0" y="8" width="72" height="14" rx="6" fill="#FFD000" />
        <rect x="31" y="8" width="10" height="58" fill="#FFFFFF" />
      </g>
      <g id="asistencia-ondas" class="svg-decor-drift">
        <circle cx="310" cy="60" r="85" fill="#FFFFFF" opacity="0.06" />
        <circle cx="910" cy="360" r="110" fill="#00C8FF" opacity="0.12" />
      </g>
    </svg>
  `;

  return decor;
}

export function renderAsistencia(container) {
  if (!container) return;

  const wrapper = createEl("div", { className: "container asistencia-container" });

  const card = createEl("div", { className: "asistencia-card reveal reveal-scale" });
  card.appendChild(createAsistenciaDecorSvg());

  const content = createEl("div", { className: "asistencia-content" });

  const tag = createEl("span", {
    className: "asistencia-tag",
    children: [
      createIcon("fa-solid fa-ticket"),
      createEl("span", { text: TEXTOS.asistencia.etiqueta })
    ]
  });

  const title = createEl("h2", {
    className: "asistencia-title",
    attrs: { id: "asistencia-title" },
    text: TEXTOS.asistencia.titulo
  });

  const desc = createEl("p", {
    className: "asistencia-desc",
    text: TEXTOS.asistencia.descripcion
  });

  const summary = createEl("div", {
    className: "asistencia-summary",
    children: [
      createEl("span", {
        children: [createIcon("fa-solid fa-calendar-days"), createEl("span", { text: EVENTO.fecha })]
      }),
      createEl("span", {
        children: [createIcon("fa-solid fa-clock"), createEl("span", { text: EVENTO.hora })]
      }),
      createEl("span", {
        children: [createIcon("fa-solid fa-location-dot"), createEl("span", { text: EVENTO.ciudad })]
      })
    ]
  });

  const ctaBtn = createEl("a", {
    className: "btn btn-asistencia btn-lg",
    children: [
      createIcon("fa-solid fa-circle-check"),
      createEl("span", { text: TEXTOS.asistencia.ctaConfirmar })
    ]
  });
  configureExternalLink(ctaBtn, EVENTO.formulario);

  content.append(tag, title, desc, summary, ctaBtn);
  card.appendChild(content);
  wrapper.appendChild(card);

  container.replaceChildren(wrapper);
}
