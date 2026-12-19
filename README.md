# Portafolio de Jorge Laguna

Web estática del portafolio profesional de **Jorge Eliecer Laguna Arenas**: enfermero con formación
en Análisis y Desarrollo de Software, con 6 proyectos propios publicados.

**Sitio:** <https://saintjordy.github.io>

## Qué hay aquí

| Carpeta / archivo | Qué es |
|---|---|
| `index.html` | La página completa |
| `assets/estilo.css` | Estilos (sin frameworks) |
| `assets/app.js` | Idioma ES/EN, visor de demos y videos |
| `assets/i18n.js` | Todos los textos en español e inglés |
| `assets/img/` | Capturas de los 6 proyectos, favicon e imagen Open Graph |
| `assets/video/` | Videos de las demos (WebM) |
| `assets/demos/` | Las dos apps que se pueden probar en vivo dentro de la web |
| `docs/superpowers/specs/` | La especificación del diseño de la web |

Sin build, sin dependencias: se abre `index.html` y funciona.

## Los 6 proyectos

| Proyecto | Repositorio |
|---|---|
| Mis Finanzas | <https://github.com/saintJordy/mis-finanzas> |
| Reporte mensual de horas | <https://github.com/saintJordy/reporte-mensual-horas> |
| Gestión de cambios de turno | <https://github.com/saintJordy/cambios-de-turno> |
| Kardex y Targetón | <https://github.com/saintJordy/kardex-targeton> |
| Piel Sana | <https://github.com/saintJordy/paginawebpielsana> |
| Encriptador | <https://github.com/saintJordy/ENCRIPTADOR> |

## Cómo verla en local

```bash
python -m http.server 8080
# abrir http://localhost:8080
```

## El CV no se publica

El CV **no** está en el repositorio ni se descarga desde la web: los botones "Pedir el CV" abren el
correo con el asunto ya puesto, y Jorge lo envía por ahí.

Motivo: el CV incluye el nombre de las instituciones donde trabajé y un contrato sindical. En una
web pública indexada eso lo ve cualquiera, incluido el empleador actual. Si en algún momento se
decide publicarlo, basta con subir el PDF a `docs/` y apuntar los botones a él.

## Videos de las demos

Los videos van en `assets/video/`, uno por proyecto, con el mismo nombre que su captura:

```
assets/video/mis-finanzas.webm
assets/video/reporte-horas.webm
assets/video/cambios-de-turno.webm
assets/video/kardex.webm
assets/video/piel-sana.webm
assets/video/encriptador.webm
```

Si un video no existe, la tarjeta muestra su imagen (`poster`), así que nunca queda un hueco vacío.

## Audio de presentación

Está previsto un audio corto con la voz de Jorge en la portada. Cuando exista, va en
`assets/audio/presentacion.mp3` y se agrega el reproductor a la portada.

## Licencia

MIT. Ver [LICENSE](LICENSE).
