import ProfileHeroCard from "../Hero/ProfileHeroCard";
import CenterFlow from "../../ui/CenterFlow";
import NeonBorder from "../../ui/NeonBorder";
import "./About.css";

function About(){

const skills=[
{
icon:"⚛",
title:"Desarrollo web",
subtitle:"Frontend",
description:"Desarrollo de interfaces web modernas y responsivas.",
tools:"React • JavaScript • TypeScript • Tailwind CSS"
},
{
icon:"⚙",
title:"Servidor",
subtitle:"Backend",
description:"Creación de APIs y servicios del lado servidor.",
tools:"Node.js • Express • PostgreSQL • Oracle SQL"
},
{
icon:"🎨",
title:"Interfaces",
subtitle:"Frameworks UI",
description:"Diseño con componentes reutilizables y modernos.",
tools:"Material UI • Ant Design • React Bits • Aceternity UI"
},
{
icon:"📦",
title:"Herramientas",
subtitle:"Librerías",
description:"Herramientas para mejorar estructura y rendimiento.",
tools:"React Router • Axios • Redux • Jest"
},
{
icon:"🖥",
title:"Entornos",
subtitle:"Sistemas",
description:"Entornos Linux para desarrollo y administración.",
tools:"Linux • Rocky Linux"
},
{
icon:"📚",
title:"Explorando",
subtitle:"Actualmente aprendiendo",
description:"Tecnologías que estoy incorporando a mi stack.",
tools:"Python • Django • Java"
}
];

return(
<section id="about" className="about">

<h2>Sobre mí</h2>

<div className="about-layout">

<div className="about-text-card">

<NeonBorder>

<div className="about-text">

<p>
Soy Zeus Marreros, Junior Full Stack Developer y estudiante de Ingeniería de Desarrollo de Software en SENATI.
</p>

<p>
Desarrollo aplicaciones web modernas utilizando React, Node.js y bases de datos SQL, creando soluciones escalables y funcionales.
</p>

<p>
Me enfoco en escribir código limpio, mejorar mis habilidades y transformar ideas en productos digitales.
</p>

<p>
Soy una persona adaptable, constante y orientada a resolver problemas mediante la tecnología.
</p>

</div>

</NeonBorder>

</div>

<div className="about-profile">

<ProfileHeroCard />

</div>

<div className="about-skills">

<div className="skills-grid">

{
skills.map((skill,index)=>(

<NeonBorder key={index}>

<div className="skill-card">

<div className="skill-icon">
{skill.icon}
</div>

<h3>
{skill.title}
</h3>

<h4>
{skill.subtitle}
</h4>

<p>
{skill.description}
</p>

<span>
{skill.tools}
</span>

</div>

</NeonBorder>

))
}

</div>

</div>

<div className="about-flow-container">

<CenterFlow />

</div>

</div>

</section>
);

}

export default About;