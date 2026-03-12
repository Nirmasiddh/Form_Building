import {useEffect,useState} from "react"
import axios from "axios"
import {Link} from "react-router-dom"

function FormsList(){

const [forms,setForms]=useState([])

useEffect(()=>{

axios.get("http://localhost:5000/api/forms")
.then(res=>setForms(res.data))

},[])

return(

<div className="container">

<h2>All Forms</h2>

<Link to="/create">
<button>Create New Form</button>
</Link>

<ul>

{forms.map(form=>(

<li key={form._id}>

<h3>{form.title}</h3>

<Link to={`/form/${form._id}`}>
<button>Fill Form</button>
</Link>

</li>

))}

</ul>

</div>

)

}

export default FormsList