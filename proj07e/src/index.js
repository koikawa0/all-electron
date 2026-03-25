const { app, BrowserWindow, ipcMain } = require("electron")
const path = require("path")

app.whenReady()
.then(function() {
    const win = new BrowserWindow({
        frame: false,
        height: 500,
        width: 720,
        webPreferences:{
        preload: path.join(__dirname, "preload.js"),
        icon: path.join(__dirname, "./public/icon.png")
    }
    })    

    ipcMain.on ("Close", function(){
        app.quit()
    })
    ipcMain.on("Minimize", function() {
        win.minimize()
    })
    ipcMain.on("Maximize", function() {
        win.isMaximized() ?
        win.unmaximize() : win.maximize()
    })

    win.loadFile("./public/index.html")
})
