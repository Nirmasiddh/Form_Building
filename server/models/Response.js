const mongoose = require("mongoose");

const ResponseSchema = new mongoose.Schema({

formId:String,

answers:Object,

submittedAt:{
type:Date,
default:Date.now
}

});

module.exports = mongoose.model("Response",ResponseSchema);