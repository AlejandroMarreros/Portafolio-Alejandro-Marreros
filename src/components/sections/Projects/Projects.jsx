import {useState} from "react";
import "./Projects.css";
import SplashCursor from "../../ui/SplashCursor";
import Lightning from "../../ui/Lightning";
import ElectricBorder from "../../ui/ElectricBorder";

import softwareTheCreation from "../../../assets/imgProy/SOFTWARE THE CRATION.png";
import exploreNeon1 from "../../../assets/imgProy/exploreNeon1.png";
import exploreNeon2 from "../../../assets/imgProy/exploreNeon2.png";
import aceroTotal1 from "../../../assets/imgProy/acerototal1.png";
import aceroTotal2 from "../../../assets/imgProy/acerototal2.png";
import aceroTotal3 from "../../../assets/imgProy/acerototal3.png";

const projects=[
{
title:"Software The Creation",
images:[softwareTheCreation],
description:"Aplicación web enfocada en soluciones modernas para gestión y desarrollo.",
technologies:"React • TypeScript • Node.js",
demo:"https://softwarethe-creation.vercel.app",
github:""
},
{
title:"Neon Movie Explorer",
images:[exploreNeon1,exploreNeon2],
description:"Buscador de películas y series con diseño neón, favoritos y calificaciones.",
technologies:"React • JavaScript • API REST",
demo:"https://neon-movie-explorer.vercel.app",
github:"https://github.com/AlejandroMarreros/neon-movie-explorer"
},
{
title:"Acero Total",
images:[aceroTotal1,aceroTotal2,aceroTotal3],
description:"Sitio web corporativo con diseño moderno y navegación responsiva.",
technologies:"JavaScript • HTML • CSS",
demo:"https://acero-total.vercel.app",
github:"https://github.com/AlejandroMarreros/acero-total"
}
];

function Projects(){

const [loading,setLoading]=useState("");

const abrirLink=(url,nombre)=>{
setLoading(nombre);

setTimeout(()=>{
window.open(url,"_blank");
setLoading("");
},1200);

};

return(
<section className="projects">

<SplashCursor/>

<Lightning
hue={210}
xOffset={0}
speed={1}
intensity={1}
size={1}
/>

<h2>Mis proyectos</h2>

<div className="projects-grid">

{
projects.map((project,index)=>(

<div className="electric-space" key={index}>

<ElectricBorder
color="#00aaff"
speed={2}
chaos={0.15}
borderRadius={30}
>

<div className="project-card">


<div className="project-gallery">

{
project.images.map((img,i)=>(

<img
key={i}
src={img}
alt={project.title}
/>

))
}

</div>


<div className="project-content">

<h3>
{project.title}
</h3>


<p>
{project.description}
</p>


<span>
{project.technologies}
</span>



<div className="project-buttons">


<button
className={loading==="demo"+index?"loading":""}
onClick={()=>abrirLink(project.demo,"demo"+index)}
>

<span>
{
loading==="demo"+index
?"Cargando..."
:"Demo"
}
</span>

</button>



{
project.github&&

<button
className={loading==="git"+index?"loading":""}
onClick={()=>abrirLink(project.github,"git"+index)}
>

<span>
{
loading==="git"+index
?"Cargando..."
:"GitHub"
}
</span>

</button>

}



<button
className={loading==="vercel"+index?"loading":""}
onClick={()=>abrirLink(project.demo,"vercel"+index)}
>

<span>
{
loading==="vercel"+index
?"Cargando..."
:"Vercel"
}
</span>

</button>


</div>


</div>


</div>

</ElectricBorder>

</div>

))

}

</div>

</section>
);

}

export default Projects;