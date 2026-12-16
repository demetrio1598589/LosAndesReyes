PLAN.md — Landing Page Bajada de Reyes
1. Descripción del proyecto

Desarrollar una landing page moderna, interactiva y responsive para promocionar un evento de Bajada de Reyes.
los andes, antes conocida como caja los andes, ubicado en puno peru.
La web será el punto central de información del evento. Permitirá conocer las orquestas participantes, consultar el lugar, revisar el cronograma y confirmar asistencia mediante un formulario externo.

El proyecto debe estar desarrollado con HTML5, CSS3 y JavaScript Vanilla, priorizando una arquitectura modular, mantenible y fácil de administrar.

2. Objetivos
Crear una experiencia visual atractiva y festiva.
Comunicar claramente la información del evento.
Destacar las orquestas participantes.
Facilitar el acceso a la ubicación.
Presentar el cronograma de actividades.
Redirigir a los visitantes al formulario externo de asistencia.
Incorporar ilustraciones SVG animadas.
Permitir actualizar el contenido sin modificar la lógica de la aplicación.
Facilitar la reutilización del proyecto en futuras ediciones.
3. Stack tecnológico
HTML5.
CSS3.
JavaScript Vanilla (ES Modules).
Font Awesome 6 Free.
SVG inline.
CSS Keyframes.
Intersection Observer API.
Google Maps mediante enlaces externos.
Google Forms u otro servicio externo para asistencia.

No utilizar frameworks frontend como React, Vue o Angular.

No incorporar dependencias innecesarias.

4. Funcionalidades principales
4.1 Navbar
Mostrar el logo oficial del evento.
Navegación mediante enlaces a las secciones.
Botón destacado de asistencia.
Menú hamburguesa para dispositivos móviles.
Navegación mediante scroll suave.
Estado visual de sección activa, cuando corresponda.
4.2 Hero
Título principal: ¡Celebremos juntos la Bajada de Reyes!
Subtítulo de invitación.
Fecha, hora y lugar.
Botón para conocer el evento.
Botón para confirmar asistencia.
Ilustración SVG principal.
Elementos decorativos animados.
4.3 Orquestas
Mostrar las orquestas participantes.
Cada orquesta tendrá nombre, imagen y descripción opcional.
Generar las tarjetas dinámicamente desde los datos.
Permitir agregar, eliminar y modificar orquestas desde data.js.
Diseño responsive.
4.4 Ubicación
Nombre del establecimiento.
Dirección.
Imagen del lugar.
Botón para abrir Google Maps.
URL configurable desde los datos del proyecto.
4.5 Cronograma
como una Línea de tiempo vertical alternada.
Mostrar las actividades del evento.
Cada actividad tendrá hora, título, descripción e icono.
Renderizado dinámico desde data.js.
Diseño tipo timeline o agenda visual.
4.6 Asistencia
Crear una sección de invitación.
Mostrar un mensaje llamativo.
Botón de confirmación.
Abrir un formulario externo.

IMPORTANTE: No desarrollar un formulario dentro de la landing page. La confirmación se realizará exclusivamente mediante un enlace externo configurable.

4.7 Footer colorido
Logo oficial.
Nombre del evento.
Mensaje de agradecimiento.
Redes sociales configurables.
Año del evento.
Enlaces de navegación.
5. Arquitectura modular

Separar los datos, configuración, componentes y estilos.

Estructura de carpetas
text
bajada-de-reyes/
│
├── PLAN.md
├── DESIGN.md
├── README.md
├── index.html
│
├── assets/
│   ├── img/
│   ├── svg/
│   └── fonts/
│
├── css/
│   ├── variables.css
│   ├── styles.css
│   ├── components.css
│   ├── animations.css
│   └── responsive.css
│
└── js/
    ├── main.js
    ├── config.js
    ├── data.js
    ├── utils.js
    │
    └── components/
        ├── navbar.js
        ├── hero.js
        ├── orquestas.js
        ├── ubicacion.js
        ├── cronograma.js
        ├── asistencia.js
        └── footer.js

Responsabilidad de los archivos

config.js

Logo.
Paleta de colores.
URL del formulario.
URL de Google Maps.
Configuración general.

data.js

Información del evento.
Orquestas.
Cronograma.
Redes sociales.
Contenido editable.

main.js

Inicialización de la aplicación.
Importación de componentes.
Renderizado de las secciones.
Inicialización de funcionalidades.

components/

Cada archivo debe implementar una sección independiente.
Evitar duplicación de código.
Utilizar funciones reutilizables.
Mantener responsabilidades específicas.
6. Sistema de datos

Toda la información variable debe estar centralizada.

Ejemplo:

javascript
export const EVENTO = {
  nombre: "Bajada de Reyes",
  fecha: "",
  hora: "",
  lugar: "",
  direccion: "",
  logo: "assets/img/logo-evento.png",
  formulario: "",
  maps: ""
};

export const ORQUESTAS = [];

export const CRONOGRAMA = [];

export const REDES_SOCIALES = [];


No colocar información variable directamente en los componentes.

No inventar fechas, direcciones, nombres de orquestas ni enlaces reales. Utilizar valores pendientes cuando la información no haya sido proporcionada.

7. Sistema de animaciones

Implementar animaciones mediante CSS y JavaScript.

Requisitos:

Animaciones SVG independientes.
Animaciones de entrada.
Elementos flotantes.
Efectos de brillo.
Transiciones entre estados.
Microinteracciones.
Animaciones al hacer scroll.

Utilizar Intersection Observer para activar las animaciones de entrada.

Respetar prefers-reduced-motion.

8. Logo e iconografía
Logo
Utilizar el logo oficial proporcionado.
Mantener sus proporciones.
No modificar su identidad gráfica.
Permitir reemplazarlo desde config.js.
Utilizarlo en navbar y footer.
Font Awesome

Incluir Font Awesome 6 mediante CDN.

Utilizar iconos para:

Inicio.
Música.
Ubicación.
Calendario.
Hora.
Asistencia.
Redes sociales.
Navegación.

Preferir Font Awesome Free Solid y Brands.

9. Responsive design

Implementar una estrategia Mobile First.

Validar en:

Móviles pequeños.
Móviles grandes.
Tablets.
Laptops.
Monitores de escritorio.

El diseño debe adaptarse sin desbordamientos ni elementos cortados.

10. Rendimiento y calidad
Optimizar imágenes.
Utilizar lazy loading cuando corresponda.
Evitar JavaScript innecesario.
Evitar animaciones que provoquen problemas de rendimiento.
Mantener código legible.
Utilizar HTML semántico.
Garantizar accesibilidad básica.
Verificar enlaces externos.
Evitar errores en consola.
11. Etapas de desarrollo
Fase 1: Preparación
Revisar PLAN.md y DESIGN.md.
Crear estructura de carpetas.
Configurar archivos principales.
Definir variables globales.
Fase 2: Maquetación
Navbar.
Hero.
Orquestas.
Ubicación.
Cronograma.
Asistencia.
Footer.
Fase 3: Modularización
Implementar componentes.
Conectar data.js.
Conectar config.js.
Verificar renderizado dinámico.
Fase 4: Animaciones
Integrar ilustraciones SVG.
Animar elementos internos.
Implementar efectos CSS.
Agregar interacciones.
Fase 5: Responsive
Adaptar todas las secciones.
Revisar navegación móvil.
Optimizar recursos.
Fase 6: Validación
Revisar contenido.
Comprobar botones.
Validar enlaces.
Verificar accesibilidad.
Corregir errores.
Actualizar README.md.
12. Criterios de aceptación

El proyecto se considerará terminado cuando:

Todas las secciones estén implementadas.
El logo se visualice correctamente.
Las orquestas se generen desde los datos.
El cronograma se genere desde los datos.
Google Maps abra correctamente.
El botón de asistencia abra el formulario externo.
Las ilustraciones SVG tengan animaciones internas.
Font Awesome esté integrado.
El menú móvil funcione.
La página sea responsive.
La configuración esté centralizada.
No existan errores críticos en consola.
README.md documente la administración.
13. Instrucciones para agentes de IA

Antes de desarrollar:

Leer PLAN.md completo.
Leer DESIGN.md completo.
Revisar la estructura existente del proyecto.
Identificar recursos disponibles, especialmente logo e ilustraciones SVG.
Respetar las decisiones de arquitectura y diseño.

Durante el desarrollo:

Trabajar por fases.
No implementar todo en un único archivo.
No duplicar componentes.
No inventar información del evento.
No reemplazar recursos oficiales sin autorización.
Mantener sincronizados los datos y la interfaz.
No modificar el diseño definido en DESIGN.md sin justificación.

Al finalizar cada fase:

Verificar los archivos modificados.
Comprobar que las funcionalidades sigan funcionando.
Informar qué se implementó.
Documentar pendientes y problemas encontrados.

PRINCIPIO GENERAL: El proyecto debe ser visualmente atractivo, técnicamente ordenado y fácilmente administrable por personas que no necesitan conocer toda la lógica interna del código.