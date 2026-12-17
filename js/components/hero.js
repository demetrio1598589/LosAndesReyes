/**
 * hero.js — Sección principal (Hero) con ilustración SVG animada de Reyes Magos
 */

import { EVENTO, TEXTOS } from "../data.js";
import { configureExternalLink, createEl, createIcon, scrollToSection } from "../utils.js";

function createHeroSvgIllustration() {
  const wrapper = createEl("div", { className: "hero-illustration-wrap" });

  // Ilustración SVG inline con capas de entrada secuencial (estilo video) + animación continua interna
  wrapper.innerHTML = `
    <svg
      id="hero-reyes-svg"
      class="hero-svg"
      viewBox="0 0 640 540"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Ilustración festiva de los Reyes Magos con montañas nevadas, estrellas, destellos y regalos"
    >
      <defs>
        <radialGradient id="heroGlowGrad" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.92" />
          <stop offset="60%" stop-color="#E0F8FF" stop-opacity="0.45" />
          <stop offset="100%" stop-color="#00C8FF" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="starBeamGrad" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stop-color="#FFD000" stop-opacity="0.58" />
          <stop offset="100%" stop-color="#FFD000" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="mountainLeftGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#0B4F8C" />
          <stop offset="100%" stop-color="#3595D9" stop-opacity="0.65" />
        </linearGradient>
        <linearGradient id="mountainRightGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#003462" />
          <stop offset="100%" stop-color="#227EC6" stop-opacity="0.7" />
        </linearGradient>
        <linearGradient id="robeMelchor" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#003462" />
          <stop offset="100%" stop-color="#0A5191" />
        </linearGradient>
        <linearGradient id="robeGaspar" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FF287A" />
          <stop offset="100%" stop-color="#C91459" />
        </linearGradient>
        <linearGradient id="robeBaltasar" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#009C00" />
          <stop offset="100%" stop-color="#007000" />
        </linearGradient>
      </defs>

      <!-- Halo luminoso posterior -->
      <circle id="hero-halo" class="svg-enter-halo" cx="320" cy="270" r="240" fill="url(#heroGlowGrad)" />

      <!-- 2 Montañas nevadas al fondo (Los Andes) -->
      <g id="montanas-nevadas" class="svg-enter-mountains">
        <!-- Montaña nevada izquierda (escalada 1.22x sobre su base) -->
        <g id="montana-izquierda">
          <path class="svg-mountain-fill" d="M-13 422 L146 158 L327 422 Z" fill="url(#mountainLeftGrad)" />
          <path class="svg-mountain-shade" d="M146 158 L327 422 L197 422 Z" fill="#003462" opacity="0.22" />
          <path class="svg-mountain-snow" d="M146 158 L92 248 L119 265 L146 240 L172 266 L202 248 Z" fill="#FFFFFF" />
          <path class="svg-mountain-snow" d="M146 158 L172 266 L202 248 Z" fill="#D5F4FF" opacity="0.7" />
          <path class="svg-mountain-outline" d="M-13 422 L146 158 L327 422" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.75" />
        </g>
        <!-- Montaña nevada derecha (escalada 1.28x sobre su base) -->
        <g id="montana-derecha">
          <path class="svg-mountain-fill" d="M296 422 L490 122 L664 422 Z" fill="url(#mountainRightGrad)" />
          <path class="svg-mountain-shade" d="M490 122 L664 422 L534 422 Z" fill="#002344" opacity="0.24" />
          <path class="svg-mountain-snow" d="M490 122 L431 217 L462 236 L490 210 L521 238 L550 217 Z" fill="#FFFFFF" />
          <path class="svg-mountain-snow" d="M490 122 L521 238 L550 217 Z" fill="#D5F4FF" opacity="0.7" />
          <path class="svg-mountain-outline" d="M296 422 L490 122 L664 422" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.75" />
        </g>
      </g>

      <!-- Nubes suaves -->
      <g class="svg-enter-clouds">
        <g id="nubes-fondo" class="svg-decor-drift">
          <path d="M48 186 Q76 156 112 178 Q144 150 178 178 Q198 182 196 202 L48 202 Z" fill="#FFFFFF" opacity="0.72" />
          <path d="M446 154 Q478 126 512 146 Q546 122 578 148 Q598 156 592 174 L442 174 Z" fill="#FFFFFF" opacity="0.68" />
        </g>
      </g>

      <!-- Estrellas diminutas de fondo -->
      <g id="estrellas-secundarias">
        <g class="svg-enter-star svg-enter-star--1">
          <path id="estrella-1" class="svg-star-twinkle svg-delay-1" d="M126 98 L132 114 L148 120 L132 126 L126 142 L120 126 L104 120 L120 114 Z" fill="#FFD000" />
        </g>
        <g class="svg-enter-star svg-enter-star--2">
          <path id="estrella-2" class="svg-star-twinkle svg-delay-2" d="M510 86 L516 102 L532 108 L516 114 L510 130 L504 114 L488 108 L504 102 Z" fill="#FFD000" />
        </g>
        <g class="svg-enter-star svg-enter-star--3">
          <path id="estrella-3" class="svg-star-spin" d="M84 260 L90 272 L102 278 L90 284 L84 296 L78 284 L66 278 L78 272 Z" fill="#FFFFFF" />
        </g>
        <g class="svg-enter-star svg-enter-star--4">
          <path id="estrella-4" class="svg-star-twinkle svg-delay-3" d="M552 246 L558 258 L570 264 L558 270 L552 282 L546 270 L534 264 L546 258 Z" fill="#FF287A" />
        </g>
        <g class="svg-enter-star svg-enter-star--5">
          <circle id="estrella-5" class="svg-star-twinkle svg-delay-2" cx="212" cy="84" r="6" fill="#FFFFFF" />
        </g>
        <g class="svg-enter-star svg-enter-star--6">
          <circle id="estrella-6" class="svg-star-twinkle svg-delay-1" cx="430" cy="108" r="7" fill="#FF287A" />
        </g>
      </g>

      <!-- Haz de luz de la Estrella Guía -->
      <g class="svg-enter-beam">
        <polygon id="haz-estrella" class="svg-beam-pulse" points="320,86 190,340 450,340" fill="url(#starBeamGrad)" />
      </g>

      <!-- Estrella Guía principal -->
      <g class="svg-enter-main-star">
        <g id="estrella-guia" class="svg-star-hero">
          <circle cx="320" cy="74" r="46" fill="#FFD000" opacity="0.22" />
          <path
            d="M320 22 L333 56 L369 56 L340 77 L351 112 L320 91 L289 112 L300 77 L271 56 L307 56 Z"
            fill="#FFD000"
            stroke="#FFFFFF"
            stroke-width="3"
            stroke-linejoin="round"
          />
          <circle cx="320" cy="71" r="8" fill="#FFF4B8" />
        </g>
      </g>

      <!-- Base / escenario festivo -->
      <g id="suelo-escenario-wrap" class="svg-enter-stage">
        <ellipse id="suelo-escenario" cx="320" cy="434" rx="236" ry="34" fill="#003462" opacity="0.16" />
        <ellipse cx="320" cy="426" rx="216" ry="26" fill="#FFFFFF" opacity="0.88" />
      </g>

      <!-- REY MAGO 1: Melchor (llega desde la izquierda) -->
      <g id="rey-melchor-enter" class="svg-enter-king-left">
        <g id="rey-melchor" class="svg-king-float svg-delay-1">
          <!-- Manto -->
          <path d="M120 416 L146 252 Q180 232 214 252 L238 416 Z" fill="url(#robeMelchor)" />
          <path d="M164 252 L196 252 L204 416 L156 416 Z" fill="#00C8FF" opacity="0.3" />
          <!-- Rostro y barba -->
          <circle cx="180" cy="216" r="27" fill="#FAE2B5" />
          <path d="M154 222 Q180 264 206 222 Q196 254 180 258 Q164 254 154 222 Z" fill="#FFFFFF" />
          <circle cx="171" cy="212" r="3" fill="#003462" />
          <circle cx="189" cy="212" r="3" fill="#003462" />
          <!-- Corona -->
          <path d="M152 195 L160 172 L172 184 L180 166 L188 184 L200 172 L208 195 Z" fill="#FFD000" stroke="#003462" stroke-width="2" />
          <!-- Cofre dorado -->
          <g id="cofre-melchor" class="svg-gift-subtle">
            <rect x="196" y="290" width="44" height="32" rx="6" fill="#FFD000" stroke="#003462" stroke-width="2.5" />
            <path d="M196 303 L240 303" stroke="#FF287A" stroke-width="4" />
          </g>
        </g>
      </g>

      <!-- REY MAGO 3: Baltasar (llega desde la derecha) -->
      <g id="rey-baltasar-enter" class="svg-enter-king-right">
        <g id="rey-baltasar" class="svg-king-float svg-delay-3">
          <!-- Manto -->
          <path d="M402 416 L428 252 Q462 232 496 252 L520 416 Z" fill="url(#robeBaltasar)" />
          <path d="M446 252 L478 252 L486 416 L438 416 Z" fill="#FFD000" opacity="0.32" />
          <!-- Rostro -->
          <circle cx="462" cy="216" r="27" fill="#8D5524" />
          <circle cx="453" cy="212" r="3" fill="#FFFFFF" />
          <circle cx="471" cy="212" r="3" fill="#FFFFFF" />
          <path d="M453 226 Q462 234 471 226" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" />
          <!-- Turbante y corona -->
          <ellipse cx="462" cy="192" rx="30" ry="13" fill="#FFFFFF" stroke="#003462" stroke-width="2" />
          <path d="M433 194 Q462 204 491 194" fill="none" stroke="#FF287A" stroke-width="2.5" stroke-linecap="round" />
          <path d="M438 186 L446 164 L455 176 L462 158 L469 176 L478 164 L486 186 Z" fill="#FFD000" stroke="#003462" stroke-width="2" stroke-linejoin="round" />
          <circle cx="462" cy="177" r="3.5" fill="#FF287A" />
          <!-- Vasija / Incienso -->
          <g id="ofrenda-baltasar" class="svg-gift-subtle">
            <path d="M400 296 L432 296 L424 328 L408 328 Z" fill="#FFC4E1" stroke="#003462" stroke-width="2.5" />
            <ellipse cx="416" cy="296" rx="16" ry="5" fill="#FFD000" />
          </g>
        </g>
      </g>

      <!-- REY MAGO 2: Gaspar (llega al final al centro) -->
      <g id="rey-gaspar-enter" class="svg-enter-king-center">
        <g id="rey-gaspar" class="svg-king-float svg-delay-2">
          <!-- Manto -->
          <path d="M248 424 L278 232 Q320 206 362 232 L392 424 Z" fill="url(#robeGaspar)" />
          <path d="M300 232 L340 232 L352 424 L288 424 Z" fill="#FFD000" opacity="0.35" />
          <!-- Cuello / detalle -->
          <path d="M286 244 Q320 270 354 244" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" />
          <!-- Rostro y barba -->
          <circle cx="320" cy="196" r="30" fill="#FAE2B5" />
          <path d="M294 206 Q320 242 346 206 Q336 232 320 235 Q304 232 294 206 Z" fill="#A0522D" />
          <circle cx="310" cy="191" r="3.2" fill="#003462" />
          <circle cx="330" cy="191" r="3.2" fill="#003462" />
          <!-- Corona central -->
          <path d="M289 174 L298 148 L311 162 L320 140 L329 162 L342 148 L351 174 Z" fill="#FFD000" stroke="#003462" stroke-width="2.5" stroke-linejoin="round" />
          <circle cx="320" cy="162" r="4.5" fill="#00C8FF" />
          <!-- Regalo central -->
          <g id="ofrenda-gaspar" class="svg-gift-subtle">
            <rect x="296" y="294" width="48" height="38" rx="8" fill="#00C8FF" stroke="#003462" stroke-width="2.5" />
            <rect x="316" y="294" width="8" height="38" fill="#FFD000" />
            <rect x="296" y="309" width="48" height="8" fill="#FFD000" />
          </g>
        </g>
      </g>

      <!-- Destellos flotantes festivos (aparecen tras la llegada) -->
      <g id="destello-hero-enter" class="svg-enter-sparkle">
        <g id="destello-hero" class="svg-sparkle-float">
          <path d="M212 114 L220 134 L240 142 L220 150 L212 170 L204 150 L184 142 L204 134 Z" fill="#FFD000" stroke="#003462" stroke-width="2.5" stroke-linejoin="round" />
          <path d="M172 126 L176 136 L186 140 L176 144 L172 154 L168 144 L158 140 L168 136 Z" fill="#FF287A" />
          <path d="M248 138 L252 148 L262 152 L252 156 L248 166 L244 156 L234 152 L244 148 Z" fill="#00C8FF" />
          <circle cx="222" cy="114" r="4" fill="#FFFFFF" />
        </g>
      </g>

      <!-- Regalos animados en primer plano (aparecen al completarse los Reyes Magos) -->
      <g id="regalos-primer-plano">
        <!-- Regalo izquierdo -->
        <g id="regalo-1-enter" class="svg-enter-gift svg-enter-gift--1">
          <g id="regalo-1" class="svg-gift-bounce svg-delay-1">
            <rect x="92" y="372" width="64" height="54" rx="10" fill="#FF287A" stroke="#003462" stroke-width="3" />
            <rect x="86" y="362" width="76" height="16" rx="6" fill="#FF287A" stroke="#003462" stroke-width="3" />
            <rect x="118" y="362" width="12" height="64" fill="#FFD000" />
            <path d="M124 362 C110 344 96 352 112 362 C136 344 150 352 124 362 Z" fill="#FFD000" stroke="#003462" stroke-width="2" />
          </g>
        </g>

        <!-- Regalo derecho -->
        <g id="regalo-2-enter" class="svg-enter-gift svg-enter-gift--2">
          <g id="regalo-2" class="svg-gift-bounce svg-delay-2">
            <rect x="486" y="376" width="62" height="50" rx="10" fill="#00C8FF" stroke="#003462" stroke-width="3" />
            <rect x="480" y="366" width="74" height="15" rx="6" fill="#00C8FF" stroke="#003462" stroke-width="3" />
            <rect x="511" y="366" width="12" height="60" fill="#FFFFFF" />
            <path d="M517 366 C504 348 492 356 508 366 C530 348 542 356 517 366 Z" fill="#FFD000" stroke="#003462" stroke-width="2" />
          </g>
        </g>

        <!-- Regalo pequeño verde -->
        <g id="regalo-3-enter" class="svg-enter-gift svg-enter-gift--3">
          <g id="regalo-3" class="svg-gift-bounce svg-delay-3">
            <rect x="228" y="394" width="44" height="36" rx="8" fill="#009C00" stroke="#003462" stroke-width="2.5" />
            <rect x="245" y="394" width="10" height="36" fill="#FFD000" />
            <rect x="228" y="407" width="44" height="8" fill="#FFD000" />
          </g>
        </g>
      </g>

      <!-- Notas musicales flotantes -->
      <g id="notas-hero-enter" class="svg-enter-notes">
        <g id="notas-hero" class="svg-notes-float">
          <path d="M412 146 L412 118 L434 114 L434 142" fill="none" stroke="#003462" stroke-width="4" stroke-linecap="round" />
          <circle cx="406" cy="148" r="6" fill="#FF287A" />
          <circle cx="428" cy="144" r="6" fill="#FF287A" />
        </g>
      </g>
    </svg>
  `;

  return wrapper;
}

export function renderHero(container) {
  if (!container) return;

  // Fondo decorativo de luces celestes
  const bgDecor = createEl("div", {
    className: "hero-bg-decor",
    attrs: { "aria-hidden": "true" }
  });

  const inner = createEl("div", { className: "container hero-grid" });

  // Columna izquierda: texto y CTAs (sin insignia de ciudad)
  const contentCol = createEl("div", { className: "hero-content" });

  const title = createEl("h1", {
    className: "hero-title hero-anim-item hero-anim-delay-1",
    attrs: { id: "hero-title" },
    text: TEXTOS.hero.titulo
  });

  const subtitle = createEl("p", {
    className: "hero-subtitle hero-anim-item hero-anim-delay-2",
    text: TEXTOS.hero.subtitulo
  });

  // Ficha rápida de fecha, hora y lugar
  const metaList = createEl("ul", {
    className: "hero-meta-list hero-anim-item hero-anim-delay-3",
    attrs: { "aria-label": "Información principal del evento" }
  });

  const metaItems = [
    { icon: "fa-solid fa-calendar-days", label: "Fecha", value: EVENTO.fecha },
    { icon: "fa-solid fa-clock", label: "Hora", value: EVENTO.hora },
    { icon: "fa-solid fa-location-dot", label: "Lugar", value: `${EVENTO.lugar} • ${EVENTO.ciudad}` }
  ];

  metaItems.forEach((item) => {
    const li = createEl("li", {
      className: "hero-meta-item",
      children: [
        createEl("span", {
          className: "hero-meta-icon",
          children: [createIcon(item.icon)]
        }),
        createEl("div", {
          className: "hero-meta-text",
          children: [
            createEl("span", { className: "hero-meta-label", text: item.label }),
            createEl("strong", { className: "hero-meta-value", text: item.value })
          ]
        })
      ]
    });
    metaList.appendChild(li);
  });

  // Botones de llamada a la acción
  const actions = createEl("div", { className: "hero-actions hero-anim-item hero-anim-delay-4" });

  const btnConoce = createEl("a", {
    className: "btn btn-secondary btn-lg",
    attrs: { href: "#orquestas" },
    children: [
      createIcon("fa-solid fa-music"),
      createEl("span", { text: TEXTOS.hero.ctaConoce })
    ]
  });
  btnConoce.addEventListener("click", (event) => {
    event.preventDefault();
    scrollToSection("orquestas");
  });

  const btnAsistir = createEl("a", {
    className: "btn btn-primary btn-lg",
    children: [
      createIcon("fa-solid fa-ticket"),
      createEl("span", { text: TEXTOS.hero.ctaAsistencia })
    ]
  });
  configureExternalLink(btnAsistir, EVENTO.formulario);

  actions.append(btnAsistir, btnConoce);
  contentCol.append(title, subtitle, metaList, actions);

  // Columna derecha: ilustración SVG principal
  const visualCol = createEl("div", { className: "hero-visual" });
  visualCol.appendChild(createHeroSvgIllustration());

  inner.append(contentCol, visualCol);

  // Banner giratorio alusivo al día festivo al final de la sección Hero
  const marquee = createHeroFestiveBanner();

  container.replaceChildren(bgDecor, inner, marquee);
}

function createHeroFestiveBanner() {
  const banner = createEl("div", {
    className: "hero-marquee",
    attrs: { "aria-label": "Frases festivas del evento" }
  });

  const track = createEl("div", { className: "hero-marquee-track" });
  const items = TEXTOS.hero.bannerFestivo || [];

  // Duplicar grupo para desplazamiento continuo sin cortes
  for (let copy = 0; copy < 2; copy += 1) {
    const group = createEl("div", {
      className: "hero-marquee-group",
      attrs: copy === 1 ? { "aria-hidden": "true" } : {}
    });

    items.forEach((item) => {
      group.appendChild(
        createEl("span", {
          className: "hero-marquee-item",
          children: [
            createIcon(item.icono, "hero-marquee-icon"),
            createEl("span", { text: item.texto })
          ]
        })
      );
    });

    track.appendChild(group);
  }

  banner.appendChild(track);
  return banner;
}
