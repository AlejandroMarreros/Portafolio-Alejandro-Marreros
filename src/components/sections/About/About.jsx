import ElectricBorder from "../../ui/ElectricBorder";
import CenterFlow from "../../ui/CenterFlow";
import "./About.css";

function About(){

const technologies=[
{
title:"Frontend",
items:"React • TypeScript • JavaScript • Tailwind CSS"
},
{
title:"Backend",
items:"Node.js • Express • APIs REST"
},
{
title:"Bases de datos",
items:"PostgreSQL • Oracle SQL"
},
{
title:"Herramientas",
items:"Git • GitHub • Linux • Vercel"
}
];

return(
<section className="about">

<h2>
Sobre mí
</h2>

<div className="about-layout">

<div className="about-left">

<div className="about-text">

<p>
Soy Zeus Marruecos, Junior Full Stack Developer y estudiante de Ingeniería de Desarrollo de Software en SENATI.
</p>

<p>
Mi interés por la programación nació de la curiosidad por entender cómo funcionan las aplicaciones y cómo el código puede convertirse en soluciones digitales reales.
</p>

<p>
Actualmente desarrollo aplicaciones web modernas combinando interfaces atractivas con arquitecturas backend organizadas. Me gusta crear proyectos limpios, escalables y mejorar constantemente mis habilidades aprendiendo nuevas tecnologías.
</p>

<p>
Me considero una persona adaptable, constante y orientada a resolver problemas. Disfruto investigar, optimizar código y transformar ideas en productos funcionales.
</p>

</div>


<div className="about-technologies">

{
technologies.map((tech,index)=>(

<ElectricBorder
key={index}
color="#00aaff"
speed={1.5}
chaos={0.08}
borderRadius={20}
>

<div className="tech-card">

<h3>
{tech.title}
</h3>

<p>
{tech.items}
</p>

</div>

</ElectricBorder>

))
}

</div>

</div>


<div className="about-right">

<div className="about-flow-container">

<CenterFlow />

</div>

</div>


</div>

</section>
);

}

export default About;