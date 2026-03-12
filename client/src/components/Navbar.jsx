import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar(){

return(

<div className="navbar">

<h2 className="navbar-title">Dynamic Forms</h2>

<div className="navbar-links">

<Link to="/">Dashboard</Link>

<Link to="/create">Create Form</Link>

</div>

</div>

)

}

export default Navbar;