import "./Experience.css";
import NeonBorder from "../../ui/NeonBorder";
import Lightning from "../../ui/Lightning";

import softwareTheCreation from "../../../assets/imgProy/SOFTWARE THE CRATION.png";
import exploreNeon1 from "../../../assets/imgProy/exploreNeon1.png";
import exploreNeon2 from "../../../assets/imgProy/exploreNeon2.png";
import aceroTotal1 from "../../../assets/imgProy/acerototal1.png";
import aceroTotal2 from "../../../assets/imgProy/acerototal2.png";
import aceroTotal3 from "../../../assets/imgProy/acerototal3.png";


function Experience(){

const timeline=[
{
year:"Perfil Profesional",
title:"Objetivo Profesional",
company:"Desarrollador de Software Junior",
description:"Conseguir un puesto de trabajo que me permita aplicar mis experiencias y conocimientos en mi sector y en las distintas áreas de la empresa para desarrollarme profesionalmente y contribuir al buen desempeño de las funciones asignadas."
},
{
year:"2024 - Actualidad",
title:"Ingeniería de Desarrollo de Software",
company:"SENATI - Iquitos",
description:"Formación profesional en desarrollo de software, arquitectura de sistemas, programación, bases de datos y construcción de soluciones digitales."
},
{
year:"2025",
title:"Certificaciones Técnicas",
company:"Oracle Academy & Red Hat",
description:"Oracle Academy Java Fundamentals, Database Design y Database Foundations. Administración de sistemas Linux con Red Hat System Administration I (RH124)."
},
{
year:"2025 - Actualidad",
title:"Administración de Servidores Linux",
company:"Laboratorios y proyectos personales",
description:"Configuración y administración de servidores utilizando Rocky Linux y Debian 12, gestión de servicios, usuarios, permisos y mantenimiento del sistema."
},
{
year:"2022",
title:"Soporte TI",
company:"SENAMHI - DZ8 Iquitos",
description:"Soporte técnico a usuarios, mantenimiento preventivo y correctivo, gestión de activos tecnológicos, solución de incidencias y apoyo en proyectos tecnológicos."
},
{
year:"2022",
title:"Asistente Jurídico & Soporte TI",
company:"Estudio Jurídico Pinedo Maril",
description:"Soporte tecnológico, administración de software, diagnóstico de problemas informáticos y apoyo en gestión documental."
}
];


const projects=[
{
title:"Software The Creation",
images:[softwareTheCreation],
description:"Aplicación web enfocada en soluciones modernas para gestión y desarrollo.",
technologies:"React • TypeScript • Node.js",
demo:"https://softwarethe-creation.vercel.app",
github:"#"
},
{
title:"Neon Movie Explorer",
images:[exploreNeon1,exploreNeon2],
description:"Buscador de películas y series con diseño neón, favoritos y consumo de APIs REST.",
technologies:"React • JavaScript • API REST",
demo:"https://neon-movie-explorer.vercel.app",
github:"#"
},
{
title:"Acero Total",
images:[aceroTotal1,aceroTotal2,aceroTotal3],
description:"Sitio web corporativo con diseño moderno y navegación responsiva.",
technologies:"JavaScript • HTML • CSS",
demo:"https://acero-total.vercel.app",
github:"#"
}
];


return(

<section id="experience" className="experience">

<Lightning 
hue={220}
xOffset={0}
speed={0.35}
intensity={0.3}
size={0.7}
/>


<h2>
Formación, Experiencia & Certificaciones
</h2>


<div className="timeline">

{
timeline.map((item,index)=>(

<div className="timeline-item" key={index}>

<div className="timeline-point"></div>


<NeonBorder>

<div className="experience-card">

<span className="experience-year">
{item.year}
</span>

<h3>
{item.title}
</h3>

<h4>
{item.company}
</h4>

<p>
{item.description}
</p>

</div>

</NeonBorder>


</div>

))
}

</div>



<h2 id="projects" className="projects-title">
Proyectos destacados
</h2>



<div className="projects-grid">


{
projects.map((project,index)=>(

<NeonBorder key={index}>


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


<a
href={project.demo}
target="_blank"
rel="noreferrer"
className="neon-button primary"
>
Ver proyecto
</a>


<a
href={project.github}
target="_blank"
rel="noreferrer"
className="neon-button"
>
Repositorio
</a>


<a
href="mailto:amarrerogonzalesa15@gmail.com"
className="neon-button"
>
Contactarme
</a>


<a
href="https://wa.me/51935976512"
target="_blank"
rel="noreferrer"
className="neon-button"
>
WhatsApp
</a>


</div>


</div>


</div>


</NeonBorder>

))
}


</div>


</section>

)

}


export default Experience;