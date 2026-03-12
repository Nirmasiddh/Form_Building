import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {

const [forms, setForms] = useState([]);
const [loading, setLoading] = useState(true);
const navigate = useNavigate();


const fetchForms = async () => {
try {
const res = await axios.get("http://localhost:5000/api/forms");
setForms(res.data);
setLoading(false);
} catch (error) {
console.error("Error fetching forms:", error);
setLoading(false);
}
};

useEffect(() => {
fetchForms();
}, []);


const deleteForm = async (id) => {

if (!window.confirm("Are you sure you want to delete this form?"))
return;

try {

await axios.delete(`http://localhost:5000/api/forms/${id}`);

setForms(forms.filter(form => form._id !== id));

} catch (error) {

console.error("Error deleting form:", error);

}

};



const copyLink = (id) => {

const link = `${window.location.origin}/form/${id}`;

navigator.clipboard.writeText(link);

alert("Form link copied to clipboard!");

};

return (

<div className="dashboard-container">

<div className="dashboard-header">

<h2>Your Forms</h2>

<button
className="create-btn"
onClick={() => navigate("/create")}

>

* Create Form

  </button>

</div>

{loading && <p className="loading">Loading forms...</p>}

{!loading && forms.length === 0 && (

<div className="empty-state">

<p>No forms created yet</p>

<button
className="create-btn"
onClick={() => navigate("/create")}

>

Create Your First Form </button>

</div>

)}

<div className="forms-grid">

{forms.map(form => (

<div className="form-card" key={form._id}>

<h3>{form.title}</h3>

<div className="form-actions">

<button
className="open-btn"
onClick={() => navigate(`/form/${form._id}`)}

>

Open </button>

<button
className="share-btn"
onClick={() => copyLink(form._id)}

>

Share </button>

<button
className="response-btn"
onClick={() => navigate(`/responses/${form._id}`)}

>

Responses </button>

<button
className="delete-btn"
onClick={() => deleteForm(form._id)}

>

Delete </button>

</div>

</div>

))}

</div>

</div>

);

}

export default Dashboard;
