const {app, BrowserWindow} = require("electron")
app.whenReady()
.then(function(){
    const win = new BrowserWindow({
        height: 640,
        resizable: false,
        width:480
    })

    const addMenu = require("./functions/addMenu.js")

    addMenu(win)
    win.loadFile("./public/index.html")
})