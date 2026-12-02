
// Reto: confirmacion antes de DELETE (dialog propio, sin confirm() del navegador)
function confirmar(texto) {
  return new Promise((resolver) => {
    const dialogo = $('confirmar');
    $('confirmarTexto').textContent = texto;
    const cerrar = (valor) => {
      dialogo.close();
      $('confirmarSi').onclick = null;
      $('confirmarNo').onclick = null;
      resolver(valor);
    };
    $('confirmarSi').onclick = () => cerrar(true);
    $('confirmarNo').onclick = () => cerrar(false);
    dialogo.oncancel = () => cerrar(false);
    dialogo.showModal();
  });
}

$('btnUsuarios').addEventListener('click', async () => {
  const respuesta = await ejecutar('GET', '/users');
  if (respuesta && respuesta.ok && Array.isArray(respuesta.contenido)) {
    pintarUsuarios(respuesta.contenido);
  }
});

$('btnDetalle').addEventListener('click', () =>
  accionSegura(() => ejecutar('GET', `/users/${usuarioId()}`)));

$('btnPublicaciones').addEventListener('click', () =>
  accionSegura(() => seleccionarUsuario(usuarioId())));

$('btnCrear').addEventListener('click', () =>
  accionSegura(() => ejecutar('POST', '/posts', datosPost())));

$('btnActualizar').addEventListener('click', () => accionSegura(() => {
  const id = postId();
  return ejecutar('PUT', `/posts/${id}`, { id, ...datosPost() });
}));

$('btnEliminar').addEventListener('click', () => accionSegura(async () => {
  const id = postId();
  const seguro = await confirmar(`¿Eliminar la publicacion ${id}? (JSONPlaceholder solo lo simula)`);
  if (!seguro) {
    mostrarEstado('', 'Eliminacion cancelada por el usuario');
    return;
  }
  await ejecutar('DELETE', `/posts/${id}`);
}));

// Reto: consulta adicional de comentarios GET /posts/{id}/comments
$('btnComentarios').addEventListener('click', () =>
  accionSegura(() => ejecutar('GET', `/posts/${postId()}/comments`)));