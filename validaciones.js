// Atajo para obtener elementos del HTML por su ID
const $ = (id) => document.getElementById(id);

function mostrarEstado(tipo, mensaje) {
  const estado = $('estado');
  if (estado) {
    estado.className = tipo;
    estado.textContent = mensaje;
  }
}

function leerId(campo, nombre) {
  const id = Number($(campo).value);
  if ($(campo).value === '' || !Number.isInteger(id) || id < 1) {
    throw new Error(`ID de ${nombre} inválido: escribe un número entero mayor que 0`);
  }
  return id;
}

const usuarioId = () => leerId('idUsuario', 'usuario');
const postId = () => leerId('idPost', 'publicacion');

function datosPost() {
  const userId = usuarioId();
  const title = $('titulo').value.trim();
  const body = $('contenido').value.trim();
  if (!title || !body) throw new Error('Título y contenido son obligatorios');
  return { userId, title, body };
}

async function accionSegura(accion) {
  try {
    await accion();
  } catch (error) {
    mostrarEstado('error', 'Validación del formulario');
    $('resultado').textContent = error.message;
  }
}