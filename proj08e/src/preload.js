// preload.js
const { contextBridge, ipcRenderer } = require("electron")

contextBridge.exposeInMainWorld("electron", {
  Download: function (address) {
    ipcRenderer.send("doDownload", address)
  }
})
