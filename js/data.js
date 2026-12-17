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
  anio: "2027",
  fecha: "9 de enero 2027",
  hora: "6:00 PM",
  lugar: "Los Tres Reyes",
  direccion: "Av. el Puerto #609",
  imagenLugar: "",
  logo: CONFIG.logo.principal,
  formulario: CONFIG.urls.formulario,
  maps: "https://www.google.com/maps?q=Local+Los+Tres+Reyes,+Av.+el+Puerto+609,+Puno,+Peru",
  mapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1141.14968595665!2d-70.0204155426145!3d-15.837943169404818!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x915d690019fb45c7%3A0x43353a302618ad8d!2sLocal%20%22Los%20Tres%20Reyes%22!5e0!3m2!1ses!2spe!4v1797472683205!5m2!1ses!2spe"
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
    nombre: "Imperio Sur",
    estilo: "Invitada especial",
    imagen: "assets/img/orquestas/imperio-sur.jpeg",
    descripcion: "De Kimberli Cisneros. Contratos: 921 394 876."
  },
  {
    id: "orquesta-2",
    nombre: "Rumba Baby",
    estilo: "Agrupación invitada",
    imagen: "assets/img/orquestas/rumba-baby.jpg",
    descripcion: "Director: Henry Castillo. Contacto: 903 490 560."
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
    hora: "6:00 PM",
    titulo: "Apertura y bienvenida",
    descripcion: "Recepción de asistentes e inicio de la celebración.",
    icono: "fa-solid fa-crown",
    acento: "celeste"
  },
  {
    id: "act-2",
    hora: "7:00 PM",
    titulo: "Celebración tradicional",
    descripcion: "Momento especial de la Bajada de Reyes.",
    icono: "fa-solid fa-star",
    acento: "amarillo"
  },
  {
    id: "act-3",
    hora: "8:00 PM",
    titulo: "Presentaciones musicales",
    descripcion: "Presentaciones de las agrupaciones invitadas.",
    icono: "fa-solid fa-music",
    acento: "rosado"
  },
  {
    id: "act-4",
    hora: "12:00 AM",
    titulo: "Cierre festivo",
    descripcion: "Cierre de la celebración.",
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
    url: "https://www.facebook.com/cajalosandespe/?_rdc=2&_rdr#",
    icono: "fa-brands fa-facebook-f"
  },
  {
    id: "instagram",
    nombre: "Instagram",
    url: "https://www.instagram.com/losandes_peru/",
    icono: "fa-brands fa-instagram"
  },
  {
    id: "tiktok",
    nombre: "TikTok",
    url: "https://www.tiktok.com/@losandespe",
    icono: "fa-brands fa-tiktok"
  },
  {
    id: "youtube",
    nombre: "YouTube",
    url: "https://www.youtube.com/channel/UCUlROITQ08xE6C4-bGaX2cg/videos",
    icono: "fa-brands fa-youtube"
  },
  {
    id: "x",
    nombre: "X",
    url: "https://x.com/CajaLosAndes_Pe",
    icono: "fa-brands fa-x-twitter"
  }
];
