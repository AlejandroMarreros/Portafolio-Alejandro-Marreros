import NeonBorder from "../../ui/NeonBorder";
import ScrollReveal from "../../ui/ScrollReveal";
import "./Contact.css";

function Contact(){

const faqs=[
{
question:"¿Qué tecnologías utilizo?",
answer:"Desarrollo aplicaciones Full Stack utilizando React, JavaScript, TypeScript, HTML y CSS para interfaces modernas. En backend trabajo con Node.js, Express y APIs REST. También tengo conocimientos en bases de datos SQL como PostgreSQL y Oracle SQL, además de herramientas de control de versiones y despliegue."
},
{
question:"¿Qué tipo de soluciones desarrollo?",
answer:"Desarrollo aplicaciones web modernas, sistemas administrativos, plataformas CMS, páginas corporativas y soluciones digitales personalizadas. Trabajo creando interfaces reutilizables, integrando servicios backend y construyendo sistemas preparados para crecer."
},
{
question:"¿Qué conocimientos tengo de arquitectura y despliegue?",
answer:"Estoy desarrollando conocimientos en arquitectura de software mediante modelos como C4, organización de componentes, documentación técnica y despliegue de aplicaciones en entornos Linux utilizando herramientas como Git, SSH, servidores web y configuración básica de servicios."
},
{
question:"¿Qué tipo de oportunidades busco?",
answer:"Busco oportunidades como Full Stack Developer Junior, prácticas profesionales o proyectos freelance donde pueda aportar mis conocimientos, aprender nuevas tecnologías y participar en el desarrollo de soluciones reales."
},
{
question:"¿Cómo podemos empezar a trabajar?",
answer:"Puedes contactarme mediante los enlaces disponibles para conversar sobre una oportunidad laboral, colaboración o el desarrollo de una solución web personalizada."
}
];

return(

<section id="faq" className="contact">


<ScrollReveal>

<h2 className="contact-section-title">
Preguntas frecuentes
</h2>

</ScrollReveal>


<div className="contact-layout">


<div className="faq">


<div className="faq-row">

{
faqs.map((faq,index)=>(

<ScrollReveal key={index}>

<NeonBorder>

<div className="faq-item">

<h4>
{faq.question}
</h4>

<p>
{faq.answer}
</p>

</div>

</NeonBorder>

</ScrollReveal>

))
}

</div>

</div>



<ScrollReveal>

<div id="contact-card" className="contact-container">

<NeonBorder>

<div className="contact-card">

<h3>
¿Tienes un proyecto en mente o buscas sumar talento a tu equipo?
</h3>

<p>
Estoy disponible para oportunidades como
<strong> Full Stack Developer Junior </strong>
y para el desarrollo de soluciones web modernas.
</p>

<a
href="mailto:tu-correo@gmail.com"
className="neon-button primary"
>
Enviar Mensaje
</a>


<div className="contact-links">

<a 
href="#"
className="neon-button"
>
GitHub
</a>


<a 
href="#"
className="neon-button"
>
LinkedIn
</a>


<a 
href="#"
className="neon-button"
>
WhatsApp
</a>


</div>


</div>

</NeonBorder>

</div>

</ScrollReveal>


</div>

</section>

);

}

export default Contact;