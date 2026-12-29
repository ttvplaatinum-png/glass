const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('glasswave', { openExternal: (url) => ipcRenderer.invoke('open-external', url) });
