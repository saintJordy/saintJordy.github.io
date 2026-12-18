/* Imagenes de los costados: una por seccion, con fundido al cambiar.
   Solo se ven en pantallas anchas; en movil no se crean. */
(function () {
  'use strict';

  var SECCIONES = [
    { id: 'inicio', img: 'assets/img/lados/lado-portada.jpg' },
    { id: 'como', img: 'assets/img/lados/lado-como.jpg' },
    { id: 'proyectos', img: 'assets/img/lados/lado-proyectos.jpg' },
    { id: 'perfil', img: 'assets/img/lados/lado-perfil.jpg' },
    { id: 'busco', img: 'assets/img/lados/lado-busco.jpg' },
    { id: 'certificaciones', img: 'assets/img/lados/lado-certificaciones.jpg' },
    { id: 'contacto', img: 'assets/img/lados/lado-contacto.jpg' }
  ];

  var paneles = [];

  function crearPanel(clase) {
    var aside = document.createElement('aside');
    aside.className = 'lado ' + clase;
    aside.setAttribute('aria-hidden', 'true');

    for (var i = 0; i < SECCIONES.length; i++) {
      var img = document.createElement('img');
      img.src = SECCIONES[i].img;
      img.alt = '';
      img.loading = 'lazy';
      img.setAttribute('data-seccion', SECCIONES[i].id);
      aside.appendChild(img);
    }

    document.body.appendChild(aside);
    paneles.push(aside);
  }

  function activar(id) {
    for (var p = 0; p < paneles.length; p++) {
      var imagenes = paneles[p].children;
      for (var i = 0; i < imagenes.length; i++) {
        imagenes[i].className = imagenes[i].getAttribute('data-seccion') === id ? 'activa' : '';
      }
    }
  }

  function seccionActual() {
    var mitad = window.innerHeight / 2;
    var actual = SECCIONES[0].id;

    for (var i = 0; i < SECCIONES.length; i++) {
      var el = document.getElementById(SECCIONES[i].id);
      if (el && el.getBoundingClientRect().top <= mitad) actual = SECCIONES[i].id;
    }
    return actual;
  }

  function alDesplazar() {
    activar(seccionActual());
  }

  function iniciar() {
    crearPanel('lado-izq');
    crearPanel('lado-der');
    alDesplazar();

    var pendiente = false;
    window.addEventListener('scroll', function () {
      if (pendiente) return;
      pendiente = true;
      window.requestAnimationFrame(function () {
        pendiente = false;
        alDesplazar();
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
