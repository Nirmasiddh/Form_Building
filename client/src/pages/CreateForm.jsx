import { useState } from "react";
import axios from "axios";
import FieldEditor from "../components/FieldEditor";
import "./CreateForm.css";
import {useNavigate} from "react-router-dom";

function CreateForm(){

const [title,setTitle] = useState("");
const [fields,setFields] = useState([]);
const [saving,setSaving] = useState(false);

const navigate = useNavigate();

/* ADD FIELD */

const addField = (type)=>{

let options = [];

if(type === "dropdown" || type === "radio" || type === "checkbox"){
options = ["Option 1"];
}

setFields([
...fields,
{
label:"",
type:type,
options:options
}
]);

};

/* UPDATE FIELD */

const updateField=(index,key,value)=>{

const updated=[...fields];
updated[index][key]=value;
setFields(updated);

};

/* SAVE FORM */

const saveForm = async () => {

try{

await axios.post("http://localhost:5000/api/forms/create",{
title,
fields
});

alert("Form Created Successfully");

navigate("/");

}catch(error){

console.error("Error creating form:",error);

}

};

return(

<div className="container">

<div className="form-header">

<input
className="form-title"
placeholder="Untitled Form"
value={title}
onChange={(e)=>setTitle(e.target.value)}
/>

</div>

<div className="builder-buttons">

<button onClick={()=>addField("text")}>Text</button>

<button onClick={()=>addField("dropdown")}>Dropdown</button>

<button onClick={()=>addField("radio")}>Radio</button>

<button onClick={()=>addField("checkbox")}>Checkbox</button>

</div>

{fields.map((field,index)=>(
<FieldEditor
key={index}
field={field}
index={index}
updateField={updateField}
/>
))}

<button
className="save-btn"
onClick={saveForm}
disabled={saving}
>

{saving ? "Saving..." : "Save Form"}

</button>

</div>

)

}

export default CreateForm;