const mongoose = require('mongoose')
const config = require('config')
const dbgr = require('debug')("dev:mongoose")

mongoose
    .connect(`${config.get("MONGODB_URI")}/scatch`)
    .then(() => {
        dbgr("ok")
    })
    .catch((err) => {
        dbgr(err)
    })

module.exports = mongoose.connection