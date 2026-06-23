const menu = [
  { nombre: 'Bruschetta Clásica',     descripcion: 'Pan tostado con tomate y albahaca fresca',    precio: 4500,  categoria: 'Entrada'      },
  { nombre: 'Tabla de Quesos',         descripcion: 'Selección de quesos importados con mermelada', precio: 7800,  categoria: 'Entrada'      },
  { nombre: 'Lomo al Vino Tinto',      descripcion: 'Lomo de res en reducción de vino tinto',       precio: 15500, categoria: 'Plato Fuerte' },
  { nombre: 'Pasta Carbonara',         descripcion: 'Pasta con tocino, huevo y queso parmesano',    precio: 10200, categoria: 'Plato Fuerte' },
  { nombre: 'Salmón a la Plancha',     descripcion: 'Filete de salmón con vegetales al vapor',      precio: 13800, categoria: 'Plato Fuerte' },
  { nombre: 'Tiramisú',               descripcion: 'Postre italiano con café y mascarpone',          precio: 5200,  categoria: 'Postre'       },
  { nombre: 'Cheesecake de Maracuyá', descripcion: 'Cheesecake cremoso con coulis de maracuyá',    precio: 4800,  categoria: 'Postre'       },
];

const reservas = [];

const categoriasFiltro = {
  'Entradas': 'Entrada',
  'Platos Fuertes': 'Plato Fuerte',
  'Postres': 'Postre',
};

let categoriaActiva = 'Todos';

const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñüÜ\s]+$/;

// Convierte un monto numérico al formato de colones costarricenses
function formatearPrecio(monto) {
  return '₡' + monto.toLocaleString('es-CR');
}

// Verifica el nombre sin mostrar mensajes, útil para habilitar el botón
function campoNombreValido(valor) {
  return valor.length >= 5 && regexNombre.test(valor);
}

// Comprueba si el correo cumple el patrón básico de email
function campoCorreoValido(valor) {
  return regexCorreo.test(valor);
}

// Revisa que la fecha exista y no sea anterior al día de hoy
function campoFechaValida(valor) {
  if (!valor) return false;
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  return new Date(valor + 'T00:00:00') >= hoy;
}

// Valida que el número de personas esté dentro del rango permitido
function campoPersonasValido(valor) {
  if (valor === '') return false;
  const cantidad = parseInt(valor, 10);
  return !isNaN(cantidad) && cantidad >= 1 && cantidad <= 20;
}

// Devuelve los platillos que corresponden al filtro seleccionado
function obtenerPlatillosVisibles() {
  if (categoriaActiva === 'Todos') {
    return menu;
  }
  const categoriaMenu = categoriasFiltro[categoriaActiva];
  return menu.filter(function (plato) {
    return plato.categoria === categoriaMenu;
  });
}

// Arma la estructura HTML de una card de platillo con createElement
function crearCardPlato(plato) {
  const columna = document.createElement('div');
  columna.className = 'col-sm-6 col-lg-4';

  const card = document.createElement('article');
  card.className = 'card-plato';

  const etiqueta = document.createElement('span');
  etiqueta.className = 'categoria-plato';
  etiqueta.textContent = plato.categoria;

  const titulo = document.createElement('h3');
  titulo.textContent = plato.nombre;

  const descripcion = document.createElement('p');
  descripcion.className = 'descripcion-plato';
  descripcion.textContent = plato.descripcion;

  const precio = document.createElement('p');
  precio.className = 'precio-plato';
  precio.textContent = formatearPrecio(plato.precio);

  card.appendChild(etiqueta);
  card.appendChild(titulo);
  card.appendChild(descripcion);
  card.appendChild(precio);
  columna.appendChild(card);

  return columna;
}

// Pinta el menú completo o filtrado dentro del contenedor principal
function renderMenu() {
  const contenedor = document.getElementById('contenedor-menu');
  contenedor.innerHTML = '';

  const platillos = obtenerPlatillosVisibles();
  platillos.forEach(function (plato) {
    contenedor.appendChild(crearCardPlato(plato));
  });
}

// Actualiza la categoría activa y vuelve a renderizar las cards
function filtrarCategoria(categoria) {
  categoriaActiva = categoria;

  document.querySelectorAll('.btn-filtro').forEach(function (boton) {
    boton.classList.toggle('activo', boton.dataset.categoria === categoria);
  });

  renderMenu();
}

// Escribe el mensaje de error debajo del campo correspondiente
function mostrarError(idCampo, mensaje) {
  document.getElementById('error-' + idCampo).textContent = mensaje;
}

// Borra todos los mensajes de error del formulario
function limpiarErrores() {
  ['nombre', 'correo', 'fecha', 'hora', 'personas'].forEach(function (campo) {
    mostrarError(campo, '');
  });
}

// Valida el nombre y muestra el error si no cumple las reglas
function validarNombre() {
  const valor = document.getElementById('nombre').value.trim();

  if (valor.length === 0) {
    mostrarError('nombre', 'El nombre es obligatorio.');
    return false;
  }
  if (valor.length < 5) {
    mostrarError('nombre', 'Debe tener al menos 5 caracteres.');
    return false;
  }
  if (!regexNombre.test(valor)) {
    mostrarError('nombre', 'Solo se permiten letras y espacios.');
    return false;
  }

  mostrarError('nombre', '');
  return true;
}

// Valida el correo con expresión regular y muestra el error en pantalla
function validarCorreo() {
  const valor = document.getElementById('correo').value.trim();

  if (valor.length === 0) {
    mostrarError('correo', 'El correo es obligatorio.');
    return false;
  }
  if (!regexCorreo.test(valor)) {
    mostrarError('correo', 'Ingrese un correo electrónico válido.');
    return false;
  }

  mostrarError('correo', '');
  return true;
}

// Comprueba que la fecha sea obligatoria y no esté en el pasado
function validarFecha() {
  const input = document.getElementById('fecha');
  const valor = input.value;

  if (!valor) {
    mostrarError('fecha', 'La fecha es obligatoria.');
    return false;
  }

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  const fechaSeleccionada = new Date(valor + 'T00:00:00');

  if (fechaSeleccionada < hoy) {
    mostrarError('fecha', 'No se permiten fechas pasadas.');
    return false;
  }

  mostrarError('fecha', '');
  return true;
}

// Verifica que el usuario haya elegido una hora del select
function validarHora() {
  const valor = document.getElementById('hora').value;

  if (!valor) {
    mostrarError('hora', 'Seleccione una hora.');
    return false;
  }

  mostrarError('hora', '');
  return true;
}

// Valida que el número de personas esté entre 1 y 20
function validarPersonas() {
  const valor = document.getElementById('personas').value;

  if (valor === '') {
    mostrarError('personas', 'Indique el número de personas.');
    return false;
  }

  const cantidad = parseInt(valor, 10);

  if (isNaN(cantidad) || cantidad < 1 || cantidad > 20) {
    mostrarError('personas', 'Debe ser un número entre 1 y 20.');
    return false;
  }

  mostrarError('personas', '');
  return true;
}

// Ejecuta todas las validaciones del formulario antes de enviar
function validarFormulario() {
  const nombreOk = validarNombre();
  const correoOk = validarCorreo();
  const fechaOk = validarFecha();
  const horaOk = validarHora();
  const personasOk = validarPersonas();

  return nombreOk && correoOk && fechaOk && horaOk && personasOk;
}

// Habilita o deshabilita el botón según el estado actual de los campos
function actualizarEstadoBoton() {
  const btnEnviar = document.getElementById('btn-enviar');
  const todoValido =
    campoNombreValido(document.getElementById('nombre').value.trim()) &&
    campoCorreoValido(document.getElementById('correo').value.trim()) &&
    campoFechaValida(document.getElementById('fecha').value) &&
    document.getElementById('hora').value !== '' &&
    campoPersonasValido(document.getElementById('personas').value);

  btnEnviar.disabled = !todoValido;
}

// Pasa una fecha ISO a formato legible dd/mm/aaaa para la tabla
function formatearFecha(fechaISO) {
  const partes = fechaISO.split('-');
  return partes[2] + '/' + partes[1] + '/' + partes[0];
}

// Crea una celda de tabla con etiqueta para la vista móvil
function crearCelda(texto, etiqueta) {
  const celda = document.createElement('td');
  celda.textContent = texto;
  celda.setAttribute('data-label', etiqueta);
  return celda;
}

// Muestra un mensaje de confirmación visible en el DOM
function mostrarConfirmacion(texto) {
  const mensaje = document.getElementById('mensaje-confirmacion');
  mensaje.textContent = texto;
  mensaje.classList.add('visible');
}

// Oculta el mensaje de confirmación cuando el usuario edita el formulario
function ocultarConfirmacion() {
  const mensaje = document.getElementById('mensaje-confirmacion');
  mensaje.textContent = '';
  mensaje.classList.remove('visible');
}

// Registra la reserva en el array, la agrega a la tabla y limpia el formulario
function agregarReserva() {
  const reserva = {
    nombre: document.getElementById('nombre').value.trim(),
    correo: document.getElementById('correo').value.trim(),
    fecha: document.getElementById('fecha').value,
    hora: document.getElementById('hora').value,
    personas: parseInt(document.getElementById('personas').value, 10),
    comentarios: document.getElementById('comentarios').value.trim(),
  };

  reservas.push(reserva);

  const fila = document.createElement('tr');
  fila.className = 'fila-reserva';

  if (reserva.personas >= 6) {
    fila.classList.add('reserva-grande');
  }

  fila.appendChild(crearCelda(reserva.nombre, 'Nombre'));
  fila.appendChild(crearCelda(reserva.correo, 'Correo'));
  fila.appendChild(crearCelda(formatearFecha(reserva.fecha), 'Fecha'));
  fila.appendChild(crearCelda(reserva.hora, 'Hora'));
  fila.appendChild(crearCelda(String(reserva.personas), 'Personas'));

  document.getElementById('cuerpo-reservas').appendChild(fila);
  document.getElementById('mensaje-sin-reservas').classList.add('oculto');

  document.getElementById('form-reserva').reset();
  limpiarErrores();
  actualizarEstadoBoton();
  actualizarResumen();

  mostrarConfirmacion(
    'Reserva registrada correctamente para ' +
    reserva.nombre +
    ' el ' +
    formatearFecha(reserva.fecha) +
    ' a las ' +
    reserva.hora +
    '.'
  );
}

// Actualiza el bloque de resumen con totales y la reserva más grande
function actualizarResumen() {
  const contenedor = document.getElementById('resumen-reservas');
  contenedor.innerHTML = '';

  if (reservas.length === 0) {
    contenedor.innerHTML =
      '<p class="resumen-vacio">El resumen se actualizará cuando registre una reserva.</p>';
    return;
  }

  const totalPersonas = reservas.reduce(function (acumulado, reserva) {
    return acumulado + reserva.personas;
  }, 0);

  const reservaMayor = reservas.reduce(function (mayor, actual) {
    return actual.personas > mayor.personas ? actual : mayor;
  }, reservas[0]);

  const titulo = document.createElement('h4');
  titulo.textContent = 'Resumen de reservas';

  const lista = document.createElement('ul');

  const itemTotal = document.createElement('li');
  itemTotal.innerHTML =
    'Total de reservas: <strong>' + reservas.length + '</strong>';

  const itemPersonas = document.createElement('li');
  itemPersonas.innerHTML =
    'Total de personas esperadas: <strong>' + totalPersonas + '</strong>';

  const itemMayor = document.createElement('li');
  itemMayor.innerHTML =
    'Mayor grupo: <strong>' +
    reservaMayor.nombre +
    '</strong> (' +
    reservaMayor.personas +
    ' personas)';

  lista.appendChild(itemTotal);
  lista.appendChild(itemPersonas);
  lista.appendChild(itemMayor);

  contenedor.appendChild(titulo);
  contenedor.appendChild(lista);
}

// Enlaza validaciones, envío del formulario y fecha mínima permitida
function configurarEventosFormulario() {
  const hoy = new Date().toISOString().split('T')[0];
  document.getElementById('fecha').setAttribute('min', hoy);

  const validadoresBlur = {
    nombre: validarNombre,
    correo: validarCorreo,
    fecha: validarFecha,
    hora: validarHora,
    personas: validarPersonas,
  };

  Object.keys(validadoresBlur).forEach(function (id) {
    const elemento = document.getElementById(id);
    elemento.addEventListener('input', function () {
      ocultarConfirmacion();
      actualizarEstadoBoton();
    });
    elemento.addEventListener('change', function () {
      ocultarConfirmacion();
      actualizarEstadoBoton();
    });
    elemento.addEventListener('blur', function () {
      validadoresBlur[id]();
      actualizarEstadoBoton();
    });
  });

  document.getElementById('form-reserva').addEventListener('submit', function (evento) {
    evento.preventDefault();

    if (validarFormulario()) {
      agregarReserva();
    }
  });
}

// Asigna el evento click a cada botón de filtro del menú
function configurarFiltros() {
  document.querySelectorAll('.btn-filtro').forEach(function (boton) {
    boton.addEventListener('click', function () {
      filtrarCategoria(boton.dataset.categoria);
    });
  });
}

document.addEventListener('DOMContentLoaded', function () {
  renderMenu();
  configurarFiltros();
  configurarEventosFormulario();
  actualizarResumen();
});
