import { useState } from "react";

function FieldEditor({ field, index, updateField }) {

const addOption = () => {

const newOptions = [...field.options, ""];

updateField(index, "options", newOptions);

};

const updateOption = (i, value) => {

const updatedOptions = [...field.options];
updatedOptions[i] = value;

updateField(index, "options", updatedOptions);

};

return (

<div className="field-editor">

<input
placeholder="Field Label"
value={field.label}
onChange={(e)=>updateField(index,"label",e.target.value)}
/>

<select
value={field.type}
onChange={(e)=>updateField(index,"type",e.target.value)}
>

<option value="text">Text</option>
<option value="dropdown">Dropdown</option>
<option value="radio">Radio</option>
<option value="checkbox">Checkbox</option>

</select>

{/* SHOW OPTIONS ONLY FOR SELECTABLE FIELDS */}

{(field.type === "dropdown" || field.type === "radio" || field.type === "checkbox") && (

<div className="options-container">

<h4>Options</h4>

{field.options.map((opt,i)=>(

<input
key={i}
placeholder={`Option ${i+1}`}
value={opt}
onChange={(e)=>updateOption(i,e.target.value)}
/>

))}

<button onClick={addOption}>Add Option</button>

</div>

)}

</div>

);

}

export default FieldEditor;