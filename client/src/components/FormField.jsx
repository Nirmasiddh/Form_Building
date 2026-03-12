function FormField({field,onChange}){

if(field.type==="text"){

return(

<div className="form-field">

<label>{field.label}</label>

<input
type="text"
onChange={(e)=>onChange(field.label,e.target.value)}
/>

</div>

)

}

if(field.type==="dropdown"){

return(

<div className="form-field">

<label>{field.label}</label>

<select onChange={(e)=>onChange(field.label,e.target.value)}>

{field.options.map((opt,i)=>(
<option key={i}>{opt}</option>
))}

</select>

</div>

)

}

if(field.type==="radio"){

return(

<div className="form-field">

<label>{field.label}</label>

{field.options.map((opt,i)=>(

<label key={i}>

<input
type="radio"
name={field.label}
value={opt}
onChange={(e)=>onChange(field.label,e.target.value)}
/>

{opt}

</label>

))}

</div>

)

}

if(field.type==="checkbox"){

return(

<div className="form-field">

<label>{field.label}</label>

{field.options.map((opt,i)=>(

<label key={i}>

<input type="checkbox"/> {opt}

</label>

))}

</div>

)

}

}

export default FormField;