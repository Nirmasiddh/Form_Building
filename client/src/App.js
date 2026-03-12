import {BrowserRouter as Router,Routes,Route} from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import CreateForm from "./pages/CreateForm";
import FillForm from "./pages/FillForm";
import Responses from "./pages/Responses";
import Navbar from "./components/Navbar";

function App(){

return(

<Router>

<Navbar/>

<Routes>

<Route path="/" element={<Dashboard/>} />

<Route path="/create" element={<CreateForm/>} />

<Route path="/form/:id" element={<FillForm/>} />

<Route path="/responses/:id" element={<Responses/>} />

</Routes>

</Router>

)

}

export default App;