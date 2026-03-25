// doDownloads.js
const { app, BrowserWindow } = require("electron")
const { download } = require("electron-dl")
const defineWallpaper = require("./defineWallpaper.js")

async function doDownload(event, url) {
  const win = BrowserWindow.getFocusedWindow()

  await download(win, url, {
    directory: app.getPath("desktop"),
    saveAs: false,
    overwrite: true,
    filename: "wallpaper.jpg",
    onCompleted: (itemPath) => defineWallpaper({ path: itemPath })
  })
}

module.exports = doDownload
