DESIGN.md — Sistema de diseño Bajada de Reyes
1. Identidad cromática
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

2. Tipografía
utilizar de fonts, recomendable actualizar o descargar para tener autonomia.
Características:

Buena legibilidad.
Pesos variados.
Interlineado cómodo.
Jerarquía visual clara.

Cargar las fuentes de archivo.

3. Logotipo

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

assets/img/

Los SVG oficiales usados por la interfaz se mantienen en `assets/img/`. Para usos distintos, seleccionar una variante oficial adecuada y conservar sus formas, colores y proporciones; cualquier ajuste del lienzo debe limitarse a retirar el espacio sobrante fuera del arte.

No inventar ni generar un logo que pretenda ser el oficial.

4. Iconografía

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

5. Sistema de tarjetas

Características generales:

Border radius entre 14 y 22 px.
Sombras suaves.
Espaciado interno consistente.
Transiciones rápidas.
Imágenes optimizadas.
Buena legibilidad.

Evitar bordes excesivamente gruesos o sombras fuertes.

6. Responsive Design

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

7. Reglas para agentes de IA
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