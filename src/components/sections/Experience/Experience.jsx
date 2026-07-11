import ElectricBorder from "../../ui/ElectricBorder";
import "./Experience.css";


function Experience(){

const timeline = [
{
year:"2024 - Actualidad",
title:"Ingeniería de Desarrollo de Software",
company:"SENATI",
description:
"Formación en desarrollo de software, arquitectura de sistemas, bases de datos y construcción de soluciones digitales."
},


{
year:"2025 - Actualidad",
title:"Desarrollo Full Stack",
company:"Proyectos personales y académicos",
description:
"Creación de aplicaciones web modernas aplicando frontend, backend, consumo de APIs y gestión de datos."
},


{
year:"Proyectos desarrollados",
title:"Portafolio | Alejandro-Marreros",
company:"CMS Full Stack",
description:
"Plataforma web autoadministrable para gestión de contenido utilizando React, Node.js y bases de datos."
},


{
year:"Proyecto",
title:"The Creation",
company:"Aplicación Web",
description:
"Desarrollo de solución web moderna utilizando React, JavaScript y herramientas actuales del ecosistema frontend."
},


{
year:"Proyecto",
title:"Acero Total",
company:"Sistema ERP Industrial",
description:
"Sistema orientado a procesos empresariales desarrollado con JavaScript, HTML y CSS aplicando lógica de negocio."
},


{
year:"Proyecto",
title:"Neon Movie Explorer",
company:"Aplicación Web",
description:
"Buscador de películas consumiendo APIs REST, manejo de datos dinámicos e interfaces interactivas."
}

];


return(

<section className="experience">


<h2>
Experiencia & Educación
</h2>



<div className="timeline">


{
timeline.map((item,index)=>(

<div className="timeline-item" key={index}>


<div className="timeline-point"></div>


<ElectricBorder
color="#00aaff"
speed={1.3}
chaos={0.08}
borderRadius={20}
>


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


</ElectricBorder>


</div>

))
}



</div>


</section>

)

}


export default Experience;