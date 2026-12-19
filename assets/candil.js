/* Candil de enfermeria dibujado con ceros y unos.
   Cada elemento con data-candil recibe la rejilla y la animacion: caen columnas
   de digitos, como en Matrix, y donde pasan se va dibujando el candil.
   Al terminar espera un momento y vuelve a empezar. Con "reducir movimiento"
   el candil se dibuja fijo, sin animacion. */
(function () {
  'use strict';

  var LAMP = [
    '...#............................................',
    '..###...........................................',
    '.####....................##.....................',
    '######.................#####....................',
    '######.................#####....................',
    '#####..................#####....................',
    '.######..............#########......####........',
    '....#####..........############....#######......',
    '.....#######.....###########################....',
    '.......##############################.....###...',
    '........#############################.......###.',
    '..........##########################.........###',
    '...........#########################.........###',
    '............##############################..###.',
    '.............#################################..',
    '...............####################.#####.......',
    '.................################...####........',
    '....................###########.................',
    '....................###########.................',
    '.................###############................',
    '..................###############...............',
  ];

  var FILAS = LAMP.length;
  var COLUMNAS = LAMP[0].length;
  var MS_POR_FILA = 42;
  var ESPERA = 2200;

  function construir(pre) {
    var tam = Number(pre.getAttribute('data-candil')) || 3;
    pre.style.fontSize = tam + 'px';
    pre.textContent = '';

    var celdas = [];
    for (var f = 0; f < FILAS; f++) {
      var fila = [];
      for (var c = 0; c < COLUMNAS; c++) {
        var celda = document.createElement('span');
        celda.textContent = '0';
        pre.appendChild(celda);
        fila.push(celda);
      }
      pre.appendChild(document.createTextNode('\n'));
      celdas.push(fila);
    }
    return celdas;
  }

  function fijar(celdas) {
    for (var f = 0; f < FILAS; f++) {
      for (var c = 0; c < COLUMNAS; c++) {
        var esUno = LAMP[f][c] === '#';
        celdas[f][c].className = esUno ? 'u' : 'z';
        celdas[f][c].textContent = esUno ? '1' : '0';
      }
    }
  }

  function animar(pre) {
    var celdas = construir(pre);
    var retraso = [];
    for (var i = 0; i < COLUMNAS; i++) retraso.push(Math.random() * 900);

    var inicio = performance.now();

    function cuadro(ahora) {
      var t = ahora - inicio;
      var activos = 0;

      for (var c = 0; c < COLUMNAS; c++) {
        var cabeza = (t - retraso[c]) / MS_POR_FILA;
        if (cabeza < 0) { activos++; continue; }

        for (var f = 0; f < FILAS; f++) {
          var celda = celdas[f][c];
          if (f < cabeza - 3) {
            var esUno = LAMP[f][c] === '#';
            celda.className = esUno ? 'u' : 'z';
            celda.textContent = esUno ? '1' : '0';
          } else if (f <= cabeza) {
            activos++;
            celda.className = f === Math.floor(cabeza) ? 'h' : 'c';
            celda.textContent = Math.random() < 0.5 ? '1' : '0';
          }
        }
      }

      if (activos > 0) {
        requestAnimationFrame(cuadro);
        return;
      }

      setTimeout(function () { animar(pre); }, ESPERA);
    }

    requestAnimationFrame(cuadro);
  }

  function iniciar() {
    var reducir = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var candiles = document.querySelectorAll('[data-candil]');

    for (var i = 0; i < candiles.length; i++) {
      if (reducir) {
        fijar(construir(candiles[i]));
      } else {
        animar(candiles[i]);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
