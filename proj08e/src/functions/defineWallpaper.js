const wallpaper = require("wallpaper")

async function defineWallpaper(ret) {
    await wallpaper.set(ret.path)
}

module.exports = defineWallpaper