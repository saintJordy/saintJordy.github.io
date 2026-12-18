/* Portafolio de Jorge Laguna — comportamiento: idioma ES/EN y visor de demos.
   Sin dependencias: todo es JavaScript plano. */
(function () {
  'use strict';

  var CLAVE_IDIOMA = 'portafolio_idioma';
  var textos = window.I18N || { es: {}, en: {} };
  var porDefecto = window.I18N_IDIOMA_POR_DEFECTO || 'es';

  function idiomaGuardado() {
    try {
      var g = localStorage.getItem(CLAVE_IDIOMA);
      if (g === 'es' || g === 'en') return g;
    } catch (e) { /* sin almacenamiento */ }
    return porDefecto;
  }

  function guardarIdioma(idioma) {
    try { localStorage.setItem(CLAVE_IDIOMA, idioma); } catch (e) { /* sin almacenamiento */ }
  }

  function aplicarIdioma(idioma) {
    var dic = textos[idioma] || textos[porDefecto];
    document.documentElement.lang = idioma;

    var conTexto = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < conTexto.length; i++) {
      var el = conTexto[i];
      var clave = el.getAttribute('data-i18n');
      if (dic[clave] != null) el.textContent = dic[clave];
    }

    var conTitulo = document.querySelectorAll('[data-i18n-title]');
    for (var j = 0; j < conTitulo.length; j++) {
      var t = conTitulo[j];
      var ct = t.getAttribute('data-i18n-title');
      if (dic[ct] != null) t.title = dic[ct];
    }

    var conContenido = document.querySelectorAll('[data-i18n-content]');
    for (var k = 0; k < conContenido.length; k++) {
      var c = conContenido[k];
      var cc = c.getAttribute('data-i18n-content');
      if (dic[cc] != null) c.setAttribute('content', dic[cc]);
    }

    if (dic['meta.title']) document.title = dic['meta.title'];
    guardarIdioma(idioma);
  }

  var idiomaActual = idiomaGuardado();
  aplicarIdioma(idiomaActual);

  var btnIdioma = document.getElementById('btn-idioma');
  if (btnIdioma) {
    btnIdioma.addEventListener('click', function () {
      idiomaActual = idiomaActual === 'es' ? 'en' : 'es';
      aplicarIdioma(idiomaActual);
    });
  }

  /* ---------- visor de demos en vivo ---------- */
  var visor = document.getElementById('visor');
  var marco = document.getElementById('visor-marco');
  var titulo = document.getElementById('visor-titulo');
  var cerrar = document.getElementById('visor-cerrar');

  function abrirDemo(url, nombre) {
    if (!visor || !marco) return;
    marco.src = url;
    if (titulo) titulo.textContent = nombre || 'Demo';
    visor.hidden = false;
    document.body.style.overflow = 'hidden';
    if (cerrar) cerrar.focus();
  }

  function cerrarDemo() {
    if (!visor) return;
    visor.hidden = true;
    if (marco) marco.src = 'about:blank';
    document.body.style.overflow = '';
  }

  var botonesDemo = document.querySelectorAll('[data-demo]');
  for (var d = 0; d < botonesDemo.length; d++) {
    (function (boton) {
      boton.addEventListener('click', function () {
        var tarjeta = boton.closest('.tarjeta');
        var nombre = tarjeta ? tarjeta.querySelector('h3') : null;
        abrirDemo(boton.getAttribute('data-demo'), nombre ? nombre.textContent : 'Demo');
      });
    })(botonesDemo[d]);
  }

  if (cerrar) cerrar.addEventListener('click', cerrarDemo);
  if (visor) {
    visor.addEventListener('click', function (ev) {
      if (ev.target === visor) cerrarDemo();
    });
  }
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && visor && !visor.hidden) cerrarDemo();
  });

  /* ---------- videos de las demos ---------- */
  /* Cada tarjeta tiene su imagen (poster). El video solo se carga si el archivo
     existe de verdad: asi no hay errores en consola ni huecos vacios cuando
     todavia no se ha grabado una demo. Con "reducir movimiento" no se reproducen. */
  var videos = document.querySelectorAll('.media video[data-video]');
  var reducir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  for (var v = 0; v < videos.length; v++) {
    (function (video) {
      var url = video.getAttribute('data-video');
      if (!url) return;

      var activar = function () {
        var fuente = document.createElement('source');
        fuente.src = url;
        fuente.type = 'video/webm';
        video.appendChild(fuente);
        video.load();
        if (!reducir) {
          var p = video.play();
          if (p && p.catch) p.catch(function () { /* el navegador pidio interaccion */ });
        }
      };

      if (window.fetch) {
        fetch(url, { method: 'HEAD' }).then(function (r) {
          if (r && r.ok) activar();
        }).catch(function () { /* no existe: se queda el poster */ });
      } else {
        activar();
      }
    })(videos[v]);
  }

  /* ---------- seccion activa en el menu ---------- */
  var enlaces = document.querySelectorAll('.nav a[href^="#"]');
  var secciones = [];
  for (var e = 0; e < enlaces.length; e++) {
    var id = enlaces[e].getAttribute('href').slice(1);
    var seccion = document.getElementById(id);
    if (seccion) secciones.push({ el: seccion, enlace: enlaces[e] });
  }

  function marcarActiva() {
    var limite = window.innerHeight / 3;
    var actual = null;
    for (var s = 0; s < secciones.length; s++) {
      if (secciones[s].el.getBoundingClientRect().top <= limite) actual = secciones[s];
    }
    for (var m = 0; m < secciones.length; m++) {
      secciones[m].enlace.className = secciones[m] === actual ? 'activa' : '';
    }
  }

  marcarActiva();

  var pendiente = false;
  window.addEventListener('scroll', function () {
    if (pendiente) return;
    pendiente = true;
    window.requestAnimationFrame(function () {
      pendiente = false;
      marcarActiva();
    });
  });
})();
