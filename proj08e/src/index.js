const { app, BrowserWindow, ipcMain } = require("electron")
const path = require("path")
const doDownload = require("./functions/doDownloads.js")

app.whenReady()
.then(function() {
    const win = new BrowserWindow({
        autoHideMenuBar: true,
        height: 256,
        icon: path.join(__dirname, "./public/icon.png"),
        resizable: false,
        width: 512,
        webPreferences: {
            preload: path.join(__dirname, "preload.js")
        }
    })

    ipcMain.on("doDownload", doDownload)
    win.loadFile("./public/index.html")
})