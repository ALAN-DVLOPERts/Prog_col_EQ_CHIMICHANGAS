// KEVIN: tarjetas de usuarios y carga de sus publicaciones.
function pintarUsuarios(usuarios) {
  const contenedor = $('listaUsuarios');
  contenedor.replaceChildren();

  usuarios.forEach((usuario) => {
    const tarjeta = document.createElement('div');
    tarjeta.className = 'tarjeta';
    tarjeta.dataset.id = usuario.id;

    const nombre = document.createElement('h3');
    nombre.textContent = `${usuario.id}. ${usuario.name}`;

    const correo = document.createElement('p');
    correo.textContent = usuario.email;

    const ciudad = document.createElement('p');
    ciudad.textContent = usuario.address ? usuario.address.city : '';

    tarjeta.append(nombre, correo, ciudad);
    tarjeta.addEventListener('click', () => seleccionarUsuario(usuario.id));
    contenedor.appendChild(tarjeta);
  });
}

function marcarActivo(id) {
  document.querySelectorAll('.tarjeta').forEach((tarjeta) => {
    tarjeta.classList.toggle('activa', Number(tarjeta.dataset.id) === id);
  });
}

function pintarPublicaciones(publicaciones, userId) {
  const contenedor = $('listaPublicaciones');
  contenedor.replaceChildren();
  $('tituloPublicaciones').textContent = `del usuario ${userId}`;

  if (publicaciones.length === 0) {
    const vacio = document.createElement('p');
    vacio.textContent = 'Este usuario no tiene publicaciones.';
    contenedor.appendChild(vacio);
    return;
  }

  publicaciones.forEach((post) => {
    const articulo = document.createElement('article');
    const titulo = document.createElement('h3');
    titulo.textContent = `#${post.id} ${post.title}`;

    const cuerpo = document.createElement('p');
    cuerpo.textContent = post.body;

    articulo.append(titulo, cuerpo);
    contenedor.appendChild(articulo);
  });
}

async function seleccionarUsuario(id) {
  $('idUsuario').value = id;
  marcarActivo(id);

  const respuesta = await ejecutar('GET', `/posts?userId=${id}`);
  if (respuesta && respuesta.ok && Array.isArray(respuesta.contenido)) {
    pintarPublicaciones(respuesta.contenido, id);
  }
}
