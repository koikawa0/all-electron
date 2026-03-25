const { app, BrowserWindow } = require("electron")



app.whenReady()
.then(function() {

    const window = new BrowserWindow({
    height: 350,
    frame: false,
    width: 300
        })
        
    window.loadFile("./public/index.html")
})




