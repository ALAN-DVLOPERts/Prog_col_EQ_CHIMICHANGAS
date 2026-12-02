const { contextBridge, ipcRenderer } = require('electron');

// Unica funcion expuesta a la interfaz: no se da acceso general a Node.js
contextBridge.exposeInMainWorld('api', {
  solicitar: (metodo, recurso, datos = null) =>
    ipcRenderer.invoke('api:request', { metodo, recurso, datos })
});
