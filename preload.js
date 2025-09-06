const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electron', {
  loadHome: () => ipcRenderer.send('load-home'),
  loadAddPatient: () => ipcRenderer.send('load-add-patient'),
  loadBloodTest: () => ipcRenderer.send('load-blood-test'),
});
