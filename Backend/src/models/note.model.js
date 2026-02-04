const mongoose = require("mongoose")

const noteSChema = new mongoose.Schema({
    title:String,
    description:String,
})

const noteModel = mongoose.model("notes", noteSChema)

module.exports = noteModel