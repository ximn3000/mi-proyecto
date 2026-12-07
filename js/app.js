// =====================================================
// 1. MENÚ MÓVIL: abre/cierra el menú al pulsar el botón
// =====================================================
var botonMenu = document.querySelector("#btn-menu");
var menu = document.querySelector("#menu");

botonMenu.addEventListener("click", function () {
  var abierto = menu.classList.toggle("abierto");
  botonMenu.setAttribute("aria-expanded", String(abierto));
});

// Al elegir un enlace del menú, se cierra (útil en móvil)
var enlacesMenu = document.querySelectorAll("#menu a");
for (var i = 0; i < enlacesMenu.length; i++) {
  enlacesMenu[i].addEventListener("click", function () {
    menu.classList.remove("abierto");
    botonMenu.setAttribute("aria-expanded", "false");
  });
}

// =====================================================
// 2. FLUJO PRINCIPAL: 3 pasos con validación
//    CAMBIAR: adapta pasos, campos y mensajes a tu caso.
// =====================================================
var formulario = document.querySelector("#formulario");
var indicador = document.querySelector("#indicador");
var botonAtras = document.querySelector("#btn-atras");
var botonSiguiente = document.querySelector("#btn-siguiente");
var estado = document.querySelector("#estado");
var resumen = document.querySelector("#resumen");

var pasos = [
  document.querySelector("#paso-1"),
  document.querySelector("#paso-2"),
  document.querySelector("#paso-3")
];
var pasoActual = 0;
var datos = { opcion: "", nombre: "", correo: "" };

// Muestra solo el paso indicado
function mostrarPaso(n) {
  pasoActual = n;
  for (var i = 0; i < pasos.length; i++) {
    pasos[i].hidden = (i !== n);
  }
  indicador.textContent = "Paso " + (n + 1) + " de 3";
  botonAtras.hidden = (n === 0);
  botonSiguiente.textContent = (n === 2) ? "Confirmar" : "Siguiente";
  estado.textContent = "";
}

// Escribe o borra un mensaje de error de un campo
function marcarError(idCampo, idError, mensaje) {
  var error = document.querySelector("#" + idError);
  error.textContent = mensaje;
  if (idCampo) {
    var campo = document.querySelector("#" + idCampo);
    campo.setAttribute("aria-invalid", mensaje ? "true" : "false");
  }
}

// Validación del paso 1
function validarPaso1() {
  var elegido = document.querySelector("input[name='opcion']:checked");
  if (!elegido) {
    marcarError(null, "error-opcion", "Elige una opción para continuar.");
    return false;
  }
  marcarError(null, "error-opcion", "");
  datos.opcion = elegido.value;
  return true;
}

// Validación del paso 2
function validarPaso2() {
  var nombre = document.querySelector("#nombre");
  var correo = document.querySelector("#correo");
  var correcto = true;

  if (nombre.value.trim() === "") {
    marcarError("nombre", "error-nombre", "Escribe tu nombre.");
    correcto = false;
  } else {
    marcarError("nombre", "error-nombre", "");
  }

  if (!correo.checkValidity() || correo.value.trim() === "") {
    marcarError("correo", "error-correo", "Escribe un correo válido, por ejemplo ana@ejemplo.com.");
    correcto = false;
  } else {
    marcarError("correo", "error-correo", "");
  }

  if (correcto) {
    datos.nombre = nombre.value.trim();
    datos.correo = correo.value.trim();
  }
  return correcto;
}

// Llena la lista del paso 3 con los datos ingresados
function llenarResumen() {
  resumen.innerHTML = "";
  var lineas = [
    "Opción: " + datos.opcion,
    "Nombre: " + datos.nombre,
    "Correo: " + datos.correo
  ];
  for (var i = 0; i < lineas.length; i++) {
    var li = document.createElement("li");
    li.textContent = lineas[i];
    resumen.appendChild(li);
  }
}

// Botón Siguiente / Confirmar
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  if (pasoActual === 0 && validarPaso1()) {
    mostrarPaso(1);
    document.querySelector("#nombre").focus();
  } else if (pasoActual === 1 && validarPaso2()) {
    llenarResumen();
    mostrarPaso(2);
  } else if (pasoActual === 2) {
    estado.textContent = "¡Listo, " + datos.nombre + "! Tu solicitud fue registrada (simulación).";
    botonSiguiente.hidden = true;
    botonAtras.hidden = true;
  }
});

// Botón Atrás
botonAtras.addEventListener("click", function () {
  if (pasoActual > 0) {
    mostrarPaso(pasoActual - 1);
  }
});
