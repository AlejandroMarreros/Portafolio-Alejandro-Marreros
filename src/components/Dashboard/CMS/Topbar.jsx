import React from "react";
import {useNavigate} from "react-router-dom";
import "./../../Dashboard/styles/topbar.css";

const Topbar=({setIsAdminMode})=>{

const navigate=useNavigate();


const cerrarSesion=()=>{

setIsAdminMode(false);

navigate("/");

};


return(

<header className="cms-topbar">


<div className="topbar-left">

<h1>CAPIBARA CODEX</h1>

<span>SYSTEM CONTROL PANEL</span>

</div>



<div className="topbar-right">


<div className="admin-status">

<span className="status-dot"></span>

ROOT_ADMIN

</div>



<button

type="button"

className="logout-button"

onClick={cerrarSesion}

>

🔒 CERRAR SESIÓN

</button>



</div>


</header>

);

};


export default Topbar;