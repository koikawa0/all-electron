const { app, BrowserWindow } = require("electron");

app.whenReady().then(function () {
  const window = new BrowserWindow({
    autoHideMenuBar: true,
    height: 600,
    resizable: false,
    width: 800,
  });
  window.loadFile("./src/public/index.html")
});
