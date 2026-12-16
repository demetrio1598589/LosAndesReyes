/**
 * data.js — Contenido editable del evento Bajada de Reyes
 *
 * Centraliza toda la información del evento, orquestas participantes,
 * cronograma y redes sociales. Los valores marcados como "Por confirmar"
 * deben actualizarse cuando se disponga de los datos oficiales.
 */

import { CONFIG } from "./config.js";

export const EVENTO = {
  nombre: "Bajada de Reyes",
  organizador: "Los Andes",
  organizadorNota: "impulsamos tu desarrollo",
  ciudad: "Puno, Perú",
  anio: "2026",
  fecha: "Fecha por confirmar",
  hora: "Hora por confirmar",
  lugar: "Lugar por confirmar",
  direccion: "Puno, Perú — Dirección por confirmar",
  imagenLugar: "assets/svg/ubicacion-placeholder.svg",
  logo: CONFIG.logo.principal,
  formulario: CONFIG.urls.formulario,
  maps: CONFIG.urls.maps
};

export const TEXTOS = {
  hero: {
    titulo: "¡Celebremos juntos la Bajada de Reyes!",
    subtitulo: "Una noche de música en vivo, tradición y alegría para recibir a los Reyes Magos en comunidad. Trae a tu familia y sé parte de esta celebración.",
    ctaConoce: "Conoce el evento",
    ctaAsistencia: "Quiero asistir",
    bannerFestivo: [
      { texto: "Bajada de Reyes", icono: "fa-solid fa-crown" },
      { texto: "Música en Vivo", icono: "fa-solid fa-music" },
      { texto: "Alegría y Tradición", icono: "fa-solid fa-star" },
      { texto: "Orquestas Invitadas", icono: "fa-solid fa-guitar" },
      { texto: "Celebremos Juntos", icono: "fa-solid fa-gift" },
      { texto: "Los Andes • Puno, Perú", icono: "fa-solid fa-ticket" }
    ]
  },
  orquestas: {
    etiqueta: "Invitados musicales",
    titulo: "¡La música está asegurada!",
    subtitulo: "Disfruta de una jornada festiva con las agrupaciones que darán vida a nuestra celebración.",
    vacioTitulo: "Cartelera musical por confirmar",
    vacioDescripcion: "Muy pronto anunciaremos las orquestas participantes desde los datos del evento."
  },
  ubicacion: {
    etiqueta: "Punto de encuentro",
    titulo: "¿Dónde nos encontramos?",
    subtitulo: "Te esperamos en Puno para compartir música, tradición y un gran momento en comunidad.",
    ctaMaps: "Cómo llegar"
  },
  cronograma: {
    etiqueta: "Programa del día",
    titulo: "¡Prepárate para disfrutar!",
    subtitulo: "Consulta el orden de actividades programadas para celebrar juntos la Bajada de Reyes.",
    vacioTitulo: "Cronograma por confirmar",
    vacioDescripcion: "El detalle horario de las actividades se publicará próximamente."
  },
  asistencia: {
    etiqueta: "Registro de asistentes",
    titulo: "¡No te quedes fuera de esta gran celebración!",
    descripcion: "Confirma tu participación en pocos pasos mediante nuestro formulario oficial externo.",
    ctaConfirmar: "Confirmar asistencia"
  },
  footer: {
    agradecimiento: "Gracias por ser parte de esta tradición. Nos reunimos para celebrar juntos una nueva Bajada de Reyes en Puno, Perú.",
    exploraTitulo: "Explora",
    eventoTitulo: "El evento",
    ctaTitulo: "¿Nos acompañas?",
    ctaDescripcion: "Confirma tu asistencia y asegura tu lugar en la celebración.",
    ctaNota: "Registro mediante formulario externo oficial.",
    hechoCon: "Hecho para nuestra comunidad",
    volverArriba: "Volver arriba",
    derechos: "Todos los derechos reservados."
  }
};

/**
 * Lista dinámica de orquestas participantes.
 * Para agregar una orquesta, añade un objeto con:
 * { id, nombre, imagen, descripcion, estilo }
 * Usa "assets/svg/orquesta-placeholder.svg" si aún no cuentas con fotografía.
 */
export const ORQUESTAS = [
  {
    id: "orquesta-1",
    nombre: "Orquesta por confirmar 1",
    estilo: "Presentación musical • Por confirmar",
    imagen: "assets/svg/orquesta-placeholder.svg",
    descripcion: "Agrupación invitada pendiente de confirmación oficial. Actualiza este bloque en js/data.js."
  },
  {
    id: "orquesta-2",
    nombre: "Orquesta por confirmar 2",
    estilo: "Presentación musical • Por confirmar",
    imagen: "assets/svg/orquesta-placeholder.svg",
    descripcion: "Agrupación invitada pendiente de confirmación oficial. Actualiza este bloque en js/data.js."
  },
  {
    id: "orquesta-3",
    nombre: "Orquesta por confirmar 3",
    estilo: "Presentación musical • Por confirmar",
    imagen: "assets/svg/orquesta-placeholder.svg",
    descripcion: "Agrupación invitada pendiente de confirmación oficial. Actualiza este bloque en js/data.js."
  }
];

/**
 * Cronograma del evento (línea de tiempo vertical alternada).
 * Iconos recomendados: Font Awesome 6 Free Solid (ej. "fa-solid fa-music").
 * Colores de acento permitidos: "celeste", "rosado", "amarillo", "verde", "azul".
 */
export const CRONOGRAMA = [
  {
    id: "act-1",
    hora: "Hora por confirmar",
    titulo: "Recepción y bienvenida",
    descripcion: "Apertura del evento y recibimiento de los asistentes. Detalle por confirmar.",
    icono: "fa-solid fa-crown",
    acento: "celeste"
  },
  {
    id: "act-2",
    hora: "Hora por confirmar",
    titulo: "Celebración tradicional de Bajada de Reyes",
    descripcion: "Momento especial de unión, tradición y alegría festiva. Detalle por confirmar.",
    icono: "fa-solid fa-star",
    acento: "amarillo"
  },
  {
    id: "act-3",
    hora: "Hora por confirmar",
    titulo: "Presentación de orquestas invitadas",
    descripcion: "Show musical en vivo para celebrar junto a toda la comunidad. Detalle por confirmar.",
    icono: "fa-solid fa-music",
    acento: "rosado"
  },
  {
    id: "act-4",
    hora: "Hora por confirmar",
    titulo: "Compartir y cierre festivo",
    descripcion: "Actividades de cierre, sorteos o presentes tradicionales por confirmar.",
    icono: "fa-solid fa-gift",
    acento: "verde"
  }
];

/**
 * Redes sociales configurables (Font Awesome 6 Brands).
 * Coloca el enlace real en `url` cuando esté disponible.
 */
export const REDES_SOCIALES = [
  {
    id: "facebook",
    nombre: "Facebook",
    url: "",
    icono: "fa-brands fa-facebook-f"
  },
  {
    id: "instagram",
    nombre: "Instagram",
    url: "",
    icono: "fa-brands fa-instagram"
  },
  {
    id: "youtube",
    nombre: "YouTube",
    url: "",
    icono: "fa-brands fa-youtube"
  },
  {
    id: "tiktok",
    nombre: "TikTok",
    url: "",
    icono: "fa-brands fa-tiktok"
  }
];
