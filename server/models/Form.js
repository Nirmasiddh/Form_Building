const mongoose = require("mongoose");

const FieldSchema = new mongoose.Schema({
label:String,
type:String,
options:[String],
required:Boolean
});

const FormSchema = new mongoose.Schema({

title:String,
description:String,

theme:{
color:String,
font:String
},

fields:[FieldSchema],

createdAt:{
type:Date,
default:Date.now
}

});

module.exports = mongoose.model("Form",FormSchema);