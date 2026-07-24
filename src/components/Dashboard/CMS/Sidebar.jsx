import React from "react";
import {useNavigate,useLocation} from "react-router-dom";
import "./../../Dashboard/styles/sidebar.css";


const Sidebar=()=>{

const navigate=useNavigate();
const location=useLocation();


const menuItems=[

{
id:"dashboard",
label:"Dashboard",
icon:"⚡",
path:"/admin"
},

{
id:"identity",
label:"Identidad",
icon:"🎨",
path:"/admin/identity"
},

{
id:"navbar",
label:"Navbar",
icon:"🧭",
path:"/admin/navbar"
},

{
id:"hero",
label:"Hero",
icon:"🚀",
path:"/admin/hero"
},

{
id:"about",
label:"Sobre mí",
icon:"👤",
path:"/admin/about"
},

{
id:"experience",
label:"Experiencia",
icon:"💼",
path:"/admin/experience"
},

{
id:"projects",
label:"Proyectos",
icon:"🚀",
path:"/admin/projects"
},

{
id:"technologies",
label:"Tecnologías",
icon:"⚙️",
path:"/admin/technologies"
},

{
id:"footer",
label:"Footer",
icon:"🦶",
path:"/admin/footer"
},

{
id:"settings",
label:"Ajustes",
icon:"🔧",
path:"/admin/settings"
}

];


return(

<aside className="cms-sidebar">


<div className="sidebar-logo">

<h2>CAPIBARA-CODEX</h2>

<p>ROOT ADMIN</p>

</div>


<nav className="sidebar-menu">


{
menuItems.map(item=>(

<button

key={item.id}

type="button"

className={
location.pathname===item.path
?"sidebar-item active"
:"sidebar-item"
}

onClick={()=>navigate(item.path)}

>

<span className="sidebar-icon">
{item.icon}
</span>


<span className="sidebar-label">
{item.label}
</span>


</button>

))

}


</nav>


</aside>

);

};


export default Sidebar;