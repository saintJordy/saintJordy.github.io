# Diseño: web de portafolio de Jorge Laguna

**Fecha:** 2026-12-12
**Estado:** aprobado por Jorge (11-dic-2026 / 12-dic-2026, dos sesiones)
**Ubicación del proyecto:** `E:\PROYECTOS SOTWARE\portafolio-web`

---

## 1. Objetivo

Que un reclutador que abra el sitio **vea los 6 proyectos funcionando en menos de 2 minutos**,
sin necesidad de leer un PDF ni instalar nada.

Público objetivo: reclutadores técnicos (salud/HealthTech y software), LinkedIn y portales de
empleo remoto. Hoy la web es la prueba; el tráfico lo traen las publicaciones en LinkedIn y
las compariciones en grupos de SENA y empleo en salud.

No es un sitio de contenido ni un blog: es una pieza de argumentación profesional.

## 2. Decisiones tomadas

| Tema | Decisión | Motivo |
|---|---|---|
| Objetivo | Ver los 6 proyectos funcionando en 2 minutos | Definido por Jorge |
| Videos | Grabados automáticamente con Playwright | Definido por Jorge |
| Alojamiento | GitHub Pages (`saintjordy.github.io`), repo `portafolio-web` | Gratis, sin tarjeta, ya está autenticado con `gh`, queda en su cuenta |
| Idioma | Bilingüe desde el día 1: ES por defecto + botón de inglés | Definido por Jorge ("botón de inglés, pensando a futuro") |
| Tecnología | HTML + CSS + JS puro, sin framework ni build | Simple de mantener, sin dependencias que se rompan |
| Estilo | Sobrio, alto contraste, pensado para lectura rápida | Un reclutador de 45 segundos |

Alternativas descartadas: Cloudflare Pages (requiere cuenta; se puede migrar después),
AWS S3 + CloudFront (exige tarjeta, IAM y mantenimiento; innecesario para una web estática),
Next.js/Astro/Hugo (build step y dependencias sin ganancia real aquí).

## 3. Estructura de la página

1. **Portada** — foto, nombre, titular corto, frase de posicionamiento, tres botones
   (Ver los proyectos / Descargar CV / Escríbeme), y un video de 60–90 s con su voz.
2. **Cómo pensé esto** — 3 líneas que cuentan el problema real que motivó los proyectos.
3. **Los 6 proyectos** — una tarjeta por proyecto: video, problema real → solución,
   stack, y enlace "Ver el código" que abre GitHub.
4. **Mi perfil en dos columnas** — perfil clínico / perfil técnico.
5. **Lo que estoy buscando** — rol objetivo, 100 % remoto, base Popayán, motivo del cambio.
6. **Certificaciones y formación** — las 18 del CV, agrupadas.
7. **Contacto** — WhatsApp, email, LinkedIn, GitHub, descarga del CV.

## 4. Los 6 proyectos y cómo se demuestra cada uno

| Proyecto | Demo | Cómo se produce |
|---|---|---|
| Reporte mensual de horas | Video: buscar enfermero, marcar turnos, generar PDF | FastAPI corriendo en local |
| Gestión de cambios de turno | **Live** (iframe) + video de respaldo | App estática → GitHub Pages del repo |
| Piel Sana | Video: catálogo, producto, carrito | Django + Next.js en local; si no arranca, capturas del frontend |
| Kardex y Targetón | Video: el PDF generado, página a página | Es de consola; se muestra el PDF con un visor |
| Encriptador | **Live** (iframe) + video de respaldo | App estática → GitHub Pages del repo |
| **Mis Finanzas** | Video: pantalla de clave, resumen con datos de ejemplo, registrar un gasto | Node.js local (`servidor.js`) |

Cada video: WebM sin audio, loop, `poster` con la captura PNG ya generada. Si el video no carga,
se ve la imagen: nunca queda un hueco vacío.

**Actualización 13-dic-2026:** se publicó `mis-finanzas` (6.º proyecto). Es el proyecto más
completo del portafolio (app web + APK de Android + sincronización por red local + PDF propio) y
va primero en la web. Los dos proyectos estáticos (Encriptador y cambios de turno) se muestran
además **en vivo** dentro de la propia web, copiando sus archivos a `assets/demos/`, para no
depender de que cada repo tenga GitHub Pages activado.

## 5. Contenido de las tarjetas de proyecto

Cada tarjeta responde, en este orden: **problema real → qué construí → con qué → ver el código**.

Textos base (se afinan en la implementación):

1. **Reporte mensual de horas** — En urgencias el reporte de horas se armaba a mano, turno por
   turno, y se perdían horas. Ahora se marcan los turnos en pantalla y la app genera el PDF del
   formato institucional. *Python · FastAPI · pandas · ReportLab.*
2. **Gestión de cambios de turno** — Los cambios de turno se anotaban en un cuaderno y se
   perdían. Ahora se solicitan, se registran y queda la bitácora. *HTML · CSS · JavaScript · jsPDF.*
3. **Kardex de enfermería y Targetón** — El kardex se diligenciaba a mano y el Targetón se
   armaba en Word. Ahora se genera en PDF con los datos ya cargados. *Python · ReportLab.*
4. **Piel Sana** — Un e-commerce completo como proyecto de formación: catálogo con control de
   stock, carrito, checkout y autenticación por tokens. *Django 5 · DRF · JWT · Next.js · React.*
5. **Encriptador** — Cifra y descifra texto en el navegador, sin backend. *HTML · CSS · JavaScript.*
6. **Mis Finanzas** — Llevar las finanzas personales en una hoja de cálculo se desordena y la app
   del celular no pasa los datos a la PC. Esta app registra en el celular, sincroniza con la PC por
   la red local, funciona sin cuentas y sin internet, y genera el PDF del reporte dentro de la app.
   Se instala en Android. *JavaScript · Node.js · PWA · Android.*

## 6. Idioma (ES/EN)

- Todo el texto visible sale de `assets/i18n.js`: dos objetos, `es` y `en`, con las mismas claves.
- Español es el idioma por defecto; el botón de la cabecera alterna entre español e inglés y
  **guarda la preferencia en `localStorage`**. Un texto puede tener variantes por idioma con el
  atributo `data-i18n-alt`.
- Se implementan las dos versiones completas desde el inicio, para que el botón funcione hoy.
- El texto largo (biografía, descripciones de proyecto) va en los archivos de idioma, no en el HTML.

## 7. Archivos

```
portafolio-web/
  index.html
  assets/
    estilo.css          variables, layout, responsive, modo oscuro
    app.js              scroll, botón de idioma, lightbox de video, WhatsApp
    i18n.js             textos ES y EN
    video/              webm de las demos
    img/                capturas PNG (poster de los videos, foto, favicon)
  docs/
    CV-Jorge-Laguna.pdf copia del CV para descarga
  README.md
  LICENSE
```

Sin build. `index.html` + CSS + JS estáticos, publicados con GitHub Pages.

## 8. Detalles de publicación

- Repo `saintJordy/portafolio-web`, público, con `LICENSE` (MIT) y README.
- GitHub Pages servido desde la rama `main`, carpeta `/` (o `docs`, según lo que resulte más simple).
- URL final: `https://saintjordy.github.io`.
- Título y meta description en español e inglés, Open Graph con imagen de portada,
  `favicon` propio, `sitemap.xml` y `robots.txt` para indexación.
- Enlaces en el CV (sección de contacto) y en LinkedIn (sitio web) apuntando a la URL.

## 9. Riesgos y plan B

| Riesgo | Plan B |
|---|---|
| Falla la descarga de Chromium (~130 MB) | Grabar con el Chrome ya instalado vía CDP (`Page.startScreencast`) |
| Piel Sana no arranca (Django 5.2 vs 6.1, Next dev) | La tarjeta queda con capturas del frontend, sin video |
| El navegador del reclutador no reproduce WebM | El `poster` PNG cubre ese caso |
| El iframe de las apps live falla por rutas | Se muestra el video en su lugar |

## 10. Criterios de aceptación

- [ ] `https://saintjordy.github.io` carga en menos de 3 s con conexión normal.
- [ ] El botón ES/EN cambia **todo** el texto visible, incluido el título de las tarjetas.
- [ ] Las 6 tarjetas de proyecto muestran video o imagen, nunca un hueco vacío.
- [ ] Cada tarjeta abre el repositorio correcto de GitHub.
- [ ] El CV se descarga desde la web.
- [ ] WhatsApp, email y LinkedIn son clicables desde móvil.
- [ ] Se ve bien en 375 px (móvil) y 1440 px (escritorio).
- [ ] Ningún texto menciona al hospital, al sindicato ni a pacientes.

## 11. Fuera de alcance (por ahora)

- Blog o sección de artículos.
- Formulario de contacto con servidor (se usa WhatsApp + email).
- Analítica de visitas.
- Panel de administración o CMS.
- Dominio propio (se puede añadir después con Cloudflare Pages).
