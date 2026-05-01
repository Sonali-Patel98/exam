const mongoose = require("mongoose");
const urlSchema =new mongoose.Schema({
    shortId: {
        type: String,
        required:true,
        unique: true
    },
    longURL: {
        type: String,
        required:true
    },
    accessCount:{
        type: Number,
        default: 0
    }
});
module.exports= mongoose.model("URL",urlSchema);