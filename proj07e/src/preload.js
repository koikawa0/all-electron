const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electron", {
  Close: function () {
    ipcRenderer.send("Close");
  },
  Minimize: function () {
    ipcRenderer.send("Minimize");
  },
  Maximize: function () {
    ipcRenderer.send("Maximize");
  },
});
