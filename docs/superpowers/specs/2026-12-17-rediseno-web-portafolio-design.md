# Rediseño de la web del portafolio — 17-dic-2026

## Objetivo

Cambiar **solo el diseño** de `https://saintjordy.github.io` (repo `saintJordy.github.io`, carpeta local
`E:\PROYECTOS SOTWARE\portafolio-web`). El diseño actual (fondo azul oscuro, rejilla de tarjetas) se ve
genérico. Se busca una página de una sola columna, clara, con identidad propia.

**No cambia:** textos, enlaces, los 6 videos, las 2 demos en vivo, el cambio ES/EN, que el CV no se publica,
que no aparece la cara de Jorge.

## Decisiones tomadas con Jorge

| Tema | Decisión |
|---|---|
| Dirección | Híbrida: portada minimalista + proyectos con video |
| Fondo | Blanco, con un único color de acento |
| Acento | Verde `#0f8a5f` en todo (candil, botones, enlaces, etiquetas) |
| Símbolo | El candil de enfermería dibujado con ceros y unos |
| Cabecera y portada | Candil pequeño en la cabecera; portada de texto centrado |
| Proyectos | Filas: texto a la izquierda, video a la derecha |

## El candil

- Es una rejilla de **48 columnas × 21 filas** de caracteres. Donde va el dibujo se pone `1`, en el fondo `0`.
- La silueta sale de la imagen de referencia del candil (lámpara de aceite: pico con llama a la izquierda,
  tapa con botón, asa en aro a la derecha, base).
- No es una imagen: se genera en el HTML, así que escala a cualquier tamaño.
- Colores: los unos en `#0f8a5f`, los ceros en `#d8f0e4`.
- Se usa en la cabecera (pequeño) y en el favicon.

### Animación (elegida por Jorge: opción B, en bucle)

- Al cargar caen columnas de ceros y unos, como en Matrix, y donde van pasando se va dibujando el candil.
- Cada columna arranca con un retraso al azar de hasta 0,9 s y baja a 42 ms por fila.
- Al terminar espera 2,2 s, se borra y vuelve a empezar.
- Con "reducir movimiento" del sistema, el candil se dibuja fijo, sin animación.
- Vive en `assets/candil.js`; el HTML solo pone `<pre class="candil" data-candil="3">`.

## Paleta y tipografía

| Uso | Color |
|---|---|
| Fondo | `#ffffff` |
| Texto | `#14101f` |
| Texto secundario | `#6b7280` |
| Acento (botones, enlaces, etiquetas, unos) | `#0f8a5f` |
| Fondo de los ceros | `#d8f0e4` |
| Líneas divisorias | `#eef0f2` |

Tipografía: `system-ui` (la misma de hoy). Titular de portada 30 px en escritorio, se reduce en móvil.

## Estructura final de la página

1. **Cabecera** — candil pequeño + "Jorge Laguna", menú (Proyectos, Perfil, Certificaciones, Contacto), botón EN.
2. **Portada** — centrada: nombre, titular en verde, frase, dos botones ("Ver los 6 proyectos", "Pedir el CV").
3. **Cómo pensé esto** — los 3 pasos, numerados.
4. **Los 6 proyectos** — una fila por proyecto: a la izquierda nombre, "El problema", "Qué construí", stack y
   botones ("Ver el código" y, en los dos que aplica, "Probar la app"); a la derecha el video con su `poster`.
5. **Perfil** — dos columnas: clínico y técnico.
6. **Lo que estoy buscando** — tres bloques: rol objetivo, modalidad, por qué el cambio.
7. **Certificaciones y formación** — dos columnas: datos/tecnología y salud.
8. **Contacto** — botones: correo, LinkedIn, GitHub, pedir el CV.
9. **Pie** — igual que hoy.

## Cambios en archivos

| Archivo | Qué se hace |
|---|---|
| `index.html` | Se reordena el marcado: cabecera, portada centrada, proyectos en filas en vez de rejilla |
| `assets/estilo.css` | Se reescribe completo: tema claro, una sola columna, filas de proyecto |
| `assets/candil.js` | Nuevo: genera el candil en los elementos con `data-candil` |
| `assets/img/favicon.png` | Se regenera a partir de la misma rejilla del candil |
| `assets/img/og.png` | Se regenera con el tema nuevo: fondo blanco, candil en verde y el nombre |
| `assets/i18n.js`, `assets/app.js`, `assets/video/*`, `assets/demos/*` | No se tocan |

## Verificación antes de publicar

1. La página carga en `https://saintjordy.github.io` (o en local) sin errores de consola.
2. Los 6 videos reproducen y las 2 demos abren en la ventana emergente.
3. El botón EN cambia el idioma y la preferencia se recuerda.
4. En 360 px de ancho no hay desbordes horizontales.
5. El candil se ve nítido en la cabecera y el favicon aparece en la pestaña.

## Fuera de alcance

- No se publican nuevos proyectos ni se cambian textos.
- No se agrega el CV a la web.
- No se cambia el despliegue (sigue en la rama `gh-pages` con `.nojekyll`).
