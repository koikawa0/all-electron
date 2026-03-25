const {Menu} = require("electron")

function addMenu(win) {
    const model = Menu.buildFromTemplate([
        {
            label: "Pages",
            click: function() {
                win.loadFile("./public/index.html")
            }
        },
        {
            label: "Publish",
            click: function() {
                win.loadFile("./public/publish.html")
            }
        },
        {
            label: "Leave",
            role: "quit"
        },
    ])

    Menu.setApplicationMenu(model)
}

module.exports = addMenu