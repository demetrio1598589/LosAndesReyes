DESIGN.md — Sistema de diseño Bajada de Reyes
1. Concepto creativo

Diseñar una landing page para un evento de Bajada de Reyes con una identidad visual festiva, moderna, colorida y profesional.

La experiencia debe transmitir:

Celebración.
Alegría.
Música.
Tradición.
Unión.
Diversión.
Dirección artística

Combinar tres conceptos:

Festival musical moderno.
Celebración tradicional de Bajada de Reyes.
Ilustración vectorial contemporánea.

Evitar una apariencia demasiado infantil, corporativa o genérica.

El resultado debe parecer la página oficial de un evento musical y cultural.

2. Identidad cromática
Colores principales
Nombre	Código	Uso
Celeste	#00C8FF	Color principal, fondos y destacados
Azul oscuro	#003462	Textos, títulos y fondos de contraste
Colores complementarios
Nombre	Código	Uso
Rosado	#FF287A	Botones y detalles
Amarillo	#FFD000	Estrellas y elementos festivos
Verde	#009C00	Detalles y acentos
Colores pastel
Nombre	Código	Uso
Rosa pastel	#FFC4E1	Fondos secundarios
Beige	#FAE2B5	Tarjetas y detalles
Verde pastel	#D7E6CE	Fondos decorativos
Reglas de aplicación
El celeste debe ser el color protagonista.
El azul oscuro debe proporcionar contraste y legibilidad.
Los colores vibrantes deben utilizarse como acentos.
Los tonos pastel deben suavizar las composiciones.
Evitar utilizar todos los colores con la misma intensidad en una sola sección.

Utilizar variables CSS globales.

3. Tipografía
Títulos

Utilizar Fredoka o Baloo 2.

Características:

Grandes.
Expresivos.
Amigables.
Con personalidad.
Textos

Utilizar Poppins o Nunito Sans.

Características:

Buena legibilidad.
Pesos variados.
Interlineado cómodo.
Jerarquía visual clara.

Cargar las fuentes mediante Google Fonts.

4. Logotipo

El logo oficial es un elemento fundamental de la identidad visual.

Reglas:

Ubicación principal en el navbar.
Reutilización en el footer.
Mantener proporciones originales.
No modificar colores ni formas.
Utilizar object-fit: contain.
No colocar fondos que dificulten su lectura.
Permitir reemplazar el archivo desde la configuración.

Ruta predeterminada:

assets/img/logo-evento.png

Si no existe el logo, utilizar un placeholder visual discreto.

No inventar ni generar un logo que pretenda ser el oficial.

5. Iconografía

Utilizar Font Awesome 6 Free.

CDN:

https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css

Iconos sugeridos
Elemento	Icono
Inicio	fa-house
Orquestas	fa-music
Ubicación	fa-location-dot
Cronograma	fa-calendar-days
Hora	fa-clock
Asistencia	fa-ticket
Confirmación	fa-circle-check
Mapa	fa-map-location-dot
Corona	fa-crown
Regalos	fa-gift
Estrellas	fa-star
Menú	fa-bars
Cerrar	fa-xmark

Para redes sociales utilizar Font Awesome Brands.

Reglas:

Tamaños consistentes.
Alineación correcta.
Colores de la identidad.
Efectos hover discretos.
No utilizar iconos innecesarios.
6. Estructura visual de la página
6.1 Navbar

Diseño:

Barra horizontal.
Logo a la izquierda.
Navegación a la derecha.
Botón de asistencia destacado.
Fondo claro o blanco.
Comportamiento sticky opcional.

En móviles:

Logo visible.
Botón hamburguesa.
Menú desplegable.
Botón de asistencia accesible.
6.2 Hero

Debe ser la sección visualmente más importante.

Composición:

Fondo celeste o degradado celeste de luces.
Título grande en azul oscuro.
Subtítulo.
Información del evento.
Dos llamadas a la acción.
Ilustración SVG principal.

Texto principal:

¡Celebremos juntos la Bajada de Reyes!

Texto secundario:

Una gran celebración llena de música, alegría y tradición.

Botones:

Conoce el evento.
Quiero asistir.

Incorporar una ilustración SVG de los Reyes Magos acompañada de estrellas, coronas y regalos.

La composición debe tener profundidad visual y no parecer una plantilla genérica.

6.3 Orquestas

Título:

¡La música está asegurada!

Diseño:

Fondo blanco o pastel.
Grid de tarjetas.
Fotografías destacadas.
Nombre de cada orquesta.
Descripción opcional.
Efectos hover.

Las tarjetas deben tener:

Bordes redondeados.
Sombras suaves.
Imágenes con proporciones uniformes.
Espaciado consistente.

No limitar artificialmente el número de orquestas.

6.4 Ubicación

Título:

¿Dónde nos encontramos?

Diseño:

Composición de dos columnas en escritorio.
Imagen del establecimiento.
Información de dirección.
Icono de ubicación.
Botón Cómo llegar.

En móviles:

Imagen primero.
Información debajo.
Botón a ancho disponible.
6.5 Cronograma

Título:

¡Prepárate para disfrutar!

Diseño tipo timeline o agenda.

Cada actividad debe incluir:

Hora.
Nombre.
Descripción.
Icono.

Utilizar azul oscuro, celeste y acentos de los colores complementarios.

En escritorio se puede utilizar una línea de tiempo horizontal o vertical.

En móviles utilizar una línea de tiempo vertical.

6.6 Asistencia

Sección de conversión.

Texto principal:

¡No te quedes fuera de esta gran celebración!

Diseño:

Fondo de color vibrante.
Título grande.
Texto de invitación.
Elementos decorativos SVG.
Botón de confirmación destacado.

El botón debe abrir el enlace externo de asistencia.

No diseñar un formulario interno.

6.7 Footer

Diseño:

Fondo azul oscuro.
Logo oficial.
Información del evento.
Redes sociales.
Enlaces secundarios.
Año.

Utilizar colores claros para garantizar contraste.

7. Sistema de animaciones SVG

Las ilustraciones SVG deben ser parte fundamental de la experiencia visual.

Requisito principal

No limitarse a animar el SVG completo como una sola imagen.

Analizar su estructura interna y animar individualmente los elementos que lo componen.

Animaciones propuestas

Reyes Magos

Movimiento flotante.
Pequeños desplazamientos.
Movimiento independiente de elementos secundarios.

Estrellas

Parpadeo.
Brillo.
Rotación suave.
Variaciones de escala.

Corona

Flotación.
Rotación ligera.

Regalos

Rebote.
Movimiento vertical.

Elementos decorativos

Desplazamiento horizontal.
Efecto de profundidad.
Aparición progresiva.
Implementación técnica
Preferir SVG inline.
Identificar grupos mediante IDs o clases.
Animar paths y grupos individualmente.
Utilizar CSS Keyframes.
Utilizar JavaScript cuando se necesite interacción.
Controlar los puntos de transformación.
Mantener la composición original.
No alterar la identidad gráfica.
Evitar animaciones excesivas.
Respetar prefers-reduced-motion.
Animaciones de interfaz
Fade in.
Slide up.
Scale in.
Hover.
Floating.
Glow.
Smooth transitions.

Utilizar Intersection Observer para activar animaciones de entrada al entrar las secciones en pantalla.

8. Sistema de botones
Botón primario
Fondo rosado o azul oscuro según el contexto.
Texto blanco.
Bordes redondeados.
Tipografía semibold.
Hover con cambio de tonalidad y elevación ligera.
Botón secundario
Fondo transparente.
Borde azul oscuro.
Texto azul oscuro.
Hover con fondo de color.
Botón de asistencia

Debe destacar visualmente y tener una jerarquía superior a los enlaces secundarios.

No exagerar los efectos de movimiento.

9. Sistema de tarjetas

Características generales:

Border radius entre 14 y 22 px.
Sombras suaves.
Espaciado interno consistente.
Transiciones rápidas.
Imágenes optimizadas.
Buena legibilidad.

Evitar bordes excesivamente gruesos o sombras fuertes.

10. Responsive Design

Diseñar bajo metodología Mobile First.

Móvil
Una columna.
Menú hamburguesa.
Botones accesibles.
Textos adaptados.
Ilustraciones optimizadas.
Cronograma vertical.
Tablet
Dos columnas cuando corresponda.
Tarjetas adaptables.
Navegación compacta.
Desktop
Composiciones amplias.
Hero de dos columnas.
Grid de orquestas.
Mejor aprovechamiento del espacio.
Animaciones completas.

No permitir scroll horizontal accidental.

11. Accesibilidad
Contraste suficiente.
Textos alternativos en imágenes.
Etiquetas accesibles.
Navegación mediante teclado.
Estados focus visibles.
Botones con nombres descriptivos.
Respeto por preferencias de movimiento reducido.
12. Referencia de experiencia visual

La web debe mantener una experiencia coherente de principio a fin.

La portada debe generar impacto visual.

Las orquestas deben tener protagonismo.

La ubicación y el cronograma deben ser fáciles de consultar.

La asistencia debe ser una acción clara y sencilla.

El footer debe cerrar visualmente la experiencia.

13. Reglas para agentes de IA
Respetar estrictamente la paleta definida.
No inventar elementos de identidad oficial.
No reemplazar el logo.
No alterar ilustraciones SVG originales.
No introducir nuevas tipografías sin justificación.
Mantener consistencia entre componentes.
No utilizar iconos de diferentes bibliotecas.
Evitar efectos visuales excesivos.
Priorizar legibilidad y usabilidad.
Mantener el diseño responsive.

PRINCIPIO DE DISEÑO: La landing page debe sentirse como un evento musical y cultural moderno de peru, con una identidad visual festiva de bajada de reyes, ilustraciones vivas y una experiencia digital profesional.