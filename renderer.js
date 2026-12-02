JOSE renderer: 

const $ = (id) => document.getElementById(id);
const botones = () => document.querySelectorAll('button');

// Muestra el estado con color: 'cargando', 'exito' o 'error'
function mostrarEstado(tipo, texto) {
  $('estado').className = 'estado' + (tipo === 'cargando' ? '' : ' ' + tipo);
  $('spinner').hidden = tipo !== 'cargando';
  $('estadoTexto').textContent = texto;
}

// Indicador de carga: deshabilita los botones mientras hay una solicitud en proceso
function ocupado(activo) {
  botones().forEach((b) => {
    if (!b.closest('dialog')) b.disabled = activo;
  });
}

async function ejecutar(metodo, recurso, datos = null) {
  mostrarEstado('cargando', `Cargando ${metodo} ${recurso}...`);
  $('resultado').textContent = '';
  ocupado(true);
  try {
    const respuesta = await window.api.solicitar(metodo, recurso, datos);
    mostrarEstado(respuesta.ok ? 'exito' : 'error',
      `HTTP ${respuesta.estado} - ${respuesta.ok ? 'Solicitud atendida' : 'Error HTTP'} (${metodo} ${recurso})`);
    $('resultado').textContent = respuesta.contenido === null
      ? '(Respuesta sin cuerpo)'
      : JSON.stringify(respuesta.contenido, null, 2);
    return respuesta;
  } catch (error) {
    mostrarEstado('error', 'Error de conexion o validacion');
    $('resultado').textContent = error.message;
    return null;
  } finally {
    ocupado(false);
  }
}
