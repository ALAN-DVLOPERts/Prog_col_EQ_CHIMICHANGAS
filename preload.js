const { contextBridge, ipcRenderer } = require('electron');

// Unica funcion expuesta a la interfaz: no se da acceso general a Node.js
contextBridge.exposeInMainWorld('api', {
  solicitar: (metodo, recurso, datos = null) =>
    ipcRenderer.invoke('api:request', { metodo, recurso, datos })
});

VALIDACIONES: 

function leerId(campo, nombre) {
  const id = Number($(campo).value);
  if ($(campo).value === '' || !Number.isInteger(id) || id < 1) {
    throw new Error('ID de ${nombre} invalido: escribe un numero entero mayor que 0');
  }
  return id;
}

const usuarioId = () => leerId('idUsuario', 'usuario');
const postId = () => leerId('idPost', 'publicacion');

function datosPost() {
  const userId = usuarioId();
  const title = $('titulo').value.trim();
  const body = $('contenido').value.trim();
  if (!title || !body) throw new Error('Titulo y contenido son obligatorios');
  return { userId, title, body };
}

async function accionSegura(accion) {
  try { await accion(); }
  catch (error) {
    mostrarEstado('error', 'Validacion del formulario');
    $('resultado').textContent = error.message;
  }
}