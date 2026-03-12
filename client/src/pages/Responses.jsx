import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./Responses.css";

function Responses() {

const { id } = useParams();

const [responses, setResponses] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {

axios
.get(`http://localhost:5000/api/responses/${id}`)
.then((res) => {
setResponses(res.data.responses);
setLoading(false);
})
.catch(() => setLoading(false));

}, [id]);

/* Loading State */

if (loading) {
return <p>Loading responses...</p>;
}

/* No responses */

if (responses.length === 0) {
return (
<div className="container">
<h2>Responses</h2>
<p>No responses yet</p>
</div>
);
}

/* Extract fields */

const fields = Object.keys(responses[0].answers);

/* Download CSV */

const downloadCSV = () => {

window.open(`http://localhost:5000/api/responses/download/${id}`);

};

return (

<div className="container">

<h2>Responses</h2>

<p>Total Responses: {responses.length}</p>

<button className="download-btn" onClick={downloadCSV}>
Download CSV
</button>

<div style={{overflowX:"auto"}}>

<table border="1" cellPadding="10" style={{width:"100%"}}>

<thead>

<tr>

{fields.map((field, index) => (
<th key={index}>{field}</th>
))}

</tr>

</thead>

<tbody>

{responses.map((response, i) => (

<tr key={i}>

{fields.map((field, j) => {

let value = response.answers[field];

/* Handle checkbox arrays */

if (Array.isArray(value)) {
value = value.join(", ");
}

return <td key={j}>{value}</td>;

})}

</tr>

))}

</tbody>

</table>

</div>

</div>

);

}

export default Responses;