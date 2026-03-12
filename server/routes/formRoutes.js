const express = require("express");
const router = express.Router();
const Form = require("../models/Form");

/* Create Form */

router.post("/create", async(req,res)=>{

try{

const form = new Form(req.body);

await form.save();

res.json(form);

}catch(err){

res.status(500).json(err);

}

});

/* Get All Forms */

router.get("/", async(req,res)=>{

const forms = await Form.find();

res.json(forms);

});

/* Get Single Form */

router.get("/:id", async(req,res)=>{

const form = await Form.findById(req.params.id);

res.json(form);

});

/* Delete Form */

router.delete("/:id", async (req, res) => {

try{

await Form.findByIdAndDelete(req.params.id);

res.json({message:"Form deleted successfully"});

}catch(err){

res.status(500).json(err);

}

});

module.exports = router;