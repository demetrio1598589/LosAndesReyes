/**
 * config.js — Configuración general del proyecto Bajada de Reyes
 *
 * Modifica este archivo para actualizar el logotipo, la paleta de colores
 * o los enlaces externos oficiales (Google Forms y Google Maps) sin tocar
 * la lógica de los componentes.
 */

export const CONFIG = {
  // Identidad visual y logotipo oficial (no alterar proporciones ni colores)
  logo: {
    principal: "assets/img/logo-evento.png",
    alternativo: "assets/img/logo-cuadrado.jpg",
    alt: "Logotipo oficial de Los Andes"
  },

  // Paleta cromática oficial (DESIGN.md)
  paleta: {
    celeste: "#00C8FF",
    azulOscuro: "#003462",
    rosado: "#FF287A",
    amarillo: "#FFD000",
    verde: "#009C00",
    rosaPastel: "#FFC4E1",
    beige: "#FAE2B5",
    verdePastel: "#D7E6CE"
  },

  // Enlaces externos configurables (dejar vacío "" mientras esté pendiente)
  urls: {
    // Ejemplo: "https://forms.gle/tu-formulario"
    formulario: "",
    // Ejemplo: "https://maps.google.com/?q=-15.8402,-70.0219"
    maps: ""
  },

  // Textos e identificadores generales de navegación
  navegacion: [
    { id: "inicio", etiqueta: "Inicio", icono: "fa-solid fa-house" },
    { id: "orquestas", etiqueta: "Orquestas", icono: "fa-solid fa-music" },
    { id: "ubicacion", etiqueta: "Ubicación", icono: "fa-solid fa-location-dot" },
    { id: "cronograma", etiqueta: "Cronograma", icono: "fa-solid fa-calendar-days" }
  ],

  // Comportamiento general
  ui: {
    scrollOffset: 80,
    mensajeEnlacePendiente: "Este enlace oficial aún está pendiente de confirmación."
  }
};
