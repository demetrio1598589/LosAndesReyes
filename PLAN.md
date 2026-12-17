1. Instrucciones para agentes de IA

Antes de desarrollar:

Leer PLAN.md completo.
Leer DESIGN.md completo.
Revisar los datos oficiales centralizados en `js/data.js`.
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

2. Actualizaciones

utilizar SVG oficiales de la identidad visual, conservando el arte y ajustando únicamente el lienzo.
actualizar las tarjetas acorde a los datos oficiales y las imágenes dentro de `assets/img/orquestas/` (podrían ser 4, 3 o solo 2).
actualizar el mapa de lugar y quitar el svg actual.
una nueva vista para ubicacion de como llegar.

## Estado de implementación

- [x] Los datos oficiales del evento están centralizados en `js/data.js`.
- [x] Los logotipos principales usan versiones SVG oficiales con el lienzo recortado al contenido y el fondo celeste original.
- [x] Las tarjetas principales muestran Imperio Sur y Rumba Baby.
- [x] El cronograma está configurado a las 6:00 PM, 7:00 PM, 8:00 PM y 12:00 AM.
- [x] La sección de ubicación usa el mapa oficial de Google Maps.
- [x] El botón "Cómo llegar" abre una vista independiente.
- [x] La vista "Cómo llegar" conserva el header/footer y tiene fondo celeste con decoraciones blancas.
- [x] Se retiró la tarjeta repetida de ubicación y el mapa ocupa todo el ancho disponible.
- [x] El footer enlaza los perfiles oficiales de Facebook, Instagram, TikTok, YouTube y X.
- [x] Los recursos de agrupaciones usados por la interfaz están dentro de `assets/img/orquestas/`.
