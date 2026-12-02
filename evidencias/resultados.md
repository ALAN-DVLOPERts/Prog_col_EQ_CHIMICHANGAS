# Resultados de pruebas · Cliente Electron (JSONPlaceholder)

Fecha: 1/12/2026, 10:00:13 p.m. · Ventana 1100x750 · Electron 33.4.11

Coinciden con lo esperado: **13 de 13**

| # | Accion | Endpoint | HTTP obtenido | Mensaje mostrado | Resultado esperado | Coincide |
|---|---|---|---|---|---|---|
| 01 | Consultar usuarios (10 tarjetas) | `GET /users` | 200 | HTTP 200 - Solicitud atendida (GET /users) | HTTP 200 y 10 tarjetas | Si |
| 02 | Consultar usuario ID 1 | `GET /users/1` | 200 | HTTP 200 - Solicitud atendida (GET /users/1) | HTTP 200 con datos del usuario 1 | Si |
| 03 | Clic en tarjeta usuario 1 (10 publicaciones) | `GET /posts?userId=1` | 200 | HTTP 200 - Solicitud atendida (GET /posts?userId=1) | HTTP 200 y lista de publicaciones | Si |
| 04 | Crear publicacion | `POST /posts` | 201 | HTTP 201 - Solicitud atendida (POST /posts) | HTTP 201 con id 101 | Si |
| 05 | Actualizar publicacion 1 | `PUT /posts/1` | 200 | HTTP 200 - Solicitud atendida (PUT /posts/1) | HTTP 200 con datos actualizados | Si |
| 06 | Eliminar publicacion 1 (con confirmacion) | `DELETE /posts/1` | 200 | HTTP 200 - Solicitud atendida (DELETE /posts/1) | Dialogo de confirmacion y HTTP 200 | Si |
| 07 | Consultar usuario 9999 | `GET /users/9999` | 404 | HTTP 404 - Error HTTP (GET /users/9999) | HTTP 404 en rojo | Si |
| 08 | Consultar usuario con ID vacio | `(no se envia)` | — | Validación del formulario: ID de usuario inválido: escribe un número entero mayor que 0 | Mensaje de validacion, sin peticion | Si |
| 09 | Consultar usuario con ID 0 | `(no se envia)` | — | Validación del formulario: ID de usuario inválido: escribe un número entero mayor que 0 | Mensaje de validacion, sin peticion | Si |
| 10 | Consultar usuario con ID -5 | `(no se envia)` | — | Validación del formulario: ID de usuario inválido: escribe un número entero mayor que 0 | Mensaje de validacion, sin peticion | Si |
| 11 | Crear publicacion sin titulo | `(no se envia)` | — | Validación del formulario: Título y contenido son obligatorios | Mensaje "Titulo y contenido son obligatorios" | Si |
| 12 | Ver comentarios del post 1 | `GET /posts/1/comments` | 200 | HTTP 200 - Solicitud atendida (GET /posts/1/comments) | HTTP 200 con comentarios | Si |
| 13 | Consultar usuarios sin Internet | `GET /users` | — | Error de conexion o validacion: Error invoking remote method 'api:request': TypeError: fetch failed (sin conexion simulada) | Mensaje de error de conexion, la app no se cierra | Si |

Notas:
- JSONPlaceholder simula POST, PUT y DELETE; los cambios no se guardan.
- La prueba 13 simula la falta de Internet reemplazando `fetch` solo dentro del script de prueba; no se modifico el codigo del proyecto.
- Errores en consola del renderer durante la corrida: ninguno.
- Version probada: rama `feature/preload` con el commit de correccion `6f90d1c`. Esa rama no incluye `usuarios.js` ni el contenido de `styles.css`; para la prueba se copiaron temporalmente desde `feature/usuarios-kevin` y `feature/estilos` (no se commitearon).
- La app se automatizo con `prueba_harness.js`: usa el `main.js` real (handler IPC `api:request`) y una ventana con la misma configuracion (preload, contextIsolation, 1100x750) renderizada fuera de pantalla para tomar las capturas.
- Capturas: 01, 01b, 02, 03, 04, 05, 06a (dialogo), 06b (resultado), 07, 08a/08b, 09a/09b, 10a/10b (campo y mensaje), 11, 12, 13.
